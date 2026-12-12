// BA 303 — Predictive Analytics. Professor Dmitri Kellerhals, the Data Room, in
// the Goldmark Exchange. Sixteen lessons in four units and the final test; the shape is written
// at the top of ./index.js. The numbers in the lessons are made up to teach with.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ba303-1',
    title: 'Regression for forecasting',
    minutes: 14,
    goals: [
      'Fit a line to past data and use it to forecast, by hand and in a spreadsheet',
      'Read a residual and R² for what they say about a forecast',
      'Say why a forecast outside the data you have seen is shaky',
    ],
    steps: [
      {
        say: 'I forecast demand for a retailer for years. Every method I used rested on one idea: find the pattern in the past, then carry it forward carefully.',
        board: {
          title: 'Regression for Forecasting',
          lines: [
            'Fit a line to the past',
            'Residuals and R²',
            'Forecast, and say how sure you are',
            'Beware leaving the data you have seen',
          ],
        },
      },
      { say: 'Regression finds the best straight line through a cloud of points, and you read a forecast off it. You met it in Business Statistics. Now we use it.' },
      {
        say: 'The line has two numbers. The slope says how much y changes per step in x. The intercept says where the line starts.',
        board: {
          title: 'The line',
          lines: [
            'y = a + b·x',
            'x: the predictor, such as ad spend ($1,000s)',
            'y: what you forecast, such as sales ($1,000s)',
            'b: the slope. a: the intercept',
          ],
        },
      },
      { say: 'Which line is “best”? The one that makes the total of the squared misses smallest. A miss is the residual: actual minus predicted.' },
      {
        say: 'Here is a worked example. Five weeks of ad spend and sales. Copy every step, because you will do one yourself soon.',
        board: {
          title: 'Fit it by hand',
          lines: [
            'x: 1 2 3 4 5    y: 12 15 19 22 27    x̄ = 3, ȳ = 19',
            'b = Σ(x−x̄)(y−ȳ) ÷ Σ(x−x̄)² = 37 ÷ 10 = 3.7',
            'a = ȳ − b·x̄ = 19 − 3.7 × 3 = 7.9',
            'Line: y = 7.9 + 3.7x',
            'Forecast for x = 6: 7.9 + 22.2 = 30.1',
          ],
        },
      },
      { say: 'Read it in words. Each extra thousand dollars of ads goes with about 3,700 dollars more sales. Goes with, not causes. Proving cause takes more.' },
      { say: 'The intercept, 7.9, is the line’s height at zero ads. It only means something if zero ads is a case you could really see. Often it is a handle.' },
      {
        lab: {
          title: 'The line through the dots',
          at: 1,
          intro: 'Come to the data wall. The five weeks of ad spend and sales are plotted as dots, with the best-fit line drawn through them.',
          steps: [
            { do: 'Look at the dots and the line', see: 'The dots climb from lower left to upper right. The line y = 7.9 + 3.7x runs close to every one. The biggest miss is week 4, where the dot sits 0.7 below the line.' },
            {
              do: 'Read a forecast off the line',
              ask: 'What does the line predict for $6,000 of ad spend (x = 6)?',
              replies: ['26.4', '30.1', '33.8'],
              right: 1,
              why: '7.9 + 3.7 × 6 = 7.9 + 22.2 = 30.1. The value 26.4 is the line’s prediction for x = 5, and 33.8 is for x = 7.',
            },
            {
              do: 'Check week 5: predicted 26.4, actual 27',
              ask: 'What is that week’s residual?',
              replies: ['+0.6', '−0.6', '26.4'],
              right: 0,
              why: 'Residual = actual − predicted = 27 − 26.4 = +0.6. Positive means the dot is above the line, so the line under-predicted.',
            },
            { do: 'Slide a ruler past the last dot', see: 'The line keeps climbing past $5,000, but the data stop there. Nobody in this data has tried $20,000 of ads, so the line is guessing out there.' },
            {
              do: 'Read the line at x = 20, about 81.9',
              ask: 'Should you trust that forecast?',
              replies: ['Yes, the fit is nearly perfect', 'No, 20 is far outside the 1 to 5 range we have seen', 'Yes, if you round it up'],
              right: 1,
              why: 'A line fits the range it was built on. Far outside it, returns can flatten or customers run out. A good fit inside the data says nothing about out there.',
            },
          ],
          record: 'In your own words: what does a residual tell you, and why is a forecast at x = 20 risky?',
          after: 'A line is a good summary of where you have been. It is a weaker guide to where you have not.',
        },
      },
      {
        check: {
          ask: 'A line predicts 200 units for a week. Actual sales were 215. What is the residual?',
          replies: ['−15', '+15', '+7.5', '200'],
          right: 1,
          why: 'Residual = actual − predicted = 215 − 200 = +15. It is positive because the line predicted too low. Reversing the order gives −15, which flips the meaning.',
        },
      },
      { say: 'How good is the fit? R² is the share of the ups and downs in y that the line explains, from 0 to 1. Our example is about 0.99, unusually tidy.' },
      {
        say: 'In real business data, an R² of 0.3 can still be useful, and 0.99 can be a warning. Spreadsheets will do all of this for you.',
        board: {
          title: 'In a spreadsheet',
          lines: [
            '=SLOPE(y_range, x_range)',
            '=INTERCEPT(y_range, x_range)',
            '=RSQ(y_range, x_range)',
            '=FORECAST.LINEAR(x, y_range, x_range)',
            'More than one predictor: =LINEST(...)',
          ],
        },
      },
      {
        solve: {
          title: 'Fit a small line',
          prompt: 'Three weeks: ad spend x = 1, 2, 3 and sales y = 2, 4, 9. The mean of x is 2 and the mean of y is 5. Using b = Σ(x−x̄)(y−ȳ) ÷ Σ(x−x̄)², what is the slope b?',
          answer: 3.5,
          hints: [
            'Top: (1−2)(2−5) + (2−2)(4−5) + (3−2)(9−5). Bottom: (1−2)² + (2−2)² + (3−2)².',
            'Top: 3 + 0 + 4 = 7. Bottom: 1 + 0 + 1 = 2.',
          ],
          solution: 'Top: (−1)(−3) + (0)(−1) + (1)(4) = 3 + 0 + 4 = 7. Bottom: 1 + 0 + 1 = 2. b = 7 ÷ 2 = 3.5. Then a = 5 − 3.5 × 2 = −2, so y = −2 + 3.5x, which predicts 12 at x = 4.',
          after: 'Slope 3.5. Notice the intercept came out negative, which would be nonsense as “sales with no ads.” It is a handle, not a fact.',
        },
      },
      { say: 'A forecast is a range, not a point. It will usually miss by at least as much as the line missed before. Say “about 30, give or take,” not “30.1.”' },
      { say: 'Extrapolation is the risk we met in the lab. The Anscombe quartet on the wall adds a second: plot the dots before you trust any line.' },
      {
        check: {
          ask: 'A line was fit on ad spend between $1,000 and $5,000. A manager asks for a forecast at $50,000. What do you say?',
          replies: ['Here is the number from the line', 'It is untested out there: treat any number as a guess, or test a higher spend', 'The line cannot be used for any forecast', 'Add 50 to the intercept'],
          right: 1,
          why: 'Predicting far outside the data assumes the pattern continues unchanged. Say so, or run a small test at a higher spend to learn what really happens.',
        },
      },
      { say: 'You can add predictors: sales = a + b₁·ads + b₂·price + b₃·holiday. Each coefficient is the change in y per step of that x, others held fixed.' },
      { pause: 'Any questions so far? The hand calculation is for understanding, and software will do the rest. Ask about any step that did not stick.' },
      {
        explain: {
          ask: 'Explain what the slope 3.7 means in the ad example, and why we should not use the line to predict at $50,000.',
          look: ['slope', 'each', 'sales', 'extrapolat', 'range', 'data'],
          model: 'The slope says each extra $1,000 of ads goes with about $3,700 more sales in the data we have. We should not use it at $50,000 because that is far outside the range we saw, so the pattern may not hold.',
        },
      },
      { say: 'Next time, a different kind of prediction: not how much, but which one. Who will leave?' },
    ],
    recap: [
      'Regression fits y = a + b·x by making the squared residuals as small as possible. A residual is actual minus predicted.',
      'The slope is the change in y per step of x. It describes association, and an intercept is only meaningful if x = 0 is plausible.',
      'R² is the share of variation the line explains. A high R² does not make a good forecast.',
      'Do not extrapolate far past your data, and give forecasts as ranges.',
    ],
    words: [
      { term: 'regression', means: 'fitting a line or curve through data to describe a relationship and forecast' },
      { term: 'residual', means: 'actual value minus predicted value, the miss for one data point' },
      { term: 'slope', means: 'how much the prediction changes for one step in the predictor' },
      { term: 'R²', means: 'the share of the variation in y that the model explains, from 0 to 1' },
      { term: 'extrapolation', means: 'predicting outside the range of data the model was fit on' },
      { term: 'predictor', means: 'a variable used to predict another, such as ad spend' },
    ],
    homework: {
      deed: 'Fit and read a regression on your own numbers',
      how: 'Pick two numbers you track across 8 to 12 days or weeks: study hours and quiz scores, sleep and steps. Put them in a spreadsheet and use SLOPE, INTERCEPT and RSQ. Write one sentence saying what the slope means, then forecast one new value inside your range. Say whether to trust a forecast far outside it.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ba303-2',
    title: 'Classification and customer churn',
    minutes: 14,
    goals: [
      'Explain how a model turns customer signals into a probability of leaving',
      'Build a confusion matrix and compute accuracy, precision and recall',
      'Pick a cutoff by what each kind of mistake costs',
    ],
    steps: [
      {
        say: 'Regression predicts a number. Classification predicts a category: will this customer leave or stay, is this charge fraud or not.',
        board: {
          title: 'Classification and Churn',
          lines: [
            'Predicting a category',
            'Churn, and the signals before it',
            'The confusion matrix',
            'Precision, recall and cost',
          ],
        },
      },
      { say: 'Churn is the share of customers who leave in a period: lost ÷ customers at the start. At 5% a month, a customer lasts about 20 months on average.' },
      { say: 'Customers often leave a trail: fewer logins, more support tickets, a late payment. A model learns which trails ended in leaving.' },
      {
        say: 'The classic model is logistic regression. It turns the signals into a probability between 0 and 1.',
        board: {
          title: 'Logistic regression',
          lines: [
            'z = b0 + b1·x1 + b2·x2 + …   (the signals)',
            'p = 1 ÷ (1 + e^−z)   an S-shaped curve',
            'p is the probability of leaving, from 0 to 1',
            'Flag the customer if p ≥ the cutoff',
            'Others: decision trees and forests',
          ],
        },
      },
      { say: 'Why not use a plain line? A line can predict −0.2 or 1.3, and neither is a probability. The S-curve keeps every answer between 0 and 1.' },
      { say: 'Logistic regression is not the only choice. Decision trees ask a chain of yes-or-no questions; forests average many trees. Logistic explains easily.' },
      {
        check: {
          ask: 'A churn model gives a customer p = 0.82, and your cutoff is 0.5. What happens?',
          replies: ['The customer is flagged as likely to leave', 'The customer will definitely leave', 'The customer is not flagged', '82% of all customers will leave'],
          right: 0,
          why: 'p = 0.82 is above the 0.5 cutoff, so the customer is flagged. It is a probability, not a certainty. Some customers at 0.82 will stay.',
        },
      },
      {
        say: 'Any classifier makes two kinds of mistakes. To grade it, you count four outcomes.',
        board: {
          title: 'The four outcomes',
          lines: [
            'True positive: flagged, and did leave',
            'False positive: flagged, but stayed',
            'False negative: not flagged, but left',
            'True negative: not flagged, and stayed',
          ],
        },
      },
      {
        lab: {
          title: 'Grading a churn model',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne tested the churn model on 1,000 customers. Let’s fill in its report card.',
          steps: [
            { do: 'Read the test results', see: 'Of 1,000 customers, 50 really left. The model flagged 80 as likely to leave. Of those 80 flagged, 30 really left.' },
            {
              do: 'Count the flagged customers who stayed',
              ask: 'How many were flagged but stayed (false positives)?',
              replies: ['30', '50', '20'],
              right: 1,
              why: '80 were flagged and only 30 of them left, so 80 − 30 = 50 stayed. Those 50 are false alarms, and each might get a pointless offer.',
            },
            {
              do: 'Count the leavers the model missed',
              ask: 'How many who left did the model miss (false negatives)?',
              replies: ['20', '50', '30'],
              right: 0,
              why: '50 left in all and the model caught 30, so it missed 50 − 30 = 20. Those 20 are the customers you lost without warning.',
            },
            { do: 'Fill in the true negatives and score it', see: 'True negatives: 1,000 − 30 − 50 − 20 = 900. Accuracy = (30 + 900) ÷ 1,000 = 93%. It sounds excellent.' },
            {
              do: 'Compare with a model that flags nobody',
              ask: 'Flagging nobody gets 950 of 1,000 right. What does that show?',
              replies: ['Accuracy alone hides whether it catches the leavers', 'The flag-nobody model is better', 'Accuracy is always wrong'],
              right: 0,
              why: 'Only 5% leave, so “nobody leaves” is 95% accurate and useless. With rare events, ask how many leavers you caught, and how many alarms were false.',
            },
          ],
          record: 'In your own words: why can a model with 93% accuracy still be a poor churn model?',
          after: 'When what you are hunting is rare, accuracy flatters. Precision and recall tell the true story.',
        },
      },
      {
        say: 'Here are the three scores. Copy them with this example, and check each division yourself.',
        board: {
          title: 'Accuracy, precision, recall',
          lines: [
            'Accuracy = (TP + TN) ÷ all = 930 ÷ 1,000 = 93%',
            'Precision = TP ÷ (TP + FP) = 30 ÷ 80 = 37.5%',
            'Of those flagged, how many really left?',
            'Recall = TP ÷ (TP + FN) = 30 ÷ 50 = 60%',
            'Of those who left, how many did we catch?',
          ],
        },
      },
      {
        check: {
          ask: 'A team wants to catch as many leaving customers as possible, even if some flagged ones would have stayed. Which score matters most?',
          replies: ['Accuracy', 'Precision', 'Recall', 'Churn rate'],
          right: 2,
          why: 'Recall is the share of real leavers caught. Chasing it flags more people, which usually lowers precision. Accuracy is distorted by the huge number of stayers.',
        },
      },
      {
        solve: {
          title: 'How many flagged were real?',
          prompt: 'A churn model flags 200 customers. Of those, 50 really leave. What is the precision, as a percent?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Precision is true positives divided by everyone flagged.',
            '50 ÷ 200 = 0.25.',
          ],
          solution: 'Precision = TP ÷ (TP + FP) = 50 ÷ 200 = 0.25, or 25%. One flag in four was a real leaver. Whether that is good depends on what the flag costs.',
          after: 'One flag in four. If a flag only triggers a cheap email, that may be fine. If it triggers a big discount, it may not.',
        },
      },
      { say: 'Most models give a probability, so the cutoff is yours. Lower it and you flag more people: recall rises, precision falls. Raise it and it reverses.' },
      {
        say: 'So choose the cutoff by what each mistake costs. Here is the arithmetic, with made-up costs. Copy the method.',
        board: {
          title: 'Choosing by cost',
          lines: [
            'An offer costs $10. A lost customer costs $200',
            'Flag 80: 30 would leave, and an offer saves 40% of them',
            'Saved: 30 × 0.4 = 12 customers × $200 = $2,400',
            'Offers: 80 × $10 = $800',
            'Net: $2,400 − $800 = $1,600',
          ],
        },
      },
      {
        solve: {
          title: 'Is the offer worth it?',
          prompt: 'Flag 100 customers: 40 would leave. An offer costs $10 each (sent to all 100) and saves half of the real leavers. A saved customer is worth $200. What is the net gain in dollars?',
          answer: 3000,
          unit: 'dollars',
          hints: [
            'Customers saved: half of 40 = 20, worth 20 × 200.',
            'Saved: $4,000. Cost: 100 × 10 = $1,000. Subtract.',
          ],
          solution: 'Saved: 40 × 0.5 = 20 customers × $200 = $4,000. Offers: 100 × $10 = $1,000. Net gain: $4,000 − $1,000 = $3,000.',
          after: 'A model is worth what it earns after its mistakes. The dollars decide the cutoff, not the score.',
        },
      },
      { say: 'One caution. Do not use a signal you would not want to explain to the customer, and do not trust a score without asking who it might treat unfairly.' },
      { pause: 'Any questions so far? Precision and recall trip up almost everyone at first. Ask me to redo the example if you want.' },
      {
        note: {
          prompt: 'In your own words: the difference between precision and recall, with an example in churn.',
          example: 'Precision: of the customers we flagged, how many really left. Recall: of the customers who left, how many we flagged.',
        },
      },
      { say: 'Next time we add the clock. Many forecasts are not about who, but when, and the calendar changes everything.' },
    ],
    recap: [
      'Churn is customers lost ÷ customers at the start. A model uses signals like logins and tickets to estimate each customer’s probability of leaving.',
      'A confusion matrix counts true and false positives and negatives. Precision is TP ÷ (TP + FP) and recall is TP ÷ (TP + FN).',
      'With a rare event, accuracy flatters: “nobody leaves” can be 95% accurate and useless.',
      'Choose the cutoff by what each mistake costs, in dollars.',
    ],
    words: [
      { term: 'classification', means: 'predicting which category something belongs to, such as leave or stay' },
      { term: 'logistic regression', means: 'a model that turns signals into a probability between 0 and 1' },
      { term: 'cutoff', means: 'the probability above which a case is flagged; also called the threshold' },
      { term: 'confusion matrix', means: 'a table counting true and false positives and negatives' },
      { term: 'precision', means: 'of those flagged, the share that were truly positive' },
      { term: 'recall', means: 'of all true positives, the share the model flagged' },
      { term: 'false positive', means: 'a case flagged as positive that was not' },
    ],
    homework: {
      deed: 'Grade a prediction with a confusion matrix',
      how: 'Choose a simple yes/no prediction you can check: will it rain tomorrow, will a friend reply today. Predict for 20 days or cases and note what happened. Fill a 2 by 2 table of the four outcomes, then compute accuracy, precision and recall. Say which score matters most for your prediction and why.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ba303-3',
    title: 'Time series and seasonality',
    minutes: 14,
    goals: [
      'Split a series into trend, seasonality and noise',
      'Make simple baseline forecasts and a seasonal forecast by hand',
      'Remove seasonality to see what is really changing',
    ],
    steps: [
      {
        say: 'When the data come in time order, the order matters. This month looks like last month, and December looks like last December. Today we use that.',
        board: {
          title: 'Time Series and Seasonality',
          lines: [
            'Trend, seasonality and noise',
            'Baseline forecasts to beat',
            'Seasonal indexes',
            'Removing the season to see the truth',
          ],
        },
      },
      {
        say: 'A time series has layers. Pull them apart and each one is easier to forecast.',
        board: {
          title: 'The layers',
          lines: [
            'Trend: the long-run direction, up or down',
            'Seasonality: a pattern that repeats on a calendar',
            'Noise: the random leftover',
            'Cycles: slow swings with no fixed length, like the economy',
          ],
        },
      },
      { say: 'Ice cream is the classic case. Sales trend upward as a brand grows, peak every summer, and wobble from day to day with the weather.' },
      { say: 'A season has a fixed length, like a week or a year. A cycle has no fixed schedule. Do not mistake one for the other, or your index will mislead you.' },
      { say: 'Start with baselines. A fancy model has to beat the simplest forecast, or it is not worth the trouble. There are three baselines to know.' },
      {
        say: 'Here they are on four months of sales. Copy the method.',
        board: {
          title: 'Three baselines',
          lines: [
            'Sales: 100, 110, 130, 100',
            'Naive: next month = last month → 100',
            'Moving average of the last 3: (110+130+100) ÷ 3 = 113.3',
            'Seasonal naive: next month = same month last year',
          ],
        },
      },
      {
        solve: {
          title: 'A moving average',
          prompt: 'Monthly sales are 80, 90, 100, 110, 150. Forecast next month as the average of the last 3 months.',
          answer: 120,
          hints: [
            'The last three months are 100, 110 and 150.',
            'Add them: 360. Divide by 3.',
          ],
          solution: 'The last three values are 100, 110 and 150. 100 + 110 + 150 = 360, and 360 ÷ 3 = 120. The jump to 150 is smoothed down, which is the point of averaging.',
          after: 'A moving average calms the noise. It lags a real trend, so it forecasts low when sales are climbing.',
        },
      },
      { say: 'Seasonality needs its own tool. The seasonal index says how much a period usually runs above or below average. 1.3 means 30% above.' },
      {
        lab: {
          title: 'Pulling the season out by hand',
          at: 0,
          intro: 'Come to the demonstration table. Eight cards show quarterly sales for two years. We will pull the season out and forecast the third year.',
          steps: [
            { do: 'Read the cards', see: 'Year 1: Q1 80, Q2 100, Q3 90, Q4 130. Year 2: Q1 88, Q2 110, Q3 99, Q4 143. Year 1 averages 100 a quarter and year 2 averages 110.' },
            {
              do: 'Compute year 1’s Q4 index',
              ask: 'What is the seasonal index for Q4, as quarter ÷ year average?',
              replies: ['1.3', '1.1', '0.8'],
              right: 0,
              why: '130 ÷ 100 = 1.3. Q4 runs 30% above the average quarter, the holiday rush.',
            },
            {
              do: 'Compute year 2’s Q1 index',
              ask: 'Q1 of year 2 is 88 and the year averages 110. What is the index?',
              replies: ['0.8', '0.88', '1.1'],
              right: 0,
              why: '88 ÷ 110 = 0.8, the same as year 1 (80 ÷ 100). The season repeats: Q1 is always about 20% below the average quarter.',
            },
            { do: 'Collect all four indexes', see: 'Q1 0.8, Q2 1.0, Q3 0.9, Q4 1.3. They add to 4.0, as four quarters should. Year 2 is 10% above year 1 in every quarter: that is the trend.' },
            {
              do: 'Forecast Q4 of year 3, expecting an average of 121',
              ask: 'What is the forecast for Q4?',
              replies: ['143', '157.3', '121'],
              right: 1,
              why: 'Level × index = 121 × 1.3 = 157.3. The 143 is last year’s Q4, which ignores the trend. The 121 ignores the season.',
            },
          ],
          record: 'In your own words: what job did the index do, and what job did the trend do, in the Q4 forecast?',
          after: 'Season times level. Index for the calendar, a trend for the growth. That is the heart of most business forecasts.',
        },
      },
      {
        say: 'This gives you two moves, one for each direction. Remove the season to see the truth. Add it back to forecast.',
        board: {
          title: 'Season out, season in',
          lines: [
            'Index = a period’s average ÷ the overall average',
            'Seasonally adjusted = actual ÷ index',
            'Forecast = expected level × the period’s index',
            'Check: the indexes should average 1.0',
          ],
        },
      },
      {
        solve: {
          title: 'Taking out the season',
          prompt: 'January sales were 90 and January’s seasonal index is 0.75. What are January’s seasonally adjusted sales?',
          answer: 120,
          hints: [
            'Seasonally adjusted = actual ÷ index.',
            '90 ÷ 0.75.',
          ],
          solution: '90 ÷ 0.75 = 120. January is normally a weak month, 25% below average, so 90 is really a normal level of 120 once the season is removed.',
          after: 'The quiet month was not bad news. Only the adjusted number says what really happened.',
        },
      },
      {
        check: {
          ask: 'December sales were 180 (index 1.5). January sales were 90 (index 0.75). What happened to underlying sales?',
          replies: ['They fell by half', 'They stayed level', 'They doubled', 'They fell by a quarter'],
          right: 1,
          why: 'December adjusted: 180 ÷ 1.5 = 120. January adjusted: 90 ÷ 0.75 = 120. Both are 120. The fall from 180 to 90 was just the calendar.',
        },
      },
      { say: 'This is why seasonal businesses compare to the same period last year. Month-to-month changes mostly show the season, not a real change.' },
      { say: 'Watch for odd events: a promotion, a storm, a one-time bulk order. Mark them in the data or adjust for them, or they will bend your index.' },
      { say: 'Excel’s Forecast Sheet and FORECAST.ETS handle trend and seasonality for you. Still check the season length it found. Software can guess wrong.' },
      {
        check: {
          ask: 'A shop wants a seasonal naive forecast for next July. Which number is it?',
          replies: ['Last month’s sales', 'The average of all months', 'Last July’s sales', 'Next August’s sales'],
          right: 2,
          why: 'Seasonal naive means the same period last cycle. It captures the season but not the trend, so it makes a good baseline to beat.',
        },
      },
      { pause: 'Any questions so far? Indexes and adjusted values are easy to mix up. Ask me to redo the quarters if you want to see them again.' },
      {
        explain: {
          ask: 'Explain in your own words why a drop in sales from December to January might not be bad news.',
          look: ['season', 'index', 'adjust', 'normal', 'December', 'January'],
          model: 'December is usually a very strong month and January a weak one, so a drop is expected. Once you divide each by its seasonal index, the adjusted sales can be the same, which shows nothing really changed.',
        },
      },
      { say: 'Next time, the question that decides whether any of this is worth using. Is the model any good on data it has never seen?' },
    ],
    recap: [
      'A time series has trend, seasonality and noise. Pull them apart before forecasting.',
      'Baselines: naive (last value), moving average (mean of the last few) and seasonal naive (same period last cycle). A model must beat them.',
      'A seasonal index is a period’s average ÷ the overall average. Adjusted = actual ÷ index. Forecast = level × index.',
      'Compare with the same period last year, and mark odd events before trusting an index.',
    ],
    words: [
      { term: 'time series', means: 'measurements taken in time order, like monthly sales' },
      { term: 'trend', means: 'the long-run upward or downward direction of a series' },
      { term: 'seasonality', means: 'a pattern that repeats on a fixed calendar, like a yearly holiday peak' },
      { term: 'moving average', means: 'the average of the last few values, used to smooth noise or forecast' },
      { term: 'seasonal index', means: 'a period’s typical value divided by the overall average; 1.3 is 30% above' },
      { term: 'seasonally adjusted', means: 'a value divided by its seasonal index so periods can be compared fairly' },
      { term: 'naive forecast', means: 'a baseline that predicts the next value will equal the last one' },
    ],
    homework: {
      deed: 'Find the season in a real series',
      how: 'Get a year or two of monthly data you can see: your phone’s screen time, a local weather page’s monthly temperatures, a public sales series from a free data site such as FRED. Compute the average, then each month’s index, month ÷ the average. Say which months run high or low and make one forecast for the next year.',
      link: 'https://fred.stlouisfed.org/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ba303-4',
    title: 'Testing models and avoiding overfitting',
    minutes: 14,
    goals: [
      'Split data into training and test sets, correctly for a time series',
      'Recognize overfitting from the gap between training and test error',
      'Compute a forecast error and check that a model beats a baseline',
    ],
    steps: [
      {
        say: 'Anyone can build a model that is perfect on the past. The skill is knowing whether it will work tomorrow. Today is about not fooling yourself.',
        board: {
          title: 'Testing Models',
          lines: [
            'Train on one part, test on another',
            'Overfitting: memorizing noise',
            'Measuring error and beating the baseline',
            'Leakage and drift',
          ],
        },
      },
      { say: 'Picture a student who memorizes the practice exam, answer by answer. A perfect score there, and a poor one on the real test. Models do the same.' },
      {
        say: 'The cure is simple. Hold some data back. Fit the model on one part and judge it on the part it has never seen.',
        board: {
          title: 'Train and test',
          lines: [
            'Training data: fit the model on this',
            'Test data: judge the model on this, once, at the end',
            'Typical split: 70–80% train, 20–30% test',
            'Time series: the test set is the LATEST periods',
            'Never adjust the model by peeking at the test set',
          ],
        },
      },
      { say: 'With a time series, never shuffle. Train on earlier periods and test on later ones, as in real life. Shuffling lets the model peek at the future.' },
      { say: 'Overfitting is when a model fits the noise in the training data, not the pattern. Its training error looks wonderful, and its test error does not.' },
      {
        lab: {
          title: 'Three models, one test',
          at: 1,
          intro: 'Come to the data wall. Bao fit three forecasting models to 60 months of sales and put their errors up side by side.',
          steps: [
            { do: 'Read the error table', see: 'Model A, a straight line: training error 8, test error 9. Model B, a gentle curve: training 5, test 6. Model C, a very wiggly curve: training 0.5, test 15. Errors are in units sold.' },
            {
              do: 'Compare the training errors',
              ask: 'Which model has the lowest training error?',
              replies: ['A', 'B', 'C'],
              right: 2,
              why: 'Model C’s 0.5 is the lowest. A model with many twists can bend through nearly every past point, so a tiny training error is no proof of skill.',
            },
            {
              do: 'Compare the test errors',
              ask: 'Which model would you use to forecast next year?',
              replies: ['A', 'B', 'C'],
              right: 1,
              why: 'Model B has the lowest test error, 6. It generalizes best. A is a little too simple and C is far too wiggly. Choose by test error.',
            },
            { do: 'Overlay model C on the newest months', see: 'Its curve swings wildly between the old points, chasing every bump of noise. When new data arrive, it misses them badly. That is overfitting.' },
            {
              do: 'Bao says: “C fits history best, so use C”',
              ask: 'What is the best reply?',
              replies: ['Agreed, lower training error is better', 'History is what C memorized, and its test error is the highest', 'Add even more twists to C'],
              right: 1,
              why: 'The test set stands in for the future. The model with the biggest gap between training and test error has memorized noise, and more twists would widen it.',
            },
          ],
          record: 'In your own words: how can you tell a model has overfit, using only two numbers?',
          after: 'A wide gap between training and test error is the signature of overfitting. Simpler and honest beats complex and flattering.',
        },
      },
      {
        say: 'There is a middle path between too simple and too wiggly. Copy the three cases.',
        board: {
          title: 'Fit and complexity',
          lines: [
            'Too simple: misses the pattern (underfit)',
            'About right: low TEST error',
            'Too complex: chases the noise (overfit)',
            'Choose by test error, not training error',
          ],
        },
      },
      { say: 'To compare models, boil the misses to one number. The most readable is MAE, the mean absolute error: the average size of the misses, ignoring sign.' },
      {
        solve: {
          title: 'A forecast’s average miss',
          prompt: 'Actual sales: 100, 120, 90, 110. Forecasts: 110, 100, 95, 105. What is the mean absolute error (MAE)?',
          answer: 10,
          unit: 'units',
          hints: [
            'The misses are actual minus forecast: −10, +20, −5, +5. Drop the signs.',
            '10 + 20 + 5 + 5 = 40. Divide by 4.',
          ],
          solution: 'Misses: 100−110 = −10, 120−100 = +20, 90−95 = −5, 110−105 = +5. Absolute values: 10, 20, 5, 5. Their sum is 40. MAE = 40 ÷ 4 = 10 units.',
          after: 'Ten units a month on average. Another measure, RMSE, squares the misses first, so it punishes big ones more. MAE is easier to explain.',
        },
      },
      { say: 'A number alone does not say if it is good. Compare with a baseline. If a naive forecast has an MAE of 10, a fancy model at 12 is worse than nothing.' },
      {
        check: {
          ask: 'A model has a test MAE of 12. A naive forecast on the same test data has an MAE of 10. What should you conclude?',
          replies: ['The model is better because it is more complex', 'The model is worse than the baseline, so do not use it yet', 'MAE cannot compare models', 'The naive forecast overfit'],
          right: 1,
          why: 'Lower error is better, and the baseline’s 10 beats the model’s 12. A model has to earn its complexity by beating the simple one on unseen data.',
        },
      },
      { say: 'Another trap is leakage. A feature leaks when it carries information you would not have when you must predict. Tests look great, and real use fails.' },
      {
        check: {
          ask: 'You predict which customers will cancel. Which input is a leak?',
          replies: ['Months as a customer', 'Support tickets in the last 30 days', 'The “cancellation reason” field, filled in at cancellation', 'The plan the customer is on'],
          right: 2,
          why: 'The cancellation reason only exists after the customer has left. A model that sees it “predicts” perfectly in testing and has nothing to use in real life.',
        },
      },
      { say: 'One split can be lucky. Cross-validation repeats it: cut the data into k parts, test on each in turn, and average. For time series, roll forward.' },
      { say: 'After launch, the world changes. Prices, customers, habits. Watch the model’s error each month, and retrain when it drifts. A model is a living tool.' },
      {
        say: 'Here is the checklist to carry out of this room.',
        board: {
          title: 'Before you trust a model',
          lines: [
            'Beat a simple baseline on unseen data',
            'Honest split: by time for time series',
            'An error measure tied to a business cost',
            'No leaks: only what you will know in advance',
            'Watch it after launch, and retrain when it drifts',
          ],
        },
      },
      { pause: 'Any questions so far? This lesson is the difference between a demo and a tool. Ask about anything you will have to defend.' },
      {
        explain: {
          ask: 'Explain how a model can look perfect in testing and still fail in real use. Give at least one cause.',
          look: ['overfit', 'test', 'training', 'leak', 'unseen', 'baseline', 'memoriz'],
          model: 'It may have overfit, memorizing the noise in the training data, so it fails on new data. Or a feature may leak information that is not available at prediction time. Judging only on unseen data and a baseline catches both.',
        },
      },
      { say: 'You can now forecast, classify, handle the calendar, and test honestly. Doubt your results. That is not weakness. It is the whole job.' },
    ],
    recap: [
      'Fit on training data, judge on test data it has never seen. For a time series, the test set is the latest periods.',
      'Overfitting shows as a low training error and a much higher test error. Pick the model by test error.',
      'MAE is the average size of the misses. A model must beat a simple baseline on the same test data.',
      'Watch for leakage and for drift after launch.',
    ],
    words: [
      { term: 'training set', means: 'the data a model is fit on' },
      { term: 'test set', means: 'data held back to judge the model on' },
      { term: 'overfitting', means: 'fitting the noise in the training data, so the model fails on new data' },
      { term: 'MAE', means: 'mean absolute error: the average size of the forecast misses, ignoring sign' },
      { term: 'cross-validation', means: 'repeating the train and test split on different parts of the data and averaging' },
      { term: 'leakage', means: 'a model input that carries information not available when you must predict' },
      { term: 'drift', means: 'the world changing so a once-good model gets worse' },
    ],
    homework: {
      deed: 'Beat a baseline on held-out data',
      how: 'Take a series you can get: 24 months of any public monthly number. Hold the last 6 months back as the test set. Make a naive forecast and a moving-average forecast from the earlier months, and compute each one’s MAE on the 6 test months. Write which won and one reason a fancier model might not beat it.',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ba303-5',
    title: 'Practice: regression with several predictors',
    minutes: 14,
    goals: [
      'Forecast from a regression with several predictors, including a yes/no one',
      'Set up dummy variables without falling into the dummy trap',
      'Read a residual plot and spot a model that is missing something',
    ],
    steps: [
      {
        say: 'Unit two is practice. Less talk from me, more work from you. We start with the regression from lesson one, now with more than one predictor.',
        board: {
          title: 'Practice: Several Predictors',
          lines: [
            'Read a fitted equation and forecast from it',
            'Yes/no predictors as 0 and 1',
            'Check the residuals before you trust it',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'Real sales move with many things at once: ads, price, holidays, weather. A regression with several predictors gives each its own coefficient.' },
      {
        say: 'Here is a fitted model for weekly sales in units. Watch how I use it, then you will do one.',
        board: {
          title: 'Worked example',
          lines: [
            'Sales = 40 + 3·ads − 2·price + 15·holiday',
            'Next week: ads = 10, price = 8, holiday = 1',
            '40 + 3×10 − 2×8 + 15×1',
            '40 + 30 − 16 + 15 = 69 units',
          ],
        },
      },
      { say: 'Read each coefficient with the others held fixed. One more unit of ads goes with 3 more sales. One dollar more on price goes with 2 fewer.' },
      { say: 'The holiday is a dummy variable: 1 in a holiday week, 0 otherwise. Its coefficient, 15, is the extra a holiday week adds, all else the same.' },
      {
        solve: {
          title: 'Forecast from the equation',
          prompt: 'Using Sales = 40 + 3·ads − 2·price + 15·holiday, forecast a week with ads = 12, price = 9 and no holiday.',
          answer: 58,
          unit: 'units',
          hints: [
            'No holiday means holiday = 0, so that term drops out.',
            '40 + 3×12 − 2×9 = 40 + 36 − 18.',
          ],
          solution: '40 + 3×12 − 2×9 + 15×0 = 40 + 36 − 18 + 0 = 58 units.',
          after: 'Fifty-eight. Now one more, on your own, with a twist in it.',
        },
      },
      {
        solve: {
          title: 'What is a holiday worth?',
          prompt: 'Same equation. Two weeks have identical ads and price. One is a holiday week and one is not. How many more units does the model forecast for the holiday week?',
          answer: 15,
          unit: 'units',
          hints: [
            'Everything is the same except the holiday dummy, which goes from 0 to 1.',
            'The difference is just the holiday coefficient times 1.',
          ],
          solution: 'All other terms cancel. The only change is 15 × (1 − 0) = 15 more units for the holiday week.',
          after: 'Right. A dummy’s coefficient is a shift up or down, the same size whatever the other numbers are.',
        },
      },
      {
        say: 'For a category with many values, like the month, use one dummy fewer than there are values. The one left out is the baseline.',
        board: {
          title: 'Dummy variables',
          lines: [
            'Yes/no: one column of 0s and 1s',
            '12 months: 11 dummy columns, January as base',
            'Each coefficient: that month vs. January',
            'All 12 plus an intercept: the dummy trap',
          ],
        },
      },
      {
        check: {
          ask: 'You add a dummy for each of the 7 days of the week, plus an intercept. The software complains or gives odd numbers. Why?',
          replies: ['Seven columns always add to 1, which copies the intercept', 'Days of the week cannot be predictors', 'You need 8 dummies', 'Dummies must be 1 and 2'],
          right: 0,
          why: 'Every row has exactly one day set to 1, so the seven columns sum to the intercept’s column. Drop one day and make it the baseline.',
        },
      },
      { say: 'Two mistakes I see most. First, a predictor you will not know in advance. Next week’s temperature is only a forecast itself, with its own error.' },
      { say: 'Second, two predictors that move together, such as TV and online ads launched as one campaign. Their coefficients swing wildly.' },
      { say: 'That is collinearity. The fit can still forecast well, but you cannot read either coefficient on its own.' },
      {
        check: {
          ask: 'TV and online ad spend always rise and fall together in your data. Their coefficients flip sign when you add a week. What is happening?',
          replies: ['The model is overfit by holidays', 'Collinearity: the model cannot tell the two apart', 'The intercept is wrong', 'There are too few dummies'],
          right: 1,
          why: 'When two predictors move as one, the data cannot split credit between them. Combine them into total ads, or vary them separately in a test.',
        },
      },
      {
        say: 'Always plot the residuals before you trust a fit. A good model leaves a shapeless cloud. A shape means something is missing.',
        board: {
          title: 'Reading a residual plot',
          lines: [
            'Shapeless cloud around 0: good',
            'A curve: the relationship is not straight',
            'A funnel: misses grow with the size of y',
            'Runs over time: a season or trend is missing',
          ],
        },
      },
      {
        lab: {
          title: 'What the residuals are telling you',
          at: 1,
          intro: 'Come to the data wall. Bao fit sales on ads and price for 52 weeks and plotted the residuals by week.',
          steps: [
            { do: 'Look at the residuals by week', see: 'Most weeks sit near zero. But weeks 47 to 52 are all far above it, by 20 to 30 units each. Week 13 is also high.' },
            {
              do: 'Think about the calendar',
              ask: 'What is the model most likely missing?',
              replies: ['A holiday or season effect late in the year', 'A bigger intercept', 'More decimal places'],
              right: 0,
              why: 'A run of misses in the same weeks each year points to the calendar. Late November and December are the holiday season, and week 13 is often near Easter.',
            },
            { do: 'Add a holiday dummy and refit', see: 'The run in weeks 47 to 52 shrinks to small misses either side of zero. The residual cloud now looks shapeless.' },
            {
              do: 'Check the new residuals against size',
              ask: 'The misses are about ±5 at low sales and ±25 at high sales. What shape is that?',
              replies: ['A curve', 'A funnel', 'A shapeless cloud'],
              right: 1,
              why: 'Misses that grow with the level make a funnel. Analysts often model the log of sales then, so effects read as percentages.',
            },
          ],
          record: 'In your own words: what did the run of high residuals in late weeks tell you?',
          after: 'The residuals are the model telling you what it does not know. Read them every time.',
        },
      },
      { say: 'To check your own work, recompute one forecast by hand from the coefficients. If your hand number and the spreadsheet differ, find out why.' },
      { pause: 'Any questions so far? Dummies and residual plots are where most first models go wrong. Ask now.' },
      {
        note: {
          prompt: 'In your own words: what a dummy variable is, and how a residual plot shows a missing effect.',
          example: 'A dummy is a 0/1 column for a yes/no fact, like a holiday week. A run of residuals on one side of zero shows the model is missing something.',
        },
      },
      { say: 'In a spreadsheet, =LINEST with several x columns fits all of this. Excel’s Analysis ToolPak prints the same, with more detail.' },
      { say: 'Next time: practice with churn scores, ranking customers so a busy team calls the right ones first.' },
    ],
    recap: [
      'With several predictors, each coefficient is the change in y for one step of that predictor, the others held fixed.',
      'A yes/no fact becomes a 0/1 dummy. A category with k values needs k − 1 dummies, or you fall into the dummy trap.',
      'Watch for predictors you will not know in advance, and for collinearity between predictors that move together.',
      'Plot the residuals: a curve, a funnel or a run over time means the model is missing something.',
    ],
    words: [
      { term: 'multiple regression', means: 'a regression with more than one predictor' },
      { term: 'dummy variable', means: 'a 0/1 column for a yes/no fact or one value of a category' },
      { term: 'dummy trap', means: 'including a dummy for every value plus an intercept, which makes the model unsolvable' },
      { term: 'collinearity', means: 'predictors that move together so closely the model cannot separate their effects' },
      { term: 'residual plot', means: 'a chart of the misses, used to spot what a model is missing' },
    ],
    homework: {
      deed: 'Add a yes/no predictor to a regression and read its residuals',
      how: 'Use your data from lesson one, or 12+ rows of anything you track. Add a 0/1 column for a yes/no fact (a weekend, an exam week). Fit it with =LINEST in Excel or Google Sheets. Write what the dummy’s coefficient means, plot the residuals by row, and note any shape you see.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ba303-6',
    title: 'Practice: ranking customers by risk',
    minutes: 14,
    goals: [
      'Turn churn scores into a ranked list and compute lift',
      'Check whether scores are calibrated, bin by bin',
      'Define the churn label and snapshot date so the model is honest',
    ],
    steps: [
      {
        say: 'Last unit you graded a churn model. In practice nobody acts on every flag. They take a ranked list and work down it. Today we practice that.',
        board: {
          title: 'Practice: Ranking by Risk',
          lines: [
            'Sort customers by their score',
            'Lift: how much better than random',
            'Calibration: does 0.2 mean 20%?',
            'Snapshot dates and the label window',
          ],
        },
      },
      { say: 'A retention team can call maybe 500 people a week. So the question is not “who will leave” but “who are the 500 most worth calling.”' },
      {
        say: 'Sort every customer by score, highest first, and cut the list into ten equal groups, called deciles. The top decile is the riskiest tenth.',
        board: {
          title: 'From scores to a call list',
          lines: [
            'Score every customer from 0 to 1',
            'Sort highest first',
            'Cut into ten deciles',
            'Work down from the top as time allows',
          ],
        },
      },
      { say: 'In a spreadsheet that is a sort, then =PERCENTRANK or a row number divided by the count. In SQL it is NTILE(10). Nothing fancy.' },
      {
        say: 'Lift compares a group’s churn rate to the overall rate. Watch the worked example.',
        board: {
          title: 'Lift, worked',
          lines: [
            '10,000 customers, 500 leave: overall rate 5%',
            'Top decile: 1,000 customers, 200 of them leave',
            'Top decile rate: 200 ÷ 1,000 = 20%',
            'Lift = 20% ÷ 5% = 4',
            'Calling the top tenth finds leavers 4× as often',
          ],
        },
      },
      {
        solve: {
          title: 'Lift in the top decile',
          prompt: '20,000 customers, of whom 1,200 leave. The top decile by score has 2,000 customers, and 420 of them leave. What is the lift of the top decile?',
          answer: 3.5,
          hints: [
            'Overall rate: 1,200 ÷ 20,000. Top decile rate: 420 ÷ 2,000.',
            'Overall is 6%. Top decile is 21%. Divide 21 by 6.',
          ],
          solution: 'Overall rate = 1,200 ÷ 20,000 = 6%. Top decile rate = 420 ÷ 2,000 = 21%. Lift = 21% ÷ 6% = 3.5.',
          after: 'A lift of 3.5. Calling that tenth finds leavers three and a half times as often as calling at random.',
        },
      },
      {
        solve: {
          title: 'How many leavers in the top fifth?',
          prompt: 'Same 20,000 customers and 1,200 leavers. The top two deciles together hold 660 of the leavers. What share of all leavers does calling them catch, as a percent?',
          answer: 55,
          unit: 'percent',
          hints: [
            'This is recall for the top fifth: leavers caught ÷ all leavers.',
            '660 ÷ 1,200.',
          ],
          solution: 'Leavers caught ÷ all leavers = 660 ÷ 1,200 = 0.55, or 55%. Calling a fifth of the customers reaches more than half of the leavers.',
          after: 'Fifty-five percent from a fifth of the calls. That sentence is what wins a manager over.',
        },
      },
      {
        check: {
          ask: 'A model’s top decile has a lift of 1.0. What does that mean?',
          replies: ['It finds leavers four times as often', 'It is no better than picking customers at random', 'Every customer in it leaves', 'It is perfectly calibrated'],
          right: 1,
          why: 'Lift 1 means the group churns at the same rate as everyone. The ranking adds nothing, so the model is no help for choosing whom to call.',
        },
      },
      { say: 'Watch the mistake people make here: they report lift for the top decile only. Show the whole table, so a manager can see where it stops paying.' },
      { say: 'Ranking only needs the order to be right. But if finance multiplies your scores by dollars, the scores themselves must be right. That is calibration.' },
      {
        lab: {
          title: 'Is a score of 0.2 really 20%?',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne grouped test customers by their score and counted how many really left in each group.',
          steps: [
            { do: 'Read the calibration table', see: 'Scores 0.0–0.1: 2,000 customers, 3% left. Scores 0.1–0.3: 1,000 customers, 19% left. Scores 0.3–0.5: 400 customers, 62% left.' },
            {
              do: 'Compare the middle group',
              ask: 'Customers scored 0.1 to 0.3 left at 19%. Is that bin well calibrated?',
              replies: ['Yes, 19% is close to the bin’s average score of about 0.2', 'No, it should be 50%', 'No, it should be 0%'],
              right: 0,
              why: 'The average score in that bin is about 0.2, and 19% really left. Close agreement between score and rate is what calibrated means.',
            },
            {
              do: 'Compare the top group',
              ask: 'Customers scored 0.3 to 0.5 left at 62%. What does that say?',
              replies: ['The scores are too high there', 'The scores are too low there', 'The bin is perfect'],
              right: 1,
              why: 'They averaged about 0.4 but 62% left, so the model under-states their risk. The order may still be right, but dollar estimates from it would be too small.',
            },
            { do: 'Ask what to do about it', see: 'Corinne notes two fixes: recalibrate the scores on recent data, or report rates by bin rather than raw scores to finance.' },
          ],
          record: 'In your own words: why can a model rank customers well but still give wrong probabilities?',
          after: 'Order for the call list, calibration for the money. Check both.',
        },
      },
      {
        say: 'The most common hidden mistake is the label. Decide exactly what “churned” means, and when you take the snapshot of each customer.',
        board: {
          title: 'Snapshot and label',
          lines: [
            'Snapshot date: what we knew on, say, March 1',
            'Features: only data from before March 1',
            'Label: cancelled between March 1 and March 31?',
            'Score live customers the same way',
          ],
        },
      },
      { say: 'Train on old snapshots, where you know what happened next. Then score today’s customers with exactly the same feature recipe.' },
      {
        check: {
          ask: 'Features are built from data up to March 1. The label is cancellation in March. Which feature breaks the rule?',
          replies: ['Logins in February', 'Support tickets in the 90 days before March 1', 'Number of logins in March', 'Plan type on March 1'],
          right: 2,
          why: 'March logins happen during the label window. A customer who cancels on March 3 logs in less in March, so the feature smuggles in the answer.',
        },
      },
      { say: 'Leavers are rare, so some teams oversample them in training. Fine. But test on data with the real mix, or every score on the test will flatter.' },
      { pause: 'Any questions so far? Lift and calibration are easy to mix up. Ask if they still blur together.' },
      {
        explain: {
          ask: 'Explain the difference between a model that ranks well and one that is well calibrated, and when each one matters.',
          look: ['rank', 'order', 'lift', 'calibrat', 'probabilit', 'dollar'],
          model: 'Ranking well means the riskiest customers come first, which is all a call list needs; lift measures it. Calibrated means a 0.2 score really leaves 20% of the time, which matters when scores are turned into dollars.',
        },
      },
      { say: 'To check your own work, add up the leavers across all ten deciles. They must equal the total. If not, a customer was dropped or counted twice.' },
      { say: 'Next time, back to time series: smoothing, and forecasts that respect the season.' },
    ],
    recap: [
      'Sort by score and cut into deciles. Lift = a group’s rate ÷ the overall rate, and lift 1 means no better than random.',
      'Calibration asks whether a score of 0.2 really means 20% leave. Check it bin by bin on test data.',
      'Fix a snapshot date: features only from before it, the label from a window after it.',
      'Oversample leavers in training if you like, but test on the real mix.',
    ],
    words: [
      { term: 'decile', means: 'one of ten equal groups after sorting by score' },
      { term: 'lift', means: 'a group’s rate of the outcome divided by the overall rate' },
      { term: 'calibration', means: 'how closely predicted probabilities match the rates that really happen' },
      { term: 'snapshot date', means: 'the moment a customer is described; features come only from before it' },
      { term: 'label window', means: 'the period after the snapshot in which the outcome is counted' },
    ],
    homework: {
      deed: 'Rank 20 predictions and compute their lift',
      how: 'Use your 20 yes/no predictions from lesson two, or make 20 new ones, each with a probability (10% to 90%). Sort by probability, split into a top half and bottom half, and compute each half’s hit rate and the top half’s lift. Then bin by probability and check calibration. Write two sentences on what you found.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ba303-7',
    title: 'Practice: smoothing and seasonal forecasts',
    minutes: 13,
    goals: [
      'Update a simple exponential smoothing forecast by hand',
      'Choose between a quick and a steady smoothing weight',
      'Make a seasonal naive forecast and spot sales that are not demand',
    ],
    steps: [
      {
        say: 'You know the naive forecast, the moving average and the seasonal index. Today we practice two methods forecasters use every week.',
        board: {
          title: 'Practice: Smoothing',
          lines: [
            'Seasonal naive: same period last year',
            'Exponential smoothing: a weighted memory',
            'Choosing the weight α',
            'Sales are not always demand',
          ],
        },
      },
      {
        say: 'The seasonal naive forecast says next December equals last December. Simple, and with strong seasons it is a hard baseline to beat.',
        board: {
          title: 'Seasonal naive',
          lines: [
            'Monthly: next March = last March',
            'Weekly: next Monday = last Monday',
            'Last December 340, so next December 340',
            'Any model must beat this to earn its keep',
          ],
        },
      },
      { say: 'A moving average weights its last few values equally and forgets the rest. Exponential smoothing weights every past value, the newest most.' },
      {
        say: 'Here is the update rule, and a worked step. Copy it.',
        board: {
          title: 'Simple exponential smoothing',
          lines: [
            'New forecast = α·actual + (1 − α)·old forecast',
            'α between 0 and 1',
            'Old forecast 100, actual 120, α = 0.3',
            '0.3×120 + 0.7×100 = 36 + 70 = 106',
          ],
        },
      },
      { say: 'Read it as a correction. The forecast was 20 too low, so it moves up by α times the miss: 0.3 × 20 = 6. One rule, two ways to see it.' },
      {
        solve: {
          title: 'One smoothing step',
          prompt: 'Old forecast 200, actual 180, α = 0.2. What is the new forecast?',
          answer: 196,
          unit: 'units',
          hints: [
            'New = 0.2 × 180 + 0.8 × 200.',
            '36 + 160.',
          ],
          solution: 'New = 0.2 × 180 + 0.8 × 200 = 36 + 160 = 196. Or as a correction: the miss is −20, and 0.2 × −20 = −4, so 200 − 4 = 196.',
          after: 'Good. Now two steps in a row, on your own.',
        },
      },
      {
        solve: {
          title: 'Two steps in a row',
          prompt: 'Start with a forecast of 50 and α = 0.5. The next two actuals are 60 and then 40. What is the forecast after both updates?',
          answer: 47.5,
          unit: 'units',
          hints: [
            'First update: 0.5 × 60 + 0.5 × 50 = 55.',
            'Second update: 0.5 × 40 + 0.5 × 55.',
          ],
          solution: 'After 60: 0.5×60 + 0.5×50 = 55. After 40: 0.5×40 + 0.5×55 = 20 + 27.5 = 47.5.',
          after: 'Each new forecast carries the old one inside it. That is the weighted memory.',
        },
      },
      {
        lab: {
          title: 'A quick α and a steady α',
          at: 1,
          intro: 'Come to the data wall. Bao smoothed the same noisy weekly sales twice, once with α = 0.1 and once with α = 0.8.',
          steps: [
            { do: 'Look at the two forecast lines', see: 'The α = 0.8 line jumps after almost every week, copying the noise. The α = 0.1 line is calm but slow, still low weeks after sales stepped up.' },
            {
              do: 'Sales jump to a new level and stay there',
              ask: 'Which line catches up faster?',
              replies: ['α = 0.8', 'α = 0.1', 'Both the same'],
              right: 0,
              why: 'A high α puts most weight on the newest actual, so it reacts fast. The price is that it also reacts to every random bump.',
            },
            {
              do: 'Compare their test MAE',
              ask: 'Test MAE is 14 for α = 0.8, 11 for α = 0.3 and 13 for α = 0.1. Which α do you choose?',
              replies: ['0.8', '0.3', '0.1'],
              right: 1,
              why: 'Choose by error on data the model has not seen. The middle value balances reacting to real change against chasing noise.',
            },
          ],
          record: 'In your own words: what does a high α do well, and what does it do badly?',
          after: 'Software picks α the same way: it tries many and keeps the one with the smallest error.',
        },
      },
      {
        say: 'Smoothing has family members. Holt’s method adds a trend. Holt-Winters adds a season too. Excel’s FORECAST.ETS fits a version for you.',
        board: {
          title: 'The smoothing family',
          lines: [
            'Simple: level only',
            'Holt: level + trend',
            'Holt-Winters: level + trend + season',
            'Excel: =FORECAST.ETS(date, values, timeline)',
          ],
        },
      },
      {
        check: {
          ask: 'Monthly sales have a steady rise and a December peak every year. Which smoothing method fits?',
          replies: ['Simple exponential smoothing', 'Holt’s method', 'Holt-Winters', 'A seasonal naive with no trend'],
          right: 2,
          why: 'Holt-Winters carries a level, a trend and a season. Simple smoothing would lag the rise and miss December, and Holt would miss the season.',
        },
      },
      { say: 'A common slip: starting the smoothing at zero. Start the first forecast at the first actual, or the early forecasts are far too low.' },
      { say: 'Now a real-world trap. Your data are sales, but you want demand. When the shelf is empty, sales stop while demand goes on.' },
      { say: 'Mark the periods with stockouts, and do not let the model learn that demand fell. Treat those numbers as at least, not exactly.' },
      {
        check: {
          ask: 'A store sold 40 loaves every Saturday for a month, and sold out by noon each time. What is the best reading?',
          replies: ['Saturday demand is exactly 40', 'Saturday demand is at least 40, maybe much more', 'Saturday demand is falling', 'The data are useless'],
          right: 1,
          why: 'Selling out caps the number you see. True demand was 40 or more. A forecast built on those 40s would keep the shelf short forever.',
        },
      },
      { say: 'Promotions do the same in reverse. A two-for-one week is not normal demand. Flag it, so the model does not expect it again next year.' },
      { say: 'Also watch the calendar itself. Some months have five weekends, and Easter moves between March and April. Line up like with like.' },
      { pause: 'Any questions so far? Smoothing looks simple, and it is. Most of the skill is in choosing α and cleaning the inputs.' },
      {
        note: {
          prompt: 'In your own words: the smoothing update rule, and why sales are not always demand.',
          example: 'New forecast = α times the actual plus (1 − α) times the old forecast. When the shelf is empty, sales stop but demand does not.',
        },
      },
      { say: 'To check your own work, recompute the first two smoothing steps by hand. Next lesson, we test forecasts the way professionals do: walking forward.' },
    ],
    recap: [
      'Seasonal naive: next period equals the same period last year. A strong baseline when seasons are strong.',
      'Exponential smoothing: new = α·actual + (1 − α)·old. A high α reacts fast and chases noise; a low α is steady and slow.',
      'Holt adds a trend, Holt-Winters a season. Choose α by test error.',
      'Sales are capped by stock. Mark stockouts, and line up calendars before comparing.',
    ],
    words: [
      { term: 'exponential smoothing', means: 'a forecast that updates by a fraction α of each new miss' },
      { term: 'α (alpha)', means: 'the smoothing weight, from 0 to 1; higher reacts faster' },
      { term: 'seasonal naive', means: 'a forecast equal to the same period one season ago' },
      { term: 'Holt-Winters', means: 'exponential smoothing with level, trend and season' },
      { term: 'stockout', means: 'running out of stock, so sales understate true demand' },
    ],
    homework: {
      deed: 'Smooth a real weekly series with two values of α',
      how: 'Take 12+ weeks of a number you can get: your step count, spending, or a public series. In a spreadsheet, start the forecast at the first value and apply the smoothing rule with α = 0.2 and α = 0.7 in two columns. Compute each one’s MAE over the last 4 weeks and write which you would use and why.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ba303-8',
    title: 'Practice: backtesting and reading your errors',
    minutes: 14,
    goals: [
      'Run a walk-forward backtest of a forecast',
      'Compute MAPE and bias, and know when MAPE breaks',
      'Turn past errors into an honest range for the next forecast',
    ],
    steps: [
      {
        say: 'One test split can be lucky. Today you practice the way forecasters really test: walking forward through time, one step at a time.',
        board: {
          title: 'Practice: Backtesting',
          lines: [
            'Walk forward through the past',
            'MAPE: misses as a percent',
            'Bias: too high or too low on average',
            'A range from your own errors',
          ],
        },
      },
      {
        say: 'Pretend it is month 24. Forecast month 25 using only months 1 to 24. Then step to month 25, forecast 26, and so on. Record every miss.',
        board: {
          title: 'Walk-forward backtest',
          lines: [
            'Train on 1–24, forecast 25, record the miss',
            'Train on 1–25, forecast 26, record the miss',
            '… until the end of the data',
            'Average the misses: an honest error',
          ],
        },
      },
      { say: 'In a spreadsheet, each row’s forecast uses only rows above it. A formula that reaches down to a later row is a leak. Check one cell by hand.' },
      { say: 'That is the same as how the forecast will be used: each month, with only the past. Many forecast origins, so one lucky month cannot fool you.' },
      {
        say: 'MAE is in units. Managers often want a percent, so we also use MAPE. Here it is, worked.',
        board: {
          title: 'MAPE, worked',
          lines: [
            'MAPE = average of |actual − forecast| ÷ actual',
            'Actual 100, forecast 90: 10%',
            'Actual 200, forecast 220: 10%',
            'Actual 50, forecast 55: 10%',
            'MAPE = 10%',
          ],
        },
      },
      {
        solve: {
          title: 'Compute a MAPE',
          prompt: 'Actuals: 80, 100, 100. Forecasts: 100, 90, 75. What is the MAPE, as a percent?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Each percent miss is |actual − forecast| ÷ actual: 20 ÷ 80, 10 ÷ 100, 25 ÷ 100.',
            'That is 25%, 10% and 25%. Average them.',
          ],
          solution: '|80−100| ÷ 80 = 25%. |100−90| ÷ 100 = 10%. |100−75| ÷ 100 = 25%. MAPE = (25 + 10 + 25) ÷ 3 = 60 ÷ 3 = 20%.',
          after: 'Careful with the averages. Percent misses are averaged, not the raw misses.',
        },
      },
      { say: 'A classic mistake is to average the raw misses and divide by the average actual. That is a different number. Average the percent misses.' },
      { say: 'MAPE breaks when actuals are near zero. Sell 1 when you forecast 3, and that week is a 200% miss. For slow sellers, use MAE instead.' },
      {
        check: {
          ask: 'A spare part sells 0, 1 or 2 a week. Which error measure should you report?',
          replies: ['MAPE, because managers like percents', 'MAE, because MAPE explodes or divides by zero', 'R²', 'Lift'],
          right: 1,
          why: 'With actuals of 0 or 1, MAPE divides by zero or by tiny numbers and swings wildly. MAE in units stays readable for slow sellers.',
        },
      },
      {
        say: 'Size of the miss is one question. Direction is another. Bias is the average of forecast minus actual, signs kept.',
        board: {
          title: 'Bias',
          lines: [
            'Bias = average of (forecast − actual)',
            'Positive: forecasting too high on average',
            'Negative: forecasting too low on average',
            'Near 0 with a big MAE: noisy, not lopsided',
          ],
        },
      },
      {
        solve: {
          title: 'Which way does it lean?',
          prompt: 'Over four weeks, forecasts minus actuals were +12, +8, −4 and +16. What is the bias?',
          answer: 8,
          unit: 'units',
          hints: [
            'Keep the signs and average them.',
            '12 + 8 − 4 + 16 = 32. Divide by 4.',
          ],
          solution: '(12 + 8 − 4 + 16) ÷ 4 = 32 ÷ 4 = +8. The forecast runs about 8 units high on average.',
          after: 'Plus eight. A steady lean like that usually has a cause: a promotion that ended, or a trend that flattened.',
        },
      },
      {
        lab: {
          title: 'Errors over time',
          at: 1,
          intro: 'Come to the data wall. Bao ran a walk-forward backtest over 18 months and plotted each month’s forecast minus actual.',
          steps: [
            { do: 'Read the first year of errors', see: 'Months 1 to 12 bounce above and below zero, from −15 to +14. No pattern.' },
            { do: 'Read the last six months', see: 'Months 13 to 18 are all positive: +10, +12, +15, +14, +18, +20. The forecast is too high every month now.' },
            {
              do: 'Ask what changed',
              ask: 'What does a run of growing positive errors most likely mean?',
              replies: ['Demand has shifted down and the model has not caught up', 'The model is perfect', 'MAPE is broken'],
              right: 0,
              why: 'Errors that stay on one side and grow are drift. Something changed, such as a competitor or a price rise. Investigate it and refit on recent data.',
            },
            { do: 'Set a tripwire', see: 'Bao adds a rule to the dashboard: if bias over the last three months passes ±10, flag it for review.' },
          ],
          record: 'In your own words: what does a long run of same-sign errors tell you?',
          after: 'A backtest is not only a score. Its errors over time tell you when the world moved.',
        },
      },
      { say: 'Report bias beside MAE. A store that is always 8 too high wastes stock every week, even if 8 sounds small.' },
      { say: 'Last, turn your backtest errors into a range. Sort the misses. If 80% of them fall within ±30 units, say: “about 500, likely 470 to 530.”' },
      {
        check: {
          ask: 'In a backtest, 80% of misses fell within ±40 units. This month’s forecast is 600. Which statement is honest?',
          replies: ['Sales will be 600', 'About 600, likely between 560 and 640', 'Between 0 and 1,200', 'At least 640'],
          right: 1,
          why: 'Your own past errors are the best guide to the size of the next one. A range built from them is honest and useful for planning stock or staff.',
        },
      },
      { say: 'Ranges should be wider the further ahead you forecast. A forecast three months out misses by more than one for next month.' },
      { pause: 'Any questions so far? MAPE and bias trip people up. Ask me to redo either one.' },
      {
        explain: {
          ask: 'Explain why a walk-forward backtest is a fairer test of a forecast than a single train/test split.',
          look: ['forward', 'past', 'month', 'many', 'lucky', 'origin', 'only'],
          model: 'It forecasts each period using only the data before it, the way the forecast will really be used, and it does so many times. One split can be lucky; many forecast origins average out the luck.',
        },
      },
      { say: 'That ends Practice. Next unit, On the Job: a store manager, a subscription business, a lender, and a forecast told to people who must act on it.' },
    ],
    recap: [
      'Walk-forward backtest: forecast each period from only the data before it, many times, and average the misses.',
      'MAPE averages percent misses. It breaks near zero, so use MAE for slow sellers.',
      'Bias = average of forecast − actual. A steady or growing lean means drift: investigate and refit.',
      'Give a range built from your own past errors: “about 600, likely 560 to 640.”',
    ],
    words: [
      { term: 'backtest', means: 'testing a forecast method on past data as if you were living through it' },
      { term: 'walk-forward', means: 'a backtest that moves the forecast origin forward one period at a time' },
      { term: 'MAPE', means: 'mean absolute percentage error: the average miss as a percent of the actual' },
      { term: 'bias', means: 'the average signed error; positive means forecasting too high' },
      { term: 'prediction interval', means: 'a range the actual value is likely to fall in, such as 80% of the time' },
    ],
    homework: {
      deed: 'Backtest a forecast walking forward and report MAPE and bias',
      how: 'Use your series from last lesson. In a spreadsheet, make a naive forecast for each period from the one before, for at least 10 periods. Add a column of forecast − actual and one of the percent miss. Compute MAE, MAPE and bias, and write a range for next period from your own misses.',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ba303-9',
    title: 'On the job: how much should the bakery bake?',
    minutes: 14,
    goals: [
      'Turn a manager’s question into a forecast with a clear horizon and unit',
      'Set a production quantity from a forecast and the cost of each kind of mistake',
      'Write the forecast up as a short email a manager can act on',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Each lesson is a real kind of request. Today a manager of six bakery cafés writes to you on a Thursday.',
        board: {
          title: 'On the Job: The Bakery',
          lines: [
            '“How many croissants should each café bake?”',
            'Data: the point-of-sale export',
            'A forecast, then a quantity',
            'The answer in an email',
          ],
        },
      },
      { say: 'Her email: “We throw out croissants on Mondays and sell out on Saturdays. Can you tell us how many to bake each day next week?”' },
      {
        say: 'First, pin down the question before any math. Four things.',
        board: {
          title: 'Pin it down',
          lines: [
            'What: croissants, per café, per day',
            'Horizon: the next 7 days',
            'Decision: how many to bake each morning',
            'Deadline: Friday, before the weekly order',
          ],
        },
      },
      { say: 'The data is the point-of-sale export: one row per item sold, with a time stamp and a store. Most cafés can download it as a CSV.' },
      { say: 'Group it to one row per café per day. Note the time each café sold its last croissant. A 1 PM sellout means the day’s sales are only a floor.' },
      {
        lab: {
          title: 'Reading the sales export',
          at: 0,
          intro: 'Come to the demonstration table. Corinne has eight weeks of one café’s croissant sales, grouped by day, with the sellout time.',
          steps: [
            { do: 'Read the weekday averages', see: 'Monday 38, Tuesday 41, Wednesday 44, Thursday 45, Friday 58, Saturday 60, Sunday 52. They baked 60 every day.' },
            { do: 'Read the sellout column', see: 'Saturday sold out before noon in 7 of 8 weeks. No other day ever sold out. Monday had 22 left over on average.' },
            {
              do: 'Judge the Saturday number',
              ask: 'What is the best reading of Saturday’s 60?',
              replies: ['Saturday demand is 60', 'Saturday demand is more than 60, capped by the 60 baked', 'Saturday demand is falling'],
              right: 1,
              why: 'Every Saturday they ran out, so 60 is the bake, not the demand. Treat it as at least 60 and look for clues, such as sales per hour before noon.',
            },
            {
              do: 'Look at sales before noon on Saturdays',
              ask: 'On Saturdays the 60 sell at about 12 an hour from 7 AM until they run out near noon. The café is open until 4. What does that suggest?',
              replies: ['Demand near 60', 'Demand could be well above 60', 'Demand is under 40'],
              right: 1,
              why: 'At 12 an hour, the four hours after noon could sell dozens more. It is a rough guess, but it shows how much the cap hides. A test bake of 75 would tell you.',
            },
          ],
          record: 'In your own words: why is Saturday’s 60 not the true demand?',
          after: 'Sales data lies at the cap. Always ask when the shelf ran out.',
        },
      },
      {
        say: 'The forecast itself can be simple: a seasonal naive by weekday, or smoothing for each weekday. Here, the weekly pattern is the whole story.',
        board: {
          title: 'The forecast, by weekday',
          lines: [
            'One series per café per weekday',
            'Smooth each: α about 0.3',
            'Raise capped Saturdays: a test bake will tell',
            'Backtest it: MAE and bias per weekday',
          ],
        },
      },
      {
        check: {
          ask: 'Why forecast each weekday separately here, instead of one daily series?',
          replies: ['Weekdays have no pattern', 'Demand differs a lot by weekday, and that pattern repeats every week', 'It needs less data', 'Spreadsheets cannot do daily series'],
          right: 1,
          why: 'Monday’s 38 and Saturday’s 60-plus are different worlds. Forecasting each weekday from its own history respects the weekly season.',
        },
      },
      { say: 'But a forecast is not an order. Baking exactly the forecast runs out about half the days. How many extra depends on what each mistake costs.' },
      {
        say: 'This is the newsvendor problem, used for anything that spoils: bread, flowers, newspapers. Copy the method.',
        board: {
          title: 'The newsvendor rule',
          lines: [
            'Short by one: lose the profit, price − cost',
            'Over by one: lose the cost of the waste',
            'Critical ratio = short ÷ (short + over)',
            'Bake so you cover demand that share of days',
            '$4 price, $1.50 cost: 2.50 ÷ 4.00 = 62.5%',
          ],
        },
      },
      {
        solve: {
          title: 'The critical ratio',
          prompt: 'A muffin sells for $5 and costs $1 to bake. Leftovers are thrown away. What is the critical ratio, as a percent?',
          answer: 80,
          unit: 'percent',
          hints: [
            'Short by one costs the profit: 5 − 1 = $4. Over by one costs the $1 baked and wasted.',
            '4 ÷ (4 + 1).',
          ],
          solution: 'Cost of being short = $5 − $1 = $4. Cost of being over = $1. Critical ratio = 4 ÷ (4 + 1) = 0.8, or 80%. Bake enough to cover demand on about 80% of days.',
          after: 'High profit, cheap waste: bake generously. If waste were costly, the ratio would fall.',
        },
      },
      {
        solve: {
          title: 'From forecast to bake',
          prompt: 'At the busiest of the six cafés, Friday’s forecast is 180 croissants. Your backtest shows demand is at or below the forecast plus 25 on 80% of days. The critical ratio is 80%. How many should the café bake?',
          answer: 205,
          unit: 'croissants',
          hints: [
            'You want to cover demand on 80% of days.',
            'The backtest says forecast + 25 does that: 180 + 25.',
          ],
          solution: 'An 80% critical ratio means cover demand on 80% of days. Demand is at or below forecast + 25 on 80% of days, so bake 180 + 25 = 205.',
          after: 'The forecast says what is likely. The costs say how much cushion to add. Keep the two apart in your head and in your email.',
        },
      },
      {
        check: {
          ask: 'Leftover croissants can now be sold the next morning at half price, so waste costs less. What happens to the right bake?',
          replies: ['It goes down', 'It goes up', 'It stays the same', 'It depends only on the forecast'],
          right: 1,
          why: 'Being over now costs less, so the critical ratio rises, and it pays to cover demand on more days. The forecast is the same; the cushion grows.',
        },
      },
      { say: 'To check your work, run last month through the rule: how many days would the new bake have sold out, and how much waste? Compare with what happened.' },
      { say: 'On the job, the tools vary. Excel with FORECAST.ETS, Python with pandas, or a planning system. The thinking is the same in all of them.' },
      { say: 'And the answer goes back in writing. Lead with the action, give the range, say the one assumption that matters, and offer a test.' },
      {
        code: {
          title: 'The email to the café manager',
          kind: 'write',
          prompt: 'Write the email (60 to 150 words): the bake you recommend for Saturday and Monday, the forecast range, one assumption, and a test to run.',
          starter: 'Hi, I looked at the data and the numbers are interesting.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Recommends an action', uses: '\\b(recommend|suggest|propose)\\b', flags: 'i' },
            { name: 'Mentions Saturday and Monday', uses: 'Saturday[\\s\\S]*Monday|Monday[\\s\\S]*Saturday' },
            { name: 'Gives a range (between, to, or ±)', uses: '\\b(between|range)\\b|\\d+\\s*(to|–|-)\\s*\\d+|±', flags: 'i' },
            { name: 'States an assumption', uses: '\\b(assum\\w*|if)\\b', flags: 'i' },
            { name: 'Offers a test', uses: '\\b(test|trial|try)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the numbers: “I recommend baking 75 on Saturday and 45 on Monday.”',
            'Then the range and why: Saturday sold out 7 of 8 weeks, so its demand is likely 65 to 85.',
            'End with an assumption (“if no event nearby”) and a test (“try 75 for two Saturdays and note the sellout time”).',
          ],
          solution: 'Hi Rosa,\n\nI recommend baking 75 croissants on Saturday and 45 on Monday at the Mill Street café. Saturday sold out before noon in 7 of the last 8 weeks, so its true demand is likely between 65 and 85, not 60. Monday averaged 38 with 22 thrown away. This assumes no market or event nearby that week. I suggest a two-week test: bake 75 on Saturdays and record the sellout time. If it still sells out before 2 PM, we raise it again.\n\nBest,\nJordan',
          review: 'Look for the action first, numbers for both days, a range rather than a single figure, one assumption, and a concrete test.',
          after: 'Action, range, assumption, test. A manager can say yes to that in one reply.',
        },
      },
      { pause: 'Any questions so far? The newsvendor rule is used far beyond bakeries. Ask how it fits something you know.' },
      {
        note: {
          prompt: 'In your own words: why a forecast is not the same as how much to make, and what the critical ratio adds.',
          example: 'A forecast says what is likely. The critical ratio says how much cushion to add, from the cost of running short against the cost of waste.',
        },
      },
      { say: 'Next time: a subscription company wants a churn list every Monday, and it wants to know if the list is earning its keep.' },
    ],
    recap: [
      'Pin down the question first: what, per what, the horizon, the decision and the deadline.',
      'Sales are capped by stock. Record sellout times and treat capped days as at least, not exactly.',
      'Newsvendor rule: critical ratio = cost short ÷ (cost short + cost over). Make enough to cover demand that share of days.',
      'Write it up: the action, a range, one assumption, and a test.',
    ],
    words: [
      { term: 'point-of-sale (POS) data', means: 'the record of each sale from a store’s till' },
      { term: 'horizon', means: 'how far ahead a forecast looks' },
      { term: 'newsvendor problem', means: 'choosing how much of a perishable item to stock when demand is uncertain' },
      { term: 'critical ratio', means: 'cost of being short ÷ (cost short + cost over): the share of days to cover' },
      { term: 'censored demand', means: 'demand hidden because the item sold out' },
    ],
    homework: {
      deed: 'Work out a critical ratio for something real and write the email',
      how: 'Pick something that spoils or runs out: food you buy each week, a club’s snacks, a café you know. Estimate the cost of being short and of being over in dollars, and compute the critical ratio. Then write a 100-word email recommending how much to buy, with a range, an assumption and a test.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ba303-10',
    title: 'On the job: a weekly churn list that pays',
    minutes: 14,
    goals: [
      'Scope a churn model for a subscription business: label, features and who acts',
      'Measure what a retention offer really saved with a holdout group',
      'Handle customer data within privacy rules and the company’s policy',
    ],
    steps: [
      {
        say: 'Today’s request comes from the head of customer success at a software company. She wants a list of at-risk accounts every Monday.',
        board: {
          title: 'On the Job: The Churn List',
          lines: [
            'Who acts on the list, and how?',
            'Label, snapshot, features',
            'Proving it works: a holdout group',
            'Customer data, handled properly',
          ],
        },
      },
      { say: 'Her team has four account managers. Each can call about 25 accounts a week. So the list is 100 accounts, ranked, with a reason for each.' },
      { say: 'That last part matters. A manager calls better knowing why: “logins down 60% in a month” beats “score 0.71.” Give the top drivers.' },
      {
        say: 'Write the definitions down before building anything. This page becomes the data dictionary the team agrees to.',
        board: {
          title: 'The definitions',
          lines: [
            'Churn: subscription not renewed within 60 days',
            'Snapshot: every Monday, data up to Sunday night',
            'Features: logins, seats used, tickets, plan, tenure',
            'Output: top 100 accounts, score and top 2 reasons',
          ],
        },
      },
      {
        say: 'The tools on a real team: SQL to pull the data from the warehouse, Python with scikit-learn to fit, and the list pushed into the CRM.',
        board: {
          title: 'The weekly pipeline',
          lines: [
            'Monday 6 AM: SQL pulls Sunday’s snapshot',
            'Python scores every active account',
            'Top 100 with reasons pushed to the CRM',
            'A check: row counts match last week’s, give or take',
          ],
        },
      },
      {
        lab: {
          title: 'Hunting for leaks in the feature list',
          at: 2,
          intro: 'Come to the model whiteboard. A junior analyst drafted the feature list. Your job is to catch what does not belong.',
          steps: [
            { do: 'Read the draft list', see: 'Logins last 30 days · seats used ÷ seats bought · tickets last 90 days · plan · months as a customer · “cancellation survey score” · days since last invoice paid.' },
            {
              do: 'Find the leak',
              ask: 'Which feature can only exist after a customer decides to leave?',
              replies: ['Seats used ÷ seats bought', 'Cancellation survey score', 'Months as a customer'],
              right: 1,
              why: 'The survey is sent when someone cancels. In training it predicts perfectly, and for live customers it is always blank. Remove it.',
            },
            {
              do: 'Check a timing question',
              ask: 'Logins are counted from Monday’s snapshot back 30 days. Is that allowed?',
              replies: ['Yes, it uses only data known on Monday', 'No, logins are never allowed', 'Only if counted forward 30 days'],
              right: 0,
              why: 'Looking back from the snapshot is fine. Counting forward would use the future, the same leak in a different coat.',
            },
            { do: 'Add one strong signal', see: 'You suggest seats used falling month over month. A team that stops adding users is often a team that is leaving.' },
          ],
          record: 'In your own words: how do you test whether a feature would be known on the snapshot date?',
          after: 'Ask of every feature: would I have had this on Monday morning? If not, it goes.',
        },
      },
      { say: 'Now the question her boss will ask: did the calls save anyone? Customers called might have stayed anyway. A score cannot answer that.' },
      {
        say: 'So hold some back. Pick a random slice of the list, do not contact them, and compare. That is a holdout, or control, group.',
        board: {
          title: 'Proving it works',
          lines: [
            'Flag the list as usual',
            'Randomly hold back 10% from the offer',
            'After 60 days compare churn: offered vs. held back',
            'The gap is what the offer saved',
          ],
        },
      },
      {
        solve: {
          title: 'What the calls saved',
          prompt: 'Of 2,000 flagged accounts, 1,800 got a call and 200 were held back at random. Churn was 15% for those called and 21% for those held back. About how many of the 1,800 did the calls save?',
          answer: 108,
          unit: 'accounts',
          hints: [
            'The calls lowered churn by 21% − 15% = 6 points.',
            '6% of 1,800.',
          ],
          solution: 'Without calls, about 21% of the 1,800 would leave: 378. With calls, 15% did: 270. Saved: 378 − 270 = 108, the same as 0.06 × 1,800.',
          after: 'One hundred and eight accounts you can point to. That number keeps a program funded.',
        },
      },
      {
        solve: {
          title: 'Was it worth it?',
          prompt: 'Those 108 saved accounts are each worth $300 in profit. Calling and the discount cost $10 per account called, for all 1,800. What is the net gain in dollars?',
          answer: 14400,
          unit: 'dollars',
          hints: [
            'Value saved: 108 × $300. Cost: 1,800 × $10.',
            '$32,400 − $18,000.',
          ],
          solution: 'Value saved = 108 × $300 = $32,400. Cost = 1,800 × $10 = $18,000. Net gain = $32,400 − $18,000 = $14,400.',
          after: 'Positive, so keep it. If it had been negative, you would target fewer accounts or a cheaper offer.',
        },
      },
      {
        check: {
          ask: 'Everyone flagged was called, and churn among them was 15%. A manager says: “The model cut churn to 15%.” What is missing?',
          replies: ['A larger cutoff', 'A comparison group that was not called', 'More features', 'A higher R²'],
          right: 1,
          why: 'Without a group that was not contacted, you cannot tell whether the calls changed anything. The holdout is the comparison that proves the effect.',
        },
      },
      { say: 'Now the data itself. It is customers’ behavior. Use it only as the company’s privacy policy allows, and pull no more than the model needs.' },
      { say: 'In the U.S., check your state: California’s law, the CCPA, gives people rights over their data. In the EU, GDPR applies. Ask your privacy team.' },
      {
        check: {
          ask: 'A colleague suggests adding customers’ personal social media posts, scraped from the web, to improve the score. What is the right response?',
          replies: ['Do it, more data is always better', 'Stop and check the privacy policy and law first; it is likely not allowed', 'Do it but do not tell anyone', 'Only use the posts of customers who left'],
          right: 1,
          why: 'Using personal data beyond what customers agreed to can break the law and the company’s promises. Most churn signal is in product usage anyway.',
        },
      },
      { say: 'Keep the holdout running every week, not just once. Offers wear out, and customers learn to wait for the discount.' },
      { say: 'Finally, the handoff. A one-page note: the definitions, how to read the list, the holdout result, and who to ask when the numbers look odd.' },
      { pause: 'Any questions so far? The holdout is the part most teams skip, and the part that makes your work believable.' },
      {
        explain: {
          ask: 'Explain why a holdout group is needed to show a retention program works, and what you compare.',
          look: ['random', 'held back', 'holdout', 'control', 'compare', 'anyway'],
          model: 'Some called customers would have stayed anyway, so their churn alone proves nothing. A random group held back from the offer shows what churn would have been; the gap between the two is what the program saved.',
        },
      },
      { say: 'Next time the stakes rise: a model that decides who gets a loan, and the rules that govern it.' },
    ],
    recap: [
      'Start from who acts: list size, ranking and a reason for each account.',
      'Write the definitions first: churn, snapshot, features, output. Check every feature for leaks.',
      'Prove the program with a random holdout group: the gap in churn is what it saved.',
      'Use customer data only as the privacy policy and law allow, and no more than needed.',
    ],
    words: [
      { term: 'CRM', means: 'customer relationship management system, where sales and support track accounts' },
      { term: 'data dictionary', means: 'a document defining each field and term the team uses' },
      { term: 'holdout group', means: 'a random group held back from an action, to compare against' },
      { term: 'drivers', means: 'the features that pushed a particular score up or down' },
      { term: 'GDPR', means: 'the European Union’s data protection law' },
    ],
    homework: {
      deed: 'Write a one-page data dictionary and holdout plan for a churn list',
      how: 'Pick a subscription you know (a gym, a streaming service, an app). Write its data dictionary: what churn means, the snapshot, five features and when each is known. Then write how you would prove a retention offer works with a random holdout group, and what you would compare after 60 days.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ba303-11',
    title: 'On the job: fairness, rules and model risk',
    minutes: 14,
    goals: [
      'Name the U.S. rules that govern models used for credit decisions',
      'Screen a model’s outcomes for disparate impact with the four-fifths ratio',
      'Document a model so another person can check and challenge it',
    ],
    steps: [
      {
        say: 'Some predictions change lives: who gets a loan, a job interview, an apartment. Today a credit union asks you to review its loan approval model.',
        board: {
          title: 'On the Job: Fairness and Risk',
          lines: [
            'Models that decide about people',
            'The rules in the U.S.',
            'Screening outcomes by group',
            'Documenting and challenging a model',
          ],
        },
      },
      { say: 'I am not a lawyer, and neither are you in this job. Real compliance work is done with the firm’s lawyers. But an analyst must know the ground.' },
      {
        say: 'In the U.S., lending has clear rules. Copy the main ones.',
        board: {
          title: 'U.S. credit rules',
          lines: [
            'ECOA: no discrimination by race, sex, age…',
            'A denial needs specific reasons (adverse action)',
            'FCRA: credit report data used fairly and accurately',
            'Banks: model risk guidance, known as SR 11-7',
          ],
        },
      },
      { say: 'The Equal Credit Opportunity Act bars lending decisions based on race, color, religion, national origin, sex, marital status or age, among others.' },
      { say: 'It also means a model must explain itself. A denied applicant gets the main reasons, such as “too much debt for the income.” A black box will not do.' },
      { say: 'Leaving race out of the model is not enough. A zip code can stand in for race, because of where people were allowed to live. That is a proxy.' },
      {
        check: {
          ask: 'A loan model does not use race, but it leans heavily on zip code. Why might reviewers still worry?',
          replies: ['Zip codes are too long', 'Zip code can act as a proxy for race and cause unfair outcomes', 'Zip codes change every year', 'Models may not use geography at all'],
          right: 1,
          why: 'In many U.S. cities neighborhoods are still split by race, so zip code carries that information. Check outcomes by group, not only inputs.',
        },
      },
      {
        say: 'One quick screen is the four-fifths ratio, from U.S. hiring guidelines. Analysts borrow it as a first check. Here it is, worked.',
        board: {
          title: 'The four-fifths screen',
          lines: [
            'Approval rate of each group',
            'Ratio = lower rate ÷ higher rate',
            'Group A 50%, group B 45%: 45 ÷ 50 = 90%',
            'Under 80%: look closer, it may be unfair',
            'A screen, not a verdict',
          ],
        },
      },
      {
        solve: {
          title: 'Run the screen',
          prompt: 'Group A applicants are approved 60% of the time. Group B applicants are approved 42% of the time. What is the ratio of the lower rate to the higher, as a percent?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Lower rate ÷ higher rate: 42 ÷ 60.',
            '42 ÷ 60 = 0.7.',
          ],
          solution: '42% ÷ 60% = 0.70, or 70%. That is under 80%, so the screen flags it. The next step is to find out why, not to conclude at once.',
          after: 'Seventy percent: flagged. Now you dig into which inputs drive the gap, and whether they are fair and needed.',
        },
      },
      {
        lab: {
          title: 'Reviewing a model card',
          at: 0,
          intro: 'Come to the demonstration table. Here is the loan model’s one-page model card. Read it the way a reviewer would.',
          steps: [
            { do: 'Read the card', see: 'Purpose: approve personal loans under $20,000. Data: 2019–2024 loans. Inputs: income, debt, payment history, zip code. Tested on 2024 loans. Owner: lending team.' },
            {
              do: 'Look for what is missing',
              ask: 'What important section is missing?',
              replies: ['The font used', 'Results checked by group, and known limits', 'The model’s file size'],
              right: 1,
              why: 'A model card should say how it performs for different groups and where it should not be used. Without that, nobody can challenge it.',
            },
            {
              do: 'Check the data period',
              ask: 'Rates and the economy changed a lot in those years. What should the reviewer ask for?',
              replies: ['Monitoring of performance on recent loans', 'Older data only', 'Nothing, five years is plenty'],
              right: 0,
              why: 'Conditions shift. The model should be monitored on recent loans and refit when it drifts, which is what model risk guidance expects.',
            },
            { do: 'Write the reviewer’s note', see: 'Your note: add results by group and the four-fifths screen; justify or drop zip code; state limits; set a quarterly monitoring report.' },
          ],
          record: 'In your own words: what should a model card tell someone who must challenge the model?',
          after: 'A model nobody can question is a risk to the people it judges and to the firm that runs it.',
        },
      },
      {
        say: 'Model risk guidance boils down to three habits. Copy them, and use them on any model that matters.',
        board: {
          title: 'Managing model risk',
          lines: [
            'Document: purpose, data, method, limits',
            'Validate: someone independent checks it',
            'Monitor: track it after launch, and act on drift',
          ],
        },
      },
      { say: 'Other places have their own rules. In the EU, the AI Act treats credit scoring of people as high-risk, with duties to document and oversee.' },
      {
        check: {
          ask: 'Who should validate a loan model before it is used?',
          replies: ['Only the analyst who built it', 'Someone independent of the team that built it', 'The applicants', 'Nobody, if the test accuracy is high'],
          right: 1,
          why: 'The builder is too close to see their own blind spots. Independent review, called effective challenge, is the core of good model risk practice.',
        },
      },
      { say: 'The same thinking applies outside lending: hiring screens, insurance pricing, tenant screening. Each has its own laws, so check before you build.' },
      { say: 'If you are ever asked to hide a result or skip a check on a model like this, say no and raise it. That is part of the job too.' },
      { pause: 'Any questions so far? This is the lesson most courses skip. It is also the one most likely to matter in your career.' },
      {
        note: {
          prompt: 'In your own words: why leaving a protected trait out of a model does not make it fair, and one check you would run.',
          example: 'Other inputs, like zip code, can act as proxies. I would compare approval rates by group with the four-fifths screen.',
        },
      },
      { say: 'Next time, the last skill of the unit: telling a forecast to people who must act on it, so they trust it the right amount.' },
    ],
    recap: [
      'In the U.S., ECOA bars credit discrimination and requires specific reasons for a denial; FCRA governs credit report data.',
      'Leaving a protected trait out is not enough: proxies like zip code can carry it. Check outcomes by group.',
      'The four-fifths screen: lower approval rate ÷ higher. Under 80% means look closer.',
      'Manage model risk: document it, have it validated independently, and monitor it after launch.',
    ],
    words: [
      { term: 'ECOA', means: 'the U.S. Equal Credit Opportunity Act, which bars discrimination in lending' },
      { term: 'adverse action notice', means: 'the notice telling a denied applicant the main reasons' },
      { term: 'proxy', means: 'an input that stands in for a trait the model is not supposed to use' },
      { term: 'disparate impact', means: 'a policy that looks neutral but falls much harder on one group' },
      { term: 'model card', means: 'a short document of a model’s purpose, data, results and limits' },
      { term: 'model risk', means: 'the risk of harm from a model that is wrong or misused' },
    ],
    homework: {
      deed: 'Write a one-page model card for a prediction you have made',
      how: 'Use any prediction from this class (your regression, your yes/no predictions, your forecast). Write its model card: purpose, data and dates, method, how well it did on held-out data, who it might treat unfairly or where it should not be used, and how you would monitor it.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ba303-12',
    title: 'On the job: telling a forecast so people use it',
    minutes: 14,
    goals: [
      'Present a forecast as a range with its main assumptions',
      'Build simple scenarios a manager can plan against',
      'Write a forecast memo that leads with the decision',
    ],
    steps: [
      {
        say: 'A forecast nobody uses is wasted. Today’s request: the operations director needs next quarter’s order volume to plan warehouse staff.',
        board: {
          title: 'On the Job: Telling It',
          lines: [
            'Lead with the decision it serves',
            'A range, not a point',
            'Scenarios and assumptions',
            'What would change the forecast',
          ],
        },
      },
      { say: 'Your model says 48,000 orders next quarter. If you send only that number, it will be treated as a promise. And it will be wrong.' },
      { say: 'Start from her decision. She hires temporary staff in blocks of ten. So she needs to know: how many blocks, and how sure can she be?' },
      {
        say: 'Turn your backtest into a range. Here is how, worked.',
        board: {
          title: 'From backtest to range',
          lines: [
            'Forecast: 48,000 orders',
            'Backtest: 80% of quarterly misses within ±8%',
            '8% of 48,000 = 3,840',
            '80% range: about 44,000 to 52,000',
          ],
        },
      },
      {
        solve: {
          title: 'The top of the range',
          prompt: 'Next month’s forecast is 12,500 orders. In your backtest, 80% of monthly misses were within ±6%. What is the top of the 80% range?',
          answer: 13250,
          unit: 'orders',
          hints: [
            '6% of 12,500 = 750.',
            '12,500 + 750.',
          ],
          solution: '6% × 12,500 = 750. The 80% range is 12,500 ± 750, from 11,750 to 13,250. The top is 13,250.',
          after: 'Plan the staff for the middle and a call-in list for the top. That is what a range is for.',
        },
      },
      {
        say: 'Scenarios answer “what if.” Keep it to three, each tied to an assumption she can watch.',
        board: {
          title: 'Three scenarios',
          lines: [
            'Low 44,000: the new competitor takes share',
            'Base 48,000: trend and season as usual',
            'High 54,000: the holiday promotion runs again',
            'Name the signal that tells you which is coming',
          ],
        },
      },
      {
        lab: {
          title: 'Fixing a forecast chart',
          at: 1,
          intro: 'Come to the data wall. Bao drew next quarter’s forecast for the director. Let’s make it something she can plan with.',
          steps: [
            { do: 'Look at Bao’s chart', see: 'Two years of monthly orders as a line, then the next three months as a single bold line, to the last order, with no shading.' },
            {
              do: 'Decide what to add first',
              ask: 'What would most help the director plan staff?',
              replies: ['A shaded band showing the likely range', 'A 3D effect', 'More decimal places on the labels'],
              right: 0,
              why: 'A band, often called a fan chart, shows the range at a glance and widens with the horizon. It stops a single line reading as a promise.',
            },
            { do: 'Add the 80% band', see: 'A pale band appears around the forecast, narrow next month and wider in month three, with last year’s actuals faint behind it.' },
            {
              do: 'Title the chart',
              ask: 'Which title helps most?',
              replies: ['Order forecast', 'Orders likely 44,000–52,000 next quarter: plan for 48,000', 'Figure 3'],
              right: 1,
              why: 'A title that states the message lets a busy reader act without decoding the chart. Message-first titles work on any chart.',
            },
          ],
          record: 'In your own words: why should a forecast chart show a band and not just a line?',
          after: 'Show the uncertainty honestly and people will trust the middle more, not less.',
        },
      },
      {
        check: {
          ask: 'Your forecast was 48,000 and the quarter came in at 50,500, inside your 80% range. The director says the forecast was wrong. What do you say?',
          replies: ['Apologize and add more decimal places', 'It landed inside the range we planned for; here is how we did on the past four quarters', 'Change the actuals', 'Stop giving ranges'],
          right: 1,
          why: 'A range forecast is judged by whether outcomes fall inside it about as often as promised. Show the track record calmly, and keep it updated.',
        },
      },
      { say: 'Watch false precision. 48,000 reads as a plan. 48,137 reads as a promise you cannot keep. Round to what your errors allow.' },
      {
        say: 'Say what would change your mind, and when you will update. Copy the shape of it.',
        board: {
          title: 'What would change it',
          lines: [
            'Signal: weekly orders',
            'Threshold: over 4,200 for three weeks',
            'Action: raise the forecast, call in a block',
            'Next update: every Monday',
          ],
        },
      },
      { say: 'Put it in a sentence: “If weekly orders run over 4,200 for three weeks, I will raise the forecast.” Now she knows what to watch.' },
      { say: 'And keep score in public. A small table: each quarter’s forecast, its range, the actual, inside or out. Trust grows from that table.' },
      {
        check: {
          ask: 'Over eight quarters, actuals fell inside your 80% range only 3 times. What does that tell you?',
          replies: ['The ranges are too narrow, so widen them or fix the model', 'The ranges are perfect', 'The ranges are too wide', 'Stop tracking it'],
          right: 0,
          why: 'An 80% range should hold about 6 or 7 times in 8. Holding 3 times means you have been overconfident. Widen the range or find the cause.',
        },
      },
      { say: 'Keep the method out of the first paragraph. If she asks how, a short appendix says: Holt-Winters, five years of data, backtested 12 quarters.' },
      { say: 'Now write the memo. Short: the decision, the range, the scenarios, the signal to watch. Two short paragraphs a director will read.' },
      {
        code: {
          title: 'The forecast memo',
          kind: 'write',
          prompt: 'Write a forecast memo of 70 to 160 words for the director: what to plan for, the 80% range, a low and a high scenario with their causes, and a signal to watch. Use two paragraphs.',
          starter: 'The forecast is 48,000.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Says what to plan for', uses: '\\bplan\\b', flags: 'i' },
            { name: 'Gives the range', uses: '\\b(range|between)\\b|80%', flags: 'i' },
            { name: 'Has a low and a high scenario', uses: '\\blow\\b[\\s\\S]*\\bhigh\\b|\\bhigh\\b[\\s\\S]*\\blow\\b', flags: 'i' },
            { name: 'Names a signal to watch', uses: '\\b(watch|signal|if weekly|if orders)\\b', flags: 'i' },
          ],
          hints: [
            'First paragraph: “Plan for about 48,000 orders next quarter. In 80% of past quarters the actual fell within ±8%, so the range is 44,000 to 52,000.”',
            'Second paragraph: the low and high scenarios, each with its cause.',
            'Close with what you will watch and when you will update.',
          ],
          solution: 'Plan for about 48,000 orders next quarter, which means five blocks of temporary staff. In 80% of past quarters the actual landed within 8% of our forecast, so the likely range is 44,000 to 52,000.\n\nThe low scenario, 44,000, assumes the new competitor takes about a tenth of our share. The high scenario, 54,000, assumes the holiday promotion runs again. The signal to watch is weekly orders: if they run above 4,200 for three weeks, I will raise the forecast and you should call in a sixth block.',
          review: 'Look for the planning number first, an honest range with where it came from, two scenarios each tied to a cause, and a clear signal with a threshold.',
          after: 'Decision, range, scenarios, signal. That memo gets used.',
        },
      },
      { pause: 'Any questions so far? Communicating uncertainty is a skill people grow for years. Ask about any part of it.' },
      {
        explain: {
          ask: 'Explain how you would present a forecast so a manager neither ignores it nor treats it as a promise.',
          look: ['range', 'decision', 'scenario', 'assumption', 'track record', 'watch', 'signal'],
          model: 'Lead with the decision it serves and a planning number, give an honest range from past errors, name the scenarios and their assumptions, say what signal would change it, and keep a public record of how past forecasts did.',
        },
      },
      { say: 'That ends On the Job. Next unit is yours: one real forecasting project, from a question in your own life to a result you can show.' },
    ],
    recap: [
      'Lead with the decision the forecast serves, then give a planning number.',
      'Give an honest range from your backtest errors, and show it as a band on the chart.',
      'Offer two or three scenarios, each tied to an assumption, and name the signal that would change the forecast.',
      'Keep score in public: forecast, range, actual. An 80% range should hold about 80% of the time.',
    ],
    words: [
      { term: 'fan chart', means: 'a forecast chart with shaded bands showing the likely range' },
      { term: 'scenario', means: 'a forecast under a stated assumption, such as low, base and high' },
      { term: 'coverage', means: 'how often actuals fall inside a forecast range' },
      { term: 'planning number', means: 'the single figure a team plans around, with a range beside it' },
    ],
    homework: {
      deed: 'Write a forecast memo with a range and scenarios',
      how: 'Use your series from unit two. Make a forecast for the next period with a range from your backtest errors. Write a two-paragraph memo for someone who would use it (yourself counts): the planning number, the range, a low and high scenario with causes, and the signal you will watch. Make a chart with a shaded band.',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ba303-13',
    title: 'Project 1: plan your own forecast',
    minutes: 14,
    goals: [
      'Choose a series from your own life or public data, and the decision it serves',
      'Set the horizon, the test period and the baselines before you look at results',
      'Write a project plan with a check that could prove your model useless',
    ],
    steps: [
      {
        say: 'Now your project. Over four lessons you will forecast one real number, test it honestly, and show it. Today you plan it.',
        board: {
          title: 'Your Project',
          lines: [
            'One forecast of a real number, tested honestly',
            '13 Plan   14 Build',
            '15 Check and improve   16 Finish and show',
            'Homework each time is that step, in real life',
          ],
        },
      },
      { say: 'The finished piece is a one-page forecast memo with a chart, a short model card and a spreadsheet anyone can follow. That is a work sample.' },
      {
        say: 'Choose a series you can get and care about. Here are good kinds.',
        board: {
          title: 'Pick your series',
          lines: [
            'Your own: weekly spending, daily steps, study hours',
            'A club or job: weekly sales, sign-ups, visits',
            'Public: a monthly series from FRED or a city’s data',
            'At least two full seasons, or 30+ points',
          ],
        },
      },
      { say: 'FRED, run by the Federal Reserve Bank of St. Louis, has thousands of free series, such as monthly U.S. retail sales. It downloads as a CSV.' },
      { say: 'Google Trends is another free source: weekly search interest in a topic. Handy for seasons, though it is an index, not counts.' },
      { say: 'Your own data is fine too, and often more interesting. Keep it private: no account numbers or addresses in anything you will show.' },
      {
        check: {
          ask: 'Which series makes the best project?',
          replies: ['My total savings this one week', 'Daily steps for the last 10 weeks, to set next week’s goal', 'The weather in a city I have never visited, for fun', 'Five months of anything'],
          right: 1,
          why: 'Seventy days has a weekly pattern to find, enough points to test on, and a decision at the end. The others are too short or decide nothing.',
        },
      },
      {
        say: 'Then decide the frame before you see any results. Writing it first is what keeps you honest later.',
        board: {
          title: 'The frame',
          lines: [
            'Unit and grain: steps per day',
            'Horizon: the next 7 days',
            'Decision: next week’s step goal',
            'Test period: the last 20–25% of the data',
            'Baselines: naive and seasonal naive',
          ],
        },
      },
      {
        solve: {
          title: 'How much to hold back',
          prompt: 'You have 48 months of a public series and will hold back the latest 25% as the test period. How many months is that?',
          answer: 12,
          unit: 'months',
          hints: [
            '25% is one quarter.',
            '48 ÷ 4.',
          ],
          solution: '25% of 48 = 0.25 × 48 = 12 months. Train on months 1 to 36 and test on 37 to 48, never shuffled. A full year in the test also covers every season once.',
          after: 'Twelve months, and conveniently one of each season. Good test periods often cover a whole cycle.',
        },
      },
      {
        say: 'Pick the measure now as well. MAE in your units, plus bias. Use MAPE only if your numbers never come near zero.',
        board: {
          title: 'Measure and bar',
          lines: [
            'MAE in your own units, plus bias',
            'MAPE only if values never near zero',
            'Bar: beat the better baseline by 10%',
            'Written down before any result',
          ],
        },
      },
      { say: 'And write the bar to beat. Your model is only useful if it beats the better of the two baselines on the test period. Say so in the plan.' },
      {
        lab: {
          title: 'Reviewing three project plans',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne has three students’ plans written up. You are the reviewer.',
          steps: [
            { do: 'Read the three plans', see: 'A: “Forecast Bitcoin to get rich.” B: “Forecast my weekly food spending, 40 weeks, test on the last 10, beat naive.” C: “Forecast everything about my health.”' },
            {
              do: 'Pick the plan that can be finished well',
              ask: 'Which plan?',
              replies: ['A', 'B', 'C'],
              right: 1,
              why: 'B has a series, enough data, a test period and a bar to beat. C is too big for four sittings, and A invites real-money bets this class never asks for.',
            },
            {
              do: 'Find what B is missing',
              ask: 'What should B add?',
              replies: ['The decision the forecast serves', 'A fancier model name', 'Ten more baselines'],
              right: 0,
              why: 'Name the decision, such as setting a weekly grocery budget. It decides the horizon, the measure and what “good enough” means.',
            },
            { do: 'Write B’s final line', see: 'Corinne adds: “Decision: set next month’s weekly food budget. A forecast is useful if its MAE beats naive by 10%.”' },
          ],
          record: 'In your own words: why is a plan with a stated bar to beat better than one without?',
          after: 'A plan with a bar to beat can fail honestly. That is what makes success mean something.',
        },
      },
      {
        check: {
          ask: 'Halfway through, you are tempted to change your test period to the months where your model looks best. What should you do?',
          replies: ['Change it, it is your project', 'Keep the test period you wrote down; note any change and why', 'Drop the test period', 'Test on the training months'],
          right: 1,
          why: 'Choosing the test period after seeing results is fooling yourself. The plan written first is the guard against it.',
        },
      },
      { say: 'Plan your time too. If you log by hand, start today: a daily series needs about eight weeks before it has enough to test on.' },
      { say: 'Write your plan now, in the frame we used. Your real series. It is the contract you will check yourself against in lesson fifteen.' },
      {
        code: {
          title: 'Write your forecast plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 160 words: the series and where it comes from, the decision, the horizon, the test period, the baselines, and the bar your model must beat.',
          starter: 'I will forecast something.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the decision', uses: '\\b(decide|decision|so I can|to set)\\b', flags: 'i' },
            { name: 'Gives the horizon (next …)', uses: '\\b(next|horizon|ahead)\\b', flags: 'i' },
            { name: 'Sets a test period', uses: '\\b(test|hold back|held back|holdout)\\b', flags: 'i' },
            { name: 'Names a baseline (naive)', uses: '\\bnaive\\b', flags: 'i' },
            { name: 'States the bar to beat', uses: '\\b(beat|beats|better than|lower than)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the series and source: “my daily steps from my phone’s health app, 70 days.”',
            'Then the decision and the horizon: “to set next week’s goal, forecasting the next 7 days.”',
            'End with the test period, the baselines and the bar: “test on the last 14 days; beat seasonal naive’s MAE.”',
          ],
          solution: 'I will forecast my daily steps, exported from my phone’s health app, which has 70 days so far. The decision: to set next week’s step goal, so the horizon is the next 7 days. I will hold back the last 14 days as the test period and never tune on them. The baselines are the naive forecast and the seasonal naive by weekday. The measures are MAE in steps and bias. My model is useful only if it beats the better baseline’s MAE by at least 10% on the test days.',
          review: 'Look for a real series with its source, a decision, a horizon, a test period fixed in advance, two baselines and a stated bar to beat.',
          after: 'Save that plan. You will hold yourself to it.',
        },
      },
      { pause: 'Any questions so far? If you cannot choose between two series, tell me now and we will pick the one with cleaner data.' },
      {
        note: {
          prompt: 'In your own words: what you will forecast, what decision it helps, and what would count as failure.',
          example: 'My daily steps, to set next week’s goal. If my model cannot beat the seasonal naive on the last 14 days, it has failed.',
        },
      },
      { say: 'Next time you build it: the spreadsheet, the baselines, one model, and the first honest test.' },
    ],
    recap: [
      'Choose a series you can get and care about, with at least two seasons or 30+ points, and a decision it serves.',
      'Fix the frame first: grain, horizon, test period (the latest 20–25%), baselines and measure.',
      'Write the bar to beat: the better baseline’s MAE on the test period.',
      'Never move the test period after seeing results. Note any change and why.',
    ],
    words: [
      { term: 'FRED', means: 'the free economic data site of the Federal Reserve Bank of St. Louis' },
      { term: 'bar to beat', means: 'the baseline error a model must beat to be worth using' },
      { term: 'project plan', means: 'the written frame: series, decision, horizon, test, baselines, measure' },
      { term: 'work sample', means: 'a finished piece of real work you can show an employer' },
    ],
    homework: {
      deed: 'Project step 1: choose your series and write your forecast plan',
      how: '1. Choose your series: your own log or export, or a public one from FRED. 2. Download or copy it into a spreadsheet, one row per period. 3. Write the plan: source, decision, horizon, test period, baselines, measure and bar to beat. 4. Save it as “Forecast plan” with the date.',
      link: 'https://fred.stlouisfed.org/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ba303-14',
    title: 'Project 2: build the forecast and test it',
    minutes: 14,
    goals: [
      'Lay out a forecast spreadsheet with actuals, baselines, a model and errors',
      'Fit one model on the training period only',
      'Compute MAE and bias on the test period and compare with the baselines',
    ],
    steps: [
      {
        say: 'Today you build. By the end you will have one honest test result for your own series. Keep your plan open beside you.',
        board: {
          title: 'Project Step 2: Build',
          lines: [
            'Clean the series',
            'Lay out the columns',
            'Baselines, then one model',
            'Errors on the test period only',
          ],
        },
      },
      { say: 'First, clean. One row per period, no gaps, dates in order. A missing week is a blank to explain, not a zero to forecast.' },
      { say: 'Flag the odd periods in a notes column: a holiday, a sick week, a sellout, a one-off purchase. Decide now how each is treated, and write it down.' },
      {
        say: 'Then lay out the sheet like this. Anyone opening it should follow it in a minute.',
        board: {
          title: 'The sheet',
          lines: [
            'A: date   B: actual   C: notes',
            'D: naive   E: seasonal naive   F: model',
            'G, H, I: |actual − each forecast|',
            'A cell marks where training ends',
            'MAE and bias for the test rows only',
          ],
        },
      },
      { say: 'Freeze the header row and color the test rows. A reader should see at a glance where training stops and testing starts.' },
      { say: 'The naive column is the row above. Seasonal naive is the row one season up: seven rows for daily data, twelve for monthly.' },
      {
        solve: {
          title: 'A seasonal naive value',
          prompt: 'Daily steps. Last Monday you walked 6,200, last Tuesday 7,800 and last Saturday 11,400. What is the seasonal naive forecast for this coming Saturday?',
          answer: 11400,
          unit: 'steps',
          hints: [
            'Seasonal naive copies the same day one season ago.',
            'For a Saturday with a weekly season, that is last Saturday.',
          ],
          solution: 'The season is a week, so the forecast for Saturday is last Saturday’s value: 11,400 steps.',
          after: 'Right. The other days are a distraction. Seasonal naive only looks one season back.',
        },
      },
      {
        say: 'Now one model, fit on the training rows only. Pick the one that suits your series.',
        board: {
          title: 'Choose one model',
          lines: [
            'A clear trend, no season: regression on time',
            'Season: regression on time + season dummies',
            'Either, in Excel: FORECAST.ETS',
            'Fit on training rows; forecast the test rows',
          ],
        },
      },
      { say: 'One model is enough for now. Two would tempt you to keep whichever happened to win. Improving comes next lesson, with rules.' },
      {
        check: {
          ask: 'You fit a regression with =LINEST, and your y range runs to the last row of the sheet. What is wrong?',
          replies: ['Nothing, more data is better', 'The test rows are inside the fit, so the test is no longer honest', 'LINEST cannot fit time', 'The y range must start at row 2'],
          right: 1,
          why: 'If the model was fit on the test rows, it has seen the answers. Fit only on the training rows, then forecast the test rows.',
        },
      },
      {
        lab: {
          title: 'Laying out a forecast sheet',
          at: 1,
          intro: 'Come to the data wall. Bao has a student’s sheet of 24 months of club sign-ups up. Months 19 to 24 are the test period.',
          steps: [
            { do: 'Read the columns', see: 'Date, actual, naive, seasonal naive, and a regression on time with month dummies. The fit range is rows 2 to 19, months 1 to 18.' },
            {
              do: 'Check the seasonal naive for month 19',
              ask: 'Which actual should month 19’s seasonal naive copy?',
              replies: ['Month 18', 'Month 7', 'Month 12'],
              right: 1,
              why: 'Monthly data has a season of 12, so month 19 copies month 7. Month 18 would be the plain naive forecast.',
            },
            { do: 'Read the test errors', see: 'MAE over months 19 to 24: naive 14, seasonal naive 9, regression 7. Bias: naive −2, seasonal naive +4, regression +1.' },
            {
              do: 'Judge the result',
              ask: 'Does the regression clear a plan that said “beat the better baseline by 10%”?',
              replies: ['Yes: 7 is more than 10% below 9', 'No: it must beat 14', 'No: 7 is only 2 lower'],
              right: 0,
              why: 'The better baseline is 9. Ten percent below it is 8.1, and 7 is lower still. It clears the bar the plan set before the test was run.',
            },
          ],
          record: 'In your own words: why do the baselines go in the sheet, beside the model?',
          after: 'Side by side, the errors argue for themselves. That is what makes a result believable.',
        },
      },
      {
        say: 'A tidy way to report the win is the skill score. Copy it.',
        board: {
          title: 'Skill score',
          lines: [
            'Skill = 1 − model MAE ÷ baseline MAE',
            'Model 7, baseline 9: 1 − 7 ÷ 9 = 22%',
            '0%: no better than the baseline',
            'Below 0: worse than the baseline',
          ],
        },
      },
      {
        solve: {
          title: 'Your skill score',
          prompt: 'On your test period the model’s MAE is 8 and the better baseline’s MAE is 10. What is the skill score, as a percent?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Skill = 1 − 8 ÷ 10.',
            '1 − 0.8 = 0.2.',
          ],
          solution: 'Skill = 1 − 8 ÷ 10 = 1 − 0.8 = 0.2, or 20%. The model’s misses are 20% smaller than the better baseline’s.',
          after: 'Twenty percent. That is a number you can put in a résumé line, honestly.',
        },
      },
      {
        check: {
          ask: 'Your model’s MAE is 12 and the better baseline’s is 10. What do you write in your project?',
          replies: ['Hide the baseline column', 'The model lost to the baseline; I will report that and try one improvement', 'Change the test period', 'Report only the training error'],
          right: 1,
          why: 'A model that loses to a baseline is a real, useful result. Report it, and the next lesson is about improving fairly, or using the baseline.',
        },
      },
      { say: 'Save a copy of the sheet now, named with today’s date. Next lesson you will change it, and you will want this honest first result to go back to.' },
      { say: 'Check your own work: pick one test row and recompute every forecast and error by hand. If one cell is wrong, the pattern is usually wrong too.' },
      { pause: 'Any questions so far? Spreadsheet references are where these projects break. Ask about any formula that is fighting you.' },
      {
        explain: {
          ask: 'Explain how you tested your model fairly, and what result counts as a win.',
          look: ['training', 'test', 'baseline', 'MAE', 'beat', 'unseen', 'fit'],
          model: 'I fit the model on the training rows only and forecast the later test rows it never saw. I compared its MAE with the naive and seasonal naive baselines on the same rows. It wins only if it beats the better baseline by the margin in my plan.',
        },
      },
      { say: 'Next time: check, improve, and refit, without fooling yourself on the way.' },
    ],
    recap: [
      'Clean first: one row per period, no silent gaps, odd periods flagged in a notes column.',
      'Lay out actual, naive, seasonal naive and one model side by side, with errors for the test rows only.',
      'Fit the model on the training rows only; a fit that reaches the test rows has seen the answers.',
      'Skill = 1 − model MAE ÷ baseline MAE. Report a loss as honestly as a win.',
    ],
    words: [
      { term: 'training period', means: 'the earlier rows a model is fit on' },
      { term: 'test period', means: 'the later rows held back to judge the forecast' },
      { term: 'skill score', means: '1 − model error ÷ baseline error: how much better than the baseline' },
      { term: 'season length', means: 'how many periods before the pattern repeats: 7 for days, 12 for months' },
    ],
    homework: {
      deed: 'Project step 2: build the sheet and score your model on the test period',
      how: '1. Clean your series and add a notes column. 2. Add naive and seasonal naive columns. 3. Fit one model on the training rows only (FORECAST.ETS, or LINEST with time and season dummies). 4. Compute MAE and bias for each on the test rows. 5. Write the skill score and whether the model beat your bar.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ba303-15',
    title: 'Project 3: check, improve and refit',
    minutes: 14,
    goals: [
      'Check your forecast against your plan, its residuals and leaks',
      'Make one improvement at a time with a validation period, and log it',
      'Refit on all the data and give the final forecast with a range',
    ],
    steps: [
      {
        say: 'Today you check what you built and improve it, by rules that stop you fooling yourself. Then you make the real forecast.',
        board: {
          title: 'Project Step 3: Check and Improve',
          lines: [
            'Hold it up to your plan',
            'Read its residuals; hunt for leaks',
            'One change at a time, logged',
            'Refit on everything, then forecast',
          ],
        },
      },
      { say: 'First, the plan. Did you use the series, test period, baselines and measure you wrote down? Note each difference and why it happened.' },
      { say: 'Then the residuals on the test period. Plot actual minus forecast by date. You know the shapes: a run, a funnel, a step.' },
      { say: 'And the leaks. Does any formula for a row reach a later row? Did any input use something you only know afterward? Check two cells by hand.' },
      {
        check: {
          ask: 'Your test residuals are all negative in the last four weeks. What does that suggest?',
          replies: ['The model is perfect', 'The model forecasts too high lately; something has shifted', 'The baselines are wrong', 'MAE is broken'],
          right: 1,
          why: 'Residual = actual − forecast. All negative means actuals fell below the forecasts, a lean that points to a change the model has not caught.',
        },
      },
      {
        say: 'Now improving. Here is the trap: if you tune on the test period, the test stops being a test. So split training in two.',
        board: {
          title: 'Improving fairly',
          lines: [
            'Training: fit candidates here',
            'Validation: the last stretch of training',
            'Choose using validation errors',
            'Test: touched once, for the final score',
          ],
        },
      },
      {
        say: 'And change one thing at a time, with a log. Copy the shape.',
        board: {
          title: 'The improvement log',
          lines: [
            'Change: add a holiday dummy',
            'Why: big misses in holiday weeks',
            'Validation MAE: 9.0 → 8.1',
            'Keep or drop: keep',
          ],
        },
      },
      {
        solve: {
          title: 'Did the change help enough?',
          prompt: 'Adding a holiday dummy took validation MAE from 9.0 to 8.1. By what percent did the error fall?',
          answer: 10,
          unit: 'percent',
          hints: [
            'The fall is 9.0 − 8.1 = 0.9.',
            '0.9 ÷ 9.0.',
          ],
          solution: '(9.0 − 8.1) ÷ 9.0 = 0.9 ÷ 9.0 = 0.10, or 10%. A clear gain from one change with a reason behind it: keep it.',
          after: 'Ten percent, with a reason. Changes with no reason that help a tiny bit are usually luck.',
        },
      },
      {
        lab: {
          title: 'Checking a range’s coverage',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne has a student’s 12 test months, each with an 80% range from the backtest errors.',
          steps: [
            { do: 'Count the months inside the range', see: 'Ten of the twelve actuals fell inside their 80% ranges. Two fell above: December and a month with a one-off event.' },
            {
              do: 'Compute the coverage',
              ask: 'What share of months fell inside the range?',
              replies: ['About 83%', 'About 50%', '100%'],
              right: 0,
              why: '10 ÷ 12 ≈ 83%. For an 80% range that is about right; with only 12 months, anything from roughly 7 to 11 inside is fine.',
            },
            {
              do: 'Look at the two misses',
              ask: 'Both misses were above the range. What should the student write?',
              replies: ['Nothing', 'The model under-forecasts peaks; December may need its own handling', 'Delete those months'],
              right: 1,
              why: 'Misses on the same side, at the same kind of moment, are a pattern worth naming. It belongs in the memo’s limits even if you cannot fix it.',
            },
          ],
          record: 'In your own words: what does coverage tell you that MAE does not?',
          after: 'MAE says how big the misses are. Coverage says whether your stated range can be trusted.',
        },
      },
      { say: 'Stop after two or three changes. Each extra try on the same validation period makes a lucky win more likely. Simple and honest beats tuned.' },
      { say: 'When you are done improving, score the chosen model on the test period, once. Write the number down, even if it disappoints.' },
      {
        say: 'Then the real forecast. Refit the chosen model on all the data, test period included, and forecast the horizon from your plan.',
        board: {
          title: 'The final forecast',
          lines: [
            'Refit on all rows, with the chosen settings',
            'Forecast the horizon in your plan',
            'Range from the test or backtest errors',
            'Note the assumptions it rests on',
          ],
        },
      },
      {
        check: {
          ask: 'Why refit on all the data before the final forecast, after testing on held-back data?',
          replies: ['To make the test score look better', 'The newest data holds the latest pattern, and the test already judged the method', 'Refitting is never allowed', 'To remove the season'],
          right: 1,
          why: 'The test judged the method. For the real forecast you want that method using every bit of history, especially the latest periods.',
        },
      },
      { say: 'The range comes from the test errors you just measured. If they were bigger than in the backtest, believe the test.' },
      { say: 'Last, write the limits plainly: short history, one odd month, a change you expect. Every honest forecast has a few.' },
      { pause: 'Any questions so far? The line between improving and cheating is the validation set. Ask if it is not clear.' },
      {
        note: {
          prompt: 'In your own words: the one change you kept, why you kept it, and your model’s final test score.',
          example: 'I added a weekend dummy because weekend misses were big. Validation MAE fell 12%. Final test MAE was 640 steps against 790 for seasonal naive.',
        },
      },
      { say: 'Next time you finish: the memo, the chart, the model card, and how to talk about this work in an interview.' },
    ],
    recap: [
      'Check against your plan, read the test residuals, and hunt for leaks by hand.',
      'Improve on a validation period cut from training, one logged change at a time; touch the test once.',
      'Check coverage: an 80% range should hold about 80% of the time.',
      'Refit on all the data for the final forecast, with a range and its assumptions and limits.',
    ],
    words: [
      { term: 'validation period', means: 'the last stretch of training, used to choose between model versions' },
      { term: 'improvement log', means: 'a record of each change, why, its effect and whether it was kept' },
      { term: 'refit', means: 'fitting the chosen model again on all the data before forecasting' },
      { term: 'limits', means: 'the plainly stated conditions under which a forecast may fail' },
    ],
    homework: {
      deed: 'Project step 3: check, log one improvement and make the final forecast',
      how: '1. Compare what you did with your plan and note differences. 2. Plot test residuals and check two cells for leaks. 3. Try one change on a validation period and log it. 4. Score the final model on the test period once. 5. Refit on all data, forecast your horizon with a range, and list three limits.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ba303-16',
    title: 'Project 4: finish the memo and show your work',
    minutes: 14,
    goals: [
      'Finish a one-page forecast memo with a chart, a range and a model card',
      'Describe the project in a résumé line and an interview answer',
      'Choose what to learn next in forecasting and machine learning',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today you finish the project and learn to show it, so it works for you long after this room.',
        board: {
          title: 'Project Step 4: Finish and Show',
          lines: [
            'The one-page memo and its chart',
            'A short model card',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The memo takes the shape from lesson twelve. One page, in this order.',
        board: {
          title: 'The memo',
          lines: [
            'Decision and planning number, first line',
            'The range, and where it came from',
            'Chart: history, forecast, shaded band',
            'Test result: beat the baseline by N%',
            'Assumptions, limits, what would change it',
          ],
        },
      },
      { say: 'Below it, a short model card, as in lesson eleven: purpose, data and dates, method, test result, limits, and how you would monitor it.' },
      { say: 'Before anyone sees it, scrub it. No account numbers, no addresses, no names of other people. Your own steps or spending in totals is fine.' },
      {
        check: {
          ask: 'Which first line is best for your memo?',
          replies: ['This memo describes a Holt-Winters model.', 'Plan for about 9,000 steps a day next week; likely 7,800 to 10,200.', 'Forecasting is hard and uncertain.', 'Figure 1 shows my data.'],
          right: 1,
          why: 'Lead with the decision and the number, then the range. The method belongs lower down, for anyone who wants to check it.',
        },
      },
      {
        lab: {
          title: 'A last review before you show it',
          at: 0,
          intro: 'Come to the demonstration table. Corinne printed a student’s finished memo. Give it the review a manager would.',
          steps: [
            { do: 'Read the memo', see: 'First line: “Plan for $180 of groceries a week next month, likely $150–$215.” A chart with a band. “Beat seasonal naive by 18% MAE over 10 test weeks.” Three limits.' },
            {
              do: 'Check the claim against the sheet',
              ask: 'The sheet shows model MAE 23 and seasonal naive MAE 28. Is “18%” right?',
              replies: ['Yes: 1 − 23 ÷ 28 ≈ 18%', 'No: it should be 5%', 'No: it should be 23%'],
              right: 0,
              why: '23 ÷ 28 ≈ 0.82, and 1 − 0.82 = 0.18. The claim ties to the sheet, which is exactly what a reviewer checks first.',
            },
            { do: 'Look at the attachments', see: 'The spreadsheet has a notes column, the improvement log and the test period marked. A bank statement image is pasted in a hidden tab, with the account number.' },
            {
              do: 'Decide what to fix',
              ask: 'What must change before this goes in a portfolio?',
              replies: ['Nothing', 'Delete the hidden tab with the statement', 'Remove the chart'],
              right: 1,
              why: 'Hidden tabs still travel with the file. Strip anything private before sharing, and open the file fresh to check.',
            },
          ],
          record: 'In your own words: the two checks you will run on your own memo before you share it.',
          after: 'Every number ties to the sheet, and nothing private travels with it. Then it is ready.',
        },
      },
      {
        say: 'Now the résumé line. Action, tool, result with a number. Copy the pattern.',
        board: {
          title: 'The résumé line',
          lines: [
            'Built a weekly spending forecast in Excel',
            '(FORECAST.ETS), tested on 10 held-out weeks;',
            'beat a seasonal-naive baseline by 18% (MAE)',
            'and set a budget I kept for a month',
          ],
        },
      },
      {
        solve: {
          title: 'The number in your line',
          prompt: 'A student’s model has a test MAE of 450 steps. The seasonal naive baseline has 600. What percent better is the model, by the skill score?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Skill = 1 − model MAE ÷ baseline MAE.',
            '1 − 450 ÷ 600 = 1 − 0.75.',
          ],
          solution: 'Skill = 1 − 450 ÷ 600 = 1 − 0.75 = 0.25, or 25%. The line can say “beat a seasonal-naive baseline by 25% (MAE).”',
          after: 'Twenty-five percent, and every word of the line can be checked. That is why it is believable.',
        },
      },
      { say: 'Do not oversell it. “Beat a baseline by 18% on ten weeks” is strong. “Built an AI that predicts my spending” invites a question you cannot answer.' },
      { say: 'Put the work where it can be seen: a shared folder or a GitHub repository with the memo as a PDF, the cleaned sheet, and a short README.' },
      {
        say: 'In an interview, tell it as a story in four parts. It is the question you will be asked: tell me about a project.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: what I wanted to decide',
            'Task: forecast it, and beat a baseline',
            'Action: data, baselines, test, one improvement',
            'Result: the score, and what I did with it',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Did your model ever fail?” Which answer serves you best?',
          replies: ['No, it was always right', 'Yes, it lost to the baseline at first; a weekend dummy fixed the weekend misses', 'I did not test it', 'I would rather not say'],
          right: 1,
          why: 'Employers hire people who catch their own mistakes. A failure found by honest testing, and how you fixed it, is the strongest part of the story.',
        },
      },
      { say: 'What to learn next. The free online book Forecasting: Principles and Practice, by Hyndman and Athanasopoulos, takes you much further.' },
      { say: 'Then Python: pandas for data, statsmodels for smoothing and regression, scikit-learn for classification. BA 304 puts it all to work on real decisions.' },
      { say: 'And keep doubting your results. You can now forecast, classify, test honestly and explain it. That combination is rarer than you think.' },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write your résumé line (one sentence: action, tool, test result with a number) and then a two- or three-sentence summary of the project for a portfolio page.',
          starter: 'Did a forecasting project.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Names a tool', uses: '\\b(Excel|Google Sheets|Sheets|Python|FORECAST\\.ETS|LINEST|spreadsheet)\\b', flags: 'i' },
            { name: 'Gives a result with a percent', uses: '\\d+(\\.\\d+)?\\s?%' },
            { name: 'Mentions the baseline', uses: '\\bbaseline\\b', flags: 'i' },
            { name: 'Mentions held-out or test data', uses: '\\b(test|held-out|held out|holdout)\\b', flags: 'i' },
          ],
          hints: [
            'First the résumé line: “Built a … forecast in Excel, tested on … held-out weeks, beat a seasonal-naive baseline by …% (MAE).”',
            'Then the summary: what decision it served, what you found in checking, and what you did with it.',
          ],
          solution: 'Built a weekly grocery spending forecast in Excel with FORECAST.ETS, tested on 10 held-out weeks, that beat a seasonal-naive baseline by 18% (MAE). The forecast set my monthly food budget, with a range from my own backtest errors. Checking the residuals showed the model missed holiday weeks, so I added a holiday flag and logged the change. I kept to the budget for a month and track the forecast against actuals each week.',
          review: 'Look for a résumé line with an action, a tool and a numeric test result against a baseline, and a short summary with the decision, a finding from checking, and the outcome.',
          after: 'That is a line and a story you can stand behind in any interview.',
        },
      },
      { pause: 'Any questions? This is the last chance in this class. Ask about the project, the résumé line, or what to study next.' },
      {
        explain: {
          ask: 'Explain your project to someone who has never heard of forecasting: what you predicted, how you knew it was any good, and what you did with it.',
          look: ['predict', 'test', 'baseline', 'held', 'range', 'decision', 'better'],
          model: 'I predicted my weekly grocery spending. To know if it was any good, I hid the last ten weeks, predicted them, and compared my misses with a simple rule of copying last year. Mine missed 18% less, so I used it, with a range, to set my budget.',
        },
      },
      { say: 'That is BA 303. You can now make predictions and, just as important, know when to doubt them. Bring that to BA 304. It was a pleasure to teach you.' },
    ],
    recap: [
      'The memo leads with the decision and planning number, then the range, a banded chart, the test result, and the limits.',
      'Add a short model card, and scrub anything private before sharing, hidden tabs included.',
      'Résumé line: action, tool, a test result against a baseline. In interviews, tell it as situation, task, action, result.',
      'Next: Forecasting: Principles and Practice, then Python with pandas, statsmodels and scikit-learn, and BA 304.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of finished work samples you can share with employers' },
      { term: 'README', means: 'a short file that explains what a project is and how to use its files' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'scrub', means: 'remove private details from a file before sharing it' },
    ],
    homework: {
      deed: 'Project step 4: finish the memo, résumé line and portfolio folder',
      how: '1. Write the one-page memo with its banded chart and a short model card. 2. Tie every number to the sheet. 3. Scrub private details, check hidden tabs, and save the memo as a PDF. 4. Put the PDF, the cleaned sheet and a short README in one folder. 5. Write your résumé line and practise the STAR story aloud once.',
      link: 'https://otexts.com/fpp3/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A regression through (1, 4), (2, 5) and (3, 9) has slope 2.5 and intercept 1. What does it predict at x = 4?',
    replies: [
      '9',
      '13',
      '10',
      '11',
    ],
    right: 3,
    why: 'y = 1 + 2.5x, so at x = 4 it is 1 + 10 = 11. The 9 is the last observed value, which is not a prediction at x = 4.',
  },
  {
    ask: 'A line was fit on weekly ad spend of $1,000 to $5,000. It is used to forecast sales at $40,000. What is the main concern?',
    replies: [
      'The line has too few points',
      'The forecast is far outside the data and may not hold',
      'The slope must be zero',
      'R² can only be used under $10,000',
    ],
    right: 1,
    why: 'Extrapolating far beyond the range seen assumes the pattern simply continues. Returns often flatten, and the data say nothing about that region.',
  },
  {
    ask: 'A model that predicts which customers will cancel uses a field “refund issued after cancellation.” What is wrong with it?',
    replies: [
      'It is a leak: that information does not exist when you need the prediction',
      'Refunds are always small',
      'Nothing, more fields are always better',
      'It has too many categories',
    ],
    right: 0,
    why: 'The field is filled in after the customer leaves, so it carries the answer. It makes testing look perfect and fails when you actually need to predict.',
  },
  {
    ask: 'A churn model flags 150 customers, and 60 of them really leave. What is its precision?',
    replies: [
      '60%',
      '25%',
      '40%',
      '90%',
    ],
    right: 2,
    why: 'Precision is true positives divided by everyone flagged: 60 ÷ 150 = 0.40, or 40%. The other numbers come from using the wrong denominator.',
  },
  {
    ask: '100 customers really leave. The model flags 70 of them correctly and misses the rest. What is its recall?',
    replies: [
      '70%',
      '100%',
      '35%',
      '30%',
    ],
    right: 0,
    why: 'Recall is the share of true leavers caught: 70 ÷ 100 = 70%. The missed 30 are the false negatives.',
  },
  {
    ask: 'Only 2% of transactions are fraud. A model that says “never fraud” is how accurate?',
    replies: [
      '2%',
      '98%',
      '50%',
      '0%',
    ],
    right: 1,
    why: '98% of transactions are not fraud, so “never fraud” is right 98% of the time and catches nothing. For rare events, look at recall and precision.',
  },
  {
    ask: 'December’s seasonal index is 1.4, and you expect an underlying level of 150 units a month. What is the December forecast?',
    replies: [
      '107',
      '150',
      '190',
      '210',
    ],
    right: 3,
    why: 'Forecast = level × index = 150 × 1.4 = 210. Dividing instead gives 107, which is how you remove the season, not add it back.',
  },
  {
    ask: 'Sales are 50, 60, 70, 100. What is the forecast from a moving average of the last 3 values?',
    replies: [
      '76.7',
      '60',
      '70',
      '100',
    ],
    right: 0,
    why: 'The last three are 60, 70 and 100. They sum to 230, and 230 ÷ 3 is about 76.7. The 100 is the naive forecast.',
  },
  {
    ask: 'You have 36 months of sales and want to test a forecasting model. Which split is correct?',
    replies: [
      'Test on the first 7 months and train on the rest',
      'Pick 7 months at random for the test set',
      'Train on the first 29 months and test on the last 7',
      'Train and test on all 36 months',
    ],
    right: 2,
    why: 'A forecast always looks forward, so the test set should be the latest months, never mixed in. Shuffling lets the model peek at the future.',
  },
  {
    ask: 'A model’s training error is 1 and its test error is 14. What is the most likely problem?',
    replies: [
      'It is underfit',
      'It is overfit',
      'It needs a lower cutoff',
      'It is perfect',
    ],
    right: 1,
    why: 'A very low training error with a much higher test error is the signature of overfitting: the model memorized noise that does not carry over to new data.',
  },
  {
    ask: 'A fitted model says Sales = 30 + 4·ads + 10·holiday. What is the forecast for a holiday week with ads = 5?',
    replies: [
      '40',
      '50',
      '60',
      '70',
    ],
    right: 2,
    why: '30 + 4 × 5 + 10 × 1 = 30 + 20 + 10 = 60. Leaving out the holiday term gives 50.',
  },
  {
    ask: 'A regression with an intercept uses the month as a predictor. How many monthly dummy columns should it have?',
    replies: [
      '12',
      '13',
      '1',
      '11',
    ],
    right: 3,
    why: 'Use one fewer than the number of months. The month left out is the baseline; all 12 plus an intercept falls into the dummy trap.',
  },
  {
    ask: 'Overall, 4% of customers leave. In the top decile by churn score, 16% leave. What is the lift of the top decile?',
    replies: [
      '4',
      '12',
      '20',
      '0.25',
    ],
    right: 0,
    why: 'Lift = the group’s rate ÷ the overall rate = 16% ÷ 4% = 4. Calling that tenth finds leavers four times as often as calling at random.',
  },
  {
    ask: 'Exponential smoothing with α = 0.25. The old forecast was 100 and the actual came in at 140. What is the new forecast?',
    replies: [
      '140',
      '110',
      '120',
      '100',
    ],
    right: 1,
    why: 'New = 0.25 × 140 + 0.75 × 100 = 35 + 75 = 110. Or: the miss was 40, and the forecast moves a quarter of it.',
  },
  {
    ask: 'A spare part sells 0, 1 or 2 units a week. Which error measure should you report for its forecast?',
    replies: [
      'MAPE',
      'R²',
      'Lift',
      'MAE',
    ],
    right: 3,
    why: 'MAPE divides by the actual, so weeks of 0 or 1 make it explode or break. MAE stays in units and readable for slow sellers.',
  },
  {
    ask: 'Over four weeks, forecast minus actual was +5, +5, −2 and +4. What does the bias say?',
    replies: [
      'The forecast runs about 3 low',
      'There is no bias',
      'The forecast runs about 3 high',
      'The MAE is 3',
    ],
    right: 2,
    why: 'Bias = (5 + 5 − 2 + 4) ÷ 4 = +3. Positive forecast minus actual means the forecast runs high. The MAE would be 4.',
  },
  {
    ask: 'A sandwich sells for $6 and costs $2 to make; leftovers are thrown away. What is the critical ratio for how many to make?',
    replies: [
      'About 67%',
      'About 33%',
      '50%',
      '75%',
    ],
    right: 0,
    why: 'Cost short = $6 − $2 = $4; cost over = $2. Ratio = 4 ÷ (4 + 2) ≈ 67%: make enough to cover demand on about two days in three.',
  },
  {
    ask: 'Why does a retention team hold back a random group of flagged customers from its offer?',
    replies: [
      'To save money on offers',
      'To see what churn would have been without the offer, and so measure what it saved',
      'To improve the model’s recall',
      'Because the law requires it',
    ],
    right: 1,
    why: 'Some called customers would have stayed anyway. A random holdout shows churn without the offer; the gap is what the program truly saved.',
  },
  {
    ask: 'A loan model approves 50% of group A applicants and 30% of group B. What does the four-fifths screen say?',
    replies: [
      'Pass: the ratio is 80%',
      'Pass: the rates differ by only 20 points',
      'Flag it: 30 ÷ 50 = 60%, under 80%',
      'The screen does not apply to lending',
    ],
    right: 2,
    why: 'Lower rate ÷ higher rate = 30 ÷ 50 = 60%, below 80%, so look closer at what drives the gap. It is a screen, not a verdict.',
  },
  {
    ask: 'You try ten model versions and keep the one with the lowest error on the test period. What is wrong?',
    replies: [
      'Nothing, that is how to choose',
      'Ten versions is too few',
      'You should keep the highest error',
      'The test has become part of tuning; choose on a validation period and test once',
    ],
    right: 3,
    why: 'Picking by test error lets luck in and spends the test. Choose versions on a validation stretch of the training data, then score the winner on the test once.',
  },
];
