// MATH 303 — Probability. Professor Davit Mkrtchyan, the Tower Room, in the
// Hall of Mathematics & Physics. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'math303-1',
    title: 'Counting, events and conditional probability',
    minutes: 14,
    goals: [
      'Find a probability by counting equally likely outcomes, and with the complement and union rules',
      'Compute a conditional probability, and decide whether two events are independent',
      'Use Bayes\' rule to see why a positive test is often a false alarm',
    ],
    steps: [
      {
        say: "Welcome to Probability. People think chance is guesswork. It is not. Chance has laws as firm as any in physics, and you are about to learn them.",
        board: {
          title: 'Counting, Events and Conditional Probability',
          lines: [
            'Sample spaces, events and counting',
            'The complement and union rules',
            'Conditional probability and independence',
            "Bayes' rule: why a test can mislead",
          ],
        },
      },
      { say: 'All possible outcomes make the sample space, S. An event is any part of it. Roll a die: S = {1,…,6}, and "even" is the event {2, 4, 6}.' },
      {
        say: 'When outcomes are equally likely, a probability is just a count. This is where the counting from Discrete Math pays off.',
        board: {
          title: 'Equally likely outcomes',
          lines: [
            'P(E) = (outcomes in E) / (outcomes in S)',
            'Two dice have 6 × 6 = 36 outcomes.',
            'Sum is 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1)',
            'P(sum = 7) = 6/36 = 1/6',
          ],
        },
      },
      {
        say: 'Three rules carry the weight. Probabilities run from 0 to 1. The complement flips an event. A union subtracts the overlap, as in inclusion-exclusion.',
        board: {
          title: 'The basic rules',
          lines: [
            '0 ≤ P(E) ≤ 1,   P(S) = 1',
            'P(not E) = 1 − P(E)',
            'P(A or B) = P(A) + P(B) − P(A and B)',
            'Heart or face card: 13/52 + 12/52 − 3/52 = 22/52',
          ],
        },
      },
      { say: '"At least one" is a gift. Flip a coin three times. Getting at least one head is awkward to count. Getting no heads is one outcome, TTT, out of eight.' },
      {
        check: {
          ask: 'You roll a fair die 3 times. What is the probability of at least one six?',
          replies: ['1/2', '91/216', '1/6', '125/216'],
          right: 1,
          why: 'No six on all three rolls: (5/6)³ = 125/216. So at least one six is 1 − 125/216 = 91/216, about 42 percent. The 125/216 is the opposite event.',
        },
      },
      {
        say: 'Combinations handle bigger cases. A poker hand is 5 cards from 52, so C(52, 5) = 2,598,960 hands. Five hearts: C(13, 5) = 1,287 of them.',
        board: {
          title: 'Five cards, all hearts',
          lines: [
            'Hands: C(52, 5) = 2,598,960',
            'All hearts: C(13, 5) = 1,287',
            'P = 1,287 / 2,598,960 ≈ 0.0005',
            'About 1 hand in 2,000. Order never mattered.',
          ],
        },
      },
      { say: 'Here is a famous one. In a room of 23 people, the chance that two share a birthday is just over 50 percent. Most people guess it takes far more.' },
      { say: 'The trick is the complement. All different: 365/365 × 364/365 × 363/365 and so on, 23 terms. That is about 0.493, so a shared birthday is about 0.507.' },
      {
        lab: {
          title: 'The 36 outcomes',
          at: 2,
          intro: "Come over to the dice table. One red die, one blue. We are going to lay out every outcome and read the probabilities straight off the grid.",
          steps: [
            { do: 'Lay out the 6 × 6 grid', see: 'Thirty-six squares, red die down the side, blue die across the top. Each square is one outcome and each is equally likely.' },
            {
              do: 'Circle every sum of 10 or more',
              ask: 'What is P(sum ≥ 10)?',
              replies: ['1/6', '1/12', '1/4'],
              right: 0,
              why: 'The sums are 10 in three squares, 11 in two and 12 in one: six squares out of 36, which is 1/6.',
            },
            { do: 'Cover everything except the row where red shows 6', see: 'Only six squares are left: (6,1) through (6,6). Their sums are 7, 8, 9, 10, 11 and 12. The row is now your whole sample space.' },
            {
              do: 'Count sums of 10 or more in that row',
              ask: 'Given that red shows 6, what is P(sum ≥ 10)?',
              replies: ['1/6', '1/2', '1/3'],
              right: 1,
              why: 'Three of the six squares left, (6,4), (6,5) and (6,6), have sum 10 or more. The chance jumped from 1/6 to 1/2. New information shrank the sample space.',
            },
          ],
          record: 'In your own words: why did the probability go up when you covered most of the grid?',
          after: 'What you just did, shrinking the sample space to what you know, is exactly what conditional probability means.',
        },
      },
      {
        say: 'Conditional probability asks: given that B happened, how likely is A? Restrict to the world where B is true, and see what fraction of it has A.',
        board: {
          title: 'Conditional probability',
          lines: [
            'P(A | B) = P(A and B) / P(B)',
            'Two cards, no replacement: P(both aces)',
            'P(first ace) = 4/52. Then P(second ace | first) = 3/51.',
            'Product: (4/52)(3/51) = 12/2652 = 1/221',
          ],
        },
      },
      { say: 'Events are independent when one tells you nothing about the other: P(A and B) = P(A) × P(B). Two coin flips are. Two cards from one deck are not.' },
      {
        check: {
          ask: 'A bag holds 3 red and 2 blue marbles. You draw two without putting the first back. What is P(both red)?',
          replies: ['9/25', '3/10', '2/5', '3/5'],
          right: 1,
          why: 'First red: 3/5. Then 2 red are left among 4: 2/4. Multiply: (3/5)(2/4) = 6/20 = 3/10. The 9/25 is what you get if the marble is put back.',
        },
      },
      { pause: 'Any questions so far? Conditional probability is the idea most people get wrong in real life. Ask while there is time.' },
      {
        say: 'Now the payoff. A disease affects 1 percent of people. A test catches 90 percent of the sick and flags 5 percent of the healthy. You test positive.',
        board: {
          title: "Bayes' rule, with counts",
          lines: [
            'Take 10,000 people: 100 sick, 9,900 healthy.',
            'Sick and positive: 90% of 100 = 90',
            'Healthy but positive: 5% of 9,900 = 495',
            'P(sick | positive) = 90 / (90 + 495) ≈ 15%',
          ],
        },
      },
      { say: 'Fifteen percent, not ninety. The healthy are so many that even a small false-alarm rate buries the real cases. This is the base rate problem.' },
      { say: "In symbols this is Bayes' rule: P(A | B) = P(B | A) × P(A) / P(B). Counting people does the same arithmetic without the formula." },
      {
        solve: {
          title: 'Both hearts',
          prompt: 'Two cards are dealt from a standard 52-card deck, one after the other, without replacement. What is the probability that both are hearts? Give a decimal or a fraction.',
          answer: 0.0588,
          tolerance: 0.0005,
          accept: ['1/17', '5.88'],
          hints: [
            'The first card is a heart with probability 13/52.',
            'Given a heart, 12 hearts remain among 51 cards. Multiply 13/52 by 12/51.',
          ],
          solution: 'P(first heart) = 13/52. P(second heart | first) = 12/51. Multiply: (13 × 12) / (52 × 51) = 156 / 2652 = 1/17, about 0.0588.',
          after: 'Less than 6 percent. Conditional steps multiplied along the way: that is the whole method.',
        },
      },
      {
        solve: {
          title: 'A better test',
          prompt: 'A condition affects 1 percent of people. A test catches 99 percent of those who have it, and wrongly flags 1 percent of those who do not. If you test positive, what is the probability you have it, as a percent?',
          answer: 50,
          unit: 'percent',
          accept: ['0.5', '1/2'],
          hints: [
            'Take 10,000 people: 100 have it, 9,900 do not.',
            'True positives: 99. False positives: 1 percent of 9,900 = 99.',
          ],
          solution: 'Of 10,000 people, 100 are sick and 99 of them test positive. Of 9,900 healthy, 99 are wrongly flagged. Positives: 99 + 99 = 198, and half of them are sick. 99/198 = 50 percent.',
          after: 'A 99 percent accurate test and a coin flip, because the condition is rare. Ask for base rates.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does P(A | B) mean, and why can a positive test still leave you probably healthy?',
          example: 'P(A | B) is the chance of A once I know B happened. If a condition is rare, most positives come from the huge healthy group, so a positive is often a false alarm.',
        },
      },
    ],
    recap: [
      'With equally likely outcomes, P(E) is a count: outcomes in E over outcomes in S. "At least one" is easiest as 1 minus "none".',
      'P(A or B) = P(A) + P(B) − P(A and B). Counting with combinations lets you handle hands of cards.',
      'P(A | B) = P(A and B)/P(B): shrink the sample space to B. Independent events satisfy P(A and B) = P(A)P(B).',
      "Bayes' rule, done with counts, shows that for a rare condition even an accurate test gives many false alarms.",
    ],
    words: [
      { term: 'sample space', means: 'the set of all possible outcomes of a random process' },
      { term: 'event', means: 'a set of outcomes you care about, a part of the sample space' },
      { term: 'complement', means: 'the event that E does not happen; P(not E) = 1 − P(E)' },
      { term: 'conditional probability', means: 'P(A | B), the probability of A given that B has happened' },
      { term: 'independent events', means: 'events where knowing one tells you nothing about the other' },
      { term: 'base rate', means: 'how common something is overall, before any test or new information' },
    ],
    homework: {
      deed: 'Find three probabilities by counting, then check a test result',
      how: 'On paper: (1) P(sum is 8 with two dice) = 5/36; (2) P(two heads in 4 coin flips) = C(4, 2)/16 = 6/16; (3) P(a 5-card hand is all spades) using C(13, 5)/C(52, 5). Then redo the "better test" problem with the condition affecting 2 percent of people, and see how the answer changes.',
      link: 'https://www.khanacademy.org/math/statistics-probability/probability-library',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'math303-2',
    title: 'Random variables and expected value',
    minutes: 13,
    goals: [
      'Describe a discrete random variable by its probability table, and compute its expected value',
      'Compute a variance and a standard deviation, and say what they measure',
      'Use linearity of expectation and the scaling rules for variance',
    ],
    steps: [
      {
        say: "Now we attach a number to each outcome and ask what happens on average over many tries. That number is a random variable.",
        board: {
          title: 'Random Variables and Expected Value',
          lines: [
            'A random variable: a number from chance',
            'Expected value: the long-run average',
            'Variance and standard deviation',
            'Linearity: the best trick in probability',
          ],
        },
      },
      { say: 'A random variable, X, assigns a number to each outcome. The number of heads in two flips. The sum of two dice. Tomorrow\'s rainfall in millimeters.' },
      {
        say: 'A discrete one takes separate values, so we list each with its probability. That list is the probability mass function, and it adds to 1.',
        board: {
          title: 'X = number of heads in 2 flips',
          lines: [
            'x:     0     1     2',
            'P(x): 1/4   1/2   1/4',
            'Outcomes: TT, HT or TH, HH',
            'Probabilities add to 1: 1/4 + 1/2 + 1/4',
          ],
        },
      },
      {
        say: 'The expected value is the long-run average: each value times its probability, added up. It need not be a value X can actually take.',
        board: {
          title: 'Expected value',
          lines: [
            'E[X] = sum of  x · P(x)',
            'Heads in 2 flips: 0(1/4) + 1(1/2) + 2(1/4) = 1',
            'Fair die: (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5',
            'Nobody ever rolls a 3.5. It is the average.',
          ],
        },
      },
      {
        check: {
          ask: 'A ticket costs $2. It pays $100 with probability 1/100, otherwise nothing. What is your expected net gain per ticket?',
          replies: ['−$1', '$0', '$1', '$98'],
          right: 0,
          why: 'Expected winnings: 100 × 1/100 = $1. You paid $2, so the net is $1 − $2 = −$1. On average you lose a dollar a ticket, even though some people win big.',
        },
      },
      {
        say: 'Roulette makes it vivid. An American wheel has 38 pockets. A $1 bet on one number pays $35 profit on a hit and loses the $1 otherwise.',
      },
      { say: 'E = 35(1/38) − 1(37/38) = −2/38, about −5.3 cents per dollar. That is the house edge. It is arithmetic, and it never takes a day off.' },
      { say: 'Why can the house count on it? Lesson four shows exactly why. For now, notice that the edge is small and the game still loses for you.' },
      {
        say: 'Now the best trick in probability. Expectation is linear: the expected value of a sum is the sum of the expected values, with no independence needed.',
        board: {
          title: 'Linearity of expectation',
          lines: [
            'E[X + Y] = E[X] + E[Y]     always',
            'E[aX + b] = a·E[X] + b',
            'Two dice: E[sum] = 3.5 + 3.5 = 7',
            'No table of 36 outcomes required.',
          ],
        },
      },
      {
        check: {
          ask: 'X and Y each have mean 4, but they are strongly dependent. What is E[2X + Y]?',
          replies: ['8', '12', '16', 'It cannot be known without independence'],
          right: 1,
          why: 'Linearity needs no independence: E[2X + Y] = 2·4 + 4 = 12. Independence is needed for variances, not for means.',
        },
      },
      { say: 'Averages hide spread. A sure $10 and a coin flip for $0 or $20 both average $10, and feel nothing alike. We measure spread with the variance.' },
      {
        say: 'Variance is the average squared distance from the mean. The standard deviation is its square root, back in the original units.',
        board: {
          title: 'Variance',
          lines: [
            'Var(X) = E[(X − μ)²] = E[X²] − (E[X])²',
            'SD = √Var',
            'Fair die: E[X²] = 91/6, so Var = 91/6 − 49/4 = 35/12',
            'Var ≈ 2.92 and SD ≈ 1.71',
          ],
        },
      },
      {
        say: 'Two scaling rules. Shifting by a constant does not change spread. Multiplying by a does, and by the square of a. Independent variances add.',
        board: {
          title: 'Variance rules',
          lines: [
            'Var(aX + b) = a² · Var(X)',
            'SD(aX + b) = |a| · SD(X)',
            'Independent: Var(X + Y) = Var(X) + Var(Y)',
            'Standard deviations do NOT add; variances do.',
          ],
        },
      },
      { pause: 'Any questions so far? The squared in the variance rule trips people up. Say it back to me if you like.' },
      {
        lab: {
          title: 'A game at the dice table',
          at: 2,
          intro: "Come over to the dice table. A game: you pay $1 each time you roll one die. If it shows a six, you get $5 back. Let's find out what the game is worth.",
          steps: [
            { do: 'List the net payoff of each face', see: 'A six: you get $5 and paid $1, net +$4. Each of the other five faces: you get nothing and paid $1, net −$1.' },
            {
              do: 'Weight each payoff by its probability',
              ask: 'What is the expected net gain per roll?',
              replies: ['−1/6, about −$0.17', '$0', '+1/6, about +$0.17'],
              right: 0,
              why: 'E = 4(1/6) + (−1)(5/6) = 4/6 − 5/6 = −1/6, about −17 cents. The game looks generous, since a six returns five times your dollar, but a fair return would be $6.',
            },
            { do: 'Play 600 rolls on the table', see: 'About 100 sixes, worth +$400, and about 500 others, worth −$500. You are down roughly $100. That is 600 × 1/6, as the expected value said.' },
            { do: 'Raise the payout to $6 and replay', see: 'Now E = 5(1/6) − 1(5/6) = 0. A fair game: over 600 rolls you end near zero, though any one afternoon can swing either way.' },
          ],
          record: 'In your own words: what does the expected value of a game tell you, and what does it not tell you?',
          after: 'Expected value is the center of the long run. A single afternoon is the part chance still controls.',
        },
      },
      {
        say: 'One bridge back to calculus. For a continuous variable the sum becomes an integral: E[X] is the integral of x times the density f(x).',
      },
      { say: 'Take f(x) = 2x on [0, 1]. Its area is 1. Then E[X] = ∫ x · 2x dx = ∫ 2x² dx = 2/3 from 0 to 1. The density leans toward 1, so the mean is above 1/2.' },
      {
        solve: {
          title: 'The $10 single number',
          prompt: 'On an American roulette wheel (38 pockets), you bet $10 on one number. A hit pays $350 profit, a miss loses the $10. What is your expected gain per spin, in dollars? Round to the cent.',
          answer: -0.53,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Win $350 with probability 1/38. Lose $10 with probability 37/38.',
            '350/38 − 370/38 = −20/38.',
          ],
          solution: 'E = 350(1/38) − 10(37/38) = (350 − 370)/38 = −20/38 ≈ −0.526, so about −$0.53 per spin. It is the same 5.26 percent edge as before.',
          after: 'Bigger bet, same percentage. The house edge scales with the stake.',
        },
      },
      {
        solve: {
          title: 'Rescaling a variable',
          prompt: 'X has mean 5 and variance 4. Let Y = 3X − 2. What is the variance of Y?',
          answer: 36,
          hints: [
            'The −2 shifts the values and does not change the spread.',
            'The factor 3 multiplies the variance by 3² = 9. So 9 × 4.',
          ],
          solution: 'Var(3X − 2) = 3² · Var(X) = 9 × 4 = 36. (The mean is 3 × 5 − 2 = 13, but the question asks about spread.)',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the expected value and the standard deviation of a random variable, in plain terms?',
          example: 'The expected value is the long-run average. The standard deviation says how far a typical result lands from that average.',
        },
      },
    ],
    recap: [
      'A random variable puts a number on each outcome. A probability table lists values with probabilities adding to 1.',
      'E[X] = Σ x·P(x) is the long-run average, and E[X + Y] = E[X] + E[Y] always, even for dependent variables.',
      'Var(X) = E[X²] − (E[X])²; SD is its square root. Var(aX + b) = a²Var(X), and independent variances add.',
      'A game with negative expected value loses over the long run, however lucky a single night is.',
    ],
    words: [
      { term: 'random variable', means: 'a number determined by a random outcome, like the sum of two dice' },
      { term: 'probability mass function', means: 'the table of a discrete variable\'s values and their probabilities' },
      { term: 'expected value', means: 'E[X], the long-run average: each value times its probability, summed' },
      { term: 'variance', means: 'the average squared distance from the mean; a measure of spread' },
      { term: 'standard deviation', means: 'the square root of the variance, in the same units as X' },
      { term: 'linearity of expectation', means: 'E[X + Y] = E[X] + E[Y], true whether or not X and Y are independent' },
    ],
    homework: {
      deed: 'Work out the expected value of two real games of chance',
      how: 'On paper: (1) a game costs $1 and you roll a die, winning $3 on a 5 or 6 (net of the dollar: E = 2(1/3) − 1(2/3) = 0); (2) a raffle where 200 tickets sell for $5, one prize is worth $400, and you hold one ticket (E = 400/200 − 5 = −$3). Compute the standard deviation of the die roll game too.',
      link: 'https://www.khanacademy.org/math/statistics-probability/random-variables-stats-library',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'math303-3',
    title: 'Common distributions: binomial, Poisson, normal',
    minutes: 14,
    goals: [
      'Recognize a binomial situation, and compute its probabilities, mean and standard deviation',
      'Use the Poisson distribution for counts of rare events in an interval',
      'Standardize with a z-score and use the normal curve and the 68-95-99.7 rule',
    ],
    steps: [
      {
        say: "Three shapes of chance turn up everywhere. Learn to recognize which one a problem has, and half the work is done. Today: binomial, Poisson and normal.",
        board: {
          title: 'Binomial, Poisson, Normal',
          lines: [
            'Binomial: successes in n tries',
            'Poisson: events in a stretch of time or space',
            'Normal: the bell curve',
            'First question: which one is this?',
          ],
        },
      },
      {
        say: 'Binomial: n independent trials, each a success with the same chance p, and X counts the successes. Free throws, defective parts, guesses.',
        board: {
          title: 'The binomial distribution',
          lines: [
            'P(X = k) = C(n, k) · p^k · (1 − p)^(n − k)',
            'Mean: n·p        Variance: n·p·(1 − p)',
            'Four conditions: fixed n, two outcomes,',
            'the same p each time, independent trials.',
          ],
        },
      },
      { say: 'Where does the formula come from? C(n, k) counts which k trials succeed. Each such pattern has probability p^k (1 − p)^(n − k). Count times chance.' },
      { say: 'Why n·p for the mean? Each trial adds p on average, and linearity of expectation adds them up. That is the last lesson paying off.' },
      { say: 'Example: a player makes 70 percent of free throws. In 10 tries, P(exactly 8) = C(10, 8) × 0.7^8 × 0.3^2 = 45 × 0.05765 × 0.09, about 0.2335.' },
      {
        check: {
          ask: 'Which of these is a binomial count?',
          replies: [
            'The number of aces in a 5-card hand dealt from one deck',
            'The number of sixes in 20 rolls of a fair die',
            'The number of cars passing a corner in an hour',
          ],
          right: 1,
          why: 'Twenty independent rolls, two outcomes (six or not), same p = 1/6 each time. Cards dealt from one deck are not independent, and cars in an hour have no fixed n.',
        },
      },
      {
        lab: {
          title: 'Ten dice, count the sixes',
          at: 2,
          intro: "Come over to the dice table. We roll ten dice at once and count the sixes. Do it 100 times and a pattern should appear.",
          steps: [
            { do: 'Roll the ten dice once and count', see: 'Maybe 2 sixes this time. The next roll gives 1, then 0, then 3. A single roll is unpredictable, as chance should be.' },
            {
              do: 'Predict the average number of sixes',
              ask: 'What is the mean of the binomial with n = 10 and p = 1/6?',
              replies: ['10/6, about 1.67', '1', '5'],
              right: 0,
              why: 'The mean of a binomial is n·p = 10 × 1/6 ≈ 1.67. You will usually see 1 or 2 sixes, and rarely 5.',
            },
            { do: 'Repeat 100 times and tally', see: 'The tally comes out near: 0 sixes in about 16 rolls, 1 six in about 32, 2 in about 29, 3 in about 16, and 4 or more in about 7.' },
            { do: 'Compare with the formula', see: 'The binomial gives 16.2, 32.3, 29.1 and 15.5 percent for 0, 1, 2 and 3 sixes. The tally follows the formula closely.' },
          ],
          record: 'In your own words: what changed between one roll of ten dice and a hundred rolls?',
          after: 'One roll is chance. A hundred rolls show the distribution. That is the idea behind everything left in this class.',
        },
      },
      {
        say: 'Poisson: counts of events in a fixed stretch of time or space, independent, arriving at an average rate λ. Calls, typos, meteors.',
        board: {
          title: 'The Poisson distribution',
          lines: [
            'P(X = k) = e^(−λ) · λ^k / k!',
            'Mean = λ and Variance = λ',
            'λ scales with the stretch: 3 an hour = 6 in 2 hours',
            'Limit of a binomial with n large and p small, λ = np',
          ],
        },
      },
      { say: 'Example: emails arrive at an average of 3 an hour. P(none in an hour) = e^(−3) = 0.0498. P(exactly 2) = e^(−3) × 9/2 = 0.2240.' },
      {
        check: {
          ask: 'A website gets 3 visits a minute on average, as a Poisson process. What is the average count in a 5-minute stretch?',
          replies: ['3', '5', '15', '8'],
          right: 2,
          why: 'The rate scales with the length of the stretch: λ = 3 × 5 = 15. For that stretch the mean and the variance are both 15.',
        },
      },
      { pause: 'Any questions so far? Picking the right distribution is a skill. Describe a situation and I will help you name it.' },
      {
        say: 'The normal distribution is the bell curve, set by a mean μ and a standard deviation σ. It is symmetric, with most values near the middle.',
        board: {
          title: 'The normal curve and 68-95-99.7',
          lines: [
            'Density: (1/(σ√(2π))) · e^(−(x − μ)² / (2σ²))',
            'About 68% of values within 1σ of μ',
            'About 95% within 2σ',
            'About 99.7% within 3σ',
          ],
        },
      },
      {
        say: 'To compare apples and oranges, standardize: z says how many standard deviations a value sits from its mean. Then one table serves every normal.',
        board: {
          title: 'z-scores',
          lines: [
            'z = (x − μ) / σ',
            'Table: P(Z < 1) = 0.8413,  P(Z < 2) = 0.9772',
            'Heights: μ = 70 in, σ = 3 in',
            'x = 76: z = 2, so P(X > 76) = 1 − 0.9772 = 0.0228',
          ],
        },
      },
      { say: 'Why does the bell show up so often? Adding many small independent pushes gives it, and a lot of nature is exactly that. Lesson four explains it.' },
      { say: 'A bridge: when np and n(1 − p) are both at least 10, a binomial is close to a normal. Take 100 fair flips: mean 50, SD √(100 × 0.5 × 0.5) = 5.' },
      { say: 'So 60 heads is z = 2. The chance of 60 or more is roughly 2 to 3 percent (the exact binomial answer is 2.8). Rare, but it happens.' },
      {
        check: {
          ask: 'Test scores are about normal with mean 100 and SD 15. What is the z-score of a score of 85?',
          replies: ['−1', '1', '−15', '0.85'],
          right: 0,
          why: 'z = (85 − 100)/15 = −1. A score of 85 is exactly one standard deviation below the mean, so about 16 percent of people score lower.',
        },
      },
      {
        solve: {
          title: 'Two heads in five flips',
          prompt: 'A fair coin is flipped 5 times. What is the probability of exactly 2 heads? Give a decimal or a fraction.',
          answer: 0.3125,
          tolerance: 0.001,
          accept: ['10/32', '5/16'],
          hints: [
            'This is binomial with n = 5, p = 1/2 and k = 2.',
            'C(5, 2) = 10, and (1/2)^5 = 1/32.',
          ],
          solution: 'P = C(5, 2) × (1/2)² × (1/2)³ = 10 × 1/32 = 10/32 = 0.3125.',
          after: 'Ten of the 32 equally likely sequences. Counting and chance are one skill.',
        },
      },
      {
        solve: {
          title: 'Above 130',
          prompt: 'Scores are approximately normal with mean 100 and standard deviation 15. What fraction of people score above 130? Use P(Z < 2) = 0.9772.',
          answer: 0.0228,
          tolerance: 0.001,
          hints: [
            'z = (130 − 100)/15.',
            'z = 2. The fraction above is 1 − 0.9772.',
          ],
          solution: 'z = (130 − 100)/15 = 2. P(Z > 2) = 1 − 0.9772 = 0.0228, a little over 2 percent of people.',
          after: 'About one person in 44. That 2-sigma rule of thumb is worth knowing by heart.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you tell, from a description, whether a situation is binomial, Poisson or normal?',
          example: 'Binomial: a fixed number of yes-or-no trials. Poisson: events at an average rate, no fixed number of trials. Normal: a measurement that clusters around a middle value.',
        },
      },
    ],
    recap: [
      'Binomial: X counts successes in n independent trials. P(X = k) = C(n, k)p^k(1 − p)^(n − k), mean np, variance np(1 − p).',
      'Poisson: counts of rare independent events at average rate λ. P(X = k) = e^(−λ)λ^k/k!, with mean and variance both λ.',
      'Normal: the bell curve. About 68, 95 and 99.7 percent lie within 1, 2 and 3 standard deviations of the mean.',
      'Standardize with z = (x − μ)/σ to read any normal question from one table.',
    ],
    words: [
      { term: 'binomial distribution', means: 'the count of successes in n independent trials with the same success chance p' },
      { term: 'Poisson distribution', means: 'the count of independent events in a fixed stretch, at an average rate λ' },
      { term: 'normal distribution', means: 'the symmetric bell curve defined by a mean and a standard deviation' },
      { term: 'z-score', means: 'how many standard deviations a value is above or below the mean' },
      { term: 'trial', means: 'one repetition of a random experiment, like one coin flip' },
      { term: '68-95-99.7 rule', means: 'the share of a normal distribution within 1, 2 and 3 standard deviations of the mean' },
    ],
    homework: {
      deed: 'Model three real situations with the right distribution',
      how: 'Pick three: (1) the number of correct answers when guessing 10 true-or-false questions (binomial, n = 10, p = 0.5; compute P(exactly 7) = 120/1024); (2) the number of texts you get per hour (Poisson; estimate λ from a day); (3) your friends\' heights (normal). Say which distribution fits each and why.',
      link: 'https://www.khanacademy.org/math/statistics-probability/modeling-distributions-of-data',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'math303-4',
    title: 'The law of large numbers and the central limit theorem',
    minutes: 14,
    goals: [
      'State the law of large numbers, and say why the gambler\'s fallacy is wrong',
      'Compute the standard error of a mean and use it with the central limit theorem',
      'Explain why polls and casinos work, and why a biased sample cannot be rescued by size',
    ],
    steps: [
      {
        say: "This is the lesson the class was building toward. Two theorems explain why chance is so predictable on average: why casinos win and polls work.",
        board: {
          title: 'Large Numbers and the Central Limit Theorem',
          lines: [
            'The law of large numbers',
            'The standard error of an average',
            'The central limit theorem',
            'Polls, casinos, and how both go wrong',
          ],
        },
      },
      { say: 'Take the average of n independent measurements: the sample mean. The law of large numbers says it settles toward the true mean μ as n grows.' },
      { say: 'Flip a fair coin. 70 percent heads in 10 flips would not surprise you. In 10,000 flips, 19 times in 20 it lands within a point of 50 percent.' },
      { say: 'Beware the gambler\'s fallacy. After ten heads in a row, tails is not due. The coin has no memory, and the next flip is still 50-50.' },
      { say: 'So how does the average settle? Not by correcting. The surplus of heads stays and is simply swamped by the many flips after it, like ink in a lake.' },
      {
        check: {
          ask: 'A fair coin has landed heads 5 times in a row. What is the probability the next flip is heads?',
          replies: ['Less than 1/2, because tails is due', 'More than 1/2, because heads is hot', '1/2, since flips are independent', '1/32'],
          right: 2,
          why: 'Independent flips have no memory. The chance of five heads in a row was 1/32 before you started, but given that it happened, the next flip is 1/2.',
        },
      },
      {
        say: 'How fast does it settle? That is the standard error, the standard deviation of the sample mean. It shrinks like one over the square root of n.',
        board: {
          title: 'Standard error',
          lines: [
            'Var(sample mean) = σ² / n',
            'Standard error  SE = σ / √n',
            'Fair die: σ ≈ 1.71, n = 100: SE ≈ 0.17',
            'Four times the data cuts the error in half.',
          ],
        },
      },
      { say: 'Now the casino. A $1 bet on red loses 5.26 cents on average, with a standard deviation near $1. Over a million bets the house expects about $52,600.' },
      { say: 'Over a million bets the total has a standard deviation of only about $1,000. The house win sits some 50 deviations above zero.' },
      {
        say: 'The central limit theorem says more. It says what shape the error has: nearly normal, whatever shape the original data had.',
        board: {
          title: 'The central limit theorem',
          lines: [
            'Independent draws, each with mean μ and SD σ',
            'For large n, the sample mean is about',
            'normal, with mean μ and SD σ / √n.',
            'True for skewed and lumpy populations too.',
          ],
        },
      },
      {
        lab: {
          title: 'The bead board',
          at: 0,
          intro: "Come over to the bead board at the demonstration table. Each bead bounces off pegs, left or right. Watch what the pile becomes.",
          steps: [
            { do: 'Drop 100 beads', see: 'The beads trickle down. They pile mostly in the middle slots and rarely at the far edges, in a rough, lumpy bell.' },
            { do: 'Drop 1,000 more', see: 'The pile smooths out into a clean bell shape, centered in the same place. More beads did not move the center. They sharpened the shape.' },
            {
              do: 'Ask where the middle slot comes from',
              ask: 'Why is the middle slot the most popular?',
              replies: [
                'There are more left-right sequences that balance out near the middle',
                'The pegs push beads toward the center',
                'Beads cannot reach the edges',
              ],
              right: 0,
              why: 'Each bead\'s slot is its number of right turns, a binomial count. Mixes of lefts and rights that balance are far more numerous than all-left or all-right paths.',
            },
            { do: 'Tilt the board so right is more likely', see: 'The whole bell slides to the right and stays a bell. A shift in the pegs moves the center. The shape is still many small pushes added up.' },
          ],
          record: 'In your own words: why does adding up many small random pushes produce a bell shape?',
          after: 'That pile is the central limit theorem, live. Beads, test scores and measurement errors all follow it.',
        },
      },
      { pause: 'Any questions so far? The theorem is subtle, so ask now if the standard error or the bell shape is not yet clear.' },
      {
        say: 'Put it to work. Bags of rice weigh 50 grams on average, with standard deviation 6. A box holds 36 bags. How likely is the box average to exceed 51?',
        board: {
          title: 'CLT in use',
          lines: [
            'μ = 50, σ = 6, n = 36: SE = 6/√36 = 1',
            'z = (51 − 50) / 1 = 1',
            'P(sample mean > 51) = 1 − 0.8413 = 0.1587',
            'About 16%. No need to know the bags\' shape.',
          ],
        },
      },
      {
        say: 'Polls work the same way. Each person says yes or no, so the poll\'s share has standard error √(p(1 − p)/n). At worst, p = 0.5.',
        board: {
          title: 'The margin of error of a poll',
          lines: [
            'n = 1,000 and p = 0.5',
            'SE = √(0.25 / 1000) ≈ 0.0158',
            '95% of the time within 1.96 SE: about ±3.1 points',
            'Quadruple n to 4,000 and the margin halves.',
          ],
        },
      },
      { say: 'But size cannot cure bias. In 1936 a magazine poll of about 2.4 million people called the election wrong. Its lists leaned toward the well off.' },
      {
        check: {
          ask: 'A poll of 1,000 people has a margin of about ±3 points. Roughly what size gives ±1.5 points?',
          replies: ['2,000', '3,000', '4,000', '16,000'],
          right: 2,
          why: 'The margin shrinks like 1/√n. To halve it, multiply n by 4: 4,000 people. Doubling to 2,000 only cuts it to about 2 points.',
        },
      },
      {
        check: {
          ask: 'A website surveys its own readers, 50,000 of them, about a national issue. What do its results show?',
          replies: [
            'An accurate national picture, because the sample is huge',
            'A small error for its readers, but possibly a biased view of the nation',
            'Nothing at all, because online surveys are never valid',
          ],
          right: 1,
          why: 'A large n makes random error small. It does nothing about who chose to answer. A biased sample stays biased however big it is.',
        },
      },
      {
        solve: {
          title: 'Standard error',
          prompt: 'A population has standard deviation 12. You average a random sample of 36 values. What is the standard error of the sample mean?',
          answer: 2,
          hints: [
            'The standard error is σ divided by the square root of n.',
            '√36 = 6. So 12 / 6.',
          ],
          solution: 'SE = σ/√n = 12/√36 = 12/6 = 2.',
        },
      },
      {
        solve: {
          title: 'A box average',
          prompt: 'Boxes of 100 items have item weights with mean 500 g and SD 20 g. Using the CLT, what is the probability that a box averages 504 g or more? Use P(Z < 2) = 0.9772.',
          answer: 0.0228,
          tolerance: 0.001,
          hints: [
            'SE = 20/√100 = 2. Then z = (504 − 500)/SE.',
            'z = 2, so the probability is 1 − 0.9772.',
          ],
          solution: 'SE = 20/√100 = 2. z = (504 − 500)/2 = 2. P(mean ≥ 504) = 1 − 0.9772 = 0.0228.',
          after: 'Only 2.3 percent. Averages are far steadier than single items, and that is the whole point.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the central limit theorem says and why it makes polls possible.',
          look: ['average', 'normal', 'large', 'sample', 'standard error', 'shape'],
          model: 'When you average many independent draws, the average is about normal, centered on the true mean, with spread σ/√n, whatever shape the data had. So a poll of a big random sample lands near the truth, and we can state how near.',
        },
      },
    ],
    recap: [
      'The law of large numbers: the sample mean settles toward μ as n grows. It does so by swamping, not by correcting, so the gambler\'s fallacy is false.',
      'The standard error is σ/√n. To halve the error, you need four times the data.',
      'The central limit theorem: for large n the sample mean is about normal with mean μ and SD σ/√n, whatever the data\'s shape.',
      'A casino\'s edge and a poll\'s margin both follow from these. A huge but biased sample is still biased.',
    ],
    words: [
      { term: 'sample mean', means: 'the average of the n values you observed' },
      { term: 'law of large numbers', means: 'as the sample grows, the sample mean gets close to the true mean' },
      { term: 'gambler\'s fallacy', means: 'the false belief that a streak makes the opposite result due' },
      { term: 'standard error', means: 'the standard deviation of a sample mean, σ/√n' },
      { term: 'central limit theorem', means: 'the sample mean of many independent draws is about normal, whatever the data\'s shape' },
      { term: 'margin of error', means: 'how far a poll\'s result is likely to be from the truth by sampling chance alone' },
    ],
    homework: {
      deed: 'Watch the law of large numbers happen with real coin flips',
      how: 'Flip a coin 100 times (or use a free random coin-flip tool) and write the running fraction of heads after 10, 20, 50 and 100 flips. Is the fraction closer to 0.5 at the end? Then compute the margin of error for a poll of 1,600 people at p = 0.5 (SE = 0.0125, about ±2.5 points).',
      link: 'https://seeing-theory.brown.edu/basic-probability/index.html',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'math303-5',
    title: 'Practice: counting codes, committees and "at least one"',
    minutes: 13,
    goals: [
      'Choose the right counting rule by asking whether order matters and whether repeats are allowed',
      'Turn "at least one" questions into one minus "none" and finish them without slips',
      'Check a counting answer on a small case you can list by hand',
    ],
    steps: [
      {
        say: "Unit one gave you the tools. Now we sharpen them. Most wrong answers in probability are wrong counts, so today is all about counting carefully.",
        board: {
          title: 'Practice: Counting Carefully',
          lines: [
            'Two questions pick the rule: order? repeats?',
            'Complement: "at least one" = 1 − "none"',
            'Always test on a small case you can list',
            'A probability must land between 0 and 1',
          ],
        },
      },
      { say: 'Start with the decision. Ask two things. Does order matter? Can an item be used twice? Those answers choose the formula, and nothing else does.' },
      {
        say: 'Four-digit PIN: order matters and digits repeat, so 10 × 10 × 10 × 10 = 10,000. A random guess succeeds with probability 1/10,000.',
        board: {
          title: 'Three rules to choose from',
          lines: [
            'Order matters, repeats OK:  n^k   (PIN: 10^4)',
            'Order matters, no repeats:  n × (n−1) × … × (n−k+1)',
            'Order ignored, no repeats:  C(n, k)',
            'First decide which of the three you are in.',
          ],
        },
      },
      { say: 'Now no repeats. How likely is a PIN with all four digits different? Count 10 × 9 × 8 × 7 = 5,040, out of 10,000. That is 0.504, about half.' },
      { say: "Why bother with the complement? Counting \"at least one\" directly means adding many cases, and every extra case is a chance to miss one." },
      { say: 'Lotteries use the third rule. Pick 6 numbers from 49, order ignored: C(49, 6) = 13,983,816. One ticket wins with chance 1 in about 14 million.' },
      {
        check: {
          ask: 'A club of 8 picks a president, a treasurer and a secretary, all different people. How many ways?',
          replies: ['24', '56', '336', '512'],
          right: 2,
          why: 'Order matters (the jobs differ) and nobody holds two jobs: 8 × 7 × 6 = 336. C(8, 3) = 56 would be right only for an unlabeled committee of three.',
        },
      },
      { say: "Notice 336 is exactly 6 times 56. Each committee of three can be seated in 3! = 6 orders, and ordering is the only difference between the two counts." },
      {
        say: 'Now "at least one", the complement in action. A class has 12 students and 5 are seniors. Three are picked at random. What is P(at least one senior)?',
        board: {
          title: 'At least one senior',
          lines: [
            'Ways to pick 3 of 12: C(12, 3) = 220',
            'No seniors: all 3 from the 7 others, C(7, 3) = 35',
            'P(none) = 35/220 = 7/44',
            'P(at least one) = 1 − 7/44 = 37/44 ≈ 0.84',
          ],
        },
      },
      { say: 'Notice the shape of the work. Count everything, count the opposite, divide, subtract from 1. You will use that four-step shape all unit.' },
      { say: "From now on, when a problem says \"at least\", circle the phrase. It is your cue to count the opposite instead." },
      {
        say: 'Mistakes are predictable. People use C(n, k) when order matters, or forget a count works only when every outcome is equally likely.',
        board: {
          title: 'Where counting goes wrong',
          lines: [
            'Using C when order matters (or n^k when it does not)',
            'Counting the same outcome twice',
            'Mixing counts with and without replacement',
            'Outcomes that are not equally likely',
          ],
        },
      },
      { say: 'The best defense is a small test. Try the formula on three or four items and list every case by hand. If they disagree, the formula is wrong.' },
      {
        lab: {
          title: 'Check a formula by listing',
          at: 1,
          intro: "Come over to the proof board. Five friends line up for a photo. What is the chance Ana and Ben stand together? First, a small test on three friends.",
          steps: [
            { do: 'List all arrangements of Ana, Ben and Cy', see: 'Six lines: ABC, ACB, BAC, BCA, CAB, CBA. Three items give 3! = 6 orders, and each is equally likely.' },
            {
              do: 'Circle the lines where A and B touch',
              ask: 'How many of the six have Ana and Ben side by side?',
              replies: ['2', '4', '3'],
              right: 1,
              why: 'ABC, BAC, CAB and CBA. In ACB and BCA, Cy sits between them. So 4 of 6, a probability of 2/3.',
            },
            { do: 'Glue Ana and Ben into one block', see: 'Now there are two things to arrange, the block and Cy: 2! = 2 ways. The block itself can read AB or BA, so 2 × 2 = 4. It matches the list.' },
            {
              do: 'Apply the glue method to five friends',
              ask: 'Five friends: the block and 3 others make 4 things. How many arrangements have Ana and Ben together?',
              replies: ['24', '48', '120'],
              right: 1,
              why: '4! = 24 orders of the four things, times 2 for AB or BA inside the block: 48. Out of 5! = 120 in all.',
            },
          ],
          record: 'In your own words: how did listing a small case give you confidence in a method for a big case?',
          after: 'That is a habit professionals keep: test the method where you can see everything, then trust it where you cannot.',
        },
      },
      { say: "That check is not busywork. Employers value the person who tests a method on a tiny case before betting a report on it." },
      { pause: 'Any questions so far? If you are unsure whether order matters in a problem, tell me the problem and we will decide together.' },
      {
        solve: {
          title: 'Ana and Ben together',
          prompt: 'Five friends line up in a random order. What is the probability that Ana and Ben stand next to each other? Give a decimal or a fraction.',
          answer: 0.4,
          tolerance: 0.001,
          accept: ['2/5', '48/120'],
          hints: [
            'Total orders: 5! = 120. Glue Ana and Ben into a block: 4 things to arrange.',
            'Favorable: 4! × 2 = 48. Divide 48 by 120.',
          ],
          solution: 'All lineups: 5! = 120. Treat Ana and Ben as one block: 4! = 24 orders, times 2 for AB or BA inside it, is 48. P = 48/120 = 2/5 = 0.4.',
          after: 'Two in five. The listing check on three friends said the same method works.',
        },
      },
      {
        solve: {
          title: 'The locker code',
          prompt: 'A locker code is any 3 digits from 000 to 999, repeats allowed. What is the probability that all three digits are different? Give a decimal.',
          answer: 0.72,
          tolerance: 0.001,
          accept: ['72/100', '18/25', '72'],
          hints: [
            'All codes: 10 × 10 × 10 = 1,000.',
            'All different: 10 × 9 × 8 = 720. Divide by 1,000.',
          ],
          solution: 'There are 1,000 codes. Codes with three different digits: 10 × 9 × 8 = 720. P = 720/1,000 = 0.72.',
        },
      },
      {
        check: {
          ask: 'A team of 4 is chosen at random from 10 people, 6 of them women. You want P(at least one man). Which is the efficient way?',
          replies: [
            '1 − C(6, 4)/C(10, 4)',
            'C(4, 1)/C(10, 4)',
            '1 − C(4, 4)/C(10, 4)',
            'C(6, 4)/C(10, 4)',
          ],
          right: 0,
          why: 'The opposite of "at least one man" is "all women": C(6, 4) = 15 of C(10, 4) = 210 teams. So P = 1 − 15/210 = 13/14. The last choice is the opposite event itself.',
        },
      },
      {
        solve: {
          title: 'At least one man',
          prompt: 'A committee of 3 is picked at random from 9 people: 4 men and 5 women. What is the probability the committee has at least one man? Give a decimal.',
          answer: 0.8810,
          tolerance: 0.001,
          accept: ['37/42', '88.1'],
          hints: [
            'The opposite of "at least one man" is "all three are women".',
            'C(5, 3) = 10 and C(9, 3) = 84. Compute 1 − 10/84.',
          ],
          solution: 'All committees: C(9, 3) = 84. No men means three women: C(5, 3) = 10. P(none) = 10/84. P(at least one man) = 1 − 10/84 = 74/84 = 37/42 ≈ 0.881.',
          after: 'Count all, count none, subtract from one. That shape will carry you through the whole unit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you decide which counting rule to use, and how do you test your answer?',
          example: 'I ask whether order matters and whether repeats are allowed. Then I test the method on a tiny case I can list by hand.',
        },
      },
    ],
    recap: [
      'Two questions choose the count: does order matter, and can an item repeat? n^k, n(n−1)(n−2)…, or C(n, k).',
      '"At least one" is 1 minus "none": count all outcomes, count the opposite, divide, subtract from 1.',
      'Glue items that must stay together into a block, count the block, then multiply by the orders inside it.',
      'Test any counting method on a small case you can list. Check that the answer lies between 0 and 1.',
    ],
    words: [
      { term: 'permutation', means: 'an arrangement where order matters, such as a lineup' },
      { term: 'combination', means: 'a selection where order is ignored, counted by C(n, k)' },
      { term: 'with replacement', means: 'each pick is put back, so items can repeat' },
      { term: 'complement rule', means: 'P(at least one) = 1 − P(none)' },
      { term: 'sanity check', means: 'a quick test of an answer, such as a small case or a range check' },
    ],
    homework: {
      deed: 'Count your own passcode odds and test a formula by listing',
      how: '1) On paper, write how many different passcodes are possible for a 4-digit phone code, and for a 6-digit code (10^4 and 10^6). 2) Write the probability that a random 6-digit code has six different digits (10 × 9 × 8 × 7 × 6 × 5 / 10^6 = 0.1512). 3) List all 6 ways to line up three of your friends or family, and circle the ones where two chosen people touch. Check it matches the formula 2! × 2 / 3! = 2/3. 4) Keep the page as your proof.',
      link: 'https://www.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'math303-6',
    title: 'Practice: trees, Bayes and independence on real cases',
    minutes: 14,
    goals: [
      'Build a probability tree and read total probabilities and reversed conditionals from it',
      'Test whether two events are independent with the product check',
      'Update a probability after a second piece of evidence',
    ],
    steps: [
      {
        say: "Conditional probability is where smart people slip. Today we do it on realistic cases, with a tool that almost never fails: a tree of counts.",
        board: {
          title: 'Practice: Trees, Bayes and Independence',
          lines: [
            'A tree, or a table of counts, keeps you honest',
            'P(A | B) is not P(B | A)',
            'Independence is checked, never assumed',
            'New evidence updates the odds step by step',
          ],
        },
      },
      {
        say: 'A factory has two machines. Machine A makes 60 percent of parts, 2 percent defective. Machine B makes 40 percent, 5 percent defective.',
        board: {
          title: 'The tree',
          lines: [
            'A: 60%  →  defective 2%    gives 0.60 × 0.02 = 0.012',
            'B: 40%  →  defective 5%    gives 0.40 × 0.05 = 0.020',
            'Multiply along a branch, add across branches.',
            'P(defective) = 0.012 + 0.020 = 0.032',
          ],
        },
      },
      { say: 'That adding of branches is the law of total probability. It answers: how often is a random part defective? 3.2 percent.' },
      { say: 'Now flip the question. You pull a defective part. Which machine made it? Only the defective branches count, so divide A\'s share by the total.' },
      {
        say: 'P(B | defective) = 0.020 / 0.032 = 0.625. Machine B makes fewer parts but more of the bad ones, so it is the likelier source.',
        board: {
          title: 'Reversing the condition',
          lines: [
            'P(B | defective) = P(B and defective) / P(defective)',
            '= 0.020 / 0.032 = 0.625',
            'But P(defective | B) is 0.05: a different question.',
            'Mixing the two is the prosecutor\'s fallacy.',
          ],
        },
      },
      {
        check: {
          ask: 'In a town, 90 percent of drivers who crash had slept badly, but only 30 percent of all drivers sleep badly. What does the 90 percent tell you?',
          replies: [
            'The chance a bad sleeper crashes is 90 percent',
            'Among crashers, most slept badly. It does not give the chance a bad sleeper crashes',
            'Bad sleep causes 90 percent of crashes',
          ],
          right: 1,
          why: 'It is P(bad sleep | crash), not P(crash | bad sleep). Crashes are rare, so the reverse chance is tiny. Also, it shows a link, not a cause.',
        },
      },
      { say: "A tree can also be a table of counts. Picture 1,000 parts: 32 are defective, and 20 of those 32 came from B. Same answer, no formula." },
      {
        say: 'Next, independence. Do not assume it. Test it: if P(A and B) equals P(A) × P(B), they are independent. If not, they are linked.',
        board: {
          title: 'The product check',
          lines: [
            'Independent when P(A and B) = P(A) × P(B)',
            'Heart and face card: 3/52 vs (1/4)(12/52) = 3/52  ✓',
            'Heart and red card: 13/52 vs (1/4)(1/2) = 1/8  ✗',
            'Suit tells you nothing about face; it tells you about color.',
          ],
        },
      },
      { say: "Independent does not mean the events cannot happen together. It means knowing one leaves the other's probability exactly where it was." },
      { say: 'Surprising, yes. A heart is no more likely to be a face card than any other card is. The product check shows it, where intuition could not.' },
      {
        say: 'One test may not be enough, so run a second. Start with a 1 percent condition. The test catches 90 percent and flags 5 percent of the healthy.',
        board: {
          title: 'Updating twice',
          lines: [
            'After one positive: 90 / (90 + 495) ≈ 15%',
            'Assume errors are independent for each test.',
            'Sick and two positives: 100 × 0.9 × 0.9 = 81',
            'Healthy and two positives: 9,900 × 0.05 × 0.05 = 24.75',
          ],
        },
      },
      { say: 'So after two positives, 81 of 105.75 are sick: about 77 percent. A second independent test moved us from 15 to 77. Evidence compounds.' },
      { say: "Say it as odds. Before testing, the odds of being sick were 1 to 99. Each positive multiplies them by 18, which is 0.9 divided by 0.05." },
      { say: 'A warning: two readings of one sample at one lab are not independent. They tend to make the same mistake. Check before you multiply.' },
      { pause: 'Any questions so far? The reversal of conditions is the hardest idea of the course, so ask now if any part is still blurry.' },
      {
        solve: {
          title: 'The defective part',
          prompt: 'Machine A makes 60 percent of parts with 2 percent defective. Machine B makes 40 percent with 5 percent defective. What is the probability that a randomly chosen part is defective? Give a decimal.',
          answer: 0.032,
          tolerance: 0.0005,
          accept: ['3.2', '3.2%'],
          hints: [
            'Two branches lead to a defective part: A then defective, and B then defective.',
            '0.60 × 0.02 = 0.012 and 0.40 × 0.05 = 0.020. Add them.',
          ],
          solution: 'P(defective) = 0.60 × 0.02 + 0.40 × 0.05 = 0.012 + 0.020 = 0.032, or 3.2 percent.',
        },
      },
      {
        solve: {
          title: 'Which machine?',
          prompt: 'In a different plant, machine X makes 30 percent of parts with 4 percent defective, and machine Y makes 70 percent with 1 percent defective. A defective part is found. What is the probability it came from X? Give a decimal.',
          answer: 0.6316,
          tolerance: 0.001,
          accept: ['12/19', '63.2', '63.16'],
          hints: [
            'First find P(defective): 0.30 × 0.04 + 0.70 × 0.01.',
            'That is 0.012 + 0.007 = 0.019. Then divide X\'s part, 0.012, by 0.019.',
          ],
          solution: 'X and defective: 0.30 × 0.04 = 0.012. Y and defective: 0.70 × 0.01 = 0.007. Total 0.019. P(X | defective) = 0.012/0.019 = 12/19 ≈ 0.632.',
          after: 'X makes less than a third of the parts and nearly two thirds of the bad ones.',
        },
      },
      {
        check: {
          ask: 'You roll one fair die. A = "even", B = "at most 4". Are A and B independent?',
          replies: [
            'Yes, because P(A and B) = 1/3 = (1/2)(2/3)',
            'No, because P(A and B) = 1/3 but (1/2)(2/3) = 1/6',
            'No, because both can happen together',
            'Yes, because the die has no memory',
          ],
          right: 0,
          why: 'A and B = {2, 4}, so P = 2/6 = 1/3. And P(A)P(B) = (1/2)(4/6) = 1/3. They match, so independent. Being able to happen together does not rule it out.',
        },
      },
      {
        solve: {
          title: 'Two positive tests',
          prompt: 'A condition affects 1 percent of people. A test catches 90 percent of cases and falsely flags 5 percent of healthy people. Assume the errors on two tests are independent. After two positive tests, what is the probability of having the condition? Give a decimal.',
          answer: 0.766,
          tolerance: 0.003,
          accept: ['76.6', '77', '0.77', '76.6%'],
          hints: [
            'Take 10,000 people. 100 are sick, 9,900 are healthy.',
            'Sick with two positives: 100 × 0.81 = 81. Healthy with two positives: 9,900 × 0.0025 = 24.75.',
          ],
          solution: 'Sick and two positives: 100 × 0.9 × 0.9 = 81. Healthy and two positives: 9,900 × 0.05 × 0.05 = 24.75. P = 81/(81 + 24.75) = 81/105.75 ≈ 0.766.',
          after: 'Two positives, 77 percent. That is why doctors repeat or confirm a test.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why P(A | B) and P(B | A) are different, using any example you like.',
          look: ['different', 'reverse', 'rare', 'base rate', 'conditional', 'question'],
          model: 'They answer different questions. Most people with a rare disease may test positive, yet most positives can still be healthy people, because the healthy group is so large. Which group you condition on changes the answer.',
        },
      },
    ],
    recap: [
      'A tree multiplies along branches and adds across branches: that is the law of total probability.',
      'To reverse a condition, divide the branch you care about by the total: P(B | defective) = 0.020 / 0.032.',
      'Check independence with P(A and B) = P(A) × P(B). Never assume it, and beware repeated readings that share one error.',
      'A second independent piece of evidence updates the odds again, which is why confirming a test matters.',
    ],
    words: [
      { term: 'law of total probability', means: 'add the probabilities of every branch that leads to an event' },
      { term: 'probability tree', means: 'a diagram that multiplies chances along branches and adds across them' },
      { term: 'prosecutor\'s fallacy', means: 'mistaking P(evidence | innocent) for P(innocent | evidence)' },
      { term: 'product check', means: 'testing independence by comparing P(A and B) with P(A) × P(B)' },
      { term: 'posterior', means: 'the probability after you have taken new evidence into account' },
    ],
    homework: {
      deed: 'Build a probability tree from real numbers and test two events',
      how: '1) Find two real rates in your life or a news story, like the share of your commute spent on bus or bike and how often each is late. 2) Draw a tree on paper with those numbers and compute P(late) and P(took the bus | late). 3) Take a deck of cards, draw one card 20 times with replacement, and count whether "heart" and "face card" show up together as often as the product check predicts (expected: 20 × 3/52 ≈ 1.2 times). 4) Write two sentences on what you found.',
      link: 'https://www.khanacademy.org/math/statistics-probability/probability-library',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'math303-7',
    title: 'Practice: picking and using the right distribution',
    minutes: 14,
    goals: [
      'Pick binomial, Poisson or normal from the wording of a problem and justify it',
      'Compute "at least", "at most" and exact probabilities without off-by-one slips',
      'Find a cutoff value from a percentage with the normal curve',
    ],
    steps: [
      {
        say: "Now we put your three distributions to work on harder questions. The skill is not the arithmetic. It is reading a problem and choosing the right tool.",
        board: {
          title: 'Practice: Picking the Distribution',
          lines: [
            'Read the wording: count of tries, or events in time?',
            'Check the conditions before computing',
            '"At least" and "at most" need care at the edges',
            'Work backward: from a percent to a cutoff',
          ],
        },
      },
      {
        say: 'A quick wording test. A fixed number of yes-or-no tries means binomial. Events per hour or page mean Poisson. A measurement means normal.',
        board: {
          title: 'Which distribution?',
          lines: [
            '10 free throws, count the makes: binomial',
            'Calls per hour at a help desk: Poisson',
            'Heights, weights, test scores: normal',
            'Always confirm the conditions hold.',
          ],
        },
      },
      {
        say: 'Worked binomial. A quiz has 20 questions with 4 choices each. You guess all of them. What is P(at least 8 correct)? Here n = 20 and p = 1/4.',
      },
      { say: 'Do not add up 13 terms. "At least 8" is the opposite of "at most 7". Compute the 8 terms from 0 to 7, which total 0.898, and subtract.' },
      {
        say: 'So P(at least 8) = 1 − 0.898 = 0.102, about 10 percent. The mean is 5, so 8 is rare, but not astonishing. Guessing can look lucky.',
        board: {
          title: 'At least, at most, exactly',
          lines: [
            'P(X ≥ 8) = 1 − P(X ≤ 7)      (not 1 − P(X ≤ 8))',
            'P(X > 8) = 1 − P(X ≤ 8)',
            'P(X ≤ 7) adds k = 0 up to and including 7',
            'Discrete values: ≥ and > are different.',
          ],
        },
      },
      { say: "Check the conditions. Each guess is independent, each has the same 1/4 chance, and there are exactly 20 of them. So the binomial is a fair model." },
      { say: "Sanity check: the mean count is np = 5 and the SD is √(20 × 0.25 × 0.75) ≈ 1.94. So 8 correct is about 1.5 SDs high: unusual, but possible." },
      {
        check: {
          ask: 'X is a count of whole numbers. You want P(X > 4). Which is correct?',
          replies: ['1 − P(X ≤ 3)', '1 − P(X ≤ 4)', 'P(X ≤ 4)', '1 − P(X ≤ 5)'],
          right: 1,
          why: 'X greater than 4 means 5 or more. The opposite is 4 or fewer, so P(X > 4) = 1 − P(X ≤ 4). With whole numbers, the edge matters.',
        },
      },
      {
        say: 'Worked Poisson. A shop averages 4 customers per 10 minutes. What is P(at least one in 5 minutes)? First fix the rate to match the stretch: λ = 2.',
      },
      { say: 'P(none) = e^(−2) = 0.135, so P(at least one) = 1 − 0.135 = 0.865. The most common slip is using λ = 4 for a 5-minute window.' },
      {
        say: 'Now work backward with the normal curve. Instead of a value to a probability, you have a probability and want the value. That is a percentile.',
        board: {
          title: 'From a percent to a cutoff',
          lines: [
            'Top 10%: z ≈ 1.28.   Top 5%: z ≈ 1.645',
            'Top 2.5%: z = 1.96.   Top 1%: z ≈ 2.33',
            'x = μ + z · σ',
            'Heights μ = 70, σ = 3: top 10% starts at 73.8',
          ],
        },
      },
      { say: "Going backward is the same sentence run in reverse. Find z from the area, then convert z back to real units with x = μ + zσ." },
      { say: 'Always sketch the curve and shade the area you want. A shaded sketch tells you at once whether your z should be positive or negative.' },
      { pause: 'Any questions so far? The wording step, choosing the distribution, is where most errors begin. Tell me a situation and we will name it.' },
      {
        lab: {
          title: 'Four dice, one six',
          at: 2,
          intro: "Come over to the dice table. In the 1600s a gambler asked whether a six in four rolls of one die is a good bet. We will check by playing it.",
          steps: [
            { do: 'Roll four dice and note if any shows a six', see: 'Some rounds have a six, some do not. After ten rounds you see about 5 or 6 with a six, but it varies.' },
            {
              do: 'Compute the chance with the complement',
              ask: 'What is P(at least one six in four rolls)?',
              replies: ['4/6, about 0.67', '1 − (5/6)^4, about 0.52', '(1/6)^4, about 0.001'],
              right: 1,
              why: 'No six in four rolls: (5/6)^4 ≈ 0.482. So at least one: 1 − 0.482 = 0.518. Adding 1/6 four times, 4/6, overcounts the overlaps.',
            },
            { do: 'Play 200 rounds and tally', see: 'Tally: about 104 rounds with a six and 96 without. That is 52 percent, close to the formula and just above one half.' },
            { do: 'Compare 100 rounds with 1,000', see: 'The 1,000-round tally sits closer to 51.8 percent than the 100-round one did. More rounds, smaller wobble.' },
          ],
          record: 'In your own words: why was subtracting the "no six" chance easier than adding up the ways to get a six?',
          after: 'A bet that wins 52 percent of the time is a real edge, if only a thin one. That is how people first learned to price chance.',
        },
      },
      {
        solve: {
          title: 'At least two of ten',
          prompt: 'A basketball player makes each free throw with probability 0.3, independently. In 10 attempts, what is the probability of at least 2 makes? Give a decimal.',
          answer: 0.8507,
          tolerance: 0.001,
          accept: ['85.07', '85.1', '0.85'],
          hints: [
            'Binomial with n = 10, p = 0.3. The opposite of "at least 2" is 0 or 1 makes.',
            'P(0) = 0.7^10 = 0.02825 and P(1) = 10 × 0.3 × 0.7^9 = 0.12106.',
          ],
          solution: 'P(0) = 0.7^10 ≈ 0.02825. P(1) = 10 × 0.3 × 0.7^9 ≈ 0.12106. P(at least 2) = 1 − 0.02825 − 0.12106 ≈ 0.8507.',
          after: 'About 85 percent. Notice how little work the complement saved us.',
        },
      },
      {
        solve: {
          title: 'Match the rate to the window',
          prompt: 'A help line gets 4 calls an hour on average, as a Poisson process. What is the probability of exactly 3 calls in a half hour? Give a decimal.',
          answer: 0.1804,
          tolerance: 0.001,
          accept: ['18.04', '18.0', '0.18'],
          hints: [
            'Half an hour means λ = 2, not 4.',
            'P(3) = e^(−2) × 2^3 / 3! = 0.1353 × 8/6.',
          ],
          solution: 'For 30 minutes, λ = 4 × 0.5 = 2. P(3) = e^(−2) × 2³/3! = 0.13534 × 8/6 ≈ 0.1804.',
        },
      },
      {
        check: {
          ask: 'A company wants one cutoff so that only the top 5 percent of tests pass as "excellent". Scores are normal. Which z-score is it?',
          replies: ['About 0.5', 'About 1.645', 'About 2.58', 'About −1.645'],
          right: 1,
          why: 'The top 5 percent starts about 1.645 standard deviations above the mean. The negative value cuts off the bottom 5 percent instead, and 2.58 is for the top half percent.',
        },
      },
      {
        solve: {
          title: 'The top 10 percent',
          prompt: 'Bags of flour have weights that are normal with mean 500 g and standard deviation 20 g. Above what weight are the heaviest 10 percent of bags? Use z = 1.28. Give grams.',
          answer: 525.6,
          tolerance: 0.5,
          unit: 'grams',
          hints: [
            'The top 10 percent starts at z = 1.28.',
            'x = μ + zσ = 500 + 1.28 × 20.',
          ],
          solution: 'The top 10 percent is above z ≈ 1.28. x = 500 + 1.28 × 20 = 500 + 25.6 = 525.6 g.',
          after: 'About one bag in ten is heavier than 525.6 grams. That is how a packing line sets a limit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write three habits that stop you from using the wrong distribution or the wrong edge.',
          example: 'Read the wording first. Match the rate to the window. For "at least," subtract the "at most one less" from 1.',
        },
      },
    ],
    recap: [
      'Wording picks the model: fixed yes-or-no tries are binomial, events per stretch are Poisson, measurements are normal.',
      'For "at least k" on counts, use 1 − P(X ≤ k − 1). The edge decides everything with whole numbers.',
      'Match the Poisson rate to the window you are asked about. Half the time means half the rate.',
      'To find a cutoff, find z from the percentage, then x = μ + zσ. Sketch the curve first.',
    ],
    words: [
      { term: 'percentile', means: 'the value below which a given percent of the data falls' },
      { term: 'cutoff', means: 'the boundary value that separates, say, the top 10 percent from the rest' },
      { term: 'rate', means: 'the average number of events per unit of time or space' },
      { term: 'off-by-one error', means: 'an answer wrong by one count because of a ≥ versus > edge' },
      { term: 'conditions', means: 'the assumptions that must hold before a distribution can be used' },
    ],
    homework: {
      deed: 'Model one real count from your day with the right distribution',
      how: '1) Pick something you can count: texts received in an hour, push-ups in a set, or how many of 10 free throws or coin-toss tries succeed. 2) Write which distribution fits and check its conditions. 3) Use it to compute one "at least" probability and one "exactly" probability. 4) Test it: do 10 real tries (or 10 time windows) and see if the result looks plausible. Keep the page.',
      link: 'https://seeing-theory.brown.edu/probability-distributions/index.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'math303-8',
    title: 'Practice: expected value, risk and sample means',
    minutes: 14,
    goals: [
      'Compare two choices by expected value and by risk, and say which fits a goal',
      'Find the mean and spread of a total of independent amounts',
      'Use the standard error and the central limit theorem to answer a sample-average question',
    ],
    steps: [
      {
        say: "Expected value says where the average lands. Risk says how far one try can stray. Good decisions use both, and today you practice that.",
        board: {
          title: 'Practice: Value, Risk and Sample Means',
          lines: [
            'Compare choices: mean and spread together',
            'Totals: means add, variances add, SDs do not',
            'Averages: standard error σ / √n',
            'Check by simulation, not just by trust',
          ],
        },
      },
      {
        say: 'You can take a sure $50, or a coin flip for $120 or nothing. The flip has expected value $60. Does that make it the better choice? Not necessarily.',
        board: {
          title: 'Mean and spread of a choice',
          lines: [
            'Sure $50: mean 50, SD 0',
            'Flip: mean 0.5(120) = 60',
            'Flip SD: values are 60 away, so SD = 60',
            'Higher mean, much more risk.',
          ],
        },
      },
      { say: 'Which is right depends on you. If $50 pays your rent today, take the sure thing. If you can play this game a hundred times, the flip wins on average.' },
      { say: "Variance is also why a casino prefers a million small bets to one huge one. Spread is risk, and risk shrinks relative to the total as bets pile up." },
      { say: 'That is why insurance exists. You pay a bit more than the expected loss to remove a risk you cannot afford. Expected value alone cannot explain that.' },
      {
        say: 'Now totals. A coffee shop gets 25 customers an hour, each spending a mean of $12, SD $5, independently. What is the hour\'s total?',
        board: {
          title: 'A total of independent amounts',
          lines: [
            'Mean of total = 25 × 12 = $300',
            'Variance of total = 25 × 5² = 625',
            'SD of total = √625 = $25',
            'SDs added would give 125. That is wrong.',
          ],
        },
      },
      { say: 'Variances add for independent amounts, so the total\'s SD grows like √n, not n. Relative to its mean, a bigger total gets steadier.' },
      {
        check: {
          ask: 'Four independent jobs each take on average 30 minutes with standard deviation 6 minutes. What is the SD of the total time?',
          replies: ['6 minutes', '12 minutes', '24 minutes', '144 minutes'],
          right: 1,
          why: 'Variance of the total: 4 × 36 = 144. SD = √144 = 12 minutes. Adding SDs (24) is the classic slip, and 144 is the variance, not the SD.',
        },
      },
      {
        say: 'Now averages. A store\'s orders have mean $40, SD $20. For 100 orders the average has standard error 20/√100 = 2. How likely is over $43?',
        board: {
          title: 'A sample-average question',
          lines: [
            'SE = σ/√n = 20/10 = 2',
            'z = (43 − 40) / 2 = 1.5',
            'P(Z < 1.5) = 0.9332',
            'P(average > 43) = 1 − 0.9332 = 0.0668',
          ],
        },
      },
      { say: "Rule of thumb: ask whether the question is about one value, a total or an average. Then use σ, σ√n or σ/√n. That one question prevents most errors." },
      { say: 'Only about 7 percent. Notice we used the standard error, not 20. A single order often tops $43. An average of 100 rarely does.' },
      {
        say: 'Mistakes to watch: adding standard deviations, using σ where you need σ/√n, and applying the bell curve to one value instead of an average.',
        board: {
          title: 'Where these go wrong',
          lines: [
            'Adding SDs instead of variances',
            'Using σ when the question is about an average',
            'Treating one skewed value as if it were normal',
            'Assuming independence without thinking',
          ],
        },
      },
      {
        say: 'The cleanest way to check your own work is to simulate. Roll a die 25 times and average it, over and over, and see how far the averages scatter.',
      },
      {
        lab: {
          title: 'Averages of 25 rolls',
          at: 2,
          intro: "Come over to the dice table. We roll a die 25 times, average the rolls, and repeat. If the standard error is right, the averages scatter as it says.",
          steps: [
            { do: 'Roll 25 times and average', see: 'You get a total near 88, so an average near 3.5. Another round gives 3.2, then 3.8, then 3.4. The averages hover around 3.5.' },
            {
              do: 'Predict the scatter of those averages',
              ask: 'One die has SD about 1.71. What is the standard error of the mean of 25 rolls?',
              replies: ['1.71', '0.34', '0.07'],
              right: 1,
              why: 'SE = σ/√n = 1.71/5 ≈ 0.34. Single rolls scatter by about 1.7, but averages of 25 scatter only about 0.34.',
            },
            { do: 'Repeat 100 times and list the averages', see: 'Almost all of the 100 averages land between 2.8 and 4.2, about 3.5 plus or minus 2 SEs. A few miss, as expected, about 5 in 100.' },
            { do: 'Repeat with 100 rolls per average', see: 'Now the averages crowd between 3.15 and 3.85. Quadrupling the rolls halved the scatter, as σ/√n said it would.' },
          ],
          record: 'In your own words: how did a simulation confirm that the standard error formula was correct?',
          after: 'When you cannot trust a formula, simulate. When you can, simulate once anyway, to catch your own slips.',
        },
      },
      { pause: 'Any questions so far? Totals versus averages confuse nearly everyone at first, so if the difference is still fuzzy, ask now.' },
      {
        solve: {
          title: 'A raffle spinner',
          prompt: 'You pay $5 to spin. With probability 0.2 you win $20, with probability 0.3 you win $5, and otherwise nothing. What is your expected net gain per spin, in dollars?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$0.50', '+0.5'],
          hints: [
            'Expected winnings: 20 × 0.2 + 5 × 0.3.',
            'That is 4 + 1.5 = 5.5. Subtract the $5 cost.',
          ],
          solution: 'Expected winnings = 20(0.2) + 5(0.3) + 0(0.5) = 4 + 1.5 = 5.5 dollars. Net = 5.5 − 5 = +$0.50 per spin.',
          after: 'A small edge in your favor, a rare treat. Real games almost never offer one.',
        },
      },
      {
        solve: {
          title: 'The total of sixteen',
          prompt: 'Sixteen independent deliveries each take a mean of 20 minutes with standard deviation 3 minutes. What is the standard deviation of the total time, in minutes?',
          answer: 12,
          unit: 'minutes',
          hints: [
            'Variances add: 16 × 3² = 144.',
            'Take the square root of 144.',
          ],
          solution: 'Variance of the total = 16 × 9 = 144. SD = √144 = 12 minutes. (The mean total is 16 × 20 = 320 minutes.)',
        },
      },
      {
        check: {
          ask: 'Packages weigh on average 10 kg with SD 2 kg. For the mean of 64 packages, what is the standard error?',
          replies: ['0.25 kg', '2 kg', '0.031 kg', '8 kg'],
          right: 0,
          why: 'SE = 2/√64 = 2/8 = 0.25 kg. The 2 kg is for one package, not the mean of 64.',
        },
      },
      {
        solve: {
          title: 'A busy store',
          prompt: 'Orders have mean $40 and standard deviation $20. For the average of 100 orders, what is the probability it exceeds $44? Use P(Z < 2) = 0.9772.',
          answer: 0.0228,
          tolerance: 0.001,
          accept: ['2.28', '2.3'],
          hints: [
            'SE = 20/√100 = 2. Then z = (44 − 40)/2.',
            'z = 2, so the probability is 1 − 0.9772.',
          ],
          solution: 'SE = 20/√100 = 2. z = (44 − 40)/2 = 2. P(average > 44) = 1 − 0.9772 = 0.0228.',
          after: 'About 2 percent. You can now say how wrong an average is likely to be, and that is a skill.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you tell when a question needs the standard deviation of a total versus the standard error of an average?',
          example: 'A total uses √n × σ and an average uses σ/√n. I ask which one the question is about before I choose.',
        },
      },
    ],
    recap: [
      'Compare choices by mean and by spread. A higher expected value can come with a risk you cannot afford.',
      'For independent amounts, means add and variances add. The SD of a total of n is σ√n, not nσ.',
      'The standard error of an average is σ/√n. Use it, with the central limit theorem, for any question about a mean.',
      'Check your work by simulation: roll, flip or use a spreadsheet, and see whether the scatter matches the formula.',
    ],
    words: [
      { term: 'risk', means: 'how much the results of a single try can differ from the average' },
      { term: 'additivity of variance', means: 'for independent parts, the variance of the sum is the sum of the variances' },
      { term: 'simulation', means: 'trying a random process many times to see what it does' },
      { term: 'sure thing', means: 'a choice with no randomness at all, SD zero' },
    ],
    homework: {
      deed: 'Simulate averages with dice or a spreadsheet and check the formula',
      how: '1) Roll a die 25 times (or use =RANDBETWEEN(1,6) in 25 cells of a spreadsheet) and write the average. 2) Repeat for 10 rounds and note the spread of your 10 averages. 3) Compute the standard error 1.71/√25 = 0.34 and check whether most of your averages are within 0.7 of 3.5. 4) Save the sheet or paper as your record.',
      link: 'https://seeing-theory.brown.edu/basic-probability/index.html',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'math303-9',
    title: 'On the job: pricing an insurance policy',
    minutes: 14,
    goals: [
      'Turn claim counts and sizes into an expected cost per policy and a premium',
      'Explain why pooling many policies makes the total cost predictable',
      'Report a price to a manager with its assumptions and its uncertainty',
    ],
    steps: [
      {
        say: "Insurance is the oldest business built on probability. Today you are a junior analyst, and your manager has asked you to price a new policy.",
        board: {
          title: 'On the Job: Pricing a Policy',
          lines: [
            'Claim rate × average claim = expected cost',
            'Add costs and profit to reach a premium',
            'Pooling makes the total predictable',
            'Tell your manager the price and the doubt',
          ],
        },
      },
      { say: "The case: your company will sell one-year renter's insurance. Last year 20,000 renters were covered, 400 filed a claim, and claims averaged $3,000." },
      {
        say: 'First, the claim rate: 400 out of 20,000 is 2 percent. Then the expected cost per policy is the rate times the average claim: 0.02 × 3,000 = $60.',
        board: {
          title: 'The pure premium',
          lines: [
            'Claim rate = 400 / 20,000 = 0.02',
            'Average claim = $3,000',
            'Expected cost per policy = 0.02 × 3,000 = $60',
            'Actuaries call this the pure premium.',
          ],
        },
      },
      { say: "That $60 is the expected value from lesson two. On average each policy costs $60 in claims. Some cost nothing and a few cost thousands." },
      { say: 'You cannot charge $60. The company also pays staff, rent, software and taxes, and needs a profit. Those are loaded onto the price.' },
      {
        say: 'Say expenses are 25 percent of the premium and the profit target is 5 percent. Then claims may use only 70 percent of each premium dollar.',
        board: {
          title: 'From cost to price',
          lines: [
            'Claims share of premium: 100% − 25% − 5% = 70%',
            'Premium × 0.70 = expected claims',
            'Premium = 60 / 0.70 ≈ $85.71 a year',
            'Round up and check what rivals charge.',
          ],
        },
      },
      {
        check: {
          ask: 'Expected claims are $90 per policy. Expenses and profit take 40 percent of the premium. What premium does that need?',
          replies: ['$126', '$150', '$54', '$90'],
          right: 1,
          why: 'Claims may use 60 percent of the premium: 90 / 0.60 = $150. Adding 40 percent to $90 would give $126, which leaves expenses at only 29 percent of the price.',
        },
      },
      { say: 'Why can the company count on that average? Because of pooling. One renter\'s year is a gamble. Ten thousand renters\' years are close to a certainty.' },
      {
        say: 'Count claims in a pool of 10,000 policies. It is binomial with p = 0.02, so the mean is 200 and the SD is √(10,000 × 0.02 × 0.98) ≈ 14.',
        board: {
          title: 'Pooling, in numbers',
          lines: [
            '100 policies: mean 2 claims, SD 1.4  (70% swing)',
            '10,000 policies: mean 200, SD 14  (7% swing)',
            '1,000,000 policies: mean 20,000, SD 140  (0.7%)',
            'Relative risk shrinks like 1 / √n.',
          ],
        },
      },
      { say: 'This is the law of large numbers earning a salary. A tiny insurer can be ruined by one bad year. A giant one barely feels it.' },
      { say: "A caution: claim sizes vary, and one flood can hit many policies at once, so claims are not independent. Real actuaries model both. We keep it simple." },
      { pause: 'Any questions so far? Pooling is the idea that makes insurance work, so it is worth being sure of it.' },
      {
        solve: {
          title: 'Expected claim cost',
          prompt: 'A pet-insurance company covered 5,000 pets last year. 600 pets had a claim, and claims averaged $800. What is the expected claim cost per policy, in dollars?',
          answer: 96,
          unit: 'dollars',
          accept: ['$96', '96.00'],
          hints: [
            'The claim rate is 600 / 5,000.',
            'That is 0.12. Multiply by $800.',
          ],
          solution: 'Claim rate = 600/5,000 = 0.12. Expected cost = 0.12 × 800 = $96 per policy.',
        },
      },
      {
        solve: {
          title: 'The premium',
          prompt: 'The pet policy has expected claims of $96. Expenses take 20 percent of the premium and the profit target is 10 percent. What premium does that need, to the cent?',
          answer: 137.14,
          tolerance: 0.02,
          unit: 'dollars',
          accept: ['$137.14', '137'],
          hints: [
            'Claims may use 100% − 20% − 10% = 70% of the premium.',
            'Premium = 96 / 0.70.',
          ],
          solution: 'Claims share = 70 percent, so premium = 96 / 0.70 ≈ $137.14 a year.',
          after: 'And a good analyst would say that figure rests on one year of data.',
        },
      },
      {
        check: {
          ask: 'A pool of 2,500 policies, each with a 2 percent claim chance. About how much does the count of claims typically swing from its mean of 50?',
          replies: ['About 1', 'About 7', 'About 25', 'About 49'],
          right: 1,
          why: 'SD = √(2,500 × 0.02 × 0.98) = √49 = 7. So a typical year runs 50 plus or minus 7 claims, about 14 percent.',
        },
      },
      {
        say: "Tools: your data sits in Excel or Google Sheets, often called a loss run, a row for each claim. Use COUNTIF and AVERAGEIF for the rate and average.",
      },
      { say: "Insurers are regulated. In the U.S., each state reviews rates, which may not be unfairly discriminatory, and an actuary usually certifies them." },
      {
        code: {
          title: 'Email your manager',
          kind: 'write',
          prompt: 'Write the email to your manager: say the claim rate, the average claim, the expected cost per policy and the premium, and name one limit of the estimate.',
          starter: '',
          tests: [
            { name: 'between 60 and 150 words', words: [60, 150] },
            { name: 'states the 2 percent claim rate', uses: '2 ?(%|percent)' },
            { name: 'gives the $60 expected cost', uses: '\\$\\s?60\\b' },
            { name: 'gives a premium near $85', uses: '\\$\\s?85' },
            { name: 'names a limit or assumption', uses: 'assum|limit|one year|uncertain|only|caution' },
          ],
          hints: [
            'Open with the answer: the premium, then the reasons.',
            'Name your numbers: 2 percent claim rate, $3,000 average claim, $60 expected cost.',
            'End with one honest limit, such as only one year of data.',
          ],
          solution: 'Hi Dana,\n\nFor the new renter\'s policy I recommend a premium of about $85 a year. Last year 400 of 20,000 renters filed a claim, a 2 percent rate, and claims averaged $3,000. That gives an expected cost of $60 per policy. With expenses at 25 percent and a 5 percent profit target, claims can use 70 percent of the premium, so $60 / 0.70 is about $85.71.\n\nOne limit: this rests on a single year of data and assumes claims are independent. A big storm would break that assumption.\n\nThanks,\nSam',
          review: 'A good email leads with the recommendation, shows the numbers behind it in plain words, and names one honest limit of the estimate.',
          after: 'That is what a manager wants: the answer first, the reasoning short, the doubt stated.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does an insurer lose little sleep over one policy but a lot over a small pool?',
          example: 'One policy is a gamble. In a big pool the claims average out, so the total is close to the expected cost. A small pool swings widely.',
        },
      },
    ],
    recap: [
      'Expected cost per policy = claim rate × average claim. Actuaries call it the pure premium.',
      'A premium covers claims plus expenses and profit: premium = expected claims / (share of the price left for claims).',
      'Pooling shrinks relative risk like 1/√n, which is why big insurers are steadier than small ones.',
      'Tell a manager the price first, the numbers behind it next, and one honest limit last.',
    ],
    words: [
      { term: 'premium', means: 'the price a customer pays for insurance coverage' },
      { term: 'pure premium', means: 'expected claim cost per policy, before expenses and profit' },
      { term: 'claim rate', means: 'the share of policies that file a claim in a year' },
      { term: 'pooling', means: 'combining many independent risks so that the total becomes predictable' },
      { term: 'actuary', means: 'a professional who prices risk and keeps insurers solvent' },
      { term: 'loss run', means: 'a list of the claims a company has paid, used to price coverage' },
    ],
    homework: {
      deed: 'Price a one-year policy for something of yours, on paper or in a sheet',
      how: '1) Choose something insurable that you know about, such as a phone or bike. 2) Ask 5 friends or family whether theirs was lost, broken or stolen in the last year and what it cost, and write the claim rate and average cost. 3) Compute the expected cost per item and a premium with 30 percent for expenses and profit. 4) Write a three-sentence note naming one reason your tiny sample is shaky. Keep the page or sheet.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'math303-10',
    title: 'On the job: explaining a screening test',
    minutes: 14,
    goals: [
      'Fill in a 2 by 2 table of counts and read sensitivity, specificity and predictive values from it',
      'Say why the same test gives different meanings at different prevalence',
      'Explain a result in plain language without giving medical advice',
    ],
    steps: [
      {
        say: "Clinics, labs and health departments run on the idea from lesson one. Today you work as an analyst for a clinic, and you are asked to explain a test.",
        board: {
          title: 'On the Job: Reading a Screening Test',
          lines: [
            'A 2 × 2 table of counts tells the story',
            'Sensitivity, specificity, predictive value',
            'Prevalence changes what a positive means',
            'Explain it clearly. Leave advice to clinicians.',
          ],
        },
      },
      { say: "The case: a clinic says its screening test has 90 percent sensitivity and 95 percent specificity. Staff ask: if it is positive, how sure are we?" },
      {
        say: 'Two words first. Sensitivity is the share of sick people the test catches. Specificity is the share of healthy people it correctly clears.',
        board: {
          title: 'The words',
          lines: [
            'Sensitivity = true positives / all who are sick',
            'Specificity = true negatives / all who are healthy',
            'PPV = true positives / all positives',
            'NPV = true negatives / all negatives',
          ],
        },
      },
      { say: 'PPV and NPV are the ones a patient lives with. They answer: given my result, how likely is it right? Those two depend on how common the condition is.' },
      {
        say: 'Build the table with natural frequencies. Take 1,000 people, with 2 percent prevalence: 20 are sick and 980 are healthy. Fill in each cell.',
        board: {
          title: 'Per 1,000 people, prevalence 2%',
          lines: [
            'Sick: 20.  Caught (90%): 18.  Missed: 2.',
            'Healthy: 980.  Cleared (95%): 931.  Flagged: 49.',
            'All positives: 18 + 49 = 67',
            'PPV = 18 / 67 ≈ 27%      NPV = 931 / 933 ≈ 99.8%',
          ],
        },
      },
      { say: "So a positive is right about 27 percent of the time, and a negative almost always. Most positives are false alarms, since healthy people are so many." },
      {
        check: {
          ask: 'In that table, what does the 2 in "Missed: 2" represent?',
          replies: [
            'False positives',
            'Sick people the test failed to catch',
            'Healthy people cleared correctly',
            'People who tested positive',
          ],
          right: 1,
          why: 'They are sick but tested negative: false negatives. Sensitivity is 18 out of the 20 sick, so 90 percent.',
        },
      },
      { say: "Now change the group. The same test is used on patients with symptoms, where prevalence is 10 percent. Same sensitivity and specificity, new table." },
      {
        say: 'Per 1,000 people: 100 sick, 90 caught. 900 healthy, 45 wrongly flagged. Positives: 135. So PPV = 90 / 135 = 67 percent, up from 27.',
        board: {
          title: 'Same test, prevalence 10%',
          lines: [
            'Sick 100: caught 90, missed 10',
            'Healthy 900: cleared 855, flagged 45',
            'PPV = 90 / 135 ≈ 67%',
            'NPV = 855 / 865 ≈ 98.8%',
          ],
        },
      },
      { say: "The test did not change. Who gets tested did. So a screening for everyone and a test for patients with symptoms need different explanations." },
      { say: "Mistakes to avoid: calling sensitivity the chance a positive is right, quoting a PPV without its prevalence, and saying \"accurate\" with no numbers." },
      { pause: 'Any questions so far? These four words sound alike, so say any one back to me in plain language if you like.' },
      {
        solve: {
          title: 'Positive predictive value',
          prompt: 'A test has 90 percent sensitivity and 95 percent specificity. In a group of 1,000 people with 10 percent prevalence, what is the PPV, as a percent?',
          answer: 66.7,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['2/3', '67', '0.667'],
          hints: [
            'Sick: 100. True positives: 90. Healthy: 900.',
            'False positives: 5 percent of 900 = 45. PPV = 90 / (90 + 45).',
          ],
          solution: 'True positives = 90. False positives = 0.05 × 900 = 45. PPV = 90/135 = 2/3, about 66.7 percent.',
        },
      },
      {
        solve: {
          title: 'Negative predictive value',
          prompt: 'Same test and 1,000 people with 10 percent prevalence. What is the NPV, the chance a negative result is right? Give a percent.',
          answer: 98.8,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['0.988', '98.84'],
          hints: [
            'Healthy: 900. Cleared correctly: 95 percent of 900 = 855.',
            'Missed cases: 10 percent of 100 sick = 10. NPV = 855 / (855 + 10).',
          ],
          solution: 'True negatives = 855. False negatives = 10. NPV = 855/865 ≈ 98.84 percent.',
          after: 'A negative is reassuring here. A positive is a reason for a second test.',
        },
      },
      {
        check: {
          ask: 'The test is moved from a general screening to a clinic where far more patients are truly sick. What happens to the PPV?',
          replies: [
            'It stays the same, since the test is the same',
            'It falls, because there are more healthy people',
            'It rises, because a larger share of positives are true',
            'It cannot be known',
          ],
          right: 2,
          why: 'With more true cases and fewer healthy people, a larger share of the positives are real. The test is unchanged, but PPV depends on prevalence.',
        },
      },
      {
        say: "Tools and rules: build the table in a spreadsheet from de-identified counts, never names. U.S. health data is protected, so share the least needed.",
      },
      {
        say: "And the line you never cross: you explain what a result means in general. What to do about one person's result belongs to a clinician.",
      },
      {
        code: {
          title: 'A note for clinic staff',
          kind: 'write',
          prompt: 'Write a short note to clinic staff explaining that a positive on this screening test is often a false alarm, with the numbers, and where to send questions.',
          starter: '',
          tests: [
            { name: 'between 60 and 140 words', words: [60, 140] },
            { name: 'uses the 27 percent PPV', uses: '27 ?(%|percent)' },
            { name: 'mentions false alarms or false positives', uses: 'false (alarm|positive)' },
            { name: 'mentions prevalence or how common', uses: 'prevalence|common|rare' },
            { name: 'sends people to a clinician', uses: 'clinician|doctor|provider|nurse' },
          ],
          hints: [
            'Lead with the plain message: a positive is not a diagnosis.',
            'Use the numbers: about 27 of every 100 positives are truly sick when the condition is rare.',
            'Say who answers questions about a person\'s own result.',
          ],
          solution: 'Team,\n\nA quick note on our new screening test. When the condition is rare, about 2 in 100 people, a positive result is often a false alarm. About 27 percent of positives are truly sick, because so many healthy people are tested. A negative result is right more than 99 percent of the time.\n\nPlease describe a positive as a reason for a follow-up test, not a diagnosis. Questions about any patient\'s own result go to their clinician.\n\nThanks,\nSam',
          review: 'A good note states the PPV in plain numbers, explains why prevalence matters, and sends questions about individual results to a clinician.',
          after: 'Clear, numerate and careful about advice. That is the job.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a positive result on a screening test can be probably wrong, even when the test is accurate.',
          look: ['rare', 'healthy', 'false positive', 'prevalence', 'base rate', 'positive'],
          model: 'When a condition is rare, healthy people far outnumber sick ones. Even a small false-positive rate flags many healthy people, and they can outnumber the true cases among the positives.',
        },
      },
    ],
    recap: [
      'Sensitivity is the share of sick people caught. Specificity is the share of healthy people cleared.',
      'PPV and NPV answer how likely a result is right. They depend on prevalence, so quote the prevalence with them.',
      'Build a 2 × 2 table of counts per 1,000 people. Most of the arithmetic then disappears.',
      'Explain results in general terms, protect privacy, and leave advice about one person\'s result to a clinician.',
    ],
    words: [
      { term: 'sensitivity', means: 'the share of people with the condition whom the test catches' },
      { term: 'specificity', means: 'the share of people without the condition whom the test clears' },
      { term: 'prevalence', means: 'how common the condition is in the group tested' },
      { term: 'positive predictive value', means: 'the share of positive results that are truly positive (PPV)' },
      { term: 'false negative', means: 'a sick person whom the test missed' },
      { term: 'de-identified data', means: 'data with names and other identifiers removed' },
    ],
    homework: {
      deed: 'Fill a 2 by 2 table for a test with your own made-up numbers',
      how: '1) Pick a made-up test with a sensitivity (say 80%) and specificity (say 90%) and a prevalence (say 5%). 2) Draw the 2 by 2 table for 1,000 people and fill every cell. 3) Compute PPV and NPV. 4) Change the prevalence to 20% and recompute. 5) Write two plain sentences a friend could understand about why the PPV moved. This is practice with made-up numbers, never advice about any real test or person.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'math303-11',
    title: 'On the job: quality control and sampling plans',
    minutes: 14,
    goals: [
      'Compute the chance a lot is accepted under a simple sampling plan',
      'Set control limits for a defect-rate chart with the normal approximation',
      'Write a handoff note that reports a process honestly',
    ],
    steps: [
      {
        say: "Every factory and bakery asks one question: is this batch good enough? Today you are a quality technician at a plant that makes phone chargers.",
        board: {
          title: 'On the Job: Quality Control',
          lines: [
            'Sampling plan: test n units, accept if few defects',
            'The plan\'s chance of accepting good and bad lots',
            'Control chart: p̄ ± 3 standard errors',
            'Report it honestly. Never massage a number.',
          ],
        },
      },
      { say: "The case: a shipment of thousands of chargers arrives from a supplier. You cannot test them all. Your procedure says test 50 and judge the lot." },
      {
        say: 'A sampling plan is a rule. Test n = 50 chargers. If you find at most 1 defective, accept the lot. If you find 2 or more, reject it.',
        board: {
          title: 'The sampling plan',
          lines: [
            'Sample n = 50 chargers at random',
            'Accept the lot if defectives ≤ 1',
            'Reject if 2 or more',
            'Binomial: n = 50, p = the lot\'s true defect rate',
          ],
        },
      },
      { say: "Does this rule protect you? It depends how bad the lot truly is. Find the chance of accepting at each defect rate: that is the plan's fingerprint." },
      {
        say: 'If the lot is 2 percent defective: P(0) = 0.98^50 = 0.364. P(1) = 50 × 0.02 × 0.98^49 = 0.372. So P(accept) = 0.736.',
        board: {
          title: 'The chance of accepting',
          lines: [
            'True defect rate 2%:  P(accept) ≈ 0.736',
            'True defect rate 5%:  P(accept) ≈ 0.279',
            'True defect rate 10%: P(accept) ≈ 0.034',
            'Quality people draw this as an OC curve.',
          ],
        },
      },
      { say: "Read it as a manager would. A good lot of 2 percent is still rejected about a quarter of the time. A 10 percent lot is accepted only 3 percent." },
      {
        check: {
          ask: 'A plan tests 20 units and accepts only if there are no defectives. The lot is truly 5 percent defective. What is the chance it is accepted?',
          replies: ['0.05', '0.36', '0.64', '0.95'],
          right: 1,
          why: 'All 20 must be good: 0.95^20 ≈ 0.358. So even a lot with 5 percent bad units is accepted 36 percent of the time by this small sample.',
        },
      },
      { say: "Sampling plans are standardized. In the U.S., people often use ANSI/ASQ Z1.4, which tabulates plans by lot size and risk. You pick from the table." },
      {
        say: 'Now a different tool. Instead of one lot, you watch production over time. A control chart plots each hour\'s defect rate and flags a shift.',
      },
      {
        say: 'The center is the long-run rate p̄. Limits sit three standard errors out: p̄ ± 3√(p̄(1 − p̄)/n). A point outside means something changed.',
        board: {
          title: 'A control chart for defect rates',
          lines: [
            'Past rate p̄ = 0.03, each sample n = 200',
            'SE = √(0.03 × 0.97 / 200) ≈ 0.0121',
            'UCL = 0.03 + 3 × 0.0121 ≈ 0.066',
            'LCL = 0.03 − 0.036 < 0, so use 0',
          ],
        },
      },
      { say: 'So a sample of 200 with more than 13 defectives, a rate above 6.6 percent, is a signal. By chance alone, that happens less than one time in a hundred.' },
      { say: 'Be careful reading it. A single point in the limits is not proof the process is fine, and one point outside is a reason to look, not to blame anyone.' },
      { pause: 'Any questions so far? Sampling plans and control charts both use the binomial, but for different jobs: judging a lot, and watching a process.' },
      {
        solve: {
          title: 'Accepting a good lot',
          prompt: 'A plan tests 50 chargers and accepts the lot if at most 1 is defective. The lot is truly 2 percent defective. What is the probability it is accepted? Give a decimal.',
          answer: 0.7358,
          tolerance: 0.002,
          accept: ['73.58', '73.6', '0.74'],
          hints: [
            'Binomial, n = 50, p = 0.02. Accept means 0 or 1 defective.',
            'P(0) = 0.98^50 ≈ 0.3642. P(1) = 50 × 0.02 × 0.98^49 ≈ 0.3716.',
          ],
          solution: 'P(0) = 0.98^50 ≈ 0.3642. P(1) = 50 × 0.02 × 0.98^49 ≈ 0.3716. P(accept) = 0.3642 + 0.3716 ≈ 0.7358.',
        },
      },
      {
        solve: {
          title: 'The upper control limit',
          prompt: 'A line has a long-run defect rate of 3 percent, sampled in groups of 200. What is the upper control limit, p̄ + 3 standard errors, as a decimal?',
          answer: 0.0662,
          tolerance: 0.001,
          accept: ['6.6', '6.62', '0.066'],
          hints: [
            'SE = √(0.03 × 0.97 / 200).',
            'SE ≈ 0.01206. Then 0.03 + 3 × 0.01206.',
          ],
          solution: 'SE = √(0.03 × 0.97/200) = √0.0001455 ≈ 0.01206. UCL = 0.03 + 3(0.01206) ≈ 0.0662.',
          after: 'Anything above about 6.6 percent in a sample of 200 is worth a look.',
        },
      },
      {
        check: {
          ask: 'This hour\'s sample of 200 chargers has a defect rate of 8 percent, above the 6.6 percent limit. What is the right first move?',
          replies: [
            'Ignore it, since one point means little',
            'Fire the operator on duty',
            'Flag it and look for what changed, such as a machine, a batch or a supplier',
            'Quietly redo the sample until it passes',
          ],
          right: 2,
          why: 'A point outside the limits is a signal to investigate the cause. Blaming a person is unfair, and redoing a sample until it passes is falsifying the record.',
        },
      },
      {
        say: "Ethics matter most. A quality record is a legal and safety document: report what you measured, stop the line for safety, never adjust a number.",
      },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'Write a handoff note to the next shift lead: today\'s sample result, that it is above the control limit, what you did, and what to check next.',
          starter: '',
          tests: [
            { name: 'between 50 and 130 words', words: [50, 130] },
            { name: 'gives the 8 percent defect rate', uses: '8 ?(%|percent)' },
            { name: 'mentions the control limit', uses: 'limit|control' },
            { name: 'says what was done or flagged', uses: 'flag|stop|hold|quarantin|checked|inspect' },
            { name: 'names a next step', uses: 'next|please|check|investigat|recheck' },
          ],
          hints: [
            'Say the facts first: sample size, defect rate, the limit.',
            'Say what you did: held the lot, flagged the line, nothing hidden.',
            'End with the next shift\'s first task.',
          ],
          solution: 'Hi Priya,\n\nThe 2 PM sample of 200 chargers on line 3 had 16 defectives, an 8 percent rate. That is above our 6.6 percent control limit. I held the last two pallets and flagged the line for a check. I have not changed any records.\n\nPlease check the cable-crimping machine first, then recheck a fresh sample of 200 at the start of your shift. I will be reachable until 6.\n\nThanks,\nSam',
          review: 'A good handoff gives the facts with their numbers, says what was done, and leaves the next person one clear task, with nothing hidden.',
          after: 'Facts, action, next step. A handoff the next shift can act on.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how does a sampling plan differ from a control chart, and what is each one for?',
          example: 'A sampling plan decides whether to accept one lot. A control chart watches a process over time and flags a shift.',
        },
      },
    ],
    recap: [
      'A sampling plan tests n units and accepts a lot if defectives are at most c. The chance of accepting comes from the binomial.',
      'Good lots are sometimes rejected and bad lots sometimes accepted. The OC curve shows both risks for every defect rate.',
      'A control chart sets limits at p̄ ± 3√(p̄(1 − p̄)/n). A point outside the limits is a signal to investigate.',
      'Quality records are honest records: report what you measured, stop the line for safety, and never adjust a number.',
    ],
    words: [
      { term: 'sampling plan', means: 'a rule that says how many units to test and how many defects to allow' },
      { term: 'defective', means: 'a unit that fails the standard it must meet' },
      { term: 'OC curve', means: 'a graph of the chance a lot is accepted against its true defect rate' },
      { term: 'control chart', means: 'a time plot of a measure with upper and lower limits to flag changes' },
      { term: 'control limit', means: 'the boundary, usually three standard errors out, past which a point is a signal' },
      { term: 'quarantine', means: 'to set a suspect lot aside so it cannot ship' },
    ],
    homework: {
      deed: 'Run a small quality check on something in your own home',
      how: '1) Choose a batch you own: 40 pens, 50 coins, or the last 30 apps you installed. 2) Define "defective" in one line, like "pen does not write", and test 20 at random using a die or a random-number list. 3) Write the count and the rate. 4) Compute the chance the whole batch would be accepted under "accept if 0 defects in 20" if the true rate were 5 percent (0.95^20 ≈ 0.36). 5) Keep the page with your definition and counts.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'math303-12',
    title: 'On the job: planning and reporting a survey',
    minutes: 14,
    goals: [
      'Find the sample size a survey needs for a chosen margin of error',
      'Report a result with its margin, and judge whether it settles a question',
      'Name the non-sampling traps that can ruin a survey of any size',
    ],
    steps: [
      {
        say: "Polls, customer surveys and patient feedback all run on one calculation. Today you plan a survey for a client, then report it honestly.",
        board: {
          title: 'On the Job: Plan and Report a Survey',
          lines: [
            'Pick the margin first, then compute n',
            'Report: result, margin, method, dates',
            'Does the interval settle the question?',
            'Bias and wording can beat any sample size',
          ],
        },
      },
      { say: "The case: a city office asks what share of residents support a new bus line. They want a number to quote, and ask how many people to survey." },
      {
        say: 'You do not guess n. You choose the margin of error you can live with, and the formula gives n. Assume the worst case, p = 0.5.',
        board: {
          title: 'The sample size formula',
          lines: [
            'n = z² × p(1 − p) / E²',
            'z = 1.96 for 95% confidence, worst case p = 0.5',
            'For E = 0.04: n = 3.8416 × 0.25 / 0.0016 ≈ 600.25',
            'Always round UP: n = 601 people',
          ],
        },
      },
      { say: "Round up, never down: rounding down makes the margin a bit bigger than promised. And n is the answers you need, not the people you ask." },
      { say: 'People do not all reply. If about half respond, you must contact roughly twice as many. Plan for that before you start.' },
      {
        check: {
          ask: 'The client wants a margin of 3 points instead of 4. Roughly how does the needed sample change?',
          replies: [
            'It falls, because the margin is smaller',
            'It stays the same',
            'It nearly doubles, since n depends on 1 / E²',
            'It rises by one quarter',
          ],
          right: 2,
          why: 'n goes with 1/E². From 4 to 3 points: (4/3)² ≈ 1.78, so about 1,067 instead of 600. A tighter margin is expensive.',
        },
      },
      { say: 'The survey is done. 800 residents answered, and 54 percent support the bus line. How should you report it? The margin first.' },
      {
        say: "SE = √(0.54 × 0.46 / 800) ≈ 0.0176. Times 1.96, the margin is about 3.5 points. So the estimate is 54 percent, plus or minus 3.5.",
        board: {
          title: 'Reporting a result',
          lines: [
            'SE = √(0.54 × 0.46 / 800) ≈ 0.0176',
            'Margin = 1.96 × 0.0176 ≈ 3.5 points',
            'Interval: 50.5% to 57.5%',
            'The whole interval is above 50%.',
          ],
        },
      },
      { say: "The whole interval sits above 50 percent, so you can say a majority likely supports it. With fewer answers, the same 54 might not settle it." },
      {
        say: "Suppose only 400 had answered, 52 percent for. The margin is 4.9 points: 47.1 to 56.9. That straddles 50, so it is too close to call.",
      },
      {
        say: 'Honest reporting names the method too: how people were picked, the dates, the wording of the question, the number who answered, and the margin.',
        board: {
          title: 'A report a client can trust',
          lines: [
            'How: random sample from the voter or address list',
            'When: dates the survey ran',
            'Question: the exact wording asked',
            'n answered, margin of error, confidence level',
          ],
        },
      },
      {
        say: "And the traps no formula fixes: leading questions, samples of only those who choose to answer, lists that leave people out. Size cannot cure bias.",
      },
      { pause: 'Any questions so far? The margin of error only counts random sampling luck. It says nothing of wording and bias, so keep those in mind.' },
      {
        solve: {
          title: 'How many people?',
          prompt: 'A survey wants a margin of error of 3 percentage points at 95% confidence, assuming p = 0.5. What sample size does it need? Round up to a whole number.',
          answer: 1068,
          tolerance: 3,
          unit: 'people',
          accept: ['1067', '1,068'],
          hints: [
            'n = 1.96² × 0.5 × 0.5 / 0.03².',
            '3.8416 × 0.25 = 0.9604, and 0.03² = 0.0009. Divide, then round up.',
          ],
          solution: 'n = 3.8416 × 0.25 / 0.0009 = 0.9604 / 0.0009 ≈ 1,067.1. Rounded up: 1,068 people.',
        },
      },
      {
        solve: {
          title: 'The margin of error',
          prompt: 'In a poll of 800 people, 54 percent say yes. What is the margin of error at 95% confidence, in percentage points? Round to one decimal.',
          answer: 3.5,
          tolerance: 0.1,
          unit: 'points',
          accept: ['3.45', '0.035'],
          hints: [
            'SE = √(0.54 × 0.46 / 800).',
            'SE ≈ 0.0176. Multiply by 1.96 and convert to points.',
          ],
          solution: 'SE = √(0.2484/800) = √0.0003105 ≈ 0.01762. Margin = 1.96 × 0.01762 ≈ 0.0345, about 3.5 points.',
          after: 'So the interval is 50.5 to 57.5 percent: it clears 50, narrowly.',
        },
      },
      {
        check: {
          ask: 'A poll of 400 finds 52 percent in favor, margin about 4.9 points. What can you honestly say?',
          replies: [
            'A majority is in favor, since 52 is above 50',
            'The question is too close to call from this sample',
            'Opinion is exactly split at 50 percent',
            'The poll is useless and should be thrown away',
          ],
          right: 1,
          why: 'The interval runs from 47.1 to 56.9, so 50 is inside it. Opinion could be a bit below or above half. The poll tells you something, just not who is ahead.',
        },
      },
      {
        say: "Tools and rules: build the survey in Google Forms, keep answers in a Sheet, state its purpose, keep it anonymous, and never push people to an answer.",
      },
      {
        code: {
          title: 'The results paragraph',
          kind: 'write',
          prompt: 'Write the results paragraph for the city office: the 54 percent, the margin, the sample, what it means for the question, and one limit.',
          starter: '',
          tests: [
            { name: 'between 60 and 140 words', words: [60, 140] },
            { name: 'gives the 54 percent', uses: '54 ?(%|percent)' },
            { name: 'gives the margin near 3.5', uses: '3\\.5|3\\.4|3\\.6' },
            { name: 'gives the sample size 800', uses: '800' },
            { name: 'names a limit such as bias or wording', uses: 'bias|wording|question|nonrespons|did not respond|limit|only' },
          ],
          hints: [
            'Start with the headline number and its margin together.',
            'Give n and the confidence level, then what the interval means for the question.',
            'End with one honest limit the margin does not cover.',
          ],
          solution: 'In our survey of 800 residents, 54 percent said they support the new bus line. The margin of error is about 3.5 percentage points at 95 percent confidence, so the true share is probably between 50.5 and 57.5 percent. Because the whole range is above 50 percent, a majority likely supports the line.\n\nOne limit: the margin covers only random sampling. If people who dislike buses were less likely to respond, or if the question\'s wording nudged answers, the real support could differ.',
          review: 'A good paragraph gives the result and margin together, says what they mean for the question, and names a limit that the margin does not cover.',
          after: 'That paragraph could be read aloud at a council meeting. It is true, specific and honest.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a margin of error cover, and what does it leave out?',
          example: 'It covers luck in who got sampled. It does not cover bad wording, a biased list, or people who would not answer.',
        },
      },
    ],
    recap: [
      'To plan a survey, pick the margin E, then n = z² p(1 − p) / E², with p = 0.5 as the worst case. Round up.',
      'Halving the margin needs four times the people, and non-response means contacting more than you need.',
      'Report the result with its margin, then ask whether the interval clears the line that matters. If it straddles it, say too close to call.',
      'The margin covers only sampling luck. Wording, who answers and who is left off the list can bias a survey of any size.',
    ],
    words: [
      { term: 'confidence level', means: 'how often the method captures the truth, usually 95 percent' },
      { term: 'interval', means: 'the range from the estimate minus the margin to the estimate plus the margin' },
      { term: 'non-response', means: 'people who were asked but did not answer, who may differ from those who did' },
      { term: 'leading question', means: 'a question worded to push people toward one answer' },
      { term: 'worst case', means: 'p = 0.5, where the spread of a yes-or-no answer is largest' },
      { term: 'random sample', means: 'a group chosen by chance so every member has a known chance of being picked' },
    ],
    homework: {
      deed: 'Plan and run a tiny survey of 10 people, then report it honestly',
      how: '1) Choose a question about your school, workplace or neighborhood with a yes-or-no answer. 2) Write the exact wording, neutral and short. 3) Ask 10 willing people and record yes or no. 4) Compute the share and its margin: 1.96 × √(p(1 − p)/10), which will be huge, and write that down. 5) Write 3 sentences reporting it, including the margin and why 10 is too few to settle anything. Ask only people who agree, and keep the answers anonymous.',
      link: 'https://www.pewresearch.org/methods/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'math303-13',
    title: 'Project: plan your Arrival Count',
    minutes: 13,
    goals: [
      'Choose a real thing that arrives at random and define exactly what counts as an event',
      'Choose a window and a number of windows, and say how precise the rate will be',
      'Write down your assumptions and your prediction before you collect anything',
    ],
    steps: [
      {
        say: "This last unit is one project, yours to keep. You will count something that arrives at random in your life and test whether Poisson fits it.",
        board: {
          title: 'Project: The Arrival Count',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: collect the counts and fit the model',
            'Lesson 15: check the fit and improve it',
            'Lesson 16: finish it, show it, name it on a résumé',
          ],
        },
      },
      { say: 'A real scientist or analyst begins here too. Before any data, there is a question, a definition, a plan and a prediction. The plan is half the work.' },
      {
        say: "Pick the subject: countable, frequent and safe to watch. Cars passing a window, birds at a feeder, customers through a door at work.",
        board: {
          title: 'A good subject',
          lines: [
            'Countable: you can tell when one event happens',
            'Frequent: a few events in each short window',
            'Safe: you watch from a window, bench or desk',
            'Yours: it matters to something in your life',
          ],
        },
      },
      { say: 'Your own phone works too: count the notifications you receive. Count only your own. Never record other people\'s messages or names.' },
      { say: 'Next, define the event exactly. "A car passes the lamp post" can be counted by anyone. "Heavy traffic" cannot. Write what counts and what does not.' },
      { say: 'Then the window. Choose a length so the average count is about 2 to 6. Too short and most windows are zero. Too long and the counts are big and dull.' },
      {
        say: 'How many windows? The rate estimate is the average count, and its standard error is √(λ/n). More windows make it sharper, slowly.',
        board: {
          title: 'How precise will the rate be?',
          lines: [
            'SE of the rate = √(λ / n)',
            'λ ≈ 3 per window, n = 20 windows',
            'SE = √(3 / 20) ≈ 0.39',
            '95% margin ≈ 2 × 0.39 ≈ ±0.8 per window',
          ],
        },
      },
      {
        check: {
          ask: 'You expect about 4 events per window and plan 16 windows. About what is the standard error of the average count?',
          replies: ['0.25', '0.5', '1', '2'],
          right: 1,
          why: 'SE = √(λ/n) = √(4/16) = √0.25 = 0.5. Quadrupling to 64 windows would halve it to 0.25.',
        },
      },
      {
        say: "Write down your assumptions: events arrive independently and the rate stays steady. Traffic at 8 AM and at 2 PM breaks the second one.",
        board: {
          title: 'The plan page',
          lines: [
            'Question: how many events per window, and is it Poisson?',
            'Event: exactly what counts',
            'Window length and number of windows',
            'Assumptions, and your prediction written first',
          ],
        },
      },
      { say: 'Predict before you count. Under Poisson the variance equals the mean, and P(0) is e^(−λ). A prediction written first cannot be bent to fit afterward.' },
      {
        say: "Fix the rules now: no stopping early because counts look odd, no changing your definition halfway, no counting only when it looks busy.",
        board: {
          title: 'Bias traps to rule out',
          lines: [
            'Counting only when it looks busy',
            'Stopping early or extending until it looks right',
            'Changing the definition midway',
            'Missing events while you look away',
          ],
        },
      },
      {
        say: 'Safety and privacy. Watch from a window, a bench or your own screen, and never stand in a road. Record numbers only: no names, plates or photos.',
      },
      {
        check: {
          ask: 'A friend counts buses in 5-minute windows, half at 8 AM rush hour and half at 2 PM. Which assumption is in danger?',
          replies: [
            'Independence of the buses',
            'That the rate is the same in every window',
            'That counts are whole numbers',
            'That a bus is a vehicle',
          ],
          right: 1,
          why: 'Rush hour and mid-afternoon have different rates, so a single λ does not fit all windows. Mixing them is like mixing two Poisson processes.',
        },
      },
      { say: "Treat your pilot as a rehearsal. Run three windows, fix what was awkward in the definition or the spot, and only then begin the real counting." },
      { pause: 'Any questions so far? Pick your subject while we talk. If you tell me what you have in mind, we can check it is countable and safe.' },
      {
        solve: {
          title: 'How many windows?',
          prompt: 'Your pilot counts in three windows were 2, 4 and 3. Treat the average as λ. How many windows would make the standard error √(λ/n) at most 0.3? Round up to a whole number.',
          answer: 34,
          unit: 'windows',
          hints: [
            'The average is 3. Solve √(3/n) = 0.3, which gives 3/n = 0.09.',
            'n = 3 / 0.09 ≈ 33.3. Round up.',
          ],
          solution: 'λ ≈ (2 + 4 + 3)/3 = 3. Need √(3/n) ≤ 0.3, so n ≥ 3/0.09 ≈ 33.3. Round up: 34 windows.',
          after: 'That is a lot of counting. A real plan trades precision against your time, and says so.',
        },
      },
      {
        solve: {
          title: 'Empty windows',
          prompt: 'With λ = 3 per window, about how many empty windows (zero events) do you expect among 20? Round to one decimal.',
          answer: 1,
          tolerance: 0.05,
          accept: ['1.0', '0.996'],
          hints: [
            'P(0 events) = e^(−3) ≈ 0.0498.',
            'Multiply by 20 windows.',
          ],
          solution: 'P(0) = e^(−3) ≈ 0.0498. Over 20 windows, 20 × 0.0498 ≈ 1.0 empty window.',
          after: 'Write that prediction down. In lesson 14 you will see if reality agrees.',
        },
      },
      {
        code: {
          title: 'Write your plan page',
          kind: 'write',
          prompt: 'Write your plan: the subject and question, what counts as an event, the window and number of windows, one assumption, and your prediction.',
          starter: '',
          tests: [
            { name: 'between 70 and 170 words', words: [70, 170] },
            { name: 'names the event definition', uses: 'count|event' },
            { name: 'gives the window length', uses: 'window|minute' },
            { name: 'states an assumption', uses: 'assum|independent|constant|same rate' },
            { name: 'states a prediction', uses: 'predict|expect' },
          ],
          hints: [
            'Say what you are counting and why, in one sentence.',
            'Give the window (for example 2 minutes) and how many windows you will do.',
            'End with a prediction: your expected average and the share of empty windows.',
          ],
          solution: 'Question: how many cars pass my window in a 2-minute window, and do the counts follow a Poisson model? An event is any car that passes the lamp post while I watch; bikes and trucks are not counted. I will count 20 windows of 2 minutes each, all on weekday afternoons from 3 to 4 PM. I assume cars arrive independently and the rate stays the same across the hour. My pilot suggests about 3 per window, so I predict an average near 3 and about one empty window out of 20. I also predict the variance will be close to the mean.',
          review: 'A good plan defines the event exactly, fixes the window and number of windows, names the assumptions, and gives a prediction written before the data.',
          after: 'That page is your contract with yourself. Nothing changes it until the data is in.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you write the prediction before you collect the data?',
          example: 'So I cannot bend it to fit what I see. A prediction made first is a fair test.',
        },
      },
    ],
    recap: [
      'A good subject is countable, frequent, safe and yours. Define the event so anyone could count it the same way.',
      'Choose a window with an average count of about 2 to 6, and enough windows that √(λ/n) is acceptably small.',
      'State your assumptions, independence and a steady rate, and your prediction before you collect anything.',
      'Fix the rules in advance and keep to them. Protect safety and privacy: numbers only, from a safe place.',
    ],
    words: [
      { term: 'event definition', means: 'an exact rule for what counts as one event, written before counting' },
      { term: 'window', means: 'one equal slice of time or space in which you count events' },
      { term: 'pilot', means: 'a small trial run used to check a plan and estimate the rate' },
      { term: 'assumption', means: 'something you take to be true so a model can be used' },
      { term: 'prediction', means: 'a result you state in advance so the data can test it' },
    ],
    homework: {
      deed: 'Write your Arrival Count plan and count three pilot windows',
      how: '1) Choose your subject from a window, bench or desk: cars past a window, birds at a feeder, your own notifications. 2) Write one page: your question, exactly what counts as an event, the window length (try 2 minutes), the number of windows (aim for 20), your assumptions and your prediction. 3) Count 3 pilot windows and write the three counts. 4) Check that the average is about 2 to 6, and change the window if it is not. Stay out of roads, count numbers only, and keep the page.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'math303-14',
    title: 'Project: collect the counts and fit the model',
    minutes: 14,
    goals: [
      'Collect counts exactly as planned and compute the average rate and its precision',
      'Tabulate observed counts and compute the counts a Poisson model predicts',
      'Compute the variance-to-mean ratio as a first test of the fit',
    ],
    steps: [
      {
        say: "Plan done, now the doing. Collecting takes discipline: same place, same window, same definition. Then three calculations turn counts into a model.",
        board: {
          title: 'Project: Collect and Fit',
          lines: [
            'Count exactly as planned',
            'Step 1: the rate and its precision',
            'Step 2: observed against expected counts',
            'Step 3: variance against mean',
          ],
        },
      },
      { say: 'Collect with a simple sheet: window number, start time, count. Write each count the moment its window ends, so you do not rely on memory.' },
      { say: "If something interrupts a window, mark it and discard it. Never fill in a count from memory, and never drop a window just because it looks odd." },
      {
        say: 'Here is a sample data set of 20 windows. Yours will differ. The counts: 2, 4, 3, 1, 5, 3, 2, 6, 3, 4, 2, 3, 0, 3, 4, 2, 5, 3, 1, 4.',
        board: {
          title: 'Step 1: the rate',
          lines: [
            'Total events = 60, windows n = 20',
            'Rate λ̂ = 60 / 20 = 3.0 per window',
            'Sheets: =AVERAGE(B2:B21)',
            'SE = √(3.0 / 20) ≈ 0.39',
          ],
        },
      },
      { say: 'That is your estimate: about 3.0 events per window, give or take 0.8 at 95 percent. Now ask whether the Poisson shape fits, not just its average.' },
      {
        say: 'Step two. Tally how many windows had 0 events, 1, 2 and so on. In a spreadsheet, COUNTIF(range, k) counts the windows with exactly k.',
        board: {
          title: 'Step 2: observed counts',
          lines: [
            'Events per window:  0   1   2   3   4   5   6+',
            'Windows observed:   1   2   4   6   4   2   1',
            'That adds to 20 windows.',
            'Now: what would Poisson predict?',
          ],
        },
      },
      {
        say: 'Under Poisson, the expected number of windows with k events is n × e^(−λ) λ^k / k!. In Sheets that is =20*POISSON.DIST(k, 3, FALSE).',
        board: {
          title: 'Expected under Poisson, λ = 3, n = 20',
          lines: [
            'Events per window:  0    1    2    3    4    5    6+',
            'Windows expected:  1.0  3.0  4.5  4.5  3.4  2.0  1.7',
            'Observed:          1    2    4    6    4    2    1',
            'For 6+, expected = 20 × (1 − sum of P(0)…P(5)).',
          ],
        },
      },
      { say: 'Compare by eye. Both peak at 3 and thin out at the ends. Gaps of one or two windows, like 6 against 4.5, are ordinary noise in only 20 windows.' },
      { say: "Step three, a sharper test. Poisson has variance equal to its mean, so divide the variance of your counts by their mean. Near 1 is a good sign." },
      {
        say: 'In Sheets, VAR.S gives the sample variance. Here the variance is about 2.21 and the mean is 3.0, so the ratio is 0.74.',
        board: {
          title: 'Step 3: variance against mean',
          lines: [
            'Ratio = variance / mean = 2.21 / 3.0 ≈ 0.74',
            'About 1: consistent with Poisson',
            'Well above 1: bursts or a changing rate',
            'Well below 1: events more regular than chance',
          ],
        },
      },
      {
        check: {
          ask: 'Your 20 counts have mean 5 and variance 5.4. What does the variance-to-mean ratio suggest?',
          replies: [
            'It is about 1.1, so the counts are consistent with Poisson',
            'It is about 27, so the counts are bursty',
            'It is 0.9, which proves the model is exactly right',
            'The ratio means nothing without more windows',
          ],
          right: 0,
          why: '5.4 / 5 ≈ 1.08, close to 1. That is consistent with Poisson. It does not prove it, since a close ratio is only one check, but it gives no sign of trouble.',
        },
      },
      {
        check: {
          ask: 'A window has 0 events, and your rate is 3 per window. Is that a surprise?',
          replies: [
            'Yes, so the window must be a mistake',
            'No, empty windows happen about 5 percent of the time at λ = 3',
            'Yes, a rate of 3 means no window can be empty',
            'No, empty windows happen about half the time',
          ],
          right: 1,
          why: 'P(0) = e^(−3) ≈ 0.05, about one window in twenty. An average of 3 does not mean every window has 3. Never delete a window for being low.',
        },
      },
      { say: "A reminder on honesty: your prediction from lesson 13 stands. If the data disagree with it, that is a finding, and it goes in the report." },
      { say: "Write the date, time and place beside the sheet. Anyone who repeats your study, even you next month, needs exactly that." },
      { pause: 'Any questions so far? Tell me if the spreadsheet steps, COUNTIF and POISSON.DIST, are unclear. A quick example in the sheet clears it up.' },
      {
        solve: {
          title: 'The rate',
          prompt: 'Your counts in ten windows were 4, 2, 5, 3, 3, 6, 2, 4, 1, 5. What is the estimated rate, the average events per window?',
          answer: 3.5,
          tolerance: 0.01,
          unit: 'per window',
          hints: [
            'Add the ten counts.',
            'The total is 35. Divide by 10.',
          ],
          solution: 'Total = 4 + 2 + 5 + 3 + 3 + 6 + 2 + 4 + 1 + 5 = 35. Rate = 35/10 = 3.5 per window.',
        },
      },
      {
        solve: {
          title: 'Predicted empty windows',
          prompt: 'Your rate is 2.5 per window over 24 windows. How many empty windows does Poisson predict? Round to one decimal.',
          answer: 2,
          tolerance: 0.05,
          accept: ['1.97', '1.9', '2.0'],
          hints: [
            'P(0 events) = e^(−2.5) ≈ 0.0821.',
            'Multiply by 24 windows.',
          ],
          solution: 'P(0) = e^(−2.5) ≈ 0.08208. Expected empty windows = 24 × 0.08208 ≈ 1.97, about 2.',
        },
      },
      {
        solve: {
          title: 'Variance against mean',
          prompt: 'Four windows had counts 1, 3, 3 and 5. Compute the sample variance (divide by n − 1) and then the ratio variance divided by mean. Give the ratio to two decimals.',
          answer: 0.89,
          tolerance: 0.01,
          accept: ['8/9', '0.889'],
          hints: [
            'The mean is 3. Squared gaps from the mean: 4, 0, 0, 4.',
            'Variance = 8 / 3 ≈ 2.667. Divide by the mean, 3.',
          ],
          solution: 'Mean = 3. Squared gaps: 4, 0, 0, 4, total 8. Sample variance = 8/3 ≈ 2.667. Ratio = 2.667/3 ≈ 0.89.',
          after: 'Close to 1. With only four windows, though, it tells you very little.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three calculations you do on your counts, and what does each tell you?',
          example: 'The average gives the rate. Observed against expected shows the shape. Variance against mean tests whether spread matches Poisson.',
        },
      },
    ],
    recap: [
      'Count exactly as planned, write each count at once, and never invent or drop windows to make the data look tidy.',
      'The rate is the average count, with standard error √(λ̂/n).',
      'Expected windows with k events: n × e^(−λ̂) λ̂^k / k!. In Sheets, =n*POISSON.DIST(k, λ̂, FALSE).',
      'For Poisson, variance equals mean, so the ratio of variance to mean should be near 1.',
    ],
    words: [
      { term: 'tally', means: 'a running count kept as you go, such as a mark for each window' },
      { term: 'observed count', means: 'what you actually saw: the number of windows with k events' },
      { term: 'expected count', means: 'what a model predicts: n times the model\'s probability of k' },
      { term: 'rate estimate', means: 'the average events per window, written λ̂' },
      { term: 'variance-to-mean ratio', means: 'variance divided by mean: about 1 for Poisson data' },
    ],
    homework: {
      deed: 'Collect your counts and build the observed-versus-expected table',
      how: '1) Follow your plan from lesson 13 and count up to 20 windows (about 40 minutes of watching if your window is 2 minutes; spread it over two sittings if you like). Record each count at once. 2) Type the counts into a spreadsheet and compute the average (the rate) and its standard error √(rate/n). 3) Tally how many windows had 0, 1, 2 and so on, and compute the expected numbers with =n*POISSON.DIST(k, rate, FALSE). 4) Compute variance divided by mean. Save the sheet. Watch only from a safe place.',
      link: 'https://support.google.com/docs/table/25273',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'math303-15',
    title: 'Project: check the fit and improve the study',
    minutes: 14,
    goals: [
      'Judge whether observed and expected counts, and the variance ratio, are consistent with Poisson',
      'Test whether the rate drifted by comparing the first and second halves',
      'Choose an improvement that makes the study more trustworthy, and say what it would cost',
    ],
    steps: [
      {
        say: "A model that fits once proves little. Today you try to break your own result. If it survives honest attacks, you can trust it.",
        board: {
          title: 'Project: Check and Improve',
          lines: [
            'Check 1: observed against expected',
            'Check 2: the variance-to-mean ratio',
            'Check 3: did the rate drift?',
            'Check 4: was the counting honest?',
          ],
        },
      },
      { say: "Check one is the shape. Where do observed and expected differ most? One or two windows is noise. Five windows in a 20-window study deserves a look." },
      { say: 'Check two is the ratio. By chance, the ratio of variance to mean wobbles even for a perfect Poisson. That wobble shrinks as you add windows.' },
      {
        say: 'A rough guide: the ratio\'s typical wobble is about √(2/(n−1)). Allow two of them either side of 1. For 20 windows, that is about 0.35 to 1.65.',
        board: {
          title: 'How far from 1 is too far?',
          lines: [
            'Typical wobble ≈ √(2 / (n − 1))',
            'n = 20: √(2/19) ≈ 0.32',
            'Rough range: 1 ± 2 × 0.32 ≈ 0.35 to 1.65',
            'A guide, not a formal test.',
          ],
        },
      },
      { say: 'Our sample ratio of 0.74 is well inside. A ratio of 2.5 would not be: that often means events come in bursts, like buses bunching.' },
      { say: 'Check three asks whether the rate drifted. Compare the first half of the windows with the second half. A big gap means a single λ is wrong.' },
      {
        say: 'In our sample, the first ten windows total 33 and the last ten total 27. Means 3.3 and 2.7. The difference, 0.6, needs a standard error to judge.',
        board: {
          title: 'Did the rate drift?',
          lines: [
            'First half mean 3.3, second half mean 2.7',
            'SE of the difference = √(3.3/10 + 2.7/10)',
            '= √0.6 ≈ 0.77',
            '0.6 is under one SE: no sign of drift',
          ],
        },
      },
      { say: "A difference's standard error comes from adding variances, as in lesson eight. For a Poisson half, its mean's variance is rate over windows." },
      {
        check: {
          ask: 'First-half mean is 4.0 and second-half mean 2.0, ten windows each. The SE of the difference is about 0.77. Is that drift worth worrying about?',
          replies: [
            'No, the halves are almost equal',
            'Yes, the gap of 2 is about 2.6 standard errors',
            'No, because Poisson rates never drift',
            'Yes, but only if you have 100 windows',
          ],
          right: 1,
          why: '2.0 / 0.77 ≈ 2.6 SEs, beyond what chance usually gives. Something probably changed over the session, like the time of day, so one λ is a poor summary.',
        },
      },
      { say: "Check four is honest counting. Did you ever look away? Miscounts look just like noise, so re-count a short stretch with someone else." },
      {
        say: "Now improve. A high ratio calls for splitting by time of day, mostly zeros for a longer window, a drifting rate for counting at a fixed time.",
        board: {
          title: 'Fixes that match the problem',
          lines: [
            'Ratio too high: split by time of day, fit each part',
            'Mostly zeros: lengthen the window',
            'Rate drifts: count at one fixed time of day',
            'Too imprecise: add windows, 4× for half the SE',
          ],
        },
      },
      { say: "More windows help, but slowly. Halving the standard error takes four times the windows: the σ/√n law again, which decides what is worth your time." },
      {
        check: {
          ask: 'With 20 windows your rate has an SE of 0.39. About how many windows would cut it to roughly 0.2?',
          replies: ['40', '60', '80', '400'],
          right: 2,
          why: 'Halving the SE needs four times as many windows: 4 × 20 = 80. Doubling to 40 only brings it to about 0.27.',
        },
      },
      { say: "If you change the plan, say so. A study with a stated fix is stronger than one that quietly looks perfect. Lesson 16 records the change." },
      { pause: 'Any questions so far? Checking is the part people skip, so if any of the four checks is unclear, ask now. Your project depends on them.' },
      {
        solve: {
          title: 'The rough range',
          prompt: 'You have 33 windows. The rough range for the variance-to-mean ratio is 1 ± 2 × √(2/(n − 1)). What is the upper end of that range? Round to two decimals.',
          answer: 1.5,
          tolerance: 0.01,
          hints: [
            'n − 1 = 32, so 2/32 = 0.0625.',
            '√0.0625 = 0.25. Then 1 + 2 × 0.25.',
          ],
          solution: '√(2/32) = √0.0625 = 0.25. Upper end = 1 + 2 × 0.25 = 1.5. The lower end is 0.5.',
          after: 'A ratio of 1.8 from 33 windows would be a reason to look for bursts.',
        },
      },
      {
        solve: {
          title: 'Standard errors apart',
          prompt: 'First-half mean 4.0 and second-half mean 2.0, ten windows each. The SE of the difference is √(4.0/10 + 2.0/10). How many standard errors apart are the halves? Round to two decimals.',
          answer: 2.58,
          tolerance: 0.03,
          hints: [
            'SE = √(0.4 + 0.2) = √0.6 ≈ 0.775.',
            'The difference is 2.0. Divide 2.0 by 0.775.',
          ],
          solution: 'SE = √0.6 ≈ 0.7746. The gap is 4.0 − 2.0 = 2.0. 2.0/0.7746 ≈ 2.58 standard errors.',
          after: 'More than two standard errors: time of day matters in this study.',
        },
      },
      {
        solve: {
          title: 'Expected windows with two events',
          prompt: 'The rate is 3.0 per window over 20 windows. How many windows with exactly 2 events does a Poisson model predict? Round to one decimal.',
          answer: 4.5,
          tolerance: 0.05,
          accept: ['4.48'],
          hints: [
            'P(2 events) = e^(−3) × 3² / 2!.',
            'That is 0.0498 × 9 / 2 ≈ 0.224. Multiply by 20 windows.',
          ],
          solution: 'P(2) = e^(−3) × 9/2 ≈ 0.2240. Expected windows = 20 × 0.2240 ≈ 4.48, about 4.5.',
          after: 'That is the 4.5 on your table. Seeing 9 instead would be a gap worth a second look.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you will decide whether your counts fit a Poisson model, using at least two of the four checks.',
          look: ['expected', 'ratio', 'variance', 'drift', 'halves', 'fit'],
          model: 'I compare observed windows with the Poisson prediction, then look at variance divided by mean, which should be near 1. I also compare the first and second halves of the session to see if the rate drifted.',
        },
      },
    ],
    recap: [
      'Check the shape: observed against expected windows. Gaps of one or two windows are noise in a small study.',
      'Check the spread: variance divided by mean should be near 1. A rough range is 1 ± 2√(2/(n−1)).',
      'Check for drift: compare half-session means with SE = √(m1/n1 + m2/n2). More than 2 SEs means the rate changed.',
      'Improve to match the problem: split by time, lengthen the window, or add windows, remembering that halving the error takes 4 times the data.',
    ],
    words: [
      { term: 'goodness of fit', means: 'how well a model\'s predictions match what was observed' },
      { term: 'drift', means: 'a change in the rate over the course of a study' },
      { term: 'burst', means: 'events that arrive in clumps, making counts more spread out than Poisson' },
      { term: 'measurement error', means: 'a mistake in counting that looks just like random noise' },
      { term: 'replication', means: 'doing the study again to see if you get the same result' },
    ],
    homework: {
      deed: 'Check your Arrival Count fit and improve it with five more windows',
      how: '1) From your sheet, compare observed and expected counts and write where they differ most. 2) Compute variance divided by mean and compare it with the rough range 1 ± 2√(2/(n − 1)). 3) Compute the mean of your first half and your second half, and the SE of their difference √(m1/n1 + m2/n2). 4) Pick ONE improvement from the lesson, such as counting 5 more windows at a fixed time, and do it. 5) Write four sentences: what held, what did not, what you changed and what you now think. Keep the sheet.',
      link: 'https://seeing-theory.brown.edu/probability-distributions/index.html',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'math303-16',
    title: 'Project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Write a one-page report that leads with the result and states its uncertainty and limits',
      'Turn the project into a résumé line, a portfolio piece and a 30-second interview story',
      'Name what to learn next to take your probability further',
    ],
    steps: [
      {
        say: "Your analysis is done. The last job is the one that gets you credit: a single page that someone else can read in two minutes and understand.",
        board: {
          title: 'Project: Finish, Show, Name It',
          lines: [
            'A one-page report that leads with the result',
            'A rate with its margin, and honest limits',
            'A résumé line, a portfolio piece, a short story',
            'What to learn next',
          ],
        },
      },
      {
        say: "Lead with the result: \"On weekday afternoons about 3 cars pass my window every 2 minutes.\" Then the evidence. Readers decide in one sentence.",
        board: {
          title: 'The one page',
          lines: [
            'Title: the question in plain words',
            'Result first, with its margin',
            'Method in two lines, then one chart',
            'Limits, and what you would do next',
          ],
        },
      },
      { say: 'Put the uncertainty beside the number. For a Poisson rate, the 95 percent margin is about 1.96 × √(λ̂/n). Without it, a number looks surer than it is.' },
      {
        say: 'With λ̂ = 3.0 and n = 20 windows, the margin is 1.96 × √(3/20) ≈ 0.76. So the rate is about 3.0, give or take 0.8, or between 2.2 and 3.8.',
        board: {
          title: 'The rate, with its margin',
          lines: [
            'λ̂ = 3.0 events per 2-minute window',
            'Margin ≈ 1.96 × √(3.0 / 20) ≈ 0.76',
            'Interval: about 2.2 to 3.8 per window',
            'More windows would narrow it, slowly.',
          ],
        },
      },
      { say: 'Draw one chart: bars for the observed counts and bars or a line for the expected. If the two tell the same story, the model fits in a single glance.' },
      { say: "State limits plainly: one place, a few afternoons, 20 windows. Honest limits make you more believable. Claiming more than you found is the mistake." },
      {
        say: 'Now name it for others. A résumé line is a verb, what you did, the tool, and the result, in one line. Use real numbers only, from your own data.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + tool + result',
            'Modeled 20 counts of passing cars with a Poisson',
            'model in Google Sheets; found about 3.0 per 2 min',
            '(±0.8) and tested the fit with a variance ratio.',
          ],
        },
      },
      { say: "For a portfolio, save the sheet as a view-only link with a short README: question, method, result. Remove names, addresses and anything private." },
      {
        say: 'In an interview, tell it in 30 seconds. The question, what you did, what you found, and what you would do next. Say it aloud twice before you need it.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Question: what I wanted to know',
            'Method: what I counted and how',
            'Result: the number and how sure I am',
            'Next: what I would improve',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest for this project?',
          replies: [
            'Studied probability and statistics',
            'Modeled 20 counts of foot traffic (Poisson, Sheets): 3.0 per window, ±0.8',
            'Good with numbers and data',
            'Counted cars for a while',
          ],
          right: 1,
          why: 'It has a verb, a method, a tool and a result with its uncertainty, all checkable. The others are vague claims with nothing to inspect.',
        },
      },
      {
        check: {
          ask: 'Your report says the rate is 3.0 per window, interval 2.2 to 3.8. Your friend claims it is exactly 3. What is the honest reply?',
          replies: [
            'Correct, since the best estimate is 3.0',
            'Wrong, since the interval proves it is not 3',
            'The data are consistent with 3, but also with values from 2.2 to 3.8',
            'The data say nothing about the rate',
          ],
          right: 2,
          why: 'An estimate is a best guess, not a certainty. Anything inside the interval fits the data, so you can say 3 is plausible but not that it is exact.',
        },
      },
      { say: "Read your page aloud once. Anywhere you stumble, a reader will too. Cut the sentence, or split it in two." },
      { say: "Keep the project. A dated sheet and report you made yourself is something you can show a teacher, a friend or an employer for years." },
      { pause: 'Any questions so far? If you want, tell me your result and I will help you shape the first sentence of the report.' },
      {
        say: "What next? Statistics: its intervals and tests do formally what you did by eye. Then regression, Bayesian methods and random processes.",
      },
      {
        solve: {
          title: 'The margin',
          prompt: 'Your rate estimate is 4.0 events per window from 25 windows. What is the 95% margin, 1.96 × √(λ̂/n)? Round to two decimals.',
          answer: 0.78,
          tolerance: 0.01,
          accept: ['0.784'],
          hints: [
            'λ̂/n = 4.0/25 = 0.16.',
            '√0.16 = 0.4. Multiply by 1.96.',
          ],
          solution: '√(4.0/25) = √0.16 = 0.4. Margin = 1.96 × 0.4 = 0.784, about 0.78 per window.',
        },
      },
      {
        code: {
          title: 'Your résumé line and story',
          kind: 'write',
          prompt: 'Write one résumé line for your Arrival Count, then a 3-sentence interview answer: question, result with its margin, and what you would do next.',
          starter: '',
          tests: [
            { name: 'between 55 and 140 words', words: [55, 140] },
            { name: 'names a tool or method', uses: 'Poisson|Sheets|spreadsheet|Excel|model' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'mentions uncertainty', uses: 'margin|±|give or take|interval|uncertain' },
            { name: 'says what comes next', uses: 'next|would|improve|more windows' },
          ],
          hints: [
            'Start the résumé line with a verb such as Modeled or Estimated.',
            'In the story, give the rate and its margin in one sentence.',
            'End with what you would do next, such as more windows at a fixed time.',
          ],
          solution: 'Resume line: Modeled 20 counts of passing cars with a Poisson model in Google Sheets; estimated 3.0 per window (±0.8) and tested the fit with a variance ratio.\n\nStory: I wanted to know whether car arrivals at my window follow a Poisson pattern. I counted 20 two-minute windows and found about 3.0 per window, give or take 0.8, with a variance close to the mean. Next I would count more windows at a fixed time of day to narrow the margin.',
          review: 'A good answer has a verb-led résumé line with a tool and a real number, and a story that gives the question, the result with its margin, and a next step.',
          after: 'That is a real project, told in a way an employer can check.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the single most important thing you learned from doing this project, and what would you do differently?',
          example: 'Writing the prediction first kept me honest. Next time I would count at a fixed time of day.',
        },
      },
    ],
    recap: [
      'A one-page report leads with the result and its margin, shows one chart of observed against expected, and states its limits plainly.',
      'The 95 percent margin for a Poisson rate is about 1.96 × √(λ̂/n). Report the interval, and never claim exactness.',
      'A résumé line is verb, what, tool and result with real numbers. A portfolio piece is the sheet plus a README, with private details removed.',
      'Tell it in 30 seconds: question, method, result with margin, next step. Then learn statistics, regression, Bayesian methods and random processes.',
    ],
    words: [
      { term: 'margin', means: 'how far the true value could plausibly lie from the estimate, at 95 percent confidence' },
      { term: 'README', means: 'a short note that tells a reader what a project is and how to read it' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé line', means: 'one line naming what you did, how, and what came of it' },
      { term: 'limits', means: 'the honest reasons your result may not hold beyond what you studied' },
    ],
    homework: {
      deed: 'Finish your Arrival Count report, résumé line and 30-second story',
      how: '1) Write a one-page report: the question, the result first with its margin 1.96 × √(rate/n), a short method, and your limits. 2) Make one chart in your sheet of observed against expected counts and paste it in. 3) Write one résumé line and say your 30-second story aloud twice, or to a friend. 4) Save the sheet as a view-only link with a short README, after removing anything private. Keep the report: it is your finished project.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },
];

export const EXAM = [
  {
    ask: 'Two fair dice are rolled. What is the probability that the sum is 9?',
    replies: ['1/12', '1/9', '1/6', '1/4'],
    right: 1,
    why: 'There are 36 equally likely outcomes. The sum is 9 for (3,6), (4,5), (5,4) and (6,3): four of them. 4/36 = 1/9.',
  },
  {
    ask: 'One card is drawn from a standard deck. What is the probability it is a heart or a king?',
    replies: ['17/52', '1/2', '3/13', '4/13'],
    right: 3,
    why: 'Hearts: 13. Kings: 4. The king of hearts is in both, so subtract it once: 13 + 4 − 1 = 16 cards. 16/52 = 4/13. The 17/52 counts the overlap twice.',
  },
  {
    ask: 'Of 1,000 people, 10 have a disease. A test catches all 10 and wrongly flags 10% of the 990 healthy people. Of those who test positive, about what share are sick?',
    replies: ['About 9%', 'About 90%', 'About 50%', 'About 99%'],
    right: 0,
    why: 'Positives: 10 true plus 99 false (10% of 990), so 109 in all. Only 10/109, about 9 percent, are sick. When a condition is rare, most positives are false alarms.',
  },
  {
    ask: 'You pay $3 to roll a fair die and receive the number of dollars it shows. What is your expected net gain per game?',
    replies: ['−$0.50', '$0', '+$0.50', '+$3.50'],
    right: 2,
    why: 'The expected payout is the die\'s average, 3.5 dollars. You paid 3, so the net is 3.5 − 3 = +$0.50 per game, a favorable game for you.',
  },
  {
    ask: 'X has mean 10 and standard deviation 3. What is the standard deviation of Y = 2X + 1?',
    replies: ['7', '6', '12', '37'],
    right: 1,
    why: 'Adding 1 does not change spread. Multiplying by 2 doubles the standard deviation: 2 × 3 = 6. (The variance goes from 9 to 36.)',
  },
  {
    ask: 'A binomial count has n = 100 trials and success probability p = 0.2. What is its standard deviation?',
    replies: ['20', '16', '2', '4'],
    right: 3,
    why: 'The variance is np(1 − p) = 100 × 0.2 × 0.8 = 16. The standard deviation is its square root, 4. The mean is np = 20.',
  },
  {
    ask: 'A help desk gets calls at an average of 2 an hour, as a Poisson process. What is the probability of no calls in a given hour?',
    replies: ['About 0.135', 'About 0.368', 'About 0.5', 'About 0.865'],
    right: 0,
    why: 'P(0) = e^(−λ) = e^(−2) ≈ 0.135. The value 0.368 is e^(−1), which would be right for a rate of 1 an hour.',
  },
  {
    ask: 'Exam scores are about normal with mean 80 and SD 10. About what share of students score between 70 and 90?',
    replies: ['34%', '95%', '68%', '50%'],
    right: 2,
    why: '70 and 90 are one standard deviation below and above the mean. About 68 percent of a normal distribution lies within one standard deviation of the mean.',
  },
  {
    ask: 'A population is strongly skewed. You take many random samples of 64 and record each sample\'s mean. The sample means are about…',
    replies: [
      'normal, centered on the population mean, with SD σ/8',
      'skewed like the population, with SD σ',
      'normal, centered on the population mean, with SD σ',
      'uniform between the smallest and largest values',
    ],
    right: 0,
    why: 'The central limit theorem: means of large samples are about normal, centered on μ, with standard error σ/√64 = σ/8, whatever the population\'s shape.',
  },
  {
    ask: 'A fair coin lands heads 6 times in a row. What is the probability that the next flip is heads?',
    replies: [
      'More than 1/2, to even things out',
      'Exactly 1/2, because the coin has no memory',
      'Less than 1/2, because tails is due',
      'Exactly 1/64',
    ],
    right: 1,
    why: 'Flips are independent, so the next one is still 1/2. The law of large numbers works by swamping a streak with later flips, not by correcting it.',
  },
  {
    ask: 'A code is made of 3 different letters chosen from A, B, C, D, E in order, with no repeats. How many codes are possible?',
    replies: ['10', '125', '60', '15'],
    right: 2,
    why: 'Order matters and letters cannot repeat: 5 × 4 × 3 = 60. The 10 is C(5, 3), which ignores order, and 125 is 5³, which allows repeats.',
  },
  {
    ask: 'A committee of 2 is chosen at random from 8 people, 3 of them managers. What is the probability it has at least one manager?',
    replies: ['9/14', '3/8', '5/14', '3/14'],
    right: 0,
    why: 'No manager: C(5, 2)/C(8, 2) = 10/28 = 5/14. So at least one manager is 1 − 5/14 = 9/14. The 5/14 is the opposite event.',
  },
  {
    ask: 'Machine A makes 70% of parts with 1% defective. Machine B makes 30% with 4% defective. A defective part is found. What is the chance it came from B?',
    replies: ['30%', '4%', '70%', 'About 63%'],
    right: 3,
    why: 'B and defective: 0.3 × 0.04 = 0.012. A and defective: 0.7 × 0.01 = 0.007. Total 0.019. So P(B | defective) = 0.012/0.019 ≈ 63%.',
  },
  {
    ask: 'A help desk gets 6 calls an hour on average, as a Poisson process. What is the probability of no calls in a given 10 minutes?',
    replies: ['About 0.632', 'About 0.368', 'About 0.5', 'About 0.135'],
    right: 1,
    why: 'In 10 minutes, λ = 1, so P(0) = e^(−1) ≈ 0.368. The 0.632 is the chance of at least one call, and 0.135 would come from using λ = 2.',
  },
  {
    ask: 'A sampling plan tests 20 units and accepts the lot only if there are no defectives. The lot is truly 5% defective. What is the chance it is accepted?',
    replies: ['0.05', '0.64', '0.36', '0.95'],
    right: 2,
    why: 'All 20 must be good: 0.95^20 ≈ 0.358. The 0.64 is the chance of rejection. A small sample accepts a lot with 5 percent bad units more than a third of the time.',
  },
  {
    ask: 'Exam scores are about normal with mean 60 and SD 8. Roughly what score marks the top 2.5% (z = 1.96)?',
    replies: ['64', '68', '72', 'About 75.7'],
    right: 3,
    why: 'x = μ + zσ = 60 + 1.96 × 8 ≈ 75.7. A score of 68 is only one SD above the mean, where about 16 percent score higher.',
  },
  {
    ask: 'Nine independent tasks each take a mean of 20 minutes with SD 4 minutes. What is the SD of the total time?',
    replies: ['12 minutes', '36 minutes', '4 minutes', '16 minutes'],
    right: 0,
    why: 'Variances add: 9 × 16 = 144. SD = √144 = 12 minutes. Adding SDs (36) is the classic slip, and 4 is the SD of one task.',
  },
  {
    ask: 'Of 1,000 people tested, 50 have a condition. The test finds 45 of them and wrongly flags 95 of the 950 healthy people. What is the PPV?',
    replies: ['90%', 'About 32%', 'About 47%', '95%'],
    right: 1,
    why: 'Positives: 45 true + 95 false = 140. PPV = 45/140 ≈ 32%. The 90 percent is the sensitivity, the share of sick people caught.',
  },
  {
    ask: 'A survey wants a margin of error of 5 points at 95% confidence, with p = 0.5. About how many answers does it need?',
    replies: ['100', '196', '1,000', '385'],
    right: 3,
    why: 'n = 1.96² × 0.25 / 0.05² = 0.9604/0.0025 ≈ 384.2, rounded up to 385. Rounding down would make the margin a little too big.',
  },
  {
    ask: 'In 20 counting windows, your counts have mean 4 and variance 12. What does that suggest about a Poisson model?',
    replies: [
      'The counts are more spread out than Poisson, perhaps bursts or a changing rate',
      'The counts fit Poisson perfectly',
      'The counts are more regular than Poisson',
      'Nothing, since the ratio of 3 is within the usual range',
    ],
    right: 0,
    why: 'Poisson has variance equal to its mean, so the ratio should be near 1. A ratio of 3 is far outside the rough range for 20 windows, which points to bursts or a drifting rate.',
  },
];
