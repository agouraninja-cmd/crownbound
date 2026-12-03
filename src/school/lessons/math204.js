// MATH 204 — Linear Algebra. Professor Folake Ogunbanjo, the Ivy Room, in the
// Hall of Mathematics & Physics. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math204-1',
    title: 'Systems of equations and matrices',
    minutes: 13,
    goals: [
      'Write a system of linear equations as an augmented matrix',
      'Row reduce the matrix to solve the system, step by step',
      'Tell from the last rows whether there is one answer, none, or many',
    ],
    steps: [
      {
        say: 'Welcome to Linear Algebra. I modeled bridges before I taught, and every bridge calculation I did ended in a system of equations like these.',
        board: {
          title: 'Systems and Matrices',
          lines: [
            'A system: several linear equations at once',
            'The matrix: the same system, without the clutter',
            'Row operations: the three legal moves',
            'One answer, none, or infinitely many',
          ],
        },
      },
      { say: 'Start with a case. A café sells coffee and muffins. Monday: 2 coffees and 1 muffin cost $7. Tuesday: 1 coffee and 3 muffins cost $11.' },
      {
        say: 'Two unknowns, two equations. You may have solved these by substitution. Copy this down, then we will find a better way.',
        board: {
          title: 'Coffee c, muffin m',
          lines: [
            '2c + m = 7',
            'c + 3m = 11',
            'From the first: m = 7 − 2c',
            'Then c + 3(7 − 2c) = 11, so −5c = −10, c = 2 and m = 3',
            'Check: 2(2) + 3 = 7 and 2 + 3(3) = 11  ✓',
          ],
        },
      },
      { say: 'Substitution works for two unknowns. With five or fifty, it turns into a mess. Mathematicians wanted a method that never gets lost.' },
      {
        say: 'Here is the trick. The letters never do anything; only the numbers matter. So write just the numbers, in a rectangle. That is a matrix.',
        board: {
          title: 'The augmented matrix',
          lines: [
            '2c + m = 7        [ 2  1 |  7 ]',
            'c + 3m = 11       [ 1  3 | 11 ]',
            'Each row is an equation. Each column is a variable.',
            'The bar stands for the equals signs.',
          ],
        },
      },
      {
        say: 'Three moves are legal, and none changes the answer: swap two rows, scale a row by a nonzero number, add a multiple of one row to another.',
        board: {
          title: 'Row operations',
          lines: [
            '1. Swap two rows',
            '2. Multiply a row by a nonzero number',
            '3. Add a multiple of one row to another',
            'Goal: staircase of leading 1s, zeros below each',
          ],
        },
      },
      {
        check: {
          ask: 'Why may you add a multiple of one equation to another without changing the solution?',
          replies: [
            'Any x, y that satisfy both equations still satisfy the sum, and you can undo the step',
            'It makes the numbers smaller',
            'Because the matrix has no letters in it',
            'It only works when the answer is a whole number',
          ],
          right: 0,
          why: 'Equals added to equals stay equal, so every old solution survives. And because you can subtract the same multiple back, no new solutions appear. That is why the moves are safe.',
        },
      },
      {
        say: 'Now three unknowns. The answer is x = 1, y = 2, z = 3, but pretend we do not know that. Watch the matrix do the work.',
        board: {
          title: 'Row reduction, 3 by 3',
          lines: [
            '[ 1  1  1 | 6 ]   x + y + z = 6',
            '[ 2 −1  1 | 3 ]   2x − y + z = 3',
            '[ 1  2 −1 | 2 ]   x + 2y − z = 2',
            'R2 − 2R1 and R3 − R1 give new rows 2 and 3:',
            '[ 0 −3 −1 | −9 ]  and  [ 0  1 −2 | −4 ]',
          ],
        },
      },
      {
        say: 'Swap rows 2 and 3, then add 3 times the new row 2 to row 3. The bottom row reads 0, 0, −7, −21, so z = 3. Then y = 2, and x = 1.',
      },
      { say: 'That staircase shape is called row echelon form. Once you reach it, you solve from the bottom up. Every system, however big, goes this way.' },
      {
        check: {
          ask: 'After row reduction, a system leaves the bottom row [ 0  0  0 | 5 ]. What does it say?',
          replies: [
            'The system has infinitely many solutions',
            'The system has no solution: that row says 0 = 5',
            'The system has one solution, with z = 5',
            'You made an arithmetic error and must start again',
          ],
          right: 1,
          why: 'A row of zeros with a nonzero number after the bar says 0 = 5. That is impossible, so no x, y, z can satisfy the system. It is a real outcome, not a mistake.',
        },
      },
      {
        say: 'Three outcomes. A contradiction row: none. Otherwise, a pivot in every column: one solution. A pivot-free column is a free variable: infinitely many.',
        board: {
          title: 'Three possible outcomes',
          lines: [
            'Pivot in every column: one solution',
            '[ 0  0  0 | 5 ]  : none (0 = 5)',
            '[ 1  1 | 2 ] and [ 0  0 | 0 ] : many',
            'Many: let y = t, then x = 2 − t',
            'Lines can cross once, never, or lie on top of each other',
          ],
        },
      },
      { say: 'Picture two lines in a plane. They cross at one point, run parallel and never meet, or are the same line. In space, planes behave the same way.' },
      { pause: 'Any questions so far? Row operations feel mechanical at first. Ask now if the reason behind a step is not clear.' },
      { say: "Come over to the chalk wall. I have a system chalked up, and you will reduce it with me. Chidi does this by hand every week." },
      {
        lab: {
          title: 'Reducing a system at the chalk wall',
          at: 1,
          intro: 'Come to the chalk wall. The system is x + y = 5, 2x − y = 1, and we reduce it one operation at a time.',
          steps: [
            { do: 'Write the augmented matrix', see: 'The wall shows [ 1  1 | 5 ] over [ 2 −1 | 1 ]. The first column belongs to x, the second to y.' },
            { do: 'Subtract 2 times row 1 from row 2', see: 'Row 2 becomes [ 0 −3 | −9 ]. The 2 below the leading 1 is now a zero.' },
            {
              do: 'Divide row 2 by −3',
              ask: 'What is the new row 2?',
              replies: ['[ 0  1 | 3 ]', '[ 0  1 | −3 ]', '[ 0  −1 | 3 ]'],
              right: 0,
              why: 'Dividing every entry by −3 gives 0, 1 and 3. The row now says y = 3. Dividing −9 by −3 is positive.',
            },
            { do: 'Back-substitute into row 1', see: 'Row 1 says x + y = 5. With y = 3, x = 2. The wall shows x = 2, y = 3.' },
            {
              do: 'Check in the original equations',
              ask: 'Which pair satisfies both 2x − y = 1 and x + y = 5?',
              replies: ['x = 2, y = 3', 'x = 3, y = 2', 'x = 1, y = 4'],
              right: 0,
              why: 'With x = 2 and y = 3: 2(2) − 3 = 1 and 2 + 3 = 5. The pair (3, 2) gives 2(3) − 2 = 4, so it fails the first equation.',
            },
          ],
          record: 'In your own words: what did each row operation accomplish on the wall?',
          after: 'That is the whole method. A computer does exactly this for systems with thousands of unknowns.',
        },
      },
      {
        solve: {
          title: 'Row reduce a 3 by 3',
          prompt: 'Solve x + y + z = 7, x − y + 2z = 9 and 2x + y − z = 1. What is z? (Subtract row 1 from row 2, and 2 times row 1 from row 3.)',
          answer: 4,
          hints: [
            'Row 2 minus row 1: −2y + z = 2. Row 3 minus 2 times row 1: −y − 3z = −13.',
            'From the second new equation, y = 13 − 3z. Put that in −2y + z = 2.',
          ],
          solution: 'R2 − R1: −2y + z = 2. R3 − 2R1: −y − 3z = −13, so y = 13 − 3z. Then −2(13 − 3z) + z = 2, so 7z = 28 and z = 4. Then y = 1 and x = 2. Check: 2 − 1 + 8 = 9 and 4 + 1 − 4 = 1.',
          after: 'z = 4, and the full answer is (2, 1, 4). Always plug it back into all three original equations.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three row operations, and how a row of the matrix can show a system has no solution.',
          example: 'Swap rows, scale a row, add a multiple of one row to another. A row of zeros with a nonzero number after the bar says 0 = 5, so no solution.',
        },
      },
    ],
    recap: [
      'A system of linear equations becomes an augmented matrix: one row per equation, one column per variable.',
      'Three row operations (swap, scale, add a multiple) never change the solutions. Reduce to a staircase, then back-substitute.',
      'A contradiction row (0 = 5) means no solution. A variable with no pivot is free, giving infinitely many.',
    ],
    words: [
      { term: 'matrix', means: 'a rectangular grid of numbers, in rows and columns' },
      { term: 'augmented matrix', means: 'the coefficients of a system with the right-hand sides added after a bar' },
      { term: 'row operation', means: 'swapping rows, scaling a row, or adding a multiple of one row to another' },
      { term: 'row echelon form', means: 'the staircase shape with zeros below each leading entry' },
      { term: 'pivot', means: 'the leading nonzero entry of a row in echelon form' },
      { term: 'free variable', means: 'a variable with no pivot, which can be chosen at will' },
    ],
    homework: {
      deed: 'Row reduce one 3-by-3 system on paper and check it',
      how: 'Invent a solution, say x = 2, y = −1, z = 3. Write three equations it satisfies. Hide the answer and solve with row operations. Then plug your result back into all three.',
      link: 'https://www.khanacademy.org/math/linear-algebra/matrix-transformations',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math204-2',
    title: 'Vector spaces, span and independence',
    minutes: 13,
    goals: [
      'Build vectors from combinations of other vectors, and describe a span',
      'Decide whether a set of vectors is independent by row reducing',
      'Say what a basis and the dimension of a space are',
    ],
    steps: [
      {
        say: 'Last time a matrix stored a system. Today we ask what all the solutions look like together. That is a space, and it needs three words.',
        board: {
          title: 'Spaces, Span, Independence',
          lines: [
            'Vectors: add them, scale them',
            'Span: everything you can build from a set',
            'Independence: no vector is wasted',
            'Basis and dimension',
          ],
        },
      },
      { say: 'A vector is a list of numbers, such as (3, 2). Picture an arrow from the origin. You can add two vectors and you can stretch one by a number.' },
      {
        say: 'A linear combination is a sum of scaled vectors. Take 2 of (1, 0) and 3 of (0, 1). You get (2, 3). Every point in the plane is such a recipe.',
        board: {
          title: 'Linear combinations',
          lines: [
            'a·v1 + b·v2 with numbers a and b',
            '2(1, 0) + 3(0, 1) = (2, 3)',
            '3(1, 1) + 2(1, −1) = (3, 3) + (2, −2) = (5, 1)',
            'So (5, 1) is built from (1, 1) and (1, −1)',
          ],
        },
      },
      { say: 'The span of some vectors is everything you can build from them, with every choice of numbers. One vector spans a line. Two can span a plane.' },
      {
        check: {
          ask: 'What is the span of the single vector (2, 4) in the plane?',
          replies: [
            'The whole plane',
            'Only the point (2, 4)',
            'The line through the origin and (2, 4)',
            'The line y = 4',
          ],
          right: 2,
          why: 'Every multiple t(2, 4) lies on the same line through the origin, and each point on that line is such a multiple. One vector alone can never fill the plane.',
        },
      },
      {
        say: 'Now ask the reverse question. Is (5, 1) in the span of (1, 1) and (1, −1)? That is the system a + b = 5, a − b = 1. Solve it and you get a = 3, b = 2.',
        board: {
          title: 'Is it in the span?',
          lines: [
            'a(1, 1) + b(1, −1) = (5, 1)',
            'a + b = 5,  a − b = 1',
            'Add them: 2a = 6, so a = 3, then b = 2',
            'A solution exists, so (5, 1) IS in the span',
          ],
        },
      },
      { say: 'Notice what happened. A question about span became a system of equations. Row reduction from last lesson settles it every time.' },
      {
        say: 'Now independence. Vectors are independent if none of them can be built from the others. If one can, it adds nothing, and the set is dependent.',
        board: {
          title: 'Independent or dependent?',
          lines: [
            '(1, 2) and (2, 4):  (2, 4) = 2(1, 2)  → dependent',
            '(1, 2) and (1, 3):  neither is a multiple → independent',
            'Test: c1·v1 + c2·v2 = 0 has ONLY c1 = c2 = 0',
            'Any other solution means dependent',
          ],
        },
      },
      {
        say: 'To test vectors, make them the columns of a matrix and row reduce. A pivot in every column means independent. A column without one means dependent.',
        board: {
          title: 'Three vectors in 3-space',
          lines: [
            'v1 = (1, 2, 3),  v2 = (0, 1, 1),  v3 = (1, 3, 4)',
            'Notice v3 = v1 + v2',
            'So 1·v1 + 1·v2 − 1·v3 = 0, a nontrivial relation',
            'Dependent: v3 adds nothing new',
            'Their span is a plane, not all of 3-space',
          ],
        },
      },
      {
        check: {
          ask: 'Row reducing the matrix with columns u, v, w leaves pivots in columns 1 and 2 only. What follows?',
          replies: [
            'u, v, w are independent',
            'u, v, w are dependent, and w is a combination of u and v',
            'u and v are dependent',
            'The vectors span all of 3-space',
          ],
          right: 1,
          why: 'No pivot in column 3 means w is not independent of the first two: w is built from u and v. The pivots in columns 1 and 2 show u and v alone are independent.',
        },
      },
      { pause: 'Any questions so far? The idea that a vector can be "wasted" takes a moment to settle in.' },
      {
        say: 'A basis is independent and spans the space: the leanest list that still builds everything. The number of vectors in a basis is the dimension.',
        board: {
          title: 'Basis and dimension',
          lines: [
            'Basis: independent AND spans the space',
            'Plane R²: (1, 0), (0, 1) → dimension 2',
            'Space R³: (1,0,0), (0,1,0), (0,0,1) → dimension 3',
            'Every basis of a space has the same size',
            'Dimension = the number of free directions',
          ],
        },
      },
      { say: 'A subspace is a flat piece through the origin: a line or a plane in 3-space. It must contain zero and stay closed under adding and scaling.' },
      { say: 'The line y = 2x + 1 is not a subspace, because it misses the origin. The line y = 2x is one. Think of subspaces as flat things through the origin.' },
      {
        say: 'The rank of a matrix is the number of pivots, and it is the dimension of the span of its columns. Rank tells you how much room the matrix really uses.',
      },
      {
        lab: {
          title: 'Rods in a frame at the model shelf',
          at: 2,
          intro: 'Come to the model shelf. A wooden frame holds brass rods from one corner, with a sheet of card to show the span of two of them.',
          steps: [
            { do: 'Hold up one rod', see: 'One rod from the corner traces only a line. Sliding along it, you reach every multiple of it and nothing else.' },
            { do: 'Add a second rod pointing another way', see: 'The card slips under both rods and fits flat. Two rods that point in different directions span a plane.' },
            {
              do: 'Lay a third rod flat on the card',
              ask: 'Does this third rod enlarge the span?',
              replies: ['No: it lies in the plane the first two span', 'Yes: it fills 3-space', 'Yes: it doubles the plane'],
              right: 0,
              why: 'A rod lying in the card is a combination of the first two. The three are dependent and the span is still the plane.',
            },
            { do: 'Tilt the third rod up out of the card', see: 'Now the rod leaves the plane, and the three rods reach every point in the frame. The span is all of 3-space.' },
            {
              do: 'Count the rods that are really needed',
              ask: 'How many independent rods does it take to span the frame?',
              replies: ['3, the dimension of the space', '2', '4'],
              right: 0,
              why: 'The frame is 3-dimensional, and a basis has exactly 3 vectors. A fourth rod would be a combination of the others.',
            },
          ],
          record: 'In your own words: what is the difference between a set that spans and a set that is independent?',
          after: 'Spans enough, and wastes nothing: that is a basis. The number of rods you need is the dimension.',
        },
      },
      {
        solve: {
          title: 'The dimension of a span',
          prompt: 'Let v1 = (1, 0, 1), v2 = (0, 1, 1), v3 = (1, 1, 2) and v4 = (0, 0, 1). What is the dimension of the span of all four?',
          answer: 3,
          hints: [
            'Four vectors in 3-space cannot all be independent, so the answer is at most 3. Look for one that is a combination of the others: try v1 + v2.',
            'v1 + v2 = v3, so drop v3. Now row reduce the matrix with columns v1, v2, v4. Is there a pivot in every column?',
          ],
          solution: 'v1 + v2 = (1, 1, 2) = v3, so v3 can be dropped. The matrix with columns v1, v2, v4 is [ 1 0 0 ; 0 1 0 ; 1 1 1 ], which row reduces to the identity: a pivot in every column. So v1, v2, v4 are independent, a basis of 3-space. Dimension 3.',
          after: 'Four vectors, but only three directions. The dimension counts independent directions, not vectors.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a basis is, and what the number of vectors in a basis tells you about the space.',
          look: ['independent', 'span', 'dimension', 'every vector'],
          model: 'A basis is a set of vectors that spans the space and is independent, so every vector is a unique combination of them. Every basis of a space has the same size, and that size is the dimension: how many independent directions the space has.',
        },
      },
    ],
    recap: [
      'The span of vectors is everything you can build from them. Asking if a vector is in a span is asking if a system has a solution.',
      'Vectors are independent when none is a combination of the others. Row reduce with the vectors as columns: a pivot in every column means independent.',
      'A basis is independent and spans. Its size is the dimension, and the rank of a matrix is the dimension of its column span.',
    ],
    words: [
      { term: 'linear combination', means: 'a sum of vectors each multiplied by a number' },
      { term: 'span', means: 'the set of all linear combinations of some vectors' },
      { term: 'linearly independent', means: 'no vector in the set is a combination of the others' },
      { term: 'basis', means: 'an independent set of vectors that spans a space' },
      { term: 'dimension', means: 'the number of vectors in any basis of a space' },
      { term: 'subspace', means: 'a flat piece through the origin, closed under adding and scaling' },
      { term: 'rank', means: 'the number of pivots of a matrix, the dimension of its column span' },
    ],
    homework: {
      deed: 'Test three vectors for independence by row reducing',
      how: 'Pick three vectors in 3-space of your own. Make them the columns of a matrix, row reduce, and count pivots. Say whether they are independent, and if not, write one as a combination of the others.',
      link: 'https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math204-3',
    title: 'Linear transformations and determinants',
    minutes: 13,
    goals: [
      'Read a 2 by 2 matrix as a transformation of the plane, from its columns',
      'Multiply matrices, and know that the order matters',
      'Compute a determinant, and say what it means for area and invertibility',
    ],
    steps: [
      {
        say: 'Chidi says linear algebra clicked when he stopped seeing a matrix as a grid and started seeing a machine. Today we build the machine.',
        board: {
          title: 'Transformations and Determinants',
          lines: [
            'A matrix moves every point of the plane',
            'Its columns say where the axes go',
            'Multiplying matrices: do one move, then another',
            'The determinant: how the area changes',
          ],
        },
      },
      { say: 'A transformation takes a vector in and gives one out. It is linear if it keeps sums and scaling: T(u + v) = T(u) + T(v), and T(cv) = cT(v).' },
      { say: 'That one property means the transformation is decided by what it does to the axis arrows (1, 0) and (0, 1). Everything else is built from them.' },
      {
        say: 'Put where (1, 0) lands in the first column and where (0, 1) lands in the second. That is the matrix. Multiply a vector by it to get the image.',
        board: {
          title: 'The columns are the images',
          lines: [
            'A = [ a  b ]   Ax = x1·(col 1) + x2·(col 2)',
            '    [ c  d ]',
            'Scale x by 2, y by 3:  [ 2  0 ; 0  3 ]',
            'Turn 90° counterclockwise:  [ 0 −1 ; 1  0 ]',
            'Shear:  [ 1  1 ; 0  1 ] sends (0, 1) to (1, 1)',
          ],
        },
      },
      {
        check: {
          ask: 'A rotation by 90° counterclockwise sends (1, 0) to (0, 1) and (0, 1) to (−1, 0). What is its matrix?',
          replies: [
            '[ 0  1 ; −1  0 ]',
            '[ 0 −1 ; 1  0 ]',
            '[ 1  0 ; 0  1 ]',
            '[ 0  1 ; 1  0 ]',
          ],
          right: 1,
          why: 'Column 1 is the image of (1, 0), which is (0, 1). Column 2 is the image of (0, 1), which is (−1, 0). So the matrix is [ 0 −1 ; 1 0 ], written row by row.',
        },
      },
      {
        say: 'Now do two moves in a row. First apply B, then A. The combined machine is the product AB. Its entries are rows of A times columns of B.',
        board: {
          title: 'Multiplying matrices',
          lines: [
            'A = [ 1  2 ; 3  4 ],   B = [ 0  1 ; 1  0 ]',
            'AB = [ 2  1 ; 4  3 ]   (A with its columns swapped)',
            'BA = [ 3  4 ; 1  2 ]   (A with its rows swapped)',
            'AB ≠ BA in general: order matters',
          ],
        },
      },
      { say: 'Moves do not commute. Rotate then shear gives a different picture from shear then rotate. Socks then shoes is not shoes then socks.' },
      {
        check: {
          ask: 'A and B are 2 by 2 matrices. You compute AB and BA and get different answers. What does that tell you?',
          replies: [
            'You made an error, since AB must equal BA',
            'Nothing is wrong: matrix multiplication is not commutative',
            'One of the matrices must be zero',
            'The determinant of A is zero',
          ],
          right: 1,
          why: 'Unlike numbers, matrices rarely commute. Doing B first then A is a different move from A first then B. Different answers are normal.',
        },
      },
      {
        say: 'Now the determinant. Take the unit square. A transformation turns it into a parallelogram. The determinant is the factor by which the area changes.',
        board: {
          title: 'The 2 by 2 determinant',
          lines: [
            'det [ a  b ; c  d ] = ad − bc',
            '[ 2  0 ; 0  3 ]:  det = 6 (area × 6)',
            '[ 1  1 ; 0  1 ]:  det = 1 (a shear keeps area)',
            '[ 0 −1 ; 1  0 ]:  det = 1 (a turn keeps area)',
            '[ 1  0 ; 0 −1 ]:  det = −1 (a flip: area kept, sign reversed)',
          ],
        },
      },
      { say: 'A negative determinant means the picture is flipped, like a mirror. The size of the determinant is the area factor. The sign is the flip.' },
      {
        say: 'If the determinant is zero, the square is squashed flat onto a line or a point. Information is lost and cannot be undone. There is no inverse.',
        board: {
          title: 'Zero determinant = squashed',
          lines: [
            '[ 1  2 ; 2  4 ]:  det = 4 − 4 = 0',
            'Columns (1, 2) and (2, 4) are dependent',
            'Every output lies on one line',
            'Not invertible (singular)',
          ],
        },
      },
      { pause: 'Any questions so far? The link between the determinant, area and invertibility is the main idea of this lesson.' },
      {
        say: 'When the determinant is not zero, the inverse exists. For a 2 by 2 matrix: swap a and d, negate b and c, and divide everything by the determinant.',
        board: {
          title: 'The 2 by 2 inverse',
          lines: [
            'A = [ a  b ; c  d ],   det = ad − bc ≠ 0',
            'A⁻¹ = (1/det) [ d  −b ; −c  a ]',
            'Example: A = [ 3  1 ; 5  2 ],  det = 6 − 5 = 1',
            'A⁻¹ = [ 2  −1 ; −5  3 ]',
            'Check the top left of A·A⁻¹: 3(2) + 1(−5) = 1  ✓',
          ],
        },
      },
      { say: 'Bigger matrices have determinants too. For a triangular matrix, just multiply the diagonal. The idea is the same, with volume instead of area.' },
      { say: 'One more fact: the determinant of a product is the product of the determinants. Scale area by 2, then by 3, and you have scaled it by 6.' },
      { say: 'And a system Ax = b has a unique answer exactly when det A is not zero: then x = A⁻¹b. Lesson one and lesson three are the same story.' },
      {
        lab: {
          title: 'Pushing a square through a machine',
          at: 0,
          intro: 'Come to the demonstration table. A rubber sheet over a grid has a unit square drawn on it. We will pull the sheet by the matrix [ 3  1 ; 2  4 ].',
          steps: [
            { do: 'Mark where (1, 0) goes', see: 'The first corner moves to (3, 2). That is column 1 of the matrix.' },
            { do: 'Mark where (0, 1) goes', see: 'The next corner moves to (1, 4), the second column. The square becomes a parallelogram.' },
            {
              do: 'Measure the new area',
              ask: 'What is the area of the parallelogram?',
              replies: ['10', '14', '12'],
              right: 0,
              why: 'The determinant is 3(4) − 1(2) = 12 − 2 = 10. The unit square, area 1, became area 10.',
            },
            { do: 'Swap to the matrix [ 1  2 ; 2  4 ] and pull', see: 'The sheet folds flat. Both corners land on the same line through the origin. The parallelogram has no area.' },
            {
              do: 'Try to pull the sheet back',
              ask: 'Why can the folded sheet not be restored?',
              replies: ['Many points landed on one spot, so the move cannot be undone', 'The sheet tore', 'The matrix is too large'],
              right: 0,
              why: 'Different points share one image, so there is no way to know where each came from. That is what a zero determinant means.',
            },
          ],
          record: 'In your own words: what does the determinant tell you about a transformation?',
          after: 'The determinant is the area factor, the sign is the flip, and zero means the machine crushes the plane.',
        },
      },
      {
        solve: {
          title: 'Making a matrix singular',
          prompt: 'For which value of k is the matrix [ k  6 ; 2  3 ] singular (not invertible)?',
          answer: 4,
          hints: [
            'Singular means the determinant is zero. The determinant is ad − bc = 3k − 12.',
            'Set 3k − 12 = 0 and solve for k.',
          ],
          solution: 'det = k(3) − 6(2) = 3k − 12. Setting it to zero: 3k = 12, so k = 4. Check: [ 4  6 ; 2  3 ] has columns (4, 2) and (6, 3), and (6, 3) = 1.5 × (4, 2): dependent.',
          after: 'k = 4. The columns line up, so the plane collapses onto a line.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do the columns of a 2 by 2 matrix mean, and what does the determinant tell you?',
          example: 'Column 1 is where (1, 0) lands and column 2 is where (0, 1) lands. The determinant is the area factor. Zero means the plane is squashed and it cannot be undone.',
        },
      },
    ],
    recap: [
      'A linear transformation is decided by where it sends the axis arrows. Those images are the columns of its matrix.',
      'Multiplying matrices composes the moves, and AB is usually not BA.',
      'The determinant ad − bc is the area factor, negative when the picture is flipped. Zero means the matrix is singular, with no inverse.',
    ],
    words: [
      { term: 'linear transformation', means: 'a map that keeps sums and scaling of vectors' },
      { term: 'matrix product', means: 'the matrix of doing one transformation after another' },
      { term: 'determinant', means: 'the factor by which a transformation scales area (or volume)' },
      { term: 'inverse', means: 'the matrix that undoes a transformation' },
      { term: 'singular', means: 'having determinant zero, so no inverse' },
      { term: 'shear', means: 'a transformation that slides layers sideways, keeping area' },
    ],
    homework: {
      deed: 'Transform a unit square with a matrix you pick, on paper',
      how: 'Choose a 2 by 2 matrix. Draw the unit square. Plot where (1, 0), (0, 1) and (1, 1) go. Compute the determinant and check it against the area of the parallelogram you drew.',
      link: 'https://www.3blue1brown.com/topics/linear-algebra',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math204-4',
    title: 'Eigenvalues, eigenvectors and diagonalization',
    minutes: 14,
    goals: [
      'Say what an eigenvector and an eigenvalue are, and check one',
      'Find the eigenvalues of a 2 by 2 matrix from its characteristic equation',
      'Use diagonalization to take powers of a matrix and read long-run behavior',
    ],
    steps: [
      {
        say: 'This lesson makes the rest worthwhile. A matrix knocks most vectors off their line. A few it does not. Those few tell you almost everything.',
        board: {
          title: 'Eigenvalues and Eigenvectors',
          lines: [
            'Av = λv: a vector that only stretches',
            'The characteristic equation',
            'Diagonalization: A = P D P⁻¹',
            'Long-run behavior of repeated moves',
          ],
        },
      },
      { say: 'Last lesson a matrix was a machine that moves the plane. Now we ask which directions it leaves alone.' },
      { say: 'Take A = [ 4  1 ; 2  3 ]. Apply it to (1, 0). You get (4, 2): turned and stretched. Most vectors do something like that.' },
      {
        say: 'Now apply A to (1, 1). The answer is (5, 5). Same direction, five times as long. That is special. (1, 1) is an eigenvector, and 5 is its eigenvalue.',
        board: {
          title: 'An eigenvector',
          lines: [
            'A = [ 4  1 ; 2  3 ]',
            'A(1, 1) = (4 + 1, 2 + 3) = (5, 5) = 5·(1, 1)',
            'Eigenvector v: Av = λv, v not zero',
            'Eigenvalue λ: the stretch factor, here 5',
          ],
        },
      },
      {
        check: {
          ask: 'For A = [ 2  0 ; 0  3 ], what is A applied to (0, 1)?',
          replies: ['(0, 2)', '(2, 3)', '(0, 3), so (0, 1) is an eigenvector with eigenvalue 3', '(3, 0)'],
          right: 2,
          why: 'The second column is (0, 3), so A(0, 1) = 3(0, 1). The vector keeps its direction and is tripled. It is an eigenvector with eigenvalue 3.',
        },
      },
      {
        say: 'How do you find them? Rewrite Av = λv as (A − λI)v = 0. A nonzero v can solve that only if A − λI is singular. So its determinant is zero.',
        board: {
          title: 'The characteristic equation',
          lines: [
            'det(A − λI) = 0',
            'det [ 4−λ  1 ; 2  3−λ ] = (4−λ)(3−λ) − 2',
            '= λ² − 7λ + 10 = (λ − 5)(λ − 2)',
            'Eigenvalues: λ = 5 and λ = 2',
            'Check: trace 4+3 = 7 = 5+2, det 12−2 = 10 = 5·2',
          ],
        },
      },
      { say: 'Handy shortcut for 2 by 2: the eigenvalues add up to the trace and multiply to the determinant. That is a free check on your algebra.' },
      {
        say: 'Now the eigenvectors. For λ = 2, solve (A − 2I)v = 0. That is 2x + y = 0, so take (1, −2). Check: A(1, −2) = (2, −4) = 2(1, −2).',
        board: {
          title: 'Finding eigenvectors',
          lines: [
            'λ = 5: (A − 5I) = [ −1  1 ; 2  −2 ],  −x + y = 0,  v = (1, 1)',
            'λ = 2: (A − 2I) = [ 2  1 ; 2  1 ],  2x + y = 0,  v = (1, −2)',
            'Any nonzero multiple works too',
            'Eigenvectors for different eigenvalues are independent',
          ],
        },
      },
      {
        check: {
          ask: 'A has eigenvalue 3 with eigenvector v. What is A applied twice to v, that is A(Av)?',
          replies: ['6v', '3v', '9v', 'v'],
          right: 2,
          why: 'Av = 3v. Apply A again: A(3v) = 3(Av) = 3(3v) = 9v. Each application multiplies an eigenvector by its eigenvalue, so powers are easy.',
        },
      },
      { pause: 'Any questions so far? If the characteristic equation feels like magic, ask. It is just "when is this matrix singular".' },
      {
        say: 'Because powers are easy on eigenvectors, we change to a basis of them. A matrix with enough independent eigenvectors can be written A = P D P⁻¹.',
        board: {
          title: 'Diagonalization',
          lines: [
            'P = eigenvectors as columns = [ 1  1 ; 1  −2 ]',
            'D = eigenvalues on the diagonal = [ 5  0 ; 0  2 ]',
            'A = P D P⁻¹',
            'Aⁿ = P Dⁿ P⁻¹,  and Dⁿ = [ 5ⁿ  0 ; 0  2ⁿ ]',
            'A² has eigenvalues 25 and 4: trace 29, det 100',
          ],
        },
      },
      { say: 'A diagonal matrix to a power just raises each diagonal number. That makes diagonalizing worth the work: fifty steps cost about the same as two.' },
      {
        say: 'Not every matrix diagonalizes. A 90° rotation has no real eigenvectors, since nothing keeps its line. A shear [ 1 1 ; 0 1 ] has too few.',
      },
      {
        say: 'Now meaning. Each year 10% of city people move to the country, and 20% of country people move to the city. A state is (city, country).',
        board: {
          title: 'A long-run model',
          lines: [
            'A = [ 0.9  0.2 ; 0.1  0.8 ]   (columns add to 1)',
            'Trace 1.7, det 0.72 − 0.02 = 0.70',
            'λ² − 1.7λ + 0.7 = 0, so λ = 1 and λ = 0.7',
            'λ = 1: (A − I)v = 0 gives v = (2, 1)',
            'v = (2, 1): long run 2/3 in the city, 1/3 in the country',
          ],
        },
      },
      { say: 'Each year multiplies by A. The 0.7 part shrinks and dies away, and the eigenvalue 1 stays. What is left is the eigenvector (2, 1): the steady state.' },
      {
        lab: {
          title: 'Test arrows at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Brass arrows on pivots, and the matrix [ 4  1 ; 2  3 ] etched on a plate. We push three arrows through it.',
          steps: [
            { do: 'Push the arrow (1, 0) through the plate', see: 'It comes out as (4, 2), turned and longer. This arrow changed direction, so it is not an eigenvector.' },
            { do: 'Push the arrow (1, 1) through', see: 'It comes out as (5, 5): same direction, five times the length. It is an eigenvector with eigenvalue 5.' },
            {
              do: 'Push the arrow (1, −2) through',
              ask: 'What comes out?',
              replies: ['(2, −4), which is 2 times the arrow', '(2, 4)', '(5, 5)'],
              right: 0,
              why: 'A(1, −2) = (4 − 2, 2 − 6) = (2, −4) = 2(1, −2). The arrow keeps its line and doubles. Eigenvalue 2.',
            },
            {
              do: 'Check the sum of the stretches',
              ask: 'The eigenvalues are 5 and 2. What should the trace of the matrix be?',
              replies: ['7', '10', '3'],
              right: 0,
              why: 'The trace is the sum of the eigenvalues: 5 + 2 = 7, and the matrix has 4 + 3 = 7 on its diagonal. The product, 10, is the determinant.',
            },
          ],
          record: 'In your own words: why does the arrow (1, 1) matter more than the arrow (1, 0) for this matrix?',
          after: 'Two special directions, two stretch factors. Everything else is a mix of those two.',
        },
      },
      {
        solve: {
          title: 'Find an eigenvalue',
          prompt: 'The matrix [ 2  1 ; 1  2 ] has two eigenvalues. What is the larger one?',
          answer: 3,
          hints: [
            'The trace is 4 and the determinant is 3. The eigenvalues add to 4 and multiply to 3.',
            'Solve λ² − 4λ + 3 = 0, which factors as (λ − 1)(λ − 3).',
          ],
          solution: 'det(A − λI) = (2 − λ)² − 1 = λ² − 4λ + 3 = (λ − 1)(λ − 3). The eigenvalues are 1 and 3, and the larger is 3, with eigenvector (1, 1). The other is 1, with eigenvector (1, −1).',
          after: 'Three. Matrices like this one, symmetric, always have real eigenvalues. That is a useful fact in physics and data science.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what an eigenvector and an eigenvalue are, and why they help with repeated applications of a matrix.',
          look: ['direction', 'stretch', 'power', 'diagonal'],
          model: 'An eigenvector is a nonzero vector the matrix only stretches, keeping its direction; the eigenvalue is the stretch factor. Repeating the matrix just raises the eigenvalue to a power, so with a basis of eigenvectors long-run behavior is easy to read off.',
        },
      },
    ],
    recap: [
      'An eigenvector v satisfies Av = λv: the matrix only stretches it, by the eigenvalue λ.',
      'Eigenvalues are the roots of det(A − λI) = 0. For a 2 by 2, they add to the trace and multiply to the determinant.',
      'With enough independent eigenvectors, A = P D P⁻¹, so Aⁿ = P Dⁿ P⁻¹. The largest eigenvalue steers the long run.',
    ],
    words: [
      { term: 'eigenvector', means: 'a nonzero vector that a matrix only stretches, never turns' },
      { term: 'eigenvalue', means: 'the factor by which an eigenvector is stretched' },
      { term: 'characteristic equation', means: 'det(A − λI) = 0, whose roots are the eigenvalues' },
      { term: 'trace', means: 'the sum of a matrix’s diagonal entries, equal to the sum of its eigenvalues' },
      { term: 'diagonalization', means: 'writing A = P D P⁻¹ with D diagonal' },
      { term: 'steady state', means: 'a vector that repeated moves leave unchanged, an eigenvector for eigenvalue 1' },
    ],
    homework: {
      deed: 'Find the eigenvalues and eigenvectors of a 2 by 2 matrix',
      how: 'Pick a 2 by 2 matrix with whole numbers. Solve det(A − λI) = 0 for the eigenvalues, check their sum against the trace, and find an eigenvector for each. Verify Av = λv by hand.',
      link: 'https://www.khanacademy.org/math/linear-algebra/alternate-bases',
    },
  },
];

export const EXAM = [
  {
    ask: 'A system reduces to [ 1  0  2 | 3 ], [ 0  1  −1 | 4 ], [ 0  0  0 | 0 ]. How many solutions does it have?',
    replies: ['None', 'Exactly one', 'Exactly two', 'Infinitely many: the third variable is free'],
    right: 3,
    why: 'The last row is 0 = 0, so it is no contradiction. The third column has no pivot, so that variable is free and each choice of it gives a solution.',
  },
  {
    ask: 'Which row operation is NOT allowed when reducing a matrix?',
    replies: [
      'Swapping two rows',
      'Adding 3 times one row to another',
      'Multiplying a row by 0',
      'Multiplying a row by −2',
    ],
    right: 2,
    why: 'Multiplying a row by 0 wipes out an equation and can change the solutions. Scaling must be by a nonzero number, so it can be undone.',
  },
  {
    ask: 'Is (5, 7) in the span of (1, 1) and (1, −1)?',
    replies: ['No, they only span a line', 'Yes: a = 6, b = −1', 'No, because 5 ≠ 7', 'Yes: a = 5, b = 7'],
    right: 1,
    why: 'Solve a + b = 5 and a − b = 7. Adding gives 2a = 12, so a = 6 and b = −1. Check: 6(1, 1) − (1, −1) = (5, 7). These two vectors span the whole plane.',
  },
  {
    ask: 'Three vectors in 3-space are independent. What is the dimension of their span?',
    replies: ['1', '2', '4', '3'],
    right: 3,
    why: 'Independent vectors form a basis of their span, and the dimension is the number in a basis: 3. Their span is all of 3-space.',
  },
  {
    ask: 'The matrix [ 0  −1 ; 1  0 ] sends the point (2, 0) where?',
    replies: ['(0, 2)', '(0, −2)', '(−2, 0)', '(2, 0)'],
    right: 0,
    why: 'The product is 2·(column 1) = 2(0, 1) = (0, 2). The matrix turns the plane 90° counterclockwise, so the point on the x-axis goes up the y-axis.',
  },
  {
    ask: 'What is the determinant of [ 4  3 ; 2  5 ]?',
    replies: ['26', '14', '−14', '20'],
    right: 1,
    why: 'ad − bc = 4(5) − 3(2) = 20 − 6 = 14. A transformation with determinant 14 multiplies areas by 14, and since it is not zero, the matrix is invertible.',
  },
  {
    ask: 'A matrix has determinant 0. What is true of the transformation it describes?',
    replies: [
      'It doubles every length',
      'It flips the plane over',
      'It leaves every vector alone',
      'It squashes the plane onto a line or a point, so it cannot be undone',
    ],
    right: 3,
    why: 'Zero area factor means the unit square collapses. Many points share one image, so no inverse can recover where each came from.',
  },
  {
    ask: 'A is 2 by 2 with trace 7 and determinant 12. What are its eigenvalues?',
    replies: ['3 and 4', '2 and 6', '1 and 12', '7 and 12'],
    right: 0,
    why: 'The eigenvalues add to the trace and multiply to the determinant. 3 + 4 = 7 and 3 × 4 = 12. Equivalently, λ² − 7λ + 12 = (λ − 3)(λ − 4).',
  },
  {
    ask: 'v is an eigenvector of A with eigenvalue 2. What is A³v?',
    replies: ['6v', '2v', '8v', '9v'],
    right: 2,
    why: 'Each application multiplies v by 2: Av = 2v, A²v = 4v, A³v = 8v. That is 2³ = 8.',
  },
  {
    ask: 'A = [ 5  0 ; 0  1 ] is diagonal. What is A⁴?',
    replies: ['[ 20  0 ; 0  4 ]', '[ 5  0 ; 0  1 ]', '[ 625  0 ; 0  1 ]', '[ 625  0 ; 0  4 ]'],
    right: 2,
    why: 'Powers of a diagonal matrix act on each diagonal entry separately: 5⁴ = 625 and 1⁴ = 1. This is why diagonalization makes powers cheap.',
  },
];
