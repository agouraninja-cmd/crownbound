// AI 301 — Deep Learning. Professor Ishaan Vaidyanathan, the Thinking Engine
// (the Lattice, Coppercrown). Neurons, layers and backpropagation; training in
// practice (batches, learning rates, GPUs); convolutional networks; sequence
// models and transfer learning. Its stations: 0 the demonstration table (a
// tiny network walked forward by hand), 1 the training bench (Tavita's curves,
// the dials), 2 the crystal lattice (a convolution filter and the layers).
// The slate runs JavaScript, so the PyTorch code is on the board, to read.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ai301-1',
    title: 'Neurons, Layers and Backpropagation',
    minutes: 14,
    goals: [
      'Compute the forward pass of a small network by hand',
      'Explain why layers need an activation function',
      'Use the chain rule to find how the loss changes with one weight',
    ],
    steps: [
      {
        say: 'Welcome back. You know linear models and gradient descent. Today we stack them, and learn how the error finds every weight in the stack.',
        board: {
          title: 'AI 301 · Lesson 1: Neurons and backprop',
          lines: [
            'Neuron: weighted sum, then an activation',
            'Layer: many neurons, one matrix multiply',
            'Forward pass: inputs to output',
            'Backward pass: error to every weight',
          ],
        },
      },
      { say: 'A neuron computes z = w·x + b, a weighted sum plus a bias, then passes z through an activation function f. The output is f(z).' },
      {
        say: 'Two activations to know. ReLU keeps positive numbers and zeros the negatives. Sigmoid squashes any number into the range 0 to 1.',
        board: {
          title: 'Two activations',
          lines: [
            'ReLU(z) = max(0, z) · ReLU(−3) = 0 · ReLU(2.5) = 2.5',
            'sigmoid(z) = 1 / (1 + e^(−z)) · always between 0 and 1',
            'sigmoid(0) = 0.5 · large z gives near 1, very negative near 0',
          ],
        },
      },
      { say: 'The weights and biases are the parameters, the numbers learning adjusts. A modern network has millions to billions of them.' },
      { say: 'A layer is many neurons side by side, all reading the same inputs. In linear algebra terms: h = f(Wx + b), with one row of W for each neuron.' },
      {
        check: {
          ask: 'A network stacks three layers but uses no activation functions at all. What can it represent?',
          replies: ['Only what a single linear layer can', 'Anything, since it has three layers', 'Only images'],
          right: 0,
          why: 'Multiplying matrices together gives one matrix. Three linear layers collapse into one linear layer. The activation between them is what makes depth worth having.',
        },
      },
      {
        say: 'Here is a tiny network. Two inputs, two ReLU neurons, one output neuron. Follow the numbers. This walk, input to output, is the forward pass.',
        board: {
          title: 'A forward pass',
          lines: [
            'x = (1, 2) · hidden weights (1, −1) and (0.5, 1) · bias (0, −1)',
            'z1 = 1·1 + (−1)·2 + 0 = −1 → ReLU → h1 = 0',
            'z2 = 0.5·1 + 1·2 − 1 = 1.5 → ReLU → h2 = 1.5',
            'Output y = 1·h1 + 2·h2 + 0.5 = 3.5',
          ],
        },
      },
      {
        solve: {
          title: 'A forward pass of your own',
          prompt: 'Inputs x = (2, 1). Hidden neuron 1: weights (1, 1), bias −1. Hidden neuron 2: weights (1, −3), bias 0. Both use ReLU. Output y = 3·h1 + 5·h2 − 1. What is y?',
          answer: 5,
          hints: [
            'Neuron 1: 1×2 + 1×1 − 1 = 2, and ReLU leaves it at 2.',
            'Neuron 2: 1×2 − 3×1 + 0 = −1, which ReLU makes 0. Now y = 3×2 + 5×0 − 1.',
          ],
          solution: 'z1 = 2 + 1 − 1 = 2, so h1 = 2. z2 = 2 − 3 = −1, ReLU gives h2 = 0. y = 3 × 2 + 5 × 0 − 1 = 5.',
          after: 'Notice neuron 2 contributed nothing this time. That will matter in a moment.',
        },
      },
      {
        code: {
          title: 'A Forward Pass in Code',
          kind: 'js',
          prompt: 'Turn the board’s network into code. PyTorch does this for you, but writing it once shows there is no magic inside.\n\n`relu(z)` — gives `z` when it is positive, and `0` otherwise.\n\n`neuron(x, w, b)` — the weighted sum of the inputs `x` with the weights `w` (arrays of the same length), plus the bias `b`, passed through `relu`.\n\n`forward(x)` — the whole network: the two hidden neurons are already written; return the output `1 * h1 + 2 * h2 + 0.5`, with no ReLU on the output. `forward([1, 2])` should give `3.5`.',
          starter: `// The network from the board:
// hidden neuron 1: weights [1, -1], bias 0
// hidden neuron 2: weights [0.5, 1], bias -1
// output: y = 1*h1 + 2*h2 + 0.5 (no ReLU on the output)

function relu(z) {
  return z; // keep positives, make negatives 0
}

function neuron(x, w, b) {
  // the weighted sum w·x + b, then relu
  return 0;
}

function forward(x) {
  const h1 = neuron(x, [1, -1], 0);
  const h2 = neuron(x, [0.5, 1], -1);
  return 0; // the output neuron
}

console.log(forward([1, 2]));
`,
          tests: [
            { name: 'relu(-3) is 0', run: 'relu(-3)', expect: 0 },
            { name: 'relu(2.5) is 2.5', run: 'relu(2.5)', expect: 2.5 },
            { name: 'neuron([2, 1], [1, 1], -1) is 2', run: 'neuron([2, 1], [1, 1], -1)', expect: 2 },
            { name: 'a negative sum is clamped: neuron([3, -1], [2, 4], -3) is 0', run: 'neuron([3, -1], [2, 4], -3)', expect: 0 },
            { name: 'neuron works for three inputs too', run: 'neuron([1, 2, 3], [1, 1, 1], 0)', expect: 6 },
            { name: 'forward([1, 2]) is 3.5, as on the board', run: 'forward([1, 2])', expect: 3.5 },
            { name: 'forward([3, 0]) is 4.5', run: 'forward([3, 0])', expect: 4.5 },
            { name: 'forward([0, 0]) is just the output bias, 0.5', run: 'forward([0, 0])', expect: 0.5 },
          ],
          hints: [
            '`relu` is one line: `Math.max(0, z)` keeps the bigger of 0 and z.',
            'In `neuron`, start a total at `b`, then loop over the inputs adding `w[i] * x[i]`. Return `relu(total)`.',
            '`forward` ends with `return 1 * h1 + 2 * h2 + 0.5;` — and `neuron` is `let z = b; for (let i = 0; i < x.length; i++) z += w[i] * x[i]; return relu(z);`',
          ],
          solution: `function relu(z) {
  return Math.max(0, z);
}

function neuron(x, w, b) {
  let z = b;
  for (let i = 0; i < x.length; i++) {
    z += w[i] * x[i];
  }
  return relu(z);
}

function forward(x) {
  const h1 = neuron(x, [1, -1], 0);
  const h2 = neuron(x, [0.5, 1], -1);
  return 1 * h1 + 2 * h2 + 0.5;
}

console.log(forward([1, 2]));
`,
          after: 'That is a forward pass. A real network is the same loop with millions of weights, done as matrix multiplies on a GPU.',
        },
      },
      {
        lab: {
          title: 'Walking a signal through, then back',
          at: 0,
          intro: 'Come to the demonstration table. A small network of brass dials and lamps carries the board’s numbers. We run it, then ask which dial to turn.',
          steps: [
            {
              do: 'Send x = (1, 2) forward',
              see: 'The first hidden lamp stays dark: it received −1 and ReLU clamped it to 0. The second glows at 1.5. The output dial reads 3.5.',
            },
            {
              do: 'Compare with the target of 2',
              see: 'The target is 2 and the output is 3.5. The error is 1.5. Squared, the loss is 2.25. The output is too high.',
            },
            {
              do: 'Nudge the weight on the dark lamp',
              ask: 'That weight multiplies the dark lamp’s output, which is 0. Nudge it. What happens to the output?',
              replies: ['It does not change at all', 'The output rises', 'The output falls'],
              right: 0,
              why: 'Anything times zero is zero, so this weight has no effect right now, and its gradient is zero. A neuron stuck at zero gives its weights nothing to learn from.',
            },
            {
              do: 'Nudge the weight on the glowing lamp',
              ask: 'The output is too high. That weight multiplies 1.5. Which way should it turn?',
              replies: ['Down, to lower the output', 'Up, to raise the output', 'Leave it'],
              right: 0,
              why: 'Raising that weight raises the output, which is already too high, so turn it down. Backpropagation finds this direction, and how much, for every weight at once.',
            },
          ],
          record: 'In your own words: why does a weight on a neuron that outputs zero not learn anything on that example?',
          after: 'A neuron that is dark for every input is a dead ReLU. Its slope there is 0, so nothing feeding it learns, and it cannot recover.',
        },
      },
      { say: 'We know the output is too high. We need to know which of the weights to blame, and by how much. Doing that by trial would take forever.' },
      { say: 'Now the how. We need the slope of the loss with respect to each weight. The chain rule turns one hard slope into a product of easy ones.' },
      {
        say: 'Chain rule: if the loss depends on y, and y depends on a weight w, then dL/dw = dL/dy × dy/dw. Walk backward and multiply the slopes.',
        board: {
          title: 'Backprop on the board example',
          lines: [
            'Loss L = (y − t)² with t = 2, y = 3.5',
            'dL/dy = 2(y − t) = 2(1.5) = 3',
            'y = 1·h1 + 2·h2 + 0.5, so dy/dw2 = h2 = 1.5',
            'dL/dw2 = 3 × 1.5 = 4.5 · dL/dw1 = 3 × 0 = 0',
            'Update with rate 0.1: w2 ← 2 − 0.1 × 4.5 = 1.55',
          ],
        },
      },
      { say: 'That is backpropagation: run the forward pass, then sweep backward through the layers, multiplying slopes. Libraries do it for you, exactly.' },
      {
        solve: {
          title: 'One gradient by the chain rule',
          prompt: 'In your network above, y = 5 and the target is 2, with loss (y − t)². The output weight on h1 is 3, and h1 = 2. What is dL/dw for that weight?',
          answer: 12,
          hints: [
            'dL/dy = 2 × (y − target) = 2 × (5 − 2).',
            'dL/dy = 6. Then dy/dw = h1 = 2. Multiply: 6 × 2.',
          ],
          solution: 'dL/dy = 2(5 − 2) = 6. Since y = 3·h1 + …, dy/dw = h1 = 2. So dL/dw = 6 × 2 = 12. A step of rate 0.01 moves that weight from 3 to 3 − 0.12 = 2.88.',
          after: 'A positive gradient: the loss rises as that weight rises, so the update lowers it.',
        },
      },
      {
        say: 'In PyTorch you write only the forward pass. Calling loss.backward() runs backpropagation and fills in every weight’s gradient.',
        board: {
          title: 'The same kind of network in PyTorch',
          code: 'import torch.nn as nn\n\nmodel = nn.Sequential(\n    nn.Linear(2, 2),\n    nn.ReLU(),\n    nn.Linear(2, 1),\n)\n# after a forward pass and a loss:\nloss.backward()   # gradients of every weight',
        },
      },
      {
        check: {
          ask: 'On one example, a hidden neuron’s output is 0 because ReLU clamped it. What is the gradient of the loss with respect to the weight just after it?',
          replies: ['Zero, because that weight multiplies a zero', 'The same as the error', 'It cannot be computed'],
          right: 0,
          why: 'dL/dw = dL/dy × h, and h is 0, so the product is 0. The weight does not change on this example.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does backpropagation compute, and how?',
          look: ['gradient', 'chain rule', 'backward', 'loss', 'weight'],
          model: 'Backpropagation computes how the loss changes with every weight in the network. It runs the forward pass, then sweeps backward through the layers, using the chain rule to multiply the slopes along the way. Gradient descent then uses those slopes to update the weights.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: training a real network takes craft. Batches, learning rates, and why everyone owns a graphics card.' },
    ],
    recap: [
      'A neuron is f(w·x + b). A layer is h = f(Wx + b). Without an activation function, stacked layers collapse into one.',
      'The forward pass turns inputs into an output and a loss. ReLU zeroes negatives; sigmoid squashes into 0 to 1.',
      'Backpropagation uses the chain rule to get dL/dw for every weight, sweeping backward: dL/dw = dL/dy × dy/dw.',
      'A weight whose neuron outputs zero has zero gradient on that example. A neuron stuck at zero is a dead ReLU.',
    ],
    words: [
      { term: 'activation function', means: 'a nonlinear function applied to a neuron’s sum, such as ReLU or sigmoid' },
      { term: 'ReLU', means: 'max(0, z): passes positive values and zeroes negative ones' },
      { term: 'forward pass', means: 'computing a network’s output and loss from its inputs' },
      { term: 'backpropagation', means: 'finding every weight’s gradient by applying the chain rule backward through the network' },
      { term: 'chain rule', means: 'the slope of a nested function is the product of the slopes of its parts' },
      { term: 'dead ReLU', means: 'a ReLU neuron that outputs zero for every input, so its weights stop learning' },
    ],
    homework: {
      deed: 'Check backpropagation against PyTorch by hand',
      how: 'In a Python notebook or Colab, make x = (1.0, 2.0) and the two-layer network from the board with those weights. Compute the output and the gradient of the loss with respect to the output weights by hand, then run loss.backward() and print each weight’s .grad. They should match your hand numbers.',
      link: 'https://pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ai301-2',
    title: 'Training in Practice: Batches, Learning Rates, GPUs',
    minutes: 13,
    goals: [
      'Count epochs, batches and updates for a dataset',
      'Write the five lines of a PyTorch training step and say what each does',
      'Diagnose a training run from its loss curves',
    ],
    steps: [
      {
        say: 'Last time you took one gradient step. A real network takes millions. This is the craft: how to run that loop without wasting a week of compute.',
        board: {
          title: 'AI 301 · Lesson 2: Training in practice',
          lines: [
            'Epoch: one pass over all the training data',
            'Batch: the few examples used for one update',
            'Learning rate and optimizer: how big, how smart',
            'GPU: why it is fast',
          ],
        },
      },
      { say: 'You could compute the gradient on all the data for each update. With a million images that is slow and the memory will not fit.' },
      { say: 'Instead you take a mini-batch: a small random handful, say 64 examples. Its gradient is a noisy estimate of the full one, and nearly as useful.' },
      {
        say: 'One pass through the whole dataset is an epoch. One batch is one update. So an epoch holds as many updates as there are batches.',
        board: {
          title: 'Counting updates',
          lines: [
            'updates per epoch = ceil(examples / batch size)',
            '50,000 examples, batch 100: 500 updates per epoch',
            'Total updates = updates per epoch × epochs',
            'The last batch may be smaller; ceil counts it',
          ],
        },
      },
      {
        solve: {
          title: 'How many updates?',
          prompt: 'A dataset has 50,000 examples and the batch size is 64. How many updates happen in 10 epochs? (Count a final smaller batch as an update.)',
          answer: 7820,
          hints: [
            'First, updates per epoch: 50,000 ÷ 64 = 781.25, so round up.',
            '782 updates per epoch, times 10 epochs.',
          ],
          solution: '50,000 ÷ 64 = 781.25, and the last, partial batch still makes an update, so 782 per epoch. Over 10 epochs: 782 × 10 = 7,820 updates.',
          after: 'Every one of those is a forward pass, a backward pass and a weight update.',
        },
      },
      {
        say: 'Here is the training step. It is five lines, and nearly every PyTorch project has it. Read each line and say what it does.',
        board: {
          title: 'The training step',
          code: 'for x, y in loader:        # one batch\n    opt.zero_grad()        # clear old gradients\n    loss = loss_fn(model(x), y)   # forward\n    loss.backward()        # backprop\n    opt.step()             # update weights',
        },
      },
      { say: 'The zero_grad line matters. PyTorch adds new gradients onto old ones. Forget to clear them and every step is wrong in a way that looks fine.' },
      {
        check: {
          ask: 'A student leaves out opt.zero_grad() from the loop. What happens?',
          replies: ['Gradients pile up across batches, so updates are wrong', 'Training is faster and otherwise identical', 'PyTorch raises an error'],
          right: 0,
          why: 'Gradients accumulate by design. Without clearing, each update uses the sum of this batch and all earlier ones. The loss may drift oddly, with no error message.',
        },
      },
      {
        code: {
          title: 'The Training Loop, by Hand',
          kind: 'js',
          prompt: 'Write the training loop in plain JavaScript, for a model with one weight: it predicts `w * x`, and the data lies on the line y = 3x, so training should find `w = 3`. The loss on one example is (w·x − y)², and its slope with respect to `w` is `2 * (w * x - y) * x`.\n\nFinish `train(data, batchSize, lr, epochs)`. For every batch: set `grad` back to 0 (that is `zero_grad`), add up the slope over the batch’s examples, divide by the number of examples in the batch, then step: `w = w - lr * grad`, and add 1 to `updates`. Return `{ w, updates }`.\n\nThe last batch of an epoch may be smaller; it still counts as an update.',
          starter: `// Points on the line y = 3x. The model predicts w * x.
const data = [[1, 3], [2, 6], [3, 9], [4, 12], [5, 15]];

function train(data, batchSize, lr, epochs) {
  let w = 0;
  let updates = 0;
  let grad = 0;
  for (let epoch = 0; epoch < epochs; epoch++) {
    for (let start = 0; start < data.length; start += batchSize) {
      const batch = data.slice(start, start + batchSize);
      // 1. zero the gradient
      // 2. for each [x, y] in the batch, add 2 * (w*x - y) * x
      // 3. average: divide by the batch's length
      // 4. step: w = w - lr * grad, and count the update
    }
  }
  return { w, updates };
}

console.log(train(data, 2, 0.01, 50));
`,
          tests: [
            { name: 'one epoch, 5 examples in batches of 2: 3 updates', run: 'train(data, 2, 0.01, 1).updates', expect: 3 },
            { name: 'ten epochs: 30 updates', run: 'train(data, 2, 0.01, 10).updates', expect: 30 },
            { name: 'after one epoch at rate 0.01, w is about 1.93', run: 'Math.round(train(data, 2, 0.01, 1).w * 100) / 100', expect: 1.93 },
            { name: 'after 50 epochs it has learned w = 3', run: 'Math.round(train(data, 2, 0.01, 50).w * 1000) / 1000', expect: 3 },
            { name: 'batch size 5 (all the data) also learns w = 3', run: 'Math.round(train(data, 5, 0.01, 100).w * 1000) / 1000', expect: 3 },
            { name: 'a rate of 0.1 is too big: w blows up', run: 'Math.abs(train(data, 2, 0.1, 20).w) > 1000', expect: true },
          ],
          hints: [
            'Inside the batch loop, the first line is `grad = 0;` — without it, every batch adds onto the last one’s gradient.',
            'Loop over the batch with `for (const [x, y] of batch) grad += 2 * (w * x - y) * x;` — each item is a pair, and `[x, y]` takes it apart: `x` is its first number, `y` its second. Then `grad = grad / batch.length;`.',
            'Finish the batch with `w = w - lr * grad;` and `updates++;`. Four short lines in all: zero, add up, average, step.',
          ],
          solution: `// Points on the line y = 3x. The model predicts w * x.
const data = [[1, 3], [2, 6], [3, 9], [4, 12], [5, 15]];

function train(data, batchSize, lr, epochs) {
  let w = 0;
  let updates = 0;
  let grad = 0;
  for (let epoch = 0; epoch < epochs; epoch++) {
    for (let start = 0; start < data.length; start += batchSize) {
      const batch = data.slice(start, start + batchSize);
      grad = 0;
      for (const [x, y] of batch) {
        grad += 2 * (w * x - y) * x;
      }
      grad = grad / batch.length;
      w = w - lr * grad;
      updates++;
    }
  }
  return { w, updates };
}

console.log(train(data, 2, 0.01, 50));
`,
          after: 'Zero, forward and loss, backward, step: the same four beats as the PyTorch loop. Try rate 0.1 and watch w explode, just as the loss turns nan.',
        },
      },
      { say: 'The optimizer decides how to use the gradient. Plain SGD steps straight down. Adam keeps running averages of gradients and scales each weight’s step.' },
      { say: 'Adam with a learning rate of 0.001 works as a first try on many problems, and it is PyTorch’s default for Adam. It is a start, never a law.' },
      {
        lab: {
          title: 'The dials on the training bench',
          at: 1,
          intro: 'Come to the training bench. Tavita has a real network training on 50,000 images, with dials for the learning rate and batch size, and live curves.',
          steps: [
            {
              do: 'Train with Adam at a learning rate of 0.001',
              see: 'The training loss falls steadily and the accuracy climbs. This is what a healthy run looks like.',
            },
            {
              do: 'Raise the learning rate to 1.0',
              see: 'The loss leaps up, swings wildly, and then the screen shows nan, "not a number". The weights have blown up.',
            },
            {
              do: 'Decide the first fix',
              ask: 'The loss reads nan. What should you try first?',
              replies: ['Train for more epochs', 'Lower the learning rate by 10 times', 'Make the network bigger'],
              right: 1,
              why: 'A loss that explodes or turns nan usually means steps that are too big. Cut the learning rate first, and look at the data for bad values if it persists.',
            },
            {
              do: 'Set batch size to 500 and train',
              ask: 'With 50,000 examples and batch size 500, how many updates per epoch?',
              replies: ['500', '50,000', '100'],
              right: 2,
              why: '50,000 ÷ 500 = 100 updates. Bigger batches give a smoother curve and fewer updates per epoch. Small batches give a noisier curve and more updates.',
            },
            {
              do: 'Watch the validation curve',
              see: 'Training loss keeps falling. The validation loss falls, flattens, and starts rising. Tavita saves the weights from the lowest point: early stopping.',
            },
          ],
          record: 'In your own words: what does each dial do, and what would you look at to decide when to stop training?',
          after: 'Loss curves are the dashboard of deep learning. Read them every run.',
        },
      },
      {
        check: {
          ask: 'You train on 6,400 examples with batch size 64 for 5 epochs. How many weight updates happen?',
          replies: ['500', '6,400', '100', '32,000'],
          right: 0,
          why: '6,400 ÷ 64 = 100 updates per epoch, and 5 epochs make 500. The batch size, not the dataset size, decides how many updates there are.',
        },
      },
      { say: 'A word on inputs. Scale them to a similar range, such as pixel values divided by 255, so no input dominates and the learning rate suits all of them.' },
      {
        say: 'Why a GPU? The heart of a network is matrix multiplication, and thousands of simple cores can do the many small multiplications at once.',
        board: {
          title: 'Why GPUs',
          lines: [
            'A layer is a matrix multiply: millions of independent multiplies',
            'A CPU has a few strong cores; a GPU has thousands of simple ones',
            'GPU memory limits batch size and model size',
            'In PyTorch: model.to("cuda") and x.to("cuda")',
          ],
        },
      },
      { say: 'No GPU of your own? Google Colab offers a free GPU for a limited time, and that is enough for everything in this class.' },
      {
        explain: {
          ask: 'In your own words: what do batch size and learning rate each change about training?',
          look: ['batch', 'noisy', 'updates', 'step', 'learning rate', 'diverge'],
          model: 'Batch size sets how many examples feed each update: small batches give noisy gradients and more updates per epoch, large ones give smoother gradients and fewer updates. The learning rate sets the size of each step: too small is slow, too large makes the loss swing or blow up.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: images. A plain network treats a photo as a long list of numbers. A convolutional network treats it as a picture.' },
    ],
    recap: [
      'An epoch is one pass over the data. A batch is the few examples behind one update. Updates per epoch = ceil(examples ÷ batch size).',
      'The training step: zero_grad, forward and loss, backward, step. Skipping zero_grad lets gradients pile up.',
      'A loss that explodes or turns nan usually means the learning rate is too big. Validation loss rising means stop.',
      'GPUs are fast because layers are matrix multiplies, which thousands of simple cores do at once.',
    ],
    words: [
      { term: 'epoch', means: 'one full pass through the training data' },
      { term: 'batch size', means: 'the number of examples used for one update' },
      { term: 'optimizer', means: 'the rule that turns gradients into weight updates, such as SGD or Adam' },
      { term: 'Adam', means: 'an optimizer that keeps running averages of gradients and adapts the step per weight' },
      { term: 'early stopping', means: 'stopping training at the lowest validation loss' },
      { term: 'GPU', means: 'a chip with thousands of simple cores, fast at the matrix math networks need' },
    ],
    homework: {
      deed: 'Train a small network on FashionMNIST in Colab',
      how: 'Open Google Colab and switch the runtime to a GPU. Follow the PyTorch "Quickstart" tutorial to train a network on FashionMNIST. Then change one dial at a time: the learning rate (0.0001, 0.001, 0.1), the batch size (16, 64, 512). Note how each changes the loss curve and the time per epoch.',
      link: 'https://pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ai301-3',
    title: 'Convolutional Networks: Teaching a Machine to See',
    minutes: 14,
    goals: [
      'Apply a convolution filter to an image patch by hand',
      'Compute output sizes and parameter counts for a convolutional layer',
      'Explain why a CNN suits images better than a plain network',
    ],
    steps: [
      {
        say: 'A small photo, 28 by 28 pixels, is 784 numbers. A plain network learns each pixel position separately. That wastes almost everything.',
        board: {
          title: 'AI 301 · Lesson 3: Convolutional networks',
          lines: [
            'Filter: a small grid of weights slid over the image',
            'Output size = input − filter + 1 (no padding, stride 1)',
            'Pooling: shrink the picture, keep the strongest signal',
            'Early layers: edges · later layers: parts and objects',
          ],
        },
      },
      { say: 'A cat’s ear is a cat’s ear whether it is at the left or the right of the picture. We want the network to learn it once, and find it anywhere.' },
      {
        say: 'A convolution does that. A small filter, say 3 by 3 weights, slides across the image. At each spot it multiplies and adds, giving one output number.',
        board: {
          title: 'A filter that finds vertical edges',
          lines: [
            'Filter rows: (−1, 0, 1) (−1, 0, 1) (−1, 0, 1)',
            'Flat patch, all pixels 5: each row gives −5 + 0 + 5 = 0',
            'Patch rows (10, 10, 0): each row gives −10 → total −30',
            'Big output = an edge here; zero = nothing',
          ],
        },
      },
      { say: 'Slide it across the whole picture and you get a map of where that edge appears. One filter makes one map. Many filters make many maps.' },
      { say: 'The same nine weights are used at every position. That is weight sharing, and it is why a convolutional layer has so few parameters.' },
      { say: 'And the filter is not designed. Its nine numbers are learned by backpropagation, like any weights. The network invents the edge detectors it needs.' },
      {
        lab: {
          title: 'A filter and the layers it builds',
          at: 2,
          intro: 'Come to the crystal lattice. It shows a filter sliding over a patch of pixels, and then the layers of a trained network lighting up.',
          steps: [
            {
              do: 'Lay the edge filter on a flat patch',
              see: 'All nine pixels read 5. The filter multiplies and adds: each row gives −5 + 0 + 5 = 0. The output crystal stays dark.',
            },
            {
              do: 'Lay it on an edge patch',
              see: 'Each row of the patch reads 10, 10, 0, so each row gives −10. The total is −30. The crystal flashes: an edge between bright and dark.',
            },
            {
              do: 'Try a patch with rows 0, 10, 10',
              ask: 'The edge is flipped: dark on the left, bright on the right. What does the same filter output?',
              replies: ['−30', '0', '30'],
              right: 2,
              why: 'Each row gives −0 + 0 + 10 = 10, and three rows make 30. The sign tells which side is brighter. Different filters find different edges and textures.',
            },
            {
              do: 'Feed a photo to a trained network',
              see: 'The first layer lights up in edges at many angles. The middle layers light for textures, curves and corners. Near the top, shapes like eyes and wheels respond.',
            },
          ],
          record: 'In your own words: what does a convolutional filter detect, and who decides what it detects?',
          after: 'Edges, then parts, then objects. Depth builds simple features into complex ones.',
        },
      },
      {
        say: 'Output size matters when you plan a network. A filter of size k on an input of size n, with stride 1 and no padding, gives an output of n − k + 1.',
        board: {
          title: 'Sizes and parameters',
          lines: [
            'Output size = n − k + 1 (stride 1, no padding)',
            '28 input, 3×3 filter, no padding: 26',
            'Parameters = filters × (k × k × input channels + 1)',
            '8 filters, 3×3, 1 channel: 8 × (9 + 1) = 80',
          ],
        },
      },
      {
        solve: {
          title: 'Output size of a convolution',
          prompt: 'A 28 × 28 image goes through a 5 × 5 filter, stride 1, no padding. How wide is the output? (One number: the side length.)',
          answer: 24,
          hints: [
            'Use output = n − k + 1 for stride 1 and no padding.',
            '28 − 5 + 1.',
          ],
          solution: 'Output = n − k + 1 = 28 − 5 + 1 = 24. The output is 24 × 24.',
          after: 'The filter cannot hang over the edge, so the picture shrinks by k − 1.',
        },
      },
      {
        code: {
          title: 'Slide a Filter Across an Image',
          kind: 'js',
          prompt: 'Write `convolve(image, filter)`: the convolution a CNN layer does, with stride 1 and no padding. `image` is an array of rows of numbers (it may be taller than it is wide); `filter` is a square, `k` by `k`.\n\nFor every place the filter fits, with its top-left corner at row `r` and column `c`, multiply each filter number by the pixel under it and add them all up. Return the outputs as an array of rows: `image.length - k + 1` rows, each of `image[0].length - k + 1` numbers.\n\nDo not flip the filter — deep-learning libraries lay it on as it is. `convolve(patch, edge)` should give `[[-30]]`.',
          starter: `const edge = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
const patch = [[10, 10, 0], [10, 10, 0], [10, 10, 0]];

function convolve(image, filter) {
  const k = filter.length;
  const out = [];
  // for each top-left corner (r, c) where the filter fits:
  //   multiply the k × k pixels under it by the filter's numbers,
  //   add them up, and put the sum in row r, column c of out
  return out;
}

console.log(convolve(patch, edge)); // [[-30]]
`,
          tests: [
            { name: 'the edge patch gives [[-30]]', run: 'convolve(patch, edge)', expect: [[-30]] },
            { name: 'a flat patch gives [[0]]', run: 'convolve([[5, 5, 5], [5, 5, 5], [5, 5, 5]], edge)', expect: [[0]] },
            {
              name: 'a 4 × 4 image with a dark-to-bright edge gives 2 × 2 of 27',
              run: 'convolve([[0, 0, 9, 9], [0, 0, 9, 9], [0, 0, 9, 9], [0, 0, 9, 9]], edge)',
              expect: [[27, 27], [27, 27]],
            },
            {
              name: 'a 4-row, 3-column image and a 2 × 2 filter give 3 rows of 2',
              run: 'convolve([[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]], [[0, 1], [2, 0]])',
              expect: [[10, 13], [19, 22], [28, 31]],
            },
            { name: 'patch and edge are unchanged', run: '[patch, edge]', expect: [[[10, 10, 0], [10, 10, 0], [10, 10, 0]], [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]] },
          ],
          hints: [
            'The outer two loops pick the corner: `r` from 0 while `r <= image.length - k`, and `c` from 0 while `c <= image[0].length - k`.',
            'Two inner loops walk the filter: for `i` and `j` from 0 to `k - 1`, add `filter[i][j] * image[r + i][c + j]` to a sum.',
            'Build each output row as an array: `const row = [];` before the `c` loop, `row.push(sum)` after the inner loops, and `out.push(row)` after the `c` loop.',
          ],
          solution: `const edge = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
const patch = [[10, 10, 0], [10, 10, 0], [10, 10, 0]];

function convolve(image, filter) {
  const k = filter.length;
  const out = [];
  for (let r = 0; r <= image.length - k; r++) {
    const row = [];
    for (let c = 0; c <= image[0].length - k; c++) {
      let sum = 0;
      for (let i = 0; i < k; i++) {
        for (let j = 0; j < k; j++) {
          sum += filter[i][j] * image[r + i][c + j];
        }
      }
      row.push(sum);
    }
    out.push(row);
  }
  return out;
}

console.log(convolve(patch, edge)); // [[-30]]
`,
          after: 'Four loops, and you have the heart of every image network. nn.Conv2d does exactly this, for many filters and channels at once, on a GPU.',
        },
      },
      {
        say: 'Padding adds a border of zeros. A 3 by 3 filter with 1 pixel of padding keeps the size. Stride is how far the filter jumps each step.',
        board: {
          title: 'Padding and stride',
          lines: [
            'Padding: a border of zeros added around the input',
            'Stride: how many pixels the filter jumps each step',
            'Output size = (n − k + 2·padding) / stride + 1',
            '28 input, 3×3 filter, padding 1, stride 1: 28',
          ],
        },
      },
      {
        solve: {
          title: 'Count a layer’s parameters',
          prompt: 'A convolutional layer has 16 filters of size 3 × 3, and its input is a color image with 3 channels. Each filter has one bias. How many parameters does the layer have?',
          answer: 448,
          hints: [
            'One filter has 3 × 3 × 3 weights, because it covers every input channel.',
            'That is 27 weights plus 1 bias, 28 per filter. Multiply by 16.',
          ],
          solution: 'One filter: 3 × 3 × 3 = 27 weights, plus 1 bias, is 28. Sixteen filters: 16 × 28 = 448 parameters. A dense layer from a 28×28 image to 100 neurons would need 78,500.',
          after: 'Weight sharing is why a CNN can look at big pictures with a small number of parameters.',
        },
      },
      {
        check: {
          ask: 'Why does a convolutional layer need far fewer parameters than a dense layer on the same image?',
          replies: ['It ignores most of the image', 'The same small filter is shared across every position', 'It uses a GPU'],
          right: 1,
          why: 'One filter’s few weights are reused at every spot, so the count depends on the filter size, not the image size. It does not ignore the image: it scans all of it.',
        },
      },
      { say: 'Pooling shrinks the picture. Max pooling, 2 by 2, keeps the largest number in every 2 by 2 block, so 24 by 24 becomes 12 by 12.' },
      {
        say: 'Put it together. Convolution and ReLU, then pooling, repeated, then flatten and a dense layer for the answer. This is the classic image network.',
        board: {
          title: 'A small CNN in PyTorch',
          code: 'model = nn.Sequential(\n    nn.Conv2d(1, 8, kernel_size=3),  # 28 to 26\n    nn.ReLU(),\n    nn.MaxPool2d(2),                 # 26 to 13\n    nn.Flatten(),\n    nn.Linear(8*13*13, 10),   # 10 classes\n)',
        },
      },
      {
        check: {
          ask: 'You show a CNN trained only on daytime photos a set of night photos and it does badly. What is the most direct fix?',
          replies: ['Add night photos to the training data', 'Use a bigger learning rate', 'Remove the pooling layers'],
          right: 0,
          why: 'A network learns from what it sees. Photos unlike its training data are outside its experience. More varied data, or augmentation like brightness changes, is the standard fix.',
        },
      },
      { say: 'Augmentation makes more data from the data you have: flip, crop, rotate, change the brightness. Each copy is a fresh example with the same label.' },
      {
        note: {
          prompt: 'Write the three ideas that make a CNN good at images, each in one line of your own.',
          example: 'Filters slide across the picture to find the same feature anywhere. The same weights are shared, so there are few parameters. Layers stack, so edges build up into parts and objects.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: text and sound arrive in order, and the order matters. Sequence models, and then how to avoid training everything from nothing.' },
    ],
    recap: [
      'A convolution slides a small learned filter over the image. The same weights are used at every position.',
      'Output size = (n − k + 2·padding) / stride + 1. Parameters = filters × (k × k × channels + 1).',
      'Pooling shrinks the picture, keeping the strongest responses. Deeper layers respond to more complex shapes.',
      'Weight sharing makes CNNs small and good at images. Augmentation stretches the data you have.',
    ],
    words: [
      { term: 'convolution', means: 'sliding a small filter over an input, multiplying and adding at each spot (as deep-learning libraries do it)' },
      { term: 'filter', means: 'a small grid of learned weights that detects one pattern, such as an edge' },
      { term: 'stride', means: 'how many pixels the filter moves at each step' },
      { term: 'padding', means: 'a border of zeros added around the input so the output keeps its size' },
      { term: 'pooling', means: 'shrinking a feature map by keeping the largest value in each small block' },
      { term: 'data augmentation', means: 'making extra training examples by flipping, cropping or otherwise changing the ones you have' },
    ],
    homework: {
      deed: 'Hand-run an edge filter on a tiny image, then in code',
      how: 'On paper, make a 6 by 6 grid of numbers: 0 on the left three columns and 9 on the right three. Slide the vertical edge filter (−1 0 1 in each row) across it by hand and write the 4 by 4 output. Then repeat it in Python with numpy or scipy.signal.correlate2d and check you agree.',
      link: 'https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ai301-4',
    title: 'Sequence Models and Transfer Learning',
    minutes: 14,
    goals: [
      'Explain how a recurrent network carries memory along a sequence',
      'Say why long sequences were hard, and what LSTMs changed',
      'Fine-tune a pretrained network: what to freeze, what to replace, what rate',
    ],
    steps: [
      {
        say: 'Sentences, music, heartbeats, stock ticks: data that arrives in order. Order matters, and the length varies. A plain network has no place for that.',
        board: {
          title: 'AI 301 · Lesson 4: Sequences and transfer',
          lines: [
            'Recurrent net: a memory carried from step to step',
            'Long sequences: gradients fade; LSTMs help',
            'Pretrained model: someone else did the hard part',
            'Fine-tune: freeze, replace the head, small steps',
          ],
        },
      },
      {
        say: 'A recurrent network reads one item at a time. It keeps a hidden state, a vector of memory, and updates it from the new input and the old state.',
        board: {
          title: 'A recurrent step',
          lines: [
            'h(t) = tanh( Wx · x(t) + Wh · h(t−1) + b )',
            'The same weights are used at every step',
            'Input size 3, hidden size 4:',
            'Wx = 4×3 = 12 · Wh = 4×4 = 16 · b = 4 → 32 parameters',
          ],
        },
      },
      {
        solve: {
          title: 'Count a recurrent layer',
          prompt: 'A simple recurrent layer has input size 5 and hidden size 8, with one bias vector. Its parameters are Wx (8 × 5), Wh (8 × 8) and b (8). How many in all?',
          answer: 112,
          hints: [
            'Wx has 8 × 5 = 40 weights, and Wh has 8 × 8 = 64.',
            '40 + 64 = 104, then add the 8 biases.',
          ],
          solution: 'Wx: 8 × 5 = 40. Wh: 8 × 8 = 64. b: 8. Total 40 + 64 + 8 = 112. The same 112 numbers are reused for a sentence of any length.',
          after: 'A sequence of a thousand steps costs no more parameters than a sequence of ten.',
        },
      },
      { say: 'Reading "The keys to the cabinet are on the table", the network must remember "keys" is plural when it reaches "are", several words later.' },
      {
        say: 'Here is the trouble. Backprop through many steps multiplies many slopes. Each under 1, and the product shrinks toward zero. Early steps learn nothing.',
        board: {
          title: 'The vanishing gradient',
          lines: [
            'Backprop through 20 steps multiplies 20 slopes',
            'If each slope is 0.5: 0.5^20 ≈ 0.000001',
            'The early words get almost no learning signal',
            'LSTM: a gated memory that can pass information unchanged',
          ],
        },
      },
      { say: 'The LSTM, long short-term memory, adds gates. They learn when to write to memory, when to keep it and when to forget. That lets a signal travel far.' },
      {
        check: {
          ask: 'In a recurrent network trained on 100-word sentences, the loss barely improves on facts early in each sentence. What is the likely cause?',
          replies: ['Too much data', 'Gradients fading over many steps', 'The batch size is too large'],
          right: 1,
          why: 'Learning signals to the early steps pass through many multiplications and shrink. That is the vanishing gradient, and it is why LSTMs and later transformers were developed.',
        },
      },
      { say: 'For language, the transformer has largely replaced recurrent networks. That is AI 302. Recurrent ideas still run in smaller, streaming jobs.' },
      { say: 'A next-word predictor, a speech recognizer and a stock model all read in order. Each needs memory of what came before.' },
      { say: 'Now the biggest practical idea in deep learning. Training from nothing needs a mountain of data and compute. You usually do not have either.' },
      { say: 'Someone with both has already trained a network on millions of images. It learned edges, textures and shapes that are useful for almost any picture.' },
      {
        say: 'Transfer learning starts from that pretrained network. Keep its learned layers, replace its last layer with one for your classes, and train that.',
        board: {
          title: 'Transfer learning recipe',
          lines: [
            '1. Load a pretrained network',
            '2. Freeze its layers (no gradient, no change)',
            '3. Replace the last layer with one for YOUR classes',
            '4. Train just that layer; optionally fine-tune the rest slowly',
          ],
        },
      },
      {
        solve: {
          title: 'Trainable parameters after freezing',
          prompt: 'You freeze a pretrained network and replace its last layer with one dense layer from 512 features to 5 classes, with a bias. How many parameters will training change?',
          answer: 2565,
          hints: [
            'The frozen part changes nothing. Only the new layer trains.',
            'Weights 512 × 5 = 2,560, plus 5 biases.',
          ],
          solution: 'The new layer has 512 × 5 = 2,560 weights plus 5 biases, 2,565 parameters. The frozen network can have millions, and none of them changes.',
          after: 'Two thousand numbers to learn instead of millions. That is why 200 photos can be enough.',
        },
      },
      {
        lab: {
          title: 'From scratch against pretrained',
          at: 1,
          intro: 'Come to the training bench. Tavita trains two networks on the same 200 photos of five flowers. One starts from nothing. One starts pretrained.',
          steps: [
            {
              do: 'Train the network from scratch',
              see: 'Training accuracy climbs to nearly perfect. Validation accuracy stays low and wobbles. With only 200 photos it has memorized them.',
            },
            {
              do: 'Train the pretrained one, frozen, new head only',
              see: 'Validation accuracy is high after the first epoch and keeps improving gently. It already knows edges, petals and textures.',
            },
            {
              do: 'Unfreeze it all and train with a large learning rate',
              ask: 'The rate is 0.1 on all the pretrained layers. What happens to its validation accuracy?',
              replies: ['It improves faster', 'It collapses, as the learned features are overwritten', 'It stays the same'],
              right: 1,
              why: 'Big steps overwrite what the pretrained layers learned. Fine-tuning needs a small rate, often 1e-4 or less, so the pretrained knowledge is adjusted, not destroyed.',
            },
            {
              do: 'Fine-tune with a small rate',
              see: 'Accuracy edges up a little further than the frozen version. Tavita says: "Always keep the validation curve open."',
            },
          ],
          record: 'In your own words: why does a pretrained network learn a new task from so few examples?',
          after: 'Standing on someone else’s training is how most real deep learning is done.',
        },
      },
      {
        say: 'In PyTorch it takes only a few lines. Load, freeze, replace. Then train as before, with only the new layer’s parameters in the optimizer.',
        board: {
          title: 'Transfer learning in PyTorch',
          code: 'import torch.nn as nn\nfrom torchvision import models\n\nnet = models.resnet18(weights="DEFAULT")\nfor p in net.parameters():\n    p.requires_grad = False   # freeze\nnet.fc = nn.Linear(512, 5)    # new head',
        },
      },
      {
        check: {
          ask: 'You want to classify 300 photos of your own products. You have no GPU cluster. What is the sensible plan?',
          replies: ['Fine-tune a pretrained image network', 'Train a very large CNN from scratch', 'Use a plain dense network on the raw pixels'],
          right: 0,
          why: 'With few examples and little compute, start from a pretrained network and train a small head, then maybe fine-tune gently. Training big networks from nothing needs far more data.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is transfer learning, and what do you freeze, replace and train?',
          look: ['pretrained', 'freeze', 'head', 'last layer', 'small', 'learning rate'],
          model: 'Transfer learning starts from a network pretrained on a large dataset. You freeze its layers so they keep what they learned, replace the last layer with one for your classes, and train that layer. You can then fine-tune the rest with a very small learning rate.',
        },
      },
      { pause: PAUSE },
      { say: 'That is deep learning as it is practiced: understand the machinery, then rarely build from nothing. AI 302 takes the transformer apart.' },
    ],
    recap: [
      'A recurrent network keeps a hidden state and reuses the same weights at every step, so any sequence length costs the same parameters.',
      'Backprop through many steps multiplies many slopes, and the early steps can get almost no signal. LSTM gates carry information further.',
      'Transfer learning: load a pretrained network, freeze it, replace the last layer, and train only that.',
      'When you fine-tune pretrained layers, use a very small learning rate, or you wipe out what they learned.',
    ],
    words: [
      { term: 'recurrent neural network', means: 'a network that reads a sequence one step at a time, carrying a hidden state forward' },
      { term: 'hidden state', means: 'the vector a recurrent network uses as its memory of what it has read' },
      { term: 'vanishing gradient', means: 'a learning signal that shrinks toward zero as it travels back through many steps' },
      { term: 'LSTM', means: 'long short-term memory: a recurrent layer with gates that control what to keep and forget' },
      { term: 'transfer learning', means: 'starting from a model pretrained on a large dataset and adapting it to a new task' },
      { term: 'fine-tuning', means: 'training some or all pretrained layers a little, with a small learning rate' },
    ],
    homework: {
      deed: 'Fine-tune a pretrained network on your own photos',
      how: 'Take 20 photos each of two things in your life, such as two kinds of plant or two coffee mugs. In Colab, follow the PyTorch "Transfer Learning for Computer Vision" tutorial with your photos in place of its data. Train only the new head first. Report the validation accuracy and one photo it got wrong.',
      link: 'https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A neuron has inputs (3, −1), weights (2, 4) and bias −3, then uses ReLU. What is its output?',
    replies: ['0', '3', '−1', '7'],
    right: 0,
    why: 'z = 2×3 + 4×(−1) − 3 = 6 − 4 − 3 = −1. ReLU zeroes negatives, so the output is 0, not −1.',
  },
  {
    ask: 'Why does a network need activation functions between its layers?',
    replies: ['To make training faster on a GPU', 'Without them, stacked layers collapse into one linear map', 'To keep the weights small', 'To remove the need for a loss'],
    right: 1,
    why: 'A product of matrices is another matrix, so linear layers stacked on linear layers gain nothing. A nonlinearity between them is what gives depth its power.',
  },
  {
    ask: 'The loss is (y − t)², with y = 4 and t = 1. The output weight w multiplies a hidden value h = 2. What is dL/dw?',
    replies: ['6', '3', '12', '24'],
    right: 2,
    why: 'dL/dy = 2(y − t) = 2 × 3 = 6, and dy/dw = h = 2, so dL/dw = 6 × 2 = 12 by the chain rule.',
  },
  {
    ask: 'A dataset has 10,000 examples and a batch size of 32. How many updates does one epoch contain?',
    replies: ['32', '312', '10,000', '313'],
    right: 3,
    why: '10,000 ÷ 32 = 312.5. The final partial batch still makes an update, so one epoch has 313 updates.',
  },
  {
    ask: 'During training, your loss turns nan after a few steps. What should you try first?',
    replies: ['A bigger network', 'More epochs', 'A smaller learning rate', 'A larger test set'],
    right: 2,
    why: 'Exploding loss or nan usually means steps that are too big. Lower the learning rate by about 10 times, then look for bad values in the data.',
  },
  {
    ask: 'The training loss falls for 30 epochs. The validation loss falls for 10, then rises. What do you do?',
    replies: ['Keep the weights from about epoch 10', 'Train longer; it will recover', 'Use the final weights, since training loss is lowest', 'Raise the learning rate'],
    right: 0,
    why: 'Rising validation loss with falling training loss is overfitting. Early stopping keeps the weights from the best validation epoch.',
  },
  {
    ask: 'A 32 × 32 image goes through a 5 × 5 filter with stride 1 and no padding. How wide is the output?',
    replies: ['32', '26', '27', '28'],
    right: 3,
    why: 'Output = n − k + 1 = 32 − 5 + 1 = 28.',
  },
  {
    ask: 'A convolutional layer has 10 filters of size 3 × 3 over a 1-channel input, each with a bias. How many parameters does it have?',
    replies: ['90', '100', '10', '9'],
    right: 1,
    why: 'Each filter has 3 × 3 × 1 = 9 weights and 1 bias, so 10. Ten filters make 100.',
  },
  {
    ask: 'Why do very long sequences cause trouble for a plain recurrent network?',
    replies: ['The learning signal fades as it passes back through many steps', 'It needs a bigger batch', 'It cannot read text', 'The weights are different at every step'],
    right: 0,
    why: 'Backpropagation multiplies many slopes, often below 1, so the signal to early steps shrinks toward zero. LSTM gates were designed to carry information further.',
  },
  {
    ask: 'You have 400 labeled images and a laptop. You freeze a pretrained network, swap in a new final layer and train it. Why does this work better than training from scratch?',
    replies: ['Frozen layers are faster to download', 'Frozen networks never overfit', 'The pretrained layers already detect useful features, so only a small head must be learned', 'It needs no validation data'],
    right: 2,
    why: 'The pretrained layers learned edges, textures and shapes from millions of images. With them frozen, only a few thousand head weights have to be fitted, which 400 images can support.',
  },
];
