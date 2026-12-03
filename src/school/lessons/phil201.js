// PHIL 201 — Logic & Critical Reasoning. Professor Soraya Vandekamp, the
// Seminar Room in the Atheneum (stations: the demonstration table, the round
// table; Jun the graduate assistant). Arguments, validity and soundness;
// common fallacies; propositional logic and truth tables; evidence,
// probability and everyday reasoning. PHIL 101 introduced premises and
// conclusions in plain words; this class makes the tests exact. Ethics,
// history and the philosophy of mind belong to other classes. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phil201-1',
    title: 'Arguments, validity and soundness',
    minutes: 12,
    goals: [
      'Say exactly what it means for an argument to be valid',
      'Tell a valid argument from a sound one',
      'Test an argument by looking for a counterexample',
    ],
    steps: [
      {
        say: 'Welcome back to the Seminar Room. In PHIL 101 you asked whether premises support a conclusion. Now we make that question exact.',
        board: {
          title: 'PHIL 201 · Lesson 1: Validity and Soundness',
          lines: [
            'Valid: the form guarantees the conclusion',
            'Sound: valid, and every premise true',
            'The counterexample test',
          ],
        },
      },
      { say: 'Two separate questions get mixed up all the time. Is the reasoning good? And are the facts right? Logic keeps them apart.' },
      {
        say: 'Here is the precise idea. An argument is valid if it is impossible for all its premises to be true and its conclusion false.',
        board: {
          title: 'Validity',
          lines: [
            'Valid: IF the premises are true, the conclusion MUST be.',
            'It is about the link, not about whether premises are true.',
            'Invalid: premises could be true while the conclusion is false.',
          ],
        },
      },
      { say: 'Test one. “All dogs are mammals. Rex is a dog. So Rex is a mammal.” Could the premises be true and the conclusion false? No. Valid.' },
      { say: 'Now a surprise. “All dogs can fly. Rex is a dog. So Rex can fly.” The first premise is false, but if it were true the conclusion would follow. Valid.' },
      {
        say: 'So valid does not mean true. It means the reasoning is airtight. Truth is a separate check, and the two together give soundness.',
        board: {
          title: 'Soundness',
          lines: [
            'Sound = valid + all premises actually true',
            'A sound argument must have a true conclusion',
            'Valid with a false premise: valid but unsound',
          ],
        },
      },
      {
        check: {
          ask: '“All birds can fly. A penguin is a bird. So a penguin can fly.” Which description is right?',
          replies: [
            'Invalid',
            'Valid but unsound, since a premise is false',
            'Sound',
            'Invalid and unsound',
          ],
          right: 1,
          why: 'If both premises were true, the conclusion would have to be, so it is valid. But the first premise is false (penguins are birds that cannot fly), so it is not sound.',
        },
      },
      { say: 'Now invalid arguments. “All fish live in water. Whales live in water. So whales are fish.” The premises are true. The conclusion is false.' },
      { say: 'The trick of testing: if you can imagine true premises and a false conclusion, the argument is invalid. That imagined case is a counterexample.' },
      {
        lab: {
          title: 'The counterexample test',
          at: 1,
          intro: 'Come to the round table. Jun has three arguments. For each, try to build a counterexample, a case with true premises and a false conclusion.',
          steps: [
            {
              do: 'Read the first argument',
              see: '“Every cat is an animal. Felix is an animal. So Felix is a cat.” Jun asks: “Could Felix be an animal and not a cat?”',
            },
            {
              do: 'Build a counterexample',
              ask: 'Which case shows that argument to be invalid?',
              replies: ['Felix is a dog: an animal, not a cat', 'Felix is a cat', 'Felix is a rock'],
              right: 0,
              why: 'A dog is an animal, so both premises hold, but Felix is not a cat. True premises with a false conclusion: invalid.',
            },
            {
              do: 'Read the second argument',
              see: '“If it rains, the street gets wet. It rains. So the street is wet.” Jun tries to build a counterexample and cannot.',
            },
            {
              do: 'Judge the second argument',
              ask: 'Why could Jun not build a counterexample?',
              replies: ['Because rain is common', 'Because the premises being true forces the conclusion', 'Because streets are always wet'],
              right: 1,
              why: 'When no case has true premises and a false conclusion, the argument is valid. Whether the premise about rain is true is a separate question.',
            },
          ],
          record: 'In your own words: how do you test an argument for validity?',
          after: 'The counterexample test is the oldest tool in logic. One case with true premises and a false conclusion is enough to sink an argument.',
        },
      },
      {
        say: 'Here is the whole map on one board. Copy it. In a debate you can now ask the right question at the right moment.',
        board: {
          title: 'Two checks, four outcomes',
          lines: [
            'Valid + true premises: SOUND, so accept the conclusion',
            'Valid + a false premise: UNSOUND, conclusion unproven',
            'Invalid: the premises don’t guarantee it',
            'Invalid arguments can still be good inductive ones',
          ],
        },
      },
      { say: 'That last line needs a word. Some good arguments are not about guarantees but likelihood: “The sun has risen every day, so it will rise tomorrow.”' },
      { say: 'We call these inductive. They are strong or weak, not valid or invalid. Validity belongs to deductive arguments, where the aim is a guarantee.' },
      {
        check: {
          ask: '“Every pet store I have visited sells fish, so most pet stores sell fish.” What kind of argument is this?',
          replies: [
            'A valid deductive argument',
            'An inductive argument, which can be strong or weak',
            'A fallacy with no use',
            'A sound argument',
          ],
          right: 1,
          why: 'It reasons from cases seen to a probable claim. It cannot be valid, because the conclusion could be false while the premise is true, but it can still be a strong argument.',
        },
      },
      {
        solve: {
          title: 'Valid or invalid?',
          prompt: '“All roses are flowers. Some flowers fade quickly. So some roses fade quickly.” Type valid or invalid.',
          answer: 'invalid',
          hints: [
            'Try to imagine true premises and a false conclusion.',
            'Suppose the flowers that fade quickly are all daisies. Do the premises still hold?',
          ],
          solution: 'Invalid. Picture a world where every rose lasts for weeks and only daisies fade quickly. Both premises are true, yet no rose fades quickly. That counterexample shows the form does not guarantee its conclusion.',
          after: 'The word “some” is slippery. The flowers that fade quickly need not include any roses.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between a valid argument and a sound one?',
          look: ['valid', 'sound', 'premises', 'true', 'guarantee'],
          model: 'A valid argument is one where, if the premises were true, the conclusion would have to be true. A sound argument is valid and also has premises that are actually true. So a valid argument can still be unsound.',
        },
      },
      { say: 'Next time we study the ways reasoning goes wrong, even when it sounds right: the fallacies.' },
    ],
    recap: [
      'An argument is valid if it is impossible for the premises to be true and the conclusion false.',
      'Sound means valid and every premise actually true. A sound argument’s conclusion is always true.',
      'To test validity, look for a counterexample: true premises, false conclusion.',
      'Inductive arguments aim at likelihood, not a guarantee, and are strong or weak instead.',
    ],
    words: [
      { term: 'valid', means: 'impossible for the premises to be true and the conclusion false' },
      { term: 'sound', means: 'valid with all premises actually true' },
      { term: 'counterexample', means: 'a possible case with true premises and a false conclusion' },
      { term: 'deductive', means: 'aiming to guarantee the conclusion from the premises' },
      { term: 'inductive', means: 'aiming to make the conclusion likely from the premises' },
    ],
    homework: {
      deed: 'Write three arguments: valid and sound, valid but unsound, and invalid',
      how: 'Make up three short two-premise arguments. One valid with true premises, one valid with a false premise, one invalid. For the invalid one, write the counterexample. Check them with a friend.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phil201-2',
    title: 'Common fallacies and how to spot them',
    minutes: 12,
    goals: [
      'Name at least six common fallacies and say what is wrong with each',
      'Spot them in an ad, a speech or a comment thread',
      'Avoid the “fallacy fallacy” of assuming a flawed argument has a false conclusion',
    ],
    steps: [
      {
        say: 'A fallacy is a pattern of bad reasoning that looks good. We learn them for two reasons: to avoid them, and to answer them calmly when we meet them.',
        board: {
          title: 'PHIL 201 · Lesson 2: Fallacies',
          lines: [
            'A fallacy: reasoning that seems to support, but does not',
            'Learn the patterns, not just the names',
            'Name the flaw, then repair the argument',
          ],
        },
      },
      { say: 'The names are Latin or old, but the habits are very modern. You will hear every one of these this week.' },
      {
        say: 'First, three that go after the wrong target.',
        board: {
          title: 'Wrong target',
          lines: [
            'Ad hominem: attack the person, not the reasons',
            'Straw man: distort the view, then knock it down',
            'Appeal to authority (bad): a famous name, but not an expert here',
          ],
        },
      },
      { say: 'Ad hominem: “Ignore her budget plan, she failed her first accounting course.” Her record is not evidence about this plan’s numbers.' },
      { say: 'Straw man: someone says, “We should spend a bit less on cars in the city.” The reply: “So you want to ban all driving?” That is not what was said.' },
      {
        check: {
          ask: '“Senator A wants a few more limits on fishing.” “Senator B says A wants to destroy the fishing industry.” Which fallacy is B committing?',
          replies: ['Ad hominem', 'Straw man', 'Slippery slope', 'Circular reasoning'],
          right: 1,
          why: 'B exaggerates A’s position into something extreme and then attacks that. A fair reply would answer what A really proposed.',
        },
      },
      {
        say: 'Next, three that skip steps.',
        board: {
          title: 'Skipped steps',
          lines: [
            'False dilemma: only two options offered, more exist',
            'Slippery slope: one step “must” lead to disaster',
            'Hasty generalization: a few cases, a sweeping claim',
          ],
        },
      },
      { say: 'False dilemma: “You’re either with us or against us.” Nothing says there are only two sides. Look for the third option.' },
      { say: 'Slippery slope is a fallacy when the chain is not shown. “One late pass, and soon no one comes on time.” Where is the evidence for each step?' },
      {
        lab: {
          title: 'Spot the fallacy',
          at: 1,
          intro: 'Come to the round table. Jun has pulled four lines from ads and comment threads. Name the flaw in each, and then fix it.',
          steps: [
            {
              do: 'Read the first line',
              ask: '“Nine of my ten customers loved it, so everyone will.” What is the flaw?',
              replies: ['Hasty generalization: a small sample, a sweeping claim', 'Ad hominem', 'False dilemma'],
              right: 0,
              why: 'Ten customers, picked by the seller, are too few and too friendly to support a claim about everyone.',
            },
            {
              do: 'Read the second line',
              ask: '“Either we ban this app entirely or kids will be glued to screens forever.” What is the flaw?',
              replies: ['Straw man', 'False dilemma: other options, like limits, exist', 'Appeal to authority'],
              right: 1,
              why: 'Banning and doing nothing are two options among many. Time limits and school rules are others.',
            },
            {
              do: 'Read the third line',
              ask: '“Since the team started winning after I bought this jersey, the jersey helps them win.” What is the flaw?',
              replies: ['Post hoc: it happened after, so it must be the cause', 'Circular reasoning', 'Hasty generalization'],
              right: 0,
              why: 'Coming after is not the same as causing. Many things changed. This pattern is called post hoc ergo propter hoc, “after this, therefore because of this.”',
            },
            {
              do: 'Read the fourth line',
              see: '“Everyone is switching to this phone, so it must be the best.” Jun: “Popular, yes. Best? Millions can be wrong, and crowds follow crowds. That is the appeal to popularity.”',
            },
          ],
          record: 'In your own words: how would you repair one of these four arguments so it is no longer a fallacy?',
          after: 'Naming the flaw is the start. The real skill is stating what better evidence would be: a bigger sample, a fair comparison, a real option list.',
        },
      },
      {
        say: 'Three more patterns hide inside the argument itself. You met two of them at the table.',
        board: {
          title: 'Hidden inside',
          lines: [
            'Circular: the conclusion is smuggled into a premise',
            'Post hoc: “after” treated as “because of”',
            'Appeal to popularity: “many believe it, so true”',
          ],
        },
      },
      { say: 'Circular reasoning: “The book is true because it says so, and it would not lie.” The premise already assumes the conclusion. It goes nowhere.' },
      { say: 'A caution. A fallacious argument does not make its conclusion false; it just leaves it unshown. Assuming it is false is the fallacy fallacy.' },
      {
        check: {
          ask: 'Dev says, “You used an ad hominem, so you’re wrong about the speed limit.” What is the problem?',
          replies: [
            'Nothing; ad hominem makes a view wrong',
            'A bad argument does not make its conclusion false, only unsupported',
            'Ad hominem is not a real fallacy',
            'Dev must be right',
          ],
          right: 1,
          why: 'A fallacy leaves the claim unsupported by that argument. The conclusion may still be true. Ask for better reasons, not for surrender.',
        },
      },
      {
        solve: {
          title: 'Name the fallacy',
          prompt: 'A coach says, “If we let one player skip practice, soon nobody will come and the whole team will collapse.” With no evidence for the steps in between, name the fallacy in two words.',
          answer: 'slippery slope',
          accept: ['the slippery slope'],
          hints: [
            'One small step is claimed to lead, by a chain, to a disaster.',
            'Think of a hill where you cannot stop once you step on it.',
          ],
          solution: 'Slippery slope. It claims a small step must lead through a chain of bad events to disaster, but gives no evidence for the links. The honest version names each link and how likely it is.',
          after: 'Not every chain of consequences is a fallacy. The question is whether each step has real support.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Find one fallacy you have seen this week, in a feed, an ad or a conversation. Write the line and name the flaw.',
          example: '“Everyone I know hates that show, so it’s terrible.” That is hasty generalization, since my friends are a small group.',
        },
      },
      { say: 'Next, a tool that makes validity completely mechanical: truth tables.' },
    ],
    recap: [
      'A fallacy is a pattern of reasoning that seems to support a conclusion but does not.',
      'Wrong target: ad hominem, straw man, bad appeal to authority.',
      'Skipped steps: false dilemma, slippery slope, hasty generalization. Hidden inside: circular, post hoc, appeal to popularity.',
      'A fallacious argument does not make its conclusion false. Ask for better reasons.',
    ],
    words: [
      { term: 'fallacy', means: 'a pattern of bad reasoning that can look convincing' },
      { term: 'ad hominem', means: 'attacking the person instead of answering the reasons' },
      { term: 'straw man', means: 'distorting someone’s view so it is easy to attack' },
      { term: 'false dilemma', means: 'offering two options when more exist' },
      { term: 'post hoc', means: 'assuming that because B came after A, A caused B' },
      { term: 'circular reasoning', means: 'using the conclusion as a premise' },
    ],
    homework: {
      deed: 'Collect and fix five fallacies from real ads or posts',
      how: 'Over a few days, screenshot or copy five lines from ads, posts or speeches that contain a fallacy. For each: name it, say what is wrong, and rewrite the claim so it would be a fair argument.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phil201-3',
    title: 'Propositional logic and truth tables',
    minutes: 13,
    goals: [
      'Read and use the connectives not, and, or and if-then',
      'Build a truth table',
      'Recognize valid and invalid forms of if-then arguments',
    ],
    steps: [
      {
        say: 'Time to be a little mechanical. We take arguments apart into statements that are true or false, and join them with a few small words.',
        board: {
          title: 'PHIL 201 · Lesson 3: Truth Tables',
          lines: [
            'Propositions: statements that are true or false',
            'Connectives: not, and, or, if-then',
            'A truth table lists every case',
          ],
        },
      },
      { say: 'A proposition is a sentence that is true or false: “It is raining.” A question or a command is not one. We name propositions with letters: P, Q, R.' },
      {
        say: 'Four connectives build bigger statements. Their meaning is fixed by when they are true.',
        board: {
          title: 'The four connectives',
          lines: [
            'not P (¬P): true when P is false',
            'P and Q (P ∧ Q): true only when both are true',
            'P or Q (P ∨ Q): true when at least one is true',
            'if P then Q (P → Q): false only if P true and Q false',
          ],
        },
      },
      {
        say: 'Here are the four rows for P and Q, with the results for and, or. Copy it; you will use it all the time.',
        board: {
          title: 'Truth table: and, or',
          lines: [
            'P  Q  |  P and Q  |  P or Q',
            'T  T  |    T      |    T',
            'T  F  |    F      |    T',
            'F  T  |    F      |    T',
            'F  F  |    F      |    F',
          ],
        },
      },
      { say: 'The “or” of logic is inclusive: true if either is true or both are. Think of “Do you want coffee or tea?” answered with “both, please.”' },
      { say: 'The surprising one is “if–then.” Promise: “If you pass, I’ll buy dinner.” The promise is broken in exactly one case: you pass and I don’t buy.' },
      { say: 'If you fail, I broke nothing, dinner or not. So when P is false, P → Q counts as true. That feels odd, but it is the standard rule.' },
      {
        check: {
          ask: 'Sam says, “If it snows, school is closed.” It does not snow, and school is open. Was Sam’s statement false?',
          replies: [
            'Yes, because school was open',
            'No, because the “if” part never happened, so the promise was not broken',
            'Yes, because it did not snow',
            'It has no truth value',
          ],
          right: 1,
          why: 'An if-then statement is false only when the if-part is true and the then-part is false. With no snow, nothing broke it.',
        },
      },
      {
        solve: {
          title: 'Count the rows',
          prompt: 'A truth table lists every combination of true and false for its letters. How many rows does a table need for three letters, P, Q and R?',
          answer: 8,
          hints: [
            'One letter needs 2 rows. Each new letter doubles the number of rows.',
            '2 × 2 × 2.',
          ],
          solution: 'Each letter can be true or false, so three letters give 2 × 2 × 2 = 8 rows. Four letters would need 16.',
          after: 'The rows double each time, which is why we use tables only for small arguments.',
        },
      },
      {
        lab: {
          title: 'Build a truth table',
          at: 0,
          intro: 'Come to the demonstration table. We will build the table for P → Q, one row at a time, with a card for each case.',
          steps: [
            {
              do: 'Row one: P true, Q true',
              see: 'Promise kept: you passed and I bought dinner. The statement P → Q is TRUE.',
            },
            {
              do: 'Row two: P true, Q false',
              see: 'You passed, and I did not buy. Promise broken. The statement P → Q is FALSE. It is the only false row.',
            },
            {
              do: 'Row three: P false, Q true',
              ask: 'You failed, but I bought dinner anyway. Is “if you pass, I’ll buy dinner” broken?',
              replies: ['Yes, it is broken', 'No, so P → Q is true', 'It cannot be judged'],
              right: 1,
              why: 'The promise only speaks about what happens if you pass. Buying dinner anyway is generous, not a breach. So the row is true.',
            },
            {
              do: 'Row four: P false, Q false',
              ask: 'You failed, and I did not buy dinner. Is the promise broken?',
              replies: ['Yes, because there was no dinner', 'No, so P → Q is true', 'It depends on you'],
              right: 1,
              why: 'The if-part never came true, so the promise is untouched. All rows are true except P true with Q false.',
            },
          ],
          record: 'In your own words: in how many rows is P → Q false, and why only that row?',
          after: 'That is the full table for if-then: true, false, true, true. Everything else in propositional logic is built from tables like this.',
        },
      },
      {
        say: 'Now a use. We can test an argument form by checking whether any row makes the premises true and the conclusion false. That row is a counterexample.',
        board: {
          title: 'Two valid forms, two traps',
          lines: [
            'Modus ponens: P → Q; P; so Q. VALID',
            'Modus tollens: P → Q; not Q; so not P. VALID',
            'Affirming the consequent: P → Q; Q; so P. INVALID',
            'Denying the antecedent: P → Q; not P; so not Q. INVALID',
          ],
        },
      },
      { say: 'Example of the first: “If it rains, the street is wet. It rains. So the street is wet.” Modus ponens. Valid. Premise two is the if-part, affirmed.' },
      { say: 'Modus tollens: “If it rains, the street is wet. The street is dry. So it did not rain.” Also valid. The then-part failed, so the if-part did too.' },
      { say: 'The trap: “The street is wet, so it rained.” Maybe a hose did it. That is affirming the consequent, invalid. P false, Q true is the counterexample.' },
      {
        check: {
          ask: '“If the alarm is on, the door is locked. The door is locked. So the alarm is on.” What is the verdict?',
          replies: [
            'Valid, modus ponens',
            'Valid, modus tollens',
            'Invalid: affirming the consequent',
            'Invalid: denying the antecedent',
          ],
          right: 2,
          why: 'The door could be locked with the alarm off. P false and Q true makes the premises true and the conclusion false, so it is invalid.',
        },
      },
      {
        solve: {
          title: 'Where is it false?',
          prompt: 'The statement is (P and Q) → R. In how many of the 8 rows of its truth table is the whole statement false?',
          answer: 1,
          hints: [
            'An if-then is false only when its if-part is true and its then-part is false.',
            'The if-part, P and Q, is true only when both are true. Then R must be false.',
          ],
          solution: 'The statement is false only when (P and Q) is true and R is false. That needs P true, Q true and R false, which is exactly one row of the eight.',
          after: 'Seven rows true, one row false. Notice you reasoned without even drawing the table.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is “If P then Q” counted as true when P is false?',
          look: ['promise', 'broken', 'false', 'only'],
          model: 'An if-then statement is only broken when the if-part is true and the then-part is false. If the if-part is false, nothing the statement claimed has failed, so it counts as true.',
        },
      },
      { say: 'Last lesson next: where logic meets life. Evidence, probability and the numbers people get wrong.' },
    ],
    recap: [
      'A proposition is a statement that is true or false. Not, and, or and if-then build bigger ones.',
      'P → Q is false only when P is true and Q is false. “Or” in logic includes both.',
      'A truth table lists all combinations; with n letters it has 2 to the n rows.',
      'Modus ponens and modus tollens are valid; affirming the consequent and denying the antecedent are not.',
    ],
    words: [
      { term: 'proposition', means: 'a statement that is either true or false' },
      { term: 'connective', means: 'a word like not, and, or, if-then that builds bigger statements' },
      { term: 'truth table', means: 'a list of every combination of truth values and the result' },
      { term: 'conditional', means: 'an if-then statement' },
      { term: 'modus ponens', means: 'if P then Q; P; therefore Q' },
      { term: 'modus tollens', means: 'if P then Q; not Q; therefore not P' },
    ],
    homework: {
      deed: 'Draw truth tables for and, or and if-then on paper from memory',
      how: 'On one sheet, draw the four-row tables for P and Q, P or Q, and if P then Q. Then test “If P then Q; Q; so P” by finding a counterexample row. Check yourself against your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phil201-4',
    title: 'Evidence, probability and everyday reasoning',
    minutes: 13,
    goals: [
      'Judge how strong a piece of evidence is',
      'Use the idea of a base rate to avoid a common probability mistake',
      'Avoid the gambler’s fallacy and tell correlation from causation',
    ],
    steps: [
      {
        say: 'Most real arguments are inductive: evidence makes a conclusion likely. So the last skill is weighing evidence and numbers honestly.',
        board: {
          title: 'PHIL 201 · Lesson 4: Evidence and Probability',
          lines: [
            'How strong is the evidence?',
            'Probability and independent events',
            'The base rate mistake',
            'Correlation and causation',
          ],
        },
      },
      {
        say: 'Start with sources. Not all evidence is equal. Here is a rough ladder, from the weakest to the strongest.',
        board: {
          title: 'A ladder of evidence',
          lines: [
            'Story or anecdote: vivid but one case',
            'Expert opinion: better, if in her own field',
            'Careful observation of many cases',
            'Controlled experiment, replicated by others',
            'Many studies pointing the same way',
          ],
        },
      },
      { say: 'Anecdotes feel strong because they are vivid. But “my uncle smoked and lived to ninety” is one case, and a case someone picked to tell you.' },
      { say: 'Ask four questions of any claim: who says so, how do they know, how big and how fair was the sample, and who would disagree and why?' },
      {
        check: {
          ask: 'An ad says, “Users of our herbal tea report better sleep.” What is the first thing to ask?',
          replies: [
            'What color is the box?',
            'Better than what, and did anyone compare them to people not drinking it?',
            'Is the tea popular?',
            'Who designed the ad?',
          ],
          right: 1,
          why: 'Without a comparison group, any improvement might be from the placebo effect, the weekend or chance. Good evidence compares against a fair control.',
        },
      },
      { say: 'Now numbers. Probability runs from 0 (impossible) to 1 (certain), often written as a percent. A fair coin lands heads with probability one half.' },
      { say: 'Here is a mistake nearly everyone makes. A coin has landed heads five times in a row. People feel tails is “due.” It is not.' },
      {
        solve: {
          title: 'The gambler’s fallacy',
          prompt: 'A fair coin has landed heads five times in a row. What is the chance, in percent, that the next flip is heads?',
          answer: 50,
          unit: '%',
          hints: [
            'The coin has no memory. Each flip is independent.',
            'Same as the very first flip.',
          ],
          solution: 'The flips are independent, so the earlier heads change nothing. The chance of heads on the next flip is still 1 in 2, or 50%. Thinking tails is “due” is the gambler’s fallacy.',
          after: 'Streaks happen in random sequences. The coin does not owe you a tail.',
        },
      },
      {
        say: 'Independent events multiply. Two heads in a row is one half times one half. Remember that rule.',
        board: {
          title: 'Probability basics',
          lines: [
            'Probability: between 0 and 1 (0% to 100%)',
            'Independent events: multiply the chances',
            'Two heads in a row: ½ × ½ = ¼ = 25%',
            'Past flips do not change the next one',
          ],
        },
      },
      { say: 'Now the base rate, the most useful idea here. A disease affects 1 person in 100. A test catches 90% of cases and wrongly flags 10% of healthy people.' },
      { say: 'You test positive. How worried should you be? Most people say 90%. The honest answer is far lower. Let’s count it out in a crowd.' },
      {
        lab: {
          title: 'A crowd of ten thousand',
          at: 0,
          intro: 'Come to the demonstration table. Imagine ten thousand people all take that test. We will count what the test says, person by person.',
          steps: [
            {
              do: 'Split the crowd by who is sick',
              see: '1 in 100 is sick: 100 sick people. The other 9,900 are healthy.',
            },
            {
              do: 'Test the sick people',
              ask: 'The test catches 90% of the 100 sick people. How many test positive?',
              replies: ['10', '90', '900'],
              right: 1,
              why: '90% of 100 is 90. Those are the true positives.',
            },
            {
              do: 'Test the healthy people',
              ask: 'The test wrongly flags 10% of the 9,900 healthy people. How many false positives?',
              replies: ['99', '990', '9,900'],
              right: 1,
              why: '10% of 9,900 is 990. These are healthy people who test positive anyway.',
            },
            {
              do: 'Now compare',
              see: 'Total positives: 90 + 990 = 1,080. Of these only 90 are truly sick. So a positive result means about 90 in 1,080, or roughly 8%, not 90%.',
            },
          ],
          record: 'In your own words: why is a positive result on a good test still probably a false alarm here?',
          after: 'When a condition is rare, false alarms from the many healthy people swamp the true cases. Ignoring that is the base rate fallacy.',
        },
      },
      {
        solve: {
          title: 'The positive result',
          prompt: 'Using the crowd of 10,000 (100 sick, 90 true positives, 990 false positives), what percent of positive tests are truly sick? Round to one decimal place.',
          answer: 8.3,
          accept: ['8.33'],
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Divide the true positives by all the positives.',
            'All positives: 90 + 990 = 1,080. Then 90 ÷ 1,080.',
          ],
          solution: 'True positives 90, false positives 990, so 1,080 positives in all. 90 ÷ 1,080 = 0.0833, or about 8.3%.',
          after: 'That is why doctors repeat a screening test, and why a rare condition needs a better test or more checks.',
        },
      },
      {
        say: 'One last trap, the oldest: correlation is not causation. Ice cream sales and drownings both rise in summer. One does not cause the other. Heat does.',
        board: {
          title: 'Correlation is not causation',
          lines: [
            'A and B go together. Possible reasons:',
            'A causes B, or B causes A',
            'A hidden third thing C causes both',
            'Or just chance. Look for a controlled test.',
          ],
        },
      },
      {
        check: {
          ask: 'Students who eat breakfast get higher grades. What is the best caution?',
          replies: [
            'Breakfast must cause the grades',
            'Grades must cause breakfast',
            'Other things, like family routine or sleep, might cause both',
            'The data must be fake',
          ],
          right: 2,
          why: 'A hidden third factor is a common explanation for a correlation. A real test, like randomly giving breakfast, would help show cause.',
        },
      },
      { say: 'Before you write: being fooled by numbers is not stupidity. It is how every mind works until it is trained. That is why we train.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which of today’s traps (anecdote, gambler’s fallacy, base rate, correlation) do you fall for most? Give a real example.',
          example: 'I trust a friend’s story about a supplement more than a study. That is the anecdote trap.',
        },
      },
      {
        code: {
          title: 'Judge a claim',
          kind: 'write',
          prompt: 'Pick a health, money or news claim you have seen recently. In a short paragraph, say what the evidence is, one thing that makes it weak or strong, and what extra evidence would make you more confident.',
          starter: 'I do not believe it.',
          tests: [
            { name: 'At least 60 words', words: [60, null] },
            { name: 'Names the evidence (study, sample, survey, source, anecdote…)', uses: '\\b(study|sample|survey|source|anecdote|data|report|experiment|poll)\\b', flags: 'i' },
            { name: 'Says why it is weak or strong (because, but, however…)', uses: '\\b(because|but|however|although|weak|strong|small|biased)\\b', flags: 'i' },
            { name: 'Says what would help (would, need, ask, compare, control…)', uses: '\\b(would|need|ask|compare|control|replicate|larger|more)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'First sentence: the claim and where you saw it.',
            'Second sentence: what kind of evidence it rests on, and what is weak or strong about it.',
            'Third sentence: what extra evidence would make you more confident.',
          ],
          solution: 'A video claimed that a new vitamin drink cuts colds in half. The only evidence shown was a survey of the company’s own customers, and that is weak because they chose the drink and no one compared them to people who did not take it. A strong test would need a large group split at random, with a placebo for the comparison, and results from researchers who do not sell the drink. I would also want other teams to repeat it before I believed the claim.',
          review: 'Look for a specific claim, a named kind of evidence, a fair judgment of its strength (sample, comparison, source) and a concrete request for better evidence. Do not grade whether the claim is true.',
          after: 'That paragraph is critical thinking in action. You did not say yes or no. You said what it would take.',
        },
      },
      { say: 'That is PHIL 201. You can test validity, name a fallacy, build a table and weigh a number. Use these tools kindly: on arguments, not people.' },
    ],
    recap: [
      'Evidence has a ladder: stories, expert opinion, observation, controlled and replicated experiments.',
      'Independent events have no memory. Chances multiply, and a coin is never “due.”',
      'Ignoring the base rate makes a positive test on a rare condition look far more certain than it is.',
      'Correlation alone does not show cause. A hidden third factor or chance may explain it.',
    ],
    words: [
      { term: 'anecdote', means: 'a single story offered as evidence' },
      { term: 'base rate', means: 'how common something is in the whole population' },
      { term: 'independent events', means: 'events where one outcome does not change the chance of the other' },
      { term: 'gambler’s fallacy', means: 'thinking a random outcome is “due” because of past results' },
      { term: 'correlation', means: 'two things tending to occur together' },
      { term: 'control group', means: 'a comparison group that does not get the thing being tested' },
    ],
    homework: {
      deed: 'Fact-check one claim you saw this week using two sources',
      how: 'Pick a claim from social media or the news. Find its original source, look for one independent source that agrees or disagrees, and write four sentences: the claim, the evidence, what is weak, and your confidence from 0 to 100.',
    },
  },
];

