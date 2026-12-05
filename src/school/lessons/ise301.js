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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ise301-5',
    title: 'From a messy request to a clean model',
    minutes: 12,
    goals: [
      'Turn a plain-words request into variables, an objective and constraints',
      'Write "at least", "at most" and "twice as many" as constraints',
      'Catch unit, sign and missing-limit mistakes before solving',
    ],
    steps: [
      {
        say: "Unit two is practice. You know the parts of a model. Now we write them from messy requests, the way a real manager hands them to you.",
        board: {
          title: 'Four steps to a clean model',
          lines: [
            '1. Read twice and underline every number',
            '2. Name each variable, with its unit',
            '3. Write the one objective: maximize or minimize',
            '4. One constraint per limit, plus x ≥ 0',
          ],
        },
      },
      {
        say: "Here is today's case. A farm mixes oats and alfalfa pellets for its goats. It wants the cheapest daily mix that still meets the goats' needs.",
        board: {
          title: 'The feed mix',
          lines: [
            'Oats: $4 per kg; 2 protein and 1 fiber per kg',
            'Pellets: $3 per kg; 1 protein and 3 fiber per kg',
            'Each day needs at least 8 protein and 9 fiber',
            'Goal: the lowest cost per day',
          ],
        },
      },
      { say: "Step two: variables with units. Let x be kilograms of oats per day and y kilograms of pellets per day. The unit goes in the definition." },
      { say: "Step three: the objective. Oats cost $4 a kilogram and pellets $3, so daily cost is 4x + 3y dollars. This time we minimize." },
      {
        say: "Step four: each need is a floor, so the sign is at least. Write protein first, then fiber, then the quiet limits that nobody says out loud.",
        board: {
          title: 'The feed model',
          lines: [
            'minimize  C = 4x + 3y          (dollars per day)',
            'protein:  2x + y ≥ 8',
            'fiber:    x + 3y ≥ 9',
            'x ≥ 0,  y ≥ 0',
          ],
        },
      },
      { say: "Read the model back aloud: 'Spend as little as possible, but give at least 8 protein and 9 fiber.' If it does not sound like the request, rewrite it." },
      {
        say: "Real requests hide constraints in phrases like 'at least twice as many' or 'a quarter of the budget at most'. Move everything to one side.",
        board: {
          title: 'Sentences to constraints',
          lines: [
            '"at least twice as many kayaks as canoes": x ≥ 2y',
            'moved over:  x − 2y ≥ 0',
            '"ads at most 30% of the total": a ≤ 0.3(a + m)',
            'moved over:  0.7a − 0.3m ≤ 0',
          ],
        },
      },
      {
        check: {
          ask: 'A club spends f dollars on food and o on everything else. Food may be at most 25% of the total. Which constraint says it?',
          replies: ['f ≤ 0.25o', 'f ≥ 0.25(f + o)', '0.75f − 0.25o ≤ 0', 'f + o ≤ 0.25'],
          right: 2,
          why: 'Food f must be at most 0.25 of the total (f + o). Expanding f ≤ 0.25f + 0.25o gives 0.75f − 0.25o ≤ 0. The choice f ≤ 0.25o would cap food at a quarter of the other spending, a different limit.',
        },
      },
      {
        say: "Now the mistakes people really make. Keep this list on a card beside your keyboard.",
        board: {
          title: 'Five mistakes that ruin models',
          lines: [
            'Mixed units: hours in one term, minutes in another',
            'A flipped sign: ≤ where the need is ≥',
            'A coefficient put on the wrong variable',
            'A hidden limit left out: a ratio, a cap, x ≥ 0',
            'A variable used but never defined',
          ],
        },
      },
      { say: "The cheapest catch is a unit check: write the unit beside each term. In 3x + 2y ≤ 120, hours per boat times boats gives hours. All terms must agree." },
      {
        check: {
          ask: 'A draft says 15x + 0.5y ≤ 10. Here x and y are jobs, 15 is minutes per x-job, 0.5 is hours per y-job, and 10 is hours. What is wrong?',
          replies: ['Nothing; the units are fine', '15 is minutes but the rest is hours; it should be 0.25', 'The sign should be ≥', 'It needs a third variable'],
          right: 1,
          why: 'The limit is in hours, so every coefficient must be hours per job. Fifteen minutes is 0.25 hours. Mixed units still solve, and they hand you a confident wrong answer.',
        },
      },
      { say: "Second catch: a smoke test. Plug in a plan you know works, then one you know is impossible. The model must accept the first and reject the second." },
      { say: "A smoke test takes a minute. A model that fails it is cheap to fix now and expensive to fix after a decision has been made on it." },
      {
        lab: {
          title: 'Audit a draft model',
          at: 0,
          intro: "Come to the demonstration table. The planning board holds the feed model with one bug in it. Your job is to find the bug by testing plans.",
          steps: [
            { do: 'Plug in a plan that works: 3 kg oats, 2 kg pellets', see: 'Protein reads 8 of 8 and fiber 9 of 9. Both are met exactly, so the plan is accepted. The cost tag reads $18.' },
            { do: 'Plug in a plan that cannot work: 0 oats, 1 kg pellets', see: 'Protein reads 1 of 8 and the protein string lights red. The model rejects it, as it should.' },
            { do: 'Test the draft: 6 kg oats, 2 kg pellets', ask: 'The draft wrote fiber as x + 3y ≤ 9. This plan gives fiber 12. What does the draft do?', replies: ['Accepts it, because 12 is plenty', 'Rejects a plan with plenty of fiber, so the sign is wrong', 'Rejects it because protein is low', 'Cannot tell'], right: 1, why: 'A need is a floor. Written as ≤, the draft punishes extra fiber and would accept too little. The smoke test caught it.' },
            { do: 'Flip the sign to ≥ and rerun', see: 'The plan (6, 2) is accepted at a cost of $30. The first plan still costs only $18, so we keep looking for the cheapest.' },
          ],
          record: 'Write one smoke test you could run on any model, one plan that should pass and one that should fail.',
          after: "That is a real habit. People who build models for a living test them with plans they already understand before they trust a single answer.",
        },
      },
      {
        solve: {
          title: 'A ratio constraint',
          prompt: "A yard must build at least twice as many kayaks as canoes, written x − 2y ≥ 0. A plan has 30 kayaks and 12 canoes. What is x − 2y for this plan?",
          answer: 6,
          unit: 'boats',
          hints: [
            'Put x = 30 and y = 12 into x − 2y.',
            '2 × 12 = 24, and 30 − 24 is what is left.',
          ],
          solution: 'x − 2y = 30 − 2(12) = 30 − 24 = 6. That is at least 0, so the ratio rule is met, with 6 kayaks to spare beyond twice the canoes.',
          after: "Positive means the rule holds with room. Zero means it is just met. Negative would mean the plan breaks it.",
        },
      },
      {
        solve: {
          title: 'Cost of a feed plan',
          prompt: "A plan mixes 6 kg of oats and 2 kg of pellets. Oats cost $4 a kilogram and pellets $3. What does the day's mix cost?",
          answer: 30,
          unit: 'dollars',
          hints: [
            'Oats: 6 kg at $4 each.',
            'Add the pellets: 2 kg at $3, then total.',
          ],
          solution: 'C = 4(6) + 3(2) = 24 + 6 = $30. Protein 2(6) + 2 = 14 and fiber 6 + 3(2) = 12 both meet the floors, so this plan is feasible, just not the cheapest.',
          after: "Feasible at $30. The lab showed $18 is possible. Finding it is next lesson's job.",
        },
      },
      { pause: "Any questions? If a constraint in your own model feels fuzzy, say it as a sentence first. A model is only as clear as the sentence it came from." },
      {
        note: {
          prompt: "Find a real sentence with 'at least', 'at most' or 'twice as many' (a budget, a project). Write it as a constraint, with a unit on each term.",
          example: 'At most 10 hours of work a week: w ≤ 10, w in hours.',
        },
      },
      { say: "Clean model, tested by two plans. Next lesson we graph this one, and meet the two ways a model can break: no answer and no end." },
    ],
    recap: [
      'Name variables with units, write one objective, then one constraint per limit, with x ≥ 0.',
      'Phrases like "at least twice as many" become ratio constraints, such as x − 2y ≥ 0, with everything moved to one side.',
      'Catch mistakes with a unit check and a smoke test: a known good plan must pass and a known bad plan must fail.',
      'Needs are floors (≥) and supplies are ceilings (≤). A flipped sign gives a confident wrong answer.',
    ],
    words: [
      { term: 'ratio constraint', means: 'A limit comparing two quantities, such as at least twice as many of one as another.' },
      { term: 'hidden constraint', means: 'A real limit nobody said out loud, such as no negative amounts.' },
      { term: 'unit check', means: 'Writing the unit beside each term to see that they agree.' },
      { term: 'smoke test', means: 'Trying a plan you already understand to see whether the model accepts or rejects it correctly.' },
      { term: 'floor', means: 'A need written as at least: the plan must reach it.' },
    ],
    homework: {
      deed: 'Turn three messy sentences into constraints and test them',
      how: '1. Ask a friend or family member about a real plan with limits (a party budget, a chore split, a trip). Write down three sentences they say about what must or may not happen. 2. Define variables with units, then write each sentence as a constraint. 3. Put the unit beside every term. 4. Make up one plan that should pass and one that should fail, and plug both in. 5. Read your constraints back to the person and ask whether they say the same thing. Keep the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ise301-6',
    title: 'Graph drills: minimizing, maximizing and broken models',
    minutes: 13,
    goals: [
      'Graph a minimizing model with floors and find its cheapest corner',
      'Find the best corner of a maximizing model by evaluating them all',
      'Tell an infeasible model from an unbounded one and say what to do',
    ],
    steps: [
      {
        say: "Last lesson we wrote the feed model. Now we graph it, then a maximizing one, then two models built to fail. Same four moves every time.",
        board: {
          title: 'The graph drill',
          lines: [
            '1. Find each line\'s intercepts and draw it',
            '2. Shade the side that obeys the constraint',
            '3. Mark the corners of the shaded region',
            '4. Put every corner into the objective',
          ],
        },
      },
      { say: "Test the shading with the origin: put (0, 0) into the constraint. If it holds, shade the origin's side. If not, shade the other side." },
      {
        say: "Protein line 2x + y = 8 meets the axes at (4, 0) and (0, 8). Fiber line x + 3y = 9 meets them at (9, 0) and (0, 3). The two lines cross at (3, 2).",
        board: {
          title: 'Feed model: corners',
          lines: [
            'Protein 2x + y ≥ 8: shade above its line',
            'Fiber x + 3y ≥ 9: shade above its line',
            'Lines cross at (3, 2)',
            'Region corners: (0, 8), (3, 2), (9, 0)',
          ],
        },
      },
      { say: "With floors the region is open: it runs on forever to the upper right. A minimizing problem does not care, because moving outward only costs more." },
      {
        say: "Evaluate the objective C = 4x + 3y at each corner. The smallest wins. Make this table by hand, even when a computer can do it.",
        board: {
          title: 'Cost at each corner',
          lines: [
            '(0, 8):  4(0) + 3(8) = 24',
            '(3, 2):  4(3) + 3(2) = 18   ← cheapest',
            '(9, 0):  4(9) + 3(0) = 36',
            'Best mix: 3 kg oats, 2 kg pellets, $18 a day',
          ],
        },
      },
      { say: "Check the corner (3, 2) yourself: protein 2(3) + 2 = 8 and fiber 3 + 3(2) = 9. Both floors are met exactly, so both limits bind there." },
      {
        check: {
          ask: 'A minimizing model has an open region reaching the upper right, and every cost coefficient is positive. Why is the minimum still at a corner?',
          replies: ['Because open regions never have a minimum', 'Because the origin is always best', 'Costs rise outward, so the cheapest point is on the inner edge, at a corner', 'Because the region has a corner'],
          right: 2,
          why: 'With positive costs, pushing outward adds cost, so the best point sits on the inner boundary. On straight lines, that is always at a corner (or along an edge between two).',
        },
      },
      { say: "A maximizing model usually has a closed region. Slide the profit line outward, and the best corner is the last one it touches." },
      {
        say: "Two ways a model breaks. Learn their symptoms, because in real work you will meet both, and the fix is a conversation, not a trick.",
        board: {
          title: 'Two ways a model breaks',
          lines: [
            'Infeasible: x + y ≤ 4 and x + y ≥ 6 cannot both hold',
            'No shaded region survives; there is no plan at all',
            'Unbounded: maximize x + y with only x − y ≤ 2',
            'The objective grows forever; a limit is missing',
          ],
        },
      },
      { say: "Infeasible means you promised more than you have. Find which limits clash and ask which can bend: more time, more money, or a smaller promise." },
      { say: "Unbounded says you can earn without end. Nothing real works that way, so a limit is missing: a supply, a demand cap, a space or a time limit." },
      {
        check: {
          ask: 'Your solver says the maximum profit is unbounded. What is the most likely cause?',
          replies: ['A missing limit, such as a supply or a demand cap', 'Too many constraints', 'The profits are too large', 'A variable is required to be whole'],
          right: 0,
          why: 'Extra constraints shrink the region and cannot make it endless. An endless gain means some direction of growth has no limit, so a real-world cap was never written down.',
        },
      },
      {
        check: {
          ask: 'A model has x + y ≤ 8 and, separately, x ≤ 10 with x, y ≥ 0. What does the constraint x ≤ 10 do?',
          replies: ['It cuts off part of the region', 'Nothing: x + y ≤ 8 already keeps x at 8 or less', 'It makes the model infeasible', 'It makes the model unbounded'],
          right: 1,
          why: 'Since y ≥ 0, x + y ≤ 8 forces x ≤ 8, so x ≤ 10 can never bind. A constraint that never matters is redundant. It is harmless, but drop it from the graph to keep the picture clear.',
        },
      },
      {
        lab: {
          title: 'Slide the cost ruler',
          at: 0,
          intro: "Back to the demonstration table. The feed region is cut from foam, and the cost line is a ruler we slide inward until it just touches.",
          steps: [
            { do: 'Lay the ruler on the far corner (9, 0)', see: 'The ruler reads $36, the cost line 4x + 3y = 36. Plenty of region lies on its lower side, so we can do better.' },
            { do: 'Slide the ruler inward until it just touches', ask: 'Where does the ruler last touch the region?', replies: ['(0, 8)', '(9, 0)', '(3, 2)'], right: 2, why: 'Sliding inward lowers the cost, and the last point touched is the cheapest. It is the corner (3, 2), where the ruler reads $18.' },
            { do: 'Raise the oat price to $9 a kilogram', see: 'The ruler tilts steeper. Costs are now (0, 8): $24, (3, 2): 27 + 6 = $33, (9, 0): $81. The ruler touches (0, 8) first, so the plan changes.' },
            { do: 'Add an impossible rule: total feed at most 4 kg', see: 'The line x + y = 4 and the shaded floors never overlap. The board shows no feasible plan. The farm has asked for more nutrition than 4 kg can hold.' },
          ],
          record: 'Write what changed when oats went to $9, and what you would ask the farmer about the 4 kg rule.',
          after: "Price changes can swing the answer to a different corner, and a contradictory rule leaves no answer at all. Both are things a manager must hear about.",
        },
      },
      {
        solve: {
          title: 'Best corner of a maximize model',
          prompt: "Maximize Z = 3x + 4y subject to x + y ≤ 8, x + 3y ≤ 18, x ≥ 0, y ≥ 0. The corners are (0, 0), (8, 0), (0, 6) and where the two lines cross. What is the largest Z?",
          answer: 29,
          hints: [
            'The two lines cross where x + y = 8 and x + 3y = 18: subtract to get 2y = 10.',
            'That corner is (3, 5). Evaluate Z at all four corners and compare.',
          ],
          solution: 'Crossing: 2y = 10, so y = 5 and x = 3. Z at (0,0) = 0; (8,0) = 24; (0,6) = 24; (3,5) = 9 + 20 = 29. The largest is 29 at (3, 5).',
          after: "Notice the best corner was the one where both limits bind. That is common, but always check the others.",
        },
      },
      {
        solve: {
          title: 'Move a limit, cross a new corner',
          prompt: "The feed protein floor rises to 2x + y ≥ 10; fiber stays x + 3y ≥ 9. The lines cross at x = 4.2, y = 1.6. What is the cost 4x + 3y at that crossing?",
          answer: 21.6,
          unit: 'dollars',
          hints: [
            'Put x = 4.2 and y = 1.6 into 4x + 3y.',
            '4(4.2) = 16.8 and 3(1.6) = 4.8.',
          ],
          solution: 'C = 4(4.2) + 3(1.6) = 16.8 + 4.8 = $21.60. The other corners are (0, 10) at $30 and (9, 0) at $36, so $21.60 is the cheapest. A higher protein floor raised the cost from $18 to $21.60.',
          after: "A bigger need costs $3.60 more a day. That is the kind of answer a farm manager can use.",
        },
      },
      { say: "Real models fail on the first try more often than not. Treat a solver's error message as information about your model, not about you." },
      { pause: "Any questions? If you are unsure whether a corner is really in the region, plug it into every constraint. That test never lies." },
      {
        explain: {
          ask: "In your own words: how do you tell an infeasible model from an unbounded one, and what do you do about each?",
          look: ['infeasible', 'unbounded', 'contradict', 'missing', 'limit', 'region'],
          model: "Infeasible means the constraints contradict each other and no plan exists, so find the clashing limits and decide which can bend. Unbounded means the objective can grow forever, so a real limit is missing and must be added.",
        },
      },
      { say: "Next lesson we leave the graph. Simplex does the same corner walk with numbers, and works for any number of variables." },
    ],
    recap: [
      'Graph drill: draw each line, shade the obeying side, mark the corners, test every corner in the objective.',
      'A minimizing model with floors has an open region, but positive costs keep the best point at a corner.',
      'Infeasible: constraints contradict, no plan exists, so decide which limit can bend.',
      'Unbounded: the objective grows forever, so a real cap is missing. A redundant constraint never binds and can be dropped.',
    ],
    words: [
      { term: 'region', means: 'The set of all plans that meet every constraint, drawn as a shape on the graph.' },
      { term: 'corner point', means: 'A spot where two boundary lines meet at the edge of the region.' },
      { term: 'infeasible', means: 'Having no plan at all that meets every constraint.' },
      { term: 'unbounded', means: 'Allowing the objective to grow forever.' },
      { term: 'redundant constraint', means: 'A constraint that never binds because others already imply it.' },
    ],
    homework: {
      deed: 'Graph a minimize and a maximize model on paper and photograph it',
      how: '1. On graph paper (or in the free Desmos graphing calculator), draw the feed model: 2x + y ≥ 8 and x + 3y ≥ 9. Shade the region. 2. List its corners and compute the cost 4x + 3y at each. 3. On a second graph, draw maximize 3x + 4y with x + y ≤ 8 and x + 3y ≤ 18, and find the best corner. 4. Add one contradicting constraint to either model and write one sentence on what it would mean in real life. 5. Photograph both graphs.',
      link: 'https://www.desmos.com/calculator',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ise301-7',
    title: 'Simplex by hand and Solver, on a fresh problem',
    minutes: 14,
    goals: [
      'Run two simplex pivots with the ratio test on a new tableau',
      'Set up the same model in a spreadsheet and avoid the usual setup errors',
      'Cross-check a solver answer against a hand tableau and a corner test',
    ],
    steps: [
      {
        say: "Today we practice two tools you will really use: a hand tableau, which shows what is going on, and a spreadsheet solver, which does the work.",
        board: {
          title: 'Practice plan',
          lines: [
            'A new model: two pivots by hand',
            'The same model in a spreadsheet solver',
            'Compare: do the answers agree?',
            'Read what the final row is telling you',
          ],
        },
      },
      { say: "A workshop makes tables (x) and chairs (y). Profit is 4 and 3, in hundreds of dollars. Wood allows 2x + y ≤ 10 boards. Labor allows x + y ≤ 8 days." },
      { say: "Add slack variables: s1 is unused wood and s2 is unused labor. Now every limit is an equation, and the first corner, (0, 0), does nothing." },
      {
        say: "Here is the starting tableau. The bottom row is the objective with the signs flipped, so negative entries mean profit is still on the table.",
        board: {
          title: 'Start tableau',
          lines: [
            'Basis   x    y   s1   s2 | RHS',
            's1      2    1    1    0 |  10',
            's2      1    1    0    1 |   8',
            'Z      −4   −3    0    0 |   0',
          ],
        },
      },
      { say: "Entering column: the most negative entry in the Z row is −4, under x. Ratio test: 10 ÷ 2 = 5 and 8 ÷ 1 = 8. The smallest is 5, so the s1 row leaves." },
      {
        check: {
          ask: 'The entering column holds 3, 0 and 2, and the right sides are 12, 5 and 6. Which row leaves?',
          replies: ['Row 1, ratio 4', 'Row 2, because 5 is the smallest right side', 'Row 3, ratio 3', 'Row 2, ratio 0'],
          right: 2,
          why: 'Skip any row whose entry in the column is zero or negative: it never limits. The ratios are 12 ÷ 3 = 4 and 6 ÷ 2 = 3. The smallest, 3, is row 3.',
        },
      },
      {
        say: "Pivot: divide the s1 row by 2, subtract it from the s2 row, add 4 times it to Z. The marker walks to the corner (5, 0), with profit 20.",
        board: {
          title: 'After pivot 1',
          lines: [
            'Basis   x    y    s1   s2 | RHS',
            'x       1   0.5  0.5    0 |   5',
            's2      0   0.5 −0.5    1 |   3',
            'Z       0   −1    2     0 |  20',
          ],
        },
      },
      { say: "The Z row still has −1 under y, so we are not done. Enter y. Ratios: 5 ÷ 0.5 = 10 and 3 ÷ 0.5 = 6. The smallest is 6, so the s2 row leaves." },
      {
        say: "Second pivot. Multiply the s2 row by 2, then clear the y column in the other rows. No negatives remain in the Z row, so we stop. The plan is optimal.",
        board: {
          title: 'Optimal tableau',
          lines: [
            'Basis   x   y   s1   s2 | RHS',
            'x       1   0   1   −1 |   2',
            'y       0   1  −1    2 |   6',
            'Z       0   0   1    2 |  26',
          ],
        },
      },
      {
        check: {
          ask: 'In the optimal tableau the Z row shows 1 under s1 (wood) and 2 under s2 (labor). What does the 2 mean?',
          replies: ['Labor is not binding', 'Each labor day costs 2', 'The plan makes 2 chairs', 'One more labor day adds 2 (hundred dollars) to profit'],
          right: 3,
          why: 'The entries under the slack columns are shadow prices. Labor is fully used, and one more labor day would raise profit by 2 (hundred dollars) while the same limits stay binding.',
        },
      },
      { say: "Free check: the graph agrees. At (2, 6), wood is 10 and labor is 8, both full, and profit is 26. A tableau you can verify is one you can trust." },
      {
        say: "Now the same model in a spreadsheet. Keep the coefficients in cells, not inside formulas, so you can change them later without rebuilding anything.",
        board: {
          title: 'Solver layout',
          lines: [
            'Changing cells: B2:C2 (x and y)',
            'Profit D3 = SUMPRODUCT(B3:C3, B2:C2), maximize',
            'Wood D5 = SUMPRODUCT(B5:C5, B2:C2), ≤ E5 (10)',
            'Labor D6 = SUMPRODUCT(B6:C6, B2:C2), ≤ E6 (8)',
            'Simplex LP, Make Unconstrained Variables Non-Negative',
          ],
        },
      },
      { say: "Four setup mistakes: the wrong method (use Simplex LP), the non-negative box forgotten, a missing constraint, a typed number for a formula." },
      {
        check: {
          ask: 'Your hand tableau says profit 26, but your sheet reports 20. What do you check first?',
          replies: ['Buy better software', 'Trust the sheet; hand work is usually wrong', 'Whether every constraint was added and the formulas point at the changing cells', 'Switch the goal to minimize'],
          right: 2,
          why: 'A solver finds the true optimum of the model you gave it. If it disagrees with a verified hand answer, the typed model differs: a missing constraint, a wrong cell, a typed number.',
        },
      },
      {
        lab: {
          title: 'Walk the pivots on the board',
          at: 0,
          intro: "At the demonstration table, the workshop's region is laid out with a marker that walks from corner to corner exactly as the pivots do.",
          steps: [
            { do: 'Start the marker at (0, 0)', see: 'Profit reads 0. Both slacks are full: all the wood and all the labor are unused.' },
            { do: 'Pivot 1: bring x in', see: 'The marker walks along the x axis to (5, 0), where wood runs out. Profit reads 20, matching the Z entry in the tableau.' },
            { do: 'Pivot 2: bring y in', ask: 'Where does the marker stop?', replies: ['(5, 0)', '(2, 6)', '(0, 8)'], right: 1, why: 'Entering y moves along the wood line until labor runs out at (2, 6). Profit is 4(2) + 3(6) = 26, the same as the final tableau.' },
            { do: 'Raise labor to 9 days and rerun', see: 'The optimum moves to (1, 8). Wood: 2 + 8 = 10. Labor: 1 + 8 = 9. Profit 4 + 24 = 28, up exactly 2: the shadow price of labor.' },
          ],
          record: 'Write the three corners the marker visited, with the profit at each.',
          after: "Pivots are just walks from corner to better corner, and a shadow price is how much the answer moves when a limit moves.",
        },
      },
      {
        solve: {
          title: 'Read a tableau',
          prompt: "In the workshop model, what is the Z entry (in hundreds of dollars) after the first pivot, when the marker stands at (5, 0)?",
          answer: 20,
          unit: 'hundred dollars',
          hints: [
            'At (5, 0) the workshop makes 5 tables and no chairs.',
            'Profit is 4 per table: 4 × 5.',
          ],
          solution: 'At (5, 0): Z = 4(5) + 3(0) = 20 hundred dollars. The tableau shows exactly this in the bottom right corner after pivot 1, before the second pivot lifts it to 26.',
          after: "Every pivot raises Z a little. It never goes down, which is why simplex ends.",
        },
      },
      {
        solve: {
          title: 'Use the shadow price',
          prompt: "Wood rises from 10 to 12 boards and labor stays at 8 days. The wood price is 1 per board (hundred dollars), valid in this range. What is the new profit, in hundred dollars?",
          answer: 28,
          unit: 'hundred dollars',
          hints: [
            'Two more boards, each worth 1 more.',
            'Add 2 to the old profit of 26. Check: x = 4, y = 4 gives 16 + 12.',
          ],
          solution: 'Profit rises 1 × 2 = 2, so 26 + 2 = 28. Check the corner: 2x + y = 12 and x + y = 8 give x = 4, y = 4, profit 4(4) + 3(4) = 28.',
          after: "The shadow price and the redrawn corner agree. When two methods agree, you can send the answer.",
        },
      },
      { pause: "Any questions? Pivots are tedious on purpose. You do not need to love them, you need to know what the solver is doing for you." },
      {
        note: {
          prompt: "Write the four solver setup mistakes in your own words and one way you will catch each before you trust an answer.",
          example: 'Wrong method: I check the dialog says Simplex LP.',
        },
      },
      { say: "Next lesson is a drill on three structured problems: matching, routes and shipping. They have clever shortcuts, and clever ways to check them." },
    ],
    recap: [
      'Simplex: choose the most negative Z entry, divide each right side by its positive column entry, and pivot on the smallest ratio.',
      'Stop when the Z row has no negatives. Read the plan from the basis rows and shadow prices from the slack columns.',
      'In a spreadsheet: coefficients in cells, SUMPRODUCT formulas, Simplex LP, non-negative box ticked, every constraint added.',
      'Cross-check a solver answer with the corner test, and shadow prices with a redrawn corner.',
    ],
    words: [
      { term: 'slack variable', means: 'The unused part of a limit, added so an inequality becomes an equation.' },
      { term: 'tableau', means: 'The table of numbers that simplex updates at each pivot.' },
      { term: 'pivot', means: 'One simplex step: bring a variable in, send one out, and update the table.' },
      { term: 'ratio test', means: 'Dividing each right side by its positive column entry; the smallest ratio leaves.' },
      { term: 'SUMPRODUCT', means: 'A spreadsheet function that multiplies two ranges term by term and adds them up.' },
    ],
    homework: {
      deed: 'Build and solve the workshop model in a spreadsheet',
      how: '1. In Excel (with the Solver add-in turned on) or Google Sheets (with the Solver add-on), build the workshop model: coefficients in cells, SUMPRODUCT formulas for profit, wood and labor. 2. Set Simplex LP (in Google Sheets, choose the linear engine), make variables non-negative, and solve. Confirm x = 2, y = 6 and profit 26. 3. Change labor from 8 to 9 and wood from 10 to 12 one at a time and note the new profit each time. 4. Compare with the shadow prices 2 and 1. 5. Save the file and keep a screenshot of the Solver dialog.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ise301-8',
    title: 'Drill: matching, routes and shipping',
    minutes: 13,
    goals: [
      'Solve a small assignment problem by checking every plan and a lower bound',
      'Find a shortest route by labeling nodes in order of distance',
      'Check that a shipping plan is feasible, price it, and improve it',
    ],
    steps: [
      {
        say: "Three structured problems today, each with a way to check yourself. We will do them by hand so the spreadsheet never feels like magic.",
        board: {
          title: 'Three drills, three checks',
          lines: [
            'Matching: try every plan, test a lower bound',
            'Routes: label nodes in order of distance',
            'Shipping: balance first, then price, then improve',
            'Always: do the totals add up?',
          ],
        },
      },
      { say: "Matching first. Three crew members, three jobs, and every person does exactly one job. The table is minutes. We want the fewest total minutes." },
      {
        say: "Copy the table. Ana's times are on the first row, Ben's on the second, Cy's on the third.",
        board: {
          title: 'Minutes for each job',
          lines: [
            'Job:    A    B    C',
            'Ana:    9    2    7',
            'Ben:    3    6    4',
            'Cy:     5    8    1',
          ],
        },
      },
      { say: "With three people there are 3! = 6 plans, so try them all. With ten people there are 3,628,800, which is why smarter methods exist." },
      {
        say: "List each plan as Ana, Ben, Cy and add the three times. Take your time. The point is that you can do it without a computer.",
        board: {
          title: 'All six plans',
          lines: [
            'A, B, C: 9 + 6 + 1 = 16     A, C, B: 9 + 4 + 8 = 21',
            'B, A, C: 2 + 3 + 1 = 6      B, C, A: 2 + 4 + 5 = 11',
            'C, A, B: 7 + 3 + 8 = 18     C, B, A: 7 + 6 + 5 = 18',
            'Best: Ana on B, Ben on A, Cy on C: 6 minutes',
          ],
        },
      },
      {
        check: {
          ask: 'Each of four people takes exactly one of four jobs, and each job goes to one person. How many different plans are there?',
          replies: ['4', '8', '16', '24'],
          right: 3,
          why: 'The first person has 4 choices, the next 3, then 2, then 1: 4 × 3 × 2 × 1 = 24. That growth is why large problems need a method rather than a list.',
        },
      },
      { say: "A lower bound lets you stop early. The row minimums are 2, 3 and 1, adding to 6. No plan can beat 6, and one plan hits it, so 6 is optimal." },
      {
        say: "Routes next. A delivery van goes from the shop S to a customer T. Numbers are minutes on each road. We want the shortest total time.",
        board: {
          title: 'Road network, minutes',
          lines: [
            'S–A 4     S–B 2     A–B 1',
            'A–C 5     B–C 8     B–D 10',
            'C–D 2     C–T 6     D–T 3',
            'Find the shortest time from S to T',
          ],
        },
      },
      {
        say: "Label nodes in order of distance. S is 0. Then the closest unlabeled node: B at 2. Then A at 3, because going through B beats the direct road of 4.",
        board: {
          title: 'Labels as you go',
          lines: [
            'S = 0',
            'B = 2 (from S)',
            'A = 3 (from B, since 2 + 1 beats the direct 4)',
            'C = 8 (from A: 3 + 5, beats 2 + 8 = 10)',
            'D = 10 (from C), then T = 13 (from D)',
          ],
        },
      },
      {
        check: {
          ask: 'In the road network, why is the label on A equal to 3 and not 4?',
          replies: ['The route through B takes 2 + 1 = 3, shorter than the direct road', 'Roads always add one minute', 'A is closer to S than B is', 'The label on A is 4; 3 is a mistake'],
          right: 0,
          why: 'A label is the shortest total time found so far, not the length of one road. Going S to B to A costs 2 + 1 = 3, which beats the direct 4.',
        },
      },
      {
        say: "Shipping last. Two plants send goods to three stores. Costs are dollars per unit. Before anything else, check that supply equals demand.",
        board: {
          title: 'Balanced shipping',
          lines: [
            'Cost:    S1   S2   S3',
            'P1:       4    6    8        supply 30',
            'P2:       5    3    7        supply 20',
            'Demand:  10   25   15        30 + 20 = 10 + 25 + 15 = 50',
          ],
        },
      },
      { say: "If supply and demand differ, add a dummy plant or a dummy store at zero cost to balance them, as in unit one. Here they match, so we can go on." },
      {
        check: {
          ask: 'A plan ships P1: 10, 20, 0 and P2: 0, 10, 10 to stores S1, S2, S3. Is it feasible?',
          replies: ['Yes: both plants ship all their supply', 'No: store S2 would receive 30 but needs only 25', 'No: P2 ships too little', 'Yes, because the total shipped is 50'],
          right: 1,
          why: 'Check every row and every column. Plant rows are 30 and 20, correct, but the S2 column is 20 + 10 = 30, over its demand of 25. A right grand total can hide a wrong column.',
        },
      },
      { say: "Make it a habit: before improving a plan, prove it is feasible, then price it. An improvement on an infeasible plan is not progress." },
      {
        lab: {
          title: 'Price and improve a shipping plan',
          at: 0,
          intro: "Come to the demonstration table. The shipping board has a plan of colored beads, one per unit. We will price the plan and try to improve it.",
          steps: [
            { do: 'Read plan X from the beads', see: 'Plan X: P1 sends 10 to S1, 20 to S2; P2 sends 5 to S2, 15 to S3. Totals match. Cost: 40 + 120 + 15 + 105 = $280.' },
            { do: 'Move 15 units around the loop: P1 to S3, P2 to S2', ask: 'P1→S2 loses 15, P1→S3 gains 15, P2→S3 loses 15, P2→S2 gains 15. What happens to cost?', replies: ['Rises by $30', 'Falls by $30, to $250', 'Falls by $15', 'No change'], right: 1, why: 'Change = −15(6) + 15(8) − 15(7) + 15(3) = −90 + 120 − 105 + 45 = −30. The new plan costs 280 − 30 = $250.' },
            { do: 'Check rows and columns of the new plan', see: 'P1 ships 10 + 5 + 15 = 30 and P2 ships 20. Stores receive 10, 25 and 15. Every total still matches, so the plan is feasible.' },
            { do: 'Try every other move that adds a new road', see: 'Using P2→S1 would add $4 per unit and P2→S3 would add $2. No move lowers cost, so $250 is optimal.' },
          ],
          record: 'Write the plan that costs $250 as a table, with its row and column totals.',
          after: "That is the transportation method in a nutshell: balance, price, test a move, and stop when no move helps.",
        },
      },
      {
        solve: {
          title: 'Best match',
          prompt: "Using the table of minutes for Ana, Ben and Cy on jobs A, B, C, what is the smallest total number of minutes over all six plans?",
          answer: 6,
          unit: 'minutes',
          hints: [
            'Add the best entry from each row if different jobs allow it: 2, 3, 1.',
            'Check that the three picks use three different jobs: B, A and C.',
          ],
          solution: 'Ana on B (2), Ben on A (3), Cy on C (1): 2 + 3 + 1 = 6. It equals the sum of the row minimums, so no plan can be better.',
          after: "Six minutes, and a proof that nothing beats it. Both halves matter at work.",
        },
      },
      {
        solve: {
          title: 'Shortest route',
          prompt: "In the road network, what is the shortest total time from S to T, in minutes?",
          answer: 13,
          unit: 'minutes',
          hints: [
            'Use the labels: S 0, B 2, A 3, C 8, D 10.',
            'T can be reached from C (8 + 6) or from D (10 + 3). Take the smaller.',
          ],
          solution: 'From C: 8 + 6 = 14. From D: 10 + 3 = 13. The smaller is 13, along S, B, A, C, D, T: 2 + 1 + 5 + 2 + 3 = 13.',
          after: "Thirteen minutes. Notice that the best route is not the one with the fewest roads.",
        },
      },
      { pause: "Any questions? If a total will not add up, do not touch the solver. Go back to the table and find the row or column that is off." },
      {
        note: {
          prompt: "For each of the three drills, write the one check you will run before trusting an answer.",
          example: 'Shipping: add every row and column and compare with supply and demand.',
        },
      },
      { say: "Unit two ends here. You can write, graph, pivot, solve and check. Next we see how people paid to do this use it, starting with a delivery company." },
    ],
    recap: [
      'Matching: with few people, try every plan; a lower bound from row minimums can prove a plan is best.',
      'Routes: label nodes in order of distance; a label is the shortest time found, and a detour can beat a direct road.',
      'Shipping: balance supply and demand first, then check every row and column, price the plan, and try a move.',
      'Every structured answer should pass a totals check before it leaves your desk.',
    ],
    words: [
      { term: 'lower bound', means: 'A number no plan can beat, used to prove an answer is optimal.' },
      { term: 'label', means: 'The shortest total distance found so far to a node.' },
      { term: 'dummy source or sink', means: 'A pretend plant or store added at zero cost to balance supply and demand.' },
      { term: 'balanced', means: 'Having total supply equal to total demand.' },
    ],
    homework: {
      deed: 'Match three people to three real chores and prove the best plan',
      how: '1. Ask three people in your home or friend group to rate how much each of three real chores bothers them, 1 (easy) to 9 (hard). Write the 3-by-3 table. 2. List all six ways to give each person one chore and add the scores. 3. Find the lowest total and check it against the sum of each row\'s smallest score. 4. Tell the group the result and whether they agree. Keep the table and the list.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ise301-9',
    title: 'On the job: a courier assigns tomorrow\'s routes',
    minutes: 13,
    goals: [
      'Turn a dispatcher\'s request and last week\'s data into an assignment model',
      'Explain why real routing needs software and what rules it must respect',
      'Write a handoff email that states the plan, the saving and what it rests on',
    ],
    steps: [
      {
        say: "Unit three is the job. Each lesson is one real case with a request, some data, a model, and a message to a person. Today: a courier company.",
        board: {
          title: 'Last week\'s minutes on each route',
          lines: [
            'Priya, the dispatcher, asks: can we cut drive time?',
            '       R1   R2   R3',
            'D1:    40   55   35',
            'D2:    50   45   60',
            'D3:    30   50   45',
          ],
        },
      },
      { say: "Priya runs dispatch at a regional courier. Tomorrow: three drivers, three routes, one route each. She wants the least total driving time." },
      { say: "Her data comes from GPS logs and route sheets. Before modeling, ask: do the times include loading? One trip or an average? Write the answers down." },
      { say: "Today's plan is D1 on R1, D2 on R2, D3 on R3: 40 + 45 + 45 = 130 minutes. That is your baseline. Every claimed saving is measured against it." },
      {
        say: "Now the model. Let xij be 1 if driver i takes route j, else 0. Minimize total minutes. Each driver gets one route and each route one driver.",
        board: {
          title: 'The assignment model',
          lines: [
            'xij = 1 if driver i takes route j, else 0',
            'minimize  Σ tij · xij   (total minutes)',
            'each driver:  xi1 + xi2 + xi3 = 1',
            'each route:   x1j + x2j + x3j = 1',
          ],
        },
      },
      {
        check: {
          ask: 'Which constraint says driver 2 takes exactly one route?',
          replies: ['x21 + x22 + x23 = 1', 'x12 + x22 + x32 = 1', 'x21 + x22 + x23 ≤ 2', 'x21 · x22 · x23 = 1'],
          right: 0,
          why: 'Driver 2 is the second row: x21, x22 and x23 are the three routes driver 2 might take, and they must add to 1. The second choice is route 2: exactly one driver on it.',
        },
      },
      { say: "Three drivers is small enough to check all six plans, as in unit two. The best is D1 on R3, D2 on R2 and D3 on R1, for 35 + 45 + 30 = 110 minutes." },
      {
        say: "Here are all six, so you can see where 110 comes from. Notice that the plan the team uses today is only the second cheapest of the six.",
        board: {
          title: 'All six plans (routes for D1, D2, D3)',
          lines: [
            'R1, R2, R3: 40 + 45 + 45 = 130  (today)',
            'R1, R3, R2: 40 + 60 + 50 = 150',
            'R2, R1, R3: 55 + 50 + 45 = 150      R2, R3, R1: 145',
            'R3, R1, R2: 35 + 50 + 50 = 135',
            'R3, R2, R1: 35 + 45 + 30 = 110  ← best',
          ],
        },
      },
      {
        say: "Real routing is harder than matching. Stops inside a route must be ordered too, and the number of possible tours explodes as places are added.",
        board: {
          title: 'Why real routing needs software',
          lines: [
            'Tours of n places, back to start: (n − 1)! ÷ 2',
            '5 places: 12 tours',
            '10 places: 181,440 tours',
            '20 places: about 6 × 10^16 tours',
          ],
        },
      },
      {
        check: {
          ask: 'A tour visits 10 places including the depot and returns. A tour and its reverse count once. About how many different tours are there?',
          replies: ['About 100', 'About 10,000', 'About 181,000', 'About 3.6 million'],
          right: 2,
          why: 'Fix the depot first, order the other 9 places: 9! = 362,880 orders. A tour and its reverse are the same, so divide by 2 to get 181,440. Checking every one by hand is hopeless.',
        },
      },
      { say: "Professionals use solvers and heuristics: rules that find very good tours fast. Google's free OR-Tools includes a vehicle routing solver." },
      { say: "Real plans obey rules: delivery windows, limits on driving hours (U.S. federal rules cover commercial drivers), breaks. Never trade safety for cost." },
      {
        check: {
          ask: 'Your plan rests on last week\'s drive times. Which message to Priya is the best?',
          replies: ['Nothing needed; the model is exact', 'It rests on last week\'s times; if they change, send new ones and I will rerun', 'It is guaranteed to save 20 minutes', 'Only the assignment, with no numbers'],
          right: 1,
          why: 'A model is only as current as its data. Telling Priya what the plan rests on, and what would change it, lets her trust the plan and tell you when it needs a rerun.',
        },
      },
      {
        lab: {
          title: 'Hang the routes on the board',
          at: 0,
          intro: "Come to the demonstration table. The planning board shows three drivers and three routes. We will price today's plan and test the better one.",
          steps: [
            { do: 'Hang today\'s plan: D1 on R1, D2 on R2, D3 on R3', see: 'The strings read 40, 45 and 45. The total tag reads 130 minutes. This is the baseline.' },
            { do: 'Swap D1 and D3', ask: 'D1 takes R3 and D3 takes R1, with D2 unchanged. What is the new total?', replies: ['110', '130', '140', '95'], right: 0, why: 'D1 on R3 is 35, D2 on R2 is 45, D3 on R1 is 30. The total is 35 + 45 + 30 = 110, which is 20 minutes less than 130.' },
            { do: 'Make it rain: D3 on R1 now takes 60 minutes', see: 'The swapped plan is now 35 + 45 + 60 = 140. Today\'s plan, 130, beats it. One changed number reversed the advice.' },
            { do: 'Check the other four plans with the rain time', see: 'They cost 150, 150, 175 and 135. So with rain, today\'s plan at 130 is the best of all six.' },
          ],
          record: 'Write one sentence telling Priya which input could flip the plan and what to do about it.',
          after: "That is why a good handoff names its assumptions. The answer was only as stable as one number.",
        },
      },
      {
        say: "Now the message. Short, with the plan first, the saving, and the one thing it rests on. Priya reads it on her phone before the drivers arrive.",
        board: {
          title: 'The handoff email',
          lines: [
            'Subject: Tomorrow\'s routes: swap D1 and D3',
            'D1 → R3, D2 → R2, D3 → R1: 110 min vs 130 today.',
            'Saves 20 minutes a day across the three drivers.',
            'Based on last week\'s times. If rain or a closure hits,',
            'send me new times and I will rerun it in minutes.',
          ],
        },
      },
      {
        solve: {
          title: 'What the saving adds up to',
          prompt: "The new plan saves 20 minutes a day across the three drivers. If the team works 5 days a week, how many hours does it save in 4 weeks? Round to one decimal.",
          answer: 6.7,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            '20 minutes × 5 days × 4 weeks gives the minutes saved.',
            'That is 400 minutes. Divide by 60 for hours.',
          ],
          solution: '20 × 5 × 4 = 400 minutes. 400 ÷ 60 = 6.67, about 6.7 hours. Say it honestly: about 6.7 hours a month, if last week\'s times hold.',
          after: "Small per day, real over a month. Also say what it rests on, so the number is believable.",
        },
      },
      { pause: "Any questions? Think about what a dispatcher would ask you next: what happens if a driver calls in sick, or a route gets longer?" },
      {
        note: {
          prompt: "Write your own three-sentence handoff to Priya: the plan, the saving, and the one assumption it rests on.",
          example: 'Swap D1 and D3. It saves 20 minutes a day. It assumes last week\'s times hold.',
        },
      },
      { say: "Next case: a hospital ward that has to cover every hour with enough nurses, where the people matter more than the math." },
    ],
    recap: [
      'Start from the request and the data, write down what the data means, and price today\'s plan as the baseline.',
      'An assignment model uses 0/1 variables, with one row sum and one column sum equal to 1.',
      'Real routing grows explosively with the number of places, so professionals use solvers and heuristics such as OR-Tools.',
      'A good handoff gives the plan, the saving against the baseline, and the assumptions that could flip it.',
    ],
    words: [
      { term: 'dispatcher', means: 'The person who decides which driver or vehicle does which job each day.' },
      { term: 'baseline', means: 'Today\'s plan and its cost, the number every saving is measured against.' },
      { term: 'heuristic', means: 'A rule that finds a very good answer fast without proving it is the best.' },
      { term: 'OR-Tools', means: 'Google\'s free open-source library for routing and other optimization problems.' },
      { term: 'handoff', means: 'The short message that passes a result and what it rests on to the person who acts on it.' },
    ],
    homework: {
      deed: 'Plan an errand tour and write a five-line handoff',
      how: '1. Pick home plus 4 places you really visit. 2. In a maps app, look up the travel time between each pair of places and write them in a table. 3. Price three different orders that start and end at home, including the order you would usually take. 4. Pick the shortest and compute your saving against the usual order. 5. Write a five-line handoff to a friend or family member: the order, the saving, and what it rests on (traffic, opening hours). Keep the table and the note. You do not have to drive it.',
      link: 'https://developers.google.com/optimization',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ise301-10',
    title: 'On the job: a hospital ward schedules its nurses',
    minutes: 14,
    goals: [
      'Model shift coverage as an integer program and prove a lower bound',
      'Check a staffing plan block by block',
      'Treat safety floors as hard rules and name what a real roster adds',
    ],
    steps: [
      {
        say: "Second case. A nurse manager has to cover every hour of the day. This is where operations research touches people, so we will keep the rules in view.",
        board: {
          title: 'Nurses needed on duty in each block',
          lines: [
            'Block 1, 12 AM to 6 AM: 6',
            'Block 2, 6 AM to 12 PM: 14',
            'Block 3, 12 PM to 6 PM: 12',
            'Block 4, 6 PM to 12 AM: 8',
          ],
        },
      },
      { say: "Lena manages a ward. In this simple version each nurse works one 12-hour shift, two blocks in a row, starting at midnight, 6 AM, noon or 6 PM." },
      { say: "Let x1 be nurses starting at midnight, x2 at 6 AM, x3 at noon, x4 at 6 PM. A 6 PM nurse covers block 4, then block 1 of the next day." },
      {
        say: "Each block's need becomes a constraint: the shifts covering it must add up to at least the need. We want the fewest nurses, in whole numbers.",
        board: {
          title: 'The staffing model',
          lines: [
            'minimize  x1 + x2 + x3 + x4',
            'block 1:  x4 + x1 ≥ 6        block 2:  x1 + x2 ≥ 14',
            'block 3:  x2 + x3 ≥ 12       block 4:  x3 + x4 ≥ 8',
            'all x whole numbers, x ≥ 0',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair of shift starts covers block 3, noon to 6 PM?',
          replies: ['x1 + x2', 'x2 + x3', 'x3 + x4', 'x4 + x1'],
          right: 1,
          why: 'A shift lasts two blocks. The 6 AM shift covers blocks 2 and 3, and the noon shift covers blocks 3 and 4. So block 3 is covered by x2 + x3.',
        },
      },
      {
        say: "Here is a neat lower bound. Every shift covers one block from {1, 3} and one from {2, 4}. So the total must cover each pair's needs at least once.",
        board: {
          title: 'A lower bound by pairing',
          lines: [
            'Each nurse covers one block of {1, 3} and one of {2, 4}',
            'Blocks 1 + 3 need 6 + 12 = 18, so staff ≥ 18',
            'Blocks 2 + 4 need 14 + 8 = 22, so staff ≥ 22',
            'At least 22 nurses, whatever the plan',
          ],
        },
      },
      { say: "Can 22 be reached? Try x = (6, 8, 4, 4). The blocks have 10, 14, 12 and 8 on duty. Every need is met with 22 nurses, so 22 is the answer." },
      { say: "Block 1 has 10 on duty against a need of 6. Other plans also total 22. A solver returns one; a manager picks by other rules, such as fairness." },
      {
        check: {
          ask: 'A plan has x1 = 5, x2 = 9, x3 = 2, x4 = 6, a total of 22. Does it meet the need?',
          replies: ['Yes, because 22 is the minimum', 'No: noon to 6 PM has only 11 on duty', 'No: 6 PM to midnight is short', 'No: 6 AM to noon is short'],
          right: 1,
          why: 'Check each block, not only the total. Block 3 is x2 + x3 = 9 + 2 = 11, under the need of 12. The other blocks are 11, 14 and 8, so only block 3 fails.',
        },
      },
      {
        say: "Real rosters add much more: skills (a ward needs qualified nurses, not just bodies), breaks, limits on consecutive shifts, rest, time-off requests.",
        board: {
          title: 'What a real roster adds',
          lines: [
            'Skills: enough qualified nurses in every block',
            'Rest: limits on consecutive shifts and hours',
            'Fairness: nights and weekends shared out',
            'Requests: leave and swaps, kept as rules or goals',
          ],
        },
      },
      { say: "Rules differ by place. Some states, such as California, set nurse-to-patient ratios by law, and hospitals have their own. The model knows none." },
      {
        say: "The ethics are plain. Safe-staffing minimums come from the hospital and the law. They are hard constraints, never something to trade against cost.",
        board: {
          title: 'Floors are rules, not costs',
          lines: [
            'The safe minimum goes in as the NEED',
            'Cost is what you minimize after the floor is met',
            'If the model says it is cheaper to go below: no',
            'Show your manager every assumption you made',
          ],
        },
      },
      {
        check: {
          ask: 'The model says 22 nurses meet the need, but the hospital\'s safe-staffing floors would need 24. What do you do?',
          replies: ['Use 22; the model is the model', 'Ignore the floors on slow nights', 'Round the cost down and move on', 'Put the safe floors in as the needs and solve again'],
          right: 3,
          why: 'The floors are not up for trading. They belong in the model as the needs, and the solver then finds the cheapest plan that respects them. A plan below a safe floor is not an answer.',
        },
      },
      { say: "In Excel's Solver, add a constraint with 'int' to make a cell whole, or 'bin' for yes-or-no. Show the result as a roster table people can read." },
      {
        lab: {
          title: 'Test staffing plans on the board',
          at: 0,
          intro: "Back at the demonstration table. The board shows four blocks as four rows of pegs, and each nurse is a bar that covers two blocks in a row.",
          steps: [
            { do: 'Hang x = (6, 8, 4, 4)', see: 'On duty: block 1 has 10, block 2 has 14, block 3 has 12, block 4 has 8. Every need is met with 22 nurses.' },
            { do: 'Take one nurse away: x = (6, 8, 4, 3)', see: 'Block 4 now has 4 + 3 = 7 against a need of 8. The block lights red. Twenty-one cannot work, matching the bound of 22.' },
            { do: 'Raise block 2\'s need from 14 to 16', ask: 'Using the pairing bound, what is the fewest nurses possible now?', replies: ['18', '22', '24', '26'], right: 2, why: 'Blocks 2 and 4 now need 16 + 8 = 24 and blocks 1 and 3 need 18. The larger pair gives the bound: at least 24.' },
            { do: 'Hang x = (6, 10, 2, 6) for the new need', see: 'On duty: 12, 16, 12 and 8. Every block is met with 24 nurses, so 24 is the answer.' },
          ],
          record: 'Write a plan that totals the minimum, and then the block that has the most spare nurses.',
          after: "Notice how one bound told us when to stop searching. That saves real time on bigger wards.",
        },
      },
      {
        solve: {
          title: 'A new set of needs',
          prompt: "The needs rise to 7, 15, 13 and 9 nurses in blocks 1 to 4. Using the pairing bound, what is the fewest nurses that could possibly cover them?",
          answer: 24,
          unit: 'nurses',
          hints: [
            'Pair blocks 1 and 3: 7 + 13. Pair blocks 2 and 4: 15 + 9.',
            'The bound is the larger of the two sums.',
          ],
          solution: 'Blocks 1 + 3 need 7 + 13 = 20. Blocks 2 + 4 need 15 + 9 = 24. The bound is the larger, 24. Check that it is reachable: x = (7, 8, 5, 4) gives blocks 11, 15, 13 and 9, so 24 works.',
          after: "Twenty-four, proved both ways: a bound and a plan that reaches it.",
        },
      },
      { pause: "Any questions? This is a toy ward. If you ever build a real roster, work with the people who will work it." },
      {
        explain: {
          ask: "In your own words: why is the safe-staffing minimum a hard rule in the model rather than part of the cost?",
          look: ['safe', 'floor', 'need', 'constraint', 'cost', 'patients'],
          model: "Safe staffing protects patients, so it is a requirement the plan must meet, not a price to weigh against savings. It goes in as the need, and cost is minimized only among plans that respect it.",
        },
      },
      { say: "Next case: a factory manager with three what-if questions, and a sensitivity report that answers them." },
    ],
    recap: [
      'Model coverage with one variable per shift start and one constraint per block: the shifts that cover it must add up to at least its need.',
      'A pairing bound proves a minimum: blocks that no single shift can both cover must be staffed separately, so take the larger pair.',
      'Check a plan block by block, not just by its total.',
      'Safe-staffing floors are hard constraints that go in as the needs. A real roster also adds skills, rest, fairness and requests.',
    ],
    words: [
      { term: 'coverage', means: 'Having enough people on duty in every block of time.' },
      { term: 'shift start', means: 'The time a work period begins, used here as a decision variable.' },
      { term: 'pairing bound', means: 'A lower bound found by adding the needs of blocks that no single shift can cover together.' },
      { term: 'integer constraint', means: 'A rule that a variable must be a whole number, entered as int in Solver.' },
    ],
    homework: {
      deed: 'Build a coverage plan for a place with shifts and prove the minimum',
      how: '1. Pick a place that needs coverage: a café, a library desk, or your own household\'s chore coverage. Use its posted busy times or ask one person who works there how many people they need at different times. 2. Split the day into four blocks and write the need in each. 3. Write the model with one variable for each shift start. 4. Find a pairing bound, then a plan that reaches it and check every block. 5. Write down two real rules a manager would add and who you would ask about them. Keep the page.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ise301-11',
    title: 'On the job: a boatyard owner asks what-if questions',
    minutes: 14,
    goals: [
      'Read the numbers of a solver\'s sensitivity report',
      'Answer buy-or-not questions with shadow prices and ranges',
      'Say when a range is exceeded and the model must be rerun',
    ],
    steps: [
      {
        say: "Third case, back at the boatyard. The model is solved. Now the owner asks questions that decide money, and a sensitivity report answers them.",
        board: {
          title: 'The owner\'s three questions',
          lines: [
            'Marta, the yard owner, asks:',
            '1. A temp offers 10 labor hours at $12 each. Worth it?',
            '2. A supplier sells 8 sheets of plywood at $15. Worth it?',
            '3. If the kayak profit falls, does the plan change?',
          ],
        },
      },
      { say: "In Excel, tick Sensitivity in the Solver Results box after a solve with Simplex LP. It writes a new sheet with two tables. Learn to read them." },
      {
        say: "Table one is the variable cells. Final value is the plan. The profit range tells how far each profit can move before the plan changes.",
        board: {
          title: 'Variable cells',
          lines: [
            'Name     Final  RedCost  Coeff  Incr  Decr',
            'Kayaks     20      0      50     10    10',
            'Canoes     30      0      40     10   6.67',
            'Kayak profit 50: plan holds from $40 to $60',
            'Canoe profit 40: plan holds from $33.33 to $50',
          ],
        },
      },
      {
        say: "Table two is the constraints. Shadow price is what one more unit of a limit is worth. Increase and Decrease give the range where it holds.",
        board: {
          title: 'Constraints',
          lines: [
            'Name      Final  Shadow  RHS  Incr  Decr',
            'Labor      120     10    120    30    20',
            'Plywood     50     20     50    10    10',
            'Labor price holds from 100 to 150 hours',
            'Plywood price holds from 40 to 60 sheets',
          ],
        },
      },
      {
        check: {
          ask: 'The kayak profit is $50, with allowable increase 10 and decrease 10. The plan stays the best for a kayak profit between:',
          replies: ['$40 and $60', '$50 and $60', '$30 and $70', '$10 and $90'],
          right: 0,
          why: 'The allowable increase and decrease are added to and taken from the current value: 50 − 10 = 40 and 50 + 10 = 60. Inside that range the same 20 and 30 are still best.',
        },
      },
      { say: "Question one. Ten extra labor hours is inside the labor range, which allows up to 30 more. Each hour is worth $10, so ten hours adds $100 in profit." },
      { say: "The temp costs 10 × $12 = $120 on top of the profit figures, which already include regular wages. So the net is $100 − $120 = −$20. The answer is no." },
      {
        check: {
          ask: 'Overtime costs $8 an hour, 20 extra hours, and the shadow price of labor is $10 (valid to +30). What is the net gain?',
          replies: ['$200', '$160', '$40', '−$40'],
          right: 2,
          why: 'Twenty hours is inside the range, so the gain is 20 × 10 = $200. The cost is 20 × 8 = $160. The net is $200 − $160 = $40, so overtime pays.',
        },
      },
      { say: "Question two. Eight sheets is inside the range of 10 more. At $20 a sheet the gain is $160. The cost is 8 × $15 = $120. Net +$40, so yes." },
      { say: "Question three. At a $45 kayak profit, inside 40 to 60, the plan stays at 20 and 30, and profit falls $5 per kayak. At $35 you must rerun." },
      {
        say: "Here is the reply you send. Each answer has a number, a yes or no, and the range it depends on. The owner can act on it in one read.",
        board: {
          title: 'Answers to the owner',
          lines: [
            '1. Temp labor: no. Adds $100, costs $120.',
            '2. Plywood: yes. Adds $160, costs $120, net +$40.',
            '3. Kayak profit: plan holds down to $40; below, rerun.',
            'All hold while only one number changes at a time.',
          ],
        },
      },
      { say: "That last line matters. Ranges are for changing one number alone. If two things change at once, such as labor and price, rerun the solver." },
      {
        check: {
          ask: 'A supplier offers 15 extra sheets, but the plywood range allows only 10 more. What is the right way to use the report?',
          replies: ['Multiply 15 by $20 anyway', 'Value the first 10 sheets at $20 and rerun the model for the rest', 'Ignore the offer', 'Divide the price by two'],
          right: 1,
          why: 'Past the range, the shadow price stops being right because a different corner takes over. Use the report for the part inside the range and rerun the solver for the full amount.',
        },
      },
      { say: "Be honest about what the numbers rest on. Prices and hours are estimates. Give ranges, and never hide a result because it is not the one hoped for." },
      {
        lab: {
          title: 'Read the report, then break it',
          at: 0,
          intro: "At the demonstration table the boatyard board sits beside its report. We will move the plywood limit and see where the shadow price stops being true.",
          steps: [
            { do: 'Raise plywood from 50 to 58 sheets', see: 'The plan moves to 4 kayaks and 54 canoes. Profit is 50(4) + 40(54) = $2,360, up $160 = 8 × $20. The shadow price held.' },
            { do: 'Raise plywood to 65 sheets', ask: 'The price would add 15 × $20 = $300. The board shows $2,400. Why?', replies: ['The board is broken', 'Past 60 sheets, labor is the only limit left, so extra plywood is worth nothing', 'Plywood costs more at 65 sheets', 'Canoes stop selling'], right: 1, why: 'At 60 sheets the plan is 0 kayaks and 60 canoes, and labor runs out. More plywood than that adds nothing, so only the first 10 sheets earned $20 each: $200.' },
            { do: 'Drop the kayak profit to $45', see: 'The plan stays at 20 kayaks and 30 canoes. Profit is 45(20) + 40(30) = $2,100, inside the range, so nothing is rebuilt.' },
            { do: 'Drop the kayak profit to $35', see: 'The plan jumps to 0 kayaks and 50 canoes with profit $2,000. We crossed the range, so the old plan is wrong.' },
          ],
          record: 'Write the one range from the report you would put at the top of a note to Marta, and why.',
          after: "Ranges tell you where a plan is safe. Outside them, rerun. That habit protects you from confident wrong answers.",
        },
      },
      {
        solve: {
          title: 'Net gain from the supplier',
          prompt: "The supplier sells 8 extra sheets at $15 each. The shadow price is $20 per sheet, valid up to 10 extra sheets. What is the net gain in dollars?",
          answer: 40,
          unit: 'dollars',
          hints: [
            'Gain = shadow price × sheets = 20 × 8.',
            'Subtract the cost, 8 × 15, from the gain.',
          ],
          solution: 'Gain: 20 × 8 = $160. Cost: 15 × 8 = $120. Net: 160 − 120 = $40. Eight sheets is inside the valid range of 10, so the price holds.',
          after: "A forty-dollar gain is small, but it is real, and it came without rebuilding anything.",
        },
      },
      {
        solve: {
          title: 'A price change inside the range',
          prompt: "The kayak profit rises from $50 to $55, inside its range. The plan stays at 20 kayaks and 30 canoes, with the canoe profit still $40. What is the new weekly profit?",
          answer: 2300,
          unit: 'dollars',
          hints: [
            'The plan does not change, only the price on each kayak.',
            '55 × 20 plus 40 × 30.',
          ],
          solution: '55(20) + 40(30) = 1,100 + 1,200 = $2,300. It is $100 more than before because each of 20 kayaks earns $5 more.',
          after: "Inside the range, the plan is steady and the profit is simple arithmetic.",
        },
      },
      { pause: "Any questions? Practice reading the report until the headings stop looking like a foreign language. Every solver gives you a version of this." },
      {
        note: {
          prompt: "Write a two-sentence answer to the owner's first question that gives a number and the range it depends on.",
          example: 'A temp adds $100 but costs $120, so no. This holds for up to 30 extra hours.',
        },
      },
      { say: "Next lesson: how to turn all this into a one-page memo someone with two minutes will actually read and act on." },
    ],
    recap: [
      'A sensitivity report has two tables: ranges for the objective coefficients, and shadow prices with ranges for the limits.',
      'Net value of buying more of a limit = shadow price × amount − its cost, but only inside the range.',
      'Ranges are for one change at a time. Outside a range, or with two changes together, rerun the solver.',
      'Answer each what-if with a number, a yes or no, and the range it depends on, and be honest about the estimates.',
    ],
    words: [
      { term: 'sensitivity report', means: 'A solver\'s sheet showing shadow prices and the ranges in which they and the plan stay valid.' },
      { term: 'allowable increase', means: 'How far a number can go up before the plan or price stops being valid.' },
      { term: 'allowable decrease', means: 'How far a number can go down before the plan or price stops being valid.' },
      { term: 'reduced cost', means: 'How much a variable not in the plan would hurt the objective per unit if forced in.' },
      { term: 'what-if question', means: 'A manager\'s question about how the answer changes if a number changes.' },
    ],
    homework: {
      deed: 'Test the boatyard model and answer three what-if questions',
      how: '1. Open your boatyard Solver file from lesson 2, or rebuild it (kayak profit 50, canoe 40; labor 3 and 2 against 120; plywood 1 and 1 against 50). 2. In Excel tick Sensitivity when Solver finishes. In Google Sheets, change one number at a time and rerun. 3. Record the profit with plywood at 58 and at 65, and with the kayak profit at 45 and at 35. 4. Compare the changes with the shadow price and ranges. 5. Write answers to the three questions on this lesson\'s board, each with a number, a yes or no, and the range. Save the file and the note.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ise301-12',
    title: 'From model to memo: telling the result',
    minutes: 12,
    goals: [
      'Write a decision memo that leads with the recommendation',
      'Translate solver words into plain language for a manager',
      'State assumptions and risks honestly, even when the answer is unwelcome',
    ],
    steps: [
      {
        say: "A model that nobody acts on is wasted. Today is the last skill of this unit: telling the result in a way a busy person can use.",
        board: {
          title: 'A decision memo, in order',
          lines: [
            '1. The recommendation, in one line',
            '2. The gain, with numbers',
            '3. What it rests on: your assumptions',
            '4. What could change it, and what to do then',
            '5. What you need from the reader',
          ],
        },
      },
      { say: "Marta has to decide by morning. She reads email on her phone between jobs and she has two minutes. Your memo must work in those two minutes." },
      { say: "Lead with the answer. Most readers see only the first lines. If the method comes first, the point is buried and the decision does not get made." },
      {
        say: "Compare two openings. The first tells how you worked. The second tells her what to do. Method belongs in an attachment for anyone who wants it.",
        board: {
          title: 'Two ways to open',
          lines: [
            'Weak: "We built a linear program in a spreadsheet..."',
            'Strong: "Build 20 kayaks and 30 canoes this week."',
            'Weak opens with how you worked',
            'Strong opens with what she should do',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best first line of a decision memo?',
          replies: ['Attached is my spreadsheet.', 'There are many ways to look at this.', 'We solved a linear program with Solver.', 'Build 20 kayaks and 30 canoes this week for about $2,200 profit.'],
          right: 3,
          why: 'The best opening states the decision and the payoff. The others give method or filler. A reader who stops after one line should still know what to do.',
        },
      },
      { say: "Translate the jargon. A manager does not need 'shadow price' or 'binding'. She needs what it means for her money and her week." },
      {
        say: "Here are the translations you will use most. If a word needs explaining to your reader, replace it with the idea.",
        board: {
          title: 'Say it in plain words',
          lines: [
            'Shadow price $20 → "each extra sheet adds about $20"',
            'Binding labor → "we use every labor hour"',
            'Range 40 to 60 → "this holds up to 60 sheets"',
            'Optimal → "the best plan we found"',
            'Infeasible → "we cannot do all of that at once"',
          ],
        },
      },
      { say: "The assumptions line is your protection. It says where the numbers came from and what you held fixed. If the plan is challenged, point to the line." },
      {
        check: {
          ask: 'Which belongs in the "what it rests on" part of the memo?',
          replies: ['The order of the simplex pivots', 'That boat profits and labor hours come from this month\'s records and may change', 'Your opinion of the spreadsheet', 'A reminder that the model is advanced'],
          right: 1,
          why: 'The reader needs to know which inputs the plan depends on and how fresh they are. Method details belong in an attachment, and opinions or boasts add nothing to a decision.',
        },
      },
      { say: "Name the risks and the response, for example: if the kayak profit falls below $40, the best plan changes, so I will rerun it. Give a trigger." },
      { say: "Honesty rules apply. Report unwelcome answers. Show uncertainty. Keep the file and version so others can reproduce it. Name who it affects." },
      {
        check: {
          ask: 'Your boss hopes for $2,500 of profit, but the model says $2,200. What do you send?',
          replies: ['$2,500; the boss knows the business', 'Both numbers with no explanation', '$2,200, plus what would have to be true to reach $2,500', 'Nothing until the numbers agree'],
          right: 2,
          why: 'Report what the model supports and show the gap honestly. Naming what would need to change, such as a higher price or more plywood, helps the boss and keeps your numbers believable.',
        },
      },
      { say: "Format helps: the decision in the subject line, under about 150 words, one small table, and an attachment named with a date and version." },
      {
        say: "Here is a sample memo that follows the order. Notice how little method it contains and how much of the reader's decision it carries.",
        board: {
          title: 'A short memo',
          lines: [
            'Subject: This week\'s build: 20 kayaks, 30 canoes',
            'Build 20 kayaks and 30 canoes. Expected profit: $2,200.',
            '8 more plywood sheets at $15 would add about $40.',
            'Based on this month\'s prices and hours, held fixed.',
            'If kayak profit falls below $40, I will rerun it.',
          ],
        },
      },
      { pause: "Any questions? Think of a recent decision you were asked to make. Would a memo like this have helped you decide?" },
      {
        code: {
          title: 'Write the memo to Marta',
          kind: 'write',
          prompt: "Write a short memo to Marta, the yard owner. Recommend building 20 kayaks and 30 canoes for about $2,200 profit. Add the plywood offer: 8 sheets at $15 add about $160 and net $40. Say what the plan rests on and what would change it. Use plain words with no solver jargon.",
          starter: "We formulated an LP and solved it with simplex. The optimum is x = 20, y = 30. The shadow price of plywood is 20.",
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
            { name: 'Gives the plan: 20 kayaks', uses: '20 kayaks', flags: 'i' },
            { name: 'Gives the plan: 30 canoes', uses: '30 canoes', flags: 'i' },
            { name: 'States the $2,200 profit', uses: '\\$2,200' },
            { name: 'Says what it rests on (based on or assumes)', uses: 'based on|assum', flags: 'i' },
            { name: 'No solver jargon', lacks: 'simplex|tableau|shadow|slack|\\bLP\\b', flags: 'i' },
          ],
          hints: [
            'Open with the decision: how many of each boat, and the profit.',
            'Second paragraph: the plywood offer. Eight sheets at $15 costs $120 and adds about $160.',
            'Third paragraph: what the plan is based on, and what price would make you rerun it.',
          ],
          solution: "Build 20 kayaks and 30 canoes this week. That plan uses every labor hour and every sheet of plywood and should earn about $2,200 in profit.\n\nBuying 8 more sheets of plywood at $15 each costs $120 and should add about $160 in profit, so it nets about $40. The gain holds up to 10 extra sheets.\n\nThis is based on this month's boat profits and labor hours, and it assumes they stay the same. If the kayak profit falls below $40, tell me and I will rerun the plan.",
          review: "A good memo opens with the decision and the payoff, uses plain words instead of solver jargon, gives the plywood number with its cost, and states what the plan is based on and what would change it. It stays short enough to read on a phone.",
          after: "That is a memo a busy owner can act on. Keep it as your template.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does a memo lead with the recommendation, and what does the assumptions line protect?",
          look: ['recommendation', 'first', 'decision', 'assumption', 'based on', 'rerun'],
          model: "A reader may stop after one line, so the recommendation goes first to make sure the decision gets made. The assumptions line says what the numbers rest on, which protects you and the reader when conditions change.",
        },
      },
      { say: "Unit three is done. You can read a case, model it, test it and tell it. Unit four is yours: one real project from plan to portfolio." },
    ],
    recap: [
      'A decision memo goes in order: the recommendation, the gain with numbers, what it rests on, what could change it, and what you need.',
      'Lead with the answer and put the method in an attachment. A reader who stops after one line should know what to do.',
      'Translate solver words into plain ideas: each extra sheet adds about $20, not a shadow price of 20.',
      'Be honest: report unwelcome answers, show uncertainty, name the assumptions, and keep a dated, versioned file.',
    ],
    words: [
      { term: 'recommendation', means: 'The thing you advise the reader to do, stated first.' },
      { term: 'assumption', means: 'A fact or number you held fixed in order to build the model.' },
      { term: 'trigger', means: 'A change in conditions that would make you rerun or revise the plan.' },
      { term: 'versioned file', means: 'A file named with a date or number so people know which copy is current.' },
    ],
    homework: {
      deed: 'Write a one-page decision memo and send it to a real person',
      how: '1. Use the boatyard (or a case of your own). Write a memo of under 150 words with the five parts: the recommendation, the gain, what it rests on, what could change it, and what you need. 2. Use plain words only. 3. Name your file with a date and version. 4. Send it by email or message to a friend or family member. 5. Ask them: what would you do after reading this, and what was unclear? Save their reply and note one change you would make.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ise301-13',
    title: 'Your project: plan a model of your own week',
    minutes: 13,
    goals: [
      'Choose a real decision of your own that a model can help with',
      'Gather the data with its sources and mark what is a guess',
      'Write the model on paper, predict its answer and name your gut plan',
    ],
    steps: [
      {
        say: "Unit four is yours. One project, four sittings, and you keep it. Today you plan it, so that building it is easy and checking it is honest.",
        board: {
          title: 'The project in four sittings',
          lines: [
            '13  Plan it: the decision, the data, the model on paper',
            '14  Build it: a spreadsheet model, solved and checked',
            '15  Test it: break it, stress it, improve it',
            '16  Finish it: memo, résumé line, interview story',
          ],
        },
      },
      { say: "The project: a model of how to spend limited weekly hours across two or three ways to earn, and what each extra hour is worth." },
      { say: "If you do not have a job, use another weekly choice with two or three options, a limit that stops you doing everything, and a number you care about." },
      {
        say: "We follow Maya, a student with 24 free hours a week for earning. Copy her facts. Yours will have different numbers, and that is the point.",
        board: {
          title: 'Maya\'s weekly facts',
          lines: [
            'Free hours for earning: 24 a week',
            'Tutoring: $24 per paid hour; each paid hour takes 1.5',
            '   hours of her time with prep; clients want at most 10',
            'Café shifts: $15 per hour; 1 hour each; at most 20 offered',
          ],
        },
      },
      { say: "Choosing the decision is half the work. It needs two or three options, a limit, and a number that makes one plan better than another." },
      {
        check: {
          ask: 'Which of these makes the best project for this class?',
          replies: ['Which friend I like best', 'Whether I will be happy', 'How to split 25 free hours a week between two part-time jobs and a study block', 'Where I might live in ten years'],
          right: 2,
          why: 'A good project has options you control, a limit, and a number to compare plans, like dollars or hours. The others have no clear limit or number a model could work with.',
        },
      },
      { say: "Gather data from sources, not memory: a pay stub or posted rate, your calendar for free hours, a message asking a client how many hours they want." },
      {
        say: "Write each number with its source and how sure you are. Mark a guess as GUESS, with a range. Honest data sheets make a model trusted.",
        board: {
          title: 'The data sheet',
          lines: [
            'Item                 Value    Source          Sure?',
            'Free hours           24       my calendar     sure',
            'Tutoring pay         $24/h    client messages sure',
            'Time per tutor hour  1.5 h    last 3 weeks    GUESS',
            'Café shifts offered  20 h     manager         sure',
          ],
        },
      },
      {
        say: "Now the model on paper, before any spreadsheet. Variables with units, one objective, a few constraints. Name every symbol.",
        board: {
          title: 'Maya\'s model',
          lines: [
            't = paid tutoring hours a week, c = paid café hours',
            'maximize  24t + 15c            (dollars a week)',
            'time:     1.5t + c ≤ 24        (her hours)',
            'demand:   t ≤ 10      shifts:  c ≤ 20',
            't ≥ 0,  c ≥ 0',
          ],
        },
      },
      {
        check: {
          ask: 'In Maya\'s model, what does the term 1.5t stand for?',
          replies: ['Dollars earned per tutoring hour', 'Hours of her own time used by t paid tutoring hours', 'The number of tutoring clients', 'Hours of café work'],
          right: 1,
          why: 'Each paid tutoring hour takes 1.5 hours of her time, prep included, so t paid hours use 1.5t of her 24 hours. Writing the unit beside the term shows what it is.',
        },
      },
      {
        say: "Predict before you solve. Tutoring pays $24 but costs 1.5 hours of her time: $16 per hour of time. The café pays $15. So tutoring first.",
        board: {
          title: 'Prediction by hand',
          lines: [
            'Value per hour of time: tutoring 24 ÷ 1.5 = $16',
            'Café: $15 per hour of time',
            'Fill tutoring to its cap: t = 10 uses 15 hours',
            'The other 9 hours go to the café: c = 9',
            'Guess: 24(10) + 15(9) = $375 a week',
          ],
        },
      },
      { say: "Write your gut plan before the model speaks. Maya's gut says 8 hours tutoring and 12 at the café. That uses 12 + 12 = 24 hours, so it is feasible." },
      { say: "Keep the scope small. Two or three choices, one objective, three to five constraints. A small model you finish is worth more than a big one you drop." },
      {
        check: {
          ask: 'Your first draft has nine decision variables and twenty constraints. What is the best move?',
          replies: ['Cut to the two or three choices that matter most, finish, then add detail', 'Keep all of it; more detail is always better', 'Delete the constraints', 'Wait until you have more data'],
          right: 0,
          why: 'A model you can finish, check and explain beats a huge one you cannot. Start small, make it work, then add what the first version shows you are missing.',
        },
      },
      { say: "Keep it safe. This is your own time, with no real money at risk and no promises to anyone. Treat sleep, study and health as floors, not trades." },
      {
        solve: {
          title: 'Does the gut plan fit?',
          prompt: "Maya's gut plan is 8 paid tutoring hours and 12 paid café hours. How many hours of her own time does it use? She has 24.",
          answer: 24,
          unit: 'hours',
          hints: [
            'Tutoring uses 1.5 hours of her time per paid hour: 1.5 × 8.',
            'Add the 12 café hours.',
          ],
          solution: 'Time = 1.5(8) + 12 = 12 + 12 = 24 hours, exactly her limit. The plan is feasible, with no spare time. Pay is 24(8) + 15(12) = 192 + 180 = $372.',
          after: "Feasible, using every hour, and worth $372. Our prediction was $375, so let's see whether the model agrees.",
        },
      },
      {
        solve: {
          title: 'Value of an hour of time',
          prompt: "Tutoring pays $24 per paid hour and each paid hour takes 1.5 hours of Maya's time. What does tutoring pay per hour of her time, in dollars?",
          answer: 16,
          unit: 'dollars per hour',
          hints: [
            'Divide the pay by the time it takes.',
            '24 ÷ 1.5.',
          ],
          solution: '24 ÷ 1.5 = $16 per hour of her time. The café pays $15 per hour of time (1 hour each), so tutoring is better until clients stop wanting more.',
          after: "Comparing pay per hour of your own time is the key to the whole model.",
        },
      },
      { pause: "Any questions? If your decision does not have a clear number to maximize, say so now. We can find one." },
      {
        note: {
          prompt: "In two sentences write your project: the decision, your two or three options, the limit, and the number you will maximize.",
          example: 'Split 20 free hours between tutoring and delivery to earn the most a week.',
        },
      },
      { say: "Next time you build it in a spreadsheet and check it. Bring your data sheet and your paper model." },
    ],
    recap: [
      'Choose a real decision with two or three options, a limit, and a number that ranks plans.',
      'Gather data with sources, mark guesses, and write the model on paper with units before touching a spreadsheet.',
      'Predict the answer by hand, using value per hour of your own time, and write your gut plan before the model speaks.',
      'Keep the scope small and the project safe: your own time, no real money at risk, health as a floor.',
    ],
    words: [
      { term: 'data sheet', means: 'A table of every input with its source and how sure you are of it.' },
      { term: 'gut plan', means: 'The plan you would pick by instinct, written down to compare against the model.' },
      { term: 'scope', means: 'How much your model tries to cover; small enough to finish and check.' },
      { term: 'value per hour of time', means: 'What an activity pays divided by the hours of your own time it uses.' },
    ],
    homework: {
      deed: 'Plan your project: decision, data sheet, paper model, prediction',
      how: '1. Choose your weekly decision: two or three ways to use a limited number of hours, with a number to maximize. 2. Make a data sheet: each input, its source, and whether it is sure or a GUESS (with a range). 3. Write the model on paper: variables with units, one objective, three to five constraints, x ≥ 0. 4. Predict the answer by hand using value per hour of your time. 5. Write your gut plan and its value. Keep the page; you build it next lesson.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ise301-14',
    title: 'Your project: build it in a spreadsheet and check it',
    minutes: 14,
    goals: [
      'Lay out a model in a spreadsheet with inputs, changing cells and formulas',
      'Solve it with Solver and read which limits bind',
      'Check the answer by hand and catch typical build mistakes',
    ],
    steps: [
      {
        say: "Today you turn the paper model into a working sheet. The goal is a layout where every number is typed once and every result can be traced.",
        board: {
          title: 'A layout that stays honest',
          lines: [
            'Inputs: typed once, in their own cells',
            'Changing cells: the hours the solver will choose',
            'Formulas: SUMPRODUCT, never numbers typed inside',
            'Notes: source, date and version of the file',
          ],
        },
      },
      {
        say: "Here is Maya's sheet. The changing cells hold t and c. The pay row and the time row hold the coefficients. The limits live in their own cells.",
        board: {
          title: 'Maya\'s sheet',
          lines: [
            'Row 2 hours:  B2 = t,  C2 = c      (changing cells)',
            'Row 3 pay:    B3 = 24, C3 = 15   D3 = SUMPRODUCT → maximize',
            'Row 4 time:   B4 = 1.5, C4 = 1   D4 ≤ E4 = 24',
            'Caps: B2 ≤ 10 and C2 ≤ 20, with the 10 and 20 in cells',
          ],
        },
      },
      { say: "Color the cells you may change, put units in the headings, and keep a notes block. In a month you will not remember why a number is there." },
      { say: "Before you press Solve, say your prediction aloud: about $375. A result you expected is easy to trust. One you did not expect needs a reason." },
      {
        say: "In Solver, set the objective to D3 as Max, the changing cells to B2:C2. Add the three limits, tick the non-negative box, pick Simplex LP, solve.",
        board: {
          title: 'Solver setup',
          lines: [
            'Set objective: D3, to Max',
            'By changing cells: B2:C2',
            'Constraints: D4 ≤ E4,  B2 ≤ 10,  C2 ≤ 20',
            'Tick: Make Unconstrained Variables Non-Negative',
            'Method: Simplex LP',
          ],
        },
      },
      { say: "Read the Solver Results box. 'Solver found a solution' is not a verdict on your model. It only means the math ran on what you typed." },
      {
        check: {
          ask: 'Maya\'s sheet returns t = 10, c = 9 and $375, matching her hand prediction. What should she do next?',
          replies: ['Stop; matching means it is right', 'Try a plan she knows is impossible and check each limit by hand at the answer', 'Raise every limit', 'Delete her hand work'],
          right: 1,
          why: 'A match is good news, but it can hide a missing limit. Test one impossible plan and verify the limits by hand at the answer, so you trust the model and not only the number.',
        },
      },
      { say: "Check by hand. Time: 1.5(10) + 9 = 24, full. Demand: 10, full. Shifts: 9 of 20. Pay: 240 + 135 = $375. Two limits bind; one has slack." },
      {
        say: "Read the answer as a sentence a person could act on, with the binding limits named. That is what you will put in your memo.",
        board: {
          title: 'Reading the answer',
          lines: [
            'Plan: tutor 10 h, café 9 h, pay $375 a week',
            'Binding: her 24 hours and the tutoring cap of 10',
            'Slack: 11 café hours still on offer',
            'Her gut plan (8, 12) earns $372: only $3 less',
          ],
        },
      },
      {
        check: {
          ask: 'At t = 10, c = 9, which of Maya\'s limits are binding?',
          replies: ['Her 24 hours and the tutoring cap', 'Only the café cap', 'All three', 'None of them'],
          right: 0,
          why: 'Time is 1.5(10) + 9 = 24 and tutoring is 10, both at their limits. The café uses 9 of 20 hours, so it has slack. A binding limit is one where more would help.',
        },
      },
      { say: "Keep a screenshot of the Solver box. It records your method for anyone who later asks how you got the number." },
      { say: "Save the file with a version in its name, like week_plan_v1, and keep a copy before every change. Note the date and source of each input." },
      { say: "Common build mistakes: numbers typed inside formulas, mixed units, a missing cap, the non-negative box unticked, pay and time rows swapped." },
      {
        check: {
          ask: 'Solver returns t = 16, c = 0 and $384 for Maya. What is the most likely mistake?',
          replies: ['Café pays more than tutoring', 'Her 24 free hours is too few', 'The tutoring cap of 10 was left out', 'Solver is broken'],
          right: 2,
          why: 'Without the cap, tutoring ($16 per hour of her time) beats the café ($15), so Solver fills all 24 hours: t = 16, pay $384. It is the correct answer to the wrong model.',
        },
      },
      {
        lab: {
          title: 'Build the sheet, then break it',
          at: 0,
          intro: "At the demonstration table, Maya's sheet is laid out in beads and strings. We will solve it, then break it on purpose to see the mistakes.",
          steps: [
            { do: 'Solve Maya\'s sheet as built', see: 'Tutoring reads 10 hours and café 9. Pay reads $375. Time is full at 24 and the tutoring cap is full at 10. This is version 1.' },
            { do: 'Delete the tutoring cap and solve', ask: 'What does the solver report now?', replies: ['t = 10, c = 9, $375', 't = 16, c = 0, $384', 't = 0, c = 24, $360', 'An error message'], right: 1, why: 'With no cap, each hour of her time earns $16 from tutoring against $15 from the café, so she tutors 16 paid hours. Clients do not want that many, so the model is wrong.' },
            { do: 'Type 90 (minutes) for time per paid tutoring hour', see: 'Solver returns t = 0.04 and c = 20, about $301. It solved the problem you typed, not the one you meant. Mixed units fooled it without a single warning.' },
            { do: 'Enter her gut plan 8 and 12 and compare', see: 'The gut plan reads $372, feasible. The model\'s $375 is only $3 better. The model confirms common sense and says why.' },
          ],
          record: 'Write the mistake that surprised you most and how you would catch it in your own sheet.',
          after: "Notice that none of the mistakes made the solver complain. You catch them with the habits from unit two: hand checks and smoke tests.",
        },
      },
      {
        solve: {
          title: 'Spare shifts',
          prompt: "At Maya's optimum she works 9 paid café hours and the café offers 20. How many offered café hours are left unused?",
          answer: 11,
          unit: 'hours',
          hints: [
            'Offered minus used.',
            '20 − 9.',
          ],
          solution: '20 − 9 = 11 hours. The café limit is not binding: more café hours would not raise her pay, because her own 24 hours run out first.',
          after: "Slack tells you where more supply would not help. That is useful to know before asking for more shifts.",
        },
      },
      {
        solve: {
          title: 'Price another plan',
          prompt: "Check a different feasible plan: 6 paid tutoring hours and 15 paid café hours. What is the weekly pay?",
          answer: 369,
          unit: 'dollars',
          hints: [
            'Tutoring 6 × $24, café 15 × $15.',
            '144 plus 225. Time check: 1.5(6) + 15 = 24.',
          ],
          solution: 'Pay = 24(6) + 15(15) = 144 + 225 = $369. Time = 1.5(6) + 15 = 24, so it is feasible. It is $6 less than the optimum of $375.',
          after: "Feasible but not best. Pricing a few plans by hand keeps you honest about what the solver is doing.",
        },
      },
      { pause: "Any questions? If your own sheet gives a surprising answer, check the units first. They cause more trouble than anything else." },
      {
        note: {
          prompt: "Write your own sheet's data block: each input, where it came from, and the date. Mark any guess.",
          example: 'Tutoring pay $24 per hour, from the client\'s message on Dec 1. Time per hour 1.5 is a guess.',
        },
      },
      { say: "Next lesson we try to break your model on purpose, and then improve it with one real addition." },
    ],
    recap: [
      'Lay out inputs, changing cells and SUMPRODUCT formulas in separate blocks, with units in the headings and notes on sources and version.',
      'After solving, check each limit by hand at the answer and name which limits bind and which have slack.',
      'A solver will happily solve a wrong model. A missing cap or mixed units gives a confident wrong answer.',
      'Save versions, and compare the model\'s plan with your gut plan, since the gap is part of the story.',
    ],
    words: [
      { term: 'changing cells', means: 'The spreadsheet cells the solver is allowed to change to find the best plan.' },
      { term: 'binding limit', means: 'A limit that is fully used at the best plan.' },
      { term: 'slack', means: 'The unused part of a limit at the best plan.' },
      { term: 'version', means: 'A numbered copy of a file, so you can go back and see what changed.' },
    ],
    homework: {
      deed: 'Build your project in a spreadsheet, solve it and check it by hand',
      how: '1. In Excel or Google Sheets, lay out your model: inputs in their own cells, changing cells, SUMPRODUCT formulas, limits in cells. 2. Run Solver (Simplex LP in Excel, the linear engine in Google Sheets; non-negative variables) and record the plan and value. 3. Check each limit by hand at the answer and write which are binding and which have slack. 4. Compare with your prediction and your gut plan. 5. Save the file as v1 with a notes block (sources and date) and take a screenshot of the Solver box.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ise301-15',
    title: 'Your project: test it, stress it and improve it',
    minutes: 14,
    goals: [
      'Test a model with extreme inputs and read its ranges',
      'Add a yes-or-no choice and compare the cases honestly',
      'Check the plan against real life and keep a change log',
    ],
    steps: [
      {
        say: "A model is not finished when it solves. It is finished when you have tried to break it and it held. Today we test, stretch and improve Maya's.",
        board: {
          title: 'Four tests before you trust it',
          lines: [
            '1. Hand check at the answer (done)',
            '2. Extreme inputs: zero, huge, tiny',
            '3. Ranges: what moves the answer, what does not',
            '4. Reality: would I actually follow this plan?',
          ],
        },
      },
      { say: "Extreme inputs show whether the model behaves sensibly. Predict first, then run. If you are surprised, the model or your expectation is wrong." },
      {
        say: "With 0 free hours the plan must be nothing. With 35 free hours, tutoring and the café both hit their caps. With more than 35, nothing changes. Why?",
        board: {
          title: 'Extreme-input tests',
          lines: [
            'Free hours 0: plan (0, 0), pay $0',
            'Free hours 35: plan (10, 20), pay $540',
            'Free hours 100: still (10, 20), pay $540',
            'The caps (10 and 20) stop growth, not the solver',
          ],
        },
      },
      {
        check: {
          ask: 'With 100 free hours, Maya\'s model stops at $540. What stops it?',
          replies: ['The solver gives up', 'Her hourly rates fall', 'The model is wrong', 'The two caps: 10 tutoring hours and 20 café hours on offer'],
          right: 3,
          why: 'Each activity has a limited supply: clients want 10 hours and the café offers 20. Once both are used, extra free time has nowhere to go: 24(10) + 15(20) = $540.',
        },
      },
      {
        say: "Now the ranges, from a sensitivity report or by rerunning. They tell you what to watch in real life, and what is safe to ignore.",
        board: {
          title: 'Maya\'s ranges',
          lines: [
            'Extra free hour: +$15 (holds from 15 to 35 hours)',
            'Extra tutoring client-hour: +$1.50 (cap 2.67 to 16)',
            'Tutoring pay: plan holds at $22.50 or more',
            'Café pay: plan holds up to $16 an hour',
          ],
        },
      },
      { say: "An extra free hour is worth $15, the café wage, since that is where it would go. Buying an hour back for under $15 pays, up to 35 hours." },
      {
        check: {
          ask: 'A friend offers to take Maya\'s chores for $12 per hour freed. A free hour is worth $15 to her, valid up to 35 hours. What is the net?',
          replies: ['−$3 per hour', '+$12 per hour', '+$3 per hour, for up to 11 more hours', '+$27 per hour'],
          right: 2,
          why: 'Each freed hour earns $15 and costs $12, so net +$3. The price holds up to 35 free hours, and she has 24, so up to 11 more hours are worth buying.',
        },
      },
      { say: "Now add something real. Maya could run a weekend stall: $20 an hour, up to 8 paid hours, plus 2 hours of set-up and travel if she runs it at all." },
      {
        say: "That is a yes-or-no choice with a fixed cost, as in lesson four. Let w be 1 if she runs the stall and 0 if not, and s be the paid stall hours.",
        board: {
          title: 'Adding a yes-or-no choice',
          lines: [
            'w = 1 if she runs the stall, else 0;  s = paid stall hours',
            's ≤ 8w           (no stall means no stall hours)',
            'time:  1.5t + c + s + 2w ≤ 24',
            'maximize  24t + 15c + 20s',
          ],
        },
      },
      {
        check: {
          ask: 'In the stall model, what does the constraint s ≤ 8w do when w = 0?',
          replies: ['Allows 8 stall hours anyway', 'Does nothing', 'Forces w to be 8', 'Forces s = 0, so no stall means no paid stall hours'],
          right: 3,
          why: 'If w = 0 the right side is 0, so s must be 0. If w = 1 the right side is 8, so up to 8 stall hours. The 2-hour set-up is charged only when w = 1.',
        },
      },
      { say: "Solve both cases. With w = 0 you have the old plan, $375. With w = 1 the stall takes 10 hours, leaving 14 for tutoring: 9.33 paid hours." },
      {
        say: "Stall pay is 8 × $20 = $160, tutoring 9.33 × $24 = $224, and no café hours. Compare the two cases side by side. This is branch and bound by hand.",
        board: {
          title: 'Compare the two cases',
          lines: [
            'w = 0: tutor 10, café 9: $375',
            'w = 1: stall 8, tutor 9.33, café 0: $160 + $224 = $384',
            'The stall adds about $9 a week for 2 hours of set-up',
            'Worth it? That depends on whether she will do it',
          ],
        },
      },
      { say: "Now the reality check. 9.33 tutoring hours is not a schedule. Turn it into whole hours on real days and ask whether you will really follow it." },
      { say: "Keep a change log. Version 1 is the simple model; version 2 adds the stall. For each, write what changed, why, and what happened to the answer." },
      {
        lab: {
          title: 'Break your own model on the board',
          at: 0,
          intro: "At the demonstration table, Maya's sheet is laid out again. We will push its inputs to extremes and run both stall cases before we trust it.",
          steps: [
            { do: 'Set the free hours to 0', see: 'Both bars go flat. The plan is (0, 0) and pay is $0, as it should be with no time.' },
            { do: 'Set the free hours to 40', ask: 'What does the pay read?', replies: ['$600', '$540', '$504', '$375'], right: 1, why: 'The plan caps at 10 tutoring and 20 café hours: 24(10) + 15(20) = $540. Extra free hours past 35 have no work to go to.' },
            { do: 'Run the stall as w = 0, then w = 1', see: 'With w = 0 the board shows $375. With w = 1 it shows stall 8, tutoring 9.33, $384. The stall adds $9, for 2 extra hours of set-up.' },
            { do: 'Round the stall plan to whole hours', see: 'The best whole-hour plan is tutor 8, café 2, stall 8: $382. Rounding costs $2 of the $384, and you can put it on a calendar.' },
          ],
          record: 'Write the test that taught you the most about your own model, and what you changed because of it.',
          after: "A model that survives extremes, ranges and a reality check is one you can defend.",
        },
      },
      {
        solve: {
          title: 'Use the free-hour price',
          prompt: "Maya\'s free hours rise from 24 to 28, inside the valid range of 15 to 35. A free hour is worth $15. What is her new weekly pay?",
          answer: 435,
          unit: 'dollars',
          hints: [
            'Four more hours, each worth $15.',
            '375 + 4 × 15. Check: t = 10 uses 15 hours, c = 13 more: 240 + 195.',
          ],
          solution: 'Gain = 15 × 4 = $60, so 375 + 60 = $435. Check: tutoring 10 uses 15 hours, leaving 13 for the café: 24(10) + 15(13) = 240 + 195 = $435. Both agree.',
          after: "Two ways to the same answer. That is the confidence you want before you send a number.",
        },
      },
      {
        solve: {
          title: 'The stall case',
          prompt: "With the stall (w = 1), 10 of Maya's 24 hours go to the stall and its set-up and the stall pays $160. The other 14 hours go to tutoring at 1.5 hours per paid hour, $24 each. What is her total weekly pay?",
          answer: 384,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Paid tutoring hours = 14 ÷ 1.5 = 9.33.',
            'Tutoring pay = 9.33 × 24 = 224. Add the stall\'s 160.',
          ],
          solution: 'Tutoring: 14 ÷ 1.5 = 9.33 paid hours, so 9.33 × 24 = $224. Add the stall pay of $160: 224 + 160 = $384. It beats $375 by $9.',
          after: "Nine dollars better on paper. Whether it is worth a Saturday is your call, and that is exactly what a model is for.",
        },
      },
      { pause: "Any questions? Think about which test you would run first on your own model, and why." },
      {
        explain: {
          ask: "In your own words: why test a model with extreme inputs, and what do you do when the result surprises you?",
          look: ['extreme', 'zero', 'surprise', 'expect', 'wrong', 'check'],
          model: "Extreme inputs show whether the model behaves sensibly where you know the answer, such as zero hours giving zero pay. If a result surprises you, either the model or your expectation is wrong, so check the inputs and limits by hand to find out which.",
        },
      },
      { say: "Last sitting next: finish the project and learn to show it, on a résumé, in a portfolio and in an interview." },
    ],
    recap: [
      'Test with extreme inputs where you know the answer, such as zero hours or very many, and find out whether a surprise is the model or your expectation.',
      'Read the ranges to learn what to watch: an extra free hour here is worth the café wage, up to a limit.',
      'A yes-or-no choice with a fixed cost, s ≤ 8w, is solved by running both cases and comparing.',
      'Turn the plan into whole hours on real days, check it against your calendar, and keep a change log of every version.',
    ],
    words: [
      { term: 'extreme-input test', means: 'Running a model with zero, huge or tiny inputs to see whether it behaves sensibly.' },
      { term: 'fixed cost', means: 'A cost paid once if you do something at all, however much of it you do.' },
      { term: 'both-cases check', means: 'Solving a model once with a yes-or-no choice set to 0 and once to 1 and comparing.' },
      { term: 'change log', means: 'A dated list of what changed in each version of a model, and why.' },
    ],
    homework: {
      deed: 'Test and improve your project model and keep a change log',
      how: '1. Open your v1 sheet. Run three extreme tests: zero of your main limit, a huge value, and a tiny rate. Predict each result first and note any surprise. 2. Read the ranges (Excel\'s Sensitivity Report, or rerun with one change at a time) and write the two numbers worth watching. 3. Add one real improvement, such as a yes-or-no choice or a missing limit, as version 2, and compare the two plans. 4. Check the plan against your calendar. 5. Write the change log: what changed, why, and what happened to the answer. Save both versions.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ise301-16',
    title: 'Your project: finish it, show it and take it further',
    minutes: 13,
    goals: [
      'Write the memo, a résumé line and a thirty-second story for your project',
      'Show the work honestly, including where it only confirmed common sense',
      'Name what to learn next and one step you will take',
    ],
    steps: [
      {
        say: "Your model works and has survived tests. Today you turn it into something you can show a teacher, a manager or an interviewer.",
        board: {
          title: 'Finishing: four pieces',
          lines: [
            'A one-page memo, in the order from lesson 12',
            'The spreadsheet, with notes, version and change log',
            'One résumé line: verb, what, tool, result',
            'A thirty-second story for interviews',
          ],
        },
      },
      {
        say: "Memo first. Maya writes hers to herself and a roommate. Notice how plain it is, and how honest about the small gain.",
        board: {
          title: 'Maya\'s one-page memo',
          lines: [
            'Do this: tutor 10 hours and work 9 café hours: $375/week',
            'Gain over my gut plan (8 and 12): only $3. Gut was close',
            'Rests on: 24 free hours, a client cap of 10, 1.5 h per hour',
            'Rerun if tutoring pay falls below $22.50 or caps change',
          ],
        },
      },
      { say: "Honest findings are part of the job. If your gut was nearly as good, say so, and say what the model added: the why and the numbers to watch." },
      {
        check: {
          ask: 'Maya\'s model beat her gut plan by only $3. What should her memo say?',
          replies: ['Hide it; it makes the model look weak', 'Say so: her instinct was near-best, and the model adds the reason and what to watch', 'Change the numbers until the gap is bigger', 'Skip the memo'],
          right: 1,
          why: 'Reporting a small gain honestly builds trust. The model still gave her the reason and the ranges to watch, which instinct alone could not. Bending numbers to look impressive would destroy that trust.',
        },
      },
      { say: "Keep the memo to one page, about 200 words. If it runs longer, move the detail into the attachment." },
      { say: "Practice is part of finishing. Say the memo's first line and your story aloud once. Spoken words read differently from written ones." },
      {
        say: "The résumé line. Start with a verb, say what you did, name the tool, and give a result. It must be true and checkable.",
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: "Used Excel for optimization"',
            'Strong: "Modeled my weekly work hours in Excel Solver,',
            '  tested what-if cases, and found a $375 weekly plan"',
            'Verb, what, tool, result: all true, all checkable',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best résumé bullet for this project?',
          replies: ['Worked with optimization', 'Expert in linear programming', 'Good with math', 'Modeled weekly work hours in Excel Solver; tested what-ifs; plan earns $375 a week'],
          right: 3,
          why: 'It has a verb, names the tool, and gives a specific result. The others are vague claims no one can check, and "expert" is a claim you should not make about a first project.',
        },
      },
      { say: "Portfolio: one folder with the memo, the spreadsheet and the change log. If you share it, round the numbers and remove private details." },
      {
        say: "The interview story takes thirty seconds, in four beats: situation, what you did, the result, and what you would do next. Practice it aloud.",
        board: {
          title: 'A 30-second story',
          lines: [
            'Situation: 24 free hours, two ways to earn',
            'Action: modeled it, checked it three ways',
            'Result: a $375 plan; a free hour is worth $15',
            'Next: add the stall, rerun each term',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what your model got wrong. What is the best answer?',
          replies: ['Nothing; it was exact', 'I do not remember', 'It assumed fixed rates and hours; I tested ranges and named what would make me rerun it', 'The solver caused the errors'],
          right: 2,
          why: 'Every model is a simplification. Naming its assumptions and showing what you did about them proves you understand the limits, which is what the question is testing.',
        },
      },
      {
        say: "What next? For bigger models, learn Python with SciPy or PuLP. For routing, Google's OR-Tools. For uncertainty, simulation (ISE 303).",
        board: {
          title: 'What to learn next',
          lines: [
            'Code it: Python with SciPy or PuLP',
            'Routing and scheduling: Google OR-Tools',
            'Uncertainty and queues: simulation (ISE 303)',
            'Read: an introductory operations research text',
          ],
        },
      },
      { say: "INFORMS is the professional society for operations research, with free student resources. Check its site for what it offers now." },
      { say: "A model is a living file. Next term, update the numbers and rerun it. Keeping a model current is worth more than the first build." },
      {
        lab: {
          title: 'Rehearse the demonstration',
          at: 0,
          intro: "Last visit to the demonstration table. We will rehearse how you would present Maya's model to someone who has two minutes.",
          steps: [
            { do: 'Say the recommendation in one breath', see: 'Tutor 10 hours, café 9 hours, about $375 a week. If it took more than ten seconds, cut words until it does not.' },
            { do: 'Name what the plan rests on', ask: 'Which assumption matters most for Maya\'s plan?', replies: ['Tutoring pay stays at $22.50 an hour or more', 'The color of the sheet', 'Her bus pass price', 'The font'], right: 0, why: 'Below $22.50 an hour the plan changes, so that is the one number to watch. Name what could actually change the decision, not everything you assumed.' },
            { do: 'Show the change log', see: 'Version 1 is the simple plan at $375. Version 2 adds the stall at $384. Each line says what changed and why. A reader sees your thinking at once.' },
            { do: 'Say what you would do next', see: 'Rerun each term with new rates, and test the stall for two weekends. A next step shows you see the model as a tool, not a trophy.' },
          ],
          record: 'Write your own recommendation in one sentence, and the one assumption you would warn a listener about.',
          after: "Short, honest and specific. That is how people who do this work present it.",
        },
      },
      {
        solve: {
          title: 'How far can the rate fall?',
          prompt: "Maya's plan holds as long as tutoring pays at least $22.50 an hour. It pays $24 now. By how many dollars an hour could the rate fall before she must rerun the model?",
          answer: 1.5,
          unit: 'dollars per hour',
          hints: [
            'Subtract the threshold from the current rate.',
            '24 − 22.50.',
          ],
          solution: '24 − 22.50 = $1.50 an hour. If tutoring pay drops more than that, a different plan becomes best and the model must be rerun. That is the trigger in her memo.',
          after: "A trigger with a number is what makes a memo useful after the day you send it.",
        },
      },
      {
        solve: {
          title: 'What the model adds over a term',
          prompt: "The model\'s plan earns $3 a week more than Maya's gut plan. Over a 15-week term, how many dollars is that?",
          answer: 45,
          unit: 'dollars',
          hints: [
            'Weekly gain times weeks.',
            '3 × 15.',
          ],
          solution: '3 × 15 = $45 over the term. Small, and worth saying plainly. The bigger value was knowing why the plan works and what to watch.',
          after: "Honest numbers, even small ones, make your claims believable.",
        },
      },
      { pause: "Any questions? Before you leave, decide which of the four pieces you will finish first, and when." },
      {
        explain: {
          ask: "In your own words: why is it good to say honestly that a model only confirmed common sense, and what does the model still add?",
          look: ['honest', 'trust', 'gut', 'confirm', 'reason', 'range'],
          model: "Saying so builds trust, because inflated claims fall apart under questions. Even when the model matches instinct, it gives the reason, the numbers to watch and the trigger for rerunning, which instinct cannot.",
        },
      },
      { say: "That finishes Operations Research: frame a decision, solve it, test it, tell it, keep it. Next is ISE 302, Quality & Statistical Process Control." },
    ],
    recap: [
      'Finish with four pieces: an ordered one-page memo, a clean spreadsheet with notes and change log, one résumé line, and a thirty-second story.',
      'Report honestly, including a small gain over your gut plan, and name the trigger that would make you rerun.',
      'A good résumé line has a verb, what you did, the tool and a result, all true and checkable.',
      'Keep the model living: update the numbers and rerun. To go further, learn Python (SciPy, PuLP), OR-Tools and simulation.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your work that you can show, such as a memo, a model and a log.' },
      { term: 'trigger', means: 'A named change in conditions that tells you to rerun a model.' },
      { term: 'résumé bullet', means: 'One line that says what you did, with what tool, and with what result.' },
      { term: 'INFORMS', means: 'The professional society for operations research and analytics.' },
    ],
    homework: {
      deed: 'Finish your project: memo, résumé line, story, and tell it to someone',
      how: '1. Write a one-page memo (under 200 words) in the order from lesson 12, with your recommendation, the gain over your gut plan (even if small), what it rests on, and a trigger for rerunning. 2. Write one résumé line with a verb, what you did, the tool and a result. 3. Write your thirty-second story in four beats and tell it out loud to a real person; ask what was unclear. 4. Put the memo, the spreadsheet (v1 and v2) and the change log in one folder. 5. Write down one next thing to learn and when you will start it.',
      link: 'https://www.informs.org',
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
  {
    ask: 'A draft limit reads 3x + 20y ≤ 5. Here x is a job of 3 hours, y is a job of 20 minutes, and the limit is 5 hours. What is wrong?',
    replies: ['Nothing; the units agree', '20 minutes is one third of an hour, so 20 should be 1/3', 'The sign should be ≥', 'x should be negative'],
    right: 1,
    why: 'Every coefficient must use the unit of the limit. Twenty minutes is 1/3 of an hour, so the constraint is 3x + (1/3)y ≤ 5. Mixed units still solve, to a wrong answer.',
  },
  {
    ask: 'Maximize 2x + 3y subject to x + y ≤ 5, x ≤ 3, x, y ≥ 0. The corners are (0,0), (3,0), (3,2) and (0,5). Which is best?',
    replies: ['(0, 0)', '(3, 0)', '(3, 2)', '(0, 5)'],
    right: 3,
    why: 'The values of 2x + 3y are 0, 6, 12 and 15. The corner (0, 5) gives 15, the largest. Evaluate every corner; do not stop at the one where two limits meet.',
  },
  {
    ask: 'In a simplex tableau the entering column is 4, −2 and 3, with right sides 20, 6 and 9. Which row leaves?',
    replies: ['Row 1, ratio 5', 'Row 2, since it has the smallest right side', 'Row 3, ratio 3', 'Row 2, ratio −3'],
    right: 2,
    why: 'Skip the negative entry: it never limits. The ratios are 20 ÷ 4 = 5 and 9 ÷ 3 = 3. The smallest, 3, is row 3.',
  },
  {
    ask: 'A solver on a maximize-profit model says the objective values do not converge. What is the most likely cause?',
    replies: ['A real limit is missing, so profit can grow forever', 'There are too many constraints', 'The spreadsheet is too large', 'The profit numbers are in the wrong font'],
    right: 0,
    why: 'Constraints only shrink the region, so an endless gain means some direction has no limit. The model is missing a supply, demand or time cap that exists in real life.',
  },
  {
    ask: 'Two workers do two jobs. Minutes: worker 1 does J1 in 3 and J2 in 8; worker 2 does J1 in 5 and J2 in 4. What is the least total time?',
    replies: ['13', '9', '7', '8'],
    right: 2,
    why: 'Only two plans exist. Worker 1 on J1 and worker 2 on J2 is 3 + 4 = 7. The other plan is 8 + 5 = 13. The best is 7.',
  },
  {
    ask: 'A plan saves 20 minutes a day but is built on last week\'s drive times, and a storm will slow one route. What should you do before sending it?',
    replies: ['Send it unchanged; the model is exact', 'Rerun the model with the storm\'s times first', 'Cancel all routes', 'Double the promised saving to be safe'],
    right: 1,
    why: 'The plan is only as good as its inputs. One changed number can flip the best plan, so rerun with realistic times and tell the dispatcher what the plan rests on.',
  },
  {
    ask: 'Four six-hour blocks need 5, 9, 7 and 6 nurses. Each nurse covers two blocks in a row. By pairing blocks 1 + 3 and 2 + 4, what is the lowest possible staff?',
    replies: ['12', '27', '13.5', '15'],
    right: 3,
    why: 'Each nurse covers one block from each pair. Blocks 1 + 3 need 5 + 7 = 12 and blocks 2 + 4 need 9 + 6 = 15. The larger is 15, so at least 15 nurses.',
  },
  {
    ask: 'The shadow price of a limit is $8 per unit, valid from 40 to 60, and the limit is 50. A supplier sells 15 more units at $6. What is the right use of the report?',
    replies: ['Buy all 15; the net is +$30', 'Refuse; $6 is below $8, so it loses money', 'Value the first 10 units at +$2 each and rerun the model for the rest', 'Ignore the range and use $8 for all 15'],
    right: 2,
    why: 'Only 10 more units are inside the range, so only those are worth $8 each, a net of +$2 each after the $6 cost. For units beyond 60 the price may change, so rerun the model.',
  },
  {
    ask: 'A manager has two minutes to read your decision memo. Which order serves her best?',
    replies: ['Method, data, results, then the recommendation', 'The recommendation, the gain with numbers, what it rests on, then what could change it', 'The data, an apology, then results', 'A joke, then the results'],
    right: 1,
    why: 'Readers may stop early, so lead with the answer and its payoff. Then give the assumptions and what would change it. Put the method in an attachment for anyone who wants it.',
  },
  {
    ask: 'In a stall model, s is paid stall hours and w is 1 if she runs the stall and 0 if not. The constraint is s ≤ 8w. What does w = 0 force?',
    replies: ['s = 0, so no stall means no stall hours', 's = 8', 'w = 8', 'Nothing at all'],
    right: 0,
    why: 'With w = 0 the right side is 0, so s must be 0. With w = 1 the stall can run up to 8 paid hours. That is how a yes-or-no choice switches a fixed cost on and off.',
  },
];
