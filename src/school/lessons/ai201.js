// AI 201 — Intro to Artificial Intelligence. Professor Ishaan Vaidyanathan, the
// Thinking Engine (the Lattice, Coppercrown). What AI is and is not, search,
// learning from examples, and neural networks with the limits of today's AI.
// Its stations: 0 the demonstration table (three machines on one task), 1 the
// training bench (Tavita's two curves), 2 the crystal lattice (Linh, the
// evaluator; the layers that light as the engine thinks). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ai201-1',
    title: 'What Counts as AI: Rules, Learning and Generation',
    minutes: 12,
    goals: [
      'Tell rule-based AI, machine learning and generative AI apart',
      'Say who wrote the rules in each kind: a person, the data, or both',
      'Spot where a hand-written rule goes wrong',
    ],
    steps: [
      {
        say: 'Welcome to the Thinking Engine. I am Professor Vaidyanathan. I studied philosophy before engineering, so I will keep asking: how do we know?',
        board: {
          title: 'AI 201 · Lesson 1: What counts as AI',
          lines: [
            'AI: software that does a task that seems to need thinking',
            'Three families: rules, learning, generation',
            'The difference: where the rules come from',
            'Today: tell them apart',
          ],
        },
      },
      { say: 'Start with a hard truth. "AI" is a label, not a single technology. It is stuck on a chess program from 1997 and on a chatbot from this morning.' },
      { say: 'Both do things that look like thinking. They work in completely different ways. Telling them apart is the first skill of this class.' },
      {
        say: 'First family: rule-based. A person writes the rules, and the machine follows them exactly. Tax software works this way.',
        board: {
          title: 'Family 1: rule-based',
          lines: [
            'A person writes the rules: IF this THEN that',
            'The machine follows them exactly, every time',
            'Strength: you can read it and explain every answer',
            'Weakness: it only knows what someone thought to write',
          ],
        },
      },
      { say: 'A bank might write: if a card is used in two countries within an hour, block it. Clear, fast and easy to audit.' },
      { say: 'The trouble is the real world. A traveler with a layover trips the rule and gets blocked. Every exception needs another rule.' },
      {
        check: {
          ask: 'A program calculates the shipping cost from a weight table a clerk typed in. No data was used to build it. What kind of AI-style system is it?',
          replies: ['Rule-based: a person wrote the table and the program follows it', 'Machine learning: it found the table in data', 'Generative: it produced a new price'],
          right: 0,
          why: 'Every number and rule was written by a person, and the program only looks them up. Nothing was learned from examples, and nothing new was generated.',
        },
      },
      {
        say: 'Second family: machine learning. Nobody writes the rules. You show the machine thousands of examples with the right answers, and it finds a pattern.',
        board: {
          title: 'Family 2: machine learning',
          lines: [
            'Input: many examples with the right answers (labels)',
            'The machine adjusts itself to fit those examples',
            'Output: a model, the pattern it found',
            'Weakness: it is only as good as its examples',
          ],
        },
      },
      { say: 'For spam you collect thousands of emails, each marked spam or not spam. The model learns which words and habits go with which pile.' },
      {
        say: 'Third family: generative AI. It learned from a huge pile of text or images, and it creates new text or images that look like what it saw.',
        board: {
          title: 'Family 3: generative',
          lines: [
            'Learned from a huge pile of examples (text, images)',
            'Output is something NEW: a paragraph, a picture',
            'Chat assistants are this family',
            'It produces what is likely, which is not always true',
          ],
        },
      },
      { say: 'Generative AI is machine learning too. It is a kind of learning whose answer is a piece of writing, not a label. The families overlap.' },
      { say: 'Here is the whole idea in one question to ask of any system: who wrote the rules? A person, the data, or both?' },
      {
        lab: {
          title: 'One message, three machines',
          at: 0,
          intro: 'Come to the demonstration table. Three machines sit here. We give each the same email and watch how each one decides.',
          steps: [
            {
              do: 'Feed machine 1 a spam message',
              see: 'Machine 1 holds a printed list of rules. The message says "FREE prize, click now!" The word FREE matches a rule and a red lamp lights: spam.',
            },
            {
              do: 'Feed machine 1 a message from a friend',
              see: 'The message reads "Lunch is free at noon, come hungry." The same rule fires and the red lamp lights. It has blocked a real invitation.',
            },
            {
              do: 'Feed the same friend message to machine 2',
              see: 'Machine 2 was trained on 5,000 labeled emails. It reports "not spam, 94% sure." It weighed the other words around FREE, not only the one word.',
            },
            {
              do: 'Ask machine 3 to write a reply',
              see: 'Machine 3 writes a polite two-line reply to the lunch invitation. Nobody typed those exact sentences. It produced them.',
            },
            {
              do: 'Name each machine',
              ask: 'Which pairing is right?',
              replies: [
                'Rules, machine learning, generative',
                'Machine learning, rules, generative',
                'Generative, rules, machine learning',
              ],
              right: 0,
              why: 'Machine 1 follows hand-written rules. Machine 2 learned its pattern from labeled examples. Machine 3 generates new text.',
            },
          ],
          record: 'In your own words: why did machine 1 block the lunch invitation and machine 2 let it through?',
          after: 'Same job, three methods. When someone says "we use AI", ask which one they mean.',
        },
      },
      {
        check: {
          ask: 'A photo app learned to tag your friends from thousands of tagged photos. Nobody wrote a rule for any face. Which family is it?',
          replies: ['Rule-based', 'Machine learning', 'Generative AI'],
          right: 1,
          why: 'It learned a pattern from labeled examples and gives a label, a name, back. It does not create a new picture, so it is machine learning, not generative AI.',
        },
      },
      {
        solve: {
          title: 'How wrong is one rule?',
          prompt: 'A rule flags any message containing "free". Five messages: (1) "Free prize, click now" is spam. (2) "Lunch is free at noon" is not. (3) "Claim your gift" is spam. (4) "Meeting moved to 3" is not. (5) "FREE money" is spam. How many does the rule get wrong?',
          answer: 2,
          unit: 'messages',
          hints: [
            'Which messages contain the word "free"? Those are the ones the rule flags.',
            'The rule flags 1, 2 and 5. The real spam is 1, 3 and 5. Compare the two lists, in both directions.',
          ],
          solution: 'The rule flags messages 1, 2 and 5. Message 2 is not spam, so that is one wrong flag. Message 3 is spam and was missed, so that is a second error. 1, 4 and 5 are right. Total wrong: 2.',
          after: 'One error blocks a good message, the other lets spam through. Keep those two kinds of mistake in mind. They return in AI 202.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a rule-based system and a machine-learning system?',
          look: ['rules', 'person', 'examples', 'data', 'learn'],
          model: 'In a rule-based system a person writes the rules and the machine follows them. In machine learning the rules are not written. The machine finds the pattern itself from many examples with the right answers.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how a machine plans its moves when it must look ahead. That is search, and it is how the first game champions were built.' },
    ],
    recap: [
      'AI is a label for many methods. The useful question is: who wrote the rules?',
      'Rule-based: a person writes the rules. Clear and auditable, but brittle outside what was foreseen.',
      'Machine learning: the rules are found in labeled examples. Generative AI is learning whose output is new text or images.',
      'A single hand-written rule can fail in two ways: blocking good things and missing bad ones.',
    ],
    words: [
      { term: 'artificial intelligence', means: 'software that does tasks that seem to need human thinking; a label for many methods' },
      { term: 'rule-based system', means: 'a program whose rules were all written by a person' },
      { term: 'machine learning', means: 'building a model by finding patterns in labeled examples instead of writing rules' },
      { term: 'generative AI', means: 'a model that creates new text, images or audio like what it learned from' },
      { term: 'label', means: 'the right answer attached to an example, such as "spam"' },
      { term: 'model', means: 'the pattern a machine learned, used to answer new cases' },
    ],
    homework: {
      deed: 'Sort ten everyday tools into rules, learning or generation',
      how: 'Write down ten things you used this week that people call AI or smart: a spam filter, autocorrect, a thermostat, a map app, a chatbot, a photo filter. For each, guess the family (rules, machine learning, generative) and write one sentence on who wrote the rules. Then look up one of them and see if you were right.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ai201-2',
    title: 'Search: How a Machine Plans Its Moves',
    minutes: 13,
    goals: [
      'Describe a problem as states, moves and a goal',
      'Explain breadth-first search and why a heuristic helps',
      'Work out how fast a search tree grows, and why that matters',
    ],
    steps: [
      {
        say: 'Look at the exhibit of the two game boards. A machine beat the chess champion in 1997. It did not learn. It searched.',
        board: {
          title: 'AI 201 · Lesson 2: Search',
          lines: [
            'A problem: states, moves, a goal',
            'Search: try moves in some order until the goal',
            'Breadth-first: fewest steps; heuristics: aim better',
            'The tree grows explosively',
          ],
        },
      },
      { say: 'A lot of old-school AI is search. A navigation app finding your route is search. A puzzle solver is search. So is a chess engine.' },
      {
        say: 'To search, first describe the problem. A state is where you are. A move takes you to a new state. A goal is the state you want.',
        board: {
          title: 'Describe a problem',
          lines: [
            'State: where things stand now',
            'Moves: what you may do from a state',
            'Goal: a state that counts as solved',
            'Route finding: state = a town, move = a road',
          ],
        },
      },
      { say: 'Say you are in town A and want town G, with roads between towns. The machine does not see the map as you do. It tries one road at a time.' },
      { say: 'Breadth-first search is the careful way. Try every road out of A. Then every road from those towns. Go outward in layers.' },
      { say: 'Its promise: the first time it reaches the goal, it got there in the fewest roads. It is thorough, and it costs a lot of memory.' },
      {
        check: {
          ask: 'Breadth-first search checks every town one road away, then two roads away, then three. It first reaches the goal at layer 4. What does that tell you?',
          replies: ['There is no path shorter than 4 roads', 'There is a path of exactly 2 roads', 'The path is the shortest in miles'],
          right: 0,
          why: 'It would have found any path of 1, 2 or 3 roads in an earlier layer. It counts roads, not miles. For miles you need a method that adds up distances.',
        },
      },
      {
        lab: {
          title: 'Watching a search spread',
          at: 2,
          intro: 'Come to the crystal lattice. It draws a search as it happens: one layer of crystals lights for each layer of roads.',
          steps: [
            {
              do: 'Start the search at town A',
              see: 'Town A glows. The map: A joins B and C. B joins E. C joins D. D joins G. E joins F. F joins G. The goal is G.',
            },
            {
              do: 'Run the first layer',
              see: 'Towns B and C light up, the two towns one road from A. Nothing else has been touched.',
            },
            {
              do: 'Run the second layer',
              see: 'Towns E and D light up. G is not lit yet.',
            },
            {
              do: 'Run the third layer',
              ask: 'Which route to G does the search find first, and how many roads is it?',
              replies: ['A, C, D, G: 3 roads', 'A, B, E, F, G: 4 roads', 'Both at once; the routes tie at 3 roads'],
              right: 0,
              why: 'G lights in layer 3, reached from D by the route A to C to D to G. The route through F needs 4 roads and would only show up in layer 4.',
            },
          ],
          record: 'In your own words: why does breadth-first search find the route with the fewest roads?',
          after: 'Layer by layer, nothing skipped. That is why it is safe, and why it gets slow on big maps.',
        },
      },
      { say: 'Real maps have millions of roads. Searching in every direction wastes time. We want the machine to lean toward the goal.' },
      {
        say: 'A heuristic is a rule of thumb that guesses how close a state is to the goal. For roads, a good one is the straight-line distance.',
        board: {
          title: 'Heuristic search',
          lines: [
            'Heuristic: a cheap guess of how far from the goal',
            'Try the most promising state first',
            'Route finding: straight-line distance to the goal',
            'A good guess saves time; the A* method adds a safe guarantee',
          ],
        },
      },
      { say: 'A heuristic is a hint. A bad one wastes time. One that never overestimates, like straight-line distance, lets A* promise the shortest route.' },
      { say: 'Games add an opponent. In chess you choose a move, and then the other player chooses theirs, aiming to hurt you.' },
      {
        say: 'The method is minimax. Pick the move that is best if your opponent answers with their best. Max wants a high score, Min a low one.',
        board: {
          title: 'Minimax in one picture',
          lines: [
            'Max chooses a branch; then Min chooses a leaf',
            'A leaves: 3, 8 · B leaves: 5, 6 · C leaves: 2, 9',
            'Min picks the lowest in each: A=3, B=5, C=2',
            'Max picks the best of those: B, worth 5',
          ],
        },
      },
      {
        check: {
          ask: 'Branch X has leaves 4 and 10. Branch Y has leaves 6 and 7. Max chooses a branch and then Min chooses a leaf. Which branch should Max pick?',
          replies: ['X, because it has the biggest leaf, 10', 'Y, because Min can hold it to 6 and X only to 4', 'Either; they average the same'],
          right: 1,
          why: 'Min will always choose the lower leaf. X is worth 4 to Max, Y is worth 6. Do not hope for the 10. Plan for the opponent’s best reply.',
        },
      },
      {
        code: {
          title: 'Minimax, one move deep',
          kind: 'js',
          prompt: 'A game tree is a list of branches, and each branch is a list of leaf scores, like the board: `[[3, 8], [5, 6], [2, 9]]`. Max picks a branch, then Min picks a leaf in it.\n\nWrite `worth(branch)`: what the branch is worth to Max: the score Min will leave him, which is the lowest leaf. Then write `bestBranch(tree)`: the index (from 0) of the branch Max should pick, the one with the highest worth. If two branches tie, return the first.',
          starter: 'function worth(branch) {\n  // Min will choose the lowest leaf\n  return 0;\n}\n\nfunction bestBranch(tree) {\n  // Max chooses the branch with the highest worth\n  return 0;\n}\n\nconst tree = [[3, 8], [5, 6], [2, 9]];\nconsole.log(bestBranch(tree));\n',
          tests: [
            { name: 'prints 1 for the board’s tree (branch B)', logs: [1] },
            { name: 'a branch is worth its lowest leaf', run: 'worth([3, 8])', expect: 3 },
            { name: 'works for a branch of any length', run: 'worth([5, 6, 1, 7])', expect: 1 },
            { name: 'compares leaves as numbers (12 is more than 5)', run: 'worth([12, 5, 30, 7])', expect: 5 },
            { name: 'picks Y over X in the quick check', run: 'bestBranch([[4, 10], [6, 7]])', expect: 1 },
            { name: 'ignores the big leaf Min will never allow', run: 'bestBranch([[7, 9], [1, 20], [3, 4]])', expect: 0 },
            { name: 'a tie goes to the first branch', run: 'bestBranch([[5, 9], [6, 5]])', expect: 0 },
            { name: 'works when every branch is worth less than 0', run: 'bestBranch([[-5, 2], [-1, 3], [-4, 0]])', expect: 1 },
          ],
          hints: [
            'worth is one line: Math.min(...branch) gives the lowest number in a list. The three dots spread the list out, so Math.min sees each number on its own.',
            'For bestBranch, loop over the branches with their index. Keep the best index so far, and only replace it when a branch’s worth is strictly higher.',
            'let best = 0; for (let i = 1; i < tree.length; i++) { if (worth(tree[i]) > worth(tree[best])) best = i; } return best;',
          ],
          solution: 'function worth(branch) {\n  return Math.min(...branch);\n}\n\nfunction bestBranch(tree) {\n  let best = 0;\n  for (let i = 1; i < tree.length; i++) {\n    if (worth(tree[i]) > worth(tree[best])) best = i;\n  }\n  return best;\n}\n\nconst tree = [[3, 8], [5, 6], [2, 9]];\nconsole.log(bestBranch(tree));\n',
          after: 'That is minimax. A chess engine runs the same two steps, min and max, again and again down a tree many moves deep.',
        },
      },
      { say: 'Now the catch. Every extra move multiplies the options. Chess has about 35 legal moves a turn on average. Two moves ahead is 35 times 35.' },
      {
        solve: {
          title: 'Looking ten half-moves ahead',
          prompt: 'Chess has about 35 choices per half-move, so looking 10 half-moves ahead is 35^10, about 2.76 × 10^15 positions. A machine checks 200 million (2 × 10^8) a second. How many days does it take, to the nearest whole day? (86,400 seconds in a day.)',
          answer: 160,
          tolerance: 2,
          unit: 'days',
          hints: [
            'Divide the positions by the speed to get seconds: 2.76 × 10^15 ÷ 2 × 10^8.',
            'That is about 1.38 × 10^7 seconds. Now divide by 86,400 seconds in a day.',
          ],
          solution: '2.76 × 10^15 ÷ 2 × 10^8 = 1.38 × 10^7 seconds. 1.38 × 10^7 ÷ 86,400 ≈ 160 days. Deep Blue searched deep along good lines only, and cut off the rest.',
          after: 'Five months to look five full moves ahead. Brute force alone is not enough. Smart pruning is.',
        },
      },
      { say: 'Go has about 250 choices per move. The tree is hopeless for brute force, which is why AlphaGo needed learning, and why we study that next.' },
      {
        note: {
          prompt: 'Draw a small map of five places you know. Mark a start and a goal, and trace how breadth-first search would spread.',
          example: 'Home, bus stop, library, cafe, campus. Home joins bus stop and cafe. Layer 1: bus stop and cafe. Layer 2: library, from the bus stop. Layer 3: campus.',
        },
      },
      { pause: PAUSE },
      { say: 'Search finds a good move by looking ahead. Learning finds one by remembering what worked. Next lesson: learning from examples.' },
    ],
    recap: [
      'A search problem is states, moves and a goal. The machine tries moves in an order until it reaches the goal.',
      'Breadth-first search goes outward layer by layer and finds the route with the fewest steps.',
      'A heuristic guesses how close a state is to the goal, so promising states are tried first.',
      'Search trees grow by multiplication, so even fast machines cannot search a game like chess or Go to the end.',
    ],
    words: [
      { term: 'state', means: 'one situation of a problem, such as a town on a map or a board position' },
      { term: 'breadth-first search', means: 'trying every move one step out, then two steps out, and so on, layer by layer' },
      { term: 'heuristic', means: 'a cheap rule of thumb that guesses how close a state is to the goal' },
      { term: 'minimax', means: 'choosing the move that is best if your opponent answers with their best move' },
      { term: 'branching factor', means: 'the average number of moves available from a state' },
    ],
    homework: {
      deed: 'Solve a maze by hand with breadth-first search',
      how: 'Draw a grid maze on paper, about 6 by 6, with walls and a start and goal. Label the start 0. Label every square one step from it 1, then every unlabeled square next to those 2, and so on until the goal is labeled. Trace back the shortest route by following the numbers down. Then try to find a shorter route by eye.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ai201-3',
    title: 'Learning from Examples: Training and Testing',
    minutes: 14,
    goals: [
      'Describe training data, features and labels',
      'Explain why a model is tested on data it never saw',
      'Classify a new case by hand with the nearest example',
    ],
    steps: [
      {
        say: 'Search needs a person who knows the problem well. Learning does not. Today you train a model, and you learn why we test it separately.',
        board: {
          title: 'AI 201 · Lesson 3: Learning from examples',
          lines: [
            'Examples: features in, a label out',
            'Training: the model fits the examples',
            'Testing: score it on examples it never saw',
            'The test is the honest score',
          ],
        },
      },
      {
        say: 'An example has features, the facts you measure, and a label, the answer you want. For fruit: weight and skin texture in, "apple" or "orange" out.',
        board: {
          title: 'Features and labels',
          lines: [
            'Feature: something you can measure (weight, color, word count)',
            'Label: the right answer for that example',
            'Training set: many (features, label) pairs',
            'Goal: a model that labels NEW examples correctly',
          ],
        },
      },
      { say: 'Supervised learning means the examples come with answers. The answers are the supervision. Someone, somewhere, had to supply them.' },
      { say: 'That is often the real cost. A model that spots tumors in scans needs thousands of scans a doctor has already read and marked.' },
      {
        say: 'Here is the simplest learner, nearest neighbor. To label a new example, find the training example closest to it and copy its label.',
        board: {
          title: 'Nearest neighbor',
          lines: [
            'Known: 2 g → light, 3 g → light, 9 g → heavy, 11 g → heavy',
            'New example: 8 g',
            'Distances: 6, 5, 1, 3',
            'Nearest: 9 g (heavy), so predict heavy',
          ],
        },
      },
      { say: 'Almost nothing is learned there. It just stores the examples. Yet it can work well, and it is a good first model to understand.' },
      { say: 'Real versions look at many features at once, such as weight, color and size, and measure distance across all of them together.' },
      {
        check: {
          ask: 'Training examples: 1 → red, 2 → red, 6 → blue, 7 → blue. Using the nearest example, what do you predict for a new input of 5?',
          replies: ['Red, because there are two red examples', 'Blue, because 6 is nearest (distance 1)', 'Red, because 5 is closer to 1 than to 7'],
          right: 1,
          why: 'Distances from 5: to 1 is 4, to 2 is 3, to 6 is 1, to 7 is 2. The nearest is 6, labeled blue. Counting how many examples there are of each color is not the rule.',
        },
      },
      { say: 'When two examples tie on distance, a rule must break the tie. Real code has to decide, so your exercise does: the first one listed wins.' },
      {
        code: {
          title: 'Write a nearest-neighbor predictor',
          kind: 'js',
          prompt: 'Write `predict(x, examples)`. `examples` is a list of `{ value, label }`. Return the `label` of the example whose `value` is closest to `x`. If two are equally close, return the one that comes first in the list.',
          starter: 'function predict(x, examples) {\n  // find the nearest example and return its label\n  return null;\n}\n\nconst data = [\n  { value: 2, label: "light" },\n  { value: 3, label: "light" },\n  { value: 9, label: "heavy" },\n  { value: 11, label: "heavy" },\n];\nconsole.log(predict(8, data));\n',
          tests: [
            { name: 'prints heavy for 8', logs: ['heavy'] },
            { name: 'light for 1', run: 'predict(1, data)', expect: 'light' },
            { name: 'heavy for 10', run: 'predict(10, data)', expect: 'heavy' },
            { name: 'tie goes to the first listed', run: 'predict(4, [{ value: 2, label: "red" }, { value: 6, label: "blue" }])', expect: 'red' },
            { name: 'the examples need not be in order', run: 'predict(5, [{ value: 8, label: "a" }, { value: 1, label: "b" }, { value: 6, label: "c" }])', expect: 'c' },
          ],
          hints: [
            'Loop over the examples. Keep the best one so far and its distance, Math.abs(example.value - x).',
            'Only replace the best when the new distance is strictly smaller, so ties keep the earlier one.',
            'let best = examples[0]; for each e: if (Math.abs(e.value - x) < Math.abs(best.value - x)) best = e; return best.label;',
          ],
          solution: 'function predict(x, examples) {\n  let best = examples[0];\n  for (const e of examples) {\n    if (Math.abs(e.value - x) < Math.abs(best.value - x)) best = e;\n  }\n  return best.label;\n}\n\nconst data = [\n  { value: 2, label: "light" },\n  { value: 3, label: "light" },\n  { value: 9, label: "heavy" },\n  { value: 11, label: "heavy" },\n];\nconsole.log(predict(8, data));\n',
          after: 'That is a real classifier: about six lines. Real ones measure distance across many features, but the idea is the same.',
        },
      },
      { say: 'Models are often trained on examples a person has labeled. Garbage in, garbage out: wrong labels teach wrong patterns. Tavita says it daily.' },
      { say: 'Now the part most beginners miss. If you test the model on the same examples it studied, a copying machine scores 100 percent. That tells you nothing.' },
      {
        say: 'So you hold some examples back. Train on most, then score on the rest, the test set, which the model never saw. That score is the honest one.',
        board: {
          title: 'Train / test split',
          lines: [
            'Split the examples, commonly 80% train, 20% test',
            'The model only ever learns from the training set',
            'Test accuracy = correct answers ÷ test examples',
            'Never use the test set to adjust the model',
          ],
        },
      },
      {
        lab: {
          title: 'Two curves at the training bench',
          at: 1,
          intro: 'Come to the training bench. Tavita has a model training, and two curves are being drawn live. One is training data, one is held-out data.',
          steps: [
            {
              do: 'Start training and watch the first minute',
              see: 'Both curves fall together: the model is getting better on the examples it studies and on the examples it has never seen.',
            },
            {
              do: 'Let it run much longer',
              see: 'The training error keeps falling, nearly to zero. The held-out curve flattens, bottoms out, and begins to creep back up.',
            },
            {
              do: 'Decide when to stop',
              ask: 'Where would you stop training?',
              replies: ['When training error reaches zero', 'At the lowest point of the held-out curve', 'Never; more training is always better'],
              right: 1,
              why: 'Held-out error shows how the model does on new data. After its lowest point the model is memorizing the training examples and getting worse at new ones.',
            },
            {
              do: 'Ask Tavita what the gap means',
              see: 'Tavita says: "A big gap between the curves means the model has memorized. It knows the training set by heart and the world not at all."',
            },
          ],
          record: 'In your own words: why is a perfect score on the training data not good news by itself?',
          after: 'That gap has a name: overfitting. We come back to it in AI 202.',
        },
      },
      {
        solve: {
          title: 'The model that always says healthy',
          prompt: 'A disease affects 2 out of every 100 people. A "model" ignores its input and always answers "healthy". What is its accuracy on a large test set, in percent?',
          answer: 98,
          unit: '%',
          hints: [
            'How many of every 100 people does it get right if it always says healthy?',
            '98 are healthy and 2 are sick, and it says healthy to everyone.',
          ],
          solution: 'Out of 100 people, 98 are healthy and the model says healthy to all of them, so 98 are right. The 2 sick people are all missed. Accuracy = 98 / 100 = 98%.',
          after: 'A useless model with a great score. Accuracy can lie when one answer is rare. In AI 202 you learn the fix.',
        },
      },
      {
        check: {
          ask: 'Model A scores 99% on its training data and 70% on the test data. Model B scores 85% and 83%. Which would you trust for new cases?',
          replies: ['A, because 99% is the higher score', 'A, because it was trained longer', 'B, because its test score is higher and steady'],
          right: 2,
          why: 'The test score estimates performance on new cases. B’s is higher and matches its training score. A has memorized its training data.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we score a model on data it never trained on?',
          look: ['memorize', 'new', 'test', 'honest', 'unseen'],
          model: 'A model can score perfectly on examples it has already seen just by memorizing them. The test set holds examples it never saw, so its score shows how the model will do on new cases, which is what we care about.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we open the model itself: the neural network, how it learns, and where it fails.' },
    ],
    recap: [
      'An example is features (what you measure) plus a label (the right answer). Supervised learning needs many labeled examples.',
      'Nearest neighbor labels a new case by copying the closest training example.',
      'Always score a model on a test set it never trained on. Training scores can hide memorizing.',
      'Accuracy alone can mislead when one outcome is rare: always saying healthy scores 98% on a 2% disease.',
    ],
    words: [
      { term: 'feature', means: 'a measurable fact about an example, such as weight or word count' },
      { term: 'training set', means: 'the labeled examples the model learns from' },
      { term: 'test set', means: 'labeled examples held back and used only to score the finished model' },
      { term: 'supervised learning', means: 'learning from examples that come with the right answers' },
      { term: 'accuracy', means: 'the share of cases a model gets right' },
      { term: 'overfitting', means: 'memorizing the training examples so well that new cases are handled badly' },
    ],
    homework: {
      deed: 'Train a model in your browser with Teachable Machine',
      how: 'Open Google’s free Teachable Machine (an image project). Make two classes, such as a pen and a mug, with 20 webcam photos each. Train it, then test with objects at new angles and in new light. Write down when it was wrong and one reason why. You are doing a train and test cycle for real.',
      link: 'https://teachablemachine.withgoogle.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ai201-4',
    title: 'Neural Networks and the Limits of Today’s AI',
    minutes: 14,
    goals: [
      'Compute what one artificial neuron does',
      'Explain how stacked layers learn by adjusting their weights',
      'Name real limits of today’s AI and how to guard against them',
    ],
    steps: [
      {
        say: 'Look at the exhibit of the perceptron, 1958. Its dials turned after every mistake. Today’s AI is the same idea, stacked very deep.',
        board: {
          title: 'AI 201 · Lesson 4: Neural networks',
          lines: [
            'A neuron: multiply, add, decide',
            'Layers: neurons feeding neurons',
            'Learning: nudge the dials after mistakes',
            'Limits: confident and wrong',
          ],
        },
      },
      {
        say: 'One artificial neuron takes some numbers in. Each input has a weight, a dial that says how much it matters. It adds up the weighted inputs and a bias.',
        board: {
          title: 'One neuron',
          lines: [
            'sum = (w1 × x1) + (w2 × x2) + bias',
            'x: the inputs · w: the weights · bias: a nudge',
            'Perceptron rule: output 1 if sum > 0, else 0',
            'x = (3, 2) · w = (2, −1) · bias = −3',
            'sum = 6 − 2 − 3 = 1, so the output is 1',
          ],
        },
      },
      {
        solve: {
          title: 'One neuron by hand',
          prompt: 'A neuron has inputs x = (4, 1), weights w = (1, −2) and bias = 3. What is its sum, w1·x1 + w2·x2 + bias?',
          answer: 5,
          hints: [
            'Multiply each input by its weight: 4 × 1 and 1 × (−2).',
            '4 + (−2) = 2. Now add the bias of 3.',
          ],
          solution: 'w1·x1 = 1 × 4 = 4. w2·x2 = −2 × 1 = −2. Add: 4 − 2 = 2. Add the bias: 2 + 3 = 5. A perceptron would output 1, because 5 is more than 0.',
          after: 'That is the whole neuron. Every number in a giant model is built from this one operation, repeated billions of times.',
        },
      },
      {
        code: {
          title: 'One neuron in code',
          kind: 'js',
          prompt: 'Write `neuron(inputs, weights, bias)`: multiply each input by its weight, add them all up, then add the bias, and return that sum. `inputs` and `weights` are lists of the same length, of any length.\n\nThen write `fire(inputs, weights, bias)`: the perceptron rule. Return `1` if the neuron’s sum is more than 0, and `0` otherwise (a sum of exactly 0 does not fire).',
          starter: 'function neuron(inputs, weights, bias) {\n  // multiply, add up, add the bias\n  return 0;\n}\n\nfunction fire(inputs, weights, bias) {\n  // 1 if the sum is more than 0, else 0\n  return 0;\n}\n\nconsole.log(neuron([3, 2], [2, -1], -3));\nconsole.log(fire([3, 2], [2, -1], -3));\n',
          tests: [
            { name: 'prints 1 and 1 for the board’s neuron', logs: [1, 1] },
            { name: 'the sum from the problem: 5', run: 'neuron([4, 1], [1, -2], 3)', expect: 5 },
            { name: 'works with three inputs', run: 'neuron([1, 2, 3], [0.5, -1, 2], 0)', expect: 4.5 },
            { name: 'a weight of 0 ignores its input', run: 'neuron([5, 500], [3, 0], 1)', expect: 16 },
            { name: 'fires on a positive sum', run: 'fire([1, 2, 3], [0.5, -1, 2], 0)', expect: 1 },
            { name: 'stays quiet on a negative sum', run: 'fire([2, 5], [3, -1], -2)', expect: 0 },
            { name: 'a sum of exactly 0 does not fire', run: 'fire([1, 1], [1, 1], -2)', expect: 0 },
          ],
          hints: [
            'Start a total at the bias. Then loop over the inputs by index.',
            'Inside the loop add inputs[i] * weights[i] to the total. For fire, call neuron and compare the sum with 0.',
            'let sum = bias; for (let i = 0; i < inputs.length; i++) sum += inputs[i] * weights[i]; return sum;  and fire: return neuron(inputs, weights, bias) > 0 ? 1 : 0;',
          ],
          solution: 'function neuron(inputs, weights, bias) {\n  let sum = bias;\n  for (let i = 0; i < inputs.length; i++) {\n    sum += inputs[i] * weights[i];\n  }\n  return sum;\n}\n\nfunction fire(inputs, weights, bias) {\n  return neuron(inputs, weights, bias) > 0 ? 1 : 0;\n}\n\nconsole.log(neuron([3, 2], [2, -1], -3));\nconsole.log(fire([3, 2], [2, -1], -3));\n',
          after: 'Those few lines are a neuron. A network calls them millions of times, and training changes only the weights and the bias.',
        },
      },
      { say: 'A famous early learning machine, the Perceptron, turned real dials with motors. Today the same arithmetic runs on a chip.' },
      { say: 'One neuron draws one straight cut through the data. It handles easy cases and fails on harder ones. That limit stalled early research.' },
      { say: 'The fix: put neurons in layers. The outputs of one layer become the inputs of the next. Early layers find simple features and later ones combine them.' },
      {
        check: {
          ask: 'A neuron has weights (3, 0). Changing its second input from 5 to 500 changes its sum by how much?',
          replies: ['By 495 × 3', 'By 495', 'Not at all'],
          right: 2,
          why: 'The second weight is 0, so that input is multiplied by zero. A weight near zero means the neuron ignores that input. Learning is deciding which inputs matter.',
        },
      },
      {
        say: 'How does the network learn? It starts with random weights, so its first answers are poor. Then it repeats a simple loop, many thousands of times.',
        board: {
          title: 'The learning loop',
          lines: [
            '1. Show an example; the network answers',
            '2. Compare the answer with the right label: the error',
            '3. Nudge every weight a little to shrink that error',
            '4. Repeat over all the examples, many times',
          ],
        },
      },
      { say: 'No one tells the network what a "7" looks like. It tunes millions of dials until the answers come out right. The how is calculus (AI 301).' },
      {
        lab: {
          title: 'Watching layers light up',
          at: 2,
          intro: 'Come to the crystal lattice. Linh feeds it test pictures and we watch each layer light up. Then we try to catch it out.',
          steps: [
            {
              do: 'Feed it a handwritten 7',
              see: 'The lowest crystals light in short strokes and edges. The middle ones light for combinations, like a bend or a corner. The top crystals light, and one says 7.',
            },
            {
              do: 'Feed it a smudged, tilted 7',
              see: 'Fewer crystals light, and the top answer reads 7 with lower confidence, around 70%. Noisy input gives a less sure answer.',
            },
            {
              do: 'Feed it a photo of a shoe',
              ask: 'This network only knows digits 0 to 9. What does it answer?',
              replies: ['"I do not know"', 'A digit, probably with confidence', 'It refuses and shuts down'],
              right: 1,
              why: 'It was built to pick one of ten digits, so it picks one. Nothing in a plain classifier says "none of these". Confidence is not a measure of being right.',
            },
            {
              do: 'Ask Linh why this matters',
              see: 'Linh says: "It got this one wrong and sounded completely sure. That is why a person checks anything that matters."',
            },
          ],
          record: 'In your own words: why is a confident answer from a model not the same as a correct one?',
          after: 'Hold on to that. It is the single most useful thing to know about AI at work.',
        },
      },
      {
        say: 'Language models like the ones behind chat assistants are very large networks trained to do one thing: predict the next word in a text.',
        board: {
          title: 'How a chatbot writes',
          lines: [
            'Trained on a huge amount of text',
            'Task: given the words so far, predict the next one',
            'It then repeats, one piece at a time',
            'Fluent text is the goal; truth was never the goal',
          ],
        },
      },
      { say: 'Chat assistants are also tuned afterward with human feedback to be helpful. The core skill is still next-word prediction.' },
      { say: 'Predicting the next word well takes real knowledge, which is why they are so useful. It also explains the odd failure called hallucination.' },
      { say: 'A hallucination is fluent text that is false: an invented quote, a fake citation, a function that does not exist. It sounded likely.' },
      {
        check: {
          ask: 'A chat assistant gives you a book title and author for a topic. You cannot find the book anywhere. What is the likely explanation?',
          replies: ['The bookstores are out of date', 'It produced a likely-sounding title, not a checked fact', 'It is hiding the real title'],
          right: 1,
          why: 'It generates plausible text, and a plausible title is not a checked one. Verify names, numbers, quotes and sources that matter against a real source.',
        },
      },
      { say: 'Other limits, plainly: models absorb the bias in their data, and fail oddly on cases unlike their training. They have no real-world common sense.' },
      {
        note: {
          prompt: 'Write your own three-line rule for when you will trust an AI answer, and when you will check it.',
          example: 'Low stakes and easy to undo: use it. Facts, numbers or quotes: verify with a source. Health, money or legal: ask a professional.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the map of the field. AI 202 takes you inside machine learning to train real models, and measure them honestly.' },
    ],
    recap: [
      'A neuron multiplies each input by a weight, adds them and a bias, and decides. A network stacks layers of them.',
      'Training shows examples, measures the error and nudges the weights to shrink it, repeated many times.',
      'A language model is trained to predict the next word. Fluent is not the same as true, which is why it can hallucinate.',
      'Confidence is not correctness. Check anything that matters against a real source.',
    ],
    words: [
      { term: 'neuron', means: 'the basic unit of a network: weighted inputs added with a bias, then a decision' },
      { term: 'weight', means: 'a dial on an input that says how much it matters; learning adjusts the weights' },
      { term: 'bias', means: 'a number added to a neuron’s sum that shifts when it fires' },
      { term: 'neural network', means: 'layers of neurons where each layer feeds the next' },
      { term: 'hallucination', means: 'fluent output from a model that is false or invented' },
      { term: 'language model', means: 'a model trained to predict the next word in a text' },
    ],
    homework: {
      deed: 'Fact-check an AI assistant on ten things you already know',
      how: 'Ask a chat assistant ten questions whose answers you are sure of: your hometown’s population, a book you know, a rule from your major, a date. Mark each right or wrong, and note how sure it sounded. Then ask it for two sources on one topic and check that those sources really exist.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ai201-5',
    title: 'Search in Practice: Layers, Slips and Safe Guesses',
    minutes: 13,
    goals: [
      'Count a search’s layers by hand and avoid the common slips',
      'Write breadth-first search that returns the fewest roads',
      'Check whether a heuristic is safe to trust',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the ideas. This unit is practice: you run each skill yourself, on new material, until you are sure of it.',
        board: {
          title: 'AI 201 · Lesson 5: Search in practice',
          lines: [
            'Count the layers of a search by hand',
            'Know the slips people really make',
            'Write breadth-first search yourself',
            'Check a heuristic before you trust it',
          ],
        },
      },
      { say: 'In Lesson 2 you watched breadth-first search spread outward. Now we do one by hand, step by step, the way you would on paper.' },
      {
        say: 'Here is a worked case. Six towns and their roads. We start at A and want E. Watch how I write the layers down.',
        board: {
          title: 'A worked case',
          lines: [
            'Roads: A–B, A–C, B–D, C–D, D–E, C–F',
            'Start A, goal E',
            'Layer 0: A · Layer 1: B, C',
            'Layer 2: D, F · Layer 3: E',
            'E is in layer 3, so the fewest is 3 roads',
          ],
        },
      },
      { say: 'Notice that D can be reached from B and from C. I wrote it once. A town reached a second way is not counted again.' },
      { say: 'That is the first rule of keeping track: remember every town you have already reached, and never add one twice.' },
      { say: 'A good habit for checking yourself: once you find the goal, trace the route back to the start and count the roads. The count must match the layer.' },
      {
        say: 'Three slips happen again and again. Learn them now and you will catch them in your own work, and in other people’s.',
        board: {
          title: 'Three common slips',
          lines: [
            'Counting miles when the search counts roads',
            'Not remembering visited towns, so the search loops',
            'Starting the count at 1: the start is layer 0',
          ],
        },
      },
      { say: 'Without a memory of visited towns, a road from A to B and back to A sends the search around and around forever.' },
      {
        check: {
          ask: 'A map has roads A–B and B–C. The goal, D, is on a separate island with no road to A, B or C. Searching from A, what should a correct search report?',
          replies: ['The route A, B, C, D', 'A route of 0 roads', 'No route, once every reachable town has been checked'],
          right: 2,
          why: 'A search that has spread to every town it can reach, and never met D, can say there is no route. It must not guess or loop forever.',
        },
      },
      {
        solve: {
          title: 'Count the layers',
          prompt: 'Roads: S–A, S–B, A–C, B–C, B–D, C–E, D–E, E–G. Start at S and the goal is G. Write out the layers. How many roads are in the fewest-roads route?',
          answer: 4,
          unit: 'roads',
          hints: [
            'Layer 0 is S. Layer 1 holds the towns one road from S: A and B.',
            'Layer 2 is C and D. Layer 3 is E. Where does G first appear?',
          ],
          solution: 'Layer 0: S. Layer 1: A, B. Layer 2: C (from A or B) and D (from B). Layer 3: E (from C or D). Layer 4: G (from E). G first appears in layer 4, so 4 roads.',
          after: 'Four layers, four roads. If you got 5 you started the count at 1. The start is layer 0.',
        },
      },
      { say: 'Now you write it. A real program keeps two things: the current layer of towns, and the set of towns already seen.' },
      {
        code: {
          title: 'Write breadth-first search',
          kind: 'js',
          prompt: 'Write `fewestRoads(map, start, goal)`. `map` lists each town’s neighbors, like `{ A: ["B", "C"], B: ["A"], C: ["A"] }`. Return the fewest roads from `start` to `goal`, or `-1` if there is no route.\n\nGo layer by layer. Keep a `Set` of towns already seen so nothing is added twice.',
          starter: 'function fewestRoads(map, start, goal) {\n  // layer 0 is just the start\n  // spread outward one layer at a time\n  return null;\n}\n\nconst map = {\n  A: ["B", "C"], B: ["A", "E"], C: ["A", "D"],\n  D: ["C", "G"], E: ["B", "F"], F: ["E", "G"], G: ["D", "F"],\n};\nconsole.log(fewestRoads(map, "A", "G"));\n',
          tests: [
            { name: 'prints 3 for the A to G map', logs: [3] },
            { name: 'start is the goal: 0 roads', run: 'fewestRoads(map, "A", "A")', expect: 0 },
            { name: 'one road away', run: 'fewestRoads(map, "A", "B")', expect: 1 },
            { name: 'no route to a separate island', run: 'fewestRoads({ A: ["B"], B: ["A"], X: [] }, "A", "X")', expect: -1 },
            { name: 'a loop of roads does not trap the search', run: 'fewestRoads({ A: ["B"], B: ["A", "C"], C: ["B"] }, "A", "C")', expect: 2 },
            { name: 'finds the shorter of two routes', run: 'fewestRoads({ S: ["A", "B"], A: ["C"], B: ["D"], C: ["D"], D: ["G"], G: [] }, "S", "G")', expect: 3 },
            { name: 'a town with no listed roads is fine', run: 'fewestRoads({ A: [] }, "A", "B")', expect: -1 },
          ],
          hints: [
            'Start with `let layer = [start]`, `const seen = new Set([start])` and `let roads = 0`. Loop while the layer has towns in it.',
            'At the top of each pass, if the layer includes the goal, return roads. Otherwise build the next layer from each town’s unseen neighbors, add them to seen, and add 1 to roads.',
            'let next = []; for (const t of layer) for (const n of map[t] || []) if (!seen.has(n)) { seen.add(n); next.push(n); }  then layer = next; roads++;  after the loop return -1.',
          ],
          solution: 'function fewestRoads(map, start, goal) {\n  let layer = [start];\n  const seen = new Set([start]);\n  let roads = 0;\n  while (layer.length > 0) {\n    if (layer.includes(goal)) return roads;\n    const next = [];\n    for (const town of layer) {\n      for (const n of map[town] || []) {\n        if (!seen.has(n)) {\n          seen.add(n);\n          next.push(n);\n        }\n      }\n    }\n    layer = next;\n    roads++;\n  }\n  return -1;\n}\n\nconst map = {\n  A: ["B", "C"], B: ["A", "E"], C: ["A", "D"],\n  D: ["C", "G"], E: ["B", "F"], F: ["E", "G"], G: ["D", "F"],\n};\nconsole.log(fewestRoads(map, "A", "G"));\n',
          after: 'That is a working route finder. Real ones add distances and traffic, but the layers and the memory of seen towns are the heart of it.',
        },
      },
      { say: 'Next, the guess. A heuristic makes search faster by leaning toward the goal. But a guess can be wrong in two different ways.' },
      {
        say: 'If the guess is too low, the search wastes a little time. If the guess is too high, it can skip the best route. Only one of these is safe.',
        board: {
          title: 'Is the heuristic safe?',
          lines: [
            'h = the guess of miles left · true = the real miles left',
            'Safe: h is never more than true, at every town',
            'Too low only costs time',
            'Too high can hide the best route',
            'Straight-line distance is safe: no road beats a straight line',
          ],
        },
      },
      {
        solve: {
          title: 'Audit a heuristic',
          prompt: 'The real miles left by the best road from three towns are P: 10, Q: 7, R: 4. A heuristic guesses P: 9, Q: 8, R: 3. At how many of the three towns does it guess too high?',
          answer: 1,
          unit: 'town',
          hints: [
            'Compare the guess with the real miles at each town. Too high means the guess is bigger.',
            'P: 9 against 10. Q: 8 against 7. R: 3 against 4.',
          ],
          solution: 'P guesses 9, under the real 10: fine. Q guesses 8, over the real 7: too high. R guesses 3, under the real 4: fine. One town, Q, breaks the rule, so this heuristic is not safe.',
          after: 'One bad town is enough. A heuristic is only safe if it holds at every town.',
        },
      },
      {
        check: {
          ask: 'The straight-line distance from town A to town B is 5 miles, and the shortest road is 7 miles. Is 5 a safe guess for the miles left?',
          replies: ['No, it is too low, which wastes time and loses the guarantee', 'Yes, it is under the real 7, so it never overestimates', 'No, a guess must equal the real distance'],
          right: 1,
          why: 'Safe means never over the true cost. A guess below the real distance is allowed, and a straight line is always at most the length of any road.',
        },
      },
      {
        lab: {
          title: 'Racing two searches',
          at: 2,
          intro: 'Come to the crystal lattice. It will run two searches on one big map and light up every town each one has to look at.',
          steps: [
            {
              do: 'Run breadth-first search',
              see: 'Rings of crystals spread in every direction. Fourteen towns glow before the goal does. The route it finds is 6 roads.',
            },
            {
              do: 'Run the straight-line search',
              see: 'Only five towns glow, in a narrow strip toward the goal. It finds a 6-road route too, after far less looking.',
            },
            {
              do: 'Switch on a guess that is too high',
              see: 'The search dashes down one strip, finds a 9-road route and stops. The ring search had found a 6-road route.',
            },
            {
              do: 'Work out what went wrong',
              ask: 'Why did the search settle for 9 roads?',
              replies: [
                'The guess made a better route look farther away, so it was never tried',
                'Breadth-first search is always the wrong method',
                'The map had been changed in between',
              ],
              right: 0,
              why: 'A guess that is too high makes good towns look expensive, so the search skips them. A safe guess can only waste time, never lose the best route.',
            },
          ],
          record: 'In your own words: what must a heuristic promise before you can trust it?',
          after: 'Faster only counts if the answer is still right. Test the guess before you trust it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what must a heuristic promise so that a search using it still finds the shortest route?',
          look: ['never', 'overestimate', 'too high', 'real', 'true'],
          model: 'It must never overestimate the real cost left. A guess that is low only wastes some time, but a guess that is too high can make the best route look expensive so the search skips it. Straight-line distance is safe because no road is shorter than a straight line.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, learning again. You will test models the honest way, and learn how a good-looking score can be a trick.' },
    ],
    recap: [
      'Count search layers from 0 at the start, never add a town twice, and say "no route" only after every reachable town is checked.',
      'Keep a set of seen towns. Without it, a map with roads that loop makes a search go around forever.',
      'A heuristic is safe only if it never guesses higher than the real cost, at every town. Too low costs time; too high can lose the best route.',
      'Check your own work: count roads and miles separately, and test a search on a map with no route.',
    ],
    words: [
      { term: 'layer', means: 'all the towns the same number of roads from the start' },
      { term: 'seen set', means: 'the towns a search has already reached, so none is counted twice' },
      { term: 'unreachable', means: 'a goal with no road to it from the start, so a search must report no route' },
      { term: 'admissible heuristic', means: 'a guess of the cost left that is never higher than the real cost' },
      { term: 'overestimate', means: 'to guess more than the real cost, which can hide the best route' },
    ],
    homework: {
      deed: 'Map your own commute as roads and towns and find the fewest-stop route',
      how: '1. Write down eight places you go in a normal week (home, a stop, class, a cafe …). 2. Draw each as a dot and join the ones with a direct way between them; write the roads as pairs like "Home–Stop". 3. Pick a start and a goal and write out layer 0, layer 1, layer 2 … until the goal appears. 4. Open a maps app and compare: is the route with the fewest stops also the fastest one? Write two lines on why they can differ (roads, miles and minutes are three different counts). Keep the drawing.',
      link: 'https://en.wikipedia.org/wiki/Breadth-first_search',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ai201-6',
    title: 'Testing Honestly: Baselines, Leaks and Fair Splits',
    minutes: 13,
    goals: [
      'Score a model against a do-nothing baseline',
      'Spot a leak that makes a test score too good to be true',
      'Split data fairly, including data that comes in time order',
    ],
    steps: [
      {
        say: 'In Lesson 3 you held back a test set. Today we make that test honest. Most bad results in AI come from a bad test, not a bad model.',
        board: {
          title: 'AI 201 · Lesson 6: Testing honestly',
          lines: [
            'A score means little without something to compare it to',
            'Baseline: the score of a do-nothing guess',
            'Leak: the answer hiding in the inputs',
            'Fair split: test the way the model will be used',
          ],
        },
      },
      { say: 'Suppose someone tells you "our model is 95 percent accurate". Your first question should be: compared to what?' },
      { say: 'If 95 of every 100 cases have the same answer, a model that always says that answer is 95 percent accurate and knows nothing at all.' },
      {
        say: 'The baseline is the score you get by doing nothing clever: always guess the most common answer. Any model has to beat it to be worth building.',
        board: {
          title: 'The baseline',
          lines: [
            'Always guess the most common answer',
            'Test set: 40 not spam, 10 spam (50 messages)',
            'Baseline: 40 ÷ 50 = 80%',
            'A model must beat 80% to be worth anything',
            'Always report the model and the baseline together',
          ],
        },
      },
      {
        solve: {
          title: 'Beat the baseline',
          prompt: 'A test set has 50 messages: 40 are not spam, 10 are spam. Always guessing "not spam" scores 80%. Your model gets 44 of the 50 right. By how many percentage points does it beat the baseline?',
          answer: 8,
          unit: 'points',
          hints: [
            'First turn the model’s 44 out of 50 into a percent.',
            '44 ÷ 50 = 88%. Now subtract the baseline.',
          ],
          solution: '44 ÷ 50 = 0.88, so the model scores 88%. The baseline is 80%. 88 − 80 = 8 percentage points above doing nothing.',
          after: 'Eight points is real. Whether it is worth building is a question about the cost of the mistakes, and that is a person’s call.',
        },
      },
      { say: 'Next, the sneakiest problem: a leak. A leak is an input that gives away the answer, but that you would never have in real use.' },
      {
        say: 'Say you predict which customers will cancel, and one column is the date the account was closed. The model will look brilliant and be useless.',
        board: {
          title: 'A leak',
          lines: [
            'An input the model could not know when it must decide',
            'Example: "account closed date" when predicting cancelling',
            'The test score soars; real use fails',
            'Ask of every column: do I know this at decision time?',
          ],
        },
      },
      {
        check: {
          ask: 'A model predicts whether a loan will default. One input is "number of collection calls made". Why is that a leak?',
          replies: ['They happen only after a borrower falls behind, so you would not have them when deciding', 'Phone calls cannot be turned into numbers', 'It adds too many columns and slows the training'],
          right: 0,
          why: 'The collection calls come after the trouble starts. At decision time that column is empty, so a model trained on it learns a clue that is not there in real use.',
        },
      },
      { say: 'Leaks are easy to make by accident. Data often arrives in one big table, and it is tempting to use every column because more seems better.' },
      { say: 'Another leak is the same example on both sides of the split. The same customer, twice. Ten photos of one object taken in a row.' },
      { say: 'If a person’s ten photos land in both train and test, the model may only be recognizing the person. Split by person, not by row.' },
      {
        lab: {
          title: 'Tavita’s too-good model',
          at: 1,
          intro: 'Come to the training bench. Tavita has a model that predicts which customers will cancel. Its test score looks wonderful, and she does not trust it.',
          steps: [
            {
              do: 'Read the test score',
              see: 'The model scores 99% on the held-out customers. Tavita frowns: "For this problem, that is far too good."',
            },
            {
              do: 'List the input columns',
              see: 'The columns: plan, monthly bill, support calls, months as a customer, account closed date. The label is cancelled or stayed.',
            },
            {
              do: 'Find the column that does not belong',
              ask: 'Which column leaks the answer?',
              replies: ['Months as a customer', 'Account closed date', 'Support calls'],
              right: 1,
              why: 'A closed date exists only for customers who already left. A model that sees it just reads the answer. The other columns are known while the customer is still there.',
            },
            {
              do: 'Remove the column and retrain',
              see: 'The test score drops to 81%. The baseline, always guessing "stayed", is 74%. Tavita nods: "Now the number is believable."',
            },
          ],
          record: 'In your own words: why did the score fall when the column was removed, and why was that good news?',
          after: 'A score that drops after you remove a leak was never real. The 81% is the honest one.',
        },
      },
      { say: 'One more fair-split rule. When data comes in time order, a random shuffle lets the model train on the future and test on the past.' },
      {
        say: 'Real use is always forward in time: yesterday’s data, tomorrow’s question. So the test should look like that.',
        board: {
          title: 'Splitting by time',
          lines: [
            'Data runs January to December',
            'Train on January to September',
            'Test on October to December',
            'That is how the model is really used',
            'A random shuffle would test on the past',
          ],
        },
      },
      {
        check: {
          ask: 'Sales data runs from January 2022 to December 2024, and you want to predict next month’s sales. Which split is fairest?',
          replies: ['Random 20% of all months for testing', 'Test on 2022, train on 2023 and 2024', 'Train on 2022 and 2023, test on 2024'],
          right: 2,
          why: 'The model will always predict a later time from an earlier one. Train on the earlier years and test on the latest year, like real use.',
        },
      },
      {
        code: {
          title: 'Score against a baseline',
          kind: 'js',
          prompt: 'Write `accuracy(predicted, actual)`: the fraction of positions where the two lists agree, as a number from 0 to 1.\n\nThen write `baseline(labels)`: the fraction of labels that equal the most common label. Compare the two numbers to see if a model is worth anything.',
          starter: 'function accuracy(predicted, actual) {\n  // fraction of positions that agree\n  return 0;\n}\n\nfunction baseline(labels) {\n  // fraction equal to the most common label\n  return 0;\n}\n\nconst actual = ["ok", "ok", "spam", "ok"];\nconsole.log(accuracy(["ok", "spam", "spam", "ok"], actual));\nconsole.log(baseline(actual));\n',
          tests: [
            { name: 'prints 0.75 and 0.75', logs: [0.75, 0.75] },
            { name: 'all right is 1', run: 'accuracy(["a", "b"], ["a", "b"])', expect: 1 },
            { name: 'all wrong is 0', run: 'accuracy(["a", "a"], ["b", "b"])', expect: 0 },
            { name: 'half right', run: 'accuracy(["a", "b", "a", "b"], ["a", "a", "b", "b"])', expect: 0.5 },
            { name: 'baseline of a two-to-one split', run: 'baseline(["x", "x", "y", "x"])', expect: 0.75 },
            { name: 'baseline of an even split is a half', run: 'baseline(["a", "b"])', expect: 0.5 },
            { name: 'baseline when all labels are the same', run: 'baseline(["a", "a", "a"])', expect: 1 },
          ],
          hints: [
            'For accuracy, count the positions where predicted[i] equals actual[i], then divide by the length.',
            'For baseline, count how many times each label appears. Take the biggest count and divide by the number of labels.',
            'const counts = {}; for (const l of labels) counts[l] = (counts[l] || 0) + 1; return Math.max(...Object.values(counts)) / labels.length;',
          ],
          solution: 'function accuracy(predicted, actual) {\n  let right = 0;\n  for (let i = 0; i < actual.length; i++) {\n    if (predicted[i] === actual[i]) right++;\n  }\n  return right / actual.length;\n}\n\nfunction baseline(labels) {\n  const counts = {};\n  for (const l of labels) counts[l] = (counts[l] || 0) + 1;\n  return Math.max(...Object.values(counts)) / labels.length;\n}\n\nconst actual = ["ok", "ok", "spam", "ok"];\nconsole.log(accuracy(["ok", "spam", "spam", "ok"], actual));\nconsole.log(baseline(actual));\n',
          after: 'Two small functions, and now you can say whether a model beats doing nothing. Make it a habit to print both.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a 95% accurate model not automatically a good one?',
          look: ['baseline', 'common', 'compare', 'rare', 'leak'],
          model: 'Accuracy means little alone. If one answer is very common, always guessing it can score 95% too, so the model has to beat that baseline. The score could also come from a leak or from testing on data the model had already seen.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: reading the two curves of a training run, and noticing when a model has memorized instead of learned.' },
    ],
    recap: [
      'Always put a baseline beside the score: the result of always guessing the most common answer. A model must beat it.',
      'A leak is an input you would not have at decision time. A score that looks too good is a reason to hunt for one.',
      'Split by person or group, not by row, so the same example never lands on both sides.',
      'For data in time order, train on the earlier part and test on the later part, as real use does.',
    ],
    words: [
      { term: 'baseline', means: 'the score of a do-nothing guess, such as always the most common answer' },
      { term: 'leak', means: 'an input that gives away the answer but would not be known in real use' },
      { term: 'held-out set', means: 'examples kept out of training and used only to score the model' },
      { term: 'time split', means: 'training on earlier data and testing on later data' },
      { term: 'percentage point', means: 'a one-unit step on a percent scale: from 80% to 88% is 8 points' },
    ],
    homework: {
      deed: 'Find the baseline in your own data: label 30 of your emails and test a rule',
      how: '1. Open your own inbox and look at the last 30 messages (subject lines only; share nothing). 2. In a sheet or on paper, mark each one "needs a reply" or "does not". 3. Write one rule in a sentence (for example "reply if a person, not a company, wrote it"), shaping it while you look at only the first 20 messages. 4. Now apply the rule to the other 10, which you did not use to make it, and count how many it gets right. 5. Count the most common answer among those same 10: that share is your baseline. Write your score next to it. Did the rule beat doing nothing?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ai201-7',
    title: 'Reading the Curves: Memorizing and Mismatched Data',
    minutes: 13,
    goals: [
      'Tell a model that is too simple from one that memorized',
      'Choose the setting with the best held-out score',
      'Notice when training data does not match real use',
    ],
    steps: [
      {
        say: 'Tavita watches two curves all day. Today you learn to read them like she does, and to say what to do when they look wrong.',
        board: {
          title: 'AI 201 · Lesson 7: Reading the curves',
          lines: [
            'Two scores: on training data, on held-out data',
            'Both bad: too simple. Big gap: memorized',
            'Pick the setting with the best held-out score',
            'Check the data matches real use',
          ],
        },
      },
      { say: 'Many models have a setting that controls how complicated they can get: how many rules, how deep, how many neurons.' },
      { say: 'Finding the right setting is a big part of the job. It is done by trying several and comparing the scores, not by guessing.' },
      {
        say: 'Too little and the model cannot capture the pattern. Too much and it memorizes the examples. Read the two scores to tell which.',
        board: {
          title: 'Reading the scores (error, lower is better)',
          lines: [
            'Too simple: train 30%, held-out 31%',
            'About right: train 15%, held-out 17%',
            'Too complex: train 1%, held-out 19%',
            'Both high and close together: too simple',
            'Big gap between them: memorized',
          ],
        },
      },
      {
        check: {
          ask: 'A model has 40% error on its training data and 41% error on held-out data. What is the problem?',
          replies: ['It memorized the training data', 'It is too simple or lacks useful inputs', 'The held-out set leaked into training'],
          right: 1,
          why: 'Both errors are high and close together, so the model is not even fitting what it saw. That points to a model too simple for the pattern, or inputs that do not carry enough information.',
        },
      },
      { say: 'Now a choice you will make in real work. You try the same model at five settings and must pick one. Which score do you use?' },
      {
        solve: {
          title: 'Pick the setting',
          prompt: 'A model was tried at depths 1 to 5. Held-out error in percent: depth 1: 31, depth 2: 24, depth 3: 17, depth 4: 13, depth 5: 20. Training error: 30, 22, 15, 9, 3. Which depth would you choose?',
          answer: 4,
          unit: 'depth',
          hints: [
            'Choose by the held-out error, not the training error. Training error keeps falling, which tells you nothing here.',
            'The lowest held-out error in the list is 13.',
          ],
          solution: 'Held-out error is lowest, 13%, at depth 4. Training error falls all the way to 3%, but at depth 5 the held-out error climbs back to 20%: the model has begun to memorize.',
          after: 'The held-out curve picks the winner. If the choices are close, take the simpler one.',
        },
      },
      {
        lab: {
          title: 'Dialing the model’s size',
          at: 1,
          intro: 'Come to the training bench. The dial on the left sets how big the model is. Two curves, training and held-out, redraw each time we turn it.',
          steps: [
            {
              do: 'Turn the dial to small',
              see: 'Both curves sit high and close together, near 30% error. The model is too small to capture the pattern.',
            },
            {
              do: 'Turn the dial to medium',
              see: 'Both curves drop. Training sits at 15% and held-out at 17%. The gap is small and both are low.',
            },
            {
              do: 'Turn the dial to large',
              see: 'Training error falls to 1%. The held-out curve rises to 19%. The gap between the two curves is wide open.',
            },
            {
              do: 'Choose which model to ship',
              ask: 'Which setting would you ship?',
              replies: ['Small, because it is simplest', 'Medium, because it has the best held-out score', 'Large, because it has the lowest training error'],
              right: 1,
              why: 'Held-out error is the honest estimate for new cases, and medium has the lowest. Large looks best on training data only because it memorized it.',
            },
          ],
          record: 'In your own words: what does a wide gap between the two curves tell you?',
          after: 'Read both curves, choose by the held-out one. That habit alone prevents many failures.',
        },
      },
      {
        say: 'When a model has memorized, there are real fixes. None of them is "train even longer".',
        board: {
          title: 'If it memorized',
          lines: [
            'Get more examples, and more varied ones (best fix)',
            'Use a simpler model, or stop training sooner',
            'Remove noisy or leaking inputs',
            'Do not tune on the test set: keep it for the end',
          ],
        },
      },
      { say: 'AI 202 returns to choosing models carefully, with a second held-out set just for choosing. Today the habit is enough.' },
      { say: 'Whenever you choose among settings by looking at a score, you are using that data to decide. Keep one final set that you look at only once.' },
      {
        solve: {
          title: 'Size the gap',
          prompt: 'A model has 2% error on its training data and 18% error on held-out data. How many percentage points apart are the two?',
          answer: 16,
          unit: 'points',
          hints: [
            'Subtract the training error from the held-out error.',
            'The held-out error is 18 and the training error is 2.',
          ],
          solution: '18 − 2 = 16 percentage points. A gap that wide says the model learned the training examples far better than it can handle new ones.',
          after: 'Sixteen points is a memorizing model. Next, a different kind of trouble: data that does not match.',
        },
      },
      { say: 'A model can also pass its held-out test and still fail in real use. That happens when both sets come from somewhere different.' },
      { say: 'This is the quiet trouble in many real projects: the data that was easy to collect is not the data the model meets later.' },
      {
        say: 'Imagine a plant-disease app trained on photos of leaves taken in bright sun. A farmer uses it on a cloudy day.',
        board: {
          title: 'Data that does not match real use',
          lines: [
            'Trained on bright daylight photos',
            'Used on cloudy, dim, blurry photos',
            'Held-out photos from the same source look fine',
            'Real use is the test that counts',
            'Before launch, try a sample of real use',
          ],
        },
      },
      {
        check: {
          ask: 'A model scores well on held-out data, but it keeps failing for the first week it is used. Which cause should you check first?',
          replies: ['Real inputs look different from the training data', 'The test set was too large', 'The model has too many correct answers'],
          right: 0,
          why: 'If held-out data came from the same place as training data, it can hide a mismatch. Compare real inputs to training inputs: lighting, language, devices, who is using it.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you will ask every time you see a model’s score.',
          example: 'Compared to what baseline? Could any input be a leak? Does the test data look like the real use?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we open the network again: two layers by hand, and a checklist for catching an AI when it is wrong.' },
    ],
    recap: [
      'Both scores high and close together means too simple. A wide gap, with training far better than held-out, means memorized.',
      'Choose a model’s setting by the held-out score, never the training score. If two are close, take the simpler one.',
      'Fixes for memorizing: more and more varied examples, a simpler model, stopping sooner, removing noisy inputs.',
      'A good held-out score can still hide a mismatch. Compare training data to real inputs, and try real cases before launch.',
    ],
    words: [
      { term: 'underfitting', means: 'a model too simple to capture the pattern, so it is poor even on training data' },
      { term: 'generalize', means: 'to do well on new cases, not just on the examples it studied' },
      { term: 'gap', means: 'how far apart the training score and the held-out score are' },
      { term: 'data mismatch', means: 'training data that looks different from the data met in real use' },
    ],
    homework: {
      deed: 'Train a camera model twice and measure how a changed setting hurts it',
      how: '1. Open Teachable Machine (an image project) on your own computer. 2. Make two classes, such as a pen and a mug, with 20 photos each, all taken at your desk in the same light. 3. Train it. Test with 10 new photos at your desk and write down how many it gets right. 4. Now test with 10 photos in a different room or in dim light. Write down how many it gets right. 5. Write two lines: how big is the drop, and which fix from today would you try first?',
      link: 'https://teachablemachine.withgoogle.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ai201-8',
    title: 'Layers by Hand and Checking What an AI Tells You',
    minutes: 14,
    goals: [
      'Compute a small two-layer network by hand and in code',
      'Explain why a hidden layer can do what one neuron cannot',
      'Check an AI answer claim by claim before using it',
    ],
    steps: [
      {
        say: 'In Unit 1 you built one neuron. Today we wire a few together, then turn to a skill you will use every week: checking an AI’s answer.',
        board: {
          title: 'AI 201 · Lesson 8: Layers and checking',
          lines: [
            'One neuron makes one straight cut',
            'A hidden layer lets neurons combine their cuts',
            'Then: a checklist for any AI answer',
          ],
        },
      },
      { say: 'Here is a task that one neuron cannot do: "output 1 only when exactly one of two inputs is 1". It is called exclusive-or, or XOR.' },
      { say: 'Inputs (0,0) give 0. Inputs (1,0) and (0,1) give 1. Inputs (1,1) give 0 again. No single straight cut separates those four cases.' },
      { say: 'Picture the four cases as corners of a square. The two 1s sit on opposite corners. A straight line cannot put them together on one side.' },
      {
        say: 'Two layers do it. Hidden neuron A fires if either input is 1. Hidden neuron B fires only if both are. The output takes A and not B.',
        board: {
          title: 'A two-layer network for XOR',
          lines: [
            'A: weights (1, 1), bias −0.5 → fires if either input is 1',
            'B: weights (1, 1), bias −1.5 → fires if both are 1',
            'Output: weights (1, −1), bias −0.5, from A and B',
            'Rule everywhere: fire 1 if the sum is above 0, else 0',
          ],
        },
      },
      { say: 'Try inputs (1,0). A: 1 + 0 − 0.5 = 0.5, so it fires: 1. B: 1 + 0 − 1.5 = −0.5, so it stays quiet: 0. Output: 1 − 0 − 0.5 = 0.5, so 1. Correct.' },
      {
        solve: {
          title: 'Run the network on (1, 1)',
          prompt: 'Use the XOR network from the board. Inputs are (1, 1). The two hidden neurons fire or stay quiet; then the output neuron adds its weighted inputs and bias. What is the output neuron’s sum, before the fire-or-not decision?',
          answer: -0.5,
          accept: ['−0.5', 'negative 0.5'],
          hints: [
            'First get A and B. A: 1 + 1 − 0.5 = 1.5, above 0. B: 1 + 1 − 1.5 = 0.5, above 0.',
            'Both fire, so the output neuron sees inputs (1, 1) with weights (1, −1) and bias −0.5.',
          ],
          solution: 'A sum is 1.5, so A fires (1). B sum is 0.5, so B fires (1). Output sum = 1 × 1 + (−1) × 1 − 0.5 = −0.5. That is below 0, so the output is 0, the right answer for XOR (1, 1).',
          after: 'Exactly right: both inputs on gives 0. The hidden layer is what made that possible.',
        },
      },
      {
        check: {
          ask: 'Why can no single neuron compute XOR (1 only when exactly one input is 1)?',
          replies: ['It makes one straight cut, and these four cases cannot be split by one line', 'Its weights must always be positive', 'It can only take one input at a time'],
          right: 0,
          why: 'One neuron separates cases with a single straight cut. XOR needs two cuts combined, which is the job of a hidden layer.',
        },
      },
      {
        say: 'Now you code the layer. A layer is just a list of neurons that all see the same inputs. Its outputs become the next layer’s inputs.',
        board: {
          title: 'Layers in code',
          lines: [
            'layer(inputs, neurons): one fire result per neuron',
            'hidden results = layer(inputs, hidden)',
            'answer = fire(hidden results, output weights, output bias)',
            'Training would change only the weights and biases',
          ],
        },
      },
      {
        code: {
          title: 'Build the XOR network',
          kind: 'js',
          prompt: '`fire` is written for you. Write `layer(inputs, neurons)`: `neurons` is a list of `{ weights, bias }`, and the function returns a list with each neuron’s fire result (0 or 1).\n\nThen write `network(inputs)`: run `layer` with the `hidden` neurons, then `fire` the `output` neuron on the hidden results. It should compute XOR.',
          starter: 'function fire(inputs, weights, bias) {\n  let sum = bias;\n  for (let i = 0; i < inputs.length; i++) sum += inputs[i] * weights[i];\n  return sum > 0 ? 1 : 0;\n}\n\nconst hidden = [\n  { weights: [1, 1], bias: -0.5 },\n  { weights: [1, 1], bias: -1.5 },\n];\nconst output = { weights: [1, -1], bias: -0.5 };\n\nfunction layer(inputs, neurons) {\n  // one fire result per neuron\n  return [];\n}\n\nfunction network(inputs) {\n  // hidden layer, then the output neuron\n  return 0;\n}\n\nconsole.log(network([0, 0]));\nconsole.log(network([1, 0]));\nconsole.log(network([0, 1]));\nconsole.log(network([1, 1]));\n',
          tests: [
            { name: 'prints XOR: 0, 1, 1, 0', logs: [0, 1, 1, 0] },
            { name: 'the hidden layer on (1, 0)', run: 'layer([1, 0], hidden)', expect: [1, 0] },
            { name: 'the hidden layer on (1, 1)', run: 'layer([1, 1], hidden)', expect: [1, 1] },
            { name: 'the hidden layer on (0, 0)', run: 'layer([0, 0], hidden)', expect: [0, 0] },
            { name: 'a layer of no neurons gives nothing', run: 'layer([1, 1], [])', expect: [] },
            { name: 'a layer of one neuron', run: 'layer([2, 3], [{ weights: [1, -1], bias: 0 }])', expect: [0] },
            { name: 'network on (0, 1)', run: 'network([0, 1])', expect: 1 },
            { name: 'network on (1, 1)', run: 'network([1, 1])', expect: 0 },
          ],
          hints: [
            'layer can map over the neurons: for each one, call fire(inputs, n.weights, n.bias).',
            'For network, first get the hidden results with layer(inputs, hidden). Those become the inputs of the output neuron.',
            'function layer(inputs, neurons) { return neurons.map((n) => fire(inputs, n.weights, n.bias)); }  and network: const h = layer(inputs, hidden); return fire(h, output.weights, output.bias);',
          ],
          solution: 'function fire(inputs, weights, bias) {\n  let sum = bias;\n  for (let i = 0; i < inputs.length; i++) sum += inputs[i] * weights[i];\n  return sum > 0 ? 1 : 0;\n}\n\nconst hidden = [\n  { weights: [1, 1], bias: -0.5 },\n  { weights: [1, 1], bias: -1.5 },\n];\nconst output = { weights: [1, -1], bias: -0.5 };\n\nfunction layer(inputs, neurons) {\n  return neurons.map((n) => fire(inputs, n.weights, n.bias));\n}\n\nfunction network(inputs) {\n  const h = layer(inputs, hidden);\n  return fire(h, output.weights, output.bias);\n}\n\nconsole.log(network([0, 0]));\nconsole.log(network([1, 0]));\nconsole.log(network([0, 1]));\nconsole.log(network([1, 1]));\n',
          after: 'A real network is this, only wider and deeper, with weights found by training instead of chosen by hand.',
        },
      },
      { say: 'Now the second half. A model can write a smooth, confident paragraph and still be wrong in it. You must check before you use it.' },
      { say: 'In a trained network nobody picks those numbers. Training searches for weights that make the answers right, which is why we call it learning.' },
      { say: 'People who use AI well at work are not the ones who trust it most or least. They are the ones who know what to check and how fast to do it.' },
      {
        say: 'Do not judge a whole answer as one lump. Break it into claims, check each one, and see how the pieces fit together.',
        board: {
          title: 'Checking an AI answer',
          lines: [
            '1. List the claims: names, dates, numbers, quotes',
            '2. Pick the ones that matter and check them in a source',
            '3. Do the claims agree with each other?',
            '4. A source it names only counts if you open it',
            '5. The higher the stakes, the more you check',
          ],
        },
      },
      {
        lab: {
          title: 'Checking an answer with Linh',
          at: 2,
          intro: 'Come to the crystal lattice. Linh has an assistant’s answer on screen, and a reference book open. We check it claim by claim.',
          steps: [
            {
              do: 'Read the answer',
              see: 'It reads: "The Eiffel Tower was finished in 1889 and stands about 330 meters tall with its antennas. It was built for the 1900 Paris fair."',
            },
            {
              do: 'List the claims',
              see: 'Linh writes three: finished in 1889; about 330 meters with antennas; built for the 1900 Paris fair. She notes that 1889 and 1900 do not agree with each other.',
            },
            {
              do: 'Check each in the reference book',
              see: 'The book confirms 1889 and about 330 meters. It says the tower was built for the 1889 World’s Fair, not 1900.',
            },
            {
              do: 'Decide what to do with the answer',
              ask: 'What is the right way to use this answer?',
              replies: [
                'Use the two checked claims, correct the fair, and say where you checked',
                'Throw it all away, since one claim was wrong',
                'Use it as it is, since two of three were right',
              ],
              right: 0,
              why: 'One bad claim does not make the rest false, and two right ones do not make the third right. Keep what you verified, fix what you found, and keep a note of the source.',
            },
          ],
          record: 'In your own words: how did Linh know to doubt the third claim before even opening the book?',
          after: 'The claims disagreed with each other. That is often the cheapest clue, and you can spot it before you look anything up.',
        },
      },
      {
        check: {
          ask: 'An assistant gives a statistic with an exact percentage and says "according to a recent study" with no name. What should you do first?',
          replies: ['Trust it, since the number is so exact', 'Search for the study yourself and read what it says', 'Ask the assistant to repeat the number'],
          right: 1,
          why: 'An exact number sounds sure, but it can be invented. A study counts only once you have found and read it. The assistant repeating itself proves nothing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a hidden layer solve a problem that one neuron cannot?',
          look: ['straight', 'line', 'cut', 'combine', 'layer'],
          model: 'One neuron makes a single straight cut through the cases. Some problems, like XOR, need more than one cut. A hidden layer lets several neurons each make a cut, and the next neuron combines them, so the network can separate patterns one line cannot.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 3 takes all of this to work. You will meet real cases: a manager’s question, a messy spreadsheet and a vendor’s claim.' },
    ],
    recap: [
      'One neuron makes a single straight cut. XOR needs a hidden layer: neurons that each cut, and a neuron that combines their answers.',
      'A layer is a list of neurons that see the same inputs. Its outputs become the next layer’s inputs.',
      'Check an AI answer claim by claim: list them, verify the ones that matter in a source, and see whether they agree with each other.',
      'A source an AI names counts only after you have opened it yourself. Check more when the stakes are higher.',
    ],
    words: [
      { term: 'hidden layer', means: 'neurons between the inputs and the output, whose answers feed the next layer' },
      { term: 'XOR', means: 'exclusive-or: true when exactly one of two inputs is true, which one neuron cannot compute' },
      { term: 'claim', means: 'one checkable statement in an answer: a name, a number, a date or a quote' },
      { term: 'verify', means: 'to check a claim against a source you trust and have opened yourself' },
    ],
    homework: {
      deed: 'Fact-check one AI paragraph claim by claim and mark it up',
      how: '1. Ask a chat assistant to explain one topic from your own classes in about six sentences. 2. Copy the answer into a document and underline every checkable claim: names, dates, numbers, definitions. 3. Check each underlined claim in your textbook or a trusted reference. Mark it right, wrong or "could not check". 4. Note whether any two claims disagreed with each other. 5. Write one sentence on whether you would use this answer, and for what. Keep the marked-up page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ai201-9',
    title: 'A Manager Asks: Do We Need AI for This?',
    minutes: 14,
    goals: [
      'Ask the questions that decide whether a task suits AI at all',
      'Read a small pilot against a rules baseline and weigh the risk',
      'Write a short recommendation a manager can act on',
    ],
    steps: [
      {
        say: 'Unit 3 is about work. Each lesson is one real case, the kind people are paid to handle. Today a manager brings you a request.',
        board: {
          title: 'AI 201 · Lesson 9: Do we need AI for this?',
          lines: [
            'A manager asks: can AI do this task?',
            'Ask about the task before you pick a tool',
            'Pilot on real cases and compare with a baseline',
            'Report: the answer first, then the evidence',
          ],
        },
      },
      { say: 'The case: Priya runs customer support for a small online shop. About 300 emails a day land in one inbox, and a person sorts each by hand.' },
      {
        say: 'Each email goes to billing, shipping or returns. It takes about twenty seconds an email. Priya asks you: "Can we have AI do the sorting?"',
        board: {
          title: 'The request',
          lines: [
            'Task: sort 300 emails a day into 3 teams',
            'Today: by hand, about 20 seconds an email',
            'Priya’s question: can AI do this?',
            'Your job: answer with evidence, not hype',
          ],
        },
      },
      { say: 'Your first reply is questions, not a tool. A good answer depends on how often the task happens and what goes wrong when it fails.' },
      { say: 'A billing email sorted to shipping costs a day. An assistant that writes back to customers is a different risk: a wrong promise reaches a customer.' },
      {
        say: 'These are the questions to ask before anything is built or bought. Most of the answer is in them.',
        board: {
          title: 'Questions to ask first',
          lines: [
            'How many cases, and how often?',
            'What does a mistake cost, and who sees it?',
            'What does the work take today?',
            'What score would be good enough?',
            'Would a few plain rules already do most of it?',
          ],
        },
      },
      { say: 'Start with the simplest thing. A rule list is your baseline from Lesson 6: if the subject says "refund", send it to returns.' },
      {
        check: {
          ask: 'Priya wants to start with a fancy AI tool. What should you suggest trying first?',
          replies: ['A plain rule list, as the baseline any AI tool must beat', 'Nothing, since AI can never sort email', 'Training a large model, because bigger is safer'],
          right: 0,
          why: 'Rules are cheap, readable and fast to try. Their score is the baseline. If a more complex tool does not clearly beat it, it is not worth the cost and the new risks.',
        },
      },
      { say: 'Then you pilot. Take 100 real emails, have a person mark the right team for each, and run each method on them.' },
      {
        say: 'Keep the pilot in a spreadsheet, Google Sheets or Excel. One row an email, so anyone can check your counting.',
        board: {
          title: 'The pilot sheet',
          lines: [
            'Column A: subject · Column B: the right team (a person decides)',
            'Column C: what the method said · Column D: right or wrong',
            'Column E: what that mistake would have cost',
            'Count column D: that is the accuracy',
            'Put the baseline beside it',
          ],
        },
      },
      {
        lab: {
          title: 'Three ways to sort 100 emails',
          at: 0,
          intro: 'Come to the demonstration table. Three methods have sorted the same 100 emails, and Priya’s sheet shows how each did.',
          steps: [
            {
              do: 'Open the rule list’s results',
              see: 'The rules sort 71 of 100 right and send 29 to a person. None ever sent an email to the wrong team on its own.',
            },
            {
              do: 'Open the trained sorter’s results',
              see: 'A model trained on 400 past emails sorts 88 of 100 right. Of its 12 mistakes, 4 went quietly to the wrong team.',
            },
            {
              do: 'Open the chat assistant’s results',
              see: 'A prompted assistant sorts 91 of 100 right. On 5 emails it also wrote a draft reply that promised a refund nobody had approved.',
            },
            {
              do: 'Weigh the risks for Priya',
              ask: 'Which finding should worry Priya most?',
              replies: [
                'The assistant’s unapproved refund promises, because a mistake reached customers',
                'The rule list’s 71, because it is the lowest score',
                'The sorter’s 12 mistakes, because 12 is more than 5',
              ],
              right: 0,
              why: 'A misrouted email is caught inside the team. A promise sent to a customer is seen outside it and is hard to take back. The kind of mistake matters, not only how many.',
            },
          ],
          record: 'In your own words: why does the 91% method not win just because its score is highest?',
          after: 'A recommendation weighs score, kind of mistake and cost together. The highest number alone is never the whole answer.',
        },
      },
      {
        solve: {
          title: 'What the sorter saves',
          prompt: 'By hand, 300 emails at 20 seconds each take 100 minutes a day. With the trained sorter (88% right), suppose a person fixes the 12% it gets wrong, at 1 minute each. How many minutes a day does the sorter save?',
          answer: 64,
          unit: 'minutes',
          hints: [
            '12% of 300 emails is how many mistakes to fix? Each takes 1 minute.',
            '12% of 300 = 36 mistakes, so 36 minutes of fixing. Subtract from 100.',
          ],
          solution: '12% of 300 = 36 mistakes. At 1 minute each that is 36 minutes of fixing. By hand the work is 100 minutes. 100 − 36 = 64 minutes saved a day.',
          after: 'About an hour a day. Now Priya can weigh that against the cost of the tool and the 4 quiet mistakes.',
        },
      },
      { say: 'Managers read many things a day. A good recommendation is short, and it puts the answer first so nobody has to hunt for it.' },
      {
        say: 'Use the same four parts every time. You can write it in five minutes, and a reader can act on it in one.',
        board: {
          title: 'The recommendation email',
          lines: [
            '1. The answer, in one line',
            '2. The evidence: the pilot, with the baseline beside it',
            '3. The main risk and how to guard against it',
            '4. The next step, with a date or a number',
          ],
        },
      },
      {
        code: {
          title: 'Write to Priya',
          kind: 'write',
          prompt: 'Write your recommendation email to Priya in about 70 to 150 words. Give your answer first. Use the pilot numbers (the trained sorter got 88 of 100 right; the rule list got 71). Name one risk, and end with a next step.',
          starter: 'Hi Priya,\n\nMy answer: \n\nEvidence: \n\nRisk: \n\nNext step: \n',
          tests: [
            { name: 'between 70 and 150 words', words: [70, 150] },
            { name: 'uses the sorter’s 88', uses: '\\b88\\b' },
            { name: 'uses the baseline’s 71', uses: '\\b71\\b' },
            { name: 'names a risk or mistake', uses: 'risk|mistake' },
            { name: 'ends with a next step', uses: 'next step', flags: 'i' },
            { name: 'at least two paragraphs', paragraphs: [2, 6] },
          ],
          hints: [
            'Lead with the answer: should Priya pilot the trained sorter, and with what safeguard?',
            'Put 88 beside the rules’ 71 as the evidence, name one risk (like the 4 quiet mistakes), then say what happens next and by when.',
          ],
          solution: 'Hi Priya,\n\nMy recommendation: pilot the trained sorter for two weeks, with a person checking its work, and do not let any tool write to customers yet.\n\nIn our test of 100 emails the sorter got 88 right. The plain rules got 71, and a chat assistant got 91 but promised refunds nobody had approved. The sorter would save about an hour a day.\n\nThe main risk is that 4 of its 12 mistakes went to the wrong team without any warning. We can guard against that by spot-checking a sample each day.\n\nNext step: I will run it on 300 live emails next week and bring you the numbers on Friday.',
          review: 'Look for: the answer first, the pilot numbers beside the baseline, a risk that is specific, and a concrete next step that a manager could approve.',
          after: 'That is a recommendation a manager can act on: answer, evidence, risk and next step, in under a minute of reading.',
        },
      },
      {
        check: {
          ask: 'Which opening line for your email to Priya works best?',
          replies: ['"I have been looking into AI for a while and there are several things to consider."', '"Short answer: pilot the sorter for two weeks with a person checking it."', '"As you know, AI has changed customer support."'],
          right: 1,
          why: 'A manager should learn your answer in the first line. Background can follow for anyone who wants it, but it should never stand between the reader and your recommendation.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask first if a manager said, "Can AI do this task for us?"',
          example: 'How many cases a week? What does a mistake cost, and who sees it? Would simple rules already do most of it?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time the case is a messy spreadsheet. The model gets the praise, but the cleaning of the data is where most of the real work goes.' },
    ],
    recap: [
      'Before choosing a tool, ask how many cases there are, what a mistake costs and who sees it, and whether plain rules would do most of it.',
      'A rule list is the baseline. Run a pilot of about 100 real cases in a spreadsheet and put every method’s score beside it.',
      'Weigh the kind of mistake, not just the score. A wrong promise to a customer costs more than a misrouted email.',
      'Write the recommendation with the answer first, then the evidence, the main risk and a next step.',
    ],
    words: [
      { term: 'pilot', means: 'a small, real trial on a sample of the work, run before a full launch' },
      { term: 'baseline', means: 'the result of the simplest method, which anything more complex has to beat' },
      { term: 'cost of a mistake', means: 'what going wrong really costs, and who sees it' },
      { term: 'recommendation', means: 'a short report that gives the answer first, then the evidence, the risk and a next step' },
    ],
    homework: {
      deed: 'Write a one-page "should we use AI?" note for a task you really do',
      how: '1. Pick a repetitive task from your own life, a club or a job (sorting email, summarizing notes, scheduling, filing). 2. Write down how many times it happens a week, how long each takes, and what a mistake would cost and who would see it. 3. Write the simplest rule list that might handle part of it, and the share of cases you think it would cover. 4. List the three questions a pilot would answer, and the score that would be good enough. 5. Write a four-line recommendation: answer first, evidence, risk, next step. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ai201-10',
    title: 'Preparing Data: Cleaning and Labeling a Spreadsheet',
    minutes: 14,
    goals: [
      'Clean a real-looking table: duplicates, blanks, mixed spellings and units',
      'Protect people’s information by keeping only what the model needs',
      'Document what you did so the next person can trust the data',
    ],
    steps: [
      {
        say: 'Tavita told you at the start: she spends more time on the data than on the model. Today you do the same job she does.',
        board: {
          title: 'AI 201 · Lesson 10: Preparing data',
          lines: [
            'Keep the original file safe; work on a copy',
            'Clean: duplicates, blanks, mixed spellings and units',
            'Protect: keep only what the model needs',
            'Document: tell the next person what you did',
          ],
        },
      },
      { say: 'The case: Marcus is an analyst at a gym chain. His boss wants "an AI" that predicts which members will cancel in the next 60 days.' },
      {
        say: 'Marcus gets one spreadsheet of 2,000 members. He knows the first week of the project will be this sheet, not a model.',
        board: {
          title: 'The member sheet',
          lines: [
            'Columns: member_id, name, phone, joined,',
            'visits_last_30 (before the 60 days), weight, cancelled',
            'Rows: 2,000 members',
            'Label: cancelled (yes or no)',
            'Goal: predict cancelled from the other columns',
          ],
        },
      },
      { say: 'Rule one of data work: never edit the only copy. Save the original untouched, and do your cleaning in a copy with a clear name.' },
      { say: 'Then look before you touch anything. Sort, filter and count. You are looking for blanks, repeats and values that do not make sense.' },
      {
        say: 'You need only a few spreadsheet tools, in Google Sheets or Excel. Learn these five and you can clean most tables.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'Sort and filter: bring blanks and odd values to the top',
            'Remove duplicates: found in the Data menu',
            '=COUNTIF(E:E,"yes") counts how many cells say yes',
            'Find and replace: turn "Y" and "YES" into "yes"',
            'Pivot table: counts by group',
          ],
        },
      },
      {
        lab: {
          title: 'Marcus’s messy sheet',
          at: 1,
          intro: 'Come to the training bench. Tavita has Marcus’s member sheet open, and she walks through what she finds before any model touches it.',
          steps: [
            {
              do: 'Sort by member_id',
              see: 'Row 41 and row 913 have the same member_id and the same data. They are one member entered twice. In all, 140 rows are repeats.',
            },
            {
              do: 'Count the cancelled column',
              see: 'It holds Y, yes, YES, N, no, and 60 blank cells. One answer is spelled five ways, and 60 members have no label at all.',
            },
            {
              do: 'Check the weight column',
              ask: 'Weights read 82 for one member and 181 for a similar one. What is the right fix?',
              replies: [
                'Convert every value to one unit and note which one in the data notes',
                'Delete the weight column so nobody has to explain it',
                'Average the two numbers into one',
              ],
              right: 0,
              why: 'The 82 is likely kilograms and the 181 pounds. Choose one unit, convert every value, and write down what you did. Deleting or averaging would hide or damage real information.',
            },
            {
              do: 'Decide what to do about the 60 blank labels',
              see: 'Tavita says: "A row with no answer teaches the model nothing. We set those rows aside and say so in the notes. We never guess a label."',
            },
          ],
          record: 'In your own words: why is a row with no label no use for training?',
          after: 'Repeats, mixed spellings, mixed units and blanks. Every real sheet has some. You find them first and you write them down.',
        },
      },
      {
        check: {
          ask: 'Member M17 appears twice in the sheet, with the same data in both rows. If both rows stay, what is the most likely harm?',
          replies: ['Nothing; a model ignores repeats', 'M17 counts double, and may land in both train and test, inflating the score', 'The sheet will not open'],
          right: 1,
          why: 'A repeat gives one member extra weight and can put the same example on both sides of the split, which is the leak from Lesson 6. Remove repeats before you split.',
        },
      },
      { say: 'Blank values need a plan. You can drop the row, fill in a typical value, or mark it unknown. Never fill blanks silently.' },
      { say: 'Dates are another trap. The date 3/4 is March 4 in the U.S. and April 3 in many other places. State the format you assumed.' },
      {
        code: {
          title: 'Tidy a table in code',
          kind: 'js',
          prompt: 'Write `tidy(rows)`. Each row is `{ id, cancelled }`. Return a clean list where:\n\n- a row with no `id` is dropped\n- `cancelled` is trimmed and turned into `"yes"` (for y or yes, any case) or `"no"` (for n or no); any other value drops the row\n- if an `id` appears twice, only the first row is kept',
          starter: 'function tidy(rows) {\n  // drop, normalize, de-duplicate\n  return [];\n}\n\nconst sample = [\n  { id: "M1", cancelled: "Y" },\n  { id: "M1", cancelled: "yes" },\n  { id: "M2", cancelled: " no " },\n  { id: "M3", cancelled: "" },\n  { id: "", cancelled: "N" },\n];\nconsole.log(tidy(sample).length);\nconsole.log(tidy(sample).map((r) => r.cancelled).join(","));\n',
          tests: [
            { name: 'prints 2 and yes,no', logs: [2, 'yes,no'] },
            { name: 'YES in capitals becomes yes', run: 'tidy([{ id: "A", cancelled: "YES" }])', expect: [{ id: 'A', cancelled: 'yes' }] },
            { name: 'n becomes no', run: 'tidy([{ id: "A", cancelled: "n" }])', expect: [{ id: 'A', cancelled: 'no' }] },
            { name: 'a blank label drops the row', run: 'tidy([{ id: "A", cancelled: "  " }]).length', expect: 0 },
            { name: 'an unknown label drops the row', run: 'tidy([{ id: "A", cancelled: "maybe" }]).length', expect: 0 },
            { name: 'a missing id drops the row', run: 'tidy([{ cancelled: "yes" }]).length', expect: 0 },
            { name: 'the first of two repeats is kept', run: 'tidy([{ id: "A", cancelled: "no" }, { id: "A", cancelled: "yes" }])', expect: [{ id: 'A', cancelled: 'no' }] },
            { name: 'an empty table stays empty', run: 'tidy([])', expect: [] },
          ],
          hints: [
            'Loop over the rows. Keep a Set of ids already seen. Skip a row with no id or one already in the set.',
            'Clean the label with row.cancelled.trim().toLowerCase(), then map "y" and "yes" to "yes", "n" and "no" to "no", and skip anything else.',
            'const label = String(row.cancelled).trim().toLowerCase(); const clean = ["y","yes"].includes(label) ? "yes" : ["n","no"].includes(label) ? "no" : null;',
          ],
          solution: 'function tidy(rows) {\n  const seen = new Set();\n  const out = [];\n  for (const row of rows) {\n    if (!row.id || seen.has(row.id)) continue;\n    const label = String(row.cancelled).trim().toLowerCase();\n    const clean = ["y", "yes"].includes(label) ? "yes" : ["n", "no"].includes(label) ? "no" : null;\n    if (clean === null) continue;\n    seen.add(row.id);\n    out.push({ id: row.id, cancelled: clean });\n  }\n  return out;\n}\n\nconst sample = [\n  { id: "M1", cancelled: "Y" },\n  { id: "M1", cancelled: "yes" },\n  { id: "M2", cancelled: " no " },\n  { id: "M3", cancelled: "" },\n  { id: "", cancelled: "N" },\n];\nconsole.log(tidy(sample).length);\nconsole.log(tidy(sample).map((r) => r.cancelled).join(","));\n',
          after: 'That is the same cleaning the spreadsheet tools do. In code it can be re-run on next month’s file in a second.',
        },
      },
      {
        solve: {
          title: 'How big is the test set?',
          prompt: 'Marcus’s sheet has 2,000 rows. 140 are repeats and 60 more have no label, and both groups are set aside. He keeps 20% of what is left as the test set. How many rows are in the test set?',
          answer: 360,
          unit: 'rows',
          hints: [
            'First count the rows left after removing the 140 repeats and the 60 with no label.',
            '2,000 − 140 − 60 = 1,800. Now take 20% of that.',
          ],
          solution: '2,000 − 140 − 60 = 1,800 clean rows. 20% of 1,800 is 360. So the test set holds 360 rows and 1,440 are left to train on.',
          after: 'Write those counts down. "Started with 2,000, kept 1,800" is what lets someone else trust your table.',
        },
      },
      {
        say: 'Now the people in the sheet. They are real members who gave their details to a gym, not to a prediction project.',
        board: {
          title: 'Protect the people',
          lines: [
            'Keep only the columns the model needs',
            'Drop names, emails and phone numbers; keep an ID instead',
            'Use data for what people agreed to; ask if unsure',
            'Share the cleaned copy, not the original',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus builds a cancellation model. Which column should he drop before sharing the cleaned sheet with another team?',
          replies: ['visits_last_30, since it is a number', 'The member’s name and phone number, which the model does not need', 'The cancelled label'],
          right: 1,
          why: 'Names and phone numbers identify people and add nothing to the prediction, so keep an ID instead. The label is the answer the model learns, and the visits column is a real signal.',
        },
      },
      { say: 'The rules about personal data differ by place and by type; health and children’s data often have special rules. Ask your privacy or legal team.' },
      {
        say: 'Last, the handoff. A cleaned table with no notes is a trap for the next person. Write the notes while it is fresh.',
        board: {
          title: 'The data notes',
          lines: [
            'Where the data came from and what each column means',
            'Rows at the start and rows kept, and why the rest went',
            'Every fix: spellings merged, units converted',
            'What was left out, such as names',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the data notes for Marcus’s sheet as you would hand them to a teammate: rows, what you removed, what you fixed.',
          example: 'Started with 2,000 rows. Removed 140 repeats and 60 rows with no cancelled label. Merged Y/yes/YES into yes. Converted weights to kilograms. Names dropped.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, you meet a vendor with a big claim about its AI tool, and you learn how to test it yourself.' },
    ],
    recap: [
      'Never edit the only copy. Look first, then clean: repeats, blank labels, mixed spellings and mixed units.',
      'A row with no label cannot be used for training. Set it aside and say so; never guess a label.',
      'Keep only the columns the model needs, drop names and contact details, and use the data only as people agreed.',
      'Write data notes: rows in and rows kept, every fix, and what was left out.',
    ],
    words: [
      { term: 'duplicate', means: 'the same record entered twice, which counts it double' },
      { term: 'missing value', means: 'a blank cell: it can be dropped, filled or marked unknown, but never filled silently' },
      { term: 'normalize', means: 'to put values written many ways into one form, such as Y and YES into yes' },
      { term: 'data minimization', means: 'keeping only the data you need, and nothing more about people' },
      { term: 'data notes', means: 'a short record of where data came from and every change made to it' },
    ],
    homework: {
      deed: 'Clean a small table of your own data and write its data notes',
      how: '1. Choose data about yourself that you can build in 30 minutes: 30 days of sleep hours, spending or workouts, written in a Google Sheet or Excel with a yes/no column such as "hit my goal". 2. Save a copy and leave the original untouched. 3. Add three realistic messes on purpose (a repeated day, "Y" and "yes" together, a blank label), then clean them with sort, find and replace and remove duplicates. 4. Write the data notes: rows at the start and the end, what you changed. 5. Count your most common label and write the baseline you would have to beat. Keep the sheet and the notes.',
      link: 'https://data.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ai201-11',
    title: 'Evaluating an AI Tool Before You Trust It',
    minutes: 14,
    goals: [
      'Build a small test sheet and score a tool with a simple rubric',
      'Sort a tool’s mistakes into types and count them',
      'Question a vendor’s accuracy claim and report the limits of your own test',
    ],
    steps: [
      {
        say: 'Linh asks the engine 500 questions she already knows the answers to. That is evaluation, a real job in AI. Today you do a small one.',
        board: {
          title: 'AI 201 · Lesson 11: Evaluating a tool',
          lines: [
            'Test on cases whose answers you already know',
            'Score with a rubric you wrote down first',
            'Sort the misses into types and count them',
            'Report the numbers and what you did not test',
          ],
        },
      },
      { say: 'The case: a university advising office wants an AI assistant to answer students’ questions. The head, Ms. Okoye, asks you: should we buy it?' },
      { say: 'The vendor’s page says the tool is "98 percent accurate". That sentence is where your work begins, not where it ends.' },
      {
        say: 'Any accuracy claim should make you ask the same five questions. Write them on a card and keep it near your desk.',
        board: {
          title: 'Questions for any accuracy claim',
          lines: [
            'Accurate on what data? Is it like ours?',
            'Who scored it, and how?',
            'Compared to what baseline?',
            'How many cases, and what kinds of mistakes?',
            'Was it tested on cases the vendor never tuned on?',
          ],
        },
      },
      { say: 'Then your own test: fifty real questions from the office’s old emails, names removed. An adviser writes the right answers before the tool runs.' },
      { say: 'Include hard and unusual questions, not only easy ones. A test full of easy questions gives a score that flatters the tool.' },
      {
        say: 'Keep the test in a sheet. Every tool gets the same questions in the same words, and you score blind if you can: hide which tool wrote which answer.',
        board: {
          title: 'The test sheet',
          lines: [
            'Question · the right answer, written first',
            'Tool A’s answer · score: correct, partly, wrong',
            'The same questions and wording for every tool',
            'Error type and notes, one line a miss',
            'Score blind: hide which tool wrote which answer',
          ],
        },
      },
      {
        check: {
          ask: 'You test Tool A and Tool B on fifty questions. Which is the fair way to run it?',
          replies: ['Give each tool different questions it seems good at', 'Ask Tool A and Tool B the same questions in the same words', 'Reword the questions until each tool answers them'],
          right: 1,
          why: 'Only the same questions in the same words let you compare the tools. Choosing or rewording questions for a tool tests you, not the tool.',
        },
      },
      { say: 'Decide the rubric in advance and write it down. A common one: correct is 1 point, partly right is half a point, wrong is 0.' },
      {
        solve: {
          title: 'Score with a rubric',
          prompt: 'On 50 test questions, Tool A was correct on 30, partly right on 10 and wrong on 10. The rubric is correct = 1, partly = 0.5, wrong = 0. What is its score, in percent?',
          answer: 70,
          unit: '%',
          hints: [
            'Add the points: 30 correct are 30 points. The 10 partly right are worth how much?',
            '30 + 5 = 35 points out of 50 possible.',
          ],
          solution: '30 × 1 = 30. 10 × 0.5 = 5. Wrong adds 0. Total 35 points out of 50, and 35 ÷ 50 = 0.70, which is 70%.',
          after: 'Seventy percent, scored with a rubric you could show anyone. Now look at what the misses were.',
        },
      },
      {
        lab: {
          title: 'Five hundred questions with Linh',
          at: 2,
          intro: 'Come to the crystal lattice. Linh has finished a run of 500 questions and her sheet is on screen. We read it together.',
          steps: [
            {
              do: 'Read the overall score',
              see: 'The assistant got 410 of the 500 right, which is 82%. Linh says: "Fine as a headline. The work starts with the 90 it missed."',
            },
            {
              do: 'Sort the 90 misses by type',
              see: 'Out-of-date facts: 38. Invented sources: 27. Arithmetic slips: 15. Misread the question: 10.',
            },
            {
              do: 'Pick out the biggest group',
              ask: 'Which type of miss is the largest?',
              replies: ['Out-of-date facts', 'Invented sources', 'Arithmetic slips'],
              right: 0,
              why: 'The counts are 38, 27, 15 and 10. Out-of-date facts is the biggest group. Counting types tells you where a guardrail would help the most.',
            },
            {
              do: 'Ask the same 20 questions a second time',
              see: 'On 3 of the 20 the assistant gives a different answer from the first time. Linh circles them: "Same question, different answer."',
            },
          ],
          record: 'In your own words: what does a different answer on a repeated question tell you about testing?',
          after: 'Answers can change from one run to the next. For anything that matters, test more than once and count the changes.',
        },
      },
      { say: 'One more thing to be honest about is the size of your test. Fifty questions is a small sample.' },
      { say: 'If Tool A gets 41 right and Tool B gets 44, the gap is three questions. Another fifty could easily flip it.' },
      {
        check: {
          ask: 'On a 50-question test, Tool A got 41 right and Tool B got 44. What should you tell Ms. Okoye?',
          replies: ['Tool B is clearly better; buy it', 'The gap is small; look at the kinds of mistakes and test more cases', 'Tool A is better, because it was run first'],
          right: 1,
          why: 'Three questions out of fifty is within what luck can change. Say so, compare the kinds of mistakes, and add more cases before choosing on a gap that small.',
        },
      },
      {
        code: {
          title: 'A scoring helper',
          kind: 'js',
          prompt: 'Write `rubricScore(results)`: `results` is a list of `"correct"`, `"partly"` or `"wrong"`. Return the score as a percent of the possible points (correct = 1, partly = 0.5, wrong = 0).\n\nThen write `errorCounts(log)`: `log` is a list of error types like `["dated", "invented", "dated"]`. Return an object counting each type.',
          starter: 'function rubricScore(results) {\n  // percent of the possible points\n  return 0;\n}\n\nfunction errorCounts(log) {\n  // count each type\n  return {};\n}\n\nconst results = ["correct", "partly", "wrong", "correct"];\nconsole.log(rubricScore(results));\nconsole.log(JSON.stringify(errorCounts(["dated", "invented", "dated"])));\n',
          tests: [
            { name: 'prints 62.5 and the counts', logs: [62.5, '{"dated":2,"invented":1}'] },
            { name: 'all correct is 100', run: 'rubricScore(["correct", "correct"])', expect: 100 },
            { name: 'all wrong is 0', run: 'rubricScore(["wrong", "wrong"])', expect: 0 },
            { name: 'two partly is 50', run: 'rubricScore(["partly", "partly"])', expect: 50 },
            { name: 'a mix: 30 correct, 10 partly, 10 wrong is 70', run: 'rubricScore([...Array(30).fill("correct"), ...Array(10).fill("partly"), ...Array(10).fill("wrong")])', expect: 70 },
            { name: 'counts of one type', run: 'errorCounts(["a", "a", "a"])', expect: { a: 3 } },
            { name: 'no errors gives an empty object', run: 'errorCounts([])', expect: {} },
          ],
          hints: [
            'For rubricScore, add 1 for each "correct" and 0.5 for each "partly", then divide by the number of results and multiply by 100.',
            'For errorCounts, loop over the log. Keep an object and add 1 to counts[type], starting from 0 if it is not there yet.',
            'let pts = 0; for (const r of results) pts += r === "correct" ? 1 : r === "partly" ? 0.5 : 0; return pts / results.length * 100;',
          ],
          solution: 'function rubricScore(results) {\n  let points = 0;\n  for (const r of results) {\n    points += r === "correct" ? 1 : r === "partly" ? 0.5 : 0;\n  }\n  return (points / results.length) * 100;\n}\n\nfunction errorCounts(log) {\n  const counts = {};\n  for (const type of log) counts[type] = (counts[type] || 0) + 1;\n  return counts;\n}\n\nconst results = ["correct", "partly", "wrong", "correct"];\nconsole.log(rubricScore(results));\nconsole.log(JSON.stringify(errorCounts(["dated", "invented", "dated"])));\n',
          after: 'Those two helpers are your whole evaluation sheet in code. Next time the test grows, you only add rows.',
        },
      },
      {
        say: 'When you report to Ms. Okoye, keep to five parts. She does not need a lecture on models. She needs a decision she can defend.',
        board: {
          title: 'The verdict',
          lines: [
            'The score, its baseline, and how many cases',
            'The main kinds of mistakes, with counts',
            'What could go wrong in real use, and who is hurt',
            'Your call: use, use with checks, or not yet',
            'What you did not test',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why build your own test instead of trusting the vendor’s number?',
          look: ['own', 'data', 'baseline', 'cases', 'different'],
          model: 'The vendor’s number comes from its own data and its own scoring, and may not look like your questions. Your own test uses real cases from your work, scored the way you decide, so it shows how the tool will do for you, including the mistakes that matter most.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last piece of working with AI: the rules for using it at your job, with privacy, review and honesty.' },
    ],
    recap: [
      'Ask the five questions of any accuracy claim: what data, who scored it, compared to what, how many cases, and was it tuned on them.',
      'Build a test sheet from real cases with the right answers written first, the same questions for every tool, and a rubric decided in advance.',
      'Sort the misses into types and count them. The biggest group shows where a guardrail helps most.',
      'Say how small the test is. A gap of a few questions on a small test is not proof, and answers can change when you ask again.',
    ],
    words: [
      { term: 'evaluation', means: 'testing a tool on cases you can check and scoring the results' },
      { term: 'rubric', means: 'rules for scoring answers, written down before the test is run' },
      { term: 'test sheet', means: 'a table of questions, right answers and the scores of each tool' },
      { term: 'error type', means: 'a category of mistake, such as out-of-date facts or invented sources' },
      { term: 'blind scoring', means: 'scoring answers without knowing which tool wrote which' },
    ],
    homework: {
      deed: 'Write five questions for an AI vendor’s accuracy claim and find their answers',
      how: '1. Find a real AI product page that states a number, such as "95% accurate" or "saves 10 hours". Save the link and a screenshot. 2. Copy the five questions from today’s board and apply them to that claim. 3. For each, write what the page says (or "not stated") and what you would still need to ask. 4. Decide which missing answer worries you most and why. 5. Write a three-line verdict: would you trust the number, and what test would you run first? Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ai201-12',
    title: 'Using AI at Work: Privacy, Review and Saying So',
    minutes: 14,
    goals: [
      'Decide what may and may not be pasted into an AI tool',
      'Review AI output properly before it leaves your hands',
      'Say how you used AI, and stay responsible for the result',
    ],
    steps: [
      {
        say: 'You can build, buy and test a tool. The last skill of this unit is using AI well in a real job, where other people’s information is involved.',
        board: {
          title: 'AI 201 · Lesson 12: AI at work',
          lines: [
            'Privacy: know what you may paste',
            'Review: read it, check it, then send it',
            'Honesty: say how you used it, when it matters',
            'Responsibility: the work is still yours',
          ],
        },
      },
      { say: 'The case: Dana is new at a regional nonprofit. She uses an AI assistant to draft donor thank-you letters and to summarize meeting notes.' },
      { say: 'Her manager says, "Use it, but use it well." Four rules tell you what well means. We take them in order.' },
      {
        say: 'Rule one is privacy. Whatever you paste goes to another company’s computers, and you do not always control what happens next.',
        board: {
          title: 'Rule 1: privacy',
          lines: [
            'Paste nothing you would not post in public',
            'Exception: a tool your employer has approved for it',
            'Names, health, money, passwords, other people’s details',
            'When unsure, ask before you paste',
            'If you slip, tell your manager or IT at once',
          ],
        },
      },
      { say: 'Terms differ between tools on how long they keep what you type and whether it can be used to train. Read the settings and the policy.' },
      {
        lab: {
          title: 'Three things Dana wants to paste',
          at: 0,
          intro: 'Come to the demonstration table. Dana has three things on her screen, and she wants to know which are safe to paste into a public assistant.',
          steps: [
            {
              do: 'Look at item one: the donor list',
              see: 'It lists 40 donors with names, addresses and the amounts each gave last year. Dana wants a letter for each.',
            },
            {
              do: 'Look at item two: a press release',
              see: 'It is the nonprofit’s released press release, already on its website. Dana wants it shortened for a newsletter.',
            },
            {
              do: 'Look at item three: the meeting notes',
              see: 'The notes mention that a staff member is on medical leave and give the reason. Dana wants a two-line summary.',
            },
            {
              do: 'Sort them',
              ask: 'Which of the three is fine to paste into a public assistant?',
              replies: ['The press release, which is already public', 'The donor list, since it is only for letters', 'The meeting notes, since the summary is short'],
              right: 0,
              why: 'The press release is already public. The donor list holds personal and money details, and the notes hold someone’s medical information. Leave those out, or use only what the employer has approved.',
            },
          ],
          record: 'In your own words: how could Dana still get letters for her donors without pasting the list?',
          after: 'A template with blanks for names works. Fill the blanks yourself, on your own computer. Keep the private part private.',
        },
      },
      { say: 'Rule two is review. An AI draft is only a draft. You are the one who reads it, and you are the one whose name is on it.' },
      {
        say: 'Review means the whole thing, not just the opening. Tools write fluent text, and fluent text is easy to skim and easy to trust.',
        board: {
          title: 'Rule 2: review',
          lines: [
            'Read all of it, not only the start',
            'Check every name, number, date and promise',
            'Remove anything you would not say yourself',
            'For high stakes, have a second person read it',
            'Saving time must never mean saving on checking',
          ],
        },
      },
      {
        solve: {
          title: 'What review catches',
          prompt: 'A team sends 250 AI-drafted letters a month. The assistant gets a fact wrong in 8% of them. A careful reviewer catches 90% of the wrong ones and misses 10%. How many letters with an error go out each month?',
          answer: 2,
          unit: 'letters',
          hints: [
            'First find how many letters have an error: 8% of 250.',
            '8% of 250 is 20. The reviewer misses 10% of those 20.',
          ],
          solution: '8% of 250 = 20 letters with an error. The reviewer catches 90%, so misses 10% of 20 = 2. Two letters go out wrong. With no review at all, all 20 would.',
          after: 'Review turns 20 mistakes into 2. It is the cheapest safety you have, and it only works if you actually do it.',
        },
      },
      {
        check: {
          ask: 'An assistant drafts an email to a donor that says "your gift of $500 in March". You did not give it that fact. What do you do?',
          replies: ['Send it; the amount sounds right', 'Check the donor records, and fix or remove the detail before sending', 'Ask the assistant if it is sure and trust its answer'],
          right: 1,
          why: 'The tool can invent plausible details. A name, an amount or a date that you did not supply must be checked against the real record, not against the tool itself.',
        },
      },
      {
        say: 'Rule three is honesty. Some places ask you to say when AI helped: a class, a client, a journal, an employer. Find out what yours asks.',
        board: {
          title: 'Rule 3: say so',
          lines: [
            'Check your school’s or employer’s rule on AI use',
            'Where it asks for disclosure, give it: the tool and the task',
            'Never pass on a source you have not opened',
            'Keep your prompts and drafts in case someone asks',
            'Rules differ by place and change often: check again',
          ],
        },
      },
      { say: 'AI-written text can echo wording from its training data. For anything you publish, check that it is original and that its facts have sources.' },
      { say: 'Rule four is responsibility. If a letter you send has a mistake, "the AI wrote it" is not a defense. The mistake is yours.' },
      { say: 'Be extra careful when a decision is about a person: hiring, grading, lending, housing. Tools can carry bias, and a person should stay in charge.' },
      {
        say: 'Some places now have laws about AI, such as the European Union’s AI Act. Rules differ by place and by field, so check what applies where you work.',
        board: {
          title: 'A framework to know',
          lines: [
            'NIST AI Risk Management Framework: free, from the U.S.',
            'Four functions: govern, map, measure, manage',
            'Govern: who decides, and who is accountable',
            'Map and measure: where it can fail, and how often',
            'Manage: guard it, watch it, fix it',
          ],
        },
      },
      {
        check: {
          ask: 'A letter drafted by AI goes to a donor with a wrong amount in it. Whose mistake is it?',
          replies: ['The AI company’s', 'The person who sent it, who is responsible for what goes out', 'Nobody’s, since a machine wrote it'],
          right: 1,
          why: 'Whoever sends the letter owns what it says. That is why you review before you send, and why the rule applies at every job.',
        },
      },
      {
        code: {
          title: 'Report your use of AI',
          kind: 'write',
          prompt: 'Write a short note to your team lead, about 60 to 140 words, about a task where you used an AI assistant. Say what you used it for, what you checked, and one thing you chose not to paste.',
          starter: 'Hi,\n\nI used an AI assistant for ',
          tests: [
            { name: 'between 60 and 140 words', words: [60, 140] },
            { name: 'says what you checked', uses: 'check' },
            { name: 'names something you did not paste', uses: 'not (paste|share|include|put)|did not|didn’t|left out' },
            { name: 'says what it was used for', uses: 'draft|summar|used it|used an' },
            { name: 'at least three sentences', sentences: [3, 10] },
          ],
          hints: [
            'Start with the task and the tool: what you used it for.',
            'Then say which facts you checked and against what, and name one detail you left out on purpose, such as donors’ names or a staff member’s leave.',
          ],
          solution: 'Hi,\n\nI used an AI assistant to draft a short newsletter version of our press release. I used it for the first draft only. I did not paste any donor names or staff details into it, because the tool is not approved for private information.\n\nBefore sending it on, I checked every date and number against the original release, and I rewrote two sentences that did not sound like us. I also kept the prompt and the draft in a folder in case anyone wants to see them.\n\nLet me know if you would like the process written up for the rest of the team.',
          review: 'Look for: a clear task, a specific check (against what), a specific thing not pasted, and a plain, honest tone with no defensiveness.',
          after: 'Short, specific and honest. A note like that builds trust with a manager faster than saying nothing.',
        },
      },
      {
        note: {
          prompt: 'Write down two kinds of information you will never paste into a public AI tool, and what you will do instead.',
          example: 'Other people’s names and health details; passwords and account numbers. Instead I will use blanks and fill them in myself.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 4 is yours. You will plan, run and finish one real project: a fair test of AI tools on a task from your own life.' },
    ],
    recap: [
      'Paste nothing you would not post in public unless your employer approved the tool. Keep out names, health, money. If you slip, say so early.',
      'Review the whole draft. Check every name, number, date and promise that you did not supply. Review turns many errors into few.',
      'Say how you used AI where a school, client or employer asks. Never pass on a source you have not opened. Keep prompts and drafts.',
      'You stay responsible for what you send. For decisions about people, keep a person in charge. A framework like NIST’s organizes the same ideas.',
    ],
    words: [
      { term: 'disclosure', means: 'saying that and how AI helped with a piece of work' },
      { term: 'review', means: 'reading a draft fully and checking its facts before it goes out' },
      { term: 'accountable', means: 'being the one who answers for the result, whatever tool helped' },
      { term: 'confidential', means: 'private information that is meant to stay inside a person or an organization' },
      { term: 'risk framework', means: 'a standard way to organize how an organization finds and handles an AI’s risks' },
    ],
    homework: {
      deed: 'Write your own one-page rules for using AI at school or work',
      how: '1. Find the written rule on AI use in a class syllabus, your school’s student handbook or your employer’s policy. Copy the key lines. 2. If there is none, write down who you would ask and send that person the question. 3. Draft your own one-page rules with four headings: what I will not paste, how I will review, how I will say I used it, and who I ask when unsure. 4. Add one real example for each heading from your own work. Keep the page where you can find it.',
      link: 'https://www.nist.gov/itl/ai-risk-management-framework',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ai201-13',
    title: 'Your Project, Step 1: Plan a Fair Test of an AI Helper',
    minutes: 14,
    goals: [
      'Choose a task and say what “good” means before testing',
      'Write 20 test questions with the answer key first',
      'Set aside held-out questions and a success bar before running anything',
    ],
    steps: [
      {
        say: 'Unit 4 is a project, and it is yours to keep. Four lessons, four sittings of homework, and at the end a page you can show to anyone.',
        board: {
          title: 'AI 201 · Lesson 13: Plan your project',
          lines: [
            'The AI Report Card: a fair test of an AI helper',
            'Step 1: plan · Step 2: run · Step 3: check',
            'Step 4: finish and show',
            'Today: the plan, on paper',
          ],
        },
      },
      { say: 'In Unit 3 you read other people’s evaluations. Now you run your own, on a task from your own life.' },
      {
        say: 'The task is a study helper: an AI assistant that answers questions from one of your classes. The question is how far you can trust it.',
        board: {
          title: 'The project',
          lines: [
            'Task: an AI helper answers questions from one of your classes',
            'Test: 20 questions you can check, answers written first',
            'Compare: the plain question vs an improved instruction',
            'Output: a one-page report you can show anyone',
            'Time: four sittings of homework, about 30–45 minutes each',
          ],
        },
      },
      { say: 'Everything from this class appears in it: the baseline, the held-out set, leaks, error types, and checking your own work.' },
      { say: 'Step one is choosing the subject. Pick one where you can tell right from wrong: a class you take, with a book that has an answer key.' },
      { say: 'Use practice questions you set for yourself, not graded assignments. Your school’s AI rules apply to assigned work, and this project is not that.' },
      {
        say: 'You need twenty questions. Here is how to choose them so the test tells you something.',
        board: {
          title: 'Choosing the questions',
          lines: [
            'One class or topic you know well',
            '20 practice questions with a printed answer key',
            'A mix: easy, medium, hard, and a few tricky ones',
            'Short answers or worked numbers: easy to score',
            'Free books with answer keys: OpenStax',
          ],
        },
      },
      {
        check: {
          ask: 'Which set of twenty questions makes the best test?',
          replies: [
            'Twenty definitions from chapter one, which are quick to check',
            'A mix of easy and hard practice questions, from a book with an answer key',
            'Questions from a graded assignment that is due this week',
          ],
          right: 1,
          why: 'A mix tells you where the tool is strong and where it fails, and a printed key lets you check without trusting your memory. Graded work has its own rules, so leave it out.',
        },
      },
      { say: 'Write the answer key before you run anything. If you write it after seeing the tool’s answer, you will drift toward what it said.' },
      { say: 'Decide the rubric now too. Correct is 1, partly right is half a point, wrong is 0, as in Lesson 11. Write what counts as "partly".' },
      {
        say: 'Now split the twenty, exactly as you split data in Unit 1. One half to study from, one half held back to be scored at the end.',
        board: {
          title: 'Split the questions',
          lines: [
            'Questions 1–10: the practice set; study its mistakes',
            'Questions 11–20: the held-out set; look only at the end',
            'Spread easy and hard evenly across both halves',
            'Never change the held-out set after seeing results',
          ],
        },
      },
      {
        lab: {
          title: 'A plan with holes',
          at: 0,
          intro: 'Come to the demonstration table. Linh has a classmate’s project plan on screen. She wants you to find what would make the result worthless.',
          steps: [
            {
              do: 'Read the plan',
              see: 'It says: "I will ask the tool 20 questions I think of tonight, read its answers, and write down what I think is right afterward. If it does well, I will say it is great."',
            },
            {
              do: 'Find the first hole',
              ask: 'What is the biggest problem with writing the right answers afterward?',
              replies: [
                'The key will bend toward whatever the tool said',
                'It takes too long to write them later',
                'The tool will refuse to answer',
              ],
              right: 0,
              why: 'Once you have seen an answer, it is hard to judge it fresh. The key must exist before the tool speaks, so it cannot be bent toward the tool.',
            },
            {
              do: 'Look at the question list',
              see: 'All 20 are definitions from chapter one, the easiest part of the course. Linh says: "A tool can ace chapter one and fail chapter six. This test cannot tell."',
            },
            {
              do: 'Look for a success bar',
              see: 'There is none. "Great" will be decided after the scores come in, so any score at all could be called great.',
            },
            {
              do: 'Pick the repair',
              ask: 'Which repair fixes the most?',
              replies: [
                'Write the key first, mix easy and hard questions, and set a success bar before running',
                'Ask more questions, all of them definitions',
                'Run the test twice and keep the better score',
              ],
              right: 0,
              why: 'Those three changes fix the three holes: a key that bends, a test too easy to tell anything, and a bar set after the fact. More easy questions or a better of two runs would not.',
            },
          ],
          record: 'In your own words: why must the success bar be written down before the scores come in?',
          after: 'A plan with no holes is half the project. Now you write yours.',
        },
      },
      { say: 'Set your success bar now, in numbers and in words. For example: "at least 80 percent, and no invented sources".' },
      {
        solve: {
          title: 'Plan your time',
          prompt: 'Each question takes about 1.5 minutes to run in a fresh chat and copy into your sheet. You will run the plain version on all 20, and the improved version on the 10 held-out only. How many minutes is that in total?',
          answer: 45,
          unit: 'minutes',
          hints: [
            'Count the runs: 20 plain plus 10 improved.',
            '30 runs at 1.5 minutes each.',
          ],
          solution: '20 plain + 10 improved = 30 runs. 30 × 1.5 = 45 minutes of running, spread across the next two lessons’ homework, plus time to score.',
          after: 'Forty-five minutes of running. That fits in two sittings, which is the point of choosing twenty and not two hundred.',
        },
      },
      {
        say: 'Your plan is a single page. Keep it simple, and keep it where you can find it, because the next three lessons all come back to it.',
        board: {
          title: 'Your plan page',
          lines: [
            'The class, and why you want to know',
            'The 20 questions and keys, split 10 and 10',
            'The rubric: correct, partly, wrong',
            'The success bar, set before you run',
            'What you will not paste: private details, graded work',
          ],
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 130 words, as a short note to yourself. Name the class, say how the answers will be scored, say which questions are held out, and state your success bar.',
          starter: 'My project: test an AI helper on ',
          tests: [
            { name: 'between 60 and 130 words', words: [60, 130] },
            { name: 'says how answers are scored', uses: 'rubric|correct|partly' },
            { name: 'names the held-out questions', uses: 'held[- ]out|held back' },
            { name: 'states a success bar', uses: 'at least|success bar|good enough' },
            { name: 'says the key is written first', uses: 'before|first' },
          ],
          hints: [
            'Start with the class and the 20 questions from its practice book.',
            'Then the rubric (1, half, 0), which ten are held out, that the key is written before running, and the bar you will hold the tool to.',
          ],
          solution: 'My project: test an AI helper on my chemistry course. I will take 20 practice questions from an open textbook, mixing easy, medium and hard ones, and write the answer key before I run anything. Answers are scored with a rubric: correct is 1, partly right is a half, wrong is 0. Questions 1 to 10 are my practice set, and questions 11 to 20 are held out until the end. My success bar is at least 80 percent on the held-out ten and no invented sources.',
          review: 'Look for: a named class, a rubric, held-out questions, a key written first and a success bar stated in numbers.',
          after: 'That paragraph is the top of your plan page. Anyone reading it knows exactly what you will test and what would count as good.',
        },
      },
      {
        check: {
          ask: 'Why hold back questions 11–20 instead of just using all twenty to improve the tool and then score it?',
          replies: ['It saves time on scoring', 'A score on questions you tuned on is not an honest score of new questions', 'Ten questions are easier to count than twenty'],
          right: 1,
          why: 'It is the train and test split again. Questions you studied can show only how well you fitted them. Held-back ones show how the tool does on new questions.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write the answer key before you run the test?',
          look: ['before', 'bend', 'tool', 'key', 'fair'],
          model: 'If I write the key after seeing the tool’s answers, I will be pulled toward what it said and may mark wrong answers right. Writing the key first means my judgment comes from the book, not the tool, so the test is fair.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you run the test. It is careful, slightly dull work, and it is where a project becomes real evidence.' },
    ],
    recap: [
      'Choose a class where you can tell right from wrong, with 20 practice questions from a book with an answer key. Keep graded assignments out.',
      'Write the answer key and the rubric before you run anything. A key written after seeing the tool’s answers bends toward it.',
      'Split the questions: ten to study from, ten held back to be scored at the end. Never change the held-out ten after seeing results.',
      'Set the success bar in numbers before you run, so no score can be called great afterward.',
    ],
    words: [
      { term: 'answer key', means: 'the right answers, written down before the test is run' },
      { term: 'practice set', means: 'the questions you may study the mistakes of while improving' },
      { term: 'held-out set', means: 'the questions kept back and scored only at the end' },
      { term: 'success bar', means: 'the score, set in advance, that counts as good enough' },
      { term: 'plan page', means: 'one page that says what you will test, how, and what counts as good' },
    ],
    homework: {
      deed: 'Write your project’s plan page and 20-question answer key',
      how: '1. Pick one class and one topic area you know well. 2. Find 20 practice questions with a printed answer key (a textbook’s end-of-chapter questions, or a free open textbook such as OpenStax). Mix easy, medium and hard. 3. In a Google Sheet or Excel, make columns: number, question, answer key, set (practice or held-out). Mark 1–10 practice and 11–20 held-out, with easy and hard spread across both. 4. Write your rubric and your success bar in numbers at the top. 5. Write what you will not paste (graded work, anyone’s private details). Do not publish a textbook’s questions; keep the sheet to yourself. This sheet is your project’s start.',
      link: 'https://openstax.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ai201-14',
    title: 'Your Project, Step 2: Run the Test and Record It Honestly',
    minutes: 13,
    goals: [
      'Run every question the same way, in a fresh chat',
      'Record each answer word for word and score it with your rubric',
      'Keep the test honest: the first answer counts',
    ],
    steps: [
      {
        say: 'You have a plan and a key. Today is the plain, careful part: run the test the same way every time, and write down exactly what happened.',
        board: {
          title: 'AI 201 · Lesson 14: Run the test',
          lines: [
            'Same wording, a fresh chat, the first answer counts',
            'Record each answer exactly as given',
            'Score with the rubric you wrote',
            'Note anything odd while it is fresh',
          ],
        },
      },
      { say: 'This is the least glamorous part, and the most important. Evidence is only as good as how it was collected.' },
      {
        say: 'Five rules for the run. They look fussy. Each one stops a particular way of fooling yourself.',
        board: {
          title: 'Rules of the run',
          lines: [
            'Open a new chat for every question',
            'Paste the question exactly as it is in your sheet',
            'Copy the answer into the sheet word for word',
            'The first answer counts: no asking again for a better one',
            'Write the date and the name of the tool',
          ],
        },
      },
      { say: 'A fresh chat matters, because earlier answers in a chat shape later ones. Pasting exactly matters, because rewording changes the test.' },
      { say: 'The first answer counts because a real user usually gets one. Asking again until it is right is cherry-picking, and it inflates the score.' },
      { say: 'Paste only the question, one at a time. Never paste private details, and do not paste whole chapters of a book.' },
      {
        check: {
          ask: 'Question 7 comes back wrong. What should you record, and what should you not do?',
          replies: ['Record the wrong answer, and do not ask again to get a better one', 'Ask again until it is right, then record that one', 'Skip the question and leave the cell blank'],
          right: 0,
          why: 'The first answer is the result. Asking again until the tool gets it right would measure your patience, not the tool. Wrong answers are data, and you want them.',
        },
      },
      {
        say: 'Score each answer after you have copied it down, against your key and rubric. If you are unsure, mark it and note why, and decide later.',
        board: {
          title: 'The record sheet',
          lines: [
            'Number · question · your answer key',
            'The tool’s answer, copied exactly',
            'Score: 1, 0.5 or 0',
            'Error type, if it was not a 1',
            'Notes: did it sound sure? Did it give a source?',
          ],
        },
      },
      {
        say: 'Label each miss with a type while the answer is in front of you. The list from Lesson 11 is a good start, and you may add your own.',
        board: {
          title: 'Label the misses',
          lines: [
            'dated: a fact that was true once, but not now',
            'invented: a name, source or number made up',
            'arithmetic: a slip in a calculation',
            'misread: it answered a different question',
            'other: add a type of your own',
          ],
        },
      },
      {
        lab: {
          title: 'The cherry-picked score',
          at: 2,
          intro: 'Come to the crystal lattice. Linh has two sheets on screen from one person’s test, and she wants you to see how a score gets inflated.',
          steps: [
            {
              do: 'Open the first-answer sheet',
              see: 'Twenty questions, first answers only. Twelve are right and eight are wrong. A plain count gives 60%.',
            },
            {
              do: 'Open the same person’s report',
              see: 'The report says 19 of 20 right. Underneath, a note: each wrong question was asked again until the tool got it right.',
            },
            {
              do: 'Choose the honest score',
              ask: 'Which score describes what a user would get on a first try?',
              replies: ['95%, since 19 of 20 were eventually right', '60%, the first answers', '80%, halfway between'],
              right: 1,
              why: 'A user gets one answer, so the first-answer sheet is the evidence. The 19 of 20 measures how many tries it took, not what the tool does when asked once.',
            },
            {
              do: 'Ask Linh about repeats',
              see: 'Linh says: "Repeating a question on purpose is fine, to see how steady the tool is. Write it down as a repeat. Never swap it in for the first score."',
            },
          ],
          record: 'In your own words: why does re-asking until right make the score meaningless?',
          after: 'A score with no tries counted is not a score. Your sheet keeps one answer per question, and that is the one that counts.',
        },
      },
      { say: 'Your test will not be perfect. Sometimes the tool will be right and your key wrong. That happens in real work, and you handle it openly.' },
      {
        check: {
          ask: 'After a tool’s answer, you look it up again and find your answer key was wrong, not the tool. What do you do?',
          replies: ['Leave the key alone, since you wrote it first', 'Delete the question from the test', 'Fix the key, note what changed and why, and re-score every answer to that question'],
          right: 2,
          why: 'A key mistake is real and must be fixed, in the open. Note it so nobody thinks you bent the key toward the tool, and re-score every answer to that question the same way.',
        },
      },
      {
        solve: {
          title: 'A running score',
          prompt: 'You have run 16 of the 20 questions so far. 10 were correct (1 point each), 4 were partly right (0.5 each) and 2 were wrong. What is the score so far, in percent of the 16?',
          answer: 75,
          unit: '%',
          hints: [
            'The 10 correct are 10 points. The 4 partly right are worth how many points?',
            '10 + 2 = 12 points out of 16 possible.',
          ],
          solution: '10 × 1 = 10 points. 4 × 0.5 = 2 points. Wrong adds 0. Total 12 points out of 16 possible. 12 ÷ 16 = 0.75, which is 75%.',
          after: 'Seventy-five percent so far. Four questions are still to come, so it may move. Do not stop early because the number looks good.',
        },
      },
      { say: 'Notice when the tool sounded certain and was wrong. That note is the most useful one in your sheet, for the report and for your own studying.' },
      { say: 'Keep going until all twenty are done. Do not peek at the held-out half’s results to change the plan. Run them like the rest.' },
      {
        explain: {
          ask: 'In your own words: why do you use a fresh chat and the first answer for every question?',
          look: ['fresh', 'first', 'same', 'fair', 'cherry'],
          model: 'A fresh chat means earlier answers cannot shape later ones, and the same wording means every question is tested the same way. Using only the first answer matches what a real user gets and stops me from asking again until the tool is right.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you check your own work first, then look for a pattern in the mistakes and try one fair improvement.' },
    ],
    recap: [
      'Run every question in a fresh chat, with the exact wording from your sheet, and copy the answer word for word.',
      'The first answer counts. Asking again until it is right is cherry-picking and inflates the score.',
      'Score each answer against the key you wrote first, and label each miss with a type while the answer is in front of you.',
      'If your key was wrong, fix it in the open, note why, and re-score every answer to that question.',
    ],
    words: [
      { term: 'fresh chat', means: 'a new conversation for each question, so earlier answers cannot shape later ones' },
      { term: 'cherry-picking', means: 'keeping only the good results, such as asking again until the tool is right' },
      { term: 'record sheet', means: 'the table of questions, keys, answers, scores and error types' },
      { term: 'error type', means: 'a label for a kind of mistake, such as dated, invented, arithmetic or misread' },
    ],
    homework: {
      deed: 'Run all 20 questions through one AI assistant and fill in the sheet',
      how: '1. Open your plan sheet and one free AI assistant. Add columns: tool’s answer, score, error type, notes. 2. For each of the 20 questions, open a new chat, paste the question exactly, and copy the answer into the sheet word for word. Do not ask again if it is wrong. 3. Score each answer 1, 0.5 or 0 against your key. For any miss, label its type. 4. Note any answer that sounded sure but was wrong. 5. Write the tool’s name and the date at the top of the sheet. Do not paste private details. Keep the sheet; this is the plain run you will compare against.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ai201-15',
    title: 'Your Project, Step 3: Check Your Work and Improve It',
    minutes: 14,
    goals: [
      'Check your own key and scoring before you trust the result',
      'Find the pattern in the practice set’s mistakes and write one improvement',
      'Test the improvement fairly on the held-out questions',
    ],
    steps: [
      {
        say: 'You have twenty plain answers, scored. A beginner stops here. A professional does two more things: checks the work, and tries to improve it.',
        board: {
          title: 'AI 201 · Lesson 15: Check and improve',
          lines: [
            'Check your own key and scoring',
            'Read the pattern in the practice set’s mistakes',
            'Write one improvement',
            'Test it once, on the held-out set',
          ],
        },
      },
      { say: 'Check yourself first. A score is only as good as the person who counted it, and people miscount.' },
      {
        say: 'Here is a quick check that works. Re-score five answers cold, without looking at your earlier marks, and see whether you agree with yourself.',
        board: {
          title: 'Check your own work',
          lines: [
            'Re-score 5 answers cold, without looking at your marks',
            'Do your two scores agree? If not, sharpen the rubric',
            'Look up again any answer that surprised you',
            'Add the points a second way and compare the totals',
          ],
        },
      },
      {
        check: {
          ask: 'You re-score five answers cold and disagree with your first marks on two of them. What does that tell you?',
          replies: ['Your rubric’s line between correct and partly right needs to be sharper', 'The tool changed its answers overnight', 'Nothing; people always disagree with themselves'],
          right: 0,
          why: 'If you cannot agree with yourself, nobody else could agree with you. Sharpen the rubric’s wording, re-score everything the same way, and say so in the report.',
        },
      },
      { say: 'Now the pattern. Look at the misses on the ten practice questions only, and count them by type, the way Linh did.' },
      { say: 'The held-out ten stay closed. You may count their score later, but you will not read their mistakes to shape the improvement.' },
      { say: 'The improvement is one change: a sentence added to your question. Choose it to fit the biggest group of misses.' },
      {
        say: 'One change at a time, so you know what helped. If you change three things, you cannot say which one mattered.',
        board: {
          title: 'One change at a time',
          lines: [
            'Find the biggest group of misses on the practice set',
            'Write one added instruction aimed at it',
            'Examples: "Show each step." "Say if you are not sure."',
            'Run it on the held-out ten only',
            'Compare with the plain run on the same ten',
          ],
        },
      },
      {
        lab: {
          title: 'Tavita and the peeking student',
          at: 1,
          intro: 'Come to the training bench. Tavita has another student’s finished report on screen, and the number in it looks too good to her.',
          steps: [
            {
              do: 'Read the report’s headline',
              see: 'Plain: 14 of 20 right, 70%. Improved: 19 of 20 right, 95%. The student writes: "My added instruction raised the score by 25 points!"',
            },
            {
              do: 'Ask how the instruction was written',
              see: 'The student wrote it while reading the mistakes on all 20 questions, then scored it on the same 20. Tavita raises an eyebrow.',
            },
            {
              do: 'Judge the 95%',
              ask: 'What is wrong with the 95%?',
              replies: [
                'It was tuned on the same questions it was scored on, so the score is not honest',
                'Twenty questions are too many to score fairly',
                'Instructions to a tool never help at all',
              ],
              right: 0,
              why: 'That is peeking, the same mistake as testing a model on its training data. Questions you used to shape the instruction cannot honestly score it.',
            },
            {
              do: 'Redo it the fair way',
              see: 'Tuned on questions 1 to 10 only, then scored on questions 11 to 20, which it never saw. Plain got 7 of 10 and improved got 8 of 10.',
            },
            {
              do: 'Decide what the student may claim',
              ask: 'What can the student honestly say now?',
              replies: [
                'It added 25 points',
                'It helped by one question out of ten, which is too close to call',
                'It made no difference at all',
              ],
              right: 1,
              why: 'One question out of ten is within what luck can change, so nothing is proven either way. "No difference" would be as unproven as "25 points".',
            },
          ],
          record: 'In your own words: why did the honest improvement turn out so much smaller than the first claim?',
          after: 'The fair number is smaller and also true. Reports with the honest number are the ones people trust twice.',
        },
      },
      { say: 'Whenever a result looks better than it should, ask one question first: did the thing being scored ever get to see these answers?' },
      { say: 'Tavita’s rule: the data that tunes must not be the data that scores. You already knew it from Unit 1. Now you are living it.' },
      {
        solve: {
          title: 'The honest gain',
          prompt: 'On your held-out ten, the plain version got 6 right and the improved version got 8 right. By how many percentage points did the score go up?',
          answer: 20,
          unit: 'points',
          hints: [
            'Turn each into a percent of ten questions.',
            '6 of 10 is 60% and 8 of 10 is 80%.',
          ],
          solution: '6 of 10 is 60%. 8 of 10 is 80%. 80 − 60 = 20 percentage points. But that is only two questions, which by our rule of thumb is within luck: too close to call, not a proof.',
          after: 'Twenty points sounds large. It is two questions. Say both when you report it.',
        },
      },
      {
        say: 'A small test can only hint. Report the number and its size together, so the reader knows how much weight it can bear.',
        board: {
          title: 'Reading a small test',
          lines: [
            'On 10 questions, 1 or 2 apart is within luck',
            '3 or more apart is a hint, not a proof',
            'More questions, or repeats, would tell you more',
            'Always write the size next to the result',
          ],
        },
      },
      {
        check: {
          ask: 'The improved version gets 7 of 10 on the held-out set and the plain version gets 6 of 10. What should your report say?',
          replies: ['The improvement works and adds 10 points', 'One question apart is too close to call, so more testing is needed', 'The improvement made things worse'],
          right: 1,
          why: 'A one-question gap on ten questions is inside what luck can change. Say so plainly, and say what you would do next, such as testing more questions.',
        },
      },
      {
        code: {
          title: 'A verdict helper',
          kind: 'js',
          prompt: 'Write `verdict(plain, improved)`: both are the number of held-out questions answered right (out of the same total). Use this rule of thumb for a small test:\n\n- 3 or more apart, improved ahead: `"hint: improved"`\n- 3 or more apart, plain ahead: `"hint: plain"`\n- otherwise: `"too close to call"`',
          starter: 'function verdict(plain, improved) {\n  // compare the two counts\n  return "";\n}\n\nconsole.log(verdict(6, 9));\nconsole.log(verdict(6, 7));\nconsole.log(verdict(8, 5));\n',
          tests: [
            { name: 'prints the three verdicts', logs: ['hint: improved', 'too close to call', 'hint: plain'] },
            { name: 'a gap of 3 is a hint', run: 'verdict(4, 7)', expect: 'hint: improved' },
            { name: 'a gap of 2 is too close', run: 'verdict(4, 6)', expect: 'too close to call' },
            { name: 'equal scores are too close', run: 'verdict(5, 5)', expect: 'too close to call' },
            { name: 'plain 3 ahead is a hint for plain', run: 'verdict(9, 6)', expect: 'hint: plain' },
            { name: 'a big gap still works', run: 'verdict(0, 10)', expect: 'hint: improved' },
          ],
          hints: [
            'Work out the difference: improved minus plain.',
            'If the difference is 3 or more, improved leads. If it is −3 or less, plain leads. Anything between is too close.',
            'const d = improved - plain; if (d >= 3) return "hint: improved"; if (d <= -3) return "hint: plain"; return "too close to call";',
          ],
          solution: 'function verdict(plain, improved) {\n  const d = improved - plain;\n  if (d >= 3) return "hint: improved";\n  if (d <= -3) return "hint: plain";\n  return "too close to call";\n}\n\nconsole.log(verdict(6, 9));\nconsole.log(verdict(6, 7));\nconsole.log(verdict(8, 5));\n',
          after: 'The three-question rule is a rule of thumb, not statistics. It keeps you from announcing a winner on a single lucky question.',
        },
      },
      { say: 'Your report must say what you did not test: one tool, ten held-out questions, one class, one date. Tools change, so a result has a date.' },
      {
        explain: {
          ask: 'In your own words: why must you not use the held-out questions to write the improved instruction?',
          look: ['tune', 'same', 'honest', 'new', 'peek'],
          model: 'If I read the held-out mistakes and write the instruction to fix them, the held-out questions are no longer new to it. The score then measures how well I fitted them, not how the instruction does on new questions. The practice set is for shaping it, and the held-out set is for judging it once.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time is the last step: turn the work into a page, a résumé line and a one-minute story, and choose what to learn next.' },
    ],
    recap: [
      'Check your own work first: re-score five answers cold, look up surprises again, and add the points a second way.',
      'Study the mistakes on the practice set only, write one added instruction aimed at the biggest group, and test it once on the held-out set.',
      'The data that tunes must not be the data that scores. Scoring an improvement on the questions it was tuned on is peeking.',
      'On ten questions, a gap of one or two is within luck. Report the number with its size, and say what you did not test.',
    ],
    words: [
      { term: 'peeking', means: 'tuning something on the very data that will later be used to score it' },
      { term: 'improvement', means: 'one change, such as an added instruction, tested to see if it helps' },
      { term: 'too close to call', means: 'a gap small enough that luck could explain it' },
      { term: 'rule of thumb', means: 'a simple guide that is useful but not exact' },
      { term: 'cold re-score', means: 'scoring again without looking at your earlier marks, to see if you agree with yourself' },
    ],
    homework: {
      deed: 'Check your scores, write one improvement, and test it on the held-out ten',
      how: '1. Re-score five of your 20 answers without looking at your marks. Note any you now disagree with, and sharpen your rubric if needed. 2. Look at the misses on questions 1–10 only. Count them by type and name the biggest group. 3. Write one added sentence for your questions aimed at that group (for example "Show each step" or "Say if you are not sure"). 4. Run the improved version on questions 11–20 only, in fresh chats, first answers only, and score them. 5. Compare the plain and improved scores on those same ten and write the verdict: a hint, or too close to call. Do not read the held-out mistakes before writing the instruction.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ai201-16',
    title: 'Your Project, Step 4: Finish It, Show It, Name It',
    minutes: 14,
    goals: [
      'Write a one-page report with the result, its limits and a recommendation',
      'Turn the project into a truthful résumé line and a portfolio entry',
      'Tell it in about a minute, and choose what to learn next',
    ],
    steps: [
      {
        say: 'You ran a fair test: a plain version against an improved one, honest scoring, held-out questions. Today the work becomes something others can read.',
        board: {
          title: 'AI 201 · Lesson 16: Finish and show',
          lines: [
            'A one-page report: the number, and its limits',
            'A résumé line that is true and specific',
            'A one-minute story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Work nobody sees does not count for much. A short, honest page is how a project from a class becomes something you can use.' },
      {
        say: 'The report fits on one page. Put the result first, because a reader may stop after the top line.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and a one-line result at the top',
            'The task and the test, in numbers (not copied questions)',
            'Plain vs improved on the held-out ten, with the rubric',
            'The main error types, with counts',
            'Limits, and what you would trust the tool for',
          ],
        },
      },
      { say: 'A good result line is plain and honest, for example: "On 10 held-out questions, plain scored 60% and improved 70%: too close to call."' },
      { say: 'Then the limits: one tool, ten questions, one class, one date. A report that says what it did not test is believed more, not less.' },
      {
        check: {
          ask: 'Your improved version got 7 of 10 and the plain one got 6 of 10. Which headline for the report is the honest one?',
          replies: ['Improved instruction boosts accuracy by 10 points!', 'Improved 7 of 10 vs plain 6 of 10 on held-out questions: too close to call', 'AI helper proven reliable'],
          right: 1,
          why: 'It gives both counts, says they are on held-out questions, and admits the gap is too small to trust. The other two claim more than ten questions can show.',
        },
      },
      { say: 'Keep the sheet and notes too, in case anyone asks how you got the numbers. The report holds the counts and the sheet holds the evidence.' },
      {
        say: 'Next, where to keep it. A portfolio is just a place where your finished work lives and can be found.',
        board: {
          title: 'Where to keep it',
          lines: [
            'A PDF or shared document, private details removed',
            'A short title and the date',
            'Link it from your résumé or profile',
            'Keep the sheet and notes for questions',
            'Do not post a textbook’s questions in full',
          ],
        },
      },
      {
        say: 'Now the résumé line. Use an action verb, say what you did, give a number, and say how or what came of it. Keep it to one or two lines.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: tested, evaluated, compared',
            'What: an AI study helper on 20 course questions',
            'How: a written rubric, held-out set, error log',
            'The result in numbers, with honest limits',
            'Never claim you built the AI: you tested it',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the best, and honest?',
          replies: [
            'Built an AI that answers chemistry questions',
            'Tested an AI study helper on 20 chemistry questions, with a rubric and held-out set',
            'Expert in artificial intelligence and machine learning',
          ],
          right: 1,
          why: 'It says what you really did, how you did it and how big it was. The first claims something you did not build, and the third claims a depth a small project cannot show.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé sentences about your project, in 25 to 60 words. Start with a verb, include a number from your test, mention your rubric or held-out set, and do not claim you built an AI.',
          starter: 'Evaluated ',
          tests: [
            { name: 'between 25 and 60 words', words: [25, 60] },
            { name: 'includes a number', uses: '\\d' },
            { name: 'mentions a rubric or held-out set', uses: 'rubric|held[- ]out|answer key' },
            { name: 'does not claim to have built an AI', lacks: '\\b(built|created|developed|invented) an? (ai|artificial|model|chatbot)', flags: 'i' },
            { name: 'one to three sentences', sentences: [1, 3] },
          ],
          hints: [
            'Start with a verb like Evaluated or Tested, then name the AI helper and how many questions you used.',
            'Add how you kept it fair (a written rubric, held-out questions) and the result with its limit, such as too close to call.',
          ],
          solution: 'Evaluated an AI study helper on 20 chemistry practice questions using a written rubric and a held-out set of 10; found the improved instruction raised the score from 6 to 7 right, too close to call. Wrote a one-page report on where to trust the tool.',
          review: 'Look for: a strong verb, a real number, how the test was kept fair, and an honest statement of the result.',
          after: 'That line is true, specific and checkable. An interviewer can ask about every part of it, and you can answer.',
        },
      },
      { say: 'In an interview, tell the project as a short story. A standard way is four beats: situation, task, action and result. About a minute is right.' },
      {
        say: 'Here is the shape. Say it out loud once or twice and it will come easily, because it is a story of something you really did.',
        board: {
          title: 'Your minute: S-T-A-R',
          lines: [
            'Situation: I wanted to know when to trust an AI study helper',
            'Task: test it fairly on my own coursework',
            'Action: 20 questions, key first, held-out set, error log',
            'Result: the number, its limit, and what I would do next',
          ],
        },
      },
      {
        solve: {
          title: 'How long is your story?',
          prompt: 'You speak at about 130 words a minute. Your written story is 195 words. How many seconds will it take to say?',
          answer: 90,
          unit: 'seconds',
          hints: [
            'First find the minutes: 195 ÷ 130.',
            '195 ÷ 130 = 1.5 minutes. Multiply by 60.',
          ],
          solution: '195 ÷ 130 = 1.5 minutes. 1.5 × 60 = 90 seconds. That is a minute and a half, a little long for "about a minute", so trim a few sentences.',
          after: 'Ninety seconds. Cut one sentence and you are near a minute. Practicing out loud is how you find where to cut.',
        },
      },
      { say: 'And where next? You now have a method: a fair test. Every next course in this field builds on one idea you have already used.' },
      {
        say: 'Here is a path. The first three are in this very hall. The last two are free, and many people start there.',
        board: {
          title: 'What to learn next',
          lines: [
            'AI 202: how a model learns, with real scores',
            'AI 302: how language models work, and prompting',
            'AI 303: bias, privacy and safety in depth',
            'Free: Google’s Machine Learning Crash Course',
            'Free: Kaggle Learn’s intro courses',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you would say in an interview about what this project taught you.',
          example: 'It taught me to write the answer key and the success bar first, and to report a small test’s result with its size beside it.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes the class. You can tell the families of AI apart, test a model honestly, and check a tool before you trust it. Well done.' },
    ],
    recap: [
      'A one-page report puts the result first, then the test in numbers, plain against improved on held-out questions, the error types, and the limits.',
      'An honest headline gives both counts, says they are held-out, and admits when the gap is too small to trust.',
      'A résumé line starts with a verb, says what you tested and how you kept it fair, and gives a number. Never claim you built the AI.',
      'Tell it as situation, task, action, result in about a minute, and practice it out loud. Then choose your next course.',
    ],
    words: [
      { term: 'portfolio', means: 'a place where your finished work is kept so others can find it and read it' },
      { term: 'headline result', means: 'the one-line result at the top of a report' },
      { term: 'STAR', means: 'situation, task, action, result: a four-beat way to tell a work story' },
      { term: 'résumé bullet', means: 'one or two lines that name what you did, how, and a number' },
    ],
    homework: {
      deed: 'Write the report, the résumé line and your one-minute story, and share them',
      how: '1. Write the one-page report: result line first, then the task and test in numbers, plain vs improved on the held-out ten, error type counts, limits, and what you would trust the tool for. Leave out copied questions and any private details. 2. Save it as a PDF or shared document with a title and the date. 3. Write your résumé line (a verb, what, how, a number) and add it to your résumé. 4. Write your story in four beats, say it out loud twice, and time it. 5. Send the report to one real person (a classmate, a teacher or a friend) and ask what they would want to know that it does not say. Keep your sheet and notes.',
      link: 'https://developers.google.com/machine-learning/crash-course',
    },
  },
];

export const EXAM = [
  {
    ask: 'A company’s fraud tool blocks any purchase over $5,000 from a new device. A manager wrote that rule, and no data was used. What kind of system is this?',
    replies: ['Rule-based', 'Generative AI', 'Machine learning', 'A neural network'],
    right: 0,
    why: 'A person wrote the rule and the machine applies it. Nothing was learned from examples and nothing new is generated.',
  },
  {
    ask: 'A system was shown 10,000 resumes labeled "hired" or "not hired" and now scores new resumes. Which family is this, and what is the label?',
    replies: ['Rule-based; the score', 'Machine learning; hired or not hired', 'Generative; the resume', 'Search; the resume'],
    right: 1,
    why: 'It learned a pattern from labeled examples, which is machine learning. The label is the answer attached to each example: hired or not hired.',
  },
  {
    ask: 'Breadth-first search on a road map first reaches the goal at layer 5. What is guaranteed?',
    replies: ['The route is the shortest in miles', 'Exactly one route has 5 roads', 'No route has fewer than 5 roads', 'The goal is 5 miles away'],
    right: 2,
    why: 'Layers are counted in roads. Any route with fewer roads would have shown up in an earlier layer. Miles are not counted.',
  },
  {
    ask: 'Max picks branch A (leaves 2 and 9), B (leaves 5 and 6) or C (leaves 4 and 8). Min then picks the leaf. Using minimax, what is the value of the game for Max?',
    replies: ['9', '8', '6', '5'],
    right: 3,
    why: 'Min takes the lowest leaf in each branch: A gives 2, B gives 5, C gives 4. Max picks the best of those, B, worth 5.',
  },
  {
    ask: 'Why can a program not simply search every possible game of chess to the end?',
    replies: ['The rules are too complicated to write', 'Chess has no goal state', 'The number of positions multiplies with every move', 'Search only works on mazes'],
    right: 2,
    why: 'With about 35 choices a move, the tree grows by multiplication. Even 200 million positions a second cannot finish it, so engines cut away poor lines.',
  },
  {
    ask: 'Training examples: 1 → A, 2 → A, 8 → B, 9 → B. Using the nearest example, what is the label for 7?',
    replies: ['B', 'There is not enough data', 'A', 'Half A and half B'],
    right: 0,
    why: 'The distances to 1, 2, 8 and 9 are 6, 5, 1 and 2. The nearest is 8, which is labeled B.',
  },
  {
    ask: 'A model scores 100% on its training examples and 62% on a test set. What is the best explanation?',
    replies: ['The test set is broken', 'The test set is too large', 'It needs more training time', 'It has memorized the training data'],
    right: 3,
    why: 'A big gap between training and test scores is the sign of memorizing, called overfitting. The test score shows how it handles new cases.',
  },
  {
    ask: 'A neuron has inputs (2, 5), weights (3, −1) and bias −2. What is its sum?',
    replies: ['1', '−1', '13', '9'],
    right: 1,
    why: 'Multiply and add: 3 × 2 = 6 and −1 × 5 = −5, so 6 − 5 = 1. Then the bias: 1 − 2 = −1. The sum is −1.',
  },
  {
    ask: 'During training, a network’s answer is wrong. What does the learning loop do next?',
    replies: ['It nudges the weights to shrink the error', 'It adds a new rule by hand', 'It deletes the example', 'It stops, since the model is finished'],
    right: 0,
    why: 'The error is measured and every weight is nudged a little to reduce it. That step, repeated over many examples, is how a network learns.',
  },
  {
    ask: 'A chat assistant cites a court case with a name, a date and a quote. A lawyer cannot find it. What most likely happened?',
    replies: ['The case was sealed', 'The lawyer’s database is old', 'The model produced plausible text that was not real', 'The model searched the wrong year'],
    right: 2,
    why: 'Language models generate likely-sounding text and can invent citations. Check names, quotes and sources against the real record.',
  },
  {
    ask: 'Roads: P–Q, P–R, Q–T, R–S, S–T, T–U. Searching breadth-first from P, how many roads are in the fewest-roads route to U?',
    replies: ['2', '3', '4', '5'],
    right: 1,
    why: 'Layer 0: P. Layer 1: Q, R. Layer 2: T (from Q) and S (from R). Layer 3: U (from T). U first appears in layer 3, so the route has 3 roads.',
  },
  {
    ask: 'A test set has 200 emails, 150 of them not spam. A model gets 156 right. How does it compare with the baseline?',
    replies: ['It scores 78%, far above the 25% baseline', 'It scores 78%, which is below the 75% baseline', 'It scores 78%, only 3 points above the 75% baseline', 'It cannot be compared with a baseline'],
    right: 2,
    why: 'Always guessing "not spam" scores 150 ÷ 200 = 75%. The model scores 156 ÷ 200 = 78%, only 3 points better, so whether it is worth building depends on the cost of its mistakes.',
  },
  {
    ask: 'A model predicts which customers will cancel and scores 99% on its test. One input is "date the account was closed". What is the likely problem?',
    replies: ['That column leaks the answer, because it exists only for customers who already left', 'The test set is too large', 'The model is too simple', 'Dates cannot be used in a model'],
    right: 0,
    why: 'A close date is known only after someone has left, so the model is reading the answer. Remove columns you would not have at decision time, then re-test.',
  },
  {
    ask: 'A model has 3% error on its training data and 25% error on held-out data. What is the best first fix?',
    replies: ['Train it for longer', 'Test it on the training data instead', 'Remove the held-out set', 'Get more varied examples or use a simpler model'],
    right: 3,
    why: 'A wide gap means it memorized the training data. More varied examples, a simpler model or stopping sooner help. Training longer makes memorizing worse.',
  },
  {
    ask: 'A neuron fires (outputs 1) when its sum is above 0. Inputs are (1, 1), weights are (2, −1) and the bias is −1.5. What does it output?',
    replies: ['1, because the weights add to 1', '0, because the sum is 2 − 1 − 1.5 = −0.5', '1, because 2 is larger than 1', '0, because any negative bias silences it'],
    right: 1,
    why: 'Sum = 2 × 1 + (−1) × 1 + (−1.5) = −0.5. That is not above 0, so it outputs 0. A negative bias does not silence a neuron by itself; the whole sum decides.',
  },
  {
    ask: 'In a pilot, a tool scores 94%, but some of its mistakes are unapproved promises sent straight to customers. What is the best recommendation?',
    replies: ['Use it for drafts only, with a person approving each message before it is sent', 'Launch it fully, since 94% is high', 'Reject AI for this task forever', 'Wait until it reaches 100%'],
    right: 0,
    why: 'A mistake that reaches a customer costs more than one caught inside the team. Keep a person approving messages, and look at the kind of mistake as well as the score.',
  },
  {
    ask: 'A table has dates like 04/05/2024 from offices in the U.S. and Germany. What is the safest first step?',
    replies: ['Assume all of them are U.S. format', 'Drop the date column', 'Guess each date from its size', 'Ask each source which format it uses, convert to one format and note it'],
    right: 3,
    why: 'The same text can mean April 5 or May 4. Ask each source, convert everything to one format, and record the change in your data notes so others can trust it.',
  },
  {
    ask: 'On a 50-question test, Tool A gets 41 right and Tool B gets 44. What should you tell your boss?',
    replies: ['Tool B is clearly better', 'Tool A is better, since it ran first', 'The gap is only 3 questions: check the kinds of mistakes and test more cases', 'Neither tool can be tested'],
    right: 2,
    why: 'A three-question gap on a small test is within what luck can change. Say so, compare the kinds of mistakes, and add cases before choosing.',
  },
  {
    ask: 'At work you want an AI assistant to summarize notes that mention a coworker’s medical leave. What should you do first?',
    replies: ['Paste them, since the summary is short', 'Remove the private details or check that the tool is approved for them before pasting', 'Paste them and delete the chat afterward', 'Ask the assistant if it is allowed'],
    right: 1,
    why: 'Private details such as health information should not go into a tool unless your employer has approved it for that. Leave them out, or ask first.',
  },
  {
    ask: 'In your project you wrote your improved instruction by reading the mistakes on all 20 questions, then scored it on the same 20. What is wrong?',
    replies: ['Nothing; more data is always better', 'Twenty questions are too many to score', 'The instruction was tuned on the same questions it was scored on, so the score is not honest', 'The plain version should have been skipped'],
    right: 2,
    why: 'That is peeking. Questions used to shape the instruction cannot honestly score it. Tune on a practice set and score once on held-out questions.',
  },
];