export const EXAM = [
  {
    ask: '“All squares are rectangles. This shape is a rectangle. So this shape is a square.” What is the verdict?',
    replies: [
      'Valid, because both premises are true',
      'Invalid: the shape could be a rectangle that is not a square',
      'Sound',
      'Valid but unsound',
    ],
    right: 1,
    why: 'A long rectangle is a counterexample: premises true, conclusion false. So the argument is invalid, even though its premises are true.',
  },
  {
    ask: '“All cats are reptiles. A tiger is a cat. So a tiger is a reptile.” Which is the best description?',
    replies: [
      'Invalid',
      'Sound',
      'Valid but unsound, because a premise is false',
      'Neither valid nor sound, because the conclusion is false',
    ],
    right: 2,
    why: 'If both premises were true, the conclusion would have to be, so it is valid. The first premise is false, so it is not sound.',
  },
  {
    ask: 'A sound argument must have which of these?',
    replies: [
      'A false conclusion',
      'A conclusion that everyone believes',
      'At least three premises',
      'A true conclusion',
    ],
    right: 3,
    why: 'Sound means valid with all true premises. Validity guarantees the conclusion is true if the premises are, so a sound argument always has a true conclusion.',
  },
  {
    ask: 'Asked about a budget, a candidate replies, “My opponent cheated on his taxes, so ignore his plan.” Which fallacy is this?',
    replies: [
      'Ad hominem',
      'Straw man',
      'False dilemma',
      'Circular reasoning',
    ],
    right: 0,
    why: 'It attacks the person instead of answering the plan. Even a dishonest person’s plan can be judged on its numbers.',
  },
  {
    ask: '“Either you support the new rule completely or you do not care about safety.” What is the flaw?',
    replies: [
      'Hasty generalization',
      'Post hoc',
      'False dilemma: you could support safety and doubt this rule',
      'Appeal to popularity',
    ],
    right: 2,
    why: 'Two options are offered when more exist. You can care about safety and still question this particular rule.',
  },
  {
    ask: 'A critic proves that an author’s argument for a claim is fallacious. What may we conclude about the claim?',
    replies: [
      'The claim is false',
      'The claim has not been shown by that argument, but it may still be true',
      'The claim is true',
      'The author is lying',
    ],
    right: 1,
    why: 'A flawed argument fails to support its conclusion, but the conclusion could still be true. Assuming it is false is the fallacy fallacy.',
  },
  {
    ask: 'The statement “If P then Q” is false in exactly which case?',
    replies: [
      'P false, Q false',
      'P false, Q true',
      'P true, Q false',
      'P true, Q true',
    ],
    right: 2,
    why: 'A conditional is broken only when its if-part is true and its then-part false. All other rows make it true.',
  },
  {
    ask: '“If the power is out, the fridge is off. The fridge is on. So the power is not out.” What is it?',
    replies: [
      'Valid: modus tollens',
      'Valid: modus ponens',
      'Invalid: affirming the consequent',
      'Invalid: denying the antecedent',
    ],
    right: 0,
    why: 'The then-part is false (the fridge is on), so the if-part must be false. That is modus tollens, a valid form.',
  },
  {
    ask: 'A fair coin has landed tails four times in a row. What is the chance the next flip is tails?',
    replies: [
      'More than one half, because tails is hot',
      'Less than one half, because heads is due',
      'One quarter',
      'Exactly one half',
    ],
    right: 3,
    why: 'Flips are independent, so the coin has no memory. Expecting heads to be due is the gambler’s fallacy.',
  },
  {
    ask: 'A rare disease affects 1 in 1,000 people. A test is 99% accurate for both sick and healthy people. Why is a positive result still usually a false alarm?',
    replies: [
      'Because tests are never accurate',
      'Because the many healthy people produce more false positives than the few sick produce true ones',
      'Because 99% is a low number',
      'Because the disease is serious',
    ],
    right: 1,
    why: 'Out of 100,000 people, about 100 are sick (99 caught) and 99,900 are healthy (999 flagged). So roughly 99 of 1,098 positives are true. The base rate matters.',
  },
];
