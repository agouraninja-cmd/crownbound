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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ai301-5',
    title: 'Backprop Through Two Layers, and the Gradient Check',
    minutes: 12,
    goals: [
      'Push a gradient back through two layers with the chain rule',
      'Check a hand-made gradient against a numerical one',
      'Explain why a ReLU sitting at zero blocks the learning signal',
    ],
    steps: [
      {
        say: 'Unit two is practice. In lesson one the gradient crossed a single weight. Today it goes back through two layers, and then we learn to test it.',
        board: {
          title: 'AI 301 · Lesson 5: Two layers back',
          lines: [
            'Network: x → h = ReLU(w1·x + b1) → y = w2·h + b2',
            'Loss: L = (y − t)²',
            'Walk back: dL/dy, then dL/dh, then dL/dw1',
            'Then prove the answer with a numerical check',
          ],
        },
      },
      { say: 'Our network has one input, one hidden ReLU neuron and one output. It is small enough for paper, and every real network repeats this pattern.' },
      {
        say: 'First the forward pass, always. Backprop needs the numbers the forward pass produced, so write them down as you go.',
        board: {
          title: 'The forward pass',
          lines: [
            'x = 2 · w1 = 0.5 · b1 = 1 · w2 = 3 · b2 = −1 · target t = 4',
            'z1 = 0.5 × 2 + 1 = 2 · h = ReLU(2) = 2',
            'y = 3 × 2 − 1 = 5',
            'L = (5 − 4)² = 1',
          ],
        },
      },
      { say: 'Now go backward one step at a time. The output comes first: dL/dy is two times the error, so 2 × (5 − 4) = 2.' },
      {
        say: 'Every line uses the line above it. The signal flows backward, and each layer multiplies in its own local slope.',
        board: {
          title: 'The backward pass',
          lines: [
            'dL/dy = 2(y − t) = 2',
            'dL/dw2 = dL/dy × h = 2 × 2 = 4 · dL/db2 = 2',
            'dL/dh = dL/dy × w2 = 2 × 3 = 6',
            'dL/dz1 = dL/dh × (1 if z1 > 0, else 0) = 6',
            'dL/dw1 = dL/dz1 × x = 12 · dL/db1 = 6',
          ],
        },
      },
      { say: 'Look at the ReLU line. Its local slope is 1 when z is positive and 0 when z is negative. Negative z, and everything behind it hears nothing.' },
      {
        check: {
          ask: 'Suppose z1 had come out as −2 instead of 2, so the ReLU output is 0. What would dL/dw1 be?',
          replies: ['0, because the ReLU blocks the signal', '12, unchanged', '−12', '6'],
          right: 0,
          why: 'The ReLU’s slope is 0 for negative z, so dL/dz1 = 0 and everything before it gets 0. That weight cannot learn from this example.',
        },
      },
      { say: 'Your turn. Same network, new numbers. Write each line down, in this order: forward, dL/dy, dL/dh, the ReLU slope, then the weight.' },
      {
        solve: {
          title: 'Backprop through two layers',
          prompt: 'Same network. x = 3, w1 = 1, b1 = −1, w2 = 2, b2 = 0, target t = 2. The hidden neuron uses ReLU. What is dL/dw1?',
          answer: 24,
          hints: [
            'Forward: z1 = 1×3 − 1 = 2, h = 2, y = 2×2 + 0 = 4. Then dL/dy = 2 × (4 − 2).',
            'dL/dy = 4. dL/dh = 4 × w2 = 8. The ReLU slope is 1 because z1 is positive. Last, multiply by x.',
          ],
          solution: 'z1 = 1×3 − 1 = 2, h = 2, y = 2×2 = 4. dL/dy = 2(4 − 2) = 4. dL/dh = 4 × 2 = 8. ReLU slope 1, so dL/dz1 = 8. dL/dw1 = 8 × x = 8 × 3 = 24.',
          after: 'That is the whole method. Bigger networks do this with matrices instead of single numbers.',
        },
      },
      { say: 'Notice what you did not need: any new idea. Every step was a slope you already know, multiplied into the one before it.' },
      { say: 'A hand derivation can be wrong, and a wrong gradient fails quietly: no error message, just a network that learns badly. So engineers check.' },
      {
        say: 'The check needs no calculus. Nudge one weight up and down by a tiny amount and watch the loss. The slope you measure should match backprop.',
        board: {
          title: 'The gradient check',
          lines: [
            'Pick a tiny step ε, such as 0.00001',
            'numeric slope = (L(w + ε) − L(w − ε)) / (2ε)',
            'Compare it with the backprop number for that weight',
            'They should agree to five or six digits',
            'PyTorch has torch.autograd.gradcheck for custom layers',
          ],
        },
      },
      {
        code: {
          title: 'Check a Gradient Numerically',
          kind: 'js',
          prompt: 'The network and its backprop gradient are written for you; `analyticWrong` is the same gradient with a mistake in it. Write two functions.\n\n`numericGrad(p, key)` — return the slope of `loss` with respect to the weight `p[key]`: `(loss(p with that weight + eps) - loss(p with it - eps)) / (2 * eps)`, with `eps = 1e-5`. Do not change `p` itself; make copies.\n\n`gap(fn, p)` — call `fn(p)` for the gradients, and return the largest `Math.abs(fn(p)[key] - numericGrad(p, key))` over every key in `p`. A right gradient gives a gap near 0.',
          starter: `const x = 2;
const t = 4;
const P = { w1: 0.5, b1: 1, w2: 3, b2: -1 };

function loss(p) {
  const h = Math.max(0, p.w1 * x + p.b1);
  const y = p.w2 * h + p.b2;
  return (y - t) ** 2;
}

// backprop, as derived on the board
function analytic(p) {
  const z = p.w1 * x + p.b1;
  const h = Math.max(0, z);
  const y = p.w2 * h + p.b2;
  const dy = 2 * (y - t);
  const dz = z > 0 ? dy * p.w2 : 0;
  return { w2: dy * h, b2: dy, w1: dz * x, b1: dz };
}

// the same, with a mistake: w1's gradient uses w1 instead of x
function analyticWrong(p) {
  const g = analytic(p);
  return { ...g, w1: g.b1 * p.w1 };
}

function numericGrad(p, key) {
  const eps = 1e-5;
  // copy p twice: one with the weight + eps, one with it - eps
  return 0;
}

function gap(fn, p) {
  // the largest gap between fn(p)[key] and numericGrad(p, key)
  return 0;
}

console.log(gap(analytic, P) < 1e-6, gap(analyticWrong, P) > 1);
`,
          tests: [
            { name: 'numericGrad of w1 is 12, as on the board', run: 'Math.round(numericGrad(P, "w1") * 1000) / 1000', expect: 12 },
            { name: 'numericGrad of b2 is 2', run: 'Math.round(numericGrad(P, "b2") * 1000) / 1000', expect: 2 },
            { name: 'numericGrad leaves the weights as they were', run: '(() => { const q = { w1: 0.5, b1: 1, w2: 3, b2: -1 }; numericGrad(q, "w1"); return q; })()', expect: { w1: 0.5, b1: 1, w2: 3, b2: -1 } },
            { name: 'the board’s backprop passes: gap under 0.000001', run: 'gap(analytic, P) < 1e-6', expect: true },
            { name: 'the wrong gradient is caught: gap over 1', run: 'gap(analyticWrong, P) > 1', expect: true },
            { name: 'a dead ReLU passes too: its gradients are all 0 for w1 and b1', run: 'gap(analytic, { w1: -2, b1: 0, w2: 3, b2: -1 }) < 1e-6', expect: true },
          ],
          hints: [
            'Build two copies with the spread syntax: `{ ...p, [key]: p[key] + eps }` changes just that one weight.',
            '`return (loss(up) - loss(down)) / (2 * eps);` where `up` and `down` are the two copies.',
            'In `gap`, start `let worst = 0;`, loop `for (const key of Object.keys(p))`, and keep the larger of `worst` and `Math.abs(fn(p)[key] - numericGrad(p, key))`.',
          ],
          solution: `const x = 2;
const t = 4;
const P = { w1: 0.5, b1: 1, w2: 3, b2: -1 };

function loss(p) {
  const h = Math.max(0, p.w1 * x + p.b1);
  const y = p.w2 * h + p.b2;
  return (y - t) ** 2;
}

function analytic(p) {
  const z = p.w1 * x + p.b1;
  const h = Math.max(0, z);
  const y = p.w2 * h + p.b2;
  const dy = 2 * (y - t);
  const dz = z > 0 ? dy * p.w2 : 0;
  return { w2: dy * h, b2: dy, w1: dz * x, b1: dz };
}

function analyticWrong(p) {
  const g = analytic(p);
  return { ...g, w1: g.b1 * p.w1 };
}

function numericGrad(p, key) {
  const eps = 1e-5;
  const up = { ...p, [key]: p[key] + eps };
  const down = { ...p, [key]: p[key] - eps };
  return (loss(up) - loss(down)) / (2 * eps);
}

function gap(fn, p) {
  let worst = 0;
  const g = fn(p);
  for (const key of Object.keys(p)) {
    worst = Math.max(worst, Math.abs(g[key] - numericGrad(p, key)));
  }
  return worst;
}

console.log(gap(analytic, P) < 1e-6, gap(analyticWrong, P) > 1);
`,
          after: 'That check caught a one-word bug in a single call. Run it whenever you write a gradient by hand.',
        },
      },
      { say: 'In PyTorch, loss.backward() is right, because it is tested heavily. The check matters when you write your own layer or loss, or port a paper’s code.' },
      {
        check: {
          ask: 'Your hand gradient for a weight says 12, and the numerical check says 3.0. What is the best next step?',
          replies: ['Trust the hand number; the check is noisy', 'Suspect a bug in the hand derivation or its code', 'Make epsilon much larger', 'Train anyway and watch the loss'],
          right: 1,
          why: 'A central-difference slope is accurate to many digits. A gap this big means the derivation or its code is wrong. Find it before training.',
        },
      },
      {
        note: {
          prompt: 'Write the recipe for backprop through one hidden layer, as steps you could follow on paper.',
          example: '1. Forward pass, keep z and h. 2. dL/dy. 3. dL/dh = dL/dy × w2. 4. Multiply by the ReLU slope. 5. Multiply by the input.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: what to do when a real training run goes wrong, and Tavita’s checklist for finding out why.' },
    ],
    recap: [
      'Backprop walks back through the layers: dL/dy first, then each layer multiplies in its own local slope.',
      'A ReLU’s slope is 1 for positive z and 0 for negative z, so a neuron sitting below zero passes no learning signal back.',
      'Check a gradient with (L(w + ε) − L(w − ε)) / 2ε. A big gap means a bug in the derivation or its code.',
      'PyTorch’s backward() is right. The check is for layers and losses you write yourself.',
    ],
    words: [
      { term: 'gradient check', means: 'comparing a hand-made gradient with a slope measured by nudging the weight' },
      { term: 'numerical gradient', means: 'a slope estimated from two loss values, one just above the weight and one just below' },
      { term: 'local slope', means: 'how much one layer’s output changes when its own input changes' },
      { term: 'epsilon (ε)', means: 'the tiny nudge used to measure a slope' },
    ],
    homework: {
      deed: 'Break a gradient on purpose and catch it with the check',
      how: '1. In a Python notebook (Colab is free), write today’s network and its hand gradient in plain Python. 2. Write the numerical check and confirm the two agree. 3. Put in one bug, such as using w1 where x belongs. 4. Run the check and note how large the gap becomes. 5. Save the notebook and write two sentences on how you would catch such a bug in a real project.',
      link: 'https://pytorch.org/docs/stable/autograd.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ai301-6',
    title: 'Debugging a Training Run, Step by Step',
    minutes: 13,
    goals: [
      'Predict a classifier’s starting loss and use it as a check',
      'Run the overfit-one-batch test and say what a failure means',
      'Read a pair of loss curves and name the problem',
    ],
    steps: [
      {
        say: 'Tavita told you she spends more time checking than tuning. Today is her checklist. Most broken runs are broken in a boring way.',
        board: {
          title: 'AI 301 · Lesson 6: Debugging a run',
          lines: [
            'Before training: look at the data, then the starting loss',
            'Overfit one tiny batch on purpose',
            'During training: read the train and validation curves',
            'Change one thing at a time',
          ],
        },
      },
      { say: 'Start with the data, because bad data fools everything after it. Print a few images with their labels and look at them yourself.' },
      { say: 'Then the starting loss. A classifier with C classes that guesses evenly has a cross-entropy loss of ln C. Check this before the first update.' },
      {
        say: 'If your fresh network starts far from that number, something upstream is off. If it never leaves that number, it is learning nothing.',
        board: {
          title: 'The starting loss',
          lines: [
            'Even guess over C classes: loss = ln(C)',
            '2 classes: 0.69 · 4 classes: 1.39 · 10 classes: 2.30',
            'Much higher at the start: huge inputs, bad init, or a bug',
            'Stuck at ln(C): the model is not learning',
          ],
        },
      },
      {
        solve: {
          title: 'The starting loss for 3 classes',
          prompt: 'You train a classifier on 3 kinds of photo. Before any training, what cross-entropy loss should the first batch show, to two decimals? Use the natural log: ln 3.',
          answer: 1.1,
          tolerance: 0.01,
          hints: [
            'An even guess gives each class probability 1/3. The loss is −ln(1/3).',
            '−ln(1/3) = ln 3. On a calculator, ln 3 is about 1.0986.',
          ],
          solution: 'An even guess gives the true class probability 1/3, so the loss is −ln(1/3) = ln 3 ≈ 1.0986, about 1.10.',
          after: 'Print the first batch’s loss every time. If it is not near ln C, stop and look.',
        },
      },
      { say: 'Keep that habit. A fresh network that starts at 2.9 on three classes is already telling you something is wrong.' },
      { say: 'Next the odd test. Take eight training examples and train on only those until the loss is nearly zero. Any healthy pipeline memorizes eight images.' },
      {
        say: 'If it cannot, no amount of tuning will rescue the real run. The fault is in the pipeline, and eight images find it fast.',
        board: {
          title: 'Overfit one batch',
          code: 'x, y = next(iter(loader))   # one batch only\nfor step in range(200):\n    opt.zero_grad()\n    loss = loss_fn(model(x), y)\n    loss.backward()\n    opt.step()\nprint(loss.item())   # should be near 0',
        },
      },
      {
        check: {
          ask: 'You train on one batch of 8 images for 200 steps, and the loss stays at 2.3 on 10 classes. What do you conclude?',
          replies: ['The model is fine; it just needs more data', 'Something in the pipeline is broken, so do not tune yet', 'Training always starts slowly', 'The test set is too small'],
          right: 1,
          why: 'A working setup memorizes 8 images quickly. A loss pinned at ln 10 means no learning at all: look at labels, the loss function, zero_grad and the learning rate.',
        },
      },
      { say: 'If the test fails, check the usual suspects in order. Most bugs I have seen are on this next list, and none of them takes long to fix.' },
      {
        say: 'Read the list slowly. Each line is a real mistake that has cost someone a day.',
        board: {
          title: 'The usual suspects',
          lines: [
            'CrossEntropyLoss wants raw scores, not softmax output',
            'Labels are class numbers 0 to C−1, not one-hot lists',
            'model.train() to train, model.eval() to score',
            'Images normalized the same way for train and test',
            'No test images leaked into the training set',
          ],
        },
      },
      {
        check: {
          ask: 'A student puts softmax at the end of the model, then feeds that output to CrossEntropyLoss. What happens?',
          replies: ['Nothing; it is the same thing', 'No error, but training goes badly, since softmax is applied twice', 'PyTorch stops with an error', 'The loss is exactly zero'],
          right: 1,
          why: 'CrossEntropyLoss applies log-softmax itself. Doing softmax twice squeezes the scores, so gradients are weak and training crawls, with no error to warn you.',
        },
      },
      { say: 'Now the curves. A run gives you two lines, the training loss and the validation loss. Their shapes tell you what to try next.' },
      {
        say: 'Learn these four shapes. They cover most of what you will see.',
        board: {
          title: 'Reading the curves',
          lines: [
            'Both fall together: healthy, keep going',
            'Train falls, validation rises: overfitting',
            'Both high and flat: stuck, a bug or a tiny rate',
            'Loss jumps up or turns nan: rate too big',
          ],
        },
      },
      {
        code: {
          title: 'Diagnose a Run from Its Curves',
          kind: 'js',
          prompt: 'Write `diagnose(train, val)`. Each is an array of the loss at the end of every epoch. Apply these rules in this order and return the first that fits:\n\n1. `\'diverging\'` — any loss is not a finite number (use `Number.isFinite`), or the last training loss is higher than the first.\n2. `\'overfitting\'` — the last validation loss is at least 1.1 times the lowest validation loss.\n3. `\'stuck\'` — the last training loss is above 0.9 times the first.\n4. `\'healthy\'` — none of the above.',
          starter: `function diagnose(train, val) {
  // apply the four rules in order and return the first that fits
  return 'healthy';
}

console.log(diagnose([1.0, 0.6, 0.4, 0.3], [1.0, 0.7, 0.5, 0.45]));
`,
          tests: [
            { name: 'a falling pair is healthy', run: 'diagnose([1.0, 0.6, 0.4, 0.3], [1.0, 0.7, 0.5, 0.45])', expect: 'healthy' },
            { name: 'a nan is diverging', run: 'diagnose([1.0, 2.0, NaN], [1.0, 1.5, NaN])', expect: 'diverging' },
            { name: 'training loss rising is diverging', run: 'diagnose([1.0, 1.5, 3.0], [1.0, 1.2, 2.0])', expect: 'diverging' },
            { name: 'validation turning up while training falls is overfitting', run: 'diagnose([1.0, 0.6, 0.3, 0.1], [1.0, 0.7, 0.8, 1.0])', expect: 'overfitting' },
            { name: 'both flat near 2.3 is stuck', run: 'diagnose([2.30, 2.29, 2.30, 2.29], [2.30, 2.30, 2.31, 2.30])', expect: 'stuck' },
            { name: 'a little noise in validation is still healthy', run: 'diagnose([1.0, 0.5, 0.3], [1.0, 0.6, 0.62])', expect: 'healthy' },
          ],
          hints: [
            'For rule 1: `train.concat(val).some((v) => !Number.isFinite(v))`, or `train[train.length - 1] > train[0]`.',
            'For rule 2: `val[val.length - 1] >= 1.1 * Math.min(...val)`.',
            'Rule 3 is `train[train.length - 1] > 0.9 * train[0]`. Check the rules in order and return as soon as one fits.',
          ],
          solution: `function diagnose(train, val) {
  const last = (a) => a[a.length - 1];
  const all = train.concat(val);
  if (all.some((v) => !Number.isFinite(v)) || last(train) > train[0]) return 'diverging';
  if (last(val) >= 1.1 * Math.min(...val)) return 'overfitting';
  if (last(train) > 0.9 * train[0]) return 'stuck';
  return 'healthy';
}
`,
          after: 'Real tools use richer rules, but the thinking is the same: look at both curves, and name the shape.',
        },
      },
      {
        lab: {
          title: 'Three sick runs at the training bench',
          at: 1,
          intro: 'Come to the training bench. Tavita has three saved runs on her screen. Each one has something wrong, and your job is to say what.',
          steps: [
            {
              do: 'Open run A',
              ask: 'Both curves sit at 2.30 for 20 epochs, on 10 classes. What does that tell you?',
              replies: ['The model is not learning: look for a bug or a tiny rate', 'It has converged and is finished', 'It is overfitting'],
              right: 0,
              why: 'Cross-entropy for an even guess over 10 classes is ln 10, about 2.30. A run that never leaves it has learned nothing. Run the one-batch test next.',
            },
            {
              do: 'Open run B',
              ask: 'Training loss is 0.05, while validation loss climbs from epoch 8. What is the first move?',
              replies: ['Stop early, then add augmentation or more data', 'Raise the learning rate', 'Train for twice as long'],
              right: 0,
              why: 'The model is memorizing. Keep the weights from the best validation epoch, then give it more varied data or a smaller model.',
            },
            {
              do: 'Open run C',
              see: 'The loss reads 1.8, then 3.5, then 40, then nan, within four steps. Tavita points at the learning rate: 0.5, with Adam.',
            },
            {
              do: 'Decide the first dial',
              ask: 'Which dial do you turn first on run C?',
              replies: ['Lower the learning rate about ten times', 'Make the network deeper', 'Use the whole dataset as one batch'],
              right: 0,
              why: 'A loss that blows up in a few steps means steps far too large. Adam usually starts well near 0.001. Cut the rate first, then rerun.',
            },
          ],
          record: 'In your own words: how would you tell a bug in the pipeline from a tuning problem?',
          after: 'Starting loss, one batch, then the curves. That order finds most faults in minutes.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would decide whether a bad run is a data bug or a tuning problem.',
          look: ['starting loss', 'one batch', 'labels', 'curves', 'overfit'],
          model: 'First check the data by eye and the starting loss, which should be near ln C. Then try to overfit one small batch: if that fails, the pipeline has a bug, such as wrong labels or a loss mismatch. If it succeeds, read the train and validation curves and tune: rate, regularization, data.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, convolutional networks again, but as someone who reads them: shapes, parameter counts, and the error you will meet at the flatten step.' },
    ],
    recap: [
      'Look at the data, then check the starting loss: an even guess over C classes gives ln C. Far above it means a bug, stuck at it means no learning.',
      'Overfit one batch of eight images. If a model cannot memorize eight, the pipeline is broken and tuning will not help.',
      'The usual suspects: softmax before CrossEntropyLoss, one-hot labels, train and eval mode, mismatched normalization, test leaks.',
      'Curves: both falling is healthy; train down and validation up is overfitting; flat is stuck; a jump or nan is a rate too big.',
    ],
    words: [
      { term: 'starting loss', means: 'the loss before any training; for C evenly guessed classes it is ln C' },
      { term: 'overfit one batch', means: 'training on a handful of examples to prove the pipeline can learn' },
      { term: 'early stopping', means: 'keeping the weights from the epoch where validation loss was lowest' },
      { term: 'diverging', means: 'a loss that grows or turns nan because the steps are too big' },
      { term: 'train and eval mode', means: 'model.train() and model.eval() switch layers like dropout and batch norm between training and scoring' },
    ],
    homework: {
      deed: 'Run the starting-loss and one-batch checks on a real model',
      how: '1. Open the free PyTorch quickstart in Colab; it trains a 10-class network on FashionMNIST. 2. Before training, print the loss on the first batch. It should be near 2.30. 3. Take one batch of 8 and train on only that for 200 steps; print the final loss and note that it nears 0. 4. Save the notebook and write one sentence on what each check would tell you if it had failed.',
      link: 'https://pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ai301-7',
    title: 'Reading a CNN: Shapes, Parameters and Mistakes',
    minutes: 12,
    goals: [
      'Track the shape of an image through a stack of layers',
      'Count the parameters of a small convolutional network',
      'Fix the shape error between the convolutions and the classifier',
    ],
    steps: [
      {
        say: 'Anyone can copy a network diagram. The skill is reading its shapes. Track shapes and count parameters, and you catch mistakes early.',
        board: {
          title: 'AI 301 · Lesson 7: Reading a CNN',
          lines: [
            'The shape rule for convolution and pooling',
            'The parameter count of each layer',
            'PyTorch layout: batch, channels, height, width',
            'The flatten step before the classifier',
          ],
        },
      },
      { say: 'You know the output size rule from lesson three. With padding p and stride s the full rule is floor((n + 2p − k) / s) + 1.' },
      {
        say: 'Here are all the rules in one place. Copy them down. You will use them every time you build a network.',
        board: {
          title: 'Shape and parameter rules',
          lines: [
            'conv: out = floor((n + 2p − k) / s) + 1, channels = filters',
            'pool k×k, stride k: out = floor(n / k), channels same',
            'conv params = k × k × in_channels × filters + filters',
            'linear params = inputs × outputs + outputs',
            'ReLU and pooling have no parameters',
          ],
        },
      },
      { say: 'Let us walk a small network built for 32 by 32 color photos, writing the shape after every layer.' },
      {
        say: 'Follow the arrows. The parameter counts come from the rules above.',
        board: {
          title: 'A small CNN, layer by layer',
          lines: [
            'Input 32×32×3',
            'Conv 3×3, 16 filters, pad 1 → 32×32×16 (448 params)',
            'Pool 2 → 16×16×16',
            'Conv 3×3, 32 filters, pad 1 → 16×16×32 (4,640 params)',
            'Pool 2 → 8×8×32 → flatten 2048 → Linear 10 (20,490)',
          ],
        },
      },
      { say: 'Check the first layer. 3 × 3 × 3 channels × 16 filters is 432, plus 16 biases makes 448. Padding 1 with a 3 by 3 filter keeps the width at 32.' },
      { say: 'Without padding every convolution shrinks the picture a little, and a deep stack would run out of pixels. Padding keeps the sizes friendly.' },
      {
        solve: {
          title: 'Parameters of a convolution',
          prompt: 'A convolutional layer takes 16 channels in and has 32 filters of size 3 × 3, each with a bias. How many parameters does the layer have?',
          answer: 4640,
          hints: [
            'Each filter has 3 × 3 × 16 weights, one for every channel it reads.',
            'That is 144 weights plus 1 bias, 145 per filter. Multiply by 32.',
          ],
          solution: 'Weights per filter: 3 × 3 × 16 = 144, plus 1 bias = 145. With 32 filters: 145 × 32 = 4,640.',
          after: 'The depth of the input matters: a filter has a weight for every channel it reads.',
        },
      },
      {
        check: {
          ask: 'In the little network, which layer holds most of the parameters?',
          replies: ['The final Linear layer', 'The first convolution', 'The pooling layers', 'They share them equally'],
          right: 0,
          why: 'The Linear layer has 20,490 of the 25,578 parameters. A dense layer after flatten is often the heaviest part, which is why many networks average each channel to one number first.',
        },
      },
      { say: 'Now the classic mistake. You change the padding or pooling and forget the Linear layer’s input size. PyTorch stops with a shape error.' },
      {
        say: 'Learn to read that error. The numbers in it are the diagnosis.',
        board: {
          title: 'The shape error',
          code: 'RuntimeError: mat1 and mat2 shapes cannot be\nmultiplied (64x2048 and 512x10)\n\n# 64   = batch size\n# 2048 = what flatten produced\n# 512  = what Linear(512, 10) expected\n# Fix: nn.Linear(2048, 10)',
        },
      },
      {
        check: {
          ask: 'The error says "(64x2048 and 512x10)". What is the 64?',
          replies: ['The number of filters', 'The number of classes', 'The batch size', 'The image width'],
          right: 2,
          why: 'The left shape is what flatten produced for the batch: 64 images, 2048 numbers each. The Linear layer wanted 512 inputs, so change it to 2048.',
        },
      },
      { say: 'One more layout rule. PyTorch wants images as batch, channels, height, width. Many image libraries give height, width, channels, so you permute.' },
      { say: 'Another usual mistake: feeding raw pixels from 0 to 255 to a network trained on normalized ones. Always use the same preprocessing as in training.' },
      {
        code: {
          title: 'Walk a Network Layer by Layer',
          kind: 'js',
          prompt: 'Write `walk(input, layers)`. `input` is `[height, width, channels]`; `layers` is a list of objects. Return `{ shape, params }` after all layers, where `shape` is an array.\n\n`{ type: \'conv\', k, filters, pad, stride }` — `pad` defaults to 0 and `stride` to 1; new size `floor((n + 2*pad - k) / stride) + 1` for height and width, channels become `filters`; parameters `k*k*channelsIn*filters + filters`.\n`{ type: \'pool\', k }` — height and width become `floor(n / k)`; no parameters.\n`{ type: \'flatten\' }` — the shape becomes `[height * width * channels]`.\n`{ type: \'linear\', out }` — the shape becomes `[out]`; parameters `inputs * out + out`, where inputs is the one number in the flat shape.',
          starter: `const smallCnn = [{ type: 'conv', k: 3, filters: 16, pad: 1 }, { type: 'pool', k: 2 },
  { type: 'conv', k: 3, filters: 32, pad: 1 }, { type: 'pool', k: 2 },
  { type: 'flatten' }, { type: 'linear', out: 10 }];

function walk(input, layers) {
  let shape = input;
  let params = 0;
  for (const layer of layers) {
    if (layer.type === 'conv') {
      // new height and width; channels = filters; count the parameters
    } else if (layer.type === 'pool') {
      // height and width divide by k, rounding down
    } else if (layer.type === 'flatten') {
      // one long list: [height * width * channels]
    } else if (layer.type === 'linear') {
      // shape [out]; inputs * out + out parameters
    }
  }
  return { shape, params };
}

console.log(walk([32, 32, 3], smallCnn)); // shape [10], params 25578
`,
          tests: [
            { name: 'the small CNN ends at [10] with 25,578 parameters', run: 'walk([32, 32, 3], smallCnn)', expect: { shape: [10], params: 25578 } },
            {
              name: 'a five-by-five network on 28 × 28 gives [10] and 5,142',
              run: 'walk([28, 28, 1], [{ type: "conv", k: 5, filters: 6 }, { type: "pool", k: 2 }, { type: "conv", k: 5, filters: 16 }, { type: "pool", k: 2 }, { type: "flatten" }, { type: "linear", out: 10 }])',
              expect: { shape: [10], params: 5142 },
            },
            { name: 'stride 2 with padding 1 halves 32 to 16, with 224 parameters', run: 'walk([32, 32, 3], [{ type: "conv", k: 3, filters: 8, pad: 1, stride: 2 }])', expect: { shape: [16, 16, 8], params: 224 } },
            { name: 'pooling rounds down: 7 becomes 3, with no parameters', run: 'walk([7, 7, 1], [{ type: "pool", k: 2 }])', expect: { shape: [3, 3, 1], params: 0 } },
            { name: 'flatten alone gives the count of numbers', run: 'walk([4, 5, 2], [{ type: "flatten" }]).shape', expect: [40] },
          ],
          hints: [
            'For a conv: `const h = Math.floor((shape[0] + 2 * pad - k) / stride) + 1;` (same for the width), with `pad = layer.pad ?? 0` and `stride = layer.stride ?? 1`.',
            'Conv parameters: `k * k * shape[2] * layer.filters + layer.filters`. Count them before you change `shape`.',
            'Flatten: `shape = [shape[0] * shape[1] * shape[2]];`. Linear: `params += shape[0] * layer.out + layer.out; shape = [layer.out];`.',
          ],
          solution: `const smallCnn = [{ type: 'conv', k: 3, filters: 16, pad: 1 }, { type: 'pool', k: 2 },
  { type: 'conv', k: 3, filters: 32, pad: 1 }, { type: 'pool', k: 2 },
  { type: 'flatten' }, { type: 'linear', out: 10 }];

function walk(input, layers) {
  let shape = input;
  let params = 0;
  for (const layer of layers) {
    if (layer.type === 'conv') {
      const pad = layer.pad ?? 0;
      const stride = layer.stride ?? 1;
      const h = Math.floor((shape[0] + 2 * pad - layer.k) / stride) + 1;
      const w = Math.floor((shape[1] + 2 * pad - layer.k) / stride) + 1;
      params += layer.k * layer.k * shape[2] * layer.filters + layer.filters;
      shape = [h, w, layer.filters];
    } else if (layer.type === 'pool') {
      shape = [Math.floor(shape[0] / layer.k), Math.floor(shape[1] / layer.k), shape[2]];
    } else if (layer.type === 'flatten') {
      shape = [shape[0] * shape[1] * shape[2]];
    } else if (layer.type === 'linear') {
      params += shape[0] * layer.out + layer.out;
      shape = [layer.out];
    }
  }
  return { shape, params };
}

console.log(walk([32, 32, 3], smallCnn));
`,
          after: 'That function is a tiny version of what PyTorch’s summary tools print. Now you know what the numbers mean.',
        },
      },
      {
        note: {
          prompt: 'Write the shape rules for conv and pooling as a card you could keep on your desk.',
          example: 'conv: floor((n + 2p − k) / s) + 1. Pool k: floor(n / k). Channels after conv = number of filters.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, transfer learning with honest scores: how to fine-tune gently, and how to split photos so a test means something.' },
    ],
    recap: [
      'A conv gives floor((n + 2p − k) / s) + 1 per side and as many channels as filters. Pooling by k divides the sides by k.',
      'Conv parameters: k × k × in-channels × filters + filters. Linear: inputs × outputs + outputs. Pooling and ReLU have none.',
      'A "mat1 and mat2 shapes cannot be multiplied" error shows batch × flattened size against what Linear expected: fix its input size.',
      'Feed PyTorch (batch, channels, height, width) and preprocess exactly as in training.',
    ],
    words: [
      { term: 'padding', means: 'a border of zeros added around an image so a filter can sit at its edge' },
      { term: 'stride', means: 'how many pixels a filter moves each step' },
      { term: 'flatten', means: 'unrolling a stack of feature maps into one long vector' },
      { term: 'feature map', means: 'the grid of numbers one filter produces' },
      { term: 'global average pooling', means: 'averaging each channel to a single number, so the classifier stays small' },
    ],
    homework: {
      deed: 'Build the small CNN, count its parameters and fix a shape error',
      how: '1. In Colab, write the small CNN from today with nn.Conv2d, nn.MaxPool2d, nn.Flatten and nn.Linear. 2. Print sum(p.numel() for p in model.parameters()) and check it is 25,578. 3. Feed it a random tensor of shape (4, 3, 32, 32) and print the output shape. 4. Change the second conv’s padding to 0, run it, read the shape error, and fix the Linear layer’s input size. 5. Save the notebook.',
      link: 'https://pytorch.org/docs/stable/generated/torch.nn.Conv2d.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ai301-8',
    title: 'Fine-Tuning with Honest Scores',
    minutes: 13,
    goals: [
      'Give a pretrained body and a new head different learning rates',
      'Split photos so near-duplicates stay on one side',
      'Judge a model on an imbalanced set with more than accuracy',
    ],
    steps: [
      {
        say: 'Two practice skills left, and both are about not fooling yourself: fine-tuning gently, and scoring honestly.',
        board: {
          title: 'AI 301 · Lesson 8: Honest fine-tuning',
          lines: [
            'Fine-tune: small steps for layers that already work',
            'Split: keep near-duplicates on one side',
            'Score: accuracy alone can lie',
            'Augment the training photos only',
          ],
        },
      },
      { say: 'Remember lesson four: freeze the body and train a new head. Once the head is sensible you may unfreeze part of the body, with a much smaller rate.' },
      { say: 'The pretrained layers already work. Big steps would wreck them. A common habit is a rate for the body about a hundred times smaller than the head’s.' },
      {
        say: 'PyTorch lets one optimizer hold groups of parameters, each with its own rate. This is how you write it.',
        board: {
          title: 'Two learning rates',
          code: 'opt = torch.optim.Adam([\n  {"params": head, "lr": 1e-3},\n  {"params": body, "lr": 1e-5},\n])\n# head = model.fc.parameters()\n# body = model.layer4.parameters()',
        },
      },
      {
        check: {
          ask: 'You fine-tune a pretrained body with the same learning rate as the new head, 0.001. What is the likely harm?',
          replies: ['The good pretrained features can be damaged early on', 'Training becomes too slow to notice', 'Nothing; rates never matter for pretrained layers', 'The new head cannot learn'],
          right: 0,
          why: 'The head starts random, so its gradients are large and noisy. A big step on the body, driven by them, can wash out features that took millions of images to learn.',
        },
      },
      { say: 'Now the split. Say you photographed a mug in a burst of five shots. Shuffle all photos and cut, and some of those five land in training, some in test.' },
      {
        say: 'The test then holds near-copies of training photos. The model scores well by remembering the mug, and fails in the field.',
        board: {
          title: 'A leak, in numbers',
          lines: [
            'A burst of 5 photos of one mug',
            'Random shuffle: 3 land in train, 2 in test',
            'Test score 98%: the model remembers the mug',
            'New photos taken next week: 74%',
            'Fix: split by session or object, never by single photo',
          ],
        },
      },
      {
        check: {
          ask: 'Photos were taken in sessions. Which split best avoids a leak?',
          replies: ['Shuffle every photo, then cut 80/20', 'Put each whole session in train, validation or test, never in two', 'Use the same photos for validation and test', 'Test on the training photos after training'],
          right: 1,
          why: 'Photos in one session look alike. Keeping a whole session on one side means the test photos are genuinely new to the model.',
        },
      },
      { say: 'Augmentation means flips, small crops and color shifts on training photos, so the net sees a new variant each epoch. Keep the label true.' },
      { say: 'Do not augment validation or test photos. You want those fixed, so a score means the same thing from one run to the next.' },
      { say: 'Now scoring. Suppose 5 in 100 photos show a defect. A model that always says "no defect" scores 95% accuracy and finds nothing at all.' },
      {
        say: 'You met precision and recall in AI 202. Here they are again, because on imbalanced photo sets you must report them, with the counts behind them.',
        board: {
          title: 'Beyond accuracy',
          lines: [
            'precision = TP / (TP + FP): how many alarms were real',
            'recall = TP / (TP + FN): how many real ones were caught',
            'Report both, with the counts behind them',
            'Per-class recall shows the class a model ignores',
            'Lead with the one that matches what a mistake costs',
          ],
        },
      },
      {
        solve: {
          title: 'Recall from counts',
          prompt: 'A model flags 10 photos as defective. 8 of them really are. There were 12 defective photos in the whole test set. What is the recall, as a percent to one decimal?',
          answer: 66.7,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Recall asks: of all the real defects, how many did it catch? The real total is 12.',
            'It caught 8 of the 12. Divide 8 by 12.',
          ],
          solution: 'True positives are 8, the 8 flagged photos that really are defective. False negatives are 12 − 8 = 4. Recall = 8 / (8 + 4) = 0.667, or 66.7%. (Precision would be 8 / 10 = 80%.)',
          after: 'Two honest numbers: it catches two in three defects, and when it flags, it is right four times in five.',
        },
      },
      { say: 'Notice the pair. Recall alone rewards flagging everything, and precision alone rewards flagging almost nothing. You need both to see the trade.' },
      {
        code: {
          title: 'Score a Model Honestly',
          kind: 'js',
          prompt: 'Write `metrics(actual, predicted, positive)`. `actual` and `predicted` are arrays of labels of the same length, and `positive` is the label you are hunting (such as `\'d\'`). Return `{ accuracy, precision, recall }` as numbers from 0 to 1.\n\nAccuracy is the share of places where the two arrays agree. Precision is true positives divided by the number predicted positive, and recall is true positives divided by the number actually positive. If the divisor is 0, give 0.',
          starter: `const lots = (n, v) => Array(n).fill(v);

function metrics(actual, predicted, positive) {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  let right = 0;
  // go through the pairs once, counting tp, fp, fn and right
  return { accuracy: 0, precision: 0, recall: 0 };
}

const alwaysFine = metrics([...lots(5, 'd'), ...lots(95, 'n')], lots(100, 'n'), 'd');
console.log(alwaysFine); // accuracy 0.95, precision 0, recall 0
`,
          tests: [
            { name: 'always saying "n" on 5 defects in 100: accuracy 0.95, precision 0, recall 0', run: 'metrics([...lots(5, "d"), ...lots(95, "n")], lots(100, "n"), "d")', expect: { accuracy: 0.95, precision: 0, recall: 0 } },
            {
              name: 'TP 2, FP 1, FN 1, TN 4: accuracy .75, precision .667, recall .667',
              run: '(() => { const m = metrics(["d","d","d","n","n","n","n","n"], ["d","d","n","d","n","n","n","n"], "d"); return [m.accuracy, Math.round(m.precision * 1000) / 1000, Math.round(m.recall * 1000) / 1000]; })()',
              expect: [0.75, 0.667, 0.667],
            },
            { name: 'a perfect model scores 1, 1, 1', run: 'metrics(["a","b","a"], ["a","b","a"], "a")', expect: { accuracy: 1, precision: 1, recall: 1 } },
            { name: 'it works for any label, not just "d"', run: '(() => { const m = metrics(["cat","dog","dog","cat"], ["dog","dog","cat","cat"], "dog"); return [m.accuracy, m.precision, m.recall]; })()', expect: [0.5, 0.5, 0.5] },
          ],
          hints: [
            'For each index `i`, compare `actual[i]` and `predicted[i]`. When they are equal, add 1 to `right`.',
            'A true positive is when both equal `positive`. A false positive is `predicted[i] === positive` but `actual[i]` is not. A false negative is the reverse.',
            'Return `accuracy: right / actual.length`, `precision: tp + fp ? tp / (tp + fp) : 0`, and the same pattern for recall with `tp + fn`.',
          ],
          solution: `const lots = (n, v) => Array(n).fill(v);

function metrics(actual, predicted, positive) {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  let right = 0;
  for (let i = 0; i < actual.length; i++) {
    if (actual[i] === predicted[i]) right++;
    if (predicted[i] === positive && actual[i] === positive) tp++;
    else if (predicted[i] === positive) fp++;
    else if (actual[i] === positive) fn++;
  }
  return {
    accuracy: right / actual.length,
    precision: tp + fp ? tp / (tp + fp) : 0,
    recall: tp + fn ? tp / (tp + fn) : 0,
  };
}

console.log(metrics([...lots(5, 'd'), ...lots(95, 'n')], lots(100, 'n'), 'd'));
`,
          after: 'The always-fine model scored 95% and caught nothing. Remember that when someone shows you a single accuracy number.',
        },
      },
      {
        check: {
          ask: 'On a test set where 2 of 100 photos are defective, a model says "fine" every time. What are its accuracy and recall?',
          replies: ['2% accuracy and 100% recall', '50% accuracy and 50% recall', '98% accuracy and 0% recall', '98% accuracy and 98% recall'],
          right: 2,
          why: 'It is right on all 98 fine photos, so accuracy is 98%. It catches none of the 2 defects, so recall is 0%.',
        },
      },
      {
        explain: {
          ask: 'Explain with an example why a model with 98% accuracy can still be useless.',
          look: ['imbalanced', 'recall', 'always', 'accuracy', 'rare'],
          model: 'If only 2% of cases are the thing you want to find, a model that always says "no" scores 98% accuracy but has zero recall. Accuracy hides the failure; recall and precision, with their counts, show it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Unit three is the job. Next time a request arrives from a real person, and you learn to turn it into a task a network can do.' },
    ],
    recap: [
      'Fine-tune with two learning rates: a normal rate for the new head, about a hundred times smaller for the pretrained body.',
      'Split photos by session or object, never one by one. Near-duplicates across the split make a test score a lie.',
      'Augment only training photos, and only with changes that keep the label true. Validation and test stay fixed.',
      'On imbalanced data, report precision and recall with their counts. A model that always says "no" has high accuracy and zero recall.',
    ],
    words: [
      { term: 'parameter group', means: 'a set of weights given its own learning rate inside one optimizer' },
      { term: 'data leak', means: 'information from the test set reaching training, which inflates the score' },
      { term: 'augmentation', means: 'making varied copies of training examples, such as flips and crops' },
      { term: 'class imbalance', means: 'one class being far more common than another in the data' },
      { term: 'confusion matrix', means: 'a table of true classes against predicted classes' },
    ],
    homework: {
      deed: 'Build a metrics calculator in a spreadsheet and test four cases',
      how: '1. In Google Sheets or Excel, make columns for TP, FP, FN and TN. 2. Add formulas for accuracy, precision and recall, with an IF to give 0 when a divisor is 0. 3. Enter four cases: a balanced model, a model that always says "no" on 5 defects in 100, a model that flags everything, and one of your own. 4. Under each, write one sentence: would you ship it? 5. Keep the file.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ai301-9',
    title: 'A Request Arrives: Scoping an Image Task',
    minutes: 13,
    goals: [
      'Turn a vague request into a task, a target number and a baseline',
      'Audit a small photo set for size, balance and label quality',
      'Write a scoping note a client can answer in two minutes',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the job. Work rarely arrives as a task. It arrives as a sentence, like "Can your AI spot scratches on my tabletops?"',
        board: {
          title: 'AI 301 · Lesson 9: A request arrives',
          lines: [
            'The client: a small workshop that photographs its tables',
            'The ask: "flag scratches before we ship"',
            'Your job: a task, a target number, a baseline',
            'Tools: a spreadsheet, a shared photo folder, an email',
          ],
        },
      },
      { say: 'Meet Maribel. Her workshop sells oak tables. A scratch a customer finds means a return, with shipping both ways. Today she checks every top by eye.' },
      { say: 'Before you touch code, ask questions. Engineers who skip this step build the right model for the wrong problem.' },
      {
        say: 'Here are the questions I ask first. They take ten minutes and save weeks.',
        board: {
          title: 'Questions to ask first',
          lines: [
            'What does a missed scratch cost? A false alarm?',
            'How many tables a week, and how many are scratched?',
            'Who takes the photos, with what, in what light?',
            'What happens today, and how well does it work?',
            'What would make her say it is good enough?',
          ],
        },
      },
      { say: 'Say Maribel answers: a miss costs about a hundred dollars of shipping and goodwill. A false alarm costs thirty seconds for a second look.' },
      {
        check: {
          ask: 'Missing a scratch costs far more than a false alarm. Which score should lead your report?',
          replies: ['Recall on scratched tops, with precision watched', 'Overall accuracy', 'Training loss', 'Precision alone'],
          right: 0,
          why: 'Recall says how many real scratches you catch, which is the costly part. Watch precision too, so the false alarms stay few. Accuracy would hide the misses.',
        },
      },
      { say: 'So the target might read: catch at least nine in ten scratched tops, with most warnings real. It is a number Maribel can understand and check.' },
      { say: 'Then the baseline, the thing to beat. Today that is her eye. Measure how many scratches slip past it first, or you cannot say you helped.' },
      {
        say: 'Next, audit the data she can give you. Count it, look at it, and ask who labeled it.',
        board: {
          title: 'A data audit',
          lines: [
            'Count: how many photos, and how many show a scratch',
            'Balance: scratched tops are usually rare',
            'Labels: two people label 50 photos, then compare',
            'Variety: light, angle, finish, background',
            'Rights: whose photos are they, and is use agreed',
          ],
        },
      },
      {
        solve: {
          title: 'How many scratched photos in the test set?',
          prompt: 'Maribel has 1,000 photos and 6% show a scratch. You hold out 15% of all photos as the test set, and it keeps the same 6% scratch rate. How many scratched photos does the test set hold?',
          answer: 9,
          hints: [
            'First, how many scratched photos in all? 6% of 1,000.',
            '60 scratched photos in all. The test set takes 15% of them.',
          ],
          solution: '6% of 1,000 is 60 scratched photos. The test set is 15% of the photos, so it gets 15% of them: 0.15 × 60 = 9.',
          after: 'Nine. Keep that number in mind.',
        },
      },
      { say: 'With nine scratched photos, one photo moves recall by eleven points. You cannot tell 90% from 70% with confidence. Get more scratched photos first.' },
      {
        solve: {
          title: 'How well do the labelers agree?',
          prompt: 'Two people label the same 50 photos independently. They disagree on 6 of them. What is their agreement, as a percent?',
          answer: 88,
          hints: [
            'Agreement is the photos they agree on, divided by the total.',
            '50 − 6 = 44 agreed. 44 out of 50.',
          ],
          solution: 'They agree on 50 − 6 = 44 photos. 44 / 50 = 0.88, or 88%.',
          after: 'If people disagree on one photo in eight, a model cannot be expected to be perfect. Fix the labeling rules first.',
        },
      },
      {
        check: {
          ask: 'Two people label the same photos and agree on only 70% of them. What is the sensible first step?',
          replies: ['Train a bigger network', 'Throw away the validation set', 'Average their answers and move on', 'Write clearer labeling rules and settle the disagreements'],
          right: 3,
          why: 'A model can only learn what the labels say. Unclear rules mean noisy labels, and noisy labels cap what any model can score. Settle the rules, then relabel.',
        },
      },
      { say: 'Now the deliverable. Maribel wants a note she can read in two minutes, in her words, not a notebook of curves and jargon.' },
      {
        say: 'A scoping note has five parts. Keep it short enough to answer from a phone.',
        board: {
          title: 'The scoping note',
          lines: [
            'What I understood the task to be',
            'The target, in her terms, and what we beat today',
            'What I need from her: photos, labels, a time frame',
            'What the tool will not do',
            'When she hears from me next',
          ],
        },
      },
      {
        code: {
          title: 'Write the Scoping Note',
          kind: 'write',
          prompt: 'Maribel has sent her request. Write the email you send back, in plain words. Say what you understood, the target in her terms (how many scratches it should catch), what she does today, what you need from her, and what the tool will not do. About 100 to 200 words, with a greeting and sign-off.',
          starter: 'Hi Maribel, I will train a convolutional neural network on your tabletop images and optimize validation loss over many epochs. Send images.',
          tests: [
            { name: 'about 90 to 200 words', words: [90, 200] },
            { name: 'a greeting, a few short paragraphs and a sign-off', paragraphs: [3, 6] },
            { name: 'mentions scratches', uses: 'scratch', flags: 'i' },
            { name: 'says how many it should catch', uses: '\\b(catch|caught|miss|missed|recall)\\b', flags: 'i' },
            { name: 'gives a number to aim for', uses: '\\d' },
            { name: 'says what happens today (the baseline)', uses: '\\b(today|right now|currently|at the moment|by eye)\\b', flags: 'i' },
            { name: 'asks for photos', uses: '\\bphotos?\\b', flags: 'i' },
            { name: 'says what the tool will not do', uses: 'won.t|will not|cannot|can.t|not replace', flags: 'i' },
            { name: 'no jargon her customers would not know', lacks: 'neural|epoch|gradient|loss|convolution', flags: 'i' },
          ],
          hints: [
            'Open with what you understood: a tool that looks at a phone photo of each finished tabletop and warns about scratches before shipping.',
            'Give the target as a count she understands, like "catch at least 9 in 10 scratched tops", and say that today she checks by eye.',
            'Close with what you need (a couple of weeks of photos with the scratched ones marked) and what the tool will not do (replace her eye on close calls).',
          ],
          solution: 'Hi Maribel,\n\nThanks for the details. As I understand it, you want a tool that looks at a phone photo of each finished tabletop and warns you about scratches before it ships. A missed scratch costs you far more than a second look, so I would aim to catch at least 9 in 10 scratched tops, with most warnings being real ones.\n\nRight now you or your partner check every top by eye, so first I will count how many scratches that check misses. That gives us something to beat. To build the tool I need about two weeks of photos, taken in your normal light, with the scratched ones marked.\n\nThe tool will not replace your eyes on a close call, and it will not judge anything but scratches. I will send you a short report with real numbers next Friday.\n\nBest,\n[your name]',
          review: 'Look for: plain words, a target she can check, a baseline, a clear ask, an honest limit. No jargon.',
          after: 'That is a real piece of engineering work. Clients remember the person who asked good questions and wrote it plainly.',
        },
      },
      {
        explain: {
          ask: 'Explain why you ask what each kind of mistake costs before you choose a metric.',
          look: ['miss', 'false alarm', 'recall', 'cost', 'metric'],
          model: 'Different mistakes cost different amounts. If a missed scratch costs far more than a false alarm, the metric should reward catching scratches, which is recall, while watching precision. Without asking, you might optimize overall accuracy and ship something that misses the costly cases.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: your model works, and a teammate asks why last Tuesday’s number differs from today’s. That is the experiment habit.' },
    ],
    recap: [
      'Ask first: what a miss and a false alarm cost, how much data exists, who takes the photos, and what happens today.',
      'Turn the answers into a target in the client’s terms and a baseline to beat, such as the human check as it is now.',
      'Audit the data: count, balance, label agreement and variety. Nine scratched test photos is too few to trust a score.',
      'Send a short plain note: what you understood, the target, what you need, and what the tool will not do.',
    ],
    words: [
      { term: 'scoping', means: 'turning a vague request into a clear task, target and plan before building' },
      { term: 'baseline', means: 'how well the current method does, which a new model must beat' },
      { term: 'labeler agreement', means: 'the share of examples two people label the same way' },
      { term: 'positive class', means: 'the thing you are trying to find, such as a scratch' },
      { term: 'data audit', means: 'checking a dataset’s size, balance, labels and variety before training' },
    ],
    homework: {
      deed: 'Write a scoping note for a real image task for someone you know',
      how: '1. Pick a task a person or small business you know could use a photo classifier for (a shop sorting stock, a club tracking gear, a family sorting plants). Ask them first. 2. Write five questions and note their answers, or your best guesses. 3. Write a target in their terms and say what they do today. 4. Count how many photos you could realistically gather in a week. 5. Write the note in 100 to 200 words and send it to them, or keep it.',
      link: 'https://developers.google.com/machine-learning/guides/rules-of-ml',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ai301-10',
    title: 'Experiments You Can Trust: Logs, Seeds, Comparisons',
    minutes: 13,
    goals: [
      'Fix the seeds and record the settings of every run',
      'Keep a run log a teammate could follow',
      'Compare two settings fairly using several seeds',
    ],
    steps: [
      {
        say: 'On the job, results get questioned. Your teammate Dev asks: same code, 91% last Tuesday, 88% today. Which number do we believe?',
        board: {
          title: 'AI 301 · Lesson 10: Experiments you can trust',
          lines: [
            'The problem: results nobody can repeat',
            'The tools: seeds, a config, git, a run log',
            'The habit: change one thing at a time',
            'The test: several seeds, then compare',
          ],
        },
      },
      { say: 'Training has chance in it: random starting weights, shuffled batches, random augmentation. Different chance, different result. One number is one draw.' },
      { say: 'Step one is to fix what you can. Set the seeds at the top of the script, for Python, NumPy and PyTorch alike.' },
      {
        say: 'Four lines, and you will paste them at the top of every training script from now on.',
        board: {
          title: 'Fix the seeds',
          code: 'import random\nimport numpy as np\nimport torch\n\nSEED = 42\nrandom.seed(SEED)\nnp.random.seed(SEED)\ntorch.manual_seed(SEED)',
        },
      },
      { say: 'Some GPU operations are not exactly repeatable, so a tiny difference can remain. PyTorch has stricter switches, but they cost speed.' },
      {
        check: {
          ask: 'You set every seed, and two GPU runs still differ in the fourth decimal. What is the most likely reason?',
          replies: ['Some GPU operations are not exactly repeatable', 'The seed did nothing at all', 'Python has a bug', 'The validation set is random'],
          right: 0,
          why: 'Seeds fix the random choices, but a few GPU kernels add numbers in an order that can vary. The differences are tiny. They are a reason to run several seeds, not to panic.',
        },
      },
      { say: 'Step two: write down every run. A seed is no help if nobody can say what else changed. A run log is a spreadsheet with one row per run.' },
      {
        say: 'Here is a row. Keep it plain. You will thank yourself in three weeks.',
        board: {
          title: 'One row of a run log',
          lines: [
            'Date · git commit · seed · learning rate · batch size',
            'Model · layers trained · augmentation · epochs',
            'Best validation accuracy · test score left blank',
            'Minutes taken · what I changed since the last row',
            'One line: what I think this means',
          ],
        },
      },
      { say: 'Tools help. TensorBoard draws curves from a log folder, and Weights and Biases keeps runs online. A spreadsheet and git commits are a fine start.' },
      { say: 'Step three: compare fairly. Change one thing at a time, run each setting with several seeds, and look at the spread, not only the average.' },
      {
        say: 'Here are two settings, each run with three seeds. Look at how far each one wanders by itself.',
        board: {
          title: 'Comparing two settings',
          lines: [
            'A: 90.2, 89.1, 91.0 → mean 90.1, range 1.9',
            'B: 91.5, 88.4, 90.9 → mean 90.3, range 3.1',
            'Difference of means: 0.2, smaller than either range',
            'Verdict: too close to call',
            'Our rule: win only if the gap beats the larger range',
          ],
        },
      },
      {
        solve: {
          title: 'The mean of three seeds',
          prompt: 'Setting C, run with three seeds, scored 93.0, 92.5 and 93.4 percent accuracy. What is its mean, to two decimals?',
          answer: 92.97,
          tolerance: 0.02,
          unit: '%',
          hints: [
            'Add the three scores, then divide by 3.',
            '93.0 + 92.5 + 93.4 = 278.9. Divide by 3.',
          ],
          solution: '93.0 + 92.5 + 93.4 = 278.9. Divided by 3 that is 92.97.',
          after: 'C’s three runs stay within one point of each other. That is a steady setting.',
        },
      },
      { say: 'C beats A by about 2.9 points, and A’s own range is 1.9. That gap is worth believing. It is a rule of thumb; real teams use more seeds and tests.' },
      {
        code: {
          title: 'Compare Two Settings Fairly',
          kind: 'js',
          prompt: 'Write two functions.\n\n`mean(values)` — the average of an array of numbers.\n\n`compare(a, b)` — `a` and `b` are arrays of scores, one per seed. A range is the largest score minus the smallest. If the two means differ by more than the larger of the two ranges, return `\'first\'` when `a` has the higher mean, or `\'second\'` otherwise. If they do not differ by more than that, return `\'tie\'`.',
          starter: `function mean(values) {
  return 0;
}

function compare(a, b) {
  // a range is max - min
  return 'tie';
}

console.log(compare([92, 92.5, 93], [90, 90.5, 91])); // 'first'
`,
          tests: [
            { name: 'mean of the three seeds of A is 90.1', run: 'Math.round(mean([90.2, 89.1, 91.0]) * 100) / 100', expect: 90.1 },
            { name: 'A against B is too close: tie', run: 'compare([90.2, 89.1, 91.0], [91.5, 88.4, 90.9])', expect: 'tie' },
            { name: 'C against A: C is clearly higher, so first', run: 'compare([93.0, 92.5, 93.4], [90.2, 89.1, 91.0])', expect: 'first' },
            { name: 'A against C: second', run: 'compare([90.2, 89.1, 91.0], [93.0, 92.5, 93.4])', expect: 'second' },
            { name: 'steady runs with a 2-point gap: first', run: 'compare([92, 92], [90, 90])', expect: 'first' },
            { name: 'identical results tie', run: 'compare([90, 91], [90, 91])', expect: 'tie' },
          ],
          hints: [
            '`mean` is the sum divided by the length: `values.reduce((s, v) => s + v, 0) / values.length`.',
            'A range is `Math.max(...values) - Math.min(...values)`. Take the larger of the two ranges as the margin.',
            'Let `diff = mean(a) - mean(b)`. If `Math.abs(diff) <= margin` return `\'tie\'`; otherwise return `\'first\'` when `diff > 0`, else `\'second\'`.',
          ],
          solution: `function mean(values) {
  return values.reduce((s, v) => s + v, 0) / values.length;
}

function range(values) {
  return Math.max(...values) - Math.min(...values);
}

function compare(a, b) {
  const diff = mean(a) - mean(b);
  const margin = Math.max(range(a), range(b));
  if (Math.abs(diff) <= margin) return 'tie';
  return diff > 0 ? 'first' : 'second';
}

console.log(compare([92, 92.5, 93], [90, 90.5, 91])); // 'first'
`,
          after: 'It is crude, and it still keeps you from announcing a win that is only noise.',
        },
      },
      {
        lab: {
          title: 'The same settings, three seeds',
          at: 1,
          intro: 'Come to the training bench. Tavita will train the same network three times with the same settings and only the seed changed.',
          steps: [
            {
              do: 'Train with seed 1',
              see: 'The curves settle and validation accuracy ends at 90.2%. Tavita writes the number and the commit in her log.',
            },
            {
              do: 'Train with seed 2',
              see: 'Same code, same data, same settings. This time it ends at 89.1%.',
            },
            {
              do: 'Train with seed 3',
              see: 'This time 91.0%. The three runs wander by nearly two points, with nothing changed but chance.',
            },
            {
              do: 'Answer Dev’s question',
              ask: 'Dev saw 91% one day and 88% another, with the same code. What is the most likely explanation?',
              replies: ['Ordinary run-to-run variation from different seeds', 'The code changed itself overnight', 'The GPU was tired on Tuesday'],
              right: 0,
              why: 'Random starts and shuffles move a result by a point or two. Neither number is wrong. Report the mean and range over several seeds instead.',
            },
          ],
          record: 'Write one sentence you could say to Dev about his two numbers.',
          after: 'A single run is a draw from a distribution. Treat it like one.',
        },
      },
      {
        check: {
          ask: 'You change the learning rate once and score 1.2 points higher than your last run. What should you do next?',
          replies: ['Ship it today', 'Change two more things at once', 'Repeat with several seeds before believing it', 'Delete the old run from the log'],
          right: 2,
          why: 'One run moving by a point or so can be chance alone. Run the new setting with several seeds, and compare the means and the spread.',
        },
      },
      {
        note: {
          prompt: 'Write the three habits from today: fix, log, compare. One line each, in your words.',
          example: 'Fix: set every seed at the top. Log: one row per run with commit and settings. Compare: three seeds, look at the range.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, someone else will use your model. That takes a model card and a clean handoff.' },
    ],
    recap: [
      'Training has chance in it. Set random, NumPy and PyTorch seeds, and expect tiny GPU differences even so.',
      'Keep a run log: date, git commit, seed, settings, scores and a one-line note, so any run can be repeated.',
      'Compare settings with several seeds and look at the range. A gap smaller than the spread is not a win.',
      'Change one thing at a time. Never report a single run as the truth.',
    ],
    words: [
      { term: 'seed', means: 'a number that fixes the random choices a program makes, so a run can repeat' },
      { term: 'run log', means: 'a record with one row per training run: settings, commit, scores and notes' },
      { term: 'reproducible', means: 'able to give the same result again from the same code, data and settings' },
      { term: 'TensorBoard', means: 'a tool that draws training curves from a folder of logs' },
      { term: 'commit hash', means: 'the unique id git gives a saved version of your code' },
    ],
    homework: {
      deed: 'Run one small experiment with three seeds and log it',
      how: '1. Open the PyTorch quickstart (or your own small model) in Colab. 2. Add the seed lines to the top. 3. Train three times, with seeds 1, 2 and 3, writing the final accuracy of each. 4. In a spreadsheet, log each run: date, seed, settings, accuracy. 5. Compute the mean and the range, and write one sentence you could tell a teammate. 6. Keep the sheet.',
      link: 'https://pytorch.org/docs/stable/notes/randomness.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ai301-11',
    title: 'The Model Card and the Handoff',
    minutes: 13,
    goals: [
      'Write the sections of a model card in plain words',
      'Report accuracy by slice, not only overall',
      'Package a model so another engineer can run it',
    ],
    steps: [
      {
        say: 'Someone else will run your model. Priya builds the workshop’s tools. She never opened your notebook, and she should not have to.',
        board: {
          title: 'AI 301 · Lesson 11: The model card',
          lines: [
            'A model card says what the model is, and is not',
            'Report scores by slice, not only overall',
            'Hand off weights, preprocessing, versions, a test',
            'Be honest about limits and where data came from',
          ],
        },
      },
      { say: 'A model card is a short document that travels with a model. Researchers at Google proposed the idea in 2019, and Hugging Face hosts one per model.' },
      {
        say: 'Here are the usual sections. Keep each one short and true.',
        board: {
          title: 'Sections of a model card',
          lines: [
            'What it does, in one sentence',
            'Intended use, and uses it is NOT for',
            'Training data: what, how many, who labeled it',
            'Scores: overall and by slice',
            'Limits: where it fails, what was never tested',
          ],
        },
      },
      { say: '"Flags scratches on oak tabletops photographed under the shop lights" is useful. "Detects defects" is a promise you cannot keep.' },
      {
        check: {
          ask: 'Which line belongs under Limits in the card?',
          replies: ['Trained with Adam at 0.0001', 'Fine-tuned from a pretrained ResNet-18', 'Recall fell to 70% on photos taken in dim light', 'Training took 14 minutes'],
          right: 2,
          why: 'Limits say where the model fails or was never tested. The other lines are training details. A person deciding whether to trust the model needs the dim-light fact.',
        },
      },
      { say: 'Slices matter. An overall score averages easy cases with hard ones, and the hard ones hide inside it. Slice by what could differ in real use.' },
      {
        say: 'Light, camera, table finish and background are good slices for Maribel’s photos. Look at what one slice can do to a score.',
        board: {
          title: 'A slice hides a problem',
          lines: [
            '200 test photos, 180 right: overall 90%',
            'Bright light: 140 photos, 138 right: 98.6%',
            'Dim light: 60 photos, 42 right: 70%',
            'The card must say so, and so must the handoff',
          ],
        },
      },
      {
        solve: {
          title: 'Accuracy on one slice',
          prompt: 'Of 200 test photos, 180 were classified right overall. Sixty of the photos were taken in dim light, and 42 of those were right. What was the accuracy on the dim-light photos, as a percent?',
          answer: 70,
          hints: [
            'Use only the dim-light photos: how many right, out of how many?',
            '42 right out of 60.',
          ],
          solution: 'Only the dim-light photos count: 42 right out of 60 is 42 / 60 = 0.70, or 70%. The overall 90% hides it.',
          after: 'Ninety percent overall, seventy where it counts. The card has to say so.',
        },
      },
      { say: 'Reporting by slice is just a loop. You group the test photos by a tag and score each group. Let us write it.' },
      {
        code: {
          title: 'Accuracy by Slice',
          kind: 'js',
          prompt: 'Write `sliceAccuracy(rows, key)`. Each row is an object like `{ light: \'dim\', right: true }`, where `right` says whether the model got that photo right. Return an object that maps each different value of `row[key]` to the share of its rows that were right, as a number from 0 to 1.',
          starter: `const make = (light, n, ok) => Array.from({ length: n }, (_, i) => ({ light, right: i < ok }));
const test = [...make('bright', 140, 138), ...make('dim', 60, 42)];

function sliceAccuracy(rows, key) {
  const seen = {};
  // for each row: add 1 to the total of its slice, and 1 to the right count when it is right
  return {};
}

console.log(sliceAccuracy(test, 'light')); // dim 0.7, bright about 0.986
`,
          tests: [
            { name: 'dim photos: 42 of 60 is 0.7', run: 'sliceAccuracy(test, "light").dim', expect: 0.7 },
            { name: 'bright photos: 138 of 140 is about 0.986', run: 'Math.round(sliceAccuracy(test, "light").bright * 1000) / 1000', expect: 0.986 },
            { name: 'it finds every slice and no others', run: 'Object.keys(sliceAccuracy(test, "light")).sort()', expect: ['bright', 'dim'] },
            { name: 'it works for any key', run: 'sliceAccuracy([{ cam: "a", right: true }, { cam: "a", right: false }, { cam: "b", right: true }], "cam")', expect: { a: 0.5, b: 1 } },
            { name: 'an empty list gives no slices', run: 'sliceAccuracy([], "light")', expect: {} },
          ],
          hints: [
            'Keep an object of counts per slice: `seen[row[key]] = seen[row[key]] || { total: 0, right: 0 };`.',
            'For every row add 1 to `total`, and add 1 to `right` when `row.right` is true.',
            'At the end build the answer: for each slice, `result[name] = seen[name].right / seen[name].total`.',
          ],
          solution: `const make = (light, n, ok) => Array.from({ length: n }, (_, i) => ({ light, right: i < ok }));
const test = [...make('bright', 140, 138), ...make('dim', 60, 42)];

function sliceAccuracy(rows, key) {
  const seen = {};
  for (const row of rows) {
    const name = row[key];
    seen[name] = seen[name] || { total: 0, right: 0 };
    seen[name].total++;
    if (row.right) seen[name].right++;
  }
  const result = {};
  for (const name of Object.keys(seen)) {
    result[name] = seen[name].right / seen[name].total;
  }
  return result;
}

console.log(sliceAccuracy(test, 'light'));
`,
          after: 'A dozen lines, and your card can say where the model is strong and where it is not.',
        },
      },
      { say: 'Now the handoff. Priya needs the weights, the class names in order, the exact preprocessing, the library versions and an example that proves it works.' },
      {
        say: 'Put it all in one folder. If she can run it without asking you a question, the handoff is good.',
        board: {
          title: 'The handoff folder',
          lines: [
            'model.pt: torch.save(model.state_dict(), "model.pt")',
            'classes.txt: one name a line, in output order',
            'preprocess: the same resize, crop and normalize numbers',
            'requirements.txt: the torch and torchvision versions',
            'example.jpg with the answer it should give',
          ],
        },
      },
      { say: 'The most common handoff bug is preprocessing. If training normalized the photos and Priya’s code does not, the model quietly gets worse.' },
      {
        check: {
          ask: 'Priya loads your weights but forgets the normalization step you used in training. What happens?',
          replies: ['PyTorch refuses to load the weights', 'No error, but accuracy quietly drops', 'It fixes the colors by itself', 'Nothing changes'],
          right: 1,
          why: 'The weights load fine, and the model runs, but it sees inputs unlike those it trained on. Scores fall with no warning. The example photo with its expected answer catches this.',
        },
      },
      { say: 'Ethics belong in the card too. Say where the photos came from, and check the licenses of any dataset or pretrained weights you used.' },
      {
        explain: {
          ask: 'Explain what Priya needs in order to run your model without asking you anything.',
          look: ['weights', 'preprocessing', 'classes', 'versions', 'example'],
          model: 'She needs the weights file, the class names in output order, the exact preprocessing (size, crop, normalization), the library versions, and one example input with its expected output so she can tell it works. The model card tells her what it is for and where it fails.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last lesson of the job: the model is on a plain laptop. How fast is it, how big, and how will you know when it goes stale?' },
    ],
    recap: [
      'A model card says what the model does, what it is for and not for, the data, the scores by slice, and its limits.',
      'An overall score can hide a weak slice. Score by light, camera or finish, and say where it fails.',
      'A handoff folder holds weights, class order, exact preprocessing, library versions and an example with its answer.',
      'Missing preprocessing causes silent errors. State where data came from, and check licenses.',
    ],
    words: [
      { term: 'model card', means: 'a short document describing a model’s purpose, data, scores and limits' },
      { term: 'slice', means: 'a subset of the test data, such as dim-light photos, scored on its own' },
      { term: 'state_dict', means: 'PyTorch’s dictionary of a model’s learned weights, saved with torch.save' },
      { term: 'intended use', means: 'the job a model was built and tested for' },
      { term: 'handoff', means: 'passing a finished model to another person in a form they can run' },
    ],
    homework: {
      deed: 'Read a real model card, then write one for a model you trained',
      how: '1. Open the Hugging Face list of image-classification models and read the card of one. 2. Note what it says on intended use, data, scores and limits, and what it leaves out. 3. Take a model you trained in this class, such as the lesson 4 photo model. 4. Write a one-page card: what it does, intended use and not, data, scores (by slice if you can), limits. 5. Save it as a text file.',
      link: 'https://huggingface.co/docs/hub/model-cards',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ai301-12',
    title: 'Shipping and Watching: Speed, Size and Drift',
    minutes: 14,
    goals: [
      'Measure how fast a model answers with a median and a percentile',
      'Estimate a weights file’s size from its parameter count',
      'Plan how to notice drift and roll back a model',
    ],
    steps: [
      {
        say: 'Priya’s tool will run your model on a plain laptop with no graphics card. Training is over. Now the model only answers.',
        board: {
          title: 'AI 301 · Lesson 12: Shipping and watching',
          lines: [
            'The model runs on the workshop laptop',
            'Speed: typical and slowest, not one average',
            'Size: parameters × bytes',
            'Watching: drift, spot checks, a way back',
          ],
        },
      },
      { say: 'To answer, put the model in eval mode and turn off gradient tracking. It saves time and memory, and it switches off training-only layers like dropout.' },
      {
        say: 'This is the whole answering code. Notice the unsqueeze: the model expects a batch, even of one.',
        board: {
          title: 'Answering with a model',
          code: 'model.eval()\nwith torch.inference_mode():\n    out = model(photo.unsqueeze(0))\npred = out.argmax(dim=1).item()\nprint(classes[pred])',
        },
      },
      { say: 'Speed first. Time many calls, because the first is slow while things warm up. Then report a typical time and a slow one, such as the 95th percentile.' },
      {
        say: 'Here is how I time a model. Follow it, and say which machine you used.',
        board: {
          title: 'Timing a model',
          lines: [
            'Warm up: run a few calls and ignore them',
            'Time 100 calls, one photo each',
            'Median: half the calls were faster than this',
            'p95: 95 of 100 calls finished within this time',
            'Report both, and the hardware you measured on',
          ],
        },
      },
      {
        check: {
          ask: 'Most calls take 30 ms, but the slowest 5% take over 400 ms. What do you tell Priya?',
          replies: ['Only the fastest call', 'Only the average', 'Speed does not matter here', 'The typical time and the slow tail, on that laptop'],
          right: 3,
          why: 'One number hides the slow calls that a user feels. Report the typical time and a high percentile, and name the hardware, since a different laptop gives different numbers.',
        },
      },
      {
        code: {
          title: 'Find a Percentile',
          kind: 'js',
          prompt: 'Write `percentile(values, p)` using the nearest-rank method. Sort a copy of `values` from smallest to largest. With `n` values, the rank is `Math.ceil(p * n / 100)` (at least 1). Return the value at that rank, counting from 1. Do not change the array that was passed in.',
          starter: `function percentile(values, p) {
  // sort a copy from smallest to largest, then pick the value at the rank
  return 0;
}

const times = Array.from({ length: 100 }, (_, i) => i + 1);
console.log(percentile(times, 95)); // 95
`,
          tests: [
            { name: 'p95 of 1 to 100 is 95', run: 'percentile(times, 95)', expect: 95 },
            { name: 'p50 of five values is the middle, 30', run: 'percentile([10, 20, 30, 40, 50], 50)', expect: 30 },
            { name: 'p100 is the largest', run: 'percentile([10, 20, 30, 40, 50], 100)', expect: 50 },
            { name: 'it sorts numbers, not text: [9, 100, 20] p100 is 100', run: 'percentile([9, 100, 20], 100)', expect: 100 },
            { name: 'it leaves the original order alone', run: '(() => { const a = [50, 10, 40]; percentile(a, 50); return a; })()', expect: [50, 10, 40] },
            { name: 'p0 gives the smallest', run: 'percentile([5, 3, 9], 0)', expect: 3 },
          ],
          hints: [
            'Copy and sort numerically: `[...values].sort((a, b) => a - b)`. The default sort compares text.',
            'The rank is `Math.max(1, Math.ceil(p * sorted.length / 100))`.',
            'Return `sorted[rank - 1]`, because ranks count from 1 and arrays from 0.',
          ],
          solution: `function percentile(values, p) {
  const sorted = [...values].sort((a, b) => a - b);
  const rank = Math.max(1, Math.ceil(p * sorted.length / 100));
  return sorted[rank - 1];
}

const times = Array.from({ length: 100 }, (_, i) => i + 1);
console.log(percentile(times, 95)); // 95
`,
          after: 'The default sort puts 100 before 9, which is a classic bug. Always give sort a number comparison.',
        },
      },
      { say: 'Size next. A parameter stored as a 32-bit float takes 4 bytes. ResNet-18 has about 11.7 million parameters, so its weights are close to 47 megabytes.' },
      {
        solve: {
          title: 'The size of a weights file',
          prompt: 'A model has 11,700,000 parameters stored as 32-bit floats, 4 bytes each. About how many megabytes is the weights file? (Take 1 MB as 1,000,000 bytes.)',
          answer: 46.8,
          unit: 'MB',
          hints: [
            'Bytes = parameters × bytes per parameter.',
            '11,700,000 × 4 = 46,800,000 bytes. Divide by 1,000,000.',
          ],
          solution: '11,700,000 × 4 bytes = 46,800,000 bytes. Divided by 1,000,000 that is 46.8 MB.',
          after: 'Small enough to email. Larger models are a different story.',
        },
      },
      { say: 'Half-precision floats use 2 bytes and 8-bit integers use 1, so the file can shrink to a half or a quarter. Test accuracy again afterward.' },
      { say: 'Now watching. A model is a snapshot of the world as it was when you trained it. When the world changes, scores slide, and nothing crashes to warn you.' },
      {
        say: 'This is called drift. It is quiet and common, and the fix is to notice early.',
        board: {
          title: 'Drift',
          lines: [
            'The workshop swaps its bulbs: photos turn darker',
            'A new phone: different color and sharpness',
            'A new table finish the model never saw',
            'Nothing crashes. Accuracy just slips',
            'Watch the inputs, and spot-check the outputs',
          ],
        },
      },
      { say: 'Two cheap habits. Log one simple fact about each photo, such as its brightness. And each week, a person checks twenty predictions against reality.' },
      {
        check: {
          ask: 'The average brightness of incoming photos halves after a lighting change. What is the sensible first response?',
          replies: ['Ignore it; models adapt on their own', 'Delete the brightness log', 'Check a fresh labeled sample, and retrain if scores fell', 'Raise the learning rate'],
          right: 2,
          why: 'A shift in the inputs is a warning, not proof of failure. Label a fresh sample of recent photos and measure. If the scores fell, retrain with photos from the new light.',
        },
      },
      { say: 'Last, a way back. Keep the previous model file and a note on how to switch. If the new one misbehaves, rolling back should take minutes.' },
      {
        lab: {
          title: 'Time the model, watch the inputs',
          at: 0,
          intro: 'Come to the demonstration table. The workshop’s laptop runs the model on photo after photo while a log of brightness scrolls beside it.',
          steps: [
            {
              do: 'Run the first photo',
              see: 'The first call takes 1.9 seconds, while the weights load and things warm up. The next calls take about 30 milliseconds.',
            },
            {
              do: 'Time 100 photos',
              ask: 'The median is 30 ms and the 95th percentile is 85 ms. What do you report?',
              replies: ['Typically 30 ms, with slow cases about 85 ms', '30 ms every time', '85 ms is the typical time'],
              right: 0,
              why: 'The median says what is typical and p95 says what a slow call looks like. Give both, and name the laptop.',
            },
            {
              do: 'Check the brightness log',
              see: 'The average brightness was near 120 all spring. This week it reads 70. The photos taken since the bulbs were changed are darker.',
            },
            {
              do: 'Spot-check twenty photos',
              ask: 'Fourteen of twenty are right, where eighteen is normal. What next?',
              replies: ['Collect labeled dim photos and retrain; roll back if needed', 'Report that all is fine', 'Wait a year and look again'],
              right: 0,
              why: 'The drop and the darker photos point to the same cause. Add dim-light photos to the training data, retrain, and test on a fresh sample. Roll back meanwhile if errors cost real money.',
            },
          ],
          record: 'Write the three lines you would send Priya about watching this model.',
          after: 'That is what keeps a model useful after the launch day: timing, a log, a spot check and a way back.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line plan for watching a deployed model: what you log, what you check weekly, how you roll back.',
          example: 'Log brightness per photo. Check 20 predictions each Friday. Keep model_v1.pt and swap the file name to roll back.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the job, from request to watching. Unit four is yours: one project, four sittings, and something real to keep.' },
    ],
    recap: [
      'Answer in eval mode with gradients off. Time many calls after a warm-up, and report the median and a percentile such as p95.',
      'A 32-bit parameter takes 4 bytes. 11.7 million parameters is about 47 MB. Half precision halves it, but test accuracy again.',
      'Drift is the world changing under a model. Log a simple input fact, spot-check predictions weekly, and watch for slips.',
      'Always keep the previous model and a note on how to roll back to it.',
    ],
    words: [
      { term: 'inference', means: 'using a trained model to answer, as opposed to training it' },
      { term: 'percentile (p95)', means: 'the time within which 95 of every 100 calls finished' },
      { term: 'drift', means: 'a slow change in the real-world inputs that makes a trained model less accurate' },
      { term: 'quantization', means: 'storing a model’s numbers in fewer bits to make it smaller and faster' },
      { term: 'rollback', means: 'switching back to the previous model after a bad release' },
    ],
    homework: {
      deed: 'Time a pretrained model on your own computer and report it',
      how: '1. In Colab (a CPU runtime) or on your laptop, load torchvision’s resnet18 with pretrained weights and call model.eval(). 2. Make a random input of shape (1, 3, 224, 224). 3. Run 5 warm-up calls, then time 50 calls with time.perf_counter. 4. Compute the median and the 95th percentile with numpy.percentile. 5. Save the weights with torch.save and check the file size against about 47 MB. 6. Write three sentences you would tell a teammate.',
      link: 'https://pytorch.org/vision/stable/models.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ai301-13',
    title: 'Project Plan: Three Things, a Target, a Photo Plan',
    minutes: 13,
    goals: [
      'Choose three things a model can tell apart from photos you can take',
      'Plan photo sessions so the test photos are genuinely new',
      'Write a one-page plan with a target and a baseline',
    ],
    steps: [
      {
        say: 'Unit four is your project. In four sittings you will build a photo sorter for three things in your own life, test it honestly, and publish it.',
        board: {
          title: 'AI 301 · Lesson 13: Plan the project',
          lines: [
            'The project: a three-class photo sorter, yours to keep',
            '13 Plan · 14 Do it · 15 Check · 16 Show it',
            'Free tools: a phone, Colab, a free GitHub account',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'This grows out of the two-thing classifier from lesson four. Now there are three classes, a proper split, a run log, an error review and a model card.' },
      { say: 'Pick three things you can photograph yourself. They should look different enough to tell apart, and alike enough to be a real challenge.' },
      {
        say: 'Three kinds of mug, plant, shoe, snack or tool all work. Use this list as you choose.',
        board: {
          title: 'Choosing your three',
          lines: [
            'Things you own or can photograph freely, today',
            'Different but not trivial: three mugs, not mug, car, cat',
            'No people, no faces, no private places in the photos',
            'About 50 photos each to start; 60 is better',
            'Something you care about: you will look at it a lot',
          ],
        },
      },
      { say: 'Privacy first. Photograph objects, not people. No faces, no children, no other people’s homes, no documents. Your project should be safe to publish.' },
      {
        check: {
          ask: 'Which of these is the best choice for your project?',
          replies: ['Photos of your friends’ faces, with their names', 'Pictures taken through a neighbor’s window', 'Three kinds of your own mugs, photographed at home', 'Screenshots of other people’s private messages'],
          right: 2,
          why: 'Your own objects, photographed at home, are yours to use and to publish. Other people’s faces, homes and messages are their private business, and a model built on them can hurt them.',
        },
      },
      { say: 'Variety is the second thing. Shoot each object in different light, on different surfaces, from different angles, on different days.' },
      { say: 'A network will learn the table if only one table ever appears. Give it a reason to look at the object instead.' },
      {
        say: 'Here is a photo plan that builds the split into the shooting itself.',
        board: {
          title: 'A photo plan',
          lines: [
            'Sessions: 4, on different days or in different rooms',
            'Each session: about 15 photos of each thing',
            'Names: mug_a_s1_01.jpg = thing, session, number',
            'Last session is the test; the one before is validation',
            'Never move a photo between sessions after you look',
          ],
        },
      },
      { say: 'That keeps whole sessions on one side of the split, the rule from lesson eight. The test photos come from another day and another light than training.' },
      {
        solve: {
          title: 'How many test photos?',
          prompt: 'You plan 3 things, 4 sessions, and 15 photos of each thing in each session. The last session is the test set. How many photos are in the test set?',
          answer: 45,
          hints: [
            'One session holds 15 photos of each of the 3 things.',
            '3 × 15.',
          ],
          solution: 'One session has 15 photos of each of 3 things: 3 × 15 = 45. The test set is that one session, so 45 photos (180 in all across the four sessions).',
          after: 'Forty-five: fifteen per class. One photo moves a class’s score by about seven points. Small, but honest.',
        },
      },
      {
        say: 'Now your target and baseline. Three even classes means a model that guesses gets about a third right. You need a target that is worth shipping.',
        board: {
          title: 'Your target and baseline',
          lines: [
            'Baseline: always guessing one class gets about 33%',
            'Target: at least 85%, which is 39 of 45 test photos',
            'Also watch recall for each class, not only the total',
            'Write both down before you train anything',
          ],
        },
      },
      {
        code: {
          title: 'Split by Session',
          kind: 'js',
          prompt: 'Write `splitBySession(photos)`. Each photo is `{ file, session }`, with `session` a number. Put the photos of the highest session in `test`, the photos of the next highest in `val`, and all the others in `train`. Return `{ train, val, test }`, each an array of file names. No photo may end up in two parts, and sessions may be given in any order.',
          starter: `const photos = [];
for (const session of [1, 2, 3, 4]) {
  for (const thing of ['a', 'b', 'c']) {
    for (let i = 1; i <= 2; i++) {
      photos.push({ file: thing + '_s' + session + '_' + i, session });
    }
  }
}

function splitBySession(photos) {
  // find the sessions, sorted as numbers; the last is test, the one before is val
  return { train: [], val: [], test: [] };
}

const parts = splitBySession(photos);
console.log(parts.train.length, parts.val.length, parts.test.length); // 12 6 6
`,
          tests: [
            { name: 'sizes are 12 train, 6 val, 6 test', run: '(() => { const p = splitBySession(photos); return [p.train.length, p.val.length, p.test.length]; })()', expect: [12, 6, 6] },
            { name: 'the test photos all come from session 4', run: 'splitBySession(photos).test.every((f) => f.includes("_s4_"))', expect: true },
            { name: 'the validation photos all come from session 3', run: 'splitBySession(photos).val.every((f) => f.includes("_s3_"))', expect: true },
            { name: 'no photo is in two parts', run: '(() => { const p = splitBySession(photos); return new Set([...p.train, ...p.val, ...p.test]).size; })()', expect: 24 },
            { name: 'three sessions in any order: session 1 trains', run: 'splitBySession([{ file: "x", session: 3 }, { file: "y", session: 1 }, { file: "z", session: 2 }])', expect: { train: ['y'], val: ['z'], test: ['x'] } },
            { name: 'sessions sort as numbers, so 10 is after 2', run: 'splitBySession([{ file: "x", session: 2 }, { file: "y", session: 10 }, { file: "z", session: 1 }])', expect: { train: ['z'], val: ['x'], test: ['y'] } },
          ],
          hints: [
            'Get the sessions: `[...new Set(photos.map((p) => p.session))].sort((a, b) => a - b)`. The comparison makes it sort as numbers.',
            'The test session is the last in that list, and `val` is the one before it: `sessions[sessions.length - 1]` and `sessions[sessions.length - 2]`.',
            'Loop over the photos. If its session is the test one, push the file to `test`; else if it is the val one, to `val`; else to `train`.',
          ],
          solution: `const photos = [];
for (const session of [1, 2, 3, 4]) {
  for (const thing of ['a', 'b', 'c']) {
    for (let i = 1; i <= 2; i++) {
      photos.push({ file: thing + '_s' + session + '_' + i, session });
    }
  }
}

function splitBySession(photos) {
  const sessions = [...new Set(photos.map((p) => p.session))].sort((a, b) => a - b);
  const testSession = sessions[sessions.length - 1];
  const valSession = sessions[sessions.length - 2];
  const out = { train: [], val: [], test: [] };
  for (const p of photos) {
    if (p.session === testSession) out.test.push(p.file);
    else if (p.session === valSession) out.val.push(p.file);
    else out.train.push(p.file);
  }
  return out;
}

const parts = splitBySession(photos);
console.log(parts.train.length, parts.val.length, parts.test.length);
`,
          after: 'Ten lines, and your split can never leak a burst of photos across the line.',
        },
      },
      {
        check: {
          ask: 'Why is the last session the test set, instead of a random 15% of all photos?',
          replies: ['It makes training faster', 'Photos from one session look alike, so a random cut leaks', 'Random cuts are against the rules of PyTorch', 'The newest photos are always the best'],
          right: 1,
          why: 'Photos shot together share light, angle and background. A random cut puts near-copies on both sides, and the test stops measuring how well the model handles new situations.',
        },
      },
      { say: 'Write the plan on one page: the three classes, the photo plan, the target, the baseline, and a date by which you will finish each of the four steps.' },
      {
        note: {
          prompt: 'Write your three things, why you chose them, and your target, in your own words.',
          example: 'Three mugs: blue, white, striped. I use them daily. Target 85% on 45 test photos from a new day. Guessing gets 33%.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your homework is the plan and the first photo session. Next time we build it.' },
    ],
    recap: [
      'Choose three of your own objects, different enough to see and alike enough to be a challenge, with no people or private places in the photos.',
      'Shoot four sessions on different days or in different rooms, about 15 photos of each thing a session, with varied light and backgrounds.',
      'Split by whole session: the last is test, the one before is validation. Test photos then come from a new day.',
      'Write the baseline (guessing gets about 33%) and a target (85%, or 39 of 45) before you train anything.',
    ],
    words: [
      { term: 'session', means: 'one sitting of photo-taking, kept whole on one side of the split' },
      { term: 'held-out set', means: 'photos set aside and never used for training or tuning' },
      { term: 'target', means: 'the score you decide in advance would count as good enough' },
      { term: 'background shortcut', means: 'a model using the surface or room in a photo instead of the object' },
    ],
    homework: {
      deed: 'Write the one-page plan and shoot photo session 1',
      how: '1. Choose your three things (objects you own; no people or private places). 2. Write one page: the three classes, 4 sessions, the split rule, your target and baseline, and a date for each lesson’s step. 3. Make folders: project/session1/ with one folder per thing. 4. Take session 1: about 15 photos of each thing, with varied angles, light and backgrounds. 5. Delete only photos that are blurry or accidental, not the hard ones. 6. Keep the plan and the photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ai301-14',
    title: 'Do It: Load, Train the Head, Then Fine-Tune',
    minutes: 14,
    goals: [
      'Lay out photos in folders PyTorch can read, with the right transforms',
      'Train a new head on a frozen pretrained network',
      'Unfreeze one block and fine-tune it with a small rate',
    ],
    steps: [
      {
        say: 'Sitting two: build it. You go from folders of photos to a trained model, in an order that makes problems easy to find.',
        board: {
          title: 'AI 301 · Lesson 14: Do it',
          lines: [
            'Folders, then a loader, then a frozen model with a new head',
            'Check the starting loss, then overfit one batch',
            'Train the head, and read both curves',
            'Then fine-tune one block gently',
          ],
        },
      },
      { say: 'The layout is folders by split, then by class. PyTorch’s ImageFolder reads the class names from the folder names, so name them well.' },
      {
        say: 'Your session rule decides which session goes where. The test folder stays shut until the last lesson.',
        board: {
          title: 'The folder layout',
          code: 'data/\n  train/  mug_a/  mug_b/  mug_c/\n  val/    mug_a/  mug_b/  mug_c/\n  test/   mug_a/  mug_b/  mug_c/\n# train = sessions 1 and 2\n# val = session 3, test = session 4\n# test stays closed until the end',
        },
      },
      { say: 'Transforms prepare each photo. Training photos get a random crop and flip. Validation and test photos get a fixed resize and center crop.' },
      {
        say: 'Both get normalized with the numbers the pretrained network expects. Copy this block into your notebook.',
        board: {
          title: 'The transforms',
          code: 'norm = transforms.Normalize(\n  [0.485, 0.456, 0.406],\n  [0.229, 0.224, 0.225])\ntrain_tf = transforms.Compose([\n  transforms.RandomResizedCrop(224),\n  transforms.RandomHorizontalFlip(),\n  transforms.ToTensor(), norm])\neval_tf = transforms.Compose([\n  transforms.Resize(256),\n  transforms.CenterCrop(224),\n  transforms.ToTensor(), norm])',
        },
      },
      { say: 'Those numbers are what the pretrained ResNet saw when it learned. Scale your photos the same way, or its layers see strange input.' },
      {
        say: 'Now the model. Load ResNet-18 with its pretrained weights, freeze everything, and swap in a new final layer for your three classes.',
        board: {
          title: 'The model and its new head',
          code: 'w = models.ResNet18_Weights.DEFAULT\nmodel = models.resnet18(weights=w)\nfor p in model.parameters():\n    p.requires_grad = False\nmodel.fc = nn.Linear(512, 3)   # new, trainable',
        },
      },
      {
        solve: {
          title: 'Trainable parameters in the head',
          prompt: 'The new head is nn.Linear(512, 3), with a bias for each of the 3 outputs. The rest of the network is frozen. How many trainable parameters does the model have?',
          answer: 1539,
          hints: [
            'A linear layer has inputs × outputs weights, plus one bias per output.',
            '512 × 3 = 1,536 weights, plus 3 biases.',
          ],
          solution: 'Weights: 512 × 3 = 1,536. Biases: 3. Total 1,539 trainable parameters. The frozen body has about 11.7 million that do not change.',
          after: 'About fifteen hundred numbers to learn. That is why a few dozen photos per class can be enough.',
        },
      },
      {
        check: {
          ask: 'Before training your 3-class head, the first batch’s loss should be roughly what?',
          replies: ['0', '10', '1.10, which is ln 3', '3.00'],
          right: 2,
          why: 'An even guess over 3 classes gives ln 3, about 1.10. A fresh head often starts a little above it, 1.1 to 1.5. Far above that means something upstream is off: labels, normalization or the loss.',
        },
      },
      { say: 'The order of work matters. Check the starting loss. Overfit one batch of eight. Only then train the head for a few epochs, watching validation.' },
      {
        say: 'Here is the training loop for the head. It is the five lines you know, with scoring after each epoch.',
        board: {
          title: 'Train the head',
          code: 'head = model.fc.parameters()\nopt = torch.optim.Adam(head, lr=1e-3)\nfor epoch in range(5):\n    model.train()\n    for x, y in train_loader:\n        opt.zero_grad()\n        loss_fn(model(x), y).backward()\n        opt.step()\n    # then model.eval(), score val_loader',
        },
      },
      { say: 'When validation stops improving, stop, and keep the weights from the best epoch. Write it in your run log with the seed and the settings.' },
      {
        code: {
          title: 'Early Stopping',
          kind: 'js',
          prompt: 'Write `earlyStop(valLoss, patience)`. `valLoss` is the validation loss of each epoch, in order. Walk through the epochs. Keep track of the best epoch so far, the one with the lowest loss (strictly lower than the best before it). Stop at the first epoch that is `patience` or more epochs after the best epoch. Return `{ best, stoppedAt }`, the best epoch and the epoch where you stopped. If you never stop early, `stoppedAt` is the last epoch. Epochs count from 0.',
          starter: `function earlyStop(valLoss, patience) {
  let best = 0;
  for (let i = 1; i < valLoss.length; i++) {
    // a new lowest loss makes i the best; otherwise stop when i is patience epochs past the best
  }
  return { best, stoppedAt: valLoss.length - 1 };
}

console.log(earlyStop([1.0, 0.8, 0.7, 0.72, 0.71, 0.73, 0.6], 3)); // best 2, stoppedAt 5
`,
          tests: [
            { name: 'it stops at epoch 5 and keeps epoch 2', run: 'earlyStop([1.0, 0.8, 0.7, 0.72, 0.71, 0.73, 0.6], 3)', expect: { best: 2, stoppedAt: 5 } },
            { name: 'a loss that keeps falling never stops early', run: 'earlyStop([1, 0.9, 0.8, 0.7], 2)', expect: { best: 3, stoppedAt: 3 } },
            { name: 'patience 1 stops one epoch after the best', run: 'earlyStop([1.0, 0.9, 0.95, 0.8], 1)', expect: { best: 1, stoppedAt: 2 } },
            { name: 'one epoch: best 0, stopped 0', run: 'earlyStop([0.5], 3)', expect: { best: 0, stoppedAt: 0 } },
            { name: 'an equal loss is not a new best', run: 'earlyStop([0.5, 0.5, 0.5], 2)', expect: { best: 0, stoppedAt: 2 } },
          ],
          hints: [
            'Inside the loop: `if (valLoss[i] < valLoss[best]) best = i;` handles a new lowest loss.',
            'Otherwise check `else if (i - best >= patience)` and return `{ best, stoppedAt: i }` right away.',
            'If the loop finishes, the function’s last line already returns the last epoch as `stoppedAt`.',
          ],
          solution: `function earlyStop(valLoss, patience) {
  let best = 0;
  for (let i = 1; i < valLoss.length; i++) {
    if (valLoss[i] < valLoss[best]) best = i;
    else if (i - best >= patience) return { best, stoppedAt: i };
  }
  return { best, stoppedAt: valLoss.length - 1 };
}

console.log(earlyStop([1.0, 0.8, 0.7, 0.72, 0.71, 0.73, 0.6], 3));
`,
          after: 'Notice it missed the 0.6 at the end. Early stopping trades a possible late gain for time saved and a guard against overfitting.',
        },
      },
      { say: 'Then fine-tune layer4: set requires_grad back to True on it, and use two groups as in lesson eight, 1e-5 against the head’s 1e-3.' },
      {
        check: {
          ask: 'After you unfreeze layer4, training accuracy rises but validation accuracy falls. What do you do?',
          replies: ['Trust the training score', 'Delete the validation folder', 'Fine-tune even more layers', 'Keep the head-only model, or try a smaller rate'],
          right: 3,
          why: 'Training up and validation down is overfitting. The head-only model scored better on photos it had not seen, so keep it, or retry with a smaller rate.',
        },
      },
      {
        explain: {
          ask: 'Explain the order you will work in, and why each check comes before the next step.',
          look: ['starting loss', 'one batch', 'head', 'validation', 'fine-tune'],
          model: 'First the starting loss, which should be near ln 3 for three classes, to catch data or label bugs. Then overfit one batch, to prove the pipeline can learn. Then train only the head and watch validation. Only after that, fine-tune one block with a small rate, and keep it only if validation improves.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: look hard at what it got wrong, and improve it one change at a time.' },
    ],
    recap: [
      'Folders by split and class feed ImageFolder. Train gets random crops and flips; validation and test get fixed ones. All are normalized the same.',
      'Freeze the body, add nn.Linear(512, 3) as the head: 1,539 trainable parameters. Check the starting loss (near 1.10), then overfit one batch.',
      'Train the head with Adam at 1e-3, stop at the best validation epoch, and log it with the seed and settings.',
      'Fine-tune layer4 at about 1e-5, and keep the result only if validation improves.',
    ],
    words: [
      { term: 'ImageFolder', means: 'a torchvision tool that reads images from folders and uses the folder names as classes' },
      { term: 'transform', means: 'a step that resizes, crops, flips or scales a photo before it enters the network' },
      { term: 'head', means: 'the final layer or layers of a network, replaced when you adapt it to a new task' },
      { term: 'patience', means: 'how many epochs without improvement you wait before stopping' },
      { term: 'checkpoint', means: 'saved weights from a chosen epoch, usually the best on validation' },
    ],
    homework: {
      deed: 'Train your photo sorter’s head, then try fine-tuning layer4',
      how: '1. Put your photos in the data/train, data/val and data/test folders by session, and upload the zip to Colab (only photos you are happy to upload). 2. Follow the PyTorch transfer-learning tutorial with your folders and 3 classes. 3. Print the starting loss (about 1.1 to 1.5), then overfit one batch of 8. 4. Train the head for 5 epochs; note the best validation accuracy. 5. Unfreeze layer4 at 1e-5 for 3 epochs and keep it only if validation improves. 6. Log both runs with the seed, and save model.pt.',
      link: 'https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ai301-15',
    title: 'Check and Improve: Read the Errors, Change One Thing',
    minutes: 13,
    goals: [
      'Build a confusion matrix and read the recall of each class',
      'Sort the model’s mistakes into causes by looking at the photos',
      'Improve the model one logged change at a time',
    ],
    steps: [
      {
        say: 'Sitting three: check. You have a model and a validation score. Now find out what it is really doing, and where it goes wrong.',
        board: {
          title: 'AI 301 · Lesson 15: Check and improve',
          lines: [
            'A confusion matrix: which class is mistaken for which',
            'Look at the wrong photos with your own eyes',
            'Sort the errors into causes',
            'One change, one log row, then repeat',
          ],
        },
      },
      { say: 'Start with a confusion matrix. Rows are the true class, columns what the model said. The diagonal is right. Every other cell is a mistake with a name.' },
      {
        say: 'Here is one for three classes and sixty validation photos. Read it row by row.',
        board: {
          title: 'A confusion matrix',
          lines: [
            '         said A  said B  said C',
            'true A     18      1       1',
            'true B      3     15       2',
            'true C      0      2      18',
            'Accuracy = diagonal / total = 51 / 60 = 85%',
          ],
        },
      },
      {
        solve: {
          title: 'Recall for one class',
          prompt: 'In the matrix, there were 20 photos of true B: 3 were called A, 15 were called B and 2 were called C. What is the recall for class B, as a percent?',
          answer: 75,
          hints: [
            'Recall for a class is the photos it got right, over all the photos of that class.',
            '15 out of 20.',
          ],
          solution: 'Of the 20 true B photos, 15 were right. 15 / 20 = 0.75, or 75%. Class A had 18 of 20, which is 90%, and class C 18 of 20, 90%.',
          after: 'Class B is the weak one. The overall 85% hid that.',
        },
      },
      { say: 'Classes A and C are at 90%. Only B needs attention, so that is where you look first, and where the next photos should go.' },
      { say: 'Now the most useful habit in the field: open the wrong photos and look at them. A grid of the nine mistakes in a matrix like that takes five minutes.' },
      {
        say: 'As you look, sort each mistake into one of these causes.',
        board: {
          title: 'Why was it wrong?',
          lines: [
            'The label is wrong: fix the photo’s label, not the model',
            'The photo is truly ambiguous: blurry, cropped, hidden',
            'A background shortcut: it read the table, not the object',
            'A missing view: nothing like it was in training',
            'A real mistake: it needs more examples',
          ],
        },
      },
      {
        check: {
          ask: 'Most wrong photos of class B were taken on the kitchen table, and all training photos of B were taken there too. What is likely happening?',
          replies: ['It leans on the table as a clue, not the object', 'The network is too shallow', 'The validation set is too clean', 'The labels were shuffled'],
          right: 0,
          why: 'If class B always sat on the same table in training, the table predicts B. The model learns the shortcut and fails when the table changes. The cure is variety in the photos.',
        },
      },
      { say: 'A tool called Grad-CAM can show which part of a photo the model used. You do not need it here. Looking at the mistakes tells you most of that.' },
      {
        lab: {
          title: 'What is the model looking at?',
          at: 2,
          intro: 'Come to the crystal lattice. It lights up where a network’s attention gathers on a photo, as Grad-CAM would. Two photos of class B wait here.',
          steps: [
            {
              do: 'Put a correctly sorted photo of B on the lattice',
              see: 'The glow gathers on the object itself, its handle and its rim. The network is looking at the mug.',
            },
            {
              do: 'Put a wrongly sorted photo of B on the lattice',
              see: 'The glow gathers on the kitchen table beneath the mug. The object itself is barely lit.',
            },
            {
              do: 'Decide the fix',
              ask: 'What is the best fix for the table shortcut?',
              replies: ['Add photos of B on other surfaces and backgrounds', 'Make the network deeper', 'Remove class B', 'Train for three times as long'],
              right: 0,
              why: 'The model took the table as evidence because the data let it. Give it photos where B sits on other surfaces, so the object is the only thing that stays the same.',
            },
            {
              do: 'Retrain with 15 new photos on other surfaces',
              see: 'Validation recall for B rises from 75% to 85%, with nothing else changed. One change, one reason, one row in the log.',
            },
          ],
          record: 'In your own words: how would you look for a shortcut like this in your own model?',
          after: 'Looking, then changing one thing for a reason, is how this work gets done.',
        },
      },
      { say: 'Notice what you did. One change, chosen because of what the errors showed, and one row in the run log. That is progress you can explain.' },
      {
        code: {
          title: 'Build a Confusion Matrix',
          kind: 'js',
          prompt: 'Write two functions. `confusion(actual, predicted, n)` takes two arrays of class numbers from 0 to n − 1 and returns an n by n array of counts: `m[a][p]` is how many photos were really class `a` and predicted as class `p`. `recalls(m)` returns an array with the recall of each class: its diagonal count divided by its row’s total, or 0 for an empty row.',
          starter: `function confusion(actual, predicted, n) {
  const m = Array.from({ length: n }, () => Array(n).fill(0));
  // for each photo, add 1 to row actual[i], column predicted[i]
  return m;
}

function recalls(m) {
  // for each row: the diagonal count over the row's total (0 if empty)
  return [];
}

const m = confusion([0, 0, 1, 1, 1, 2], [0, 1, 1, 1, 0, 2], 3);
console.log(m, recalls(m));
`,
          tests: [
            { name: 'the matrix counts each pair', run: 'confusion([0, 0, 1, 1, 1, 2], [0, 1, 1, 1, 0, 2], 3)', expect: [[1, 1, 0], [1, 2, 0], [0, 0, 1]] },
            { name: 'recalls are 0.5, about 0.667 and 1', run: 'recalls(confusion([0, 0, 1, 1, 1, 2], [0, 1, 1, 1, 0, 2], 3)).map((r) => Math.round(r * 1000) / 1000)', expect: [0.5, 0.667, 1] },
            { name: 'a class that never occurs has recall 0', run: 'recalls(confusion([0, 0], [0, 0], 2))', expect: [1, 0] },
            { name: 'a perfect model has ones on the diagonal', run: 'confusion([0, 1, 2], [0, 1, 2], 3)', expect: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] },
          ],
          hints: [
            'One loop over the photos: `m[actual[i]][predicted[i]]++;`.',
            'For `recalls`, use `m.map((row, i) => ...)`: the row’s total is the sum of its numbers.',
            'Return `total ? row[i] / total : 0` for each row.',
          ],
          solution: `function confusion(actual, predicted, n) {
  const m = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < actual.length; i++) {
    m[actual[i]][predicted[i]]++;
  }
  return m;
}

function recalls(m) {
  return m.map((row, i) => {
    const total = row.reduce((s, v) => s + v, 0);
    return total ? row[i] / total : 0;
  });
}

const m = confusion([0, 0, 1, 1, 1, 2], [0, 1, 1, 1, 0, 2], 3);
console.log(m, recalls(m));
`,
          after: 'Now you can read your own model in a table, and see the weak class at once.',
        },
      },
      { say: 'What to try, cheapest first: more photos of the weakest class, new backgrounds, a smaller rate, more layers unfrozen. One at a time, each logged.' },
      {
        check: {
          ask: 'You change the augmentation, the learning rate and the photos all in one run, and the score rises. What did you learn?',
          replies: ['That augmentation is the best change', 'Nothing about which change mattered', 'That the learning rate is the best change', 'That more photos did it'],
          right: 1,
          why: 'With three changes at once you cannot say which one helped, or whether one hurt. Change one thing at a time, and log each row.',
        },
      },
      { say: 'One more rule. The test set is for the end. Open it once, after your last change, and report what it says, even if you do not like it.' },
      {
        say: 'If you cannot stand the number and change the model again, the test set is no longer fresh. Here is how to handle it.',
        board: {
          title: 'The test set, once',
          lines: [
            'Finish every change using validation only',
            'Run the test set one time',
            'Report that number, good or bad',
            'If you change more, the test is no longer fresh',
            'Shoot a new session for a fresh test',
          ],
        },
      },
      {
        note: {
          prompt: 'List your model’s three most common mistakes, with a likely cause for each.',
          example: 'B called A on the kitchen table: shortcut. C called B when blurry: ambiguous. A called C at night: no dim photos in training.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the last sitting: test it once, write it up, publish it, and tell people about it honestly.' },
    ],
    recap: [
      'A confusion matrix shows which class is taken for which. Read each class’s recall: its diagonal count over its row’s total.',
      'Open the wrong photos. Sort each mistake: wrong label, ambiguous photo, background shortcut, missing view, or a real mistake.',
      'Change one thing at a time for a reason the errors gave you, and log a row for each, with the score before and after.',
      'Use validation to improve, and open the test set once at the end. A changed model needs a fresh test.',
    ],
    words: [
      { term: 'confusion matrix', means: 'a table of true classes against predicted classes' },
      { term: 'per-class recall', means: 'for one class, the share of its photos the model got right' },
      { term: 'shortcut', means: 'an easy clue, such as a background, that predicts the label without the real feature' },
      { term: 'error analysis', means: 'looking at the mistakes to find their causes before changing the model' },
      { term: 'Grad-CAM', means: 'a method that highlights the parts of a photo that most influenced a prediction' },
    ],
    homework: {
      deed: 'Read your model’s errors and make one logged change',
      how: '1. Run your model on the validation photos and build the confusion matrix (by hand or with scikit-learn’s confusion_matrix). 2. Work out recall for each class. 3. Open the wrong photos and list each with a cause from today’s five. 4. Pick the most common cause and make one change: new photos, different backgrounds, or a smaller learning rate. 5. Retrain, and log the row: change, score before, score after. 6. Do not open the test set yet.',
      link: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ai301-16',
    title: 'Finish and Show It: Test Once, Card, Résumé Line',
    minutes: 14,
    goals: [
      'Score the test set once and report it honestly',
      'Publish a README and model card that a stranger can follow',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Final sitting: finish and show. At work, a project that nobody can see or run does not count. Today yours becomes something you can show.',
        board: {
          title: 'AI 301 · Lesson 16: Finish and show it',
          lines: [
            'Score the test set once, and report it as it is',
            'README, model card and a runnable example',
            'A résumé line with a number and an honest scope',
            'A 60-second explanation, then what to learn next',
          ],
        },
      },
      { say: 'Open the test set now. One run, a number for each class, one confusion matrix. If it is lower than validation, that is normal. Write it down.' },
      {
        check: {
          ask: 'Your validation accuracy was 90%. Your one run on the test set gives 82%. What do you do?',
          replies: ['Retune until the test reaches 90%, then report it', 'Report 90%, since it is the higher number', 'Report 82%, and say validation was higher', 'Delete the test photos and report validation only'],
          right: 2,
          why: 'The test is the honest number: it is the one photos the model never shaped itself to. Report 82%, note the gap, and say what you think caused it.',
        },
      },
      { say: 'Now the repository. On GitHub a project is a folder with a README at the front. A stranger should understand it in a minute and run it in five.' },
      {
        say: 'Here is what goes in the folder. You already have most of it from the handoff lesson.',
        board: {
          title: 'The repository',
          lines: [
            'README.md: what it is, results, how to run, limits',
            'model_card.md: the sections from lesson eleven',
            'train.ipynb: the notebook, with private data removed',
            'classes.txt, requirements.txt, one example photo',
            'model.pt: about 45 MB; push it with git (under the 100 MB limit)',
          ],
        },
      },
      { say: 'Be careful what you publish. Photos only if they are all yours, with no faces or private places. Never a password, key or address in a notebook.' },
      { say: 'Keep your claims small and true. "Sorts my three mugs, on my kitchen table, at 87% on 45 new photos" is true. "Recognizes mugs" is not.' },
      {
        check: {
          ask: 'Which README claim is honest?',
          replies: ['Recognizes any mug in the world', '87% on 45 test photos of my three mugs, taken in my kitchen', 'Better than a human', 'Ready for production'],
          right: 1,
          why: 'The honest claim names the number, the size of the test, and where it applies. The others promise things a three-mug test could never show.',
        },
      },
      {
        say: 'A résumé line is a verb, what you built, the tools, and an honest result. One or two lines is plenty.',
        board: {
          title: 'The résumé line',
          lines: [
            'Start with a verb: built, trained, evaluated',
            'Name what you built and the tools you used',
            'Give the size of the data and the honest result',
            'Say how you checked it. Keep it to one or two lines',
            'Link the repository',
          ],
        },
      },
      {
        say: 'Here is the shape of one. Use your own numbers, and never copy mine.',
        board: {
          title: 'An example résumé line',
          lines: [
            'Built a three-class photo classifier in PyTorch,',
            'fine-tuning ResNet-18 on 180 photos I took myself.',
            'Scored 87% on 45 held-out photos from a new session;',
            'published code and a model card on GitHub.',
            '(Use your own numbers.)',
          ],
        },
      },
      {
        code: {
          title: 'Write Your Résumé Line',
          kind: 'write',
          prompt: 'Write your résumé bullet for the photo sorter in one or two sentences. Name the tools, the size of the data, the result on held-out photos, and where it is published. Plain words only, with no boasting.',
          starter: 'Passionate AI expert who built a revolutionary state-of-the-art image recognition system.',
          tests: [
            { name: 'one or two sentences, 20 to 60 words', words: [20, 60] },
            { name: 'one to three sentences', sentences: [1, 3] },
            { name: 'names the tool, PyTorch', uses: 'PyTorch' },
            { name: 'gives at least one number', uses: '\\d' },
            { name: 'says the result is on held-out or test photos', uses: 'held-out|test|new photos|separate|unseen', flags: 'i' },
            { name: 'mentions where it is published', uses: 'GitHub|published|repository', flags: 'i' },
            { name: 'no boasting words', lacks: 'expert|state-of-the-art|revolutionary|cutting-edge|passionate|world-class', flags: 'i' },
          ],
          hints: [
            'Start with a verb, like "Built" or "Trained", then say what: a three-class photo classifier in PyTorch.',
            'Give the data and the result with numbers: how many photos you took, and the accuracy on photos kept out of training.',
            'End with where it lives: "published the code and a model card on GitHub".',
          ],
          solution: 'Built a three-class photo classifier in PyTorch by fine-tuning ResNet-18 on 180 photos I took myself. Scored 87% on 45 held-out photos from a separate session and published the code and a model card on GitHub.',
          review: 'Look for: a verb, the tools, real numbers, an honest test, a place to find it. No boasting.',
          after: 'Short, true and specific. A hiring manager can ask about every word of that.',
        },
      },
      { say: 'In an interview, you tell it in sixty seconds: the problem, the data, what you did, the result, what went wrong, and what you would do next.' },
      {
        say: 'Practice it aloud once. The shape is always the same.',
        board: {
          title: 'The 60-second version',
          lines: [
            'Problem: sort three things from photos',
            'Data: how many photos, and why the split is by session',
            'Method: pretrained ResNet-18, head first, then one block',
            'Result: the honest test number and the weak class',
            'What went wrong, what I fixed, what I would do next',
          ],
        },
      },
      { say: 'What went wrong is the best part. People trust someone who says "my class B was weak because of the table, and here is how I found it."' },
      {
        explain: {
          ask: 'Explain your project aloud as to an interviewer in a minute: problem, data, method, result, what went wrong.',
          look: ['problem', 'data', 'test', 'weak', 'next'],
          model: 'I wanted to sort three of my own objects from photos. I took four sessions of about 180 photos and split by session, so the test photos came from a new day. I fine-tuned a pretrained ResNet-18, head first. It scored 87% on the test, with one weak class that leaned on the table; I fixed it with new backgrounds, and next I would add more varied photos.',
        },
      },
      { say: 'Where next? AI 302 builds on the transformer from the exhibit on the wall. AI 303 asks who a model can hurt, and AI 304 is the whole product.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is AI 301. You can build, train, check, explain and ship a small deep network, and you have a project to prove it. Well done.' },
    ],
    recap: [
      'Open the test set once, report the number as it is, and note any gap from validation. Do not retune to improve it.',
      'Publish a README, a model card, a notebook, the class list, requirements and a model file, with only photos that are yours and no private data.',
      'Claim only what you tested: the number, the test size, and where it applies.',
      'A résumé line names the tools, data size and held-out result. In an interview, give the 60-second story, including what went wrong.',
    ],
    words: [
      { term: 'README', means: 'the first file in a repository, saying what the project is and how to run it' },
      { term: 'repository', means: 'a project folder tracked by git and shared on a site like GitHub' },
      { term: 'portfolio', means: 'a set of projects you can show to employers or schools' },
      { term: 'held-out', means: 'kept apart from training and tuning, so it measures new data' },
    ],
    homework: {
      deed: 'Publish your photo sorter, with README and model card, and share it',
      how: '1. Run the test set once and record the overall score, each class’s recall and the confusion matrix. 2. Write README.md (what, results, how to run, limits) and model_card.md. 3. Make a free GitHub repository and push the notebook, model.pt, classes.txt and requirements.txt to it with git or GitHub Desktop (the web page’s Upload button refuses files over 25 MB, and model.pt is about 45 MB; if git is a struggle, attach model.pt to a GitHub Release and link it in the README). Add photos only if they are all yours with no people or private places. 4. Write your résumé line and practice the 60-second version aloud once. 5. Send the link to one person and ask what was unclear.',
      link: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories',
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
  {
    ask: 'You check a hand-derived gradient with (L(w + ε) − L(w − ε)) / 2ε. Your hand number is 12, and the numerical one is 3.0. What is most likely?',
    replies: ['Ordinary rounding noise, which is normal at this size', 'A mistake in the hand derivation or in its code', 'Epsilon is too small to measure anything', 'Numerical checks cannot be used with ReLU networks'],
    right: 1,
    why: 'A central difference is accurate to many digits. A fourfold gap means the derivation or its code is wrong, so find the bug before training.',
  },
  {
    ask: 'You train on one batch of 8 images for 200 steps, and the loss will not fall. What does that tell you?',
    replies: ['The model needs a bigger batch', 'The test set is too small', 'The pipeline has a bug to find before tuning anything', 'It needs more epochs on the full data'],
    right: 2,
    why: 'A working pipeline memorizes eight images easily. If it cannot, look for wrong labels, a loss mismatch, missing zero_grad or a bad learning rate before tuning.',
  },
  {
    ask: 'Input 28 × 28 × 1. Conv 3 × 3, 8 filters, no padding, stride 1. Then pooling 2 × 2. How many inputs must the Linear layer after flatten take?',
    replies: ['1,568', '5,408', '8', '1,352'],
    right: 3,
    why: 'Conv: 28 − 3 + 1 = 26. Pool: 26 / 2 = 13. Flattened: 13 × 13 × 8 = 1,352. (1,568 is 14 × 14 × 8; 5,408 is 26 × 26 × 8.)',
  },
  {
    ask: 'Photos shot in bursts of five were shuffled and cut into train and test. Test accuracy is 99%, but in the field it is 70%. What is the likely cause?',
    replies: ['The learning rate was too high', 'Near-copies of training photos sit in the test set', 'The network has too few layers', 'Augmentation was left off the training photos'],
    right: 1,
    why: 'A burst puts near-identical photos on both sides of the cut, so the test rewards memory. Split by session or object, never by single photo.',
  },
  {
    ask: 'You fine-tune a pretrained body and a new head together. Which pair of learning rates is the usual habit?',
    replies: ['Both 0.1, so it trains fast', 'Head 0.00001, body 0.001', 'Head 0.001, body 0.00001', 'Head 0, body 0.001'],
    right: 2,
    why: 'The new head starts random and needs normal-sized steps. The pretrained body already works, so it gets a much smaller rate to avoid damaging it.',
  },
  {
    ask: 'A missed scratch costs a client $100, and a false alarm costs 30 seconds. Which score should lead your report?',
    replies: ['Overall accuracy', 'Training loss', 'The number of parameters', 'Recall on the scratched class, with precision watched'],
    right: 3,
    why: 'The costly mistake is the miss, and recall measures misses. Watch precision too so false alarms stay few. Accuracy would hide the misses when scratches are rare.',
  },
  {
    ask: 'Setting A scored 88, 91 and 89 on three seeds. Setting B scored 89, 90 and 88. What is the fair conclusion?',
    replies: ['Too close to call without more seeds or a bigger change', 'A is better by a third of a point', 'B is steadier, so B wins', 'Neither result can be trusted at all'],
    right: 0,
    why: 'The means differ by about 0.3, far less than the spread within each setting. That gap is within noise. Run more seeds, or look for a change that matters more.',
  },
  {
    ask: 'Test accuracy is 90% overall but 70% on dim-light photos. Where does the dim-light fact belong?',
    replies: ['Nowhere, since overall accuracy is what counts', 'Only in the training log', 'In the scores and limits sections of the model card', 'Only in the repository’s file names'],
    right: 2,
    why: 'A person deciding whether to trust the model needs to know where it is weak. Slice scores and known limits belong in the card.',
  },
  {
    ask: 'After a lighting change, the average brightness of incoming photos halves, and a weekly spot check shows more errors. What is the best step?',
    replies: ['Label recent photos, add them to training, retrain and compare', 'Raise the model’s learning rate', 'Delete the brightness log', 'Round the predictions'],
    right: 0,
    why: 'The inputs drifted away from the training photos. Collect labeled photos from the new light, retrain, and compare on a fresh sample before replacing the old model.',
  },
  {
    ask: 'Your validation accuracy was 90%, and your one run on the test set gives 82%. What is the honest way to report it?',
    replies: ['Retune on the test photos until it reaches 90%', 'Report 82%, and note that validation was higher', 'Report 90%, since it is the better number', 'Drop the test set and report validation only'],
    right: 1,
    why: 'The test photos are the ones the model never shaped itself to, so their number is the honest one. Report 82%, note the gap, and say what you think explains it.',
  },
];
