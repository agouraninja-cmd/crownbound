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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'sa301-5',
    title: 'Fit it, check it, use it: a line done right',
    minutes: 13,
    goals: [
      'Fit a line to ten teams and predict inside its range',
      'Find the biggest residual and ask why before touching it',
      'Check your own regression for the four common slips',
    ],
    steps: [
      {
        say: 'In the first unit you learned what a fitted line is. Now we do it the way a working analyst does: fit it, check it, then use it.',
        board: {
          title: 'Fit, Check, Use',
          lines: [
            '1. Plot the dots before any formula',
            '2. Fit: slope and intercept',
            '3. Check: residuals, outliers, shape',
            '4. Use: predict only inside the data',
          ],
        },
      },
      { say: 'Our case is ten basketball teams in an invented league, 82 games each. The x is net points per game: points scored minus points allowed.' },
      {
        say: 'Here is the data. Wins are on the second row. Notice the average team has a net of zero and 41 wins, exactly half.',
        board: {
          title: 'Ten teams (invented)',
          lines: [
            'Net: −8   −5.5  −3.5  −2   −0.5   +1   +2.5  +4  +5.5  +6.5',
            'Wins: 20   27    33   37    41    38    47   52   57    58',
            'Average net = 0, average wins = 41',
          ],
        },
      },
      { say: 'Plot first. Nine dots climb in a tidy line. One does not: the team at +1 net won only 38. Keep that dot in mind. We will come back to it.' },
      {
        say: 'A spreadsheet fits the line in two cells: =SLOPE(wins, net) and =INTERCEPT(wins, net). Put the wins first, then the net. Order matters.',
        board: {
          title: 'The fitted line',
          lines: [
            'slope = 2.59 wins per point of net',
            'intercept = 41.0 wins',
            'wins = 41.0 + 2.59 × net',
            'r = 0.986, R² = 0.97',
          ],
        },
      },
      { say: 'Say the slope as a sentence: each extra point of net margin per game goes with about 2.6 more wins over a season. That sentence goes in your report.' },
      {
        check: {
          ask: 'Using wins = 41.0 + 2.59 × net, how many wins does the line predict for a team at +3.0 net?',
          replies: ['About 33.2', 'About 44.0', 'About 48.8', 'About 51.4'],
          right: 2,
          why: '2.59 × 3.0 = 7.77. Add the intercept: 41.0 + 7.77 = 48.8. Multiply first, then add. The first reply subtracts instead of adding.',
        },
      },
      {
        say: 'Now check. The residual is actual minus predicted. For the team at +1, the line says 43.6. It won 38. That is a residual of −5.6.',
        board: {
          title: 'Residuals',
          lines: [
            'Net +1.0: predicted 43.6, actual 38',
            'Residual = 38 − 43.6 = −5.6',
            'The other nine are all within 1.8 wins',
            'One dot is far from the rest: look at it',
          ],
        },
      },
      { say: 'A big residual is a question, not an error to delete. Was a star injured? Did the team lose a lot of close games? Was its best player traded?' },
      {
        check: {
          ask: 'A team’s residual is +4. What does that say?',
          replies: ['It won 4 more games than the line predicted', 'It won 4 fewer games than predicted', 'Its slope is 4', 'The line is wrong by 4%'],
          right: 0,
          why: 'Residual is actual minus predicted, so a plus sign means the team did better than the line expected. A minus sign means worse.',
        },
      },
      {
        say: 'Here is what that one odd team does. Drop it and refit, just to see. The slope barely moves. What jumps is R².',
        board: {
          title: 'What one outlier does',
          lines: [
            'All ten teams: slope 2.59, R² = 0.972',
            'Without the +1 team: slope 2.62, R² = 0.997',
            'The slope is steady; R² is what it spoils',
            'Report both, and say which team you dropped',
          ],
        },
      },
      {
        say: 'Four slips catch people again and again. Learn them and you will catch your own.',
        board: {
          title: 'Four common slips',
          lines: [
            'Swapping x and y in SLOPE',
            'Reading R² as the accuracy of one prediction',
            'Predicting far outside the data',
            'Deleting a dot to make the fit look better',
          ],
        },
      },
      { say: 'To check your own work, redo one prediction by hand. Check the slope’s sign matches the chart. The residuals should add up to about zero.' },
      {
        check: {
          ask: 'Your data runs from −8 to +6.5 net. A friend uses the line to predict a team at +15. What do you say?',
          replies: ['Fine, the line is strong', 'No, +15 is far outside the data', 'Fine, if R² is above 0.9', 'No, because the slope is too small'],
          right: 1,
          why: 'The line was fitted on teams between −8 and +6.5. Nothing in the data lives at +15, so the line has no evidence there. A high R² does not change that.',
        },
      },
      { say: 'One more check: the shape of the misses. Plot the residuals. A healthy plot is a shapeless cloud around zero. Let us look at two of them.' },
      {
        lab: {
          title: 'Read a residual plot',
          at: 2,
          intro: 'Come to the stats board. Hana has plotted the residuals of our ten teams, and one more set from a different invented league.',
          steps: [
            {
              do: 'Look at our ten teams’ residuals',
              see: 'Hana plots residual against net. Nine dots sit within two wins of the zero line, above and below. One hangs 5.6 below, the +1 team.',
            },
            {
              do: 'Name a healthy plot',
              ask: 'Which description fits a residual plot of a good straight-line fit?',
              replies: ['A shapeless scatter around zero', 'An arch, high in the middle', 'Every dot above zero'],
              right: 0,
              why: 'When a line captures the pattern, what is left over is noise: no shape, as many above as below. Any shape means the line missed something.',
            },
            {
              do: 'Look at the other league’s residuals',
              see: 'These residuals run positive in the middle and negative at both ends, an arch. Hana says: the line under-predicts average teams and over-predicts the extremes.',
            },
            {
              do: 'Say what the arch means',
              ask: 'What does the arch tell you?',
              replies: ['The data is perfect', 'A straight line is the wrong shape for these dots', 'There are too many teams'],
              right: 1,
              why: 'A pattern in the leftovers means the relationship bends. Try another form, stay within a narrower range, or ask someone who fits curves. Do not just report the line.',
            },
          ],
          record: 'In your own words: what should a residual plot look like, and what does it mean when it does not?',
          after: 'The residuals tell you what the line missed. Always look at them.',
        },
      },
      { say: 'Now you try, twice. First a prediction, then a residual. Same line: wins = 41.0 + 2.59 × net.' },
      {
        solve: {
          title: 'Predict a rebuilding team',
          prompt: 'Using `wins = 41.0 + 2.59 × net`, how many wins does the line predict for a team with a net of −4.0 points per game? Round to one decimal.',
          answer: 30.6,
          tolerance: 0.1,
          unit: 'wins',
          hints: [
            'Multiply 2.59 by −4.0. The result is negative.',
            '2.59 × (−4.0) = −10.36. Add that to 41.0.',
          ],
          solution: '2.59 × (−4.0) = −10.36. Then 41.0 − 10.36 = 30.64, about 30.6 wins.',
        },
      },
      {
        solve: {
          title: 'Find a residual',
          prompt: 'A team with a net of +4.0 actually won 52 games. Using `wins = 41.0 + 2.59 × net`, what is its residual? Actual minus predicted, one decimal.',
          answer: 0.6,
          tolerance: 0.05,
          unit: 'wins',
          hints: [
            'First predict: 2.59 × 4.0, plus 41.0.',
            'The prediction is 51.36. Now subtract it from 52.',
          ],
          solution: 'Predicted: 41.0 + 2.59 × 4.0 = 41.0 + 10.36 = 51.36. Residual: 52 − 51.36 = +0.64, about +0.6 wins.',
          after: 'A small plus: the team did a shade better than the line expected. Nothing to chase.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for any fitted line: the four things you will do before you trust it.',
          example: 'Plot first. Look at the biggest residual and ask why. Look at the residual plot for a shape. Only predict inside the range of the data.',
        },
      },
      { pause: 'Any questions? Next we do the same kind of care with expected value, where the inputs are guesses.' },
    ],
    recap: [
      'Fit with SLOPE and INTERCEPT (wins first), then say the slope as a plain sentence.',
      'A big residual is a question to investigate, not a dot to delete.',
      'One outlier mostly spoils R²; always look at the residual plot for a shape.',
      'Predict only inside the range of the data, and redo one prediction by hand to check.',
    ],
    words: [
      { term: 'net margin', means: 'points scored minus points allowed, often per game' },
      { term: 'residual plot', means: 'a chart of each residual against x; a good fit leaves no shape' },
      { term: 'outlier', means: 'a point far from the pattern the rest follow' },
      { term: 'range of the data', means: 'the span of x values the line was fitted on; safe ground for predictions' },
    ],
    homework: {
      deed: 'Fit a line, find the biggest residual and investigate why',
      how: '1. Get ten or more teams from one league and one full season: points scored, points allowed and wins. 2. In a spreadsheet, work out net per game, then =SLOPE and =INTERCEPT (wins first). 3. Add a column of predictions and a column of residuals. 4. Chart the residuals. 5. Look up the team with the biggest residual (injuries, close games, trades) and write three sentences on what you found. 6. Refit without it and note what changed, slope and R².',
      link: 'https://www.basketball-reference.com/leagues/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'sa301-6',
    title: 'Pricing a call: expected value with guesses inside',
    minutes: 13,
    goals: [
      'Price two options in win probability and compare them',
      'Find the break-even chance and test how fragile the call is',
      'Avoid the common mistakes in an expected-value table',
    ],
    steps: [
      {
        say: 'You can already compute expected value. The new problem is that the inputs are estimates, and a good analyst says how far the answer can be trusted.',
        board: {
          title: 'Pricing a Call',
          lines: [
            '1. List every outcome of each option',
            '2. Give each a chance and a win probability',
            '3. Add chance × value for each option',
            '4. Find the break-even and test the guess',
          ],
        },
      },
      { say: 'Fourth and two, at the opponent’s 35, in a close game. Go or kick a field goal? The numbers are invented, but the method is the pros’ own.' },
      {
        say: 'Each option has two branches. We price every branch in win probability, the team’s chance of winning the game afterward.',
        board: {
          title: 'Fourth and 2 (invented)',
          lines: [
            'Go for it: converts 55%, win chance 64%',
            '           fails 45%, win chance 38%',
            'Field goal: good 82%, win chance 56%',
            '            missed 18%, win chance 40%',
          ],
        },
      },
      {
        say: 'Go for it: 0.55 × 64 plus 0.45 × 38, which is 35.2 plus 17.1, or 52.3. Field goal: 0.82 × 56 plus 0.18 × 40, which is 45.9 plus 7.2, or 53.1.',
        board: {
          title: 'The two prices',
          lines: [
            'Go: 0.55 × 64 + 0.45 × 38 = 52.3',
            'Kick: 0.82 × 56 + 0.18 × 40 = 53.1',
            'The kick wins by 0.8 points of win probability',
          ],
        },
      },
      { say: 'Notice the gap is tiny: under one point. Our estimate of 55 percent could easily be off by five. So how much should we trust the answer?' },
      {
        say: 'Find the break-even: the conversion chance where the two options tie. Set p × 64 + (1 − p) × 38 equal to 53.1 and solve.',
        board: {
          title: 'Break-even conversion',
          lines: [
            '64p + 38 − 38p = 53.1',
            '26p = 15.1',
            'p = 0.58',
            'Go for it only if you convert more than 58%',
          ],
        },
      },
      {
        check: {
          ask: 'Same table, but suppose the conversion chance is 50%. What is the win probability of going for it?',
          replies: ['51.0', '52.3', '54.0', '64.0'],
          right: 0,
          why: '0.50 × 64 = 32.0 and 0.50 × 38 = 19.0. The sum is 51.0, below the kick’s 53.1. At 50 percent, kick.',
        },
      },
      { say: 'So the honest answer is not just “kick.” It is: kick unless the offense converts better than 58 percent, and we think it is near 55.' },
      { say: 'A call that flips inside the plausible range of your estimate is a close call. Say so. A confident wrong answer is worse than an honest close one.' },
      { say: 'And remember what an expected value is. It is the average over many such calls. One kick can miss and still have been the right call.' },
      {
        say: 'Mistakes show up in these tables. Here are the ones to check for before you show anyone.',
        board: {
          title: 'Check the table',
          lines: [
            'Do the chances in each option add to 100%?',
            'Is every branch priced in the same unit?',
            'Did you forget the failed branch?',
            'EV is an average over many calls, not a promise',
          ],
        },
      },
      {
        check: {
          ask: 'A table gives outcomes with chances of 40%, 35% and 20% for one option. What is wrong?',
          replies: ['Nothing is wrong', 'The chances add to 95%: an outcome is missing', 'The chances add to 105%', 'Each chance must be above 50%'],
          right: 1,
          why: 'The chances of every outcome must add to 100%. 40 + 35 + 20 = 95, so 5% of the story is missing. Find the missing branch before you add anything.',
        },
      },
      { say: 'Why win probability and not points? A team down three with ten seconds left needs a three. Priced in win probability, that shows up by itself.' },
      {
        lab: {
          title: 'Price the call and find the flip',
          at: 0,
          intro: 'Come to the demonstration table. Hana has the fourth-and-two table on a board, with a dial for the conversion chance.',
          steps: [
            {
              do: 'Read the two prices at 55%',
              see: 'Go for it prices at 52.3 and the field goal at 53.1. The kick is ahead by 0.8, within the error of the inputs.',
            },
            {
              do: 'Turn the dial to 62%',
              see: 'Go for it is now 0.62 × 64 + 0.38 × 38 = 54.1, ahead of the kick’s 53.1 by 1.0.',
            },
            {
              do: 'Find where the call flips',
              ask: 'The dial passes through the break-even somewhere between 55% and 62%. About where?',
              replies: ['Near 58%', 'Near 50%', 'Near 70%'],
              right: 0,
              why: 'The break-even is 58%. Below it the kick wins and above it going for it wins. The call is close because 55% sits just under that line.',
            },
            {
              do: 'Write the one-line answer',
              ask: 'Which sentence would you give the coach?',
              replies: ['Go for it: it is the bold play', 'Kick, but it is close; go if you trust a 58% conversion', 'The numbers cannot help'],
              right: 1,
              why: 'It gives the call, its size and the line where it changes. The coach can add what the model cannot see, like how the offense looks that day.',
            },
          ],
          record: 'In your own words: why is the break-even more useful than a single yes or no?',
          after: 'The break-even turns a guess into a line the coach can judge for himself.',
        },
      },
      { say: 'Now two on your own. First a baseball steal, then a fourth-and-one. All numbers invented.' },
      {
        solve: {
          title: 'The steal’s break-even',
          prompt: 'A steal of second gains 0.20 runs on average if it works and loses 0.45 runs if the runner is caught. At what success rate does stealing break even? Give a percent, one decimal.',
          answer: 69.2,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Set 0.20p equal to 0.45(1 − p). The gain and the loss must balance.',
            '0.20p = 0.45 − 0.45p, so 0.65p = 0.45.',
          ],
          solution: '0.20p = 0.45(1 − p). So 0.65p = 0.45 and p = 0.692. The runner needs to succeed about 69.2% of the time.',
          after: 'That is why a good basestealer is only worth it when he is rarely caught.',
        },
      },
      {
        solve: {
          title: 'Fourth and one',
          prompt: 'Going for it converts 70% of the time with a win chance of 68% if it works and 40% if it fails. What is the win probability of going for it? One decimal.',
          answer: 59.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Price each branch: 0.70 × 68 and 0.30 × 40.',
            '0.70 × 68 = 47.6 and 0.30 × 40 = 12.0. Add them.',
          ],
          solution: '0.70 × 68 = 47.6. 0.30 × 40 = 12.0. The total is 59.6. If punting is worth 55, going for it is ahead by 4.6.',
        },
      },
      {
        explain: {
          ask: 'Explain to a coach why you give a break-even and not just “go” or “kick.”',
          look: ['estimate', 'break-even', 'close', 'range', 'win probability'],
          model: 'The chance of converting is an estimate, so the call can flip if it is off. The break-even says exactly how good the offense must be for going to win, and whether the estimate sits near that line. A close call is said to be close.',
        },
      },
      { pause: 'Any questions? Next we do ratings again, this time by replaying a whole season.' },
    ],
    recap: [
      'Price every branch of every option in win probability and add chance × value.',
      'The break-even chance tells you how far the inputs can be wrong before the call flips.',
      'Check the table: chances add to 100%, one unit, no missing branch.',
      'Say a close call is close; EV is an average over many calls, not a promise.',
    ],
    words: [
      { term: 'branch', means: 'one possible outcome of a choice, with its own chance and value' },
      { term: 'break-even', means: 'the chance at which two options are worth the same' },
      { term: 'sensitivity', means: 'how much the answer changes when an input estimate changes' },
      { term: 'win probability added', means: 'the change in a team’s win probability caused by a play or choice' },
    ],
    homework: {
      deed: 'Price one real game decision with a break-even',
      how: '1. Pick one decision from a game you watched: a fourth down, a two-point try, a pulled goalie, a steal. 2. List the branches of each option. 3. Estimate each chance from real data: count at least 20 similar plays or use a published league rate, and write the source. 4. Estimate win probability for each branch, label them as estimates, and compute each option’s price. 5. Compute the break-even. 6. Write two sentences: your call, and how close it is.',
      link: 'https://www.pro-football-reference.com/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'sa301-7',
    title: 'Replaying a season with Elo, game by game',
    minutes: 13,
    goals: [
      'Update Elo ratings through a run of games by hand',
      'Use a home bonus and a K factor sensibly',
      'Check a rating system with the zero-sum rule',
    ],
    steps: [
      {
        say: 'Elo is easy to explain and easy to get wrong in a sheet. Today we replay a small season by hand so you can trust the sheet later.',
        board: {
          title: 'Replaying Elo',
          lines: [
            'Everyone starts at 1500',
            'Expected E = 1 ÷ (1 + 10^((RB − RA) ÷ 400))',
            'New = old + K × (result − E)',
            'Update in date order. K = 20 here',
          ],
        },
      },
      { say: 'Four teams, A to D, all at 1500. Game 1: A beats B. Equal ratings give E = 0.5, so the winner gains 10 and the loser drops 10.' },
      {
        say: 'Game 2: C beats D, the same swap. Game 3: C meets A, both at 1510, and C wins. Game 4: B meets D, both at 1490, and B wins.',
        board: {
          title: 'After four games',
          lines: [
            'G1 A beats B: A 1510, B 1490',
            'G2 C beats D: C 1510, D 1490',
            'G3 C beats A: C 1520, A 1500',
            'G4 B beats D: B 1500, D 1480',
          ],
        },
      },
      { say: 'Add the four ratings: 1500 plus 1500 plus 1520 plus 1480 is 6000, where we started, four times 1500. No accident, and your best check.' },
      {
        check: {
          ask: 'Before a game the two teams are rated 1520 and 1480. After it, the winner is 1529. What must the loser be?',
          replies: ['1471', '1480', '1469', '1491'],
          right: 0,
          why: 'Elo is zero-sum: the winner’s gain is the loser’s loss. The pair added up to 3000, so after the game the loser is 3000 − 1529 = 1471.',
        },
      },
      {
        say: 'Game 5 is an upset. A, at 1500, plays D, at 1480. A is the small favorite. D wins. Work out E for A, then the change.',
        board: {
          title: 'Game 5: D upsets A',
          lines: [
            'E for A = 1 ÷ (1 + 10^(−20 ÷ 400)) = 0.529',
            'A: 20 × (0 − 0.529) = −10.6, so 1489.4',
            'D: 20 × (1 − 0.471) = +10.6, so 1490.6',
            'Sum is still 6000',
          ],
        },
      },
      { say: 'The favorite was barely a favorite, so the swing is nearly a coin-flip’s. A larger gap would have cost A more.' },
      {
        check: {
          ask: 'A team rated 1600 beats a team rated 1400. E for the winner is 0.76 and K = 20. How much does the winner gain?',
          replies: ['About 4.8', 'About 15.2', 'About 20', 'About 9.6'],
          right: 0,
          why: 'The winner’s result is 1, so the gain is 20 × (1 − 0.76) = 4.8. Beating a team you were expected to beat is worth little.',
        },
      },
      {
        say: 'Home field changes E. Add a home bonus to the home team’s rating before computing E, but do not keep it in the rating afterward.',
        board: {
          title: 'The home bonus',
          lines: [
            'Both teams 1500. Home bonus 50 (assumed)',
            'Use 1550 vs 1500 only to compute E',
            'E for home = 1 ÷ (1 + 10^(−50 ÷ 400)) = 0.571',
            'Store the new ratings without the 50',
          ],
        },
      },
      { say: 'Where does the bonus come from? From data: see how often home teams win in your league and pick the bonus that fits. Test it, do not guess it.' },
      { say: 'K is the other dial. A big K reacts fast and swings wildly. A small K is calm but slow to notice a team that really changed.' },
      { say: 'Between seasons, many models also pull every rating part of the way back toward 1500. How far is another setting to test, not to guess.' },
      {
        say: 'How people go wrong in a sheet. Check these before you trust a ranking.',
        board: {
          title: 'Elo slips',
          lines: [
            'Games updated out of date order',
            'The home bonus stored in the rating',
            'Winner and loser changed by different amounts',
            'A typo that breaks the 6000 sum',
          ],
        },
      },
      {
        lab: {
          title: 'Replay game five, then change K',
          at: 0,
          intro: 'Come to the demonstration table. Hana has four magnets at their ratings after four games, and a calculator.',
          steps: [
            {
              do: 'Check the sum first',
              see: 'The magnets read 1500, 1500, 1520 and 1480. Hana adds them: 6000. Good, nothing has leaked.',
            },
            {
              do: 'Play game five with K = 20',
              see: 'D beats A. A drops to 1489.4 and D climbs to 1490.6. Hana adds the four again: 6000.',
            },
            {
              do: 'Replay game five with K = 10',
              ask: 'With K = 10 instead of 20, how many points does A lose?',
              replies: ['About 5.3', 'About 10.6', 'About 2.6'],
              right: 0,
              why: 'The change is K × (0 − 0.529), so halving K halves the swing: 10 × 0.529 = 5.3. K is simply a scale on how fast the ratings move.',
            },
            {
              do: 'Choose a K',
              ask: 'Over a long season, which K better suits a league where teams change slowly?',
              replies: ['A small K', 'A huge K', 'It makes no difference'],
              right: 0,
              why: 'If teams change slowly, old results still matter, so a small K keeps the memory long. A large K lets one noisy game move a rating too far.',
            },
          ],
          record: 'In your own words: what does the sum of all the ratings tell you, and what does K change?',
          after: 'Replaying by hand once is how you learn to debug the sheet.',
        },
      },
      { say: 'Two on your own. The first brings in a home bonus; the second is game five once more, written as a calculation.' },
      {
        solve: {
          title: 'Expected score with home field',
          prompt: 'Two teams are both rated 1500. The home team gets a 50-point bonus in the calculation. What is E for the home team? Use `1 ÷ (1 + 10^((RB − RA) ÷ 400))`. Three decimals.',
          answer: 0.571,
          tolerance: 0.003,
          hints: [
            'The home team counts as 1550 against 1500. RB − RA is −50.',
            '10^(−50 ÷ 400) = 10^(−0.125) = 0.75. So E = 1 ÷ 1.75.',
          ],
          solution: 'RB − RA = 1500 − 1550 = −50. 10^(−0.125) = 0.750. E = 1 ÷ 1.750 = 0.571.',
        },
      },
      {
        solve: {
          title: 'The upset by the numbers',
          prompt: 'Team A (1500) has an expected score of 0.529 against team D (1480). D wins. With K = 20, what is A’s new rating? One decimal.',
          answer: 1489.4,
          tolerance: 0.2,
          unit: 'rating points',
          hints: [
            'A’s result is 0 because A lost.',
            'The change is 20 × (0 − 0.529) = −10.58.',
          ],
          solution: 'New = 1500 + 20 × (0 − 0.529) = 1500 − 10.6 = 1489.4.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three checks you will run on any Elo sheet before you trust the ranking.',
          example: 'The ratings add to the starting total. The winner’s gain equals the loser’s loss. Games are in date order and the home bonus is not stored.',
        },
      },
      { pause: 'Any questions? Next we score forecasts the way a working analyst does, week after week.' },
    ],
    recap: [
      'Update Elo in date order: new = old + K × (result − E).',
      'The ratings add up to the same total after every game; if they do not, there is a bug.',
      'The home bonus is added to compute E and is not stored in the rating.',
      'K sets how fast ratings move; choose it by testing on games the model has not seen.',
    ],
    words: [
      { term: 'K factor', means: 'the scale of an Elo update: how far one result can move a rating' },
      { term: 'home bonus', means: 'rating points added to the home team only while computing E' },
      { term: 'zero-sum', means: 'the winner’s gain equals the loser’s loss, so the total never changes' },
      { term: 'regression to the mean', means: 'pulling ratings partly back to average, as between seasons' },
    ],
    homework: {
      deed: 'Build an Elo sheet for a small run of real games',
      how: '1. Choose one league and list about 20 real game results in date order (teams, winner). 2. Set up a sheet: each team starts at 1500, K = 20. 3. For each game write E and the two new ratings with formulas, not typed numbers. 4. After every row add all ratings and confirm the total never changes. 5. Rank the teams by Elo and compare with the standings. 6. Write two sentences on one team where they disagree.',
      link: 'https://en.wikipedia.org/wiki/Elo_rating_system',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'sa301-8',
    title: 'Scoring forecasts week after week',
    minutes: 13,
    goals: [
      'Score forecasts against the right baseline',
      'Build and read a small calibration table',
      'Say honestly how much a few games can prove',
    ],
    steps: [
      {
        say: 'You know what a Brier score is. Today you use it as an analyst does: every week, against a fair baseline, mindful of how few games you have.',
        board: {
          title: 'A Weekly Scorecard',
          lines: [
            '1. Brier score of the model',
            '2. Brier score of the baseline',
            '3. A calibration table by confidence',
            '4. A note on how few games it is',
          ],
        },
      },
      { say: 'Five forecasts and results. The model gives the probability the home team wins. Square each miss, win as 1 and loss as 0, and average.' },
      {
        say: 'Here are the five games. Work each square, add them and divide by five.',
        board: {
          title: 'Five forecasts',
          lines: [
            '0.70, won:  (0.70 − 1)² = 0.0900',
            '0.55, lost: (0.55 − 0)² = 0.3025',
            '0.80, won:  0.0400   0.65, won: 0.1225',
            '0.60, lost: 0.3600.  Sum 0.915, Brier 0.183',
          ],
        },
      },
      { say: 'Is 0.183 good? Not by itself. Always saying 50 percent scores 0.25, but that is the weak baseline. Use a better one.' },
      {
        say: 'A fair baseline says the league’s usual home win rate every time. If home teams win 60 percent, always saying 0.60 scores 0.24, not 0.25.',
        board: {
          title: 'A fair baseline',
          lines: [
            'Always say the base rate p',
            'Brier = p × (1 − p)',
            'p = 0.60: 0.60 × 0.40 = 0.24',
            'Beat 0.24, not 0.25',
          ],
        },
      },
      {
        check: {
          ask: 'Home teams in a league win 70% of games. What is the Brier score of always forecasting 0.70?',
          replies: ['0.25', '0.30', '0.21', '0.49'],
          right: 2,
          why: 'The score is p × (1 − p) = 0.70 × 0.30 = 0.21. A lopsided league makes the baseline score low, so your model has more to beat.',
        },
      },
      { say: 'The second tool is a calibration table. Group forecasts by how confident they were, then see how often each group won.' },
      {
        say: 'Here are 80 games grouped into four bins of 20, from a model’s season. Read across: what it said, then what happened.',
        board: {
          title: 'Calibration table (invented)',
          lines: [
            'Said about 55%:  won 11 of 20 = 55%',
            'Said about 65%:  won 14 of 20 = 70%',
            'Said about 75%:  won 13 of 20 = 65%',
            'Said about 85%:  won 14 of 20 = 70%',
          ],
        },
      },
      { say: 'The model seems fine in the middle but overconfident at the top: it said 85 and got 70. Before we blame it, we ask how much a bin of 20 can tell us.' },
      {
        say: 'A bin of 20 games with a true rate near 70 percent will wander about ten points either way just from luck. That is the size of the noise.',
        board: {
          title: 'How big is the noise?',
          lines: [
            'SE = √(p × (1 − p) ÷ n)',
            'p = 0.70, n = 20: √(0.21 ÷ 20) = 0.10',
            'About ±10 points of luck in each bin',
            '85 vs 70 is 1.5 to 2 SEs: a hint, not proof',
          ],
        },
      },
      {
        check: {
          ask: 'A bin of 8 games where the model said 90% shows 6 wins (75%). What is the best conclusion?',
          replies: ['The model is overconfident, proven', 'Eight games is too few to say: keep logging', 'The model is perfectly calibrated', 'The model is broken and must be dropped'],
          right: 1,
          why: 'With 8 games the luck alone is about ±10 points or more. The gap is worth watching, not acting on. Gather more games and see whether it persists.',
        },
      },
      { say: 'If the overconfidence persists, the fix is shrinking: pull every forecast part of the way toward the base rate, then score on new games.' },
      {
        check: {
          ask: 'A model says 90%. You shrink halfway toward the base rate of 60%. What forecast do you use?',
          replies: ['60%', '75%', '85%', '90%'],
          right: 1,
          why: 'Halfway between 90 and 60 is 75. Shrinking trades a little sharpness for honesty, and you test it on games you did not use to pick the amount.',
        },
      },
      {
        say: 'Mistakes to avoid when you score.',
        board: {
          title: 'Scoring slips',
          lines: [
            'Scoring on the games the model was built on',
            'Picking only the bins that look good',
            'Changing a forecast after the game',
            'Comparing Brier across leagues with different base rates',
          ],
        },
      },
      {
        lab: {
          title: 'Read a calibration chart',
          at: 2,
          intro: 'Come to the stats board. Hana has plotted the four bins from the table: what the model said on one axis, what happened on the other.',
          steps: [
            {
              do: 'Find the perfect line',
              see: 'A diagonal line runs corner to corner. A perfectly calibrated model has every bin on it. Hana marks the four bins as dots.',
            },
            {
              do: 'See where the dots fall',
              see: 'The 55% dot sits on the line. The 65% dot sits a little above it. The 75% and 85% dots sit below it.',
            },
            {
              do: 'Read the 85% dot',
              ask: 'A dot below the diagonal means the model…',
              replies: ['Was too confident: said more than happened', 'Was too cautious', 'Was perfectly calibrated'],
              right: 0,
              why: 'Below the diagonal means the teams won less often than forecast. The model said 85 and the teams won 70, so it was overconfident there.',
            },
            {
              do: 'Decide what to do',
              ask: 'The dots rest on only 20 games each. What do you do?',
              replies: ['Rebuild the model at once', 'Keep scoring more games and watch whether the pattern holds', 'Hide the chart'],
              right: 1,
              why: 'The pattern could be luck. More games either confirm it or let it fade, and either way you learned. Act on what keeps showing up.',
            },
          ],
          record: 'In your own words: how do you tell a model that is overconfident from one that was merely unlucky?',
          after: 'One chart, two questions: is it off, and is the sample big enough to say?',
        },
      },
      { say: 'Two on your own now: the fair baseline, and how much better than it a model is.' },
      {
        solve: {
          title: 'The fair baseline',
          prompt: 'In a league, the home team wins 60% of games. A model that always says 0.60 has what Brier score? Two decimals.',
          answer: 0.24,
          tolerance: 0.005,
          hints: [
            'For a constant forecast p the Brier score is p × (1 − p).',
            '0.60 × 0.40.',
          ],
          solution: 'Home teams win 60% of the time, so the average square is 0.6 × (0.4)² + 0.4 × (0.6)² = 0.096 + 0.144 = 0.24, the same as p × (1 − p).',
        },
      },
      {
        solve: {
          title: 'How much better than the baseline?',
          prompt: 'Your model’s Brier score is 0.21 and the fair baseline’s is 0.24. The skill is 1 − model ÷ baseline. Give it as a percent, one decimal.',
          answer: 12.5,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Divide 0.21 by 0.24.',
            '0.21 ÷ 0.24 = 0.875. Subtract from 1.',
          ],
          solution: '0.21 ÷ 0.24 = 0.875. 1 − 0.875 = 0.125, so the model is 12.5% better than the baseline.',
          after: 'A modest edge, and a real one if it holds up on many more games.',
        },
      },
      {
        explain: {
          ask: 'Explain why a Brier score of 0.20 alone does not tell you the model is good.',
          look: ['baseline', 'base rate', 'compare', 'sample', 'games'],
          model: 'A Brier score only means something compared with a fair baseline, such as always forecasting the base rate. In a lopsided league the baseline may already be near 0.20. And a few games can make any model look good or bad by luck.',
        },
      },
      { pause: 'Any questions? Unit 3 takes all of this on the job, with a real request and a real reader.' },
    ],
    recap: [
      'Compare a model’s Brier score with the fair baseline p × (1 − p), not just with 0.25.',
      'A calibration table groups forecasts by confidence and checks how often each group won.',
      'Small bins carry about ±10 points of luck, so watch a pattern before you act on it.',
      'Never score on the games the model was built on, and do not edit forecasts afterward.',
    ],
    words: [
      { term: 'base rate', means: 'how often something happens overall, like the home team winning' },
      { term: 'calibration table', means: 'forecasts grouped by confidence, with how often each group came true' },
      { term: 'standard error', means: 'the typical size of the luck in an estimate from a sample' },
      { term: 'shrinking', means: 'pulling forecasts part of the way toward the base rate' },
      { term: 'skill', means: 'how much better a model scores than its baseline, as a percent' },
    ],
    homework: {
      deed: 'Make ten forecasts before the games and score them',
      how: '1. Choose a league and ten upcoming games this week. 2. In a sheet, before each game, write your probability that the home team wins (use a simple rule such as Elo or the league’s home rate; this is for practice only, no betting). 3. After the games, add the results as 1 or 0. 4. Compute each squared miss and the Brier score. 5. Compute the fair baseline from the league’s home win rate. 6. Write two sentences: did you beat it, and why ten games is not much.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'sa301-9',
    title: 'The shortlist: rating free agents for a general manager',
    minutes: 14,
    goals: [
      'Turn raw player stats into z-scores and a weighted rating in a sheet',
      'Show how the weights, and a small sample, change a ranking',
      'Write a short, honest note that hands the ranking to a decision maker',
    ],
    steps: [
      {
        say: 'Here is a request you could get in your first week. The general manager says: we have one wing spot and five free agents. Who should we look at?',
        board: {
          title: 'The Request',
          lines: [
            'Five free agents, one roster spot',
            'Three public stats per player',
            'One rating, with the weights shown',
            'One short note to the GM',
          ],
        },
      },
      { say: 'The tools are ordinary: a spreadsheet, public stats from a league or Sports-Reference page, and a note. Nothing here needs a secret database.' },
      {
        say: 'First, the data: three stats for what the team needs, shooting, defense and passing, per 36 minutes. All of it is invented.',
        board: {
          title: 'TS%, stocks, assists per 36 (invented)',
          lines: [
            'Ames    54   1.4   2.1',
            'Boone   58   2.2   3.5',
            'Cruz    61   1.1   2.8',
            'Dale    56   2.8   5.9',
            'Eaton   60   1.8   3.2',
          ],
        },
      },
      { say: 'Stocks is steals plus blocks. Clean the sheet first: one row a player, no blanks, the same units in each column, the source noted on a tab.' },
      { say: 'The stats have different scales, so we cannot just add them. A z-score fixes that: a player’s distance from the average, in standard deviations.' },
      {
        say: 'In a sheet, =STANDARDIZE(value, mean, standard deviation) does it, with =AVERAGE and =STDEV.S for the other two.',
        board: {
          title: 'z-score',
          lines: [
            'z = (value − average) ÷ standard deviation',
            'Shooting: average 57.8, SD 2.86',
            'Cruz at 61: (61 − 57.8) ÷ 2.86 = +1.12',
            'Above average is positive, below is negative',
          ],
        },
      },
      {
        say: 'Do that for every column and every player and you get this table. Now all three stats speak the same language.',
        board: {
          title: 'z-scores: shooting, stocks, assists',
          lines: [
            'Ames   −1.33  −0.69  −0.97',
            'Boone  +0.07  +0.51   0.00',
            'Cruz   +1.12  −1.14  −0.49',
            'Dale   −0.63  +1.40  +1.67',
            'Eaton  +0.77  −0.09  −0.21',
          ],
        },
      },
      {
        check: {
          ask: 'A player’s z-score for stocks is −1.14. What does that mean?',
          replies: ['He is above average at stocks', 'He is 1.14 standard deviations below the group average', 'He made 1.14 fewer stocks', 'He has a stocks rate of −1.14'],
          right: 1,
          why: 'A z-score counts standard deviations from the average. The minus sign means below. It is not a raw count or a rate; it is a distance on a common scale.',
        },
      },
      {
        say: 'Now the weights. The GM wants a scorer who defends: shooting 50 percent, stocks 30, assists 20. Multiply each z by its weight and add.',
        board: {
          title: 'Rating at weights 0.5 / 0.3 / 0.2',
          lines: [
            'Dale   +0.44',
            'Eaton  +0.32',
            'Boone  +0.19',
            'Cruz   +0.12   Ames  −1.06',
          ],
        },
      },
      { say: 'In the sheet that is =SUMPRODUCT over the three z-scores and a row of weights. Keep the weights in labelled cells so anyone can change them.' },
      {
        say: 'Now see how much the weights matter. A different GM wants a playmaker, so assists count 50 percent and shooting 20. Watch the order.',
        board: {
          title: 'Same players at 0.2 / 0.3 / 0.5',
          lines: [
            'Dale   +1.13',
            'Boone  +0.17',
            'Eaton  +0.02',
            'Cruz −0.36   Ames −0.96',
          ],
        },
      },
      {
        check: {
          ask: 'Under the first weights Eaton ranked second and Boone third. Under the second set, what happened?',
          replies: ['Nothing changed', 'Boone and Eaton swapped places', 'Dale dropped to last', 'Cruz moved to first'],
          right: 1,
          why: 'Boone is +0.17 and Eaton +0.02 under the second weights, so they swapped. Dale led both times. That is worth telling the GM: Dale is robust, the middle is not.',
        },
      },
      { say: 'Say it plainly: the weights are a judgment, not a fact. Put both sets in the note. Show which names stay put and which move.' },
      { say: 'One more flag. Eaton has played just 300 minutes, and a rate built on so few can swing a lot. Mark small samples and say so in the note.' },
      {
        check: {
          ask: 'Eaton’s 300 minutes make his rating shaky. What is the right way to handle it?',
          replies: ['Drop him from the sheet quietly', 'Keep him, flag the small sample, and say it could move a lot', 'Round his stats up', 'Give him double weights'],
          right: 1,
          why: 'Do not hide a player and do not pretend the number is firm. A flag lets the GM weigh it. Quietly removing him would hide a possibly useful name.',
        },
      },
      {
        say: 'A few rules of the trade. Use public or licensed data only. Keep the shortlist inside the team. Never present a rating as a verdict on a person.',
      },
      { say: 'Then the hand-off, a short note: the pick in a line, the weights said out loud, the one caveat that matters, and what would change your mind.' },
      {
        solve: {
          title: 'One z-score by hand',
          prompt: 'The group’s average stocks rate is 1.86 with a standard deviation of 0.67. Dale’s rate is 2.8. What is his z-score? Two decimals.',
          answer: 1.4,
          tolerance: 0.02,
          hints: [
            'Subtract the average from his rate, then divide by 0.67.',
            '2.8 − 1.86 = 0.94. Now 0.94 ÷ 0.67.',
          ],
          solution: '(2.8 − 1.86) ÷ 0.67 = 0.94 ÷ 0.67 = 1.40. Dale is 1.4 standard deviations above the group.',
        },
      },
      {
        solve: {
          title: 'One rating by hand',
          prompt: 'Boone’s z-scores are shooting +0.07, stocks +0.51 and assists 0.00. With weights 0.5, 0.3 and 0.2, what is his rating? Two decimals.',
          answer: 0.19,
          tolerance: 0.01,
          hints: [
            'Multiply each z by its weight: 0.5 × 0.07, 0.3 × 0.51, 0.2 × 0.00.',
            '0.035 + 0.153 + 0 is the sum.',
          ],
          solution: '0.5 × 0.07 = 0.035. 0.3 × 0.51 = 0.153. 0.2 × 0.00 = 0. The sum is 0.188, about 0.19.',
        },
      },
      {
        code: {
          title: 'Write the note to the GM',
          kind: 'write',
          prompt: 'Write a short note to the general manager that gives your top pick, says what weights the rating used, flags one caveat, and says what you suggest next. Three to six sentences.',
          starter: 'Dale is the best player. Sign him.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Says what the weights are', uses: 'weight', flags: 'i' },
            { name: 'Flags a caveat or small sample', uses: 'caveat|small sample|minutes|shaky', flags: 'i' },
            { name: 'Does not say the rating proves anything', lacks: '\\b(proves?|guarantees?|certain)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the pick and the group it came from: “Dale ranks first of the five.”',
            'Name the weights (shooting 50, stocks 30, assists 20) and one caveat, such as Eaton’s small sample, then close with a next step like watching film.',
          ],
          solution: 'Dale ranks first of the five free agents on our three-part rating, and he stays first when I change the weights. The rating counts shooting at 50 percent, stocks at 30 and assists at 20, which is my judgment and not a fact. One caveat: Eaton has played only 300 minutes, so his numbers are a small sample and could move a lot. I suggest we watch film on Dale and Eaton before any offer.',
          review: 'The professor looks for a clear pick, the weights stated, one honest caveat and a next step, in a tone a GM could act on.',
          after: 'That is a note an employer would read to the end: a pick, its basis and its limit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why the weights go in the note, and what you tell the GM when a ranking changes with them.',
          example: 'The weights are my judgment, so the GM should see them. If the order changes with them, I say who stays near the top and who moves.',
        },
      },
      { pause: 'Any questions? Next, a different reader: a coach who has ninety seconds.' },
    ],
    recap: [
      'Standardize each stat with z = (value − average) ÷ SD so they share a scale, then weight and add.',
      'Weights are a judgment: show them, and show how the ranking changes when they change.',
      'Flag small samples, such as 300 minutes, instead of hiding or trusting them.',
      'The hand-off is a short note: the pick, the weights, one caveat, what would change your mind.',
    ],
    words: [
      { term: 'z-score', means: 'how many standard deviations a value is above or below the group average' },
      { term: 'standard deviation', means: 'the typical distance of values from the average' },
      { term: 'stocks', means: 'steals plus blocks, a common basketball defense shorthand' },
      { term: 'SUMPRODUCT', means: 'a spreadsheet function that multiplies matching cells and adds the results' },
      { term: 'small-sample flag', means: 'a mark on a number resting on too little playing time to trust' },
    ],
    homework: {
      deed: 'Rate five or more real players in a sheet and write the note',
      how: '1. Pick one position in one league and five to eight real players with at least 500 minutes (or the equivalent). Public stats pages are fine. 2. Choose three stats, and enter them per 36 minutes or per game. 3. Use =AVERAGE, =STDEV.S and =STANDARDIZE for z-scores. 4. Rate them with =SUMPRODUCT and a set of weights you can defend, then try a second set. 5. Note who stays near the top and who moves. 6. Write a five-sentence note to an imaginary GM: the pick, the weights, one caveat, next step.',
      link: 'https://www.basketball-reference.com/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'sa301-10',
    title: 'The decision card: ninety seconds with a coach',
    minutes: 13,
    goals: [
      'Build a one-page decision card from a win-probability table',
      'Test how robust a recommendation is to your own estimates',
      'Deliver a number to a coach without overselling it',
    ],
    steps: [
      {
        say: 'A coach has ninety seconds. He will not read a spreadsheet. He will read a card. Today you build one for the classic late-game question.',
        board: {
          title: 'The Decision Card',
          lines: [
            'Situation, in one line',
            'Each option, priced',
            'Break-even and how sure you are',
            'A recommendation and what would change it',
          ],
        },
      },
      { say: 'Your team trails 22 to 14 with five minutes left. It scores a touchdown and trails 22 to 20 before the extra try. Kick for one point, or go for two?' },
      {
        say: 'We price the four branches in win probability. The numbers are invented for this lesson, but the layout is the real one.',
        board: {
          title: 'The branches (invented)',
          lines: [
            'Two-point try works (45%): tied, win chance 50%',
            'Two-point try fails (55%): down 2, win chance 28%',
            'Kick good (94%): down 1, win chance 36%',
            'Kick missed (6%): down 2, win chance 28%',
          ],
        },
      },
      {
        say: 'Go for two: 0.45 × 50 plus 0.55 × 28 is 22.5 plus 15.4, which gives 37.9. Kick: 0.94 × 36 plus 0.06 × 28 is 33.8 plus 1.7, which gives 35.5.',
        board: {
          title: 'The two prices',
          lines: [
            'Go for two: 37.9',
            'Kick: 35.5',
            'Going for two is ahead by 2.4 points of win chance',
          ],
        },
      },
      { say: 'Now the part that makes it a card and not a guess: the break-even. How good must the two-point try be before it stops being the better call?' },
      {
        say: 'Set p × 50 plus (1 − p) × 28 equal to 35.5, and solve. The answer is 34 percent. The try only needs to work a third of the time.',
        board: {
          title: 'Break-even two-point chance',
          lines: [
            '50p + 28 − 28p = 35.5',
            '22p = 7.5',
            'p = 0.34',
            'Our estimate is 45%, about eleven points above it',
          ],
        },
      },
      {
        check: {
          ask: 'The break-even is 34% and your best estimate is 45%. What does that say about the call?',
          replies: ['It is a coin flip', 'It is robust: the estimate would need to be far off to flip it', 'It is wrong', 'It only works for this team'],
          right: 1,
          why: 'An eleven-point cushion means even a sizable mistake in the estimate leaves going for two ahead. That is a strong call and the card should say so.',
        },
      },
      { say: 'Put every estimate in its own labelled cell at the top. The prices are formulas of those cells. Change one cell and the whole card moves.' },
      { say: 'To test it, copy the price formula down a column of rates from 20 to 70 percent. Excel calls it a data table; Sheets does it with a column.' },
      {
        say: 'Now the card itself. It fits on one page and every line has a job.',
        board: {
          title: 'Card: after the touchdown, down 2',
          lines: [
            'Go for two: 37.9. Kick: 35.5. Two is +2.4',
            'Break-even 34%. Our estimate 45%',
            'Call: go for two. Confidence: fairly high',
            'Changes if: the try works under 34%, or the kicker is elite',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs on the coach’s card?',
          replies: ['The R² of the whole model', 'The formula for every cell', 'The call, its margin and what would change it', 'A paragraph on how win probability is built'],
          right: 2,
          why: 'A card holds what a decision needs: the call, how big the edge is and when it flips. The method belongs on the back or in your own files, ready if he asks.',
        },
      },
      { say: 'Mind the ethics of the room. The coach decides, not you. Say what you do not know, keep the card inside the team and never claim a model is certain.' },
      { say: 'Practice the delivery too: the call first, then the margin, then what would change it. Three sentences, said slowly. Then stop and let him ask.' },
      {
        lab: {
          title: 'Stress the card',
          at: 0,
          intro: 'Come to the demonstration table. Hana has the card on a board with the two-point chance on a dial.',
          steps: [
            {
              do: 'Read the card at 45%',
              see: 'Go for two prices at 37.9 and the kick at 35.5. The card says go for two, confidence fairly high.',
            },
            {
              do: 'Turn the dial down to 30%',
              see: 'At 30 percent, going for two prices at 0.30 × 50 + 0.70 × 28 = 34.6, below the kick’s 35.5. The call flips.',
            },
            {
              do: 'Judge how far the dial had to move',
              ask: 'The call flipped only once the estimate fell by more than 11 points, from 45% to under 34%. How should the card read?',
              replies: ['Confidence: low', 'Confidence: fairly high', 'No recommendation'],
              right: 1,
              why: 'An 11-point miss in the estimate is a big miss. Few analysts are that far off, so the call is sturdy and the card can say it plainly.',
            },
            {
              do: 'Add the what-would-change line',
              ask: 'Which sentence best fills “changes if”?',
              replies: ['Changes if the two-point rate is under 34%', 'Changes if the weather changes', 'Never changes'],
              right: 0,
              why: 'It names the exact line where the call flips, and the coach can judge it at once from what he sees on the field.',
            },
          ],
          record: 'In your own words: why does a card give the break-even and not just the recommendation?',
          after: 'A card tells the coach the call, how sure you are and where it breaks. That is what he can use in ninety seconds.',
        },
      },
      { say: 'Two on your own, using the same branches.' },
      {
        solve: {
          title: 'The break-even for two',
          prompt: 'Going for two is worth 50 if it works and 28 if it fails. The kick is worth 35.5. At what two-point success rate do they tie? Give a percent, one decimal.',
          answer: 34.1,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Set p × 50 + (1 − p) × 28 equal to 35.5.',
            '22p = 35.5 − 28 = 7.5.',
          ],
          solution: '50p + 28(1 − p) = 35.5, so 22p = 7.5 and p = 0.341. About 34.1%.',
        },
      },
      {
        solve: {
          title: 'Price the kick',
          prompt: 'The kick is good 94% of the time, leaving a win chance of 36%, and missed 6% of the time, leaving 28%. What is the win probability of kicking? One decimal.',
          answer: 35.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Price both branches: 0.94 × 36 and 0.06 × 28.',
            '0.94 × 36 = 33.84 and 0.06 × 28 = 1.68.',
          ],
          solution: '0.94 × 36 = 33.84. 0.06 × 28 = 1.68. Total 35.52, about 35.5.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the five lines of a decision card, and the one you would be most careful to get right.',
          example: 'Situation, options priced, break-even and confidence, the call, and what would change it. I would be most careful with confidence, because overselling a guess costs the coach’s trust.',
        },
      },
      { pause: 'Any questions? Next a reader far from the bench: an audience that wants a ranking.' },
    ],
    recap: [
      'A decision card holds the situation, each option priced, the break-even, the call and what would change it.',
      'Keep every estimate in a labelled cell and let the prices be formulas, so one change updates the card.',
      'Test the call by moving the estimate; the farther it must move to flip the answer, the sturdier the call.',
      'The coach decides; you give a number, say how sure it is and say what you do not know.',
    ],
    words: [
      { term: 'decision card', means: 'a one-page summary of a choice: options, prices, break-even, call and what would change it' },
      { term: 'robust', means: 'still true when your estimates are somewhat off' },
      { term: 'data table', means: 'a spreadsheet tool that runs one formula across a range of inputs' },
      { term: 'assumption cell', means: 'a labelled cell holding an estimate that other cells use' },
    ],
    homework: {
      deed: 'Make a one-page decision card for a real game situation',
      how: '1. Choose one real situation from a game you watched, such as a two-point try, a pulled goalie or an onside kick. 2. Put your estimates in labelled cells and compute each option’s win probability with formulas. Label them as estimates. 3. Compute the break-even. 4. Copy the price formula down a column of inputs to see where the call flips. 5. Lay out a card with the five lines. 6. Show it to someone who knows the sport and write down one objection they raise.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'sa301-11',
    title: 'The weekly power rankings: clean data, fair method',
    minutes: 13,
    goals: [
      'Clean and sanity-check a season’s game data in a sheet',
      'Use expected wins to separate skill from luck in a ranking',
      'Say a ranking out loud without claiming more than it knows',
    ],
    steps: [
      {
        say: 'A producer at a sports site says: we run power rankings every Tuesday. Can you make them from numbers, not hunches, and explain how in one paragraph?',
        board: {
          title: 'Weekly Power Rankings',
          lines: [
            'Clean the data and check it adds up',
            'Rate teams by points, not just record',
            'Rank, with a note on luck',
            'A methods box any reader can follow',
          ],
        },
      },
      { say: 'Start with the data. Scores come from a league or Sports-Reference page. Read the site’s terms first: some forbid copying whole tables in bulk.' },
      { say: 'Most tables can be exported or pasted. Keep one raw tab you never touch, and do all your cleaning in a copy, so you can always start over.' },
      {
        say: 'Then check it. Real data has the same few problems every week, and each has a one-minute test.',
        board: {
          title: 'Data checks',
          lines: [
            'Same team spelled two ways: sort and scan the names',
            'A game listed twice: =COUNTIF on date + teams',
            'Missing games: each team has the same games played',
            'League points scored = league points allowed',
          ],
        },
      },
      {
        check: {
          ask: 'Across a whole league, total points scored should equal…',
          replies: ['Total wins', 'Total points allowed', 'The number of games', 'Zero'],
          right: 1,
          why: 'Every point scored by one team is allowed by another, so the league’s two totals must match. If they differ, a game is missing, doubled or mistyped.',
        },
      },
      { say: 'Now the rating. Record alone misleads, as 201 showed. Points scored and allowed say more, and a baseball-style formula turns them into expected wins.' },
      {
        say: 'The football version is the Pythagorean expectation, with an exponent near 2.37, a commonly published fit. Basketball’s is near 13.9.',
        board: {
          title: 'Expected wins, 17-game season',
          lines: [
            'Win share = PF^2.37 ÷ (PF^2.37 + PA^2.37)',
            'Expected wins = win share × 17',
            'Team X: 450 scored, 330 allowed → 11.5',
            'Team Y: 380 scored, 400 allowed → 8.0',
          ],
        },
      },
      {
        say: 'Here are three teams. Compare what they won with what their points say they should have won. The gap is the luck.',
        board: {
          title: 'Record vs expected (invented)',
          lines: [
            'X: 10–7, expected 11.5, luck −1.5',
            'Y: 9–8,  expected 8.0,  luck +1.0',
            'Z: 11–6, expected 10.0, luck +1.0',
            'Luck = actual wins − expected wins',
          ],
        },
      },
      { say: 'By record, Z is first and X second. By points, X is clearly better than Z, and Y, worst on points, still won more than it should. They disagree.' },
      {
        check: {
          ask: 'A team went 9–8 but its points say it should have won 7.5. What is the most likely reading?',
          replies: ['It is better than its record', 'It was probably lucky in close games', 'The formula is wrong', 'It will win 9 again'],
          right: 1,
          why: 'It won 1.5 more games than its points justify, which usually comes from winning close games. Close-game results are noisy, so such teams tend to slip back.',
        },
      },
      { say: 'So rank by expected wins and show the record beside it, with the luck. The reader sees both, and the Tuesday column has something to say.' },
      {
        say: 'Last, the methods box. It is three lines, in plain words, the same every week. Readers, and the producer, can then trust and check it.',
        board: {
          title: 'How these rankings are made',
          lines: [
            'Teams are ranked by expected wins from points scored and allowed',
            'Record is shown beside it; the gap is mostly luck',
            'Updated every Tuesday. Source: the league’s published scores',
          ],
        },
      },
      { say: 'And the standards. Say “our model rates them first,” not “they are the best.” Never imply betting advice. Give the source of every number.' },
      {
        lab: {
          title: 'Say it on air',
          at: 1,
          intro: 'Come to the broadcast desk. The producer has a headset on and three versions of one line about team X.',
          steps: [
            {
              do: 'Hear the first version',
              see: 'The host reads: “Team X is the best team in the league, period.” The producer winces and shakes her head.',
            },
            {
              do: 'Hear the second version',
              see: 'The host reads: “Our model has Team X first: they outscore opponents by more than anyone, even though their record is only 10–7.”',
            },
            {
              do: 'Choose the honest line',
              ask: 'Which version should go on air?',
              replies: ['The first: it is punchy', 'The second: it says what the model sees and why', 'Neither: do not mention the record'],
              right: 1,
              why: 'The second says who is speaking (our model), what it saw (scoring margin) and the surprising part. It claims no more than the numbers know.',
            },
            {
              do: 'Prepare for a pushback',
              ask: 'A listener says the record proves Z is better. A good reply is…',
              replies: ['“You’re wrong.”', '“Record is real, but points say X’s wins were less lucky; here is the gap.”', '“The model can’t be questioned.”'],
              right: 1,
              why: 'Take the point, show the evidence and keep the method open. A model that cannot be questioned is worth nothing, as you learned in lesson 4.',
            },
          ],
          record: 'In your own words: how do you say a model’s ranking on air without overclaiming?',
          after: 'The ranking is the easy part. The sentence you say around it is the work.',
        },
      },
      { say: 'Two on your own. Use the exponent 2.37 and a 17-game season.' },
      {
        solve: {
          title: 'Expected wins for team X',
          prompt: 'Team X scored 450 points and allowed 330. Use `win share = PF^2.37 ÷ (PF^2.37 + PA^2.37)` and a 17-game season. How many wins is it expected to have? One decimal.',
          answer: 11.5,
          tolerance: 0.1,
          unit: 'wins',
          hints: [
            'Use a calculator’s power key. 450^2.37 is about 1.94 million and 330^2.37 is about 0.93 million.',
            'The win share is about 0.676 (1.94 ÷ 2.87). Multiply by 17.',
          ],
          solution: '450^2.37 ≈ 1.94 million and 330^2.37 ≈ 0.93 million. Win share = 0.676. 0.676 × 17 = 11.5 wins.',
        },
      },
      {
        solve: {
          title: 'How lucky was team Y?',
          prompt: 'Team Y won 9 games. Its points say it should have won 7.98. How many wins above expectation is that? One decimal.',
          answer: 1.0,
          tolerance: 0.1,
          unit: 'wins',
          hints: [
            'Luck is actual wins minus expected wins.',
            '9 − 7.98.',
          ],
          solution: '9 − 7.98 = 1.02, about 1.0 win above what its points justified.',
        },
      },
      {
        note: {
          prompt: 'Write the three-line methods box you would put under your own power rankings.',
          example: 'Ranked by expected wins from points scored and allowed. Record is shown beside it, and the gap is mostly luck. Updated weekly from the league’s published scores.',
        },
      },
      { pause: 'Any questions? The last job lesson turns the tables: someone else’s model, and you have to decide if it is any good.' },
    ],
    recap: [
      'Keep a raw tab, clean a copy, and check that league points scored equal points allowed.',
      'Expected wins from points scored and allowed (exponent about 2.37 in football) separate skill from luck.',
      'Rank by expected wins and show record and luck beside it.',
      'Publish a three-line methods box and say “our model has them first,” never “they are the best.”',
    ],
    words: [
      { term: 'expected wins', means: 'the wins a team’s points scored and allowed would predict' },
      { term: 'luck', means: 'actual wins minus expected wins' },
      { term: 'raw tab', means: 'an untouched copy of the original data you can always return to' },
      { term: 'methods box', means: 'a short plain-words note saying how a ranking is made' },
    ],
    homework: {
      deed: 'Build a power ranking for a real league with a methods box',
      how: '1. Choose a league and get each team’s points scored, points allowed, wins and losses (a standings page is enough). 2. Keep a raw tab and work in a copy. 3. Check that total points scored equal total points allowed. 4. Compute expected wins with the Pythagorean formula (about 2.37 for football, 13.9 for basketball, 1.83 for baseball) and the luck column. 5. Rank by expected wins with the record beside it. 6. Write a three-line methods box and one on-air sentence for the top team.',
      link: 'https://en.wikipedia.org/wiki/Pythagorean_expectation',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'sa301-12',
    title: 'Auditing a vendor’s model before anyone pays for it',
    minutes: 14,
    goals: [
      'Compare a claimed accuracy with the baseline that matters',
      'Run a six-question audit on someone else’s model',
      'Write the email that asks for proof, politely and clearly',
    ],
    steps: [
      {
        say: 'A vendor wants to sell your club a model that predicts which prospects reach 100 pro games. It claims 85 percent accuracy. Is that good?',
        board: {
          title: 'The Audit',
          lines: [
            'Compare with the baseline',
            'Was it tested on data it never saw?',
            'How many versions were tried?',
            'Can we see the predictions?',
          ],
        },
      },
      { say: 'A modeler’s most useful job is often deciding whether to believe a model, not building one. Start with the baseline: a number alone means nothing.' },
      {
        say: 'Suppose 200 past prospects. Only 50 reached 100 games. The model’s picks are right on 170 of them. Accuracy is 170 out of 200, which is 85 percent.',
        board: {
          title: '200 prospects (invented)',
          lines: [
            '50 reached 100 games, 150 did not',
            'Model right on 170 of 200: accuracy 85%',
            'Always say “will not reach”: right on 150: 75%',
            'The model adds 10 points, not 85',
          ],
        },
      },
      { say: 'That is the base rate trap. When most outcomes go one way, a model can look strong by saying the common thing. Always compute the always-say-no score.' },
      {
        check: {
          ask: 'In a group of 100, 90 will not succeed. A model is right on 92 of them. How good is it compared with the baseline?',
          replies: ['Excellent: 92%', 'Only 2 points above the baseline of 90%', 'It is 92 points better', 'Worse than the baseline'],
          right: 1,
          why: 'Always saying “will not succeed” is right 90 times of 100. The model is right 92. Two points of edge is the true measure, not 92.',
        },
      },
      { say: 'Accuracy also hides what the model finds. Of the 50 who made it, how many did it name? It said “will reach” for 40 players and was right on 30.' },
      {
        say: 'So it caught 30 of the 50 who made it, 60 percent, and its other 10 yes picks were wrong. Whether that is useful depends on what a miss costs.',
        board: {
          title: 'What the model finds',
          lines: [
            'Said “will reach”: 40 players. Right on 30, wrong on 10',
            'Of the 50 who did reach, it found 30: 60%',
            'It missed 20 who made it',
          ],
        },
      },
      { say: 'The second question is from lesson 4: was it tested on players it had never seen? Ask for a hold-out, ideally the newest draft classes.' },
      { say: 'The third is how many versions were tried. A vendor who tried twenty versions and showed you the best one is selling luck.' },
      {
        say: 'Each version has a one in twenty chance of looking good by luck. With ten, the chance that one does is 1 minus 0.95 to the tenth: about 40 percent.',
        board: {
          title: 'Too many tries',
          lines: [
            'One try: 5% chance of a lucky pass',
            'Ten tries: 1 − 0.95¹⁰ = 40%',
            'Twenty tries: 1 − 0.95²⁰ = 64%',
            'Ask how many were tried',
          ],
        },
      },
      {
        check: {
          ask: 'Which question best protects you from a model that learned the past too well?',
          replies: ['What software did you use?', 'What was its accuracy on data it was not fit to?', 'How many columns are in it?', 'Who built it?'],
          right: 1,
          why: 'Only performance on unseen data shows whether the model learned something that repeats. Everything else describes the model, not its worth.',
        },
      },
      {
        say: 'Keep the audit short enough to use. Six questions, asked every time, in the same order.',
        board: {
          title: 'Six audit questions',
          lines: [
            '1. What is the baseline, and how does it score?',
            '2. Tested on data it never saw?  Newest data?',
            '3. How many versions were tried?',
            '4. Calibrated?  5. Enough cases?  6. Can we see predictions?',
          ],
        },
      },
      { say: 'On standards: use data about real players, such as wearable or medical data, only with consent. Keep a vendor’s files private. Do not overstate.' },
      {
        lab: {
          title: 'Check the vendor’s board',
          at: 2,
          intro: 'Come to the stats board. Hana has copied the vendor’s claim and the 200 past prospects onto a grid.',
          steps: [
            {
              do: 'Read the claim',
              see: 'The vendor’s slide says: “85% accurate.” Hana tallies right and wrong: 170 right, 30 wrong. The number checks out arithmetically.',
            },
            {
              do: 'Compute the baseline',
              ask: 'What accuracy does always saying “will not reach” get?',
              replies: ['50%', '75%', '85%'],
              right: 1,
              why: '150 of the 200 did not reach 100 games, so always saying no is right 75% of the time. The model’s edge over it is 10 points.',
            },
            {
              do: 'Count who the model found',
              see: 'Of the 50 who did reach 100 games, the model said yes for 30. Hana circles the 20 it missed.',
            },
            {
              do: 'Decide what to ask for',
              ask: 'What should you ask the vendor to send?',
              replies: ['A longer slide deck', 'Predictions on classes the model never saw, and the baseline', 'Nothing: the number is fine'],
              right: 1,
              why: 'Fresh predictions with the answers locked away are the proof. The baseline tells you how much of 85% is the model and how much is easy.',
            },
          ],
          record: 'In your own words: what are the first two questions you ask about any model you did not build?',
          after: 'A number in a pitch is a claim. The audit turns it into evidence, or shows there is none.',
        },
      },
      { say: 'Two on your own, then you write the email.' },
      {
        solve: {
          title: 'The real edge',
          prompt: 'Of 200 prospects, 150 never reach 100 games. A model is right on 170 of 200. Always predicting “will not reach” is the baseline. By how many percentage points does the model beat the baseline?',
          answer: 10,
          tolerance: 0.5,
          unit: 'points',
          hints: [
            'Model accuracy is 170 ÷ 200. Baseline accuracy is 150 ÷ 200.',
            '85% minus 75%.',
          ],
          solution: 'Model: 170 ÷ 200 = 85%. Baseline: 150 ÷ 200 = 75%. The model beats it by 10 percentage points.',
        },
      },
      {
        solve: {
          title: 'Ten tries',
          prompt: 'A vendor tried 10 versions of a model, each with a 5% chance of looking good by luck. What is the chance at least one does? Use `1 − 0.95^10`. Give a percent, one decimal.',
          answer: 40.1,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'First find the chance that none do: 0.95 to the tenth power.',
            '0.95^10 = 0.599. Subtract from 1.',
          ],
          solution: '0.95^10 = 0.5987. 1 − 0.5987 = 0.4013, about 40.1%.',
          after: 'Four chances in ten of a lucky winner, with no skill at all. Ask how many were tried.',
        },
      },
      {
        code: {
          title: 'Write the email to the vendor',
          kind: 'write',
          prompt: 'Write a short, polite email to the vendor. Ask at least two direct questions that would let you check the 85% claim: about the baseline, the data it was tested on, and how many versions were tried. Four to eight sentences.',
          starter: 'Send me your accuracy.',
          tests: [
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'At least two questions', count: '\\?', min: 2 },
            { name: 'Asks about a baseline', uses: 'baseline|always (say|predict)', flags: 'i' },
            { name: 'Asks about data the model never saw', uses: 'hold-?out|never saw|unseen|not (used|fit)|new draft', flags: 'i' },
          ],
          hints: [
            'Thank them first, then say you have three questions before any decision.',
            'Ask what always saying “will not reach” scores, whether it was tested on draft classes it never saw, and how many versions were tried.',
          ],
          solution: 'Thank you for the demonstration. Before we consider a purchase, I have three questions. First, what accuracy would we get by simply predicting that no prospect reaches 100 games, so we can compare your 85 percent with a baseline? Second, was the model tested on draft classes it never saw during fitting, and can you send those predictions? Third, how many versions of the model did you try before choosing this one? I would like to check the results against our own records.',
          review: 'The professor looks for polite, specific questions that ask for a baseline, unseen-data results and the number of tries, in plain words.',
          after: 'Polite and exact. A vendor with a good model will answer in a day.',
        },
      },
      {
        note: {
          prompt: 'List the six audit questions from memory, or as many as you can, in your own words.',
          example: 'Baseline, unseen data, how many versions, calibration, enough cases, and can I see the predictions.',
        },
      },
      { pause: 'Any questions? Unit 4 is yours: one real project you plan, build, test and show.' },
    ],
    recap: [
      'Judge a claimed accuracy against the always-say-the-common-thing baseline, not against zero.',
      'Ask whether the model was tested on data it never saw, and how many versions were tried.',
      'More tries make a lucky winner likely: ten tries at 5% give about a 40% chance of one.',
      'Ask politely for the baseline, hold-out predictions and the number of tries; handle player data with consent.',
    ],
    words: [
      { term: 'base rate trap', means: 'a model looking strong because it names the outcome that is common anyway' },
      { term: 'baseline accuracy', means: 'the score of always predicting the most common outcome' },
      { term: 'hold-out predictions', means: 'forecasts on data the model never saw, for checking its claims' },
      { term: 'audit', means: 'a systematic check of whether a claim about a model holds' },
      { term: 'consent', means: 'a player’s agreement to how data about him is collected and used' },
    ],
    homework: {
      deed: 'Audit a real published prediction claim and draft the email',
      how: '1. Find a real claim about a sports prediction: a site that says a model is “70% accurate,” a pundit’s season record or a rating system’s write-up. 2. Write down the claim and where it appears. 3. Answer the six audit questions as far as the page lets you, marking each “unknown” where it says nothing. 4. Compute the baseline if you can (for example, always pick the home team). 5. Draft a five-sentence email asking for what is missing. You do not have to send it. 6. Keep the page and your notes together.',
      link: 'https://en.wikipedia.org/wiki/Base_rate_fallacy',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'sa301-13',
    title: 'Project, step 1: plan a next-season win predictor',
    minutes: 13,
    goals: [
      'State a project question a spreadsheet can answer',
      'Split four seasons into train, tune and test, and name the baselines',
      'Write a success rule before you look at any results',
    ],
    steps: [
      {
        say: 'This unit is one project, yours to keep: predict next season’s wins for every team in a league you follow, and test it honestly. Today we plan it.',
        board: {
          title: 'The Project',
          lines: [
            'Predict each team’s next-season win % from this season',
            'Build it in a spreadsheet, four sittings',
            'Test it on seasons it never saw',
            'Finish with a one-page report you can show',
          ],
        },
      },
      { say: 'Pick a league you actually watch, with at least 20 teams, such as the NBA, MLB, NFL or NHL. You will care more, and you will notice mistakes sooner.' },
      { say: 'Get four consecutive seasons in which every team played a full schedule. Skip seasons that were shortened, such as 2020 in most leagues.' },
      {
        say: 'Use win percentage, not wins, so a different season length does not matter. The data lives on the league’s own site or on Sports-Reference.',
        board: {
          title: 'The data, per team and season',
          lines: [
            'Wins and losses (ties count half)',
            'Points scored, points allowed, games played',
            'Win % = wins ÷ games',
            'Diff per game = (scored − allowed) ÷ games',
          ],
        },
      },
      {
        say: 'Four seasons make three pairs: a season and the one after it. We use the pairs for three different jobs, and never mix them up.',
        board: {
          title: 'Three pairs, three jobs',
          lines: [
            'Train: seasons 1 → 2. Fit the line here.',
            'Tune: seasons 2 → 3. Try improvements here.',
            'Test: seasons 3 → 4. Look once, at the end.',
            'The test pair stays locked until step 3',
          ],
        },
      },
      { say: 'The model is one line: next win % equals an intercept plus a slope times this season’s diff per game. You know how to fit that from lesson 5.' },
      { say: 'Why margin and not wins? Points scored and allowed carry less luck than close-game results, so they usually say more about a team’s real strength.' },
      {
        say: 'A model needs rivals. Without them, a good-looking error means nothing. Two baselines, both easy to build.',
        board: {
          title: 'Two baselines',
          lines: [
            'Persistence: next win % = this season’s win %',
            'Average: next win % = 0.500 for everyone',
            'Score with mean absolute error (MAE)',
            'The model must beat both',
          ],
        },
      },
      {
        check: {
          ask: 'Why do we also test against “everyone gets 0.500”?',
          replies: ['It is easy to beat', 'Teams regress toward average, so it can be hard to beat', 'It is the only baseline allowed', 'It makes the model look good'],
          right: 1,
          why: 'Team strength fades from year to year, so the plain average is a stronger rival than it looks. Always test against the tough simple baselines, not just the easy one.',
        },
      },
      { say: 'Now write the success rule before you see a single result. For example: the model’s test error must be at least 10 percent below the better baseline.' },
      {
        check: {
          ask: 'When do you decide what counts as success?',
          replies: ['After seeing the test results', 'Before looking at any results', 'Only if the model fails', 'Whenever the model looks best'],
          right: 1,
          why: 'If you pick the bar after seeing the scores, you will pick one the model clears. Writing it first keeps the test honest.',
        },
      },
      { say: 'Plan for the usual snags: a team that moves and renames, a tie that is not a win or loss, a table that pastes as text. Note each to check it.' },
      {
        say: 'Your plan fits on one page. This is the shape.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Question, league and four seasons',
            'Columns and where they come from',
            'Train / tune / test, and the two baselines',
            'Success rule, in numbers, written now',
            'Snags to watch for, and the time each step needs',
          ],
        },
      },
      {
        lab: {
          title: 'Spot the flaw in the plan',
          at: 2,
          intro: 'Come to the stats board. Hana has pinned three student plans up. Each has one thing wrong.',
          steps: [
            {
              do: 'Read plan one',
              ask: 'Plan one: “I will predict a team’s wins this season from its points scored and allowed this season.” What is wrong?',
              replies: ['Nothing', 'It predicts the season from the season itself, which is not a forecast', 'It uses too few teams'],
              right: 1,
              why: 'Points scored and allowed this season almost decide wins this season, so it is explaining, not predicting. A forecast uses only what is known before the season starts.',
            },
            {
              do: 'Read plan two',
              ask: 'Plan two: “I will fit the line on all four seasons and test it on the same four.” What is wrong?',
              replies: ['It is tested on data it was fit on', 'It uses win percentage', 'It has no baseline'],
              right: 0,
              why: 'A model always looks good on the data it was built from. The test pair must be one the fit never touched.',
            },
            {
              do: 'Read plan three',
              ask: 'Plan three: “I will decide how much better counts as success once I see the numbers.” What is wrong?',
              replies: ['The bar will be set to fit the result', 'It needs more teams', 'Success is not measurable'],
              right: 0,
              why: 'A bar chosen after the result is chosen to be cleared. State it first, in numbers.',
            },
            {
              do: 'Make the fixed plan',
              see: 'Hana rewrites it: fit on seasons 1 to 2, tune on 2 to 3, test once on 3 to 4, two baselines, and a bar of 10 percent below the better baseline, written down first.',
            },
          ],
          record: 'In your own words: what are the three jobs of your three pairs of seasons, and why must they stay apart?',
          after: 'Most bad models are not bad math. They are bad plans. You just caught three.',
        },
      },
      { say: 'Two small ones to practice the pieces. Then you write your own question.' },
      {
        solve: {
          title: 'Score the average baseline',
          prompt: 'Four teams’ next-season win percentages are 0.55, 0.50, 0.50 and 0.40. The “everyone gets 0.500” baseline predicts 0.500 for each. What is its mean absolute error? Four decimals.',
          answer: 0.0375,
          tolerance: 0.001,
          hints: [
            'The misses, ignoring direction, are 0.05, 0.00, 0.00 and 0.10.',
            'They add to 0.15. Divide by 4.',
          ],
          solution: 'Misses: |0.55 − 0.50| = 0.05, 0, 0, |0.40 − 0.50| = 0.10. The sum is 0.15 and 0.15 ÷ 4 = 0.0375.',
        },
      },
      {
        solve: {
          title: 'The bar to clear',
          prompt: 'Your better baseline has a test MAE of 0.075. Your success rule says the model must be 10% lower. What MAE must it beat? Four decimals.',
          answer: 0.0675,
          tolerance: 0.0005,
          hints: [
            'Ten percent of 0.075 is 0.0075.',
            'Subtract: 0.075 − 0.0075.',
          ],
          solution: '10% of 0.075 is 0.0075. 0.075 − 0.0075 = 0.0675. The model’s test MAE must be below 0.0675.',
        },
      },
      {
        code: {
          title: 'Write the question and the bar',
          kind: 'write',
          prompt: 'Write your project’s question and your success rule in three to five sentences: the league, the seasons, what you predict from what, and the number your model must beat.',
          starter: 'I want to predict wins.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names a baseline', uses: 'baseline|last season|persistence', flags: 'i' },
            { name: 'Gives a number for success', uses: '\\d', flags: '' },
            { name: 'Says it is decided before testing', uses: 'before', flags: 'i' },
          ],
          hints: [
            'Say what you predict and from what: next season’s win percentage from this season’s point margin.',
            'Name the baseline and a number such as “at least 10 percent lower error,” and say you set it before testing.',
          ],
          solution: 'I will predict each NBA team’s next-season win percentage from its point margin per game this season, using four full seasons. I will fit the line on the first pair of seasons and tune on the second. The model must beat the last-season baseline on the third pair by at least 10 percent in mean absolute error. I am writing this bar before I look at any test results.',
          review: 'The professor looks for a clear question, the seasons, a named baseline, a number for success and a statement that the bar was set before testing.',
          after: 'That paragraph is the spine of the whole project.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the biggest way this project could fool you, and the rule in your plan that protects you from it.',
          example: 'I could test on data the model already saw and think it works. The rule is that the test pair stays locked until the last step.',
        },
      },
      { pause: 'Any questions? Your homework is the plan. Next time we build it.' },
    ],
    recap: [
      'The question: predict next season’s win % from this season’s margin, in a league you follow.',
      'Four full seasons make three pairs: train to fit, tune to try ideas, test to look at once.',
      'Test against two baselines, persistence and the 0.500 average, and write the success bar first.',
      'Plan for snags like name changes and ties, and put the whole plan on one page.',
    ],
    words: [
      { term: 'forecast', means: 'a prediction that uses only information known before the event' },
      { term: 'persistence baseline', means: 'predicting that next season equals this season' },
      { term: 'train / tune / test', means: 'fit on one part, try ideas on a second and judge once on a third' },
      { term: 'success rule', means: 'the bar the model must clear, written before any results are seen' },
    ],
    homework: {
      deed: 'Write the one-page plan for your win predictor',
      how: '1. Choose your league and four consecutive full seasons (skip shortened ones). 2. List the columns you will collect for each team and season and where they come from. 3. Name the three pairs and their jobs. 4. Write the two baselines. 5. Write your success rule in numbers, before any results. 6. List three snags to watch for (a renamed team, ties, a paste that turns numbers into text) and give each step of the project a time. Keep the page; you will need it in every lesson that follows.',
      link: 'https://www.basketball-reference.com/leagues/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'sa301-14',
    title: 'Project, step 2: build the sheet and fit the model',
    minutes: 14,
    goals: [
      'Lay out raw, clean, train, tune and test tabs',
      'Build next-season pairs with a lookup and check them',
      'Fit the line on the train tab only and compute baseline errors',
    ],
    steps: [
      {
        say: 'Today you build. Slow, careful building is what makes the result trustworthy later. We set up the sheet first, then fit.',
        board: {
          title: 'Build It in Tabs',
          lines: [
            'Raw: the data as you got it. Never touch.',
            'Clean: one row per team and season',
            'Train, Tune, Test: one tab per pair of seasons',
            'Test stays locked and unread until step 3',
          ],
        },
      },
      { say: 'Copy the raw data into the Raw tab and then leave it alone. Every fix goes in Clean. If you break something, you can always copy Raw again.' },
      {
        say: 'In Clean, give each row a team key, a season and the computed columns. Use formulas, not typed numbers, so a fix flows through.',
        board: {
          title: 'The Clean tab',
          lines: [
            'Key = team name (same spelling every season)',
            'Win % = (wins + 0.5 × ties) ÷ games',
            'Diff per game = (scored − allowed) ÷ games',
            'Checks: no blanks, no text where numbers go',
          ],
        },
      },
      { say: 'Pasted numbers sometimes arrive as text, left-aligned and ignored by AVERAGE. Check the column’s format; =ISNUMBER catches the culprits.' },
      {
        say: 'Next, bring each team’s next-season win percentage onto its row with a lookup: VLOOKUP, XLOOKUP or INDEX with MATCH, on team key and season plus one.',
        board: {
          title: 'The pair rows',
          lines: [
            'Row: team, win % now, diff per game now',
            'Look up the same team’s win % next season',
            'Train tab = pairs from seasons 1 → 2',
            'Count rows: should equal the number of teams',
          ],
        },
      },
      {
        check: {
          ask: 'You expect 30 teams in the Train tab. Twenty-nine rows show numbers and one row shows an error. What is the likeliest cause?',
          replies: ['The formula is correct', 'One team’s name changed between seasons, so the lookup found nothing', 'A season was too short', 'The slope is negative'],
          right: 1,
          why: 'A lookup returns an error when the key is missing next season. A renamed or relocated team is the usual culprit. Fix the key in Clean, not the data in Raw.',
        },
      },
      {
        say: 'Now fit, on the Train tab only. =SLOPE(next win %, diff) and =INTERCEPT with the same ranges. Next win % goes first, the diff second.',
        board: {
          title: 'The fit (invented numbers)',
          lines: [
            'Intercept = 0.500, slope = 0.021',
            'next win % = 0.500 + 0.021 × diff per game',
            'A +4.5 team: 0.500 + 0.094 = 0.595',
            'About 49 wins in 82 games',
          ],
        },
      },
      { say: 'Add a Predicted column with that formula, pointing at the slope and intercept cells, never typed values.' },
      { say: 'Then add an Error column: the absolute value of actual minus predicted, with =ABS. Its average is the model’s MAE.' },
      {
        say: 'Add the baselines: persistence is this season’s win percentage and the average is 0.500. Each gets its own absolute error column.',
        board: {
          title: 'Four columns on each pair tab',
          lines: [
            'Model prediction and its |error|',
            'Persistence prediction and its |error|',
            'Average (0.500) prediction and its |error|',
            'MAE of each = AVERAGE of its error column',
          ],
        },
      },
      {
        check: {
          ask: 'Why must the slope and intercept be fitted on the Train tab and not on all three pairs?',
          replies: ['The sheet is faster', 'Otherwise the later pairs have already influenced the line, and they cannot test it', 'The slope would be negative', 'There is no difference'],
          right: 1,
          why: 'A line fitted on the tune or test pair has seen those answers, so its error there flatters it. Fit on Train, then use the same line, unchanged, to score the others.',
        },
      },
      { say: 'Chart the Train tab as you did in lesson 5: diff on x, next win % on y. A line through a cloud is expected; a shapeless blob means a bug.' },
      { say: 'Habits of a careful builder: labelled cells for the slope and intercept, version history on in Sheets, and a notes tab for every choice you make.' },
      {
        lab: {
          title: 'Find the broken row',
          at: 0,
          intro: 'Come to the demonstration table. Hana has a Train tab on the screen with one row that will not behave.',
          steps: [
            {
              do: 'Scan the pair rows',
              see: 'Twenty-nine rows show numbers. The row for the New Orleans Hornets shows #N/A where next season’s win percentage should be.',
            },
            {
              do: 'Find the cause',
              ask: 'The same franchise appears in the next season as the New Orleans Pelicans. Why is there an error?',
              replies: ['The team lost too many games', 'The lookup key is a different name next season', 'The formula is typed wrong'],
              right: 1,
              why: 'The lookup matched on the name, and the name changed when the franchise moved. The team is the same; the key is not.',
            },
            {
              do: 'Fix it in Clean',
              see: 'Hana adds a Key column that says “New Orleans” for both names, rebuilds the lookup on it, and the row fills in.',
            },
            {
              do: 'Check the repair',
              ask: 'What is the best check that all rows are now present?',
              replies: ['Count the rows against the number of teams', 'Look at one row', 'Trust the formula'],
              right: 0,
              why: 'A count catches both an error left behind and a team that quietly dropped out. Do it every time you change the keys.',
            },
          ],
          record: 'In your own words: why do you fix the key in the Clean tab and leave the Raw tab alone?',
          after: 'Cleaning is most of the job. Doing it in the open, with checks, is what makes the result believable.',
        },
      },
      { say: 'Two small ones, with the numbers from the board. The line is next win % = 0.500 + 0.021 × diff.' },
      {
        solve: {
          title: 'One prediction',
          prompt: 'Using `next win % = 0.500 + 0.021 × diff`, what win percentage does the line predict for a team with a diff of +4.5 points per game? Three decimals.',
          answer: 0.595,
          tolerance: 0.002,
          hints: [
            'Multiply 0.021 by 4.5.',
            '0.021 × 4.5 = 0.0945. Add 0.500.',
          ],
          solution: '0.021 × 4.5 = 0.0945. 0.500 + 0.0945 = 0.5945, about 0.595.',
        },
      },
      {
        solve: {
          title: 'One error',
          prompt: 'That team actually won 51.2% of its games next season. What is the absolute error of the 0.595 prediction? Three decimals.',
          answer: 0.083,
          tolerance: 0.002,
          hints: [
            'Subtract 0.512 from 0.595, ignoring the sign.',
            '0.595 − 0.512.',
          ],
          solution: '|0.595 − 0.512| = 0.083. The model was off by 8.3 percentage points for this team.',
          after: 'One miss is just one miss. MAE is the average of all thirty.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three checks you will run on the sheet before you trust the fit.',
          example: 'Count the rows against the number of teams. Check no cells are text. Confirm the slope and intercept came from the Train tab only.',
        },
      },
      { pause: 'Any questions? Your homework is the build itself. Next, the honest test.' },
    ],
    recap: [
      'Keep Raw untouched, clean in a copy, and build each pair of seasons on its own tab.',
      'Use formulas, fix team keys in Clean, and count rows against the number of teams.',
      'Fit SLOPE and INTERCEPT on the Train tab only; score Tune and Test with the same line.',
      'Give each pair tab model, persistence and average columns, each with its absolute error and MAE.',
    ],
    words: [
      { term: 'lookup', means: 'a formula that finds a matching row in another table, like VLOOKUP or XLOOKUP' },
      { term: 'team key', means: 'one consistent label for a team across all seasons, used to match rows' },
      { term: 'absolute error', means: 'the size of a miss, ignoring direction' },
      { term: 'version history', means: 'a spreadsheet’s saved record of earlier versions, which you can restore' },
    ],
    homework: {
      deed: 'Build the sheet and fit the model on the Train tab',
      how: '1. Copy your four seasons of data into a Raw tab and leave it alone. 2. Build a Clean tab with a team key, win % and diff per game, using formulas. 3. Build Train, Tune and Test tabs with each team’s next-season win % looked up. Check the row counts. 4. On Train only, compute =SLOPE and =INTERCEPT and add predicted and absolute error columns, plus the two baselines. 5. Compute each MAE on Train. Do not open the Test tab’s errors. 6. Take a screenshot of your Train tab and write one line on what you had to fix.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'sa301-15',
    title: 'Project, step 3: test it honestly and improve it once',
    minutes: 14,
    goals: [
      'Score the model and baselines on the tune pair, then test once',
      'Try one improvement chosen on the tune pair, never on the test',
      'Explain the biggest misses and the limits of the result',
    ],
    steps: [
      {
        say: 'This is the lesson where honesty gets tested. You have a fitted line. Now we find out whether it is any good, in the right order.',
        board: {
          title: 'Test It Honestly',
          lines: [
            '1. Score model and baselines on the tune pair',
            '2. Try one improvement, judged on tune',
            '3. Run the test pair once, with no changes',
            '4. Report the result, good or bad',
          ],
        },
      },
      { say: 'Start with the tune pair. Use the line you fitted on Train, unchanged. Compute each MAE: the model, persistence and the 0.500 average.' },
      {
        say: 'Here are example numbers, invented but typical. The model beats the average and persistence, though not by a lot.',
        board: {
          title: 'Tune pair MAE (invented)',
          lines: [
            'Everyone 0.500: 0.083',
            'Persistence: 0.071',
            'Model (line from train): 0.064',
            'Model beats persistence by about 10%',
          ],
        },
      },
      { say: 'One improvement idea: blend the model with persistence. A team’s last record carries some real information the margin does not.' },
      {
        say: 'A blend takes a weight w. Prediction = w × model + (1 − w) × persistence. Try five weights on the tune pair and keep the best.',
        board: {
          title: 'Blend weights on tune (invented)',
          lines: [
            'w = 0.00 (persistence): 0.071',
            'w = 0.25: 0.066      w = 0.50: 0.062',
            'w = 0.75: 0.063      w = 1.00 (model): 0.064',
            'Choose w = 0.50',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you choose the blend weight on the tune pair and not on the test pair?',
          replies: ['The test pair is bigger', 'Choosing on test would make test error flatter you', 'The tune pair is newer', 'There is no reason'],
          right: 1,
          why: 'Whatever you tune on is no longer a fair test. Tune on tune, and keep the test pair as the one judge that never helped you choose.',
        },
      },
      { say: 'Now lock in the choice. Write down w = 0.50 and the line’s slope and intercept. From here, no more changes. Then run the test pair, once.' },
      {
        say: 'The test pair gives your honest answer. These numbers are invented, with the same shape as a real one.',
        board: {
          title: 'Test pair MAE (invented)',
          lines: [
            'Everyone 0.500: 0.082',
            'Persistence: 0.074',
            'Blend, w = 0.50: 0.066',
            'Skill vs persistence: 1 − 0.066 ÷ 0.074 = 10.8%',
          ],
        },
      },
      { say: 'Compare with the bar from lesson 13: at least 10 percent below the better baseline. 10.8 percent clears it, but only just.' },
      { say: 'Skill here means how much lower the model’s error is than the baseline’s. It is the number a hiring manager will ask for first.' },
      {
        say: 'Thirty teams is a small test. Add a second view: on how many teams was the blend closer than persistence? Say 19 of 30, or 63 percent.',
        board: {
          title: 'How sure can we be?',
          lines: [
            '30 teams: a few unlucky ones move the MAE',
            'Blend closer on 19 of 30 teams (63%)',
            'A coin flip gives 19 or more about 1 time in 10',
            'A hint of an edge, not proof',
          ],
        },
      },
      {
        check: {
          ask: 'The test result is 10.8% better than the baseline, and your bar was 10%. How do you report it?',
          replies: ['Proven: the model works', 'It cleared the bar by a small margin on 30 teams; modest, not proof', 'It failed', 'Rerun the test until it is larger'],
          right: 1,
          why: 'It passed, and you say so, plainly and with its size. Rerunning the test until it looks better is exactly the trap we have been avoiding.',
        },
      },
      { say: 'Look at the five biggest misses. A model fails where something unseen happened: a star traded, a coach fired, a long injury. Name it if you can.' },
      {
        lab: {
          title: 'Read the biggest misses',
          at: 2,
          intro: 'Come to the stats board. Hana has listed the five teams the blend missed by the most on the test pair, with a note beside each.',
          steps: [
            {
              do: 'Read the list',
              see: 'Five teams missed by 0.15 or more. Beside one, Hana wrote “lost two starters in the off-season.” Beside another, “new coach, new system.”',
            },
            {
              do: 'Spot what the model cannot know',
              ask: 'Which of these could the model never have seen?',
              replies: ['This season’s win percentage', 'A star leaving in the off-season', 'The team’s point margin'],
              right: 1,
              why: 'The model sees only last season’s results. An off-season trade is new information. It is a limit to state, not a mistake to repair.',
            },
            {
              do: 'Decide what to do about it',
              ask: 'A student wants to add a column for “star left” and re-run the test. What is the honest way?',
              replies: ['Add it and re-run the test', 'Note it as a limit; if testing the idea, use a new test pair', 'Delete those teams'],
              right: 1,
              why: 'The test pair is spent. The idea is good, but it needs fresh seasons to be judged. For now it goes in the report as a limit.',
            },
            {
              do: 'Write the limit down',
              see: 'Hana writes in the notes tab: “Misses cluster where rosters changed. This model cannot see trades or injuries, which is why a team can leave its forecast.”',
            },
          ],
          record: 'In your own words: why is a big miss a limit to report and not a reason to change the test?',
          after: 'The biggest misses are your best chapter: they show what you know about the model’s edges.',
        },
      },
      { say: 'Two on your own, with the numbers from the board.' },
      {
        solve: {
          title: 'One blended prediction',
          prompt: 'For one team the model predicts 0.600 and persistence predicts 0.560. With a blend weight of 0.50, what is the blended prediction? Three decimals.',
          answer: 0.58,
          tolerance: 0.002,
          hints: [
            'Blend = w × model + (1 − w) × persistence.',
            '0.5 × 0.600 = 0.300 and 0.5 × 0.560 = 0.280.',
          ],
          solution: '0.5 × 0.600 + 0.5 × 0.560 = 0.300 + 0.280 = 0.580.',
        },
      },
      {
        solve: {
          title: 'How much better?',
          prompt: 'The blend’s test MAE is 0.066 and persistence’s is 0.074. The skill is 1 − model ÷ baseline. Give it as a percent, one decimal.',
          answer: 10.8,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Divide 0.066 by 0.074.',
            '0.066 ÷ 0.074 = 0.892. Subtract from 1.',
          ],
          solution: '0.066 ÷ 0.074 = 0.892. 1 − 0.892 = 0.108, so the blend is 10.8% better.',
          after: 'Say it as 10.8 percent on 30 teams, not “it works.”',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you run the test pair only once, and what you do if the model fails the bar.',
          look: ['once', 'tune', 'bar', 'honest', 'report', 'fail'],
          model: 'The test pair is the one fair judge, so I use it only once, after all my choices are made on the tune pair. If the model fails the bar, I report that: a failed model is a real result, and rerunning or moving the bar would make the whole test meaningless.',
        },
      },
      { pause: 'Any questions? Next you finish the project and learn how to show it.' },
    ],
    recap: [
      'Score the model and both baselines on the tune pair with the line fitted on Train.',
      'Choose any improvement, such as a blend weight, on the tune pair only, then lock it in.',
      'Run the test pair once and report the result against your bar, with its size and its limits.',
      'Treat the biggest misses as limits to report, not reasons to change the test.',
    ],
    words: [
      { term: 'blend', means: 'a prediction that mixes two models with a weight' },
      { term: 'skill', means: 'how much lower a model’s error is than its baseline’s, as a percent' },
      { term: 'hold-out pair', means: 'the seasons kept locked until the final test' },
      { term: 'limit', means: 'something the model cannot see, stated honestly in the report' },
    ],
    homework: {
      deed: 'Tune once, test once and write down the five biggest misses',
      how: '1. On the Tune tab, compute MAE for the model, persistence and the 0.500 average using your Train line, unchanged. 2. Try blend weights of 0, 0.25, 0.5, 0.75 and 1 on Tune and pick the best. Write the choice in your notes tab. 3. Open the Test tab and run all three predictions once with that weight. 4. Compare the best baseline with your bar from lesson 13 and note pass or fail, and on how many teams the blend was closer. 5. List the five biggest misses and look up a likely reason for each. 6. Write three honest sentences on what the result does and does not show.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'sa301-16',
    title: 'Project, step 4: finish it, show it, say it',
    minutes: 13,
    goals: [
      'Put the project on one page with a chart and an honest limits line',
      'Write a truthful résumé bullet and say the project in sixty seconds',
      'Choose what to learn next to build on it',
    ],
    steps: [
      {
        say: 'You have a result. A result nobody can read is a private result. Today you make it a page, a line for a résumé and a minute of speech.',
        board: {
          title: 'Show It',
          lines: [
            'A one-page report',
            'One honest chart',
            'A résumé bullet with a real number',
            'Sixty seconds, out loud',
          ],
        },
      },
      {
        say: 'One page, in this order. Each part is two or three lines, and a stranger should understand the whole page in two minutes.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and league, seasons used',
            'Method in two lines, baselines named',
            'Result table: error and skill vs baseline',
            'One chart, the biggest misses, the limits',
          ],
        },
      },
      { say: 'The best single chart is predicted against actual win percentage for the test pair: one dot per team, with the line where prediction equals reality.' },
      { say: 'Label both axes, give the chart a plain title and say how many teams. Dots close to the line are good predictions. Far dots are your biggest misses.' },
      {
        say: 'Write the limits in plain words: the model sees only last season’s results, 30 teams is a small test and rosters change. Limits build trust.',
      },
      {
        check: {
          ask: 'Which sentence belongs in the limits line?',
          replies: ['This model predicts the future', 'The model cannot see trades or injuries, and 30 teams is a small test', 'Experts will like this model', 'The model is better than any pro system'],
          right: 1,
          why: 'It names real limits in plain words. The other lines claim more than a 30-team test can support, and a reader who sees that stops trusting the page.',
        },
      },
      {
        say: 'Now the résumé line. One sentence: what you built, with what, how you tested it and a number. Use your real number, never a rounded-up one.',
        board: {
          title: 'The résumé bullet',
          lines: [
            'Built a next-season win predictor for 30 NBA teams',
            'in Google Sheets; tested on a held-out season;',
            'cut error 10.8% vs a last-season baseline',
            'Tool + test + number. No adjectives.',
          ],
        },
      },
      {
        check: {
          ask: 'Your test result is 10.8% better than the baseline. Which bullet is honest?',
          replies: ['Built a model that beats the pros', 'Built a win predictor and tested it on held-out seasons, 10.8% below a baseline error', 'Built an AI that predicts every game', 'Improved prediction accuracy by 50%'],
          right: 1,
          why: 'It says what you built, how you tested it and your real number. The others invent a claim your test cannot back up, and an interviewer will ask about it.',
        },
      },
      { say: 'Before you share anything, read the page as a stranger would. Would they know the league, the seasons and what “better” means? Fix what is unclear.' },
      { say: 'Where does it live? Share the Sheet as view-only and export the one page as a PDF. Put both in a folder or a portfolio page. Cite your data source.' },
      { say: 'Mind the data’s terms: link to the league’s site rather than reposting its tables, and share your formulas and results. That part is yours.' },
      {
        say: 'In an interview you get a minute. A simple shape works: the question, what you did, the result and one limit. Practice it aloud twice.',
        board: {
          title: 'The sixty-second version',
          lines: [
            'Question: does last year’s margin predict next year?',
            'Method: four seasons, fit, tune, test',
            'Result: about 11% lower error than last year’s record',
            'Limit: no trades or injuries; 30 teams is small',
          ],
        },
      },
      {
        lab: {
          title: 'Say it in sixty seconds',
          at: 1,
          intro: 'Come to the broadcast desk. The producer has a stopwatch and a headset for you to practice with.',
          steps: [
            {
              do: 'Hear a first try',
              see: 'A student rambles about spreadsheet formulas for a minute and never gets to the result. The stopwatch runs out.',
            },
            {
              do: 'Pick the better opening',
              ask: 'Which opening is better?',
              replies: ['“I used SLOPE and INTERCEPT and a VLOOKUP…”', '“I wanted to see if last year’s margin predicts next year’s record.”', '“So, um, I made a spreadsheet.”'],
              right: 1,
              why: 'Lead with the question a listener cares about. The tools come in only as far as they help someone understand the result.',
            },
            {
              do: 'Place the limit',
              ask: 'Where does the limit go in a sixty-second answer?',
              replies: ['Skipped', 'At the end, said plainly in one sentence', 'First, before anything else'],
              right: 1,
              why: 'After the result, one sentence on what it cannot do. It shows honesty and judgment, which listeners remember.',
            },
            {
              do: 'Time it',
              see: 'The student tries again: question, method, result, limit. The producer shows 55 seconds on the stopwatch and nods.',
            },
          ],
          record: 'In your own words: the four parts of your sixty-second answer, in order.',
          after: 'Said well in one minute, a small honest project beats a vague big one.',
        },
      },
      { say: 'What next? This opens the door to the next class, SA 302, on tracking data, and to a tool built for this work, such as Python, R or SQL.' },
      { say: 'Next time, change one thing at a time: add a second season of history, or a different league. Every step you can test is a real step.' },
      {
        solve: {
          title: 'Your headline number',
          prompt: 'Your model’s test MAE is 0.058 and the baseline’s is 0.066. By what percent is the error lower? Use 1 − model ÷ baseline, one decimal.',
          answer: 12.1,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Divide 0.058 by 0.066.',
            '0.058 ÷ 0.066 = 0.879. Subtract from 1.',
          ],
          solution: '0.058 ÷ 0.066 = 0.879. 1 − 0.879 = 0.121, so the error is 12.1% lower.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project: what you built, the tool, how you tested it and a number. One or two sentences, no hype words.',
          starter: 'Did a sports project.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Includes a number', uses: '\\d', flags: '' },
            { name: 'Mentions a baseline or held-out test', uses: 'baseline|held-?out|test', flags: 'i' },
            { name: 'No hype words', lacks: 'expert|world-class|revolutionary|perfect|beats the pros', flags: 'i' },
          ],
          hints: [
            'Start with a verb: “Built a next-season win predictor…” and name the tool, such as Google Sheets.',
            'End with the test and the number: “…tested on a held-out season, 12% lower error than a last-season baseline.”',
          ],
          solution: 'Built a next-season win predictor for 30 basketball teams in Google Sheets, tested it on a held-out season and cut average error 12 percent against a last-season baseline.',
          review: 'The professor looks for a strong verb, the tool, how it was tested, a real number and no hype.',
          after: 'Put your own real number in, and be ready to explain every word of that line.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what you learned from this project that you could not have learned from the lessons alone.',
          example: 'I learned that cleaning the data takes longer than the model, and that keeping the test pair locked is what makes the result believable.',
        },
      },
      { pause: 'Any questions? That is the project. Finish the page, share it with one person and be ready to say it aloud.' },
    ],
    recap: [
      'A one-page report: question, method, result against baselines, one chart, and honest limits.',
      'A résumé bullet names what you built, the tool, how you tested it and your real number, with no hype.',
      'In sixty seconds say the question, the method, the result and one limit, in that order.',
      'Cite your data, share formulas and results, and take the next step one testable change at a time.',
    ],
    words: [
      { term: 'predicted vs actual chart', means: 'a plot with one dot per team and a line where prediction equals reality' },
      { term: 'limits line', means: 'a plain statement of what the model cannot do' },
      { term: 'portfolio', means: 'a shareable collection of your work for employers' },
      { term: 'view-only link', means: 'a sharing setting that lets people read a sheet without changing it' },
    ],
    homework: {
      deed: 'Finish the report, write the bullet and say it aloud twice',
      how: '1. Make a one-page report (a Google Doc is fine): question, method, a result table with MAE and skill against both baselines, one predicted-versus-actual chart, the five biggest misses and a limits line. 2. Cite your data source. 3. Share the Sheet as view-only and export the page as a PDF. 4. Write your résumé bullet with your real numbers. 5. Record yourself on a phone saying the sixty-second version twice and keep the better take. 6. Send the PDF to one person who follows the sport and ask what confused them.',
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
  {
    ask: 'Ten teams are fitted with a line. Refitting without one odd team moves the slope from 2.59 to 2.62 but R² from 0.972 to 0.997. What does that tell you?',
    replies: ['The slope is unreliable, so ignore it', 'The odd team improved the fit', 'Mostly the odd team spoils R²; the slope barely moves', 'The odd team must always be deleted'],
    right: 2,
    why: 'One far dot can spoil R² while hardly touching the slope. The right move is to investigate why that team missed, and to report the fit with and without it.',
  },
  {
    ask: 'The residuals of a straight-line fit run positive in the middle and negative at both ends, an arch. What does that say?',
    replies: ['A straight line is the wrong shape for these data', 'The fit is perfect', 'There are too many teams', 'The slope is exactly zero'],
    right: 0,
    why: 'A healthy residual plot is shapeless. An arch means the relationship bends and the line misses it systematically, so try another form or a narrower range.',
  },
  {
    ask: 'Going for it converts 40% of the time: win chance 70% if it works, 30% if not. Punting leaves a win chance of 48%. Which is better?',
    replies: ['Go for it, by 2.0 points', 'Punt, by 2.0 points', 'Go for it, by 22 points', 'They tie'],
    right: 1,
    why: 'Going for it: 0.40 × 70 + 0.60 × 30 = 28 + 18 = 46. The punt’s 48 is higher by 2.0 points of win probability.',
  },
  {
    ask: 'A steal gains 0.20 runs if it works and loses 0.45 runs if the runner is caught. The runner succeeds 80% of the time. What is the expected result per attempt?',
    replies: ['−0.29 runs: not worth it', '+0.16 runs, ignoring the failures', '0.00 runs: break-even', '+0.07 runs: worth trying'],
    right: 3,
    why: '0.80 × 0.20 = +0.16 and 0.20 × (−0.45) = −0.09. The sum is +0.07 runs. The break-even rate is about 69%, so 80% is above it.',
  },
  {
    ask: 'Two teams rated 1530 and 1470 play. After the game the winner is rated 1538. What is the loser’s new Elo rating?',
    replies: ['1470', '1444', '1462', '1486'],
    right: 2,
    why: 'Elo is zero-sum. The pair added up to 3000 before, so it adds up to 3000 after: 3000 − 1538 = 1462.',
  },
  {
    ask: 'Home teams win 65% of games in a league. What is the Brier score of always forecasting 0.65, the fair baseline?',
    replies: ['0.23', '0.35', '0.42', '0.65'],
    right: 0,
    why: 'For a constant forecast p the score is p × (1 − p) = 0.65 × 0.35 = 0.2275, about 0.23. A model must beat this, not the 0.25 of always saying 50%.',
  },
  {
    ask: 'Your player rating’s order changes when you change the weights. What should the note to the general manager do?',
    replies: ['Quietly use the weights that put your favorite first', 'Report only the first ranking', 'Drop the weights and trust your gut', 'Show both rankings, name who stays on top and who moves'],
    right: 3,
    why: 'Weights are a judgment, so the reader should see how much the answer depends on them. Names that stay near the top under both sets are the robust ones.',
  },
  {
    ask: 'Of 100 prospects, 80 will never make it. A vendor’s model is right on 84 of the 100. How does it compare with the baseline?',
    replies: ['84 points better', '4 points better than always saying “will not make it”', 'It is excellent: 84%', 'It is worse than the baseline'],
    right: 1,
    why: 'Always saying no is right 80 times in 100. The model’s real edge is 84 − 80 = 4 points, far less than the headline suggests.',
  },
  {
    ask: 'You total a whole league’s points scored and its points allowed, and the two totals differ. What does that most likely mean?',
    replies: ['Nothing; teams score different amounts', 'The league has too many teams', 'A game is missing, listed twice or mistyped', 'The scores use different units'],
    right: 2,
    why: 'Every point scored is a point allowed by someone else, so the totals must match. A gap points to a data error to find before you rate anyone.',
  },
  {
    ask: 'After seeing the test-pair error, you change the blend weight and test again. What is wrong with this?',
    replies: ['The test error is no longer honest because it was used to choose', 'Nothing; more tests are better', 'The test pair is too large', 'The model needs more variables'],
    right: 0,
    why: 'Once the test result has guided a choice, it is part of the tuning. The honest judge is a pair that never influenced you, so choose on the tune pair and test once.',
  },
];
