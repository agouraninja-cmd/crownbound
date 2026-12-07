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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math204-5',
    title: 'Harder systems: free variables and checks',
    minutes: 12,
    goals: [
      'Reduce a system all the way to reduced row echelon form',
      'Write the whole family of solutions using a parameter',
      'Catch slips by plugging answers into the original equations',
    ],
    steps: [
      {
        say: "Unit two is practice. You know the moves from unit one. Today we use them on messier systems, and we learn to catch our own slips.",
        board: {
          title: 'Practice: Harder Systems',
          lines: [
            'Reduce all the way: zeros above the pivots too',
            'A free variable gets a name, t, and the rest follow',
            'Check every answer in the ORIGINAL equations',
            'Most errors are sign slips, and checking finds them',
          ],
        },
      },
      {
        say: "Here is a system from a small project: three crews share the same work, and each equation is one constraint. Reduce it with me.",
        board: {
          title: 'A system with a surprise',
          lines: [
            'x + y + z = 6',
            'x + 2y + 3z = 10',
            '2x + 3y + 4z = 16',
            '[ 1 1 1 | 6 ]  [ 1 2 3 | 10 ]  [ 2 3 4 | 16 ]',
          ],
        },
      },
      {
        say: "Subtract row 1 from row 2, and twice row 1 from row 3. Both new rows read 0, 1, 2 and then 4. Row 3 has become a copy of row 2.",
        board: {
          title: 'After two operations',
          lines: [
            '[ 1  1  1 |  6 ]',
            '[ 0  1  2 |  4 ]',
            '[ 0  1  2 |  4 ]',
            'R3 − R2 gives a row of zeros: 0 = 0',
          ],
        },
      },
      { say: "A row of zeros with zero after the bar is not an error. It says one equation was redundant. Here, equation three was equation one plus equation two." },
      {
        check: {
          ask: 'During reduction a row [ 0  0  0 | 0 ] appears. What does it tell you?',
          replies: [
            'The system has no solution',
            'One equation was redundant and adds no new information',
            'You divided by zero somewhere',
            'The only solution is x = y = z = 0',
          ],
          right: 1,
          why: 'A zero row with zero after the bar says 0 = 0, which is always true. It means one equation was built from the others. It is not a contradiction.',
        },
      },
      {
        say: "Now finish the job. Clear above the pivot in column 2: subtract row 2 from row 1. Row 1 becomes 1, 0, −1 and 2. That is reduced row echelon form.",
        board: {
          title: 'Reduced row echelon form',
          lines: [
            '[ 1  0 −1 |  2 ]   x − z = 2',
            '[ 0  1  2 |  4 ]   y + 2z = 4',
            '[ 0  0  0 |  0 ]',
            'Pivots in columns 1 and 2. Column 3 has none.',
          ],
        },
      },
      {
        say: "Column 3 has no pivot, so z is free. Give it a name, t. Then x and y are written in terms of t, and every t gives a valid solution.",
        board: {
          title: 'The family of solutions',
          lines: [
            'z = t, any number you like',
            'y = 4 − 2t',
            'x = 2 + t',
            '(x, y, z) = (2 + t, 4 − 2t, t)',
            'A whole line of solutions in space',
          ],
        },
      },
      { say: "Always check. Try t = 0, the point (2, 4, 0). Equation one: 2 + 4 + 0 = 6. Equation two: 2 + 8 = 10. Equation three: 4 + 12 = 16. All hold." },
      { say: "Try t = 1, the point (3, 2, 1): 6, then 3 + 4 + 3 = 10, then 6 + 6 + 4 = 16. A formula for infinitely many answers must work for every t." },
      {
        check: {
          ask: 'The family is (2 + t, 4 − 2t, t). Which of these points is on it?',
          replies: ['(5, 2, 3)', '(3, 2, 3)', '(5, −2, 3)', '(2, 5, 3)'],
          right: 2,
          why: 'With t = 3, x = 2 + 3 = 5 and y = 4 − 6 = −2, so (5, −2, 3). The others break the formula for x or for y.',
        },
      },
      {
        say: "Now the mistakes people really make. Almost all of them are one of these four. Learn them, and you will spot your own.",
        board: {
          title: 'Where slips happen',
          lines: [
            'Changing the left side but not the number after the bar',
            'Subtracting a negative: −(−3) is +3',
            'Dividing only part of a row',
            'Fix: write each move beside its row, like R2 − 2R1',
          ],
        },
      },
      { say: "One habit saves you: check against the ORIGINAL equations, never your reduced ones. A slip made in the reduction hides itself if you check there." },
      { say: "Another trick: add up each original row, bar included, and carry that total as an extra column through every move. It must stay true row by row." },
      { say: "Now two for you. The first has a single answer and needs careful arithmetic. The second asks when a system can be solved at all." },
      {
        solve: {
          title: 'Row reduce and find y',
          prompt: 'Solve x + 2y − z = 3, 2x + y + z = 6 and 3x − y + 2z = 7. What is y? (Subtract 2 times row 1 from row 2, and 3 times row 1 from row 3.)',
          answer: 1,
          hints: [
            'Row 2 − 2 × row 1: −3y + 3z = 0. Row 3 − 3 × row 1: −7y + 5z = −2.',
            'The first says y = z. Put z = y into −7y + 5z = −2.',
          ],
          solution: 'R2 − 2R1: −3y + 3z = 0, so y = z. R3 − 3R1: −7y + 5z = −2. With z = y: −2y = −2, so y = 1 and z = 1. Then x = 3 − 2 + 1 = 2. Check: 2 + 2 − 1 = 3, 4 + 1 + 1 = 6, 6 − 1 + 2 = 7.',
          after: 'The point is (2, 1, 1). Notice the check used all three original equations.',
        },
      },
      { pause: 'Questions so far? If a free variable still feels odd, ask now. Next you work one on your own.' },
      {
        solve: {
          title: 'When is it consistent?',
          prompt: 'The system x + y = 2 and 2x + 2y = k has no solution for most k. For which value of k does it have solutions?',
          answer: 4,
          hints: [
            'Subtract 2 times row 1 from row 2.',
            'Row 2 becomes [ 0  0 | k − 4 ]. A row of zeros must have zero after the bar.',
          ],
          solution: 'R2 − 2R1 = [ 0  0 | k − 4 ]. This row says 0 = k − 4, true only when k = 4. Then the two equations describe the same line.',
          after: 'k = 4. Any other k leaves the contradiction row 0 = something, and no solution.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is a free variable, and how do you check an answer that has one in it?',
          example: 'A free variable has no pivot, so it can be any number t. Check by trying a value of t in every original equation.',
        },
      },
    ],
    recap: [
      'Reduce all the way to reduced row echelon form, then read the pivots and the free variables.',
      'A zero row with 0 after the bar is a redundant equation. A zero row with a nonzero number is a contradiction.',
      'Name each free variable t and write the others in terms of it. That is the whole family of solutions.',
      'Check in the original equations. Most mistakes are sign slips or forgetting the number after the bar.',
    ],
    words: [
      { term: 'reduced row echelon form', means: 'echelon form with each pivot equal to 1 and zeros above it too' },
      { term: 'redundant equation', means: 'an equation that follows from the others and adds nothing' },
      { term: 'parameter', means: 'a letter like t standing for any number you choose' },
      { term: 'general solution', means: 'a formula that gives every solution at once' },
    ],
    homework: {
      deed: 'Build and solve a 3-equation system that has a free variable',
      how: '1. Pick a point, say (1, 2, 3), and a direction, say (1, −1, 0). 2. Write two equations that every point on that line satisfies, and a third that is their sum. 3. Hide your work and reduce the system to reduced row echelon form. 4. Write the family with t and check two values of t in all three original equations. Keep the page.',
      link: 'https://www.khanacademy.org/math/linear-algebra',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math204-6',
    title: 'Rank and the null space',
    minutes: 13,
    goals: [
      'Find the rank of a matrix by counting pivots',
      'Find a basis for the null space and check it by multiplying',
      'Use rank plus nullity to count free variables',
    ],
    steps: [
      {
        say: "Today's question: how much real information is in a matrix? The answer is its rank. What is left over lives in the null space.",
        board: {
          title: 'Rank and Null Space',
          lines: [
            'Rank: the number of pivots',
            'Null space: every x with A x = 0',
            'Rank + nullity = number of columns',
            'A x = b is solvable only if b fits the column space',
          ],
        },
      },
      {
        say: "Take this matrix. Its third row looks new. Watch what the reduction says about it.",
        board: {
          title: 'A 3 by 4 matrix',
          lines: [
            '[ 1  2  0  1 ]',
            '[ 0  0  1  2 ]',
            '[ 1  2  1  3 ]',
            'Row 3 = row 1 + row 2. Will the reduction notice?',
          ],
        },
      },
      { say: "Subtract row 1 from row 3, then subtract row 2 from the result. Row 3 becomes all zeros. Two pivots survive, in columns 1 and 3." },
      { say: "The number of pivots is the rank. Here the rank is 2. The matrix has four columns but only two independent pieces of information." },
      {
        check: {
          ask: 'A matrix reduces to three nonzero rows and one zero row. What is its rank?',
          replies: ['4', '3', '1', 'It cannot be told'],
          right: 1,
          why: 'Rank counts the nonzero rows after reduction, which is the number of pivots. Three nonzero rows give rank 3.',
        },
      },
      {
        say: "Now the null space: every x that A sends to zero. Columns 2 and 4 have no pivot, so x2 and x4 are free. Solve A x = 0 for x1 and x3.",
        board: {
          title: 'Solving A x = 0',
          lines: [
            'x1 + 2·x2 + x4 = 0, so x1 = −2·x2 − x4',
            'x3 + 2·x4 = 0, so x3 = −2·x4',
            'x2 = 1, x4 = 0 gives (−2, 1, 0, 0)',
            'x2 = 0, x4 = 1 gives (−1, 0, −2, 1)',
            'Every null vector is a mix of these two',
          ],
        },
      },
      { say: "Check one by multiplying. For (−2, 1, 0, 0): row 1 gives −2 + 2 = 0, row 2 gives 0, row 3 gives −2 + 2 = 0. It works." },
      {
        say: "Two free variables, so the null space has dimension 2. And 2 + 2 = 4, the number of columns. That always holds: rank plus nullity equals the columns.",
        board: {
          title: 'Rank–nullity',
          lines: [
            'rank + nullity = number of columns',
            'Here: 2 + 2 = 4',
            'Pivot columns: the independent information',
            'Free columns: the redundancy, as null vectors',
          ],
        },
      },
      {
        check: {
          ask: 'A 5 by 8 matrix has rank 3. How many free variables does A x = 0 have?',
          replies: ['3', '5', '8', '2'],
          right: 1,
          why: 'Nullity = columns − rank = 8 − 3 = 5. Each free variable is one dimension of the null space.',
        },
      },
      { say: "Why care? Real spreadsheets hide dependent columns. If one column is the sum of two others, the matrix loses rank and many tools give nonsense." },
      { say: "Example: a survey table with columns for morning hours, afternoon hours and total hours. The third is the first two added, so the rank drops by one." },
      { say: "In a spreadsheet you can test a null vector in one step: MMULT of the matrix and the vector should return all zeros. No zeros means a slip." },
      {
        say: "Last piece: when does A x = b have any solution at all? Row 3 of A became zero using row 3 − row 1 − row 2. Do the same to b.",
        board: {
          title: 'When is A x = b solvable?',
          lines: [
            'Do the same row moves to b',
            'Row 3 of A became zero, so b3 − b1 − b2 must be 0',
            'Solvable only when b3 = b1 + b2',
            'In words: b must lie in the column space of A',
          ],
        },
      },
      {
        solve: {
          title: 'A target that can be reached',
          prompt: 'For the 3 by 4 matrix above, A x = (3, 4, k) has a solution for exactly one value of k. What is it?',
          answer: 7,
          hints: [
            'The condition is b3 = b1 + b2.',
            'Here b1 = 3 and b2 = 4.',
          ],
          solution: 'Row 3 of A is row 1 plus row 2, so for A x = b to be consistent b3 = b1 + b2. With b1 = 3 and b2 = 4, k = 7.',
          after: 'k = 7. Any other k asks the matrix for something its columns cannot make.',
        },
      },
      { pause: 'Any questions? Rank, nullity and column space are three views of one fact. Ask now if they blur together.' },
      {
        solve: {
          title: 'Find the rank',
          prompt: 'What is the rank of the matrix with rows [ 1  2  3 ], [ 2  4  6 ] and [ 1  0  1 ]?',
          answer: 2,
          hints: [
            'Row 2 is 2 times row 1, so it adds nothing.',
            'Rows 1 and 3 are not multiples of each other, so both count.',
          ],
          solution: 'R2 − 2R1 = [ 0  0  0 ]. Rows 1 and 3 are independent, since neither is a multiple of the other. Two pivots, so the rank is 2.',
          after: 'Rank 2. One row was a disguised copy, and the reduction exposed it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a column that is the sum of two other columns lowers the rank.',
          look: ['pivot', 'independent', 'sum', 'information'],
          model: 'That column adds nothing new, since the other two already make it. It gets no pivot, so there is one fewer independent column, and the rank is one lower.',
        },
      },
      { say: "Your habit: after any reduction, count the pivots, name the free variables, and check one null vector by multiplying. Two minutes buys trust." },
    ],
    recap: [
      'The rank is the number of pivots: how many independent pieces of information the matrix holds.',
      'The null space holds every x with A x = 0. Its basis has one vector per free variable.',
      'Rank plus nullity equals the number of columns.',
      'A x = b is solvable only when b lies in the column space. Row moves on b show the condition.',
    ],
    words: [
      { term: 'rank', means: 'the number of pivots, or independent rows or columns' },
      { term: 'null space', means: 'the set of all vectors x with A x = 0' },
      { term: 'nullity', means: 'the dimension of the null space' },
      { term: 'column space', means: 'all the vectors that A x can make, the span of the columns' },
    ],
    homework: {
      deed: 'Find the rank and a null vector of a matrix, and check it in a spreadsheet',
      how: '1. In Google Sheets or Excel, type a 3 by 4 matrix in which row 3 is row 1 plus row 2. 2. Row reduce it by hand and find the rank and a null vector. 3. Put the null vector in a column and use =MMULT(matrix, vector) to confirm the result is all zeros. 4. Change one entry of row 3 and note what happens to the rank. Save the sheet.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math204-7',
    title: 'Products, inverses and solving Ax = b',
    minutes: 13,
    goals: [
      'Check that a product is defined and compute it entry by entry',
      'Find a 2 by 2 inverse and use it to solve A x = b',
      'Check any answer by multiplying back',
    ],
    steps: [
      {
        say: "Today: matrix products, inverses, and the most common job in this subject, solving A x = b. We go carefully and check everything.",
        board: {
          title: 'Products and Inverses',
          lines: [
            '(m × n)(n × p) gives m × p: inner sizes must match',
            'AB is not BA, in general',
            'A⁻¹ exists only when det A ≠ 0',
            'Solve with x = A⁻¹ b, then check A x',
          ],
        },
      },
      { say: "Shapes first. A 2 by 3 matrix times a 3 by 4 matrix is allowed: the inner numbers match. The result is 2 by 4. Reverse the order and it is undefined." },
      {
        say: "Each entry of a product is a row of the first matrix dotted with a column of the second. Take A and B as shown.",
        board: {
          title: 'Computing AB',
          lines: [
            'A = [ 1  2 ; 0  1 ]    B = [ 3  0 ; 1  4 ]',
            'Row 1 of A, column 1 of B: 3 + 2 = 5',
            'Row 1 of A, column 2 of B: 0 + 8 = 8',
            'AB = [ 5  8 ; 1  4 ]',
            'BA = [ 3  6 ; 1  6 ], so AB ≠ BA',
          ],
        },
      },
      { say: "Check BA yourself. Row 1 of B with column 2 of A is 3·2 + 0·1 = 6. The answers differ, so order matters. Write products in the order you mean." },
      {
        check: {
          ask: 'A is 3 by 2 and B is 2 by 5. Which product exists, and what size is it?',
          replies: ['AB, 3 by 5', 'AB, 2 by 2', 'BA, 5 by 3', 'Neither exists'],
          right: 0,
          why: 'For AB the inner sizes are 2 and 2, which match, and the result is 3 by 5. For BA the inner sizes would be 5 and 3, which do not match.',
        },
      },
      {
        say: "Now the inverse. For a 2 by 2 matrix: swap the diagonal entries, flip the signs of the other two, and divide everything by the determinant.",
        board: {
          title: 'The 2 by 2 inverse',
          lines: [
            'A = [ a  b ; c  d ],   det A = ad − bc',
            'A⁻¹ = (1 / det A) [ d  −b ; −c  a ]',
            'Check: A times A⁻¹ must give the identity',
            'det A = 0: no inverse exists',
          ],
        },
      },
      { say: "Worked case: A = [2 1; 5 3]. The determinant is 6 − 5 = 1, so the inverse is [3 −1; −5 2]. Multiply them to confirm the identity before you trust it." },
      {
        say: "Now solve A x = b with b = (4, 11). Multiply the inverse by b. Then, always, multiply A by your answer and compare with b.",
        board: {
          title: 'Solving A x = b',
          lines: [
            'A = [ 2  1 ; 5  3 ],   b = ( 4, 11 )',
            'A⁻¹ = [ 3  −1 ; −5  2 ]',
            'x = A⁻¹ b = ( 12 − 11, −20 + 22 ) = ( 1, 2 )',
            'Check: 2 + 2 = 4 and 5 + 6 = 11',
          ],
        },
      },
      {
        check: {
          ask: 'For A = [ 4  1 ; 3  2 ], what is det A?',
          replies: ['11', '−5', '5', '8'],
          right: 2,
          why: 'det A = ad − bc = 4·2 − 1·3 = 8 − 3 = 5. Using a·d + b·c, which gives 11, is a common slip.',
        },
      },
      { say: "Warning one: a zero determinant means no inverse. A = [2 k; 3 6] has determinant 12 − 3k, so it fails when k = 4." },
      { say: "Warning two: on big problems professionals row reduce instead of inverting. It is faster and loses less accuracy. Inverses suit small cases." },
      { say: "One identity to keep: the inverse of a product reverses the order. (AB)⁻¹ = B⁻¹A⁻¹. Think of socks and shoes: you undo the shoes first." },
      {
        check: {
          ask: 'A and B are invertible. Which is the inverse of AB?',
          replies: ['A⁻¹ B⁻¹', 'B⁻¹ A⁻¹', 'AB', 'B A'],
          right: 1,
          why: 'Undoing AB means undoing B first, then A: B⁻¹ A⁻¹. Check: AB · B⁻¹A⁻¹ = A(BB⁻¹)A⁻¹ = AA⁻¹ = I.',
        },
      },
      { say: "A zero determinant also tells you the system A x = b has no single answer: either no solution or infinitely many. Reduce it to see which." },
      { say: "Two for you now. The first is one entry of a product, which trains the row-times-column habit. The second solves a full system." },
      {
        solve: {
          title: 'One entry of a product',
          prompt: 'Let A = [ 1  2 ; 0  1 ] and B = [ 3  0 ; 1  4 ]. What is the entry in row 2, column 1 of BA?',
          answer: 1,
          hints: [
            'Row 2 of B is [ 1  4 ]. Column 1 of A is (1, 0).',
            'Dot them: 1·1 + 4·0.',
          ],
          solution: 'Row 2 of B is [ 1  4 ] and column 1 of A is (1, 0). The dot product is 1·1 + 4·0 = 1. (Then BA = [ 3  6 ; 1  6 ].)',
          after: 'The entry is 1. Row of the left matrix, column of the right: that is the whole rule.',
        },
      },
      { pause: 'Questions? The two habits to lock in are checking sizes first and multiplying back at the end. Ask if either is fuzzy.' },
      {
        solve: {
          title: 'Solve with an inverse',
          prompt: 'Solve A x = b for A = [ 4  1 ; 3  2 ] and b = (9, 8). What is the first entry of x?',
          answer: 2,
          hints: [
            'det A = 5, so A⁻¹ = (1/5) [ 2  −1 ; −3  4 ].',
            'x = (1/5)(2·9 − 8, −3·9 + 4·8) = (1/5)(10, 5).',
          ],
          solution: 'det A = 8 − 3 = 5, so A⁻¹ = (1/5)[2 −1; −3 4]. Then x = (1/5)(18 − 8, −27 + 32) = (1/5)(10, 5) = (2, 1). Check: 8 + 1 = 9 and 6 + 2 = 8.',
          after: 'The answer is (2, 1). The check against both original equations is what makes it trustworthy.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps for solving A x = b with an inverse, and the check you finish with.',
          example: 'Find det A, build A⁻¹ by swapping, flipping signs and dividing by det, compute A⁻¹ b, then multiply A by the answer and compare with b.',
        },
      },
    ],
    recap: [
      'A product AB exists when the inner sizes match, and each entry is a row dotted with a column. AB is not BA.',
      'A 2 by 2 inverse swaps the diagonal, flips the other signs and divides by the determinant. det 0 means no inverse.',
      'Solve with x = A⁻¹ b, then multiply A by x to confirm b comes back.',
      '(AB)⁻¹ = B⁻¹ A⁻¹: the order reverses.',
    ],
    words: [
      { term: 'identity matrix', means: 'the matrix with 1s on the diagonal and 0s elsewhere, which changes nothing' },
      { term: 'inverse', means: 'the matrix that undoes A, so that A⁻¹A = I' },
      { term: 'singular', means: 'having no inverse, which happens when the determinant is 0' },
      { term: 'dot product', means: 'multiply matching entries of two lists and add them up' },
    ],
    homework: {
      deed: 'Find two prices from two real receipts, using a matrix inverse',
      how: '1. Find two receipts from the same store listing two items (say apples and bread) in different amounts, or invent counts and prices. 2. Write the counts as a 2 by 2 matrix A and the subtotals as b. 3. Solve A x = b in a spreadsheet with =MMULT(MINVERSE(A), b). 4. Check the unit prices against a shelf price or by multiplying back. Save the sheet.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math204-8',
    title: 'Eigenvalues and powers in practice',
    minutes: 13,
    goals: [
      'Find eigenvalues and eigenvectors of a 2 by 2 matrix and verify them',
      'Use eigenvectors to compute a high power of a matrix',
      'Check eigenvalues with the trace, the determinant and triangular shortcuts',
    ],
    steps: [
      {
        say: "Today eigenvalues earn their keep. We find them fast, check them, and use them to compute big powers of a matrix without multiplying forever.",
        board: {
          title: 'Eigenvalues, Fast',
          lines: [
            'Eigenvalues add to the trace and multiply to the determinant',
            'Eigenvector: solve (A − λI) v = 0',
            'Triangular matrix: eigenvalues sit on the diagonal',
            'A^n v = λ^n v when v is an eigenvector',
          ],
        },
      },
      {
        say: "Take A = [4 1; 2 3]. The trace is 7 and the determinant is 12 − 2 = 10. Which two numbers add to 7 and multiply to 10? Five and two.",
        board: {
          title: 'Find the eigenvalues',
          lines: [
            'A = [ 4  1 ; 2  3 ]',
            'trace = 7,   det = 10',
            'λ² − 7λ + 10 = (λ − 5)(λ − 2)',
            'λ = 5 and λ = 2',
          ],
        },
      },
      { say: "Now the eigenvectors. For λ = 5, A − 5I is [−1 1; 2 −2]. Row 1 says −x + y = 0, so y = x. Take v1 = (1, 1)." },
      { say: "For λ = 2, A − 2I is [2 1; 2 1]. Row 1 says 2x + y = 0, so y = −2x. Take v2 = (1, −2). Check: A v2 = (2, −4), which is 2 v2." },
      {
        check: {
          ask: 'v = (1, 1) is an eigenvector of A for λ = 5. Which is also an eigenvector for λ = 5?',
          replies: ['(1, 2)', '(3, 3)', '(2, −1)', '(0, 1)'],
          right: 1,
          why: 'Any nonzero multiple of an eigenvector is an eigenvector with the same eigenvalue. (3, 3) = 3·(1, 1). The others point in different directions.',
        },
      },
      { say: "Now the power trick. Write a starting vector as a mix of eigenvectors. Each piece then just gets multiplied by its own eigenvalue, again and again." },
      {
        say: "Start with x = (3, 0). Solve a(1, 1) + b(1, −2) = (3, 0): a + b = 3 and a − 2b = 0, so b = 1 and a = 2. Then x = 2·v1 + v2.",
        board: {
          title: 'A^n applied to (3, 0)',
          lines: [
            '(3, 0) = 2·(1, 1) + 1·(1, −2)',
            'A^n x = 2·5^n (1, 1) + 2^n (1, −2)',
            'n = 3:  250·(1, 1) + 8·(1, −2) = (258, 234)',
            'Direct: (3,0) → (12,6) → (54,42) → (258,234)',
          ],
        },
      },
      { say: "The direct route took three matrix multiplications. The eigen route handles n = 30 as easily: 5^30 dwarfs 2^30, so the part along (1, 1) wins." },
      { say: "That is the big idea. The largest eigenvalue, the dominant one, decides the long run. The direction settles toward its eigenvector, here (1, 1)." },
      {
        check: {
          ask: 'In A^n x = 2·5^n (1, 1) + 2^n (1, −2), what happens to the ratio of the first entry to the second as n grows?',
          replies: ['It heads to 2', 'It grows without limit', 'It heads to 1', 'It heads to 0'],
          right: 2,
          why: 'The 5^n part dominates, and it has equal entries. So the entries get closer in ratio: 258/234 is about 1.10 at n = 3, then 1.04 at n = 4, heading to 1.',
        },
      },
      {
        say: "Two shortcuts for checking. A triangular matrix shows its eigenvalues on its diagonal. And an eigenvalue of 0 means the matrix is singular.",
        board: {
          title: 'Quick checks',
          lines: [
            'Triangular: read the diagonal',
            '[ 3  5 ; 0  2 ] has eigenvalues 3 and 2',
            'Sum of eigenvalues = trace, always',
            'Product of eigenvalues = det, always',
            'λ = 0 means the matrix is singular',
          ],
        },
      },
      { say: "These checks catch most slips. Eigenvalues 4 and 3 for a matrix with trace 7 and determinant 10? Wrong: 4 × 3 is 12, not 10." },
      {
        check: {
          ask: 'What are the eigenvalues of the triangular matrix [ 2  7 ; 0  −3 ]?',
          replies: ['2 and −3', '2 and 7', '−3 and 7', '5 and −3'],
          right: 0,
          why: 'For a triangular matrix the eigenvalues are the diagonal entries, 2 and −3. Check: the trace is 2 + (−3) = −1 and the determinant is −6, matching their sum and product.',
        },
      },
      { say: "Real use: if a matrix models a population or a market from one year to the next, its dominant eigenvalue is the long-run growth factor per step." },
      { say: "Two for you: an eigenvalue from the trace and determinant, then a power by the eigen trick. Check each against a direct calculation." },
      {
        solve: {
          title: 'The largest eigenvalue',
          prompt: 'Find the largest eigenvalue of A = [ 2  1 ; 1  2 ].',
          answer: 3,
          hints: [
            'The trace is 4 and the determinant is 4 − 1 = 3.',
            'Two numbers that add to 4 and multiply to 3.',
          ],
          solution: 'trace = 4 and det = 3, so λ² − 4λ + 3 = (λ − 1)(λ − 3) = 0. The eigenvalues are 1 and 3, and the largest is 3.',
          after: 'The largest is 3, with eigenvector (1, 1). Checking against the trace and determinant took ten seconds.',
        },
      },
      { pause: 'Questions? The mix-of-eigenvectors step is the new move. Ask if writing a vector that way is unclear.' },
      {
        solve: {
          title: 'A power with the eigen trick',
          prompt: 'A = [ 4  1 ; 2  3 ] has eigenvalues 5 and 2 with eigenvectors (1, 1) and (1, −2). Given (3, 0) = 2·(1, 1) + 1·(1, −2), what is the second entry of A³ (3, 0)?',
          answer: 234,
          hints: [
            'A³ multiplies the (1, 1) part by 5³ = 125 and the (1, −2) part by 2³ = 8.',
            'The second entry is 2·125·1 + 8·(−2).',
          ],
          solution: 'A³(3, 0) = 2·125·(1, 1) + 8·(1, −2) = (250 + 8, 250 − 16) = (258, 234). The second entry is 234. Direct check: (3, 0) → (12, 6) → (54, 42) → (258, 234).',
          after: '234. And the direct check agrees, which is how you know the method is right.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why writing a vector in terms of eigenvectors makes high powers of a matrix easy.',
          look: ['eigenvalue', 'multiplied', 'power', 'each'],
          model: 'Each eigenvector piece is only multiplied by its eigenvalue every time A is applied. So after n times it is multiplied by the eigenvalue to the n-th power, with no matrix multiplication needed.',
        },
      },
    ],
    recap: [
      'For 2 by 2, the eigenvalues add to the trace and multiply to the determinant. Use that to find and to check them.',
      'Find an eigenvector by solving (A − λI) v = 0. Any nonzero multiple of it works too.',
      'Write a vector as a mix of eigenvectors, and A^n just raises each eigenvalue to the n-th power.',
      'The dominant eigenvalue decides the long run. A triangular matrix shows its eigenvalues on the diagonal.',
    ],
    words: [
      { term: 'characteristic equation', means: 'det(A − λI) = 0, whose roots are the eigenvalues' },
      { term: 'dominant eigenvalue', means: 'the eigenvalue largest in size, which rules the long run' },
      { term: 'trace', means: 'the sum of the diagonal entries of a matrix' },
      { term: 'triangular matrix', means: 'a matrix with zeros entirely above or entirely below the diagonal' },
    ],
    homework: {
      deed: 'Watch a matrix power settle onto its eigenvector in a spreadsheet',
      how: '1. In a spreadsheet, put A = [4 1; 2 3] in four cells and the start vector (3, 0) in a column. 2. In the next column use =MMULT(A, previous column). Fill right for eight steps. 3. In a new row divide the first entry by the second at each step and watch it head toward 1. 4. Note your result next to (1, 1). Save the sheet.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math204-9',
    title: 'Analyst: fitting a trend in a spreadsheet',
    minutes: 13,
    goals: [
      'Set up and solve the normal equations for a best-fit line',
      'Read a slope, a forecast and the residuals of the fit',
      'Report a trend with its limits to a manager',
    ],
    steps: [
      {
        say: "Unit three is the job. Today you are a junior analyst, and a manager has asked a question that a line through data can answer.",
        board: {
          title: 'On the Job: Fit a Trend',
          lines: [
            'Case: weekly cold-drink sales at a café',
            'Least squares: the line with the smallest squared misses',
            'Normal equations: AᵀA x = Aᵀ y',
            'Spreadsheet: SLOPE, INTERCEPT, FORECAST, LINEST',
            'Report the number, the trend and the limits',
          ],
        },
      },
      { say: "The manager is Marcus. Cold drinks sold in the first four summer weeks, in hundreds of cups: 2, 3, 5 and 6. How many should we stock for week 5?" },
      { say: "No line passes through all four points. Least squares picks the line whose misses, squared and added, are smallest. The misses are residuals." },
      {
        say: "Write the line as y = c + m·x. Put a column of ones and the week numbers in a matrix A, and the sales in y. A applied to (c, m) should equal y.",
        board: {
          title: 'Setting up A x = y',
          lines: [
            'A = [ 1 1 ; 1 2 ; 1 3 ; 1 4 ],   x = ( c, m )',
            'y = ( 2, 3, 5, 6 )',
            'Four equations, two unknowns: no exact solution',
            'Normal equations: AᵀA x = Aᵀ y',
            'They give the x with the smallest squared misses',
          ],
        },
      },
      {
        say: "AᵀA is [4 10; 10 30]: the count of weeks, their sum, and the sum of their squares. And Aᵀy is (16, 47). Solve the two equations.",
        board: {
          title: 'The normal equations',
          lines: [
            '4c + 10m = 16',
            '10c + 30m = 47',
            'c = 4 − 2.5m, so 5m = 7',
            'm = 1.4 and c = 0.5',
            'Line: sales = 0.5 + 1.4 × week',
          ],
        },
      },
      {
        check: {
          ask: 'What does the slope m = 1.4 mean for the café?',
          replies: [
            'Sales were 1.4 hundred cups in week 1',
            'Every week is 1.4 times the last',
            'Sales rise about 140 cups a week along this trend',
            'Sales will be 1.4 hundred cups next week',
          ],
          right: 2,
          why: 'The slope is the change in y per step in x: 1.4 hundred cups, which is 140 cups, more each week. It is a rate, not a level or a ratio.',
        },
      },
      { say: "Forecast week 5: 0.5 + 1.4 × 5 = 7.5, about 750 cups. =FORECAST(5, B2:B5, A2:A5) gives 7.5 (FORECAST.LINEAR in newer Excel)." },
      { say: "SLOPE and INTERCEPT return m and c. LINEST gives more. Underneath, they solve the equations you just did. Know the method to spot nonsense." },
      { say: "Never trust a line blindly. Look at the residuals, actual minus fitted. Here they are 0.1, −0.3, 0.3 and −0.1. They are small, with no pattern." },
      {
        say: "Here is the table. Fitted values come from the line. Notice the residuals add up to exactly zero.",
        board: {
          title: 'Residuals',
          lines: [
            'Week:       1     2     3     4',
            'Fitted:   1.9   3.3   4.7   6.1',
            'Actual:     2     3     5     6',
            'Residual: 0.1  −0.3   0.3  −0.1',
            'Sum = 0. No outlier, no pattern.',
          ],
        },
      },
      {
        check: {
          ask: 'For a line fitted with a column of ones, the residuals always have what property?',
          replies: ['They are all positive', 'They add up to zero', 'They are all equal', 'They equal the slope'],
          right: 1,
          why: 'The column of ones in A forces the first normal equation to say the residuals sum to zero. A sum far from zero means an arithmetic slip.',
        },
      },
      { say: "Matrix route in a sheet: =MMULT(MINVERSE(MMULT(TRANSPOSE(A), A)), MMULT(TRANSPOSE(A), y)) returns c and m together. Compare it with SLOPE." },
      { say: "Now the judgment. Four points is thin. Week 5 is a small step beyond the data. Week 20 would be a wild guess. Say so in plain words." },
      { say: "Ethics too. Customer data can be private, so share totals, not names. Never drop a point just because it spoils the line: note the outlier and why." },
      { say: "One more caution. A trend line describes; it does not explain. Sales may be rising because of the weather, not because of the week number." },
      {
        solve: {
          title: 'Fit a second counter',
          prompt: 'A second counter sold 1, 3, 4 and 6 hundred cups in weeks 0, 1, 2 and 3. Fit y = c + m·x by least squares. What is the slope m? (Sums: Σx = 6, Σx² = 14, Σy = 14, Σxy = 29.)',
          answer: 1.6,
          hints: [
            'The normal equations are 4c + 6m = 14 and 6c + 14m = 29.',
            'From the first, c = 3.5 − 1.5m. Put that into the second: 21 − 9m + 14m = 29.',
          ],
          solution: 'c = 3.5 − 1.5m. Then 6(3.5 − 1.5m) + 14m = 29, so 21 + 5m = 29 and m = 1.6. Then c = 3.5 − 2.4 = 1.1. Residuals −0.1, 0.3, −0.3, 0.1 add to zero.',
          after: 'The slope is 1.6, so this counter grows by 160 cups a week. The residuals summing to zero is your check.',
        },
      },
      { pause: 'Questions? The normal equations are the engine inside every trend line. Ask now if any step felt like magic.' },
      {
        solve: {
          title: 'Is the line holding up?',
          prompt: 'The café line is sales = 0.5 + 1.4 × week. Week 5 actually sold 9 hundred cups. What is the residual (actual minus fitted) for week 5?',
          answer: 1.5,
          hints: [
            'Fitted for week 5: 0.5 + 1.4 × 5 = 7.5.',
            'Residual = 9 − 7.5.',
          ],
          solution: 'Fitted = 0.5 + 1.4 × 5 = 7.5. Actual = 9. Residual = 9 − 7.5 = 1.5 hundred cups, which is 150 cups.',
          after: 'A residual of 1.5 is five times any in the fit. Time to refit with five weeks and tell Marcus.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what least squares minimizes, and what you should report besides the forecast number.',
          example: 'It minimizes the sum of squared residuals. Besides the forecast, report the trend, how little data it rests on, and that it describes rather than explains.',
        },
      },
      {
        code: {
          title: 'Email to Marcus',
          kind: 'write',
          prompt: 'Write a short email to Marcus, 3 to 5 sentences: the forecast for week 5 in cups, the trend per week, and one limit of the estimate.',
          starter: 'Hi Marcus,',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Gives the week 5 forecast (about 750 cups)', uses: '750|7\\.5|seven hundred' },
            { name: 'Gives the weekly trend (about 140 cups)', uses: '140|1\\.4' },
            { name: 'Names a limit of the estimate', uses: 'four weeks|only four|few weeks|small|rough|uncertain|limit|estimate', flags: 'i' },
          ],
          hints: [
            'Lead with the number Marcus asked for: the forecast for week 5, in cups.',
            'Add the trend (140 cups a week), then one honest limit: it rests on only four weeks.',
          ],
          solution: 'Hi Marcus, based on the first four weeks I expect about 750 cups of cold drinks in week 5. Sales have been rising by roughly 140 cups a week. This estimate rests on only four weeks of data, so treat it as a rough guide and keep a small buffer. I will refit the line as soon as week 5 is in. Thanks, Dana',
          review: 'Look for: the forecast stated as a number of cups, the weekly trend, and an honest limit such as how little data it rests on. It should be plain and short enough for a busy manager.',
          after: 'That is what a manager can use: a number, a trend and an honest limit, in under a minute of reading.',
        },
      },
    ],
    recap: [
      'Least squares picks the line with the smallest squared residuals. Solve AᵀA x = Aᵀ y for its intercept and slope.',
      'The slope is a rate. A forecast is the line read at a new x, and residuals are actual minus fitted.',
      'SLOPE, INTERCEPT and FORECAST do the work. Know the method so you can check them.',
      'Report the number, the trend and the limits. A trend line describes but does not explain.',
    ],
    words: [
      { term: 'least squares', means: 'fitting the line whose squared misses add up to the smallest total' },
      { term: 'residual', means: 'actual value minus the value the fitted line gives' },
      { term: 'normal equations', means: 'AᵀA x = Aᵀ y, whose solution is the best-fit x' },
      { term: 'forecast', means: 'a value read off the fitted line at a new input' },
      { term: 'outlier', means: 'a point far from the pattern of the rest' },
    ],
    homework: {
      deed: 'Fit a trend line to six of your own numbers and write a 3-sentence note',
      how: '1. Choose something you track, such as steps, study hours or lunch spending, for six days or weeks. 2. Put the numbers in a sheet and use =SLOPE, =INTERCEPT and =FORECAST for the next value. 3. Check that the residuals add up to about zero. 4. Write three sentences giving the forecast, the trend and one limit. Keep the sheet and the note.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math204-10',
    title: 'Game developer: placing a sprite with matrices',
    minutes: 13,
    goals: [
      'Build rotate, scale and move as matrices, using three coordinates',
      'Compose transforms and explain why the order matters',
      'Diagnose and describe an order-of-transforms bug',
    ],
    steps: [
      {
        say: "Today you work at a two-person game studio. A bug report arrives, and the bug turns out to be pure linear algebra.",
        board: {
          title: 'On the Job: Moving Things',
          lines: [
            'Case: a ship that orbits instead of spinning',
            'Rotate and scale are matrices; so is a move, with a trick',
            'The order of multiplication is the order of events',
            'Same idea: CSS, game engines, 3D libraries',
          ],
        },
      },
      { say: "The report: the ship should spin in place and fly to the dock at (5, 2), but it swings around the map like a planet. You open the transform code." },
      {
        say: "A rotation by θ is a 2 by 2 matrix. A 90 degree counterclockwise turn sends (1, 0) to (0, 1) and (0, 1) to (−1, 0). Scaling is a diagonal matrix.",
        board: {
          title: '2D building blocks',
          lines: [
            'Rotation: [ cos θ  −sin θ ; sin θ  cos θ ]',
            '90° turn: [ 0  −1 ; 1  0 ]',
            'Scale by s: [ s  0 ; 0  s ]',
            'A move adds numbers; a 2 by 2 matrix only mixes them',
          ],
        },
      },
      { say: "Moving a point by (5, 2) adds to it, and no 2 by 2 matrix can add. The fix is a trick: give every point a third coordinate, always 1." },
      {
        say: "With (x, y, 1), a move becomes a 3 by 3 matrix. The last column carries the shift. Now turn, scale and move are all matrices, and they multiply.",
        board: {
          title: 'Homogeneous coordinates',
          lines: [
            'Point (x, y) becomes ( x, y, 1 )',
            'Move by (5, 2): [ 1 0 5 ; 0 1 2 ; 0 0 1 ]',
            'Turn 90°: [ 0 −1 0 ; 1 0 0 ; 0 0 1 ]',
            'Move·Turn on (1, 0, 1) gives ( 5, 3, 1 )',
            'Check: turn to (0, 1), then add (5, 2)',
          ],
        },
      },
      {
        check: {
          ask: 'A move by (4, 1) is written as a 3 by 3 matrix. Which part carries the shift?',
          replies: ['The first column', 'The middle column', 'The last column', 'The bottom row'],
          right: 2,
          why: 'The matrix is [ 1 0 4 ; 0 1 1 ; 0 0 1 ]. The last column, multiplied by the 1 in the point, adds 4 to x and 1 to y.',
        },
      },
      { say: "Now the bug. In a product, the matrix nearest the point acts first. In M = Move · Turn, the Turn happens first, then the Move. Swap them: new ship." },
      {
        say: "The ship's nose is at (1, 0). Turn 90° then move by (5, 2): it lands at (5, 3). Move first, then turn: (6, 2) turns into (−2, 6). Not close at all.",
        board: {
          title: 'Order is the bug',
          lines: [
            'Turn, then move:  (1, 0) → (0, 1) → (5, 3)',
            'Move, then turn:  (1, 0) → (6, 2) → (−2, 6)',
            'Move · Turn is not Turn · Move',
            'The matrix next to the point acts first',
          ],
        },
      },
      {
        check: {
          ask: 'M = Move · Turn · Scale is applied to a point. Which step happens first?',
          replies: ['The move', 'The turn', 'The scale', 'They all happen at once'],
          right: 2,
          why: 'The matrix next to the point acts first, so Scale goes first, then Turn, then Move. Reading the product right to left gives the order of events.',
        },
      },
      { say: "That explains the planet. The code moved the ship to the dock first, then rotated everything about the origin, carrying the ship around in a circle." },
      { say: "The fix: scale and turn the ship while it still sits at the origin, then move it. That is M = Move · Turn · Scale, with the scale applied first." },
      { say: "You will meet this in CSS too. There, transform: translate() rotate() means the rotation acts on the element's points first, then the move." },
      { say: "One screen detail: most screens put y pointing down, so a positive angle turns clockwise. Check your engine's convention first." },
      { say: "3D works the same way with a 4 by 4 matrix and a fourth coordinate of 1. Engines multiply these every frame for thousands of objects." },
      {
        solve: {
          title: 'Follow a point through three moves',
          prompt: 'A nose at (2, 0) is scaled by 3, then turned 90° counterclockwise (x, y becomes −y, x), then moved by (4, −1). What is its final y-coordinate?',
          answer: 5,
          hints: [
            'Scale: (6, 0). Turn: (x, y) becomes (−y, x), giving (0, 6).',
            'Move: add (4, −1) to (0, 6).',
          ],
          solution: 'Scale: (2, 0) becomes (6, 0). Turn: (6, 0) becomes (0, 6). Move: (0, 6) + (4, −1) = (4, 5). The final y-coordinate is 5.',
          after: 'The nose ends at (4, 5). Writing each stage as its own point is the safest way to avoid slips.',
        },
      },
      { pause: 'Questions? Order of multiplication trips up even professionals. Ask now if left and right still feels backward.' },
      {
        solve: {
          title: 'The same moves, reversed',
          prompt: 'Now do the opposite order on the same nose (2, 0): moved by (4, −1) first, then turned 90° counterclockwise, then scaled by 3. What is the final y-coordinate?',
          answer: 18,
          hints: [
            'Move: (2, 0) + (4, −1) = (6, −1).',
            'Turn: (x, y) becomes (−y, x), so (6, −1) becomes (1, 6). Then multiply by 3.',
          ],
          solution: 'Move: (6, −1). Turn: (−(−1), 6) = (1, 6). Scale: (3, 18). The final y-coordinate is 18, compared with 5 in the other order.',
          after: '18, against 5 before. Same three moves, very different ships: that is the bug in numbers.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how to read a product of transforms, and why a move needs a third coordinate.',
          example: 'The matrix nearest the point acts first, so read right to left. A move adds numbers, which a 2 by 2 matrix cannot do, so a third coordinate of 1 turns it into a matrix.',
        },
      },
      {
        code: {
          title: 'The pull request description',
          kind: 'write',
          prompt: 'Write a pull request description, 3 to 5 sentences: what the bug was, what you changed about the order of the transforms, and how a teammate can check it.',
          starter: '',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Mentions the order of the transforms', uses: 'order' },
            { name: 'Mentions the origin', uses: 'origin' },
            { name: 'Says how to check it', uses: 'check|test|verify|run|confirm', flags: 'i' },
          ],
          hints: [
            'Say what was wrong: the ship was moved before it was rotated, so it turned about the origin.',
            'Then the fix, the order Scale, Turn, Move, and one way to check: fly the ship to the dock and watch it spin in place.',
          ],
          solution: 'The ship orbited the map because the code applied the move before the rotation, so the rotation acted about the origin. I changed the order of the transforms to scale, then turn, then move, which is Move · Turn · Scale. To check it, run the level, fly to the dock at (5, 2) and confirm the ship spins in place. I also added a test that places the nose at (1, 0) and expects (5, 3).',
          review: 'Look for: a clear statement of the cause (order, rotation about the origin), the specific fix, and a way a teammate can verify it. Brief and concrete.',
          after: 'A good description tells the reviewer the cause, the fix and the check, so they can approve it in a minute.',
        },
      },
    ],
    recap: [
      'Rotation and scale are matrices. A move becomes a matrix once points get a third coordinate of 1.',
      'In a product of transforms the matrix nearest the point acts first, so read right to left.',
      'Move · Turn and Turn · Move give different results. Most graphics bugs of this kind are order bugs.',
      'The same pattern appears in CSS, game engines and 3D libraries, with a 4 by 4 matrix in 3D.',
    ],
    words: [
      { term: 'transform', means: 'a rule that moves, turns or scales every point, written as a matrix' },
      { term: 'homogeneous coordinates', means: 'points written with an extra coordinate of 1 so a move becomes a matrix' },
      { term: 'composition', means: 'doing one transform after another, as a matrix product' },
      { term: 'sprite', means: 'a flat picture moved around the screen in a game' },
    ],
    homework: {
      deed: 'Turn and move a paper triangle both ways and photograph the results',
      how: '1. On graph paper mark a triangle with corners (0, 0), (2, 0) and (0, 1), and cut out a paper copy. 2. Work out by hand where its corners land if turned 90° counterclockwise about the origin, then moved by (3, 1). 3. Do it with the paper and compare. 4. Reset, move first and then turn, and compare again. Photograph both results.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/CSS/transform',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math204-11',
    title: 'Planner: an input–output model for two industries',
    minutes: 13,
    goals: [
      'Set up the model (I − A) x = d from a table of inputs',
      'Solve for the total output each industry must reach',
      'Report the result with its assumptions to decision makers',
    ],
    steps: [
      {
        say: "Today you work for a county development office. Two industries depend on each other, and the board wants to know what each must produce.",
        board: {
          title: 'On the Job: Inputs and Outputs',
          lines: [
            'Case: a county plans for two linked industries',
            'Each industry buys inputs from the other',
            'A: inputs per dollar.  d: demand.  x: total output',
            '(I − A) x = d, a system you can solve',
            'Report the totals, and what they assume',
          ],
        },
      },
      { say: "Rosa works at the office. The county has farms and workshops. Farms need tools and repairs; workshops need hides and timber. Each needs the other." },
      {
        say: "A table says how much each industry buys per dollar of its own output. Read it by columns: each column is one industry's shopping list.",
        board: {
          title: 'The technical table A',
          lines: [
            'Per $1 of output from:      Farms   Workshops',
            'Buys farm goods:             0.20      0.30',
            'Buys workshop goods:         0.40      0.10',
            'Each column is one shopping list',
            'Column sums: 0.60 and 0.40',
          ],
        },
      },
      { say: "People outside those industries, such as households, buy the rest. That final demand is d: say $30 million of farm goods and $24 million of workshop." },
      { say: "Let x be the total each industry must produce. Part of x is used up by the industries themselves, which is A x. What is left over must equal d." },
      {
        say: "That gives x − A x = d, which is (I − A) x = d. It is just two equations in two unknowns, solved the way you already know.",
        board: {
          title: 'The model',
          lines: [
            'x = A x + d: total = used by industry + final demand',
            '(I − A) x = d',
            'I − A = [ 0.8  −0.3 ; −0.4  0.9 ]',
            'det = 0.72 − 0.12 = 0.60',
            'Inverse = (1/0.6) [ 0.9  0.3 ; 0.4  0.8 ]',
          ],
        },
      },
      {
        say: "Multiply the inverse by d = (30, 24). First entry: 0.9·30 + 0.3·24 = 34.2. Second: 0.4·30 + 0.8·24 = 31.2. Divide both by 0.6 and check.",
        board: {
          title: 'The answer',
          lines: [
            'x = (1/0.6)( 34.2, 31.2 ) = ( 57, 52 )',
            'Farms must produce $57 million',
            'Workshops must produce $52 million',
            'Check farms: 0.8·57 − 0.3·52 = 45.6 − 15.6 = 30',
            'Check workshops: −0.4·57 + 0.9·52 = 24',
          ],
        },
      },
      { say: "The totals, 57 and 52, are well above the 30 and 24 that customers want. The difference is what the industries buy from each other along the way." },
      {
        check: {
          ask: 'Farms produce $57 million and customers take $30 million. Where does the other $27 million go?',
          replies: [
            'It is lost to waste',
            'It becomes profit',
            'Farms and workshops use it up as inputs',
            'It is exported',
          ],
          right: 2,
          why: 'Inputs from farm output: 0.20 × 57 + 0.30 × 52 = 11.4 + 15.6 = 27. That is exactly the gap between total output and final demand.',
        },
      },
      { say: "This is Leontief's input–output model. Wassily Leontief won the 1973 Nobel Prize in economics for it. Planners still use it to see how change spreads." },
      { say: "In the U.S., the Bureau of Economic Analysis publishes real input–output tables and regional multipliers. A real office would start there." },
      { say: "Two checks before you report. Each column of A should sum to less than 1, and every entry of x should be positive. Fail either and look again." },
      {
        check: {
          ask: 'A column of A sums to 1.2. What does that say about that industry?',
          replies: [
            'It earns a 20 percent profit',
            'It spends $1.20 on inputs for each $1 it makes, so the data is suspect',
            'It is twice as productive',
            'Nothing; column sums are not meaningful',
          ],
          right: 1,
          why: 'Each column is what an industry buys per dollar it sells. Over 1 means it spends more than it earns, which cannot run, so recheck the data.',
        },
      },
      { say: "Honesty about assumptions is part of the job. The model assumes fixed ratios: double the output, double the inputs. Real firms change methods." },
      {
        solve: {
          title: 'A different demand',
          prompt: 'Use the same A. If final demand is 36 for farms and 12 for workshops (millions of dollars), how much must workshops produce? Use x = (1/0.6) [ 0.9 0.3 ; 0.4 0.8 ] d.',
          answer: 40,
          hints: [
            'The second entry is (0.4 × 36 + 0.8 × 12) / 0.6.',
            'That is (14.4 + 9.6) / 0.6.',
          ],
          solution: 'Workshops: (14.4 + 9.6)/0.6 = 24/0.6 = 40. Farms: (0.9·36 + 0.3·12)/0.6 = 36/0.6 = 60. Check workshops: −0.4·60 + 0.9·40 = −24 + 36 = 12.',
          after: 'Workshops must produce 40, farms 60. And the check against d = (36, 12) works.',
        },
      },
      { pause: 'Questions? Inverting I − A is the only new idea. Ask now if where d and x come from is still fuzzy.' },
      {
        solve: {
          title: 'The ripple of one extra order',
          prompt: 'Back at d = (30, 24), final demand for farm goods rises by 6 (to 36) while workshop demand stays 24. By how much must workshop output rise?',
          answer: 4,
          hints: [
            'Only the first column of the inverse matters now: (0.9, 0.4) / 0.6.',
            'Workshop output changes by (0.4 / 0.6) × 6.',
          ],
          solution: 'The change in x is (1/0.6)[0.9 0.3; 0.4 0.8](6, 0) = (9, 4). So workshop output rises by 4, and farms by 9. Check: d = (36, 24) gives workshops 56, up from 52.',
          after: 'Workshops rise by 4, farms by 9. One extra farm order spreads through both industries.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what A, d and x each stand for, and why total output exceeds final demand.',
          example: 'A holds inputs per dollar, d is what outside customers buy, and x is total output. Industries use some of their own output as inputs, so x is bigger than d.',
        },
      },
      {
        code: {
          title: 'The memo to the county board',
          kind: 'write',
          prompt: 'Write a short memo to the county board, 3 to 5 sentences: the output each industry must reach to meet demand of 30 and 24, and one assumption behind it.',
          starter: '',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Gives the farm output (57)', uses: '57' },
            { name: 'Gives the workshop output (52)', uses: '52' },
            { name: 'States an assumption', uses: 'assum|fixed|ratio|constant', flags: 'i' },
          ],
          hints: [
            'Give both totals with their units: dollars, in millions.',
            'Name one assumption, such as the input ratios staying fixed, and say what you would check.',
          ],
          solution: 'To supply $30 million of farm goods and $24 million of workshop goods, farms must produce about $57 million and workshops about $52 million. The extra output is what the two industries buy from each other. This estimate assumes the input ratios stay fixed, so a change in methods would change the totals. I recommend we confirm the ratios against current records before planning around them.',
          review: 'Look for: both totals with units, a plain reason the totals exceed final demand, and a clear assumption. A board member should be able to act on it.',
          after: 'Good. Totals first, the reason second, the assumption named. That is a memo a board will read.',
        },
      },
    ],
    recap: [
      'A holds the inputs each industry buys per dollar it sells. Final demand d is what outside customers buy.',
      'Total output x satisfies x = A x + d, which is (I − A) x = d. Solve it like any system.',
      'Total output exceeds final demand because industries use each other’s goods.',
      'Check the columns of A and the signs of x, and always state the model’s assumptions.',
    ],
    words: [
      { term: 'input–output model', means: 'a table-based model of how industries use each other’s output' },
      { term: 'final demand', means: 'what customers outside the industries buy' },
      { term: 'technical matrix', means: 'the table of inputs needed per dollar of each industry’s output' },
      { term: 'multiplier', means: 'how much total output changes for one extra dollar of final demand' },
    ],
    homework: {
      deed: 'Model two linked parts of a club or business you know, and write a memo',
      how: '1. Pick two parts of something you know that supply each other, such as a kitchen and a bar, or a garden and a compost bin. 2. Guess a 2 by 2 table A with each column summing below 1, and mark every number as a guess. 3. Choose a demand d, build I − A in four cells (1 minus A on the diagonal, minus A elsewhere), and solve with =MMULT(MINVERSE(those four cells), d). 4. Check by hand that (I − A) x = d. Write three sentences with the totals and your assumptions.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math204-12',
    title: 'Engineer: a circuit and trusting the answer',
    minutes: 14,
    goals: [
      'Write mesh equations for a two-loop circuit and solve them',
      'Verify a solution by substitution and by a power balance',
      'Explain why a nearly singular system needs extra care',
    ],
    steps: [
      {
        say: "Today you are a junior electrical engineer. A senior colleague hands you a circuit and says: find the currents, then show me why I should believe you.",
        board: {
          title: 'On the Job: Trust, but Verify',
          lines: [
            'Case: two loops of resistors on a 13 V supply',
            'Mesh currents give a linear system',
            'Verify with energy: power in equals power out',
            'Some systems magnify tiny errors',
            'Hand off the result together with its checks',
          ],
        },
      },
      {
        say: "The circuit has a 13 volt supply in loop 1 with a 2 ohm resistor, a 4 ohm resistor in loop 2, and a 3 ohm resistor shared between the two loops.",
        board: {
          title: 'The circuit (volts, ohms, amps)',
          lines: [
            'Loop 1: 13 V supply, 2 Ω, and the shared 3 Ω',
            'Loop 2: 4 Ω and the shared 3 Ω, no supply',
            'I1 and I2: the current round each loop',
            'Kirchhoff: around a loop, rises equal drops',
            'Ohm: drop = resistance × current',
          ],
        },
      },
      { say: "The shared resistor carries both loop currents, in opposite directions, so its drop is 3 times (I1 − I2). Now write one equation for each loop." },
      {
        say: "Loop 1: 2·I1 + 3(I1 − I2) = 13, which is 5·I1 − 3·I2 = 13. Loop 2: 4·I2 + 3(I2 − I1) = 0, which is −3·I1 + 7·I2 = 0.",
        board: {
          title: 'Mesh equations',
          lines: [
            '5·I1 − 3·I2 = 13',
            '−3·I1 + 7·I2 = 0',
            'A = [ 5  −3 ; −3  7 ],   b = ( 13, 0 )',
            'det A = 35 − 9 = 26',
            'Inverse = (1/26) [ 7  3 ; 3  5 ]',
          ],
        },
      },
      { say: "Then I = A⁻¹ b = (1/26)(7·13, 3·13) = (91/26, 39/26) = (3.5, 1.5). So loop 1 carries 3.5 amps and loop 2 carries 1.5 amps." },
      { say: "Now prove it. Substitute: 5(3.5) − 3(1.5) = 17.5 − 4.5 = 13, and −3(3.5) + 7(1.5) = −10.5 + 10.5 = 0. Both equations hold." },
      {
        say: "A second, independent check uses energy. The supply delivers 13 × 3.5 = 45.5 watts. The three resistors must use exactly that much.",
        board: {
          title: 'Power check',
          lines: [
            'Supply: 13 V × 3.5 A = 45.5 W',
            '2 Ω: 2 × 3.5² = 24.5 W',
            '4 Ω: 4 × 1.5² = 9 W',
            'Shared 3 Ω carries 2 A: 3 × 2² = 12 W',
            '24.5 + 9 + 12 = 45.5 W  ✓',
          ],
        },
      },
      {
        check: {
          ask: 'The shared 3 Ω resistor carries the difference I1 − I2. What current is that?',
          replies: ['5 A', '3.5 A', '2 A', '1.5 A'],
          right: 2,
          why: 'I1 − I2 = 3.5 − 1.5 = 2 amps. Using 5 amps is a slip that adds the currents instead of subtracting them.',
        },
      },
      { say: "Physics gave you a check algebra cannot: energy in must equal energy out. If it fails, a number or an equation is wrong. Engineers lean on this." },
      {
        say: "Now a hidden danger. Some systems are nearly singular, and a tiny change in the data swings the answer wildly. Look at this one.",
        board: {
          title: 'A nearly singular system',
          lines: [
            'x + y = 2',
            'x + 1.0001·y = 2.0001   gives (1, 1)',
            'x + 1.0001·y = 2.0002   gives (0, 2)',
            'A change of 0.0001 in the data moved x by 1',
            'det = 0.0001, nearly zero',
          ],
        },
      },
      { say: "Measured values always carry small errors. If the system magnifies them like this, the answer is not trustworthy, however neatly the algebra went." },
      { say: "The condition number measures this magnification. In Python, numpy.linalg.cond(A) gives it. Near 1 is healthy; here it is about 40,000." },
      {
        check: {
          ask: 'A solver returns an answer with a tiny residual b − A x, but the condition number is 10¹². What should you conclude?',
          replies: [
            'The answer is accurate, because the residual is tiny',
            'The answer could still be far off, so retest with slightly changed data',
            'The matrix is certainly singular',
            'The residual must have been computed wrongly',
          ],
          right: 1,
          why: 'A huge condition number means small input errors can cause big output errors, and a tiny residual does not prove accuracy. Nudge the data and see if the answer moves.',
        },
      },
      { say: "A word on safety. Buildings and electrical systems that people depend on are checked and signed by licensed engineers. Show your checks plainly." },
      {
        solve: {
          title: 'A stronger supply',
          prompt: 'Same resistors, but the supply is 26 V. What is I2 in amps? The equations are 5·I1 − 3·I2 = 26 and −3·I1 + 7·I2 = 0.',
          answer: 3,
          hints: [
            'The system is linear, so doubling the supply doubles both currents.',
            'At 13 V, I2 was 1.5.',
          ],
          solution: 'Solve 5I1 − 3I2 = 26 and −3I1 + 7I2 = 0. I = (1/26)(7·26, 3·26) = (7, 3). So I2 = 3 amps, double the 1.5 at 13 V. Check: 35 − 9 = 26 and −21 + 21 = 0.',
          after: 'I2 = 3 amps, double the old value. Linear systems scale, which is a handy check.',
        },
      },
      { pause: 'Questions? The two habits here are checking by substitution and by physics. Ask if either needs another look.' },
      {
        solve: {
          title: 'Power in the shared resistor',
          prompt: 'Back at 13 V with I1 = 3.5 and I2 = 1.5 amps, how many watts does the shared 3 Ω resistor use? (Power = resistance × current², and its current is I1 − I2.)',
          answer: 12,
          unit: 'watts',
          hints: [
            'Its current is 3.5 − 1.5 = 2 amps.',
            'Power = 3 × 2².',
          ],
          solution: 'The shared resistor carries 3.5 − 1.5 = 2 A. Power = 3 × 2² = 12 W. With 24.5 W in the 2 Ω and 9 W in the 4 Ω, the total is 45.5 W, matching the supply.',
          after: '12 watts. And 24.5 + 9 + 12 matching the supply is the check that makes the work believable.',
        },
      },
      {
        note: {
          prompt: 'In your own words: two ways to check a solved system, and what a huge condition number warns you about.',
          example: 'Substitute back into the original equations, and check a physical law such as power in equals power out. A huge condition number warns that small data errors can ruin the answer.',
        },
      },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'Write a handoff note to the senior engineer, 3 to 5 sentences: the two loop currents, how you checked them, and one warning about trusting a computed answer.',
          starter: '',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Gives I1 = 3.5 A', uses: '3\\.5' },
            { name: 'Gives I2 = 1.5 A', uses: '1\\.5' },
            { name: 'Describes a check', uses: 'power|energy|45\\.5|substitut|plug', flags: 'i' },
          ],
          hints: [
            'State both currents with units: I1 = 3.5 A and I2 = 1.5 A.',
            'Name the checks (substitution, the power balance of 45.5 W) and end with one honest caution.',
          ],
          solution: 'The loop currents are I1 = 3.5 A and I2 = 1.5 A. I checked them two ways: I substituted them into both mesh equations, and the 45.5 W from the supply matches the power used in the three resistors. The system is well conditioned, so small errors in the resistor values will not change the answer much. A computed answer is only as good as its inputs, so please confirm the resistor values before this goes further.',
          review: 'Look for: both currents with units, two distinct checks named, and a sensible caution about inputs or conditioning. A senior engineer should be able to trust it at a glance.',
          after: 'That note says what you found, why to believe it and what could still go wrong. Seniors value that.',
        },
      },
    ],
    recap: [
      'Mesh analysis turns a circuit into a linear system A I = b, solved like any other.',
      'Check by substituting into the equations and by a physical law, such as power in equal to power out.',
      'A nearly singular system, with a huge condition number, can turn tiny data errors into big answer errors.',
      'Hand off results with the checks, and leave safety-critical sign-off to licensed engineers.',
    ],
    words: [
      { term: 'mesh current', means: 'the current imagined to circulate round one loop of a circuit' },
      { term: 'power balance', means: 'the check that power supplied equals power used' },
      { term: 'condition number', means: 'a measure of how much a system magnifies errors in its data' },
      { term: 'residual', means: 'b − A x, how far a proposed answer is from satisfying the system' },
    ],
    homework: {
      deed: 'Solve a two-loop circuit on paper and verify it with a power balance',
      how: '1. Use a 12 V supply with 1 Ω in loop 1, 2 Ω in loop 2 and a shared 2 Ω resistor. 2. Write the two mesh equations, solve for I1 and I2 (you should get 6 A and 3 A), and substitute back. 3. Add up the power in all three resistors and compare with the supply. 4. Optionally build the same circuit in a free online simulator. No real wiring. Keep the page.',
      link: 'https://www.falstad.com/circuit/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math204-13',
    title: 'Project: plan a model of your own routine',
    minutes: 13,
    goals: [
      'Choose two states and a fixed rule for sorting your days',
      'Count day-to-day transitions and write them as a matrix',
      'Plan how you will judge the model before you build it',
    ],
    steps: [
      {
        say: "Unit four is one project over four lessons. You will build a small model of your own life, check it honestly, and finish with something to show.",
        board: {
          title: 'Project: Your Routine as a Matrix',
          lines: [
            'One project, four lessons, four sittings of homework',
            'Question: how does today predict tomorrow?',
            'Plan (13), build (14), check (15), show (16)',
            'Tools: a spreadsheet, MMULT, a transition matrix',
          ],
        },
      },
      { say: "The project: a two-state model of your own days. Each day is Active or Quiet, by a measure you can look up. A matrix says what tomorrow may bring." },
      { say: "Pick the measure now. Steps from your phone's health app work, so does screen time or whether you studied. It must be a yes or no you can recover." },
      {
        say: "Make the line a fixed number, not the median. A median split puts half your days on each side by construction, which hides any pattern.",
        board: {
          title: 'Define the two states',
          lines: [
            'Active: at least 6,000 steps (your own fixed line)',
            'Quiet: fewer than 6,000',
            'Not the median: that forces a 50-50 split',
            'Write the rule down before you look at the data',
          ],
        },
      },
      { say: "Next, the data. Collect 28 or more days in a row, in order, as a column of A and Q. Order matters, since the model compares each day with the next." },
      {
        say: "Now count the pairs: A then A, A then Q, Q then A, Q then Q. Days in a row give one fewer pair, since the last day has no tomorrow.",
        board: {
          title: 'Counting transitions',
          lines: [
            'Days:  A A Q A A A Q Q A A A   (11 days, 10 pairs)',
            'From A: 5 stayed A, 2 went to Q   (7 pairs)',
            'From Q: 2 went to A, 1 stayed Q   (3 pairs)',
            'P(A→A) = 5/7,   P(A→Q) = 2/7',
            'P(Q→A) = 2/3,   P(Q→Q) = 1/3',
          ],
        },
      },
      {
        say: "Each column is a starting state, and its entries are the chances of tomorrow's state, so each column adds to 1. Columns are today, rows are tomorrow.",
        board: {
          title: 'The transition matrix',
          lines: [
            'P = [ 5/7  2/3 ; 2/7  1/3 ]',
            'Column 1: today Active.  Column 2: today Quiet',
            'Row 1: tomorrow Active.  Row 2: tomorrow Quiet',
            'Each column sums to 1',
            'Tomorrow = P × today',
          ],
        },
      },
      {
        check: {
          ask: 'In P = [ 5/7  2/3 ; 2/7  1/3 ], what does the entry 2/7 mean?',
          replies: [
            'If today is Quiet, tomorrow is Active with chance 2/7',
            '2/7 of all days are Quiet',
            'If today is Active, tomorrow is Quiet with chance 2/7',
            'Two Quiet days in a row have chance 2/7',
          ],
          right: 2,
          why: 'Columns are today and rows are tomorrow. The 2/7 sits in column 1 (today Active) and row 2 (tomorrow Quiet): 2 of the 7 Active days were followed by a Quiet one.',
        },
      },
      { say: "Count honestly and write down how many pairs stand behind each probability. Under about 20 pairs, every entry is shaky, and your report should say so." },
      { say: "Plan how you will judge the model before you build it: build it from the first 21 days, predict the last 7, and compare with what happened." },
      { say: "Privacy matters. This is your own data, and health data is sensitive. Keep the sheet on your own device and share only the summary you choose." },
      { say: "Also write down what the model cannot do. It will not tell you why a day was Active. It only describes how your days tend to follow each other." },
      {
        check: {
          ask: 'Why should Active not mean "above your own median"?',
          replies: [
            'Medians cannot be computed in a spreadsheet',
            'A median split puts half the days on each side by construction, hiding the real pattern',
            'It would make the matrix larger',
            'It makes the columns sum to more than 1',
          ],
          right: 1,
          why: 'Half of any set of days lies above its own median, so the Active share would be about 50 percent whatever you did. A fixed line lets the data show how active you really are.',
        },
      },
      { say: "A tip on the counting: highlight your column of days and read down it slowly once. One missing or doubled day shifts every pair after it." },
      { say: "Two for you now. The first turns counts into a probability. The second checks that you can count pairs without the classic off-by-one slip." },
      {
        solve: {
          title: 'One transition probability',
          prompt: 'Among your Active days, 12 were followed by Active and 4 by Quiet. What is P(A→A) as a decimal?',
          answer: 0.75,
          accept: ['3/4'],
          hints: [
            'There are 12 + 4 = 16 pairs that start from an Active day.',
            'P(A→A) = 12 / 16.',
          ],
          solution: 'Pairs starting from Active: 12 + 4 = 16. P(A→A) = 12/16 = 0.75, and P(A→Q) = 4/16 = 0.25. The two chances add to 1, as a column must.',
          after: '0.75, and 0.25 for the other. A column that does not add to 1 is the quickest sign of a counting slip.',
        },
      },
      { pause: 'Questions on the plan? Your homework is this step done in real life, so ask now about the measure, the line or the counting.' },
      {
        solve: {
          title: 'Days and pairs',
          prompt: 'You log 30 days in a row, in order. How many (today, tomorrow) pairs does that give?',
          answer: 29,
          hints: [
            'Every day but the last has a tomorrow.',
            'That is 30 − 1.',
          ],
          solution: 'Each day except the last has a day after it, so 30 days give 29 pairs. They are split between those starting from Active and those starting from Quiet.',
          after: '29. Forgetting that the last day has no tomorrow is the classic off-by-one slip.',
        },
      },
      {
        note: {
          prompt: 'In your own words: your two states, the fixed line, and where your data will come from.',
          example: 'Active means at least 6,000 steps, Quiet means fewer. The data is the last 28 days from my phone health app, copied into a sheet in order.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your project plan, 3 to 5 sentences: the measure and its fixed line, where the data comes from, how you will judge the model, and how you will keep it private.',
          starter: '',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Names the data source or measure', uses: 'steps|screen|studied|phone|app|log|calendar|journal|sleep', flags: 'i' },
            { name: 'Says how the model will be judged', uses: 'hold|last 7|last seven|predict|compare', flags: 'i' },
            { name: 'Says how the data stays private', uses: 'private|privacy|own device|my device|my phone|my computer', flags: 'i' },
          ],
          hints: [
            'Name the measure and the line, such as at least 6,000 steps a day, and where the numbers come from.',
            'Then the test (build on 21 days, predict the last 7) and one sentence on privacy.',
          ],
          solution: 'My measure is whether I walk at least 6,000 steps in a day: Active if so, Quiet if not. The data comes from my phone health app for the last 28 days, copied into a sheet in order. I will count how each day follows the one before and build the 2 by 2 matrix, keeping the sheet on my own device. To judge it, I will build the matrix from the first 21 days and compare its prediction with the last 7.',
          review: 'Look for: a clear measure with a fixed line (not a median), a real data source, a hold-out test, and a note on privacy. It should be specific enough for someone else to repeat.',
          after: 'That plan is specific enough to carry out and to check. Most projects fail from a vague first step, not a hard second one.',
        },
      },
    ],
    recap: [
      'Choose two states, such as Active and Quiet, with a fixed, written rule. A median would force a half-and-half split.',
      'Count transitions in order: n days give n − 1 pairs. Divide by the pairs starting from each state.',
      'Columns are today and rows are tomorrow, and each column adds to 1.',
      'Decide in advance how you will test the model, and keep personal data private.',
    ],
    words: [
      { term: 'state', means: 'one of the situations a day can be in, such as Active or Quiet' },
      { term: 'transition', means: 'the move from one day’s state to the next day’s' },
      { term: 'transition matrix', means: 'a matrix of chances of tomorrow’s state given today’s, columns adding to 1' },
      { term: 'hold-out', means: 'data kept back from building a model so it can be used to test it' },
    ],
    homework: {
      deed: 'Plan the project and collect 28 days of data in order',
      how: '1. Choose a yes-or-no measure of your days and write the rule with a fixed line (for example, at least 6,000 steps). 2. Find 28 or more days in a row from your phone, calendar or notes. No history? Rebuild it from your calendar or notes (days you studied, say), or, just to practice, use a made-up 28-day series and label it an example. 3. Enter them in a sheet in order, one column of A and Q. 4. Count the pairs starting from each state and write them down. 5. Write your plan in 3 to 5 sentences. Keep the sheet private.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math204-14',
    title: 'Project: build the matrix and find the long run',
    minutes: 13,
    goals: [
      'Build the transition matrix in a spreadsheet and test its columns',
      'Forecast the days ahead by multiplying by the matrix',
      'Find the long-run split and the second eigenvalue',
    ],
    steps: [
      {
        say: "You have your days in order. Today you build the matrix and ask two big questions: what happens tomorrow, and what happens in the long run?",
        board: {
          title: 'Project Step 2: Build It',
          lines: [
            'Count pairs, divide: the transition matrix',
            'Today to tomorrow: multiply by P',
            'Long run: the eigenvector for λ = 1',
            'Second eigenvalue: how fast the past fades',
          ],
        },
      },
      { say: "With days in A2:A29, count A-then-Q pairs with =SUMPRODUCT((A2:A28=\"A\")*(A3:A29=\"Q\")). Change the letters for the other three counts." },
      { say: "Divide each count by the total starting from that state. Check that every column adds to 1. If not, you counted a pair twice or missed one." },
      {
        say: "Tomorrow's forecast is a matrix times a vector. If today is Active the vector is (1, 0). Multiply P by it and read tomorrow's chances off the result.",
        board: {
          title: 'Forecasting with P',
          lines: [
            'P = [ 5/7  2/3 ; 2/7  1/3 ],  today Active = ( 1, 0 )',
            'Tomorrow = P × today = ( 5/7, 2/7 )',
            'Two days: P × ( 5/7, 2/7 ) = ( 103/147, 44/147 )',
            'About ( 0.70, 0.30 )',
            'Each further day is one more multiplication by P',
          ],
        },
      },
      { say: "After two days the forecast is already about 70 percent Active, and it hardly moves after that. The model has a resting point we can find exactly." },
      { say: "The long-run split is a vector π with P π = π. That says π is an eigenvector of P with eigenvalue 1. Every transition matrix has eigenvalue 1." },
      {
        say: "For two states there is a shortcut. In balance, the flow from Active to Quiet equals the flow back. That gives a formula, and it checks out here.",
        board: {
          title: 'The long-run split',
          lines: [
            'Balance: π_A · P(A→Q) = π_Q · P(Q→A)',
            'π_A = P(Q→A) / ( P(A→Q) + P(Q→A) )',
            'Here: (2/3) / (2/7 + 2/3) = 14/20 = 0.7',
            'π = ( 0.7, 0.3 )',
            'Check: P π = ( 0.5 + 0.2, 0.2 + 0.1 ) = π',
          ],
        },
      },
      {
        check: {
          ask: 'Which test shows a vector π is the long-run split of P?',
          replies: [
            'π has equal entries',
            'P π = 0',
            'P π = π, and its entries add to 1',
            'π is the first column of P',
          ],
          right: 2,
          why: 'The long-run split is unchanged by one more day, so P π = π, and shares must add to 1. Equal entries or zero do not capture that.',
        },
      },
      { say: "The second eigenvalue tells you how fast the past is forgotten. For a 2 by 2 transition matrix the eigenvalues are 1 and the trace minus 1." },
      {
        say: "Here the trace is 5/7 + 1/3 = 22/21, so the second eigenvalue is 1/21, about 0.05. Each day, the memory of where you started shrinks by that factor.",
        board: {
          title: 'The second eigenvalue',
          lines: [
            'λ2 = trace − 1 = P(A→A) + P(Q→Q) − 1',
            'Near 0: yesterday barely matters',
            'Near 1: long streaks of the same state',
            'Negative: days tend to alternate',
            'Here: 5/7 + 1/3 − 1 = 1/21',
          ],
        },
      },
      {
        check: {
          ask: 'A two-state model has second eigenvalue −0.6. What does that suggest about the days?',
          replies: [
            'They come in long streaks of one state',
            'They tend to alternate between the two states',
            'Today tells you nothing about tomorrow',
            'The matrix must be wrong',
          ],
          right: 1,
          why: 'A negative second eigenvalue means P(A→A) + P(Q→Q) is below 1: after an Active day a Quiet one is likely, and the reverse. A value near 0 would mean no link at all.',
        },
      },
      { say: "Check your own numbers three ways. Do the columns sum to 1? Do the long-run shares sum to 1? Does P π equal π? Three quick tests, and you are safe." },
      { say: "Real use: the same mathematics ranks web pages, models customers leaving a service and describes weather states. You are doing it at small scale." },
      { say: "A habit worth keeping: write the matrix and its long-run split on paper once by hand. A sheet can hide a slip that paper never does." },
      {
        solve: {
          title: 'The long-run share',
          prompt: 'Your counts: from Active days, 12 stayed Active and 4 became Quiet. From Quiet days, 4 became Active and 8 stayed Quiet. What share of days is Active in the long run? Give a decimal.',
          answer: 0.5714,
          tolerance: 0.005,
          accept: ['4/7'],
          hints: [
            'P(A→Q) = 4/16 = 1/4, and P(Q→A) = 4/12 = 1/3.',
            'π_A = (1/3) / (1/4 + 1/3).',
          ],
          solution: 'P(A→Q) = 4/16 = 1/4 and P(Q→A) = 4/12 = 1/3. Then π_A = (1/3) / (1/4 + 1/3) = (1/3) / (7/12) = 4/7, about 0.571.',
          after: 'About 57 percent Active in the long run. Compare it with the share of Active days you actually logged.',
        },
      },
      { pause: 'Questions? The step from P π = π to the shortcut formula is the key one. Ask now if the balance idea is not clear.' },
      {
        solve: {
          title: 'How fast the past fades',
          prompt: 'For the same counts, what is the second eigenvalue of P, the trace minus 1? Give a decimal.',
          answer: 0.4167,
          tolerance: 0.005,
          accept: ['5/12'],
          hints: [
            'P(A→A) = 12/16 = 0.75 and P(Q→Q) = 8/12 = 2/3.',
            'Trace − 1 = 0.75 + 2/3 − 1.',
          ],
          solution: 'P(A→A) = 12/16 = 0.75 and P(Q→Q) = 8/12 = 2/3. The trace is 0.75 + 0.667 = 1.417, so the second eigenvalue is about 0.417, which is 5/12.',
          after: 'About 0.42. Yesterday matters a fair amount for these days, but its influence shrinks to about 40 percent of itself each day.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the long-run split means, and one thing it does not mean.',
          look: ['long run', 'share', 'eigenvector', 'days'],
          model: 'It is the share of days in each state that the model settles into after many days, whatever the start. It does not predict any particular day, and it is only as good as the pairs behind the matrix.',
        },
      },
    ],
    recap: [
      'Count pairs with SUMPRODUCT, divide by the pairs from each state, and check that every column adds to 1.',
      'Multiply P by a state vector to forecast a day. Repeat to forecast further ahead.',
      'The long-run split π satisfies P π = π. For two states, π_A = P(Q→A) / (P(A→Q) + P(Q→A)).',
      'The second eigenvalue, trace minus 1, shows how fast the past fades: near 0 fast, near 1 slowly.',
    ],
    words: [
      { term: 'state vector', means: 'a list of the chances of being in each state' },
      { term: 'long-run split', means: 'the shares of time in each state that the model settles into' },
      { term: 'steady state', means: 'a state vector that one more step leaves unchanged, P π = π' },
      { term: 'SUMPRODUCT', means: 'a spreadsheet function that multiplies lists entry by entry and adds them' },
    ],
    homework: {
      deed: 'Build your transition matrix, forecast, and long-run split in a sheet',
      how: '1. Using your 28 days, count the four kinds of pair with SUMPRODUCT. 2. Divide to get P and confirm each column adds to 1. 3. Use =MMULT(P, today) to forecast the next two days from your last day. 4. Compute the long-run Active share with the formula from class, and the second eigenvalue as trace minus 1. 5. Check P π = π with MMULT. Save the sheet.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math204-15',
    title: 'Project: test the model and improve it',
    minutes: 13,
    goals: [
      'Test the model on days it has never seen',
      'Judge whether yesterday carries any information',
      'Say how uncertain each probability is, and improve one thing',
    ],
    steps: [
      {
        say: "A model always looks good on the data it was built from. The honest question is whether it describes days it has never seen.",
        board: {
          title: 'Project Step 3: Check and Improve',
          lines: [
            'Hold-out test: build on 21 days, compare the last 7',
            'Baseline: the overall share, ignoring yesterday',
            'Second eigenvalue: does yesterday matter at all?',
            'Small samples: how shaky is each probability?',
          ],
        },
      },
      { say: "So split your 28 days. Build the matrix from the first 21 days only. Then ask it to describe the last 7, and compare with what really happened." },
      { say: "Suppose the first 21 days give a long-run Active share of 0.60. Then the model expects about 4.2 Active days in a week. Say the last 7 days had 5." },
      {
        say: "Is 5 against 4.2 a failure? A week is short. Chance moves the count by about 1.3, more if days streak, so 5 is within normal variation.",
        board: {
          title: 'Hold-out result',
          lines: [
            'Built on days 1 to 21: long-run Active share 0.60',
            'Expected Active days in the next 7: 7 × 0.6 = 4.2',
            'Actual: 5',
            'Typical chance wobble: √(7 × 0.6 × 0.4) ≈ 1.3, more if streaky',
            'Off by 0.8: within chance. The model holds up.',
          ],
        },
      },
      {
        check: {
          ask: 'The model expected 4.2 Active days, you saw 5, and chance wobble is about 1.3. What is the fair conclusion?',
          replies: [
            'The model failed and must be thrown out',
            'The data must be wrong',
            'The difference is within chance, so the model held up',
            'The model is proven exactly right',
          ],
          right: 2,
          why: 'A miss of 0.8 is smaller than the usual 1.3 wobble, so nothing here counts against the model. It also does not prove the model right; one week cannot do that.',
        },
      },
      { say: "Now the baseline. A lazy forecast ignores yesterday and says every day has your overall Active share. If the matrix cannot beat that, it is no use." },
      {
        say: "The second eigenvalue is the quick test. If P(A→A) and P(Q→A) are close, the columns agree, the eigenvalue is near 0, and yesterday does not help.",
        board: {
          title: 'Does yesterday matter?',
          lines: [
            'Second eigenvalue = P(A→A) − P(Q→A)',
            '0.62 − 0.60 = 0.02: yesterday barely matters',
            '0.75 − 0.33 = 0.42: yesterday matters',
            'Near 0: use the simple overall share instead',
          ],
        },
      },
      { say: "That is a real finding, not a failure. Learning that your days do not follow each other is a result, and it belongs in your report." },
      { say: "Next, uncertainty. Each probability rests on few pairs. Its standard error is about the square root of p(1 − p) divided by the number of pairs." },
      {
        say: "For 0.75 from 16 pairs that is about 0.11, so the true value could easily be 0.65 or 0.85. Never quote a probability to four decimals from 16 pairs.",
        board: {
          title: 'How shaky is a probability?',
          lines: [
            'Standard error ≈ √( p (1 − p) / n )',
            'p = 0.75, n = 16: about 0.11',
            'p = 0.75, n = 64: about 0.05',
            'Four times the data, half the uncertainty',
            'Quote 0.75 ± 0.11, not 0.7500',
          ],
        },
      },
      {
        check: {
          ask: 'You quadruple the data, from 16 pairs to 64. What happens to a probability’s standard error?',
          replies: ['It doubles', 'It halves', 'It stays the same', 'It falls to a quarter'],
          right: 1,
          why: 'The error shrinks with the square root of the number of pairs, and the square root of 4 is 2. Four times the data gives half the uncertainty.',
        },
      },
      { say: "Improvements to try, one at a time: a third state such as Medium, a separate matrix for weekends, or more days. Change one thing, rerun the same test." },
      { say: "Keep a log. For each change, write what you changed and the new hold-out result. That is how professionals improve a model." },
      { say: "Beware of overfitting. A 3-state model has nine numbers to estimate from your 27 pairs. More states, fewer pairs behind each number, shakier model." },
      {
        solve: {
          title: 'Does yesterday matter?',
          prompt: 'In your model P(A→A) = 0.62 and P(Q→A) = 0.60. What is the second eigenvalue, P(A→A) − P(Q→A)?',
          answer: 0.02,
          hints: [
            'Second eigenvalue = P(A→A) + P(Q→Q) − 1, and P(Q→Q) = 1 − P(Q→A) = 0.40.',
            'That simplifies to P(A→A) − P(Q→A).',
          ],
          solution: 'P(Q→Q) = 1 − 0.60 = 0.40. The trace is 0.62 + 0.40 = 1.02, so the second eigenvalue is 0.02. That is almost 0, so yesterday barely matters.',
          after: '0.02: essentially zero. The honest report says your days look unconnected, and that is fine.',
        },
      },
      { pause: 'Questions? Hold-out tests and standard errors are what separate a real model from a good-looking one. Ask about either.' },
      {
        solve: {
          title: 'A standard error',
          prompt: 'A transition probability is estimated as 0.8 from 20 pairs. What is its standard error, √(p(1 − p)/n), as a decimal?',
          answer: 0.0894,
          tolerance: 0.005,
          hints: [
            'p(1 − p) = 0.8 × 0.2 = 0.16.',
            'Divide by 20 to get 0.008, then take the square root.',
          ],
          solution: 'p(1 − p) = 0.8 × 0.2 = 0.16. Divided by n = 20 that is 0.008, and its square root is about 0.089. So 0.8 could easily be 0.7 or 0.9.',
          after: 'About 0.09. So 0.8 from 20 pairs really means somewhere around 0.7 to 0.9.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you will test your model on data it has not seen, and what result would make you doubt it.',
          example: 'Build it on the first 21 days and compare the last 7. I would doubt it if the actual count of Active days were far outside the usual chance variation.',
        },
      },
      {
        code: {
          title: 'How well did it work?',
          kind: 'write',
          prompt: 'Write the "How well did it work" paragraph of your report, 3 to 5 sentences: the hold-out result, whether yesterday helped, and one limit.',
          starter: '',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Reports the hold-out test', uses: 'hold|last 7|last seven|predict|expected', flags: 'i' },
            { name: 'Says whether yesterday helped', uses: 'second eigenvalue|yesterday|overall share|baseline', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|noise|uncertain|small|only|chance', flags: 'i' },
          ],
          hints: [
            'Say what you built on, what it predicted and what happened, in numbers.',
            'Add whether yesterday helps (the second eigenvalue) and one limit, such as how few pairs there are.',
          ],
          solution: 'I built the matrix from my first 21 days and used it to predict my last 7. It expected about 4.2 Active days and I had 5, which is within normal chance variation. The second eigenvalue was 0.42, so yesterday carries real information beyond my overall share. The main limit is size: each probability rests on only about a dozen pairs, so it could easily be off by 0.1 or more.',
          review: 'Look for: the test described with numbers, a clear statement of whether yesterday carries information, and an honest limit such as small samples. No claim that the model is proven.',
          after: 'That paragraph says what you did, what happened and how far to trust it. That is the heart of any good report.',
        },
      },
    ],
    recap: [
      'Test on days the model never saw: build on the first 21, compare the last 7, and judge the miss against chance variation.',
      'The second eigenvalue, P(A→A) − P(Q→A), shows whether yesterday helps. Near 0 means it does not.',
      'A probability from n pairs has standard error about √(p(1 − p)/n): shaky for small n, half as shaky with four times the data.',
      'Improve one thing at a time, log each result, and beware of more states than your data can support.',
    ],
    words: [
      { term: 'hold-out test', means: 'testing a model on data it was not built from' },
      { term: 'baseline', means: 'a simple forecast a model must beat to be worth using' },
      { term: 'standard error', means: 'the typical size of the error in an estimate from limited data' },
      { term: 'overfitting', means: 'a model fitted so closely to its data that it fails on new data' },
    ],
    homework: {
      deed: 'Run the hold-out test on your own data and write what you found',
      how: '1. Rebuild your matrix from your first 21 days only. 2. Compute its long-run Active share and the expected Active days in 7. 3. Count the actual Active days in your last 7 and compare, using a chance wobble of √(7 × p × (1 − p)). 4. Compute the second eigenvalue and one standard error. 5. Write 3 to 5 sentences on what held up and what did not. Keep the sheet.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math204-16',
    title: 'Project: finish, show it and name it',
    minutes: 13,
    goals: [
      'Turn the project into a one-page report with a chart',
      'Write an honest résumé line and a 60-second story',
      'Choose what to learn next in linear algebra',
    ],
    steps: [
      {
        say: "This is the finish. A project nobody can see is hard to credit. Today you turn your sheet into one page, a résumé line and a short spoken story.",
        board: {
          title: 'Project Step 4: Finish and Show',
          lines: [
            'One page: question, data, method, result, limits',
            'A chart a stranger can read in ten seconds',
            'A résumé line that claims only what you did',
            'A 60-second way to tell it in an interview',
          ],
        },
      },
      {
        say: "The page has five parts. Question: what did you ask? Data: what and how many days. Method. Result: the numbers. Limits: what you cannot claim.",
        board: {
          title: 'The one-page report',
          lines: [
            'Question: does today predict tomorrow for me?',
            'Data: 28 days of phone steps, 6,000 as the line',
            'Method: 2-state transition matrix, hold-out test',
            'Result: long-run share, second eigenvalue, hold-out',
            'Limits: 27 pairs, one person, no causes',
          ],
        },
      },
      { say: "Put one chart on it, such as the long-run split beside your actual share, or the forecast for a few days. Label the axes and give it a plain title." },
      { say: "Write the result in a sentence a friend could repeat: about 70 percent of my days are Active, and an Active day tends to be followed by another." },
      { say: "Be careful with claims. You can say what your data shows. You cannot say why, or that it holds for anyone else, or that it will hold next year." },
      {
        check: {
          ask: 'Which sentence in a report claims too much?',
          replies: [
            'My days were Active about 60 percent of the time',
            'Being Active causes me to be Active the next day',
            'The model expected 4.2 Active days and I had 5',
            'The estimates rest on 27 pairs of days',
          ],
          right: 1,
          why: 'The model describes how days follow each other. It cannot show that one day causes the next. The other three sentences simply report what the data and the test show.',
        },
      },
      {
        say: "Now the résumé. Use a verb, say what you built, name the method, and give a result you really measured. Never invent a number or inflate the size.",
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what + method + a real result',
            'Built a two-state Markov model of 28 days of my activity',
            'Tested it on a 7-day hold-out, within chance variation',
            'Skills: linear algebra, eigenvectors, spreadsheet modeling',
            'Do not claim: machine learning, big data, forecasting',
          ],
        },
      },
      { say: "Keep the line honest and small. An employer wants to see that you can set up a problem, check your work and say what you do not know." },
      {
        say: "For a portfolio, make a folder with the one-page report, the sheet, and a note on what you would do next. Remove any private details first.",
        board: {
          title: 'The 60-second story',
          lines: [
            'Question: what I wondered',
            'Method: what I did, in plain words',
            'Surprise: one thing I did not expect',
            'Next: what more data or time would let me do',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best opening line for a 60-second interview story?',
          replies: [
            'I used advanced machine learning to predict my life',
            'My model is 100 percent accurate',
            'I did a school project with math',
            "I wondered if today's activity predicts tomorrow's, so I modeled 28 days with a matrix",
          ],
          right: 3,
          why: 'It states a real question and the method in plain words, and it promises nothing it cannot show. Vague or inflated openings make an interviewer doubt the rest.',
        },
      },
      { say: "What next? Probability gives the theory behind Markov chains, and differential equations carry the same eigenvalue ideas to continuous change." },
      { say: "Beyond class, learn Python with NumPy, where numpy.linalg.eig finds eigenvalues in one line. MIT's free 18.06 course is a well-known next step." },
      { say: "The next big topic is the singular value decomposition. It powers image compression, recommendation systems and principal component analysis." },
      { say: "Describe your project as a person who has done it, not one who studied it. Say what you built, what you found, and what surprised you." },
      {
        solve: {
          title: 'When is the past forgotten?',
          prompt: 'Your second eigenvalue is 0.5, so the influence of today’s state halves each day. After how many whole days is it below one tenth of its starting size?',
          answer: 4,
          hints: [
            'Try the powers of 0.5: 0.5, 0.25, 0.125, 0.0625.',
            'Find the first power that is below 0.1.',
          ],
          solution: '0.5¹ = 0.5, 0.5² = 0.25, 0.5³ = 0.125 (still above 0.1), 0.5⁴ = 0.0625, which is below 0.1. So it takes 4 days.',
          after: 'Four days. After that, today barely shows in the forecast, which is worth saying in your report.',
        },
      },
      { pause: 'Questions before you finish? Ask about the report, the résumé line or what to learn next.' },
      {
        note: {
          prompt: 'In your own words: the five parts of the one-page report, and one claim you must not make about your data.',
          example: 'Question, data, method, result and limits. I must not claim that being active causes tomorrow to be active, only that my days tend to follow each other.',
        },
      },
      {
        code: {
          title: 'Résumé line and opening story',
          kind: 'write',
          prompt: 'Write your résumé bullet (one or two sentences), then the first two sentences of your 60-second story. Claim only what you did, with no inflated words.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Names the method', uses: 'matrix|Markov|transition', flags: 'i' },
            { name: 'Gives the size of the data', uses: '28|days' },
            { name: 'Avoids inflated claims', lacks: 'machine learning|\\bAI\\b|100 percent|revolutionary|big data', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Built, Tested, Analyzed. Name the method (a transition matrix) and the 28 days.',
            'Then your story opens with the question you wondered about, in plain words.',
          ],
          solution: 'Built a two-state Markov model of 28 days of my own activity data in a spreadsheet, and tested it on a 7-day hold-out. I wondered whether being active today predicts being active tomorrow, so I counted how each day followed the one before and built a transition matrix. The model showed that an Active day makes the next one more likely to be Active.',
          review: 'Look for: a strong verb, the method named, the size of the data, only claims the project supports, and a story opening that states a real question in plain words.',
          after: 'Honest, specific and short. That is a line a hiring manager can believe and ask a good question about.',
        },
      },
    ],
    recap: [
      'A one-page report has a question, data, method, result and limits, plus one clear chart.',
      'Claim only what your data shows: it describes how days follow each other, and does not show why.',
      'A résumé line is verb + what + method + a real result, and an interview story is question, method, surprise, next.',
      'Next steps: probability, differential equations, NumPy, and the singular value decomposition.',
    ],
    words: [
      { term: 'limitations', means: 'the honest list of what a project cannot show or claim' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'singular value decomposition', means: 'a way of splitting any matrix into simple stretches and turns, used in compression' },
      { term: 'principal component analysis', means: 'finding the directions in data that carry the most variation' },
    ],
    homework: {
      deed: 'Finish your one-page report and résumé line, and show it to one person',
      how: '1. Write the one page: question, data, method, result and limits, with one labeled chart. 2. Write a résumé bullet that claims only what you did. 3. Practice your 60-second story aloud once, and time it. 4. Show the page to one friend, teacher or family member, and note one question they asked. 5. Save the page as a PDF, hiding any private details.',
      link: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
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
  {
    ask: 'A 3-equation system reduces to rows [ 1  0  2 | 5 ], [ 0  1  −1 | 1 ], [ 0  0  0 | 0 ]. If z = 3, what is x?',
    replies: ['11', '5', '−1', '1'],
    right: 2,
    why: 'Row 1 says x + 2z = 5, so x = 5 − 2z = 5 − 6 = −1. The zero row means z is free, so every value of z gives a solution.',
  },
  {
    ask: 'A 4 by 7 matrix has rank 2. What is the dimension of its null space?',
    replies: ['2', '5', '9', '3'],
    right: 1,
    why: 'Rank plus nullity equals the number of columns. With 7 columns and rank 2, the nullity is 7 − 2 = 5, one for each free variable.',
  },
  {
    ask: 'In a two-state model, P(A→A) = 0.7 and P(Q→A) = 0.7. What does that say about the days?',
    replies: [
      'Active days come in long streaks',
      'Days tend to alternate',
      'The columns do not add to 1',
      'Yesterday tells you nothing about tomorrow',
    ],
    right: 3,
    why: 'Both columns give the same chance of an Active tomorrow, so today makes no difference. The second eigenvalue is 0.7 − 0.7 = 0.',
  },
  {
    ask: 'For A = [ 2  1 ; 1  1 ] and b = (5, 3), what is the solution of A x = b?',
    replies: ['(2, 1)', '(1, 2)', '(3, 0)', '(1, 3)'],
    right: 0,
    why: 'det A = 2 − 1 = 1, so A⁻¹ = [ 1  −1 ; −1  2 ] and x = (5 − 3, −5 + 6) = (2, 1). Check: 4 + 1 = 5 and 2 + 1 = 3.',
  },
  {
    ask: 'Which are the eigenvalues of A = [ 1  2 ; 2  1 ]?',
    replies: ['1 and 2', '3 and 1', '3 and −1', '2 and −3'],
    right: 2,
    why: 'The trace is 2 and the determinant is 1 − 4 = −3. Two numbers adding to 2 and multiplying to −3 are 3 and −1.',
  },
  {
    ask: 'The points (1, 1), (2, 2) and (3, 2) are fitted by least squares with y = c + m·x. What is the slope m?',
    replies: ['0.5', '1', '0.25', '2/3'],
    right: 0,
    why: 'The normal equations are 3c + 6m = 5 and 6c + 14m = 11. Doubling the first and subtracting gives 2m = 1, so m = 0.5. (The intercept is 2/3.)',
  },
  {
    ask: 'A point (1, 0) is first moved by (2, 0), then turned 90° counterclockwise about the origin. Where does it end?',
    replies: ['(2, 1)', '(0, 3)', '(3, 0)', '(−3, 0)'],
    right: 1,
    why: 'The move gives (3, 0). The turn sends (x, y) to (−y, x), giving (0, 3). Turning first and then moving would have given a different point.',
  },
  {
    ask: 'In the input–output model (I − A) x = d, what does the vector d stand for?',
    replies: [
      'The total output of each industry',
      'The inputs each industry buys per dollar',
      'The profit of each industry',
      'What customers outside the industries buy',
    ],
    right: 3,
    why: 'd is final demand: what households and other outside buyers take. A holds inputs per dollar, and x is the total each industry must produce.',
  },
  {
    ask: 'Why is it risky to rely on a solution from a matrix with condition number 10¹²?',
    replies: [
      'The matrix has no inverse',
      'It is too large to store',
      'Tiny errors in the data can cause huge errors in the answer',
      'Its determinant is exactly 1',
    ],
    right: 2,
    why: 'The condition number measures how much a system magnifies errors in its data. A value that large means measurement noise could ruin the answer, even if the algebra is correct.',
  },
  {
    ask: 'P = [ 0.9  0.5 ; 0.1  0.5 ] has columns for today Active and today Quiet. What share of days is Active in the long run?',
    replies: ['About 83 percent', 'About 90 percent', '50 percent', 'About 17 percent'],
    right: 0,
    why: 'π_A = P(Q→A) / (P(A→Q) + P(Q→A)) = 0.5 / (0.1 + 0.5) = 5/6, about 83 percent. Check: 0.9 × 5/6 + 0.5 × 1/6 = 5/6.',
  },
];
