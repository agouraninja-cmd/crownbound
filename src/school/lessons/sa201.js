// SA 201 — Intro to Sports Analytics. Professor Gina Mirabelli, the Press Box, in
// the Clubhouse at Laurelcrest. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'sa201-1',
    title: 'Box scores to metrics: rates and efficiency',
    minutes: 13,
    goals: [
      'Turn a box score into per-minute rates',
      'Measure shooting efficiency with eFG%, true shooting and on-base percentage',
      'Put teams on equal footing by counting per possession, not per game',
    ],
    steps: [
      {
        say: 'Welcome to the Press Box. I called games on the radio for ten years, and the numbers taught me this first: a box score is a pile of counts.',
        board: {
          title: 'Box Scores to Metrics',
          lines: [
            'A box score is counts: points, shots, minutes',
            'Counts reward playing time',
            'A rate = count ÷ opportunity',
            'Efficiency = what you got per shot or per trip',
          ],
        },
      },
      { say: 'Counts are honest but unfair. A starter who plays forty minutes will beat a reserve who plays ten, even if the reserve is better minute for minute.' },
      {
        say: 'The fix is a rate: divide by the opportunity, then scale to a number people can picture. Basketball analysts often use 36 minutes. Copy this.',
        board: {
          title: 'Per-36-minute rate',
          lines: [
            'Per 36 = stat ÷ minutes × 36',
            'Player A: 20 points in 40 minutes',
            '20 ÷ 40 × 36 = 18.0 points per 36',
            'Player B: 12 points in 20 minutes',
            '12 ÷ 20 × 36 = 21.6 points per 36',
          ],
        },
      },
      { say: 'B scored fewer points but scored faster. That is the first thing a rate shows you. It does not yet say B is better. We will get to why in lesson four.' },
      {
        check: {
          ask: 'A reserve scores 10 points in 25 minutes. What is that per 36 minutes?',
          replies: ['0.4 points', '14.4 points', '10.0 points', '36.0 points'],
          right: 1,
          why: '10 ÷ 25 = 0.4 points a minute. Multiply by 36 and you get 14.4. The 0.4 is the rate per minute; per 36 just rescales it.',
        },
      },
      {
        say: 'Now efficiency. Field goal percentage treats every make the same, but a three is worth more than a two. Effective field goal percentage fixes that.',
        board: {
          title: 'Effective FG% (eFG%)',
          lines: [
            'eFG% = (FG + 0.5 × 3P) ÷ FGA',
            '8 makes (3 of them threes) on 18 attempts',
            'FG% = 8 ÷ 18 = 44.4%',
            'eFG% = (8 + 1.5) ÷ 18 = 52.8%',
          ],
        },
      },
      { say: 'Why the 0.5? A made three is worth one and a half made twos. So each three gets an extra half a make. That is all eFG% does.' },
      {
        say: 'True shooting goes one step further and counts free throws too. It is points divided by the number of scoring chances, with each chance worth two.',
        board: {
          title: 'True shooting (TS%)',
          lines: [
            'TS% = PTS ÷ (2 × (FGA + 0.44 × FTA))',
            '24 points, 18 FGA, 6 FTA',
            '0.44 × 6 = 2.64, so 18 + 2.64 = 20.64',
            '2 × 20.64 = 41.28',
            '24 ÷ 41.28 = 58.1%',
          ],
        },
      },
      { say: 'The 0.44 is an estimate. Not every free throw uses up a possession: and-ones and technical fouls do not. Analysts settled on 0.44 as a good average.' },
      {
        check: {
          ask: 'A player makes 6 shots on 12 attempts, and 2 of the makes are threes. What is her eFG%?',
          replies: ['50.0%', '58.3%', '66.7%', '41.7%'],
          right: 1,
          why: '(6 + 0.5 × 2) ÷ 12 = 7 ÷ 12 = 58.3%. Plain FG% is 6 ÷ 12 = 50%, and the two threes lift it by 8 points.',
        },
      },
      {
        say: 'Baseball has the same idea. Batting average ignores walks, but a walk puts a runner on base. On-base percentage counts it.',
        board: {
          title: 'On-base percentage (OBP)',
          lines: [
            'OBP = (H + BB + HBP) ÷ (AB + BB + HBP + SF)',
            'AVG = H ÷ AB',
            '150 H, 60 BB, 5 HBP, 500 AB, 5 SF',
            'AVG = 150 ÷ 500 = .300',
            'OBP = 215 ÷ 570 = .377',
          ],
        },
      },
      { say: 'That stats board is why I went into this work. Hana has two guards up, and the raw numbers disagree with the efficient ones. Take a look.' },
      {
        lab: {
          title: 'Who really shot better?',
          at: 2,
          intro: 'Come over to the stats board. Hana has two guards on it. Our job is to decide who actually shot better.',
          steps: [
            {
              do: 'Read both lines',
              see: 'Reyes: 24 points, 8 of 18 from the field with 3 threes, 5 of 6 at the line. Okoro: 22 points, 9 of 17 with no threes, 4 of 8 at the line.',
            },
            {
              do: 'Compare field goal percentage',
              ask: 'By plain field goal percentage, who shot better?',
              replies: ['Reyes, 44.4%', 'Okoro, 52.9%', 'They tied'],
              right: 1,
              why: 'Reyes made 8 of 18, which is 44.4%. Okoro made 9 of 17, which is 52.9%. Plain FG% favors Okoro, but it ignores threes and free throws.',
            },
            {
              do: 'Switch to true shooting',
              see: 'Hana writes it out. Reyes: 24 ÷ (2 × (18 + 0.44 × 6)) = 24 ÷ 41.28 = 58.1%. Okoro: 22 ÷ (2 × (17 + 0.44 × 8)) = 22 ÷ 41.04 = 53.6%.',
            },
            {
              do: 'Decide',
              ask: 'By true shooting, who was more efficient?',
              replies: ['Reyes', 'Okoro'],
              right: 0,
              why: 'Reyes got more points from each scoring chance. Three threes and five free throws were worth real points that plain FG% never counted.',
            },
            {
              do: 'Check the source',
              see: 'Hana taps the board. "Before I trust a ratio, I check that the points add up from the makes." Reyes: 5 twos, 3 threes, 5 free throws is 10 + 9 + 5 = 24. It does.',
            },
          ],
          record: 'In your own words: why can the better field goal percentage belong to the worse shooter?',
          after: 'Two honest numbers, two different answers. The metric you choose is part of the argument.',
        },
      },
      {
        say: 'One more adjustment. Fast teams get more shots simply because there are more possessions. To compare teams fairly, count per possession.',
        board: {
          title: 'Possessions',
          lines: [
            'Poss ≈ FGA − OREB + TOV + 0.44 × FTA',
            '85 FGA, 10 OREB, 13 TOV, 22 FTA',
            '85 − 10 + 13 + 9.68 = 97.68 possessions',
            '108 points ÷ 97.68 × 100 = 110.6 per 100',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate the possessions',
          prompt: 'A team takes 80 shots, grabs 8 of its own misses, turns the ball over 12 times and shoots 25 free throws. Use `FGA − OREB + TOV + 0.44 × FTA`. How many possessions?',
          answer: 95,
          tolerance: 0.1,
          unit: 'possessions',
          hints: [
            'Start with 80 − 8 + 12. That is 84.',
            '0.44 × 25 = 11. Add it to 84.',
          ],
          solution: '80 − 8 + 12 = 84. 0.44 × 25 = 11. 84 + 11 = 95 possessions.',
          after: 'Ninety-five. If that team scored 114, it scored 120 points per 100 possessions. Now it can be compared with any other team.',
        },
      },
      {
        solve: {
          title: 'Points per 100 possessions',
          prompt: 'The team above scored 114 points in its 95 possessions. How many points did it score per 100 possessions?',
          answer: 120,
          tolerance: 0.1,
          unit: 'points per 100',
          hints: [
            'Points per possession is 114 ÷ 95.',
            '114 ÷ 95 = 1.2. Multiply by 100.',
          ],
          solution: '114 ÷ 95 = 1.2 points a possession. Times 100 is 120 points per 100 possessions.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a rate like per-36 is fairer than a raw count, and when a raw count is still useful.',
          look: ['minutes', 'opportunity', 'fair', 'rate', 'playing time', 'total'],
          model: 'A raw count rewards playing time, so a starter beats a reserve even if the reserve is better minute for minute. A rate divides by opportunity so players can be compared. Counts still matter for totals, like a season record or what a team actually scored.',
        },
      },
      { pause: 'Any questions so far? The formulas look fussy, but each one is just "what did you get, divided by what you had a chance to get."' },
      { say: 'Remember Hana\'s rule: always check where the number came from. A metric is only as good as the box score under it.' },
    ],
    recap: [
      'A rate is a count divided by opportunity, so players with different minutes can be compared fairly.',
      'eFG% and true shooting credit threes and free throws; plain FG% treats every make the same.',
      'OBP counts walks that batting average ignores.',
      'Per possession beats per game when teams play at different paces.',
    ],
    words: [
      { term: 'rate', means: 'a count divided by the opportunity to produce it, such as points per minute' },
      { term: 'per 36', means: 'a stat scaled to 36 minutes of play: stat ÷ minutes × 36' },
      { term: 'eFG%', means: 'effective field goal percentage: (FG + 0.5 × 3P) ÷ FGA, giving threes their extra value' },
      { term: 'true shooting (TS%)', means: 'points ÷ (2 × (FGA + 0.44 × FTA)): scoring efficiency counting free throws' },
      { term: 'OBP', means: 'on-base percentage: how often a batter reaches base, walks included' },
      { term: 'possession', means: 'one trip with the ball; estimated as FGA − OREB + TOV + 0.44 × FTA' },
    ],
    homework: {
      deed: 'Turn one real box score into rates and efficiency numbers',
      how: 'Open any box score from a game you watched (ESPN or the league site). Pick two players. For each, work out points per 36 (or per 90 for soccer, or OBP for baseball) and true shooting if it is basketball. Write two sentences on whether the rate and the raw count tell the same story. Check that the points add up from the makes.',
      link: 'https://www.basketball-reference.com/about/glossary.html',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'sa201-2',
    title: 'Spreadsheets and summary statistics',
    minutes: 13,
    goals: [
      'Lay out game data so a spreadsheet can use it',
      'Compute and read the mean, median and standard deviation',
      'Use a z-score to say how unusual a game was',
    ],
    steps: [
      {
        say: 'Last time we made rates by hand. A season has dozens of players and many games, so today a spreadsheet does the arithmetic and we do the thinking.',
        board: {
          title: 'Spreadsheets and Summary Statistics',
          lines: [
            'One row a game, one column a measurement',
            'Formulas start with =',
            'Center: mean and median',
            'Spread: standard deviation',
          ],
        },
      },
      { say: 'Layout first. A header row, one row per game, one value per cell. No merged cells, no blank rows. A messy layout is the top reason analyses break.' },
      {
        say: 'These are the formulas you will use all season. They work the same in Excel and Google Sheets. Copy them down.',
        board: {
          title: 'Spreadsheet formulas',
          lines: [
            '=AVERAGE(B2:B11)       the mean',
            '=MEDIAN(B2:B11)        the middle value',
            '=STDEV.S(B2:B11)       spread of a sample',
            '=COUNTIF(B2:B11,">100")   games over 100',
            '=B2/C2                 a rate in each row',
          ],
        },
      },
      {
        say: 'Here are ten games of points for one team. We will use them all lesson.',
        board: {
          title: 'Ten games of points',
          lines: [
            '98, 104, 87, 112, 101, 95, 120, 93, 99, 101',
            'Sum = 1,010, so the mean = 1,010 ÷ 10 = 101',
            'Sorted: 87 93 95 98 99 101 101 104 112 120',
            'Median = (99 + 101) ÷ 2 = 100',
          ],
        },
      },
      { say: 'The mean is the balance point. The median is the middle game. When they are close, the data is even. When they split, something is pulling the mean.' },
      {
        check: {
          ask: 'The 120 in that list was really a 150. What happens to the mean and the median?',
          replies: ['Both stay the same', 'Both rise by 3', 'The mean rises to 104; the median stays at 100', 'The median rises to 104; the mean stays at 101'],
          right: 2,
          why: 'The sum goes up by 30, so the mean goes up 3 to 104. The median is the middle of the sorted list, and the order did not change, so it stays at 100.',
        },
      },
      { say: 'That is why analysts report both. One monster game drags the mean and the median shrugs. Salary lists do the same: a few huge contracts drag the mean.' },
      {
        say: 'Spread tells you how much a typical game strays from the mean. Standard deviation is the standard measure. Here is the hand calculation, once.',
        board: {
          title: 'Standard deviation by hand',
          lines: [
            'Distance from 101: −3, 3, −14, 11, 0, −6, 19, −8, −2, 0',
            'Square each: 9, 9, 196, 121, 0, 36, 361, 64, 4, 0',
            'Add: 800. Divide by n − 1 = 9: 88.9',
            'Square root: 9.43 points',
          ],
        },
      },
      { say: 'Use STDEV.S when your games are a sample of a longer run, which is almost always. It divides by n minus one. STDEV.P is for a whole population.' },
      { say: 'A typical game for this team is 101, give or take about 9 points. For bell-shaped data, about two games in three land within one standard deviation.' },
      {
        say: 'To compare unlike things, convert a game to a z-score: how many standard deviations from the mean it sits.',
        board: {
          title: 'z-score',
          lines: [
            'z = (value − mean) ÷ SD',
            'A 120-point game: (120 − 101) ÷ 9.43 = 2.0',
            'About 2 SDs above average: rare, not impossible',
          ],
        },
      },
      {
        check: {
          ask: 'The team scores 125 in a game. Mean 101, SD 9.43. About what is that game\'s z-score?',
          replies: ['0.25', '2.5', '24', '9.4'],
          right: 1,
          why: '125 − 101 = 24 points above the mean. 24 ÷ 9.43 is about 2.5. A z-score is a distance measured in standard deviations, not in points.',
        },
      },
      { say: 'Let\'s watch these formulas work. Come to the demonstration table, where Hana has the same ten games open on a spreadsheet.' },
      {
        lab: {
          title: 'Ten games on a spreadsheet',
          at: 0,
          intro: 'Come to the demonstration table. Hana has the ten games typed into column B of a spreadsheet.',
          steps: [
            {
              do: 'Type =AVERAGE(B2:B11)',
              see: 'The cell shows 101. Hana types =MEDIAN(B2:B11) under it and gets 100.',
            },
            {
              do: 'Type =STDEV.S(B2:B11)',
              see: 'The cell shows 9.43, matching the hand calculation. Hana types =COUNTIF(B2:B11,">100") and gets 5: five of the ten games topped 100.',
            },
            {
              do: 'Change the 120 to a 150',
              ask: 'Before the sheet recalculates: what will the standard deviation do?',
              replies: ['Stay near 9.4', 'Jump to about 17.5', 'Drop below 9'],
              right: 1,
              why: 'The 150 sits 46 points above the new mean of 104, and its square is huge. The standard deviation jumps to 17.5. One outlier can nearly double the spread.',
            },
            {
              do: 'Read the new mean and median',
              see: 'The mean is now 104 and the median is still 100, exactly as predicted. Hana highlights the 150 and adds a note: "Check this one. Scoring error or real game?"',
            },
          ],
          record: 'In your own words: when would you report the median instead of the mean?',
          after: 'Always look at the outlier before you decide. Sometimes it is a typo. Sometimes it is the most important game of the year.',
        },
      },
      {
        solve: {
          title: 'Standard deviation of five games',
          prompt: 'A team scored 96, 100, 104, 108 and 112 in five games. The mean is 104. Find the sample standard deviation (divide by n − 1). Round to one decimal.',
          answer: 6.3,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'Distances from 104 are −8, −4, 0, 4 and 8. Square them: 64, 16, 0, 16, 64.',
            'The squares add to 160. Divide by 4 (that is n − 1) to get 40, then take the square root.',
          ],
          solution: 'Squared distances: 64 + 16 + 0 + 16 + 64 = 160. Divide by n − 1 = 4: 40. The square root of 40 is 6.32, which is 6.3 points.',
          after: 'Six and a third. A team that is steady scores close to its mean, and a streaky team has a bigger number.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do the mean and the standard deviation each tell you about a team\'s scoring?',
          example: 'The mean says what a typical game looks like. The standard deviation says how far games usually stray from that, so how steady the team is.',
        },
      },
      { pause: 'Any questions? Standard deviation takes a few tries to feel natural. The key is that it is a typical distance from the average.' },
      { say: 'Next time we will turn these numbers into pictures, because a chart can show a coach in two seconds what a table takes a minute to say.' },
    ],
    recap: [
      'Lay out data with a header row, one row a game and one value per cell, so formulas can read it.',
      'The mean is pulled by outliers; the median is not. Report both and look at the outlier.',
      'Standard deviation is a typical distance from the mean. Use STDEV.S for a sample.',
      'A z-score says how many standard deviations a value is from the mean.',
    ],
    words: [
      { term: 'mean', means: 'the average: the sum of the values divided by how many there are' },
      { term: 'median', means: 'the middle value when the list is sorted; half the games are above it' },
      { term: 'outlier', means: 'a value far from the rest, which can drag the mean' },
      { term: 'standard deviation', means: 'a typical distance of values from the mean; larger means less steady' },
      { term: 'sample', means: 'a set of games used to learn about a longer run, such as a season' },
      { term: 'z-score', means: 'how many standard deviations a value is from the mean: (value − mean) ÷ SD' },
    ],
    homework: {
      deed: 'Build a spreadsheet of a team\'s last 10 games and summarize it',
      how: 'Pick a team you follow. In Google Sheets, make a header row and enter the points scored in its last ten games. Use =AVERAGE, =MEDIAN and =STDEV.S. Find the game with the biggest z-score. Write one sentence on what the spread says about how steady the team is.',
      link: 'https://support.google.com/docs/answer/3093301',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'sa201-3',
    title: 'Charts that explain a game',
    minutes: 12,
    goals: [
      'Pick the right chart for the question being asked',
      'Spot a misleading axis and fix it',
      'Write a chart title that states the finding',
    ],
    steps: [
      {
        say: 'A chart is a sentence made of shapes. If you cannot say the sentence, the chart is not ready. So we start with the question, not the chart.',
        board: {
          title: 'Charts That Explain a Game',
          lines: [
            'Start with the question',
            'Pick the chart that answers it',
            'Keep the axis honest',
            'Title it with the finding',
          ],
        },
      },
      {
        say: 'Four questions cover most of what you will ask. Each has a natural chart. Copy the table.',
        board: {
          title: 'Question → chart',
          lines: [
            'How did it change over time?   line chart',
            'How do groups compare?          bar chart',
            'Are two numbers related?        scatter plot',
            'How are values spread?          histogram',
          ],
        },
      },
      { say: 'A line connects points because order matters: game one comes before game two. Use it for a trend, like points game by game with a five-game average.' },
      { say: 'A bar chart compares categories by length. Because we judge bars by length, a bar chart must start at zero. Cut the bottom off and the lengths lie.' },
      {
        check: {
          ask: 'You want to see whether a pitcher\'s fastball speed relates to his strikeout rate, for 30 pitchers. Which chart?',
          replies: ['A bar chart, one bar a pitcher', 'A line chart across the season', 'A scatter plot, speed against strikeouts', 'A pie chart of strikeouts'],
          right: 2,
          why: 'Two numbers per pitcher, and the question is whether they move together. A scatter plot puts one on each axis and each pitcher is a dot. A pattern of dots shows the relationship.',
        },
      },
      { say: 'A shot chart is a scatter plot too. The axes are spots on the court, each dot is a shot, and color says made or missed. It maps where a team scores.' },
      { say: 'A histogram sorts values into ranges and counts each one. Ten games of points in 5-point ranges show whether scoring clusters or sprawls.' },
      {
        say: 'Here is the checklist I run on every chart before it leaves my desk. Copy it.',
        board: {
          title: 'Honest chart checklist',
          lines: [
            'Bars start at zero; lines may not',
            'Label the units on both axes',
            'Label lines directly, not in a far-off legend',
            'One highlight color; the rest gray',
            'Say it in the title',
          ],
        },
      },
      { say: 'Why may a line start above zero? A line shows change, which you read from the slope, not the length. A bar shows size, which you read from the length.' },
      {
        check: {
          ask: 'A bar chart shows two teams at 95 and 100 points, but the axis begins at 90. How does the 100 bar look next to the 95 bar?',
          replies: ['About 5% taller, the true gap', 'About twice as tall', 'The same height', 'Shorter, because the axis is cut'],
          right: 1,
          why: 'With the axis at 90, the bars are 10 and 5 units tall. The 100 bar looks twice as tall, though the real gap is only 5%. A cut-off axis exaggerates a difference.',
        },
      },
      {
        say: 'Titles. "Points by game" names the chart. A good title states the finding, so a viewer who reads nothing else still learns something.',
        board: {
          title: 'Label vs finding',
          lines: [
            'Label:    "Points by game"',
            'Finding:  "Scoring rose from 98 to 112 a game after the trade"',
            'Label:    "Turnovers by quarter"',
            'Finding:  "Turnovers more than doubled after halftime"',
          ],
        },
      },
      { say: 'Use one bright color for what you want seen, gray for the rest. About one man in twelve is red-green color blind, so never rely on red against green.' },
      { say: 'Pie charts have one good use: a few slices of a whole. With more than three or four, or when slices are close, a bar chart is far easier to read.' },
      { say: 'Let\'s try this live. Come over to the broadcast desk. Leroy has a producer asking for one graphic, and there are only ten seconds of air.' },
      {
        lab: {
          title: 'One graphic, ten seconds',
          at: 1,
          intro: 'Come over to the broadcast desk. The producer wants one graphic on air in ten seconds, and the viewer must get it at a glance.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Hana hands over a team\'s turnovers by quarter: 3, 3, 6 and 8. The story is that the team came apart in the second half.',
            },
            {
              do: 'Pick the chart',
              ask: 'Which chart shows turnovers by quarter best at a glance?',
              replies: ['A pie chart of the four quarters', 'A bar chart, one bar a quarter', 'A scatter plot of turnovers against points'],
              right: 1,
              why: 'Four categories in time order, compared by size: a bar chart, with the quarters left to right. A pie hides the order, and a scatter needs a second number.',
            },
            {
              do: 'Color the last two bars',
              see: 'You make the first two bars gray and the last two bars red. The eye goes straight to the second half before anyone reads a label.',
            },
            {
              do: 'Test a trick axis',
              ask: 'A designer starts the axis at 2. How many times taller does the 8 bar look than the 3 bar?',
              replies: ['2.7 times, the true ratio', '6 times', '5 times'],
              right: 1,
              why: 'With the axis at 2, the bars are 8 − 2 = 6 and 3 − 2 = 1 tall, so six to one. The true ratio is 8 to 3, about 2.7. Leroy says to put the axis back at zero.',
            },
            {
              do: 'Write the headline',
              see: 'Leroy reads the totals: 6 turnovers in the first half, 14 in the second. "More than doubled," he says. "Put that on the screen."',
            },
          ],
          record: 'In your own words: what one change would make your last chart clearer to a viewer who sees it for ten seconds?',
          after: 'Ten seconds is plenty if the chart answers one question and the title tells the answer.',
        },
      },
      {
        solve: {
          title: 'Which chart?',
          prompt: 'A runner has her mile pace for each of 12 weeks, in order, and the coach wants to see the trend. Type the chart: `bar`, `line`, `scatter` or `pie`.',
          answer: 'line',
          accept: ['line chart', 'a line chart'],
          hints: [
            'The weeks are in order, and the question is about change over time.',
            'Which chart connects points in order so the slope shows the trend?',
          ],
          solution: 'A line chart. Time is on the x-axis in order, the points connect, and the slope shows whether her pace is improving.',
        },
      },
      {
        code: {
          title: 'Write the finding',
          kind: 'write',
          prompt: 'A chart is labeled "Points by game." The data: the team scored 98 a game before a trade and 112 a game after. Rewrite the title as one sentence that states the finding.',
          starter: 'Points by game',
          tests: [
            { name: 'One sentence of 6 to 18 words', words: [6, 18] },
            { name: 'Names a number', uses: '\\d' },
            { name: 'Says what changed (rose, fell, jumped, up, increased...)', uses: '\\b(rose|rise|rises|fell|dropped|jumped|climbed|up|increased|improved|grew|higher|more)\\b', flags: 'i' },
            { name: 'Is not just the label', lacks: '^\\s*points by game\\s*$', flags: 'i' },
          ],
          hints: [
            'Say what changed and by how much, with the numbers from the data.',
            'Try: Scoring ___ from ___ to ___ a game after the trade.',
          ],
          solution: 'Scoring rose from 98 to 112 points a game after the trade',
          review: 'The title should state a finding with at least one number and say which direction things moved.',
          after: 'That title does the chart\'s job in a single glance.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four questions and the chart that answers each.',
          example: 'Change over time: line. Compare groups: bar. Two numbers related: scatter. Spread of values: histogram.',
        },
      },
      { pause: 'Any questions? Charts feel like art, but the checklist is the whole craft.' },
      { say: 'Ask, pick, check, title. If you do those four in that order, your charts will beat most of what you see on television.' },
    ],
    recap: [
      'Start with the question: change over time is a line, a comparison is a bar, a relationship is a scatter, a spread is a histogram.',
      'Bars must start at zero. A cut axis makes small gaps look huge.',
      'Use one highlight color and label directly. Do not rely on red versus green.',
      'Write the title as the finding, not just the topic.',
    ],
    words: [
      { term: 'scatter plot', means: 'a chart of two numbers per item, one on each axis, to show whether they are related' },
      { term: 'histogram', means: 'a chart of how many values fall in each range, showing the shape of the spread' },
      { term: 'truncated axis', means: 'an axis that starts above zero, which exaggerates differences on a bar chart' },
      { term: 'shot chart', means: 'a scatter plot of shot locations on a court, colored by made or missed' },
      { term: 'headline title', means: 'a chart title that states the finding rather than only naming the data' },
    ],
    homework: {
      deed: 'Make one honest chart of a game or season in a spreadsheet',
      how: 'Take ten games of any stat from a team you follow. In Google Sheets, select the data and insert a line chart. Fix it: label both axes, remove the legend if there is one line, and write a title that states the finding with a number. Then change it into a bar chart with the axis starting at zero and note which chart said it better.',
      link: 'https://support.google.com/docs/answer/63824',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'sa201-4',
    title: 'Why small samples fool us',
    minutes: 14,
    goals: [
      'Say how much a percentage can wobble with few attempts',
      'Explain regression to the mean',
      'Shrink a small-sample rate toward the average',
    ],
    steps: [
      {
        say: 'Everyone has seen it. A hitter goes three for four, and the announcer says he is on fire. Today we find out how often that is just luck.',
        board: {
          title: 'Why Small Samples Fool Us',
          lines: [
            'Few attempts means a noisy rate',
            'Noise shrinks slowly with more data',
            'Extreme results drift back to average',
            'Shrink small samples toward the mean',
          ],
        },
      },
      { say: 'Three for four is .750. Is he a .750 hitter? No hitter in history has hit anything close to that over a season. Four at-bats is just too few to say.' },
      {
        say: 'Take a pure luck case. Flip a fair coin ten times. You expect five heads, but look at how often you get a lot more.',
        board: {
          title: 'Ten coin flips',
          lines: [
            'Expect 5 heads',
            'Exactly 7 heads: about 12% of the time',
            '7 or more heads: about 17% of the time',
            '8 or more heads: about 5.5% of the time',
          ],
        },
      },
      { say: 'So a player who is exactly 50-50 will look like a 70 percent or better shooter in about one ten-shot stretch in six. That is nothing but chance.' },
      {
        say: 'We can measure the wobble. The standard error of a percentage tells you how far it typically strays from the true value.',
        board: {
          title: 'Standard error of a rate',
          lines: [
            'SE = √( p × (1 − p) ÷ n )',
            'p = 0.5, n = 10:    √(0.25 ÷ 10) = 0.158',
            'p = 0.5, n = 100:   √(0.25 ÷ 100) = 0.050',
            'p = 0.5, n = 1000:  √(0.25 ÷ 1000) = 0.016',
          ],
        },
      },
      { say: 'Read it as: with ten shots, a percentage is off by about sixteen points. With a hundred, five points. With a thousand, under two.' },
      {
        check: {
          ask: 'To cut the noise in a shooting percentage in half, how much more data do you need?',
          replies: ['Twice as many shots', 'Four times as many shots', 'Eight times as many shots', 'It cannot be cut'],
          right: 1,
          why: 'The size of n is under a square root. To halve the standard error you need the square root of n to double, so n must quadruple: four times the shots.',
        },
      },
      { say: 'A rough rule: the true value is probably within two standard errors of what you saw. For a 50 percent shooter over 100 shots, that is 40 to 60.' },
      { say: 'Now a second trap. The hitters with the best April averages usually cool off by September. They did not slump. Their luck did what luck does.' },
      {
        say: 'This is regression to the mean. An extreme result is skill plus luck, and the luck does not repeat. So the next result tends to sit closer to average.',
        board: {
          title: 'Regression to the mean',
          lines: [
            'Extreme result = skill + luck',
            'Luck does not repeat',
            'So the next sample is closer to average',
            'The smaller the sample, the more luck in it',
          ],
        },
      },
      {
        say: 'We can bake that in. Shrinkage blends what you saw with the league average, trusting the player\'s own numbers more as the sample grows.',
        board: {
          title: 'Shrinking a rate',
          lines: [
            'Shrunk = (hits + k × league rate) ÷ (AB + k)',
            'Pick k = 100 (a prior worth 100 at-bats)',
            '5 for 10, league average .250',
            '(5 + 100 × 0.250) ÷ (10 + 100) = 30 ÷ 110',
            '= .273, not .500',
          ],
        },
      },
      { say: 'The 100 is a choice, not a law. Analysts tune it so the shrunken numbers predict next month best. The idea is what matters.' },
      {
        check: {
          ask: 'Who is more likely to hit well next month: a player hitting .400 over 20 at-bats, or one hitting .320 over 400?',
          replies: ['The .400 hitter, a higher average', 'The .320 hitter, the larger sample', 'Neither; averages cannot predict', 'They are equally likely'],
          right: 1,
          why: 'Twenty at-bats is mostly noise, so .400 will probably shrink a long way toward the league average. Four hundred is real evidence, so .320 will move much less.',
        },
      },
      { say: 'Come to the demonstration table. We are going to watch luck make heroes out of average shooters.' },
      {
        lab: {
          title: 'Twenty shooters, all identical',
          at: 0,
          intro: 'Come to the demonstration table. Hana has simulated twenty shooters who are each a true 50 percent shooter.',
          steps: [
            {
              do: 'Read the setup',
              see: 'Each of the twenty shooters has exactly the same skill: every shot goes in half the time. Each one takes 10 shots. Any difference between them is luck.',
            },
            {
              do: 'Predict the luckiest',
              ask: 'About how many of the 20 will make 8 or more of 10 by luck alone?',
              replies: ['None', 'About one', 'About ten'],
              right: 1,
              why: 'Eight or more happens to a 50 percent shooter about 5.5 percent of the time. Out of twenty shooters, that is about one on average.',
            },
            {
              do: 'Run it',
              see: 'The board lights up. The best shooter made 8 of 10, a "hot 80 percent." The worst made 2 of 10. All twenty are equally good.',
            },
            {
              do: 'Give each shooter 100 shots',
              see: 'The results bunch together. Nearly every shooter lands between 40 and 60 makes. The best is 59, the worst 41. The heroes and the flops are gone.',
            },
            {
              do: 'Name the lesson',
              ask: 'What changed between the first run and the second?',
              replies: ['The shooters got better', 'More shots shrank the luck', 'The coin changed'],
              right: 1,
              why: 'The shooters did not change, only the number of attempts. More data averaged out the luck, so the spread shrank from about 16 points to about 5.',
            },
          ],
          record: 'In your own words: what would you say to someone excited about a player\'s first ten games?',
          after: 'Nothing about the shooters changed. Only our sample did. That is the whole lesson.',
        },
      },
      {
        solve: {
          title: 'How wobbly is a 25-shot percentage?',
          prompt: 'A player has made 40% of 25 three-point attempts. Use `SE = √(p × (1 − p) ÷ n)` with p = 0.4 and n = 25. What is the standard error, as a decimal to three places?',
          answer: 0.098,
          tolerance: 0.002,
          hints: [
            'p × (1 − p) = 0.4 × 0.6 = 0.24.',
            '0.24 ÷ 25 = 0.0096. Now take the square root.',
          ],
          solution: '0.4 × 0.6 = 0.24. 0.24 ÷ 25 = 0.0096. The square root is 0.098. So 40% is uncertain by about ten percentage points.',
          after: 'About ten points. His true percentage could easily be 30 or 50.',
        },
      },
      {
        solve: {
          title: 'Shrink a hot start',
          prompt: 'A hitter is 12 for 30. The league average is .300, and you shrink with `(hits + k × league) ÷ (AB + k)` using k = 100. What is his shrunk average, to three decimals?',
          answer: 0.323,
          tolerance: 0.002,
          hints: [
            'k × league = 100 × 0.300 = 30. Add the 12 hits to get 42.',
            'AB + k = 30 + 100 = 130. Divide 42 by 130.',
          ],
          solution: 'Hits plus prior: 12 + 30 = 42. At-bats plus k: 30 + 100 = 130. 42 ÷ 130 = .323. His raw .400 shrinks to .323.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a player going three for four tells us almost nothing about how good he is.',
          look: ['sample', 'luck', 'noise', 'few', 'more data', 'average'],
          model: 'Four at-bats is a tiny sample, so luck can easily produce three hits for an ordinary hitter. The noise in a percentage shrinks only as the data grows, so we need hundreds of at-bats before the number says much about skill.',
        },
      },
      { pause: 'Any questions? This is the most useful idea in the whole class, so it is worth asking about now.' },
      { say: 'Whenever someone shows you a number, ask: out of how many? The answer will save you from more bad takes than any formula.' },
    ],
    recap: [
      'A rate from a few attempts is noisy. Luck alone can make an average player look hot or cold.',
      'The standard error is √(p(1 − p) ÷ n). To halve the noise, you need four times the data.',
      'Extreme results tend to move toward average because the luck in them does not repeat.',
      'Shrinking blends a small-sample rate with the league average; trust the player more as n grows.',
    ],
    words: [
      { term: 'sample size', means: 'how many attempts or games a number is based on' },
      { term: 'standard error', means: 'how far a rate typically strays from the true value because of luck' },
      { term: 'regression to the mean', means: 'the tendency of extreme results to move closer to average next time' },
      { term: 'shrinkage', means: 'pulling a small-sample rate toward the league average to account for luck' },
      { term: 'noise', means: 'random variation in a result that has nothing to do with skill' },
    ],
    homework: {
      deed: 'Check a hot or cold streak for how many attempts it rests on',
      how: 'Find a player in a current hot or cold streak (a hitter, a shooter, a striker). Write down how many attempts the streak covers and compute the standard error of the percentage with √(p(1 − p) ÷ n). Then shrink it toward the league average with k = 100. In two sentences, say whether the streak means anything.',
      link: 'https://library.fangraphs.com/principles/sample-size/',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'sa201-5',
    title: 'Harder box scores: per-90 and net rating',
    minutes: 13,
    goals: [
      'Compare players and teams on rates when minutes and pace differ',
      'Compute per-90, offensive rating, defensive rating and net rating',
      'Run the checks that catch a broken stat line before it goes out',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we sharpen them on the messier material a real game night hands you. Same ideas, less hand-holding.',
        board: {
          title: 'Practice: Harder Box Scores',
          lines: [
            'Rate = count ÷ opportunity, every time',
            'Soccer: per 90 minutes',
            'Teams: points per 100 possessions',
            'Then check: do the pieces add up?',
          ],
        },
      },
      { say: 'Start with soccer. A match is 90 minutes, so scorers are compared per 90. Take a striker with 7 goals in 1,260 minutes.' },
      {
        say: 'Watch the base. We divide by minutes played, not by games on the roster. Copy the steps.',
        board: {
          title: 'Per 90 minutes',
          lines: [
            'Per 90 = stat ÷ minutes × 90',
            '7 goals in 1,260 minutes',
            '1,260 ÷ 90 = 14 full matches of playing time',
            '7 ÷ 14 = 0.50 goals per 90',
          ],
        },
      },
      { say: 'A substitute who came on for twenty minutes in all fourteen games played only 280 minutes. Counting games played would hide that.' },
      { say: 'Analysts often leave out players with too few minutes, because a rate from a few matches is mostly luck. Lesson eight measures that luck.' },
      {
        check: {
          ask: 'A striker scores 3 goals in 450 minutes. How many goals is that per 90 minutes?',
          replies: ['0.15', '1.67', '0.60', '5.00'],
          right: 2,
          why: '450 ÷ 90 = 5 matches of playing time. 3 goals ÷ 5 = 0.60 per 90. The 5.00 is just the number of matches, and 1.67 is the division turned upside down.',
        },
      },
      {
        say: 'Now teams. Pace differs, so teams are rated per 100 possessions. Offense is what you score, defense is what you allow, and net is the gap.',
        board: {
          title: 'Team ratings',
          lines: [
            'ORtg = points scored ÷ possessions × 100',
            'DRtg = points allowed ÷ possessions × 100',
            'Net rating = ORtg − DRtg',
            '108 for, 101 against, 96 possessions',
            'ORtg 112.5, DRtg 105.2, net +7.3',
          ],
        },
      },
      { say: 'Both teams get about the same number of possessions in a game, since they trade the ball. So one possession count serves for both sides.' },
      { say: 'Net rating is a good one-number summary of a team, because it rewards both ends of the floor. A team can be fast or slow and still be rated fairly.' },
      {
        check: {
          ask: 'A team scores 90 and allows 99 over 100 possessions. What is its net rating?',
          replies: ['+9', '+189', '−0.09', '−9'],
          right: 3,
          why: 'Net rating is offense minus defense: 90 − 99 = −9 per 100 possessions. This team is outscored by nine points every hundred trips.',
        },
      },
      {
        say: 'Now the habit that separates analysts from fans: before you trust a number, break it. I see three rate mistakes over and over.',
        board: {
          title: 'Three rate mistakes',
          lines: [
            'Dividing by games when minutes differ',
            'Averaging percentages instead of totals',
            'Trusting a rate built on a few minutes',
            'Fix: use the right base, then ask "out of how many?"',
          ],
        },
      },
      { say: 'The second one needs a whole lesson on a sheet, and it is next. For now, name the base of every rate you write: minutes, possessions, attempts.' },
      { say: 'Come to the broadcast desk. Leroy has a stat line on the monitor that the announcer wants to read on air. Our job is to check it first.' },
      {
        lab: {
          title: 'Check the line before it airs',
          at: 1,
          intro: 'Come to the broadcast desk. The announcer wants to read a stat line on air, and nobody has checked it yet.',
          steps: [
            {
              do: 'Read the monitor',
              see: 'Okoro: 20 points, 7 of 14 from the field with 2 threes, 4 of 4 at the line. The announcer plans to say "50 percent shooting, 63 percent true shooting."',
            },
            {
              do: 'Check the points add up',
              ask: 'Do 20 points match 7 makes (2 of them threes) and 4 free throws?',
              replies: ['Yes: 10 + 6 + 4 = 20', 'No: they come to 18', 'No: they come to 22'],
              right: 0,
              why: 'Five twos are 10, two threes are 6, and four free throws are 4. That is 20. Always check that the pieces rebuild the total.',
            },
            {
              do: 'Check the field goal percentage',
              see: '7 makes ÷ 14 attempts = 50.0 percent. The announcer is right on that one.',
            },
            {
              do: 'Check true shooting',
              ask: 'What is 20 ÷ (2 × (14 + 0.44 × 4))?',
              replies: ['55.6%', '63.5%', '71.4%'],
              right: 1,
              why: '14 + 1.76 = 15.76, times 2 is 31.52, and 20 ÷ 31.52 = 63.5%. The 55.6% counts every free throw as a full attempt; the 71.4% leaves free throws out.',
            },
            {
              do: 'Clear it for air',
              see: 'Hana stamps the line: all clear. Leroy nods. "About 63 percent true shooting. Good, that is the number I will say."',
            },
          ],
          record: 'In your own words: what three checks did you run before trusting this line?',
          after: 'Add it up, recompute it, compare it. Thirty seconds of checking is cheaper than a correction on air.',
        },
      },
      {
        solve: {
          title: 'Per 36 from a short stint',
          prompt: 'A reserve scores 15 points in 22 minutes. How many points is that per 36 minutes? Give one decimal.',
          answer: 24.5,
          tolerance: 0.1,
          unit: 'points per 36',
          hints: [
            '15 ÷ 22 is about 0.682 points a minute.',
            '0.682 × 36 is about 24.5.',
          ],
          solution: '15 ÷ 22 = 0.6818 points a minute. Times 36 is 24.5 points per 36. Twenty-two minutes is a short stint, so treat it with care.',
          after: 'Careful: 22 minutes is a thin base. We come back to that in lesson eight.',
        },
      },
      {
        solve: {
          title: 'On-base percentage',
          prompt: 'A batter has 120 hits, 50 walks, 4 hit-by-pitch, 480 at-bats and 6 sacrifice flies. Use `(H + BB + HBP) ÷ (AB + BB + HBP + SF)`. What is his OBP, to three decimals?',
          answer: 0.322,
          tolerance: 0.001,
          hints: [
            'Top: 120 + 50 + 4 = 174.',
            'Bottom: 480 + 50 + 4 + 6 = 540. Divide 174 by 540.',
          ],
          solution: 'Top: 120 + 50 + 4 = 174. Bottom: 480 + 50 + 4 + 6 = 540. 174 ÷ 540 = .322.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the "opportunity" you divide by for goals, for points, and for on-base percentage.',
          example: 'Goals: minutes (per 90). Points: possessions or minutes. OBP: plate appearances that count.',
        },
      },
      { pause: 'Any questions? If the ratings feel fussy, remember the question behind each one: what did you get, out of what you had?' },
      { say: 'Rates are a habit more than a formula. Name the opportunity, divide once, and say what the number is out of.' },
    ],
    recap: [
      'Per 90 divides by minutes played, not games on the roster, so a substitute and a starter compare fairly.',
      'Net rating is points scored minus points allowed per 100 possessions; it summarizes a team at any pace.',
      'Check a stat line by rebuilding the total from its pieces and recomputing each ratio.',
      'Name the base of every rate and treat one built on a few minutes with care.',
    ],
    words: [
      { term: 'per 90', means: 'a soccer stat scaled to a full match: stat ÷ minutes × 90' },
      { term: 'offensive rating', means: 'points scored per 100 possessions' },
      { term: 'defensive rating', means: 'points allowed per 100 possessions' },
      { term: 'net rating', means: 'offensive rating minus defensive rating; positive means outscoring opponents' },
      { term: 'sanity check', means: 'a quick test that a number is plausible, such as rebuilding a total from its parts' },
    ],
    homework: {
      deed: 'Check one real stat line: rebuild its total and recompute its rates',
      how: '1. Pick one player from a box score of a game you watched (any sport). 2. Rebuild the points (or goals, or runs) from the pieces and confirm the total matches. 3. Compute two rates with the right base (per 36, per 90, OBP or similar) and write the base next to each. 4. In two sentences, say whether the raw line and the rate tell the same story. Save it as a page or a sheet.',
      link: 'https://www.basketball-reference.com/about/glossary.html',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'sa201-6',
    title: 'Cleaning a messy season sheet',
    minutes: 13,
    goals: [
      'Clean raw game data so formulas read it correctly',
      'Build a season rate as total over total, not an average of rates',
      'Use COUNTIF, SUMIF and AVERAGEIF to split a season by home and away',
    ],
    steps: [
      {
        say: 'Nobody hands you a clean sheet. Data comes from a league site, a scorer\'s notebook, a coach\'s text message. Cleaning is most of the job.',
        board: {
          title: 'Cleaning a Messy Sheet',
          lines: [
            'Real data arrives messy',
            'Clean before you calculate',
            'Season rate = total ÷ total',
            'Keep the raw copy untouched',
          ],
        },
      },
      { say: 'First rule: never edit the original. Copy the raw data to its own tab, then clean a second tab. If you break something, the raw copy is still there.' },
      {
        say: 'Here is the checklist I run on every sheet, in this order. Copy it.',
        board: {
          title: 'Cleaning checklist',
          lines: [
            'Raw data in its own tab, never edited',
            'One header row, one game per row',
            'Numbers are numbers, not text like "12 pts"',
            'Minutes as decimals: 32:15 becomes 32.25',
            'No duplicate rows; a blank is not a zero',
          ],
        },
      },
      { say: 'Text that looks like a number is the classic trap. A cell that says "12 pts" is text, and SUM skips it without any warning.' },
      { say: 'A quick tell: numbers sit on the right of a cell and text sits on the left. If a column of points is half left-aligned, stop and look.' },
      { say: 'Minutes arrive as 32:15, meaning 32 minutes and 15 seconds. As a decimal that is 32 plus 15 over 60, which is 32.25.' },
      { say: 'Do not type 32.15. That reads as 32 minutes and 9 seconds, a different time, and it is a very common slip.' },
      {
        check: {
          ask: 'A player logs 28:45 of playing time. What is that as decimal minutes?',
          replies: ['28.45', '28.25', '28.75', '29.45'],
          right: 2,
          why: '45 seconds is 45 ÷ 60 = 0.75 of a minute, so 28:45 is 28.75. The 28.45 is the mistake of treating seconds as hundredths.',
        },
      },
      {
        say: 'Now the mistake that makes the most wrong season numbers: averaging percentages. Look at two games.',
        board: {
          title: 'Total over total',
          lines: [
            'Game 1: 2 of 4 (50%).  Game 2: 6 of 20 (30%)',
            'Average of the rates: (50% + 30%) ÷ 2 = 40%',
            'Total ÷ total: 8 ÷ 24 = 33.3%',
            'The 20-shot game should count five times as much',
          ],
        },
      },
      { say: 'The rule is easy to remember: add the makes, add the attempts, divide once. The bigger game gets the bigger say, as it should.' },
      {
        say: 'These formulas build a season table. They work the same in Excel and Google Sheets. Copy them.',
        board: {
          title: 'Formulas that do the work',
          lines: [
            '=SUM(C2:C13)/SUM(D2:D13)       season rate',
            '=AVERAGEIF(E2:E13,"Home",B2:B13)   home mean',
            '=COUNTIF(E2:E13,"Home")        home games',
            '=SUMIF(E2:E13,"Away",B2:B13)   away total',
            'F4 locks a cell as $B$2 when you copy a formula',
          ],
        },
      },
      {
        check: {
          ask: 'Makes are in column C and attempts in column D, rows 2 to 13. Which formula gives the season field goal percentage?',
          replies: ['=AVERAGE(C2:C13)', '=MAX(C2:C13)/MAX(D2:D13)', '=COUNT(C2:C13)/COUNT(D2:D13)', '=SUM(C2:C13)/SUM(D2:D13)'],
          right: 3,
          why: 'Add all the makes, add all the attempts, divide once. Averaging makes alone is not a rate, and the other two divide by the wrong things.',
        },
      },
      { say: 'Come to the demonstration table. Hana has a sheet from a rec-league scorer, and it has the problems we just listed.' },
      {
        lab: {
          title: 'Clean the scorer\'s sheet',
          at: 0,
          intro: 'Come to the demonstration table. Hana has nine games from a rec-league scorer, typed by hand and never checked.',
          steps: [
            {
              do: 'Open the raw tab',
              see: 'Nine games of points in column B. The sheet\'s =SUM says 187, but when Hana adds the scorebook by hand she gets 199.',
            },
            {
              do: 'Find the gap',
              ask: 'The total is 12 points short. What is the most likely cause?',
              replies: ['SUM is the wrong formula', 'One game is stored as text, "12 pts"', 'Points cannot be added'],
              right: 1,
              why: 'SUM skips text. Game 6 was typed as "12 pts", so it sits left-aligned and the sheet ignores its 12 points. 187 + 12 = 199.',
            },
            {
              do: 'Retype it as 12',
              see: 'Hana types 12 in place of "12 pts". The total jumps to 199 and matches her hand count.',
            },
            {
              do: 'Convert the minutes',
              ask: 'A cell holds the text "32:15". What decimal does Hana type?',
              replies: ['32.15', '32.25', '32.50'],
              right: 1,
              why: '15 seconds is a quarter of a minute: 32 + 0.25 = 32.25.',
            },
            {
              do: 'Save a clean tab',
              see: 'Hana copies the fixed data to a tab named "clean" and leaves "raw" alone. "If I break something, raw is still there."',
            },
          ],
          record: 'In your own words: write your cleaning checklist in the order you would run it.',
          after: 'Cleaning is dull and it is where the errors hide. Do it every time.',
        },
      },
      {
        solve: {
          title: 'A season rate from three games',
          prompt: 'A player shoots 2 of 4, 6 of 20 and 9 of 16 in three games. What is his season field goal percentage, total makes over total attempts? Give one decimal.',
          answer: 42.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Add the makes: 2 + 6 + 9. Add the attempts: 4 + 20 + 16.',
            '17 ÷ 40 = 0.425.',
          ],
          solution: 'Makes: 2 + 6 + 9 = 17. Attempts: 4 + 20 + 16 = 40. 17 ÷ 40 = 42.5%. Averaging the three percentages (50, 30, 56.25) would give 45.4%, which is wrong.',
          after: 'Forty-two and a half. The averaged version overstates him by almost three points.',
        },
      },
      {
        solve: {
          title: 'Average minutes from clock times',
          prompt: 'A player\'s minutes in three games were 32:15, 28:45 and 35:00. Convert each to decimal minutes and find the average. How many minutes a game?',
          answer: 32,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            '32:15 is 32.25 and 28:45 is 28.75. The third is 35.',
            '32.25 + 28.75 + 35 = 96. Divide by 3.',
          ],
          solution: '32.25 + 28.75 + 35.00 = 96.00 minutes over 3 games. 96 ÷ 3 = 32 minutes a game.',
        },
      },
      {
        explain: {
          ask: 'Explain to a teammate why averaging each game\'s shooting percentage can give a wrong season number, and what to do instead.',
          look: ['total', 'attempts', 'weight', 'divide', 'makes', 'bigger'],
          model: 'Averaging percentages treats a four-shot game the same as a twenty-shot game, so small games pull the answer too far. Instead add all the makes, add all the attempts, and divide once, so each shot counts equally.',
        },
      },
      { pause: 'Any questions? Spreadsheets are forgiving until they are not. Ask me anything about what you saw break.' },
      { say: 'Raw tab, clean tab, total over total. That small routine will save you from most of the embarrassing errors in this field.' },
    ],
    recap: [
      'Keep the raw data untouched and clean a copy: headers, numbers as numbers, minutes as decimals, no duplicates.',
      'SUM skips text that looks like a number; a total that is short is the first sign.',
      'A season rate is total ÷ total, never an average of game rates.',
      'COUNTIF, SUMIF and AVERAGEIF split a season by home and away without copying data around.',
    ],
    words: [
      { term: 'raw data', means: 'the original data exactly as it arrived, kept unedited in its own tab' },
      { term: 'clean data', means: 'data fixed so formulas can read it: numbers as numbers, one row per game' },
      { term: 'total over total', means: 'a season rate found by adding the numerators and the denominators, then dividing once' },
      { term: 'AVERAGEIF', means: 'a spreadsheet formula that averages only the rows matching a condition' },
      { term: 'duplicate row', means: 'the same game entered twice, which double-counts it' },
    ],
    homework: {
      deed: 'Clean a real messy table and compute a season rate from it',
      how: '1. Copy a game log table (ten or more games) from a league or team site into a spreadsheet tab named "raw". 2. Copy it to a tab named "clean" and fix text numbers, minutes and duplicates. 3. Compute a season rate as =SUM(...)/SUM(...). 4. Add a column for Home or Away and use AVERAGEIF to split one stat. 5. Write one line listing what you had to fix.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'sa201-7',
    title: 'Fixing a bad chart',
    minutes: 12,
    goals: [
      'Name the faults that make a chart mislead or confuse',
      'Smooth a noisy season with a rolling average',
      'Rewrite a chart title so it states the finding and its caution',
    ],
    steps: [
      {
        say: 'Lesson three taught the rules for a good chart. Today we practice the harder skill: taking a bad chart and making it honest.',
        board: {
          title: 'Fixing a Bad Chart',
          lines: [
            'Find what the chart hides',
            'Fix one thing at a time',
            'Smooth noise, keep the signal',
            'Title the finding, and say how sure',
          ],
        },
      },
      { say: 'Picture a chart Hana inherited: a three-dimensional pie of one team\'s points, eight slices, one per game.' },
      { say: 'It is in rainbow colors, and nobody can read a single value off it. Before we fix it, let us name what is wrong.' },
      {
        say: 'Most bad charts fail in a handful of ways. Learn these and you will spot them everywhere.',
        board: {
          title: 'Five common faults',
          lines: [
            'Pie with many slices: angles cannot be compared',
            '3D effects tilt and distort the values',
            'Two y-axes: the author picks scales that line up',
            'Bars that do not start at zero',
            'Rainbow colors that mean nothing',
          ],
        },
      },
      {
        check: {
          ask: 'A chart puts points on the left axis and attendance on a separate right axis, so the two lines seem to rise together. What is wrong?',
          replies: ['Nothing; two axes always add information', 'Dates must be on the left', 'The author can pick the scales to make any two lines match', 'Attendance is never useful'],
          right: 2,
          why: 'With two independent axes, stretching either one makes the lines cross or track each other by design. The pattern may be an artifact of the scales, not the data.',
        },
      },
      { say: 'Fix the pie first: eight games, one number each, in order. That is a line chart, or bars. Time goes left to right and the slope shows the story.' },
      { say: 'And drop the rainbow. Use one calm color for the team, and a second only for the one thing you want the reader to notice.' },
      { say: 'Now noise. One game to the next jumps around, and the eye follows every wiggle. A rolling average smooths the luck so the drift shows.' },
      {
        say: 'A three-game rolling average replaces each game with the mean of itself and the two before it. Work it with me.',
        board: {
          title: '3-game rolling average',
          lines: [
            'Points: 98, 104, 87, 112, 101',
            'Game 3: (98 + 104 + 87) ÷ 3 = 96.3',
            'Game 4: (104 + 87 + 112) ÷ 3 = 101.0',
            'Game 5: (87 + 112 + 101) ÷ 3 = 100.0',
          ],
        },
      },
      { say: 'Show the raw games faintly and the rolling average boldly. The faint dots keep you honest about the noise; the bold line shows the trend.' },
      {
        check: {
          ask: 'You plot a 3-game rolling average of a team\'s points. What does it do best?',
          replies: ['Predicts the next game exactly', 'Smooths single-game luck so a trend shows', 'Removes the best and worst games', 'Doubles the sample size'],
          right: 1,
          why: 'Averaging neighbors cancels some game-to-game luck, so a real drift stands out. It does not predict, and it throws no game away.',
        },
      },
      {
        say: 'Last, the title. The best fix to many weak charts is a better sentence over them: the finding, with the numbers, and honest about how sure you are.',
        board: {
          title: 'A title that works',
          lines: [
            'Weak: "Turnovers per game"',
            'Better: says what changed, with numbers',
            'Best: also says how sure ("early", "small sample")',
            'Direct labels beat a legend',
          ],
        },
      },
      { say: 'Annotation is the other tool. Put one short note on the chart at the moment that matters: the trade, the injury, the coaching change.' },
      {
        solve: {
          title: 'How much does a cut axis exaggerate?',
          prompt: 'A bar chart shows 72 and 80 points, but its axis starts at 60. How many times taller does the 80 bar look than the 72 bar? Give two decimals.',
          answer: 1.67,
          tolerance: 0.01,
          unit: 'times',
          hints: [
            'With the axis at 60, the bars are 72 − 60 = 12 and 80 − 60 = 20 tall.',
            '20 ÷ 12 = 1.67. The honest ratio is 80 ÷ 72, about 1.11.',
          ],
          solution: 'Visible heights: 12 and 20. 20 ÷ 12 = 1.67 times. The true ratio is 80 ÷ 72 = 1.11 times, so the cut axis makes an 11 percent gap look 67 percent.',
          after: 'Eleven percent drawn as sixty-seven. That is why bars start at zero.',
        },
      },
      {
        solve: {
          title: 'One point of a rolling average',
          prompt: 'A team scored 90, 102 and 111 points in three games. What is the 3-game rolling average at the third game?',
          answer: 101,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'Add the three games: 90 + 102 + 111.',
            'The sum is 303. Divide by 3.',
          ],
          solution: '90 + 102 + 111 = 303. 303 ÷ 3 = 101 points.',
        },
      },
      {
        code: {
          title: 'Title with a caution',
          kind: 'write',
          prompt: 'A chart is titled "Turnovers per game." The team averaged 15 turnovers in its first eight games and 11 in its last eight. Write one sentence that states the finding with both numbers and says it is only an early sign.',
          starter: 'Turnovers per game',
          tests: [
            { name: 'One sentence of 10 to 30 words', words: [10, 30] },
            { name: 'Uses the number 15', uses: '\\b15\\b' },
            { name: 'Uses the number 11', uses: '\\b11\\b' },
            { name: 'Says which way it moved', uses: '\\b(fell|dropped|declined|down|decreased|improved|lower|fewer)\\b', flags: 'i' },
            { name: 'Admits the limit (early, only, small, may, suggests)', uses: '\\b(early|only|small|may|might|suggests|so far|about)\\b', flags: 'i' },
          ],
          hints: [
            'State what changed, with 15 and 11, and which way it went.',
            'Add a short caution: "which suggests improvement but is early."',
          ],
          solution: 'Turnovers fell from 15 a game to 11 over eight-game stretches, which suggests improvement but is early',
          review: 'The sentence should give both numbers, say the direction, and hedge honestly because eight games is a small sample.',
          after: 'The number, the direction and the caution. A coach can trust a title like that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three jobs of a good title.',
          example: 'Say what changed, give the number, and say how sure you are.',
        },
      },
      { pause: 'Any questions? Charts feel like a matter of taste, but you just saw how much of it is checkable.' },
      { say: 'Find the fault, fix it, title the finding. Do that in order and your chart will be clearer than most of what airs on a broadcast.' },
    ],
    recap: [
      'Pies with many slices, 3D effects, double axes, cut bar axes and meaningless colors are the common faults.',
      'A rolling average smooths single-game luck so the trend shows; keep the raw points faint beside it.',
      'A cut axis can turn an 11 percent gap into a 67 percent one, so bars start at zero.',
      'A good title states the finding, gives the number and says how sure you are.',
    ],
    words: [
      { term: 'rolling average', means: 'the mean of the latest few games, recomputed as each new game arrives' },
      { term: 'dual axis', means: 'a chart with two y-axes, which lets the author make unrelated lines seem to match' },
      { term: 'annotation', means: 'a short note placed on a chart at the moment that explains it' },
      { term: 'direct label', means: 'a label written beside the line or bar instead of in a separate legend' },
      { term: 'artifact', means: 'a pattern created by how the data was drawn or collected, not by the real world' },
    ],
    homework: {
      deed: 'Rescue one bad chart: find its faults and redraw it honestly',
      how: '1. Find a chart in a sports article or social post (screenshot it or note the link). 2. List every fault from today\'s list that you can see. 3. Rebuild the chart from real numbers in Google Sheets: right chart type, bars from zero, direct labels, and a rolling average if the line is noisy. 4. Write a title that gives the finding, a number and a caution. Keep both versions.',
      link: 'https://support.google.com/docs/answer/63824',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'sa201-8',
    title: 'Is the streak real? Sample-size drills',
    minutes: 13,
    goals: [
      'Put a plausible range around a rate with two standard errors',
      'Work out how many attempts a claim needs before you trust it',
      'Shrink two players\' rates to compare them fairly',
    ],
    steps: [
      {
        say: 'In lesson four you met noise. Today we use it. When a friend says a player is on fire, you will be able to say how much of that fire is luck.',
        board: {
          title: 'Is the Streak Real?',
          lines: [
            'SE = √( p × (1 − p) ÷ n )',
            'Plausible range = rate ± 2 SE',
            'Needed n for a margin: (1 ÷ margin)²',
            'Shrink to compare unequal samples',
          ],
        },
      },
      { say: 'Quick refresher on the rule of thumb: the true rate is probably within two standard errors of what you saw. That gives us a range, not a single guess.' },
      { say: 'It is a rough rule, and it works best with a few dozen attempts or more. It is plenty for telling luck from skill.' },
      {
        say: 'Work one case. A hitter is 12 for 30, a .400 average. Here is the whole range.',
        board: {
          title: 'A range for 12 for 30',
          lines: [
            'p = 0.400, n = 30',
            'SE = √(0.4 × 0.6 ÷ 30) = √0.008 = 0.089',
            '2 × SE = 0.179',
            'Range: .221 to .579',
          ],
        },
      },
      { say: 'Read that out loud: the hitter might be a .220 hitter having a lucky month, or a .580 hitter nobody has ever seen. Thirty at-bats cannot tell which.' },
      {
        check: {
          ask: 'A shooter makes 60% of 50 shots. SE is about 0.069. About what range is plausible for his true rate?',
          replies: ['59% to 61%', '53% to 67%', '46% to 74%', '30% to 90%'],
          right: 2,
          why: 'Two standard errors is 2 × 0.069 = 0.139, about 14 points. 60% ± 14 is 46% to 74%. Fifty shots leaves a wide range.',
        },
      },
      { say: 'Now flip it around. A claim needs a margin. How many attempts do you need before a percentage is good to within, say, five points?' },
      {
        say: 'Use the worst case, p = 0.5, where the noise is biggest. Two standard errors should equal the margin you want.',
        board: {
          title: 'Attempts needed',
          lines: [
            'Want ± margin m. Set 2 × √(0.25 ÷ n) = m',
            'Solve: n = (1 ÷ m)²',
            'm = 0.10 → n = 100',
            'm = 0.05 → n = 400',
            'm = 0.02 → n = 2,500',
          ],
        },
      },
      { say: 'Notice how fast it grows. Halving the margin costs four times the data. That is why a few weeks of data rarely settles anything.' },
      { say: 'This is also why a season of a hundred shots looks different from a career of two thousand. The long record earns the narrow range.' },
      {
        check: {
          ask: 'About how many shots does a shooter need before his percentage is good to within 10 points (rough rule)?',
          replies: ['10', '25', '50', '100'],
          right: 3,
          why: 'm = 0.10 gives n = (1 ÷ 0.10)² = 100. Ten shots leaves a margin near 30 points.',
        },
      },
      { say: 'Last tool: comparing players with unequal samples. Plain averages favor whoever got lucky in a short run, so shrink both first.' },
      {
        say: 'Here is how I write it up so nobody mistakes a guess for a fact. Four short lines: the rate, the range, the shrunk estimate and what is needed.',
        board: {
          title: 'Say it honestly',
          lines: [
            'Rate: 12 for 30 (.400)',
            'Range: about .22 to .58',
            'Shrunk estimate: about .29',
            'To be sure: several hundred at-bats',
          ],
        },
      },
      { say: 'Come to the stats board. Hana has two hitters on it, and the one with the better number is not the one I would bet on.' },
      {
        lab: {
          title: 'Two hitters, unequal samples',
          at: 2,
          intro: 'Come to the stats board. Hana has two hitters on it: one with a long record, one with a short, hot one.',
          steps: [
            {
              do: 'Read both lines',
              see: 'Vega: 128 hits in 400 at-bats, .320. Marsh: 19 hits in 50 at-bats, .380. The league average is .260.',
            },
            {
              do: 'Find each plausible range',
              see: 'Vega: SE = .023, so .273 to .367. Marsh: SE = .069, so .243 to .517. Marsh\'s range swallows Vega\'s.',
            },
            {
              do: 'Shrink with k = 100',
              see: 'Vega: (128 + 26) ÷ 500 = .308. Marsh: (19 + 26) ÷ 150 = .300. The prior is 100 × .260 = 26 hits.',
            },
            {
              do: 'Pick the better bet',
              ask: 'Who is the better bet for next month?',
              replies: ['Marsh, he hit .380', 'Vega, .308 against .300 and far more evidence', 'They are certainly equal'],
              right: 1,
              why: 'After shrinking, Vega is slightly ahead and his number rests on eight times the data. Marsh might still be better, but the evidence does not say so yet.',
            },
          ],
          record: 'In your own words: how would you explain this to the manager who wants to start Marsh?',
          after: 'The number says "maybe." Say so, and say what would change your mind: more at-bats.',
        },
      },
      {
        solve: {
          title: 'The top of a plausible range',
          prompt: 'A shooter made 60% of 50 shots. Standard error is `√(0.6 × 0.4 ÷ 50)`. What is the top of the range, rate plus two standard errors? Give a decimal to three places.',
          answer: 0.739,
          tolerance: 0.002,
          hints: [
            '0.6 × 0.4 = 0.24. 0.24 ÷ 50 = 0.0048. The square root is about 0.0693.',
            'Two standard errors is 0.1386. Add it to 0.6.',
          ],
          solution: 'SE = √0.0048 = 0.0693. Two SE = 0.1386. Top of the range = 0.6 + 0.1386 = 0.739.',
        },
      },
      {
        solve: {
          title: 'Shrink a hot shooter',
          prompt: 'A shooter is 12 for 20 from three. The league rate is .350, and you shrink with `(makes + k × league) ÷ (attempts + k)` using k = 100. What is his shrunk rate? Give three decimals.',
          answer: 0.392,
          tolerance: 0.002,
          hints: [
            'k × league = 100 × 0.350 = 35. Add the 12 makes: 47.',
            'attempts + k = 20 + 100 = 120. Divide 47 by 120.',
          ],
          solution: '12 + 35 = 47. 20 + 100 = 120. 47 ÷ 120 = .392. His raw .600 shrinks a long way toward the league .350.',
        },
      },
      {
        explain: {
          ask: 'A friend says a rookie shooting 60% over his first 50 shots is a star. Explain what you would say, using a range and sample size.',
          look: ['range', 'sample', 'luck', 'more', 'shots', 'standard error'],
          model: 'Fifty shots leaves a plausible range of about 46 to 74 percent, so he could be ordinary and lucky. I would wait for several hundred shots before calling it, and meanwhile shrink his number toward the league average.',
        },
      },
      { pause: 'Any questions? Shrinkage and ranges are the two moves I want in your hands before we leave unit two.' },
      { say: 'When someone shows you a number, ask three things: out of how many, within what range, and compared with what average.' },
    ],
    recap: [
      'A rate is probably within two standard errors of what you saw: that is a range, not a single guess.',
      'Halving a margin costs four times the data; ±10 points needs about 100 attempts and ±5 needs about 400.',
      'To compare players with unequal samples, shrink both toward the league average before judging.',
      'Honest reports say how many attempts, what range, and what would change the conclusion.',
    ],
    words: [
      { term: 'plausible range', means: 'the values the true rate could reasonably be: the observed rate ± 2 standard errors' },
      { term: 'margin', means: 'how far above or below the estimate you are willing for the truth to be' },
      { term: 'prior', means: 'what you assume before the data, such as the league average, worth k attempts' },
      { term: 'unequal samples', means: 'players or teams compared on very different numbers of attempts' },
      { term: 'worst case (p = 0.5)', means: 'the rate at which a percentage is noisiest, used to plan sample sizes' },
    ],
    homework: {
      deed: 'Test a real hot streak with a range and a shrunk rate',
      how: '1. Find a player in a current hot or cold stretch and write down the makes and attempts. 2. Compute the rate, its standard error √(p(1 − p) ÷ n) and the range rate ± 2 SE. 3. Look up the league average and shrink with k = 100. 4. Write three sentences: what the range says, what the shrunk rate says, and how many more attempts it would take to be sure.',
      link: 'https://library.fangraphs.com/principles/sample-size/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'sa201-9',
    title: 'The coach\'s question: a one-page opponent report',
    minutes: 13,
    goals: [
      'Turn a coach\'s question into a short list of numbers that answer it',
      'Use the four factors and the league average to describe an opponent',
      'Lay out a one-page report a coach can read in two minutes',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Here is a real Thursday: an assistant coach stops you in the hallway and asks how Saturday\'s opponent wins games.',
        board: {
          title: 'On the Job: The Coach\'s Question',
          lines: [
            'A coach asks a question, not for a spreadsheet',
            'Restate it in one line',
            'Pick three numbers that answer it',
            'Deliver one page, on time',
          ],
        },
      },
      { say: 'Say the question back before you touch any data: "How do the Hawks score, and what can we take away?" Ten seconds of that saves a wasted evening.' },
      { say: 'Then ask the deadline and the format. "By tomorrow night, one page" is a very different job from "when you get to it, whatever you have."' },
      {
        say: 'Analysts have a standard way to describe a team: the four factors. Shooting, turnovers, rebounding and free throws. Copy them.',
        board: {
          title: 'The four factors',
          lines: [
            'eFG%: shooting, with threes counted properly',
            'TOV% = TOV ÷ (FGA + 0.44 × FTA + TOV)',
            'ORB%: share of its own misses a team rebounds',
            'FT rate = FTA ÷ FGA',
            'Shooting counts most, then turnovers',
          ],
        },
      },
      { say: 'The rough weights come from the analyst Dean Oliver: shooting first, then turnovers, rebounding and free throws. They are a guide, not a law.' },
      { say: 'Where do the numbers come from? The league\'s site or the team\'s game logs, for the last ten games or so. Note the link and the date.' },
      {
        say: 'A number alone means nothing, so every figure goes beside the league average. These are example numbers for the Hawks over their last ten games.',
        board: {
          title: 'Compare to the league',
          lines: [
            'eFG%:    Hawks 54.0   league 50.5',
            'TOV%:    Hawks 12.0   league 14.0',
            'ORB%:    Hawks 25.0   league 27.5',
            'FT rate: Hawks .20    league .24',
            'Edges: shooting and keeping the ball',
          ],
        },
      },
      {
        check: {
          ask: 'The Hawks\' turnover rate is 12.0 and the league average is 14.0. What does that say about their offense?',
          replies: ['They protect the ball better than average', 'They give the ball away more than average', 'It says nothing; only shooting counts', 'They shoot better than average'],
          right: 0,
          why: 'Turnover rate is a bad thing for an offense, so lower is better. Twelve against a league 14 means they lose the ball less often than most teams.',
        },
      },
      {
        say: 'Now the page itself. A coach reads it in two minutes, standing up, before practice. So the answer goes first and the evidence follows.',
        board: {
          title: 'The one page',
          lines: [
            'Top: the answer in one sentence',
            'Three numbers, each beside the league average',
            'One chart that shows the main point',
            'What to do, and what we do not know',
            'Source and date, at the bottom',
          ],
        },
      },
      { say: 'The "what to do" line is where an analyst earns the seat. Coaches decide. You offer one or two options and say which way the numbers lean.' },
      { say: 'Keep your own opinions about tactics modest. The numbers describe the opponent; the coach knows her own players and what they can do.' },
      {
        check: {
          ask: 'What belongs at the very top of the one-page report?',
          replies: ['The full table of ten games', 'The answer, in one sentence', 'How the data was cleaned', 'Every statistic you looked at'],
          right: 1,
          why: 'The coach may read nothing else. Put the answer first, then the evidence behind it. The method and the long table can sit lower or on a second tab.',
        },
      },
      { say: 'Come to the stats board. Hana has the Hawks\' last ten games up beside the league. Your job is to find the sentence for the top of the page.' },
      {
        lab: {
          title: 'Find the top line',
          at: 2,
          intro: 'Come to the stats board. Hana has the Hawks\' last ten games next to the league average. Find the sentence for the top of the page.',
          steps: [
            {
              do: 'Read the board',
              see: 'eFG% 54.0 against a league 50.5. TOV% 12.0 against 14.0. ORB% 25.0 against 27.5. FT rate .20 against .24.',
            },
            {
              do: 'Find the biggest edge',
              ask: 'Which is the Hawks\' clearest strength against the league?',
              replies: ['Shooting: 3.5 points above average', 'Offensive rebounding', 'Getting to the free throw line'],
              right: 0,
              why: 'Their eFG% is 3.5 points above the league. Their rebounding and free throw rate are both below average, so those are not strengths.',
            },
            {
              do: 'Find the soft spot',
              ask: 'Where might we take something away from them?',
              replies: ['They never turn the ball over', 'They rebound their own misses less than average', 'They shoot too many threes'],
              right: 1,
              why: 'Their ORB% is 25.0 against a league 27.5. The board says nothing about their threes, so do not claim it.',
            },
            {
              do: 'Draft the top line',
              see: 'Hana writes: "The Hawks win by shooting well and keeping the ball. They rebound their misses less than most, so we may be able to get back faster after a shot."',
            },
            {
              do: 'Add the caution',
              see: 'Hana adds a footnote: "Ten games. Their last three opponents were all below .500, so these numbers may flatter them."',
            },
          ],
          record: 'In your own words: what is the one sentence at the top of your page, and what is your caution?',
          after: 'Answer, three numbers, one chart, one caution. A coach can use that before practice.',
        },
      },
      {
        solve: {
          title: 'Turnover rate',
          prompt: 'In a game the Hawks had 14 turnovers, 80 field goal attempts and 20 free throw attempts. Use `TOV ÷ (FGA + 0.44 × FTA + TOV)`. What was their turnover rate, as a percent to one decimal?',
          answer: 13.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            '0.44 × 20 = 8.8. Bottom: 80 + 8.8 + 14.',
            'The bottom is 102.8. Divide 14 by 102.8 and multiply by 100.',
          ],
          solution: '0.44 × 20 = 8.8. 80 + 8.8 + 14 = 102.8 possessions used. 14 ÷ 102.8 = 0.136, or 13.6%.',
          after: 'Thirteen and a half percent. Beside the league\'s 14, that game was about average.',
        },
      },
      {
        solve: {
          title: 'Offensive rebound rate',
          prompt: 'A team grabbed 11 of its own misses, and the opponent got 33 defensive rebounds. ORB% is `ORB ÷ (ORB + opponent DRB)`. What is it, as a percent?',
          answer: 25,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The misses that were available to rebound: 11 + 33 = 44.',
            '11 ÷ 44 = 0.25.',
          ],
          solution: 'Rebounds available: 11 + 33 = 44. 11 ÷ 44 = 0.25, so ORB% is 25%. The team got one in four of its own misses.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new assistant coach why every number on your page sits beside the league average.',
          look: ['league', 'average', 'compare', 'context', 'meaning', 'good'],
          model: 'A number alone does not say if it is good or bad. A turnover rate of 12 means little until you know the league is at 14. Putting each figure beside the league average gives the coach the context to see a strength or a weakness.',
        },
      },
      { pause: 'Any questions? The page looks small, but deciding what to leave off it is most of the skill.' },
      { say: 'Restate the question, pick three numbers, put the answer first, and be honest about what you do not know. That is a real scouting report.' },
    ],
    recap: [
      'Restate the coach\'s question and the deadline before touching data.',
      'The four factors are eFG%, turnover rate, offensive rebound rate and free throw rate; shooting counts most.',
      'Every number sits beside the league average so a strength or weakness is visible.',
      'A one-page report puts the answer first, then three numbers, one chart, a recommendation, a caution and the source.',
    ],
    words: [
      { term: 'four factors', means: 'shooting, turnovers, rebounding and free throws: the four things that decide most games' },
      { term: 'TOV%', means: 'turnover rate: TOV ÷ (FGA + 0.44 × FTA + TOV), a team\'s giveaways per trip' },
      { term: 'ORB%', means: 'offensive rebound rate: the share of its own misses a team rebounds' },
      { term: 'FT rate', means: 'free throw attempts divided by field goal attempts' },
      { term: 'scouting report', means: 'a short summary of how an opponent plays, written for the coach' },
    ],
    homework: {
      deed: 'Write a one-page report on a team you follow for an imaginary coach',
      how: '1. Pick a team and its last ten games from the league site; note the link and date. 2. Work out eFG%, turnover rate, offensive rebound rate and free throw rate (use the totals). 3. Put each beside the league average. 4. On one page write: the answer in one sentence, your three numbers with league averages, one recommendation and one caution. Save it as a document or PDF.',
      link: 'https://www.basketball-reference.com/about/factors.html',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'sa201-10',
    title: 'Getting data and checking its source',
    minutes: 13,
    goals: [
      'Choose a trustworthy source and record where the data came from',
      'Read a data dictionary so you do not misread a column',
      'Run checks that catch typos and double-counted games',
    ],
    steps: [
      {
        say: 'The club manager says: "Build me a season table for our team." Nobody has clean data. Where you get it and how you check it is the job.',
        board: {
          title: 'Getting and Checking Data',
          lines: [
            'Where did it come from?',
            'May we use it, and how?',
            'Does it add up?',
            'Write down what you did',
          ],
        },
      },
      { say: 'Closer to the source is better. The league\'s official site and the team\'s own records come first. A copy of a copy has collected errors.' },
      {
        say: 'Here is how I rank sources, and what I always record about each one.',
        board: {
          title: 'Choosing a source',
          lines: [
            'Official: the league, school or team site',
            'Reference sites: read their notes and definitions',
            'Your own scorebook: then you are the source',
            'Record the link, the date pulled and who made it',
          ],
        },
      },
      { say: 'Next, permission. Many sites let you read stats for your own study but limit copying their tables in bulk or republishing them. Read the terms.' },
      { say: 'If the terms are unclear, use official data, ask the site, or build your own from a scorebook. When you share work, credit the source.' },
      { say: 'One more habit: save the file exactly as you downloaded it, with the date in its name. Then you can always go back to it.' },
      {
        check: {
          ask: 'You want to build a public website that copies a stats site\'s tables in bulk. What do you do first?',
          replies: ['Read its terms of use or ask permission', 'Copy it; stats are facts, so anything goes', 'Remove the source name so nobody objects', 'Change a few numbers so the copy looks new'],
          right: 0,
          why: 'Raw facts may not be owned, but a site\'s collection, format and terms still matter. Read the terms or ask first, and always credit your source.',
        },
      },
      { say: 'Before using any column, read its definition. A data dictionary is a short list saying what each column means and in what units.' },
      {
        say: 'Misreading a column is as bad as a typo. These are the ones that trip people most often in basketball data.',
        board: {
          title: 'A data dictionary',
          lines: [
            'PTS: points scored in the game',
            'FG / FGA: field goals made and tried, threes included',
            '3P / 3PA: threes made and tried',
            'MIN: minutes, sometimes text like 32:15',
            'Blank: did not play, which is not a zero',
          ],
        },
      },
      {
        say: 'Now the checks. Do these every time you load data, before any analysis. A few minutes of checking beats a week of wrong answers.',
        board: {
          title: 'Does it add up?',
          lines: [
            'PTS = 2 × FG + 3P + FT',
            'Team points = sum of its players\' points',
            'Rows = games the team has played',
            'No percentage over 100, no negative counts',
            'Totals match the official season page',
          ],
        },
      },
      { say: 'Why 2 × FG plus 3P? Because FG already counts every made shot as one. Each two is worth two, and each three is worth one more than a two.' },
      {
        check: {
          ask: 'A player\'s row says 8 FG, 2 3P, 4 FT and 21 PTS. Using PTS = 2 × FG + 3P + FT, does the row add up?',
          replies: ['Yes, 21 is correct', 'No, it should be 20', 'No, it should be 22', 'No, it should be 24'],
          right: 2,
          why: '2 × 8 = 16, plus 2 for the threes is 18, plus 4 free throws is 22. The sheet says 21, so one number was mistyped. Go back to the source rather than guess which.',
        },
      },
      { say: 'Come to the stats board. Hana has just imported eleven games for our club, and I want you to audit it with her before anyone uses it.' },
      {
        lab: {
          title: 'Audit the import',
          at: 2,
          intro: 'Come to the stats board. Hana imported the club\'s games this morning, and nobody has checked them yet.',
          steps: [
            {
              do: 'Read the import',
              see: 'The sheet lists twelve rows of games. The league\'s season page says the club has played eleven.',
            },
            {
              do: 'Count the rows',
              ask: 'Twelve rows, eleven games. What do you check first?',
              replies: ['Whether one game is listed twice', 'Whether eleven is a lucky number', 'Nothing; the sheet is the truth'],
              right: 0,
              why: 'An extra row is most often a duplicate. Sort by date and look for the same opponent twice. A double-counted game quietly skews every average.',
            },
            {
              do: 'Check one player row',
              see: 'Reyes: 24 points on 8 FG, 3 threes and 5 free throws. Hana rebuilds it: 16 + 3 + 5 = 24. It adds up.',
            },
            {
              do: 'Check another row',
              ask: 'Okoro: 9 FG, 0 3P, 4 FT and 23 PTS. Does it add up?',
              replies: ['Yes, it is fine', 'No: 18 + 0 + 4 = 22, so recheck the source', 'No: it should be 27'],
              right: 1,
              why: '2 × 9 = 18, no threes, plus 4 free throws is 22. The sheet says 23. Do not fix it by guessing; check the scorebook or the official box score.',
            },
            {
              do: 'Write the source note',
              see: 'Hana adds a notes tab: the link, the date pulled, what she fixed, and what is still unsure. "Next month I will not remember any of it."',
            },
          ],
          record: 'In your own words: the checks you would run on any new dataset, in order.',
          after: 'Row counts, point sums, definitions, source. That routine catches most of what goes wrong.',
        },
      },
      {
        solve: {
          title: 'Rebuild the points',
          prompt: 'A player has 9 field goals made, 2 of them threes, and 5 free throws. Using `PTS = 2 × FG + 3P + FT`, how many points should the row show?',
          answer: 25,
          tolerance: 0.01,
          unit: 'points',
          hints: [
            '2 × 9 = 18 for the field goals.',
            'Add the 2 threes and the 5 free throws to 18.',
          ],
          solution: '2 × 9 = 18. Add 2 for the threes: 20. Add 5 free throws: 25 points.',
          after: 'Twenty-five. If the sheet says anything else, there is a typo to chase.',
        },
      },
      {
        code: {
          title: 'Write a source note',
          kind: 'write',
          prompt: 'Write a source note of three or four sentences for a tab of game data. Say where it came from, the date you pulled it, one thing you fixed, and one thing you could not confirm.',
          starter: 'Data from the internet.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the source (league, official, page, site, scorebook)', uses: '\\b(league|official|page|site|scorebook|team)\\b', flags: 'i' },
            { name: 'Gives a date or a number', uses: '\\d' },
            { name: 'Says what was fixed (fixed, removed, converted, corrected)', uses: '\\b(fixed|removed|converted|corrected|deleted)\\b', flags: 'i' },
            { name: 'Admits something unconfirmed (could not, unsure, does not match, flagged)', uses: '\\b(could not|unsure|not sure|does not match|doesn\'t match|flagged|unconfirmed|unclear)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: the source and the date you pulled it.',
            'Then what you fixed, then what you could not confirm.',
          ],
          solution: 'I pulled this table from the league\'s official team page on March 3. I removed one duplicate row for game 7 and converted minutes to decimals. The points in the game 9 row do not match the box score, so I flagged it as unconfirmed.',
          review: 'The note should name the source and date, say what was changed, and be honest about one remaining doubt.',
          after: 'Someone six months from now can trust that table because of that note.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four questions to ask of any dataset before you use it.',
          example: 'Where from? May I use it? Do the pieces add up? What did I change?',
        },
      },
      { pause: 'Any questions? Data checking feels like housekeeping, but it is where trust in your work comes from.' },
      { say: 'Source, permission, definitions, checks, notes. Do those five and anyone can rely on what you hand them.' },
    ],
    recap: [
      'Prefer official or first-hand sources, and record the link, the date pulled and who made the data.',
      'Read the terms of use and credit the source; when unsure, ask or use official data.',
      'Read the data dictionary: PTS = 2 × FG + 3P + FT because FG already includes threes.',
      'Check row counts, point sums and ranges, and keep a note of what you changed and what you could not confirm.',
    ],
    words: [
      { term: 'data dictionary', means: 'a list saying what each column of a dataset means and in what units' },
      { term: 'duplicate', means: 'the same record entered twice, which double-counts it' },
      { term: 'terms of use', means: 'a site\'s rules for how its data may be used, copied or shared' },
      { term: 'validation', means: 'checking that data is internally consistent and matches an outside source' },
      { term: 'provenance', means: 'a record of where data came from and what was done to it' },
    ],
    homework: {
      deed: 'Audit a real dataset and write its source note',
      how: '1. Download or copy a game log of ten or more games from an official or reference site, read its terms of use and keep it for your own study, and read its glossary. 2. Count the rows against the number of games played. 3. Pick three player or game rows and rebuild the points from the pieces. 4. Write a three-sentence source note: link and date, what you fixed, what you could not confirm. Save the sheet with the note on its own tab.',
      link: 'https://www.basketball-reference.com/about/glossary.html',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'sa201-11',
    title: 'Comparing two players for one roster spot',
    minutes: 13,
    goals: [
      'Compare two players on the same base: rates, efficiency and playing time',
      'Shrink small samples before comparing, and report the result honestly',
      'Say what the box score cannot see before a coach decides',
    ],
    steps: [
      {
        say: 'A coach has one roster spot left and two guards to choose from. She asks: "Give me the numbers on Tavo and Reese." Numbers help; they do not decide.',
        board: {
          title: 'Comparing Two Players',
          lines: [
            'The question is a decision, not a ranking',
            'Put them on the same base',
            'Adjust for small samples',
            'Say what the numbers cannot see',
          ],
        },
      },
      { say: 'Step one is a fair base. Per-36 scoring, true shooting and turnovers per 36 put a starter and a reserve on a level floor.' },
      { say: 'Use the same stats and the same stretch of games for both players. If you compare one on his best month, the comparison is already unfair.' },
      {
        say: 'I make a little comparison card for each player. Everything a coach might ask goes on it, including the sample behind each number.',
        board: {
          title: 'A comparison card',
          lines: [
            'Points, assists, turnovers per 36',
            'True shooting %',
            'Minutes played: the size of the sample',
            'Role: starter or reserve, position',
            'Not shown: defense, fit, health',
          ],
        },
      },
      { say: 'The last line matters. A box score is weak on defense and says nothing about fit, leadership or injuries. Your numbers cover only part of the picture.' },
      {
        check: {
          ask: 'Player X scores 14 points in 32 minutes. Player Y scores 10 points in 18 minutes. Who scores faster per minute?',
          replies: ['X, because 14 is more than 10', 'Y: 20.0 per 36 minutes against 15.8', 'They are exactly equal', 'It cannot be told from this'],
          right: 1,
          why: 'X: 14 ÷ 32 × 36 = 15.75. Y: 10 ÷ 18 × 36 = 20.0. Per minute, Y scores faster. Whether that holds over more minutes is the next question.',
        },
      },
      { say: 'And that is the trap. Y\'s 20 per 36 rests on 18 minutes a game, perhaps against tired reserves. A fast rate on a thin base is not a fast player.' },
      {
        say: 'So shrink the shooting before comparing. Here are the three-point numbers for the two guards, with the league at .350 and k = 100.',
        board: {
          title: 'Shrink the threes',
          lines: [
            'Tavo: 9 of 18 = .500',
            'Reese: 80 of 220 = .364',
            'Tavo: (9 + 35) ÷ 118 = .373',
            'Reese: (80 + 35) ÷ 320 = .359',
          ],
        },
      },
      { say: 'Raw, Tavo looks like a far better shooter. Shrunk, they are within about a point and a half. Tavo\'s edge shrank from 13.6 points to 1.4.' },
      {
              say: 'Here is how a finished recommendation reads, in five short lines. We will check it against the table in a moment.',
              board: {
                title: 'The recommendation',
                lines: [
                  'Lean: Reese is the safer pick',
                  'Why: 900 minutes of evidence against 120',
                  'Shooting: Tavo .373, Reese .359 once shrunk: close',
                  'Unsure: Tavo\'s role and opponents',
                  'Next: give Tavo a trial stretch in practice',
                ],
              },
            },
      {
        check: {
          ask: 'After shrinking, Tavo is .373 and Reese is .359. What is the honest report on their shooting?',
          replies: ['Tavo is clearly the better shooter', 'Reese is clearly the better shooter', 'Close: Tavo leans ahead, but on far less evidence', 'The numbers cannot be used at all'],
          right: 2,
          why: 'The gap is small and Tavo\'s number rests on 18 shots against 220. Say it is close, say which way it leans and say what would change that.',
        },
      },
      { say: 'Your report ends with a lean, how sure you are, and what the coach should still check: film, practice, a trial stretch of minutes.' },
      { say: 'Come to the demonstration table. Hana has set out the two players\' cards. Let us run the comparison from start to finish.' },
      {
        lab: {
          title: 'Two guards, one roster spot',
          at: 0,
          intro: 'Come to the demonstration table. Hana has laid out a card for each guard. We will compare them the way a coach would want.',
          steps: [
            {
              do: 'Read the two cards',
              see: 'Tavo: 48 points in 120 minutes, 14.4 per 36. Reese: 275 points in 900 minutes, 11.0 per 36.',
            },
            {
              do: 'Compare the rates',
              ask: 'Who scores more per 36 minutes?',
              replies: ['Tavo, 14.4 against 11.0', 'Reese, 11.0 against 14.4', 'They tie'],
              right: 0,
              why: 'Tavo\'s per-36 number is higher: 14.4 against 11.0. That is only the first question.',
            },
            {
              do: 'Check the sample',
              ask: 'Reese has 900 minutes and Tavo 120. Whose per-36 number do you trust more?',
              replies: ['Tavo\'s, because it is bigger', 'Reese\'s: 7.5 times the minutes behind it', 'Neither can be trusted'],
              right: 1,
              why: '900 ÷ 120 = 7.5. Reese\'s number rests on far more playing time, so it is much less likely to be luck. Tavo\'s might be real, but it is not yet proven.',
            },
            {
              do: 'Read the context notes',
              see: 'Hana adds: most of Tavo\'s minutes came in blowouts against weak teams. Reese guarded the other side\'s best scorer all year. "The box score cannot see that."',
            },
            {
              do: 'Choose the honest sentence',
              ask: 'Which sentence would you give the coach?',
              replies: ['Pick Tavo; he scores more', 'Reese is the safer pick on the evidence; Tavo deserves a longer look in practice', 'Flip a coin', 'The numbers decide the whole thing'],
              right: 1,
              why: 'It names the lean, says why, and gives a way to settle the doubt. The numbers inform the coach; they do not make the decision.',
            },
          ],
          record: 'In your own words: what would you tell the coach, and what else would you ask her to check?',
          after: 'The best report leaves the coach better informed, not instructed.',
        },
      },
      {
        solve: {
          title: 'A short-minutes rate',
          prompt: 'A guard scored 120 points in 410 minutes. What is that per 36 minutes? Give one decimal.',
          answer: 10.5,
          tolerance: 0.1,
          unit: 'points per 36',
          hints: [
            '120 ÷ 410 is about 0.2927 points a minute.',
            '0.2927 × 36 is about 10.5.',
          ],
          solution: '120 ÷ 410 = 0.2927 points a minute. Times 36 is 10.54, so 10.5 points per 36.',
        },
      },
      {
        solve: {
          title: 'Shrink a three-point rate',
          prompt: 'A guard has made 30 of 80 threes. The league rate is .350, and you shrink with `(makes + k × league) ÷ (attempts + k)` using k = 100. What is his shrunk rate to three decimals?',
          answer: 0.361,
          tolerance: 0.002,
          hints: [
            'k × league = 100 × 0.350 = 35. Add 30 makes to get 65.',
            'attempts + k = 80 + 100 = 180. Divide 65 by 180.',
          ],
          solution: '30 + 35 = 65. 80 + 100 = 180. 65 ÷ 180 = .361. His raw .375 shrinks a little toward the league .350.',
        },
      },
      {
        explain: {
          ask: 'Explain to a coach why you will not say "Tavo is better" from these numbers, even though his rate is higher.',
          look: ['sample', 'minutes', 'luck', 'context', 'evidence', 'more'],
          model: 'Tavo\'s rate rests on 120 minutes, mostly against weak teams, so luck could explain it. Reese\'s rests on far more minutes and tougher assignments. The honest answer is that it is close, with a lean to the safer record, and that practice and film should help decide.',
        },
      },
      { pause: 'Any questions? Be careful with one thing: players are people, and a sheet of numbers should never be the last word on one.' },
      { say: 'Same base, shrink the small samples, say what the numbers cannot see. Then hand the decision back to the coach. That is the honest way to do this job.' },
    ],
    recap: [
      'Compare players on the same base, per 36 and true shooting, and always show the minutes behind each number.',
      'A fast rate on few minutes is weak evidence; shrink small samples toward the league average before comparing.',
      'Box scores miss defense, fit, health and the quality of opponents, so say so in the report.',
      'Give a lean, a confidence level and what to check next; the coach decides.',
    ],
    words: [
      { term: 'comparison card', means: 'a one-glance summary of a player: rates, efficiency, minutes and role' },
      { term: 'sample behind a number', means: 'how many minutes or attempts a statistic rests on' },
      { term: 'context', means: 'facts a statistic cannot show: opponent quality, role, defense, health' },
      { term: 'confidence level', means: 'a plain statement of how sure you are, such as a lean or a firm result' },
      { term: 'strength of schedule', means: 'how good a player\'s or team\'s opponents were' },
    ],
    homework: {
      deed: 'Compare two real players for a pretend roster spot, honestly',
      how: '1. Choose two players at one position from any team you follow and note their season minutes. 2. Put both on one comparison card: a per-36 or per-90 rate, one efficiency measure and the minutes. 3. Shrink one shooting or scoring percentage toward the league average with k = 100. 4. Write five sentences for a pretend coach: the lean, how sure you are, and three things the numbers cannot see.',
      link: 'https://www.basketball-reference.com/about/glossary.html',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'sa201-12',
    title: 'Reporting to a coach and handling athlete data',
    minutes: 13,
    goals: [
      'Give a three-minute brief that leads with the answer',
      'Say a change in percent or in points without confusing the two',
      'Handle athlete data with permission, care and respect',
    ],
    steps: [
      {
        say: 'It is 2:50 and practice starts at three. The head coach says: "You have three minutes. What did you find?" This is the part people remember.',
        board: {
          title: 'Reporting and Responsibility',
          lines: [
            'Bottom line first',
            'Numbers a coach can say in a sentence',
            'Say how sure you are',
            'Protect the people in the data',
          ],
        },
      },
      {
        say: 'A good three-minute brief has five parts, and none of them is a tour of your spreadsheet. Copy them.',
        board: {
          title: 'The three-minute brief',
          lines: [
            'The answer, in one sentence',
            'Two numbers that back it',
            'One thing to do about it',
            'What you are not sure of',
            'Offer the page, then stop talking',
          ],
        },
      },
      { say: 'The first line is the "bottom line up front." If the coach is pulled away after ten seconds, she still has your most important sentence.' },
      { say: 'Practice it out loud with a stopwatch. If it runs over three minutes, cut your third number and keep the answer.' },
      { say: 'Next, say numbers in coach language. "Net rating delta of 3.1" means nothing on a sideline. "About three points better per game" does.' },
      {
        check: {
          ask: 'A team\'s turnover rate fell from 16 percent to 12 percent. Which is the best way to say it to a coach?',
          replies: ['Their TOV% regressed negatively by 25 percent', 'Giveaways fell from 16 to 12 per 100 trips, about four fewer a game', 'The turnover distribution shifted to the left', 'It is better now'],
          right: 1,
          why: 'It gives both numbers, the unit and what it means in a game. The first and third are jargon; the fourth gives the coach nothing to act on.',
        },
      },
      {
        say: 'Careful with percent. 16 percent to 12 percent is four percentage points, and also a 25 percent drop. Both are true, so say which you mean.',
        board: {
          title: 'Points or percent?',
          lines: [
            'Rate fell from 16% to 12%',
            'Change in points: 16 − 12 = 4 points',
            'Relative change: 4 ÷ 16 = 25% fewer',
            'Say "points" or "percent," never just "percent"',
          ],
        },
      },
      { say: 'Then say how sure you are, in words: "That could be luck." "A lean, not a fact." "Give me ten more games." Coaches respect that over false certainty.' },
      { say: 'Now the responsibility. Athletes\' data is about real people, and some of it is private: injuries, weight, sleep, heart rate from a wearable.' },
      {
        say: 'Here is the standard I hold myself to. Your school, league or employer may have stricter rules, and you follow those too.',
        board: {
          title: 'Handling athlete data',
          lines: [
            'Collect only what the question needs',
            'Get permission; know who owns the data',
            'Share with people who need it, and no one else',
            'Store it safely: passwords, no public links',
            'Never use data to shame a player',
          ],
        },
      },
      { say: 'In the U.S., FERPA protects student records at schools, and health information has its own rules. Ask the athletic department what applies.' },
      {
        check: {
          ask: 'A teammate asks you to post a chart of every player\'s weight and injury history, with names, in a public group. What do you do?',
          replies: ['Post it; stats are public anyway', 'Post it with first names only', 'Post it, but blur the injury column', 'Decline: it is sensitive, so share only with permission and with those who need it'],
          right: 3,
          why: 'Health and body data is private, and a public group is not who needs it. Ask the athletes and the staff first, and share the least that serves the purpose.',
        },
      },
      { say: 'Honest reporting: show your work. Say which games you used, never pick the stretch with the best story, and say when it is unclear.' },
      {
        solve: {
          title: 'Points or percent?',
          prompt: 'A team\'s turnover rate fell from 16% to 12%. By what percent did the rate fall, relative to where it started?',
          answer: 25,
          tolerance: 0.1,
          unit: '% fewer',
          accept: ['-25', '25%', '-25%'],
          hints: [
            'The change is 16 − 12 = 4 points.',
            'Relative change is 4 ÷ 16.',
          ],
          solution: 'The change is 4 percentage points. 4 ÷ 16 = 0.25, so the rate fell by 25 percent of its starting value.',
          after: 'Four points, or twenty-five percent. Know which one you are saying.',
        },
      },
      {
        solve: {
          title: 'Giveaways a game',
          prompt: 'Turnovers fell from 16 to 12 per 100 trips. A typical game has 96 trips. About how many fewer turnovers per game is that? Give two decimals.',
          answer: 3.84,
          tolerance: 0.05,
          unit: 'turnovers',
          hints: [
            'The drop is 4 turnovers per 100 trips, or 0.04 per trip.',
            '0.04 × 96 = 3.84.',
          ],
          solution: '16 − 12 = 4 fewer per 100 trips. 4 ÷ 100 × 96 trips = 3.84 fewer turnovers a game, about four.',
        },
      },
      {
        code: {
          title: 'The email before Saturday',
          kind: 'write',
          prompt: 'Write a short email to a head coach. The Hawks turn the ball over on 12 of every 100 trips, against a league average of 14, over their last ten games. Open with the answer, use the number, say how sure you are and suggest what to do.',
          starter: 'Hi Coach,',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Uses the number 12', uses: '\\b12\\b' },
            { name: 'Says how sure (only, ten games, lean, may, might, not sure, early)', uses: '\\b(only|ten games|lean|may|might|not sure|early|small)\\b', flags: 'i' },
            { name: 'Suggests what to do (should, try, plan, suggest, recommend)', uses: '\\b(should|try|plan|suggest|recommend|could)\\b', flags: 'i' },
            { name: 'No false certainty (clearly, obviously, definitely, guarantee)', lacks: '\\b(clearly|obviously|definitely|guarantee|guaranteed|certainly)\\b', flags: 'i' },
          ],
          hints: [
            'Put the answer in the first sentence, then the number, then your caution.',
            'End with what you suggest, and offer the one-page sheet.',
          ],
          solution: 'Hi Coach, the Hawks protect the ball well, so we should not expect many free giveaways from them on Saturday. They turn it over on 12 of every 100 trips, against a league average of 14, over their last ten games. That is only ten games, so treat it as a lean and not a fact, and plan to earn our points in the half court. I have a one-page sheet if you want it.',
          review: 'The email should lead with the answer, give the 12 against 14, admit that ten games is a small sample and suggest an action, without overclaiming.',
          after: 'The answer first, the number, the caution and the suggestion. That email takes a coach thirty seconds.',
        },
      },
      {
        note: {
          prompt: 'In your own words: your three-minute brief in five lines, answer first.',
          example: 'Answer. Two numbers. One action. What I am unsure of. The page is ready.',
        },
      },
      { pause: 'Any questions? The tools in this unit are small, but they are what separates a person who knows numbers from one who is useful to a team.' },
      { say: 'Lead with the answer, say numbers in plain words, admit what you do not know, and treat the people in the data with respect. That is the job.' },
    ],
    recap: [
      'A three-minute brief gives the answer first, two numbers, one action, what you are unsure of, and offers the page.',
      'Say numbers in coach language and say whether a change is in percentage points or percent of the starting value.',
      'Say how sure you are in plain words, and never pick the stretch that makes the best story.',
      'Athletes\' data is private: collect only what you need, get permission, share narrowly, store it safely and follow school and league rules.',
    ],
    words: [
      { term: 'bottom line up front', means: 'putting the main answer in the first sentence of a brief or email' },
      { term: 'percentage points', means: 'the plain difference between two percentages, such as 16% to 12% being 4 points' },
      { term: 'relative change', means: 'a change as a share of the starting value: 4 ÷ 16 = 25%' },
      { term: 'cherry-picking', means: 'choosing only the games or stretch that support the story you want to tell' },
      { term: 'FERPA', means: 'the U.S. federal law protecting the privacy of student education records' },
    ],
    homework: {
      deed: 'Write and send a three-minute brief about a real sports question',
      how: '1. Pick a real question about a team you follow and answer it from ten or more games. 2. Write the brief in five lines: the answer, two numbers, one action, what you are unsure of, and where the page is. 3. Check that every percent change says points or percent. 4. Send it as a message or email to a friend or family member who follows the team, and ask what they would do with it. Keep the reply.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'sa201-13',
    title: 'Your project: plan a season report',
    minutes: 13,
    goals: [
      'Choose a team and a question that data you can reach can answer',
      'Estimate how many games you need and plan the columns',
      'Write your prediction down before you look at any numbers',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will build one real piece of work, on a team you follow, that you can keep and show to anyone.',
        board: {
          title: 'Your Project: The Season Report',
          lines: [
            'One team, one question, one page',
            'Plan it, build it, check it, finish it',
            'Done in four sittings of homework',
            'Yours to keep and to show',
          ],
        },
      },
      { say: 'The team can be a pro, college or school team, or your own club or rec league if someone keeps its scores. Any sport works.' },
      { say: 'The question is what makes it a project. A good one is specific, answerable with data you can get, and something a coach might actually want to know.' },
      {
        say: 'Here are good questions beside a bad one. Notice that the good ones compare two things.',
        board: {
          title: 'Good questions',
          lines: [
            'Do we score more at home than away?',
            'Did we improve after the lineup change?',
            'Do we win when we win the turnover battle?',
            'Weak: "Are we good?" (good at what, by what?)',
          ],
        },
      },
      { say: 'Now ask whether the data is within reach. An official game log for ten or more games is the usual source. Note the link and the date you pull it.' },
      { say: 'Then plan the sample. How many games do you need? A rate is good to about plus or minus one over the square root of n.' },
      {
        say: 'Turn that around to plan. If you want a shooting rate good to within three points, here is how many attempts and games it takes.',
        board: {
          title: 'Plan the sample',
          lines: [
            'Margin m needs about n = (1 ÷ m)² attempts',
            'm = 0.03 → n = (1 ÷ 0.03)² = about 1,111',
            'A team takes about 85 shots a game',
            '1,111 ÷ 85 = about 13 games',
          ],
        },
      },
      { say: 'It is a rough guide, but it is honest. If you only have six games, you can still do the project. You just call the result a lean, never a proof.' },
      { say: 'A home-away gap is noisier than either rate alone, so plan for about twice the games on each side.' },
      {
        check: {
          ask: 'A team takes about 60 shots a game and you have 6 games, so about 360 attempts. Roughly what margin does that give a shooting rate?',
          replies: ['Within 1 point', 'Within 5 points', 'Within 10 points', 'Within 25 points'],
          right: 1,
          why: 'The margin is about 1 ÷ √360 = 1 ÷ 19, which is a little over 5 points. Six games is thin, so the report must say so.',
        },
      },
      {
        say: 'Next, list the columns you need before you pull anything. Only the ones your question uses. Every extra column is one more place for an error.',
        board: {
          title: 'Your columns',
          lines: [
            'Date, opponent, home or away',
            'Points for, points against',
            'FG, 3P, FGA, FT, FTA',
            'TOV, ORB, and opponent DRB',
            'Another sport? Choose its own columns',
          ],
        },
      },
      { say: 'Last, a habit that keeps you honest: write your prediction down before you see the numbers. "I expect home shooting to be about three points better."' },
      {
        check: {
          ask: 'Why write down your prediction before you look at the data?',
          replies: ['It makes the formulas run faster', 'It guarantees the result matches your guess', 'So you can tell later whether you bent the story to fit the numbers', 'A league rule requires it'],
          right: 2,
          why: 'If you only write the story after seeing the result, you can always make it fit. A dated prediction, with what would prove you wrong, keeps you honest.',
        },
      },
      { say: 'Come to the demonstration table. Hana is planning her own project, and her first draft question has problems. Let us fix it with her.' },
      {
        lab: {
          title: 'Plan a project with Hana',
          at: 0,
          intro: 'Come to the demonstration table. Hana has a draft question for her own season report and wants a second pair of eyes.',
          steps: [
            {
              do: 'Read her draft',
              see: 'Hana\'s draft question reads: "Are the Hawks good?" She has the official game log open, with fourteen games.',
            },
            {
              do: 'Sharpen the question',
              ask: 'Which version can she actually answer?',
              replies: ['Are the Hawks good?', 'Do the Hawks shoot better at home than away this season?', 'Who is the best player in the league?'],
              right: 1,
              why: 'It compares two things, names the measure and uses data she has. "Good" has no measure, and the whole league is far outside her log.',
            },
            {
              do: 'Count the sample',
              ask: 'Seven home games and seven away, about 85 shots each: roughly 600 shots a side. About what margin on shooting?',
              replies: ['Within 1 point', 'Within 4 points', 'Within 15 points'],
              right: 1,
              why: '1 ÷ √600 is about 0.04, so around 4 points. A gap of 3 points would be hard to tell from luck, and she must say so.',
            },
            {
              do: 'Write the prediction',
              see: 'On a dated sticky note: "I expect home eFG% about 3 points better. If the gap is under 1 point, I was wrong."',
            },
            {
              do: 'Trim the columns',
              ask: 'Which of these does her question not need?',
              replies: ['Home or away', 'Field goal attempts', 'The mascot\'s name'],
              right: 2,
              why: 'Home or away and shot attempts are the heart of the question. The mascot is not a column of anything. Keep only what the question uses.',
            },
          ],
          record: 'In your own words: your own question, your source and your prediction.',
          after: 'A sharp question, a known sample and a written prediction. That is a plan.',
        },
      },
      {
        solve: {
          title: 'How many games?',
          prompt: 'You want a shooting rate good to within 3 points. Use `n = (1 ÷ m)²` attempts with m = 0.03. A team takes 85 shots a game. About how many games do you need? Give one decimal.',
          answer: 13.1,
          tolerance: 0.2,
          unit: 'games',
          hints: [
            '1 ÷ 0.03 is about 33.3. Square it for the attempts.',
            'The attempts are about 1,111. Divide by 85.',
          ],
          solution: '(1 ÷ 0.03)² = 1,111 attempts. 1,111 ÷ 85 = 13.1 games, so about thirteen.',
        },
      },
      {
        solve: {
          title: 'The cheaper margin',
          prompt: 'For a rate good to within 5 points you need 400 attempts. At 85 shots a game, how many games is that? Give one decimal.',
          answer: 4.7,
          tolerance: 0.1,
          unit: 'games',
          hints: [
            '400 attempts divided by 85 a game.',
            '400 ÷ 85 is a little under 5.',
          ],
          solution: '400 ÷ 85 = 4.7 games. A looser margin of 5 points takes under five games, while 3 points takes thirteen.',
        },
      },
      {
        code: {
          title: 'Question and prediction',
          kind: 'write',
          prompt: 'Write your project\'s question and your prediction in two sentences. State the question about one team, give a number in your prediction, and say what result would show you were wrong. (Use the Hawks if you have no team yet.)',
          starter: 'My question:',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'The question ends with a question mark', uses: '\\?' },
            { name: 'Gives a number in the prediction', uses: '\\d' },
            { name: 'Says what you expect', uses: '\\b(expect|predict|think|guess|bet)\\b', flags: 'i' },
            { name: 'Says what would prove you wrong', uses: '\\b(wrong|if the gap|under|below|less than|fewer than)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: the question about one team, comparing two things.',
            'Second sentence: "I expect ___ about ___ points higher, and I was wrong if ___."',
          ],
          solution: 'Do the Hawks shoot better at home than away this season? I expect their eFG% to be about 3 points higher at home, and I was wrong if the gap is under 1 point.',
          review: 'The writing should have a specific question, a numbered prediction and a stated condition for being wrong.',
          after: 'Keep that sentence. In lesson fifteen you will check your report against it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the five things in your plan.',
          example: 'Team, question, source and date, columns, prediction with what would prove me wrong.',
        },
      },
      { pause: 'Any questions about choosing a team or a question? This is the right moment, because everything after it depends on the plan.' },
      { say: 'A sharp question, a known sample, a column list and a prediction. Do those four for homework and the next three lessons will go smoothly.' },
    ],
    recap: [
      'A good project question compares two things, names a measure and uses data you can get.',
      'A rate needs about (1 ÷ margin)² attempts: ±3 points takes about thirteen games, ±5 about five.',
      'List only the columns your question needs, and note your source and the date.',
      'Write a dated prediction, and what would prove you wrong, before looking at the numbers.',
    ],
    words: [
      { term: 'project question', means: 'a specific question about two things that your data can answer' },
      { term: 'sample plan', means: 'working out in advance how many games or attempts you need for a margin you can live with' },
      { term: 'prediction', means: 'what you expect to find, written down before looking at the data' },
      { term: 'game log', means: 'a table with one row per game, usually from an official site' },
      { term: 'lean', means: 'a result you report as suggestive but not proven, usually because the sample is small' },
    ],
    homework: {
      deed: 'Write your season-report plan: team, question, source, columns, prediction',
      how: '1. Choose the team and write your question about two things. 2. Find the official game log, copy its link and note today\'s date. 3. List the columns your question needs. 4. Estimate the games you need from n = (1 ÷ margin)² and your team\'s shots a game. 5. Write your prediction with a number and what would prove you wrong. Put all of it on one page and keep it.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'sa201-14',
    title: 'Your project: build the sheet and the numbers',
    minutes: 13,
    goals: [
      'Set up raw, clean, summary and notes tabs for your project',
      'Write formulas that compute a metric for each game',
      'Split a season by home and away with total-over-total rates',
    ],
    steps: [
      {
        say: 'Today you build. Your plan from last lesson tells you the columns, and the habits from unit two tell you how to keep the sheet trustworthy.',
        board: {
          title: 'Build It',
          lines: [
            'Raw tab, clean tab, summary tab',
            'One formula per metric, filled down',
            'Rates come from totals',
            'Write down what you change',
          ],
        },
      },
      {
        say: 'Four tabs, each with one job. This layout is how professionals keep a project that someone else can audit later.',
        board: {
          title: 'Your four tabs',
          lines: [
            'raw: pasted data, never edited',
            'clean: fixed data, one game per row',
            'summary: the few numbers for your page',
            'notes: source, date, and what you changed',
          ],
        },
      },
      { say: 'Paste the game log into raw first. Copy it to clean, fix text numbers and minutes, delete duplicates and check the row count against the games played.' },
      { say: 'Then add a column for each metric, one formula in the first row, filled down. Home or away gets its own column with an H or an A in each row.' },
      {
              check: {
                ask: 'You want the home points average. Home or away is in column K, points in column B. Which formula averages only the home rows?',
                replies: ['=AVERAGEIF(K2:K15,"H",B2:B15)', '=AVERAGE(K2:K15)', '=COUNTIF(K2:K15,"H")', '=SUM(B2:B15)'],
                right: 0,
                why: 'AVERAGEIF looks down column K for "H" and averages the matching points in column B. The others average the wrong column, count games or add everything.',
              },
            },
      {
        say: 'Say your columns are A date, B points, C field goals, D threes, E attempts, F free throw attempts, G turnovers, H offensive rebounds.',
        board: {
          title: 'Per-game formulas',
          lines: [
            'eFG%   =(C2+0.5*D2)/E2',
            'Poss   =E2-H2+G2+0.44*F2',
            'ORtg   =B2/(E2-H2+G2+0.44*F2)*100',
            'Home or away: type H or A in column K',
            'Drag the corner down to fill',
          ],
        },
      },
      { say: 'The per-game column is for looking at games. The season number never comes from averaging that column. It comes from totals.' },
      {
        check: {
          ask: 'Your summary tab needs the season eFG%. Which is correct?',
          replies: ['The average of the eFG% column', 'The maximum of the eFG% column', '(SUM of FG + 0.5 × SUM of 3P) ÷ SUM of FGA', 'The median of the FG column'],
          right: 2,
          why: 'Add the makes (with the threes\' half), add the attempts and divide once. An average of game rates treats a small game as big as a large one.',
        },
      },
      {
        say: 'To split by home and away, use SUMIFS. It adds only the rows that match. Do it for the top and the bottom of the ratio separately, then divide.',
        board: {
          title: 'Split by home and away',
          lines: [
            '=SUMIFS(C2:C15,K2:K15,"H")      home makes',
            '=SUMIFS(E2:E15,K2:K15,"H")      home attempts',
            'Home rate = the first sum ÷ the second',
            'Do the same with "A" for away',
            'Never average the game rates',
          ],
        },
      },
      { say: 'Build the charts you planned, too. A bar chart of home against away, from zero, is the usual one. A rolling-average line shows the drift.' },
      { say: 'Keep a log as you work. Every fix goes on the notes tab as one line with the date. If you cannot redo your own steps, no one can trust the result.' },
      { say: 'One more safeguard: protect the sheet. Lock the raw tab if you can, and keep a second copy elsewhere, so one slip cannot cost you the project.' },
      { say: 'Come to the demonstration table. Hana has her fourteen games cleaned and wants to build the summary tab. Let us do it with her.' },
      {
        lab: {
          title: 'Build the summary tab',
          at: 0,
          intro: 'Come to the demonstration table. Hana has fourteen clean games, seven home and seven away, and needs a summary tab.',
          steps: [
            {
              do: 'Total the home games',
              see: 'SUMIFS gives home totals for seven games: 273 field goals, 63 threes, 595 attempts.',
            },
            {
              do: 'Work out home eFG%',
              ask: 'Home eFG% = (273 + 0.5 × 63) ÷ 595. What is it?',
              replies: ['51.2%', '45.9%', '53.0%'],
              right: 0,
              why: '273 + 31.5 = 304.5, and 304.5 ÷ 595 = 51.2%. The 45.9% is plain FG%, with no credit for threes.',
            },
            {
              do: 'Total the away games',
              see: 'Away totals: 253 field goals, 54 threes, 588 attempts. (253 + 27) ÷ 588 = 47.6%. The gap is 3.6 points.',
            },
            {
              do: 'Check the averaging trap',
              ask: 'Hana\'s first try averaged the fourteen game eFG% values. Which goes on the page?',
              replies: ['The total-over-total numbers', 'Whichever looks bigger', 'The average of the game rates'],
              right: 0,
              why: 'Total over total counts every shot equally. The average of game rates lets a low-volume game count as much as a high-volume one.',
            },
            {
              do: 'Log it',
              see: 'Hana types on the notes tab: "Home/away eFG% by SUMIFS totals, 14 games, official game log, pulled today." One line, dated.',
            },
          ],
          record: 'In your own words: the steps you will follow to build your own summary tab.',
          after: 'Four tabs, totals not averages, a note for every step. Now do it with your team.',
        },
      },
      {
        solve: {
          title: 'Away eFG%',
          prompt: 'In away games a team made 253 field goals, 54 of them threes, on 588 attempts. What is its eFG%, as a percent to one decimal?',
          answer: 47.6,
          tolerance: 0.1,
          unit: '%',
          hints: [
            '0.5 × 54 = 27. Add it to 253.',
            '280 ÷ 588 = 0.476.',
          ],
          solution: '253 + 27 = 280. 280 ÷ 588 = 0.476, so 47.6%.',
        },
      },
      {
        solve: {
          title: 'One game\'s offensive rating',
          prompt: 'In one game a team scored 104 points on 85 FGA, 10 ORB, 13 TOV and 22 FTA. Estimate possessions with `FGA − ORB + TOV + 0.44 × FTA`, then find its points per 100 possessions to one decimal.',
          answer: 106.5,
          tolerance: 0.1,
          unit: 'points per 100',
          hints: [
            'Possessions: 85 − 10 + 13 + 0.44 × 22 = 97.68.',
            '104 ÷ 97.68 × 100.',
          ],
          solution: '85 − 10 + 13 = 88. 0.44 × 22 = 9.68. 88 + 9.68 = 97.68 possessions. 104 ÷ 97.68 × 100 = 106.5.',
        },
      },
      {
        explain: {
          ask: 'Explain why your project keeps a raw tab, a clean tab, a summary tab and a notes tab, instead of one sheet.',
          look: ['raw', 'clean', 'original', 'audit', 'notes', 'redo'],
          model: 'The raw tab keeps the original so I can start over. The clean tab holds the fixed data. The summary holds the few numbers for the page. The notes record every change, so I or anyone else can audit and redo the work.',
        },
      },
      { pause: 'Any questions? Sheet problems are the ones people get stuck on, so ask now, and then build yours before the next lesson.' },
      { say: 'Raw, clean, summary and notes. A formula per metric, totals not averages. By the next lesson you should have numbers to check.' },
    ],
    recap: [
      'Keep four tabs: raw, clean, summary and notes, and never edit the raw tab.',
      'Compute per-game metrics with one formula filled down, but build season numbers from totals.',
      'SUMIFS adds only matching rows, so divide a home total by a home total for a home rate.',
      'Log every fix on the notes tab with a date so your work can be audited and redone.',
    ],
    words: [
      { term: 'summary tab', means: 'the tab holding only the few numbers that go on your final page' },
      { term: 'fill down', means: 'copying a formula down a column so each row uses its own values' },
      { term: 'SUMIFS', means: 'a spreadsheet formula that adds only the rows meeting one or more conditions' },
      { term: 'audit trail', means: 'the notes that let someone else see and repeat each step you took' },
      { term: 'home and away split', means: 'a comparison of the same measure over home games and over away games' },
    ],
    homework: {
      deed: 'Build your season sheet: four tabs, per-game formulas and a home/away split',
      how: '1. Open Google Sheets. Paste your game log into a tab named raw and copy it to clean. 2. Fix text numbers, minutes and duplicates, and check the row count. 3. Add a column for one rate (such as eFG% or points per possession) with one formula filled down. 4. On a summary tab compute the season rate and the home and away rates from SUMIFS totals. 5. Log every fix on a notes tab with the date.',
      link: 'https://support.google.com/docs/answer/63824',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'sa201-15',
    title: 'Your project: check it and improve it',
    minutes: 13,
    goals: [
      'Audit your sheet against the official numbers',
      'Judge whether a gap between two groups is bigger than luck',
      'Improve your chart until a stranger reads it right in ten seconds',
    ],
    steps: [
      {
        say: 'Your first draft is probably wrong somewhere. That is not a failure, it is normal. Analysts check before they show anything to anyone.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Audit the numbers',
            'Test the finding against luck',
            'Fix the chart',
            'Ask a stranger',
          ],
        },
      },
      {
        say: 'Start with the audit. These five checks catch most errors, and you have met every one of them. Run them in order.',
        board: {
          title: 'The audit',
          lines: [
            'Rows = games played; no total row left in',
            'Rebuild three rows from their pieces',
            'Season totals match the official page',
            'Spot-check one formula by hand',
            'Look at your biggest and smallest games',
          ],
        },
      },
      { say: 'The last check is about outliers. A blowout or a game with half the usual shots can move an average. Look, then fix it, keep it or report both.' },
      { say: 'Now the question that decides whether you have a finding: is your gap bigger than luck? Compare the gap to its standard error.' },
      {
        say: 'Say home games average 104 and away games 98, seven games each, with game-to-game spread of about 10 points. Here is the check.',
        board: {
          title: 'Is the gap more than luck?',
          lines: [
            'Gap = 104 − 98 = 6 points',
            'SE of one mean = 10 ÷ √7 = 3.78',
            'SE of the gap = 3.78 × √2 = 5.35',
            'Gap ÷ SE = 6 ÷ 5.35 = about 1.1',
            'Under 2 SEs: suggestive at best',
          ],
        },
      },
      { say: 'The rule of thumb is two standard errors. A gap under that is the sort that luck produces regularly. A gap over it starts to be worth believing.' },
      { say: 'It is a guide, not a verdict. Even a gap over two standard errors can be luck, so a careful analyst says "likely", never "certain".' },
      {
        check: {
          ask: 'A gap of 6 points has a standard error of 5.35. What is the fair conclusion?',
          replies: ['Convincing, because 6 is a big number', 'Suggestive at best: about one standard error, well short of two', 'Proven beyond doubt', 'There is no gap at all'],
          right: 1,
          why: '6 ÷ 5.35 is about 1.1 standard errors. Luck makes gaps like that all the time, so call it a lean to watch and gather more games.',
        },
      },
      { say: 'Say it in words a reader can use: "Home games ran about six points higher, but with fourteen games that could easily be luck. I would call it a lean."' },
      {
              explain: {
                ask: 'Explain to a friend why a 6-point home edge over 14 games is not yet proof of a home-court advantage.',
                look: ['small', 'sample', 'luck', 'standard error', 'gap', 'more games'],
                model: 'Fourteen games is a small sample, and the 6-point gap is only about one standard error, which luck produces often. It is a lean worth watching. More games would show whether the gap holds.',
              },
            },
      {
        say: 'Now the chart. Run the unit-two checklist again, and add one thing: a thin range bar of plus or minus two standard errors, if your tool allows.',
        board: {
          title: 'Chart checklist, round two',
          lines: [
            'Bars start at zero',
            'Title states the finding and the caution',
            'Direct labels, one highlight color',
            'A thin ±2 SE range, if you can',
            'Source and date in small type',
          ],
        },
      },
      { say: 'Then test it on a stranger. Show a friend the chart for ten seconds and ask what it says. If the answer is wrong, fix the chart, not the friend.' },
      {
        check: {
          ask: 'A friend glances at your chart for ten seconds and says the opposite of your finding. What do you do?',
          replies: ['Explain until he agrees', 'Ignore him; he is not an expert', 'Add more colors for emphasis', 'Change the chart so the finding is clear in ten seconds'],
          right: 3,
          why: 'A chart has to work without you standing beside it. If one reader misreads it, many will, so the fix belongs in the chart.',
        },
      },
      { say: 'Come to the stats board. Hana has a draft of her report with a bold claim in it, and I want you to audit it with her before it goes anywhere.' },
      {
        lab: {
          title: 'Audit the draft report',
          at: 2,
          intro: 'Come to the stats board. Hana has a draft report with a bold claim, and it has not been audited.',
          steps: [
            {
              do: 'Read the draft',
              see: 'It says: "Home games are 6 points better, so home court is huge." Fourteen games, seven on each side.',
            },
            {
              do: 'Check the rows',
              ask: 'The sheet has 15 rows but the team played 14 games. What do you check first?',
              replies: ['Whether a duplicate or a total row crept in', 'Delete the last row', 'Average them anyway'],
              right: 0,
              why: 'A pasted total row or a duplicated game is the usual cause. Deleting the last row without looking could remove a real game.',
            },
            {
              do: 'Check the claim',
              ask: 'The gap is 6 and its standard error is about 5.35. Is "huge" fair?',
              replies: ['Yes, 6 is a lot', 'No: it is about one standard error, so call it a lean', 'Only if she drops one game'],
              right: 1,
              why: 'A gap of about one standard error is within ordinary luck. "Huge" overclaims. Dropping a game to make it bigger would be cherry-picking.',
            },
            {
              do: 'Rewrite the claim',
              see: 'Hana rewrites: "Home games averaged about 6 more points over a small sample of 14 games. That is a lean to watch, not yet a finding."',
            },
            {
              do: 'Log the change',
              see: 'She adds a line to the notes tab: today\'s date, the old wording, the new wording and why.',
            },
          ],
          record: 'In your own words: the claim in your report, and what you will change about its wording after the audit.',
          after: 'The audit did not make the result smaller. It made it true.',
        },
      },
      {
        solve: {
          title: 'The standard error of a mean',
          prompt: 'A team\'s points have a game-to-game spread of 12 and you have 9 games. Use `SE = spread ÷ √n`. What is the standard error of the average?',
          answer: 4,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'The square root of 9 is 3.',
            '12 ÷ 3.',
          ],
          solution: '√9 = 3. 12 ÷ 3 = 4 points. An average over nine games is good to roughly plus or minus 8.',
        },
      },
      {
        solve: {
          title: 'The standard error of a gap',
          prompt: 'The home average and the away average each have a standard error of 4. The standard error of the gap is `√(4² + 4²)`. What is it, to two decimals?',
          answer: 5.66,
          tolerance: 0.02,
          unit: 'points',
          hints: [
            '4² + 4² = 16 + 16 = 32.',
            'The square root of 32 is about 5.66.',
          ],
          solution: '16 + 16 = 32. √32 = 5.66 points. So the gap needs to be over about 11 points before it clears two standard errors.',
        },
      },
      {
        code: {
          title: 'Rewrite the claim honestly',
          kind: 'write',
          prompt: 'A draft says: "Home court is huge: we score 6 more points at home." The facts: 14 games, 7 at home and 7 away, and the gap is about one standard error. Rewrite it in two sentences with the numbers and an honest limit.',
          starter: 'Home court is huge: we score 6 more points at home.',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Gives the 14 games or the 7 and 7', uses: '\\b(14|fourteen|seven)\\b', flags: 'i' },
            { name: 'Gives the gap of 6', uses: '\\b(6|six)\\b', flags: 'i' },
            { name: 'Admits the limit (small sample, luck, lean, not yet)', uses: '\\b(small|luck|lean|not yet|only|might|may|could)\\b', flags: 'i' },
            { name: 'Drops the overclaim (huge, proof, clearly, obviously)', lacks: '\\b(huge|proof|proves|proved|clearly|obviously)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: the numbers, 14 games and about 6 more points at home.',
            'Sentence two: say it is a small sample and a lean, not a finding.',
          ],
          solution: 'Over 14 games, seven at home and seven away, we scored about 6 more points at home. That is a small sample and the gap could be luck, so treat it as a lean to watch.',
          review: 'The rewrite should keep the numbers, remove the overclaim and say honestly why the result is uncertain.',
          after: 'That is the sentence a coach can trust, because it does not claim more than the data does.',
        },
      },
      { pause: 'Any questions? This is the lesson that separates a nice-looking report from a trustworthy one, so ask anything about the checks.' },
      { say: 'Audit the numbers, size the gap against luck, fix the chart, test it on a stranger. Then your report says only what the data can support.' },
    ],
    recap: [
      'Audit first: row count, three rebuilt rows, official totals, one hand-checked formula and a look at the extremes.',
      'A gap is convincing when it is about two standard errors or more; the standard error of a gap is √(SE₁² + SE₂²).',
      'Reword claims to match the evidence: a small sample and a gap near one standard error is a lean.',
      'Test your chart on a stranger for ten seconds and fix the chart if they misread it.',
    ],
    words: [
      { term: 'audit', means: 'checking your numbers against their pieces and an outside source before you share them' },
      { term: 'outlier', means: 'a game far from the others that can move an average and needs a look' },
      { term: 'standard error of a mean', means: 'how far an average typically strays from the truth: spread ÷ √n' },
      { term: 'overclaim', means: 'saying more than the data supports, such as calling a one-SE gap huge' },
      { term: 'ten-second test', means: 'showing a chart to someone for ten seconds to see if they read the finding right' },
    ],
    homework: {
      deed: 'Audit your sheet, size your gap against luck, and improve your chart',
      how: '1. Run the five audit checks on your sheet and write down what each found. 2. Compute the standard error of each group\'s average (spread ÷ √n, using STDEV.S) and of the gap, then say how many standard errors your gap is. 3. Rewrite your main claim so it matches the evidence. 4. Fix your chart with the checklist, then show it to a friend for ten seconds and write down what they said. Keep the before and after.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'sa201-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish a one-page report a stranger can read in two minutes',
      'Turn the project into a résumé line and a sixty-second interview story',
      'Name what to learn next in sports analytics',
    ],
    steps: [
      {
        say: 'You have a question, a clean sheet, checked numbers and an honest claim. Today you finish it and learn how to show it to someone who might hire you.',
        board: {
          title: 'Finish and Show It',
          lines: [
            'One page a stranger can read',
            'A résumé line that is true',
            'A sixty-second interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The page uses the shape from unit three: answer first, then the evidence, then the caution, then the source.',
        board: {
          title: 'Your one page',
          lines: [
            'Title: the finding, with its caution',
            'Three numbers beside an average to compare',
            'One honest chart',
            'What we do not know',
            'Source, date and your name',
          ],
        },
      },
      { say: 'Export it as a PDF and keep the sheet beside it with its notes tab. Share a view-only link, and never include anyone\'s private information.' },
      { say: 'A portfolio is only proof that you did something. Two or three small, finished projects with clear names beat ten half-done ones.' },
      { say: 'Link to the finished page, not to a messy sheet. Let a stranger open one file and understand the whole project in two minutes.' },
      { say: 'Name the file plainly: "Hawks home-away shooting, 14 games." A hiring manager skims. A clear title is the difference between opened and skipped.' },
      {
        say: 'Now the résumé line. Start with a verb, say what you did with what tool, and end with what you found or checked. Never claim more than you did.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: "Interested in sports analytics"',
            'Better: "Analyzed 14 games in Google Sheets"',
            'Best: add what you checked or found',
            'e.g. "reported the gap with its margin of error"',
            'No "expert", no "passionate": show it',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for this project?',
          replies: ['Passionate about sports and numbers', 'Cleaned a 14-game log in Google Sheets and reported a home-away gap with its margin', 'Expert in sports analytics', 'Used spreadsheets for sports'],
          right: 1,
          why: 'It starts with a verb, names the tool and the size of the data, and says what was checked. The others claim a feeling or a title with nothing behind it.',
        },
      },
      { say: 'In an interview, you will be asked to tell about a project. Keep it to sixty seconds and use four parts, in this order.' },
      {
        say: 'Practice it aloud with a timer. Cut anything that does not fit in sixty seconds.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Question: what I wanted to know',
            'Data: where from, how many games',
            'Finding: the number and how sure I am',
            'Lesson: what I would do differently',
          ],
        },
      },
      { say: 'Interviewers like honesty about limits. "Fourteen games is small, so I would collect more first" shows you understand what you built.' },
      {
        check: {
          ask: 'An interviewer asks what you would do differently on your project. Which is the best answer?',
          replies: ['Nothing; it was perfect', 'Collect more games and test whether the gap holds, since 14 is a small sample', 'Blame the data source', 'Use a bigger chart'],
          right: 1,
          why: 'A clear limit and a specific next step show judgment. Claiming perfection, or blaming the data, suggests you did not check your own work.',
        },
      },
      { say: 'Come to the broadcast desk. Leroy wants your finding the way an announcer would say it: short, one number, no jargon. That is a skill too.' },
      {
        lab: {
          title: 'Tell it in twenty seconds',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy wants your finding in twenty seconds, one number, no jargon.',
          steps: [
            {
              do: 'Hear the brief',
              see: 'Leroy: "Say it the way I would on air. One number, short words, and the small print out loud."',
            },
            {
              do: 'Pick the best line',
              ask: 'Which is the best twenty-second version of the home and away result?',
              replies: ['Home eFG% exceeded away eFG% with a delta of 3.6 percentage points', 'They shoot about 3.6 points better at home, but 14 games is small', 'Home court matters', 'Our home offense is statistically significant'],
              right: 1,
              why: 'It has the number, plain words and the caution. The first is jargon, the third has no number, and "statistically significant" claims more than 14 games can show.',
            },
            {
              do: 'Cut the jargon',
              see: 'Hana crosses out "delta" and "percentage points of eFG%" and writes "shoot better at home."',
            },
            {
              do: 'Say the small print',
              see: 'Leroy: "Always say the caution out loud. It is the part that makes people trust the rest."',
            },
          ],
          record: 'In your own words: your finding in twenty seconds, with the number and the caution.',
          after: 'If you can say it in twenty seconds, you understand it. Now write it down.',
        },
      },
      {
        solve: {
          title: 'The gap, in points',
          prompt: 'Home eFG% was 51.2 and away eFG% was 47.6. By how many points did the home figure exceed the away one?',
          answer: 3.6,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Subtract the smaller from the larger.',
            '51.2 − 47.6.',
          ],
          solution: '51.2 − 47.6 = 3.6 percentage points.',
        },
      },
      {
        solve: {
          title: 'More games for a tighter margin',
          prompt: 'Seven home and seven away games give each side a margin of about 4 points. To cut the margin in half, you need four times the data. How many games in all is that?',
          answer: 56,
          tolerance: 0.1,
          unit: 'games',
          hints: [
            'Halving the margin needs the data to quadruple.',
            '4 × 14.',
          ],
          solution: 'Margin falls with the square root of n, so halving it takes four times the data: 4 × 14 = 56 games in all, 28 at home and 28 away. Keep collecting if you can.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your season report. Start with a verb, use a number, name a tool, and say what you found or checked. Keep it to 12 to 30 words, with no "passionate" or "expert".',
          starter: 'Interested in sports analytics',
          tests: [
            { name: '12 to 30 words', words: [12, 30] },
            { name: 'Starts with an action verb', uses: '^\\s*(Analyzed|Built|Cleaned|Compared|Created|Measured|Calculated|Audited|Tested|Designed|Wrote|Reported)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a tool (Sheets, Excel, spreadsheet)', uses: '\\b(Sheets|Excel|spreadsheet)\\b', flags: 'i' },
            { name: 'No empty claims (passionate, expert, guru, best)', lacks: '\\b(passionate|expert|guru|ninja|rockstar|best)\\b', flags: 'i' },
          ],
          hints: [
            'Verb first: Analyzed, Built, Cleaned or Compared.',
            'Then the size and tool, then what you found or checked.',
          ],
          solution: 'Analyzed a 14-game log in Google Sheets, compared home and away shooting with total-over-total rates, and reported a 3.6-point gap with its margin of error.',
          review: 'The line should open with a verb, include the 14 games and Google Sheets, and say what was found or checked without inflating it.',
          after: 'Every part of that line is something you can show and explain.',
        },
      },
      {
        note: {
          prompt: 'In your own words: your sixty-second story, one line for each of its four parts.',
          example: 'Question. Data. Finding and how sure. What I would do differently.',
        },
      },
      { pause: 'Any questions about showing your work or what to do next? I would rather hear them now than after the last lesson.' },
      { say: 'Next come modeling and tracking data, which turn your sheet into predictions. Free open data, like StatsBomb\'s for soccer, is good practice.' },
    ],
    recap: [
      'A finished report is one page: the finding with its caution, three numbers, one honest chart, what you do not know, and the source.',
      'A résumé line starts with a verb, names the tool and size of the data, and says what you checked or found.',
      'A sixty-second story has four parts: question, data, finding with how sure you are, and what you would change.',
      'Next steps: modeling (SA 301), tracking data (SA 302), more statistics, SQL and a scripting language, and open data to practice on.',
    ],
    words: [
      { term: 'portfolio', means: 'a small set of finished projects, easy to open and clearly named, that shows what you can do' },
      { term: 'view-only link', means: 'a share link that lets people read a file but not change it' },
      { term: 'résumé line', means: 'one sentence naming what you did, with what and with what result' },
      { term: 'sixty-second story', means: 'a short account of a project: question, data, finding, lesson' },
      { term: 'open data', means: 'data published free for anyone to use, usually with a license to credit' },
    ],
    homework: {
      deed: 'Finish your one-page report and share a view-only link with a friend',
      how: '1. Write your one page: finding with caution, three numbers, one chart, what you do not know, source, date and name. 2. Export it as a PDF and keep the sheet with its notes tab. 3. Write your résumé line and your four-part sixty-second story. 4. Say the story out loud once to a friend with a timer, send them the view-only link, and ask what was unclear. Remove any private information first.',
      link: 'https://github.com/statsbomb/open-data',
    },
  },
];

