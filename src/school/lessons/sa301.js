// SA 301 — Modeling Performance & Outcomes. Professor Gina Mirabelli, the Press
// Box, in the Clubhouse at Laurelcrest. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'sa301-1',
    title: 'Correlation and regression on real seasons',
    minutes: 14,
    goals: [
      'Read a scatter plot and a correlation coefficient',
      'Fit a line to season data and say what its slope means',
      'Use R-squared, residuals and the limits of a fitted line',
    ],
    steps: [
      {
        say: 'Welcome back. In 201 we described seasons. Now we explain them and predict the next one. The oldest tool for that is a line through a cloud of dots.',
        board: {
          title: 'Correlation and Regression',
          lines: [
            'Scatter plot: one dot per team',
            'Correlation r: how tightly dots hug a line',
            'Regression: the best-fit line',
            'Slope, intercept, residuals, R²',
          ],
        },
      },
      { say: 'Here is a made-up league of eight baseball teams. The numbers are invented but act like real ones. Run differential is runs scored minus runs allowed.' },
      {
        say: 'Here is the data. Plot run differential on the x-axis and wins on the y-axis, and each team is one dot.',
        board: {
          title: 'Eight teams (invented)',
          lines: [
            'RD:    −120  −80  −40  −10   20   50   90  130',
            'Wins:    70   68   79   78   81   89   90   96',
            'Average RD = 5, average wins = 81.4',
          ],
        },
      },
      { say: 'The dots climb from lower left to upper right. Teams that outscore their opponents win more. The question is how tightly, and how much.' },
      { say: 'Before any math, look. Is the pattern a line, a curve, a blob? Chart first, formula second, because formulas will happily describe nonsense.' },
      {
        say: 'The correlation coefficient, r, puts a number on how tightly. It runs from −1 to +1.',
        board: {
          title: 'Correlation r',
          lines: [
            '+1: every dot on a rising line',
            ' 0: no straight-line pattern',
            '−1: every dot on a falling line',
            'Our eight teams: r = 0.97',
          ],
        },
      },
      {
        check: {
          ask: 'Across 30 teams, the correlation between pace and wins is r = −0.05. What does that say?',
          replies: ['Fast teams win a lot more', 'Slow teams win a lot more', 'No straight-line link between pace and winning', 'Pace causes losing'],
          right: 2,
          why: 'An r near 0 means the dots form a shapeless cloud: no straight-line pattern. It does not say pace is irrelevant to any one team, only that across teams there is no trend.',
        },
      },
      {
        say: 'Regression draws the best line: the one that makes the squared vertical misses smallest. A spreadsheet does it with =SLOPE and =INTERCEPT.',
        board: {
          title: 'The fitted line',
          lines: [
            'wins = intercept + slope × RD',
            'slope = 0.112 wins per run',
            'intercept = 80.8 wins',
            'wins = 80.8 + 0.112 × RD',
          ],
        },
      },
      { say: 'Read the slope as a sentence: each extra run of differential goes with 0.112 more wins. Flip it: about nine runs a win. Ten is the rule of thumb.' },
      { say: 'Read the intercept as the prediction when x is zero. A team with a differential of zero should win about 81 games, an average team. That makes sense.' },
      {
        check: {
          ask: 'Using wins = 80.8 + 0.112 × RD, how many wins does a team with a +60 run differential get?',
          replies: ['About 74.1', 'About 80.8', 'About 87.5', 'About 94.9'],
          right: 2,
          why: '0.112 × 60 = 6.7. Add the intercept: 80.8 + 6.7 = 87.5. Plug the x into the line and read off the y.',
        },
      },
      {
        say: 'A residual is actual minus predicted. The team at −40 is predicted at 76.3 wins and won 79, so its residual is +2.7.',
        board: {
          title: 'Residual and R²',
          lines: [
            'residual = actual − predicted',
            'RD −40: predicted 76.3, actual 79: residual +2.7',
            'R² = r² = 0.967² = 0.93',
            'About 93% of the spread in wins goes with RD',
          ],
        },
      },
      {
        check: {
          ask: 'A model has r = 0.8. About what share of the variation in the outcome does it explain?',
          replies: ['80%', '8%', '64%', '90%'],
          right: 2,
          why: 'R² is r squared: 0.8 × 0.8 = 0.64, so 64%. The most common slip is reading r itself as the percent explained.',
        },
      },
      { say: 'Two warnings. First, a line is only trustworthy inside the range of data it was fitted on. Push it far outside and it gives nonsense. Let me show you.' },
      {
        lab: {
          title: 'Push the line too far',
          at: 2,
          intro: 'Come to the stats board. Hana has the eight dots up with the fitted line drawn through them.',
          steps: [
            {
              do: 'Look at the fit',
              see: 'The line runs close to every dot. The biggest miss is the team at −80, which won 68 but is predicted at 71.8, a residual of −3.8.',
            },
            {
              do: 'Read a prediction inside the data',
              ask: 'For a team at +90, the line predicts 90.9 wins and the team actually won 90. Is that a good prediction?',
              replies: ['Yes, a residual of about −0.9', 'No, it missed by 10'],
              right: 0,
              why: 'The residual is 90 − 90.9 = −0.9, under one win. Inside the range of the data the line does its job.',
            },
            {
              do: 'Extend the line to +400',
              see: 'Hana drags the line far to the right. At a run differential of +400 it predicts 125.6 wins, in a 162-game season. The best any modern team has done is 116.',
            },
            {
              do: 'Say what went wrong',
              ask: 'Why is 125.6 wins not to be trusted?',
              replies: ['The slope is wrong', 'The line was fitted to differentials from −120 to +130 only', 'Wins must be whole numbers'],
              right: 1,
              why: 'Nothing in the data lived out at +400, so the line has no evidence out there. Real relationships bend; a straight line ignores that. Do not extrapolate far.',
            },
          ],
          record: 'In your own words: why is a prediction inside the data safer than one far outside it?',
          after: 'A line is a summary of the data you have, not a law of nature.',
        },
      },
      { say: 'Second warning: correlation is not causation. Football teams that trail pass more, so passing goes with losing. Passing did not cause the loss.' },
      {
        solve: {
          title: 'Predict a team\'s wins',
          prompt: 'The fitted line is `wins = 80.8 + 0.112 × RD`. A team finishes with a run differential of +60. How many wins does the line predict? Round to one decimal.',
          answer: 87.5,
          tolerance: 0.1,
          unit: 'wins',
          hints: [
            'Multiply the slope by the differential: 0.112 × 60.',
            '0.112 × 60 = 6.72. Add 80.8.',
          ],
          solution: '0.112 × 60 = 6.72. Add the intercept: 80.8 + 6.72 = 87.52. About 87.5 wins.',
        },
      },
      {
        solve: {
          title: 'Find the slope by hand',
          prompt: 'Five dots: (1, 2), (2, 4), (3, 5), (4, 4), (5, 5). The average x is 3 and the average y is 4. Slope = Σ(x − 3)(y − 4) ÷ Σ(x − 3)². What is the slope?',
          answer: 0.6,
          tolerance: 0.01,
          hints: [
            'The x distances are −2, −1, 0, 1, 2. The y distances are −2, 0, 1, 0, 1.',
            'The products add to 4 + 0 + 0 + 0 + 2 = 6. The squares add to 4 + 1 + 0 + 1 + 4 = 10.',
          ],
          solution: 'Products: (−2)(−2) + (−1)(0) + 0 + 0 + (2)(1) = 6. Squares: 4 + 1 + 0 + 1 + 4 = 10. Slope = 6 ÷ 10 = 0.6.',
          after: 'The same arithmetic runs inside =SLOPE. Now you know what it is doing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what the slope, the intercept and R² each tell you about a fitted line.',
          example: 'The slope is the change in y for one more unit of x. The intercept is the prediction when x is zero. R² is the share of the spread in y that the line accounts for.',
        },
      },
      { pause: 'Any questions? The idea of a residual, the miss, comes back in every lesson of this class.' },
    ],
    recap: [
      'Correlation r runs from −1 to +1 and says how tightly dots hug a straight line.',
      'A fitted line gives a slope (change in y per unit of x) and an intercept (y when x is zero).',
      'A residual is actual minus predicted; R² is r squared, the share of variation explained.',
      'Do not extrapolate far outside your data, and never read correlation as causation.',
    ],
    words: [
      { term: 'correlation (r)', means: 'a number from −1 to +1 for how tightly two measures follow a straight line together' },
      { term: 'regression', means: 'fitting a line that predicts one measure from another' },
      { term: 'slope', means: 'how much the prediction changes for one more unit of x' },
      { term: 'residual', means: 'actual value minus the predicted value; the miss' },
      { term: 'R²', means: 'r squared: the share of the variation in y that the line accounts for' },
      { term: 'extrapolation', means: 'using a fitted line outside the range of data it came from, which is risky' },
    ],
    homework: {
      deed: 'Fit a line to real team data in a spreadsheet and read it',
      how: 'Get ten or more teams from one league and season: for example, points scored minus points allowed and wins (Basketball-Reference, Pro-Football-Reference or Baseball-Reference all list them). Put them in Google Sheets. Use =SLOPE, =INTERCEPT and =RSQ. Write the line as a sentence, then find the team with the biggest residual and guess why.',
      link: 'https://www.baseball-reference.com/leagues/majors/2023.shtml',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'sa301-2',
    title: 'Win probability and expected value',
    minutes: 14,
    goals: [
      'Compute expected value for a choice with uncertain outcomes',
      'Build a simple win probability from lead and time left',
      'Find the break-even chance that decides a risky call',
    ],
    steps: [
      {
        say: 'Every coach is making bets. Go for it on fourth down, shoot the three, pull the goalie. Today we put a number on the bet.',
        board: {
          title: 'Win Probability and Expected Value',
          lines: [
            'Expected value: probability × value, added up',
            'Win probability: the chance a team wins right now',
            'Compare options by win probability, not points alone',
            'Break-even: how often must it work?',
          ],
        },
      },
      { say: 'Expected value is what you would get on average if you could make the same choice many times. Multiply each outcome by its chance, then add.' },
      {
        say: 'A basketball example. Per shot, which is worth more?',
        board: {
          title: 'Expected points per shot',
          lines: [
            'Three at 36%: 0.36 × 3 = 1.08',
            'Two at 50%:   0.50 × 2 = 1.00',
            'Two free throws at 75%: 2 × 0.75 = 1.50',
            'EV = Σ (chance × points)',
          ],
        },
      },
      {
        check: {
          ask: 'A three at 33% or a two at 48%. Which has the higher expected points per shot?',
          replies: ['The two, 0.96 against 0.99', 'The three, 0.99 against 0.96', 'They are equal', 'Cannot be told'],
          right: 1,
          why: 'Three: 0.33 × 3 = 0.99. Two: 0.48 × 2 = 0.96. The lower-percentage shot wins, because it is worth half again as much when it goes in.',
        },
      },
      { say: 'Expected points is not the whole story. A team down three with ten seconds left needs a three, whatever the average says.' },
      { say: 'So we use win probability: the chance of winning given the score, time left and who has the ball. A late point is worth far more than an early one.' },
      {
        say: 'A toy basketball model: the margin swings by about 12 points over a whole game, and the swing shrinks with the square root of the time left.',
        board: {
          title: 'A toy win probability',
          lines: [
            'SD of what is left = 12 × √(minutes left ÷ 48)',
            'z = lead ÷ SD',
            'Win probability = chance of z or less on the bell curve',
            'z = 0: 50%    z = 1: 84%    z = 2: 98%',
          ],
        },
      },
      { say: 'In a sheet, =NORM.S.DIST(z,TRUE) gives the bell curve chance for you. Real models are richer, but this one already behaves sensibly.' },
      {
        say: 'Two cases with the same six-point lead. Watch what the clock does.',
        board: {
          title: 'Same lead, different clock',
          lines: [
            '6 up, 12 min left: SD = 12 × √0.25 = 6, z = 1, about 84%',
            '6 up, 3 min left:  SD = 12 × √0.0625 = 3, z = 2, about 98%',
            'Less time left means less room for the lead to shrink',
          ],
        },
      },
      {
        check: {
          ask: 'A team leads by 3 with 3 minutes left. SD of what is left is 3. Using z = 0, 1 and 2 as 50%, 84% and 98%, what is its win probability?',
          replies: ['About 50%', 'About 69%', 'About 84%', 'About 98%'],
          right: 2,
          why: 'z = lead ÷ SD = 3 ÷ 3 = 1, and a z of 1 is about 84%. A three-point lead with three minutes left is a good spot, not a safe one.',
        },
      },
      { say: 'Better models count history: in past games with this score, time and possession, how often did the leader win? Football adds down and field position.' },
      {
        say: 'Now the use. Fourth down in football. These win probabilities are made up for the lesson, but the method is exactly what the pros use.',
        board: {
          title: 'Fourth down (invented numbers)',
          lines: [
            'Convert: win chance 62%',
            'Fail: win chance 40%',
            'Punt: win chance 50%',
            'Go for it = p × 62 + (1 − p) × 40',
            'Break-even when that equals 50',
          ],
        },
      },
      {
        say: 'Solve p × 62 + (1 − p) × 40 = 50. That gives 22p = 10, so p = 0.455. Convert more than 45.5 percent of the time and going for it wins.',
      },
      { say: 'Hana has a game on the board, with its win probability drawn as a line. Come and look. It is the best way to feel how a model reacts.' },
      {
        lab: {
          title: 'Reading a win probability chart',
          at: 2,
          intro: 'Come to the stats board. Hana has a win probability line for a close game, from the first minute to the last.',
          steps: [
            {
              do: 'Read the line at halftime',
              see: 'The line for this illustrative game sits at 52 percent for the home team after a see-saw first half. Neither side has an edge.',
            },
            {
              do: 'Watch a late three',
              see: 'With two minutes left, the home team hits a three to go up 4. The line jumps from 63 percent to 88 percent in one play.',
            },
            {
              do: 'Compare with the same play early',
              ask: 'The same three in the first quarter moves the line by about 2 points of probability. Why does it move so much more late?',
              replies: ['Late threes are worth more points', 'There is less time left to answer back', 'The crowd is louder'],
              right: 1,
              why: 'The shot is worth the same three points. But with so little time left there are far fewer chances to undo it, so the lead is much more likely to hold.',
            },
            {
              do: 'Find the biggest swing',
              see: 'Hana circles one moment: a turnover at the one-minute mark that drops the line from 91 to 74 percent. One possession moved it more than the whole third quarter did.',
            },
          ],
          record: 'In your own words: why does the same play change a team\'s chances more late in a game than early?',
          after: 'Win probability is how you tell the story of a game with a number instead of a feeling.',
        },
      },
      {
        solve: {
          title: 'Expected value of a two-point try',
          prompt: 'After a touchdown a team can try for two points. Suppose it succeeds 45% of the time. What are the expected points of the try, as a decimal?',
          answer: 0.9,
          tolerance: 0.01,
          unit: 'points',
          hints: [
            'EV = chance × points. The chance is 0.45 and the try is worth 2.',
            '0.45 × 2 = 0.9. (The kick succeeds about 94% of the time, which is 0.94.)',
          ],
          solution: '0.45 × 2 = 0.90 expected points. Compare with a kick that works 94% of the time: 0.94. Slightly better to kick at those rates, though game situation can change that.',
        },
      },
      {
        solve: {
          title: 'The break-even chance',
          prompt: 'Using the invented numbers (convert 62%, fail 40%, punt 50%), at what conversion chance, in percent, is going for it exactly as good as punting? Round to one decimal.',
          answer: 45.5,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Set p × 62 + (1 − p) × 40 equal to 50.',
            'That is 40 + 22p = 50, so 22p = 10.',
          ],
          solution: '62p + 40(1 − p) = 50. So 62p + 40 − 40p = 50, 22p = 10, p = 0.4545. About 45.5%.',
          after: 'Now the coach does not ask if it is a good idea. He asks whether we convert more than 45 percent. That is a question the data can answer.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do we compare options by win probability rather than just expected points?',
          example: 'Points mean different things at different moments. A point late with a tight score changes the chance of winning far more than a point in the first quarter.',
        },
      },
      { pause: 'Any questions? The break-even idea gets used every week in front offices, so it is worth being sure of.' },
      { say: 'A decision should not hinge on the outcome. A good bet that loses is still a good bet. Judge the choice by the odds it had.' },
    ],
    recap: [
      'Expected value is each outcome\'s value times its chance, added up.',
      'Win probability is the chance of winning given the score, time left and situation.',
      'The same lead is worth more with less time left, because there is less time to answer back.',
      'A break-even chance turns a hard call into a question the data can answer.',
    ],
    words: [
      { term: 'expected value (EV)', means: 'the average result of a choice if repeated many times: Σ chance × value' },
      { term: 'win probability', means: 'the chance a team wins, given the current score, time and situation' },
      { term: 'break-even', means: 'the chance at which two options are exactly as good' },
      { term: 'z-score', means: 'how many standard deviations a lead is from zero; used to turn a lead into a probability' },
      { term: 'outcome versus decision', means: 'a good decision can still lose; judge the odds, not just the result' },
    ],
    homework: {
      deed: 'Compute the expected value of a real sports decision',
      how: 'Pick a decision you saw in a game (shoot a three or a two, kick or go for two, go for it on fourth down). Look up each option\'s typical success rate and payoff from a reliable source (the league site or an analytics site). Compute the expected value of each in a spreadsheet, and write two sentences on which the numbers favor and what context could change the call.',
      link: 'https://www.pro-football-reference.com/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'sa301-3',
    title: 'Rating teams and players',
    minutes: 14,
    goals: [
      'Rate a team with margin plus strength of schedule',
      'Update an Elo rating after a game',
      'Build a transparent weighted rating and test its weights',
    ],
    steps: [
      {
        say: 'Fans argue about who is best. An analyst turns the argument into a rating: one number a team or a player carries, that anyone can check.',
        board: {
          title: 'Rating Teams and Players',
          lines: [
            'A rating: one checkable number',
            'Margin plus strength of schedule',
            'Elo: ratings that learn after each game',
            'Weighted player ratings, with the weights shown',
          ],
        },
      },
      { say: 'Win percentage misleads. A team that went 10–2 against weak teams may be weaker than one that went 9–3 against the best. Account for who they played.' },
      {
        say: 'The simplest fix is the margin of victory plus a strength-of-schedule adjustment. Teams that win by a lot are better than teams that squeak by.',
        board: {
          title: 'Margin + schedule',
          lines: [
            'Rating = average margin + average opponent rating',
            'X: +5 margin, opponents averaged +3  →  rating 8',
            'Y: +5 margin, opponents averaged −3  →  rating 2',
            'Same margin; X earned it against a harder slate',
          ],
        },
      },
      {
        say: 'Elo, from chess, rates by results one game at a time. Start everyone at 1500. The expected score of A against B depends only on the rating gap.',
        board: {
          title: 'Elo',
          lines: [
            'Expected E = 1 ÷ (1 + 10^((RB − RA) ÷ 400))',
            'New rating = old + K × (result − E)',
            'Result: 1 for a win, 0 for a loss. K = 20 here.',
            'A = 1600, B = 1500: E for A = 0.64',
          ],
        },
      },
      { say: 'If A wins, A gains 20 × (1 − 0.64) = 7.2 and B loses 7.2. If A loses, A drops 20 × 0.64 = 12.8. An upset moves ratings more than an expected win.' },
      {
        check: {
          ask: 'Two teams with equal ratings play, and K = 20. How many rating points does the winner gain?',
          replies: ['20', '5', '10', '0'],
          right: 2,
          why: 'Equal ratings give E = 0.5. The winner gains 20 × (1 − 0.5) = 10, and the loser loses 10. K is the most a rating can move, which happens only for a total upset.',
        },
      },
      { say: 'K sets how fast ratings react: small is steady but slow, large is quick but jumpy. Home advantage is a bonus added to the home rating first.' },
      {
        say: 'Baseball has a classic shortcut. Bill James noticed that wins follow runs scored and runs allowed, and called it the Pythagorean expectation.',
        board: {
          title: 'Pythagorean expectation',
          lines: [
            'Win % ≈ RS² ÷ (RS² + RA²)',
            'RS = 800, RA = 700',
            '640,000 ÷ (640,000 + 490,000) = 0.566',
            '0.566 × 162 = 91.7 wins',
          ],
        },
      },
      {
        check: {
          ask: 'A team scores exactly as many runs as it allows over a 162-game season. About how many wins does Pythagorean expect?',
          replies: ['72', '85', '90', '81'],
          right: 3,
          why: 'With RS equal to RA the fraction is 0.5, so 0.5 × 162 = 81 wins. A team that outscores nobody finishes about .500.',
        },
      },
      { say: 'Players are harder. Plus-minus, the team margin while a player is on the floor, mixes in his teammates and opponents. It is noisy, even over a season.' },
      { say: 'Fixes exist: models that sort out each player across thousands of lineups. They need several seasons of data and still have wide error.' },
      {
        say: 'The honest alternative is a transparent weighted rating. Put every input on a z-score scale, and show the weights so everyone can argue with them.',
        board: {
          title: 'Weighted player rating',
          lines: [
            'Rating = Σ weight × z-score',
            'Shooting z = +1.0, defense z = +0.5, passing z = −0.5',
            'Weights 0.5 / 0.3 / 0.2',
            '0.5 + 0.15 − 0.10 = +0.55',
          ],
        },
      },
      {
        check: {
          ask: 'Same player, new weights: shooting 0.2, defense 0.3, passing 0.5. What is his rating now?',
          replies: ['+0.55', '+0.10', '+0.65', '−0.25'],
          right: 1,
          why: '0.2 × 1.0 = 0.20, plus 0.3 × 0.5 = 0.15, plus 0.5 × (−0.5) = −0.25. The sum is +0.10. The weights are a judgment, and they moved him from +0.55 to +0.10.',
        },
      },
      { say: 'That is the point of a transparent rating. The weights are open to argument. A black box that gives a number no one can question is worth very little.' },
      { say: 'Let us play a few games of Elo. Come to the demonstration table, where Hana has the two teams as magnets on a board.' },
      {
        lab: {
          title: 'Two games of Elo',
          at: 0,
          intro: 'Come to the demonstration table. Hana has magnets for team A at 1600 and team B at 1500, and a calculator.',
          steps: [
            {
              do: 'Compute the expected result',
              see: 'The gap is 100 points. E for A = 1 ÷ (1 + 10^(−100 ÷ 400)) = 1 ÷ 1.562 = 0.64. A is expected to win about 64 times in 100.',
            },
            {
              do: 'A wins, as expected',
              see: 'A gains 20 × (1 − 0.64) = 7.2 and moves to 1607.2. B loses 7.2 and drops to 1492.8. A small change, because nothing surprising happened.',
            },
            {
              do: 'Replay it: B wins the upset',
              ask: 'This time B wins. How many points does A lose?',
              replies: ['7.2', '12.8', '20'],
              right: 1,
              why: 'A\'s result is 0, so the change is 20 × (0 − 0.64) = −12.8. A falls to 1587.2 and B rises to 1512.8. The surprise is what moves the numbers.',
            },
            {
              do: 'Compare the two outcomes',
              ask: 'Why was the upset worth almost twice the change of the expected win?',
              replies: ['B was lucky', 'The model had been confident, so being wrong costs more', 'K changes with each game'],
              right: 1,
              why: 'The model said 64 percent for A, so an A win taught it little and a B win taught it a lot. Rating changes are proportional to how surprised the model was.',
            },
          ],
          record: 'In your own words: why does Elo change more after an upset than after an expected win?',
          after: 'Elo learns from surprise. That is the whole engine, and it fits in one line.',
        },
      },
      {
        solve: {
          title: 'Elo after an upset',
          prompt: 'Team A is rated 1700 and team B 1500, so the expected score for A is 0.76. K = 20. B wins. What is A\'s new rating? Round to one decimal. Use `new = old + K × (result − E)`.',
          answer: 1684.8,
          tolerance: 0.2,
          unit: 'rating points',
          hints: [
            'A lost, so its result is 0. The change is 20 × (0 − 0.76).',
            '20 × 0.76 = 15.2. A loses about 15.2 points.',
          ],
          solution: 'E for A is 0.7597. The change is 20 × (0 − 0.7597) = −15.19. New rating: 1700 − 15.2 = 1684.8.',
          after: 'A heavy favorite that loses pays a heavy price.',
        },
      },
      {
        solve: {
          title: 'Pythagorean wins',
          prompt: 'A team scores 720 runs and allows 640 in a 162-game season. Using `RS² ÷ (RS² + RA²)`, how many wins is it expected to have? Round to one decimal.',
          answer: 90.5,
          tolerance: 0.2,
          unit: 'wins',
          hints: [
            'RS² = 720 × 720 = 518,400. RA² = 640 × 640 = 409,600.',
            '518,400 ÷ 928,000 = 0.5586. Multiply by 162.',
          ],
          solution: 'RS² = 518,400 and RA² = 409,600. Their sum is 928,000. 518,400 ÷ 928,000 = 0.5586. 0.5586 × 162 = 90.5 wins.',
        },
      },
      {
        explain: {
          ask: 'Explain why a rating should show its weights or method, rather than just giving a number.',
          look: ['transparent', 'weights', 'check', 'argue', 'trust', 'judgment'],
          model: 'The weights are judgments, and moving them can change who ranks first. If the method is visible, others can check it, argue with it and see where it fails. A number from a black box cannot be tested, so it deserves little trust.',
        },
      },
      { pause: 'Any questions? Elo is the one to practice by hand, because once you can do it on paper, you understand every rating system that learns.' },
    ],
    recap: [
      'Rate a team by average margin plus strength of schedule, so a hard slate counts.',
      'Elo updates a rating by K × (result − expected). Surprises move it most.',
      'Pythagorean expectation turns runs scored and allowed into an expected win percentage.',
      'Show your weights: a transparent rating can be checked and argued with.',
    ],
    words: [
      { term: 'strength of schedule', means: 'how good a team\'s opponents were, used to adjust a rating' },
      { term: 'Elo rating', means: 'a rating updated after each game by K × (result − expected result)' },
      { term: 'K factor', means: 'the most an Elo rating can move in one game; sets how fast ratings react' },
      { term: 'Pythagorean expectation', means: 'expected win % from runs scored and allowed: RS² ÷ (RS² + RA²)' },
      { term: 'plus-minus', means: 'the score margin while a player is on the floor; noisy and mixed with teammates' },
      { term: 'transparent rating', means: 'a rating whose inputs and weights are shown, so it can be checked' },
    ],
    homework: {
      deed: 'Run Elo by hand on five real games',
      how: 'Choose a league and five games between teams you follow. Start every team at 1500 (or look up current ratings). With K = 20, work out the expected result and the new ratings for each game in a spreadsheet using the formula from class. Write one sentence on which result moved the ratings most and why.',
      link: 'https://www.eloratings.net/about',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'sa301-4',
    title: 'Testing a model honestly',
    minutes: 14,
    goals: [
      'Test a model on data it has not seen',
      'Measure error with MAE and probability forecasts with a Brier score',
      'Spot overfitting, leakage and too many tries',
    ],
    steps: [
      {
        say: 'A model is easy to build and hard to trust. The last lesson is how to find out whether it works, before someone pays a contract based on it.',
        board: {
          title: 'Testing a Model Honestly',
          lines: [
            'Fit on some data, test on data the model has not seen',
            'Measure error and compare with a simple baseline',
            'Check calibration for probabilities',
            'Watch for overfitting, leakage, too many tries',
          ],
        },
      },
      { say: 'Here is the trap. A flexible enough model fits the past perfectly, noise included. That is overfitting, and it predicts the future badly.' },
      { say: 'The cure is simple. Hide some data. Fit the model on one part, then measure it on the part it never saw. That second number is the honest one.' },
      {
        say: 'For a sport, split by time. Fit on old seasons, test on the newest. The future always comes after the past, so a test should too.',
        board: {
          title: 'Train and test',
          lines: [
            'Train: fit the model on seasons 1 to 4',
            'Test: predict season 5, which the model never saw',
            'Training error always looks good',
            'Test error is the one that counts',
          ],
        },
      },
      {
        say: 'How do we score the misses? The simplest measure is the mean absolute error: the average size of the misses, ignoring direction.',
        board: {
          title: 'Mean absolute error (MAE)',
          lines: [
            'Predicted wins: 85, 90, 78',
            'Actual wins:    88, 86, 80',
            'Misses: 3, 4, 2',
            'MAE = (3 + 4 + 2) ÷ 3 = 3.0 wins',
          ],
        },
      },
      {
        check: {
          ask: 'Your model has an MAE of 4.0 wins on new seasons. Guessing every team wins 81 gives an MAE of 4.1. How good is your model?',
          replies: ['Excellent, it beats the baseline', 'Barely better than a no-skill guess', 'Worse than guessing', 'Cannot be told without more data'],
          right: 1,
          why: 'A model is only as good as the margin by which it beats something simple. 4.0 against 4.1 is almost nothing, so the model has added very little.',
        },
      },
      { say: 'Always pick a baseline: last year\'s record, the league average, a coin flip. If your fancy model does not beat it by a clear margin, use the baseline.' },
      {
        say: 'Probability forecasts need a different score. The Brier score averages (forecast − outcome) squared, a win being 1 and a loss 0. Lower is better.',
        board: {
          title: 'Brier score',
          lines: [
            'Forecast .8, won:  (0.8 − 1)² = 0.04',
            'Forecast .6, lost: (0.6 − 0)² = 0.36',
            'Forecast .3, lost: 0.09     Forecast .9, won: 0.01',
            'Brier = 0.50 ÷ 4 = 0.125. Always saying .5 scores 0.25',
          ],
        },
      },
      { say: 'A Brier score of 0.25 is what you get by saying 50 percent every time. Beat that and you add information. Score above it and you lose to a shrug.' },
      { say: 'Calibration asks a second question: of the games you called 70 percent, did about 70 percent come true? A model can rank well and still miss.' },
      {
        check: {
          ask: 'A model gave 80% to 50 teams. Only 30 of them won. What is wrong?',
          replies: ['Nothing, 30 is a majority', 'It is overconfident: it said 80% but they won 60%', 'It is underconfident', 'It is perfectly calibrated'],
          right: 1,
          why: 'If it were calibrated, about 40 of the 50 would win. They won 30, which is 60%. The model sounds surer than the evidence allows.',
        },
      },
      { say: 'Two more ways to fool yourself. Leakage is using information the model would not have had then, like final stats to predict a game in week three.' },
      { say: 'And trying too many things. Test 20 ideas at the usual 5 percent bar and the chance one passes by luck is 1 minus 0.95 to the 20th power: 64 percent.' },
      { say: 'So keep one slice of data completely locked away until you have chosen your model. Test on it once. Then believe the number, good or bad.' },
      { say: 'Let us see overfitting happen. Come to the demonstration table. Hana has six seasons of one stat, and two models to fit to it.' },
      {
        lab: {
          title: 'A model that memorized the past',
          at: 0,
          intro: 'Come to the demonstration table. Hana has six past seasons of dots on a board, two fitted curves and three new dots hidden under a cloth.',
          steps: [
            {
              do: 'Fit a straight line to the six',
              see: 'The line passes near the dots, missing each by a few wins. Hana notes the training error: an average miss of about 3 wins.',
            },
            {
              do: 'Fit a wiggly curve to the six',
              see: 'The curve swings through every single dot. The training error is exactly zero. It looks perfect, and Hana taps the board. "Looks perfect."',
            },
            {
              do: 'Pick the better model',
              ask: 'On the training data alone, which model looks better?',
              replies: ['The straight line', 'The wiggly curve', 'They look the same'],
              right: 1,
              why: 'Zero error beats an error of 3. But the curve earned that by chasing every wiggle of noise. Training error alone cannot tell you which model is better.',
            },
            {
              do: 'Lift the cloth: three new seasons',
              see: 'The line misses the new dots by about 3 wins on average, as before. The wiggly curve swings wildly between its old points and misses by about 9. The honest test favors the line.',
            },
            {
              do: 'Name what happened',
              ask: 'Why did the curve with zero training error fail on new data?',
              replies: ['It was not flexible enough', 'It learned the noise, which does not repeat', 'The new data was wrong'],
              right: 1,
              why: 'Noise is the part of each dot that is luck. The curve memorized it, but new seasons carry new luck, so the memorized wiggles point the wrong way.',
            },
          ],
          record: 'In your own words: why is the error on data the model has not seen the only error that counts?',
          after: 'Perfect on the past, poor on the future. That is the signature of overfitting.',
        },
      },
      {
        solve: {
          title: 'Brier score of three forecasts',
          prompt: 'A model says 0.7 for a team that won, 0.4 for a team that lost and 0.9 for a team that lost. What is the Brier score? Average the squared misses, with a win as 1 and a loss as 0. Round to three decimals.',
          answer: 0.353,
          tolerance: 0.002,
          hints: [
            'The squared misses are (0.7 − 1)², (0.4 − 0)² and (0.9 − 0)².',
            'That is 0.09, 0.16 and 0.81. They add to 1.06.',
          ],
          solution: '(0.7 − 1)² = 0.09. (0.4 − 0)² = 0.16. (0.9 − 0)² = 0.81. The sum is 1.06, and 1.06 ÷ 3 = 0.353.',
          after: 'That is worse than the 0.25 from always saying 50 percent. One bad overconfident miss, the 0.9, did most of the damage.',
        },
      },
      {
        solve: {
          title: 'Mean absolute error',
          prompt: 'A model predicted 90, 80, 70 and 60 wins for four teams, which actually won 95, 78, 66 and 63. What is the mean absolute error, in wins?',
          answer: 3.5,
          tolerance: 0.05,
          unit: 'wins',
          hints: [
            'The misses, ignoring direction, are 5, 2, 4 and 3.',
            'They add to 14. Divide by 4.',
          ],
          solution: 'Misses: |90 − 95| = 5, |80 − 78| = 2, |70 − 66| = 4, |60 − 63| = 3. The sum is 14, and 14 ÷ 4 = 3.5 wins.',
        },
      },
      {
        explain: {
          ask: 'Explain to a front-office colleague why you will not trust a model just because it fits last season perfectly.',
          look: ['overfit', 'noise', 'unseen', 'new data', 'test', 'baseline'],
          model: 'A flexible model can fit last season perfectly by memorizing its luck, which will not repeat. What matters is how it does on data it has not seen, compared with a simple baseline. I would hold out new data and test on that once.',
        },
      },
      { pause: 'Any questions? This lesson is the difference between a model that sounds smart and one that is.' },
    ],
    recap: [
      'Fit on one part of the data and test on a part the model never saw; the test error is the honest one.',
      'Measure error with MAE, probabilities with the Brier score, and always compare with a simple baseline.',
      'A calibrated model\'s 70 percent calls come true about 70 percent of the time.',
      'Guard against overfitting, leakage and too many tries; keep a hold-out untouched until the end.',
    ],
    words: [
      { term: 'overfitting', means: 'a model fitting the noise of past data so well that it predicts new data badly' },
      { term: 'hold-out data', means: 'data kept out of fitting and used once to test the finished model' },
      { term: 'MAE', means: 'mean absolute error: the average size of the misses, ignoring direction' },
      { term: 'Brier score', means: 'the average of (forecast − outcome)² for probability forecasts; lower is better' },
      { term: 'calibration', means: 'whether events forecast at 70% really happen about 70% of the time' },
      { term: 'leakage', means: 'using information at test time that the model would not have had when predicting' },
    ],
    homework: {
      deed: 'Test a simple prediction against a baseline on new games',
      how: 'Pick a league. Use one simple rule to predict a set of 20 recent games, such as "the team with the better record wins" or "home team wins". Record how often it is right. Compare with a baseline of picking the home team every time. Write two sentences on whether your rule beat the baseline by enough to matter.',
      link: 'https://en.wikipedia.org/wiki/Brier_score',
    },
  },
];

