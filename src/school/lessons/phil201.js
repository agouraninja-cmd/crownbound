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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phil201-5',
    title: 'Standardizing a messy argument',
    minutes: 12,
    goals: [
      'Pull the conclusion and premises out of an everyday paragraph',
      'Find the hidden premise an argument leans on',
      'Write an argument in standard form and test it',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: practice. Unit 1 gave you the tools. Now we use them on the messy arguments people actually write.',
        board: {
          title: 'PHIL 201 · Lesson 5: Standard Form',
          lines: [
            'Step 1: find the conclusion',
            'Step 2: list the stated premises',
            'Step 3: add the hidden premise',
            'Step 4: test for validity, then for truth',
          ],
        },
      },
      { say: 'Real arguments do not arrive as neat lists. They come in emails and comment threads, with jokes and padding around them. First, find the skeleton.' },
      {
        say: 'Start with the conclusion: the one claim the writer wants you to accept. Everything else is there to support it. Indicator words help.',
        board: {
          title: 'Indicator words',
          lines: [
            'Point to a conclusion: so, therefore, thus, hence',
            'Point to a premise: because, since, given that, for',
            'No indicator? Ask: what is this person trying to prove?',
          ],
        },
      },
      { say: 'Try one. “Our school should drop the fries. Fried food isn’t healthy, and a school should serve only healthy food.” What is the conclusion?' },
      {
        say: 'The first sentence. It says what we should do, and the rest gives reasons. Now write it as a list: premises first, conclusion last.',
        board: {
          title: 'Standard form',
          lines: [
            'P1: Fried food isn’t healthy.',
            'P2: A school should serve only healthy food.',
            'C: Our school should drop the fries.',
          ],
        },
      },
      { say: 'Now test it. Is it valid? Not yet. Something is missing: nothing says that fries are fried food. We all assume it, but it is a premise.' },
      {
        say: 'That is a hidden premise: a claim the argument needs but never says. To find one, ask: what must be true for this conclusion to follow?',
        board: {
          title: 'Hidden premise',
          lines: [
            'The missing link that would make the argument valid',
            'Ask: what must also be true for the conclusion to follow?',
            'State it, then judge it. This is where arguments break.',
          ],
        },
      },
      {
        check: {
          ask: '“It’s raining, so the soccer game will be canceled.” Which is the best hidden premise?',
          replies: [
            'The game is played outdoors and is canceled when it rains hard',
            'Soccer is a popular sport',
            'It rained yesterday too',
            'Rain makes grass grow',
          ],
          right: 0,
          why: 'The argument only works if rain cancels this game. That link is never stated, so it is the hidden premise, and the place to challenge it.',
        },
      },
      { say: 'Hidden premises are not always flaws. Many are fine, like “fries are fried.” The danger is the ones nobody notices, so say them out loud.' },
      { say: 'One rule of fairness: read charitably. State the hidden premise the writer would most likely accept, not a silly one. Then argue with that.' },
      { say: 'Why? If you attack a weak version, you have a straw man. If you attack the strongest version, and it still fails, you have really shown something.' },
      { say: 'A good habit before you reply to anyone: say their argument back in standard form. If they agree it is theirs, you may now argue.' },
      {
        say: 'Another case. “Marta has never missed a deadline, so she will finish the report on time.” Here the hidden premise is about the future.',
        board: {
          title: 'Same skeleton, different link',
          lines: [
            'P1: Marta has never missed a deadline.',
            'Hidden: Past behavior predicts what she will do this time.',
            'C: Marta will finish the report on time.',
            'Inductive: strong, not guaranteed',
          ],
        },
      },
      {
        check: {
          ask: '“You should not trust that review. The reviewer was paid by the company.” Which is the conclusion?',
          replies: [
            'The reviewer was paid by the company',
            'You should not trust that review',
            'Companies pay reviewers',
            'Reviews are never honest',
          ],
          right: 1,
          why: 'The first sentence is what the writer wants you to accept. The second is the reason for it. The hidden premise is that paid reviewers tend to be biased.',
        },
      },
      {
        solve: {
          title: 'Count the stated premises',
          prompt: '“The pool closes at 8, and it is already 8:30, so we cannot swim tonight.” How many premises does the speaker actually state? Type the number.',
          answer: 2,
          hints: [
            'Find the conclusion first: the “so” points to it.',
            'What is left over once you take out the conclusion? Count only what is said, not what is assumed.',
          ],
          solution: 'The conclusion is “we cannot swim tonight.” The stated premises are “the pool closes at 8” and “it is 8:30.” That is two. The hidden premise (a closed pool cannot be used) is assumed, not stated.',
          after: 'Two stated, one hidden. Most everyday arguments have a hidden premise or two.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Find a short argument you read or heard today (an ad, a comment, a friend). Write its conclusion and premises.',
          example: 'Ad: “Buy the pro model, since the cheap one broke on my cousin.” Conclusion: buy the pro. Premise: the cheap one broke once.',
        },
      },
      {
        code: {
          title: 'Write it in standard form',
          kind: 'write',
          prompt: 'Standardize this: “We should not hire him. He talked over everyone in the interview, and we need people who listen.” Label the premises P1, P2, the conclusion C, and add a hidden premise.',
          starter: 'He talks too much.',
          tests: [
            { name: 'Has a line labeled P1', uses: 'P1' },
            { name: 'Has a line labeled P2', uses: 'P2' },
            { name: 'Has a conclusion labeled C', uses: '\\bC\\s*:' },
            { name: 'Names a hidden premise', uses: 'hidden', flags: 'i' },
            { name: 'At least 30 words', words: [30, null] },
          ],
          hints: [
            'The conclusion comes first in the sentence: do not hire him.',
            'Stated premises: he talked over everyone, and the team needs listeners.',
            'Hidden: one interview shows how he usually behaves.',
          ],
          solution: 'P1: He talked over everyone in the interview.\nP2: We need people who listen.\nHidden: One interview shows how he usually behaves, so talking over people there means he will not listen on the job.\nC: We should not hire him.',
          review: 'Look for the conclusion identified correctly, both stated premises, and a hidden premise that really is needed (one interview is typical of him). Praise a fair, charitable hidden premise.',
          after: 'Look at the hidden premise you wrote. One interview may not show how someone behaves. That is where you would push back.',
        },
      },
      { say: 'Next time we sharpen our fallacy eye: knowing when a pattern is really a fallacy and when it is a fair argument that looks like one.' },
    ],
    recap: [
      'Find the conclusion first, then the premises. Words like so and because point the way.',
      'A hidden premise is the missing link the conclusion needs. State it, then judge it.',
      'Read charitably: standardize the strongest version before you criticize.',
      'Standard form lets you test validity, then truth, one premise at a time.',
    ],
    words: [
      { term: 'standard form', means: 'an argument written as numbered premises and a conclusion' },
      { term: 'indicator word', means: 'a word like so or because that points to a conclusion or a premise' },
      { term: 'hidden premise', means: 'an unstated claim the conclusion needs in order to follow' },
      { term: 'charitable reading', means: 'taking the strongest fair version of someone’s argument' },
    ],
    homework: {
      deed: 'Write one real argument from your day in standard form',
      how: '1. Pick a short argument from a comment thread, ad, email or conversation. 2. Copy it down. 3. Write it as P1, P2 … and C. 4. Add the hidden premise and write one line on whether it is true. 5. Keep the page: you will reuse the habit in your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phil201-6',
    title: 'Fallacy or fair argument?',
    minutes: 12,
    goals: [
      'Tell a real fallacy from a fair argument that looks like one',
      'Apply three questions to any reason someone gives',
      'Answer a fallacy politely and repair it',
    ],
    steps: [
      {
        say: 'Here is a trap for people who just learned the fallacies: calling everything a fallacy. Some arguments only look flawed. Today we sort them.',
        board: {
          title: 'PHIL 201 · Lesson 6: Fallacy or Fair?',
          lines: [
            'A name is not an argument',
            'Three questions test any reason',
            'Context decides',
          ],
        },
      },
      {
        say: 'Three questions work on almost any reason someone gives you. Is it relevant? Is it enough? Is there a fair alternative left out?',
        board: {
          title: 'Three questions',
          lines: [
            'Relevant? Does it bear on this claim at all?',
            'Enough? Does it carry the conclusion by itself?',
            'Alternatives? Is a fair option or explanation left out?',
          ],
        },
      },
      { say: 'Take authority. “My doctor says this medicine is safe.” Is that a fallacy? Not necessarily. Trusting experts is how we know most things.' },
      {
        say: 'An appeal to authority is fair when four things hold. It turns into a fallacy when one fails.',
        board: {
          title: 'When authority is fair',
          lines: [
            'The person is an expert in THIS field',
            'Other experts mostly agree',
            'The person has no big conflict of interest',
            'The claim is something others could check',
          ],
        },
      },
      { say: 'A famous actor selling a savings plan fails the first test. A chemist talking about chemistry passes it. Same form, different verdict.' },
      {
        check: {
          ask: 'A famous swimmer says, “This brand of laptop is the fastest.” What is the best verdict?',
          replies: [
            'A fair appeal to authority',
            'A weak appeal: swimming is not computing, and she may be paid',
            'A straw man',
            'A false dilemma',
          ],
          right: 1,
          why: 'Expertise in swimming does not carry over to laptops, and an endorsement is usually paid for. She fails two of the four tests.',
        },
      },
      { say: 'Now personal attacks. An ad hominem says “he is bad, so his claim is false.” But sometimes who speaks is relevant, as with a conflict of interest.' },
      {
        say: 'If a company says its product is safe, check who paid for the study. That does not prove the claim false. It tells you to look harder.',
        board: {
          title: 'Person vs claim',
          lines: [
            'Fallacy: “He is a jerk, so he is wrong.”',
            'Fair: “He profits if you believe it, so let us check.”',
            'A bias is a reason to check, never proof of falsehood',
          ],
        },
      },
      { say: 'Two more patterns you will hear. A red herring changes the subject. And “you too” (tu quoque) says, “You do it as well, so you can’t criticize me.”' },
      { say: 'Both dodge the question. If my claim is wrong, it is wrong whether or not you are a hypocrite. Stay on the claim, and say so politely.' },
      {
        lab: {
          title: 'Fallacy or fair?',
          at: 1,
          intro: 'Round table, please. Jun has five lines to sort. Some are fallacies, some are fair arguments that only sound similar.',
          steps: [
            {
              do: 'Read the first line',
              ask: '“An engineer who inspects bridges says this one needs repairs.” Verdict?',
              replies: ['Fair appeal to authority', 'Ad hominem', 'Red herring'],
              right: 0,
              why: 'She is an expert in the right field, and her claim can be checked by other inspectors. Trust here is reasonable.',
            },
            {
              do: 'Read the second line',
              ask: '“You say I should save more, but you buy coffee every day!” Verdict?',
              replies: ['A fair point about saving', 'Tu quoque: it dodges the advice itself', 'Hasty generalization'],
              right: 1,
              why: 'Whether the advice is good does not depend on the advisor’s habits. It may show hypocrisy, but it does not answer the claim.',
            },
            {
              do: 'Read the third line',
              ask: '“If we allow one late arrival, then soon no one will come on time.” Verdict?',
              replies: ['Fair: that is how every office works', 'Slippery slope: the steps are not shown', 'Circular reasoning'],
              right: 1,
              why: 'It claims a chain of events with no evidence for any link. A fair version would show why each step likely follows.',
            },
            {
              do: 'Read the fourth line',
              ask: '“This ad says its sleep app works, and the study was run by the app’s maker.” What is the right response?',
              replies: ['The app must be useless', 'Check for independent evidence', 'Believe it: they ran a study'],
              right: 1,
              why: 'The source’s interest is a reason to look for a second opinion, not proof the app fails. That is the fair use of “who is speaking.”',
            },
          ],
          record: 'In your own words: how can you tell a fair appeal from a fallacy?',
          after: 'Notice that you needed the context every time. A list of names cannot do that for you. The three questions can.',
        },
      },
      { say: 'Most fallacies are honest mistakes, not lies. People repeat what they heard. Assume that first, and you will argue better and make fewer enemies.' },
      { say: 'Also watch yourself. You commit these too, most when you are tired, proud or angry. Check your own reasons with the same three questions.' },
      { say: 'One last skill: the repair. When you meet a fallacy, name the flaw gently, then say what a good version would need. That keeps people talking.' },
      {
        check: {
          ask: 'A friend says, “Everyone says that diet works, so it must.” What is the best polite reply?',
          replies: [
            '“You are being irrational.”',
            '“Lots of people saying it is not the same as evidence. What did they measure?”',
            '“Fine, I believe you.”',
            '“Everyone is wrong.”',
          ],
          right: 1,
          why: 'It names the gap (popularity is not proof) without attacking the person and asks for what would count. That is a repair, not a gotcha.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Recall a time you used a weak reason in an argument. Which of the three questions would have caught it?',
          example: 'I said a band is great because everyone likes it. The question was: is that relevant? Popularity is not quality.',
        },
      },
      {
        code: {
          title: 'Reply without the gotcha',
          kind: 'write',
          prompt: 'A coworker says, “Ignore Priya’s plan. She was wrong about the last one.” Write a short, polite reply that names the flaw and asks to judge the plan on its merits.',
          starter: 'You are wrong.',
          tests: [
            { name: 'At least 35 words', words: [35, null] },
            { name: 'Mentions the plan or its merits', uses: '\\b(plan|merits|numbers|reasons|evidence)\\b', flags: 'i' },
            { name: 'Names the flaw (past, last time, the person…)', uses: '\\b(last one|before|past|person|her record|mistake)\\b', flags: 'i' },
            { name: 'Offers a constructive next step (let’s, can we, why not…)', uses: '\\b(let’s|let us|can we|could we|why not|how about|look at)\\b', flags: 'i' },
            { name: 'At least two sentences', sentences: [2, null] },
          ],
          hints: [
            'Start by agreeing on something small: she was wrong last time.',
            'Then point out that this plan has its own numbers and reasons.',
            'End with an invitation: can we look at the plan itself?',
          ],
          solution: 'Priya may have been wrong about the last plan, but that is about the past, not about this one. A plan stands or falls on its own numbers and reasons. Can we look at the budget and the schedule together and see whether they hold up?',
          review: 'Look for a calm tone, a clear naming of the flaw (judging the person, not the plan), and an invitation to look at the plan itself. No sarcasm.',
          after: 'That reply keeps the door open. You told the truth about the flaw and gave the coworker a way back to the plan.',
        },
      },
    ],
    recap: [
      'Do not just name fallacies. Ask: is the reason relevant, enough, and are fair alternatives left out?',
      'An appeal to authority is fair when the expert is in the field, others agree, no conflict, and it can be checked.',
      'Who is speaking can be a reason to check, never proof that the claim is false.',
      'Repair beats gotcha: name the gap kindly and ask what would count.',
    ],
    words: [
      { term: 'red herring', means: 'a point that changes the subject' },
      { term: 'tu quoque', means: 'saying “you do it too” instead of answering the claim' },
      { term: 'conflict of interest', means: 'a stake in the answer that can bend someone’s judgment' },
      { term: 'relevance', means: 'whether a reason really bears on the claim' },
    ],
    homework: {
      deed: 'Sort five real claims into fair, fallacy or unsure',
      how: '1. Collect five reasons people gave this week (news, ads, friends, comments). 2. For each, write the three questions: relevant, enough, alternatives. 3. Mark fair, fallacy or unsure and add one sentence of why. 4. For one fallacy, write a polite repair. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phil201-7',
    title: 'Truth tables for real sentences',
    minutes: 13,
    goals: [
      'Translate “only if” and “unless” sentences into logic',
      'Test an argument for validity with a truth table',
      'Use equivalences to rewrite a rule in a clearer form',
    ],
    steps: [
      {
        say: 'In Lesson 3 you learned the four connectives and built a table for if-then. Now we use them on sentences you read at school and at work.',
        board: {
          title: 'PHIL 201 · Lesson 7: Tables in Practice',
          lines: [
            'Translate English into letters and connectives',
            'Test validity by hunting for a bad row',
            'Rewrite rules with equivalences',
          ],
        },
      },
      {
        say: 'Translating is the hard part. English hides logic in small words. Three are worth memorizing.',
        board: {
          title: 'Small words, exact meanings',
          lines: [
            'P only if Q  =  if P then Q',
            'P if Q  =  if Q then P',
            'P unless Q  =  if not Q, then P',
            'neither P nor Q  =  not P and not Q',
          ],
        },
      },
      { say: '“You may enter only if you have a ticket.” That says: if you enter, you have a ticket. It does NOT say that having a ticket guarantees entry.' },
      { say: 'People swap these two all the time. Only if points at what is required. Without a ticket, no entry. With one, you might still be turned away.' },
      {
        check: {
          ask: '“I will go to the party only if Mia goes.” Mia does not go. What follows?',
          replies: [
            'I will go anyway',
            'I will not go',
            'Nothing: the sentence cannot be tested',
            'Mia will go next time',
          ],
          right: 1,
          why: '“Only if” means: if I go, then Mia goes. Mia is not going, so by modus tollens I am not going either.',
        },
      },
      {
        say: 'Now the method for testing validity with a table. List every row. Mark rows where all premises are true. Check the conclusion in just those rows.',
        board: {
          title: 'Table test for validity',
          lines: [
            '1. Letters for each simple statement',
            '2. Write every row of T and F',
            '3. Fill in each premise and the conclusion',
            '4. Any row with true premises and a false conclusion?',
            'Yes: invalid.  No such row: valid.',
          ],
        },
      },
      {
        say: 'Try it: “P or Q. Not P. Therefore Q.” Only one row has both premises true: P false and Q true. In that row, Q is true. No bad row, so it is valid.',
        board: {
          title: 'Disjunctive syllogism',
          lines: [
            'P  Q | P or Q | not P | Q',
            'T  T |   T    |   F   | T',
            'T  F |   T    |   F   | F',
            'F  T |   T    |   T   | T   (both premises true, Q true)',
            'F  F |   F    |   T   | F',
          ],
        },
      },
      { say: 'Compare “P or Q. P. Therefore not Q.” Row one: P and Q both true. Premises true, conclusion false. A bad row, because “or” is inclusive. Invalid.' },
      {
        solve: {
          title: 'How many bad rows?',
          prompt: 'Test “If P then Q. Q. Therefore P.” For how many of the four rows are both premises true while the conclusion is false? Type the number.',
          answer: 1,
          hints: [
            'Premises true means: P → Q is true and Q is true. Which rows have Q true?',
            'Of those rows, find the one where P is false. The conclusion P is false there.',
          ],
          solution: 'Q is true in rows TT and FT. In TT, P is true, so the conclusion holds. In FT, P → Q is true, Q is true and P is false: premises true, conclusion false. One bad row, so the form (affirming the consequent) is invalid.',
          after: 'One bad row is enough, and now you can show it, not just feel it.',
        },
      },
      { say: 'Tables grow fast: three letters need eight rows and four need sixteen. For anything bigger, people use software, but the idea is the same.' },
      {
        say: 'Equivalences let you rewrite a rule so it is easier to check. Two statements are equivalent when their tables are identical.',
        board: {
          title: 'Four equivalences to keep',
          lines: [
            'If P then Q  =  if not Q then not P (contrapositive)',
            'not (P and Q)  =  not P or not Q',
            'not (P or Q)  =  not P and not Q',
            'If P then Q is NOT the same as if Q then P (converse)',
          ],
        },
      },
      { say: 'The two middle ones are De Morgan’s laws. “It is not true that I have cash and a card” means “I lack cash, or I lack a card.” Not both missing.' },
      { say: 'Equivalence is also how you spot a trap. “If you study, you pass” and “if you pass, you studied” sound alike, but they are different claims.' },
      { say: 'The contrapositive is a handy check on any rule. “If it is a mammal, it has hair” is the same claim as “If it has no hair, it is not a mammal.”' },
      {
        check: {
          ask: 'Which is equivalent to “It is not true that the store is open and the lights are on”?',
          replies: [
            'The store is closed and the lights are off',
            'The store is closed, or the lights are off',
            'The store is open or the lights are on',
            'The store is open and the lights are off',
          ],
          right: 1,
          why: 'De Morgan: not (P and Q) means not P or not Q. At least one of them fails. It does not say that both fail.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick a rule you live by (a school, work or house rule). Write it as if-then, then write its contrapositive.',
          example: 'Rule: If you are late, you text the team. Contrapositive: If you did not text, you were not late (or you broke the rule).',
        },
      },
      {
        lab: {
          title: 'Which rows are bad?',
          at: 0,
          intro: 'Demonstration table. The cards show every row of an argument. Mark the ones that would sink it.',
          steps: [
            {
              do: 'Lay out “If P then Q. Not P. So not Q.”',
              see: 'Four rows appear. The rows with not-P true are the bottom two: P false with Q true, and P false with Q false.',
            },
            {
              do: 'Find the bad row',
              ask: 'In which row are both premises true and the conclusion “not Q” false?',
              replies: ['P true, Q true', 'P false, Q true', 'P false, Q false'],
              right: 1,
              why: 'With P false, “if P then Q” is true, and “not P” is true. Q is true, so “not Q” is false. Premises true, conclusion false: invalid (denying the antecedent).',
            },
            {
              do: 'Test the contrapositive version',
              ask: 'What about “If P then Q. Not Q. So not P”?',
              replies: ['Valid: no bad row', 'Invalid: one bad row', 'Cannot be tested'],
              right: 0,
              why: 'Not Q true means Q is false. For P → Q to also be true, P must be false. So not P holds in every row where the premises hold. Valid: modus tollens.',
            },
          ],
          record: 'In your own words: what does a “bad row” tell you?',
          after: 'Row hunting turns a feeling that an argument is shaky into something you can point at.',
        },
      },
    ],
    recap: [
      'Only if marks what is required: P only if Q means if P then Q.',
      'To test validity, list the rows and hunt for one with true premises and a false conclusion.',
      'De Morgan: not (P and Q) = not P or not Q; not (P or Q) = not P and not Q.',
      'The contrapositive of an if-then is equivalent; its converse is not.',
    ],
    words: [
      { term: 'contrapositive', means: 'if not Q then not P, equivalent to if P then Q' },
      { term: 'converse', means: 'if Q then P, not equivalent to if P then Q' },
      { term: 'De Morgan’s laws', means: 'rules for pushing a “not” through an and or an or' },
      { term: 'equivalent', means: 'having exactly the same truth table' },
      { term: 'bad row', means: 'a row with true premises and a false conclusion' },
    ],
    homework: {
      deed: 'Translate five real rules into logic and test one argument',
      how: '1. Collect five rules or sentences with if, only if or unless (a class syllabus, an app’s terms, a game). 2. Write each with letters and connectives. 3. Write the contrapositive of two. 4. Build a four-row table for one argument and mark any bad row. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phil201-8',
    title: 'Everyday numbers: odds, risk and value',
    minutes: 13,
    goals: [
      'Work out the chance of combined events',
      'Use counts instead of percentages to avoid base-rate errors',
      'Compute the average value of a bet or a deal',
    ],
    steps: [
      {
        say: 'Lesson 4 warned you about traps with numbers. Today you practice the arithmetic that keeps you out of them. Bring a pencil.',
        board: {
          title: 'PHIL 201 · Lesson 8: Numbers You Can Use',
          lines: [
            'Chances of combined events',
            'Counts beat percentages',
            'Expected value: what a bet is worth',
          ],
        },
      },
      {
        say: 'Rule one: for independent events, multiply. Two fair coin flips, both heads: one half times one half is one quarter.',
        board: {
          title: 'And / or / at least one',
          lines: [
            'Independent AND: multiply the chances',
            'Exclusive OR (cannot both happen): add the chances',
            'At least one: 1 minus the chance of none',
          ],
        },
      },
      { say: '“At least one” is where people stumble. Roll a die twice: chance of at least one six? Not two sixths. Find the chance of no sixes, then subtract.' },
      { say: 'No six on one roll is 5 out of 6. On both rolls: 5/6 times 5/6, which is 25/36. So at least one six is 1 minus 25/36, which is 11/36.' },
      { say: 'Why multiply? Picture 36 equally likely pairs of rolls. In 25 of them neither die shows a six. The other 11 have at least one.' },
      {
        solve: {
          title: 'At least one head',
          prompt: 'You flip a fair coin three times. What is the chance of at least one head? Give a fraction like 3/8 or a decimal.',
          answer: '7/8',
          accept: ['0.875', '87.5%'],
          hints: [
            'Find the chance of NO heads: three tails in a row.',
            'One half times one half times one half is 1/8. Subtract that from 1.',
          ],
          solution: 'No heads means three tails: 1/2 × 1/2 × 1/2 = 1/8. At least one head is 1 − 1/8 = 7/8, or 0.875.',
          after: 'The “1 minus none” trick will save you on almost every at-least-one question.',
        },
      },
      {
        say: 'Rule two: use counts. Percentages hide the base rate, and counts show it. Imagine 1,000 people and count heads in the actual boxes.',
        board: {
          title: 'The 1,000 people method',
          lines: [
            'Picture 1,000 people (or 10,000)',
            'Split them by the base rate',
            'Apply the test’s hit and false-alarm rates to each group',
            'Compare the counts that tested positive',
          ],
        },
      },
      { say: 'Example. A condition affects 2 in 100 people. A test catches 90% of cases and wrongly flags 10% of healthy people. Out of 1,000 people, what happens?' },
      { say: '20 have it, and the test catches 18. 980 do not, and 10% of them, 98, are flagged. So 116 test positive, and only 18 of those truly have it.' },
      {
        check: {
          ask: 'In that example, about what share of positive tests are true cases?',
          replies: [
            'About 90%',
            'About 16%',
            'About 50%',
            'About 2%',
          ],
          right: 1,
          why: '18 true positives out of 116 positives is about 16%. The base rate is low enough that false alarms outnumber real cases, even with a decent test.',
        },
      },
      {
        say: 'Rule three: expected value. Multiply each outcome by its chance and add up. It tells you what a bet is worth on average, not what any one try gives.',
        board: {
          title: 'Expected value (EV)',
          lines: [
            'EV = sum of (outcome × chance)',
            'Raffle: 1,000 tickets, one $500 prize, tickets cost $2',
            'Prize value per ticket: 500 ÷ 1,000 = $0.50',
            'Net per ticket: 0.50 − 2 = −$1.50',
          ],
        },
      },
      { say: 'Insurance is a bet with negative expected value too, yet it is worth it: it protects you from a loss you could not afford. Value is not only money.' },
      { say: 'A negative EV does not mean never buy a raffle ticket. Charity raffles are fine. It means do not tell yourself you are making money.' },
      {
        solve: {
          title: 'Is the game fair?',
          prompt: 'A game costs $3 to play. You roll a fair die and win $6 if you roll a six, otherwise nothing. What is your average net result per play, in dollars? Use a minus sign for a loss.',
          answer: -2,
          unit: 'dollars',
          accept: ['-$2', '-2.00', 'loses $2'],
          hints: [
            'Average winnings: 6 times the chance of a six.',
            '6 × 1/6 = $1. Now subtract what you paid.',
          ],
          solution: 'Average winnings are $6 × 1/6 = $1. You paid $3, so the net is 1 − 3 = −$2 per play. On average you lose two dollars each time.',
          after: 'Casinos and carnival games run on exactly this arithmetic. This is paper math only: never put real money into it.',
        },
      },
      {
        check: {
          ask: 'A city has 500,000 people. A scary headline says a rare event “doubled” this year. What do you ask first?',
          replies: [
            'Doubled from what number to what number?',
            'Who wrote the headline?',
            'Is the city big?',
            'Is doubling a lot?',
          ],
          right: 0,
          why: 'Doubling from 1 case to 2 is a very different story than 1,000 to 2,000. Always ask for the actual counts behind a percentage.',
        },
      },
      { say: 'One caution on all of this: the numbers you start with are often guesses. Say so. Give a range, not a false exact figure.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one decision in your life where a chance or an average could help you. What numbers would you need?',
          example: 'Whether to buy the extended warranty: I need the repair rate and the repair cost, then compare to the warranty price.',
        },
      },
      {
        code: {
          title: 'Show your counts',
          kind: 'write',
          prompt: 'A rare allergy affects 1 in 200 people. A quick test catches 100% of real cases and wrongly flags 5% of everyone else. Imagine 2,000 people. In a short paragraph, give the counts and say what share of positives are real.',
          starter: 'The test is pretty good.',
          tests: [
            { name: 'At least 45 words', words: [45, null] },
            { name: 'Says how many have the allergy (10)', uses: '\\b10\\b' },
            { name: 'Says how many are flagged wrongly (about 100)', uses: '\\b(99|100)\\b' },
            { name: 'Mentions the positives (about 110) or a share', uses: '\\b(109|110|9%|10%|nine percent|about 9|about 10)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            '1 in 200 of 2,000 is 10 people with the allergy, and all 10 test positive.',
            'The other 1,990 get a false alarm 5% of the time: about 100 people.',
            'Positives: about 110, and only 10 are real, so about 9%.',
          ],
          solution: 'Of 2,000 people, 10 have the allergy and all 10 test positive. The other 1,990 are healthy, and 5% of them, about 100 people, are flagged by mistake. So roughly 110 people test positive, and only 10 of them are real, which is about 9%. A positive result is mostly a false alarm.',
          review: 'Check the counts: 10 true cases, about 100 false positives, about 110 positives, about 9% real. Praise the plain counts and the plain-English conclusion.',
          after: 'No formula needed: just counts. That is the habit that keeps doctors, judges and readers from being fooled.',
        },
      },
    ],
    recap: [
      'Independent events multiply. For at least one, find the chance of none and subtract from 1.',
      'Picture 1,000 people and use counts: the base rate then shows itself.',
      'Expected value is the sum of each outcome times its chance. A negative one means losing on average.',
      'When a percentage is scary, ask for the real counts behind it.',
    ],
    words: [
      { term: 'independent', means: 'one outcome does not change the chance of the other' },
      { term: 'at least one', means: 'one or more; found as 1 minus the chance of none' },
      { term: 'expected value', means: 'the average result of a bet, found by weighting outcomes by chance' },
      { term: 'false positive', means: 'a positive result for someone who does not have the thing' },
      { term: 'natural frequencies', means: 'counts of people instead of percentages' },
    ],
    homework: {
      deed: 'Work out the average value of one real offer on paper',
      how: '1. Pick something with odds and a price: a raffle at a local event, a warranty on a product page, a claw machine, a sweepstakes. 2. Find or estimate the chances and prizes. 3. Work out the expected value and the net per try. 4. Write two sentences on what you learned. Paper only: spend no real money.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phil201-9',
    title: 'On the job: checking a vendor’s claims',
    minutes: 13,
    goals: [
      'Break a sales claim into what is measured, against what, and by whom',
      'Run a claim check with a simple table',
      'Report the result to a manager in a short email',
    ],
    steps: [
      {
        say: 'Unit 3 is the work world. Today’s case: your manager forwards a software vendor’s brochure and asks, “Is this true? Should we buy it?”',
        board: {
          title: 'PHIL 201 · Lesson 9: Checking a Vendor',
          lines: [
            'The case: “Customers save 30% on time”',
            'Break the claim into parts',
            'Fill a claim-check table',
            'Report in one short email',
          ],
        },
      },
      { say: 'This task is common. Analysts, office managers, teachers and shop owners all get brochures. Nobody expects you to be an expert, only careful.' },
      {
        say: 'The brochure says: “Customers save 30% of their time, and 9 out of 10 recommend us.” Slow down. Each number hides questions.',
        board: {
          title: 'Questions behind a number',
          lines: [
            'Saved 30% of what, measured how?',
            'Compared with what: nothing, or a rival, or an old way?',
            'Which customers: all of them, or ones picked by the seller?',
            'Who ran the numbers, and who gains?',
          ],
        },
      },
      { say: '“9 out of 10 recommend us” is a classic. Out of how many asked? Asked when, and by whom? Ten happy customers handpicked by sales prove little.' },
      {
        check: {
          ask: '“Our clients cut costs by 30%.” Which question matters most first?',
          replies: [
            'Is 30% a big number?',
            '30% of what, compared with what, and who measured it?',
            'Is the company large?',
            'Is the brochure nicely designed?',
          ],
          right: 1,
          why: 'A percentage means nothing without its base and its comparison. A claim is only as good as what was measured and by whom.',
        },
      },
      {
        say: 'Now a tool. Open a spreadsheet, Excel or Google Sheets, and make a claim-check table. One row per claim, with the same columns every time.',
        board: {
          title: 'Claim-check table',
          lines: [
            'Claim | Evidence shown | Source | Strength (1-5)',
            'Gap: what is missing | How to check it',
            'Row 1: “saves 30% time” | a case study | vendor | 2',
            'Gap: sample, baseline | ask for 3 customer references',
          ],
        },
      },
      { say: 'Rate strength by the ladder from Lesson 4. A vendor’s own case study is a story. An independent test or a trial on your own data is much higher.' },
      { say: 'Good vendors help with this. Ask for a free trial, a reference call with a customer your size, and the terms in writing. If they dodge, note that too.' },
      {
        say: 'Reference calls have traps. The vendor picked the people, so you hear the happiest. Ask each one what went wrong, and what they would do differently.',
        board: {
          title: 'Three reference-call questions',
          lines: [
            'What problem did you have before, and is it solved?',
            'What went wrong, and how did the vendor respond?',
            'What would you want to know if you were me?',
          ],
        },
      },
      { say: 'Check the fine print. A “30% saving” may need the premium plan, a long contract or extra training. Ask what the quoted price includes.' },
      { say: 'Watch for pressure. “This price ends Friday” is not evidence about quality. It is a reason to slow down, and to say so politely.' },
      {
        check: {
          ask: 'A salesperson says, “Ten of our customers will tell you it works.” What does this show?',
          replies: [
            'Strong proof the product works',
            'Little: ten customers chosen by the seller may all be happy ones',
            'That the product is expensive',
            'That the salesperson is dishonest',
          ],
          right: 1,
          why: 'A handpicked sample is biased by selection. It is not proof of dishonesty, but you need a sample you chose yourself, such as a trial.',
        },
      },
      {
        say: 'Last step: tell your manager. Keep it to a few sentences: the question, what you found, how sure you are, and what you suggest.',
        board: {
          title: 'A short report email',
          lines: [
            'Bottom line first: buy, wait, or trial',
            'Two or three findings, with the evidence level',
            'What is still unknown',
            'Next step and who does it',
          ],
        },
      },
      { say: 'Keep your tone fair. You are not accusing the vendor of lying. You are saying the claim is not yet shown, and listing what would show it.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is a vendor’s own case study weak evidence, and what would be stronger?',
          look: ['vendor', 'bias', 'sample', 'independent', 'trial', 'compare'],
          model: 'A vendor picks which customers and results to show, so the case study leaves out failures and has no fair comparison. Stronger evidence is an independent review, or a trial on your own data with a comparison to what you do now.',
        },
      },
      {
        code: {
          title: 'Write the email to your manager',
          kind: 'write',
          prompt: 'A vendor claims their scheduling app “saves teams 30% of their time.” You found only the vendor’s own case study. Write a short email to your manager with a recommendation.',
          starter: 'Hi, it looks good.',
          tests: [
            { name: 'At least 50 words', words: [50, null] },
            { name: 'Gives a recommendation (recommend, suggest, trial, wait)', uses: '\\b(recommend|suggest|trial|wait|pilot)\\b', flags: 'i' },
            { name: 'Names the evidence and its weakness (case study, vendor, own data…)', uses: '\\b(case study|vendor|their own|selected|biased|only)\\b', flags: 'i' },
            { name: 'Says what is unknown or the next step', uses: '\\b(unknown|do not know|don’t know|next step|ask|check|reference)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Open with your bottom line: a free trial before buying.',
            'Say what you found: only the vendor’s own case study, with no comparison shown.',
            'Say what you still need: references from similar teams, and a trial on your own schedule.',
          ],
          solution: 'Hi Dana, I recommend a free trial before we buy. The 30% claim rests only on the vendor’s own case study, so we do not know how many teams were counted or what they were compared with. I suggest we ask for two references from teams our size and run a two-week trial on our own schedule. If the saving shows up in our numbers, I would be comfortable buying.',
          review: 'Look for a clear recommendation up front, a fair statement of how weak the evidence is, what is unknown, and a concrete next step. A calm, businesslike tone.',
          after: 'That is the email a manager wants: the answer first, the evidence honestly sized, and a next step.',
        },
      },
    ],
    recap: [
      'Every number in a claim hides questions: of what, compared with what, measured by whom.',
      'A claim-check table (claim, evidence, source, strength, gap) keeps a review honest and repeatable.',
      'Handpicked customers and the seller’s own case study are weak evidence. A trial on your own data is strong.',
      'Report with the bottom line first, the evidence level, the unknowns and a next step.',
    ],
    words: [
      { term: 'baseline', means: 'what a result is compared against' },
      { term: 'selection bias', means: 'a sample chosen in a way that favors one answer' },
      { term: 'case study', means: 'a story of one customer, usually written by the seller' },
      { term: 'pilot', means: 'a small trial run before a full commitment' },
    ],
    homework: {
      deed: 'Fill a claim-check table for a real product page and email the result',
      how: '1. Pick a real product page or ad with at least three claims (an app, a gadget, a course). 2. In a spreadsheet, make columns: claim, evidence shown, source, strength 1 to 5, gap, how to check. 3. Fill a row per claim. 4. Write a five-sentence email to a friend or family member with your bottom line, and send it or save it as a draft.',
      link: 'https://www.consumerreports.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phil201-10',
    title: 'On the job: reading a study or news report',
    minutes: 13,
    goals: [
      'Trace a news headline back to the study behind it',
      'Tell absolute risk from relative risk',
      'Write a short, fair evidence note for an editor or a team',
    ],
    steps: [
      {
        say: 'Today’s case: you work on a small newsletter. The editor sends a headline, “Coffee drinkers live longer,” and asks, “Can we run this?”',
        board: {
          title: 'PHIL 201 · Lesson 10: Reading a Study',
          lines: [
            'The case: a headline and an editor',
            'Go back to the source',
            'Check the design and the numbers',
            'Write a fair evidence note',
          ],
        },
      },
      { say: 'Journalists, analysts, teachers and health educators all do this. Headlines are written to be read, not to be careful, so the work is in the source.' },
      {
        say: 'Step one: find the original. Press releases and news stories shorten and sharpen. Look for the paper’s title, its authors, and the journal or source.',
        board: {
          title: 'Trace the claim',
          lines: [
            'Headline -> news story -> press release -> paper',
            'Look for the paper’s title and authors',
            'Read the abstract: aim, method, result, limits',
            'Is it peer reviewed, or a preprint?',
          ],
        },
      },
      { say: 'Many papers are easy to search. PubMed lists abstracts of medical studies. You need not read all the math: the abstract and the limits tell you most.' },
      { say: 'Press releases come from the university or the journal and are written to attract attention. They often drop the caveats the paper itself states.' },
      { say: 'A preprint is a paper not yet checked by other experts. It may be fine, but treat it as early. Say so in anything you write.' },
      {
        check: {
          ask: 'A story cites “a new study” but gives no title or authors. What is the best first move?',
          replies: [
            'Trust it: the story says it is a study',
            'Search for the original paper before repeating the claim',
            'Ignore the topic entirely',
            'Ask a friend what they think',
          ],
          right: 1,
          why: 'Without the source you cannot judge the sample, the design or the numbers. Finding the original is the basic step.',
        },
      },
      {
        say: 'Step two: the design. Did researchers just watch what people did, or did they assign people to groups at random? The first can only show a link.',
        board: {
          title: 'Design and its limit',
          lines: [
            'Observational: watch groups, compare. Shows links.',
            'Randomized trial: assign by chance. Can test cause.',
            'Look at sample size and who was included',
            'Hidden third factors (age, income, habits)',
          ],
        },
      },
      { say: 'Coffee studies are mostly observational. Coffee drinkers may differ in other ways, from sleep to income, so “coffee causes long life” goes too far.' },
      {
        say: 'Step three: the numbers. “Doubles the risk” sounds huge. Ask for the actual risk before and after. Relative risk hides the size of the thing.',
        board: {
          title: 'Relative vs absolute risk',
          lines: [
            'Relative: “risk doubled”',
            'Absolute: 1 in 10,000 became 2 in 10,000',
            'Same change, very different feeling',
            'Always ask: out of how many?',
          ],
        },
      },
      {
        solve: {
          title: 'Absolute change',
          prompt: 'A headline says a habit “triples the risk” of a rare condition. The risk goes from 2 in 10,000 to 6 in 10,000. How many extra cases per 10,000 people is that?',
          answer: 4,
          hints: [
            'Subtract the old count from the new count.',
            '6 minus 2.',
          ],
          solution: 'Before: 2 per 10,000. After: 6 per 10,000. The difference is 4 extra cases per 10,000 people, which is 0.04 percentage points. “Triples” is true but sounds far bigger than 4 in 10,000.',
          after: 'Both statements are true. Only one tells the reader how large the effect is.',
        },
      },
      {
        check: {
          ask: 'A study finds students who sleep more get higher grades. What is the fairest summary?',
          replies: [
            'More sleep raises grades',
            'Sleep and grades are linked in this sample, but the study cannot show sleep is the cause',
            'Grades make students sleep',
            'The study is useless',
          ],
          right: 1,
          why: 'An observational link is real information, but cause needs more: random assignment, or strong reasons to rule out other factors.',
        },
      },
      { say: 'Also check the size of the sample and who paid. A study of 12 people, or one paid for by a maker of the product, deserves a little more caution.' },
      { say: 'One study is rarely the last word. Look for a review that pools many studies, or at least whether other teams found something similar.' },
      { say: 'Say what you do not know. “One study of 400 adults, observational, not yet repeated” is honest and still useful. Certainty you do not have is not.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a health or news claim you shared or believed. What would you now want to check before repeating it?',
          example: 'A post said a food “cuts cancer risk 50%.” I would ask: relative or absolute, what design, and who paid for it?',
        },
      },
      {
        code: {
          title: 'Write the evidence note',
          kind: 'write',
          prompt: 'Your editor asks about the headline “Coffee drinkers live longer.” The original paper is an observational study of 20,000 adults. Write a short note: can we run it, and how should we word it?',
          starter: 'Sure, run it.',
          tests: [
            { name: 'At least 55 words', words: [55, null] },
            { name: 'Mentions the design (observational, study of…)', uses: '\\b(observational|study|sample|20,000|adults)\\b', flags: 'i' },
            { name: 'Names the limit (cause, causes, link, linked, other factors)', uses: '\\b(cause|causes|link|linked|association|other factors|third factor)\\b', flags: 'i' },
            { name: 'Suggests careful wording (may, linked, associated, “drinkers tend”)', uses: '\\b(may|linked|associated|tend|suggest)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Say what the study was: observational, 20,000 adults.',
            'Say what it cannot show: that coffee is the cause.',
            'Offer a safer headline: “Coffee drinkers tend to live longer, study finds.”',
          ],
          solution: 'We can run it with different wording. The paper is an observational study of 20,000 adults, so it shows that coffee drinkers tend to live longer, but it cannot show that coffee is the cause. People who drink coffee may differ in other ways, such as sleep or income. I suggest the headline “Coffee drinkers tend to live longer, study finds,” with a line saying the study cannot prove cause.',
          review: 'Look for the study type named, the limit on cause stated, and a concrete safer headline. Fair and useful, not a rejection of the story.',
          after: 'You did not kill the story. You made it true. That is the editor’s favorite kind of colleague.',
        },
      },
    ],
    recap: [
      'Trace a headline to its source: paper, authors, whether it was peer reviewed.',
      'Observational studies show links. Randomized trials can test cause.',
      'Ask for absolute numbers, since “doubles” or “triples” can hide a tiny change.',
      'A good evidence note gives the design, the limit and safer wording.',
    ],
    words: [
      { term: 'observational study', means: 'a study that compares groups without assigning them' },
      { term: 'randomized trial', means: 'a study that assigns people to groups by chance' },
      { term: 'peer review', means: 'checking of a paper by other experts before it is published' },
      { term: 'preprint', means: 'a paper shared before peer review' },
      { term: 'relative risk', means: 'how many times bigger one risk is than another' },
      { term: 'absolute risk', means: 'the actual chance, such as 2 in 10,000' },
    ],
    homework: {
      deed: 'Trace one news claim to its study and write a five-line note',
      how: '1. Choose a news story that says “a study finds.” 2. Find the original paper or its abstract (PubMed, Google Scholar, or the journal’s site). 3. Write five lines: the claim, the study type, the sample, the key number as an absolute figure, and the main limit. 4. Do not give health advice to anyone: this is a reading exercise.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phil201-11',
    title: 'On the job: rules that must be exact',
    minutes: 13,
    goals: [
      'Turn a written policy into logic you can test',
      'Build test cases for a rule in a spreadsheet',
      'Write rules and searches without hidden ambiguity',
    ],
    steps: [
      {
        say: 'Today’s case: you are an operations assistant. The store’s refund policy is causing arguments, and your boss asks you to make it clear.',
        board: {
          title: 'PHIL 201 · Lesson 11: Exact Rules',
          lines: [
            'The case: a refund policy that people read differently',
            'Translate it into and / or / not',
            'Test it with cases in a spreadsheet',
            'Rewrite it so one reading remains',
          ],
        },
      },
      { say: 'This is real work for assistants, analysts and anyone who writes instructions. Clear rules save time, money and awkward conversations at the counter.' },
      { say: 'Policies, contracts, forms and software rules are all logic in disguise. Where the logic is loose, people argue and customers get angry.' },
      {
        say: 'Here is the policy: “Refunds are given if the item is unused and returned within 30 days, or if it is defective.” Read it slowly.',
        board: {
          title: 'The policy as written',
          lines: [
            'Refunds are given if the item is unused',
            'and returned within 30 days,',
            'or if it is defective.',
            'Where does the “or” cut?',
          ],
        },
      },
      { say: 'The trouble is grouping. Does “or defective” attach to the whole first part, or just to “returned”? Different groupings give different answers.' },
      {
        say: 'Say the sensible reading with parentheses: (unused AND within 30 days) OR defective. A defective item is refunded anytime. Now it is exact.',
        board: {
          title: 'With parentheses',
          lines: [
            'U = unused    D = within 30 days    F = defective',
            'Refund = (U and D) or F',
            'Not: U and (D or F)',
            'Parentheses are how logic says what binds to what',
          ],
        },
      },
      {
        check: {
          ask: 'A customer returns a used item on day 10, and it is not defective. Under (U and D) or F, is a refund due?',
          replies: [
            'Yes, because it was within 30 days',
            'No: it is not unused and not defective',
            'Yes, because customers are always right',
            'It cannot be decided',
          ],
          right: 1,
          why: 'U is false, so (U and D) is false. F is false too. False or false is false, so no refund.',
        },
      },
      {
        say: 'Now test it with cases, the way a spreadsheet does. Put one case per row and a formula for the rule. Excel and Google Sheets both use OR and AND.',
        board: {
          title: 'The rule as a formula',
          lines: [
            'A: unused? B: days since purchase C: defective?',
            '=OR(AND(A2="yes", B2<=30), C2="yes")',
            'Row: yes, 10, no   ->  TRUE',
            'Row: no, 10, no    ->  FALSE',
          ],
        },
      },
      { say: 'Test cases are the secret weapon. Write rows for every kind of customer, including the edges: exactly 30 days, exactly 31. Rules fail at their edges.' },
      {
        solve: {
          title: 'Count the refunds',
          prompt: 'Rule: refund if (unused and within 30 days) or defective. Five returns: (yes,10,no), (no,10,no), (no,50,yes), (yes,31,no), (yes,30,no). How many get a refund?',
          answer: 3,
          hints: [
            'Check each case against (unused AND days <= 30) OR defective.',
            'Cases 1, 3 and 5 qualify. Which of the others does not?',
          ],
          solution: 'Case 1 (unused, day 10): refund. Case 2 (used, not defective): no. Case 3 (used but defective): refund. Case 4 (unused but day 31): no. Case 5 (unused, day 30): refund, since 30 is within 30 days. Three refunds.',
          after: 'Cases 4 and 5 are the edges. Real disputes live there, which is why you write them down.',
        },
      },
      {
        say: 'The same skill drives searching. Library databases and job sites use AND, OR and NOT, and parentheses, just as logic does.',
        board: {
          title: 'Boolean search',
          lines: [
            'AND narrows: nurse AND night',
            'OR widens: nurse OR nursing',
            'NOT excludes: jaguar NOT car',
            '(nurse OR nursing) AND night  -- parentheses group',
          ],
        },
      },
      { say: 'Once the rule is exact, show it to the person who owns it. Say, “Here is how I read it, here are six cases. Which of these is wrong?”' },
      { say: 'Software teams do this too: a rule is written, then a list of tests. If you ever write code, you will meet it as unit tests.' },
      { say: 'Also watch the words “and/or” in a contract or form. Many lawyers avoid it because it is vague. Write “A or B, or both” when you mean inclusive.' },
      {
        check: {
          ask: 'Which search finds pages about either cats or dogs, but only those that mention vets?',
          replies: [
            'cats OR dogs AND vets',
            '(cats OR dogs) AND vets',
            'cats AND dogs OR vets',
            'cats NOT dogs AND vets',
          ],
          right: 1,
          why: 'Parentheses force the or to happen first. Without them, the search may read as cats, or dogs-and-vets, which is not what you meant.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a rule you follow (a school, work or app rule). Where could it be read two ways? Write both readings.',
          example: 'The gym says “free guests Monday or Tuesday after 5 and on weekends.” Does “after 5” apply to Monday only, or both days?',
        },
      },
      {
        code: {
          title: 'Rewrite the rule so it has one reading',
          kind: 'write',
          prompt: 'A policy reads: “Staff may work from home if they have finished training and have a manager’s approval or a doctor’s note.” Rewrite it with clear grouping, then give one test case.',
          starter: 'Staff can work from home.',
          tests: [
            { name: 'At least 40 words', words: [40, null] },
            { name: 'Uses clear grouping (both, either, parentheses, “and also”)', uses: '\\b(both|either|and also|in addition|\\(|as well as)\\b', flags: 'i' },
            { name: 'Mentions the three conditions', uses: 'training', flags: 'i' },
            { name: 'Mentions a test case or example (for example, case, if someone)', uses: '\\b(for example|test case|case|suppose|if someone|an employee who)\\b', flags: 'i' },
            { name: 'At least two sentences', sentences: [2, null] },
          ],
          hints: [
            'Decide what you think the policy means, then say it with “both” and “either”.',
            'For example: training is required, and then either approval or a doctor’s note.',
            'Add a test case: someone with a doctor’s note but no training.',
          ],
          solution: 'Staff may work from home only if they have finished training and also have either a manager’s approval or a doctor’s note. In other words, training is always required, and then one of the other two is enough. Test case: an employee who has a doctor’s note but has not finished training cannot work from home.',
          review: 'Look for a rewrite that has one reading (training required, then either approval or note), and a test case that checks it. If the writer chose the other reading, accept it when it is stated clearly.',
          after: 'Notice you had to decide what the rule meant. The writing of an exact rule is always that decision.',
        },
      },
    ],
    recap: [
      'Policies and forms are logic in disguise. Parentheses say what binds to what.',
      'Test a rule with cases in a spreadsheet, especially the edges, like day 30 and day 31.',
      'Boolean search is the same logic: AND narrows, OR widens, NOT excludes.',
      'Write rules with one reading: avoid “and/or” and say how the parts group.',
    ],
    words: [
      { term: 'ambiguity', means: 'wording that can reasonably be read in more than one way' },
      { term: 'Boolean search', means: 'searching with AND, OR and NOT' },
      { term: 'edge case', means: 'a case at the border of a rule, like exactly 30 days' },
      { term: 'test case', means: 'a specific example used to check how a rule behaves' },
    ],
    homework: {
      deed: 'Test a real rule with six cases in a spreadsheet',
      how: '1. Pick a real written rule: a library loan rule, a gym cancellation policy, a class late policy. 2. Write it with letters, and, or, not, and parentheses. 3. In Excel or Google Sheets, make a row per case (at least six, with two edges) and a formula using AND, OR, NOT. 4. Note any case where the wording gave you two readings.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phil201-12',
    title: 'On the job: deciding and disagreeing well',
    minutes: 13,
    goals: [
      'Argue the other side fairly before you answer it',
      'Write a decision memo that shows its reasons and doubts',
      'Disagree in a way that keeps people thinking',
    ],
    steps: [
      {
        say: 'Last case of the unit. Your team must choose between two options, and your manager asks for a recommendation, in writing, by tomorrow.',
        board: {
          title: 'PHIL 201 · Lesson 12: Decide and Disagree',
          lines: [
            'The case: a team choice with two options',
            'Steelman the side you disagree with',
            'Weigh the options and name your doubts',
            'Write a one-page decision memo',
          ],
        },
      },
      { say: 'Almost every job has this moment. Good reasoning at work is less about winning arguments and more about helping a group choose well.' },
      {
        say: 'A rule from the thinker Anatol Rapoport, made popular by Daniel Dennett: before you criticize a view, state it so well the other person thanks you.',
        board: {
          title: 'Steelmanning, in four steps',
          lines: [
            '1. Restate their view so clearly they say, “Exactly.”',
            '2. List what you agree with, even if small',
            '3. Say what you learned from them',
            '4. Only then, say your disagreement',
          ],
        },
      },
      { say: 'A steelman is the opposite of a straw man. It is the strongest fair version of the other side. You can still disagree afterward, and then it counts.' },
      {
        check: {
          ask: 'Your teammate prefers Option B. What is the best first sentence in your reply?',
          replies: [
            'Option B is a bad idea.',
            'So you prefer B because it is cheaper and starts sooner. Did I get it right?',
            'Everyone knows A is better.',
            'You never think things through.',
          ],
          right: 1,
          why: 'It states their reasons fairly and checks you got them right. People listen to disagreement after they feel understood.',
        },
      },
      {
        say: 'Now weigh the options. List what matters, give each a weight, and score each option. The table does not decide, but it exposes your reasons.',
        board: {
          title: 'A weighted table',
          lines: [
            'Criterion | Weight | Option A | Option B',
            'Cost | 3 | 4 | 2',
            'Speed | 2 | 2 | 5',
            'Risk | 3 | 3 | 3',
            'Weighted total = sum of weight x score',
          ],
        },
      },
      { say: 'Do the arithmetic. Option A: 3×4 + 2×2 + 3×3 = 25. Option B: 3×2 + 2×5 + 3×3 = 25. A tie! Now the real question appears: are the weights right?' },
      { say: 'That is the table’s gift. When it ties or surprises you, you look at the weights, which is where the real disagreement was hiding.' },
      {
        say: 'Next, a trick from the decision researcher Gary Klein: the pre-mortem. Imagine it is a year from now and your choice failed. Why did it fail?',
        board: {
          title: 'The pre-mortem',
          lines: [
            'Assume the decision has failed',
            'Each person writes reasons it failed',
            'Pick the likeliest two or three',
            'Change the plan or add a check for each',
          ],
        },
      },
      { say: 'Keep the pre-mortem short: five minutes, one sheet of paper. A short habit that you actually use beats a long ritual that you skip.' },
      { say: 'It works because it makes doubt safe to voice. People who would hold back saying “I’m worried about this” will happily explain why it “failed.”' },
      {
        check: {
          ask: 'A team is about to approve a plan and everyone seems sure. What helps most?',
          replies: [
            'Approve quickly to save time',
            'Run a pre-mortem: assume it failed and list why',
            'Ask only the most senior person',
            'Wait for a better plan to appear',
          ],
          right: 1,
          why: 'Strong agreement can hide doubts nobody wants to voice. Imagining failure invites them out while there is still time to act.',
        },
      },
      {
        say: 'Finally, the memo itself. Put your recommendation at the top, then the reasons, then what could change your mind. Keep it to a page.',
        board: {
          title: 'A one-page decision memo',
          lines: [
            'Recommendation: one sentence',
            'Why: the top two or three reasons',
            'The other side: its best point, fairly stated',
            'Doubts, and what would change my mind',
            'Next step and a date',
          ],
        },
      },
      { say: 'Last, disagree in the open and kindly. Say what would change your mind. And when someone shows you are wrong, say “you’re right” and move on.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a real disagreement. Write the other person’s view in the strongest form you can, without the word “but.”',
          example: 'My sister wants to sell the car. She is paying for insurance on something we rarely use, and the money could go to rent.',
        },
      },
      {
        code: {
          title: 'Write the decision memo',
          kind: 'write',
          prompt: 'Your team must pick a free tool (Option A) or a paid tool (Option B) for tracking tasks. Write a short memo: your recommendation, the best point for the other option, and what would change your mind.',
          starter: 'I pick A.',
          tests: [
            { name: 'At least 60 words', words: [60, null] },
            { name: 'States a recommendation (recommend, suggest, choose)', uses: '\\b(recommend|suggest|choose|go with)\\b', flags: 'i' },
            { name: 'Gives the other side its best point (the case for, strongest, to be fair)', uses: '\\b(to be fair|best point|strongest|the case for|the other side|on the other hand)\\b', flags: 'i' },
            { name: 'Says what would change your mind', uses: '\\b(change my mind|would change|if we find|unless|reconsider)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'First sentence: your recommendation and the main reason.',
            'Second: “To be fair, Option B’s strongest point is…” and state it well.',
            'Third: say what you would need to see to change your recommendation.',
          ],
          solution: 'I recommend we start with the free tool (Option A) for two months. It covers what we need today and costs nothing. To be fair, the strongest case for Option B is that its reminders and reports would save the team time as we grow. I would reconsider if we pass ten people, or if the free tool’s limits slow us down in the first two months.',
          review: 'Look for a clear recommendation, a fair and strong statement of the other option, and a concrete change-my-mind condition. Tone calm and respectful.',
          after: 'Notice how the memo invites a better decision, even if someone disagrees. That is why managers keep asking for people who write like this.',
        },
      },
    ],
    recap: [
      'Steelman first: restate the other view so well they say “exactly,” then disagree.',
      'A weighted table exposes your reasons. A tie or a surprise sends you to the weights.',
      'A pre-mortem makes doubt safe: assume the plan failed and list why.',
      'A decision memo leads with the recommendation, then reasons, the other side and what would change your mind.',
    ],
    words: [
      { term: 'steelman', means: 'the strongest fair version of a view you disagree with' },
      { term: 'pre-mortem', means: 'imagining a plan has failed to find out why' },
      { term: 'criterion', means: 'something you judge options by, such as cost' },
      { term: 'decision memo', means: 'a short document giving a recommendation and its reasons' },
    ],
    homework: {
      deed: 'Write a one-page decision memo for a real choice in your own life',
      how: '1. Pick a real, low-stakes choice you face (a purchase, a schedule, a class). 2. Write the strongest case for the option you do NOT favor. 3. Make a small weighted table and total it. 4. Do a two-minute pre-mortem and note two reasons it could fail. 5. Write the memo: recommendation, reasons, other side, doubts, next step.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phil201-13',
    title: 'Project: plan your Claim File',
    minutes: 12,
    goals: [
      'Choose a claim that is specific, checkable and matters to you',
      'Turn it into a question and an evidence plan',
      'Set up a source log you will keep for the whole project',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one thing and keep it: a Claim File, a short, honest review of one claim that matters to you.',
        board: {
          title: 'PHIL 201 · Lesson 13: Plan the Claim File',
          lines: [
            'The project: one claim, checked properly',
            'Lesson 13: plan  ·  14: do  ·  15: check',
            'Lesson 16: finish and show it',
            'Each lesson’s homework is that step, for real',
          ],
        },
      },
      { say: 'Why this project? You meet claims every day, about money, health, news and products. A habit of checking them beats any one answer.' },
      {
        say: 'Step one is choosing well. A good claim is specific, checkable and close to your life. A bad one is huge, vague or impossible to test.',
        board: {
          title: 'A good claim to check',
          lines: [
            'Specific: one sentence with a number or a clear verb',
            'Checkable: evidence exists that you can find',
            'Yours: it affects a choice you really face',
            'Safe: it is not a diagnosis, a legal case or someone’s secret',
          ],
        },
      },
      { say: '“Social media is bad” is too vague. “Using a phone in the hour before bed makes people sleep worse” is specific and has real research behind it.' },
      {
        check: {
          ask: 'Which claim is the best choice for a Claim File?',
          replies: [
            'Politicians lie',
            '“This $40 standing desk cover really reduces back pain”',
            'Everything on the internet is fake',
            'My neighbor is hiding something',
          ],
          right: 1,
          why: 'It is specific, checkable, and about a real purchase. The others are too vague, or about a person whose private life is not yours to investigate.',
        },
      },
      { say: 'Write the claim in the seller’s or speaker’s own words when you can. Rewording it can quietly make it weaker or stronger than it was.' },
      { say: 'Safety matters. Do not pick a claim that has you diagnose someone, give legal advice, or dig into a private person. Stay with products and news.' },
      {
        say: 'Next, turn the claim into a question, with a verdict scale. You are not trying to prove it. You are learning how far to trust it.',
        board: {
          title: 'From claim to question',
          lines: [
            'Claim: “Phones before bed hurt sleep.”',
            'Question: How strong is the evidence for that?',
            'Verdict scale: weak · mixed · fairly strong · strong',
            'Confidence: a number from 0 to 100',
          ],
        },
      },
      { say: 'Now the evidence plan. Decide before you search what would count as strong evidence and what would count as weak. This keeps you honest.' },
      { say: 'A claim you pay for, like a course or a gadget, makes a fine project. You will use the verdict, and you will care enough to finish.' },
      { say: 'Plan to look for both sides. If you only search for support, you will find it, whatever the truth. Write down one search aimed at evidence against.' },
      {
        say: 'Set up your source log. One spreadsheet or page, with the same columns for every source. You will fill it in Lesson 14.',
        board: {
          title: 'Source log columns',
          lines: [
            'Source | Type | Who made it | Who gains',
            'Main point | Evidence level 1-5',
            'Supports or opposes? | Weak spot',
          ],
        },
      },
      {
        check: {
          ask: 'Before searching, why write down what would count as strong evidence?',
          replies: [
            'It makes the search faster',
            'It stops you from judging evidence by whether you like its answer',
            'It is required by law',
            'It proves your claim',
          ],
          right: 1,
          why: 'Deciding the standard in advance protects you from moving the goalposts. Without it, evidence you like gets a pass and evidence you dislike gets picked apart.',
        },
      },
      { say: 'Aim for four sources or more of different kinds: a primary source, an independent review, and one that disagrees. Budget about two hours in all.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three claims you might check. For each, jot why it matters to you. Circle the one you will use.',
          example: 'Magnesium helps sleep; the app “learn Spanish in 3 months”; that electric cars cost less over five years. I choose the second: I am about to pay for it.',
        },
      },
      {
        code: {
          title: 'Write the plan page',
          kind: 'write',
          prompt: 'Write page one of your Claim File: the claim in one sentence, why it matters to you, the question, and what would count as strong evidence.',
          starter: 'My claim.',
          tests: [
            { name: 'At least 55 words', words: [55, null] },
            { name: 'States a claim', uses: '\\bclaim\\b', flags: 'i' },
            { name: 'Says why it matters to you', uses: '\\b(matters|because|decide|deciding|buy|choose|affects)\\b', flags: 'i' },
            { name: 'Says what counts as strong evidence', uses: '\\b(strong|evidence|independent|study|trial|compare)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Sentence one: “My claim is…” in one clear sentence.',
            'Sentence two: why it matters, such as a purchase you are weighing.',
            'Sentence three: what strong evidence would look like, such as an independent test with a comparison.',
          ],
          solution: 'My claim is that a $40 desk cover reduces back pain at a standing desk. It matters to me because I am deciding whether to buy one for my room. My question is how strong the evidence for that claim is. Strong evidence would be an independent test with a comparison group, not just reviews from the seller or from buyers who already paid.',
          review: 'Look for a specific one-sentence claim, a real reason it matters, a clear question, and a standard of evidence stated before searching. Safe subject (no diagnosing or private people).',
          after: 'That is page one. Save it somewhere you will find it: you will build on this page in every lesson that follows.',
        },
      },
    ],
    recap: [
      'Choose a claim that is specific, checkable, close to your life and safe to look into.',
      'Turn it into a question with a verdict scale and a confidence number.',
      'Decide in advance what counts as strong evidence, and plan one search for evidence against.',
      'Set up one source log with the same columns for every source.',
    ],
    words: [
      { term: 'evidence plan', means: 'a standard for what counts as strong evidence, set before searching' },
      { term: 'source log', means: 'a table recording each source, its type, its maker and its weak spot' },
      { term: 'verdict scale', means: 'the ratings you can give a claim, from weak to strong' },
      { term: 'confidence', means: 'how sure you are, as a number from 0 to 100' },
    ],
    homework: {
      deed: 'Project step 1: choose your claim and write page one of the Claim File',
      how: '1. Brainstorm three claims from your life and pick one (safe, specific, checkable). 2. Write it in one sentence. 3. Write why it matters to you and the question you will answer. 4. Write what would count as strong evidence. 5. Make an empty source log with the columns from class. Save it all in one document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phil201-14',
    title: 'Project: gather and weigh the evidence',
    minutes: 13,
    goals: [
      'Find and log at least four sources of different kinds',
      'Standardize the argument for the claim and rate the evidence',
      'Collect the best case against your own claim',
    ],
    steps: [
      {
        say: 'Today you do the work. You have a claim, a question and an empty source log. Now you fill it, one source at a time, with a sharp eye.',
        board: {
          title: 'PHIL 201 · Lesson 14: Do the Work',
          lines: [
            'Find sources of different kinds',
            'Trace each one to its origin',
            'Log it, rate it, mark its weak spot',
            'Write the argument in standard form',
          ],
        },
      },
      {
        say: 'Look for four kinds of source. Spread your search so one kind does not decide the answer.',
        board: {
          title: 'Four kinds of source',
          lines: [
            'Primary: the study, the data, the official document',
            'Independent review: a neutral expert or testing group',
            'The maker or seller: useful, but interested',
            'Opposing voices: the best case against the claim',
          ],
        },
      },
      { say: 'Always trace claims back to where they started. If three articles all cite the same press release, that is one source, not three.' },
      { say: 'Log each source right away: who made it, who gains, the main point, and a rating from the ladder. A quick note now beats a vague memory.' },
      {
        check: {
          ask: 'Three news sites report the same “study.” Each links to one press release. How many independent sources is that?',
          replies: [
            'Three, since there are three sites',
            'One: they all rest on the same press release',
            'Zero, because news is never evidence',
            'Six',
          ],
          right: 1,
          why: 'Repetition is not confirmation. If the chain leads to one origin, you have one source, however many times it was repeated.',
        },
      },
      {
        say: 'Now the argument itself. Use Lesson 5: write your claim’s best case in standard form, with premises and a hidden premise.',
        board: {
          title: 'Example in standard form',
          lines: [
            'P1: A sleep lab found less back pain with the cover.',
            'P2: The lab was independent and used a comparison group.',
            'Hidden: Results with 30 people apply to people like me.',
            'C: The cover probably reduces my back pain.',
          ],
        },
      },
      { say: 'Test it like you learned. Is it valid? Are the premises true, and how do you know? Mark each premise with the evidence level behind it.' },
      {
        say: 'Next, hunt for fallacies, but in the sources, not just in people. Check each against the three questions: relevant, enough, alternatives.',
        board: {
          title: 'Check each source for',
          lines: [
            'Hasty generalization: a tiny or picked sample',
            'Correlation sold as cause',
            'Relative numbers with no counts',
            'Authority outside their field, or paid',
          ],
        },
      },
      { say: 'Save the address of every page, and the date you read it. Pages change, and a reader should be able to find what you found.' },
      { say: 'Do the numbers with counts. If a source says “doubles” or “50% better,” write the actual figures in your log, or note that they are missing.' },
      {
        say: 'Last, the hardest part: build the best case against your claim. Search for it on purpose. Write it in standard form, as fairly as you can.',
        board: {
          title: 'The case against',
          lines: [
            'Search: “does not work”, “criticism”, “problems with”',
            'Write the strongest opposing argument fairly',
            'Note where it beats your first guess',
            'Do not delete it: it goes in the file',
          ],
        },
      },
      {
        check: {
          ask: 'You only find sources that agree with your claim. What should you do?',
          replies: [
            'Stop: the claim is confirmed',
            'Search on purpose for the best evidence against, and log it',
            'Delete the claim',
            'Ask a friend who agrees',
          ],
          right: 1,
          why: 'A search that can only find agreement proves nothing. Looking for disconfirming evidence is what separates checking from collecting.',
        },
      },
      { say: 'Do not drown in sources. Six good ones, well logged, beat thirty skimmed. Stop when new sources only repeat what you already have.' },
      { say: 'Keep a record of dead ends too. “Searched twice for independent tests and found none” is a finding. Absence of good evidence is itself information.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why look for evidence against your own claim?',
          look: ['confirm', 'bias', 'against', 'fair', 'test', 'evidence'],
          model: 'If you only look for support you will find it, because almost any claim has some. Searching for evidence against tests the claim and checks my own bias, so my conclusion is one I can trust.',
        },
      },
      {
        code: {
          title: 'Write the case in standard form',
          kind: 'write',
          prompt: 'Write your claim’s best argument in standard form: two stated premises (P1, P2), a hidden premise, and a conclusion (C). Then add one sentence on the weakest point.',
          starter: 'It is probably true.',
          tests: [
            { name: 'At least 45 words', words: [45, null] },
            { name: 'Has P1 and P2', uses: 'P1[\\s\\S]*P2' },
            { name: 'Names a hidden premise', uses: 'hidden', flags: 'i' },
            { name: 'Has a conclusion labeled C', uses: '\\bC\\s*:' },
            { name: 'Names the weakest point (weak, weakest, uncertain)', uses: '\\b(weak|weakest|uncertain|least sure|gap)\\b', flags: 'i' },
          ],
          hints: [
            'Use the standard form from Lesson 5: P1, P2, hidden, C.',
            'Make P1 and P2 real evidence you found, with its source.',
            'End by naming the weakest link, often the hidden premise.',
          ],
          solution: 'P1: A sleep-lab test with 30 adults found less back pain with the cover.\nP2: The test had a comparison group and the lab does not sell the cover.\nHidden: Results for 30 adults apply to someone like me.\nC: The cover probably reduces my back pain.\nThe weakest point is the hidden premise: 30 people is a small group, and I do not know how like me they were.',
          review: 'Look for real evidence in the premises, a genuine hidden premise, a conclusion that does not go beyond its premises, and an honest weakest-point line. Do not grade whether the claim is true.',
          after: 'The weakest point you wrote is what Lesson 15 attacks. Good habit: say it out loud before someone else does.',
        },
      },
    ],
    recap: [
      'Use different kinds of source and trace each to its origin: repeated press is one source.',
      'Log each source with its maker, who gains, its level and its weak spot.',
      'Write the argument in standard form, test it, and check each source for fallacies and missing counts.',
      'Search on purpose for the best case against your claim, and keep it in the file.',
    ],
    words: [
      { term: 'primary source', means: 'the original study, data or document itself' },
      { term: 'independent', means: 'not run or paid for by someone who gains from the answer' },
      { term: 'disconfirming evidence', means: 'evidence that would count against your claim' },
      { term: 'origin', means: 'the first place a claim came from' },
    ],
    homework: {
      deed: 'Project step 2: log four sources and write the argument in standard form',
      how: '1. Find at least four sources of different kinds (a primary source, an independent review, a seller or maker, and one that disagrees). 2. Fill your source log for each: maker, who gains, main point, evidence level 1 to 5, weak spot. 3. Write the argument for your claim in standard form with a hidden premise. 4. Write the best case against it, fairly. 5. Use real counts, not just percentages.',
      link: 'https://scholar.google.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phil201-15',
    title: 'Project: test and improve your own reasoning',
    minutes: 13,
    goals: [
      'Audit your own work for hidden premises, fallacies and bias',
      'Give your verdict a confidence number you can defend',
      'Have another person find your weakest step, and fix it',
    ],
    steps: [
      {
        say: 'You have the evidence. Now comes the hardest test in the course: checking your own reasoning. Most people stop here. You will not.',
        board: {
          title: 'PHIL 201 · Lesson 15: Test Yourself',
          lines: [
            'Audit: premises, hidden premises, fallacies',
            'Check the numbers once more',
            'Set your confidence and defend it',
            'Ask someone to find the weak spot',
          ],
        },
      },
      { say: 'We are worst at spotting our own mistakes because the conclusion feels right. So we use a checklist, a tool, and another person.' },
      {
        say: 'First, the audit. Take your standard-form argument and go line by line, as if a stranger wrote it.',
        board: {
          title: 'Audit checklist',
          lines: [
            'Is it valid? Any counterexample?',
            'Is each premise true? What is the evidence?',
            'Is every hidden premise stated and fair?',
            'Any fallacy: popularity, cause, sample, authority?',
          ],
        },
      },
      { say: 'Try the counterexample test on your own argument. Can you picture true premises and a false conclusion? If you can, repair the argument.' },
      {
        check: {
          ask: 'Your argument: “One independent test found it works, so it works for me.” What is the biggest weakness?',
          replies: [
            'It is deductive',
            'One small test may not apply to me or hold up when repeated',
            'The test was independent',
            'It uses the word “works”',
          ],
          right: 1,
          why: 'A single study, possibly small, is a thin base. Repetition and similarity to your own case are what you would want before being confident.',
        },
      },
      { say: 'Also look for a hidden premise you skipped. The usual one is that the evidence applies to you. Say it, then ask whether it is true.' },
      { say: 'Second, recheck the numbers. Redo any arithmetic yourself, with counts. Ask whether a percentage hides a tiny or a huge base.' },
      {
        say: 'Third, check your own bias. Three habits are common, and all of us have them.',
        board: {
          title: 'Three biases in your own work',
          lines: [
            'Confirmation: favoring evidence that agrees with me',
            'Motivated reasoning: wanting a particular answer',
            'Sunk cost: I already spent time or money on it',
          ],
        },
      },
      { say: 'Ask yourself plainly: do I want this claim to be true? If yes, hold your evidence to a higher standard, not a lower one.' },
      {
        say: 'Fourth, calibrate your confidence. A number from 0 to 100 only means something if you can say what would move it.',
        board: {
          title: 'Defensible confidence',
          lines: [
            '90+: many independent sources agree, no strong objection',
            '60-80: good evidence, a real gap or two',
            '40-60: mixed or thin; I would want more',
            'Say what would move the number up or down',
          ],
        },
      },
      {
        check: {
          ask: 'You are 95% confident from two sources, both from the seller. What is the best response?',
          replies: [
            'Keep 95%',
            'Raise it to 100%',
            'Lower it a lot: the sources are not independent',
            'It depends on how you feel',
          ],
          right: 2,
          why: 'Two sources from the same interested party are close to one. High confidence needs independent support, so the number should fall.',
        },
      },
      {
        say: 'Fifth, the other person. Give a friend or family member your page and one job: find the weakest step. Do not defend yourself while they talk.',
        board: {
          title: 'Ask for a review',
          lines: [
            'Share the one-page draft and the question',
            'Ask: where is the weakest step?',
            'Listen first, no defending',
            'Fix what is fair, note what you disagree with',
          ],
        },
      },
      { say: 'Thank the reviewer for the sharpest comment, even if it stings. A reviewer who finds a flaw has just saved you from sharing it.' },
      { say: 'If you cannot find someone, wait a day and reread it fresh, out loud. You will hear things you cannot see on the screen.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'What is the weakest step in your Claim File so far? What would you need to find to fix it?',
          example: 'The weakest step is that the only independent test had 30 people. I need a second test or a review of several studies.',
        },
      },
      {
        code: {
          title: 'Write your audit',
          kind: 'write',
          prompt: 'Write a short audit of your Claim File: its weakest step, one bias you must watch for, your confidence from 0 to 100, and what would change that number.',
          starter: 'It is fine.',
          tests: [
            { name: 'At least 55 words', words: [55, null] },
            { name: 'Names the weakest step', uses: '\\b(weakest|weak|gap|thin)\\b', flags: 'i' },
            { name: 'Names a bias (confirmation, wanting, sunk, motivated)', uses: '\\b(confirmation|motivated|sunk|bias|want)\\b', flags: 'i' },
            { name: 'Gives a confidence number', uses: '\\b([0-9]{2,3})\\s*(%|percent|out of)', flags: 'i' },
            { name: 'Says what would change it', uses: '\\b(would change|would raise|would lower|if I|unless|move)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the weakest step in the argument.',
            'Name a bias you are prone to here, honestly.',
            'Give a number, such as 60 percent, and one thing that would move it.',
          ],
          solution: 'The weakest step is that my only independent test had 30 people, so I cannot be sure it applies to me. I must watch for confirmation bias, because I already hoped the cover would work and spent time on it. My confidence is 55 percent. A second independent test would raise it, and a review that finds no effect would lower it a lot.',
          review: 'Look for an honest weakest step, a named bias that really applies to this project, a number with its meaning, and a concrete thing that would move it. Reward honesty over a flattering audit.',
          after: 'That honesty is the whole point. A claim review that lists its own weaknesses is worth more than one that sounds sure.',
        },
      },
    ],
    recap: [
      'Audit your own argument line by line: validity, premises, hidden premises, fallacies, numbers.',
      'Watch for confirmation bias, motivated reasoning and sunk cost, especially when you want the claim true.',
      'A confidence number needs a reason, and a statement of what would move it.',
      'Ask a person to find the weakest step, listen first, and fix what is fair.',
    ],
    words: [
      { term: 'audit', means: 'a careful line-by-line check of your own work' },
      { term: 'confirmation bias', means: 'favoring evidence that fits what you already believe' },
      { term: 'motivated reasoning', means: 'reasoning toward the answer you want' },
      { term: 'sunk cost', means: 'time or money already spent, which should not decide what is true' },
      { term: 'calibration', means: 'matching your confidence to how often you are right' },
    ],
    homework: {
      deed: 'Project step 3: audit your work, set your confidence and get a review',
      how: '1. Go through your Claim File with the audit checklist and fix what you find. 2. Redo any arithmetic with counts. 3. Write your verdict, a confidence from 0 to 100, and what would move it. 4. Ask one person to read the page and name the weakest step; listen without defending. 5. Revise and note what they found.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phil201-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page Claim File with a clear verdict and its limits',
      'Describe the project on a résumé and in an interview',
      'Choose what to study next in logic and critical reasoning',
    ],
    steps: [
      {
        say: 'This is the last lesson of PHIL 201. You have a checked claim, a log and a reviewed argument. Today you finish it, show it and plan what is next.',
        board: {
          title: 'PHIL 201 · Lesson 16: Finish and Show',
          lines: [
            'The one-page brief',
            'How to say it on a résumé',
            'How to tell it in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A Claim File is one page. If it needs more, the front page is too long. Readers give you a minute, so lead with the answer.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Claim and verdict, in two lines',
            'Confidence number and what would move it',
            'Top three reasons, with their evidence level',
            'Strongest objection, fairly stated',
            'Sources: a short list, with links',
          ],
        },
      },
      { say: 'Write for a reader who knows nothing. No jargon without a quick explanation. “Observational study” gets a few words saying what it means.' },
      { say: 'Be exact about limits. “Moderate evidence, mostly from one small trial” is better than “probably works.” It tells the reader how far to lean on it.' },
      {
        check: {
          ask: 'Which opening line best fits a one-page brief?',
          replies: [
            'I spent a lot of time on this topic.',
            'Verdict: weak evidence that the cover reduces back pain (confidence 40%).',
            'Many people wonder about this.',
            'Here is everything I found.',
          ],
          right: 1,
          why: 'The reader gets the verdict and your confidence at once, so they can stop there or read on for the reasons.',
        },
      },
      { say: 'Before you share, run a last check. Are all links real and do they say what you say they say? Is every number copied correctly?' },
      {
        say: 'Now, using it for work. A project like this is a real skill employers look for. The trick is to say what you did, not just the topic.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Interested in critical thinking”',
            'Better: “Reviewed the evidence for a product claim using',
            'six sources; wrote a one-page evidence brief with a',
            'confidence rating and the strongest counterargument”',
          ],
        },
      },
      { say: 'Share it somewhere safe: a school or work portfolio, or a note to a friend. Leave out any private detail about other people.' },
      { say: 'Be true. Say “reviewed” and “wrote,” and do not say “proved.” If someone asks, you can walk through any line, because you really did it.' },
      {
        say: 'In an interview you may hear, “Tell me about a time you used evidence to make a decision.” Use the four-part story: situation, task, action, result.',
        board: {
          title: 'Tell it in four parts (STAR)',
          lines: [
            'Situation: I was about to pay for a product',
            'Task: decide if its main claim was true',
            'Action: logged six sources, built the case against it',
            'Result: my verdict, my confidence, what I did',
          ],
        },
      },
      {
        check: {
          ask: 'In an interview, what makes your Claim File story strongest?',
          replies: [
            'Saying it proved the claim true',
            'A clear decision, plus an honest limit or what you would check next',
            'Avoiding any mention of doubt',
            'Describing only the topic',
          ],
          right: 1,
          why: 'Employers like people who reach a decision and still know the limits of what they know. That shows judgment, not certainty for show.',
        },
      },
      {
        say: 'Keep a portfolio: a folder with two or three of your best one-pagers. Add a new one every few months. It grows into proof of your habit.',
        board: {
          title: 'What to learn next',
          lines: [
            'PHIL 202: how thinkers argued through history',
            'Statistics and probability (MATH classes here)',
            'Open Logic Project: free logic textbooks',
            'Practice: one claim a month, same template',
          ],
        },
      },
      { say: 'You will use this beyond jobs. The next time a friend forwards a scary post, you can ask three calm questions and help them check it.' },
      { say: 'Formal logic goes much deeper than truth tables: predicates, proofs and the limits of what can be proved. Free texts are at the Open Logic Project.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the most useful habit from PHIL 201, and where will you use it?',
          look: ['evidence', 'premise', 'fallacy', 'claim', 'check', 'confidence'],
          model: 'The habit I will use most is checking what a claim really rests on before I believe or share it: finding the conclusion and premises, asking how strong the evidence is, and saying how sure I am. I will use it with ads, news and big purchases.',
        },
      },
      {
        code: {
          title: 'Write the résumé line and the interview story',
          kind: 'write',
          prompt: 'Write one résumé line about your Claim File, then two or three sentences for the interview: the situation, what you did and the result.',
          starter: 'I like logic.',
          tests: [
            { name: 'At least 55 words', words: [55, null] },
            { name: 'Names real actions (reviewed, wrote, compared, logged…)', uses: '\\b(reviewed|wrote|compared|logged|checked|traced|rated)\\b', flags: 'i' },
            { name: 'Mentions the evidence or sources', uses: '\\b(sources|evidence|study|studies)\\b', flags: 'i' },
            { name: 'Says the result or the limit', uses: '\\b(verdict|confidence|result|limit|concluded|decided)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Résumé line: start with a verb, such as “Reviewed” or “Wrote.”',
            'Interview: say what you were deciding, what you did, and what you found.',
            'Finish with the result and an honest limit.',
          ],
          solution: 'Reviewed the evidence for a product claim using six sources and wrote a one-page brief with a confidence rating and the strongest counterargument. In the interview I would say: I was about to buy a product that made a big claim. I logged six sources, traced each to its origin, and searched on purpose for evidence against it. My verdict was weak evidence at 40 percent confidence, so I waited, and I noted that an independent trial would change my mind.',
          review: 'Look for a verb-led résumé line that is honest, and an interview answer with situation, action and result, including a limit. No inflated claims.',
          after: 'You now have the line and the story. Say them out loud once, so they sound like you.',
        },
      },
    ],
    recap: [
      'A Claim File is one page: verdict and confidence first, then top reasons, the strongest objection and sources.',
      'Be exact about limits, and check every link and number before sharing.',
      'On a résumé, name what you did. In an interview, tell situation, task, action and result, with an honest limit.',
      'Keep a portfolio and repeat the habit: one claim a month with the same template.',
    ],
    words: [
      { term: 'brief', means: 'a short document that leads with its answer' },
      { term: 'portfolio', means: 'a collection of your best work to show others' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story' },
      { term: 'counterargument', means: 'the best case against your own conclusion' },
    ],
    homework: {
      deed: 'Project step 4: finish the one-page Claim File and share it with someone',
      how: '1. Write the one page: claim and verdict, confidence, top three reasons, strongest objection, sources. 2. Check every link and number. 3. Write one résumé line and a three-sentence interview story about it. 4. Share the page with one person and ask what is unclear. 5. Save it in a portfolio folder with the date.',
      link: 'https://openlogicproject.org/',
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
  {
    ask: '“You should not buy that phone. Every review I read said it was too slow.” Which is the best hidden premise?',
    replies: [
      'Phones are expensive',
      'I only read a few reviews',
      'The reviews I read reflect how the phone really performs',
      'Speed is the only thing that matters in a phone',
    ],
    right: 2,
    why: 'The argument works only if those reviews are a fair guide to the phone. That link is unstated, so it is the hidden premise to judge.',
  },
  {
    ask: '“You may use the lab only if you have signed the safety form.” Dana has not signed the form. What follows?',
    replies: [
      'Dana may not use the lab',
      'Dana may use the lab',
      'Nothing: the rule does not say',
      'Dana must sign now or she is expelled',
    ],
    right: 0,
    why: '“Only if” means: if you use the lab, you have signed. Dana has not signed, so by modus tollens she may not use it.',
  },
  {
    ask: 'A famous chef says a certain supplement cures colds. Which test does this appeal to authority fail most clearly?',
    replies: [
      'The claim cannot be repeated',
      'It is too long',
      'It has too many premises',
      'The person is not an expert in this field',
    ],
    right: 3,
    why: 'Being a chef does not make someone an authority on medicine. A fair appeal needs expertise in the right field, expert agreement and no conflict of interest.',
  },
  {
    ask: 'You flip a fair coin twice. What is the chance of at least one head?',
    replies: [
      '1/2',
      '3/4',
      '1/4',
      '2/3',
    ],
    right: 1,
    why: 'Find the chance of no heads: 1/2 × 1/2 = 1/4. At least one head is 1 − 1/4 = 3/4.',
  },
  {
    ask: 'A game costs $5. You roll a fair die and win $12 on a six, otherwise nothing. What is the average net result per play?',
    replies: [
      '+$7',
      '+$2',
      '−$3',
      '−$5',
    ],
    right: 2,
    why: 'Average winnings are $12 × 1/6 = $2. Paying $5 gives 2 − 5 = −$3 per play on average, a loss.',
  },
  {
    ask: 'A headline says a habit “doubles your risk” of a rare illness. What should you ask first?',
    replies: [
      'Doubles from what actual number to what actual number?',
      'Who wrote the headline?',
      'Is the illness famous?',
      'Is the habit common?',
    ],
    right: 0,
    why: 'Doubling from 1 in 100,000 to 2 in 100,000 is a tiny change in absolute terms. The real counts show how large the effect is.',
  },
  {
    ask: 'Refund rule: (unused AND within 30 days) OR defective. A used, defective item comes back on day 60. Is a refund due?',
    replies: [
      'No, because day 60 is past 30 days',
      'Yes, because it is defective, and that part does not depend on the date',
      'No, because it was used',
      'It cannot be decided',
    ],
    right: 1,
    why: 'The defective part of the rule is joined by OR, so it alone is enough. It does not depend on use or the 30 days.',
  },
  {
    ask: 'A teammate prefers Option B. Which reply best follows the steelman habit?',
    replies: [
      'Option B has no merit.',
      'You always pick the cheap one.',
      'So you favor B because it launches sooner and costs less. Did I get that right?',
      'Let us just vote.',
    ],
    right: 2,
    why: 'A steelman states their reasons so fairly that they would agree to it. After that, your disagreement will be heard.',
  },
  {
    ask: 'A team is sure its plan will work. A pre-mortem asks them to do what?',
    replies: [
      'Imagine the plan has failed and list the reasons why',
      'Vote on the plan again',
      'Praise the plan’s best parts',
      'Ask the manager to decide',
    ],
    right: 0,
    why: 'Imagining failure makes it safe to voice doubts that confidence was hiding, while there is still time to change the plan.',
  },
  {
    ask: 'You have finished your Claim File and are 90% sure. All your sources agree with you. What is the best next step?',
    replies: [
      'Share it as it is',
      'Raise your confidence to 100%',
      'Delete the sources that agree',
      'Search for the best evidence against it and ask someone to find your weakest step',
    ],
    right: 3,
    why: 'Agreement alone can come from biased searching. Testing your own claim against opposition and another person’s review is how you earn a high confidence.',
  },
];
