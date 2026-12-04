// AI 302 — Language Models & Prompting. Professor Ishaan Vaidyanathan, the
// Thinking Engine (the Lattice, Coppercrown). Tokens and embeddings, attention
// and the transformer, training / tuning / sampling, and prompting as an
// engineering skill (examples, reasoning, retrieval, testing prompts).
// Stations: 0 the demonstration table, 1 the training bench (Tavita, the two
// curves), 2 the crystal lattice (Linh, the evaluator). The slate runs
// JavaScript, so the code on it is the arithmetic underneath: cosine
// similarity, softmax with a temperature, retrieval by similarity.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ai302-1',
    title: 'Tokens and Embeddings: Meaning as Numbers',
    minutes: 13,
    goals: [
      'Explain what a token is and why models read tokens, not letters or whole words',
      'Say what an embedding is, and measure how close two meanings are with cosine similarity',
      'Predict some of the odd mistakes a model makes because of tokens',
    ],
    steps: [
      {
        say: 'Welcome to AI 302. Every chatbot you have used does one thing, over and over: it guesses the next piece of text. This week we open that up.',
        board: {
          title: 'AI 302 · Lesson 1: Tokens and embeddings',
          lines: [
            'A language model predicts the next token',
            'Token: a small piece of text, a word or part of one',
            'Embedding: a list of numbers that stands for a token',
            'Close meanings get close numbers',
          ],
        },
      },
      { say: 'A computer cannot do arithmetic on the letter “c”. So the first job is to turn text into numbers. That happens in two steps: tokens, then embeddings.' },
      {
        say: 'A model does not read letters, and it does not read whole words.',
        board: {
          title: 'Splitting text into tokens',
          lines: [
            '“the” → the  (one token)',
            '“unbelievable” → un · believ · able  (an example split)',
            'Every model has its own tokenizer, so splits differ',
            'English: about 4 characters, or ¾ of a word, per token',
          ],
        },
      },
      { say: 'It reads tokens: chunks that appear often in text. Common words are one token. Rare words are split.' },
      { say: 'How are the chunks chosen? A common method is byte pair encoding. Start with single characters.' },
      { say: 'Find the pair that appears together most often. Merge it into one piece. Repeat.' },
      { say: 'After tens of thousands of merges you have a vocabulary, often 30,000 to 200,000 tokens. Each token gets a number, its ID. Text becomes a list of IDs.' },
      {
        check: {
          ask: 'A tokenizer has the pieces “un”, “believ” and “able”. What happens to the rare word “unbelievable”?',
          replies: ['It is dropped as unknown', 'It is split into those pieces', 'It is spelled one letter at a time, always', 'It becomes one token'],
          right: 1,
          why: 'Rare words are built from known pieces. Nothing is thrown away, and a piece the tokenizer knows is cheaper than spelling the word out.',
        },
      },
      { say: 'Tokens matter in real life. You pay per token, and a model’s context window, the most it can handle at once, is counted in tokens.' },
      { say: 'Tokens also explain strange mistakes. Ask a model how many r’s are in “strawberry” and it may miscount: it never saw the letters one by one.' },
      { say: 'It saw a few chunks, and counting letters inside a chunk is awkward for it.' },
      { say: 'Now the second step. A token ID is just a label, like a locker number.' },
      { say: 'Locker 4,217 is not “close” to locker 4,218 in meaning. We need numbers that carry meaning.' },
      {
        say: 'An embedding is a list of numbers, a vector, for each token. It has hundreds or thousands of entries. The model learns these numbers while it trains.',
        board: {
          title: 'Embeddings',
          lines: [
            'cat → [0.8, 0.1, 0.7, …]  (hundreds of numbers)',
            'kitten → [0.7, 0.2, 0.8, …]  (very close to cat)',
            'carburetor → [−0.4, 0.9, −0.1, …]  (far away)',
            'Meaning is position; similar meanings sit close',
          ],
        },
      },
      {
        lab: {
          title: 'Walking the crystal lattice',
          at: 2,
          intro: 'Come to the crystal lattice. Each crystal is a word, placed by its embedding. Linh will light them up and show you what sits near what.',
          steps: [
            {
              do: 'Light the crystal for “cat”',
              see: 'Close by glow “kitten”, “dog” and “pet”. Far across the dome, dim and cold, is “carburetor”. Distance in the lattice is difference in meaning.',
            },
            {
              do: 'Light “bank” in “the river bank”',
              see: 'It glows among “shore”, “water” and “mud”. Linh says: “This is the vector after the model reads the sentence. Its layers adjust it, so one word can sit in two places.”',
            },
            {
              do: 'Light “bank” in “a bank loan”',
              see: 'Now it glows among “money”, “credit” and “interest”. The same spelling, a different position.',
            },
            {
              do: 'Compare with “doctor”',
              ask: 'Which word sits closest to “doctor” in the lattice?',
              replies: ['nurse', 'banana', 'bridge'],
              right: 0,
              why: 'Words used in similar settings land near each other. “nurse” shares the hospital, patients and care; “banana” and “bridge” do not.',
            },
            {
              do: 'Ask about the old king and queen trick',
              see: 'Linh draws an arrow from “man” to “woman”, then the same arrow from “king”. It lands near “queen”. “Older word-vector systems did this roughly, not perfectly,” she says.',
            },
          ],
          record: 'In your own words: why can a search find “low-cost airfare” when you typed “cheap flights”?',
          after: 'Meaning as position. Remember that picture, because retrieval in lesson 4 is built on it.',
        },
      },
      {
        say: 'To measure “close” we use the angle between two vectors. Cosine similarity is 1 when they point the same way, 0 when unrelated, −1 when opposite.',
        board: {
          title: 'Cosine similarity',
          lines: [
            'cosine = (a · b) / (|a| × |b|)',
            'a · b = a1×b1 + a2×b2 + …',
            '|a| = square root of (a1² + a2² + …)',
            'a = (1, 2), b = (2, 1): a · b = 4, |a| = |b| = √5',
            'cosine = 4 / 5 = 0.8',
          ],
        },
      },
      {
        solve: {
          title: 'How close are two meanings?',
          prompt: 'Two tiny embeddings: a = (3, 4) and b = (4, 3). What is their cosine similarity?',
          answer: 0.96,
          tolerance: 0.01,
          hints: [
            'Dot product: 3×4 + 4×3 = 24. Each length: the square root of 9 + 16.',
            '|a| = |b| = 5, so the bottom is 5 × 5 = 25. Now divide.',
          ],
          solution: 'a · b = 3×4 + 4×3 = 24. |a| = √(9 + 16) = 5 and |b| = 5. Cosine = 24 / 25 = 0.96, almost the same direction.',
          after: 'Real embeddings do the same sum with a thousand numbers instead of two.',
        },
      },
      {
        code: {
          title: 'Cosine similarity in code',
          kind: 'js',
          prompt: 'Finish `cosine(a, b)`. Use the `dot` helper: the dot product of a and b, divided by the length of a times the length of b. The length of a vector is the square root of its dot product with itself.',
          starter: 'function dot(a, b) {\n  let sum = 0;\n  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];\n  return sum;\n}\n\nfunction cosine(a, b) {\n  // dot(a, b) divided by (length of a × length of b)\n  return 0;\n}\n\nconsole.log(cosine([1, 2], [2, 1]));',
          tests: [
            { name: 'Same direction scores 1', run: 'Math.round(cosine([1, 2], [2, 4]) * 100) / 100', expect: 1 },
            { name: 'Unrelated scores 0', run: 'Math.round(cosine([1, 0], [0, 1]) * 100) / 100', expect: 0 },
            { name: 'Opposite scores −1', run: 'Math.round(cosine([1, 0], [-1, 0]) * 100) / 100', expect: -1 },
            { name: 'In between', run: 'Math.round(cosine([1, 2], [2, 1]) * 100) / 100', expect: 0.8 },
          ],
          hints: [
            'The length of a is Math.sqrt(dot(a, a)). Do the same for b.',
            'Return dot(a, b) / (lengthA * lengthB).',
          ],
          solution: 'function dot(a, b) {\n  let sum = 0;\n  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];\n  return sum;\n}\n\nfunction cosine(a, b) {\n  const lengthA = Math.sqrt(dot(a, a));\n  const lengthB = Math.sqrt(dot(b, b));\n  return dot(a, b) / (lengthA * lengthB);\n}\n\nconsole.log(cosine([1, 2], [2, 1]));',
          after: 'That function is the heart of semantic search. You will use it again in lesson 4.',
        },
      },
      {
        check: {
          ask: 'Two product reviews have embeddings with cosine similarity 0.93. What does that suggest?',
          replies: ['They are about the same thing', 'They share most of their letters', 'The two were written by the same person', 'They have the same length'],
          right: 0,
          why: 'High cosine similarity means the vectors point the same way: similar meaning. Embeddings capture meaning, not spelling or length.',
        },
      },
      {
        check: {
          ask: 'A model is asked to reverse the letters of a long, rare word and often gets it wrong. What is a likely cause?',
          replies: ['The model is too small to reverse anything', 'It sees chunks, not single letters', 'Reversal is forbidden in training', 'Embeddings cannot hold letters'],
          right: 1,
          why: 'The word arrives as a few tokens, and the model has to work out the letters inside them. That is why letter-level tasks are a known weak spot.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a token and an embedding?',
          look: ['token', 'piece', 'ID', 'embedding', 'vector', 'numbers', 'meaning'],
          model: 'A token is a chunk of text, such as a word or part of one, with an ID number. An embedding is a vector of numbers learned for each token. Tokens split the text up. Embeddings give each piece a position so that similar meanings sit close together.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: embeddings give each token a place. But a word’s meaning depends on its neighbors. How does the model look at them? Attention.' },
    ],
    recap: [
      'A model reads tokens, chunks of text found by methods like byte pair encoding. English runs about 4 characters, or ¾ of a word, per token.',
      'Tokens set your cost and the context window, and explain odd mistakes with letters and spelling.',
      'An embedding is a vector learned for each token. Similar meanings sit close together.',
      'Cosine similarity measures closeness: 1 means the same direction, 0 unrelated, −1 opposite.',
    ],
    words: [
      { term: 'token', means: 'a small piece of text, a word or part of one, that a model reads and writes' },
      { term: 'tokenizer', means: 'the program that splits text into tokens and turns them into ID numbers' },
      { term: 'context window', means: 'the most tokens a model can take in at once' },
      { term: 'embedding', means: 'a list of numbers, learned in training, that stands for a token or a text' },
      { term: 'vector', means: 'an ordered list of numbers; an embedding is one' },
      { term: 'cosine similarity', means: 'a score from −1 to 1 for how closely two vectors point the same way' },
    ],
    homework: {
      deed: 'Tokenize three of your own sentences',
      how: 'Open a free online tokenizer (OpenAI has one at platform.openai.com/tokenizer). Paste a plain sentence, a sentence with a rare word or a name, and a sentence in another language or with emoji. Write down the token count for each and which one surprised you. About 15 minutes.',
      link: 'https://platform.openai.com/tokenizer',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ai302-2',
    title: 'Attention and the Transformer',
    minutes: 14,
    goals: [
      'Explain attention as a weighted blend of the other tokens',
      'Work out attention weights with softmax by hand',
      'Name the parts of a transformer and what generating text one token at a time means',
    ],
    steps: [
      {
        say: 'Last time every token got a vector. But the vector for “it” cannot be fixed.',
        board: {
          title: 'AI 302 · Lesson 2: Attention',
          lines: [
            'The meaning of a token depends on its neighbors',
            'Attention: each token looks at the others and takes a blend',
            'Weights say how much to listen to each one',
            'A transformer stacks many layers of this',
          ],
        },
      },
      { say: '“It” means something different in every sentence. Read this: “The trophy did not fit in the suitcase because it was too big.”' },
      { say: 'What is “it”? The trophy. Change “big” to “small” and “it” is the suitcase. You solved that without effort. A model has to do it with arithmetic.' },
      { say: 'That arithmetic is called attention, and it was the big idea of a 2017 paper from Google.' },
      {
        say: 'Each token makes three vectors from its embedding. A query: what am I looking for? A key: what do I offer? A value: what I hand over if you choose me.',
        board: {
          title: 'Query, key, value',
          lines: [
            'Query: what this token is looking for',
            'Key: what each token advertises',
            'Value: what each token passes along',
            'Score = query · key (a dot product, then scaled)',
            'High score: these two belong together',
          ],
        },
      },
      { say: 'Think of a library. Your query is the question; the keys are the spine labels. You match the question to every label and read the best books.' },
      { say: 'Scores come out as any numbers. We need positive weights that add to 1, so we use softmax: it exaggerates the biggest scores, then rescales.' },
      {
        say: 'Softmax: raise e to each score, then divide each by the total. Scores 2, 1 and 0 give weights 0.665, 0.245 and 0.090.',
        board: {
          title: 'Softmax, worked',
          lines: [
            'Scores: 2, 1, 0',
            'e² = 7.389 · e¹ = 2.718 · e⁰ = 1',
            'Total = 11.107',
            'Weights: 0.665 · 0.245 · 0.090  (sum = 1)',
          ],
        },
      },
      {
        solve: {
          title: 'Two tokens, one softmax',
          prompt: 'A token scores two others: 2 for the first and 0 for the second. Use softmax. What weight does the first one get? (e² = 7.389.)',
          answer: 0.88,
          tolerance: 0.01,
          accept: ['88%', '88'],
          hints: [
            'The weights are e² and e⁰ = 1, each divided by their total.',
            '7.389 / (7.389 + 1) = 7.389 / 8.389.',
          ],
          solution: 'e² = 7.389 and e⁰ = 1. The total is 8.389. The first weight is 7.389 / 8.389 = 0.881. The second is 0.119. They add to 1.',
          after: 'A gap of just two points in score already gives one token almost nine tenths of the attention.',
        },
      },
      { say: 'The last step: the token’s new vector is the sum of every token’s value, each multiplied by its weight. A blend, mostly of the tokens that matched.' },
      {
        lab: {
          title: 'Blending by weight',
          at: 0,
          intro: 'Come to the demonstration table. Brass pointers show the attention weights on “it”, with the paper that started all this beside them.',
          steps: [
            {
              do: 'Read the sentence with “big”',
              see: 'Pointers rise toward “trophy” and “big”, and “suitcase” gets a smaller pointer. The blended vector for “it” now leans toward “trophy”.',
            },
            {
              do: 'Swap “big” for “small”',
              see: 'The pointers swing: now “suitcase” is tall and “trophy” short. Same “it”, a different blend, because the neighbors changed.',
            },
            {
              do: 'Read off the blend',
              ask: 'Weights 0.75 and 0.25 on values 4 and 8. What is the blended value?',
              replies: ['5', '6', '7'],
              right: 0,
              why: '0.75 × 4 + 0.25 × 8 = 3 + 2 = 5. An attention output is a weighted sum of values, so it sits closer to the one with more weight.',
            },
            {
              do: 'Ask what a real model does',
              see: 'The professor says: “Real layers run many attention heads at once, each with its own queries and keys. Some track grammar, some track meaning. Few are as neat as this table.”',
            },
          ],
          record: 'In your own words: how does the model’s vector for “it” change when the sentence changes?',
          after: 'Weights decide whose meaning flows in. That is the whole of attention.',
        },
      },
      {
        say: 'A transformer is a stack of identical blocks. Each block has attention, then a small neural network on every token, with shortcuts around both.',
        board: {
          title: 'A transformer block',
          lines: [
            '1. Attention: tokens blend information from each other',
            '2. Feed-forward network: each token is processed on its own',
            'Shortcut (residual) around each step, plus normalizing',
            'Position information is included so order is not lost',
            'Dozens of blocks stacked: later ones build on earlier ones',
          ],
        },
      },
      { say: 'Why position? Attention alone ignores order: “dog bites man” would match “man bites dog”. So each token also carries a signal for its place.' },
      { say: 'Models that write text, like the GPT family, let each token look only at tokens before it.' },
      { say: 'That is the causal mask. It keeps the model from peeking at the answer.' },
      { say: 'Generation is a loop. Run the stack, get next-token probabilities, pick one, add it to the text, and run again. Every word was picked this way.' },
      {
        check: {
          ask: 'In “The dog chased the cat because it was fast,” which statement fits attention?',
          replies: ['Weights are fixed for each word', 'The tokens “dog” and “cat” compete for weight on “it”', 'Only the word before “it” counts', 'Attention reads the letters inside “it”'],
          right: 1,
          why: 'Attention gives “it” a blend of all earlier tokens, with weights set by this sentence. Context decides which noun gets more.',
        },
      },
      {
        check: {
          ask: 'You double the length of a prompt. Attention compares every token with every other. About how does that work grow?',
          replies: ['It stays the same', 'It doubles', 'It roughly quadruples', 'It grows by one token'],
          right: 2,
          why: 'Pairs grow with the square: twice the tokens means about four times the comparisons. That is one reason long contexts cost more.',
        },
      },
      {
        note: {
          prompt: 'Write the attention recipe in your own words: query, key, score, softmax, value. One line each.',
          example: 'Query: what I look for. Key: what each token offers. Score: how well they match. Softmax: turn scores into weights. Value: the information I take, blended by weight.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: where do all these numbers come from? Training. And what changes between a raw model and the chatbot you talk to.' },
    ],
    recap: [
      'Attention lets each token blend information from other tokens. Queries and keys set the weights, and values carry the content.',
      'Softmax turns raw scores into positive weights that add to 1. A small gap in score makes a big gap in weight.',
      'A transformer stacks blocks of attention and feed-forward layers, with shortcuts and position information.',
      'A text model uses a causal mask and generates one token at a time, feeding each back in.',
    ],
    words: [
      { term: 'attention', means: 'a step where each token takes a weighted blend of information from other tokens' },
      { term: 'query, key, value', means: 'the three vectors attention uses: what I seek, what I offer, what I pass along' },
      { term: 'softmax', means: 'a function that turns scores into positive weights that add up to 1' },
      { term: 'transformer', means: 'a network built from stacked blocks of attention and feed-forward layers' },
      { term: 'causal mask', means: 'a rule that lets a token look only at earlier tokens, so text can be generated in order' },
      { term: 'attention head', means: 'one of several attention computations a layer runs side by side' },
    ],
    homework: {
      deed: 'Read an illustrated guide to the transformer',
      how: 'Read Jay Alammar’s “The Illustrated Transformer” (a free web page). After each picture, say in one sentence what that part does. Then write down one question you still have. About 25 minutes.',
      link: 'https://jalammar.github.io/illustrated-transformer/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ai302-3',
    title: 'How Models Are Trained, Tuned and Sampled',
    minutes: 14,
    goals: [
      'Describe pretraining on next-token prediction and how fine-tuning changes the model',
      'Compute the loss for one prediction and explain why a model can sound sure and be wrong',
      'Use temperature and top-p to change how a model picks the next token',
    ],
    steps: [
      {
        say: 'Last time you saw the machine. Today: how it learns its numbers, and how the answer you read gets chosen. Three stages. Pretraining, tuning, sampling.',
        board: {
          title: 'AI 302 · Lesson 3: Train, tune, sample',
          lines: [
            'Pretraining: predict the next token, on a huge pile of text',
            'Fine-tuning: teach it to follow instructions',
            'Sampling: choose one token from the probabilities',
            'Each stage shapes the answer you see',
          ],
        },
      },
      { say: 'Pretraining is simple to state. Show the model text with the next token hidden.' },
      { say: 'It guesses. Check the guess against the real token. Adjust. Do it billions of times.' },
      {
        say: 'For each guess the model gives a probability to every token in its vocabulary.',
        board: {
          title: 'The loss for one token',
          lines: [
            'loss = −ln(probability given to the right token)',
            'Gave it 0.9: loss = 0.105  (small, good)',
            'Gave it 0.25: loss = 1.386',
            'Gave it 0.01: loss = 4.605  (large, bad)',
            'Training turns the dials to push the average down',
          ],
        },
      },
      { say: 'The loss for one guess is minus the natural log of the probability it gave the right token.' },
      {
        solve: {
          title: 'Surprise, in numbers',
          prompt: 'The text says “The capital of France is ___” and the model gave the word “Paris” a probability of 0.5. What is the loss, −ln(0.5)? Give it to two decimals.',
          answer: 0.69,
          tolerance: 0.01,
          hints: [
            'The loss is −ln(p) with p = 0.5. ln(0.5) is about −0.693.',
            'Take the minus sign: −(−0.693).',
          ],
          solution: 'ln(0.5) = −0.693, so the loss is 0.693, about 0.69. If the model had given Paris 0.9 the loss would be 0.105. Better guesses, lower loss.',
          after: 'The same gradient descent from AI 202, just with a gigantic pile of text.',
        },
      },
      { say: 'Notice what that goal contains. It rewards plausible text. It does not reward true text, unless truth is what the training text tended to say.' },
      { say: 'That is why a model can state something false in perfect prose.' },
      { say: 'A hallucination is not lying, and it is not a random glitch. It is a likely-sounding continuation with nothing behind it.' },
      {
        say: 'A pretrained model is a text completer, not an assistant.',
        board: {
          title: 'From raw model to assistant',
          lines: [
            'Supervised fine-tuning: train on example requests + good replies',
            'Preference tuning: people rank answers; the model learns to',
            'prefer the ones people rank higher (RLHF is one version)',
            'Much smaller than pretraining, but changes its manners a lot',
          ],
        },
      },
      { say: 'Ask it a question and it may continue with more questions. Fine-tuning turns it into something you can talk to.' },
      {
        lab: {
          title: 'Two curves on the training bench',
          at: 1,
          intro: 'Come to the training bench. Tavita has two curves drawn live: the loss on training text, and the loss on text the model has never seen.',
          steps: [
            {
              do: 'Start the run and watch for a while',
              see: 'Both curves fall together at first. Tavita says: “It is learning patterns that hold everywhere, like grammar and facts that repeat.”',
            },
            {
              do: 'Keep training on a small dataset',
              see: 'The training curve keeps falling. The unseen-text curve flattens, then turns up. The gap between them widens.',
            },
            {
              do: 'Decide when to stop',
              ask: 'When the unseen-text curve turns up, what should Tavita do?',
              replies: ['Stop, or use the earlier checkpoint', 'Train longer; the training loss is still falling', 'Throw away the unseen text'],
              right: 0,
              why: 'The model has started memorizing its training text. The curve on unseen text is the honest one, so stop near its lowest point.',
            },
            {
              do: 'Open the sampling dial and generate three times',
              see: 'Tavita: “This dial is temperature; more on it in a minute.” At 0 the same sentence comes out three times. At 1.0 the wording differs but all make sense. At 2.0 the third wanders into nonsense.',
            },
          ],
          record: 'In your own words: what does it mean when training loss falls but loss on unseen text rises?',
          after: 'Two curves, one honest. And the answer you read is still a choice made at the end, which is next.',
        },
      },
      { say: 'Now sampling. At the end the model gives a probability to every token.' },
      { say: 'Picking the single top token every time is called greedy. It is dull and can loop. So we sample.' },
      {
        say: 'Temperature is a dial on the randomness. Divide the scores by the temperature before softmax. Below 1 sharpens, above 1 flattens.',
        board: {
          title: 'Temperature on scores 2, 1, 0',
          lines: [
            'T = 1: 0.665 · 0.245 · 0.090',
            'T = 0.5: 0.867 · 0.117 · 0.016  (sharper)',
            'T = 5: 0.402 · 0.329 · 0.269  (flatter)',
            'Low T: steady, repeatable. High T: varied, riskier',
          ],
        },
      },
      {
        solve: {
          title: 'Sharpen with temperature',
          prompt: 'Scores 2, 1 and 0. Divide by T = 0.5 to get 4, 2 and 0. With e⁴ = 54.6, e² = 7.39 and e⁰ = 1, what probability does the top token get?',
          answer: 0.867,
          tolerance: 0.005,
          accept: ['86.7%', '86.7'],
          hints: [
            'The total is 54.6 + 7.39 + 1.',
            'Divide 54.6 by 62.99.',
          ],
          solution: 'The total is 54.6 + 7.39 + 1 = 62.99. The top token gets 54.6 / 62.99 = 0.867, up from 0.665 at T = 1. Lower temperature concentrates probability on the leader.',
          after: 'And a temperature of exactly 0 is greedy: always the top.',
        },
      },
      { say: 'Another dial is top-p. Keep the smallest group of top tokens whose probabilities add up to at least p, drop the rest, and sample from what is left.' },
      { say: 'It cuts the long tail of silly choices.' },
      {
        code: {
          title: 'Softmax with a temperature',
          kind: 'js',
          prompt: 'Finish `softmax(logits, temperature)`. Divide each score by the temperature, raise e to it, and divide each by the total. The starter subtracts the largest value first, which keeps big numbers safe.',
          starter: 'function softmax(logits, temperature = 1) {\n  const scaled = logits.map((x) => x / temperature);\n  const biggest = Math.max(...scaled);\n  // TODO: exp of (each value minus biggest), then divide by the total\n  return scaled.map(() => 0);\n}\n\nconsole.log(softmax([2, 1, 0], 0.5));',
          tests: [
            { name: 'Temperature 1', run: 'softmax([2, 1, 0]).map((p) => Math.round(p * 1000) / 1000)', expect: [0.665, 0.245, 0.09] },
            { name: 'Low temperature sharpens', run: 'softmax([2, 1, 0], 0.5).map((p) => Math.round(p * 1000) / 1000)', expect: [0.867, 0.117, 0.016] },
            { name: 'High temperature flattens', run: 'softmax([2, 1, 0], 5).map((p) => Math.round(p * 1000) / 1000)', expect: [0.402, 0.329, 0.269] },
            { name: 'Probabilities add to 1', run: 'Math.round(softmax([3, 1, 2, 0]).reduce((a, b) => a + b, 0) * 1000) / 1000', expect: 1 },
          ],
          hints: [
            'First make exps = scaled.map((x) => Math.exp(x − biggest)).',
            'Then total = exps.reduce((a, b) => a + b, 0), and return exps.map((e) => e / total).',
          ],
          solution: 'function softmax(logits, temperature = 1) {\n  const scaled = logits.map((x) => x / temperature);\n  const biggest = Math.max(...scaled);\n  const exps = scaled.map((x) => Math.exp(x - biggest));\n  const total = exps.reduce((a, b) => a + b, 0);\n  return exps.map((e) => e / total);\n}\n\nconsole.log(softmax([2, 1, 0], 0.5));',
          after: 'Every chatbot answer ends in a function like that one, followed by a dice roll.',
        },
      },
      {
        check: {
          ask: 'You want a model to extract an invoice number the same way every time. Which setting fits best?',
          replies: ['Low temperature', 'High temperature', 'Top-p near 1 and temperature 2', 'A longer prompt, nothing else'],
          right: 0,
          why: 'Extraction wants repeatable answers. Low temperature concentrates probability on the likeliest token. High temperature is for brainstorming. (Some newer models fix this setting for you.)',
        },
      },
      {
        check: {
          ask: 'Why can a fine-tuned assistant still state false facts with confidence?',
          replies: ['Fine-tuning deletes facts', 'It was trained on plausible text, and tuning does not give it a fact checker', 'Temperature is always too high', 'Models never learn facts'],
          right: 1,
          why: 'Tuning changes manners and can improve honesty, but the model still produces likely-sounding text. That is why we ground it in documents and check what matters.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a pretrained model and the assistant you chat with?',
          look: ['pretrain', 'next token', 'fine-tun', 'instructions', 'examples', 'preference', 'people'],
          model: 'A pretrained model has only learned to predict the next token on a huge amount of text, so it just continues text. Fine-tuning on example instructions and replies, and then on human preferences, teaches it to follow requests and to answer in the way people prefer.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you now know what you are talking to. Let’s learn to talk to it well. Prompts, examples, retrieval, and how to test them.' },
    ],
    recap: [
      'Pretraining teaches next-token prediction. The loss is −ln of the probability given to the right token.',
      'That goal rewards plausible text, which is why a model can hallucinate in fluent prose.',
      'Fine-tuning and preference tuning turn a text completer into an assistant that follows requests.',
      'Sampling picks the token. Low temperature is steady and repeatable, high temperature is varied. Top-p cuts the unlikely tail.',
    ],
    words: [
      { term: 'pretraining', means: 'the first, huge stage: learning to predict the next token on a mountain of text' },
      { term: 'fine-tuning', means: 'further training on a smaller, chosen set of examples to change how a model behaves' },
      { term: 'RLHF', means: 'reinforcement learning from human feedback: tuning a model toward answers people rank higher' },
      { term: 'hallucination', means: 'a fluent statement the model produces that is false or has no basis' },
      { term: 'temperature', means: 'a setting that divides the scores before softmax: low is steady, high is varied' },
      { term: 'top-p', means: 'sampling only from the smallest set of top tokens whose probabilities add up to at least p' },
    ],
    homework: {
      deed: 'Run one prompt at three temperatures',
      how: 'In a chat playground or API console where you can set temperature (a free one is fine), ask for a product tagline. Generate it three times each at temperature 0, 0.7 and 1.2. Write down how repeatable and how good each setting felt. If your tool hides temperature, run each prompt three times and compare. About 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ai302-4',
    title: 'Prompt Engineering, Retrieval and Testing Prompts',
    minutes: 14,
    goals: [
      'Write a prompt with a role, a task, a format and examples, and add step-by-step reasoning when it helps',
      'Ground a model in your own documents with retrieval',
      'Test two versions of a prompt on a set of cases and read the pass rates honestly',
    ],
    steps: [
      {
        say: 'Now the practical part. A prompt is your main control over a model you did not train. Treat it like code: write it carefully, and test it.',
        board: {
          title: 'AI 302 · Lesson 4: Prompting as engineering',
          lines: [
            'Be specific: task, audience, format, limits',
            'Show examples of what good looks like',
            'Let it reason when the task has steps',
            'Give it your documents; do not rely on memory',
            'Test every change on the same cases',
          ],
        },
      },
      { say: 'Start with the plainest advice. Say exactly what you want. “Summarize this” leaves everything open: who reads it, how long, what must it include?' },
      {
        say: 'A good prompt has a few parts. Not every prompt needs all of them, but it helps to ask whether each is there.',
        board: {
          title: 'Parts of a prompt',
          lines: [
            'Context: who you are, who the answer is for',
            'Task: the one thing to do, in a plain sentence',
            'Constraints: length, tone, what to leave out',
            'Format: bullets, a table, JSON with these keys',
            'Examples: one to three, same format as the answer',
          ],
        },
      },
      {
        say: 'Examples are the strongest tool. A model copies a pattern more easily than it follows a paragraph of rules.',
        board: {
          title: 'Zero-shot and few-shot',
          lines: [
            'Zero-shot: instructions only, no examples',
            'Few-shot: instructions plus two or three worked examples',
            'Example: “Where is my order?” → label: shipping',
            'Include one hard example, not only easy ones',
            'Match the example format to the answer format',
          ],
        },
      },
      { say: 'Make the examples consistent, and include a hard one. If every example is an easy positive review, the model will lean positive.' },
      { say: 'Put your instructions and your pasted data in separate, labeled blocks.' },
      { say: 'Some tasks have steps. Ask the model to think step by step, then answer: it often helps. Newer models may reason on their own; check yours.' },
      {
        check: {
          ask: 'A prompt says: “Classify the ticket.” Outputs vary: sometimes a word, sometimes a sentence. Best fix?',
          replies: ['Raise the temperature', 'Name the labels and the exact format, and add two examples', 'Make the prompt shorter', 'Ask again until it behaves'],
          right: 1,
          why: 'Variation in format means the prompt left the format open. Name the allowed labels, show the exact output shape, and demonstrate it with examples.',
        },
      },
      { say: 'A model knows only its training, up to a cutoff date. It has never read your company’s handbook, and clever wording cannot fix that.' },
      { say: 'The fix is retrieval, often called RAG: retrieval-augmented generation.' },
      { say: 'Find the right passages in your documents, paste them into the prompt, and tell the model to answer from them.' },
      {
        say: 'Remember embeddings from lesson 1. We turn each chunk of your documents into a vector once.',
        board: {
          title: 'Retrieval, step by step',
          lines: [
            '1. Split documents into chunks (a few paragraphs)',
            '2. Embed each chunk; store the vectors',
            '3. Embed the question; find the nearest chunks',
            '4. Prompt: “Answer only from these passages. If it is not',
            '   there, say so. Quote the source.”',
          ],
        },
      },
      { say: 'A question becomes a vector too. The nearest chunks, by cosine, are what we paste in.' },
      {
        solve: {
          title: 'Which chunk is retrieved?',
          prompt: 'The question’s vector is q = (3, 4). Chunk A = (4, 3), chunk B = (1, 0) and chunk C = (0, 2). Which chunk has the highest cosine similarity with q? Answer with the letter.',
          answer: 'A',
          accept: ['chunk A', 'a'],
          hints: [
            'B and C each point along one axis. A points almost the same way as q.',
            'cos(q, A) = 24 / (5 × 5) = 0.96. cos(q, B) = 3/5 = 0.6. cos(q, C) = 4/5 = 0.8.',
          ],
          solution: 'cos(q, A) = (12 + 12) / (5 × 5) = 0.96. cos(q, B) = 3 / 5 = 0.6. cos(q, C) = 8 / (5 × 2) = 0.8. A is nearest, so A is pasted into the prompt.',
          after: 'Retrieval can still miss. If the right chunk is not retrieved, the model cannot use it.',
        },
      },
      {
        code: {
          title: 'Retrieve the best chunk',
          kind: 'js',
          prompt: 'Finish `retrieve(query, chunks)`. Each chunk is `{ text, vector }`. Return the `text` of the chunk whose vector has the highest cosine similarity with `query`.',
          starter: 'function dot(a, b) {\n  return a.reduce((sum, x, i) => sum + x * b[i], 0);\n}\nfunction cosine(a, b) {\n  return dot(a, b) / (Math.sqrt(dot(a, a)) * Math.sqrt(dot(b, b)));\n}\n\nfunction retrieve(query, chunks) {\n  // find the chunk with the biggest cosine to the query\n  return \'\';\n}\n\nconsole.log(retrieve([1, 0], [{ text: \'x\', vector: [0, 1] }, { text: \'y\', vector: [1, 0.2] }]));',
          tests: [
            { name: 'Finds the closest of two', run: 'retrieve([1, 0], [{ text: "a", vector: [0, 1] }, { text: "b", vector: [1, 0.2] }])', expect: 'b' },
            { name: 'Finds it among three', run: 'retrieve([0, 3], [{ text: "refunds", vector: [1, 0.1] }, { text: "shipping", vector: [0.1, 1] }, { text: "warranty", vector: [-1, 0] }])', expect: 'shipping' },
            { name: 'Length does not matter, direction does', run: 'retrieve([1, 1], [{ text: "long", vector: [10, 0] }, { text: "short", vector: [0.2, 0.2] }])', expect: 'short' },
          ],
          hints: [
            'Loop over the chunks, keeping the best score and the best chunk so far.',
            'let best = chunks[0]; for (const c of chunks) if (cosine(query, c.vector) > cosine(query, best.vector)) best = c; return best.text;',
          ],
          solution: 'function dot(a, b) {\n  return a.reduce((sum, x, i) => sum + x * b[i], 0);\n}\nfunction cosine(a, b) {\n  return dot(a, b) / (Math.sqrt(dot(a, a)) * Math.sqrt(dot(b, b)));\n}\n\nfunction retrieve(query, chunks) {\n  let best = chunks[0];\n  for (const c of chunks) {\n    if (cosine(query, c.vector) > cosine(query, best.vector)) best = c;\n  }\n  return best.text;\n}\n\nconsole.log(retrieve([1, 0], [{ text: \'x\', vector: [0, 1] }, { text: \'y\', vector: [1, 0.2] }]));',
          after: 'Real systems use a vector database to do this over millions of chunks, but the idea is exactly this loop.',
        },
      },
      { say: 'Retrieval reduces hallucination. It does not end it. The model can still ignore the passage or stretch it. So ask for quotes, and check them.' },
      { say: 'Now the discipline that separates engineers from tinkerers. How do you know a new prompt is better? One good-looking answer proves nothing.' },
      {
        lab: {
          title: 'Two prompts, one set of questions',
          at: 2,
          intro: 'Come to the crystal lattice. Linh has two versions of a prompt and a set of 20 questions she already knows the answers to. She will run both.',
          steps: [
            {
              do: 'Run prompt version A on all 20 questions',
              see: 'The lattice lights green for right and red for wrong. 14 green, 6 red. Linh writes “A: 14 of 20, 70%” in the log.',
            },
            {
              do: 'Run prompt version B, which adds two examples',
              see: '17 green, 3 red. “B: 17 of 20, 85%.” Linh taps the three reds: two are the same mistake with dates, so she notes a pattern.',
            },
            {
              do: 'Compare the versions',
              ask: 'Is B better than A?',
              replies: ['Yes, 85% beats 70%, ship it', 'Probably, but 20 cases is small; test on more', 'No, one run proves nothing at all'],
              right: 1,
              why: 'A 15-point jump is encouraging, but with only 20 cases a few lucky answers could cause it. Add cases, and look at which ones changed. AI 304 shows how big a set you need.',
            },
            {
              do: 'Ask what Linh changed between runs',
              see: 'Linh: “Only one thing. If I change the examples and the wording together, I will not know which helped.”',
            },
          ],
          record: 'In your own words: why change only one thing between two prompt versions?',
          after: 'A prompt is a hypothesis. The set of cases is the experiment.',
        },
      },
      {
        solve: {
          title: 'Read the pass rates',
          prompt: 'Version A passes 17 of 20 cases and version B passes 18 of 20. How many percentage points is B ahead of A?',
          answer: 5,
          unit: 'percentage points',
          hints: [
            'A = 17/20 = 85%. B = 18/20 = 90%.',
            'Subtract: 90 − 85.',
          ],
          solution: 'A passes 85% and B passes 90%, a gap of 5 points. That is one case out of 20, which is well within noise: not enough to say B is better.',
          after: 'One case is a coin flip in disguise. Always ask how big the set is.',
        },
      },
      {
        check: {
          ask: 'Your prompt tests well, so you keep editing it while checking only the same 20 cases. What risk are you building up?',
          replies: ['None, more edits only help', 'The prompt may fit those 20 cases and fail on new ones', 'The temperature will drift', 'The model will forget the prompt'],
          right: 1,
          why: 'Like overfitting a model, tuning a prompt on a fixed set can fit the set rather than the task. Keep some cases aside, unseen, for a final check.',
        },
      },
      {
        note: {
          prompt: 'Write one prompt you use for real, then rewrite it with context, task, constraints, format and one example.',
          example: 'Before: “Summarize this email.” After: “You are my assistant. Summarize the email below in 3 bullets for my manager. No jargon. Format: • bullet. Example: …”',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course: how a model sees text, attends, learns and chooses, and how you steer it. Next courses ask what it should do.' },
    ],
    recap: [
      'A good prompt names the context, task, constraints and format, and shows one to three examples. Add step-by-step reasoning for multi-step tasks.',
      'A model only knows its training. Retrieval finds the nearest chunks of your documents by embedding and pastes them into the prompt.',
      'Retrieval cuts hallucination but does not end it. Ask for quotes and check them.',
      'Test prompts like code: fixed cases, one change at a time, pass rates, and a few cases kept aside.',
    ],
    words: [
      { term: 'prompt', means: 'the text you give a model: instructions, context, examples and your question' },
      { term: 'few-shot', means: 'putting a few worked examples in the prompt so the model copies the pattern' },
      { term: 'chain of thought', means: 'having the model write out its steps before the final answer' },
      { term: 'retrieval (RAG)', means: 'finding relevant passages in your documents and adding them to the prompt' },
      { term: 'chunk', means: 'a piece of a document, often a few paragraphs, embedded and searched as a unit' },
      { term: 'test cases', means: 'a fixed list of inputs with known good answers used to compare prompt versions' },
    ],
    homework: {
      deed: 'Build a 10-case test for one of your prompts',
      how: 'Pick a task you give a chatbot often, such as summarizing or sorting emails. In a spreadsheet, list 10 real inputs and the answer you would accept for each. Run a first and a second version of your prompt on all ten, count the passes, and note which version won and by how much. About 30 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A tokenizer splits “photosynthesis” into “photo”, “synth” and “esis”. What does this tell you?',
    replies: ['Rare words are built from known pieces', 'The model cannot read this word', 'The model reads letters one at a time', 'The word is stored as one number'],
    right: 0,
    why: 'Tokenizers reuse common pieces to cover rare words. The model sees three tokens, not fourteen letters.',
  },
  {
    ask: 'Embeddings give “sofa” and “couch” cosine similarity 0.91, and “sofa” and “tax” 0.05. What do the numbers say?',
    replies: ['“sofa” and “tax” are nearly identical', '“sofa” and “couch” are close in meaning', 'The words rhyme', 'The model has not seen “tax”'],
    right: 1,
    why: 'High cosine similarity means a similar direction, which means similar use and meaning. A score near 0 means unrelated.',
  },
  {
    ask: 'Vectors a = (1, 0) and b = (0, 5). What is their cosine similarity?',
    replies: ['1', '0.2', '5', '0'],
    right: 3,
    why: 'The dot product is 1×0 + 0×5 = 0, so the cosine is 0. They point at right angles. Length does not matter to cosine.',
  },
  {
    ask: 'In attention, what does softmax do to the raw scores?',
    replies: ['It sorts them from large to small', 'It turns them into positive weights that add to 1', 'It removes the lowest score', 'It doubles each of them'],
    right: 1,
    why: 'Softmax raises e to each score and divides by the total, so every weight is positive and they sum to 1.',
  },
  {
    ask: 'Attention puts weights 0.7 and 0.3 on two values, 10 and 20. What is the blended output?',
    replies: ['15', '12', '13', '14'],
    right: 2,
    why: '0.7 × 10 + 0.3 × 20 = 7 + 6 = 13. The output is a weighted sum of values, so it sits closer to the value with more weight.',
  },
  {
    ask: 'A model gives the correct next token a probability of 0.1. What is the loss, −ln(0.1)?',
    replies: ['2.30', '0.10', '0.90', '10'],
    right: 0,
    why: 'ln(0.1) = −2.303, so the loss is 2.30. The less probability the right token gets, the higher the loss.',
  },
  {
    ask: 'A chatbot confidently quotes a court case that does not exist. Which explanation fits best?',
    replies: ['The temperature was exactly 0', 'The tokenizer deleted the real case', 'It produced a plausible continuation with nothing checking it', 'The context window was empty'],
    right: 2,
    why: 'Training rewards likely-sounding text, and nothing in generation checks facts. Ground the model in real documents and verify citations.',
  },
  {
    ask: 'Training loss keeps falling, but loss on held-out text starts to rise. What should you do?',
    replies: ['Train much longer', 'Raise the temperature', 'Add the held-out text to training', 'Stop near the lowest held-out loss'],
    right: 3,
    why: 'The model is memorizing the training text. Held-out loss is the honest curve, so stop near its minimum.',
  },
  {
    ask: 'Next-token probabilities are 0.5, 0.3, 0.1, 0.06 and 0.04. With top-p of 0.85, which tokens can be sampled?',
    replies: ['Only the first', 'The first three', 'All five', 'The first two'],
    right: 1,
    why: 'Add from the top until the total reaches 0.85: 0.5, 0.8, then 0.9. The first three tokens remain; the tail is dropped.',
  },
  {
    ask: 'A support bot must answer from the company’s own policy documents and say so when the answer is missing. What do you build?',
    replies: ['A bigger temperature', 'More training on public web pages', 'Retrieval that pastes matching passages into the prompt', 'A longer apology message'],
    right: 2,
    why: 'Retrieval adds the right passages at question time, and the prompt tells the model to answer only from them. Higher temperature would add errors.',
  },
];
