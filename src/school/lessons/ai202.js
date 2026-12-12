// AI 202 — Machine Learning. Professor Ishaan Vaidyanathan, the Thinking Engine
// (the Lattice, Coppercrown). Loss and gradient descent, honest scores
// (precision and recall), overfitting and validation, trees, forests and
// clustering. Its stations: 0 the demonstration table (a wire fitted through
// points; unlabeled cards), 1 the training bench (the learning-rate dial),
// 2 the crystal lattice (Linh and the threshold). The slate runs JavaScript, so
// the scikit-learn code is on the board, to read; the slate's three exercises are
// the lessons' own ideas in a few lines of JavaScript: gradient descent (1),
// precision and recall counted from labels and predictions (2), and one round
// of k-means (4).

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ai202-1',
    title: 'How a Model Learns: Loss and Gradient Descent',
    minutes: 14,
    goals: [
      'Measure how wrong a model is with a loss, the mean squared error',
      'Take one gradient descent step by hand',
      'Explain what the learning rate does and what goes wrong when it is too big',
    ],
    steps: [
      {
        say: 'Welcome back to the Thinking Engine. In AI 201 a model learned. Today we open it up and see the arithmetic of learning. It is one idea.',
        board: {
          title: 'AI 202 · Lesson 1: Loss and gradient descent',
          lines: [
            'A model: a formula with settings (parameters)',
            'Loss: one number for how wrong it is',
            'Gradient: which way to turn each setting',
            'Descent: step downhill, repeat',
          ],
        },
      },
      { say: 'Take the simplest model there is. Predict a house price from its size. The model is a line: price = w × size + b.' },
      { say: 'You have seen this line in algebra as y = mx + b. Machine learning calls the numbers w and b the weight and the bias.' },
      { say: 'The numbers w and b are the parameters. Learning means finding the w and b that make the line fit your examples best.' },
      { say: '"Best" needs a number. If the model is wrong on an example, the error is prediction minus truth. We want one score over all the examples.' },
      {
        say: 'Squaring each error does two jobs. Errors turn positive so they cannot cancel, and big misses count more. The average is the mean squared error.',
        board: {
          title: 'The loss: mean squared error',
          lines: [
            'error = prediction − truth',
            'loss = average of (error)², over all examples',
            'Model y = 1·x on points (1,2) (2,4) (3,6):',
            'errors: −1, −2, −3 → squares 1, 4, 9',
            'loss = (1 + 4 + 9) / 3 ≈ 4.67',
          ],
        },
      },
      {
        solve: {
          title: 'Score a model with MSE',
          prompt: 'Points (1, 2), (2, 4), (3, 6). A model guesses y = 1.5 × x. What is its mean squared error?',
          answer: 1.17,
          tolerance: 0.02,
          hints: [
            'The predictions are 1.5, 3 and 4.5. The errors are prediction minus truth.',
            'Errors: −0.5, −1.0, −1.5. Square them: 0.25, 1.0, 2.25. Now average the three.',
          ],
          solution: 'Predictions 1.5, 3.0, 4.5 give errors −0.5, −1.0, −1.5. Squares: 0.25, 1.00, 2.25. Sum 3.5, divided by 3 is about 1.17. Better than the 4.67 of w = 1.',
          after: 'Lower loss, better fit. Learning is a hunt for the lowest loss.',
        },
      },
      {
        say: 'Picture the loss as a bowl. Each value of w sits at some height, its loss. The best w is the bottom of the bowl, and we stand somewhere on the side.',
        board: {
          title: 'Gradient descent',
          lines: [
            'Gradient: the slope of the loss at the current w',
            'Slope positive → w is too big → decrease it',
            'Update: w ← w − (learning rate) × slope',
            'Repeat until the loss stops falling',
          ],
        },
      },
      { say: 'The gradient tells you which way is uphill and how steeply. You step the opposite way. That is the whole algorithm, from a line to the largest models.' },
      {
        say: 'For our one-weight model the slope is a short formula. Calculus gives it, and libraries compute it for you for every model they train.',
        board: {
          title: 'The slope for y = w·x',
          lines: [
            'slope = (2 / n) × sum of (error × x)',
            'Points (1,2) (2,4) (3,6), w = 1: errors −1, −2, −3',
            'sum of error × x = −1 − 4 − 9 = −14',
            'slope = (2 / 3) × (−14) ≈ −9.33',
          ],
        },
      },
      { say: 'The slope is negative, so the loss falls when w gets bigger. We want a bigger w. The learning rate is the size of the step.' },
      { say: 'Why not jump straight to the bottom? On a line you can. On a model with millions of parameters there is no formula, only the slope under your feet.' },
      {
        solve: {
          title: 'One step downhill',
          prompt: 'Start at w = 1 with slope −9.33 and learning rate 0.1. Use w ← w − rate × slope. What is the new w?',
          answer: 1.93,
          tolerance: 0.01,
          hints: [
            'rate × slope = 0.1 × (−9.33) = −0.933.',
            'w − (−0.933) = 1 + 0.933.',
          ],
          solution: 'rate × slope = 0.1 × (−9.33) = −0.933. New w = 1 − (−0.933) = 1.933. The best w is 2, so one step covered most of the distance.',
          after: 'Every training run is this step repeated thousands or millions of times.',
        },
      },
      {
        check: {
          ask: 'At some w the slope of the loss is positive, +4. What should the update do to w?',
          replies: ['Increase w, because the slope is up', 'Decrease w, because the loss rises as w grows', 'Leave w alone'],
          right: 1,
          why: 'A positive slope means the loss rises as w rises, so move the other way. The minus sign in the update does that.',
        },
      },
      {
        check: {
          ask: 'A loss bowl has its bottom at w = 5. You are at w = 2 and take a gradient step. Which new w is most sensible for a small learning rate?',
          replies: ['w = 1.5, moving away', 'w = 2.4, moving toward 5', 'w = 9, jumping far past 5'],
          right: 1,
          why: 'The slope points uphill, away from 5, so the step goes the other way and w rises. A small rate moves a little. A jump to 9 overshoots, which is what a rate that is too big does.',
        },
      },
      {
        lab: {
          title: 'The learning-rate dial',
          at: 1,
          intro: 'Come to the training bench. The dial here is the learning rate, and the screen draws the loss as it trains on our three points.',
          steps: [
            {
              do: 'Set the dial very low and train',
              see: 'The loss falls, but in tiny steps. After 20 steps it is still far from the bottom. It will get there, slowly.',
            },
            {
              do: 'Set a medium rate and train',
              see: 'The loss drops quickly, then flattens smoothly near zero. The line on screen settles onto y = 2x.',
            },
            {
              do: 'Set the dial to 0.25 and train',
              ask: 'On these three points a step this big overshoots the bottom each time. What does the loss curve do?',
              replies: ['Falls fastest of all', 'Bounces and grows with every step', 'Stays flat'],
              right: 1,
              why: 'Each step lands past the bottom and farther from it than before: the error grows by about a third each step. Too big a rate makes learning diverge.',
            },
            {
              do: 'Ask Tavita how he picks a rate',
              see: 'Tavita: "Try a few, on a log scale: 0.1, 0.01, 0.001. Watch the first minute. If the loss explodes, go smaller. If it crawls, go larger."',
            },
          ],
          record: 'In your own words: what are the two ways a learning rate can be wrong, and how would the loss curve look in each?',
          after: 'Too small wastes time. Too big never settles. The right rate is found by trying.',
        },
      },
      {
        say: 'In scikit-learn a simple line has a direct formula, so it needs no steps. Bigger models have no formula, so the steps are the only way.',
        board: {
          title: 'The same model in scikit-learn',
          code: 'from sklearn.linear_model import (\n    LinearRegression)\n\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\nprint(model.coef_, model.intercept_)\nprint(model.predict([[2400]]))',
        },
      },
      {
        code: {
          title: 'Gradient descent in a loop',
          kind: 'js',
          prompt: 'Finish `train(xs, ys, rate, steps)`, which fits the model y = w·x by gradient descent. `w` starts at 0. On every step, work out the slope from the board: (2 / n) × the sum of (w·x − y)·x over all the points, where n is the number of points. Then step downhill: w ← w − rate × slope. After `steps` steps, return `w`.\n\nOn our three points it should end at 2, and the last line prints `2.00`.',
          starter: 'function train(xs, ys, rate, steps) {\n  let w = 0;\n  for (let step = 0; step < steps; step++) {\n    // 1. add up (w * x - y) * x over every point\n    // 2. slope = (2 / n) * that sum, where n = xs.length\n    // 3. step downhill: w = w - rate * slope\n  }\n  return w;\n}\n\nconst w = train([1, 2, 3], [2, 4, 6], 0.05, 100);\nconsole.log(w.toFixed(2));\n',
          tests: [
            { name: 'prints 2.00 for our three points', logs: ['2.00'] },
            { name: 'one step from w = 0 lands on 1.87, as by hand', run: 'Math.abs(train([1, 2, 3], [2, 4, 6], 0.1, 1) - 1.8667) < 0.001', expect: true },
            { name: 'on new points along y = 3x it learns w = 3', run: 'Math.abs(train([1, 2, 4], [3, 6, 12], 0.02, 200) - 3) < 0.01', expect: true },
          ],
          hints: [
            'Inside the step loop, start a sum at 0, then loop over the points: for (let i = 0; i < xs.length; i++). Each point is xs[i] and ys[i].',
            'For each point add (w * xs[i] - ys[i]) * xs[i] to the sum. After that inner loop, slope = (2 / xs.length) * sum.',
            'The whole step: let sum = 0; for (let i = 0; i < xs.length; i++) { sum += (w * xs[i] - ys[i]) * xs[i]; } const slope = (2 / xs.length) * sum; w = w - rate * slope;',
          ],
          solution: 'function train(xs, ys, rate, steps) {\n  let w = 0;\n  for (let step = 0; step < steps; step++) {\n    let sum = 0;\n    for (let i = 0; i < xs.length; i++) {\n      sum += (w * xs[i] - ys[i]) * xs[i];\n    }\n    const slope = (2 / xs.length) * sum;\n    w = w - rate * slope;\n  }\n  return w;\n}\n\nconst w = train([1, 2, 3], [2, 4, 6], 0.05, 100);\nconsole.log(w.toFixed(2));\n',
          after: 'Ten lines and a model learned. Change the rate in the last call to 0.25 and run it: w flies off instead of settling. That is the lab’s lesson in numbers.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does gradient descent find good parameters?',
          look: ['loss', 'slope', 'step', 'downhill', 'learning rate'],
          model: 'It measures the loss, finds the slope of the loss with respect to each parameter, and moves each parameter a small step in the direction that lowers it. The learning rate sets the step size. Repeating this walks the model downhill to a low loss.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a loss of 0.3 does not tell a doctor anything. For classifiers we need better scores. Precision and recall.' },
    ],
    recap: [
      'A model has parameters. The loss, such as mean squared error, scores how wrong it is in one number.',
      'The gradient is the slope of the loss. Moving each parameter against the slope lowers the loss.',
      'Update rule: parameter ← parameter − learning rate × slope, repeated many times.',
      'A learning rate too small crawls. Too big overshoots, and the loss can grow.',
    ],
    words: [
      { term: 'parameter', means: 'a setting inside a model that learning adjusts, such as a weight' },
      { term: 'loss', means: 'one number that says how wrong a model is on the data' },
      { term: 'mean squared error', means: 'the average of the squared errors; a common loss for predicting numbers' },
      { term: 'gradient', means: 'the slope of the loss; it points uphill, so we step the other way' },
      { term: 'gradient descent', means: 'repeatedly stepping parameters downhill on the loss' },
      { term: 'learning rate', means: 'the size of each step in gradient descent' },
    ],
    homework: {
      deed: 'Fit a line by gradient descent and by formula',
      how: 'In any Python notebook or Google Colab, load ten points you invent or find. Fit LinearRegression from scikit-learn and note coef_ and intercept_. Then write a loop that finds the same slope and intercept by gradient descent. Try three learning rates and note which ones fail.',
      link: 'https://scikit-learn.org/stable/modules/linear_model.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ai202-2',
    title: 'Classifiers and Honest Scores: Precision and Recall',
    minutes: 13,
    goals: [
      'Fill in a confusion matrix and read its four counts',
      'Compute accuracy, precision and recall',
      'Choose a threshold that fits the cost of each kind of mistake',
    ],
    steps: [
      {
        say: 'A classifier answers yes or no: spam or not, sick or well. Accuracy is the first score everyone reaches for. Today you learn why it is not enough.',
        board: {
          title: 'AI 202 · Lesson 2: Honest scores',
          lines: [
            'Four outcomes: TP, FP, FN, TN',
            'Accuracy: how often it is right',
            'Precision: when it says yes, is it right?',
            'Recall: of all the yes cases, how many did it find?',
          ],
        },
      },
      { say: 'Every prediction lands in one of four boxes. A yes case it said yes to: true positive. A no case it said yes to: false positive.' },
      {
        say: 'A yes case it said no to is a false negative, a miss. A no case it said no to is a true negative. Keep a table of these four counts.',
        board: {
          title: 'The confusion matrix: 1,000 emails',
          lines: [
            'Spam caught (TP): 40 · Good mail flagged (FP): 10',
            'Spam missed (FN): 20 · Good mail passed (TN): 930',
            'Accuracy = (TP + TN) / all = 970 / 1000 = 0.97',
            'Precision = TP / (TP + FP) = 40 / 50 = 0.80',
            'Recall = TP / (TP + FN) = 40 / 60 ≈ 0.67',
          ],
        },
      },
      { say: 'Accuracy of 97 percent sounds great. But a lazy filter that calls everything good scores 940 out of 1,000, which is 94 percent, and catches no spam.' },
      { say: 'When one outcome is rare, the easy majority dominates accuracy. Precision and recall look at the rare yes cases, which is what we care about.' },
      {
        say: 'Precision asks: of the emails I flagged, how many were really spam? Low precision means real mail lands in the spam folder.',
        board: {
          title: 'Precision and recall, in questions',
          lines: [
            'Precision: of my alarms, how many were right?',
            'Low precision: false alarms, good mail in the spam folder',
            'Recall: of the real cases, how many did I find?',
            'Low recall: misses, spam in the inbox',
          ],
        },
      },
      { say: 'Recall asks: of all the real spam, how much did I catch? Low recall means spam keeps getting through.' },
      {
        check: {
          ask: 'A model scores 99% accuracy on data where only 1% of cases are positive. What does that tell you?',
          replies: ['It finds the rare positive cases well', 'Nothing yet: always saying no also scores 99%', 'It is useless, since 99% is too high'],
          right: 1,
          why: 'With 1% positives, a model that never says yes is right 99% of the time. Look at precision and recall for the positive cases before you trust the score.',
        },
      },
      { say: 'In practice you rarely build every score by hand. You compute them from the four counts, as we just did, and let a library report them.' },
      {
        solve: {
          title: 'Recall from a confusion matrix',
          prompt: 'A screening test on 1,000 people: 30 sick caught (TP), 20 healthy flagged (FP), 10 sick missed (FN), 940 healthy cleared (TN). What is the recall? Give it as a decimal.',
          answer: 0.75,
          tolerance: 0.005,
          hints: [
            'Recall = TP / (TP + FN). How many people were actually sick?',
            'Sick people = 30 + 10 = 40. Recall = 30 / 40.',
          ],
          solution: 'Actually sick = TP + FN = 30 + 10 = 40. Recall = 30 / 40 = 0.75. The test finds three of every four sick people. Its precision is 30 / 50 = 0.60.',
          after: 'Same test, two honest numbers: it finds 75% of the sick, and 60% of its alarms are right.',
        },
      },
      {
        check: {
          ask: 'A model flags 10 emails as spam; 9 really are spam. There are 100 spam emails in all. Which statement is right?',
          replies: ['Its recall is 0.09 and its precision is 0.9', 'Its recall is 0.9 and its precision is 0.09', 'Its recall and precision are both 0.9'],
          right: 0,
          why: 'Precision = 9 / 10 = 0.9, since its alarms are nearly all real. Recall = 9 / 100 = 0.09, since it found few of the 100 spam emails.',
        },
      },
      { say: 'Now let the computer count. In code, the true answers and the model’s guesses are two lists of 1s and 0s, side by side. Write the scorer.' },
      {
        code: {
          title: 'Precision and recall from two lists',
          kind: 'js',
          prompt: 'Write `precisionRecall(truth, pred)`. Both are arrays of 1 (spam) and 0 (not spam), the same length. Count TP, FP and FN, then return `[precision, recall]`, where precision = TP / (TP + FP) and recall = TP / (TP + FN).\n\nA model that flags nothing has no precision to speak of: return 0 for it in that case. Likewise return 0 for recall if there are no real positives. The last line prints `0.75 0.6`.',
          starter: 'function precisionRecall(truth, pred) {\n  let tp = 0, fp = 0, fn = 0;\n  // count each pair of truth[i] and pred[i]\n\n  return [0, 0];\n}\n\nconst truth = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0];\nconst pred  = [1, 0, 0, 1, 1, 0, 1, 0, 0, 0];\nconsole.log(precisionRecall(truth, pred).join(\' \'));\n',
          tests: [
            { name: 'prints 0.75 0.6 for the ten emails', logs: ['0.75 0.6'] },
            { name: 'a cautious model: precision 1, recall 0.5', run: 'precisionRecall([1, 1, 0, 0], [1, 0, 0, 0])', expect: [1, 0.5] },
            { name: 'a model that flags everything: precision 0.5, recall 1', run: 'precisionRecall([1, 0, 1, 0], [1, 1, 1, 1])', expect: [0.5, 1] },
            { name: 'a model that flags nothing scores 0 and 0, not NaN', run: 'precisionRecall([1, 0, 1], [0, 0, 0])', expect: [0, 0] },
            { name: 'no real spam at all: recall is 0, not NaN', run: 'precisionRecall([0, 0, 0], [1, 0, 0])', expect: [0, 0] },
          ],
          hints: [
            'Loop over the indexes: for (let i = 0; i < truth.length; i++). Look at truth[i] and pred[i] together.',
            'pred 1 and truth 1 is a TP; pred 1 and truth 0 is an FP; pred 0 and truth 1 is an FN. A true negative changes nothing here.',
            'After the loop: let precision = 0; if (tp + fp > 0) precision = tp / (tp + fp); do the same for recall with tp + fn, then return [precision, recall];',
          ],
          solution: 'function precisionRecall(truth, pred) {\n  let tp = 0, fp = 0, fn = 0;\n  for (let i = 0; i < truth.length; i++) {\n    if (pred[i] === 1 && truth[i] === 1) tp++;\n    else if (pred[i] === 1 && truth[i] === 0) fp++;\n    else if (pred[i] === 0 && truth[i] === 1) fn++;\n  }\n  let precision = 0;\n  if (tp + fp > 0) precision = tp / (tp + fp);\n  let recall = 0;\n  if (tp + fn > 0) recall = tp / (tp + fn);\n  return [precision, recall];\n}\n\nconst truth = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0];\nconst pred  = [1, 0, 0, 1, 1, 0, 1, 0, 0, 0];\nconsole.log(precisionRecall(truth, pred).join(\' \'));\n',
          after: 'A library such as scikit-learn counts exactly this way. Flag everything and recall is perfect while precision sinks: the trade-off in numbers.',
        },
      },
      { say: 'Most classifiers do not say yes or no directly. They output a score between 0 and 1, and you pick a threshold above which you say yes.' },
      {
        lab: {
          title: 'Sliding the threshold',
          at: 2,
          intro: 'Come to the crystal lattice. Linh has 500 emails with known answers, each scored by the model from 0 to 1. She will move the threshold.',
          steps: [
            {
              do: 'Set the threshold high, at 0.9',
              see: 'Only a handful of emails are flagged, and every one is spam. Linh says: "Very clean. But look at all the spam it let through."',
            },
            {
              do: 'Set it low, at 0.1',
              see: 'Nearly everything is flagged. Every spam message is caught, but lots of real mail, including a job offer, is sitting in the spam folder.',
            },
            {
              do: 'Compare the two settings',
              ask: 'Going from 0.9 down to 0.1, what happens to recall and precision?',
              replies: ['Recall rises, precision usually falls', 'Both rise', 'Recall falls, precision rises'],
              right: 0,
              why: 'A lower threshold flags more, so it catches more of the real spam (recall up) but flags more good mail too (precision down). It is a trade-off.',
            },
            {
              do: 'Ask who should pick the threshold',
              ask: 'A tool screens for a serious disease, and a flagged person gets a second, careful test. Which matters more?',
              replies: ['Precision: never alarm anyone', 'Recall: do not miss a sick person', 'Neither; use accuracy'],
              right: 1,
              why: 'A missed case could be dangerous, and a false alarm costs a second test. So favor recall. For a spam filter that deletes mail, you might favor precision.',
            },
          ],
          record: 'In your own words: pick a real system and say whether you would favor precision or recall, and why.',
          after: 'The model is one thing. The threshold is a decision about costs, and a person makes it.',
        },
      },
      {
        say: 'Sometimes you want one number for both. The F1 score is their harmonic mean. It is high only when both precision and recall are high.',
        board: {
          title: 'F1 and the code',
          lines: [
            'F1 = 2 × P × R / (P + R)',
            'P = 0.80, R = 0.67: F1 = 1.07 / 1.47 ≈ 0.73',
            'from sklearn.metrics import classification_report',
            'print(classification_report(y_test, pred))',
            'It prints precision, recall and F1 for every class',
          ],
        },
      },
      { say: 'One fix for imbalance: scikit-learn can weight the rare class, with class_weight="balanced". We care about the rare case, so the model should too.' },
      {
        solve: {
          title: 'The F1 score',
          prompt: 'A model has precision 0.50 and recall 1.00. What is its F1, using F1 = 2·P·R / (P + R)? Give a decimal.',
          answer: 0.667,
          tolerance: 0.005,
          hints: [
            'Numerator: 2 × 0.50 × 1.00 = 1.00.',
            'Denominator: 0.50 + 1.00 = 1.50. Divide 1.00 by 1.50.',
          ],
          solution: '2 × 0.5 × 1.0 = 1.0, and 0.5 + 1.0 = 1.5. 1.0 / 1.5 ≈ 0.667. The plain average would be 0.75. F1 punishes lopsided scores.',
          after: 'Flag everything and recall is perfect, yet F1 is low, because precision collapses.',
        },
      },
      {
        note: {
          prompt: 'Write the three formulas, and next to each a plain question it answers.',
          example: 'Accuracy: how often is it right overall? Precision: when it says yes, how often is it right? Recall: of the real yes cases, how many does it find?',
        },
      },
      { pause: PAUSE },
      { say: 'Next: a model can look excellent on the data it studied and fall apart on new data. Overfitting, and how to catch it.' },
    ],
    recap: [
      'The confusion matrix counts true and false positives and negatives. Everything else is arithmetic on it.',
      'Accuracy can hide failure when one outcome is rare. Precision is TP/(TP+FP); recall is TP/(TP+FN).',
      'Raising the threshold buys precision and costs recall. Lowering it does the opposite.',
      'Choose the balance by the cost of each mistake. F1 combines precision and recall into one number.',
    ],
    words: [
      { term: 'confusion matrix', means: 'a table counting true and false positives and negatives' },
      { term: 'precision', means: 'of the cases flagged yes, the share that really are yes: TP / (TP + FP)' },
      { term: 'recall', means: 'of all the real yes cases, the share found: TP / (TP + FN)' },
      { term: 'false positive', means: 'a no case wrongly flagged as yes' },
      { term: 'false negative', means: 'a yes case missed' },
      { term: 'threshold', means: 'the score above which a classifier says yes' },
      { term: 'F1 score', means: 'the harmonic mean of precision and recall' },
    ],
    homework: {
      deed: 'Compute precision and recall for a real alert or filter',
      how: 'Pick something that sorts things into yes or no: your email spam folder, a phone’s photo tagging, a news filter. Look at 30 recent cases and count TP, FP, FN and TN by hand. Work out accuracy, precision and recall, and write one sentence on which mistake bothers you more.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ai202-3',
    title: 'Overfitting, Validation and Choosing a Model',
    minutes: 14,
    goals: [
      'Recognize overfitting and underfitting in the training and validation errors',
      'Choose a model with a validation set or cross-validation',
      'Name two fixes for overfitting and one way data leaks',
    ],
    steps: [
      {
        say: 'Tavita has a saying: a model is a student. Some memorize the answer key, and some never study. Today we learn to tell which student we have.',
        board: {
          title: 'AI 202 · Lesson 3: Overfitting and validation',
          lines: [
            'Underfit: too simple, misses the pattern',
            'Overfit: too flexible, memorizes the noise',
            'Validation set: how we choose between models',
            'Test set: touched once, at the very end',
          ],
        },
      },
      { say: 'Data has a pattern and noise. House prices follow size, plus random luck. A good model catches the pattern and ignores the luck.' },
      { say: 'A model too simple, like a straight line through a curve, misses the pattern. That is underfitting. It is poor on training data and on new data.' },
      { say: 'A model that is too flexible chases every wiggle of the noise. That is overfitting. It is great on training data and poor on new data.' },
      {
        say: 'You can read the diagnosis from two numbers: the error on the training set and the error on data it did not train on.',
        board: {
          title: 'Reading the two errors',
          lines: [
            'High training error, high validation error: UNDERFIT',
            'Low training error, much higher validation error: OVERFIT',
            'Both low and close together: a good fit',
            'The gap between them is the warning',
          ],
        },
      },
      {
        lab: {
          title: 'A flexible wire through the points',
          at: 0,
          intro: 'Come to the demonstration table. Ten pins mark data points on a board. A wire, bent by a dial for its flexibility, is fitted to them.',
          steps: [
            {
              do: 'Set the dial to 1 (a straight wire)',
              see: 'The wire is a straight line. The pins sit on a gentle curve and the line misses many of them. It is too stiff to follow the pattern.',
            },
            {
              do: 'Set the dial to 3',
              see: 'The wire bends smoothly and follows the gentle curve. Some pins are a little off the wire, scattered both sides: that is noise.',
            },
            {
              do: 'Set the dial to 9 (very flexible)',
              see: 'The wire passes through every pin, looping up and down between them. Then Tavita pins five NEW points. The wire misses them by a long way.',
            },
            {
              do: 'Decide which wire to keep',
              ask: 'Which wire do you keep for predicting new points?',
              replies: ['Dial 9, since it fits every old pin', 'Dial 3, which follows the pattern and not the noise', 'Dial 1, since it is the simplest'],
              right: 1,
              why: 'Dial 9 has a perfect training error and a bad one on new points. Dial 1 misses the pattern. Dial 3 is the middle path, and the new points confirm it.',
            },
          ],
          record: 'In your own words: why does a perfect fit to the old points often mean a worse prediction of new ones?',
          after: 'The best model is not the most flexible one. It is the one that does best on data it has not seen.',
        },
      },
      {
        say: 'So we need data that does not train the model and still lets us compare models. Split into three: train, validation and test.',
        board: {
          title: 'Three sets',
          lines: [
            'Train (about 60%): the model learns from these',
            'Validation (about 20%): compare models and settings',
            'Test (about 20%): one final score, never used to choose',
            'Every choice you make from a set uses it up',
          ],
        },
      },
      {
        check: {
          ask: 'You are choosing between two models, and want an honest comparison. Which data do you compare them on?',
          replies: ['The validation set, which neither trained on', 'The test set, since it is the most honest', 'The training set, which the model knows best'],
          right: 0,
          why: 'Compare on data neither model trained on: the validation set. Save the test set for one final check, so your own choices cannot leak into it.',
        },
      },
      { say: 'Why a separate test set? If you try ten models and pick the best on validation, you picked partly by luck. The test set is the clean, final check.' },
      {
        solve: {
          title: 'Choose the model degree',
          prompt: 'Three polynomial models, by flexibility (degree). Degree 1: train error 8.0, validation error 9.0. Degree 3: train 3.5, validation 4.1. Degree 9: train 0.2, validation 6.5. Which degree should you pick? Answer 1, 3 or 9.',
          answer: 3,
          hints: [
            'Choose by validation error, not training error.',
            'The lowest validation error is 4.1. Which degree has it?',
          ],
          solution: 'Choose on validation error: 9.0, 4.1 and 6.5. The lowest is 4.1, degree 3. Degree 9 has the lowest training error and a worse validation error: overfit. Degree 1 is underfit.',
          after: 'You chose with the validation set. The test set still has not been touched.',
        },
      },
      {
        check: {
          ask: 'A model scores 0.95 on training and 0.96 on validation, then 0.55 on the test set. What is the most likely cause?',
          replies: ['It overfit the training set', 'Near-duplicate rows sat in both training and validation, so validation was too easy', 'Underfitting', 'The test set is too small to matter at all'],
          right: 1,
          why: 'A good validation score that collapses on test suggests training and validation share something the test data does not, like duplicated rows or a leaked feature.',
        },
      },
      { say: 'One split can be unlucky. Cross-validation repeats it. Cut the data into 5 folds. Train on 4, test on the fifth, and rotate. Average the five scores.' },
      {
        solve: {
          title: 'Average the folds',
          prompt: 'Five-fold cross-validation gives accuracies 0.82, 0.78, 0.80, 0.84 and 0.76. What is the cross-validated accuracy, as a decimal?',
          answer: 0.8,
          tolerance: 0.005,
          hints: [
            'Add the five scores.',
            'They sum to 4.00. Divide by 5.',
          ],
          solution: '0.82 + 0.78 + 0.80 + 0.84 + 0.76 = 4.00. 4.00 / 5 = 0.80. The scores range from 0.76 to 0.84, so the spread is worth reporting too.',
          after: 'Every example got to be a test example once. That is a steadier estimate than any single split.',
        },
      },
      {
        say: 'The code is short: cross_val_score does the rotation for you. When a model overfits, a few fixes help: more data, simplify, or regularize.',
        board: {
          title: 'In scikit-learn',
          code: 'from sklearn.model_selection import (\n    train_test_split, cross_val_score)\nfrom sklearn.linear_model import Ridge\n\nX_tr, X_te, y_tr, y_te = train_test_split(\n    X, y, test_size=0.2, random_state=0)\nmodel = Ridge(alpha=1.0)\nscores = cross_val_score(\n    model, X_tr, y_tr, cv=5)\nprint(scores.mean())',
        },
      },
      { say: 'Regularization penalizes large weights, so the model prefers simpler fits. Ridge regression does this. A bigger alpha means a stronger penalty.' },
      {
        say: 'Last, leakage: information from outside the training data sneaking in. Scaling features on all the data before you split is a classic, small leak.',
        board: {
          title: 'How data leaks',
          lines: [
            'Fitting a scaler or filling gaps before splitting',
            'The same patient or customer in both train and test',
            'A feature that gives away the answer (e.g. "refund issued")',
            'Fix: split first, then do everything else on train only',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how can you tell a model is overfitting, and what can you do about it?',
          look: ['training', 'validation', 'gap', 'regularization', 'more data', 'simpler'],
          model: 'The training error is much lower than the validation error: the model has memorized the training data. To fix it, get more data, use a simpler model, or add regularization, and check the change on validation data.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: two very different model families, trees that ask questions, and clustering that finds groups with no labels at all.' },
    ],
    recap: [
      'Underfit models miss the pattern. Overfit models memorize the noise. The gap between training and validation error shows which.',
      'Split into train, validation and test. Choose on validation and score on test once, at the end.',
      'Cross-validation averages several splits, so one lucky or unlucky split does not decide.',
      'Fix overfitting with more data, a simpler model or regularization. Split before any other step so nothing leaks.',
    ],
    words: [
      { term: 'overfitting', means: 'fitting the noise in the training data, so new data is predicted poorly' },
      { term: 'underfitting', means: 'a model too simple to catch the pattern; poor everywhere' },
      { term: 'validation set', means: 'data held back to compare models and settings' },
      { term: 'cross-validation', means: 'rotating which part of the data is held out, then averaging the scores' },
      { term: 'regularization', means: 'a penalty on large weights that pushes a model toward simpler fits' },
      { term: 'data leakage', means: 'information from outside the training data sneaking into training, making scores falsely good' },
    ],
    homework: {
      deed: 'Overfit a model on purpose, then fix it',
      how: 'In a Python notebook, make 30 noisy points around a curve. Fit polynomials of degree 1, 3 and 12 to a 20-point training split. Compare training and validation error for each. Then fit degree 12 with Ridge and a few alphas, and note which alpha brings the validation error back down.',
      link: 'https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ai202-4',
    title: 'Trees, Forests and Clustering',
    minutes: 14,
    goals: [
      'Explain how a decision tree picks a split, using Gini impurity',
      'Explain why a random forest beats a single tree',
      'Run one step of k-means and say how clusters are judged',
    ],
    steps: [
      {
        say: 'Two more families today. Decision trees are models you can read aloud. And clustering finds groups when nobody gave you any labels.',
        board: {
          title: 'AI 202 · Lesson 4: Trees, forests, clusters',
          lines: [
            'Tree: a flow chart of yes/no questions',
            'Forest: many trees voting',
            'Clustering: groups found with no labels',
            'Supervised vs unsupervised',
          ],
        },
      },
      { say: 'A decision tree asks a series of questions about the features. Is the income above $40,000? Is the loan short? Each answer leads down a branch.' },
      { say: 'At the bottom, a leaf gives the prediction. You can follow the path with your finger and explain the answer to anyone. That is its great strength.' },
      {
        say: 'How does it choose the questions? It tries splits and keeps the one that makes the groups purest. A pure group has one label only.',
        board: {
          title: 'Gini impurity',
          lines: [
            'Gini = 1 − (share yes)² − (share no)²',
            'A group of 6 yes, 4 no: 1 − 0.36 − 0.16 = 0.48',
            'A pure group (all yes): 1 − 1 − 0 = 0',
            'Best split: lowest weighted Gini of the two sides',
          ],
        },
      },
      { say: 'Gini is zero when a group is all one label and highest when it is an even mix. The tree chases lower Gini, split after split.' },
      {
        check: {
          ask: 'A group has 8 spam and 0 not-spam. What is its Gini impurity?',
          replies: ['0.5', '0.25', '0', '1'],
          right: 2,
          why: 'The share of spam is 1, so Gini = 1 − 1² − 0² = 0. A pure group is the goal of a split.',
        },
      },
      {
        say: 'A split makes two groups. We score the pair by the weighted average of their Gini, each group weighted by its size.',
        board: {
          title: 'Scoring one split',
          lines: [
            'Before: 6 yes, 4 no (Gini 0.48)',
            'Left: 5 yes, 1 no (6 items) → Gini 0.278',
            'Right: 1 yes, 3 no (4 items) → Gini 0.375',
            'Weighted = 0.6 × 0.278 + 0.4 × 0.375 ≈ 0.317',
          ],
        },
      },
      {
        solve: {
          title: 'Score a different split',
          prompt: 'A node has 6 yes and 4 no, Gini 0.48. A split gives left: 4 yes, 0 no (4 items) and right: 2 yes, 4 no (6 items). What is the weighted Gini after the split? Give it to three decimals.',
          answer: 0.267,
          tolerance: 0.004,
          hints: [
            'Left is pure: Gini 0. Right: share yes = 2/6, share no = 4/6, so Gini = 1 − (1/3)² − (2/3)².',
            'Right Gini = 1 − 1/9 − 4/9 = 4/9 ≈ 0.444. Weight: 0.4 × 0 + 0.6 × 0.444.',
          ],
          solution: 'Left is pure, so its Gini is 0. Right: 1 − (2/6)² − (4/6)² = 1 − 1/9 − 4/9 = 0.444. Weighted: 0.4 × 0 + 0.6 × 0.444 = 0.267. That is lower than 0.317, so this split is better.',
          after: 'The tree would take this split. It repeats the search on each side until the groups are pure or too small.',
        },
      },
      { say: 'Left alone, a tree keeps splitting until every leaf is pure. That memorizes the training data. A deep tree is a classic overfitter.' },
      { say: 'The cure is many trees. Train a hundred, each on a random sample of the rows, each split seeing a random pick of features. Then let them vote.' },
      {
        say: 'Each tree is noisy in its own way. Their errors point in different directions, so the vote cancels much of the noise. That is a random forest.',
        board: {
          title: 'Random forest',
          lines: [
            'Each tree sees a random sample of the rows',
            'Each split considers a random subset of the features',
            'The forest predicts by majority vote',
            'Usually more accurate; harder to read than one tree',
          ],
        },
      },
      {
        check: {
          ask: 'In a forest of 100 trees, 62 vote "will repay" and 38 vote "will default". What does the forest predict?',
          replies: ['Default, to be careful', 'Will repay, the majority', 'It cannot decide below 80 votes'],
          right: 1,
          why: 'A random forest takes the majority vote: 62 against 38. The vote share can also be read as a rough confidence, but a lopsided vote is not a guarantee.',
        },
      },
      {
        say: 'Here it is in scikit-learn. Notice it is the same fit, predict and score rhythm as every other model in the library.',
        board: {
          title: 'A forest in code',
          code: 'from sklearn.ensemble import (\n    RandomForestClassifier)\n\nforest = RandomForestClassifier(\n    n_estimators=100, random_state=0)\nforest.fit(X_train, y_train)\nprint(forest.score(X_test, y_test))\nprint(forest.feature_importances_)',
        },
      },
      {
        lab: {
          title: 'Sorting cards with no labels',
          at: 0,
          intro: 'Come to the demonstration table. Tavita has dealt twelve unlabeled cards of plants, each with two numbers: height and leaf width. No names.',
          steps: [
            {
              do: 'Plot the cards on the board',
              see: 'The twelve points land as three loose clumps: five short, narrow plants; four tall, narrow ones; three of middling height with broad leaves.',
            },
            {
              do: 'Run k-means with 3 groups',
              see: 'Three centers are dropped. Each card joins its nearest center, centers move to the middle of their cards, and it repeats. After a few rounds nothing moves. Three colored groups.',
            },
            {
              do: 'Run it again with 2 groups',
              see: 'This time two of the clumps are merged into one big group. The computer happily gives an answer for any number you ask.',
            },
            {
              do: 'Judge the result',
              ask: 'There were no labels. How do you decide if three groups is right?',
              replies: ['The computer says which is correct', 'Check if the groups are tight and separate, and whether they make sense to a person', 'Count the cards in each group'],
              right: 1,
              why: 'Nothing checks the answer for you. You judge cohesion and separation, try several k, and ask whether the groups mean something to someone who knows the plants.',
            },
          ],
          record: 'In your own words: what is the difference between supervised learning and clustering?',
          after: 'Clustering proposes. A person decides whether the groups are real.',
        },
      },
      {
        say: 'K-means in plain steps: pick k centers, give each point its nearest center, move each center to its points’ average. Repeat until nothing changes.',
        board: {
          title: 'One round of k-means',
          lines: [
            'Points on a line: 1, 2, 3, 10, 11',
            'Start with centers at 1 and 10',
            'Assign: 1, 2, 3 → center 1 · 10, 11 → center 2',
            'Move: (1 + 2 + 3) / 3 = 2 · (10 + 11) / 2 = 10.5',
          ],
        },
      },
      {
        check: {
          ask: 'Points 4, 6, 20, 24. Centers start at 4 and 24. After assigning, what are the two new centers?',
          replies: ['5 and 22', '4 and 24', '10 and 14', '6 and 22'],
          right: 0,
          why: '4 and 6 are nearer to 4, and 20 and 24 are nearer to 24. Averages: (4 + 6) / 2 = 5 and (20 + 24) / 2 = 22.',
        },
      },
      { say: 'Now write one round of it yourself. The library’s KMeans does exactly this, with more dimensions and a smarter start.' },
      {
        code: {
          title: 'One round of k-means',
          kind: 'js',
          prompt: 'Write `kmeansStep(points, centers)` for points on a line. Both are arrays of numbers. First give EVERY point to its nearest center, using the centers as they were passed in. Only then move each center to the average of its points, and return the new centers as an array, in the same order. A center that got no points stays where it is.\n\nOn a line, the distance from point `p` to center `c` is `Math.abs(p - c)`. The code below runs ten rounds from a bad start, centers 1 and 2. When your step is right it settles and prints `2 10.5`.',
          starter: 'function kmeansStep(points, centers) {\n  // 1. give each point to its nearest center\n  // 2. move each center to the average of its points\n  return centers.slice(); // a copy of the centers, unmoved: replace this\n}\n\nconst points = [1, 2, 3, 10, 11];\nlet centers = [1, 2];\nfor (let round = 0; round < 10; round++) {\n  centers = kmeansStep(points, centers);\n}\nconsole.log(centers.join(\' \'));\n',
          tests: [
            { name: 'settles at 2 and 10.5 from a bad start', logs: ['2 10.5'] },
            { name: 'the board’s round: centers 1 and 10 move to 2 and 10.5', run: 'kmeansStep([1, 2, 3, 10, 11], [1, 10])', expect: [2, 10.5] },
            { name: 'three centers: 0, 10, 30 move to 1.5, 8.5, 25', run: 'kmeansStep([1, 2, 8, 9, 25], [0, 10, 30])', expect: [1.5, 8.5, 25] },
            { name: 'every point is assigned before any center moves', run: 'kmeansStep([0, 4, 6], [0, 10])', expect: [2, 6] },
            { name: 'a center with no points stays put', run: 'kmeansStep([1, 2, 3], [2, 100])', expect: [2, 100] },
          ],
          hints: [
            'Keep a running sum and a count for each center: two arrays, sums and counts, with one 0 in each for every center (a loop that pushes 0 into both).',
            'For each point p, find the index `best` of its nearest center: start with best = 0, and for each j, if Math.abs(p - centers[j]) < Math.abs(p - centers[best]), set best = j. Then sums[best] += p; counts[best] += 1;',
            'Last, build the answer: const moved = []; for each j, if counts[j] === 0 push centers[j], else push sums[j] / counts[j]. Then return moved;',
          ],
          solution: 'function kmeansStep(points, centers) {\n  const sums = [];\n  const counts = [];\n  for (let j = 0; j < centers.length; j++) {\n    sums.push(0);\n    counts.push(0);\n  }\n  for (const p of points) {\n    let best = 0;\n    for (let j = 1; j < centers.length; j++) {\n      if (Math.abs(p - centers[j]) < Math.abs(p - centers[best])) best = j;\n    }\n    sums[best] += p;\n    counts[best] += 1;\n  }\n  const moved = [];\n  for (let j = 0; j < centers.length; j++) {\n    if (counts[j] === 0) moved.push(centers[j]);\n    else moved.push(sums[j] / counts[j]);\n  }\n  return moved;\n}\n\nconst points = [1, 2, 3, 10, 11];\nlet centers = [1, 2];\nfor (let round = 0; round < 10; round++) {\n  centers = kmeansStep(points, centers);\n}\nconsole.log(centers.join(\' \'));\n',
          after: 'Assign, move, repeat: from a bad start it found the two clumps in two rounds. Real k-means runs it from several starts and keeps the tightest result.',
        },
      },
      {
        note: {
          prompt: 'Pick tree, forest or clusters and say why: (a) explaining a loan denial, (b) top accuracy on a data table, (c) grouping customers by habit.',
          example: '(a) A tree: the path can be read aloud. (b) A forest: many trees voting beats one. (c) Clusters: no labels exist, so it is unsupervised.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the toolbox of classical machine learning. Deep learning, in AI 301, is what you reach for when the data is images, sound or language.' },
    ],
    recap: [
      'A decision tree asks yes/no questions and picks each split by lowest weighted Gini impurity. It is readable, and easy to overfit.',
      'A random forest trains many trees on random samples and lets them vote, which cancels much of the noise.',
      'K-means groups unlabeled points: assign each to its nearest center, move the centers to the group averages, repeat.',
      'Clustering has no right answer to check. Judge the groups by how tight, separate and meaningful they are.',
    ],
    words: [
      { term: 'decision tree', means: 'a model that asks a chain of yes/no questions about the features to reach a prediction' },
      { term: 'Gini impurity', means: 'a score of how mixed a group is: 0 for pure, higher for a mix' },
      { term: 'random forest', means: 'many decision trees trained on random samples, voting together' },
      { term: 'unsupervised learning', means: 'finding structure in data that has no labels' },
      { term: 'clustering', means: 'grouping similar examples together without labels' },
      { term: 'k-means', means: 'a clustering method that moves k centers to the average of the points nearest them' },
    ],
    homework: {
      deed: 'Train a tree and a forest on a real dataset',
      how: 'In a Python notebook, load scikit-learn’s built-in iris or wine dataset. Split it, train a DecisionTreeClassifier and a RandomForestClassifier, and compare their test scores. Print the forest’s feature importances. Then run KMeans with k=3 and compare its groups to the true labels.',
      link: 'https://scikit-learn.org/stable/modules/ensemble.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ai202-5',
    title: 'Regression in Practice: Baselines, MAE and Residuals',
    minutes: 13,
    goals: [
      'Score a number-predicting model against a plain baseline with MAE, RMSE and R²',
      'Read a residual plot to see what the model is missing',
      'Report a regression result without fooling yourself',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In Foundations you learned how a model learns. Now we use it on messy, realistic cases until you can do it without help.',
        board: {
          title: 'AI 202 · Lesson 5: Regression in practice',
          lines: [
            'Step 1: a baseline, the dumbest honest guess',
            'Step 2: MAE, RMSE and R² on held-out data',
            'Step 3: residuals, what is left over',
            'A model must beat the baseline to earn its keep',
          ],
        },
      },
      { say: 'Our case: predict a house price, in thousands of dollars, from its size and age. A model that predicts a number is doing regression.' },
      { say: 'Before any model, build the baseline. For regression the baseline predicts the average training price for every house. It takes one line.' },
      { say: 'Why bother? If your fancy model barely beats "everything costs the average", you have learned almost nothing, whatever the loss looks like.' },
      {
        say: 'Three scores matter. MAE is the average miss in your own units. RMSE squares first, so big misses count more. R² compares you to the baseline.',
        board: {
          title: 'Three regression scores',
          lines: [
            'MAE = average of |prediction − truth|',
            'RMSE = square root of the average of (error)²',
            'R² = 1 − (your squared error) / (baseline squared error)',
            'R² = 1 perfect · 0 no better than the mean · below 0 worse',
          ],
        },
      },
      { say: 'The baseline in R² uses the average of the test truths. So on test data a bad model can score below zero. That is not a bug. It is honesty.' },
      {
        say: 'Here are four test houses. Truth: 200, 250, 300, 350. The training average was 240, so the baseline predicts 240 for all four.',
        board: {
          title: 'Four test houses, in $1000s',
          lines: [
            'Truth:       200  250  300  350',
            'Baseline:    240  240  240  240',
            'Model:       210  240  320  330',
            'Baseline errors: 40, 10, 60, 110',
            'Model errors: 10, 10, 20, 20 (ignoring sign)',
          ],
        },
      },
      {
        solve: {
          title: 'The baseline’s MAE',
          prompt: 'The four test houses cost 200, 250, 300 and 350 ($1000s). The baseline predicts 240 for each. What is the baseline’s MAE?',
          answer: 55,
          unit: '($1000s)',
          hints: [
            'Take each miss without its sign: 40, 10, 60, 110.',
            'Add them: 220. Divide by 4 houses.',
          ],
          solution: 'Misses are |240 − 200| = 40, |240 − 250| = 10, |240 − 300| = 60, |240 − 350| = 110. Sum 220, divided by 4 is 55. The baseline is off by $55,000 on average.',
          after: 'Hold on to 55. A model has to beat it, and by enough to matter.',
        },
      },
      { say: 'The model’s misses were 10, 10, 20 and 20. Its MAE is 15. Against 55, that is a real gain. Always say both numbers together.' },
      {
        check: {
          ask: 'Model A has MAE 15 and the baseline has MAE 55 on the same test houses. Which sentence is the honest way to report it?',
          replies: [
            'The model is off by $15,000 on average, versus $55,000 for a plain average',
            'The model is 15% accurate',
            'The model has an MAE of 15, which is low',
          ],
          right: 0,
          why: 'Put the error in real units and set it beside the baseline. "15" alone means nothing, and MAE is an average miss, not a percent accurate.',
        },
      },
      { say: 'Now code it. Real work means you can compute these scores without a library, so you know what the library is doing.' },
      {
        code: {
          title: 'Regression scores from two lists',
          kind: 'js',
          prompt: 'Write `regressionScores(truth, pred)` that returns `[mae, rmse, r2]`. MAE is the mean of the absolute errors. RMSE is the square root of the mean of the squared errors. R² is 1 − SSE / SST, where SSE is the sum of the squared errors and SST is the sum of (truth − mean of truth)². If SST is 0, return 0 for R².\n\nOn the four houses the last line prints `MAE 15.00 RMSE 15.81 R2 0.92`.',
          starter: 'function regressionScores(truth, pred) {\n  const n = truth.length;\n  // 1. sum |error| and error² over every pair\n  // 2. the mean of the truths, then SST\n\n  return [0, 0, 0];\n}\n\nconst truth = [200, 250, 300, 350];\nconst pred = [210, 240, 320, 330];\nconst [mae, rmse, r2] = regressionScores(truth, pred);\nconsole.log(`MAE ${mae.toFixed(2)} RMSE ${rmse.toFixed(2)} R2 ${r2.toFixed(2)}`);\n',
          tests: [
            { name: 'prints the scores for the four houses', logs: ['MAE 15.00 RMSE 15.81 R2 0.92'] },
            { name: 'the plain-average baseline: 55, 65.95, −0.39', run: 'regressionScores([200, 250, 300, 350], [240, 240, 240, 240]).map((v) => +v.toFixed(2))', expect: [55, 65.95, -0.39] },
            { name: 'a perfect model: 0, 0, 1', run: 'regressionScores([1, 2, 3], [1, 2, 3])', expect: [0, 0, 1] },
            { name: 'truths all equal: R² is 0, not NaN', run: 'regressionScores([5, 5], [4, 6])[2]', expect: 0 },
          ],
          hints: [
            'Loop over the indexes. For each one, let err = pred[i] - truth[i], then add Math.abs(err) to one sum and err * err to another.',
            'mae = sumAbs / n and rmse = Math.sqrt(sumSq / n). The SSE is the same sum of squares you already have.',
            'Find meanTruth, then sst = the sum of (truth[i] - meanTruth)². Return [mae, rmse, sst === 0 ? 0 : 1 - sumSq / sst].',
          ],
          solution: 'function regressionScores(truth, pred) {\n  const n = truth.length;\n  let sumAbs = 0, sumSq = 0, sumTruth = 0;\n  for (let i = 0; i < n; i++) {\n    const err = pred[i] - truth[i];\n    sumAbs += Math.abs(err);\n    sumSq += err * err;\n    sumTruth += truth[i];\n  }\n  const meanTruth = sumTruth / n;\n  let sst = 0;\n  for (let i = 0; i < n; i++) sst += (truth[i] - meanTruth) ** 2;\n  return [sumAbs / n, Math.sqrt(sumSq / n), sst === 0 ? 0 : 1 - sumSq / sst];\n}\n\nconst truth = [200, 250, 300, 350];\nconst pred = [210, 240, 320, 330];\nconst [mae, rmse, r2] = regressionScores(truth, pred);\nconsole.log(`MAE ${mae.toFixed(2)} RMSE ${rmse.toFixed(2)} R2 ${r2.toFixed(2)}`);\n',
          after: 'That is what scikit-learn’s mean_absolute_error, root mean squared error and r2_score compute. Run them on the same lists and compare.',
        },
      },
      {
        say: 'Scores are one number. A residual is one miss: truth minus prediction. Plot the residuals and you can see what the model is not catching.',
        board: {
          title: 'Reading residuals',
          lines: [
            'Residual = truth − prediction, one per example',
            'Plot residuals against the prediction or a feature',
            'Random cloud around 0: nothing obvious is missing',
            'A curve or a fan: a pattern the model missed',
          ],
        },
      },
      {
        lab: {
          title: 'Reading residuals',
          at: 0,
          intro: 'Come to the demonstration table. A wire is fitted through points, and the screen draws what is left over, the residuals.',
          steps: [
            {
              do: 'Fit a line to points that really lie on a line',
              see: 'The residuals scatter above and below zero in a shapeless cloud. Nothing is left to learn from them.',
            },
            {
              do: 'Fit a straight line to points that curve like a bowl',
              ask: 'The residuals are positive at both ends and negative in the middle, a smile. What does it tell you?',
              replies: ['The data is random', 'A straight line is too simple: the model misses a curve', 'The learning rate is too large'],
              right: 1,
              why: 'A smooth pattern in the residuals means there is structure the model did not capture. Add a squared term or use a more flexible model.',
            },
            {
              do: 'Add one wild point far above the others',
              ask: 'One residual is huge. Which score jumps more, MAE or RMSE?',
              replies: ['MAE, because it adds everything up', 'RMSE, because it squares the big miss', 'Neither moves'],
              right: 1,
              why: 'Squaring makes one large miss count a lot. If RMSE is far above MAE, a few big errors are hiding in the average. Go and look at them.',
            },
            {
              do: 'Check the wild point against the source',
              see: 'It was a typo: a house entered as 3,500 square feet instead of 350. Fix the data, refit, and the whole fit improves.',
            },
          ],
          record: 'In your own words: what are two things you would check when RMSE is much bigger than MAE?',
          after: 'Residuals are how a model shows you its mistakes. Read them before you tune anything.',
        },
      },
      { say: 'Three habits to keep. Split before anything else. Score on test data only at the end. And name the baseline in every report.' },
      {
        check: {
          ask: 'A model scores R² = −0.4 on test data. What does that say?',
          replies: [
            'It is 40% wrong',
            'It predicts worse than always guessing the average of the test truths',
            'The test set is too small to use',
          ],
          right: 1,
          why: 'R² below 0 means its squared error is larger than the plain average’s. It usually points to overfitting or a broken pipeline, so look for a leak or a bad split.',
        },
      },
      {
        note: {
          prompt: 'Write the sentence you would put in a report for a house-price model: its error in dollars, the baseline beside it, and the data it was scored on.',
          example: 'On 200 houses held out from training, the model misses by $15,000 on average, against $55,000 for guessing the average price.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the data itself. Most of a machine learning job is getting the inputs ready. That is where models are quietly ruined.' },
    ],
    recap: [
      'Build a baseline first. For regression it predicts the training average for every example.',
      'MAE is the average miss in real units. RMSE punishes big misses. R² is measured against the plain average and can go below zero.',
      'Plot the residuals. A smooth pattern means the model missed structure. One huge residual means check the data.',
      'Report the error in real units beside the baseline, on data the model never saw.',
    ],
    words: [
      { term: 'baseline', means: 'a simple guess, such as the average, that every real model must beat' },
      { term: 'MAE', means: 'mean absolute error: the average miss, in the units of what you predict' },
      { term: 'RMSE', means: 'root mean squared error: like MAE but large misses count more' },
      { term: 'R²', means: 'how much better than the plain average a model is; 1 is perfect, 0 is no better' },
      { term: 'residual', means: 'truth minus prediction for one example' },
    ],
    homework: {
      deed: 'Beat the average: score a regression model against its baseline',
      how: '1. Open a Google Colab or Python notebook. 2. Load a small table with a number to predict (scikit-learn’s California housing data loads with one line, fetch_california_housing, which downloads it the first time, or use your own spreadsheet of 100 or more rows). 3. Split off 20% as test data first. 4. Score DummyRegressor (it predicts the training mean) and LinearRegression with mean_absolute_error on the test data. 5. Plot the residuals of the model. 6. Write one sentence reporting both MAEs in real units.',
      link: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ai202-6',
    title: 'Getting Features Ready: Scaling, Categories and Gaps',
    minutes: 13,
    goals: [
      'Scale a number with the mean and spread of the training data only',
      'Turn categories into columns and fill missing values without peeking at test data',
      'Spot a feature that gives away the answer',
    ],
    steps: [
      {
        say: 'Models take numbers, and real data is not tidy. Cities are words, incomes have blanks, and scales differ. Today we fix all of it safely.',
        board: {
          title: 'AI 202 · Lesson 6: Getting features ready',
          lines: [
            'Scale numbers so one does not drown the rest',
            'One-hot encode categories into 0/1 columns',
            'Fill missing values from the training data only',
            'Wrap it all in a pipeline',
          ],
        },
      },
      { say: 'Start with scale. Age runs from 20 to 70. Income runs from 20,000 to 200,000. Models that use distances or step sizes will let income dominate.' },
      {
        say: 'Standardizing fixes it. Subtract the training mean, divide by the training standard deviation. Each feature then has mean 0 and spread 1.',
        board: {
          title: 'Standardizing a number',
          lines: [
            'z = (x − mean) / std',
            'Ages in training: 20, 30, 40, 50, 60',
            'mean = 40, std = √200 ≈ 14.14',
            'A new person aged 55: z = (55 − 40) / 14.14 ≈ 1.06',
          ],
        },
      },
      { say: 'Notice where mean and std came from: the training data. A new person is scaled with those numbers, never with ones recomputed from the test data.' },
      {
        solve: {
          title: 'Standardize one value',
          prompt: 'Training ages 20, 30, 40, 50, 60 have mean 40 and standard deviation 14.14. A new customer is 25. What is the standardized age?',
          answer: -1.06,
          tolerance: 0.01,
          hints: [
            'Subtract the training mean first: 25 − 40.',
            '−15 divided by 14.14.',
          ],
          solution: '(25 − 40) / 14.14 = −15 / 14.14 ≈ −1.06. Negative means below the training average, by about one standard deviation.',
          after: 'Good. A z-score says how many spreads from typical a value is.',
        },
      },
      { say: 'Scaling matters little for trees, which only compare a feature with a cut. It matters for linear models, nearest neighbors and distances.' },
      { say: 'Next, categories. A column "city" with Austin, Boston and Chicago is not 1, 2 and 3. A model would think Chicago is three times Austin.' },
      {
        say: 'One-hot encoding makes one 0/1 column per category. Austin becomes [1, 0, 0], Boston [0, 1, 0]. No false ordering, at the cost of more columns.',
        board: {
          title: 'One-hot and missing values',
          lines: [
            'city: Austin, Boston, Chicago → three 0/1 columns',
            'Tell the encoder to ignore a city it never saw in training',
            'Missing income? Fill with the training median',
            'The median shrugs off one billionaire; the mean does not',
          ],
        },
      },
      {
        check: {
          ask: 'A column "size" has the values small, medium and large, and a model must use it. What is the most natural encoding?',
          replies: [
            'One-hot columns, always, for any text column',
            'Numbers 1, 2, 3, because the sizes have a natural order',
            'Drop the column',
          ],
          right: 1,
          why: 'Small, medium and large are ordered, so 1, 2, 3 keeps the real order. Cities have no order, so they need one-hot. Choose by what the column means.',
        },
      },
      { say: 'Missing values need a decision. Dropping rows loses data and can bias what is left. Filling them with a typical value keeps the row.' },
      { say: 'A city that shows up only at test time can crash a careless encoder. Setting handle_unknown to ignore gives it a row of zeros instead.' },
      {
        solve: {
          title: 'Fill a gap',
          prompt: 'Training incomes (in $1000s) are 30, 40, 45, 50 and 200. A new row has no income. What value does median filling put in?',
          answer: 45,
          unit: '($1000s)',
          hints: [
            'Put the incomes in order, then pick the middle one.',
            'Five values, so the median is the third: 45. The mean would be 73.',
          ],
          solution: 'In order: 30, 40, 45, 50, 200. The middle value is 45. The mean is 73, dragged up by the 200, so the median is the safer fill.',
          after: 'Add a flag column "income was missing" too: the gap itself can be a clue.',
        },
      },
      {
        code: {
          title: 'Scale new data with training numbers',
          kind: 'js',
          prompt: 'Write `standardize(train, values)`. Work out the mean and the population standard deviation (divide by n, not n − 1) of `train`. Return each of `values` as (v − mean) / std. If the std is 0, use 1 in its place so nothing divides by zero.\n\nThe last line prints `1.06` for a new age of 55.',
          starter: 'function standardize(train, values) {\n  // mean of train\n  // std of train: square root of the mean of (x - mean)²\n  // return values.map(...)\n  return [];\n}\n\nconst z = standardize([20, 30, 40, 50, 60], [55]);\nconsole.log(z[0].toFixed(2));\n',
          tests: [
            { name: 'prints 1.06 for a new age of 55', logs: ['1.06'] },
            { name: 'uses the training numbers, not the new ones', run: 'standardize([0, 10], [5, 5])', expect: [0, 0] },
            { name: 'a training column that never changes: spread 1, not NaN', run: 'standardize([5, 5], [5, 7])', expect: [0, 2] },
            { name: 'scales several values at once', run: 'standardize([20, 30, 40, 50, 60], [40, 25]).map((v) => +v.toFixed(2))', expect: [0, -1.06] },
          ],
          hints: [
            'const mean = train.reduce((a, b) => a + b, 0) / train.length;',
            'const variance = train.reduce((a, x) => a + (x - mean) ** 2, 0) / train.length; let std = Math.sqrt(variance); if (std === 0) std = 1;',
            'return values.map((v) => (v - mean) / std);',
          ],
          solution: 'function standardize(train, values) {\n  const mean = train.reduce((a, b) => a + b, 0) / train.length;\n  const variance = train.reduce((a, x) => a + (x - mean) ** 2, 0) / train.length;\n  let std = Math.sqrt(variance);\n  if (std === 0) std = 1;\n  return values.map((v) => (v - mean) / std);\n}\n\nconst z = standardize([20, 30, 40, 50, 60], [55]);\nconsole.log(z[0].toFixed(2));\n',
          after: 'That is StandardScaler: fit on the training data, then transform anything. Notice the test numbers never touch the fit.',
        },
      },
      { say: 'Remember how data leaks from unit one? Fitting a scaler on all the data is exactly that leak. A pipeline makes the right way the easy way.' },
      {
        say: 'Doing each step by hand invites mistakes. A pipeline bundles them, so one recipe is fitted on training data and then applied to test data.',
        board: {
          title: 'A pipeline in scikit-learn',
          code: 'prep = ColumnTransformer([\n  ("num", Pipeline([\n    ("fill", SimpleImputer(strategy="median")),\n    ("scale", StandardScaler())]),\n    ["age", "income"]),\n  ("cat", OneHotEncoder(\n    handle_unknown="ignore"), ["city"]),\n])\nmodel = Pipeline([("prep", prep),\n  ("clf", LogisticRegression())])\nmodel.fit(X_train, y_train)',
        },
      },
      {
        check: {
          ask: 'A column "cancellation call made" is in your data for predicting who will cancel. Why is it dangerous?',
          replies: [
            'It has too many categories',
            'It is only known after the customer decides, so it gives away the answer',
            'It needs scaling first',
          ],
          right: 1,
          why: 'That is target leakage: the feature is only available once the outcome is nearly known. Scores look amazing in testing and the model fails when it is used in real life.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you fit the scaler and the imputer on the training data only?',
          look: ['training', 'test', 'leak', 'new data', 'pipeline'],
          model: 'The test data stands in for data the model has not seen. If the scaler or imputer learns from it, information leaks and the score is too optimistic. A pipeline fits on training only and applies the result to test and new data.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: what to do when one class is rare, and how to choose a threshold with real costs instead of guesses.' },
    ],
    recap: [
      'Standardize with the training mean and spread, then reuse those numbers on test and new data.',
      'One-hot encode unordered categories. Ordered ones, like small, medium and large, can be numbers.',
      'Fill gaps with a training median or a flagged placeholder. Do not drop rows without looking at which ones.',
      'A pipeline does it all safely. Watch for features that give away the answer.',
    ],
    words: [
      { term: 'standardize', means: 'subtract the mean and divide by the spread, so a feature has mean 0 and spread 1' },
      { term: 'one-hot encoding', means: 'turning a category into one 0/1 column per value' },
      { term: 'imputation', means: 'filling a missing value with a sensible stand-in, such as the median' },
      { term: 'pipeline', means: 'a chain of preparation steps and a model, fitted and applied as one' },
      { term: 'target leakage', means: 'a feature that is only known because the outcome has happened' },
    ],
    homework: {
      deed: 'Clean one table the safe way, with a pipeline',
      how: '1. Pick a table with at least one text column and one column with gaps (a free dataset from the UCI repository, or the Titanic data in seaborn or Kaggle). 2. List its columns and mark each as number, unordered category, ordered category or maybe-leak. 3. Split into train and test first. 4. Build a ColumnTransformer with a median imputer and scaler for numbers and a one-hot encoder for categories. 5. Fit it inside a Pipeline with a simple model and score it on the test data. 6. Save your column list as a short text file.',
      link: 'https://scikit-learn.org/stable/modules/compose.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ai202-7',
    title: 'Rare Events: Base Rates, Costs and the Right Threshold',
    minutes: 13,
    goals: [
      'Explain why precision collapses when the thing you look for is rare',
      'Put a price on each kind of mistake and pick a threshold by total cost',
      'Split and score a lopsided dataset without fooling yourself',
    ],
    steps: [
      {
        say: 'Fraud, disease, cancellations, defects: the things worth catching are rare. Rare changes the arithmetic in ways that surprise even careful people.',
        board: {
          title: 'AI 202 · Lesson 7: Rare events',
          lines: [
            'Base rate: how common the thing really is',
            'A good test can still be wrong most of the time it says yes',
            'Price the mistakes, then choose the threshold',
            'Keep the rare class in every split',
          ],
        },
      },
      { say: 'A fraud model: out of 10,000 transactions, 100 are fraud. That is a base rate of 1 percent. Everything else follows from that one number.' },
      {
        say: 'Suppose the model catches 90 percent of fraud, and wrongly flags 5 percent of honest transactions. Sounds excellent. Count what it actually flags.',
        board: {
          title: '10,000 transactions, 1% fraud',
          lines: [
            'Fraud: 100 · it catches 90 percent: 90 flagged',
            'Honest: 9,900 · it wrongly flags 5 percent: 495',
            'Flagged in all: 90 + 495 = 585',
            'Really fraud: 90 of 585',
          ],
        },
      },
      {
        solve: {
          title: 'Precision at a low base rate',
          prompt: 'Of 585 flagged transactions, 90 are really fraud. What is the precision, as a decimal?',
          answer: 0.15,
          tolerance: 0.005,
          hints: [
            'Precision = flagged and really fraud, divided by everything flagged.',
            '90 / 585.',
          ],
          solution: '90 / 585 ≈ 0.154. About 15 of every 100 alarms are real. A model that is "95 percent right" on honest cases still buries the analysts in false alarms.',
          after: 'This is the base rate effect. It is why a positive medical screening result is usually followed by a second test.',
        },
      },
      { say: 'The same arithmetic sits behind a positive screening test for a rare disease. Most positives are false alarms until a second test confirms them.' },
      { say: 'So accuracy and even the error rate on honest cases hide the problem. Precision and recall, at a stated base rate, tell the truth.' },
      {
        check: {
          ask: 'The same model is used on a group where fraud is 10% instead of 1%. What happens to its precision?',
          replies: ['It stays the same', 'It rises, since real fraud makes up more of what it flags', 'It falls to zero'],
          right: 1,
          why: 'The model’s catch rate and false-alarm rate are the same, but fraud is now ten times more common among the cases, so more alarms are real. Always ask what base rate a score was measured at.',
        },
      },
      { say: 'Now the decision. Every mistake costs something. A false alarm costs an analyst five dollars of review. A missed fraud costs two hundred dollars.' },
      {
        say: 'Total cost = false alarms × their price + misses × theirs. Try the threshold that flags more, then the one that flags less. Pick the cheaper one.',
        board: {
          title: 'Choosing by cost',
          lines: [
            'False alarm = $5 · Miss = $200',
            'Threshold A: 20 false alarms, 4 misses = 100 + 800',
            'Threshold B: 60 false alarms, 2 misses = 300 + 400',
            'Cheaper: B, though A has fewer false alarms',
          ],
        },
      },
      {
        solve: {
          title: 'The cheapest threshold',
          prompt: 'Threshold C gives 100 false alarms and 1 miss. A false alarm costs $5 and a miss costs $200. What is the total cost, in dollars?',
          answer: 700,
          unit: 'dollars',
          hints: [
            'False alarms: 100 × $5.',
            '$500 plus one miss at $200.',
          ],
          solution: '100 × $5 = $500 and 1 × $200 = $200, for $700. Threshold B cost $700 too, so a team might prefer B’s fewer reviews or C’s fewer missed frauds. Make the call knowingly.',
          after: 'The model gave scores. The costs, which only the business knows, chose the threshold.',
        },
      },
      { say: 'Those prices are not the model’s to know. Ask the people who run the process what an hour of review and a missed case really cost.' },
      {
        code: {
          title: 'Pick the threshold with the lowest cost',
          kind: 'js',
          prompt: 'Write `bestThreshold(scores, truth, costFP, costFN)`. Each score is 0 to 1 and each truth is 1 (fraud) or 0. A threshold t flags every case whose score is at least t. Try each distinct score as t. For each, add up costFP × (false alarms) + costFN × (misses). Return the t with the lowest cost.\n\nThe last line prints `0.4` for the sample, where a miss costs five times a false alarm.',
          starter: 'function bestThreshold(scores, truth, costFP, costFN) {\n  let best = null;\n  let bestCost = Infinity;\n  for (const t of scores) {\n    // count false alarms and misses when flagging score >= t\n    // cost = costFP * fp + costFN * fn\n    // keep t if the cost is lower than bestCost\n  }\n  return best;\n}\n\nconst scores = [0.9, 0.8, 0.7, 0.4, 0.3, 0.1];\nconst truth  = [1, 1, 0, 1, 0, 0];\nconsole.log(bestThreshold(scores, truth, 1, 5));\n',
          tests: [
            { name: 'prints 0.4 when misses cost five times a false alarm', logs: ['0.4'] },
            { name: 'when false alarms cost five times a miss, it flags only the top two', run: 'bestThreshold([0.9, 0.8, 0.7, 0.4, 0.3, 0.1], [1, 1, 0, 1, 0, 0], 5, 1)', expect: 0.8 },
            { name: 'works on a different list', run: 'bestThreshold([0.95, 0.6, 0.5, 0.2], [1, 0, 1, 0], 1, 10)', expect: 0.5 },
          ],
          hints: [
            'For each t, loop over the cases: if scores[i] >= t it is flagged. Flagged and truth 0 is a false alarm. Not flagged and truth 1 is a miss.',
            'let fp = 0, fn = 0; then add to them inside a loop over i; cost = costFP * fp + costFN * fn;',
            'if (cost < bestCost) { bestCost = cost; best = t; }',
          ],
          solution: 'function bestThreshold(scores, truth, costFP, costFN) {\n  let best = null;\n  let bestCost = Infinity;\n  for (const t of scores) {\n    let fp = 0, fn = 0;\n    for (let i = 0; i < scores.length; i++) {\n      const flagged = scores[i] >= t;\n      if (flagged && truth[i] === 0) fp++;\n      if (!flagged && truth[i] === 1) fn++;\n    }\n    const cost = costFP * fp + costFN * fn;\n    if (cost < bestCost) {\n      bestCost = cost;\n      best = t;\n    }\n  }\n  return best;\n}\n\nconst scores = [0.9, 0.8, 0.7, 0.4, 0.3, 0.1];\nconst truth  = [1, 1, 0, 1, 0, 0];\nconsole.log(bestThreshold(scores, truth, 1, 5));\n',
          after: 'Change the two costs and watch the best threshold move. The model stays the same: the decision is what changed.',
        },
      },
      { say: 'In a notebook you would draw cost against threshold as a curve. It often has a wide, flat bottom, so a threshold anywhere along it will do.' },
      {
        say: 'One more habit: split with stratification, so train and test keep the same share of the rare class. A test set with 2 fraud cases tells you little.',
        board: {
          title: 'Splitting a lopsided dataset',
          code: 'X_train, X_test, y_train, y_test = (\n    train_test_split(X, y,\n                     test_size=0.2,\n                     stratify=y,\n                     random_state=0))\n\n# weigh the rare class more in training\nclf = LogisticRegression(\n    class_weight="balanced")',
        },
      },
      { say: 'Stratify keeps the mix. class_weight tells the model that missing a rare case matters more. Neither replaces choosing a threshold by cost.' },
      {
        check: {
          ask: 'Your data has 1,000 rows and only 20 positives. You randomly set aside 10% as test data. What is the risk?',
          replies: [
            'The test set may hold only a few positives, so recall is very noisy',
            'The model will be too accurate',
            'Nothing; random splits always keep the same share',
          ],
          right: 0,
          why: 'A 100-row test set expects only 2 positives, and could hold 0 or 5. Use stratify=y, and with so few positives prefer cross-validation to a single small test set.',
        },
      },
      {
        note: {
          prompt: 'Think of a rare thing you might want to catch in real life. Write what a false alarm costs, what a miss costs, and which you would avoid.',
          example: 'Flagging late bills: a false alarm costs me a minute to check, a miss costs a $30 late fee, so I would flag generously.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: comparing models fairly, so you pick the better one for the right reason and not by luck.' },
    ],
    recap: [
      'When the thing you look for is rare, even a good model’s alarms are mostly false. Always state the base rate behind a score.',
      'Price a false alarm and a miss, then choose the threshold with the lowest total cost.',
      'Stratify your splits, and use class_weight or resampling, but still pick the threshold by cost.',
      'With very few rare cases, trust cross-validation over one tiny test set.',
    ],
    words: [
      { term: 'base rate', means: 'how common the thing you look for is in the real world' },
      { term: 'stratified split', means: 'a split that keeps the same share of each class in both parts' },
      { term: 'class weight', means: 'a setting that makes mistakes on the rare class count more in training' },
      { term: 'false alarm', means: 'a case flagged as positive that is really negative' },
      { term: 'miss', means: 'a real positive that the model failed to flag' },
    ],
    homework: {
      deed: 'Put prices on mistakes and choose a threshold',
      how: '1. In a notebook, load a lopsided dataset (the public credit-card fraud table on Kaggle, where about 0.2% of rows are fraud, a UCI defect dataset, or scikit-learn’s breast cancer data treated only as practice data, not medical advice). 2. Split with stratify=y. 3. Fit LogisticRegression and get predict_proba on the test set. 4. Invent plausible prices for a false alarm and a miss and write them down. 5. For thresholds from 0.05 to 0.95, compute the total cost and plot it. 6. Write two sentences: the best threshold and what would change it.',
      link: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ai202-8',
    title: 'Fair Comparisons: Folds, Tuning and Ties',
    minutes: 13,
    goals: [
      'Compare two models on the same folds and tell a real gain from noise',
      'Tune settings with a grid search without spending the test set',
      'Choose the simpler model when two are tied',
    ],
    steps: [
      {
        say: 'You will soon hold several models in your hands. The skill is picking the best one for a good reason. Most teams get this wrong in the same few ways.',
        board: {
          title: 'AI 202 · Lesson 8: Fair comparisons',
          lines: [
            'Start with a dummy model: the floor',
            'Cross-validate every candidate on the same folds',
            'Look at the spread, not only the average',
            'Tune on training folds, test once at the end',
          ],
        },
      },
      { say: 'First the floor. DummyClassifier always predicts the most common class. If your tuned model barely beats it, stop and rethink the data.' },
      { say: 'Fix random_state on every split and every model, so a colleague can rerun your notebook and get the same numbers you did.' },
      { say: 'Now compare candidates. One train and test split is a single roll of the dice. Cross-validation rolls it five times and gives you five scores.' },
      {
        say: 'Compare candidates on identical folds. Report the mean and how far the scores wander. A one-point gain with a three-point wobble is not a gain.',
        board: {
          title: 'Five folds, two models',
          lines: [
            'A: 0.80  0.84  0.82  0.78  0.81 → mean 0.81',
            'B: 0.83  0.79  0.84  0.77  0.82 → mean 0.81',
            'Spread (best − worst): A 0.06 · B 0.07',
            'Same average: a tie. Prefer the simpler or steadier one.',
          ],
        },
      },
      {
        solve: {
          title: 'The mean of a model’s folds',
          prompt: 'A third model scores 0.70, 0.74, 0.72, 0.68 and 0.71 on five folds. What is its mean score?',
          answer: 0.71,
          tolerance: 0.005,
          hints: [
            'Add the five scores.',
            'The sum is 3.55. Divide by 5.',
          ],
          solution: '0.70 + 0.74 + 0.72 + 0.68 + 0.71 = 3.55, and 3.55 / 5 = 0.71. Models A and B at 0.81 are clearly ahead of it, by far more than their wobble.',
          after: 'Ten points of gap with a six-point spread: a real difference. One point would not be.',
        },
      },
      {
        check: {
          ask: 'Model X has mean 0.82 and folds from 0.70 to 0.94. Model Y has mean 0.81 and folds from 0.80 to 0.82. Which is the safer pick?',
          replies: [
            'X, because its mean is higher',
            'Y, because it is steady and only a hair lower',
            'Neither can be compared',
          ],
          right: 1,
          why: 'A one-point gap is smaller than X’s wobble, so it is probably noise. Y behaves the same on every fold, so it is the safer bet.',
        },
      },
      { say: 'Next, tuning. Every model has settings you choose, like the depth of a tree. A grid search tries every combination and cross-validates each.' },
      {
        say: 'Count the work before you start. Four depths times three leaf sizes is twelve combinations. With five folds each, that is sixty fits.',
        board: {
          title: 'A grid search',
          code: 'grid = {"max_depth": [2, 4, 8, None],\n        "min_samples_leaf": [1, 5, 20]}\nsearch = GridSearchCV(\n    DecisionTreeClassifier(random_state=0),\n    grid, cv=5, scoring="f1")\nsearch.fit(X_train, y_train)\nprint(search.best_params_)\nprint(search.best_score_)',
        },
      },
      {
        solve: {
          title: 'Count the fits',
          prompt: 'A grid has 5 values of one setting and 4 of another. You use 5-fold cross-validation. How many model fits does the search run? Do not count the final refit.',
          answer: 100,
          hints: [
            'How many combinations of settings are there?',
            '5 × 4 = 20 combinations, and each is fitted once per fold.',
          ],
          solution: '5 × 4 = 20 combinations. Each is fitted on 5 folds, so 20 × 5 = 100 fits. Big grids add up fast: add a third setting and it grows by multiplication.',
          after: 'Keep grids small, or use RandomizedSearchCV when they get large.',
        },
      },
      { say: 'The grid searched only the training data, folds inside it. That keeps the test set clean. Look at the test set once, at the very end, for the winner.' },
      {
        code: {
          title: 'Pick the winner, with ties handled',
          kind: 'js',
          prompt: 'Write `pickBest(results)`. `results` maps a model name to an array of fold scores. Compare the mean of each, rounded to 3 decimals (Math.round(mean * 1000) / 1000). The highest mean wins. If two means tie, the smaller spread (best fold minus worst fold) wins. Return the winning name.\n\nThe last line prints `a`, because A and B tie at 0.81 and A is steadier.',
          starter: 'function pickBest(results) {\n  let bestName = null;\n  let bestMean = -Infinity;\n  let bestSpread = Infinity;\n  for (const name of Object.keys(results)) {\n    const scores = results[name];\n    // mean rounded to 3 decimals, spread = max - min\n    // better if the mean is higher, or tied with a smaller spread\n  }\n  return bestName;\n}\n\nconst results = {\n  a: [0.80, 0.84, 0.82, 0.78, 0.81],\n  b: [0.83, 0.79, 0.84, 0.77, 0.82],\n};\nconsole.log(pickBest(results));\n',
          tests: [
            { name: 'prints a, the steadier of two tied models', logs: ['a'] },
            { name: 'a higher mean beats a lower one', run: 'pickBest({ dummy: [0.5, 0.5], tree: [0.9, 0.7] })', expect: 'tree' },
            { name: 'a clearly higher mean wins even if it wobbles more', run: 'pickBest({ x: [0.7, 0.7, 0.7], y: [0.75, 0.6, 0.8] })', expect: 'y' },
            { name: 'order of the names does not matter', run: 'pickBest({ b: [0.83, 0.79, 0.84, 0.77, 0.82], a: [0.80, 0.84, 0.82, 0.78, 0.81] })', expect: 'a' },
          ],
          hints: [
            'const mean = Math.round((scores.reduce((s, v) => s + v, 0) / scores.length) * 1000) / 1000; const spread = Math.max(...scores) - Math.min(...scores);',
            'A candidate is better when mean > bestMean, or when mean === bestMean and spread < bestSpread.',
            'When it is better, copy the three values into bestName, bestMean and bestSpread.',
          ],
          solution: 'function pickBest(results) {\n  let bestName = null;\n  let bestMean = -Infinity;\n  let bestSpread = Infinity;\n  for (const name of Object.keys(results)) {\n    const scores = results[name];\n    const mean = Math.round((scores.reduce((s, v) => s + v, 0) / scores.length) * 1000) / 1000;\n    const spread = Math.max(...scores) - Math.min(...scores);\n    if (mean > bestMean || (mean === bestMean && spread < bestSpread)) {\n      bestName = name;\n      bestMean = mean;\n      bestSpread = spread;\n    }\n  }\n  return bestName;\n}\n\nconst results = {\n  a: [0.80, 0.84, 0.82, 0.78, 0.81],\n  b: [0.83, 0.79, 0.84, 0.77, 0.82],\n};\nconsole.log(pickBest(results));\n',
          after: 'A rule written down before you look is a guard against talking yourself into the model you like.',
        },
      },
      { say: 'Cost counts too. A model ten times slower, or one nobody can explain, has to earn its place with a clear gain, not a hair.' },
      { say: 'Two traps to avoid. Tuning on the test set uses it up. And trying fifty models and reporting the best score reports luck as skill.' },
      {
        check: {
          ask: 'You tried 40 model settings and report the best one’s score on the test set. What is wrong?',
          replies: [
            'Nothing; the test set is for exactly this',
            'The winner was chosen by looking at the test set, so its score is too optimistic',
            'Forty is too few to be fair',
          ],
          right: 1,
          why: 'With enough tries, one setting will look good on any single set by luck. Choose by cross-validation on training data, then score the single winner on the test set once.',
        },
      },
      {
        say: 'Write the report as you go. A comparison nobody can read back later is only a hunch with numbers on it.',
        board: {
          title: 'What the report says',
          lines: [
            'The dummy baseline and its score',
            'Each candidate: mean and spread over the folds',
            'The rule used to choose, written before looking',
            'The winner’s one score on the test set',
            'What the numbers cannot tell you',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you decide between two models whose cross-validation averages are almost the same?',
          look: ['spread', 'simpler', 'folds', 'noise', 'test set'],
          model: 'I would compare their scores fold by fold and look at the spread. If the difference is smaller than the wobble it is noise, so I would pick the simpler or steadier model, and only then score that one on the test set.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That finishes Practice. Next unit is On the Job: how people paid to do this work scope it, explain it and keep it honest after launch.' },
    ],
    recap: [
      'Always score a dummy baseline. Then cross-validate every candidate on the same folds.',
      'Read the spread as well as the mean: a difference smaller than the wobble is noise.',
      'A grid search multiplies: combinations times folds. Tune on training folds and test once at the end.',
      'When models tie, choose the simpler or steadier one. Write the rule down before you look.',
    ],
    words: [
      { term: 'dummy model', means: 'a trivial model, such as always guessing the most common class, used as a floor' },
      { term: 'fold', means: 'one of the parts a dataset is cut into for cross-validation' },
      { term: 'grid search', means: 'trying every combination of chosen settings and scoring each by cross-validation' },
      { term: 'hyperparameter', means: 'a setting you choose before training, such as a tree’s depth' },
      { term: 'spread', means: 'how far scores wander across folds' },
    ],
    homework: {
      deed: 'Compare three models fairly and write down the winner',
      how: '1. In a notebook, load any labeled table and split off 20% as test data. 2. Run cross_val_score (5 folds) for DummyClassifier, LogisticRegression and a DecisionTreeClassifier. 3. Write each mean and its spread in a table. 4. Run a small GridSearchCV on the tree only (about 6 combinations). 5. Choose a winner by the rule from class and score only that model on the test set. 6. Write a three-sentence note: who won, by how much, and whether the gap is bigger than the spread.',
      link: 'https://scikit-learn.org/stable/modules/grid_search.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ai202-9',
    title: 'A Manager Asks: Scoping a Prediction Request',
    minutes: 13,
    goals: [
      'Turn a vague request into a decision, a label, a baseline and a measure of value',
      'Work out, in dollars, how good a model must be to be worth using',
      'Write the short reply that scopes the work before any code',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Here is how this work arrives in real life. Not as a clean dataset, but as a message from a manager.',
        board: {
          title: 'AI 202 · Lesson 9: Scoping the request',
          lines: [
            '"Can you predict who will cancel?"',
            'Ask: what decision will this drive?',
            'Define the label, the timing and the baseline',
            'Put a price on being right and on being wrong',
          ],
        },
      },
      { say: 'The case: you are an analyst at a subscription company. Your manager writes, "Can you build something to predict who will cancel?"' },
      { say: 'A beginner opens a notebook. A professional asks the first question: if I give you that list, what will you do with it?' },
      { say: 'Maybe the answer is "send a discount to the people most likely to leave". Now you know the action, its price, and what a good list is worth.' },
      {
        say: 'Next, define the label exactly. "Cancel" is vague. Cancel within 30 days of when? Using only what we knew on that day.',
        board: {
          title: 'Define the prediction',
          lines: [
            'Snapshot date: the day we would run the model',
            'Label: cancelled within 30 days after the snapshot',
            'Features: only what was known on the snapshot date',
            'Not allowed: anything recorded after it',
          ],
        },
      },
      { say: 'That last line stops leaks. If a column such as "called to cancel" is logged after the snapshot, the model could not have known it in real use.' },
      {
        check: {
          ask: 'To predict cancellations in the next 30 days, which feature is safe to use on a snapshot date of June 1?',
          replies: [
            'The number of logins in May',
            'Whether the account was closed on June 12',
            'A "cancellation survey completed" flag',
          ],
          right: 0,
          why: 'Logins in May were known on June 1. The June 12 closure and the exit survey both happen after the snapshot, so using them would leak the answer.',
        },
      },
      { say: 'Before any model, a baseline. Ask what the team does today, or write a rule: no login in 14 days. If the model cannot beat the rule, the rule ships.' },
      {
        say: 'Think of it as a ladder. Climb to the next rung only when the one below leaves money on the table.',
        board: {
          title: 'The baseline ladder',
          lines: [
            'Rung 1: how people decide today',
            'Rung 2: one clear rule, such as no login in 14 days',
            'Rung 3: a simple model, such as logistic regression',
            'Rung 4: a bigger model, only if it earns its place',
          ],
        },
      },
      { say: 'Also ask whether machine learning is needed at all. If one clear rule catches most cases, a short query and a spreadsheet may be the better tool.' },
      {
        say: 'Now the money. A model is worth its price only if the flagged list pays for the offers. Write the numbers down with your manager.',
        board: {
          title: 'What a flagged customer is worth',
          lines: [
            'Offer cost: $5 per customer flagged',
            'An offer saves 25% of the people who would leave',
            'A saved customer is worth $60',
            'Per flagged customer: precision × 0.25 × $60 − $5',
          ],
        },
      },
      {
        solve: {
          title: 'Net value of a campaign',
          prompt: 'You flag 200 customers. 30% of them would really have left. An offer saves 25% of those leavers, each worth $60. Each offer costs $5. What is the net result in dollars?',
          answer: -100,
          unit: 'dollars',
          hints: [
            'Leavers among the flagged: 200 × 0.30 = 60. Saved: 25% of 60.',
            '15 saved × $60 = $900. Offers cost 200 × $5 = $1,000.',
          ],
          solution: '60 leavers among the flagged, 15 saved, worth 15 × $60 = $900. The 200 offers cost $1,000. Net: 900 − 1,000 = −$100. At 30 percent precision this campaign loses money.',
          after: 'A model that looks decent can still lose money. That is why the price comes first.',
        },
      },
      {
        solve: {
          title: 'How precise must it be?',
          prompt: 'With the same prices ($5 an offer, 25% saved, $60 a saved customer), at what precision does a flagged customer break even? Give a decimal.',
          answer: 0.33,
          tolerance: 0.005,
          hints: [
            'Break even means precision × 0.25 × 60 − 5 = 0.',
            '0.25 × 60 = 15, so precision × 15 = 5.',
          ],
          solution: 'Precision × 15 = 5, so precision = 5 / 15 ≈ 0.33. Flag only customers the model is at least about one-third sure of, or the campaign loses money.',
          after: 'Now you know the bar before you build anything: roughly one in three flags must be right.',
        },
      },
      { say: 'The tools here are small: SQL or a spreadsheet to count the base rate, a data dictionary for what each column means, and a one-page brief.' },
      {
        check: {
          ask: 'Your churn model flags customers at 25% precision, and the break-even is 33%. What should you tell your manager?',
          replies: [
            'It is nearly good enough; ship it',
            'It would lose money at these prices; we need better precision or a cheaper offer',
            'The prices must be wrong',
          ],
          right: 1,
          why: 'Honest scoping includes saying no, or "not yet", with options. Flagging only the top scores raises precision, and a cheaper offer lowers the bar.',
        },
      },
      {
        code: {
          title: 'Write the scoping reply',
          kind: 'write',
          prompt: 'Your manager asks, "Can you predict who will cancel?" Reply in four to eight sentences. Ask what decision the prediction will drive, define a cancel (within 30 days of the snapshot), name a baseline rule, and say you will judge success in dollars.',
          starter: 'I will build an AI model that predicts churn with high accuracy.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Asks about the decision', uses: 'decision' },
            { name: 'Defines a cancel as within 30 days', uses: '30 days|thirty days', flags: 'i' },
            { name: 'Names a baseline', uses: 'baseline' },
            { name: 'Judges success in dollars', uses: '\\$|dollar', flags: 'i' },
          ],
          hints: [
            'Open with the question: what decision will the prediction drive, for example an offer to those likely to cancel?',
            'Then the definition: a cancel means ending the subscription within 30 days after the snapshot date.',
            'Close with the baseline (a simple rule like "no login in 14 days") and how you will judge success: dollars saved minus the cost of the offers.',
          ],
          solution: 'Happy to help. First, what decision will the prediction drive, for example an offer to the people most likely to cancel? I would define a cancel as ending the subscription within 30 days after the snapshot date. As a baseline I will try a simple rule, such as no login in 14 days, because the model has to beat it. I will judge success in dollars: the value of customers saved minus the cost of the offers sent. Can we agree on the offer cost and what a saved customer is worth?',
          review: 'A good reply asks about the decision before promising a model, defines the label with a time window, names a baseline, and measures success in money, not accuracy.',
          after: 'That is a real analyst’s email. Notice it promised nothing except a plan.',
        },
      },
      {
        note: {
          prompt: 'Pick a prediction a real group might want (late delivery, no-show). Write its decision, its label with a time window, and one leaking feature.',
          example: 'No-shows: the decision is who gets a reminder call. Label: no-show at the appointment. A leaking feature: "cancelled by phone that morning".',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you have built the model. The hard part now is telling people what it can and cannot do, in words they can act on.' },
    ],
    recap: [
      'Start with the decision the prediction will drive, not the algorithm.',
      'Define the label with a time window and use only what was known on the snapshot date.',
      'Always have a baseline, a simple rule or the current process. The model has to beat it.',
      'Price the campaign first: break-even precision tells you the bar before you build.',
    ],
    words: [
      { term: 'snapshot date', means: 'the day the model would be run; only facts known by then may be used' },
      { term: 'label', means: 'the answer you want the model to predict, defined exactly' },
      { term: 'data dictionary', means: 'a document that says what every column means and where it came from' },
      { term: 'break-even', means: 'the point where what a campaign earns equals what it costs' },
      { term: 'one-page brief', means: 'a short note that states the decision, label, baseline and measure of success' },
    ],
    homework: {
      deed: 'Write a one-page brief for a prediction you could really make',
      how: '1. Pick a prediction from your own life or a club or job you know (late assignments, missed workouts, unpaid shared bills, no-shows at a meeting). 2. On one page write: the decision it would drive; the label, with a time window; the snapshot date; five features that would be known by then and one that would leak; the baseline rule you would try first. 3. Add the prices: what acting on a wrong flag costs and what a right one saves, and compute the break-even precision. 4. Save it as a PDF or document you can show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ai202-10',
    title: 'Telling the Result: Summaries, Model Cards and Handoffs',
    minutes: 13,
    goals: [
      'Report a model result in the manager’s units, beside its baseline',
      'Write the sections of a model card',
      'Hand a model to another person so they can rerun and trust it',
    ],
    steps: [
      {
        say: 'You built the churn model. A result nobody understands is a result nobody uses. Today is about the sentences and the folder you leave behind.',
        board: {
          title: 'AI 202 · Lesson 10: Telling the result',
          lines: [
            'Lead with the answer, in the reader’s units',
            'Put the baseline beside it',
            'Say what it cannot do',
            'Leave a folder someone else can rerun',
          ],
        },
      },
      { say: 'Say the test showed an F1 of 0.30. A manager hears a number with no meaning. Translate it: customers, dollars and a comparison.' },
      {
        say: 'The facts: 10,000 customers last month, 500 of whom left. The model flagged its top 500. The old no-login rule flagged 500 too.',
        board: {
          title: 'Last month, scored on unseen data',
          lines: [
            'Customers: 10,000 · Leavers: 500 (5%)',
            'Model: top 500 flagged, 150 really left',
            'Old rule: 500 flagged, 90 really left',
            'Same list size, so a fair comparison',
          ],
        },
      },
      {
        solve: {
          title: 'More leavers found',
          prompt: 'Both lists hold 500 customers. The model’s list contains 150 real leavers and the old rule’s contains 90. How many more leavers does the model find?',
          answer: 60,
          hints: [
            'Subtract the rule’s catch from the model’s catch.',
            '150 − 90.',
          ],
          solution: '150 − 90 = 60 more real leavers, for the same 500 offers. That is the sentence a manager can act on.',
          after: 'Same effort, sixty more people reached. That is your headline.',
        },
      },
      {
        solve: {
          title: 'Lift over the base rate',
          prompt: 'The model’s top 500 are 30% leavers (150 of 500). Overall 5% of customers leave. How many times more likely is a flagged customer to leave? Answer as a number of times.',
          answer: 6,
          unit: 'times',
          hints: [
            'Compare 30% with 5%.',
            '0.30 divided by 0.05.',
          ],
          solution: '0.30 / 0.05 = 6. A flagged customer is six times as likely to leave as a random one. That ratio is called lift.',
          after: 'Lift is a plain way to say how much better than picking at random.',
        },
      },
      { say: 'Say the uncertainty too. One month is a sample, so say "about 150" and "in last month’s data". Never claim more precision than you have.' },
      { say: 'Notice what the summary leaves out: no jargon, no accuracy, no algorithm name. Those belong in the appendix for the people who ask.' },
      {
        check: {
          ask: 'Which opening sentence best serves a manager?',
          replies: [
            'Our gradient boosted model reached an AUC of 0.81',
            'Of the 500 customers it flagged, 150 left, against 90 for the old rule on the same list',
            'The model is 95% accurate',
          ],
          right: 1,
          why: 'It uses customers, a comparison and a fair list size. Accuracy of 95% would be reached by flagging nobody when only 5% leave, so it says nothing.',
        },
      },
      {
        say: 'Add the limits, in plain words. What data was it tested on, how old is it, whom does it not cover, and when should someone check it again?',
        board: {
          title: 'A model card: one page',
          lines: [
            'Purpose and intended use; what it must not be used for',
            'Data: where it came from, dates, who is missing',
            'Scores: the measure, the baseline, the test data',
            'Limits and known failures; how it was checked for bias',
            'Owner, version, date, and when to review',
          ],
        },
      },
      { say: 'Write the limits as plainly as the results. "Not tested on customers outside the U.S." is a sentence that saves someone a bad month.' },
      { say: 'A model card, as researchers named it, is a page of plain answers attached to a model. Many companies now keep one for every model they run.' },
      { say: 'Keep the appendix for the curious: the algorithm, the settings, the tuning and the full table of scores. Anyone who wants them can find them.' },
      { say: 'Now the handoff. If a colleague cannot rerun your notebook on Monday and get your numbers, your result is a rumor. A folder fixes that.' },
      {
        say: 'Put the code, a short README, a requirements file with library versions, the random seed, the data version and the saved model in one place.',
        board: {
          title: 'The handoff folder',
          lines: [
            'README: what it does, how to rerun, who to ask',
            'requirements.txt: pinned library versions',
            'Random seeds fixed; data file name and date noted',
            'Saved model (joblib) with its version',
            'model_card.md and the results table',
          ],
        },
      },
      {
        check: {
          ask: 'You hand off a notebook that works on your laptop. A colleague gets a different score on hers. What was most likely missing?',
          replies: [
            'A bigger model',
            'Pinned library versions, fixed random seeds and the data version',
            'A longer README title',
          ],
          right: 1,
          why: 'Different library versions, unseeded random splits or a changed data file all move the score. Writing them down is what makes a result repeatable.',
        },
      },
      {
        code: {
          title: 'Write the summary for the manager',
          kind: 'write',
          prompt: 'Write three to six sentences for the manager from the facts on the board. Lead with how many real leavers the model found on its 500-customer list and the old rule’s number, say what that means, and add one caution. Do not use the word accuracy.',
          starter: 'The model is 95% accurate.',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the model’s 150', uses: '\\b150\\b' },
            { name: 'Compares with the old rule or baseline', uses: 'rule|baseline' },
            { name: 'Does not use the word accuracy', lacks: 'accura', flags: 'i' },
            { name: 'Adds a caution (watch, review, limit or caveat)', uses: 'watch|review|limit|caveat', flags: 'i' },
          ],
          hints: [
            'Lead with the result: of the 500 customers flagged, 150 really left, compared with 90 for the old rule on the same 500.',
            'Say what it means: 60 more real leavers reached for the same number of offers.',
            'End with a caution: it is only as good as last month’s pattern, so watch it every month and review it if results slip.',
          ],
          solution: 'We scored last month’s customers with data the model had never seen. Of the 500 customers it flagged, 150 really left, compared with 90 for the old no-login rule on the same 500. That is 60 more real leavers found for the same number of offers. It is only as good as last month’s pattern, so we should watch it each month and review it if the numbers slip. I would start with one small offer test before rolling it out.',
          review: 'Look for the result in customers, the baseline beside it on a list of the same size, a plain meaning, and one honest limit. No jargon, no accuracy.',
          after: 'That paragraph can go straight into an email. Keep the appendix for the people who ask how.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what goes on a model card and why does it matter to the people who use the model?',
          look: ['purpose', 'data', 'limits', 'score', 'baseline', 'owner'],
          model: 'It says what the model is for and not for, the data it learned and was tested on, its scores beside a baseline, its known limits, and who owns it and when to review it. People who rely on the model can then judge when to trust it and when to be careful.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: the model is live. What happens to it six months later, when the world has moved and nobody is looking?' },
    ],
    recap: [
      'Report in the reader’s units: customers and dollars, beside the baseline, on a list of the same size.',
      'Lift says how many times better than random a flagged group is.',
      'A model card is one page: purpose, data, scores, limits, owner and review date.',
      'A handoff folder has the code, versions, seeds, data version, saved model and a README that lets someone else reproduce it.',
    ],
    words: [
      { term: 'lift', means: 'how many times more often flagged cases are positive than cases picked at random' },
      { term: 'model card', means: 'a short page that says what a model is for, how it was tested and where it falls short' },
      { term: 'reproducible', means: 'able to be rerun by someone else with the same result' },
      { term: 'README', means: 'the first file in a folder, saying what it holds and how to use it' },
      { term: 'requirements file', means: 'a list of the libraries and exact versions a project needs' },
    ],
    homework: {
      deed: 'Write a model card and a plain summary for a model you built',
      how: '1. Take any model from this class (even a tiny one) and score it against a baseline on held-out data. 2. Write a one-paragraph summary a non-expert could act on: the result in real units, the baseline, the caution. 3. Write a one-page model card with five headings: purpose and not for, data, scores, limits, owner and date. 4. Run pip freeze (or note the versions) into a requirements.txt. 5. Put all three files in one folder you could hand to a friend.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ai202-11',
    title: 'After Launch: Drift, Monitoring and Retraining',
    minutes: 14,
    goals: [
      'Tell a broken data feed from real drift in the world',
      'Set an alert on error and on inputs, and say when to retrain',
      'Monitor a model when the true answers arrive late',
    ],
    steps: [
      {
        say: 'A model in a notebook is a draft. A model in use is a machine that wears. Today: how teams notice the wear before customers do.',
        board: {
          title: 'AI 202 · Lesson 11: After launch',
          lines: [
            'The world changes; the model does not',
            'Watch the inputs, the predictions and the error',
            'First check the pipeline, then the world',
            'Retrain on recent data, and test before replacing',
          ],
        },
      },
      { say: 'The case: a model estimates house prices for a listing site. It was tested at an average miss of $15,000 and went live six months ago.' },
      { say: 'Models fail quietly. Nothing crashes. The numbers just get a little worse each week, and nobody notices until a customer complains.' },
      {
        say: 'Teams log every prediction with its time, inputs and model version. With a log, you can chart the error, the inputs and the predictions week by week.',
        board: {
          title: 'What to monitor',
          lines: [
            'Inputs: missing values, ranges, averages versus training',
            'Predictions: their average and spread',
            'Error: once the true answers arrive',
            'Alert when any of them leaves its normal range',
          ],
        },
      },
      { say: 'There are two kinds of trouble. A broken data feed is the common one. Drift is slower: the world itself moved away from the data the model learned.' },
      {
        lab: {
          title: 'Reading the monitor',
          at: 2,
          intro: 'Come to the crystal lattice. Linh keeps the house-price model on a live screen: weekly error, input checks and a log of every prediction.',
          steps: [
            {
              do: 'Open the weekly error chart',
              see: 'For eighteen weeks the average miss sits near $15,000. From week 19 it climbs and settles near $28,000. Nothing crashed.',
            },
            {
              do: 'Open the input checks for week 19',
              ask: 'The square-footage column is blank in 40% of rows since week 19. What is the right first move?',
              replies: [
                'Retrain right away on the latest data',
                'Treat it as a broken feed: find the cause and fix the pipeline',
                'Switch to a bigger model',
              ],
              right: 1,
              why: 'A sudden jump with a sudden hole in the inputs points at the data feed, not the world. Retraining on broken data would teach the model the breakage.',
            },
            {
              do: 'Fix the feed and watch the chart',
              see: 'The error falls back to about $16,000. A slower trend remains: average listing size has been creeping up for months.',
            },
            {
              do: 'Compare this month’s inputs with the training data',
              ask: 'Listings are larger than anything the model trained on, and errors creep up. What fits?',
              replies: [
                'Drift: retrain on recent data and test it on recent data first',
                'Nothing; ignore it',
                'Delete the model and the logs',
              ],
              right: 0,
              why: 'The world moved. Retrain on recent examples and check the new model on a recent test set, so you know it is better before it replaces the old one.',
            },
            {
              do: 'Ask Linh about late answers',
              ask: 'The true sale price arrives about 60 days after each prediction. How do you know today that something is off?',
              replies: [
                'You cannot know until 60 days have passed',
                'Watch inputs and predictions now, and score the error as true prices come in',
                'Ask the model how sure it is',
              ],
              right: 1,
              why: 'Input and prediction shifts show up immediately. The error can only be scored once the truth arrives, so the monitor tracks both.',
            },
          ],
          record: 'In your own words: how do you tell a broken data feed from drift, and what do you do first in each case?',
          after: 'Check the plumbing before you blame the world. Most outages are plumbing.',
        },
      },
      {
        say: 'Three small checks catch most trouble: how far inputs have shifted, the share of blanks in each column, and the error against its limit.',
        board: {
          title: 'Three checks you can code',
          lines: [
            'Input shift = |new mean − train mean| / train std',
            'Blank rate: share of missing values per column',
            'Error alert: weekly MAE above 1.5 × validation MAE',
            'Also: has the average prediction moved?',
          ],
        },
      },
      { say: 'Numbers make alerts concrete. One simple input check is how far this month’s average has moved from training, measured in training spreads.' },
      {
        solve: {
          title: 'How far have the inputs moved?',
          prompt: 'In training, house size had mean 1,800 and standard deviation 400 square feet. This month’s listings average 2,300. By how many standard deviations has the average moved?',
          answer: 1.25,
          tolerance: 0.01,
          hints: [
            'Subtract the training mean from this month’s mean.',
            '500 divided by 400.',
          ],
          solution: '(2,300 − 1,800) / 400 = 500 / 400 = 1.25 standard deviations. A shift that large in an average deserves an alert.',
          after: 'The same idea that standardized your features now watches them.',
        },
      },
      {
        solve: {
          title: 'An error alert',
          prompt: 'Validation MAE was $15,000. The team alerts when a weekly MAE passes 1.5 times that. At what weekly MAE, in thousands of dollars, does the alert fire?',
          answer: 22.5,
          unit: '($1000s)',
          hints: [
            'Multiply the validation MAE by 1.5.',
            '15 × 1.5.',
          ],
          solution: '15 × 1.5 = 22.5. A weekly MAE above $22,500 fires the alert. The week-19 level of $28,000 would have fired it in a few days.',
          after: 'Pick the multiple by how costly a miss is, and how noisy the weekly numbers are.',
        },
      },
      {
        check: {
          ask: 'A weekly error alert fires, and inputs show no change. The true prices just arrived for a market that cooled sharply. What is the most likely cause?',
          replies: [
            'A broken data feed',
            'Concept drift: the link between inputs and price changed',
            'A typo in the README',
          ],
          right: 1,
          why: 'Inputs look the same but the same house now sells for less. The relationship moved, so the model must be retrained on recent sales.',
        },
      },
      { say: 'Some changes are one-off, like a holiday week. Look at the calendar and last year’s chart before you retrain on a blip.' },
      { say: 'Decide who gets the alert and what they do. An alert nobody owns is noise. Write down who looks, what they check and who may roll back.' },
      {
        code: {
          title: 'A tiny input monitor',
          kind: 'js',
          prompt: 'Write `driftAlert(trainMean, trainStd, newValues, limit)`. Work out the mean of `newValues`. Return `true` if it differs from `trainMean` by more than `limit` training standard deviations, and `false` if not. If `newValues` is empty, return `false`.\n\nThe last line prints `true` for the sample.',
          starter: 'function driftAlert(trainMean, trainStd, newValues, limit) {\n  if (newValues.length === 0) return false;\n  // mean of newValues\n  // how many training std away from trainMean?\n  return false;\n}\n\nconsole.log(driftAlert(1800, 400, [2200, 2400, 2300], 1));\n',
          tests: [
            { name: 'prints true: the new mean is 1.25 std away', logs: ['true'] },
            { name: 'a quiet month gives false', run: 'driftAlert(1800, 400, [1750, 1900, 1850], 1)', expect: false },
            { name: 'a drop in size counts too', run: 'driftAlert(1800, 400, [1000, 1100, 1200], 1)', expect: true },
            { name: 'no new values: false', run: 'driftAlert(1800, 400, [], 1)', expect: false },
          ],
          hints: [
            'const mean = newValues.reduce((a, b) => a + b, 0) / newValues.length;',
            'const shift = Math.abs(mean - trainMean) / trainStd;',
            'return shift > limit;',
          ],
          solution: 'function driftAlert(trainMean, trainStd, newValues, limit) {\n  if (newValues.length === 0) return false;\n  const mean = newValues.reduce((a, b) => a + b, 0) / newValues.length;\n  const shift = Math.abs(mean - trainMean) / trainStd;\n  return shift > limit;\n}\n\nconsole.log(driftAlert(1800, 400, [2200, 2400, 2300], 1));\n',
          after: 'Real monitors check many columns and use fancier distances, but this is the core: a number, a limit and an alert.',
        },
      },
      {
        say: 'When an alert says retrain, do it with the care of the first build. A new model must prove itself against the one running.',
        board: {
          title: 'A careful retrain',
          lines: [
            'Train on recent data, including the new pattern',
            'Test on a recent slice the model never saw',
            'Compare with the live model on the same slice',
            'Switch only if clearly better; keep the old to roll back',
          ],
        },
      },
      { say: 'For data that moves fast, retraining on a schedule, such as monthly, is a safe habit. For slow data, retrain when an alert says so.' },
      {
        check: {
          ask: 'A holiday weekend pushes one week’s error up, and the next week it is normal again. What is the sensible response?',
          replies: [
            'Delete the alert, since it is noisy',
            'Retrain at once on that one week',
            'Note it, check the calendar, and see whether later weeks stay high',
          ],
          right: 2,
          why: 'One odd week with a known cause is not drift. Retraining on a blip teaches the model a pattern that is gone. Watch whether the rise lasts.',
        },
      },
      {
        explain: {
          ask: 'In your own words: a model’s error has crept up. List the checks you would make, in order, before retraining.',
          look: ['data feed', 'missing', 'inputs', 'drift', 'recent', 'retrain'],
          model: 'First check the pipeline for missing or broken inputs. Then compare today’s inputs with the training data to see whether the world has drifted. Only then retrain on recent data, test it on a recent held-out set against the live model, and keep the old one to roll back to.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the hardest part of the job: a model that decides things about people, and what you owe them before it does.' },
    ],
    recap: [
      'Log every prediction, then watch inputs, predictions and error over time.',
      'A sudden jump with a hole in the inputs is a broken feed. A slow creep is drift. Check the plumbing first.',
      'Late answers mean you watch inputs now and score error when the truth arrives.',
      'Retrain on recent data, test on a recent slice, compare with the live model, and keep a rollback.',
    ],
    words: [
      { term: 'drift', means: 'the world, or the data, moving away from what the model learned from' },
      { term: 'concept drift', means: 'the link between inputs and the answer changing, even when the inputs look the same' },
      { term: 'monitoring', means: 'watching a live model’s inputs, outputs and error for trouble' },
      { term: 'alert', means: 'an automatic warning when a number leaves its normal range' },
      { term: 'rollback', means: 'switching back to the previous version of a model' },
    ],
    homework: {
      deed: 'Simulate a model going stale and write the alert that catches it',
      how: '1. In a notebook, make a table of 500 rows with one input and a number to predict, linked by a simple rule plus noise. 2. Train a model on the first 300 rows and record its MAE on the next 100. 3. Make the last 100 rows drift: shift the input average up, or change the rule. 4. Chart the MAE in groups of 20 rows. 5. Write an alert rule, such as 1.5 times the first MAE, and note in which group it fires. 6. Write a short note: what you would check first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ai202-12',
    title: 'Models That Decide About People: Fairness, Privacy, Review',
    minutes: 14,
    goals: [
      'Compare a model’s results across groups and spot a gap worth escalating',
      'Explain why dropping a sensitive column does not make a model fair',
      'Handle personal data and say when a decision needs a person',
    ],
    steps: [
      {
        say: 'Last lesson of On the Job, and the one that matters most. When a model helps decide who gets a loan, a job or a service, its mistakes land on people.',
        board: {
          title: 'AI 202 · Lesson 12: Models that decide about people',
          lines: [
            'Check results by group, not only overall',
            'A removed column can leave a proxy behind',
            'Collect and share the least personal data you can',
            'A person reviews, and a person can be appealed to',
          ],
        },
      },
      { say: 'The case: a small lender builds a model to pre-screen loan applications and fast-track the likely good ones. You are asked to check it.' },
      { say: 'Overall numbers can look fine and hide a problem. A model that works well for most applicants can fail a smaller group again and again.' },
      {
        say: 'Start with the simplest check. For each group, what share of applicants does the model approve? That is the selection rate.',
        board: {
          title: 'Selection rates by group',
          lines: [
            'Group A: 100 applicants, 60 approved → 0.60',
            'Group B: 100 applicants, 36 approved → 0.36',
            'Ratio: lower rate ÷ higher rate = 0.36 / 0.60',
            'In U.S. hiring, a ratio under 0.80 is a flag to investigate',
          ],
        },
      },
      {
        solve: {
          title: 'The selection ratio',
          prompt: 'Group A has a selection rate of 0.60 and group B has 0.36. What is the lower rate divided by the higher? Give a decimal.',
          answer: 0.6,
          tolerance: 0.005,
          hints: [
            'The lower rate is B’s, the higher is A’s.',
            '0.36 divided by 0.60.',
          ],
          solution: '0.36 / 0.60 = 0.60. That is well below 0.80, so it is a flag. A flag is not a verdict: groups can differ for legitimate reasons, but someone must look.',
          after: 'The 80 percent rule of thumb comes from U.S. hiring guidance. It tells you when to look closer. It does not decide the case.',
        },
      },
      { say: 'Selection rate is one lens. Another is who gets wrongly turned down. Among applicants who would have repaid, how many did the model reject?' },
      {
        solve: {
          title: 'Wrongly rejected',
          prompt: 'In group B, 50 applicants would have repaid. The model rejected 20 of them. What share of the creditworthy applicants in B was wrongly rejected? Give a decimal.',
          answer: 0.4,
          tolerance: 0.005,
          hints: [
            'Divide those wrongly rejected by all the creditworthy applicants in B.',
            '20 divided by 50.',
          ],
          solution: '20 / 50 = 0.40. This is the false negative rate for group B. If group A’s is 0.15, the model is far harsher on creditworthy people in B.',
          after: 'Report both lenses. Different fairness measures can disagree, so say which you checked.',
        },
      },
      {
        check: {
          ask: 'A team deletes the "ethnicity" column and says the model is now fair. What is the problem?',
          replies: [
            'Nothing; no column means no bias',
            'Other columns, such as zip code, can stand in for it, so the gaps may remain',
            'Models cannot use fewer columns',
          ],
          right: 1,
          why: 'A proxy is a feature that tracks a sensitive trait. Removing the column hides the problem from the model’s inputs but not from its results. Measure results by group.',
        },
      },
      { say: 'And you need the group labels to measure at all. Use them to audit, in a protected place, even when the model itself never sees them.' },
      {
        say: 'Then the data itself. People gave it for a purpose. Collect the least you need, strip names and IDs, and keep it out of public notebooks and chats.',
        board: {
          title: 'Handling personal data',
          lines: [
            'Use only what the decision needs',
            'Remove names, emails and ID numbers before analysis',
            'Never post personal data in a public repo or chat',
            'Follow your employer’s privacy and retention rules',
            'Laws differ by place: ask your legal or compliance team',
          ],
        },
      },
      { say: 'You are the analyst, not the lawyer. In the U.S., lending and hiring laws limit what a model may use and require explanations. Escalate.' },
      {
        check: {
          ask: 'The selection ratio for one group is 0.60. As the analyst, what is the right next step?',
          replies: [
            'Ship the model and mention it later',
            'Quietly adjust the scores until the ratio looks better',
            'Report it, look for the cause, and ask the responsible reviewers before deploying',
          ],
          right: 2,
          why: 'A gap this large needs attention from people with the authority to decide. Quietly changing scores hides the evidence and can create new problems. Be open and escalate.',
        },
      },
      { say: 'One warning about history: a model trained on past human decisions can copy their bias. Good scores on old labels are not proof of fairness.' },
      {
        say: 'If you find a gap there are real options. None is automatic, and some need legal sign-off first.',
        board: {
          title: 'When you find a gap',
          lines: [
            'Look for the cause: data, labels, or a proxy column',
            'Collect better data for the group the model misses',
            'Different thresholds by group only with legal review',
            'Add human review of the close calls',
            'Record what you found and did on the model card',
          ],
        },
      },
      {
        code: {
          title: 'A selection-ratio audit',
          kind: 'js',
          prompt: 'Write `selectionRatio(groups, approved)`. `groups` holds a group name for each applicant and `approved` holds 1 or 0 for the same applicants. Work out each group’s share approved, then return the lowest share divided by the highest. If no one is approved at all, return 1.\n\nThe last line prints `0.67` for the sample.',
          starter: 'function selectionRatio(groups, approved) {\n  const total = {};\n  const yes = {};\n  // count applicants and approvals for each group\n\n  // the rate for each group, then lowest / highest\n  return 1;\n}\n\nconst groups   = ["a", "a", "b", "b", "a", "b", "a", "b"];\nconst approved = [1, 1, 0, 1, 1, 0, 0, 1];\nconsole.log(selectionRatio(groups, approved).toFixed(2));\n',
          tests: [
            { name: 'prints 0.67: rates 0.75 and 0.50', logs: ['0.67'] },
            { name: 'equal rates give 1', run: 'selectionRatio(["a", "b", "a", "b"], [1, 1, 0, 0])', expect: 1 },
            { name: 'a group never approved gives 0', run: 'selectionRatio(["a", "a", "b", "b"], [1, 1, 0, 0])', expect: 0 },
            { name: 'three groups: lowest 0.25, highest 1', run: 'selectionRatio(["a", "a", "b", "b", "c", "c", "c", "c"], [1, 1, 1, 0, 1, 0, 0, 0])', expect: 0.25 },
            { name: 'no one approved anywhere: 1', run: 'selectionRatio(["a", "b"], [0, 0])', expect: 1 },
          ],
          hints: [
            'Loop over the indexes. For each group name g: total[g] = (total[g] || 0) + 1, and yes[g] = (yes[g] || 0) + approved[i].',
            'Build the rates: Object.keys(total).map((g) => yes[g] / total[g]).',
            'const hi = Math.max(...rates); if (hi === 0) return 1; return Math.min(...rates) / hi;',
          ],
          solution: 'function selectionRatio(groups, approved) {\n  const total = {};\n  const yes = {};\n  for (let i = 0; i < groups.length; i++) {\n    const g = groups[i];\n    total[g] = (total[g] || 0) + 1;\n    yes[g] = (yes[g] || 0) + approved[i];\n  }\n  const rates = Object.keys(total).map((g) => yes[g] / total[g]);\n  const hi = Math.max(...rates);\n  if (hi === 0) return 1;\n  return Math.min(...rates) / hi;\n}\n\nconst groups   = ["a", "a", "b", "b", "a", "b", "a", "b"];\nconst approved = [1, 1, 0, 1, 1, 0, 0, 1];\nconsole.log(selectionRatio(groups, approved).toFixed(2));\n',
          after: 'Libraries such as Fairlearn do this and more. But the first audit really is this simple, and it is worth running every time.',
        },
      },
      { say: 'Last, keep a person in the loop. A model can pre-screen, but a human reviews the close calls, and an applicant can ask for a second look.' },
      {
        note: {
          prompt: 'Pick a decision about people a model might help with (a loan, a job screen). Write who a mistake could harm and what review or appeal you would want.',
          example: 'A job screen: a qualified applicant could be rejected unseen. I would want a person to read the close calls and a way to ask for a second look.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That closes On the Job. Next you take everything so far into one project of your own, that you will finish and keep.' },
    ],
    recap: [
      'Check results by group: the selection rate and who is wrongly rejected. A ratio under 0.80 in U.S. hiring is a flag to look closer.',
      'Dropping a sensitive column does not make a model fair, because proxies remain. Measure the results.',
      'Collect the least personal data, strip identifiers and never post it publicly. Ask legal and compliance when unsure.',
      'Report gaps openly, escalate, and keep a person in the loop with a way to appeal.',
    ],
    words: [
      { term: 'selection rate', means: 'the share of a group that a model approves or selects' },
      { term: 'proxy', means: 'a feature that tracks a sensitive trait, such as zip code standing in for race' },
      { term: 'false negative rate', means: 'the share of real positives that a model missed' },
      { term: 'audit', means: 'a careful check of a model’s results, often by group' },
      { term: 'human in the loop', means: 'a person who reviews or can overrule the model’s decisions' },
    ],
    homework: {
      deed: 'Audit a small model’s results by group',
      how: '1. In a notebook, take a public practice dataset that has a group column (the UCI Adult income dataset, in the UCI repository, is a standard one). 2. Split the data and train a simple classifier without the group column. 3. On the test set, compute the selection rate and the false negative rate for each group. 4. Compute the lowest selection rate divided by the highest. 5. Write five sentences: what you found, one possible proxy column, and who you would tell and what you would ask them to review. Use public practice data only, never real people’s private records.',
      link: 'https://fairlearn.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ai202-13',
    title: 'Your Project, Step 1: Plan It',
    minutes: 12,
    goals: [
      'Choose a public table and a question you can honestly answer with a model',
      'Write the metric, the baseline and the test plan before building',
      'Do the size arithmetic that decides whether the project is sound',
    ],
    steps: [
      {
        say: 'Welcome to Your Project. Everything so far was practice for this: one project, start to finish, that you keep and can show. Four lessons.',
        board: {
          title: 'AI 202 · Lesson 13: Plan your project',
          lines: [
            'The project: predict something from a public table',
            '13 plan it · 14 build it · 15 improve it · 16 show it',
            'Each lesson’s homework is that step, done in real life',
            'You keep: a notebook, a model card and a repository',
          ],
        },
      },
      { say: 'The shape is simple. Pick a table of real data, choose one thing to predict, and build a model you can honestly score against a baseline.' },
      { say: 'Choosing the data is half the battle. Pick something you are curious about, since you will stare at it for weeks: used cars, bike rentals, wine.' },
      {
        say: 'Use a checklist. Sources are the UCI Machine Learning Repository, Kaggle datasets, scikit-learn’s built-in data, or a log of your own life.',
        board: {
          title: 'A good project table',
          lines: [
            'At least 500 rows and 5 columns of inputs',
            'One column to predict, with a clear meaning',
            'Public and free to use: check the license',
            'No private information about real people',
            'Messy enough that there is real work to do',
          ],
        },
      },
      { say: 'Your own log, such as sleep or spending, makes a great project if it spans hundreds of days. Keep personal data out of anything you publish.' },
      {
        check: {
          ask: 'Which table suits this project best?',
          replies: [
            '40 rows of your own lunches',
            '5,000 used-car listings with price, age, mileage and make',
            'A classmate’s grades, with names',
          ],
          right: 1,
          why: 'It is big enough, public, and has a clear number to predict. Forty rows is too few to test honestly, and a classmate’s named grades is private information.',
        },
      },
      { say: 'Next, the question. "Predict the price" is regression, a number. "Predict whether it sells" is classification, a category. Write it in one line.' },
      {
        say: 'Then write the brief. Five lines, before you see a single result.',
        board: {
          title: 'The project brief',
          lines: [
            'Question: predict ___ from ___',
            'Type: a number, or a category',
            'Metric: MAE in dollars, or precision and recall',
            'Baseline: the average, or the commonest class',
            'Test plan: 20% held out first, scored once at the end',
          ],
        },
      },
      { say: 'Write the metric and baseline now. Choices made after seeing scores drift toward whatever makes you look good. That is how people fool themselves.' },
      { say: 'Do the size arithmetic now too, so nothing surprises you later. Rows decide how many examples train, test and validate.' },
      {
        solve: {
          title: 'Rows in a fold',
          prompt: 'Your table has 1,500 rows. You hold out 20% as a test set, then use 5-fold cross-validation on the rest. How many rows are in each validation fold?',
          answer: 240,
          hints: [
            'First remove the test set: 20% of 1,500 is 300 rows.',
            '1,200 rows left, split into 5 folds.',
          ],
          solution: 'Test: 0.20 × 1,500 = 300. Left to cross-validate: 1,200. Each of the 5 folds holds 1,200 / 5 = 240 rows for validation and trains on the other 960.',
          after: 'Enough rows for a stable score. Watch the next one: rare cases get thin fast.',
        },
      },
      {
        solve: {
          title: 'Rare cases in the test set',
          prompt: 'In the same 1,500 rows, 6% are the rare class you want to catch. You split with stratify, so the 300-row test set keeps 6%. How many rare cases are in the test set?',
          answer: 18,
          hints: [
            'Take 6% of 300.',
            '0.06 × 300.',
          ],
          solution: '0.06 × 300 = 18 rare cases. Recall on 18 cases moves in steps of about 5.6 points per case, so it is noisy. Say so in your report.',
          after: 'Eighteen is workable, but a project with 3 rare cases in test could not be scored.',
        },
      },
      {
        check: {
          ask: 'Your project predicts a rare event (3% of rows). Which metric choice is honest?',
          replies: [
            'Accuracy, because it is the simplest',
            'R², because it is the most common',
            'Precision and recall for the rare class, with a threshold chosen by cost',
          ],
          right: 2,
          why: 'With 3% positives, a model that never says yes is 97% accurate. Precision and recall for the rare class show what you actually care about.',
        },
      },
      {
        say: 'Last in the plan: write down the risks. Name each with your answer to it, so you are ready when it shows up.',
        board: {
          title: 'Risks and answers',
          lines: [
            'Typos and outliers → look at the worst errors by hand',
            'A column that gives the answer away → check each column',
            'Too few rare cases → cross-validate, report the noise',
            'Time runs out → keep the first model simple',
            'Personal data → use public data, publish none',
          ],
        },
      },
      { say: 'Plan the time too. Four sittings is short. A simple project that is finished beats an ambitious one that is half built.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write the brief for your project in five to ten sentences. Say what you will predict and from what, whether the target is a number or a category, your baseline, your metric, and how you will keep a test set. Name one risk.',
          starter: 'I want to do a machine learning project.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Says what it will predict', uses: 'predict' },
            { name: 'Names a baseline', uses: 'baseline' },
            { name: 'Names a metric', uses: 'MAE|RMSE|precision|recall|F1|R²|R2|accuracy', flags: 'i' },
            { name: 'Keeps a test set', uses: 'test' },
            { name: 'Names a risk', uses: 'risk' },
          ],
          hints: [
            'Start with the question: I will predict the price of used cars from a public table of listings, with about 4,000 rows.',
            'Then say the type (a number, so regression), the baseline (the training average) and the metric (MAE in dollars).',
            'Add the test plan (set aside 20 percent first, use it once) and one risk, such as typos in the data.',
          ],
          solution: 'I will predict the price of used cars from a public table of listings with about 4,000 rows and nine features. The target is the listed price in dollars, so this is a regression problem. My baseline is predicting the training average price, and I will judge the model by MAE in dollars. I will set aside 20 percent of the rows as a test set before I look at anything else, and use it once at the end. A risk is that some listings contain typos, so I will check the biggest errors by hand. I will not publish any personal data.',
          review: 'Look for a clear question, the type of target, a baseline and a metric named before building, a test set held out first, and a real risk with an answer.',
          after: 'That is your contract with yourself. Now it is homework time: do it for your own project.',
        },
      },
      {
        note: {
          prompt: 'Write the one-line question for your own project, and two risks you can already see.',
          example: 'Predict a used car’s price from age, mileage and make. Risks: typo prices, and rare luxury makes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you build: load the data, split first, score the baseline and train your first model. Bring your brief.' },
    ],
    recap: [
      'Choose a public table of at least 500 rows with a clear column to predict, and keep personal data out.',
      'Write the brief first: the question, its type, the metric, the baseline and the test plan.',
      'Do the size arithmetic: rows per fold, and how many rare cases the test set holds.',
      'List the risks with your answer to each before you start.',
    ],
    words: [
      { term: 'project brief', means: 'a short plan stating the question, type, metric, baseline and test plan before any building' },
      { term: 'target', means: 'the column you want the model to predict' },
      { term: 'regression', means: 'predicting a number' },
      { term: 'classification', means: 'predicting a category' },
      { term: 'license', means: 'the terms under which you may use and share a dataset' },
    ],
    homework: {
      deed: 'Choose your project data and write its one-page brief',
      how: '1. Browse free tables at the UCI Machine Learning Repository, Kaggle datasets or scikit-learn’s built-in data, and pick one with at least 500 rows that interests you. 2. Download it and open it: note rows, columns and the column you will predict. 3. Read its license or terms and note whether you may share it. 4. Write the brief: the question, whether it is a number or a category, the baseline, the metric, the test plan and two risks. 5. Do the arithmetic: rows in test, rows per fold, and how many rare cases if it is a rare-event project. 6. Save the brief as a document with the data’s name and link.',
      link: 'https://archive.ics.uci.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ai202-14',
    title: 'Your Project, Step 2: Build the First Version',
    minutes: 13,
    goals: [
      'Look at a new table and spot the usual traps before modeling',
      'Split first, score a baseline and train a simple first model in a pipeline',
      'Record each step so the notebook runs from top to bottom',
    ],
    steps: [
      {
        say: 'Today you build. With your brief in hand you open a notebook. The order of the steps matters more than any clever model.',
        board: {
          title: 'AI 202 · Lesson 14: Build the first version',
          lines: [
            '1. Load and look',
            '2. Split first, with a fixed random_state',
            '3. Score the baseline',
            '4. Pipeline and a simple model',
            '5. Record the numbers, commit the notebook',
          ],
        },
      },
      { say: 'Start by looking. How many rows and columns, what each holds, what is missing. Ten minutes of looking prevents hours of bugs.' },
      {
        say: 'A few lines of pandas tell you most of it.',
        board: {
          title: 'Look before you leap',
          code: 'df = pd.read_csv("cars.csv")\nprint(df.shape)\ndf.info()\nprint(df.describe())\nprint(df.isna().mean())\ndf["price"].hist()\nprint(df["make"].value_counts())',
        },
      },
      { say: 'Hunt for the usual traps: an ID column, a date stored as text, impossible values such as a negative age, and any column that gives away the answer.' },
      { say: 'Drop ID columns and anything known only after the outcome. Write down each column you drop and why. That list goes into your model card.' },
      {
        check: {
          ask: 'You are predicting a car’s price. Which column should you drop first?',
          replies: [
            'mileage',
            'listing_id, a row number with no real meaning',
            'age',
          ],
          right: 1,
          why: 'A row number carries no information about the car, and a model may find a false pattern in it. Mileage and age are real reasons a price differs.',
        },
      },
      { say: 'Now split, before anything else, with a fixed random_state. The test rows go in a drawer and stay there until the end of the project.' },
      {
        say: 'Baseline next. It is where the notebook starts, and every later number is read against it.',
        board: {
          title: 'Baseline first',
          lines: [
            'Regression: predict the training mean',
            'Classification: always predict the commonest class',
            'Score it on validation data, not training data',
            'Write the number at the top of the notebook',
          ],
        },
      },
      {
        solve: {
          title: 'The baseline’s MAE',
          prompt: 'The training prices average $50 (in thousands). Your validation prices are 40, 60 and 80. What is the baseline’s MAE, in thousands of dollars? Round to two decimals.',
          answer: 16.67,
          tolerance: 0.02,
          unit: '($1000s)',
          hints: [
            'The baseline predicts 50 for each. The misses are 10, 10 and 30.',
            'Add them: 50. Divide by 3.',
          ],
          solution: '|50 − 40| = 10, |50 − 60| = 10, |50 − 80| = 30. The sum is 50, and 50 / 3 ≈ 16.67. A model must come in well under $16,670.',
          after: 'Now any model has a number to beat.',
        },
      },
      {
        solve: {
          title: 'How much better?',
          prompt: 'The baseline’s validation MAE is 20 and your first model’s is 12. By what percent has the model cut the baseline’s error?',
          answer: 40,
          unit: 'percent',
          hints: [
            'The error fell by 20 − 12 = 8.',
            '8 divided by the baseline’s 20.',
          ],
          solution: '(20 − 12) / 20 = 8 / 20 = 0.40, so the model cuts the baseline’s error by 40 percent. This is the kind of number you will put in your README.',
          after: 'Percent cut against the baseline is an honest, plain way to say it.',
        },
      },
      { say: 'For a classification project the baseline is the majority class. Writing it in code makes sure you know exactly what it is.' },
      {
        code: {
          title: 'The majority-class baseline',
          kind: 'js',
          prompt: 'Write `majorityBaseline(labels)`. `labels` is an array of class names. Find the most common one and return `[name, accuracy]`, where accuracy is the share of labels equal to it. Assume there is no tie.\n\nThe last line prints `no 0.6` for the sample.',
          starter: 'function majorityBaseline(labels) {\n  const counts = {};\n  // count how many times each label appears\n\n  // find the label with the highest count\n  return [null, 0];\n}\n\nconst labels = ["no", "no", "yes", "no", "yes"];\nconst [name, acc] = majorityBaseline(labels);\nconsole.log(name, acc);\n',
          tests: [
            { name: 'prints no 0.6 for the sample', logs: ['no 0.6'] },
            { name: 'the commonest class of three labels', run: 'majorityBaseline(["a", "b", "b"])[0]', expect: 'b' },
            { name: 'its accuracy is two thirds', run: '+majorityBaseline(["a", "b", "b"])[1].toFixed(2)', expect: 0.67 },
            { name: 'a rare-event table: 97 no and 3 yes', run: 'majorityBaseline(Array(97).fill("no").concat(Array(3).fill("yes")))', expect: ['no', 0.97] },
          ],
          hints: [
            'for (const label of labels) counts[label] = (counts[label] || 0) + 1;',
            'Then loop over Object.keys(counts) and remember the key with the largest count.',
            'Return [bestName, counts[bestName] / labels.length].',
          ],
          solution: 'function majorityBaseline(labels) {\n  const counts = {};\n  for (const label of labels) counts[label] = (counts[label] || 0) + 1;\n  let bestName = null;\n  for (const name of Object.keys(counts)) {\n    if (bestName === null || counts[name] > counts[bestName]) bestName = name;\n  }\n  return [bestName, counts[bestName] / labels.length];\n}\n\nconst labels = ["no", "no", "yes", "no", "yes"];\nconst [name, acc] = majorityBaseline(labels);\nconsole.log(name, acc);\n',
          after: 'Look at the rare-event test: 97 percent accuracy for a model that does nothing. That is why you always print the baseline.',
        },
      },
      {
        say: 'Now the first real model: the pipeline from lesson 6 with a simple model, linear or logistic regression. Simple first, fancy later.',
        board: {
          title: 'The first model',
          code: 'model = Pipeline([\n  ("prep", prep),\n  ("lr", LinearRegression())])\nmodel.fit(X_train, y_train)\npred = model.predict(X_val)\nprint(mean_absolute_error(y_val, pred))\n# also print the baseline beside it',
        },
      },
      { say: 'Commit as you go. After each working step, save a git commit with a short message. If something breaks at midnight, you can step back.' },
      { say: 'Before you finish, restart the notebook and run every cell from the top. A notebook that only works in the order you clicked is not finished.' },
      {
        check: {
          ask: 'Your first model has near-zero error on the training rows and a large error on the validation rows. What does that suggest?',
          replies: [
            'Overfitting: it memorized the training data',
            'The baseline is too low',
            'The validation set is too clean',
          ],
          right: 0,
          why: 'A big gap between training and validation error is the overfitting signal from lesson 3. Try a simpler model or more regularization, and check for leakage.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why score a baseline before the first model, and what does the baseline tell you?',
          look: ['baseline', 'beat', 'validation', 'average', 'worth'],
          model: 'The baseline is the score of the dumbest honest guess. It tells me how much the model actually adds. If my model barely beats it, the model is not worth its trouble, whatever its score looks like on its own.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson you look hard at your model’s mistakes, and improve it one honest change at a time.' },
    ],
    recap: [
      'Look at the data first: shape, columns, blanks, and the traps: IDs, dates as text, impossible values, leaks.',
      'Split first with a fixed random_state, keep the test rows untouched, and score a baseline on validation data.',
      'Build the first model as a pipeline with a simple model, and print it beside the baseline.',
      'Commit after each step and run the whole notebook from the top before calling it done.',
    ],
    words: [
      { term: 'exploratory look', means: 'checking a new table’s size, columns, blanks and oddities before modeling' },
      { term: 'random_state', means: 'a fixed number that makes a random split repeat exactly' },
      { term: 'majority-class baseline', means: 'the score from always predicting the commonest class' },
      { term: 'commit', means: 'a saved snapshot of your project in git, with a short message' },
      { term: 'run all', means: 'restarting a notebook and running every cell in order, to prove it works' },
    ],
    homework: {
      deed: 'Build your project’s first version: look, split, baseline, first model',
      how: '1. Open a new notebook (Google Colab is free) and load your project data. 2. Print its shape, info, describe and the share of missing values per column, and list any columns you will drop, with a reason each. 3. Split with a fixed random_state and put the test set aside. 4. Score the baseline on validation data and write the number in a cell at the top. 5. Build a Pipeline with your preparation steps and a simple model, score it on validation data and print it beside the baseline. 6. Use Restart and Run All, then save the notebook and, if you can, commit it with git.',
      link: 'https://scikit-learn.org/stable/modules/compose.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ai202-15',
    title: 'Your Project, Step 3: Check Mistakes and Improve',
    minutes: 14,
    goals: [
      'Read the worst errors and the error by slice to find what to fix first',
      'Change one thing at a time and keep an experiment log',
      'Say what feature importance shows and what it does not',
    ],
    steps: [
      {
        say: 'Your first model runs. The temptation now is to try fancy models. Resist it. First look at where the model fails: the biggest gains hide there.',
        board: {
          title: 'AI 202 · Lesson 15: Check and improve',
          lines: [
            'Read the worst errors with your own eyes',
            'Compare the error across slices of the data',
            'Change one thing at a time; log every result',
            'Stop when a gain is smaller than the wobble',
          ],
        },
      },
      { say: 'Error analysis is simple. Sort the validation rows by how wrong the model was and read the top twenty. People skip it. Professionals do not.' },
      {
        say: 'The worst errors usually have a handful of causes. You can often name the cause in a minute of looking.',
        board: {
          title: 'What the worst errors usually are',
          lines: [
            'Typos and outliers in the data',
            'A group the model has seen too little of',
            'A feature people would obviously use, missing',
            'Labels that are themselves wrong',
          ],
        },
      },
      {
        code: {
          title: 'Find the worst errors',
          kind: 'js',
          prompt: 'Write `worstErrors(truth, pred, k)`. Return the indexes of the `k` rows with the largest absolute error, biggest first. If `k` is larger than the number of rows, return them all.\n\nThe last line prints `3,1` for the sample.',
          starter: 'function worstErrors(truth, pred, k) {\n  // make a list of indexes 0 .. n-1\n  // sort it by |pred[i] - truth[i]|, largest first\n  // return the first k\n  return [];\n}\n\nconst truth = [10, 20, 30, 40];\nconst pred = [12, 25, 29, 10];\nconsole.log(worstErrors(truth, pred, 2).join(","));\n',
          tests: [
            { name: 'prints 3,1: the errors are 2, 5, 1 and 30', logs: ['3,1'] },
            { name: 'three worst, biggest first', run: 'worstErrors([10, 20, 30, 40], [12, 25, 29, 10], 3)', expect: [3, 1, 0] },
            { name: 'under-predictions count as errors too', run: 'worstErrors([100, 50], [60, 55], 1)', expect: [0] },
            { name: 'asking for more than there are returns every row', run: 'worstErrors([1, 2], [2, 4], 5)', expect: [1, 0] },
          ],
          hints: [
            'const order = truth.map((_, i) => i);',
            'order.sort((a, b) => Math.abs(pred[b] - truth[b]) - Math.abs(pred[a] - truth[a]));',
            'return order.slice(0, k);',
          ],
          solution: 'function worstErrors(truth, pred, k) {\n  const order = truth.map((_, i) => i);\n  order.sort((a, b) => Math.abs(pred[b] - truth[b]) - Math.abs(pred[a] - truth[a]));\n  return order.slice(0, k);\n}\n\nconst truth = [10, 20, 30, 40];\nconst pred = [12, 25, 29, 10];\nconsole.log(worstErrors(truth, pred, 2).join(","));\n',
          after: 'In pandas you would sort a column of absolute errors and show the top twenty rows. Same idea.',
        },
      },
      {
        lab: {
          title: 'Reading the worst errors',
          at: 1,
          intro: 'Come to the training bench. Tavita has the used-car model’s validation errors on the screen, with its training and validation curves.',
          steps: [
            {
              do: 'Sort the validation rows by error and open the worst ten',
              see: 'Three of the ten have a listed price of $1, a typing mistake. Four are rare luxury models. The other three are ordinary cars priced oddly.',
            },
            {
              do: 'Think about the three $1 prices',
              ask: 'Three of the worst ten have a price of $1. What is the first fix?',
              replies: [
                'Try a bigger model',
                'Check the source and remove or correct the bad rows',
                'Raise the learning rate',
              ],
              right: 1,
              why: 'The model cannot be right about a typo. Fix the data first: it is cheaper than any model change and it also cleans the test score.',
            },
            {
              do: 'Remove the typos and refit',
              see: 'The validation MAE drops from $2,100 to $1,700 with no change to the model.',
            },
            {
              do: 'Compare error by make',
              ask: 'Luxury makes have three times the error of the rest but are 4% of the rows. What is a sensible next step?',
              replies: [
                'Collect more luxury examples or add a feature for trim, if it matters for the use',
                'Delete the luxury cars without saying so',
                'Ignore it and say nothing',
              ],
              right: 0,
              why: 'A rare slice with high error is a real limit. Decide whether it matters for the use. Improve it if it does, and say so on the model card in any case.',
            },
            {
              do: 'Ask Tavita to read the two curves',
              see: 'Tavita: "Training and validation are close and flattening. This is not overfitting. More rows or better features will help more than stronger regularization."',
            },
          ],
          record: 'In your own words: what are the first three things you would check when a model’s worst errors are all on a few rows?',
          after: 'Look first, then tune. Most of the gain came from the data, not the model.',
        },
      },
      { say: 'The error on average hides where it fails. Slice the errors by a column, such as make, age band or city, and compare the slices.' },
      {
        solve: {
          title: 'Which slice matters?',
          prompt: 'Over 1,000 validation rows the total absolute error is 12,000. The 50 oldest cars have an MAE of 30 each. What percent of all the error comes from those 50 cars?',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Total error of the slice: 50 × 30.',
            '1,500 divided by 12,000.',
          ],
          solution: '50 × 30 = 1,500. 1,500 / 12,000 = 0.125, so 12.5 percent. A slice can have a big error per row and still be a small part of the total, so weigh it against its share.',
          after: 'Error per row and total error are different questions. Ask both.',
        },
      },
      { say: 'Now improving. Change one thing at a time: a feature, a setting or a model. Re-run the same cross-validation, and write every result down.' },
      {
        say: 'Keep an experiment log. Without one you will not remember what you tried, and you will try it again.',
        board: {
          title: 'An experiment log',
          lines: [
            'v1 baseline model: CV mean 0.78, spread 0.04',
            'v2 add a feature: 0.79, spread 0.04 → noise, drop it',
            'v3 fix the typo rows: 0.83, spread 0.03 → keep',
            'v4 a random forest: 0.84, spread 0.03 → small gain',
            'Write the date and what you changed on every line',
          ],
        },
      },
      { say: 'A gain smaller than the spread is not a gain. Here, fixing the data moved the score more than any change of model could.' },
      {
        check: {
          ask: 'You add two features, switch to a forest, and fix typos in one go, and the score rises. What have you learned?',
          replies: [
            'The forest caused the gain',
            'The features caused the gain',
            'That the three together helped, but not which one did',
          ],
          right: 2,
          why: 'Changing several things at once hides which one mattered, and one of them may have hurt. One change per experiment, with a log, tells you what worked.',
        },
      },
      {
        say: 'There is a usual order for improvements, from cheap and likely to costly and unlikely. Follow it.',
        board: {
          title: 'Improvements, in a sensible order',
          lines: [
            'Fix the data: typos, duplicates, wrong labels',
            'Add one feature a person would obviously use',
            'Tune one setting with a small grid',
            'Try one other family of model',
          ],
        },
      },
      { say: 'More data is the other big lever. A learning curve, the score as the rows grow, tells you whether collecting more would help.' },
      { say: 'Stop when you meet your plan’s goal or when gains shrink under the spread. A finished simple model beats an unfinished clever one.' },
      { say: 'To see which inputs the model leans on, shuffle one column and score again. If the score drops a lot, it used it. This is permutation importance.' },
      {
        solve: {
          title: 'Permutation importance',
          prompt: 'The model scores 0.84 on validation. After shuffling the age column its score is 0.71. How much did the score drop?',
          answer: 0.13,
          tolerance: 0.005,
          hints: [
            'Subtract the shuffled score from the original.',
            '0.84 − 0.71.',
          ],
          solution: '0.84 − 0.71 = 0.13. Shuffling age costs 13 points, so the model leans heavily on age. A column whose shuffle costs nothing is one the model ignores.',
          after: 'Do this for every column and you have a ranked list of what the model uses.',
        },
      },
      {
        check: {
          ask: 'Age shows high permutation importance for car price. What can you say?',
          replies: [
            'The model relies on age, but that alone does not prove age causes price',
            'Age causes price changes, which is proven',
            'Age is a leak and must be dropped',
          ],
          right: 0,
          why: 'Importance shows what the model uses, not what causes the outcome. Age may stand in for wear or model year. Describe it as what the model relies on.',
        },
      },
      {
        note: {
          prompt: 'Write the first three lines of your experiment log: what you change first, why, and how you will know it helped.',
          example: 'v2: remove rows with price under $100 (typos). Why: they are the worst errors. Helped if CV mean rises by more than the spread.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One lesson left. Next you finish the project and learn to show it: the README, the model card, the résumé line and the interview story.' },
    ],
    recap: [
      'Sort the errors and read the worst twenty. Typos, thin groups and missing features show up fast.',
      'Slice the error by a column, and weigh each slice’s error per row against its share of the total.',
      'Change one thing at a time, re-run the same cross-validation, and keep an experiment log.',
      'Permutation importance shows what a model relies on, not what causes the outcome.',
    ],
    words: [
      { term: 'error analysis', means: 'reading a model’s worst mistakes to learn what to fix first' },
      { term: 'slice', means: 'a subgroup of the data, such as one make of car, scored on its own' },
      { term: 'experiment log', means: 'a dated list of every change tried and its score' },
      { term: 'permutation importance', means: 'how much a score falls when one column is shuffled' },
      { term: 'ablation', means: 'removing one part of a model or pipeline to see what it was worth' },
    ],
    homework: {
      deed: 'Find your model’s worst mistakes and make three logged improvements',
      how: '1. In your project notebook, make a table of the 20 validation rows with the largest absolute error. 2. Read them and write a line for each pattern you see (typos, a rare group, a missing feature). 3. Compute the error for two slices (for example by category or by a bin of one number). 4. Start an experiment log in a cell or a text file. 5. Make three changes, one at a time, re-running the same cross-validation, and log the mean and spread of each. 6. Compute permutation importance with scikit-learn and write two sentences on what it does and does not show.',
      link: 'https://scikit-learn.org/stable/modules/permutation_importance.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ai202-16',
    title: 'Your Project, Step 4: Finish It and Show It',
    minutes: 13,
    goals: [
      'Publish the project with a README, a model card and a clean repository',
      'Write one honest résumé line with the baseline beside the result',
      'Tell the project as a short interview story, and know what to learn next',
    ],
    steps: [
      {
        say: 'This is the finish. A project nobody can read or run is a private exercise. Today you turn yours into something you can show a stranger.',
        board: {
          title: 'AI 202 · Lesson 16: Finish and show it',
          lines: [
            'A notebook that runs from top to bottom',
            'A README a reader gets in two minutes',
            'A model card that is honest about limits',
            'A résumé line and a story you can defend',
          ],
        },
      },
      { say: 'A finished project has three layers: the notebook that does the work, the README that explains it fast, and the model card that admits its limits.' },
      {
        say: 'The README is the front door. Most readers never get past it, so it must answer the first questions fast.',
        board: {
          title: 'What the README holds',
          lines: [
            'Title and the one-sentence question',
            'Data: source, license, size; what you dropped',
            'Method: split, baseline, model, how you chose',
            'Results: a table with the baseline beside the model',
            'How to rerun it, and the limits',
          ],
        },
      },
      { say: 'Put one chart at the top: the baseline against your model, or the residuals. A reader decides in ten seconds whether to read on.' },
      {
        say: 'Before you publish, run a checklist. This is where people leak things they never meant to.',
        board: {
          title: 'Before you publish',
          lines: [
            'Restart and Run All: does it work?',
            'No keys, passwords or personal data anywhere',
            'The data’s license lets you share it, or link to it',
            'requirements.txt and fixed random seeds',
            'Every number in the README comes from the notebook',
          ],
        },
      },
      {
        check: {
          ask: 'Your folder holds a CSV with real people’s names and emails. What do you do before publishing?',
          replies: [
            'Publish it; the repository is small',
            'Remove the personal data and link to the public source instead',
            'Rename the file',
          ],
          right: 1,
          why: 'Never publish personal data you do not have the right to share, and a public repository is open to everyone. Link to the public source and keep private files out.',
        },
      },
      { say: 'On GitHub, a public repository is your portfolio. One short, clean repository with a good README beats ten messy ones.' },
      { say: 'Now words for a résumé. One line: a strong verb, what you built, the measure, and the baseline. Claim only what is true and what you can explain.' },
      {
        say: 'Here is a line built the honest way. Notice that the baseline sits right next to the result.',
        board: {
          title: 'A résumé line',
          lines: [
            'Built a scikit-learn model that predicts used-car prices',
            'MAE $1,500 against $5,500 for a plain-average baseline',
            'Scored on 800 listings held out from training',
            'Never invent numbers or claim more than you did',
          ],
        },
      },
      { say: 'The cut in error is a number a reader remembers. Work it out, so you can say it exactly.' },
      {
        solve: {
          title: 'Percent cut in error',
          prompt: 'The baseline’s MAE is $5,500 and the model’s MAE is $1,500. By what percent did the model cut the error? Round to one decimal.',
          answer: 72.7,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The error fell by 5,500 − 1,500.',
            '4,000 divided by 5,500.',
          ],
          solution: '(5,500 − 1,500) / 5,500 = 4,000 / 5,500 ≈ 0.727, so the model cuts the baseline’s error by about 72.7 percent. You could write "cut error by 73%".',
          after: 'Always say which baseline the percent is against.',
        },
      },
      { say: 'Be ready to explain every word on your résumé. An interviewer will ask what the baseline was, how you split, and what you would do next.' },
      {
        say: 'Tell the project as a short story. The same five beats work for an interview, a portfolio page or a conversation.',
        board: {
          title: 'The project in a minute',
          lines: [
            'The problem, in one sentence',
            'What you did, in order: split, baseline, model',
            'The result, with the baseline beside it',
            'One thing that went wrong and how you caught it',
            'What you would do next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "What went wrong?" What is the best answer?',
          replies: [
            'Nothing went wrong; the project was perfect',
            'The model was bad, but I did not look into it',
            'Typo prices skewed my first score; I found them in the worst errors and fixed them',
          ],
          right: 2,
          why: 'A specific mistake, how you found it and what you did shows you check your own work. That is what employers hope for in this field.',
        },
      },
      {
        code: {
          title: 'Résumé line and interview answer',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a two-sentence interview answer about what you learned and what you would do next. Use a number, name the baseline, and name your measure. Do not use hype words.',
          starter: 'Built a machine learning model.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Names the baseline', uses: 'baseline' },
            { name: 'Names a measure', uses: 'MAE|RMSE|precision|recall|F1|R²|R2|error|accuracy', flags: 'i' },
            { name: 'Says what you would do next or learned', uses: 'next|would|learned|lesson', flags: 'i' },
            { name: 'No hype words', lacks: 'revolutioni|cutting-edge|state-of-the-art|passionate|expert in', flags: 'i' },
          ],
          hints: [
            'Résumé line: a verb, what you built, the result with its measure, and the baseline in the same sentence.',
            'Then two sentences: what went wrong or what you learned, and what you would do next.',
            'Use real numbers from your own project. Here, invent plausible ones for practice.',
          ],
          solution: 'Built a regression model in Python with scikit-learn that predicts used-car prices, cutting error to $1,500 MAE from $5,500 for a plain-average baseline on 800 held-out listings. I split the data first, compared against a baseline, and checked my worst errors by hand. The biggest lesson was that two typo prices had distorted my first results, so next I would add a data check to the pipeline.',
          review: 'Look for one concrete résumé line with a verb, a result in a named measure and the baseline beside it, then an honest answer that names a real lesson and a next step. No exaggeration.',
          after: 'Now do it with your own real numbers. Employers trust specifics.',
        },
      },
      { say: 'What next? AI 301 covers neural networks and AI 304 building products. Add SQL for pulling data, and a second project on a different kind of data.' },
      {
        note: {
          prompt: 'Write two things you will do in the next month to keep this project alive: one improvement, and one way to share it.',
          example: 'Improve: add a second model and compare. Share: send the repository link to a friend who works with data and ask for feedback.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You began this class with a line and a loss. You finish it with a model you can explain, defend and show. That is a real skill. Well done.' },
    ],
    recap: [
      'Finish with a notebook that runs top to bottom, a README, and a model card with honest limits.',
      'Before publishing: no keys or personal data, a license that allows sharing, pinned versions and fixed seeds.',
      'A résumé line has a verb, what you built, the result in a measure, and the baseline beside it. Never invent numbers.',
      'Tell the project in five beats: problem, what you did, result with baseline, what went wrong, what next.',
    ],
    words: [
      { term: 'README', means: 'the front-door file of a project: what it is, its result and how to rerun it' },
      { term: 'repository', means: 'a project’s folder tracked by git and shared on a site such as GitHub' },
      { term: 'portfolio', means: 'a small set of finished projects you show to employers' },
      { term: 'résumé bullet', means: 'one line on a résumé naming what you did and the result' },
      { term: 'reproducible', means: 'able to be rerun by a stranger with the same result' },
    ],
    homework: {
      deed: 'Publish your project with a README, model card and résumé line',
      how: '1. Restart and Run All on your notebook and fix anything that breaks. 2. Remove keys, passwords and personal data; if your data is public, link to it instead of copying it unless its license allows sharing. 3. Write README.md: title, the question, the data and license, the method, a results table with the baseline beside the model, how to rerun, and the limits. 4. Add model_card.md (purpose and not-for, data, scores, limits, owner and date) and requirements.txt. 5. Create a free GitHub repository and upload the folder, or keep it private if you prefer. 6. Write one résumé line and a one-minute spoken story, and say it aloud once.',
      link: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories',
    },
  },
];

export const EXAM = [
  {
    ask: 'For the model y = 2x on the points (1, 2) and (3, 4), what is the mean squared error?',
    replies: ['2', '1', '0.5', '4'],
    right: 0,
    why: 'Predictions are 2 and 6. Errors: 0 and 2. Squares: 0 and 4. The average is 4 / 2 = 2.',
  },
  {
    ask: 'In gradient descent the slope of the loss at the current weight is −6. With a learning rate of 0.5 and the rule w ← w − rate × slope, what happens to w?',
    replies: ['It decreases by 3', 'It increases by 3', 'It stays the same', 'It increases by 6'],
    right: 1,
    why: 'rate × slope = 0.5 × (−6) = −3. Subtracting −3 adds 3. A negative slope means the loss falls as w grows, so w goes up.',
  },
  {
    ask: 'Training with a very large learning rate, the loss goes 4, 9, 20, 55 and keeps growing. What is the most likely problem?',
    replies: ['The learning rate is too small', 'The model is underfit', 'The learning rate is too large', 'The data is too clean'],
    right: 2,
    why: 'Steps that overshoot the bottom by more each time make the loss grow. Lowering the learning rate is the first fix.',
  },
  {
    ask: 'A fraud model on 10,000 transactions has 90 true positives, 10 false positives, 60 false negatives and 9,840 true negatives. What is its recall?',
    replies: ['0.90', '0.998', '0.99', '0.60'],
    right: 3,
    why: 'Recall = TP / (TP + FN) = 90 / (90 + 60) = 0.60. Accuracy is 0.993 and precision 0.90, which is why recall is the number to read here.',
  },
  {
    ask: 'A bank wants to catch as much fraud as possible, and an analyst reviews every flagged case. How should the threshold move?',
    replies: ['Higher, to maximize precision', 'Left alone; accuracy is enough', 'Lower, to raise recall', 'To exactly 0.5, always'],
    right: 2,
    why: 'Missing fraud is costly and a false alarm costs only a review. A lower threshold flags more, raising recall at some cost to precision.',
  },
  {
    ask: 'A model has training error 0.5 and validation error 0.6, while a simpler line has 6.0 and 6.2. What do you conclude about the simpler line?',
    replies: ['It is underfit', 'It is overfit', 'It has leaked data', 'It is the better model'],
    right: 0,
    why: 'High error on both training and validation, close together, means it is too simple to catch the pattern: underfit.',
  },
  {
    ask: 'Why keep a test set that you use only once, at the very end?',
    replies: ['It makes training faster', 'It is required by scikit-learn', 'The model needs it to learn', 'Choosing with it would make its score optimistic'],
    right: 3,
    why: 'Every choice made by looking at a set uses it up. A clean test set gives an honest final estimate of how the model handles new data.',
  },
  {
    ask: 'You standardize every feature using the mean of the whole dataset, then split into train and test. What is wrong?',
    replies: ['Nothing; this is standard practice', 'Test data influenced the training step, a small leak', 'The model will underfit', 'Standardizing is not allowed'],
    right: 1,
    why: 'The mean includes test rows, so information about the test set leaked into training. Split first, then fit the scaler on the training data only.',
  },
  {
    ask: 'A node has 5 yes and 5 no. What is its Gini impurity?',
    replies: ['0.5', '0.25', '1', '0'],
    right: 0,
    why: 'Gini = 1 − 0.5² − 0.5² = 0.5. An even mix is the most impure a two-label group can be.',
  },
  {
    ask: 'A grocery chain has purchase histories for a million shoppers and no labels. It wants groups of similar shoppers. Which approach fits?',
    replies: ['A decision tree', 'A random forest classifier', 'Clustering such as k-means', 'Mean squared error'],
    right: 2,
    why: 'There are no labels, so supervised methods have nothing to learn from. Clustering finds groups of similar shoppers, and people then judge whether they are useful.',
  },
  {
    ask: 'A plain-average baseline predicts 100 for every test house. The true prices are 90, 110 and 130. What is its MAE?',
    replies: ['About 16.7', 'About 10', 'About 30', 'About 23.3'],
    right: 0,
    why: 'The misses are 10, 10 and 30. Their sum is 50, and 50 / 3 is about 16.7. Any model you build has to beat that number to be worth using.',
  },
  {
    ask: 'You predict whether a student passes a course. Which column would leak the answer?',
    replies: ['Hours studied each week', 'Attendance in the first month', 'The grade in the prerequisite course', 'The final exam score'],
    right: 3,
    why: 'The final exam score is only known when the outcome is almost settled, so it would not exist at prediction time. The others are known earlier.',
  },
  {
    ask: 'A disease affects 1% of 10,000 people. A test finds 80% of the sick and wrongly flags 10% of the healthy. Roughly what share of its positives are really sick?',
    replies: ['About 80%', 'About 7%', 'About 50%', 'About 90%'],
    right: 1,
    why: '80 of the 100 sick are flagged, and so are 990 of the 9,900 healthy. Real positives are 80 of 1,070, about 7 percent. Rare conditions make most alarms false.',
  },
  {
    ask: 'A grid search tries 3 tree depths and 4 leaf sizes with 5-fold cross-validation. How many fits does the search run, not counting a final refit?',
    replies: ['12', '20', '60', '15'],
    right: 2,
    why: '3 × 4 = 12 combinations, and each is fitted on 5 folds, so 12 × 5 = 60 fits. Grids multiply quickly.',
  },
  {
    ask: 'An offer costs $4, saves 20% of customers who would leave, and a saved customer is worth $50. At what precision does a flagged customer break even?',
    replies: ['0.40', '0.08', '0.20', '0.50'],
    right: 0,
    why: 'Value per flagged customer is precision × 0.20 × $50 − $4, which is precision × 10 − 4. It is zero at precision 0.40.',
  },
  {
    ask: 'The top 200 customers a model flags contain 40 leavers. Overall 4% of customers leave. How many times likelier is a flagged customer to leave than a random one?',
    replies: ['2 times', '4 times', '8 times', '5 times'],
    right: 3,
    why: '40 of 200 is 20%. Divided by the overall 4%, that is 5. The ratio is called lift.',
  },
  {
    ask: 'A house-size feature had mean 50 and standard deviation 8 in training. This month’s mean is 62. How far has the input shifted, in training standard deviations?',
    replies: ['0.15', '1.5', '12', '6.2'],
    right: 1,
    why: '(62 − 50) / 8 = 12 / 8 = 1.5. A shift that large in an average is worth an alert and a look at the data feed.',
  },
  {
    ask: 'A team deletes the race column, yet the model still approves one group at half the rate of another. What is the most likely reason?',
    replies: ['A bug in the scaler', 'Pure chance, always', 'The model uses training data only', 'A proxy such as zip code still carries the information'],
    right: 3,
    why: 'A proxy tracks a sensitive trait even after the column is gone. Measuring results by group is how you find it, and removing a column alone does not fix it.',
  },
  {
    ask: 'You add features, switch models and fix typos all at once, and the score rises. What have you learned?',
    replies: ['The model switch caused the gain', 'The gain’s cause is unknown, since several things changed', 'The features caused the gain', 'Fixing typos caused the gain'],
    right: 1,
    why: 'Several changes at once hide which helped and whether one hurt. Change one thing at a time and keep an experiment log.',
  },
  {
    ask: 'Which résumé line is the most honest and useful?',
    replies: [
      'Built a cutting-edge AI that revolutionizes pricing',
      'Used machine learning',
      'Built a scikit-learn model for used-car prices: MAE $1,500 against $5,500 for a plain-average baseline',
      'Expert in all of machine learning after one project',
    ],
    right: 2,
    why: 'It names the tool, the task, the measure and the baseline, so a reader can judge it. The others are hype or tell the reader nothing.',
  },
];
