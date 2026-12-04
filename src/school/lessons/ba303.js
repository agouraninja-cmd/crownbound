// BA 303 — Predictive Analytics. Professor Dmitri Kellerhals, the Data Room, in
// the Goldmark Exchange. Four lessons and the final test; the shape is written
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
];
