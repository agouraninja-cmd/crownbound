// AI 304 — Building AI Products. Professor Ishaan Vaidyanathan, the Thinking
// Engine (the Lattice, Coppercrown). Choosing a problem AI is good for, evals,
// designing for mistakes with people in the loop, and launch: cost, speed,
// monitoring and feedback. Stations: 0 the demonstration table, 1 the training
// bench (Tavita; dials and curves), 2 the crystal lattice (Linh, the
// evaluator). The slate runs JavaScript: a pass-rate scorer for an eval and a
// cost calculator. Prices in the lessons are examples, never current prices.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ai304-1',
    title: 'Choosing a Problem AI Is Actually Good For',
    minutes: 13,
    goals: [
      'Decide whether a task needs AI, rules or a person',
      'Use a checklist: fuzzy task, messy input, affordable errors, easy to check',
      'Work out the accuracy an AI feature needs before it is worth building',
    ],
    steps: [
      {
        say: 'Welcome to AI 304. Most AI projects fail before the first line of code, because the problem was the wrong one. Today we learn to pick well.',
        board: {
          title: 'AI 304 · Lesson 1: Choosing the problem',
          lines: [
            'Start from the problem, not the model',
            'Ask: could simple rules do it?',
            'Ask: what does a wrong answer cost?',
            'Ask: can a person check the result quickly?',
          ],
        },
      },
      { say: 'A team says, “let’s add AI”. That is a solution looking for a problem. Start with a task people really do, and ask where it hurts.' },
      { say: 'First question: do you need AI at all? If a rule, a lookup or a query does the job, use that. It is cheaper, faster, and never makes things up.' },
      { say: 'Sales tax? A formula. Is this email from my boss’s address? A lookup. Make sense of 200 messy customer reviews? Now a language model earns its place.' },
      {
        say: 'AI fits when the task is fuzzy, the input is messy, and some mistakes are affordable. Here is the checklist.',
        board: {
          title: 'Is it a good AI problem?',
          lines: [
            'Fuzzy: rules would be endless (language, images, taste)',
            'Messy input: free text, photos, audio',
            'Errors affordable: a wrong answer is cheap or catchable',
            'Easy to check: faster to verify than to produce',
            'Volume: enough tasks that saved minutes add up',
          ],
        },
      },
      { say: 'The fourth line is the secret. Checking a drafted reply takes less time than writing one. Checking is cheaper than creating. That is where AI shines.' },
      {
        say: 'Now the other side: who gets a loan, or an emergency bed? Errors there are costly and fall on people.',
        board: {
          title: 'Where AI only assists',
          lines: [
            'Loans, hiring, parole, medical triage',
            'Errors cost a lot and fall on people',
            'Hard for anyone to check quickly',
            'AI informs; a person decides and answers for it',
          ],
        },
      },
      {
        check: {
          ask: 'Which task fits an AI feature best?',
          replies: ['Drafting first replies to support emails, for agents to edit', 'Computing shipping cost from a weight table', 'Deciding alone which patient is seen first', 'Checking a password against the stored hash'],
          right: 0,
          why: 'Drafting is fuzzy, the input is messy text, and an agent checks it fast. The table and the hash are exact rules. The triage decision is too costly to leave to a model alone.',
        },
      },
      { say: 'Ask who reads the result, too. If it goes straight to a customer, errors are public. If a teammate reviews it first, errors stay private and cheap.' },
      { say: 'Before you build, set a baseline. What does the job cost today in minutes and mistakes? What would a script or a search page do? Beat that.' },
      {
        say: 'Then put a number on it. A feature’s value is the time saved when it is right, minus the time lost when it is wrong.',
        board: {
          title: 'The break-even accuracy',
          lines: [
            'value per task = p × (saved) − (1 − p) × (lost)',
            'p = how often the AI is right',
            'Saves 4 min when right; costs 10 min extra when wrong',
            'Break-even: 4p = 10 × (1 − p), so p = 10 ÷ 14 ≈ 0.71',
            'Below 71% right, this feature loses time',
          ],
        },
      },
      {
        solve: {
          title: 'How accurate must it be?',
          prompt: 'A drafting tool saves 3 minutes on a task when it is right, and costs 9 minutes of cleanup when it is wrong. At what accuracy, in percent, does it break even?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Break-even means 3 × p equals 9 × (1 − p).',
            '3p = 9 − 9p, so 12p = 9.',
          ],
          solution: '3p = 9(1 − p) gives 3p = 9 − 9p, so 12p = 9 and p = 0.75. Below 75% right the tool loses time. Measuring real accuracy is the next lesson.',
          after: 'Accuracy alone is not the point. The cost of the misses decides.',
        },
      },
      {
        lab: {
          title: 'Sorting the task cards',
          at: 1,
          intro: 'Come to the training bench. Tavita has a stack of task cards from real teams. Sort each one: AI, simple rules, or a person.',
          steps: [
            {
              do: 'Place “sort receipts into expense categories”',
              see: 'Tavita: “Messy text, lots of volume, and a wrong category is a quick fix. AI, with a weekly spot check.”',
            },
            {
              do: 'Place “add sales tax to an order”',
              see: 'Tavita slides it to the rules pile: “One formula, the same answer every time. A model would only add risk.”',
            },
            {
              do: 'Place “decide who gets the last urgent hospital bed”',
              ask: 'Where does this card go?',
              replies: ['AI decides alone', 'AI informs, a clinician decides', 'Flip a coin'],
              right: 1,
              why: 'The cost of an error is high and falls on a person. A model can bring up information, but a trained person must decide and answer for it.',
            },
            {
              do: 'Ask Tavita how he tests an idea cheaply',
              see: 'Tavita: “I play the AI myself. For a week I answer 50 real requests by hand in a spreadsheet and see if people want the result. If they do not, we saved months.”',
            },
          ],
          record: 'In your own words: why do the cost of a wrong answer and the ease of checking matter more than how clever the model is?',
          after: 'Pick the problem first. The model comes second.',
        },
      },
      { say: 'Write your success measure now: minutes saved, tickets closed, mistakes per hundred. If you cannot measure it, you cannot tell whether it worked.' },
      {
        check: {
          ask: 'A tool saves 2 minutes when right and costs 8 when wrong. It is right 85% of the time. Is it worth it?',
          replies: ['No: it is wrong too often', 'Yes: 0.85 × 2 − 0.15 × 8 = +0.5 minutes per task', 'No: 2 is less than 8', 'Yes: any tool above 50% is worth it'],
          right: 1,
          why: 'Value per task is 1.7 − 1.2 = +0.5 minutes. Break-even here is 80%, so 85% is over the line, though not by much.',
        },
      },
      {
        note: {
          prompt: 'List three tasks from your own life or work. For each, say AI, rules or a person, and give one reason.',
          example: 'Sorting my email into folders: rules for senders, AI for the rest. Choosing a doctor: me. Summarizing meeting notes: AI draft, I check it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you picked a good problem and built a first version. How do you know it is good enough to ship? You measure it. Evals.' },
    ],
    recap: [
      'Start from the problem. If a rule, a lookup or a query does the job, use it instead of AI.',
      'AI fits tasks that are fuzzy, with messy input, affordable errors, results that are easy to check, and enough volume.',
      'Where errors are costly and hard to check, the AI informs and a person decides.',
      'Break-even accuracy comes from p × saved = (1 − p) × lost. Set a baseline and a success measure before you build.',
    ],
    words: [
      { term: 'baseline', means: 'how the job is done today, or by a simple method, that your AI feature must beat' },
      { term: 'verification', means: 'checking a result; for many tasks it is far cheaper than producing it' },
      { term: 'break-even accuracy', means: 'the accuracy at which time saved equals time lost to errors' },
      { term: 'human in the loop', means: 'a person who reviews, approves or decides what the AI produces' },
      { term: 'success measure', means: 'the number you will use to say whether a feature worked' },
    ],
    homework: {
      deed: 'Score three tasks as AI, rules or a person',
      how: 'Choose three tasks you or a team you know actually do. For each, answer the five checklist questions (fuzzy, messy input, affordable errors, easy to check, volume), write AI, rules or person, and compute the break-even accuracy for the best one using your own guess of minutes saved and lost. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ai304-2',
    title: 'Evals: Measuring Quality Before You Ship',
    minutes: 14,
    goals: [
      'Build an eval set with typical, edge and adversarial cases, and score it',
      'Read a pass rate with its margin of error, and slice results by kind of case',
      'Avoid fooling yourself: keep a test set aside and read the failures',
    ],
    steps: [
      {
        say: 'You built something. Is it good? Many teams try a few examples and nod. That is a vibe, and vibes do not survive the next model update.',
        board: {
          title: 'AI 304 · Lesson 2: Evals',
          lines: [
            'An eval: test cases plus a way to score them',
            'Run it on every change',
            'Numbers beat impressions',
            'It tells you if you improved or broke something',
          ],
        },
      },
      { say: 'An eval is a set of test cases and a scoring method. Each case has an input and a sense of what a good answer is. Think of unit tests for AI.' },
      { say: 'Where do cases come from? Real user inputs, once you have them. Before launch, write them yourself or ask the people who do the job today.' },
      {
        say: 'Start with 50 to 100 cases. Mix easy, typical, tricky and adversarial ones, and tag each so you can slice results later.',
        board: {
          title: 'What goes in an eval set',
          lines: [
            'Typical: the everyday request, most of the set',
            'Edge: very short, very long, messy, misspelled',
            'Adversarial: tries to break the rules',
            'Known failures: every bug you saw becomes a case',
            'Tag each case: topic, difficulty',
          ],
        },
      },
      {
        say: 'Scoring comes in three kinds. Exact checks are cheap, fast and fully reliable. The others take more care.',
        board: {
          title: 'Three ways to score',
          lines: [
            'Exact check: code compares (valid JSON, ID present)',
            'Model grader: another model scores against a rubric',
            'Human review: slowest and best, for what matters',
            'Calibrate the cheap ones against the careful ones',
          ],
        },
      },
      { say: 'A model grader scores tone or helpfulness against a rubric. Fast, but check it against human grades: graders can favor longer answers.' },
      { say: 'Human review is slowest and best. Use it to calibrate the cheaper methods, and read the failures yourself. Ten failures teach more than a score.' },
      {
        say: 'Results come as a pass rate. But how sure are you? A small set is noisy. A rough 95% margin of error has a short formula.',
        board: {
          title: 'Margin of error on a pass rate',
          lines: [
            'margin ≈ 1.96 × √( p × (1 − p) / n )',
            'p = 0.80, n = 100: √0.0016 = 0.04',
            '1.96 × 0.04 ≈ 0.078, so about ±8 points',
            'n = 400: about ±4 points',
            'Four times the cases, half the margin',
          ],
        },
      },
      {
        solve: {
          title: 'How sure is the score?',
          prompt: 'A prompt passes 90 of 100 cases, so p = 0.9. Using margin = 1.96 × √(p × (1 − p) / n), what is the margin of error in percentage points?',
          answer: 5.9,
          tolerance: 0.2,
          unit: 'percentage points',
          hints: [
            'p × (1 − p) = 0.9 × 0.1 = 0.09. Divide by 100 to get 0.0009.',
            'The square root of 0.0009 is 0.03. Multiply by 1.96.',
          ],
          solution: '0.9 × 0.1 = 0.09; ÷ 100 = 0.0009; square root = 0.03; × 1.96 = 0.0588, about 5.9 points. So “90%” really means somewhere around 84 to 96%.',
          after: 'A pass rate is an estimate, not a fact. Always say how many cases stand behind it.',
        },
      },
      { say: 'So when prompt A scores 78 and prompt B scores 84 on 100 cases, a 6-point gap is inside the noise. You cannot yet say B is better.' },
      { say: 'Compare case by case. If B fixed 9 cases and broke 3, that is stronger than the totals. And always read the cases B broke.' },
      {
        lab: {
          title: 'Slicing the results',
          at: 2,
                intro: 'Come to the crystal lattice. Linh has run 500 questions with known answers. The score looks good, and she will show you why that is not enough.',
          steps: [
            {
              do: 'Read the overall pass rate',
              see: 'The lattice glows 82% green. Linh: “A manager would say ship it.”',
            },
            {
              do: 'Slice by question type',
              see: 'Billing: 95%. Shipping: 90%. Dates and deadlines: 55%. The dates crystals are a patch of red in a green field.',
            },
            {
              do: 'Decide where to work',
              ask: 'What should the team do first?',
              replies: ['Nothing; 82% is good enough', 'Study the dates failures and add more dates cases', 'Remove the dates questions from the set'],
              right: 1,
              why: 'The average hid a weak spot. Read the failing cases, find the pattern, fix it and add more cases of that kind. Dropping them would only hide the problem.',
            },
            {
              do: 'Check the model grader against Linh’s own grading',
              see: 'On 30 answers she graded by hand, the model grader agrees on 27. The 3 it got wrong were all short, correct answers it marked down. She notes it favors long ones.',
            },
          ],
          record: 'In your own words: why can a good overall score hide a bad product?',
          after: 'Slice the results. The weak spot is where users will find you.',
        },
      },
      { say: 'One rule above the rest. Never tune on the cases you report. Keep a held-out test set, as in AI 202. Otherwise your score flatters you.' },
      { say: 'And an eval is never finished. Every real failure after launch becomes a new case. The set grows as the product does.' },
      {
        code: {
          title: 'Score an eval run',
          kind: 'js',
          prompt: 'Finish `passRate(results)`. Each result is `{ expected, got }`. A case passes when `got`, trimmed and in lower case, equals `expected`, trimmed and in lower case. Return the share that pass, from 0 to 1.',
          starter: 'function passRate(results) {\n  // count the cases where the answers match, then divide\n  return 0;\n}\n\nconsole.log(passRate([\n  { expected: \'Paris\', got: \'paris \' },\n  { expected: \'Rome\', got: \'Milan\' },\n]));',
          tests: [
            { name: 'Half pass', run: 'passRate([{ expected: "Paris", got: "paris " }, { expected: "Rome", got: "Milan" }])', expect: 0.5 },
            { name: 'All pass, ignoring case and spaces', run: 'passRate([{ expected: "A", got: " a" }, { expected: "B", got: "B" }, { expected: "C", got: "c" }])', expect: 1 },
            { name: 'None pass', run: 'passRate([{ expected: "yes", got: "no" }])', expect: 0 },
            { name: 'Three of four', run: 'passRate([{ expected: "1", got: "1" }, { expected: "2", got: "2" }, { expected: "3", got: "3" }, { expected: "4", got: "5" }])', expect: 0.75 },
          ],
          hints: [
            'Use results.filter(...) with a test that compares the trimmed, lower-cased strings.',
            'Return the length of the filtered list divided by results.length.',
          ],
          solution: 'function passRate(results) {\n  const norm = (s) => s.trim().toLowerCase();\n  const passed = results.filter((r) => norm(r.got) === norm(r.expected));\n  return passed.length / results.length;\n}\n\nconsole.log(passRate([\n  { expected: \'Paris\', got: \'paris \' },\n  { expected: \'Rome\', got: \'Milan\' },\n]));',
          after: 'Real eval tools add graders, slices and history. The core is this loop.',
        },
      },
      {
        check: {
          ask: 'Which of these is an exact check, with no model grader needed?',
          replies: ['Is the reply friendly?', 'Does the reply contain the order number from the input?', 'Is the summary faithful?', 'Is the advice wise?'],
          right: 1,
          why: 'Whether a string appears can be checked by code, instantly and reliably. Friendliness, faithfulness and wisdom need a rubric, a model grader or a person.',
        },
      },
      {
        check: {
          ask: 'A team edits a prompt until all 50 cases pass, then reports “100% quality”. What is wrong?',
          replies: ['Nothing; 100% is the goal', 'It tuned to those cases; new cases will likely do worse', 'Fifty cases is too many', 'Prompts cannot be edited'],
          right: 1,
          why: 'Tuning to the cases you report is like studying the exam. Keep a test set the prompt never sees, and report that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an eval better than trying a few examples?',
          look: ['cases', 'score', 'number', 'change', 'compare', 'regression', 'weak'],
          model: 'An eval runs the same set of cases on every change and gives a score, so you can compare versions, see whether a change helped or broke something, and find weak spots. A few examples are a few anecdotes, and they miss patterns.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: even with a good eval, the model will be wrong sometimes. Design for that. People in the loop.' },
    ],
    recap: [
      'An eval is test cases plus a scoring method, run on every change. Mix typical, edge, adversarial and known-failure cases.',
      'Score with exact checks where you can, model graders for judgment (checked against humans), and human review for what matters.',
      'A pass rate has a margin of error, about 1.96 × √(p(1 − p)/n). Slice by kind of case to find weak spots.',
      'Keep a test set aside, read the failures, and turn every real failure into a new case.',
    ],
    words: [
      { term: 'eval', means: 'a set of test cases plus a scoring method, used to measure an AI system’s quality' },
      { term: 'pass rate', means: 'the share of eval cases a system gets right' },
      { term: 'margin of error', means: 'how far a measured rate could plausibly sit from the true one' },
      { term: 'model grader', means: 'another model that scores answers against a rubric' },
      { term: 'slice', means: 'results for one kind of case, such as one topic or difficulty' },
      { term: 'regression', means: 'a change that breaks something that used to work' },
    ],
    homework: {
      deed: 'Build and run a 20-case eval',
      how: 'Pick a task you give a chatbot. In a spreadsheet, write 20 inputs with columns for the expected answer, a tag (typical, edge or tricky), and the answer from two versions of your prompt. Mark each pass or fail, compute each version’s pass rate, and note one pattern in the failures. About 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ai304-3',
    title: 'Designing for Mistakes: People in the Loop',
    minutes: 13,
    goals: [
      'Match how much a person must be involved to the cost and reversibility of an error',
      'Use design patterns that make mistakes visible, cheap and fixable',
      'Spot and reduce automation bias in human review, and count the errors a design lets through',
    ],
    steps: [
      {
        say: 'Here is a promise I can keep. Your model will be wrong sometimes. Good design assumes it, and makes mistakes visible, cheap and fixable.',
        board: {
          title: 'AI 304 · Lesson 3: Designing for mistakes',
          lines: [
            'Mistakes are certain; harm is optional',
            'Make errors visible: sources, quotes, checks',
            'Make errors cheap: drafts, undo, small steps',
            'Keep a person where it matters',
          ],
        },
      },
      { say: 'Start with the shape of the feature. A model that suggests is safer than one that acts. A draft a person sends beats an email sent on their behalf.' },
      { say: 'For each action ask two questions. How bad is it if wrong? Can it be undone? A reminder is mild. Refunding $5,000 is neither mild nor easy to reverse.' },
      {
        say: 'Match the person’s role to the risk. The more costly or irreversible the action, the more a person must be in charge.',
        board: {
          title: 'Match the human to the risk',
          lines: [
            'Low risk, reversible: AI acts; sample and audit',
            'Medium: AI drafts; a person approves',
            'High or irreversible: a person decides; AI informs',
            'Always: an easy undo and a way to escalate',
          ],
        },
      },
      { say: 'Make errors visible. Show the sources behind an answer and highlight the quote. A user can check in seconds what they would never go and look up.' },
      { say: 'Be careful with confidence. A model’s “I’m 95% sure” is not a reliable gauge. Better signals: retrieval score, agreement across tries, a rule check.' },
      { say: 'Validate outputs with ordinary code. Asked for JSON? Parse it. A refund must be under $100? Check that in code. Plain software is a superb safety net.' },
      {
        check: {
          ask: 'An assistant fills in expense reports and submits them. Which change best reduces the harm of its errors?',
          replies: ['A confident tone in its messages', 'A preview the user approves before it submits', 'A bigger model', 'A longer prompt'],
          right: 1,
          why: 'A preview turns an action into a draft the person controls. A bigger model would be wrong less often, but still sometimes, and the errors would still go out.',
        },
      },
      { say: 'Now a trap: automation bias. When the AI is right 98% of the time, reviewers stop reading and click approve. The human becomes a rubber stamp.' },
      {
        say: 'Fixes exist. The aim is to keep the person’s judgment switched on.',
        board: {
          title: 'Keeping review honest',
          lines: [
            'Show the evidence beside the suggestion',
            'Reviewer decides first, then sees the AI’s pick',
            'Seed known-wrong cases; measure who catches them',
            'Rotate reviewers; watch for very fast approvals',
          ],
        },
      },
      { say: 'Plan for the model failing outright: a timeout, a refusal, nonsense. Every feature needs a fallback: a plain form, a human queue, an honest message.' },
      { say: 'Give users a voice. A thumbs down, a report link, a way to correct the answer. Those signals tell you where the product is weak.' },
      {
        lab: {
          title: 'Three refund assistants',
          at: 0,
                intro: 'Come to the demonstration table. Three refund assistants stand side by side. Each gets the same wrong policy answer. Watch what happens.',
          steps: [
            {
              do: 'Run design A: it issues refunds on its own',
              see: 'The assistant misreads the policy and refunds $400 for an item that was not eligible. Nobody sees it until a monthly audit.',
            },
            {
              do: 'Run design B: it drafts, and an agent clicks Approve',
              see: 'The agent has approved 98 of the last 100 drafts. The wrong one comes up, only the answer is shown, and the agent approves it.',
            },
            {
                    do: 'Run design C: draft, quote and order data side by side',
              see: 'The draft shows the quote it relied on. The agent sees the quote says 30 days, and the order is 45 days old. Refunds over $100 also need a second look, and there is an undo for a day.',
            },
            {
              do: 'Compare the designs',
              ask: 'Which design stops the wrong refund, and why?',
              replies: ['A: the model is accurate enough', 'B: a person is in the loop', 'C: evidence is visible and the risky case gets a second look'],
              right: 2,
              why: 'In B the person is there, but has nothing to check against. C puts the evidence next to the suggestion, adds a second look for big amounts, and makes the action reversible.',
            },
          ],
          record: 'In your own words: why is “a person approves it” not enough on its own?',
          after: 'A person in the loop helps only if they can really check. Design for that.',
        },
      },
      {
        say: 'Sometimes you can count the errors a design lets through. Send what the model is sure about straight through, and route the rest to a person.',
        board: {
          title: 'Counting escaped errors',
          lines: [
            '1,000 cases. 800 auto-handled at 97% right',
            '200 sent to people who are 99% right',
            'Auto errors: 800 × 0.03 = 24',
            'Human errors: 200 × 0.01 = 2',
            'Total wrong: 26, which is 2.6% of the cases',
          ],
        },
      },
      {
        solve: {
          title: 'Errors that slip through',
          prompt: 'Of 2,000 cases, 1,500 are handled automatically at 96% accuracy. The other 500 go to people who are right 99% of the time. How many cases end up wrong?',
          answer: 65,
          hints: [
            'Automatic errors: 1,500 × 0.04. Human errors: 500 × 0.01.',
            '60 plus 5.',
          ],
          solution: 'Automatic errors: 1,500 × 0.04 = 60. Human errors: 500 × 0.01 = 5. In all, 65 cases are wrong, which is 3.25% of 2,000.',
          after: 'Look at where the errors live. Most of them are in the automatic lane, so that is where to improve.',
        },
      },
      {
        check: {
          ask: 'Reviewers approve 99% of the AI’s suggestions without changes. What is the best response?',
          replies: ['Celebrate; the AI is nearly perfect', 'Check whether reviewers are really checking, with known-wrong test cases', 'Remove the reviewers', 'Make the approve button bigger'],
          right: 1,
          why: 'A very high approval rate could mean excellent output or rubber-stamping. Seeded bad cases tell you which. The answer decides whether the review step has value.',
        },
      },
      {
        note: {
          prompt: 'Pick an AI feature you use. Name its worst realistic mistake and write three design features that would make that mistake visible, cheap or fixable.',
          example: 'A meeting-notes tool might assign a task to the wrong person. Show who said it with a timestamp, let me edit before sending, and keep the list editable afterward.',
        },
      },
      { pause: PAUSE },
      { say: 'Good design is often boring: previews, confirm buttons, undo. None of it is clever. All of it keeps a model’s bad day from becoming a customer’s.' },
      { say: 'Last topic next time: you ship. What does it cost, how fast is it, and how do you know it is still working?' },
    ],
    recap: [
      'Plan for the model being wrong. Suggesting is safer than acting, and drafts beat sent messages.',
      'Match the person’s role to the cost and reversibility of the error: act and audit, draft and approve, or a person decides.',
      'Show evidence, validate with code, give users undo and a way to report, and keep a fallback for when the model fails.',
      'Beware automation bias. Test review with known-wrong cases, and count the errors your design lets through.',
    ],
    words: [
      { term: 'human in the loop', means: 'a person who checks, approves or decides what an AI system produces' },
      { term: 'automation bias', means: 'the habit of trusting a machine’s suggestion and checking it less as it proves right' },
      { term: 'fallback', means: 'what the feature does when the model fails, such as a form or a human queue' },
      { term: 'escalation', means: 'handing a case from the AI to a person, usually when it is risky or unclear' },
      { term: 'reversible', means: 'able to be undone, which makes a mistake cheaper' },
    ],
    homework: {
      deed: 'Design the mistake-proofing for one AI feature',
      how: 'Choose an AI feature, real or imagined. On one page, write its worst realistic error, sketch the screen with three protective features (evidence shown, a person approving, an undo), and say which risk level it is and why. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ai304-4',
    title: 'Launch: Cost, Speed, Monitoring and Feedback',
    minutes: 14,
    goals: [
      'Estimate the cost of an AI feature from tokens and price',
      'Explain latency, p95 and what shortens a wait',
      'Monitor a live feature and turn failures back into evals',
    ],
    steps: [
      {
        say: 'Launch day is the start, not the finish. Four things to watch: cost, speed, quality and what users do. Today we learn to count and watch all four.',
        board: {
          title: 'AI 304 · Lesson 4: Launch',
          lines: [
            'Cost: tokens × price × volume',
            'Speed: time to first word, and total time',
            'Quality: sampled and measured, always',
            'Feedback: failures become eval cases',
          ],
        },
      },
      { say: 'Cost first. Models bill by the token, with input and output priced separately, per million tokens. Output usually costs more per token.' },
      {
        say: 'Cost per request is input tokens times the input price, plus output tokens times the output price. Then multiply by volume.',
        board: {
          title: 'Cost per request (example prices)',
          lines: [
            'Example: $3 per 1M input tokens, $15 per 1M output',
            'A request: 1,200 tokens in, 300 tokens out',
            'In: 1,200 × 3 ÷ 1,000,000 = $0.0036',
            'Out: 300 × 15 ÷ 1,000,000 = $0.0045',
            'Total: $0.0081 per request',
          ],
        },
      },
      { say: 'Those prices are made up for practice. Real prices vary by model and change often. Check the provider’s pricing page, and use real token counts.' },
      {
        solve: {
          title: 'A month’s bill',
          prompt: 'Each request has 2,000 input tokens and 500 output tokens. Prices: $3 per million input, $15 per million output. How many dollars for 20,000 requests a month?',
          answer: 270,
          unit: 'dollars',
          hints: [
            'One request: 2,000 × 3 ÷ 1,000,000 = $0.006 in, and 500 × 15 ÷ 1,000,000 = $0.0075 out.',
            'One request costs $0.0135. Multiply by 20,000.',
          ],
          solution: 'Input: 2,000 × $3 ÷ 1,000,000 = $0.006. Output: 500 × $15 ÷ 1,000,000 = $0.0075. Per request $0.0135. Times 20,000 is $270.',
          after: 'A few cents a request sounds tiny until you multiply by a million requests.',
        },
      },
      { say: 'To cut cost: shorter prompts, a smaller model for easy cases, caching a repeated prefix, an output cap, and no model call when a rule will do.' },
      {
        say: 'Speed has two numbers: time to the first word, and time to finish. Text is made token by token, so long answers take long.',
        board: {
          title: 'Latency',
          lines: [
            'Time to first token: how soon something appears',
            'Total time: grows with the length of the answer',
            'Stream the text so the wait feels shorter',
            'Track p50 and p95, not only the average',
            'p95: 95 of 100 requests are faster than this',
          ],
        },
      },
      { say: 'Averages hide pain. If the average is 2 seconds but one request in twenty takes 15, those users suffer. Watch p95, and set timeouts.' },
      { say: 'Plan for failure: rate limits and outages happen. Retry with a growing wait, and keep a fallback so the product works without the model.' },
      {
        lab: {
          title: 'Dials for cost and speed',
          at: 1,
                intro: 'Come to the training bench. Tavita has wired dials to a live screen: model size, output cap, prompt caching, with cost and p95 beside them.',
          steps: [
            {
              do: 'Start with the big model and no output cap',
              see: 'The screen shows the day’s cost as a tall bar and the p95 latency at 9 seconds. Quality is high. Tavita: “This is the demo setting. Nobody ships it.”',
            },
            {
              do: 'Cap the answer length',
              see: 'Cost drops by about a third and p95 falls to 4 seconds. A few long answers are now cut off. Tavita flags them for the eval set.',
            },
            {
              do: 'Pick the next saving',
              ask: 'Most requests are easy. Which change saves the most without hurting the hard ones?',
              replies: ['Send easy requests to a smaller, cheaper model', 'Raise the temperature', 'Make the prompt longer'],
              right: 0,
              why: 'Routing easy requests to a smaller model cuts cost and delay where quality is not at risk, and the large model still handles the hard ones. Check the result with your evals.',
            },
            {
              do: 'Ask Tavita what he will not launch without',
              see: 'Tavita: “A dashboard and an alert. If I cannot see cost, p95, errors and a sample of real answers by the first morning, I do not ship.”',
            },
          ],
          record: 'In your own words: which dial would you turn first for a feature with thousands of easy requests, and why?',
          after: 'Cost, speed and quality trade against each other. Your evals say how far you can turn each dial.',
        },
      },
      {
        say: 'Once live, monitor. Log requests, answers, model version, latency and cost. Log only what you need and protect it. Review a random sample by hand.',
        board: {
          title: 'What to monitor',
          lines: [
            'Log: request, answer, model version, latency, cost',
            'Dashboards: p95 latency, error rate, cost per user',
            'Quality: a weekly random sample read by a person',
            'Signals: thumbs, edits, retries, escalations',
            'Alert when a number crosses its limit',
          ],
        },
      },
      { say: 'Things drift. Users ask new things, and the provider may update a model. Pin a model version, and re-run your evals before you switch.' },
      { say: 'Roll out slowly. Give the feature to 5% of users, watch, then 25%, then everyone. Keep a kill switch that turns it off in a minute.' },
      { say: 'Close the loop. A failure in the logs becomes a new eval case. A fix is tested on the evals before it ships. That cycle is the real product.' },
      {
        code: {
          title: 'A cost calculator',
          kind: 'js',
          prompt: 'Finish `costPerRequest(inTokens, outTokens, priceIn, priceOut)`. Prices are dollars per million tokens. Return dollars for one request. Then `monthlyCost` multiplies by the number of requests.',
          starter: 'function costPerRequest(inTokens, outTokens, priceIn, priceOut) {\n  // input tokens × price ÷ 1,000,000, plus the same for output\n  return 0;\n}\n\nfunction monthlyCost(requests, inTokens, outTokens, priceIn, priceOut) {\n  return 0;\n}\n\nconsole.log(costPerRequest(1200, 300, 3, 15));',
          tests: [
            { name: 'One request', run: 'Math.round(costPerRequest(1200, 300, 3, 15) * 1e6) / 1e6', expect: 0.0081 },
            { name: 'No output tokens', run: 'Math.round(costPerRequest(1000000, 0, 3, 15) * 100) / 100', expect: 3 },
            { name: 'A month of requests', run: 'Math.round(monthlyCost(20000, 2000, 500, 3, 15) * 100) / 100', expect: 270 },
          ],
          hints: [
            'One request costs inTokens * priceIn / 1e6 + outTokens * priceOut / 1e6.',
            'monthlyCost is requests * costPerRequest(...).',
          ],
          solution: 'function costPerRequest(inTokens, outTokens, priceIn, priceOut) {\n  return (inTokens * priceIn) / 1e6 + (outTokens * priceOut) / 1e6;\n}\n\nfunction monthlyCost(requests, inTokens, outTokens, priceIn, priceOut) {\n  return requests * costPerRequest(inTokens, outTokens, priceIn, priceOut);\n}\n\nconsole.log(costPerRequest(1200, 300, 3, 15));',
          after: 'Put a function like that in your planning sheet, and costs stop being a surprise.',
        },
      },
      {
        check: {
          ask: 'A feature’s average latency is 2 seconds, but p95 is 14 seconds. What does that tell you?',
          replies: ['Everything is fine; the average is low', 'One user in twenty waits 14 seconds or more', 'The p95 must be a mistake', 'The model is too accurate'],
          right: 1,
          why: 'p95 says 95% of requests are faster than that, so 5%, one in twenty, are as slow or slower. Averages hide the tail that annoys users.',
        },
      },
      {
        check: {
          ask: 'After launch, the weekly sample shows a new kind of question the model handles badly. What is the best next step?',
          replies: ['Wait and see', 'Add those cases to the eval set, fix, and test before shipping the fix', 'Turn off logging', 'Raise the temperature'],
          right: 1,
          why: 'A real failure is the best eval case you will ever get. Add it, fix against the whole set so nothing else breaks, and ship through the same gate.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what would you watch after launching an AI feature, and what would you do when something goes wrong?',
          look: ['cost', 'latency', 'p95', 'quality', 'sample', 'feedback', 'eval', 'rollback'],
          model: 'I would watch cost per request, latency including p95, error rates and a weekly sample of real answers read by a person, plus user feedback. When something goes wrong I would turn the feature down or off, add the failure to the eval set, fix it, and re-test before shipping again.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course. Choose a problem that fits, measure it, design for mistakes, and watch it live. Do that, and your demo can become a product.' },
    ],
    recap: [
      'Cost per request = input tokens × input price + output tokens × output price, then times volume. Check the provider’s current prices.',
      'Latency has time to first token and total time. Watch p95, not just the average, and stream to shorten the wait.',
      'Cut cost and delay with shorter prompts, smaller models for easy cases, caching and output caps, and check with evals.',
      'Monitor cost, speed, errors, a sample of real answers and user feedback. Roll out slowly, and turn failures into new eval cases.',
    ],
    words: [
      { term: 'latency', means: 'how long a user waits for a response' },
      { term: 'p95', means: 'the time that 95% of requests beat; a way to see the slow tail' },
      { term: 'streaming', means: 'showing the answer as it is written instead of waiting for all of it' },
      { term: 'prompt caching', means: 'reusing the repeated front of a prompt so it costs less and is faster' },
      { term: 'monitoring', means: 'watching a live system’s cost, speed, errors and quality over time' },
      { term: 'rollout', means: 'releasing a feature to a few users first, then more' },
    ],
    homework: {
      deed: 'Cost out one AI feature',
      how: 'Pick an AI feature you might build. Estimate the input and output tokens of a typical request (about 4 characters a token), look up a real model’s current prices on its provider’s pricing page, and compute cost per request and per month at 1,000, 20,000 and 200,000 requests. Note one way to cut it. About 25 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A company wants to add sales tax to orders and is considering a language model. What is the best advice?',
    replies: ['Use the model; it is more modern', 'Use a formula; the task is exact and rule-based', 'Fine-tune a model on past orders', 'Ask the model to double-check each result'],
    right: 1,
    why: 'An exact, rule-based task wants a rule: cheaper, faster and always the same. A model would only add risk.',
  },
  {
    ask: 'Which task is the best fit for an AI feature?',
    replies: ['Granting parole', 'Verifying a password', 'Computing a payroll total', 'Summarizing long customer reviews for a product team to read'],
    right: 3,
    why: 'Summaries are fuzzy, the input is messy text, readers can check them, and an error is cheap. The other three are costly, exact or both.',
  },
  {
    ask: 'A tool saves 5 minutes when it is right and costs 15 extra minutes when wrong. What is its break-even accuracy?',
    replies: ['50%', '67%', '75%', '90%'],
    right: 2,
    why: '5p = 15(1 − p) gives 20p = 15, so p = 0.75. Below 75% right, it loses time.',
  },
  {
    ask: 'Version B passes 84 of 100 cases and version A passes 78 of 100. What is the most honest conclusion?',
    replies: ['B is better by exactly 6%', 'A is better', 'The gap is inside the noise; compare cases and add more', 'Both are 100% accurate'],
    right: 2,
    why: 'With 100 cases the margin of error is about ±8 points, so a 6-point gap could be chance. Look at which cases changed and test on more.',
  },
  {
    ask: 'A prompt passes 80 of 100 cases. Using margin = 1.96 × √(p(1 − p)/n), about how large is the margin of error?',
    replies: ['±1 point', '±4 points', '±8 points', '±20 points'],
    right: 2,
    why: '√(0.8 × 0.2 ÷ 100) = √0.0016 = 0.04, and 1.96 × 0.04 ≈ 0.078, about ±8 points.',
  },
  {
    ask: 'An eval shows 90% overall but 50% on questions about dates. What should the team do?',
    replies: ['Study the dates failures and add more cases of that kind', 'Ship; 90% is high', 'Delete the dates questions', 'Raise the temperature'],
    right: 0,
    why: 'The average hid a weak spot. Slice results, read the failures, fix the pattern and keep the cases in the set.',
  },
  {
    ask: 'Reviewers approve 99.5% of an AI’s drafts unchanged. Which check tells you whether they are really reviewing?',
    replies: ['Raise the approval rate target', 'Add a larger Approve button', 'Check how fast the model responds', 'Slip in known-wrong drafts and see if they are caught'],
    right: 3,
    why: 'A very high approval rate could be rubber-stamping, called automation bias. Seeded wrong cases show whether people catch errors.',
  },
  {
    ask: 'An AI writes refund emails and sends them directly. Which redesign most reduces harm from a wrong refund?',
    replies: ['A friendlier tone', 'A draft that an agent sees with the policy quote, and approval for large amounts', 'A longer prompt', 'Sending fewer emails'],
    right: 1,
    why: 'Evidence beside the draft and a human check for costly cases make errors visible and rarer in effect. Tone and prompt length do neither.',
  },
  {
    ask: 'A request has 1,000 input tokens and 200 output tokens. Prices are $2 per million input and $10 per million output. What does it cost?',
    replies: ['$0.0040', '$0.0020', '$0.0120', '$0.0060'],
    right: 0,
    why: 'Input: 1,000 × 2 ÷ 1,000,000 = $0.002. Output: 200 × 10 ÷ 1,000,000 = $0.002. Together $0.004.',
  },
  {
    ask: 'After launch the weekly sample shows a new kind of failure. Best next step?',
    replies: ['Ignore it; users will learn', 'Turn off logging to save money', 'Add those cases to the evals, fix, and re-run all the evals before shipping', 'Switch models at random'],
    right: 2,
    why: 'A real failure becomes a permanent eval case. Re-running the whole set makes sure the fix does not break something else.',
  },
];
