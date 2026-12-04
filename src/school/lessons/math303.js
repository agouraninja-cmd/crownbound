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
];
