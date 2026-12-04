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
];
