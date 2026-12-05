// QECON 302 — Game Theory. Professor Kwabena Asamoah, the Trading Floor, in the
// Goldmark Exchange (stations: the demonstration table, the price board, the
// order desk; Odalys the market-maker and Winston the floor clerk work there).
// Needs ECON 201 and MATH 201. Four lessons and the final test; the shape is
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
];
