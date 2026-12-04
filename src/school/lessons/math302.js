// MATH 302 — Discrete Math & Proof. Professor Davit Mkrtchyan, the Tower Room,
// in the Hall of Mathematics & Physics. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math302-1',
    title: 'Logic, sets and truth tables',
    minutes: 13,
    goals: [
      'Build a truth table and read what "if … then" really promises',
      'Write the converse and contrapositive, and say which one is equivalent',
      'Use set notation: union, intersection, complement and difference',
    ],
    steps: [
      {
        say: "Welcome to Discrete Math. I played chess as a boy, so I love arguments that cannot be argued with. This class teaches you to build them.",
        board: {
          title: 'Logic, Sets and Truth Tables',
          lines: [
            'Statements and the connectives: not, and, or',
            'If … then, and the one way it fails',
            'Converse and contrapositive',
            'Sets: union, intersection, complement',
          ],
        },
      },
      { say: 'Start small. A statement is a sentence that is either true or false. "7 is prime" is one. "Close the door" is not, and neither is a question.' },
      {
        say: 'We name statements with letters, p and q, and join them. A truth table lists every possible case, so nothing is left to luck.',
        board: {
          title: 'Not, and, or',
          lines: [
            'p q | not p | p and q | p or q',
            'T T |   F   |   T     |   T',
            'T F |   F   |   F     |   T',
            'F T |   T   |   F     |   T',
            'F F |   T   |   F     |   F',
          ],
        },
      },
      { say: 'Notice "or". In math it is inclusive: true when either part is true, or both. Soup or salad, and the waiter does not mind if you take both.' },
      {
        check: {
          ask: 'On a Friday, is "It is Tuesday or 2 + 2 = 4" true?',
          replies: [
            'True, because one part is true',
            'False, because it is not Tuesday',
            'It cannot be decided',
          ],
          right: 0,
          why: 'An "or" is true when at least one part is true. "2 + 2 = 4" is true, so the whole statement is true, whatever day it is.',
        },
      },
      {
        say: 'Now the connective that matters most for proofs: if p, then q. Think of it as a promise. "If you finish your homework, you get dessert."',
        board: {
          title: 'If p then q   (p → q)',
          lines: [
            'p q | p → q',
            'T T |   T     promise kept',
            'T F |   F     promise broken',
            'F T |   T     nothing was promised',
            'F F |   T     nothing was promised',
          ],
        },
      },
      { say: 'The promise is broken in exactly one case: you did the homework and got no dessert. Skip the homework and anything goes. The promise still holds.' },
      {
        check: {
          ask: 'Is "If 3 is even, then 10 is prime" true or false?',
          replies: [
            'False, because 10 is not prime',
            'False, because 3 is not even',
            'True, because the first part is false',
            'It is neither true nor false',
          ],
          right: 2,
          why: 'The first part is false, so no promise was broken. The statement is true. We call this vacuously true. It looks odd, but it is the only choice that keeps proofs consistent.',
        },
      },
      {
        say: 'Every "if p then q" has three relatives. Take: "If it rains, the ground is wet."',
        board: {
          title: 'The relatives of p → q',
          lines: [
            'Converse:        q → p       wet, so it rained?',
            'Inverse:         not p → not q',
            'Contrapositive:  not q → not p',
            'Dry ground, so it did not rain. Always valid.',
          ],
        },
      },
      { say: 'The contrapositive says the same thing as the original: true together, false together. The converse does not. A sprinkler also wets the ground.' },
      {
        say: 'One more law. When you negate an "and" or an "or", you flip the connective and negate each part. These are De Morgan\'s laws.',
        board: {
          title: "De Morgan's laws",
          lines: [
            'not (p and q)  =  (not p) or (not q)',
            'not (p or q)   =  (not p) and (not q)',
            'Not (tall and strong) means short or weak (or both).',
            'n statements need a table with 2^n rows',
          ],
        },
      },
      {
        lab: {
          title: 'Lamps and switches',
          at: 0,
          intro: "Come over to the demonstration table. Two switches, p and q, and two lamps wired up to compare De Morgan's law for us.",
          steps: [
            { do: 'Set p up and q up', see: 'The "p and q" lamp is lit, so "not (p and q)" is dark. The "(not p) or (not q)" lamp is dark too. They agree.' },
            { do: 'Set p up and q down', see: 'Now "p and q" is dark, so "not (p and q)" lights. The "(not p) or (not q)" lamp lights as well. They agree again.' },
            {
              do: 'Set p down and q down',
              ask: 'What do the two lamps show?',
              replies: ['Both lit', 'Both dark', 'One lit, one dark'],
              right: 0,
              why: 'With both switches down, "p and q" is false, so its negation is true. And "(not p) or (not q)" is true because not p is true. Both lamps are lit.',
            },
            { do: 'Try the last row, p down and q up', see: 'Both lamps are lit again. All four rows match, so the two statements are equivalent. That is what a truth table proves.' },
          ],
          record: 'In your own words: how does a truth table prove that two statements are equivalent?',
          after: 'Four rows, four matches, and no cleverness needed. A truth table is a proof by checking every case.',
        },
      },
      { pause: 'Any questions so far? Implication surprises almost everyone. Ask now, while it is fresh.' },
      {
        say: 'Now sets. A set is a collection of things, written in braces. Order and repeats do not matter. x ∈ A means x is in A, and |A| counts its elements.',
      },
      { say: 'A ⊆ B means every element of A is also in B. The empty set ∅ has no elements, and it is a subset of every set. Now let us combine some.' },
      {
        say: 'Four ways to combine sets. Union is everything in either. Intersection is what is in both. Difference removes. Complement is everything outside.',
        board: {
          title: 'A = {1,2,3,4}, B = {3,4,5}, U = {1,…,6}',
          lines: [
            'A ∪ B = {1, 2, 3, 4, 5}      in A or B',
            'A ∩ B = {3, 4}               in A and B',
            'A − B = {1, 2}               in A, not in B',
            'complement of A = {5, 6}     in U, not in A',
          ],
        },
      },
      { say: 'Notice the match. Union is "or" and intersection is "and". Logic and sets are the same subject, and De Morgan\'s laws hold for both.' },
      {
        check: {
          ask: 'With A = {1, 2, 3, 4}, B = {3, 4, 5} and U = {1,…,6}, what is the complement of A ∪ B?',
          replies: ['{3, 4}', '{6}', '{1, 2, 5}', '{1, 2, 5, 6}'],
          right: 1,
          why: 'A ∪ B = {1, 2, 3, 4, 5}. What is outside it, in U, is just {6}. The set {1, 2, 5, 6} is the complement of A ∩ B instead.',
        },
      },
      {
        solve: {
          title: 'Counting the true rows',
          prompt: 'The statement (p and q) → r has three variables, so its truth table has 8 rows. In how many of the 8 rows is it TRUE?',
          answer: 7,
          hints: [
            'An implication is false in only one case: the front is true and the back is false.',
            'The front, "p and q", is true only when p and q are both true. So only one row has r false and p, q both true.',
          ],
          solution: 'An implication fails only when its front is true and its back is false. Here that needs p = T, q = T and r = F, which is exactly one row. The other 8 − 1 = 7 rows are true.',
          after: 'Seven of eight. Compound statements are mostly true, which is why proofs need exactness.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when is "if p then q" false, and which relative of it always says the same thing?',
          example: 'It is false only when p is true and q is false. The contrapositive, if not q then not p, says the same thing. The converse does not.',
        },
      },
      { say: 'Wen, over at the proof board, says she did not trust a statement until she had written its truth table. Habits like that make a good mathematician.' },
    ],
    recap: [
      'A statement is true or false. A truth table lists every case, with 2^n rows for n statements.',
      '"If p then q" fails in exactly one case: p true and q false. Otherwise it is true.',
      'The contrapositive (if not q then not p) is equivalent to the original. The converse is not.',
      'Union is "or", intersection is "and", and De Morgan\'s laws negate both by flipping the connective.',
    ],
    words: [
      { term: 'statement', means: 'a sentence that is either true or false' },
      { term: 'truth table', means: 'a table listing the truth of a statement in every possible case' },
      { term: 'implication', means: '"if p then q"; false only when p is true and q is false' },
      { term: 'contrapositive', means: 'for "if p then q", the statement "if not q then not p"; equivalent to it' },
      { term: 'converse', means: 'for "if p then q", the statement "if q then p"; not equivalent' },
      { term: 'union and intersection', means: 'A ∪ B holds what is in either set; A ∩ B holds what is in both' },
    ],
    homework: {
      deed: 'Write truth tables for two statements and check them',
      how: 'On paper, build the 8-row truth table for "p or (q and r)" and the 8-row table for "(p or q) and (p or r)". Are they equivalent? (Yes.) Then pick a rule you know, like "If it is a weekday, I have class." Write its converse and contrapositive and decide which one is equivalent.',
      link: 'https://discrete.openmathbooks.org/dmoi3.html',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math302-2',
    title: 'Proof techniques: direct, contradiction, induction',
    minutes: 14,
    goals: [
      'Write a direct proof from definitions, and disprove a claim with a counterexample',
      'Prove a statement by its contrapositive and by contradiction',
      'Prove a statement for every n using induction',
    ],
    steps: [
      {
        say: "A proof is a chain of steps, each forced by the last, that ends in your claim. If every link holds, the claim is true forever.",
        board: {
          title: 'Proof Techniques',
          lines: [
            'Direct proof, from definitions',
            'Counterexamples and the contrapositive',
            'Contradiction',
            'Induction',
          ],
        },
      },
      { say: 'Today, three ways to build the chain. The first move is always the same: write down the definitions. Most stuck students never did.' },
      { say: 'We will prove that the sum of two odd numbers is even. Watch how the definitions do all the work.' },
      {
        say: 'Here it is. An even number is 2 times a whole number, and an odd number is one more than that.',
        board: {
          title: 'Claim: odd + odd = even',
          lines: [
            'Even means n = 2k.  Odd means n = 2k + 1 (k a whole number).',
            'Let a = 2j + 1 and b = 2k + 1.',
            'a + b = 2j + 2k + 2 = 2(j + k + 1)',
            'That is 2 times a whole number, so a + b is even.  ∎',
          ],
        },
      },
      { say: 'That is a direct proof: assume the front of the "if", reason with definitions, arrive at the back. The little box ∎ means "done".' },
      {
        say: 'One example never proves "for all", but one example can disprove it. A counterexample kills a claim at once.',
        board: {
          title: 'A counterexample',
          lines: [
            'Claim: n² + n + 41 is prime for every n ≥ 0',
            'It works for n = 0, 1, 2, …, 39. Tempting!',
            'n = 40: 1600 + 40 + 41 = 1681 = 41 × 41',
            'Not prime. The claim is false.',
          ],
        },
      },
      {
        check: {
          ask: 'To disprove "every prime number is odd", what is enough?',
          replies: [
            'Listing ten odd primes',
            'The single example 2',
            'Proving that most primes are odd',
          ],
          right: 1,
          why: '2 is prime and even, so one example breaks "every". Ten odd primes only fail to disprove it, which is not a proof.',
        },
      },
      {
        say: 'Sometimes the direct route is blocked, and the contrapositive is open. Prove: if n² is even, then n is even. Start with n, not n².',
        board: {
          title: 'If n² is even, then n is even',
          lines: [
            'Contrapositive: if n is odd, then n² is odd.',
            'Let n = 2k + 1.',
            'n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1',
            'That is 2 times a whole number plus 1: odd.  ∎',
          ],
        },
      },
      { say: 'The contrapositive is equivalent, so proving it proves the original. Keep that result in your pocket, because we are about to use it.' },
      {
        say: 'Contradiction: assume the claim is false and chase the consequences until something impossible shows up. The classic is the square root of 2.',
        board: {
          title: '√2 is irrational',
          lines: [
            'Suppose √2 = a/b in lowest terms (no common factor).',
            'Then a² = 2b², so a² is even, so a is even: a = 2c.',
            '4c² = 2b², so b² = 2c², so b is even.',
            'Both even contradicts "lowest terms". So √2 is irrational. ∎',
          ],
        },
      },
      { say: 'Look at what that did. We did not test fractions one by one. We showed that no fraction can possibly work, which testing could never do.' },
      { say: 'Euclid used the same trick, about 2,300 years ago, to show there are infinitely many primes. Contradiction suits claims that something cannot exist.' },
      {
        say: 'Induction proves a statement for every n = 1, 2, 3, …. Picture an endless row of dominoes. Two things make them all fall.',
        board: {
          title: 'Induction',
          lines: [
            'Base case: show P(1) is true.   (the first domino falls)',
            'Step: show that if P(k) is true, then P(k + 1) is true.',
            'Then P(n) holds for every n ≥ 1.',
            'The step must work for any k, not one k.',
          ],
        },
      },
      {
        lab: {
          title: 'Dominoes at the proof board',
          at: 1,
          intro: "Come over to the proof board. Wen has chalked a claim: the first n odd numbers add up to n². Let's test it and then prove it.",
          steps: [
            { do: 'Write out n = 1, 2, 3, 4', see: '1 = 1. Then 1 + 3 = 4. Then 1 + 3 + 5 = 9. Then 1 + 3 + 5 + 7 = 16. Squares every time: 1, 4, 9, 16.' },
            {
              do: 'Predict n = 5',
              ask: 'What should the first five odd numbers add to?',
              replies: ['20', '25', '36'],
              right: 1,
              why: 'If the pattern holds, 5² = 25. And 1 + 3 + 5 + 7 + 9 = 25. Evidence is not a proof, though. Let us prove it.',
            },
            { do: 'Write the step', see: 'Assume the first k odd numbers sum to k². The next odd number is 2k + 1. Add it: k² + 2k + 1.' },
            { do: 'Factor the result', see: 'k² + 2k + 1 = (k + 1)². That is exactly the claim for k + 1. The base case is n = 1: 1 = 1². Every domino falls.' },
          ],
          record: 'In your own words: what are the base case and the inductive step for this claim?',
          after: 'Base case and step. Then the proof covers every n at once, with no need to test them.',
        },
      },
      { say: 'Why does that cover every n? Base case gives n = 1. The step turns 1 into 2, and 2 into 3, and so on. No n is ever left out.' },
      { pause: 'Any questions so far? Induction feels like cheating the first time. It is not. Ask if the step does not feel airtight.' },
      {
        check: {
          ask: 'Claim: for all n, n = n + 1. A "proof": if k = k + 1, add 1 to both sides to get k + 1 = k + 2. What is wrong?',
          replies: [
            'The step is wrong, because you cannot add 1 to both sides',
            'The claim is true, so nothing is wrong',
            'The base case fails: the claim is false for n = 1',
          ],
          right: 2,
          why: 'The step is fine as an implication. But 1 = 2 is false, so the first domino never falls. Without a true base case, the step proves nothing.',
        },
      },
      {
        check: {
          ask: 'Which opens a proof that the sum of two even numbers is even?',
          replies: [
            'Let a = 2j and b = 2k',
            'Let a = 2k and b = 2k + 1',
            'Let a = 2k and b = 2k, the same k for both',
            'Try a = 4 and b = 6',
          ],
          right: 0,
          why: 'Use the definition with two separate whole numbers: a = 2j, b = 2k, so a + b = 2(j + k). Reply two makes b odd, reply three forces a = b, and one example is not a proof.',
        },
      },
      {
        solve: {
          title: 'Use the formula',
          prompt: 'Induction proves 1 + 2 + … + n = n(n + 1)/2 for every n. Use it to find 1 + 2 + … + 60.',
          answer: 1830,
          hints: [
            'Put n = 60 into n(n + 1)/2.',
            '60 × 61 = 3660. Now halve it.',
          ],
          solution: 'The formula gives 60 × 61 / 2 = 3660 / 2 = 1830. Check the formula at n = 3: 3 × 4 / 2 = 6, and 1 + 2 + 3 = 6.',
          after: 'Gauss is said to have found this as a schoolboy. Induction is how you prove it for all n.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how does a proof by contradiction differ from a direct proof? Say when you would pick each.',
          example: 'Direct: assume the front, reach the back. Contradiction: assume the claim is false and reach something impossible. I pick it when a claim says something does not exist.',
        },
      },
    ],
    recap: [
      'Start a proof by writing the definitions, then reason from them. One example never proves "for all", but one counterexample disproves it.',
      'The contrapositive of "if p then q" is equivalent, and often easier to prove.',
      'Contradiction: assume the claim is false and derive something impossible, as with the square root of 2.',
      'Induction needs a base case and a step from k to k + 1. Without either one, it proves nothing.',
    ],
    words: [
      { term: 'direct proof', means: 'a proof that assumes the hypothesis and reasons forward to the conclusion' },
      { term: 'counterexample', means: 'one case that makes a "for all" claim false' },
      { term: 'proof by contradiction', means: 'assume the claim is false and derive an impossibility' },
      { term: 'base case', means: 'the first step of an induction proof, usually n = 1' },
      { term: 'inductive step', means: 'showing that if P(k) is true then P(k + 1) is true' },
      { term: 'even and odd', means: 'n is even if n = 2k and odd if n = 2k + 1, for a whole number k' },
    ],
    homework: {
      deed: 'Prove two small claims by hand and write them out clearly',
      how: 'On paper, write a direct proof that the product of two odd numbers is odd (use 2j + 1 and 2k + 1; the product is 2(2jk + j + k) + 1). Then prove by induction that 1 + 3 + 5 + … + (2n − 1) = n². Show your base case and your step. Read each aloud: does every line follow?',
      link: 'https://discrete.openmathbooks.org/dmoi3.html',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math302-3',
    title: 'Counting, permutations and combinations',
    minutes: 13,
    goals: [
      'Use the multiplication rule and inclusion-exclusion to count outcomes',
      'Tell when order matters, and count with permutations or combinations',
      'Count arrangements with repeated items, and use the pigeonhole principle',
    ],
    steps: [
      {
        say: "Counting sounds childish until you try to count the ways to deal a poker hand. Today you get tools that count in one line what you could never list.",
        board: {
          title: 'Counting',
          lines: [
            'The multiplication rule',
            'Adding without double counting',
            'Permutations: order matters',
            'Combinations: order does not',
          ],
        },
      },
      {
        say: 'The foundation is the multiplication rule. If one choice can be made in m ways and a second in n ways, the pair can be made in m × n ways.',
        board: {
          title: 'The multiplication rule',
          lines: [
            '3 shirts, 4 pairs of pants: 3 × 4 = 12 outfits',
            'A plate: 3 letters, then 2 digits',
            '26 × 26 × 26 × 10 × 10 = 1,757,600 plates',
            'Make choices in order; multiply the options at each.',
          ],
        },
      },
      {
        say: 'The addition rule works when the choices cannot both happen. When they can, you counted the overlap twice. Subtract it once.',
        board: {
          title: 'Inclusion-exclusion',
          lines: [
            '|A ∪ B| = |A| + |B| − |A ∩ B|',
            'Whole numbers 1 to 100 divisible by 3 or by 5:',
            '33 + 20 − 6 = 47     (6 are multiples of 15)',
          ],
        },
      },
      {
        check: {
          ask: 'How many whole numbers from 1 to 50 are divisible by 2 or by 5?',
          replies: ['35', '30', '25', '20'],
          right: 1,
          why: 'There are 25 multiples of 2 and 10 multiples of 5. The multiples of 10 are in both lists, and there are 5 of them. 25 + 10 − 5 = 30.',
        },
      },
      { say: 'Now order. Put the winners of a race in first, second and third. The same three runners in a different order is a different result.' },
      { say: 'So the first question about any counting problem is: does order matter? Say it aloud before you touch a formula.' },
      {
        say: 'Arranging n different things in a row gives n! ways, read "n factorial". For k places out of n things, the count is a permutation.',
        board: {
          title: 'Permutations',
          lines: [
            'n! = n × (n − 1) × … × 2 × 1,  and 0! = 1',
            'P(n, k) = n! / (n − k)!',
            '8 runners, 3 medals: 8 × 7 × 6 = 336',
            'The 8 choices shrink to 7, then 6.',
          ],
        },
      },
      { say: 'Now suppose order does not matter. A committee is the same committee in any order of names. Each committee was counted k! times, so divide.' },
      {
        say: 'That is a combination, "n choose k". Take the permutation count and divide out the ways to reorder the chosen items.',
        board: {
          title: 'Combinations',
          lines: [
            'C(n, k) = n! / (k! (n − k)!)',
            '3 of 8 runners, no medals: 336 / 3! = 336 / 6 = 56',
            'C(n, k) = C(n, n − k)   (choose who stays out)',
            'C(n, 0) = 1,   C(n, 1) = n',
          ],
        },
      },
      {
        check: {
          ask: 'From 10 club members, how many ways to name a president, a vice president and a treasurer?',
          replies: ['120', '720', '1000', '30'],
          right: 1,
          why: 'The jobs differ, so order matters: 10 × 9 × 8 = 720. Choosing three people for an unnamed committee would be C(10, 3) = 120.',
        },
      },
      { say: 'Pascal\'s triangle is a table of these numbers. Each entry is the two above it added: C(n, k) = C(n − 1, k − 1) + C(n − 1, k).' },
      { say: 'Row n of the triangle adds up to 2^n, the number of subsets of an n-element set. Choosing k of n, summed over every k, is every subset.' },
      {
        lab: {
          title: 'Counting at the dice table',
          at: 2,
          intro: "Come over to the dice table. We will count outcomes by hand with two dice, one red and one blue, before we trust a formula.",
          steps: [
            {
              do: 'List every red-blue pair',
              ask: 'How many different ordered outcomes can two dice show?',
              replies: ['12', '36', '21'],
              right: 1,
              why: 'The multiplication rule: 6 faces for red times 6 faces for blue is 36. Red 2, blue 5 is a different outcome from red 5, blue 2.',
            },
            { do: 'Count the pairs that sum to 7', see: 'Red 1 with blue 6, 2 with 5, 3 with 4, 4 with 3, 5 with 2, 6 with 1. Six pairs make a 7, more than any other sum.' },
            { do: 'Paint both dice the same color', see: 'Now red 2 and blue 5 look like blue 2 and red 5. The 30 pairs with different faces fold into 15 unordered pairs. Pairs with equal faces stay single, six more.' },
            {
              do: 'Check it with a formula',
              ask: 'How many unordered pairs of two different faces are there?',
              replies: ['C(6, 2) = 15', 'P(6, 2) = 30', '6 + 6 = 12'],
              right: 0,
              why: 'Choosing 2 different faces from 6, order ignored, is C(6, 2) = 15. That matches the 30 ordered pairs folded in half.',
            },
          ],
          record: 'In your own words: how can you tell, from a problem, whether order matters?',
          after: 'Ordered pairs and unordered pairs are counted differently. Which one the problem asks for is the first thing to decide.',
        },
      },
      { pause: 'Any questions so far? The hardest part of counting is deciding whether order matters. Say a problem aloud and decide.' },
      {
        say: 'Repeats change the count. Arrange the letters of MISSISSIPPI: 11 letters, but 4 I, 4 S and 2 P are indistinguishable.',
        board: {
          title: 'Arrangements with repeats',
          lines: [
            'MISSISSIPPI: 1 M, 4 I, 4 S, 2 P  (11 letters)',
            '11! / (4! × 4! × 2!) = 39,916,800 / 1,152',
            '= 34,650 distinct arrangements',
            'Divide out the reorderings of each repeated letter.',
          ],
        },
      },
      {
        say: 'One last tool, and it needs no formula. The pigeonhole principle: put 13 pigeons into 12 holes, and some hole holds at least two.',
      },
      { say: 'Among any 13 people, two share a birth month. Among 25 people, some month has at least three. It proves something exists without finding it.' },
      {
        solve: {
          title: 'The committee',
          prompt: 'A club has 10 members. How many different committees of 4 can be chosen, if all four seats are equal and the order of names does not matter?',
          answer: 210,
          hints: [
            'Order does not matter, so use C(10, 4) = 10! / (4! 6!).',
            '10 × 9 × 8 × 7 = 5040. Divide by 4! = 24.',
          ],
          solution: 'C(10, 4) = (10 × 9 × 8 × 7) / (4 × 3 × 2 × 1) = 5040 / 24 = 210.',
          after: '210 committees. In a lesson to come you will use counts like this to find a probability.',
        },
      },
      {
        solve: {
          title: 'A short hand',
          prompt: 'You pick 3 cards from a set of 8 different cards, and then the order they were drawn in is also written down. How many ordered draws are there? Use P(8, 3).',
          answer: 336,
          hints: [
            'There are 8 choices for the first card, then 7, then 6.',
            '8 × 7 × 6.',
          ],
          solution: 'P(8, 3) = 8 × 7 × 6 = 336. Ignoring order it would be 336 / 3! = 56 sets of three.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between a permutation and a combination, with one example of each from your own life.',
          example: 'A permutation counts orders: a playlist of 3 songs from 20. A combination does not: choosing 3 friends to invite. Combination = permutation ÷ k!.',
        },
      },
    ],
    recap: [
      'The multiplication rule: make choices in order and multiply the options at each step.',
      'Inclusion-exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|. Subtract the overlap that you counted twice.',
      'Order matters: P(n, k) = n!/(n − k)!. Order does not: C(n, k) = n!/(k!(n − k)!).',
      'Repeated items: divide n! by the factorial of each repeat. The pigeonhole principle shows that something must repeat.',
    ],
    words: [
      { term: 'factorial', means: 'n! is n × (n − 1) × … × 1, the number of ways to line up n different things' },
      { term: 'permutation', means: 'an ordered selection of k items from n; P(n, k) = n!/(n − k)!' },
      { term: 'combination', means: 'an unordered selection of k items from n; C(n, k) = n!/(k!(n − k)!)' },
      { term: 'multiplication rule', means: 'if one choice has m ways and the next n, together they have m × n ways' },
      { term: 'inclusion-exclusion', means: 'a way of counting a union: add the sets, then subtract the overlap' },
      { term: 'pigeonhole principle', means: 'put more items than boxes and some box gets at least two' },
    ],
    homework: {
      deed: 'Count three real things by formula, then check one by listing',
      how: 'Compute: (1) how many 4-digit PINs there are, repeats allowed (10,000); (2) how many ways to pick 3 of your 7 favorite songs for a playlist in order (P(7, 3) = 210); (3) how many 2-person teams from 6 friends (C(6, 2) = 15). Check (3) by listing all pairs on paper.',
      link: 'https://discrete.openmathbooks.org/dmoi3.html',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math302-4',
    title: 'Graphs, relations and algorithms',
    minutes: 14,
    goals: [
      'Describe a graph by its vertices, edges and degrees, and use the handshake lemma',
      'Decide whether a graph has an Euler circuit, and find shortest paths by breadth-first search',
      'Test a relation for reflexive, symmetric and transitive, and spot an equivalence relation',
    ],
    steps: [
      {
        say: "Last lesson. Graphs here are not charts. They are dots and lines, and they model maps, networks, friendships and schedules.",
        board: {
          title: 'Graphs, Relations and Algorithms',
          lines: [
            'Vertices, edges and degrees',
            'Euler: can you walk every edge once?',
            'Breadth-first search: shortest paths',
            'Relations and equivalence relations',
          ],
        },
      },
      {
        say: 'A graph is a set of vertices joined by edges. The degree of a vertex is the number of edges at it. There is one law about degrees.',
        board: {
          title: 'Degrees and the handshake lemma',
          lines: [
            'degree of v = how many edges touch v',
            'Sum of all degrees = 2 × (number of edges)',
            'Each edge has two ends, so it adds 2 to the total.',
            'So the number of odd-degree vertices is even.',
          ],
        },
      },
      { say: 'It is called the handshake lemma. Add up how many hands each person in a room shook. Every handshake has two people in it, so the total is even.' },
      { say: 'A path is a walk along edges. A graph is connected if a path joins any two vertices. A tree is a connected graph with no cycles.' },
      {
        check: {
          ask: 'A graph has 6 vertices, each of degree 3. How many edges does it have?',
          replies: ['6', '9', '18', '12'],
          right: 1,
          why: 'The degrees sum to 6 × 3 = 18. That is twice the number of edges, so there are 9 edges. Such a graph exists: two triangles joined by three edges.',
        },
      },
      {
        say: 'In 1736 Euler asked whether you could cross each of Königsberg\'s seven bridges exactly once. He turned the map into a graph and found a rule.',
        board: {
          title: "Euler's rule",
          lines: [
            'Connected graph: circuit using every edge once',
            'exists exactly when every vertex has even degree.',
            'A walk (not returning) exists with 0 or 2 odd vertices.',
            'Königsberg: degrees 3, 3, 3, 5. Four odd. Impossible.',
          ],
        },
      },
      { say: 'Why does it hold? A walk passing through a vertex uses one edge in and one out, two at a time. So an odd vertex must be a start or an end.' },
      {
        lab: {
          title: 'The bridges of Königsberg',
          at: 0,
          intro: "Come over to the demonstration table. We have laid out the old city as a model: four land masses and seven bridges. Try Euler's problem yourself.",
          steps: [
            { do: 'Try to cross every bridge once', see: 'Every route you try either leaves one bridge uncrossed or makes you cross one twice. You cannot find a clean one.' },
            { do: 'Redraw it as dots and lines', see: 'Each land mass becomes a dot and each bridge an edge. Counting the edges at each dot gives 3, 3, 3 and 5.' },
            {
              do: 'Count the odd-degree vertices',
              ask: 'How many vertices have odd degree?',
              replies: ['None', 'Two', 'Four'],
              right: 2,
              why: '3, 3, 3 and 5 are all odd, so four vertices are odd. A walk crossing every bridge once needs 0 or 2 odd vertices, so none exists.',
            },
            {
              do: 'Remove the bridge between two of the 3-degree masses',
              ask: 'How many odd-degree vertices are left?',
              replies: ['None', 'Two', 'Four'],
              right: 1,
              why: 'Removing an edge lowers two degrees by 1 each. Two of the 3s become 2s, leaving the other 3 and the 5 odd. Exactly two odd vertices means a walk now exists.',
            },
          ],
          record: 'In your own words: why does it matter whether the vertices have an even or an odd number of edges?',
          after: 'Euler did not walk the bridges. He proved the answer from degrees alone. That is what a proof buys you.',
        },
      },
      {
        say: 'Now an algorithm. Breadth-first search finds the fewest-edges route. Visit the start, then everything one step away, then two steps, and so on.',
        board: {
          title: 'Breadth-first search from A',
          lines: [
            'Edges: A-B, A-C, B-D, C-D, D-E',
            'Layer 0: A',
            'Layer 1: B, C           (distance 1)',
            'Layer 2: D              (distance 2)',
            'Layer 3: E              (distance 3)',
          ],
        },
      },
      { say: 'The first time a layer reaches a vertex is its shortest distance. Keep a queue, and never visit a vertex twice. That is the whole algorithm.' },
      { say: 'Why is it right? Layer k holds exactly the vertices at distance k, and induction on k proves it. Proof and algorithm are the same craft.' },
      { pause: 'Any questions so far? Draw the graph on paper next to the board if the layers are not clear yet.' },
      {
        say: 'Last idea: a relation, a rule saying which pairs are related. "Is a friend of" and "is less than" are relations.',
        board: {
          title: 'Three properties of a relation R',
          lines: [
            'Reflexive:   every a has a R a',
            'Symmetric:   a R b means b R a',
            'Transitive:  a R b and b R c means a R c',
            'All three: an equivalence relation',
          ],
        },
      },
      {
        say: 'Test "a ≤ b" on numbers: reflexive, yes. Transitive, yes. Symmetric, no: 2 ≤ 3 but 3 ≤ 2 fails. So it is not an equivalence relation.',
        board: {
          title: 'An equivalence relation',
          lines: [
            'a ~ b when a − b is a multiple of 3',
            'Reflexive: a − a = 0, a multiple of 3',
            'Symmetric: if a − b = 3k then b − a = −3k',
            'Transitive: (a − b) + (b − c) = 3j + 3k = 3(j + k)',
            'It splits the integers into 3 classes, by remainder.',
          ],
        },
      },
      { say: 'The same idea runs the real world. Delivery routes, power grids and the internet are graphs, and these exact algorithms run on them every second.' },
      {
        check: {
          ask: 'Ignoring whether a person is their own friend, which property does "is a friend of" usually fail?',
          replies: [
            'Symmetric',
            'Transitive',
            'Reflexive and symmetric',
          ],
          right: 1,
          why: 'Friendship is usually symmetric. But a friend of a friend need not be your friend, so it is not transitive. That is why "friends" are not a partition into groups.',
        },
      },
      {
        solve: {
          title: 'Shortest route',
          prompt: 'A graph has edges S-A, S-B, A-C, B-C, B-D, C-E, D-E and E-T. Using breadth-first search from S, how many edges are in the shortest path from S to T?',
          answer: 4,
          unit: 'edges',
          hints: [
            'Layer 1 is A and B. Layer 2 is whatever they reach: C and D.',
            'Layer 3 is E, and layer 4 is T.',
          ],
          solution: 'Layer 0: S. Layer 1: A, B. Layer 2: C (from A or B), D (from B). Layer 3: E (from C or D). Layer 4: T (from E). So the shortest path, such as S-A-C-E-T, has 4 edges.',
        },
      },
      {
        solve: {
          title: 'The complete graph',
          prompt: 'In the complete graph on 8 vertices, every pair of vertices is joined by an edge. How many edges does it have?',
          answer: 28,
          unit: 'edges',
          hints: [
            'An edge is an unordered pair of vertices, so use a combination.',
            'C(8, 2) = 8 × 7 / 2.',
          ],
          solution: 'An edge is a pair of vertices, in no order: C(8, 2) = 8 × 7 / 2 = 28. Check by the handshake lemma: each vertex has degree 7, so the sum is 56 and the edges are 28.',
          after: 'Counting and graphs meet here. That is why this one class holds both.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what makes a relation an equivalence relation, and why does it split a set into groups?',
          example: 'It is reflexive, symmetric and transitive. Everything is related to its own group, so the set splits into classes that do not overlap.',
        },
      },
    ],
    recap: [
      'A graph has vertices and edges. The degrees add up to twice the number of edges, so the odd-degree vertices come in pairs.',
      'A connected graph has an Euler circuit exactly when every degree is even. Euler settled Königsberg this way.',
      'Breadth-first search explores layer by layer, so the first time it reaches a vertex is the shortest path.',
      'A relation that is reflexive, symmetric and transitive is an equivalence relation, and it splits a set into classes.',
    ],
    words: [
      { term: 'graph', means: 'a set of vertices (dots) with edges (lines) joining some pairs' },
      { term: 'degree', means: 'the number of edges at a vertex' },
      { term: 'Euler circuit', means: 'a closed walk that uses every edge exactly once' },
      { term: 'breadth-first search', means: 'an algorithm that explores a graph layer by layer, giving fewest-edge paths' },
      { term: 'relation', means: 'a rule saying which pairs of elements from a set are related' },
      { term: 'equivalence relation', means: 'a relation that is reflexive, symmetric and transitive' },
    ],
    homework: {
      deed: 'Draw a real graph, count its degrees and find a shortest path',
      how: 'Pick five places you often go, or five friends. Draw a dot for each and a line for each direct connection (a walk under 15 minutes, or friends). Write each degree and check that they add to twice the number of lines. Then pick two dots and find the shortest path by BFS layers.',
      link: 'https://visualgo.net/en/dfsbfs',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is the contrapositive of "If a whole number is divisible by 6, then it is divisible by 3"?',
    replies: [
      'If a number is not divisible by 3, then it is not divisible by 6',
      'If a number is divisible by 3, then it is divisible by 6',
      'If a number is not divisible by 6, then it is not divisible by 3',
      'A number is divisible by 6 and not by 3',
    ],
    right: 0,
    why: 'The contrapositive flips the two parts and negates both: if not q, then not p. It is equivalent to the original. Reply two is the converse, and reply three is the inverse.',
  },
  {
    ask: 'In which case is the statement "if p then q" false?',
    replies: [
      'p false and q true',
      'p true and q false',
      'p false and q false',
      'p true and q true',
    ],
    right: 1,
    why: 'An implication is a promise. It is broken only when p happens and q does not. When p is false, nothing was promised, so the statement is true.',
  },
  {
    ask: 'Which statement is equivalent to "not (it is cold or it is raining)"?',
    replies: [
      'It is not cold or it is not raining',
      'It is cold and it is raining',
      'It is cold or it is not raining',
      'It is not cold and it is not raining',
    ],
    right: 3,
    why: "De Morgan's law: not (p or q) = (not p) and (not q). Reply one is what you get from negating an \"and\", the other law.",
  },
  {
    ask: 'You want to prove that the product of an even number and any whole number is even. How should the proof begin?',
    replies: [
      'Let a = 2k and let b be any whole number; then ab = 2(kb)',
      'Try a = 4 and b = 3; the product is 12, which is even',
      'Assume ab is odd and look for a contradiction in an example',
      'Let a = 2k + 1 and b = 2k',
    ],
    right: 0,
    why: 'Start from the definition: even means 2k. Then ab = 2(kb) is two times a whole number, so it is even. One example proves nothing, and reply four uses an odd number.',
  },
  {
    ask: 'To prove by contradiction that there is no largest even number, what do you assume first?',
    replies: [
      'Every even number is smaller than some other even number',
      'There is a largest even number, N',
      'The number 2 is the largest even number',
      'Even numbers are never prime',
    ],
    right: 1,
    why: 'Assume the opposite of the claim: a largest even number N exists. Then N + 2 is even and bigger, which is a contradiction. So no largest even number exists.',
  },
  {
    ask: 'In a proof by induction, after the base case is checked, what must the inductive step show?',
    replies: [
      'P(k) is true for every k',
      'P(k + 1) is true, by testing a large k',
      'If P(k) is true, then P(k + 1) is true',
      'If P(k + 1) is true, then P(k) is true',
    ],
    right: 2,
    why: 'The step is an implication for an arbitrary k: assume P(k) and derive P(k + 1). Assuming P(k) for every k would be assuming the answer. Reply four runs the wrong direction.',
  },
  {
    ask: 'A bike lock has 3 dials, each showing a digit from 0 to 9. How many different codes are possible?',
    replies: ['30', '720', '1,000', '10,000'],
    right: 2,
    why: 'Three choices of 10 options each, in order: 10 × 10 × 10 = 1,000. Not 720, which would not allow repeated digits. Four dials would give 10,000.',
  },
  {
    ask: 'A teacher picks 2 of 9 students to answer at the board, and the order of choosing does not matter. How many choices?',
    replies: ['72', '18', '81', '36'],
    right: 3,
    why: 'Order does not matter, so C(9, 2) = 9 × 8 / 2 = 36. The count 72 is P(9, 2), where the order of the two is kept.',
  },
  {
    ask: 'A graph has 5 vertices, and their degrees add to 14. How many edges does it have?',
    replies: ['28', '5', '14', '7'],
    right: 3,
    why: 'By the handshake lemma, the sum of the degrees is twice the number of edges. 14 / 2 = 7 edges.',
  },
  {
    ask: 'On the integers, which relation is an equivalence relation?',
    replies: [
      'a < b',
      'a divides b',
      'a − b is a multiple of 5',
      '|a − b| ≤ 1',
    ],
    right: 2,
    why: '"a − b is a multiple of 5" is reflexive, symmetric and transitive. "<" is not reflexive. "divides" is not symmetric (2 divides 4, not the reverse). "|a − b| ≤ 1" is not transitive (0, 1, 2).',
  },
];
