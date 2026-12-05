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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math302-5',
    title: 'Every and some: negating claims with quantifiers',
    minutes: 12,
    goals: [
      'Read claims that say "for every" and "there exists", and negate them correctly',
      'Know that swapping the order of quantifiers can change the meaning',
      'Disprove "if p then q" claims by hunting for a counterexample',
    ],
    steps: [
      {
        say: "Welcome to the practice unit. In unit one you learned the tools. Now you use them until they are automatic, starting with the claims real people make.",
        board: {
          title: 'Every and Some',
          lines: [
            'For all (∀): the claim holds for every x',
            'There exists (∃): at least one x makes it true',
            'The negation of each one',
            'Order of quantifiers matters',
          ],
        },
      },
      { say: 'Most real claims are not about one thing. "Every package arrived." "Some student passed." Those words, every and some, are called quantifiers.' },
      {
        say: 'Always name the domain, the pool the claim talks about. "x² = 9" is true for some whole numbers and false for most. The pool changes the answer.',
      },
      {
        check: {
          ask: 'The domain is {1, 2, 3, 4}. Which claim is true?',
          replies: [
            'There exists x with x² = 9',
            'For every x, x² < 9',
            'For every x, x is even',
          ],
          right: 0,
          why: 'x = 3 gives 9, so one witness settles an "exists" claim. "Every x has x² < 9" fails at 3 and 4, and "every x is even" fails at 1.',
        },
      },
      { say: 'Notice the lopsidedness. One example proves an "exists" claim, but no number of examples proves a "for every" claim. Keep that in mind all unit.' },
      {
        say: 'Now the skill that trips people up: negation. To deny "every", you need only one failure. To deny "some", you must show none work.',
        board: {
          title: 'Negating quantifiers',
          lines: [
            'not (for all x, P(x))  =  there exists x, not P(x)',
            'not (exists x, P(x))   =  for all x, not P(x)',
            '"Every prime is odd" fails: the prime 2 is even.',
            '"Some cat is green" fails: every cat is not green.',
          ],
        },
      },
      { say: 'The common mistake is denying "all are" with "none are". Those are not opposites. The opposite of "all passed" is "at least one did not pass".' },
      {
        check: {
          ask: 'What is the negation of "Every order shipped on time"?',
          replies: [
            'No order shipped on time',
            'At least one order did not ship on time',
            'Every order shipped late',
          ],
          right: 1,
          why: 'One late order is enough to make the original false. "No order on time" says far too much, and "every order late" does as well.',
        },
      },
      {
        say: 'Next, order. Over the whole numbers, "for every x there is a y with y > x" says there is no biggest number. True. Swap the order and it changes.',
        board: {
          title: 'Order matters',
          lines: [
            'For every x there exists y with y > x:   TRUE',
            '  (give y = x + 1; y may depend on x)',
            'There exists y so that for every x, y > x:   FALSE',
            '  (one y would have to beat every x, itself too)',
          ],
        },
      },
      { say: 'Read two quantifiers left to right like instructions. "For every x there is a y" means: hand me any x, and I must produce a y that works for it.' },
      { say: 'In plain life: "everyone has a mother" is true. "Someone is the mother of everyone" is false. Same words, shuffled, and the truth flips.' },
      {
        say: 'Now put quantifiers together with if-then. To disprove "for every x, if P(x) then Q(x)", find an x where P is true and Q is false.',
        board: {
          title: 'Disproving "if P then Q" for all x',
          lines: [
            'Claim: if x is divisible by 6, then x is divisible by 4',
            'Need x with P true and Q false.',
            'x = 6: divisible by 6, but 6 ÷ 4 is not whole.',
            'One counterexample ends it.',
          ],
        },
      },
      { say: 'So a counterexample is the cheapest proof there is. It is one line long, and nobody can argue with a case they can check on their own fingers.' },
      { say: 'A good habit before you try any proof: spend two minutes hunting for a counterexample. Test small values and the edge cases, such as 0, 1 and 2.' },
      {
        lab: {
          title: 'Hunting a counterexample',
          at: 1,
          intro: "Come over to the proof board. Wen has chalked a claim and we will try to break it before anyone wastes time proving it.",
          steps: [
            { do: 'Read the claim', see: 'It says: for every positive whole number n, 2^n is greater than n². Wen has underlined "every".' },
            { do: 'Test n = 1', see: '2 is greater than 1. The claim holds. Wen smiles, but one case proves nothing about "every".' },
            {
              do: 'Test n = 2',
              ask: 'Is 2^n greater than n² when n = 2?',
              replies: ['Yes, 4 is greater than 4', 'No, 4 equals 4', 'No, 2 is less than 4'],
              right: 1,
              why: '2² = 4 and 2^2 = 4. They are equal, so "greater than" fails. One counterexample kills the claim for all n.',
            },
            { do: 'Test n = 5', see: '2^5 = 32 and 5² = 25. The claim holds again. It fails only at n = 2, 3 and 4, so a fixed claim would say "for n at least 5".' },
          ],
          record: 'In your own words: why is one counterexample enough to disprove a "for every" claim?',
          after: 'Wen says the claim is true from 5 onward, which you can prove with induction in a lesson or two. Always test before you prove.',
        },
      },
      { pause: 'Any questions so far? Negating quantifiers is where many careful students slip. Say a claim aloud and try its negation on me.' },
      {
        check: {
          ask: 'Over the integers, which statement is true?',
          replies: [
            'There exists y so that for every x, x + y = 0',
            'For every x there exists y with x + y = 0',
            'For every x, x + x = 0',
          ],
          right: 1,
          why: 'Choose y = −x, which may depend on x. No single y works for all x, so reply one is false, and reply three fails at x = 1.',
        },
      },
      {
        solve: {
          title: 'The first failure',
          prompt: 'Claim: for every positive whole number n, 2^n > n². What is the smallest positive n that is a counterexample?',
          answer: 2,
          hints: [
            'Try n = 1, then n = 2. A counterexample is where 2^n is NOT greater than n².',
            'n = 2 gives 4 and 4.',
          ],
          solution: 'n = 1: 2 > 1 holds. n = 2: 2² = 4 and 2^2 = 4, which are equal, so 2^n > n² fails. The smallest counterexample is n = 2.',
        },
      },
      {
        note: {
          prompt: 'Write a rule from your own life that starts with "every" or "always", then write its negation in plain words.',
          example: 'Rule: "Every Monday I go to the gym." Negation: "On at least one Monday I did not go to the gym."',
        },
      },
    ],
    recap: [
      '"For all" needs every case to hold. "There exists" needs just one witness. Name the domain first.',
      'To negate "for all", say "there exists a failure". To negate "exists", say "for all, it fails". "All" and "none" are not opposites.',
      'Quantifier order matters: "everyone has a mother" is true, but "someone is everyone\'s mother" is false.',
      'To disprove "for all x, if P then Q", find one x with P true and Q false. Hunt for a counterexample before you try to prove.',
    ],
    words: [
      { term: 'quantifier', means: 'a phrase like "for every" (∀) or "there exists" (∃) that says how many cases a claim covers' },
      { term: 'domain', means: 'the pool of things a claim is about, such as the whole numbers' },
      { term: 'witness', means: 'an example that makes an "exists" claim true' },
      { term: 'negation', means: 'the statement that is true exactly when the original is false' },
      { term: 'counterexample', means: 'one case where P is true and Q is false, breaking a "for all, if P then Q" claim' },
    ],
    homework: {
      deed: 'Negate five real claims and test two of them for counterexamples',
      how: '1) On paper, write five "every" or "some" claims from your own life or news (such as "Every bus runs on time"). 2) Write each one\'s negation in plain words. 3) Pick two claims and spend five minutes looking for a counterexample or a witness in real data (your phone, a schedule, a receipt book). 4) Write one sentence on what you found.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math302-6',
    title: 'Writing a proof a stranger can check',
    minutes: 13,
    goals: [
      'Write a clean direct proof from a definition, line by line',
      'Spot the common faults: proof by example, circular reasoning, one letter for two numbers',
      'Check your own proof by reading it aloud as a skeptic',
    ],
    steps: [
      {
        say: "A proof is writing for a skeptic. Your reader does not trust you, and that is healthy. Every line must be something they can check without asking you.",
        board: {
          title: 'Writing a Proof',
          lines: [
            '1. State the claim and its definitions',
            '2. Introduce each object with its own name',
            '3. Every line follows from earlier lines',
            '4. Finish by saying what you proved',
          ],
        },
      },
      { say: 'We use divisibility, the best practice ground. "a divides b" means b = a × k for some whole number k. Write that definition first, always.' },
      {
        say: 'A model proof. Claim: if a divides b and b divides c, then a divides c. Each line uses a definition or follows from the line before.',
        board: {
          title: 'If a | b and b | c, then a | c',
          lines: [
            'Assume a | b and b | c.',
            'So b = a·j and c = b·k for whole numbers j and k.',
            'Then c = (a·j)·k = a·(jk).',
            'jk is a whole number, so a | c.  ∎',
          ],
        },
      },
      { say: 'Count the moves. Assume the front, unpack with the definition, do the algebra, repack. That four-move shape fits many proofs you will write.' },
      {
        check: {
          ask: 'In that proof, why did we write b = a·j and c = b·k with two different letters?',
          replies: [
            'Because j and k are the same number',
            'Because j and k need not be equal, so each gets its own name',
            'Because a proof must use at least two letters',
          ],
          right: 1,
          why: 'The definition only promises that some whole number exists in each case. Using one letter for both would quietly assume j = k, which might be false.',
        },
      },
      {
        say: 'Now the faults I see most. Fault one: proof by example. Testing a = 2, b = 6, c = 12 shows the claim works once. It proves nothing about all numbers.',
      },
      {
        say: 'Fault two: circular reasoning. You assume what you are trying to prove, or you use a fact that depends on it. Fault three: skipping the definition.',
        board: {
          title: 'Faults to catch',
          lines: [
            'Proof by example: "it works for 3, so it always does"',
            'Circular: assume the conclusion, then "derive" it',
            'One letter for two things: a = 2k and b = 2k',
            'Missing definition: "obviously even" with no 2k',
          ],
        },
      },
      {
        check: {
          ask: 'A "proof" that the sum of two even numbers is even says: let a = 2k and b = 2k, so a + b = 4k. What is the fault?',
          replies: [
            'Nothing; 4k is even',
            'It uses one letter, so it only covers a = b',
            'It should have started with odd numbers',
          ],
          right: 1,
          why: 'With a = b = 2k the proof only covers equal numbers, like 6 + 6. The fix is a = 2j and b = 2k, giving 2(j + k).',
        },
      },
      {
        say: 'My checking method: read your proof aloud, line by line. After each line ask: why is that true? If the answer is "obviously", write it out.',
        board: {
          title: 'Read it like a skeptic',
          lines: [
            'After each line ask: why is that true?',
            'If the answer is "obviously", write the reason down',
            'Test every line on one real example',
            'Could a stranger follow this with no help from you?',
          ],
        },
      },
      {
        say: 'Another method: test the proof on a real case. Try a = 3, b = 12 in the divisibility proof and see whether every line holds. A broken line shows fast.',
      },
      { say: 'Why bother with all this care? Because in real work a proof is a promise. A program that must never crash, or a rule a bank follows, rests on it.' },
      { say: 'Mathematicians say a proof is finished when a skeptic runs out of questions. A proof that needs you in the room to explain it is not finished.' },
      { say: 'Fault four: proving the converse by accident. Asked for "n even gives n² even", you prove "n² even gives n even". Check the direction.' },
      {
        say: 'Last, a note on length. A good proof is as long as the skeptic needs and no longer. Do not narrate your struggles. State, unpack, compute, conclude.',
      },
      { pause: 'Any questions so far? If a step of the model proof felt like a jump, ask. Jumps are exactly where skeptics push.' },
      {
        code: {
          title: 'Write a proof',
          kind: 'write',
          prompt: 'Write a proof that the sum of an even number and an odd number is odd. Begin from the definitions of even and odd and use separate letters.',
          starter: 'Claim: even + odd is odd.\nProof: ',
          tests: [
            { name: 'At least 25 words', words: [25, 140] },
            { name: 'Uses 2j or 2k for the even number', uses: '2\\s*[jk]' },
            { name: 'Writes the odd number as 2k + 1 (or 2j + 1)', uses: '2\\s*[jk]\\s*\\+\\s*1' },
            { name: 'Concludes the sum is odd', uses: 'odd' },
            { name: 'Shows a connecting word (so, therefore, thus)', uses: '\\b(so|therefore|thus|hence)\\b', flags: 'i' },
          ],
          hints: [
            'Write what even and odd mean: even is 2j, odd is 2k + 1.',
            'Add them: 2j + 2k + 1. Factor the 2 out of the first two terms.',
            'Say 2(j + k) + 1 is twice a whole number plus one, so it is odd.',
          ],
          solution: 'Let a be even and b be odd. By definition a = 2j and b = 2k + 1 for whole numbers j and k. Then a + b = 2j + 2k + 1 = 2(j + k) + 1. This is twice a whole number plus one, so a + b is odd.',
          review: 'Look for separate letters for the two numbers, the definitions written first, a factoring step, and a closing sentence that names the conclusion.',
          after: 'That is a proof a stranger can check: definition, algebra, conclusion.',
        },
      },
      {
        solve: {
          title: 'When is n² divisible by 12?',
          prompt: 'A proof needs the smallest positive whole number n whose square n² is divisible by 12. What is n? (Hint: n² must be divisible by 4 and by 3.)',
          answer: 6,
          hints: [
            'If 4 divides n², then n must be even. If 3 divides n², then 3 divides n.',
            'So n is a multiple of 2 and of 3. Try the smallest such number.',
          ],
          solution: '4 | n² forces n even, and 3 | n² forces 3 | n, so 6 | n. The smallest is n = 6, and 6² = 36 = 12 × 3.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check a proof you just wrote, before showing it to anyone.',
          look: ['aloud', 'line', 'definition', 'example', 'why'],
          model: 'Read it line by line and ask why each line is true. Check that each object has its own letter and each definition is written out. Test the proof on a real example.',
        },
      },
    ],
    recap: [
      'Write the definition first. Then assume the front, unpack, compute, repack, and conclude. Four moves fit many proofs.',
      'Give every unknown number its own letter. Using one letter for two numbers quietly assumes they are equal.',
      'The usual faults are proof by example, circular reasoning, and a skipped definition.',
      'Check your own proof by reading it aloud as a skeptic and trying it on one real example.',
    ],
    words: [
      { term: 'divides', means: 'a | b means b = a·k for some whole number k' },
      { term: 'hypothesis', means: 'the "if" part you may assume at the start of a proof' },
      { term: 'conclusion', means: 'the "then" part you must reach' },
      { term: 'circular reasoning', means: 'using the claim itself (or something resting on it) to prove the claim' },
      { term: 'skeptic reading', means: 'checking a proof by asking "why is that true?" after every line' },
    ],
    homework: {
      deed: 'Write one proof and have another person find a hole in it',
      how: '1) On paper or in a document, write a proof that the sum of two multiples of 3 is a multiple of 3 (start with a = 3j and b = 3k). 2) Read it aloud and mark any line where you said "obviously". 3) Show it to a friend, classmate or family member, and ask them to point at any step they cannot follow. 4) Rewrite once and keep both versions.',
      link: 'https://discrete.openmathbooks.org/dmoi3.html',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math302-7',
    title: 'Induction on harder problems',
    minutes: 14,
    goals: [
      'Prove a formula for a sum, a divisibility claim and an inequality by induction',
      'Choose a base case that fits the claim, and use the hypothesis in the step',
      'Catch the usual induction mistakes before they cost you a proof',
    ],
    steps: [
      {
        say: "Induction is easy to describe and hard to do well. Today you will do it on three kinds of claim: a formula, a divisibility claim, and an inequality.",
        board: {
          title: 'Induction in Practice',
          lines: [
            'Base case: check the first value',
            'Hypothesis: assume P(k)',
            'Step: show P(k + 1), and USE the hypothesis',
            'Conclude: P(n) for all n from the base up',
          ],
        },
      },
      { say: 'First, the three-part template. Write "Base case", "Inductive hypothesis" and "Inductive step" as headings. A skeptic can then find each part at once.' },
      {
        say: 'A formula. Claim: 1 + 2 + … + n = n(n + 1)/2. In the step, the trick is to find the old sum inside the new one.',
        board: {
          title: '1 + 2 + … + n = n(n + 1)/2',
          lines: [
            'Base n = 1: 1 = 1·2/2.  True.',
            'Assume 1 + … + k = k(k + 1)/2.',
            '1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1)',
            '= (k + 1)(k + 2)/2.  That is the claim for k + 1.  ∎',
          ],
        },
      },
      { say: 'See where the hypothesis was used: the old sum was replaced by k(k + 1)/2. If your step never uses the hypothesis, something is wrong.' },
      {
        say: 'A divisibility claim. Claim: n³ − n is divisible by 3 for every n ≥ 1. In the step, expand (k + 1)³ and pull out the old expression.',
        board: {
          title: '3 divides n³ − n',
          lines: [
            'Base n = 1: 1 − 1 = 0, divisible by 3.',
            'Assume k³ − k = 3m for a whole number m.',
            '(k+1)³ − (k+1) = k³ + 3k² + 3k + 1 − k − 1',
            '= (k³ − k) + 3k² + 3k = 3m + 3(k² + k) = 3(m + k² + k)',
          ],
        },
      },
      {
        check: {
          ask: 'In the step above, what justifies replacing k³ − k with 3m?',
          replies: [
            'The base case',
            'The inductive hypothesis',
            'The definition of a cube',
          ],
          right: 1,
          why: 'We assumed k³ − k is divisible by 3, so we may write it as 3m. That use of the hypothesis is what links step k to step k + 1.',
        },
      },
      {
        say: 'An inequality, with a twist. Claim: 2^n > n² for every n ≥ 5. The base case is 5, not 1, because the claim is false at 2, 3 and 4.',
        board: {
          title: '2^n > n² for n ≥ 5',
          lines: [
            'Base n = 5: 32 > 25.  True.',
            'Assume 2^k > k², with k ≥ 5.',
            '2^(k+1) = 2·2^k > 2k²',
            'And 2k² ≥ (k + 1)² when k² ≥ 2k + 1, true for k ≥ 3.',
          ],
        },
      },
      { say: 'Two lessons here. The base case matches where the claim starts. And inequalities chain: first > then ≥, and the whole chain gives >.' },
      {
        check: {
          ask: 'A student "proves" 2^n > n² for all n ≥ 1 using base case n = 1. What goes wrong?',
          replies: [
            'The base case n = 1 is false',
            'The claim is false at n = 2, 3 and 4, so no proof can exist',
            'A base case must be n = 0',
          ],
          right: 1,
          why: 'The base case 1 does hold (2 > 1). But the claim fails at n = 2, so no correct proof of it exists. Any step argument must break somewhere.',
        },
      },
      {
        say: 'Sometimes you need strong induction: assume the claim for every value up to k. It proves every integer from 2 up is a product of primes.',
      },
      {
        say: 'The idea: if k + 1 is prime, done. If not, it is a × b with both smaller, so each is a product of primes. Multiply the two products.',
      },
      {
        say: 'Mistakes to catch: a wrong base case, a step that never uses the hypothesis, and "assume P(k) for all k", which assumes the answer. Check all three.',
        board: {
          title: 'Induction checklist',
          lines: [
            '[ ] Base case true, and at the claim\'s first value',
            '[ ] Hypothesis stated for k, not "for all k"',
            '[ ] Step uses the hypothesis, shows P(k + 1)',
            '[ ] Step works for every k from the base up',
          ],
        },
      },
      { say: 'Why does the real world care? Programmers use exactly this to show a loop does its job on any input size, a topic we meet again soon.' },
      { say: 'And when you are stuck on a step, try small values. Compute P(1), P(2), P(3) and look at how each grows from the one before. The pattern is your step.' },
      { pause: 'Any questions so far? If the algebra in a step loses you, slow down. Write P(k + 1) first, so you know your target.' },
      {
        solve: {
          title: 'Sum of squares',
          prompt: 'Induction proves 1² + 2² + … + n² = n(n + 1)(2n + 1)/6. Use it to find 1² + 2² + … + 12².',
          answer: 650,
          hints: [
            'Put n = 12: 12 × 13 × 25 / 6.',
            '12 / 6 = 2, so you need 2 × 13 × 25.',
          ],
          solution: '12 × 13 × 25 / 6 = 2 × 13 × 25 = 650. Check the formula at n = 3: 3 × 4 × 7 / 6 = 14, and 1 + 4 + 9 = 14.',
        },
      },
      {
        solve: {
          title: 'Doubling',
          prompt: 'Induction proves 1 + 2 + 4 + … + 2^(n−1) = 2^n − 1. Use it to find 1 + 2 + 4 + … + 512 (the last term is 2^9).',
          answer: 1023,
          hints: [
            'The last term 2^9 means n − 1 = 9, so n = 10.',
            '2^10 − 1 = 1024 − 1.',
          ],
          solution: 'Here n − 1 = 9, so n = 10. The sum is 2^10 − 1 = 1024 − 1 = 1023.',
          after: 'That is why a byte, with 8 bits, can count from 0 to 255: eight doublings.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words where the inductive hypothesis is used in a step, and why a step that never uses it is suspicious.',
          look: ['hypothesis', 'k', 'step', 'replace', 'P(k + 1)'],
          model: 'In the step I assume P(k) and rewrite part of P(k + 1) using it. If the hypothesis is never used, a step that never uses it would prove P(k + 1) on its own, with nothing tying it to the base case, so the chain would never start.',
        },
      },
    ],
    recap: [
      'Write the base case, the hypothesis for k, and the step as separate headings, and aim at P(k + 1) from the start.',
      'In the step, find the old statement inside the new one and replace it using the hypothesis.',
      'Match the base case to the claim: 2^n > n² starts at n = 5. Strong induction assumes every value up to k.',
      'Check three things: a true base case, a hypothesis that is not "for all k", and a step that really uses the hypothesis.',
    ],
    words: [
      { term: 'inductive hypothesis', means: 'the assumption that P(k) is true, used to prove P(k + 1)' },
      { term: 'strong induction', means: 'assuming the claim for every value up to k, not only k' },
      { term: 'base case', means: 'the first value, which must be checked directly' },
      { term: 'target', means: 'the statement P(k + 1) you write down first and then aim for' },
    ],
    homework: {
      deed: 'Prove one formula by induction, with headings, and check it on a real case',
      how: '1) On paper, prove by induction that 1 + 3 + 5 + … + (2n − 1) = n² or that 2 + 4 + … + 2n = n(n + 1). 2) Write "Base case", "Hypothesis" and "Step" as headings. 3) Circle the exact spot where you use the hypothesis. 4) Check your formula for n = 6 by adding the terms by hand or in a spreadsheet.',
      link: 'https://discrete.openmathbooks.org/dmoi3.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math302-8',
    title: 'Counting with restrictions: choosing the method',
    minutes: 13,
    goals: [
      'Count "at least one" and "not both" cases by counting what you do not want',
      'Choose between permutations, combinations and repeats by asking three questions',
      'Check a count by testing a smaller case you can list',
    ],
    steps: [
      {
        say: "Counting problems fail for one reason: the wrong method. The arithmetic is easy. Today we practice choosing the method and checking the answer.",
        board: {
          title: 'Choosing a Counting Method',
          lines: [
            '1. Does order matter?',
            '2. Can things repeat?',
            '3. Is there a restriction, such as "at least one"?',
            'Then count, then check on a smaller case.',
          ],
        },
      },
      { say: 'Ask those three questions aloud for every problem. Order matters: permutations. Order does not: combinations. Repeats allowed: multiply the choices.' },
      {
        say: 'Now the powerful trick: the complement. When a problem says "at least one", count everything and subtract the cases with none. It is much shorter.',
        board: {
          title: '"At least one": count the opposite',
          lines: [
            'Committee of 4 from 6 men and 4 women, at least one woman',
            'All committees: C(10, 4) = 210',
            'With no woman (all men): C(6, 4) = 15',
            '210 − 15 = 195',
          ],
        },
      },
      {
        check: {
          ask: 'A 3-person team is chosen from 5 juniors and 4 seniors. How many teams have at least one senior?',
          replies: ['84', '74', '79', '20'],
          right: 1,
          why: 'All teams: C(9, 3) = 84. Teams with no senior, all juniors: C(5, 3) = 10. So 84 − 10 = 74 teams have at least one senior.',
        },
      },
      {
        say: 'A second restriction: two people who cannot both serve. Count all committees, then subtract the ones containing both.',
        board: {
          title: '"Not both"',
          lines: [
            'Choose 4 of 10 people; Ann and Raj cannot both be in.',
            'All: C(10, 4) = 210',
            'Both in: choose the other 2 from 8: C(8, 2) = 28',
            '210 − 28 = 182',
          ],
        },
      },
      { say: 'Next, items that must sit together. Seat 5 people in a row with two adjacent: glue the pair into a block, arrange 4 things, then flip the pair.' },
      {
        say: 'So the count is 4! × 2 = 48. The 4! arranges the block with the three others, and the 2 is the pair\'s own order inside the block.',
      },
      {
        say: 'One more tool: sharing identical items. Hand out 7 identical coins to 3 children. Line up 7 stars and 2 bars. The bars cut the stars into three piles.',
        board: {
          title: 'Stars and bars',
          lines: [
            '7 coins, 3 children: ★★★|★★|★★',
            'Arrangements of 7 stars and 2 bars: 9 spots',
            'Choose the 2 bar positions: C(9, 2) = 36',
            'General: n items, r people → C(n + r − 1, r − 1)',
          ],
        },
      },
      {
        check: {
          ask: 'You hand out 5 identical stickers to 3 friends, and a friend may get none. How many ways?',
          replies: ['15', '21', '35', '10'],
          right: 1,
          why: 'Stars and bars: C(5 + 3 − 1, 3 − 1) = C(7, 2) = 21. Reply three, C(7, 3) = 35, is the wrong choice of what to pick.',
        },
      },
      {
        say: 'Now how to check a count. Shrink the problem until you can list every case, then compare the formula with your list. If they disagree, one is wrong.',
      },
      {
        say: 'Example: 3 of 4 people for a committee. The formula says C(4, 3) = 4. List them: leave out A, B, C or D. Four. The formula and the list agree.',
      },
      { say: 'The typical errors: counting order when it does not matter, forgetting a restriction, and counting a case twice. A small list exposes all three.' },
      { say: 'In real work these counts size things: how many test cases a system needs, how many seatings an event planner might try, how big a search is.' },
      { say: 'A last habit: write your answer with its units, like "195 committees". It reminds you what you counted, and a wrong count often shows up right there.' },
      { pause: 'Any questions so far? If you cannot decide between a permutation and a combination, tell me the problem and we will ask the three questions.' },
      {
        solve: {
          title: 'At least one woman',
          prompt: 'A club has 6 men and 4 women. How many committees of 4 contain at least one woman?',
          answer: 195,
          hints: [
            'Count all committees of 4 from 10, then subtract those with only men.',
            'C(10, 4) = 210 and C(6, 4) = 15.',
          ],
          solution: 'All committees: C(10, 4) = 210. All-men committees: C(6, 4) = 15. So 210 − 15 = 195 have at least one woman.',
        },
      },
      {
        solve: {
          title: 'Keep a pair together',
          prompt: 'Five friends sit in a row, and two of them, Dev and Mia, must sit next to each other. How many seating orders are there?',
          answer: 48,
          hints: [
            'Glue Dev and Mia into one block. Arrange the block and the other 3 people.',
            '4! arrangements of the 4 units, times 2 orders inside the block.',
          ],
          solution: 'Treat the pair as one unit: 4 units can be arranged in 4! = 24 ways. The pair can sit in 2 orders inside the block. 24 × 2 = 48.',
        },
      },
      {
        note: {
          prompt: 'Write one counting problem of your own with a restriction ("at least one" or "not both"), and say which method you would use.',
          example: 'Choose 3 of my 8 friends for a trip, but two of them argue so they cannot both come: total C(8, 3) minus those with both.',
        },
      },
    ],
    recap: [
      'Ask three questions first: does order matter, can things repeat, is there a restriction?',
      '"At least one" is usually easier counted as everything minus none. "Not both" is everything minus both.',
      'Items that must sit together become one block, then multiply by the block\'s inner orders. Identical items shared out use stars and bars.',
      'Check any count on a smaller case you can list completely.',
    ],
    words: [
      { term: 'complement counting', means: 'counting the cases you do not want and subtracting from the total' },
      { term: 'restriction', means: 'a rule such as "at least one" or "not both" that limits which cases count' },
      { term: 'block method', means: 'gluing items that must stay together into one unit before arranging' },
      { term: 'stars and bars', means: 'counting ways to share n identical items among r people: C(n + r − 1, r − 1)' },
      { term: 'sanity check', means: 'testing a formula on a case small enough to list by hand' },
    ],
    homework: {
      deed: 'Make up and solve three counting problems from your own life',
      how: '1) Write three problems from your life: a group choice with an "at least one" rule, a seating or schedule order, and sharing identical items. 2) Solve each by formula and write which method you used. 3) For one, shrink the numbers and list every case to check the formula. 4) Keep the page.',
      link: 'https://discrete.openmathbooks.org/dmoi3.html',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math302-9',
    title: 'Business rules: testing a discount policy with logic',
    minutes: 13,
    goals: [
      'Turn a plain-English rule into AND, OR and NOT, and list every case in a truth table',
      'Find the vague spots in a rule before they become wrong prices',
      'Write the rule as a spreadsheet formula and report your findings in an email',
    ],
    steps: [
      {
        say: "Unit three is the working world. Case one: Priya runs a bookshop and wants a discount rule in her sales sheet. She asks you to check it.",
        board: {
          title: "Priya's Rule",
          lines: [
            '"10% off if the customer is a member',
            ' or the order is over $50,',
            ' unless the item is already on sale."',
            'Is this rule clear enough to build?',
          ],
        },
      },
      { say: 'Logic does this job in every office. A manager says a rule in English, and someone must turn it into exact conditions a sheet can follow.' },
      {
        say: 'Step one: name the pieces. Each piece is a statement that is true or false for a given sale. Letters keep it short.',
        board: {
          title: 'Name the statements',
          lines: [
            'M: the customer is a member',
            'O: the order total is over $50',
            'S: the item is on sale',
            'Discount = (M or O) and not S',
          ],
        },
      },
      { say: 'Notice the word "unless". It means "and not". "Discount unless on sale" is the same as "discount and the item is not on sale".' },
      {
        say: 'Step two: the truth table. Three statements make eight cases. List every one, so nobody has to guess what happens to a member buying a sale item.',
        board: {
          title: 'Which of the 8 cases get 10%?',
          lines: [
            'M O S | discount?',
            'T T F | yes     T F F | yes     F T F | yes',
            'F F F | no      any row with S true | no',
            'So 3 of the 8 cases get the discount.',
          ],
        },
      },
      {
        check: {
          ask: 'A non-member orders $80 of books, none on sale. By the rule, is there a discount?',
          replies: [
            'No, because the customer is not a member',
            'Yes, because the order is over $50 and nothing is on sale',
            'Yes, but only after the owner approves',
          ],
          right: 1,
          why: 'The rule is (M or O) and not S. Here O is true and S is false, so the whole rule is true. The "or" means a member is not required.',
        },
      },
      {
        say: 'Step three: hunt for vague spots. Does "over $50" include exactly $50? Is the total before or after tax? Is "on sale" about an item or the order?',
      },
      {
        say: 'Each vague spot is a question for the owner. Write it down, get an answer, and pin it into the rule. Boundaries are where most pricing bugs live.',
        board: {
          title: 'Vague spots to ask about',
          lines: [
            '"Over $50": is exactly $50.00 included?',
            'Before or after tax? Before or after discounts?',
            '"On sale": one item, or any item in the order?',
            'Does a gift card count toward the total?',
          ],
        },
      },
      { say: 'Priya answers: exactly $50 does not count, the total is before tax, and a sale item gets no extra discount, though other items still can.' },
      {
        say: 'Now the formula. In Excel or Google Sheets, AND, OR and NOT work like ours. Say the member flag is in column B, the total in C and the sale flag in D.',
        board: {
          title: 'In the spreadsheet (row 2)',
          lines: [
            '=IF(AND(OR(B2="yes", C2>50), D2<>"yes"), 0.1, 0)',
            'C2>50 leaves out exactly 50: the boundary Priya chose',
            'D2<>"yes" means "not on sale"',
            'One row per item; C2 is its order\'s total. Test rows 1–8.',
          ],
        },
      },
      { say: 'Test the boundary values: $49.99, $50.00 and $50.01, with and without membership. The middle one is the case people forget.' },
      {
        check: {
          ask: 'Which condition says "no discount"? (The opposite of (M or O) and not S.)',
          replies: [
            'not M and not O and not S',
            'S or (not M and not O)',
            'S and (not M or not O)',
          ],
          right: 1,
          why: 'Flip with De Morgan. The opposite of "A and B" is "not A or not B". Here that gives S, or the opposite of (M or O), which is "not M and not O".',
        },
      },
      {
        say: 'Last, tell her what you found. A good report is short: what the rule does, what you tested, what you changed, and what she should confirm.',
        board: {
          title: 'Email to Priya',
          lines: [
            'Subject: Discount rule tested, 2 questions left',
            'The rule gives 10% in 3 of 8 cases (list them).',
            'I set "over $50" to exclude exactly $50.00.',
            'Please confirm: tax excluded? Gift cards counted?',
          ],
        },
      },
      { say: 'One caution. Rules about prices are harmless. Rules about people, like loans or hiring, can break U.S. law, so have a professional review them.' },
      { pause: 'Any questions so far? If the translation from English to AND, OR and NOT felt slippery, tell me which sentence and we will redo it.' },
      {
        solve: {
          title: 'Count the cases',
          prompt: 'Priya adds a fourth statement, G: the customer has a gift card. The rule stays (M or O) and not S, and G is ignored. How many of the 16 rows give a discount?',
          answer: 6,
          hints: [
            'G does not change the rule, so each of the earlier 3 discount rows now appears twice: once with G true, once with G false.',
            '3 × 2.',
          ],
          solution: 'The rule gave 3 discount rows out of 8 with three statements. Adding G doubles every row, true or false, without changing the result. So 3 × 2 = 6 of 16.',
          after: 'An ignored statement doubles the table but changes nothing. Real rules are full of them.',
        },
      },
      {
        explain: {
          ask: 'Explain why a truth table is a good way to test a business rule before putting it in a spreadsheet.',
          look: ['every', 'case', 'boundary', 'vague', 'owner'],
          model: 'The table lists every case, so no combination is forgotten. It shows what the rule does for odd combinations, such as a member buying a sale item, and exposes vague words to ask the owner about.',
        },
      },
    ],
    recap: [
      'Name each piece of a rule as a true-or-false statement. "Unless" means "and not".',
      'A truth table lists every case, so the odd combinations are decided on purpose, not by accident.',
      'Ask about the vague spots, above all boundaries like "over $50", and pin each answer into the rule.',
      'Report briefly: what the rule does, what you tested, what you changed, and what the owner must confirm.',
    ],
    words: [
      { term: 'business rule', means: 'a policy stated exactly enough that a person or program can apply it the same way every time' },
      { term: 'boundary case', means: 'a value right at the edge of a rule, like exactly $50.00 for "over $50"' },
      { term: 'unless', means: 'in logic, "and not": "A unless B" means A and not B' },
      { term: 'IF, AND, OR, NOT', means: 'spreadsheet functions that work like the logic connectives' },
      { term: 'test case', means: 'one chosen input with the answer you expect, used to check a rule' },
    ],
    homework: {
      deed: 'Test a real rule: truth table, spreadsheet formula and a short email',
      how: '1) Pick a real rule with 3 conditions (a gym fee waiver, a household chore rule, a store coupon). 2) Name each condition with a letter and write the rule with AND, OR, NOT. 3) In Excel or Google Sheets, list all 8 combinations and add an IF formula that applies the rule. 4) Test 3 boundary values. 5) Write a 5-sentence email saying what you tested and what to confirm. Save the sheet and the email draft.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math302-10',
    title: 'Counting passwords: a security report for a club',
    minutes: 13,
    goals: [
      'Count how many PINs and passwords a rule allows, and compare rules',
      'Estimate how long guessing would take, and say why real systems limit guesses',
      'Write a short report with a clear recommendation, using spreadsheet functions',
    ],
    steps: [
      {
        say: "Case two: the treasurer of a hiking club has set the club's shared box lock to a 4-digit code and asks, \"Is this safe, and what should we use?\"",
        board: {
          title: 'How Many Possibilities?',
          lines: [
            'A 4-digit PIN, repeats allowed',
            '8 lowercase letters',
            '8 letters, capitals and digits',
            'Four random words',
          ],
        },
      },
      { say: 'This is counting at work. Security people begin the same way: count the choices an attacker would have to try, then ask how fast they can try them.' },
      {
        say: 'The multiplication rule does the job. Each position multiplies the options. A 4-digit PIN has 10 choices in each of 4 places.',
        board: {
          title: 'Counting the possibilities',
          lines: [
            '4-digit PIN: 10 × 10 × 10 × 10 = 10,000',
            '8 lowercase letters: 26^8 = 208,827,064,576',
            '8 chars from 62 (a–z, A–Z, 0–9): 62^8 ≈ 2.18 × 10^14',
            'Each extra position multiplies the total.',
          ],
        },
      },
      { say: 'Look at the jump. Eight lowercase letters give over 200 billion codes. Length beats fancy symbols, because every extra place multiplies the total.' },
      {
        say: 'Next, time. If a guesser tries 1,000 codes a second, a 4-digit PIN falls in at most 10 seconds. Eight lowercase letters take about 6.6 years.',
        board: {
          title: 'Time at 1,000 guesses a second',
          lines: [
            'PIN: 10,000 / 1,000 = 10 seconds at most',
            '26^8 / 1,000 ≈ 208,827,064 seconds ≈ 6.6 years',
            'That is the worst case; on average, half.',
            'Real attackers may be far faster than 1,000 a second.',
          ],
        },
      },
      {
        check: {
          ask: 'A lock has 5 digits, repeats allowed. How many codes does it have?',
          replies: ['50', '1,000', '100,000', '30,240'],
          right: 2,
          why: 'Five places, 10 choices each: 10^5 = 100,000. Reply four, 30,240, is the count when no digit may repeat, which is smaller.',
        },
      },
      {
        say: 'Careful with rules that shrink the pool. "No repeated digits" sounds strict, but it cuts 10,000 PINs down to 10 × 9 × 8 × 7 = 5,040.',
      },
      { say: 'Real systems add a defense that counting alone cannot show: a limit on guesses. A phone that locks after 10 wrong tries is hard to brute-force.' },
      {
        say: 'Four random words from a list of 7,776 give 7,776^4, about 3.7 × 10^15. That beats 8 random characters, and is easier to remember.',
        board: {
          title: 'Passphrase: 4 random words',
          lines: [
            'A list of 7,776 words (like the diceware list)',
            '7,776^4 = 6^20 = 3,656,158,440,062,976',
            'About 3.7 × 10^15, much bigger than 62^8',
            'Words must be chosen at random, not by taste.',
          ],
        },
      },
      {
        say: 'In a spreadsheet, you do not need to multiply by hand. Use a power and a few built-in functions, and let the sheet do the arithmetic for each rule.',
        board: {
          title: 'Spreadsheet functions that count',
          lines: [
            '=26^8   or   =POWER(26, 8)',
            '=PERMUT(10, 4)      → 5040  (order matters)',
            '=COMBIN(10, 4)      → 210   (order does not)',
            '=FACT(5)  →  120      =LOG(x, 2) → bits',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice best protects the club box? Assume the box can be tried at any speed.',
          replies: [
            'Change the PIN to one with no repeated digits',
            'Use a longer code, such as 8 digits, and a lock that limits tries',
            'Use the club\'s founding year as the code',
          ],
          right: 1,
          why: 'Eight digits give 10^8 = 100 million codes, 10,000 times more than 4 digits. A limit on tries helps too. A year is easy to guess, and no-repeat rules shrink the pool.',
        },
      },
      {
        say: 'Standards matter. In the U.S., NIST, the national standards agency, advises that length counts more than forced symbol rules.',
      },
      {
        say: 'Ethics: count and test only your own passwords and systems. Guessing someone else\'s password, even a friend\'s, can be illegal.',
      },
      {
        say: 'Now the report. Give the answer first, then the numbers, then the action. The treasurer is not a mathematician and does not need to be.',
        board: {
          title: 'Report to the treasurer',
          lines: [
            'Bottom line: the 4-digit code is weak. Change it.',
            '10,000 codes: about 10 seconds to try them all.',
            '8 digits: 100 million codes. Better, still short.',
            'Action: 8+ digits, or a lock with a limit on tries.',
          ],
        },
      },
      { pause: 'Any questions so far? The big idea is that counting turns "feels safe" into a number you can compare.' },
      {
        solve: {
          title: 'No repeated letters',
          prompt: 'A 4-letter lowercase code may not repeat any letter. How many codes are there? (26 letters, order matters.)',
          answer: 358800,
          hints: [
            '26 choices for the first letter, then 25, then 24, then 23.',
            '26 × 25 × 24 × 23. Or use PERMUT(26, 4).',
          ],
          solution: 'P(26, 4) = 26 × 25 × 24 × 23 = 358,800. Allowing repeats it would be 26^4 = 456,976.',
          after: 'The no-repeat rule removed about 100,000 codes, and an attacker knows the rule too.',
        },
      },
      {
        solve: {
          title: 'Not all the same',
          prompt: 'A site refuses a 4-digit PIN with all four digits the same (like 7777). How many 4-digit PINs does it still allow?',
          answer: 9990,
          hints: [
            'There are 10,000 PINs in all. How many have all four digits the same?',
            'Ten of them: 0000, 1111, …, 9999. Subtract.',
          ],
          solution: 'All PINs: 10^4 = 10,000. All-same PINs: 10. So 10,000 − 10 = 9,990 remain. This is complement counting from unit two.',
        },
      },
      {
        note: {
          prompt: 'Name one password or code you use. Say how many possibilities its rule allows and what one change would multiply that number.',
          example: 'My phone code has 6 digits: 10^6 = one million. Making it 8 digits multiplies the possibilities by 100.',
        },
      },
    ],
    recap: [
      'Count the choices with the multiplication rule: each place multiplies the options. Length beats fancy symbols.',
      'Divide the count by the guess rate to get a worst-case time, and remember attackers may be far faster than you assume.',
      'Rules that shrink the pool, such as "no repeats", often weaken the code. Limits on tries add protection that counting does not show.',
      'Report the bottom line first, then the numbers, then one clear action. Test only your own passwords and systems.',
    ],
    words: [
      { term: 'brute force', means: 'trying every possibility until one works' },
      { term: 'keyspace', means: 'the total number of possible codes or passwords a rule allows' },
      { term: 'passphrase', means: 'a password made of several random words' },
      { term: 'rate limit', means: 'a rule that slows or stops repeated guesses, such as locking after 10 wrong tries' },
      { term: 'bits of strength', means: 'log base 2 of the number of possibilities; each extra bit doubles the count' },
    ],
    homework: {
      deed: 'Write a one-page security count for your own phone or accounts',
      how: '1) List three codes or passwords you use (do not write them down, only their rules, such as "6 digits" or "8 lowercase letters and a number"). 2) In a spreadsheet, compute how many possibilities each rule allows. 3) For each, compute the time to try everything at 1,000 guesses a second. 4) Pick the weakest and write 3 sentences recommending a change. 5) Make the change.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math302-11',
    title: 'Scheduling with graphs: exams without conflicts',
    minutes: 14,
    goals: [
      'Turn a scheduling problem into a conflict graph',
      'Color a graph with the greedy method, and know why a triangle forces three colors',
      'Report a schedule and say honestly how sure you are it is the best one',
    ],
    steps: [
      {
        say: "Case three. A school office must give six exams, and no student may have two at once. Fewer time slots means a shorter exam week.",
        board: {
          title: 'Scheduling as a Graph',
          lines: [
            'A vertex for each exam',
            'An edge when some student takes both',
            'A color for each time slot',
            'Joined vertices may not share a color',
          ],
        },
      },
      { say: 'This is graph coloring. It runs real timetables, radio frequencies and compilers. The idea is small; we only need to say it carefully.' },
      {
        say: 'Step one: collect conflicts. A sheet of students and their exams works: each pair of exams that shares a student becomes an edge.',
        board: {
          title: 'Exams A–F and who clashes',
          lines: [
            'Edges: A-B, A-C, B-C, C-D, D-E, D-F, E-F',
            'A, B, C clash in pairs: a triangle',
            'D, E, F clash in pairs: another triangle',
            'C-D is the only link between them',
          ],
        },
      },
      { say: 'Step two: find a lower bound first. A triangle is three exams that all clash, so they need three different slots. We cannot beat 3.' },
      {
        say: 'Step three: color greedily. Take the vertices in a fixed order. Give each the smallest-numbered slot not already used by a colored neighbor.',
        board: {
          title: 'Greedy coloring, order A B C D E F',
          lines: [
            'A: no neighbors colored yet → slot 1',
            'B: neighbor A has 1 → slot 2',
            'C: neighbors A, B have 1, 2 → slot 3',
            'D: neighbor C has 3 → slot 1.  E: slot 2.  F: slot 3',
          ],
        },
      },
      {
        check: {
          ask: 'In that schedule, which two exams share slot 1?',
          replies: ['A and D', 'A and B', 'C and F'],
          right: 0,
          why: 'A and D both got slot 1, and A-D is not an edge, so no student has both. Slot 2 holds B and E, and slot 3 holds C and F.',
        },
      },
      { say: 'We used 3 slots, and the triangle shows 3 is the minimum, so this schedule is best possible. A matching lower bound is a proof you are done.' },
      {
        say: 'But greedy does not always find the best. The order of vertices matters. On a short chain a-b-c-d, a bad order wastes a slot.',
        board: {
          title: 'A bad order on the path a-b-c-d',
          lines: [
            'Order a, d, b, c.   a: slot 1.   d: slot 1.',
            'b: neighbor a has 1 → slot 2',
            'c: neighbors b (2) and d (1) → slot 3',
            'But slots 1, 2, 1, 2 work: 2 are enough.',
          ],
        },
      },
      { say: 'Greedy gives a valid schedule, but maybe not the shortest. A safe promise: it uses at most (largest degree) + 1 slots. Say which you have.' },
      {
        say: 'Why that promise? A vertex with at most D neighbors sees at most D used slots. So among slots 1 through D + 1, at least one is free for it.',
      },
      {
        say: 'Finding the fewest slots for a big graph is famously hard; no known fast method always wins. Real tools use clever heuristics.',
      },
      {
        check: {
          ask: 'A conflict graph has largest degree 3. What does the greedy method promise?',
          replies: [
            'It always finds the minimum number of slots',
            'It uses at most 4 slots',
            'It uses at most 3 slots',
          ],
          right: 1,
          why: 'A vertex has at most 3 neighbors, so at most 3 slots are blocked and one of slots 1 to 4 is free. It does not promise the minimum, and 3 may not be enough.',
        },
      },
      {
        say: 'Good practice: keep the raw list of conflicts so the graph can be rebuilt, and test every edge. Check room sizes separately.',
      },
      {
        say: 'Report in plain words. Give the slots, who is in each, the number of slots used, and the proof it is minimal, if you have one.',
        board: {
          title: 'Handoff to the exam office',
          lines: [
            'Slot 1: A, D    Slot 2: B, E    Slot 3: C, F',
            'No student has two exams in one slot (7 conflicts checked)',
            'Three slots are the minimum: A, B, C clash in pairs',
            'Not yet checked: room sizes, room availability',
          ],
        },
      },
      { pause: 'Any questions so far? Try the greedy method on a small graph of your own while we talk. Order of vertices is the thing to watch.' },
      {
        solve: {
          title: 'Every pair clashes',
          prompt: 'Five exams are such that every pair shares a student. How many conflict edges are there?',
          answer: 10,
          unit: 'edges',
          hints: [
            'An edge is an unordered pair of exams.',
            'C(5, 2) = 5 × 4 / 2.',
          ],
          solution: 'Each pair of the 5 exams is an edge: C(5, 2) = 10. Such a graph needs 5 different slots, one per exam.',
        },
      },
      {
        solve: {
          title: 'Slots for the full clash',
          prompt: 'In that same case, five exams with every pair in conflict, what is the fewest number of time slots needed?',
          answer: 5,
          unit: 'slots',
          hints: [
            'Any two exams clash, so no two can share a slot.',
            'So each exam needs a slot of its own.',
          ],
          solution: 'No two of the five exams may share a slot, because every pair has a common student. So we need 5 slots, one for each exam.',
        },
      },
      {
        note: {
          prompt: 'Describe one scheduling problem from your life (classes, chores, a shared car) and say what the vertices, edges and colors would be.',
          example: 'Vertices: my five weekly tasks. Edge: two tasks that cannot happen together. Color: the day they are done. Fewer colors means fewer days used.',
        },
      },
    ],
    recap: [
      'Model a scheduling problem as a graph: items are vertices, clashes are edges, and time slots are colors.',
      'A triangle of mutual clashes forces three slots. A lower bound that matches your schedule proves it is best.',
      'Greedy coloring always gives a valid schedule using at most (largest degree) + 1 slots, but vertex order can make it waste slots.',
      'Report the schedule, the number of slots, how you checked every conflict, and what you did not check.',
    ],
    words: [
      { term: 'conflict graph', means: 'a graph whose edges join items that cannot happen at the same time' },
      { term: 'graph coloring', means: 'giving each vertex a color so that joined vertices differ' },
      { term: 'greedy algorithm', means: 'a method that makes the best-looking choice at each step without looking ahead' },
      { term: 'lower bound', means: 'a number that no solution can beat, such as 3 slots for a triangle' },
      { term: 'heuristic', means: 'a practical method that usually works well but is not guaranteed best' },
    ],
    homework: {
      deed: 'Build and color a conflict graph for six real tasks or events in your week',
      how: '1) Pick six real items: classes, appointments, club meetings or chores. 2) On paper, draw a dot for each and a line between any two that cannot share a time block. 3) Color it with the greedy method and write the schedule. 4) Find a lower bound (a triangle, if there is one) and say if your schedule is provably best. 5) Check every line once.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math302-12',
    title: 'Is this code right? Loop invariants in a code review',
    minutes: 13,
    goals: [
      'State a loop invariant and use it to argue that a loop does its job',
      'See that a loop invariant is induction in disguise',
      'Write review comments and test cases that catch off-by-one errors',
    ],
    steps: [
      {
        say: "Case four. A teammate opens a pull request, a proposed code change, with a function that sums a list. You are the reviewer. Does it work?",
        board: {
          title: 'The Code Under Review',
          lines: [
            'total = 0',
            'i = 0',
            'while i < length(list):',
            '    total = total + list[i]',
            '    i = i + 1',
          ],
        },
      },
      { say: 'A few test lists give confidence, not proof. A reviewer who knows proof has a sharper tool: the loop invariant, which is induction applied to code.' },
      {
        say: 'A loop invariant is a statement that is true before the loop starts and after every pass. It is a snapshot of progress that never gets broken.',
        board: {
          title: 'Invariant for the sum loop',
          lines: [
            'Invariant: total = list[0] + … + list[i − 1]',
            '(the sum of the first i items; for i = 0, an empty sum, 0)',
            'Start: i = 0, total = 0.  The statement holds.',
            'Each pass keeps it true, as the step below shows.',
          ],
        },
      },
      { say: 'Three questions make up the proof. Does it hold at the start? Does one pass keep it true? And when the loop stops, does it give us what we wanted?' },
      {
        say: 'Start: i = 0 and total = 0, the sum of no items. Step: suppose total is the sum of the first i items. The pass adds list[i], then makes i one bigger.',
        board: {
          title: 'The three checks',
          lines: [
            'Start:  i = 0, total = 0 = sum of the first 0 items.',
            'Step:   total + list[i] = sum of the first i + 1 items.',
            '        Then i becomes i + 1, so the invariant holds again.',
            'End:    the loop stops at i = length, so total = whole sum.',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of an induction proof matches "the invariant holds at the start of the loop"?',
          replies: ['The inductive step', 'The base case', 'The conclusion'],
          right: 1,
          why: 'The start is the base case. A pass of the loop is the inductive step. And stopping the loop is the conclusion, when the invariant meets the exit condition.',
        },
      },
      { say: 'Same idea, different clothes. Base case, step, conclusion. Programmers did not invent this; they borrowed it from the proofs you studied.' },
      {
        say: 'Now a bug: "while i <= length(list)". Try the proof. The step needs list[i], and on the last pass, with i = length, there is none.',
        board: {
          title: 'The off-by-one bug',
          lines: [
            'while i <= length(list):   ← the bug',
            'Last pass reads list[length], which does not exist.',
            'Some languages crash; others quietly give garbage.',
            'The loop runs length + 1 times, one too many.',
          ],
        },
      },
      { say: 'This is the most common bug in programming: off by one. A reviewer finds it by checking the edges, the empty list and the one-item list.' },
      {
        say: 'Good test cases come from edges. An empty list should give 0. A list with one item gives that item. A list with negatives checks the arithmetic.',
        board: {
          title: 'Test cases for the sum function',
          lines: [
            '[]            → 0         (empty list)',
            '[7]           → 7         (one item)',
            '[3, 5, 2, 8]  → 18',
            '[4, −4]       → 0         (negatives)',
          ],
        },
      },
      { say: 'In a real pull request, write a comment, not a lecture. Say what you found, where, and what to try. Be kind to the person, exact about the code.' },
      {
        check: {
          ask: 'Which review comment is the most useful?',
          replies: [
            'This loop looks wrong to me.',
            'Line 3: "<=" runs once too often; use "<". An empty-list test catches it.',
            'Please rewrite the whole function.',
          ],
          right: 1,
          why: 'It names the line, the cause and the fix, and offers a test. The other two give the author nothing to act on.',
        },
      },
      {
        say: 'Tools you will meet: GitHub pull requests, where reviewers comment line by line, and unit tests that run your cases automatically.',
      },
      {
        say: 'An assertion is a line that stops the program if a claim is false. Writing the invariant as a comment or assertion helps the next reader.',
      },
      { pause: 'Any questions so far? You do not need to program for this class. The reasoning is the thing, so ask about any step that felt like a leap.' },
      {
        solve: {
          title: 'Total so far',
          prompt: 'The list is [3, 5, 2, 8]. Using the invariant, what is total after the loop has finished its third pass, when i = 3?',
          answer: 10,
          hints: [
            'The invariant says total is the sum of the first i items. Here i = 3.',
            '3 + 5 + 2.',
          ],
          solution: 'The first 3 items are 3, 5 and 2. total = 3 + 5 + 2 = 10. After the fourth pass i = 4 and total = 18.',
        },
      },
      {
        solve: {
          title: 'Count the passes',
          prompt: 'A loop starts with i = 0 and runs "while i <= n", adding 1 to i each pass. How many times does the loop body run when n = 10?',
          answer: 11,
          hints: [
            'i takes the values 0, 1, 2, … and stops only when i is greater than 10.',
            'Count the values 0 through 10.',
          ],
          solution: 'i takes the values 0, 1, …, 10, which is 11 values. The loop runs 11 times, one more than the "<" version, which would run 10.',
          after: 'That one extra pass is the off-by-one error in numbers.',
        },
      },
      {
        explain: {
          ask: 'Explain how a loop invariant is like a proof by induction.',
          look: ['base', 'step', 'start', 'pass', 'true'],
          model: 'The invariant holds before the first pass, like a base case. If it holds before a pass, it holds after, like the inductive step. When the loop ends, the invariant gives the result.',
        },
      },
    ],
    recap: [
      'A loop invariant is a statement true before the loop and after every pass. It is induction applied to code.',
      'Prove three things: it holds at the start, one pass keeps it true, and at exit it gives the result you want.',
      'Off-by-one errors, such as "<=" for "<", are the commonest bugs. Test the empty list, the one-item list and a normal case.',
      'A good review comment names the line, the cause and a fix, and suggests a test that would have caught it.',
    ],
    words: [
      { term: 'loop invariant', means: 'a statement that is true before a loop starts and stays true after every pass' },
      { term: 'off-by-one error', means: 'a loop or count that runs one time too many or too few' },
      { term: 'pull request', means: 'a proposed change to code that teammates review and comment on before it is merged' },
      { term: 'unit test', means: 'a small automatic check that a piece of code gives the expected answer for a chosen input' },
      { term: 'assertion', means: 'a line in a program that stops it if a stated claim turns out to be false' },
    ],
    homework: {
      deed: 'Review a small function: write its invariant, edge-case tests and one comment',
      how: '1) Take the sum loop from this lesson, or a short loop of your own. 2) Write its invariant in one sentence and check the three things: start, one pass, exit. 3) Write five test cases, with an empty list and a one-item list among them. 4) Run them by hand, or in any language or spreadsheet you know. 5) Write one review comment of the kind that names the line, the cause and a fix.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math302-13',
    title: 'Project: plan a round-robin schedule for your own group',
    minutes: 13,
    goals: [
      'Define a round-robin schedule and count its games, rounds and byes',
      'Model it as a graph and say which claims your schedule must satisfy',
      'Write a one-page plan for a real group you belong to',
    ],
    steps: [
      {
        say: "Welcome to your project. In four lessons you will build, check and share a schedule for a real group: a tennis circle, a game night, a study club.",
        board: {
          title: 'Project: A Round-Robin Schedule',
          lines: [
            '13  Plan it',
            '14  Build it',
            '15  Check it and prove it',
            '16  Finish it and show it',
          ],
        },
      },
      { say: 'A round-robin is a tournament where everyone plays everyone exactly once. Clubs run them all the time, and doing it by hand goes wrong fast.' },
      {
        say: 'This project uses everything from the class: counting, graphs, a proof, and a spreadsheet check. And at the end you will own something real to show.',
      },
      {
        say: 'Start with the counting. With n players, each pair plays once. A game is a pair of players, so the number of games is "n choose 2".',
        board: {
          title: 'How many games?',
          lines: [
            'Games = C(n, 2) = n(n − 1) / 2',
            'n = 8 players: 8 × 7 / 2 = 28 games',
            'Each player plays n − 1 games: 7 each',
            'Check: 8 × 7 = 56 = 2 × 28 (handshake lemma)',
          ],
        },
      },
      {
        say: 'Now rounds. In a round, each player plays at most one game. With an even number of players, everyone can play at once, so a round holds n / 2 games.',
        board: {
          title: 'How many rounds?',
          lines: [
            'Even n: each round has n / 2 games',
            'Each player needs n − 1 games, one a round',
            'So at least n − 1 rounds. n = 8: 7 rounds',
            '7 rounds × 4 games = 28 games.  It fits.',
          ],
        },
      },
      {
        check: {
          ask: 'A study club has 6 members and plays a round-robin of one game each pair. How many games and how many rounds (at least)?',
          replies: [
            '12 games, 6 rounds',
            '15 games, 5 rounds',
            '30 games, 5 rounds',
            '15 games, 3 rounds',
          ],
          right: 1,
          why: 'C(6, 2) = 15 games. Each player plays 5 games, one per round, so at least 5 rounds, with 3 games in each. 5 × 3 = 15.',
        },
      },
      {
        say: 'What if the number of players is odd? Then someone must sit out each round. We add a pretend player called a bye, and whoever plays the bye rests.',
      },
      {
        say: 'With 7 players you add a bye and have 8, so 7 rounds of 4 pairings, and each real player sits out exactly once. With 5 players, there are 5 rounds.',
        board: {
          title: 'Odd numbers of players',
          lines: [
            'Add a "bye" to make the count even',
            '5 players + bye = 6: 5 rounds, 3 pairings each',
            'Each round, the player paired with the bye rests',
            'Real games: C(5, 2) = 10',
          ],
        },
      },
      {
        say: 'Now the model. Draw each player as a dot and join every pair by a line. That is the complete graph. A round is a set of lines that share no dot.',
      },
      {
        check: {
          ask: 'In the graph model, what is one round with no one playing twice?',
          replies: [
            'A set of edges with no vertex in common',
            'A path through every vertex',
            'A vertex of degree n − 1',
          ],
          right: 0,
          why: 'Each edge is a game. A round has no player in two games, so its edges share no vertex. The whole schedule splits all edges into such sets.',
        },
      },
      {
        say: 'Now real life. Ask your group: how many players, how many courts or tables, how long a game takes, and which days work. These are your requirements.',
        board: {
          title: 'Requirements to collect',
          lines: [
            'Players: n, and their names',
            'Courts or tables at the same time: k',
            'Length of a game, and the dates available',
            'Rules: one game each pair? A rest rule?',
          ],
        },
      },
      {
        say: 'Courts limit a round. With 8 players and 2 courts, a round of 4 games needs 2 time slots, since 4 games divided by 2 courts is 2.',
      },
      {
        say: 'Finally, write the claims your schedule must satisfy. You will check and prove them later. Writing them now keeps you honest.',
        board: {
          title: 'Claims for my schedule',
          lines: [
            '1. Every pair plays exactly once.',
            '2. No player plays two games in one round.',
            '3. Total games = n(n − 1)/2.',
            '4. Rounds = n − 1 (n even) or n (n odd, with byes).',
          ],
        },
      },
      { say: 'Be fair and kind. Ask people before you list them, and keep to what the group needs: names, dates and results, no more personal details.' },
      { pause: 'Any questions so far? Pick your group now, even if it is a small one. A real group makes the rest of the project real.' },
      {
        solve: {
          title: 'Games for ten',
          prompt: 'A tennis circle has 10 players, and each pair plays once. How many games are in the round-robin?',
          answer: 45,
          unit: 'games',
          hints: [
            'It is the number of pairs: C(10, 2).',
            '10 × 9 / 2.',
          ],
          solution: 'C(10, 2) = 10 × 9 / 2 = 45 games. Check: each player plays 9, and 10 × 9 = 90 = 2 × 45.',
        },
      },
      {
        solve: {
          title: 'Rounds for seven',
          prompt: 'A group of 7 players plays a round-robin with a bye, so one player rests each round. How many rounds are needed?',
          answer: 7,
          unit: 'rounds',
          hints: [
            'Add a bye, making 8 in all. Each player meets 7 others, one per round.',
            'With 8 including the bye, there are 8 − 1 rounds.',
          ],
          solution: 'With the bye there are 8 in all, so 8 − 1 = 7 rounds. Each real player plays 6 games and rests once, and 7 rounds × 3 games = 21 = C(7, 2).',
        },
      },
      {
        note: {
          prompt: 'Describe your group in three lines: who is in it, how many courts or tables you have, and what you want from a schedule.',
          example: 'Eight friends in our tennis circle, two courts, Saturday mornings. We want everyone to play everyone once and nobody to wait long.',
        },
      },
    ],
    recap: [
      'A round-robin has C(n, 2) = n(n − 1)/2 games, and each player plays n − 1 of them.',
      'With n even there are at least n − 1 rounds of n/2 games. With n odd, add a bye: n rounds, each player resting once.',
      'The model is the complete graph. A round is a set of edges with no vertex in common.',
      'Write your requirements and the claims to check before you build anything.',
    ],
    words: [
      { term: 'round-robin', means: 'a tournament in which every player plays every other player once' },
      { term: 'round', means: 'a set of games in which each player plays at most once' },
      { term: 'bye', means: 'a pretend player added when the count is odd; whoever is paired with it rests that round' },
      { term: 'complete graph', means: 'a graph with an edge joining every pair of vertices' },
      { term: 'requirements', means: 'the facts and limits a plan must meet, gathered from the people it is for' },
    ],
    homework: {
      deed: 'Write a one-page plan for a round-robin for a real group of yours',
      how: '1) Choose a real group (friends, a club, a class study group; 4 to 10 people). 2) Ask them: the number of players, courts or tables, game length, available dates. 3) On one page, write n, the number of games C(n, 2), the number of rounds, and the byes if n is odd. 4) Write the four claims from the board in your own words. Keep this plan: you will build from it next lesson.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math302-14',
    title: 'Project: build the schedule with the circle method',
    minutes: 14,
    goals: [
      'Use the rule "player i meets (2r − i) mod m in round r" to build a schedule',
      'Set it up in a spreadsheet with one formula, with names and dates',
      'Handle an odd number of players with a bye',
    ],
    steps: [
      {
        say: "Today you build. The circle method is a standard way to schedule a round-robin, and with a little modular arithmetic it is one short formula.",
        board: {
          title: 'The Circle Method',
          lines: [
            'Number players 0, 1, …, m − 1; add one extra, Z',
            'Round r: Z plays player r',
            'Player i plays player (2r − i) mod m',
            'Rounds r = 0, 1, …, m − 1',
          ],
        },
      },
      {
        say: 'First, the numbers. If n is even, let m = n − 1, and one real player is Z. If n is odd, let m = n, and Z is the bye. Either way m is odd.',
      },
      {
        say: '"mod m" means the remainder after dividing by m, so numbers wrap around like a clock. For m = 5, the number −2 wraps to 3, and 7 wraps to 2.',
        board: {
          title: 'Clock arithmetic, m = 5',
          lines: [
            '7 mod 5 = 2        (7 = 5 + 2)',
            '−2 mod 5 = 3       (−2 + 5 = 3)',
            '(2r − i) mod 5, with r = 1 and i = 4: (2 − 4) = −2 → 3',
            'Players 0–4 sit on a circle of m = 5 places.',
          ],
        },
      },
      {
        say: 'Here is the full schedule for six players, m = 5. In each round, Z plays player r, and the other four players pair up by the formula.',
        board: {
          title: 'Six players (m = 5, Z is the sixth)',
          lines: [
            'Round 0:  Z-0   1-4   2-3',
            'Round 1:  Z-1   0-2   3-4',
            'Round 2:  Z-2   0-4   1-3',
            'Round 3:  Z-3   0-1   2-4',
            'Round 4:  Z-4   0-3   1-2',
          ],
        },
      },
      { say: 'Each round pairs up everyone: Z with one player, and the other m − 1 players, an even number, in pairs. That is why the rule needs no leftovers.' },
      { say: 'Check one by hand. Round 3, player 2: (2 × 3 − 2) = 4, and 4 mod 5 = 4. So player 2 meets player 4, and the table says 2-4. It matches.' },
      {
        check: {
          ask: 'For four players, m = 3. In round 1, whom does player 0 meet? Use (2r − i) mod m.',
          replies: ['Player 1', 'Player 2', 'Z', 'Player 0'],
          right: 1,
          why: '(2 × 1 − 0) mod 3 = 2. Player 0 meets player 2. Z meets player 1 in round 1, and the rest must pair up, so 0-2 is right.',
        },
      },
      {
        check: {
          ask: 'In the six-player table above, how many games are in each round?',
          replies: ['2', '5', '3'],
          right: 2,
          why: 'Six players pair off into 3 games a round: Z with one player, and two games among the other four. Five rounds of 3 games make the 15 games C(6, 2).',
        },
      },
      {
        lab: {
          title: 'Four players at the proof board',
          at: 1,
          intro: "Come over to the proof board. We will build the four-player schedule by hand before trusting any spreadsheet.",
          steps: [
            { do: 'Set m = 3 and write the rounds 0, 1, 2', see: 'Four players means m = 3, with players 0, 1, 2 and Z. There are 3 rounds, and each holds 2 games.' },
            { do: 'Round 0: pair Z with 0', see: 'Z plays 0. The others, 1 and 2, must play each other: (0 − 1) mod 3 = 2. So round 0 is Z-0 and 1-2.' },
            {
              do: 'Round 1: pair Z with 1',
              ask: 'Who do players 0 and 2 meet in round 1?',
              replies: ['Each other', 'Z', 'Player 1'],
              right: 0,
              why: 'Z meets 1. Player 0 meets (2 − 0) mod 3 = 2, so 0 and 2 play each other. The other options would put a player in two games.',
            },
            { do: 'Round 2: pair Z with 2', see: 'Z plays 2, and 0 meets (4 − 0) mod 3 = 1, so 0 and 1 play. All six pairs have appeared: Z-0, Z-1, Z-2, 1-2, 0-2, 0-1.' },
          ],
          record: 'In your own words: how did you know the schedule had every pair, with none repeated?',
          after: 'Six pairs in three rounds, each pair once. In the next lesson you will prove the same thing for every size.',
        },
      },
      {
        say: 'Now the spreadsheet. Put the rounds across the top and the players down the side. One formula gives each player\'s partner. Copy it across and down.',
        board: {
          title: 'In Google Sheets or Excel',
          lines: [
            'Rounds r in B1, C1, …  Players i in A2, A3, …  m in H1',
            'B2: =IF($A2=B$1, "Z", MOD(2*B$1 - $A2, $H$1))',
            'The $ signs let you copy it across and down.',
            'Z\'s partner is r: that player\'s cell reads Z.',
          ],
        },
      },
      { say: 'In a spreadsheet, MOD gives a non-negative answer when m is positive, so negatives wrap as we want. Test one cell against your hand work.' },
      {
        say: 'Add names last. A lookup turns each number into a person. A table of names in a side column, plus INDEX, is enough.',
        board: {
          title: 'Names and dates',
          lines: [
            'Names in K2, K3, …, numbered 0 to m − 1; Z in K1',
            'In a second grid: =IF(B2="Z", $K$1, INDEX($K$2:$K$40, B2 + 1))',
            'Put a date above each round',
            'A cell reading Z is a bye, or Z\'s real game.',
          ],
        },
      },
      {
        say: 'With an odd number of players, Z is the bye, and whoever meets Z that round rests. With an even number, Z is a real player and plays normally.',
      },
      { say: 'Why does one formula work for every cell? Because every round uses the same rule, shifted by r. That sameness is what makes the proof possible next.' },
      { say: 'Three slips to avoid: numbering from 1 instead of 0, using the wrong m, and forgetting that the player r is the one who meets Z.' },
      { pause: 'Any questions so far? If the mod arithmetic is still strange, work round 1 for five players with me on the board.' },
      {
        solve: {
          title: 'Eight players, round 2',
          prompt: 'Eight players mean m = 7. In round 2, whom does player 6 meet? Use (2r − i) mod 7. Give the player number.',
          answer: 5,
          hints: [
            '2r − i = 4 − 6 = −2.',
            'Add 7 to bring −2 into the range 0 to 6.',
          ],
          solution: '(2 × 2 − 6) = −2, and −2 mod 7 = 5. Player 6 meets player 5. Check the other way: (4 − 5) = −1, which is 6 mod 7. They match.',
        },
      },
      {
        solve: {
          title: 'Ten players, round 4',
          prompt: 'Ten players mean m = 9. In round 4, whom does player 2 meet? Use (2r − i) mod 9. Give the player number.',
          answer: 6,
          hints: [
            '2r − i = 8 − 2.',
            '6 is already between 0 and 8.',
          ],
          solution: '(2 × 4 − 2) = 6, and 6 mod 9 = 6. Player 2 meets player 6. Check: (8 − 6) = 2, so player 6 meets player 2 as well.',
        },
      },
      {
        note: {
          prompt: 'Write the circle-method rule in your own words, as you would explain it to a friend running the group with you.',
          example: 'Number the players 0 up to m − 1 and add Z. In round r, Z plays player r, and everyone else i plays 2r − i, wrapped around the circle.',
        },
      },
    ],
    recap: [
      'Number players 0 to m − 1 and add Z. In round r, Z plays r, and player i plays (2r − i) mod m.',
      'With an even number of players, m = n − 1 and one real player is Z. With an odd number, m = n and Z is the bye.',
      'In a spreadsheet one formula fills the grid: =IF(i=r, "Z", MOD(2*r - i, m)). Add names with INDEX and put a date over each round.',
      'Check a few cells by hand before trusting the whole table.',
    ],
    words: [
      { term: 'circle method', means: 'a standard way to build a round-robin by rotating players around a circle' },
      { term: 'mod', means: 'the remainder after division; numbers wrap around, so −2 mod 5 is 3' },
      { term: 'modular arithmetic', means: 'arithmetic in which numbers wrap around after reaching m' },
      { term: 'INDEX', means: 'a spreadsheet function that fetches the item in a given position of a list' },
      { term: 'schedule grid', means: 'a table with players down the side and rounds across the top, each cell naming an opponent' },
    ],
    homework: {
      deed: 'Build your group\'s schedule in a spreadsheet with the circle method',
      how: '1) Open Google Sheets or Excel. Use your plan from last lesson: set n, and find m and Z. 2) Make a grid: rounds across, players 0 to m − 1 down. 3) Fill it with =IF($A2=B$1, "Z", MOD(2*B$1 - $A2, $H$1)), with m in H1 and the first player in A2. 4) Add your players\' names with INDEX and a date over each round. 5) Check three cells by hand. Save the sheet and a screenshot.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math302-15',
    title: 'Project: check it, prove it, and improve it',
    minutes: 14,
    goals: [
      'Check a schedule with spreadsheet counts: every pair once, every player once a round',
      'Prove that the circle method works for every size, and count the games with the handshake lemma',
      'Find and fix a flaw, and make one fairness improvement',
    ],
    steps: [
      {
        say: "A schedule that looks right may not be. Today you check yours two ways: with a spreadsheet test, and with a proof that works for any group size.",
        board: {
          title: 'Check It, Then Prove It',
          lines: [
            'Check 1: every pair appears exactly once',
            'Check 2: every player appears once a round',
            'Proof: it works for every m, not just yours',
            'Improve: fairness and rest',
          ],
        },
      },
      {
        say: 'Check one. List every pair, C(n, 2) rows. Beside each, count how often the second player is in the row of the first player. Each count must be 1.',
      },
      {
        say: 'In a spreadsheet, COUNTIF does the counting. A count of 0 is a missing game and 2 is a repeat. Both bugs show up in seconds.',
        board: {
          title: 'Spreadsheet checks',
          lines: [
            'Pair table: one row per pair {a, b}',
            'COUNTIFS(rows with a, partner = b) → must be 1',
            'Round check: in column r, each j except r appears once',
            'Rows in the pair table = C(n, 2)',
          ],
        },
      },
      {
        say: 'Check two. In the column for round r, every number except r appears once, and the cell of player r reads Z. COUNTIF shows it.',
      },
      {
        say: 'Checking proves your schedule is right. It does not prove the method is right for every group. That needs a proof. Take m odd, as the method sets it.',
        board: {
          title: 'Claim A: nobody plays twice in a round',
          lines: [
            'In round r, i plays j = 2r − i (mod m).',
            'j = i only if 2i = 2r, i.e. i = r (m odd). That is Z\'s player.',
            'j = r only if i = r. So no clash with Z\'s game.',
            'Also i plays j means j plays i: 2r − j = i.',
          ],
        },
      },
      {
        say: 'That shows the rule never pairs a player with himself or with Z\'s player, and it is mutual. So each round is a clean set of games.',
      },
      {
        say: 'Claim B: every pair {i, j} meets in one round. That round needs 2r ≡ i + j (mod m). With m odd, 2 has an inverse, so there is exactly one r.',
        board: {
          title: 'Claim B: every pair meets exactly once',
          lines: [
            'Need r with 2r ≡ i + j (mod m).',
            'm odd: (m + 1)/2 inverts 2, since 2·(m + 1)/2 = m + 1 ≡ 1.',
            'r ≡ (m + 1)/2 · (i + j) (mod m): exactly one round.',
            'Pairs {Z, i} meet in round i only. ∎',
          ],
        },
      },
      { say: 'Test with numbers. For m = 7 and the pair {2, 4}, r = 4 × 6 = 24, and 24 mod 7 = 3. In round 3, player 2 meets (6 − 2) = 4. It works.' },
      {
        check: {
          ask: 'Why does the proof of Claim B need m to be odd?',
          replies: [
            'So that 2 has an inverse mod m and r is unique',
            'So that Z exists',
            'So that there are fewer rounds',
          ],
          right: 0,
          why: 'Dividing by 2 mod m works only when m is odd. If m were even, 2r ≡ i + j could have zero or two solutions. The setup of m = n − 1 or n keeps it odd.',
        },
      },
      {
        say: 'Now the count claim. Each player plays n − 1 games, so adding every player\'s games gives n(n − 1). Every game was counted twice, once for each player.',
        board: {
          title: 'Claim C: total games',
          lines: [
            'Each of n players plays n − 1 games.',
            'Sum of games over players = n(n − 1).',
            'Each game has two players, so sum = 2 × games.',
            'Games = n(n − 1) / 2.  ∎  (handshake lemma)',
          ],
        },
      },
      {
        check: {
          ask: 'A 6-player schedule shows 16 games in the sheet. What does the proof say?',
          replies: [
            'It is right, close enough to 15',
            'It has a bug, because it should have 15 games',
            'It needs 2 more byes',
          ],
          right: 1,
          why: 'C(6, 2) = 15, by Claim C. A count of 16 means a pair repeats. Use the COUNTIF test to find the pair that appears twice.',
        },
      },
      {
        say: 'When a check fails, do not guess. Find the pair with a count of 2 or 0, find its round, then trace the formula for that cell. Usually it is one cell.',
      },
      {
        say: 'Then improve. A correct schedule can still be unfair. Look for players who wait too long or always get the first court, and fix one thing.',
      },
      { say: 'Write down every change you make, with a date: "fixed round 3, court order". A short change log is how real teams keep a schedule trustworthy.' },
      { pause: 'Any questions so far? The proof is the hardest part of the project. If the inverse step lost you, we can redo it with m = 5.' },
      {
        solve: {
          title: 'Which round?',
          prompt: 'With m = 7, in which round (0 to 6) do players 2 and 4 meet? Use r ≡ 4 × (i + j) mod 7.',
          answer: 3,
          unit: 'round',
          hints: [
            'i + j = 6, so r = 4 × 6.',
            '24 mod 7 = 3.',
          ],
          solution: '4 × 6 = 24, and 24 mod 7 = 3. In round 3, 2r − i = 6 − 2 = 4, so player 2 meets player 4. The check agrees.',
        },
      },
      {
        solve: {
          title: 'A bigger group',
          prompt: 'With m = 9 (ten players), in which round (0 to 8) do players 5 and 8 meet? Use r ≡ 5 × (i + j) mod 9, since 5 is the inverse of 2 mod 9.',
          answer: 2,
          unit: 'round',
          hints: [
            'i + j = 13, so r = 5 × 13 = 65.',
            '65 mod 9: 9 × 7 = 63, so the remainder is 2.',
          ],
          solution: '5 × 13 = 65, and 65 mod 9 = 2. In round 2, 2r − i = 4 − 5 = −1, which is 8 mod 9. Player 5 meets player 8.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between checking your schedule and proving the method works. Why do both?',
          look: ['check', 'prove', 'every', 'my', 'size'],
          model: 'Checking shows that my own schedule has every pair once. The proof shows that the method works for any group size, so I can reuse it. The check catches my typing mistakes, which a proof cannot.',
        },
      },
    ],
    recap: [
      'Check with COUNTIF: every pair appears exactly once, and every player appears exactly once in each round.',
      'Claim A: the partner rule is mutual and never pairs a player with himself or with the player who meets Z.',
      'Claim B: with m odd, each pair meets in exactly one round, because 2r ≡ i + j has one solution. Claim C: games = n(n − 1)/2.',
      'When a check fails, find the one pair with count 0 or 2, trace its round, and fix that cell. Then make one fairness improvement.',
    ],
    words: [
      { term: 'COUNTIF', means: 'a spreadsheet function that counts how many cells match a condition' },
      { term: 'modular inverse', means: 'a number that undoes multiplication mod m; (m + 1)/2 undoes multiplying by 2 when m is odd' },
      { term: 'verification', means: 'checking that a particular result is correct' },
      { term: 'fairness check', means: 'looking for unequal waiting, courts or rest among the players' },
    ],
    homework: {
      deed: 'Check your schedule with COUNTIF, write the proof, and fix one thing',
      how: '1) In your spreadsheet, list every pair of players and use COUNTIF to confirm each pair appears exactly once. 2) Check that every player appears once per round. 3) Write 5 to 8 sentences, in your own words, explaining why the games total n(n − 1)/2 and why each pair meets once. 4) Make one improvement (fairer court order, a rest rule) and note what you changed. Keep the sheet and your writing.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math302-16',
    title: 'Project: finish it, share it, and put it to work',
    minutes: 13,
    goals: [
      'Package a one-page schedule and a short "why it works" note for your group',
      'Describe the project truthfully on a résumé, in a portfolio and in an interview',
      'Name what to learn next',
    ],
    steps: [
      {
        say: "Last lesson, last step. Finishing means someone else can use your work without you. That is the difference between a draft and a deliverable.",
        board: {
          title: 'Finish It and Show It',
          lines: [
            'One page the group can use',
            'A short note on why it works',
            'Send it, and ask for feedback',
            'Say it on a résumé and in an interview',
          ],
        },
      },
      {
        say: 'The group does not want a proof. They want to know: when do I play, who, and where? Put the schedule first, in a clean table.',
        board: {
          title: 'The one-page schedule',
          lines: [
            'Title, group name, dates, version and date',
            'Table: each round, its date, the games, the court',
            'How results are reported, and to whom',
            'Rules: byes, rest, what happens if someone drops out',
          ],
        },
      },
      {
        say: 'Add a short "why it works" note underneath, or on the back. Three or four sentences from your proof: everyone meets once, nobody plays twice a round.',
      },
      {
        say: 'Name your files clearly, with a version and date. Keep the spreadsheet as the source and send a PDF or screenshot that people can read on a phone.',
      },
      {
        check: {
          ask: 'Which belongs at the top of the page you send the group?',
          replies: [
            'The proof that the circle method is correct',
            'The schedule table with dates and courts',
            'The formula used to build the grid',
          ],
          right: 1,
          why: 'The group needs when, who and where first. Keep the proof and the formula in the note or the spreadsheet for anyone who is curious.',
        },
      },
      {
        say: 'Now send it to a real person in your group, and ask a real question: "Does anything here look wrong or unfair to you?" Then read the answer carefully.',
      },
      {
        say: 'If they find a problem, you have a gift. Fix it, note the change in a version line, and re-check the two counts. That is how professionals work.',
      },
      {
        say: 'Next, name the project on a résumé. Use a plain action, what you made, and numbers that are true. Do not oversell. Reviewers notice.',
        board: {
          title: 'Résumé line, honest and specific',
          lines: [
            'Designed and verified a round-robin schedule for 8 players',
            '(28 games, 7 rounds) using the circle method.',
            'Checked every pairing in a spreadsheet and wrote a proof',
            'that each pair meets once.',
          ],
        },
      },
      {
        say: 'A portfolio page is simpler. A title, two sentences on the problem, the one-page schedule, and a link to the sheet or a short write-up of the proof.',
      },
      {
        say: 'Honesty point: the circle method is a standard, well-known way to schedule a round-robin. You applied, checked and proved it; say exactly that.',
      },
      {
        say: 'For an interview, tell it as a story in four parts: the problem, what you did, how you checked it, and what you learned. Keep it under a minute.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Problem: my group needed a fair schedule for 8 players',
            'Action: I counted, built a grid with a formula',
            'Check: I tested every pair and proved the method',
            'Result: 28 games in 7 rounds, every pair once',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the most honest and useful?',
          replies: [
            'Invented a new scheduling algorithm',
            'Expert in discrete mathematics',
            'Designed and checked an 8-player round-robin: 28 games, 7 rounds, every pair verified',
          ],
          right: 2,
          why: 'It says what you made, with numbers a reader can verify. The first claims something untrue, and the second is vague and unproven.',
        },
      },
      {
        say: 'What next? Probability (MATH 303) uses your counting daily. Algorithms use your graphs. Number theory uses your modular arithmetic.',
      },
      { say: 'Keep the spreadsheet. Next season, change n, m and the names, and you have a new schedule in ten minutes, with the proof already done.' },
      { pause: 'Any questions before the test? This is the last time we are together on this material, and I would rather hear them now than after.' },
      {
        solve: {
          title: 'Courts and time slots',
          prompt: 'A club has 12 players and 3 courts. Each round has 6 games, and a court plays one game at a time. How many time slots does one round need?',
          answer: 2,
          unit: 'time slots',
          hints: [
            'Games per round: 12 / 2 = 6.',
            'Three courts play 3 games in one slot. 6 / 3.',
          ],
          solution: 'Each round has 12 / 2 = 6 games. Three courts handle 3 games per slot, so a round needs 6 / 3 = 2 time slots.',
        },
      },
      {
        explain: {
          ask: 'Tell your project to an interviewer in three or four sentences: the problem, what you did, how you checked it, and the result.',
          look: ['problem', 'schedule', 'checked', 'proved', 'result'],
          model: 'My group needed a fair schedule for eight players. I counted the games, built the grid with the circle method in a spreadsheet, and checked every pair. I also proved the method works for any size. The result was 28 games in 7 rounds.',
        },
      },
    ],
    recap: [
      'A finished project is usable without you: a clean one-page schedule first, and a short "why it works" note after it.',
      'Send it to a real person, ask what looks wrong, fix it, and keep a version line.',
      'On a résumé, name what you made with numbers that are true. Say you applied a standard method; do not claim to have invented it.',
      'Tell it as a 60-second story: problem, action, check, result. Next, learn probability, algorithms and number theory.',
    ],
    words: [
      { term: 'deliverable', means: 'a finished piece of work handed to someone who will use it' },
      { term: 'version line', means: 'a short note on a document saying its version, date and what changed' },
      { term: 'portfolio', means: 'a small collection of finished work shown to employers or schools' },
      { term: 'résumé bullet', means: 'one line that names an action, what you made and a true number' },
    ],
    homework: {
      deed: 'Finish the schedule, send it to your group and write your résumé line',
      how: '1) Make the one-page schedule (table, dates, courts, how to report results) and a 3 to 4 sentence "why it works" note. 2) Save it as a PDF with a version and date in the name. 3) With their OK on using names, send it to at least one real person in the group and ask what looks wrong or unfair. 4) Fix anything they find. 5) Write one honest résumé line and a 4-sentence interview story. Keep both with the project.',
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
  {
    ask: 'What is the negation of "Every player on the team arrived on time"?',
    replies: [
      'No player on the team arrived on time',
      'At least one player on the team did not arrive on time',
      'Every player on the team arrived late',
      'Some player arrived on time',
    ],
    right: 1,
    why: 'One late player is enough to make "every player was on time" false. "No player on time" and "every player late" both claim much more than that.',
  },
  {
    ask: 'Over the integers, which statement is true?',
    replies: [
      'For every x there exists y with x + y = 0',
      'There exists y such that for every x, x + y = 0',
      'For every x, x + x = 0',
      'There exists x such that for every y, x + y = 0',
    ],
    right: 0,
    why: 'Take y = −x, which may depend on x. No single number y makes x + y = 0 for every x, so the swapped order is false.',
  },
  {
    ask: 'The claim "2^n > n²" is true for n = 1 and for n ≥ 5. Why can an induction proof not start at n = 1 and cover every n ≥ 1?',
    replies: [
      'Induction never works for inequalities',
      'The base case n = 1 is false',
      'The step needs n to be even',
      'The claim is false for n = 2, 3 and 4, so no correct proof can cover them',
    ],
    right: 3,
    why: 'n = 2 gives 4 against 4, which is not greater. A claim that fails somewhere cannot be proved there. The proof must start at n = 5.',
  },
  {
    ask: 'In an induction proof that n³ − n is divisible by 3, what is (k + 1)³ − (k + 1) in terms of k³ − k?',
    replies: [
      '(k³ − k) + 1',
      '(k³ − k) + 3k',
      '(k³ − k) + 3k² + 3k',
      '3(k³ − k)',
    ],
    right: 2,
    why: '(k + 1)³ = k³ + 3k² + 3k + 1, so subtracting k + 1 leaves (k³ − k) + 3k² + 3k. The added part is divisible by 3, and the hypothesis covers k³ − k.',
  },
  {
    ask: 'A club has 7 men and 3 women. How many committees of 3 contain at least one woman?',
    replies: [
      '35',
      '120',
      '95',
      '85',
    ],
    right: 3,
    why: 'All committees: C(10, 3) = 120. Committees of men only: C(7, 3) = 35. So 120 − 35 = 85 have at least one woman.',
  },
  {
    ask: 'A lock needs a random 6-digit code, and a thief gets 3 tries. About what are the thief\'s chances of opening it?',
    replies: [
      '3 in 100,000',
      '3 in 1,000,000',
      '1 in 3',
      '3 in 10,000,000',
    ],
    right: 1,
    why: 'There are 10^6 = 1,000,000 codes, and each try can test one. Three tries cover 3 of them, so the chance is 3 in 1,000,000.',
  },
  {
    ask: 'A conflict graph for exams has largest degree 3. What does greedy coloring promise?',
    replies: [
      'It uses at most 4 time slots',
      'It uses exactly 3 time slots',
      'It always uses the fewest possible slots',
      'It uses at most 3 time slots',
    ],
    right: 0,
    why: 'A vertex has at most 3 neighbors, so at most 3 slots are blocked and one of slots 1 to 4 is free. Greedy gives a valid schedule but not always the shortest.',
  },
  {
    ask: 'To prove a loop correct using an invariant, what must you show?',
    replies: [
      'The loop runs fewer than 100 times',
      'The code passes one test',
      'The loop never uses a variable twice',
      'It holds at the start, each pass keeps it true, and at exit it gives the result',
    ],
    right: 3,
    why: 'These are induction\'s three parts: the base case (start), the step (each pass) and the conclusion (exit). One passing test shows only that one input works.',
  },
  {
    ask: 'A round-robin has 12 players, each pair meeting once. How many games are there in all?',
    replies: [
      '132',
      '12',
      '66',
      '144',
    ],
    right: 2,
    why: 'C(12, 2) = 12 × 11 / 2 = 66. The count 132 counts each game twice, once for each player, which the handshake lemma divides out.',
  },
  {
    ask: 'A rule gives a discount if the buyer is a member or the order is over $50, unless the item is on sale. A member buys a sale item. What happens?',
    replies: [
      'A discount, because members always get one',
      'No discount, because "unless on sale" blocks it',
      'A discount, because the order might be over $50',
      'It cannot be decided from the rule',
    ],
    right: 1,
    why: 'The rule is (M or O) and not S. With S true, "not S" is false, so the whole rule is false whatever M and O are. No discount.',
  },
];