export const EXAM = [
  {
    ask: 'A reserve scores 8 points in 16 minutes. How many points is that per 36 minutes?',
    replies: ['9.0', '16.0', '18.0', '36.0'],
    right: 2,
    why: '8 ÷ 16 = 0.5 points a minute, and 0.5 × 36 = 18.0. Per 36 rescales the per-minute rate to a standard 36 minutes.',
  },
  {
    ask: 'A player makes 10 of 20 shots, and 4 of the makes are threes. What is his effective field goal percentage?',
    replies: ['60%', '50%', '70%', '40%'],
    right: 0,
    why: '(10 + 0.5 × 4) ÷ 20 = 12 ÷ 20 = 60%. Each three gets an extra half a make, since it is worth one and a half twos.',
  },
  {
    ask: 'A center shoots 55% on twos only. A guard shoots 42% but takes many threes. Why is true shooting fairer than FG% for comparing them?',
    replies: ['It ignores free throws', 'It counts only twos', 'It adds up minutes played', 'It credits threes and free throws for the points they are worth'],
    right: 3,
    why: 'FG% counts every make the same. True shooting divides points by scoring chances, so a three and a free throw get the credit they earn.',
  },
  {
    ask: 'Four players earn $1 million a year and one earns $21 million. Which number best describes a typical player\'s pay?',
    replies: ['The mean, $5 million', 'The median, $1 million', 'The maximum, $21 million', 'The total, $25 million'],
    right: 1,
    why: 'The one big contract drags the mean up to $5 million, which describes nobody. The median, $1 million, is the middle player and is not pulled by the outlier.',
  },
  {
    ask: 'Two teams average 100 points. Team A has a standard deviation of 4 and Team B has 12. Which is more predictable?',
    replies: ['Team A: its games stay closer to 100', 'Team B: a bigger number is better', 'They are equal, since the means match', 'Neither; deviation says nothing about steadiness'],
    right: 0,
    why: 'Standard deviation is a typical distance from the mean. A smaller one means games cluster tightly around 100, so Team A is steadier.',
  },
  {
    ask: 'A team averages 50 points with a standard deviation of 5. It scores 62 in one game. What is that game\'s z-score?',
    replies: ['0.4', '2.0', '2.4', '12'],
    right: 2,
    why: '62 − 50 = 12 points above the mean, and 12 ÷ 5 = 2.4. The game sat 2.4 standard deviations above average.',
  },
  {
    ask: 'A coach wants to know whether players who sleep more have fewer turnovers, using data on 40 players. Which chart fits?',
    replies: ['A pie chart of turnovers', 'A scatter plot, sleep against turnovers', 'A bar chart of sleep alone', 'A line chart of the 40 players in alphabetical order'],
    right: 1,
    why: 'There are two numbers per player and the question is whether they are related. A scatter plot shows that, one dot per player.',
  },
  {
    ask: 'A bar chart shows 40 and 50 points but its axis starts at 30. How many times taller does the 50 bar look than the 40 bar?',
    replies: ['1.25 times', '1.5 times', '2 times', '5 times'],
    right: 2,
    why: 'With the axis at 30, the bars are 20 and 10 tall, so 2 to 1. The true ratio is only 1.25. A cut axis exaggerates the gap.',
  },
  {
    ask: 'A shooter\'s true make rate is 50%. About how far does his percentage typically stray from that over 400 shots?',
    replies: ['0.5 points', '5 points', '12.5 points', '2.5 points'],
    right: 3,
    why: 'SE = √(0.5 × 0.5 ÷ 400) = √0.000625 = 0.025, which is 2.5 percentage points. More shots mean a smaller wobble.',
  },
  {
    ask: 'A rookie starts 9 for 20, which is .450, while the league average is .250. What is the best guess for his rest of the season?',
    replies: ['Still .450', 'Well below .450, closer to the league average', 'Higher than .450', 'Exactly .250'],
    right: 1,
    why: 'Twenty at-bats is mostly noise. Regression to the mean says his luck will not repeat, so expect him to settle between .250 and .450, nearer the average.',
  },
  {
    ask: 'A midfielder has 6 assists in 1,080 minutes. How many assists is that per 90 minutes?',
    replies: ['6.00', '0.06', '0.50', '2.00'],
    right: 2,
    why: '1,080 ÷ 90 = 12 matches of playing time, and 6 ÷ 12 = 0.50 per 90. The 6.00 is the raw count and the 0.06 is divided by the wrong base.',
  },
  {
    ask: 'A player shoots 1 of 2 in one game and 7 of 18 in another. What is his season field goal percentage?',
    replies: ['44.4%', '40.0%', '38.9%', '50.0%'],
    right: 1,
    why: 'Add the makes (1 + 7 = 8) and the attempts (2 + 18 = 20), then divide once: 40.0%. Averaging the two game rates, 50% and 38.9%, gives a wrong 44.4%.',
  },
  {
    ask: 'A team averaged 15 turnovers a game in its first eight games and 11 in its last eight. Which chart title is best?',
    replies: ['Turnovers per game', 'Chart of turnovers', 'Turnover trends this season', 'Turnovers fell from 15 to 11 a game, an early sign over eight-game stretches'],
    right: 3,
    why: 'The best title states the finding with both numbers and admits that eight games is an early sign. The others only name the topic.',
  },
  {
    ask: 'A shooter makes 40% of 100 shots, and the standard error is about 0.049. About what range is plausible for his true rate?',
    replies: ['30% to 50%', '39% to 41%', '35% to 45%', '20% to 60%'],
    right: 0,
    why: 'Two standard errors is about 0.098. 40% plus or minus about 10 points is 30% to 50%. A hundred shots leaves a wide range.',
  },
  {
    ask: 'Hitter A is 14 for 40 (.350). Hitter B is 150 for 500 (.300). League average is .260 and you shrink with k = 100. What is true?',
    replies: ['They shrink to the same value', 'A shrinks to .320, well above B', 'A shrinks to .286, below B at .293', 'Shrinking cannot be used with unequal samples'],
    right: 2,
    why: 'A: (14 + 26) ÷ 140 = .286. B: (150 + 26) ÷ 600 = .293. B\'s record rests on twelve times the at-bats, so it moves much less toward the league.',
  },
  {
    ask: 'A box score row reads 6 FG, 1 3P, 3 FT and 17 PTS. Using PTS = 2 × FG + 3P + FT, what should the points be?',
    replies: ['It adds up as 17', 'It should be 16', 'It should be 18', 'It should be 20'],
    right: 1,
    why: '2 × 6 = 12, plus 1 for the three is 13, plus 3 free throws is 16. The sheet is one point off, so check the source rather than guess.',
  },
  {
    ask: 'A team\'s turnover rate falls from 20% to 15%. What is the relative drop in the rate?',
    replies: ['5 percent', '33 percent', '75 percent', '25 percent'],
    right: 3,
    why: 'The drop is 5 percentage points. Relative to the starting 20%, that is 5 ÷ 20 = 25 percent. The 33 percent divides by the wrong number.',
  },
  {
    ask: 'You hold players\' sleep and heart-rate data from a wearable. Who should see it with their names on it?',
    replies: ['Only the people who need it, with the players\' permission', 'Everyone in the team group chat', 'Anyone who asks', 'The public, with initials only'],
    right: 0,
    why: 'Health data is private. Collect what you need, get permission and share narrowly. Initials in public can still identify someone on a small team.',
  },
  {
    ask: 'Why should you write a dated prediction for a project before you look at the data?',
    replies: ['It makes the formulas run faster', 'It guarantees the result will match', 'So you can tell later whether you bent the story to fit the result', 'A league rule requires it'],
    right: 2,
    why: 'If the story is written after the result, it can always be made to fit. A prediction with what would prove it wrong keeps you honest.',
  },
  {
    ask: 'Which résumé line is the most honest and useful for a student\'s season analysis?',
    replies: ['Passionate about sports and numbers', 'Cleaned a 14-game log in Google Sheets and reported a home-away gap with its margin', 'Expert in sports analytics', 'Used spreadsheets for sports'],
    right: 1,
    why: 'It starts with a verb and names the tool, the size of the data and what was checked. The others claim a feeling or a title with nothing to show for it.',
  },
];
