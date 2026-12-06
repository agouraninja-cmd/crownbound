// QECON 302 — Game Theory. Professor Kwabena Asamoah, the Trading Floor, in the
// Goldmark Exchange (stations: the demonstration table, the price board, the
// order desk; Odalys the market-maker and Winston the floor clerk work there).
// Needs ECON 201 and MATH 201. Sixteen lessons and the final test; the shape is
// written at the top of ./index.js.
// Games, strategies, payoffs, dominance; Nash equilibrium, the prisoner's
// dilemma, coordination, mixing and repeated play; sequential games, backward
// induction and credibility; auctions, bargaining and incentives.
// Every payoff table is checked by hand (and its equilibria by a small script).

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'qecon302-1',
    title: 'Games, strategies and payoffs',
    minutes: 13,
    goals: [
      'Write a situation as a game: players, strategies and payoffs',
      'Read a payoff table and spot a dominant or dominated strategy',
      'Solve a game by removing dominated strategies, one round at a time',
    ],
    steps: [
      {
        say: 'Welcome to Game Theory. In ECON 201 the market mostly ignored you. Here the other side watches you and thinks, as you think about them.',
        board: {
          title: 'QECON 302 · Lesson 1: Games',
          lines: [
            'A game: my payoff depends on your choice too',
            'Players, strategies, payoffs',
            'The payoff table',
            'Dominant strategies and the logic of elimination',
          ],
        },
      },
      {
        say: 'A game is any situation where each person’s result depends on what the others do. Pricing against a rival, haggling, a group project, a penalty kick.',
        board: {
          title: 'Three parts of every game',
          lines: [
            'Players: who is choosing',
            'Strategies: each player’s list of possible plans',
            'Payoffs: what each player gets from every outcome',
            'Payoff = everything the player cares about, not only money',
          ],
        },
      },
      {
        say: 'Take two coffee shops on one block, Maple and Corner. Each sets a High or a Low price for the month. Profits are in thousands of dollars.',
        board: {
          title: 'Two coffee shops',
          lines: [
            '(Maple’s profit, Corner’s profit)      Corner High   Corner Low',
            'Maple High                                10, 10         4, 14',
            'Maple Low                                 14, 4          7, 7',
            'Each shop picks one row or column, at the same time.',
          ],
        },
      },
      { say: 'Read it one shop at a time. Say Corner charges High: Maple earns 10 at High and 14 at Low. Fix the other side, then compare your own numbers.' },
      {
        check: {
          ask: 'Which of these is NOT a game in this sense?',
          replies: [
            'Two chess players choosing moves in turn',
            'Two airlines choosing fares on the same route',
            'A hiker choosing a trail given a fixed 30% chance of rain',
            'Classmates studying for an exam graded on a curve',
          ],
          right: 2,
          why: 'The weather does not react to the hiker, so that is a plain decision. Chess, fares and a curve each have other people whose choices change your result.',
        },
      },
      {
        say: 'Now look for a strategy that is best whatever the other side does. That is a dominant strategy. Maple’s Low beats High against both Corner choices.',
        board: {
          title: 'Dominant strategy',
          lines: [
            'Dominant: best against EVERY choice of the others',
            'Maple: Low beats High (14 > 10 and 7 > 4)',
            'Corner has the same table, so Low dominates for Corner too',
            'Both play Low: each earns 7',
          ],
        },
      },
      { say: 'Notice something odd. Both shops would earn 10 if both held High. Each acts sensibly and both end up with less. Hold that thought for next lesson.' },
      {
        check: {
          ask: 'Row’s payoffs: A pays 5 against Left and 4 against Right; B pays 3 and 1; C pays 6 and 0. Which strategy is dominated?',
          replies: ['A', 'B', 'C', 'None of them'],
          right: 1,
          why: 'A beats B in both columns (5 > 3 and 4 > 1), so B is dominated and no sensible player picks it. C is best against Left, and A is not beaten by C against Right.',
        },
      },
      {
        say: 'A dominated strategy is one another strategy always beats. Cross it out. Once it is gone the game is smaller, and new strategies may become dominated.',
        board: {
          title: 'Elimination: the game',
          lines: [
            '(Row, Col)       Left    Mid     Right',
            'Up               3, 2    1, 3    0, 1',
            'Down             2, 1    4, 2    1, 0',
            'Row picks Up or Down. Col picks a column.',
          ],
        },
      },
      {
        say: 'Work it in rounds. Each round, only look at the strategies still on the table.',
        board: {
          title: 'Elimination: the steps',
          lines: [
            '1. Col: Left beats Right (2 > 1, 1 > 0). Cross out Right.',
            '2. Col: now Mid beats Left (3 > 2, 2 > 1). Cross out Left.',
            '3. Row: against Mid, Down pays 4 and Up pays 1. Pick Down.',
            'Result: (Down, Mid), payoffs 4 and 2.',
          ],
        },
      },
      { say: 'Two small warnings. A strategy is a complete plan, not a single move.' },
      { say: 'And a payoff is how much a player values an outcome. A fair-minded person may value more than money.' },
      { say: 'Elimination assumes every player is rational and knows the others are too. That is a lot to assume. Come to the table and we will test it.' },
      {
        lab: {
          title: 'Two-thirds of the average',
          at: 0,
          intro: 'Odalys, Winston and you each write a number from 0 to 100. The guess closest to two-thirds of the average of all three wins. Let us think it through.',
          steps: [
            { do: 'Odalys and Winston write theirs', see: 'Odalys writes 33 and folds the slip. Winston writes 22 and grins. Both slips lie face down on the table.' },
            {
              do: 'Ask what can never win',
              ask: 'If everyone wrote 100, two-thirds of the average would be 66.7. What does that tell you?',
              replies: ['Any guess above 67 can never be best', 'Any guess below 33 can never be best', 'Nothing can be ruled out'],
              right: 0,
              why: 'Two-thirds of any average is at most 66.7, so a guess above that is never closer than 66.7 itself. Those guesses are dominated.',
            },
            {
              do: 'Cross out 67 to 100 and think again',
              ask: 'Suppose nobody writes above 67. What is two-thirds of that new top average, about?',
              replies: ['About 45', 'About 33', 'About 67'],
              right: 0,
              why: 'Two-thirds of 66.7 is 44.4, so now guesses above about 45 are dominated. The ceiling keeps falling: 100, 67, 44, 30, 20 and so on.',
            },
            { do: 'Follow the chain to the end', see: 'The ceilings go 100, 67, 44, 30, 20, 13 and keep shrinking. Each step assumes the others are rational and know it. The only number left standing is 0.' },
            {
              do: 'Turn over the slips',
              ask: 'Odalys wrote 33, Winston 22 and you 15. Who is closest to two-thirds of the average?',
              replies: ['You', 'Winston', 'Odalys'],
              right: 0,
              why: 'The average is (33 + 22 + 15) ÷ 3 = 23.3, and two-thirds of it is 15.6. You are 0.6 away, Winston is 6.4 away.',
            },
          ],
          record: 'In your own words: what does it mean to be one step ahead of the others, and why is three steps ahead not always better?',
          after: 'Players often stop after a step or two, so real guesses land well above 0. The equilibrium and what people do can differ.',
        },
      },
      {
        solve: {
          title: 'Eliminate until one cell is left',
          prompt: 'Payoffs are (Row, Col). `U: L 3,1  C 2,3  R 1,0`. `M: L 2,2  C 4,3  R 0,0`. `D: L 1,0  C 0,2  R 3,1`. Remove dominated strategies one at a time until one cell is left. What do the two payoffs in that cell add up to?',
          answer: 7,
          hints: [
            'Start with Col. Compare C and R: C pays Col 3, 3, 2 against R’s 0, 0, 1, so R goes.',
            'With R gone, D is beaten by U for Row. Then Col’s C beats L (3 > 1 and 3 > 2).',
          ],
          solution: 'Col’s C beats R in every row, so cross out R. Row’s U beats D (3 > 1, 2 > 0), so cross out D. Col’s C beats L (3 > 1, 3 > 2), so cross out L. Row then compares U (2) with M (4) and picks M. The cell is (M, C) = 4, 3, which adds to 7.',
          after: 'Four rounds of elimination and one cell. Not every game is this kind, but this is a first tool in every solver’s kit.',
        },
      },
      {
        note: {
          prompt: 'Write a small game from your own life: the two players, two strategies each, and a rough payoff for each outcome.',
          example: 'Players: my roommate and me. Strategies: clean this week or skip. If both clean we are both happy (3, 3); if only one cleans, the skipper gets 4 and the cleaner 1; if neither, 2, 2.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the parts and the two tests: players, strategies, payoffs, then what is dominant and dominated. Next, what to do when nothing is.' },
    ],
    recap: [
      'A game has players, strategies and payoffs, and each player’s payoff depends on the others’ choices.',
      'A dominant strategy is best against every choice of the others. A dominated strategy is always beaten by another.',
      'Cross out dominated strategies round after round. If one cell is left, that is the solution.',
      'Payoffs are what the player values, not always money. Rationality that everyone knows is a strong assumption.',
    ],
    words: [
      { term: 'game', means: 'a situation in which each person’s result depends on everyone’s choices' },
      { term: 'strategy', means: 'a complete plan of what a player will do' },
      { term: 'payoff', means: 'the value a player gets from an outcome' },
      { term: 'payoff table', means: 'a grid listing each player’s payoff for every pair of strategies' },
      { term: 'dominant strategy', means: 'one that is best whatever the other players do' },
      { term: 'dominated strategy', means: 'one that another strategy always beats' },
    ],
    homework: {
      deed: 'Write a 2×2 payoff table for a real choice you face',
      how: 'Pick a real situation with two people choosing, such as two roommates and the dishes, or two shops pricing. Name the players and two strategies each. Rank the four outcomes honestly from best (4) to worst (1) for each person. Write the grid, then check whether either side has a dominant strategy.',
      link: 'https://oyc.yale.edu/economics/econ-159',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'qecon302-2',
    title: 'Nash equilibrium and the prisoner’s dilemma',
    minutes: 14,
    goals: [
      'Find a Nash equilibrium by marking best responses',
      'Explain the prisoner’s dilemma and why a repeated game can escape it',
      'Compute a mixed equilibrium for a two-strategy game',
    ],
    steps: [
      {
        say: 'Last time we solved games where something was dominant. Often nothing is. John Nash found the idea that still works: no one regrets their choice.',
        board: {
          title: 'QECON 302 · Lesson 2: Equilibrium',
          lines: [
            'Nash equilibrium: best responses to each other',
            'Finding it by marking the table',
            'The prisoner’s dilemma',
            'Coordination, mixing and repeated play',
          ],
        },
      },
      {
        say: 'A Nash equilibrium is one strategy for each player, each a best reply to the others. No one gains by changing only their own choice.',
      },
      {
        say: 'To find one, mark each player’s best reply to each choice of the other. A cell with both marks is an equilibrium. Row picks A, B or C.',
        board: {
          title: 'Marking best responses',
          lines: [
            '(Row, Col)    X      Y      Z',
            'A           2, 2   3, 3   5, 4',
            'B           3, 1   2, 4   4, 3',
            'C           1, 4   4, 1   1, 2',
          ],
        },
      },
      {
        say: 'Row’s best replies: to X it is B (3), to Y it is C (4), to Z it is A (5). Col’s: to A it is Z (4), to B it is Y (4), to C it is X (4).' },
      { say: 'Only (A, Z) has a mark from each side. It is the Nash equilibrium, with payoffs 5 and 4.',
      },
      {
        say: 'Now the most famous game in economics. Two suspects, held apart, are each offered a deal. Payoffs are years in prison, so they are negative.',
        board: {
          title: 'The prisoner’s dilemma',
          lines: [
            '(Ann, Ben)        Ben Silent    Ben Confess',
            'Ann Silent          −1, −1        −10, 0',
            'Ann Confess          0, −10       −5, −5',
            'Silent = stay quiet. Confess = testify against the other.',
          ],
        },
      },
      { say: 'Whatever Ben does, Ann does better by confessing: 0 beats −1, and −5 beats −10. So both confess, and each gets five years.' },
      {
        check: {
          ask: 'Why is (Silent, Silent), one year each, NOT a Nash equilibrium?',
          replies: [
            'Each could cut their own sentence by confessing alone',
            'It gives the two of them the smallest total sentence',
            'Neither suspect knows what the other will say',
            'It is not one of the four cells of the table',
          ],
          right: 0,
          why: 'If Ben stays silent, Ann gets 0 years by confessing instead of 1. Stability means no one gains by switching alone. A good result for the pair does not pass that test.',
        },
      },
      { say: 'Real dilemmas share a shape: each side gains by cheating, yet if both cheat both lose. Price wars, arms races, overfishing. Come to the price board.' },
      {
        lab: {
          title: 'Two market-makers set a spread',
          at: 1,
          intro: 'Over at the price board, Odalys and a rival each post a Wide or a Narrow spread for the day. Let us read their grid and find where it settles.',
          steps: [
            { do: 'Read the grid chalked on the board', see: 'Daily profit in hundreds of dollars: both Wide, 6 each. Both Narrow, 4 each. One Narrow against a Wide: 9 for the narrow one, 2 for the wide one.' },
            {
              do: 'Check Odalys’s reply to a Narrow rival',
              ask: 'The rival posts Narrow. What is Odalys’s best spread?',
              replies: ['Wide, she earns 2', 'Narrow, she earns 4', 'Either, they pay the same'],
              right: 1,
              why: 'Against a Narrow rival, Wide pays Odalys 2 and Narrow pays 4. So Narrow is her best reply there.',
            },
            { do: 'Check her reply to a Wide rival', see: 'If the rival posts Wide, Narrow pays Odalys 9 and Wide pays 6. Narrow wins again, so it is her dominant strategy. The rival’s grid is the mirror image.' },
            {
              do: 'Read where the board settles',
              ask: 'Which cell is the Nash equilibrium, and what does each maker earn?',
              replies: ['Both Narrow, 4 each', 'Both Wide, 6 each', 'Odalys Narrow, rival Wide: 9 and 2'],
              right: 0,
              why: 'Both have a dominant Narrow, so (Narrow, Narrow) is the equilibrium. Each earns 4 even though (Wide, Wide) would pay 6 each.',
            },
            { do: 'Ask Winston about a deal', see: 'Winston shakes his head. “If two competitors agree to hold prices up, that is price fixing. In the U.S. it is a federal crime, whatever the table says.”' },
          ],
          record: 'In your own words: why do both makers end up worse off even though neither made a mistake?',
          after: 'That is the dilemma at work: rational choices, a poor result. The way out has to come from somewhere other than a handshake.',
        },
      },
      {
        say: 'Some games have two equilibria. Two friends pick a charger standard. Both on A pays 3 each, both on B pays 2 each, a mismatch pays 0.',
      },
      { say: 'Nothing in the table picks one. A habit or shared hint does. Thomas Schelling called it a focal point. It is why a country drives on one side.' },
      {
        say: 'Some games have no pure equilibrium. In a serve, the server aims left or right and the receiver leans one way. The numbers are the server’s win %.',
        board: {
          title: 'Serve and guess',
          lines: [
            '(Server wins %)      Receiver L    Receiver R',
            'Serve L                  40            80',
            'Serve R                  90            20',
            'Any steady habit gets punished. So mix.',
          ],
        },
      },
      {
        say: 'Say the server aims left with probability p. Make the receiver indifferent: leaning left gives 40p + 90(1 − p), leaning right 80p + 20(1 − p).',
        board: {
          title: 'Mixing so they are indifferent',
          lines: [
            '40p + 90(1 − p) = 80p + 20(1 − p)',
            '90 − 50p = 20 + 60p',
            '70 = 110p, so p = 7/11 ≈ 0.64',
            'Win rate: 90 − 50(7/11) ≈ 58%. The receiver mixes too.',
          ],
        },
      },
      {
        check: {
          ask: 'The receiver always leans left. What should the server do, using the win percents?',
          replies: ['Serve left, winning 40', 'Serve right, winning 90', 'Mix 50–50', 'It makes no difference'],
          right: 1,
          why: 'Against a left lean, serving right wins 90% of the time and serving left wins 40%. A predictable receiver gets exploited, which is why equilibrium needs unpredictability.',
        },
      },
      {
        check: {
          ask: 'Kicker’s scoring %, kick then dive: LL 50, LR 90, RL 80, RR 60. What chance p of kicking left leaves the keeper indifferent?',
          replies: ['1/2', '1/3', '2/3', '1/4'],
          right: 1,
          why: 'Keeper dives left: 50p + 80(1 − p). Keeper dives right: 90p + 60(1 − p). Setting them equal gives 80 − 30p = 60 + 30p, so 20 = 60p and p = 1/3.',
        },
      },
      {
        say: 'Repeat the dilemma without end and cooperation can hold: cheat, and the other side cheats forever. A dollar next round is worth δ of a dollar now.',
        board: {
          title: 'Repeated play: when cooperation holds',
          lines: [
            'Cooperate each round: C + δC + δ²C… = C ÷ (1 − δ)',
            'Cheat once, then be punished: T + P·δ ÷ (1 − δ)',
            'Coffee shops: C = 10, T = 14, P = 7',
            '10 ≥ 14(1 − δ) + 7δ, so δ ≥ 4/7 ≈ 0.57',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a one-shot prisoner’s dilemma end in cheating, but an endless repeated one can end in cooperation?',
          look: ['future', 'punish', 'patient', 'cheat', 'discount'],
          model: 'In a single game cheating is dominant. If the game goes on, cheating today brings punishment tomorrow, so if the players care enough about the future, cooperating is worth more than the one-time gain.',
        },
      },
      {
        solve: {
          title: 'How patient must the players be?',
          prompt: 'Two rivals keep prices high for a profit of 10 each round. Cheating once earns 15 that round, then price wars give 5 forever. With discount factor δ, what is the smallest δ at which holding the high price is worth it?',
          answer: 0.5,
          tolerance: 0.01,
          accept: ['1/2', '.5'],
          hints: [
            'Cooperating forever is worth 10 ÷ (1 − δ). Cheating is worth 15 plus 5δ ÷ (1 − δ).',
            'Multiply through by (1 − δ): 10 ≥ 15(1 − δ) + 5δ, so 10 ≥ 15 − 10δ.',
          ],
          solution: 'Cooperate: 10 ÷ (1 − δ). Cheat: 15 + 5δ ÷ (1 − δ). Multiply by (1 − δ): 10 ≥ 15(1 − δ) + 5δ = 15 − 10δ. So 10δ ≥ 5 and δ ≥ 0.5. At δ = 0.5 the two are equal.',
          after: 'Half. The bigger the one-time temptation and the weaker the punishment, the more patience you need. That is why cartels crack.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A Nash equilibrium is a set of choices where each is a best reply to the others. Mark the best replies; the cell with both marks is one.',
      'In the prisoner’s dilemma, cheating is dominant, so the equilibrium leaves both worse off than cooperating.',
      'Coordination games have several equilibria. With none in pure choices, players mix so the other is indifferent.',
      'Repeated play can sustain cooperation when players are patient enough and cheating is punished.',
    ],
    words: [
      { term: 'Nash equilibrium', means: 'strategies that are best replies to each other' },
      { term: 'best response', means: 'the strategy that pays most against what the others do' },
      { term: 'prisoner’s dilemma', means: 'a game where each gains by cheating but both lose if both cheat' },
      { term: 'focal point', means: 'an option that stands out and so settles which equilibrium is played' },
      { term: 'mixed strategy', means: 'choosing among strategies with set probabilities' },
      { term: 'discount factor', means: 'the value today of one dollar next round, written δ' },
    ],
    homework: {
      deed: 'Find a real prisoner’s dilemma and mark its Nash equilibrium',
      how: 'Choose a real dilemma: a group project, two pizza shops, a shared refrigerator. Write its 2×2 table with honest rankings 1 to 4. Mark each side’s best replies and find the equilibrium. Then write one sentence on what would make cooperation last.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'qecon302-3',
    title: 'Sequential games and credibility',
    minutes: 13,
    goals: [
      'Draw a game tree and solve it by backward induction',
      'Tell a credible threat from an empty one',
      'Explain how a commitment can change what happens',
    ],
    steps: [
      {
        say: 'So far everyone moved at once. Often one side moves first and the other sees it. That changes everything, and the table gives way to a tree.',
        board: {
          title: 'QECON 302 · Lesson 3: Moving in turn',
          lines: [
            'Game trees',
            'Backward induction',
            'Threats that are not credible',
            'Commitment and the ultimatum game',
          ],
        },
      },
      {
        say: 'A firm decides whether to enter a market with one incumbent. If it enters, the incumbent can fight with a price war or share the market.',
        board: {
          title: 'The entry game',
          lines: [
            '(Entrant, Incumbent), $ millions',
            'Stay out                                  → 0, 10',
            'Enter, then incumbent FIGHTS            → −2, 2',
            'Enter, then incumbent ACCOMMODATES      → 3, 5',
            'The entrant moves first. The incumbent sees it.',
          ],
        },
      },
      {
        say: 'The rule is to start at the end. Look at the last decision, choose what that player would really do, then step back and decide knowing the result.',
        board: {
          title: 'Backward induction',
          lines: [
            '1. Find the last decision point.',
            '2. That player takes the best payoff for themselves.',
            '3. Replace that point with the result.',
            '4. Step back one move and repeat.',
          ],
        },
      },
      { say: 'Apply it. If the entrant enters, the incumbent compares 2 from fighting with 5 from sharing, and shares. Entering then pays 3, more than 0.' },
      {
        say: 'The incumbent may say it will fight. That is a threat, and a threat is credible only if carrying it out is in the threatener’s interest.' },
      { say: 'Here it is not: fighting pays 2, sharing 5. The threat is empty, and a smart entrant ignores it. (Enter, Accommodate) is called subgame perfect.',
      },
      {
        say: 'A twist: as a table, this game has a second Nash equilibrium, (Stay out, Fight). Fight is never tested if no one enters. Backward induction drops it.',
        board: {
          title: 'Same game as a table',
          lines: [
            '(Entrant, Inc.)        Fight      Accommodate',
            'Enter                  −2, 2         3, 5',
            'Stay out               0, 10         0, 10',
            'Nash: (Enter, Accommodate) and (Stay out, Fight)',
          ],
        },
      },
      {
        check: {
          ask: 'Change one payoff: fighting now gives the incumbent 6 instead of 2. What does backward induction say?',
          replies: [
            'Enter, then the incumbent shares',
            'Enter, then the incumbent fights',
            'The entrant stays out',
            'Cannot be told without more information',
          ],
          right: 2,
          why: 'After entry the incumbent now gets 6 by fighting and 5 by sharing, so it fights. The entrant would get −2, so it stays out. The threat became credible, so it works.',
        },
      },
      {
        say: 'A threat can be made credible by acting first. Say the incumbent already built spare capacity, paid in advance, so a price war is cheap.',
        board: {
          title: 'Commitment changes the game',
          lines: [
            'The capacity is built and its cost is sunk.',
            'Stay out → 0, 9 · Enter, fight → −2, 5 · Enter, share → 3, 4',
            'Fight now pays the incumbent 5 against 4 for sharing.',
            'The entrant expects a fight and stays out. Incumbent gets 9.',
          ],
        },
      },
      { say: 'Now the incumbent gets 9, better than the 5 from sharing. Removing your own options can be your strongest move, if it is visible and hard to undo.' },
      {
        say: 'Now the ultimatum game. A proposer splits $10 in whole dollars. The responder accepts, and they split as offered, or rejects and both get nothing.',
        board: {
          title: 'The ultimatum game',
          lines: [
            'Proposer offers x of $10 to the responder.',
            'Accept: responder gets x, proposer gets 10 − x.',
            'Reject: both get 0.',
            'Backward induction: responder accepts any x ≥ 1.',
          ],
        },
      },
      { say: 'So the proposer offers $1 and keeps $9. Real people often reject offers well below an even split. Fairness is part of their payoff.' },
      {
        check: {
          ask: 'Same game with a $20 pot, in whole dollars, and a responder who only cares about money. What offer does backward induction predict?',
          replies: ['$10, an even split', '$1, the smallest positive amount', '$19, nearly everything', '$5, a quarter of the pot'],
          right: 1,
          why: 'The responder prefers any positive amount to nothing, so the proposer need only offer $1 and keep $19. Real people who value fairness often reject that.',
        },
      },
      {
        solve: {
          title: 'Backward induction on a three-step game',
          prompt: 'Payoffs are (P1, P2). P1 moves first: Take ends it at 2, 0, or Pass. Then P2: Take ends it at 1, 3, or Pass. Then P1: Take ends it at 4, 2, or Pass for 3, 5. What is P2’s payoff in the backward-induction outcome?',
          answer: 0,
          hints: [
            'Start at P1’s last move. Take gives P1 4, Pass gives 3. What does P1 do?',
            'Then P2 compares Take (3) with Pass, which leads to (4, 2) and gives P2 only 2.',
          ],
          solution: 'At the last move P1 takes 4 over 3, giving 4, 2. So P2 compares Take (3) with Pass (2) and takes, giving 1, 3. So P1 compares Take (2) with Pass (1) and takes right away. The outcome is 2, 0: P2’s payoff is 0.',
          after: 'The game ends at once with 2 and 0, though both could reach 3 and 5. Foresight can destroy cooperation when each step is rational.',
        },
      },
      { say: 'Repeat a dilemma a known number of times and it unravels: defect in the last round, then the one before, back to round one. An unknown end helps.' },
      {
        note: {
          prompt: 'Think of a threat or promise you have heard in real life. Was it credible? Say why, using what the person would gain or lose by following through.',
          example: 'My landlord said he would sue over a $40 charge. It was not credible, because the court fee would cost him more than $40.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A game tree shows who moves when and what they know. Solve it by backward induction: start at the end and work back.',
      'A threat is credible only if carrying it out is in the threatener’s own interest when the time comes.',
      'A visible commitment that changes payoffs, like sunk spare capacity, can make a threat credible.',
      'The ultimatum game predicts a tiny offer, but fairness changes real payoffs, so people reject lowball offers.',
    ],
    words: [
      { term: 'game tree', means: 'a diagram of who moves when, with the payoffs at the ends' },
      { term: 'backward induction', means: 'solving a game from its last move to its first' },
      { term: 'credible threat', means: 'a threat the threatener would carry out when the time came' },
      { term: 'subgame perfect', means: 'a set of plans that is a best choice at every point of the tree' },
      { term: 'commitment', means: 'a hard-to-reverse step that changes what you will do later' },
      { term: 'sunk cost', means: 'money already spent that cannot be recovered' },
    ],
    homework: {
      deed: 'Draw a tree of a real negotiation and solve it backward',
      how: 'Pick a real negotiation: a salary offer, a used-car price, a lease. Draw who moves first, the choices, and the results. Give each result a rank for each side. Work backward from the last move. Then write down any threat in the story and decide if it is credible.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'qecon302-4',
    title: 'Auctions, bargaining and incentives',
    minutes: 14,
    goals: [
      'Explain why bidding your true value is best in a second-price auction',
      'Describe how bidders shade in a first-price auction and what the winner’s curse is',
      'Choose a reserve price and solve a simple bargaining game',
    ],
    steps: [
      {
        say: 'Auctions sell everything from used cars to radio spectrum to the ads beside a search. The designer sets the rules, and the rules shape behavior.',
        board: {
          title: 'QECON 302 · Lesson 4: Designing rules',
          lines: [
            'Auction formats',
            'Bid your value, or shade it?',
            'Winner’s curse and reserve prices',
            'Bargaining, and rules that make honesty pay',
          ],
        },
      },
      {
        say: 'Assume each bidder knows what the item is worth to them, a private value, and no one else knows it. Four classic ways to sell, each a different game.',
        board: {
          title: 'Four formats',
          lines: [
            'English: open, price rises, last one in wins',
            'Dutch: price falls, first to speak wins and pays it',
            'First-price sealed: highest bid wins, pays own bid',
            'Second-price sealed: highest wins, pays 2nd-highest bid',
          ],
        },
      },
      {
        say: 'William Vickrey studied the last one and won a Nobel. The surprise: in a second-price auction, bidding your true value is the best you can do.',
        board: {
          title: 'Why bid your value',
          lines: [
            'Your value is 100. The top rival bid is b.',
            'Bid 100: win if b < 100, pay b, gain 100 − b ≥ 0',
            'Bid 80: lose if 80 < b < 100. You miss a profit.',
            'Bid 120: you win at b in (100, 120). You pay more than 100.',
          ],
        },
      },
      { say: 'Your bid decides only whether you win, never what you pay. Bid lower and risk a lost gain; bid higher and risk a loss. Truth is dominant.' },
      {
        check: {
          ask: 'Second-price auction. Your value is $60 and you bid $75. The highest rival bid is $68. What happens?',
          replies: ['You win, pay $75, and lose $15', 'You win, pay $68, and lose $8', 'You lose the auction and pay nothing', 'You win, pay $68, and gain $7'],
          right: 1,
          why: 'You win, since 75 > 68, and pay the second-highest bid, $68. The item is worth $60 to you, so you lose $8. Bidding your true $60 would have lost the auction and saved you the $8.',
        },
      },
      {
        say: 'First-price is different. Bidding your full value wins but earns zero, so you shade. With two bidders and values even from 0 to 100, bid half.',
        board: {
          title: 'First-price: the best bid',
          lines: [
            'Rival bids half their value, so you win with bid b if',
            'their value < 2b: chance 2b/100.',
            'Expected gain = (v − b) · 2b/100',
            'Slope 0:  v − b = b, so b = v/2. Bid half your value.',
          ],
        },
      },
      { say: 'More bidders mean less shading, since someone is likelier to beat you. With n bidders and values spread evenly, the bid is (n − 1)/n of your value.' },
      { say: 'And revenue? Under textbook assumptions the formats earn the seller the same on average.' },
      { say: 'Those assumptions: independent private values, bidders alike and neutral to risk, no teaming up. When they fail, the rules matter most.' },
      {
        lab: {
          title: 'A sealed second-price sale',
          at: 2,
          intro: 'At the order desk, Winston sells an old brass ticker machine by sealed bid. Highest bid wins and pays the second-highest. You value it at $100.',
          steps: [
            { do: 'Read the rules Winston chalked up', see: 'Sealed bids, one each. Odalys and a collector have already sealed theirs. You do not see them. Highest bid wins and pays the second-highest bid.' },
            {
              do: 'Choose your sealed bid',
              ask: 'The machine is worth $100 to you. What do you bid?',
              replies: ['$100, my true value', '$120, to be sure of winning', '$70, to pay less'],
              right: 0,
              why: 'Your bid never sets your price here, only whether you win. Above $100 you could pay more than it is worth, below it you could lose a gain.',
            },
            { do: 'Open the envelopes', see: 'Odalys bid $70. The collector bid $85. You bid $100. Winston reads them out, and you win the machine.' },
            {
              do: 'Work out the price and your gain',
              ask: 'What do you pay, and what is your gain?',
              replies: ['$85 paid, $15 gain', '$100 paid, no gain', '$70 paid, $30 gain'],
              right: 0,
              why: 'The winner pays the second-highest bid, the collector’s $85. Your gain is the $100 value minus $85, which is $15.',
            },
            {
              do: 'Replay it with a bid of $80',
              ask: 'If you had bid $80 instead, what would have happened?',
              replies: ['You lose, and give up a $15 gain', 'You win and pay $80', 'You still win and pay $85'],
              right: 0,
              why: 'The collector’s $85 beats $80, so the collector wins. Shading your bid only cost you the $15 you would have earned.',
            },
          ],
          record: 'In your own words: why does the second-price rule make honesty the best policy?',
          after: 'That is mechanism design: set the rules so telling the truth is the best move. Online ad auctions grew out of this idea.',
        },
      },
      {
        check: {
          ask: 'First-price auction, four bidders with values spread evenly. Your value is $80. What is the equilibrium bid, using (n − 1)/n?',
          replies: ['$80', '$60', '$40', '$70'],
          right: 1,
          why: 'With n = 4, the bid is 3/4 of your value, 0.75 × 80 = $60. $80 earns nothing if you win, and $40 is the two-bidder bid, which shades far too much.',
        },
      },
      {
        say: 'When the item has one true value that no one knows, like an oil lease, each bid is an estimate. The highest estimate wins: the winner’s curse.' },
      { say: 'So the winner tends to be the most optimistic bidder, and tends to overpay. Shade your estimate down to allow for that.',
      },
      {
        say: 'A seller can set a reserve price. One bidder’s value is even from 0 to 100. A reserve r sells, at r, if value ≥ r: chance (100 − r)/100.',
        board: {
          title: 'A reserve price',
          lines: [
            'Expected revenue = r · (100 − r)/100',
            'Slope: (100 − 2r)/100 = 0, so r = 50',
            'Revenue at r = 50: 50 × 0.5 = 25',
            'A reserve that sometimes means no sale can beat none.',
          ],
        },
      },
      {
        say: 'Bargaining is a game too. Two people split $100. A offers; B accepts or waits one round and offers back, but the pie shrinks to δ times its size.' },
      { say: 'Patience is power: the side that loses less from waiting keeps more. Keep that in mind in any negotiation of your own.',
        board: {
          title: 'Two rounds of bargaining',
          lines: [
            'Round 2: A must accept or get 0, so B keeps all, 100δ.',
            'So in round 1, A must give B at least 100δ.',
            'δ = 0.5: B gets 50, A keeps 50',
            'The more B loses by waiting, the more A can keep.',
          ],
        },
      },
      {
        solve: {
          title: 'Choose the reserve price',
          prompt: 'You sell one item to a single buyer whose value is spread evenly between $0 and $200. You post a minimum price r. Expected revenue is `r × (200 − r)/200`. What r maximizes it?',
          answer: 100,
          unit: 'dollars',
          hints: [
            'Expand it: revenue = r − r²/200. Take the derivative with respect to r.',
            'Set 1 − r/100 = 0. Solve for r.',
          ],
          solution: 'Revenue = r − r²/200. Its derivative is 1 − r/100. Set it to zero: r = 100. Check: revenue at 100 is 100 × 100/200 = $50, and at 80 it is 80 × 120/200 = $48. The best price is half the top value.',
          after: 'Half the highest value. A seller who accepts some no-sales earns more than one who sells to everyone at a low price.',
        },
      },
      {
        solve: {
          title: 'The cost of waiting',
          prompt: 'A and B split $100 as in the board. A offers first. If B refuses, the pie shrinks to 70% and B makes a last offer, which A takes or gets nothing. How many dollars does A keep?',
          answer: 30,
          unit: 'dollars',
          hints: [
            'Round 2: B proposes and keeps the whole shrunken pie. How big is it?',
            'A must offer B at least that in round 1. A keeps the rest.',
          ],
          solution: 'In round 2 the pie is 0.7 × 100 = $70, and B would keep all of it. So A must offer B $70 in round 1 or B waits. A keeps 100 − 70 = $30.',
          after: 'Thirty. First mover does not always win: waiting is a threat B can credibly make, because waiting is B’s own best reply if offered less.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a designer use the rules of a game to make people’s best choice match what the designer wants?',
          look: ['rules', 'incentive', 'best', 'honest', 'bid'],
          model: 'The designer changes the payoffs through the rules. In a second-price auction the winner pays the second bid, so bidding your true value is best. When honesty pays, the designer learns what people really value.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'In a second-price auction, bidding your true value is dominant. A first-price auction needs shading, like v/2 against one rival.',
      'Under textbook assumptions the formats earn the same on average, but common values bring the winner’s curse.',
      'A reserve price can raise revenue even though it sometimes means no sale.',
      'In bargaining, patience is power. The cost of waiting decides how the pie is split.',
    ],
    words: [
      { term: 'private value', means: 'what an item is worth to you alone, known only to you' },
      { term: 'second-price auction', means: 'highest bid wins and pays the second-highest bid' },
      { term: 'bid shading', means: 'bidding below your true value to leave yourself a gain' },
      { term: 'winner’s curse', means: 'the winner of a common-value auction tends to have overpaid' },
      { term: 'reserve price', means: 'a minimum price the seller will accept' },
      { term: 'mechanism design', means: 'choosing the rules of a game so people’s best choices give the outcome you want' },
    ],
    homework: {
      deed: 'Run a play-money sealed-bid auction with friends',
      how: 'Gather 3 or 4 people. Give each a secret value for an item, say $5 to $20 on a slip. Run one first-price sealed round and one second-price round with slips of paper. Compare how bids differed from values and what the seller earned in each round. Write three sentences on what you saw.',
      link: 'https://www.fcc.gov/auctions',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'qecon302-5',
    title: 'Practice: finding every equilibrium',
    minutes: 13,
    goals: [
      'Mark best responses in a 3×3 table quickly and without slips',
      'Find every pure Nash equilibrium, not just the first one',
      'Check a candidate cell by testing each player’s switch',
    ],
    steps: [
      {
        say: 'This unit is practice. You know what a Nash equilibrium is. Now you find them fast, find all of them, and catch your own mistakes.',
        board: {
          title: 'QECON 302 · Lesson 5: Every equilibrium',
          lines: [
            'A worked 3×3 table, then yours, then one alone',
            'The slips people really make',
            'Checking a cell: can anyone gain by switching alone?',
          ],
        },
      },
      {
        say: 'Here is a worked one. Row picks T, M or B. Col picks L, C or R. Mark Row’s best number in each column, then Col’s best in each row.',
        board: {
          title: 'Worked example',
          lines: [
            '(Row, Col)    L       C       R',
            'T           3, 3    0, 2    1, 1',
            'M           2, 0    2, 2    0, 1',
            'B           1, 1    1, 0    4, 4',
          ],
        },
      },
      { say: 'Row first. In column L, Row’s numbers are 3, 2, 1, so T. In C they are 0, 2, 1, so M. In R they are 1, 0, 4, so B.' },
      { say: 'Now Col. In row T, Col’s numbers are 3, 2, 1, so L. In row M, 0, 2, 1, so C. In row B, 1, 0, 4, so R.' },
      {
        say: 'Three cells carry both marks. This game has three equilibria. Had you stopped at the first, you would have missed the best one.',
        board: {
          title: 'Three equilibria',
          lines: [
            '(T, L) pays 3, 3',
            '(M, C) pays 2, 2',
            '(B, R) pays 4, 4',
            'Always scan the whole table. Never stop at one.',
          ],
        },
      },
      {
        check: {
          ask: 'Marking Row’s best replies, which numbers do you compare?',
          replies: [
            'Row’s own payoffs, down one column at a time',
            'Row’s own payoffs, across one row at a time',
            'Both players’ payoffs added up in each cell',
            'Col’s payoffs, down one column at a time',
          ],
          right: 0,
          why: 'Hold Col’s choice fixed, which means one column, and compare Row’s first numbers down it. Reading across a row compares choices Row does not control.',
        },
      },
      {
        say: 'That is the slip people make most. The second most common: reading the other player’s number. Row’s payoff is always the first in the cell.',
        board: {
          title: 'The slips to catch',
          lines: [
            '1. Comparing across a row for Row (wrong direction)',
            '2. Reading the other player’s number',
            '3. Stopping at the first equilibrium',
            '4. Calling the best total an equilibrium',
            '5. Forgetting ties: a tie gets two marks',
          ],
        },
      },
      { say: 'The fourth slip is the one from the prisoner’s dilemma. A cell good for both is not stable if one player gains by leaving it.' },
      { say: 'The fix for all of them is one habit. For any cell you circle, ask: if Row alone switched, would Row gain? If Col alone switched, would Col?' },
      { say: 'Your turn. Mark the table and find the one equilibrium. Then check it: could either player gain by switching alone?' },
      {
        solve: {
          title: 'Find the one equilibrium',
          prompt: 'Payoffs are (Row, Col). `A: X 4,1  Y 2,3  Z 1,2`. `B: X 3,2  Y 5,4  Z 2,1`. `C: X 1,4  Y 4,2  Z 3,3`. Mark best replies and find the only pure Nash equilibrium. What do its two payoffs add up to?',
          answer: 9,
          hints: [
            'Row’s best replies: to X it is A (4), to Y it is B (5), to Z it is C (3).',
            'Col’s best replies: to A it is Y (3), to B it is Y (4), to C it is X (4). Which cell has both marks?',
          ],
          solution: 'Row marks (A, X), (B, Y) and (C, Z). Col marks (A, Y), (B, Y) and (C, X). Only (B, Y) has both, paying 5 and 4, which add to 9. Check: Row switching to A or C gets 2 or 4, less than 5; Col switching to X or Z gets 2 or 1, less than 4.',
          after: 'Nine, and you checked it both ways. That last check takes ten seconds and catches most slips.',
        },
      },
      { say: 'Now walk over to the price board. Winston has chalked one up, and he likes to hide a trap in it.' },
      {
        lab: {
          title: 'Testing cells on the price board',
          at: 1,
          intro: 'Winston chalked a 3×3 game on the price board. Let us test cells one by one, the way you would check a colleague’s work.',
          steps: [
            { do: 'Read the board', see: 'Rows A, B, C; columns 1, 2, 3. A: 5,5  0,6  1,1. B: 6,0  2,2  0,1. C: 1,1  1,0  3,3. Winston has circled (A, 1).' },
            {
              do: 'Test Winston’s circled cell',
              ask: 'Is (A, 1), paying 5 and 5, a Nash equilibrium?',
              replies: ['Yes, it has the best total', 'No, Row gains by moving to B', 'No, nobody can gain'],
              right: 1,
              why: 'Against column 1, Row gets 6 from B instead of 5 from A. Col also gains by moving to 2 (6 beats 5). A high total is not the test.',
            },
            { do: 'Mark every best reply', see: 'Row’s marks: column 1 → B, column 2 → B, column 3 → C. Col’s marks: row A → 2, row B → 2, row C → 3. Two cells carry both marks.' },
            {
              do: 'Name the equilibria',
              ask: 'Which cells are pure Nash equilibria?',
              replies: ['(B, 2) and (C, 3)', 'Only (A, 1)', 'Only (C, 3)'],
              right: 0,
              why: '(B, 2) pays 2, 2 and (C, 3) pays 3, 3. In each, no one gains by switching alone. (A, 1) is the prisoner’s-dilemma cell both would like but neither holds.',
            },
          ],
          record: 'In your own words: how do you check that a cell is an equilibrium in under a minute?',
          after: 'Good. When a colleague hands you a table, test their answer by deviations. Do not just redo it the same way and repeat the same slip.',
        },
      },
      {
        check: {
          ask: 'In a table, Row’s payoffs in column L are 4 for Up and 4 for Down. How do you mark Row’s best reply to L?',
          replies: ['Mark neither, since there is a tie', 'Mark only Up, the first one', 'Mark both Up and Down', 'Mark the one with the higher total'],
          right: 2,
          why: 'Both are best replies, so both get a mark. Skipping a tie can hide an equilibrium.',
        },
      },
      { say: 'One more on your own. Count the pure equilibria. A spreadsheet helps on big tables: one sheet for Row’s numbers, one for Col’s, MAX down each column.' },
      {
        solve: {
          title: 'How many equilibria?',
          prompt: 'Payoffs are (Row, Col). `Up: L 2,1  R 0,0`. `Down: L 0,0  R 1,2`. Two friends want to meet but prefer different places. How many pure Nash equilibria does this game have?',
          answer: 2,
          unit: 'equilibria',
          hints: [
            'Row’s best reply to L is Up (2 > 0); to R it is Down (1 > 0).',
            'Col’s best reply to Up is L; to Down it is R. Count the cells with both marks.',
          ],
          solution: 'Row marks (Up, L) and (Down, R). Col marks (Up, L) and (Down, R). Both cells carry two marks, so there are 2 pure equilibria: (Up, L) paying 2, 1 and (Down, R) paying 1, 2.',
          after: 'Two. When a game has several, the table alone cannot say which one people play. Habit, a focal point or a first move decides.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for finding equilibria in a table, in three to five short steps.',
          example: '1. Row: compare first numbers down each column, mark the best. 2. Col: compare second numbers across each row. 3. Circle cells with two marks. 4. Test each by switching. 5. Scan the whole table.',
        },
      },
      { pause: PAUSE },
      { say: 'Mark, circle, test by switching, scan the whole table. Next time: mixed strategies on real data, and the slip nearly everyone makes there.' },
    ],
    recap: [
      'Row compares its own payoffs down a column; Col compares its own across a row.',
      'Scan the whole table: many games have several equilibria, and the first is not always the best.',
      'Check any candidate by asking whether either player gains by switching alone.',
      'A cell with the best total is not an equilibrium unless no one wants to leave it.',
    ],
    words: [
      { term: 'best-response marking', means: 'underlining each player’s best payoff against each choice of the other' },
      { term: 'pure strategy', means: 'choosing one option for sure, with no chance involved' },
      { term: 'deviation', means: 'one player switching strategy while the others stay put' },
      { term: 'multiple equilibria', means: 'a game with more than one stable outcome' },
    ],
    homework: {
      deed: 'Find every equilibrium in a 3×3 game you build in a spreadsheet',
      how: '1. Open a free spreadsheet (Google Sheets or similar). 2. Build a 3×3 game from a real choice, such as three ways two roommates could split chores, with payoffs 1 to 9. 3. Put Row’s payoffs in one block and Col’s in another. 4. Use MAX to find each best reply and mark it with bold. 5. List every equilibrium and test each by switching. 6. Save the file and take a screenshot.',
      link: 'https://oyc.yale.edu/economics/econ-159',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'qecon302-6',
    title: 'Practice: mixed strategies on real data',
    minutes: 13,
    goals: [
      'Compute a mixed equilibrium using the other player’s payoffs',
      'Spot when a mix is impossible because a pure choice dominates',
      'Read real penalty-kick data as a test of mixing',
    ],
    steps: [
      {
        say: 'In lesson 2 you mixed so the other side was indifferent. Today you do it on harder games, and learn the slip nearly everyone makes.',
        board: {
          title: 'QECON 302 · Lesson 6: Mixing in practice',
          lines: [
            'Your mix makes the OTHER player indifferent',
            'So the other player’s payoffs set your mix',
            'A worked inspection game, then two on your own',
            'Does anyone really mix? The penalty-kick data',
          ],
        },
      },
      {
        say: 'A worked case. A manager can Inspect a worker or Trust. The worker can Work or Shirk. Inspecting costs the manager 2. Payoffs are (Manager, Worker).',
        board: {
          title: 'The inspection game',
          lines: [
            '(Manager, Worker)    Work       Shirk',
            'Inspect             −1, 1      −2, 0',
            'Trust                1, 1      −3, 3',
            'Wage 3, effort costs 2, work is worth 4 to the firm',
          ],
        },
      },
      { say: 'Check for a pure equilibrium first. If the worker works, the manager trusts. If she trusts, the worker shirks. Then she inspects. It cycles.' },
      {
        say: 'So both mix. The manager inspects with chance q. Pick q to make the WORKER indifferent, using the worker’s numbers.',
        board: {
          title: 'Step 1: the manager’s mix',
          lines: [
            'Worker, Work:  1 (whatever the manager does)',
            'Worker, Shirk: q × 0 + (1 − q) × 3 = 3 − 3q',
            '1 = 3 − 3q, so q = 2/3',
            'The manager inspects two times in three',
          ],
        },
      },
      {
        say: 'Now the worker works with chance w. Pick w to make the MANAGER indifferent, using the manager’s numbers.',
        board: {
          title: 'Step 2: the worker’s mix',
          lines: [
            'Inspect: w(−1) + (1 − w)(−2) = w − 2',
            'Trust:   w(1) + (1 − w)(−3) = 4w − 3',
            'w − 2 = 4w − 3, so w = 1/3',
            'The worker works one time in three',
          ],
        },
      },
      { say: 'Here is the surprise. Make inspection cheaper and the manager does not inspect more. The worker works more. Her costs set the worker’s mix.' },
      {
        check: {
          ask: 'You want to find the manager’s equilibrium chance of inspecting. Whose payoffs do you use?',
          replies: ['The manager’s own payoffs', 'The worker’s payoffs', 'The sum of both payoffs', 'Neither; it is always 1/2'],
          right: 1,
          why: 'The manager mixes only if she is indifferent, and her mix must keep the worker indifferent too. So the worker’s payoffs pin down her chance of inspecting.',
        },
      },
      {
        solve: {
          title: 'How often must the boss check?',
          prompt: 'A worker earns a wage of 4 and effort costs her 1, so working pays her 3. If she shirks and is not caught she gets 4; caught, she gets 0. The manager inspects with chance q. What q makes the worker indifferent?',
          answer: 0.25,
          tolerance: 0.005,
          accept: ['1/4', '.25', '25%'],
          hints: [
            'Working pays 3 for sure. Shirking pays 4 × (1 − q).',
            'Set 3 = 4(1 − q) and solve for q.',
          ],
          solution: 'Work: 3. Shirk: q × 0 + (1 − q) × 4 = 4 − 4q. Set equal: 3 = 4 − 4q, so 4q = 1 and q = 1/4. One inspection in four keeps her indifferent.',
          after: 'A quarter. A bigger wage gap between working and shirking means fewer checks are needed.',
        },
      },
      { say: 'Second slip. If your answer for p comes out below 0 or above 1, there is no mix. One choice dominates. Go back and look for a pure equilibrium.' },
      { say: 'Third slip: forgetting to check your mix. Put q back in. Both of the other side’s choices should pay exactly the same.' },
      { say: 'Does anyone really play like this? Sports are a good test: the stakes are high, the payoffs are clear, and the data are public.' },
      {
        say: 'Now real data. Ignacio Palacios-Huerta studied about 1,400 penalty kicks in top European leagues, published in 2003.',
        board: {
          title: 'Do pros really mix?',
          lines: [
            'Theory: kickers score equally often to each side',
            'Theory: each kick is not predictable from the last',
            'Data: scoring rates by side were nearly equal',
            'Data: pros’ choices looked close to random',
          ],
        },
      },
      { say: 'If a kicker scored far more often to the left, he should kick left more. Equal rates are what equilibrium predicts. The pros came close.' },
      {
        solve: {
          title: 'The kicker’s mix',
          prompt: 'Kicker’s scoring % (kick side, keeper’s dive): L/L 60, L/R 95, R/L 90, R/R 70. The kicker kicks left with chance p. What p leaves the keeper indifferent between diving left and right? Give a decimal to two places.',
          answer: 0.364,
          tolerance: 0.006,
          accept: ['4/11', '0.36', '.36', '.364'],
          hints: [
            'Keeper dives left: score = 60p + 90(1 − p). Keeper dives right: 95p + 70(1 − p).',
            '90 − 30p = 70 + 25p, so 20 = 55p.',
          ],
          solution: 'Dive left: 60p + 90(1 − p) = 90 − 30p. Dive right: 95p + 70(1 − p) = 70 + 25p. Set equal: 20 = 55p, so p = 4/11 ≈ 0.36. The kicker scores about 79% either way.',
          after: 'He kicks to his weaker side, left, only about 36% of the time, and still scores 79% of the time either way.',
        },
      },
      {
        check: {
          ask: 'A tennis player wins 70% of points serving wide and 50% serving to the body, whatever the receiver does. What is her best plan?',
          replies: ['Mix 50–50 to stay unpredictable', 'Always serve wide', 'Mix in proportion, 70–50', 'Always serve to the body'],
          right: 1,
          why: 'Wide is better whatever the receiver does, so it dominates. Mixing only makes sense when no single choice is best against everything.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the other player’s payoff, not your own, decide how often you choose each move in a mixed equilibrium?',
          look: ['indifferent', 'other', 'payoff', 'exploit'],
          model: 'I mix only if the other player cannot exploit me. That happens when they are indifferent between their choices, and whether they are indifferent depends on their payoffs. So my probabilities are set by their numbers.',
        },
      },
      { pause: PAUSE },
      { say: 'Mix to make the other side indifferent, use their numbers, and check the answer is between 0 and 1. Next: longer trees and the leader’s edge.' },
    ],
    recap: [
      'In a mixed equilibrium each player’s mix makes the other indifferent, so it is set by the other’s payoffs.',
      'Always check for a pure equilibrium or a dominant choice before mixing.',
      'A probability below 0 or above 1 means there is no mix: one choice dominates.',
      'Penalty-kick data show professionals mixing close to the theory: equal scoring rates on both sides.',
    ],
    words: [
      { term: 'indifference condition', means: 'the equation that makes a player’s choices pay the same on average' },
      { term: 'expected payoff', means: 'the average payoff, weighting each outcome by its chance' },
      { term: 'inspection game', means: 'a game where one side checks and the other may cheat, with no pure equilibrium' },
      { term: 'unpredictability', means: 'choosing so the other side cannot guess and exploit you' },
    ],
    homework: {
      deed: 'Log 30 rock-paper-scissors throws and test them for patterns',
      how: '1. Play 30 rounds of rock-paper-scissors with a friend or family member, and write down both throws each round. 2. Count how often each of you threw rock, paper and scissors. 3. Count how often each person repeated their last throw. 4. In equilibrium each throw comes a third of the time, about 10 of 30, with no pattern. 5. Write three sentences: did either of you have a pattern the other could exploit?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'qecon302-7',
    title: 'Practice: longer trees and the leader’s edge',
    minutes: 14,
    goals: [
      'Solve a three-stage game tree by backward induction without slips',
      'Show how a costly first move can make a threat credible',
      'Find the leader’s and follower’s quantities in a Stackelberg market',
    ],
    steps: [
      {
        say: 'In lesson 3 you solved short trees backward. Today the trees get longer, and the first move changes what threats are believable.',
        board: {
          title: 'QECON 302 · Lesson 7: Longer trees',
          lines: [
            'Start at the last move, always',
            'At each node, compare only the mover’s payoffs',
            'A costly first move can make a threat credible',
            'The leader’s edge in a market',
          ],
        },
      },
      {
        say: 'A worked case. An incumbent firm may first build extra capacity at a cost of 3. Then an entrant decides. If it enters, the incumbent fights or shares.',
        board: {
          title: 'Capacity before entry (Incumbent, Entrant)',
          lines: [
            'No build: Enter → Fight 2, −1 or Share 5, 3; Out 10, 0',
            'Build:    Enter → Fight 4, −1 or Share 2, 3; Out 7, 0',
            'Building costs 3 but makes fighting cheaper',
          ],
        },
      },
      { say: 'Start at the end. Without the build, after entry the incumbent shares, since 5 beats 2. The entrant sees that and enters: 3 beats 0.' },
      { say: 'With the build, after entry the incumbent fights, since 4 beats 2. The entrant sees that and stays out: 0 beats −1.' },
      {
        say: 'Now the first move. No build gives the incumbent 5. Build gives 7. So it builds, and the entrant stays out. The capacity is never used to fight.',
        board: {
          title: 'The solution',
          lines: [
            'Build → entrant stays out → incumbent gets 7',
            'No build would give only 5',
            'The threat to fight is credible only after the build',
            'Economist Avinash Dixit modeled this in 1980',
          ],
        },
      },
      {
        check: {
          ask: 'At a node where the entrant chooses, whose payoffs do you compare?',
          replies: ['The incumbent’s', 'The entrant’s', 'Both, added together', 'Whichever is larger'],
          right: 1,
          why: 'Each player picks what is best for them at their own node. Comparing the other player’s numbers is the most common slip in trees.',
        },
      },
      {
        say: 'The slips in trees: solving forward from the top, reading the wrong player’s number, and forgetting the plan for nodes nobody reaches.',
      },
      { say: 'That last one matters. A full answer says what each player would do at every node, even off the path. It is called a subgame perfect equilibrium.' },
      {
        solve: {
          title: 'A three-stage tree',
          prompt: 'A moves: Take ends it at (A 2, B 0), or Pass. Then B: Take ends it at (1, 3), or Pass. Then A: Take gives (4, 2), Pass gives (3, 5). Solve by backward induction. What is A’s payoff?',
          answer: 2,
          hints: [
            'Last node: A compares 4 (Take) with 3 (Pass), so A takes, giving (4, 2).',
            'B then compares Take, 3, with Pass, which leads to 2. B takes. Now compare A’s choices at the start.',
          ],
          solution: 'At the last node A takes (4 > 3), giving (4, 2). B compares Take (3) with Pass (2) and takes, giving (1, 3). A compares Take (2) with Pass (1) and takes. A gets 2 and B gets 0, though passing to the end would give 3 and 5.',
          after: 'Two. This is a small centipede game. In lab studies people often pass longer than theory says, which is itself worth knowing.',
        },
      },
      {
        say: 'Now a market. Two firms choose how much to make. Price is P = 120 − Q, where Q is their total. Each unit costs 20. The leader picks first.',
        board: {
          title: 'Stackelberg: the leader moves first',
          lines: [
            'Price P = 120 − (q1 + q2), cost 20 a unit',
            'Follower’s best reply: q2 = (100 − q1) ÷ 2',
            'Leader’s profit: (100 − q1 − q2) × q1',
            'Put in the reply: (100 − q1) ÷ 2 × q1',
          ],
        },
      },
      { say: 'Where does the follower’s reply come from? Its profit is (100 − q1 − q2) × q2. Set the derivative in q2 to zero: 100 − q1 − 2q2 = 0.' },
      { say: 'The leader’s profit is (100 − q1) × q1 ÷ 2, which peaks at q1 = 50. That is backward induction with calculus instead of a tree.' },
      { say: 'Same order as the tree: solve the follower first, put its reply into the leader’s problem, then solve the leader.' },
      {
        solve: {
          title: 'The leader’s market price',
          prompt: 'Price is `P = 120 − (q1 + q2)` and each unit costs 20. The follower’s best reply is `q2 = (100 − q1) ÷ 2`. The leader chooses q1 = 50. What is the market price?',
          answer: 45,
          unit: 'dollars',
          hints: [
            'First find q2: (100 − 50) ÷ 2.',
            'q2 = 25, so total output is 75. Price is 120 − 75.',
          ],
          solution: 'q2 = (100 − 50) ÷ 2 = 25. Total Q = 75. P = 120 − 75 = $45. The leader earns (45 − 20) × 50 = $1,250 and the follower (45 − 20) × 25 = $625.',
          after: '$45. Moving at the same time each would make about 33 units and earn about $1,111. Moving first is worth about $139 to the leader.',
        },
      },
      {
        check: {
          ask: 'Why does the leader make more than in the simultaneous game?',
          replies: [
            'It has lower costs than the follower',
            'It commits to a big output, and the follower’s best reply is to make less',
            'The follower does not know the leader’s choice',
            'The price is higher when the leader moves first',
          ],
          right: 1,
          why: 'Once 50 units are made, the follower’s best reply shrinks to 25. Commitment shifts the market toward the leader. The price is actually lower, $45 against about $53.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can spending money on something you never use, like idle capacity, make you better off?',
          look: ['commit', 'credible', 'threat', 'entrant', 'backward'],
          model: 'The spending changes my own payoffs, so fighting becomes my best reply if a rival enters. The rival works backward, sees the fight is now real, and stays out. The capacity pays by never being used.',
        },
      },
      { pause: PAUSE },
      { say: 'Start at the end, use the mover’s numbers, and give a plan for every node. Next lesson: auctions and bargaining, with your numbers checked.' },
    ],
    recap: [
      'Backward induction starts at the last moves and compares only the mover’s own payoffs at each node.',
      'A subgame perfect equilibrium gives a plan for every node, including ones never reached.',
      'A costly first move, such as capacity, can make a threat credible and deter entry.',
      'In a Stackelberg market the leader commits to a larger output and earns more than the follower.',
    ],
    words: [
      { term: 'subgame perfect equilibrium', means: 'a plan for every node, each choice best from that point on' },
      { term: 'entry deterrence', means: 'acting in advance so a rival chooses not to enter' },
      { term: 'Stackelberg leader', means: 'a firm that sets its output first, knowing others will react' },
      { term: 'centipede game', means: 'a long tree where taking early is the backward-induction answer' },
    ],
    homework: {
      deed: 'Draw a three-stage tree from a real decision and solve it backward',
      how: '1. Pick a real three-step situation, such as asking for a deadline extension (you ask, the instructor answers, you accept or push back), or a sibling deciding who drives. 2. Draw the tree on paper with every branch. 3. Give each end an honest payoff for each person. 4. Circle the best choice at each node, starting from the end. 5. Write the plan for every node, and one sentence on any threat that would not be credible. 6. Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'qecon302-8',
    title: 'Practice: auctions and bargaining, checked',
    minutes: 14,
    goals: [
      'Find equilibrium bids in a first-price auction with several bidders',
      'Use revenue equivalence to check an auction calculation',
      'Solve a three-round bargaining game with a shrinking pie',
    ],
    steps: [
      {
        say: 'Last practice lesson. Auctions with more bidders, a theorem that checks your sums, and a longer bargaining game. Then a live round at the order desk.',
        board: {
          title: 'QECON 302 · Lesson 8: Auctions and bargaining',
          lines: [
            'First-price bids with n bidders',
            'Revenue equivalence: a built-in check',
            'Three rounds of bargaining, solved backward',
          ],
        },
      },
      {
        say: 'In lesson 4 two bidders bid half their value. With n bidders and values spread evenly from 0 to some top, the bid is (n − 1) ÷ n of your value.',
        board: {
          title: 'First-price bid with n bidders',
          lines: [
            'bid = value × (n − 1) ÷ n',
            '2 bidders: half your value',
            '4 bidders: three-quarters of your value',
            'More rivals → shade less → bid closer to value',
          ],
        },
      },
      {
        check: {
          ask: 'Five bidders, values spread evenly from $0 to $100. Your value is $80. What is your equilibrium bid in a first-price auction?',
          replies: ['$40', '$80', '$64', '$16'],
          right: 2,
          why: 'Bid = 80 × 4 ÷ 5 = $64. With more rivals you cannot afford to shade much. $16 is the amount you shade, not the bid.',
        },
      },
      {
        say: 'Now a check you can use. Under these standard conditions, first-price and second-price auctions earn the seller the same on average.',
        board: {
          title: 'Revenue equivalence',
          lines: [
            'Same bidders, same values, private and independent',
            'Expected revenue is the same in either format',
            'Second-price: the seller gets the 2nd-highest value',
            'n bidders, values 0–100: expected 2nd = 100(n − 1)/(n + 1)',
          ],
        },
      },
      { say: 'William Vickrey proved the first version in 1961 and won a Nobel Prize for it in 1996. Use it as a check: two methods, one answer.' },
      {
        solve: {
          title: 'Expected revenue, four bidders',
          prompt: 'Four bidders with values spread evenly from $0 to $100 bid in a second-price auction. Expected revenue is the expected second-highest value, `100 × (n − 1) ÷ (n + 1)`. What is it?',
          answer: 60,
          unit: 'dollars',
          hints: [
            'Here n = 4, so (n − 1) ÷ (n + 1) = 3 ÷ 5.',
            '100 × 3 ÷ 5.',
          ],
          solution: 'Expected revenue = 100 × (4 − 1) ÷ (4 + 1) = 100 × 3 ÷ 5 = $60. A first-price auction with bids of 3/4 of value earns the same $60 on average.',
          after: '$60. With two bidders it would be only $33. Competition is the seller’s best friend.',
        },
      },
      { say: 'The common slips here: bidding your full value in a first-price auction, which wins nothing, and using the wrong n.' },
      { say: 'n counts every bidder, you included. Four people at the table means n = 4, not 3.' },
      { say: 'And remember the winner’s curse from lesson 4. These formulas are for private values. When the item is worth the same to all, shade more.' },
      { say: 'Come over to the order desk. We will run one first-price round with four bidders and check it against the second-price answer.' },
      {
        lab: {
          title: 'Four bidders at the order desk',
          at: 2,
          intro: 'At the order desk Winston hands out sealed values for a used slate, from $0 to $100. Four bidders, one first-price round.',
          steps: [
            { do: 'Read the values', see: 'Your slip says $80. Odalys has $60, Winston $40, and a visiting trader $20. Each of you knows only your own value.' },
            {
              do: 'Write your bid',
              ask: 'With four bidders, what is your equilibrium bid?',
              replies: ['$60', '$80', '$40'],
              right: 0,
              why: 'Bid = 80 × 3 ÷ 4 = $60. The others bid 3/4 of theirs too: $45, $30 and $15.',
            },
            { do: 'Open the bids', see: 'The slips read $60, $45, $30 and $15. You win and pay $60. Your gain is 80 − 60 = $20.' },
            {
              do: 'Check with second-price rules',
              ask: 'Under second-price rules everyone bids their value. What would you have paid?',
              replies: ['$60', '$80', '$45'],
              right: 0,
              why: 'You would win and pay the second-highest bid, Odalys’s $60. The same as first-price here, as revenue equivalence says it is on average.',
            },
          ],
          record: 'In your own words: what did the second-price check tell you about your first-price bid?',
          after: 'Two formats, one price. On real data they match only on average, but a check like this catches a slip in your sums.',
        },
      },
      {
        say: 'Now bargaining. A pie of $100 shrinks each round you fail to agree: $100, then $90, then $81. A offers first, then B, then A. Start at the end.',
        board: {
          title: 'Three rounds of bargaining',
          lines: [
            'Round 3 (A offers, pie $81): A keeps $81, B gets 0',
            'Round 2 (B offers, pie $90): B must give A $81',
            '       so B keeps $9',
            'Round 1 (A offers, pie $100): A must give B $9',
            '       so A keeps $91, and B accepts at once',
          ],
        },
      },
      { say: 'Notice who is strong. A has the last word, so A takes almost everything. Change who offers last and the split flips.' },
      {
        solve: {
          title: 'A slower-shrinking pie',
          prompt: 'Same three rounds, A then B then A, but the pie shrinks more slowly: $100, then $95, then $90. Each player accepts an offer equal to what they would get by waiting. How much does A keep in round 1?',
          answer: 95,
          unit: 'dollars',
          hints: [
            'Round 3: A keeps all $90. So in round 2, B must give A $90 out of $95.',
            'B keeps $5 in round 2. So in round 1, A must give B $5.',
          ],
          solution: 'Round 3: A gets $90. Round 2: B offers A $90 of the $95 pie and keeps $5. Round 1: A offers B $5 of $100 and keeps $95. B accepts at once.',
          after: '$95. The more slowly the pie shrinks, the more the last offerer’s power matters. Patience and the last word are worth money.',
        },
      },
      {
        check: {
          ask: 'You solved a bargaining game and found the first offer is rejected in equilibrium. What is most likely?',
          replies: [
            'Rejection is common in theory',
            'You made a slip; with full information the first offer is accepted',
            'The pie must be growing',
            'B must have the first move',
          ],
          right: 1,
          why: 'Waiting shrinks the pie, so both gain by agreeing at once on the share B could get by waiting. A rejected first offer in your answer is a sign to recheck your work.',
        },
      },
      {
        note: {
          prompt: 'List three checks you can run on an auction or bargaining answer before you trust it.',
          example: 'Is the bid below my value? Does first-price revenue match second-price revenue? Is the first offer accepted at once in bargaining?',
        },
      },
      { say: 'Write the answer as a plan, round by round. Then check it: would B really accept $9 now rather than wait? Waiting gives B $9 anyway, so yes.' },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit you take these tools to work: pricing, negotiating, bidding and paying people, the way professionals do it.' },
    ],
    recap: [
      'In a first-price auction with n bidders and evenly spread values, bid (n − 1) ÷ n of your value.',
      'Revenue equivalence says first- and second-price auctions earn the same on average, which makes a handy check.',
      'Solve bargaining games backward from the last round; in equilibrium the first offer is accepted.',
      'More rivals push bids toward values; a slowly shrinking pie gives the last offerer more power.',
    ],
    words: [
      { term: 'revenue equivalence', means: 'the result that standard auction formats earn the same on average' },
      { term: 'expected revenue', means: 'what the seller earns on average over many runs of the same auction' },
      { term: 'shrinking pie', means: 'a bargaining game where delay makes the total smaller' },
      { term: 'independent private values', means: 'each bidder’s value is their own and unrelated to the others’' },
    ],
    homework: {
      deed: 'Check a finished online auction against the theory',
      how: '1. On eBay, search for a common item and filter by Sold items (no account or bidding needed). 2. Open three finished auctions and note how many bidders there were and the final price. 3. eBay uses proxy bidding, so the winner pays about one bid step above the second-highest bid, much like a second-price auction. 4. For each, write the number of bidders and the price. 5. Write three sentences on whether more bidders went with higher prices.',
      link: 'https://www.ebay.com/help/buying/bidding/automatic-bidding?id=4014',
    },
  },
  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'qecon302-9',
    title: 'On the job: a rival cuts its price',
    minutes: 14,
    goals: [
      'Turn a manager’s pricing question into a payoff table built from real estimates',
      'Recommend a response using repeated-game reasoning',
      'Stay inside U.S. antitrust law when competing on price',
    ],
    steps: [
      {
        say: 'This unit is the job. Today you are a pricing analyst at a regional gym chain, and your manager has just forwarded you an email.',
        board: {
          title: 'QECON 302 · Lesson 9: The price cut',
          lines: [
            'The request: “Rival dropped to $30. Do we match?”',
            'Build the table from real estimates',
            'Read it as a repeated game',
            'Stay legal, then send the answer',
          ],
        },
      },
      { say: 'The email: “Peak Fitness cut its monthly fee from $40 to $30. Do we match? I need a recommendation by Friday.” A real question with a deadline.' },
      { say: 'First, numbers. Analysts estimate payoffs from data the company already has: member counts, how many left after past price changes, costs per member.' },
      {
        say: 'You build this in a spreadsheet. Monthly profit, in thousands of dollars, for each pair of prices. Each cell rests on a member estimate.',
        board: {
          title: 'Monthly profit, $ thousands (Us, Peak)',
          lines: [
            '                Peak $40      Peak $30',
            'Us $40           50, 50        30, 60',
            'Us $30           60, 30        40, 40',
            'Source: member data, churn after past price changes',
          ],
        },
      },
      {
        check: {
          ask: 'Peak is now at $30. In this one month, what is our best reply?',
          replies: ['Stay at $40 and earn 30', 'Match at $30 and earn 40', 'Raise to $50', 'It makes no difference'],
          right: 1,
          why: 'Against Peak at $30, matching earns 40 and holding earns 30. And you know this shape from lesson 2: it is a prisoner’s dilemma.',
        },
      },
      { say: 'But this is not one month. Gyms set prices every month for years. That is a repeated game, and in a repeated game the speed of your reply matters.' },
      {
        say: 'While you hold at $40, Peak earns 10 a month more than if both stayed at $40. Once you match, it earns 10 less. Peak watches how fast you react.',
        board: {
          title: 'Why a fast match matters',
          lines: [
            'Peak cuts, we wait: Peak earns 60 instead of 50',
            'We match: Peak earns 40 instead of 50',
            'A fast match makes the cut a losing move',
            'A slow one rewards it, and invites the next cut',
          ],
        },
      },
      {
        solve: {
          title: 'How slow is too slow?',
          prompt: 'Over a 12-month year, with no discounting, Peak gains $10 thousand a month while we wait and loses $10 thousand a month after we match, compared with both staying at $40. After how many months of waiting does Peak’s cut exactly break even for the year?',
          answer: 6,
          unit: 'months',
          hints: [
            'If we wait k months, Peak gains 10k and then loses 10 × (12 − k).',
            'Set 10k = 10(12 − k).',
          ],
          solution: 'Gain = 10k. Loss = 10(12 − k). They are equal when k = 12 − k, so k = 6. Wait less than six months and the cut loses Peak money over the year; wait more and it pays.',
          after: 'Six. Real managers usually answer in days, not months, and that is the reason.',
        },
      },
      {
        say: 'Now the law. In the U.S., the Sherman Act makes agreeing with a competitor on prices a federal crime. Price fixing can mean prison and large fines.',
        board: {
          title: 'The legal line (U.S.)',
          lines: [
            'Never discuss prices with a competitor',
            'Matching a public price on your own is legal',
            'Invitations to collude have drawn FTC action',
            'Unsure? Ask the company’s lawyer first',
          ],
        },
      },
      { say: 'So you never call Peak. You decide on your own, from public prices. The repeated game does the work a handshake would, and it stays legal.' },
      {
        check: {
          ask: 'A coworker suggests emailing Peak’s manager to say “Let us both go back to $40.” What is the right response?',
          replies: [
            'Fine, as long as it is only an email',
            'Fine, if the prices are fair to members',
            'No: that is an invitation to fix prices and can break antitrust law',
            'Fine, if nobody signs anything',
          ],
          right: 2,
          why: 'An agreement on price between rivals is illegal whether written, spoken or a nod. Even asking can draw an FTC case. Compete on your own decisions.',
        },
      },
      { say: 'Other legal tools exist: a public price-match promise, a better class schedule, a loyalty discount.' },
      { say: 'Each one changes the game without a word to a rival. That is competing, and it is exactly what the law wants.' },
      { say: 'Last step: the answer, told to your manager. Lead with the recommendation, give the one number that matters, name the risk, and keep it short.' },
      {
        code: {
          title: 'Email your manager',
          kind: 'write',
          prompt: 'Write the email to your manager: recommend whether to match Peak’s $30 price, give the key number from the table, and name one risk. 70 to 140 words.',
          starter: 'Hi Dana,\n\nI think we should maybe think about the price.\n\nThanks',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'Makes a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Names the $30 price', uses: '\\$30' },
            { name: 'Gives a number from the table, in thousands', uses: '\\$?\\d+(,\\d{3}| ?thousand|k)', flags: 'i' },
            { name: 'Names a risk', uses: '\\brisk', flags: 'i' },
            { name: 'Does not propose talking prices with Peak', lacks: '(call|email|contact|talk to|agree with) (peak|them)', flags: 'i' },
          ],
          hints: [
            'Start with one sentence: “I recommend we match Peak’s $30 fee now.” Then the reason.',
            'Give the number: matching earns about $40 thousand a month against $30 thousand if we hold. Then one risk, and what you would watch.',
          ],
          solution: 'Hi Dana,\n\nI recommend we match Peak’s $30 monthly fee this week. With Peak at $30, our model shows about $40 thousand a month in profit if we match, against $30 thousand if we hold at $40, because members leave for the cheaper gym. A fast match also makes the cut a losing move for Peak, which gives it a reason to raise its price again.\n\nThe main risk is that we lock in a price war at $30 for months. I will track sign-ups and cancellations weekly and report back in 30 days.\n\nBest,\nSam',
          review: 'A clear recommendation in the first line, the profit comparison as the reason, one honest risk, a next step, and nothing that suggests contacting the rival.',
          after: 'That is how analysis reaches a decision: one clear line, one number, one risk, one next step.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can matching a rival’s cut quickly lead to higher prices in the long run?',
          look: ['repeated', 'punish', 'quick', 'gain', 'incentive'],
          model: 'If I match fast, the rival gains little from cutting and then earns less than before. Over many months it learns that cutting does not pay, so both of us have a reason to keep prices up, with no agreement at all.',
        },
      },
      { pause: PAUSE },
      { say: 'Estimate the table, read it as a repeated game, stay legal, and say it in one clear email. Next: a negotiation across the table.' },
    ],
    recap: [
      'Build the payoff table from the company’s own data and say where each number comes from.',
      'Pricing rivals play a repeated prisoner’s dilemma; a fast match makes a price cut a losing move.',
      'In the U.S. any agreement with a competitor on price is illegal; decide alone from public prices.',
      'Tell the result in a short email: recommendation first, the key number, one risk, a next step.',
    ],
    words: [
      { term: 'price war', means: 'rivals cutting prices again and again to win customers' },
      { term: 'price fixing', means: 'competitors agreeing on prices, a crime under U.S. antitrust law' },
      { term: 'Sherman Act', means: 'the 1890 U.S. law that bans agreements to restrain trade, including price fixing' },
      { term: 'churn', means: 'the share of customers who leave in a period' },
      { term: 'price-match guarantee', means: 'a public promise to match a rival’s lower price' },
    ],
    homework: {
      deed: 'Compare three local prices and write a one-paragraph pricing memo',
      how: '1. Pick a product sold by three nearby businesses or websites: a gym month, a large pizza, an oil change. 2. Record each price, with the date and where you saw it. 3. Note any price-match promises or loyalty deals. 4. Write a short memo, as if to one of the owners: is this market in a price war, at a steady price, or mixed? What would you watch? 5. Save it as a document. Use only public prices; do not contact businesses about their pricing plans.',
      link: 'https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors/price-fixing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'qecon302-10',
    title: 'On the job: preparing a negotiation',
    minutes: 14,
    goals: [
      'Prepare a negotiation sheet: alternative, walk-away price, target and opening',
      'Find the bargaining range and where a fair split lands',
      'Negotiate honestly: firm on interests, truthful on facts',
    ],
    steps: [
      {
        say: 'Today you are the purchasing manager for a café group. Your coffee bean contract is up for renewal, and the supplier has sent its price.',
        board: {
          title: 'QECON 302 · Lesson 10: The negotiation',
          lines: [
            'The case: renewing a coffee bean contract',
            'BATNA, walk-away price, target, opening',
            'The bargaining range and a fair split',
            'Honest on facts, firm on interests',
          ],
        },
      },
      { say: 'Lesson 4 gave you bargaining in theory: the pie and the cost of waiting. Now we put it on one sheet you can take into the room.' },
      {
        say: 'The first word to know is BATNA: your best alternative to a negotiated agreement. Roger Fisher and William Ury named it in Getting to Yes, 1981.',
        board: {
          title: 'The negotiation sheet',
          lines: [
            'BATNA: what you do if there is no deal',
            'Walk-away price: the worst deal you will take',
            'Target: what you aim for, with a reason',
            'Opening: where you start, with a reason',
            'Their side: the same four, as best you can tell',
          ],
        },
      },
      { say: 'Your BATNA is your outside option, what you get if talks fail. The better it is, the stronger you are. So first, work to improve it.' },
      {
        say: 'The numbers. The supplier asks $11 a pound. Its beans cost it about $8, which is its walk-away. Yours is $11: above that, you would drop the blend.',
        board: {
          title: 'The bargaining range',
          lines: [
            'Supplier will not go below $8 a pound',
            'You will not go above $11 a pound',
            'Range (ZOPA): $8 to $11, worth $3 a pound',
            'Equal split of the gain: $9.50',
          ],
        },
      },
      { say: 'The range is called the zone of possible agreement, or ZOPA. Any price in it beats no deal for both. The fight is over where in it you land.' },
      { say: 'Nash’s bargaining solution splits the gain equally when both sides are equally patient: halfway, $9.50. Real deals land near there when power is even.' },
      {
        check: {
          ask: 'The supplier’s walk-away is $8 and yours is $11. Which price is outside the zone of possible agreement?',
          replies: ['$8.50', '$10.75', '$11.50', '$9.50'],
          right: 2,
          why: 'At $11.50 you would rather walk away, so no deal happens there. Every price from $8 to $11 beats no deal for both sides.',
        },
      },
      { say: 'Now improve your BATNA before you talk. You call a second roaster, and it quotes a similar bean at $10 a pound, in writing.' },
      {
        solve: {
          title: 'A better alternative',
          prompt: 'The supplier’s walk-away is $8 a pound. A written quote from another roaster at $10 a pound is now your walk-away. If the two sides split the bargaining range equally, what price per pound do they settle on?',
          answer: 9,
          unit: 'dollars a pound',
          accept: ['9.00', '$9.00'],
          hints: [
            'The range is now $8 to $10.',
            'Halfway between 8 and 10.',
          ],
          solution: 'The new range runs from $8 (supplier’s walk-away) to $10 (your new alternative). An equal split lands at the midpoint, (8 + 10) ÷ 2 = $9 a pound, fifty cents better than before.',
          after: 'Nine dollars. One phone call saved fifty cents a pound. At 4,000 pounds a year that is $2,000.',
        },
      },
      {
        say: 'Ethics, plainly. You may keep your walk-away price private. You may not invent a quote or a fact.',
        board: {
          title: 'Honest and firm',
          lines: [
            'Fine: keeping your walk-away price to yourself',
            'Fine: saying no, and waiting',
            'Not fine: a made-up quote or a false fact',
            'In the U.S., lying about a material fact can be fraud',
          ],
        },
      },
      { say: 'Lying also fails as strategy. This is a repeated game with a supplier you will see every year, and a caught lie ends the trust.' },
      {
        check: {
          ask: 'Which of these is acceptable in an honest negotiation?',
          replies: [
            'Saying a rival quoted $9 when it quoted $10',
            'Declining to say what your walk-away price is',
            'Claiming a contract is ready to sign elsewhere when none is',
            'Inventing a deadline from your boss',
          ],
          right: 1,
          why: 'You never have to reveal your walk-away. Every other choice states a false fact, which can break the law and wrecks trust in a repeated relationship.',
        },
      },
      { say: 'Come to the order desk. Odalys will play the supplier’s sales rep, and you have your sheet.' },
      {
        lab: {
          title: 'A contract talk at the order desk',
          at: 2,
          intro: 'Odalys sits across the order desk as the supplier’s rep. You have your sheet: walk-away $10, from a written quote. Let us run it.',
          steps: [
            { do: 'Let her open', see: 'Odalys: “Costs are up everywhere. We need $11 a pound this year, same terms.” She slides a price sheet across.' },
            {
              do: 'Choose your opening',
              ask: 'Where should you open?',
              replies: ['$8.50, with the reason that another roaster quoted lower', '$10, your walk-away', '$11, to keep things friendly'],
              right: 0,
              why: 'Open inside the range but near the far end, with a true reason. Opening at your walk-away leaves you no room to move.',
            },
            { do: 'Mention your alternative', see: 'You say another roaster quoted $10 in writing. Odalys pauses. “We have worked together five years. Could we do $9.75 with free delivery?”' },
            {
              do: 'Value her offer',
              ask: 'Delivery costs you $0.40 a pound now. What is $9.75 with free delivery really worth to you?',
              replies: ['$9.35 a pound', '$9.75 a pound', '$10.15 a pound'],
              right: 0,
              why: 'Free delivery saves $0.40, so the true cost is 9.75 − 0.40 = $9.35. Trading on more than price is how both sides gain: it is worth more to you than it costs her.',
            },
            { do: 'Close and write it down', see: 'You agree at $9.75 with free delivery for a year. Odalys says she will send the contract. You send a short email that day, restating the terms.' },
          ],
          record: 'In your own words: why did adding delivery to the deal help both sides?',
          after: 'Good work. You were honest, you had a real alternative, and you found a trade that cost her less than it was worth to you.',
        },
      },
      {
        note: {
          prompt: 'Fill in a negotiation sheet for a real negotiation in your life: BATNA, walk-away, target and opening, each with a reason.',
          example: 'My phone plan. BATNA: switch to a carrier at $35. Walk-away: $40. Target: $35 with my data. Opening: ask to match $30 promo for new customers.',
        },
      },
      { pause: PAUSE },
      { say: 'Know your alternative and improve it, find the range, trade on more than price, and never lie. Next: auctions in real business.' },
    ],
    recap: [
      'Prepare a negotiation sheet: BATNA, walk-away price, target and opening, each with a reason.',
      'The zone of possible agreement runs between the two walk-away prices; an even split lands near the middle.',
      'Improving your BATNA before you talk moves the whole range your way.',
      'Keep your walk-away private but never lie about facts; in the U.S. that can be fraud.',
    ],
    words: [
      { term: 'BATNA', means: 'best alternative to a negotiated agreement: what you do if there is no deal' },
      { term: 'walk-away price', means: 'the worst terms you will accept, also called the reservation price' },
      { term: 'ZOPA', means: 'zone of possible agreement: the prices both sides prefer to no deal' },
      { term: 'Nash bargaining solution', means: 'a split that shares the gain from a deal according to bargaining power' },
      { term: 'anchor', means: 'a first number that pulls the talk toward it' },
    ],
    homework: {
      deed: 'Prepare and hold one real negotiation about your own bill or purchase',
      how: '1. Choose a small negotiation that is yours: a phone, internet or insurance bill, or a used item you are buying or selling. 2. Look up one real alternative, such as a competitor’s posted price, and save it. 3. Write your sheet: BATNA, walk-away, target, opening. 4. Call or message and ask, politely and truthfully. 5. Write down the result and what you would change. A “no” still counts: you practiced and you know your range.',
      link: 'https://www.pon.harvard.edu/tag/batna/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'qecon302-11',
    title: 'On the job: bidding in real auctions',
    minutes: 13,
    goals: [
      'Work out the most to bid for a search ad from conversion data',
      'Bid on a sealed government or business contract without the winner’s curse',
      'Recognize bid rigging and report it, never join it',
    ],
    steps: [
      {
        say: 'Auctions run much of business now. Today you are a marketing analyst for a small bakery that buys search ads, and you also bid on a city contract.',
        board: {
          title: 'QECON 302 · Lesson 11: Real auctions',
          lines: [
            'Search ads: auctions run every time someone searches',
            'Your bid limit comes from your own data',
            'Sealed contract bids and the winner’s curse',
            'Bid rigging: a federal crime',
          ],
        },
      },
      { say: 'Each time someone searches “birthday cake near me,” an auction decides whose ads show and in what order. It runs in a fraction of a second.' },
      { say: 'The rules differ by platform and change, so read each one’s help pages.' },
      { say: 'In search ads, the price you pay per click is usually set by the ads ranked below yours, not by your own bid alone.' },
      {
        say: 'Whatever the format, your limit comes from your data. What is one click worth to you? The share of clicks that buy, times the profit on a sale.',
        board: {
          title: 'Value of one click',
          lines: [
            'Value per click = conversion rate × profit per order',
            'Bakery: 3% of clicks order, $30 profit an order',
            'Value per click = 0.03 × 30 = $0.90',
            'Never let your cost per click go above it',
          ],
        },
      },
      {
        solve: {
          title: 'The most a click is worth',
          prompt: 'In your ads account, 4% of clicks lead to an order, and each order brings $22 in profit after the cost of the goods. What is one click worth to the bakery?',
          answer: 0.88,
          unit: 'dollars',
          accept: ['$0.88', '88 cents'],
          hints: [
            'Value per click = conversion rate × profit per order.',
            '0.04 × 22.',
          ],
          solution: 'Value per click = 0.04 × $22 = $0.88. Any cost per click above $0.88 loses money on average.',
          after: '88 cents. This one number turns an auction into a sensible budget.',
        },
      },
      { say: 'Notice the bid limit is the same idea as lesson 4: in a second-price style auction, bid what the thing is worth to you.' },
      { say: 'Now check your conversion rate. With only 50 clicks a rate is noisy. Wait for a few hundred before you trust it, and recheck it monthly.' },
      {
        check: {
          ask: 'Your clicks cost $1.10 each on average and your value per click is $0.88. What should you do first?',
          replies: [
            'Raise your bid to win more clicks',
            'Lower your bid or improve the page so more clicks order',
            'Keep going; volume will fix it',
            'Stop tracking conversions',
          ],
          right: 1,
          why: 'Each click loses 22 cents on average. Bid less, or raise the value of a click by making the page turn more visits into orders.',
        },
      },
      {
        say: 'Second job: the city asks for sealed bids to cater twelve events. Lowest bid wins. It is a reverse auction: sellers bid down, not up.',
        board: {
          title: 'A sealed-bid contract',
          lines: [
            'Lowest price wins; you are paid your own bid',
            'Your cost is an estimate, and estimates have errors',
            'The winner is often the one who guessed lowest',
            'So add a margin for the winner’s curse',
          ],
        },
      },
      { say: 'It is lesson 4’s winner’s curse turned around. Among many bidders, the lowest bid often comes from whoever underestimated the cost the most.' },
      {
        solve: {
          title: 'Pricing a sealed bid',
          prompt: 'Your estimated cost for the twelve events is $18,000. Past jobs show your estimates run about 5% low. You want a 10% profit on the true cost. Bid = adjusted cost × 1.10. What do you bid?',
          answer: 20790,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$20,790'],
          hints: [
            'Adjust the cost up by 5%: 18,000 × 1.05.',
            '18,900 × 1.10.',
          ],
          solution: 'Adjusted cost = 18,000 × 1.05 = $18,900. Bid = 18,900 × 1.10 = $20,790. Bidding $19,800 (10% on the raw estimate) would leave only about 5% profit if the estimate runs low again.',
          after: '$20,790. Losing a contract costs nothing. Winning one at a loss costs a year of work.',
        },
      },
      {
        say: 'Now the line you never cross. Bidders agreeing who will win, or what to bid, is bid rigging. In the U.S. it is a federal crime under the Sherman Act.',
        board: {
          title: 'Bid rigging (U.S.)',
          lines: [
            'Agreeing who wins, or taking turns: illegal',
            'Agreeing to bid high, or not to bid: illegal',
            'Public contracts: the DOJ has a strike force for it',
            'Asked to join? Refuse, write it down, tell a lawyer',
          ],
        },
      },
      { say: 'The Justice Department set up its Procurement Collusion Strike Force in 2019 for public contracts. Its site explains how to report a tip.' },
      {
        check: {
          ask: 'A rival caterer suggests you “sit this one out” and they will skip the next city contract. What is this?',
          replies: ['Normal networking', 'Bid rigging, which is illegal', 'A legal joint venture', 'A focal point'],
          right: 1,
          why: 'Taking turns winning is a classic form of bid rigging. It is a crime in the U.S. Refuse, keep a note of it, and talk to a lawyer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a bidder for a sealed contract add a margin above a careful cost estimate?',
          look: ['winner’s curse', 'estimate', 'lowest', 'error'],
          model: 'Every estimate has errors. The lowest bid tends to come from whoever underestimated the most, so winning is a sign my estimate may be too low. A margin protects me from winning only the jobs I priced wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Price a click from your data, add a margin to sealed bids, and never rig one. Next: designing pay that gets the work you want.' },
    ],
    recap: [
      'Value per click = conversion rate × profit per order; keep your cost per click below it.',
      'In a sealed low-bid contract, add a margin for estimate error: the winner is often the one who guessed lowest.',
      'Bid rigging — agreeing who wins or what to bid — is a federal crime in the U.S.',
      'Read each platform’s auction rules; formats differ and change.',
    ],
    words: [
      { term: 'conversion rate', means: 'the share of visitors or clicks that become a sale' },
      { term: 'cost per click', means: 'what an advertiser pays each time someone clicks an ad' },
      { term: 'reverse auction', means: 'an auction where sellers bid prices down and the lowest wins' },
      { term: 'bid rigging', means: 'bidders secretly agreeing who wins or what to bid, a crime' },
      { term: 'procurement', means: 'how an organization buys goods and services, often by bids' },
    ],
    homework: {
      deed: 'Work out the value of a click for a real small business',
      how: '1. Choose a small business you know or invent one with real prices, such as a local bakery or a tutoring service. 2. Look up its real prices online, and estimate its profit per sale (say 30% of price, and write that down as a guess). 3. Assume a conversion rate of 2%, 4% and 6%. 4. Work out the value per click for each in a short spreadsheet. 5. Write two sentences on the highest cost per click you would accept and why. Do not buy any ads.',
      link: 'https://www.justice.gov/procurement-collusion-strike-force',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'qecon302-12',
    title: 'On the job: designing a bonus that works',
    minutes: 13,
    goals: [
      'Set a bonus large enough that effort pays for the employee',
      'Check that the total pay still attracts and keeps people',
      'Spot incentives that reward the wrong behavior',
    ],
    steps: [
      {
        say: 'Last case of the unit. An operations manager asks you: “Design a bonus for our sales team that gets more deals closed. Keep it fair.”',
        board: {
          title: 'QECON 302 · Lesson 12: Paying for results',
          lines: [
            'The boss cannot see effort, only results',
            'Rule 1: the bonus must make effort worth it',
            'Rule 2: total pay must beat the outside job',
            'Rule 3: reward only what you really want',
          ],
        },
      },
      { say: 'This is a game between a principal, the company, and an agent, the employee. The principal moves first by setting the rules.' },
      { say: 'The problem is hidden effort. You see whether a deal closes, not how hard someone tried. Luck matters too. That is called moral hazard.' },
      {
        say: 'Say extra effort costs a rep the equal of $400 a month in time and stress. It raises the chance of a big deal from 30% to 70%.',
        board: {
          title: 'Rule 1: effort must pay',
          lines: [
            'Effort raises the deal chance by 0.70 − 0.30 = 0.40',
            'Expected bonus gain = 0.40 × B',
            'Effort pays when 0.40 × B ≥ $400',
            'So B ≥ $1,000 per deal',
          ],
        },
      },
      { say: 'Economists call rule 1 incentive compatibility: the rep’s own best choice is the one you want. The bonus works only through the change in chances.' },
      {
        check: {
          ask: 'Extra effort raises the chance of a sale from 50% to 60% and costs the rep $300 a month. What is the smallest bonus that makes effort pay?',
          replies: ['$300', '$600', '$3,000', '$500'],
          right: 2,
          why: 'The chance rises by only 0.10, so 0.10 × B ≥ 300 and B ≥ $3,000. When effort barely changes results, a bonus has to be large to matter.',
        },
      },
      {
        say: 'Rule 2 is participation. The whole package must beat what the rep could get elsewhere, or good people leave.',
        board: {
          title: 'Rule 2: the job must be worth taking',
          lines: [
            'Expected pay = base + 0.70 × $1,000 = base + $700',
            'Minus the effort cost of $400',
            'Must be at least the outside offer, $3,000 a month',
            'base + 700 − 400 ≥ 3,000',
          ],
        },
      },
      {
        solve: {
          title: 'The lowest base pay that keeps them',
          prompt: 'A rep can earn $3,000 a month elsewhere. Here, effort costs her the equal of $400 a month and gives a 70% chance of a deal paying a $1,000 bonus. What is the lowest monthly base pay at which she takes the job and works hard?',
          answer: 2700,
          unit: 'dollars',
          accept: ['$2,700'],
          hints: [
            'Expected bonus = 0.70 × 1,000 = $700.',
            'base + 700 − 400 ≥ 3,000.',
          ],
          solution: 'Expected bonus = 0.70 × $1,000 = $700. She needs base + 700 − 400 ≥ 3,000, so base ≥ $2,700. At that base the job is worth exactly her outside offer.',
          after: '$2,700. Check pay against real data: the U.S. Bureau of Labor Statistics posts wages by job and area.',
        },
      },
      { say: 'Rule 3 is the one that bites. People do what is paid, not what is meant. Steven Kerr called it the folly of rewarding A while hoping for B, in 1975.' },
      {
        say: 'A real case: Wells Fargo set hard sales goals for new accounts. Staff opened millions of accounts customers never asked for. It came out in 2016.',
        board: {
          title: 'When incentives go wrong',
          lines: [
            'Paid on accounts opened → fake accounts',
            'Paid on calls closed fast → problems not solved',
            'Paid on individual sales → no one helps a teammate',
            'Fix: reward the real goal; check quality; audit',
          ],
        },
      },
      { say: 'The bank paid billions in penalties and settlements. The lesson is to test a plan by asking: what is the cheapest way to hit this target?' },
      { say: 'That is mechanism design from lesson 4: choose the rules so each person’s best move is the one you want.' },
      { say: 'Teams add a last twist. If a team bonus is shared by ten, each person’s extra effort earns a tenth of the reward. That is free riding.' },
      {
        check: {
          ask: 'A bonus pays per new customer signed. Which risk should you check for first?',
          replies: [
            'Reps sign customers who cancel within a month',
            'Reps work too hard',
            'Customers pay too much',
            'The bonus is taxed',
          ],
          right: 0,
          why: 'If only signing is paid, signing customers who soon leave is the cheapest way to earn it. Pay part of the bonus after 90 days, or on customers still active.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a bonus be bigger when effort only changes results a little?',
          look: ['chance', 'effort', 'cost', 'expected'],
          model: 'The rep gains the bonus times the change in chance. If effort only raises the chance a little, the expected gain is small, so the bonus has to be large before it covers the cost of the effort.',
        },
      },
      { pause: PAUSE },
      { say: 'Make effort pay, make the job worth taking, reward the real goal. Next unit you carry one real project of your own from plan to finish.' },
    ],
    recap: [
      'Incentive compatibility: bonus × change in chance must cover the cost of effort.',
      'Participation: expected pay minus effort cost must beat the employee’s outside offer.',
      'People do what is paid; test a plan by asking the cheapest way to hit the target.',
      'Team bonuses invite free riding; mix team and individual rewards and check quality.',
    ],
    words: [
      { term: 'principal–agent problem', means: 'one side acts for another whose effort or information it cannot fully see' },
      { term: 'moral hazard', means: 'acting differently, often less carefully, when the other side bears the cost' },
      { term: 'incentive compatibility', means: 'a rule under which a person’s own best choice is the one wanted' },
      { term: 'participation constraint', means: 'the condition that the deal is at least as good as the outside option' },
      { term: 'free riding', means: 'enjoying a shared benefit without doing your share' },
    ],
    homework: {
      deed: 'Audit one incentive in your life and redesign it on one page',
      how: '1. Pick a real incentive you live under or have seen: a work bonus, a store loyalty program, a class participation grade, a family chore deal. 2. Write what it pays for and what it is meant to achieve. 3. Write the cheapest way to earn it without doing the real goal. 4. Redesign it so effort on the real goal pays and gaming it does not. 5. Save it as one page. If it is your workplace’s plan, keep it to yourself unless you choose to share it kindly.',
      link: 'https://www.bls.gov/oes/',
    },
  },
  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'qecon302-13',
    title: 'Your project: choosing a real game to model',
    minutes: 13,
    goals: [
      'Choose a real strategic situation in your own life small enough to model this month',
      'Write the decision your model will help you make',
      'List the players, their options and the numbers you need, each with a source',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing and keep it: a strategy brief, a one-page model of a real game you face, with a recommendation.',
        board: {
          title: 'QECON 302 · Your Project: Plan It',
          lines: [
            'One project, four lessons, yours to keep',
            'A real game from your life, modeled and solved',
            'Today: choose it, name the decision, list the numbers',
          ],
        },
      },
      {
        say: 'Pick a situation where your result depends on what someone else does, and where you have a real choice to make soon.',
        board: {
          title: 'Good project games',
          lines: [
            'A rent renewal, a salary offer, a used-car purchase',
            'Pricing your own side business against a rival',
            'A club or team choice where others may free ride',
            'Selling something online: price, timing, format',
          ],
        },
      },
      { say: 'Two rules. It must be yours: your decision, your money, your time. And you must be able to find real numbers for it this week.' },
      { say: 'Our example all unit is Maya. Her landlord wants to raise her rent from $1,200 to $1,320 a month on a new one-year lease. She has two weeks to answer.' },
      {
        say: 'First, the decision. A model without a decision is a puzzle, not a tool.',
        board: {
          title: 'The project question',
          lines: [
            'Weak: “Is my landlord being fair?”',
            'Better: “What rent should I counter with?”',
            'Better: “At what rent should I move instead?”',
            'Name the decision and the date you must make it',
          ],
        },
      },
      { say: 'Next, the game. Maya and the landlord are the players. She can accept, counter or move. He can accept a counter, hold firm, or re-rent.' },
      {
        check: {
          ask: 'Which of these makes the best project for this class?',
          replies: [
            'Predicting the result of a national election',
            'Your own upcoming talk about a job offer’s pay',
            'How two global oil producers set output',
            'Whether a stock will rise next week',
          ],
          right: 1,
          why: 'The job offer is yours, it is a real game with another side, and you can find real numbers. The others are too large to model well, or are not games you play.',
        },
      },
      { say: 'Now the numbers. Each side’s walk-away depends on its BATNA, from lesson 10. Maya can look up hers from public sources and estimate his.' },
      {
        say: 'Maya’s side. She found a similar apartment listed at $1,250. Moving would cost about $600 for a truck, deposits and time off.',
        board: {
          title: 'Maya’s numbers and sources',
          lines: [
            'Other apartment: $1,250 a month   listing site   firm',
            'Moving cost: $600 one time        truck quote    firm',
            'Spread over 12 months: $50 a month',
            'Her walk-away: other rent + monthly moving cost = ?',
          ],
        },
      },
      {
        solve: {
          title: 'Maya’s walk-away rent',
          prompt: 'The other apartment rents for $1,250 a month. Moving there costs $600 once. Spread the moving cost over a 12-month lease. What is the highest rent at which Maya should stay rather than move?',
          answer: 1300,
          unit: 'dollars a month',
          accept: ['$1,300'],
          hints: [
            'Spread the moving cost: 600 ÷ 12.',
            '$50 a month. Add it to $1,250.',
          ],
          solution: 'Moving cost per month = 600 ÷ 12 = $50. Moving costs her 1,250 + 50 = $1,300 a month in effect. Any rent below $1,300 to stay beats moving.',
          after: '$1,300. So $1,320 is above her walk-away, and she has a reason to push back.',
        },
      },
      { say: 'The landlord’s side is a guess, so she marks it. If she leaves, he may have a month empty and pay about $400 to clean and list it.' },
      {
        check: {
          ask: 'Maya does not know how long the unit would sit empty. How should her plan treat that?',
          replies: [
            'Leave it out of the model',
            'Assume it would rent the same day',
            'Use the landlord’s word for it',
            'Mark it as an assumption and look for data to test it',
          ],
          right: 3,
          why: 'Guesses are fine if they are labeled and tested. Local listings, how long similar units stay listed, give her real evidence.',
        },
      },
      { say: 'Before anything else, check the rules. Some cities and states limit rent increases or require notice. Check your state and city before you plan.' },
      { say: 'Keep it small: two players, three choices each, numbers you can source. A small model done well beats a big one done badly.' },
      {
        note: {
          prompt: 'Write your project question in one sentence, the decision it helps you make, and the date you must decide by.',
          example: 'What salary should I counter with for the warehouse lead job, and at what number would I keep my current job? I answer by March 14.',
        },
      },
      { pause: 'Any questions so far? Choosing the game is the hardest part, so ask now if you are unsure your idea is the right size.' },
      { say: 'Do the homework carefully. The next three lessons run on the plan you write today.' },
    ],
    recap: [
      'Choose a real game that is yours, with a decision coming soon and numbers you can find.',
      'Write the decision and its date before you model anything.',
      'List the players, their options and each number with its source.',
      'Mark guesses as assumptions and plan how to test them; check local rules first.',
    ],
    words: [
      { term: 'strategy brief', means: 'a short document that models a situation and recommends a move' },
      { term: 'project question', means: 'the one question a model is built to answer, tied to a decision' },
      { term: 'assumption', means: 'a number or belief used in a model that is not yet proved' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
    ],
    homework: {
      deed: 'Write your project plan: the game, the decision, the numbers',
      how: '1. Pick a real game you face in the next month: a rent, pay, purchase or sale, a club choice, or your side business’s price. 2. Write the project question, the decision and the date. 3. Name the players and two or three options each. 4. List every number you need, find as many as you can from real sources (listings, quotes, posted prices), and mark the rest as guesses. 5. Work out your own walk-away. 6. Save it as one page named Project Plan.',
      link: 'https://oyc.yale.edu/economics/econ-159',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'qecon302-14',
    title: 'Your project: building and solving the model',
    minutes: 14,
    goals: [
      'Build your game in a spreadsheet with inputs kept apart from results',
      'Solve it with the right tool: a table, a tree or a bargaining range',
      'Turn the solution into a plan of moves, including what you do if they say no',
    ],
    steps: [
      {
        say: 'Today you build and solve your model. Bring your plan from last time. By the end you have a spreadsheet and a first answer.',
        board: {
          title: 'QECON 302 · Your Project: Do It',
          lines: [
            'Sheet 1: inputs, each with its source',
            'Sheet 2: the game, built from the inputs',
            'Sheet 3: the solution and your plan',
          ],
        },
      },
      { say: 'Keep inputs on their own sheet, and let every other cell point to them. When a number changes next week, the whole model updates.' },
      {
        say: 'Next choose the tool. Each kind of game from this class has its own.',
        board: {
          title: 'Pick the right tool',
          lines: [
            'Both choose at once → payoff table, mark best replies',
            'One moves, then the other → tree, solve backward',
            'Dividing a gain → walk-aways, range, split',
            'Hidden effort or pay → bonus rules from lesson 12',
          ],
        },
      },
      {
        check: {
          ask: 'Maya counters, then the landlord answers, then she decides to stay or move. Which tool fits best?',
          replies: ['A 2×2 payoff table', 'A game tree solved backward', 'A mixed-strategy equation', 'An auction model'],
          right: 1,
          why: 'The moves come in order and each side sees the last move, so it is a sequential game. Draw the tree and solve it from the end.',
        },
      },
      { say: 'Maya’s range first. Her walk-away is $1,300. For the landlord she estimates one empty month and $400 in costs, then a new tenant at $1,320.' },
      {
        say: 'So his yearly income without Maya is 11 × $1,320 − $400, which is $14,120. Spread over 12 months, about $1,177. Above that, keeping her pays.',
        board: {
          title: 'Maya’s bargaining range',
          lines: [
            'Landlord’s walk-away: 14,120 ÷ 12 ≈ $1,177',
            'Maya’s walk-away: $1,300',
            'Range: about $1,177 to $1,300',
            'His $1,320 is above her walk-away',
          ],
        },
      },
      {
        solve: {
          title: 'The even split',
          prompt: 'The landlord’s walk-away is $1,176.67 a month and Maya’s is $1,300. If they split the range evenly, what rent do they land on? Round to the nearest dollar.',
          answer: 1238,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$1,238', '1238.33', '$1,238.33'],
          hints: [
            'The even split is the midpoint of the two walk-aways.',
            '(1,176.67 + 1,300) ÷ 2.',
          ],
          solution: 'Midpoint = (1,176.67 + 1,300) ÷ 2 = 2,476.67 ÷ 2 ≈ $1,238. That is about $82 a month below his ask.',
          after: 'About $1,238. That is a target with a reason behind it, not a number pulled from the air.',
        },
      },
      { say: 'A model also has to face uncertainty. Maya does not know how the landlord will answer. So she puts a chance on each branch of the tree.' },
      {
        say: 'She thinks if she counters at $1,240, he says yes 80% of the time. If he says no and holds at $1,320, she moves, costing her $1,300 in effect.',
        board: {
          title: 'Expected cost of countering at $1,240',
          lines: [
            'Yes (80%): she pays $1,240',
            'No (20%): she moves, worth $1,300 to her',
            'Expected: 0.8 × 1,240 + 0.2 × 1,300',
            'Compare with simply accepting $1,320',
          ],
        },
      },
      {
        solve: {
          title: 'Is the counter worth it?',
          prompt: 'If Maya counters at $1,240, the landlord accepts with chance 0.8. If he refuses, she moves, which costs her $1,300 a month in effect. What is her expected monthly cost of countering?',
          answer: 1252,
          unit: 'dollars a month',
          accept: ['$1,252'],
          hints: [
            'Expected cost = 0.8 × 1,240 + 0.2 × 1,300.',
            '992 + 260.',
          ],
          solution: 'Expected cost = 0.8 × 1,240 + 0.2 × 1,300 = 992 + 260 = $1,252 a month. Accepting outright costs $1,320, so countering saves about $68 a month on average.',
          after: '$1,252. Countering beats accepting even if she is unsure he will agree.',
        },
      },
      {
        check: {
          ask: 'If Maya were sure the landlord would refuse any counter, what would countering at $1,240 cost her in effect?',
          replies: ['$1,240', '$1,252', '$1,300', '$1,320'],
          right: 2,
          why: 'A sure refusal means she moves, which is worth $1,300 to her. That still beats paying $1,320, so the counter cannot hurt her here.',
        },
      },
      { say: 'So countering wins at 80%, and it wins even at 0%, because moving beats his ask. That is what a good plan looks like: it holds either way.' },
      { say: 'The 80% is her weakest number. Mark it on the inputs sheet as a guess. Next lesson we test how much the answer depends on it.' },
      {
        say: 'Last, the plan. Write it as moves, the way a full strategy covers every node.',
        board: {
          title: 'Maya’s plan',
          lines: [
            '1. Thank him, and ask to renew at $1,240',
            '2. Reason: a comparable unit lists at $1,250',
            '3. If he counters below $1,300: accept',
            '4. If he holds at $1,320: give notice and move',
          ],
        },
      },
      { say: 'Notice the reason is true and public: a real listing. Never invent an offer. A plan built on facts survives being questioned.' },
      {
        explain: {
          ask: 'In your own words: why should your plan say what you do if the other side says no?',
          look: ['walk-away', 'credible', 'every', 'plan', 'backward'],
          model: 'A strategy covers every node, not only the hoped-for one. If I have decided in advance what I do after a no, I will not cave under pressure, and my walk-away is real rather than a bluff.',
        },
      },
      { pause: PAUSE },
      { say: 'Inputs apart, the right tool, a solved model and a plan for every answer. Next time we try to break it.' },
    ],
    recap: [
      'Keep inputs and sources on one sheet; make every other cell point to them.',
      'Choose the tool by the game: a table, a tree, a bargaining range or bonus rules.',
      'Put chances on uncertain branches and compare expected values.',
      'Write the solution as a plan of moves, including what you do after a no.',
    ],
    words: [
      { term: 'inputs sheet', means: 'the part of a model that holds the numbers and their sources' },
      { term: 'expected value', means: 'the average result, weighting each outcome by its chance' },
      { term: 'counteroffer', means: 'a new proposal made in reply to the other side’s offer' },
      { term: 'contingency plan', means: 'what you will do if things go a different way' },
    ],
    homework: {
      deed: 'Build and solve your project model in a spreadsheet',
      how: '1. Open a free spreadsheet. 2. Sheet 1: every input with its source and whether it is firm or a guess. 3. Sheet 2: the game, as a table, a tree (drawn as rows of branches) or a range, with every number pointing to Sheet 1. 4. Solve it: best replies, backward induction, or walk-aways and the split. 5. Put a chance on any uncertain answer and work out the expected value. 6. Sheet 3: your plan of moves, including what you do after a no. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'qecon302-15',
    title: 'Your project: testing and improving the model',
    minutes: 14,
    goals: [
      'Find the break point at which your recommendation changes',
      'Test your guesses against real data and a practice run',
      'Improve the model and record what changed and why',
    ],
    steps: [
      {
        say: 'Today you try to break your model. Every model is wrong somewhere. The question is whether the wrong part changes what you should do.',
        board: {
          title: 'QECON 302 · Your Project: Check It',
          lines: [
            'Which number, changed how much, flips the answer?',
            'Test your guesses with real data',
            'Practice the game with a friend',
            'Fix, and write down what changed',
          ],
        },
      },
      { say: 'Start with sensitivity analysis. Change one input at a time and watch the recommendation. The value where it flips is the break point.' },
      {
        say: 'Maya’s recommendation, “counter, and move if he holds at $1,320,” rests on her walk-away of $1,300. That rests on a $600 moving cost.',
        board: {
          title: 'When does moving stop being better?',
          lines: [
            'Walk-away = 1,250 + moving cost ÷ 12',
            'Moving beats $1,320 while the walk-away is below it',
            'Break point: 1,250 + M ÷ 12 = 1,320',
            'Solve for M',
          ],
        },
      },
      {
        solve: {
          title: 'The break point',
          prompt: 'Maya’s walk-away rent is `1,250 + M ÷ 12`, where M is the one-time moving cost. At what moving cost M does her walk-away equal the landlord’s ask of $1,320?',
          answer: 840,
          unit: 'dollars',
          accept: ['$840'],
          hints: [
            'Set 1,250 + M ÷ 12 = 1,320.',
            'M ÷ 12 = 70.',
          ],
          solution: '1,250 + M ÷ 12 = 1,320, so M ÷ 12 = 70 and M = $840. If moving would really cost more than $840, she should not threaten to move at $1,320.',
          after: '$840. Her estimate is $600, so she has a $240 cushion. Now she knows which number to double-check.',
        },
      },
      { say: 'A break point close to your estimate means that number needs real checking. One far away means you can relax about it.' },
      {
        check: {
          ask: 'Maya’s break point for moving cost is $840. A fuller estimate of her total moving cost comes back at $820. What should she conclude?',
          replies: [
            'Nothing changes; the plan is safe forever',
            'The plan still holds, but only just; she should recheck her other moving costs',
            'She must accept $1,320 at once',
            'The model is useless and should be dropped',
          ],
          right: 1,
          why: '$820 is still below $840, so moving still beats $1,320, but the cushion is now $20. Small extra costs could flip it, so the rest of her moving list needs a hard look.',
        },
      },
      { say: 'Now let us see a flip happen. Come to the price board. Winston has our old coffee shop game from lesson 1 chalked up, and an eraser.' },
      {
        lab: {
          title: 'Finding where the answer flips',
          at: 1,
          intro: 'Winston has the coffee shop game on the price board: both High 10, 10; both Low 7, 7; undercutting pays 14 against 4. He will change one number.',
          steps: [
            { do: 'Read the starting game', see: 'With undercutting at 14, Low is dominant for both (14 > 10 and 7 > 4). Both play Low and earn 7.' },
            {
              do: 'Winston rubs out the 14',
              ask: 'He writes 9 instead: undercutting a High rival now pays only 9. What is your best reply to a rival at High?',
              replies: ['High, earning 10', 'Low, earning 9', 'Either, they tie'],
              right: 0,
              why: 'Against High, staying High pays 10 and undercutting pays 9. So Low is no longer dominant.',
            },
            { do: 'Mark the best replies again', see: 'Against High the best reply is High (10 > 9). Against Low it is still Low (7 > 4). Two cells now carry both marks: (High, High) and (Low, Low).' },
            {
              do: 'Find the break point',
              ask: 'At what undercutting payoff does Low stop being a best reply to High?',
              replies: ['Below 10', 'Below 7', 'Below 14'],
              right: 0,
              why: 'Low beats High against a High rival only while the undercut pays more than 10. At 10 they tie; below it, matching High is the better reply.',
            },
          ],
          record: 'In your own words: what one number in your own project, if it moved, would flip your answer?',
          after: 'One number moved and a dilemma became a coordination game. Find that number in your own model before you trust it.',
        },
      },
      {
        say: 'Second test: real data. Replace guesses with evidence wherever you can.',
        board: {
          title: 'Testing guesses',
          lines: [
            'How long do similar units stay listed? → listing dates',
            'What do others pay? → public listings, wage data',
            'What will they say? → practice with a friend',
            'Log every change: old value, new value, source',
          ],
        },
      },
      { say: 'Maya checks: similar units in her area stayed listed about three weeks. So one empty month was a fair guess. She keeps it and notes why.' },
      { say: 'Third test: a practice run. Ask a friend to play the landlord, with your numbers but not your walk-away. Say your opening out loud.' },
      { say: 'People in real negotiations react to tone and timing, not only numbers. A practice run shows you where you hesitate or give too much away.' },
      {
        check: {
          ask: 'Your friend, playing the landlord, says “Fine, $1,240” at once. What does that suggest?',
          replies: [
            'Your counter was too low, so it offended him',
            'Your opening may have been too generous; you left room unused',
            'The model is proved right',
            'You should raise your walk-away',
          ],
          right: 1,
          why: 'An instant yes hints the other side valued the deal more than you thought. In a practice run, that is a cue to recheck their walk-away before the real talk.',
        },
      },
      { say: 'A practice run is only a hint, not data. But it is cheap, it is safe, and it often shows the weak spot.' },
      {
        say: 'Last, keep a change log. A reader trusts a model more when they can see what was tested and fixed.',
        board: {
          title: 'Maya’s change log',
          lines: [
            'Moving cost: $600 → $680 (added time off work)',
            'Walk-away: $1,300 → $1,307',
            'Empty month: kept; listings show about 3 weeks',
            'Plan: unchanged. Break point checked: $840',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is finding the break point more useful than checking every number in your model equally hard?',
          look: ['break point', 'flip', 'sensitive', 'decision'],
          model: 'Only numbers that could change the decision matter. The break point shows how far each one must move to flip my answer. Numbers far from their break points can stay rough; ones near it need real checking.',
        },
      },
      { pause: PAUSE },
      { say: 'Find the break point, test the guesses, practice once, and log every change. Next time you finish it and show it.' },
    ],
    recap: [
      'Sensitivity analysis changes one input at a time; the break point is where the recommendation flips.',
      'Check hardest the numbers whose break points sit close to your estimates.',
      'Replace guesses with real data, and practice the game once with a friend.',
      'Keep a change log: old value, new value, source, and whether the plan changed.',
    ],
    words: [
      { term: 'sensitivity analysis', means: 'changing one input at a time to see how the answer moves' },
      { term: 'break point', means: 'the value of an input at which the recommendation changes' },
      { term: 'change log', means: 'a record of what was changed in a model, when and why' },
      { term: 'role-play', means: 'practicing a negotiation with someone playing the other side' },
    ],
    homework: {
      deed: 'Test your model: find a break point, check a guess, log changes',
      how: '1. Pick the input your recommendation depends on most. 2. Change it in your spreadsheet until the answer flips, and write down the break point. 3. Replace at least one guess with real data, such as a listing, a quote or a posted wage, and note the source. 4. Practice your opening once with a friend playing the other side. 5. Add a change log tab: old value, new value, source, effect. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'qecon302-16',
    title: 'Your project: the brief, the talk and what next',
    minutes: 13,
    goals: [
      'Write a one-page strategy brief that a busy reader can act on',
      'Present your project in two minutes and describe it on a résumé',
      'Choose what to learn next in game theory',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish your project and show it: a one-page brief, a two-minute talk, and a line for your résumé.',
        board: {
          title: 'QECON 302 · Your Project: Show It',
          lines: [
            'The one-page strategy brief',
            'A two-minute talk',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The brief has five parts, in this order. The reader should know your recommendation from the first two lines.',
        board: {
          title: 'The strategy brief',
          lines: [
            '1. Recommendation, in one sentence',
            '2. The game: players, options, key numbers',
            '3. The solution and why',
            '4. Risks and the break point',
            '5. What happened, or what you will watch',
          ],
        },
      },
      { say: 'Maya’s first line: “Counter at $1,240 and move if the landlord holds at $1,320; moving only stops paying if it costs more than $840.”' },
      { say: 'Put the table or tree in as a small picture. Keep the math out of the body; one line of the key calculation is enough.' },
      {
        check: {
          ask: 'Which opening sentence best fits a strategy brief?',
          replies: [
            'This brief describes game theory and its history.',
            'I spent two weeks building a detailed spreadsheet.',
            'There are many factors to consider in a lease.',
            'Counter at $1,240; move only if he holds at $1,320.',
          ],
          right: 3,
          why: 'A busy reader wants the decision first. History, effort and vague factors can come later, or not at all.',
        },
      },
      { say: 'Then report what really happened, if it has. Maya’s landlord agreed to $1,260. Inside her range, a little above her target, $60 a month below his ask.' },
      { say: 'A model is judged on whether it helped you decide well, not on whether it guessed the exact number. $720 saved over the year is a good result.' },
      {
        say: 'Now the talk. Two minutes, four beats.',
        board: {
          title: 'The two-minute talk',
          lines: [
            'The situation and the decision (20 seconds)',
            'The model in one picture (40 seconds)',
            'The answer and the break point (30 seconds)',
            'What happened and what you learned (30 seconds)',
          ],
        },
      },
      { say: 'Practice it once out loud with a timer. Most people run long the first time. Cut the history, keep the decision.' },
      {
        say: 'On a résumé, name the skill, the tool and the result, in one line.',
        board: {
          title: 'A résumé line',
          lines: [
            'Built a game-theory model in Google Sheets of a lease',
            'renewal; used a bargaining range and break-point',
            'analysis to set a counteroffer that cut rent',
            '$60 a month below the landlord’s ask.',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Familiar with game theory.',
            'Took a class in strategy and negotiation.',
            'Modeled a lease renewal in a spreadsheet and cut the rent offer by $60 a month.',
            'Hard-working and analytical team player.',
          ],
          right: 2,
          why: 'It names the skill, the tool and a measured result. The others are claims a reader cannot check.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, your task, what you did, and the result. Interviewers call that the STAR method.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write the summary paragraph for your portfolio or brief: the decision, the game you modeled, the answer, and the result or what you will watch. 60 to 120 words.',
          starter: '',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: 'Names a game-theory tool', uses: '(equilibri|payoff|backward|bargaining range|break point|best repl|walk-away)', flags: 'i' },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Says the recommendation or result', uses: '(recommend|result|decided|agreed|outcome)', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Start with the decision: “I had to decide whether to renew my lease at $1,320 or move.”',
            'Then the model in one sentence, the answer in one, and the result or what you will watch in one.',
          ],
          solution: 'I had to decide whether to renew my lease at $1,320 a month or move. I modeled it as a bargaining game, using a real listing and a truck quote to set my walk-away at $1,300 and estimating the landlord’s at about $1,177. The even split suggested a counteroffer near $1,240, and a break-point check showed moving stays better unless it costs over $840. The landlord agreed to $1,260, a result that saves $720 over the year.',
          review: 'The decision first, the model named in plain words, real numbers with sources, the answer and its break point, and an honest result.',
          after: 'That paragraph is what a recruiter or a professor reads first. Keep it with your spreadsheet.',
        },
      },
      { say: 'What next? Ben Polak’s Yale course, Econ 159, is free online. Dixit and Nalebuff’s The Art of Strategy is a readable next book.' },
      { say: 'After that: behavioral game theory, on how real people play, and mechanism design, the field behind auctions and matching markets.' },
      {
        note: {
          prompt: 'Write the one thing from this class you will use first in your own life, and when you expect to use it.',
          example: 'Knowing my walk-away before any negotiation. I will use it when my car insurance renews in June.',
        },
      },
      { pause: 'Any questions before you finish? Ask about your brief, your talk, or what to study next.' },
      { say: 'You can now write a game, find its equilibria, solve it backward, bid, bargain and design incentives. Well done. Go and use it.' },
    ],
    recap: [
      'A strategy brief leads with the recommendation, then the game, the solution, the risks and the result.',
      'A two-minute talk: the decision, the model in one picture, the answer, and what happened.',
      'On a résumé name the skill, the tool and the result; in an interview tell it as a STAR story.',
      'Next: Yale’s free Econ 159, The Art of Strategy, then behavioral game theory and mechanism design.',
    ],
    words: [
      { term: 'executive summary', means: 'the opening lines of a report that give the decision and its reason' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'behavioral game theory', means: 'the study of how real people play games, using experiments' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show' },
    ],
    homework: {
      deed: 'Finish your strategy brief and present it to one person',
      how: '1. Write the one-page brief: recommendation, the game, the solution, risks and break point, result or what you will watch. 2. Add one small picture of your table or tree. 3. Practice the two-minute talk with a timer. 4. Present it to one person, in person or on a call, and ask for one thing that was unclear. 5. Add a résumé line and save the brief, the spreadsheet and the line together in one folder.',
      link: 'https://oyc.yale.edu/economics/econ-159',
    },
  },
];

// ─────────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'Row’s payoffs against Left and Right: X pays 4 and 1; Y pays 2 and 0; Z pays 3 and 2. Which strategy is dominated, so it can be crossed out?',
    replies: ['X', 'Y', 'Z', 'None of them'],
    right: 1,
    why: 'X beats Y against Left (4 > 2) and Right (1 > 0), and so does Z (3 > 2, 2 > 0). X is best against Left and Z against Right, so neither of those goes.',
  },
  {
    ask: 'Which statement best defines a Nash equilibrium?',
    replies: [
      'Each player’s strategy is a best reply to the others’ strategies',
      'The strategies that give the greatest total payoff to all players',
      'Each player has a dominant strategy and plays it',
      'No player earns less than any other player',
    ],
    right: 0,
    why: 'The test is stability: no one gains by switching alone. It need not be the best total, and a game can have an equilibrium without dominant strategies.',
  },
  {
    ask: 'Two farms share a lake. Both limit: 8 each. Both overfish: 4 each. One overfishes and the other limits: 10 and 2. What is the Nash equilibrium?',
    replies: ['Both limit', 'One overfishes, the other limits', 'Both overfish', 'There is none'],
    right: 2,
    why: 'Overfishing pays more against either choice (10 > 8 and 4 > 2), so it is dominant. Both overfish and earn 4, less than the 8 each from both limiting.',
  },
  {
    ask: 'A proposes a split of $100. If B refuses, the pie shrinks to 60% and B makes a last offer that A takes or leaves (leaving means $0). How much does A keep?',
    replies: ['$60', '$50', '$0', '$40'],
    right: 3,
    why: 'In round 2 B could keep all of the $60 pie, so A must offer B $60 now. A keeps $40. Answering $60 gives A’s share to B.',
  },
  {
    ask: 'In a repeated prisoner’s dilemma, cooperating pays 6 a round. Cheating once pays 9, then punishment pays 3 forever. At what δ is cooperating just worth it?',
    replies: ['δ = 0.5', 'δ = 1/3', 'δ = 2/3', 'δ = 0.25'],
    right: 0,
    why: '6 ≥ 9(1 − δ) + 3δ = 9 − 6δ gives δ ≥ 0.5. The value 1/3 is the temptation gain (3) divided by 9, which skips the punishment.',
  },
  {
    ask: 'A moves first: Stop gives 3 and 1 (A, B). Go lets B choose: Up gives 2 and 4, Down gives 5 and 2. What does backward induction predict?',
    replies: ['A goes, B picks Down: 5 and 2', 'A stops, payoffs 3 and 1', 'A goes, B picks Up: 2 and 4', 'A goes, B mixes between them'],
    right: 1,
    why: 'B would pick Up (4 beats 2), so Go gives A only 2. A prefers Stop for 3. Looking for A’s best outcome of 5 forgets that B chooses.',
  },
  {
    ask: 'A shop owner says she will slash prices to cost if anyone opens nearby. Slashing would cost her more than sharing the market. Why might an entrant ignore this?',
    replies: [
      'Owners of shops never cut prices',
      'Entrants cannot lose any money by entering',
      'Threats can never change what another player does',
      'Carrying it out would hurt her, so the threat is not credible',
    ],
    right: 3,
    why: 'A threat works only when following through is in the threatener’s interest. Here it is not, so a smart entrant sees through it and enters anyway.',
  },
  {
    ask: 'Second-price sealed-bid auction. Your value is $60. You bid $60 and the highest rival bid is $45. What happens?',
    replies: ['You lose, since you did not bid more', 'You win, pay $60, gain nothing', 'You win, pay $45, gain $15', 'You win, pay $45, gain $60'],
    right: 2,
    why: 'You win because 60 > 45 and pay the second-highest bid, $45. Your gain is 60 − 45 = $15. The gain is your value minus what you pay, not the whole value.',
  },
  {
    ask: 'Two bidders, first-price sealed bids, values spread evenly from 0 to 100. Your value is $70. What is the equilibrium bid?',
    replies: ['$50', '$35', '$70', '$45'],
    right: 1,
    why: 'With two bidders the equilibrium bid is half your value, $35. Bidding your full $70 would win but earn nothing.',
  },
  {
    ask: 'Several firms bid on an oil lease whose true value is the same for all but unknown. Why does the winner tend to overpay?',
    replies: [
      'The winner had the most optimistic estimate of the value',
      'Sellers always hide the true value of the lease',
      'Bidders always bid exactly their estimates',
      'The auction format charges the winner an extra fee',
    ],
    right: 0,
    why: 'The highest bid usually comes from the largest overestimate. A wise bidder shades the estimate down to allow for being the winner.',
  },
  // ── Units 2–4
  {
    ask: 'In a 3×3 game the cell (A, 1) pays 5 and 5, the highest total in the table, but Row earns 6 there by switching to B. What is (A, 1)?',
    replies: [
      'A Nash equilibrium, since it has the best total',
      'The outcome of dominant strategies',
      'Not an equilibrium: Row gains by switching alone',
      'An equilibrium as long as Col stays put',
    ],
    right: 2,
    why: 'An equilibrium needs every player’s choice to be a best reply. Row gains 1 by switching, so the cell is not stable, however good its total.',
  },
  {
    ask: 'In a mixed-strategy equilibrium, whose payoffs decide how often a manager inspects a worker?',
    replies: ['The worker’s payoffs', 'The manager’s own payoffs', 'The sum of both players’ payoffs', 'Neither; it is always one half'],
    right: 0,
    why: 'The manager’s mix must leave the worker indifferent between working and shirking, so the worker’s payoffs pin it down.',
  },
  {
    ask: 'You solve for a player’s chance of choosing Left and get p = 1.4. What does that tell you?',
    replies: [
      'Choose Left 140% of the time',
      'Round it down and choose Left every time',
      'The other player must be mixing wrong',
      'No mix works here; look for a dominant choice and a pure equilibrium',
    ],
    right: 3,
    why: 'A probability must lie between 0 and 1. An answer outside that range means one choice is best whatever the other side does, so there is no mixed equilibrium.',
  },
  {
    ask: 'Price is P = 100 − (q1 + q2), cost 10 a unit. The follower’s best reply is q2 = (90 − q1) ÷ 2. The leader makes q1 = 45. What is the price?',
    replies: ['$45.00', '$32.50', '$55.00', '$22.50'],
    right: 1,
    why: 'q2 = (90 − 45) ÷ 2 = 22.5, so Q = 67.5 and P = 100 − 67.5 = $32.50. $22.50 is the follower’s quantity, not the price.',
  },
  {
    ask: 'Three bidders in a first-price sealed auction have values spread evenly from $0 to $150. Your value is $90. What is your equilibrium bid?',
    replies: ['$90', '$45', '$60', '$30'],
    right: 2,
    why: 'With n bidders, bid (n − 1) ÷ n of your value: 90 × 2 ÷ 3 = $60. $45 is the two-bidder bid, and $30 is how much you shade.',
  },
  {
    ask: 'A rival gym cuts its fee. Which response is legal for you in the U.S.?',
    replies: [
      'Calling the rival to agree you both return to the old price',
      'Agreeing with the rival to split the town’s neighborhoods',
      'Asking a trade group to set one fee for all gyms',
      'Matching the rival’s public price on your own decision',
    ],
    right: 3,
    why: 'Deciding your own price from public information is competition. Agreeing on prices or markets with a rival is illegal under the Sherman Act.',
  },
  {
    ask: 'A seller will not go below $200 and a buyer will not go above $260. If they split the gain evenly, where do they settle?',
    replies: ['$230', '$200', '$260', '$245'],
    right: 0,
    why: 'The range runs from $200 to $260. An even split lands at the midpoint, $230, giving each side $30 of the $60 gain.',
  },
  {
    ask: 'Five percent of clicks on your ad lead to a sale, and each sale earns $16 in profit. What is the most a click is worth to you?',
    replies: ['$16.00', '$0.80', '$3.20', '$0.05'],
    right: 1,
    why: 'Value per click = conversion rate × profit per sale = 0.05 × $16 = $0.80. Pay more per click than that and you lose money on average.',
  },
  {
    ask: 'Extra effort raises a rep’s chance of closing a deal from 20% to 60% and costs her the equal of $500. What is the smallest bonus per deal that makes effort pay?',
    replies: ['$500', '$833', '$2,500', '$1,250'],
    right: 3,
    why: 'The chance rises by 0.40, so 0.40 × B ≥ 500 and B ≥ $1,250. $833 divides by 0.60, the new chance, instead of by the change in chance.',
  },
  {
    ask: 'In checking a strategy model, what is a break point?',
    replies: [
      'The step where the spreadsheet stopped working',
      'The moment the other side breaks off talks',
      'The value of an input at which the recommendation changes',
      'The largest number in the model',
    ],
    right: 2,
    why: 'Sensitivity analysis moves one input at a time. The value where the best move flips is the break point, and inputs close to theirs need the most checking.',
  },
];