export const EXAM = [
  {
    ask: 'Across a league, the correlation between a statistic and wins is r = 0.5. About what share of the variation in wins does a straight-line model on that statistic explain?',
    replies: ['25%', '50%', '5%', '75%'],
    right: 0,
    why: 'R² is r squared: 0.5 × 0.5 = 0.25, so 25%. Reading r as the percent explained overstates a model by a lot.',
  },
  {
    ask: 'A fitted line is wins = 70 + 0.1 × RD. What does the 0.1 mean?',
    replies: ['Each extra run of differential goes with 0.1 more wins', 'A team with RD of 0 wins 0.1 games', 'The line explains 10% of variation', 'Wins are 10% of RD'],
    right: 0,
    why: 'The slope is the change in the prediction for one more unit of x. One more run goes with a tenth of a win, or about ten runs a win.',
  },
  {
    ask: 'A line was fitted to team data with run differentials between −120 and +130. Which prediction is least trustworthy?',
    replies: ['A team at +50', 'A team at −100', 'A team at +400', 'A team at 0'],
    right: 2,
    why: 'Nothing in the data lived near +400. A fitted line is only reliable inside the range it came from; real relationships bend outside it.',
  },
  {
    ask: 'A shot is worth 3 points and goes in 34% of the time. A different shot is worth 2 and goes in 52% of the time. Which has the higher expected points?',
    replies: ['The three, 1.02 to 1.04', 'The two, 1.04 to 1.02', 'They are equal', 'The three, 1.02 to 0.52'],
    right: 1,
    why: 'Three: 0.34 × 3 = 1.02. Two: 0.52 × 2 = 1.04. A higher-percentage two can beat a lower-percentage three.',
  },
  {
    ask: 'Why is the same three-point lead more valuable with two minutes left than with ten?',
    replies: ['Threes are worth more late', 'The leader plays harder', 'Win probability ignores the clock', 'There is less time for the trailing team to answer back'],
    right: 3,
    why: 'The lead is the same size, but with less time there are fewer possessions in which it can shrink, so it is more likely to hold.',
  },
  {
    ask: 'A fourth-down try wins 60% of the time if converted and 38% if it fails. Punting wins 48%. At what chance of converting is going for it equal to punting?',
    replies: ['About 45%', 'About 25%', 'About 33%', 'About 55%'],
    right: 0,
    why: '60p + 38(1 − p) = 48 gives 22p = 10, so p = 0.4545. If the team converts more than about 45% of the time, going for it is the better call.',
  },
  {
    ask: 'In Elo with K = 20, a team with an expected score of 0.8 loses. About how many rating points does it lose?',
    replies: ['4', '8', '16', '20'],
    right: 2,
    why: 'Its result is 0 and E is 0.8, so the change is 20 × (0 − 0.8) = −16. A big favorite that loses gives up a lot.',
  },
  {
    ask: 'A team scores 600 runs and allows 600 in a 162-game season. About how many wins does the Pythagorean expectation give?',
    replies: ['90', '75', '100', '81'],
    right: 3,
    why: 'RS² ÷ (RS² + RA²) is 0.5 when they are equal, and 0.5 × 162 = 81 wins.',
  },
  {
    ask: 'A model fits six past seasons perfectly, with a training error of zero. It misses three new seasons by 9 wins on average, while a simple line misses by 3. What happened?',
    replies: ['The new data was unusual', 'The model underfit', 'The model overfit: it memorized noise', 'The line leaked data'],
    right: 2,
    why: 'Zero training error from a very flexible model means it fit the noise as well as the signal. New seasons bring new noise, so it did worse than the plain line.',
  },
  {
    ask: 'A forecaster calls 100 games at 60% and the favorites win 59 of them. How well calibrated is that group?',
    replies: ['Badly: it should be exactly 60', 'Very well: 59% is close to 60%', 'It is overconfident by 20 points', 'Calibration cannot be checked this way'],
    right: 1,
    why: 'If the 60% calls come true about 60% of the time, the model is calibrated. 59 out of 100 is very close, well within the luck you expect from 100 games.',
  },
];
