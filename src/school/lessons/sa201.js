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
      link: 'https://www.fangraphs.com/library/principles/sample-size/',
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
];
