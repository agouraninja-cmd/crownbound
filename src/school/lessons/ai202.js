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
];
