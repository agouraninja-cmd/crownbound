// PHIL 102 — Ethics. Professor Soraya Vandekamp, the Seminar Room in the
// Atheneum (stations: the demonstration table, the round table; Jun the
// graduate assistant; the trolley model). The three great theories of right
// and wrong — consequences (Bentham, Mill), duties and rights (Kant), virtue
// (Aristotle) — each tried on cases, then applied to hard cases in medicine,
// technology and work, with the difference between a law and a moral rule.
// PHIL 101 gave the argument and the problem of free will; PHIL 202 tells the
// history; PHIL 302 takes up the state and justice. The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phil102-1',
    title: 'Consequences: utilitarianism',
    minutes: 12,
    goals: [
      'State the principle of utility and what “happiness” counts for',
      'Weigh two options by their total good and harm',
      'Give two standard objections to utilitarianism',
    ],
    steps: [
      {
        say: 'Welcome back to the Seminar Room. PHIL 102 is ethics: not what people do, but what they ought to do, and why. Let’s start at the trolley.',
        board: {
          title: 'PHIL 102 · Lesson 1: Utilitarianism',
          lines: [
            'The principle of utility',
            'Weighing consequences',
            'Two objections',
          ],
        },
      },
      { say: 'Ethics asks how we should live and treat each other. Three big families of answer have lasted. First: judge an act by what it brings about.' },
      {
        lab: {
          title: 'The trolley model',
          at: 0,
          intro: 'Come to the demonstration table, to the trolley model. Philippa Foot posed this in 1967. Let it run and see what you say.',
          steps: [
            {
              do: 'Let the trolley roll',
              see: 'A runaway trolley races toward five people on the track. They cannot get out of the way. Beside you is a lever.',
            },
            {
              do: 'Throw the lever',
              see: 'The trolley swings to a side track, where one person stands. Five live; one dies. Most people say: pull the lever.',
            },
            {
              do: 'Change the case',
              ask: 'Now there is no lever. The only way to stop the trolley is to push one large man off a footbridge. Do you push?',
              replies: ['Yes, it is the same five-for-one trade', 'No, pushing a person feels different', 'It depends on what you mean by “different”'],
              right: 2,
              why: 'There is no single right pick here. Most people pull the lever but will not push. A good theory has to say whether the cases truly differ, or whether our feeling is wrong.',
            },
            {
              do: 'Count only the outcomes',
              see: 'If you count only outcomes, both cases are five lives for one. That is the utilitarian view, and it says the cases are morally the same.',
            },
          ],
          record: 'In your own words: is pushing the man really different from pulling the lever? Why?',
          after: 'Hold on to your answer. Utilitarianism says the cases are the same. Many people feel they are not. That gap is where ethics begins.',
        },
      },
      {
        say: 'That view has a name and a founder. Jeremy Bentham, about 1789, put it in one sentence.',
        board: {
          title: 'The principle of utility',
          lines: [
            'Right acts bring the greatest happiness to the most people',
            'Everyone counts equally. Nobody counts extra.',
            'Judge acts by their consequences',
            'Bentham (1789) and John Stuart Mill (1863)',
          ],
        },
      },
      { say: 'Utilitarianism is a consequentialist theory. Only results matter: how much good and harm an act causes, to everyone it touches.' },
      { say: 'Two things stand out. First, impartiality: a stranger’s joy counts as much as your friend’s. Second, no act is wrong in itself, only in its effects.' },
      { say: 'Notice that it looks forward, at what an act will cause. Past promises and who deserves what matter only through their effects.' },
      {
        say: 'Mill adjusted Bentham. Not all pleasures are equal, he said. Reading a good book beats a mere sugar rush, even if the rush is stronger.',
        board: {
          title: 'Mill’s refinement',
          lines: [
            'Higher pleasures: thinking, art, friendship',
            'Lower pleasures: simple bodily comforts',
            '“Better to be Socrates dissatisfied than a fool satisfied”',
          ],
        },
      },
      {
        check: {
          ask: 'A mayor can fund a clinic that helps 500 people a lot, or a statue that thrills one rich donor. On utilitarianism, which is favored, and why?',
          replies: [
            'The statue, because the donor is paying',
            'The clinic, because it produces much more good for more people',
            'Neither, because motives matter more than results',
            'The statue, because art is a higher pleasure',
          ],
          right: 1,
          why: 'Utilitarianism adds up everyone’s good and harm equally. A large benefit for 500 people beats a small one for one person.',
        },
      },
      {
        check: {
          ask: 'A utilitarian is asked whether lying is always wrong. What does she say?',
          replies: [
            'Yes, lying is wrong in itself',
            'It depends on the results: a lie that prevents great harm may be right',
            'Only if you are caught',
            'It is wrong only for powerful people',
          ],
          right: 1,
          why: 'For a utilitarian no act is wrong in itself. A lie is judged by its consequences for everyone it touches, and some lies do more good than harm.',
        },
      },
      {
        solve: {
          title: 'Weigh two plans',
          prompt: 'Plan A gives 5 people 2 units of well-being each but costs 1 person 3 units. Plan B gives 2 people 3 units each and costs nobody anything. What is the net total of the better plan?',
          answer: 7,
          unit: 'units',
          hints: [
            'Work out each plan’s net: total good minus total harm.',
            'Plan A: 5 × 2 = 10, then subtract 3. Plan B: 2 × 3 = 6, nothing to subtract.',
            'Plan A nets 7 and Plan B nets 6. Give the larger.',
          ],
          solution: 'Plan A: 5 × 2 = 10 gained, minus 3 lost = 7. Plan B: 2 × 3 = 6 gained, 0 lost = 6. Plan A has the greater net, so the answer is 7.',
          after: 'That is the utilitarian’s method: add up everybody’s good and harm. The hard part is putting honest numbers on lives and feelings.',
        },
      },
      { say: 'Notice what you just did. You treated those three lost units as the price of seven net. Some people find that cold. Let’s see why.' },
      {
        say: 'Two standard objections. First, rights: five patients could be saved by taking one healthy person’s organs. The numbers favor it. That seems wrong.',
        board: {
          title: 'Two objections',
          lines: [
            '1. Rights: it can justify harming one to help many',
            '2. Demands: it asks you to maximize good, always',
            'Reply: rule utilitarianism — follow rules that do the most good',
          ],
        },
      },
      { say: 'Second: it asks too much. If every purchase could have fed someone far away, a coffee becomes a moral failure. Peter Singer pressed this in 1972.' },
      { say: 'One reply is rule utilitarianism: choose rules by their overall results. A rule against taking organs by force does far more good than breaking it.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does a utilitarian say makes an act right, and what is one objection?',
          look: ['consequences', 'happiness', 'greatest', 'rights'],
          model: 'An act is right if it produces the greatest overall happiness, counting everyone equally. One objection: it can seem to justify harming an innocent person if that helps many others, so it threatens individual rights.',
        },
      },
      { say: 'Next time, a rival view that takes the objection seriously: some things you simply must not do. That is Kant.' },
    ],
    recap: [
      'Utilitarianism judges acts by their consequences: the right act brings the greatest happiness to the most people, everyone counted equally.',
      'Bentham counted pleasure; Mill said some pleasures are higher than others.',
      'A utilitarian weighs total good against total harm, as in the plan-weighing problem.',
      'Objections: it can overrun individual rights, and it can demand too much. Rule utilitarianism is one reply.',
    ],
    words: [
      { term: 'consequentialism', means: 'the view that right and wrong depend only on an act’s results' },
      { term: 'utilitarianism', means: 'the view that the right act brings the greatest happiness to the most people' },
      { term: 'principle of utility', means: 'the rule that we should maximize overall well-being' },
      { term: 'impartiality', means: 'counting everyone’s interests equally, with no favorites' },
      { term: 'rule utilitarianism', means: 'choosing moral rules by the good that following them does overall' },
    ],
    homework: {
      deed: 'Make a real decision list by consequences, then check it against your gut',
      how: 'Pick a real choice this week (a purchase, a plan, a favor). List who is affected and how much good and harm each option brings. Choose by totals. Then say whether your gut disagrees, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phil102-2',
    title: 'Duties and rights: Kant and deontology',
    minutes: 12,
    goals: [
      'Explain what makes an act right on a duty-based view',
      'Apply Kant’s test of universal law and the humanity formula',
      'Name a strength and a weakness of duty ethics',
    ],
    steps: [
      {
        say: 'Last time we added up consequences. Today: the view that some acts are wrong whatever the total says. Immanuel Kant is its great name.',
        board: {
          title: 'Lesson 2: Duties and Rights',
          lines: [
            'Deontology: right is about duty, not results',
            'Kant’s two tests',
            'Rights, and a hard case',
          ],
        },
      },
      { say: 'Remember the organ-harvesting case. If you feel it is wrong even if the numbers say otherwise, you already think like a deontologist.' },
      {
        say: 'Deontology comes from a Greek word for duty. Some acts are required, some forbidden, and results do not cancel that.',
        board: {
          title: 'Deontology',
          lines: [
            'Some acts are required or forbidden in themselves',
            'Persons have rights that results cannot override',
            'Intention and duty count, not only outcomes',
          ],
        },
      },
      { say: 'Kant wrote in 1785 that the only thing good without limit is a good will: acting from duty, because it is right, not for what you will get.' },
      { say: 'A shopkeeper gives correct change only because honesty is good for business. The act is correct, but Kant says it has no moral worth. Motive matters.' },
      {
        say: 'Kant offers a test for any rule you might act on. He calls it the categorical imperative, a command with no “if” attached.',
        board: {
          title: 'Test 1: universal law',
          lines: [
            'Ask: what is my rule? (“I will lie when it helps me.”)',
            'Could everyone follow that rule?',
            'If it collapses when universal, the act is wrong.',
          ],
        },
      },
      { say: 'Try a lying promise. If everyone made promises they did not mean to keep, none would be trusted. The rule defeats itself.' },
      {
        check: {
          ask: 'Someone’s rule is: “I will cheat on exams when I won’t be caught.” Why does this fail the universal-law test?',
          replies: [
            'If everyone cheated, grades would mean nothing, so the rule defeats itself',
            'Because cheating makes you unhappy',
            'Because teachers might notice',
            'It passes, since it helps you',
          ],
          right: 0,
          why: 'If everyone cheated whenever safe, exams would prove nothing and cheating would stop working. The rule only works because others do not follow it.',
        },
      },
      {
        lab: {
          title: 'Testing a rule',
          at: 1,
          intro: 'Come to the round table. Jun has three rules on cards. Run Kant’s test on each, as if you were everyone at once.',
          steps: [
            {
              do: 'Read card one',
              see: '“I will borrow money and promise to repay it, though I know I cannot.” Jun: “Picture everyone doing that. Who would ever lend again?”',
            },
            {
              do: 'Read card two',
              ask: '“I will help a stranger in serious trouble when it costs me little.” If everyone did this, would the rule collapse?',
              replies: ['Yes, nobody could ever be helped', 'No, it would make a world people could rely on', 'It collapses because it is too generous'],
              right: 1,
              why: 'A world where everyone helps in serious trouble works fine. It passes the universal-law test, so helping at small cost is permitted, and Kant thought it a duty.',
            },
            {
              do: 'Read card three',
              see: '“I will use people as tools for my own gain without telling them.” Jun: “That passes a first look. It fails the second test, which we do next.”',
            },
          ],
          record: 'In your own words: what makes a rule fail the universal-law test?',
          after: 'The test asks whether you are making an exception for yourself. Lying, cheating and queue-jumping all depend on everyone else not doing it.',
        },
      },
      {
        say: 'The second formula is about people. Treat humanity, in yourself or others, always as an end and never merely as a means.',
        board: {
          title: 'Test 2: humanity',
          lines: [
            'Never use a person merely as a tool',
            'Persons have dignity, not a price',
            'Using someone with their free consent is not “merely”',
          ],
        },
      },
      { say: 'The “merely” matters. You use a bus driver to get across town, and that is fine. You wrong him only if you ignore that he has aims of his own.' },
      { say: 'Deception and coercion fail the test: they treat someone as an object to steer, not a person to reason with. Consent is the key idea.' },
      { say: 'From here comes rights. If persons have dignity, they have claims against others, such as not being killed or enslaved, however good the result.' },
      {
        say: 'Kant’s view has problems too. A famous one: a killer asks where your friend is hiding. Kant held you must not lie even then.',
        board: {
          title: 'Strengths and weaknesses',
          lines: [
            '+ Protects individuals and explains rights',
            '+ Honors honesty and promises',
            '− Rigid: what if duties clash?',
            '− The killer at the door',
          ],
        },
      },
      { say: 'Most people think lying to the killer is right. Many Kantians reply that duties can be ranked, or that there is another way to describe the act.' },
      {
        check: {
          ask: 'A manager lies to a team about layoffs “to keep morale up.” Which Kantian test best explains the wrong?',
          replies: [
            'It fails to maximize happiness',
            'It treats employees as things to be managed rather than as people owed the truth',
            'It is illegal in every state',
            'It will cost the company money',
          ],
          right: 1,
          why: 'Deception steers people without their consent, using them as a means. The first answer is a utilitarian reason; the others are not ethical tests at all.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a time you broke a rule, even a small one. Run Kant’s universal-law test on it. What happens if everyone does that?',
          example: 'I skipped waiting in line. If everyone did, there would be no line, only a crush. So my rule fails the test.',
        },
      },
      { say: 'Two theories, two verdicts on the trolley footbridge. Next, a third approach that asks a different question: not “what act?” but “what person?”' },
    ],
    recap: [
      'Deontology holds that some acts are required or forbidden whatever their results, and persons have rights.',
      'Kant’s universal-law test: could your rule be followed by everyone without collapsing?',
      'The humanity formula: never treat a person merely as a tool; consent is the key.',
      'Strengths: rights and honesty. Weaknesses: duties may clash, and rigid rules can give odd answers.',
    ],
    words: [
      { term: 'deontology', means: 'the view that right and wrong depend on duties and rights, not only results' },
      { term: 'categorical imperative', means: 'Kant’s unconditional command: act only on rules everyone could follow' },
      { term: 'good will', means: 'acting from duty, because it is right' },
      { term: 'maxim', means: 'the rule you are acting on' },
      { term: 'means and ends', means: 'using someone as a tool versus respecting them as a person' },
      { term: 'right', means: 'a claim a person has against others that results cannot simply override' },
    ],
    homework: {
      deed: 'Run Kant’s two tests on a rule you actually live by',
      how: 'Pick a rule you act on (for example “I’ll shade the truth to avoid awkwardness”). Write it as a rule, ask whether everyone could follow it, and ask whether it treats anyone merely as a tool. Note whether it passes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phil102-3',
    title: 'Virtue: Aristotle and the good life',
    minutes: 12,
    goals: [
      'Say what virtue ethics asks instead of “which act is right?”',
      'Explain Aristotle’s idea of a virtue as a mean between extremes',
      'Describe how character is built, by habit',
    ],
    steps: [
      {
        say: 'Two theories asked: which act is right? The third asks: what kind of person should I be? That is virtue ethics, and its home is Aristotle.',
        board: {
          title: 'Lesson 3: Virtue Ethics',
          lines: [
            'Character, not just acts',
            'Aristotle’s happiness and virtue',
            'The mean between extremes',
            'Habit builds character',
          ],
        },
      },
      { say: 'Think of someone you truly admire. You likely describe her character: honest, brave, kind. You probably do not recite rules or run a total.' },
      {
        say: 'Aristotle wrote his Nicomachean Ethics in ancient Greece. His starting question: what is the best life for a human being?',
        board: {
          title: 'Aristotle’s starting point',
          lines: [
            'The aim of a human life: eudaimonia',
            'Often translated “flourishing” or “living well”',
            'Not a mood. A whole life lived excellently.',
          ],
        },
      },
      { say: 'Eudaimonia is not feeling cheerful. It is doing what humans do well, over a lifetime: thinking, relating to others, acting wisely.' },
      { say: 'A virtue is a trait of character that helps you flourish. Courage, honesty, generosity and fairness are virtues. Cowardice and greed are vices.' },
      {
        say: 'Aristotle’s key idea is that a virtue sits between two vices: too much and too little. He called it the mean.',
        board: {
          title: 'Virtue as a mean',
          lines: [
            'Too little ← VIRTUE → Too much',
            'Cowardice ← Courage → Recklessness',
            'Stinginess ← Generosity → Wastefulness',
            'The mean is relative to the situation and person',
          ],
        },
      },
      { say: 'The mean is not a boring average. Fear a fire a lot and you should; fear a spider in a jar and you shouldn’t. The right amount fits the situation.' },
      {
        check: {
          ask: 'A friend gives away half his paycheck every month and cannot pay rent. In Aristotle’s terms, he has…',
          replies: [
            'Too little generosity: stinginess',
            'The virtue of generosity at its best',
            'Too much: the vice of wastefulness',
            'No ethical issue at all',
          ],
          right: 2,
          why: 'Generosity is the mean between stinginess and wastefulness. Giving so much that he cannot meet his own needs overshoots the mean.',
        },
      },
      {
        solve: {
          title: 'Find the mean',
          prompt: 'Courage is the mean between cowardice and which vice of excess? Type the one word.',
          answer: 'recklessness',
          accept: ['rashness', 'foolhardiness'],
          hints: [
            'Cowardice is too much fear and too little daring. The excess is the opposite.',
            'It begins with “r” and means charging in without thought of danger.',
          ],
          solution: 'Courage sits between cowardice (too little daring) and recklessness, also called rashness (too much). The courageous person fears what is truly dangerous, in the right measure, and acts well anyway.',
          after: 'That is the pattern. Name the virtue, then find its two ditches, one on each side.',
        },
      },
      {
        check: {
          ask: 'Why does Aristotle say you become honest by doing honest things, not just by learning about honesty?',
          replies: [
            'Because virtue is a habit built by practice, as with any craft',
            'Because lessons are useless',
            'Because honesty is a feeling that arrives suddenly',
            'Because rules are always better',
          ],
          right: 0,
          why: 'Like learning an instrument, virtue grows by repeated practice until the right action comes naturally. Study helps, but it is not enough.',
        },
      },
      { say: 'How do you become virtuous? Aristotle says like a craft: by practice. You become brave by doing brave things, just, by doing just things.' },
      { say: 'Character is habit. Small choices today, like telling the truth when it is awkward, shape who you will be at fifty. That is encouraging and serious.' },
      {
        lab: {
          title: 'The round table: what would she do?',
          at: 1,
          intro: 'Come to the round table. Jun will tell you a small story. Instead of asking what the rule is, ask what a person of good character would do.',
          steps: [
            {
              do: 'Hear the story',
              see: 'You see a classmate copy an answer on an exam. He is a friend, and he is struggling. Nobody else noticed.',
            },
            {
              do: 'Ask what a courageous, honest friend does',
              ask: 'A person of good character would most likely…',
              replies: ['Say nothing, so as not to cause trouble', 'Report him to the dean at once without a word to him', 'Speak to him privately, honestly and kindly'],
              right: 2,
              why: 'Honest and caring together point to a private, truthful talk. Silence is cowardice; going straight to the dean ignores friendship. Virtue is a skill of weighing such things.',
            },
            {
              do: 'Notice what changed',
              see: 'Jun points out: no formula was needed. The virtue approach asks what a wise, honest, caring person would do, and trusts judgment. Aristotle called that judgment practical wisdom.',
            },
          ],
          record: 'In your own words: how did thinking about character change how you saw the problem?',
          after: 'Practical wisdom is knowing which virtue the moment calls for, and how much. Rules can help, but this skill is what ties everything together.',
        },
      },
      {
        say: 'Virtue ethics has critics. Here is the scorecard.',
        board: {
          title: 'Virtue ethics, weighed',
          lines: [
            '+ Fits how we praise people: character and habit',
            '+ Flexible; fits the details of a situation',
            '− Gives little step-by-step guidance',
            '− Cultures differ on which traits count as virtues',
          ],
        },
      },
      { say: 'Many ethicists today use all three. Consequences, duties and character each catch something the others miss. Now a pause.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what question does virtue ethics ask, and what does Aristotle mean by a virtue being a “mean”?',
          look: ['character', 'flourishing', 'mean', 'habit'],
          model: 'Virtue ethics asks what kind of person to be, not only which act is right. For Aristotle, a virtue is a trait of character, built by habit, that lies between too much and too little, such as courage between cowardice and recklessness.',
        },
      },
      { say: 'One lesson to go: these three tools, on real hard cases, in medicine, technology and work.' },
    ],
    recap: [
      'Virtue ethics asks what kind of person to be. Its aim is flourishing, eudaimonia: a whole life lived well.',
      'A virtue is a trait of character lying between too much and too little: courage between cowardice and recklessness.',
      'Character is built by habit, through repeated action.',
      'Practical wisdom is the judgment that tells you what a situation calls for.',
    ],
    words: [
      { term: 'virtue', means: 'a trait of character that helps a person flourish' },
      { term: 'vice', means: 'a bad trait of character; a virtue’s excess or deficiency' },
      { term: 'eudaimonia', means: 'Aristotle’s word for flourishing, a life lived well' },
      { term: 'the mean', means: 'the right amount between too little and too much, fit to the situation' },
      { term: 'practical wisdom', means: 'the good judgment that sees what a situation calls for' },
      { term: 'habit', means: 'a trait built by repeated action' },
    ],
    homework: {
      deed: 'Choose one virtue and practice it deliberately for a week',
      how: 'Pick a virtue (honesty, courage, patience). Write its two vices. Each day, note one small chance you had to act on it and what you did. At week’s end, write two sentences on whether it got easier.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phil102-4',
    title: 'Applying ethics: hard cases in medicine, tech and work',
    minutes: 13,
    goals: [
      'Tell a legal rule from a moral rule',
      'Run one hard case through all three theories',
      'Defend your own view with reasons, and say what would change your mind',
    ],
    steps: [
      {
        say: 'You now hold three tools: consequences, duties and rights, character. Today we use them, on cases where decent people disagree.',
        board: {
          title: 'Lesson 4: Hard Cases',
          lines: [
            'Law versus morality',
            'Medicine: consent and care',
            'Technology and work',
            'Defending your own view',
          ],
        },
      },
      { say: 'First, a distinction. Law and morality overlap, but they are not the same. Some legal things are wrong, and some wrong things are legal.' },
      {
        say: 'Segregation was once legal in parts of the U.S., and it was deeply wrong. Lying to a friend for no reason is usually legal, and usually wrong.',
        board: {
          title: 'Law versus morality',
          lines: [
            'A law: made and enforced by a government',
            'A moral rule: what we ought to do, whatever the law says',
            'Legal does not mean right. Illegal does not mean wrong.',
            'Laws can be criticized by moral reasons',
          ],
        },
      },
      {
        check: {
          ask: 'A law is passed that punishes people for giving food to the homeless. Which statement best fits the law-and-morality distinction?',
          replies: [
            'It is right because it is the law',
            'It can still be morally wrong even though it is legal',
            'It cannot be wrong, since voters passed it',
            'Law and morality are the same thing',
          ],
          right: 1,
          why: 'A law is a legal fact. Whether it is right is a separate moral question, and people use moral reasons to argue for changing laws.',
        },
      },
      { say: 'Now medicine. Many hospitals teach four principles, from Beauchamp and Childress’s 1979 textbook. They are a checklist, not a theory.' },
      {
        say: 'Here they are, with where each came from.',
        board: {
          title: 'Four medical principles',
          lines: [
            'Autonomy: patients decide about their own bodies',
            'Beneficence: act for the patient’s good',
            'Nonmaleficence: do no harm',
            'Justice: treat people fairly, share resources fairly',
          ],
        },
      },
      { say: 'Autonomy is why a competent adult can refuse treatment, even a life-saving one, after being properly informed. That is informed consent.' },
      { say: 'The principles can clash. A doctor wants to help (beneficence), but the patient says no (autonomy). Ethics is weighing, not looking up an answer.' },
      {
        lab: {
          title: 'A case at the round table',
          at: 1,
          intro: 'Come to the round table. Jun has a case from a hospital ethics committee. Try all three tools on it.',
          steps: [
            {
              do: 'Read the case',
              see: 'A competent 70-year-old, fully informed, refuses a treatment her doctors say would very likely extend her life. Her family begs the doctors to proceed anyway.',
            },
            {
              do: 'Consider consequences',
              see: 'A utilitarian counts: the family’s grief, her own wishes, the burden of the treatment. The outcome depends on what actually matters to her.',
            },
            {
              do: 'Consider duties and rights',
              ask: 'Which principle weighs most heavily here, and what follows?',
              replies: ['Beneficence: override her', 'Autonomy: treat only with her consent', 'Justice: let the family vote'],
              right: 1,
              why: 'A competent, informed adult has the right to refuse treatment. Treating her against her will would use her merely as a means. The doctors may persuade, but not compel.',
            },
            {
              do: 'Consider character',
              see: 'A virtuous doctor would be honest about the facts, compassionate to the family, and respectful of her. Practical wisdom shows up in how it is said, not only what.',
            },
          ],
          record: 'In your own words: did the three tools agree here? Where did they pull apart?',
          after: 'In real hospitals an ethics committee often does exactly this. The tools do not give an answer for free; they make sure nothing important is left out.',
        },
      },
      {
        check: {
          ask: 'A hospital can give one scarce drug to either of two equally sick patients. Which principle speaks most directly to choosing fairly?',
          replies: ['Autonomy', 'Justice', 'Nonmaleficence', 'Informed consent'],
          right: 1,
          why: 'Justice covers fair treatment and fair sharing of scarce resources. A fair method, such as need or a lottery, is better than favoritism.',
        },
      },
      { say: 'Now technology. A self-driving car must be programmed for rare, unavoidable crashes. Who should it protect? That is the trolley again, with real code.' },
      { say: 'Or privacy: a company collects your data to improve a service. Is that fair, or using you as a tool? Consent and honesty are the Kantian questions.' },
      { say: 'And work. An engineer finds a safety flaw her company wants hidden. Does she speak up? Whistleblower protections differ by place, so check yours.' },
      {
        say: 'When you face one of these, a short routine helps. It will not decide for you, but it keeps you from deciding badly.',
        board: {
          title: 'A routine for hard cases',
          lines: [
            '1. Get the facts. Who is affected, and how?',
            '2. Consequences: who gains, who loses?',
            '3. Duties and rights: whose are at stake?',
            '4. Character: what would a person you admire do?',
            '5. Decide, and say what could change your mind',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Think of a choice where you disagreed with a friend about what was right. Which of the three tools was each of you using?',
          example: 'My friend said it was fine to lie about a gift because it kept her happy. She was looking at results. I was thinking about honesty.',
        },
      },
      {
        code: {
          title: 'Defend your view',
          kind: 'write',
          prompt: 'An engineer finds a safety flaw her employer wants hidden. Write a short answer on what she should do. Give one consequence-based reason, one duty or rights reason, and say what would change your mind.',
          starter: 'She should do the right thing.',
          tests: [
            { name: 'At least 70 words', words: [70, null] },
            { name: 'Takes a position (should / must)', uses: '\\b(should|must|ought)\\b', flags: 'i' },
            { name: 'Gives a consequence-based reason', uses: '\\b(harm|hurt|injur|safe|consequence|result|people)\\b', flags: 'i' },
            { name: 'Gives a duty, right or honesty reason', uses: '\\b(duty|right|honest|trust|promise|obligation|truth)\\b', flags: 'i' },
            { name: 'Says what would change your mind', uses: '\\b(unless|if the|would change|change my mind|however)\\b', flags: 'i' },
          ],
          hints: [
            'Say what she should do in your first sentence, in a plain “should” statement.',
            'Add a reason about what might happen to people if the flaw stays hidden.',
            'Add a reason about duty or honesty, then finish with “I would change my mind if…”.',
          ],
          solution: 'She should report the flaw, first inside the company and then to a regulator if nothing is done. The main reason is the result: if the flaw causes injuries, many people could be harmed, and that harm outweighs the cost to her career. She also has a duty of honesty, and the public has a right not to be put at risk without being told. I would change my mind if the company could show, with evidence, that the flaw is harmless or about to be fixed. Then waiting would be reasonable, as long as someone checks.',
          review: 'Look for a clear stand, a consequence reason, a duty or rights reason, and an honest statement of what would change the answer. Do not grade the conclusion, only the reasoning.',
          after: 'Notice the last move: saying what would change your mind. That is what separates an ethical argument from a slogan.',
        },
      },
      { say: 'That is PHIL 102: three theories, each with a strength and a blind spot, and a way to use them. People still disagree. Reasons are what is required.' },
    ],
    recap: [
      'A law is a government rule; a moral rule is about what we ought to do. Laws can be unjust and wrong acts can be legal.',
      'Medical ethics uses autonomy, beneficence, nonmaleficence and justice, and they can conflict.',
      'On a hard case, ask about consequences, duties and rights, and character, and see where they agree or split.',
      'Defend your view with reasons, and say what would change your mind.',
    ],
    words: [
      { term: 'informed consent', means: 'a patient’s agreement to treatment after being told the facts and risks' },
      { term: 'autonomy', means: 'a person’s right to make decisions about their own life and body' },
      { term: 'beneficence', means: 'acting for another’s good' },
      { term: 'nonmaleficence', means: 'the duty to avoid causing harm' },
      { term: 'whistleblower', means: 'a person who reveals wrongdoing inside an organization' },
      { term: 'moral dilemma', means: 'a choice where every option has a serious moral cost' },
    ],
    homework: {
      deed: 'Write a one-page ethical analysis of a real news story',
      how: 'Find a news story with a hard choice (a hospital, an app, a workplace). Use the routine: facts, consequences, duties and rights, character, your decision and what would change it. One page, on paper or in a document.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A utilitarian must choose between two policies. Which would she favor?',
    replies: [
      'The one that helps the people she knows best',
      'The one that follows tradition',
      'The one that produces the greatest overall happiness, counting everyone equally',
      'The one with the best intentions',
    ],
    right: 2,
    why: 'Utilitarianism says to maximize overall well-being with each person counted equally. Intentions and tradition are not what it measures.',
  },
  {
    ask: 'Why do many people object that utilitarianism could justify harming one innocent person to help five?',
    replies: [
      'It ignores individual rights when the totals favor harm',
      'It counts people unequally',
      'It does not consider consequences',
      'It only cares about the past',
    ],
    right: 0,
    why: 'The total can favor sacrificing one, and that seems to trample the person’s rights. This is the standard objection, and rule utilitarianism and rights-based views answer it differently.',
  },
  {
    ask: 'A shopkeeper gives correct change only because honesty helps business. How would Kant judge the act?',
    replies: [
      'It has full moral worth because the result is good',
      'It is wrong because the result is bad',
      'It has no moral worth, because it was not done from duty',
      'It is neither right nor wrong',
    ],
    right: 2,
    why: 'For Kant, moral worth comes from acting out of duty, not from self-interest. The act matches duty but is not done for its sake.',
  },
  {
    ask: 'Someone’s rule is “I’ll break promises whenever it suits me.” What does the universal-law test say?',
    replies: [
      'It passes, because it helps the person',
      'It fails, since if everyone did so, promises would mean nothing',
      'It passes, since promises are optional',
      'It fails because it is illegal',
    ],
    right: 1,
    why: 'A rule everyone follows must still work. If all broke promises when convenient, nobody would trust promises, and the rule would undermine itself.',
  },
  {
    ask: 'A company secretly sells users’ data while promising privacy. Which Kantian idea explains why this is wrong?',
    replies: [
      'It maximizes profit',
      'It breaks a local ordinance',
      'It is unpopular',
      'It uses people merely as means, without their informed consent',
    ],
    right: 3,
    why: 'Deceiving people to use them for gain treats them as tools. Consent, freely given and informed, is what separates respecting from using.',
  },
  {
    ask: 'In Aristotle’s ethics, what is a virtue like courage?',
    replies: [
      'A rule to follow without exception',
      'A mean between two vices, a habit of character',
      'The feeling of being unafraid',
      'A calculation of results',
    ],
    right: 1,
    why: 'A virtue is a trait of character built by habit, lying between a deficiency and an excess: courage between cowardice and recklessness. It is not the absence of fear.',
  },
  {
    ask: 'A person never spends a cent on friends, even when asked, and calls it “being careful.” In Aristotle’s terms, this is…',
    replies: [
      'The virtue of prudence',
      'Wastefulness, the vice of excess',
      'Stinginess, a vice of deficiency in generosity',
      'Courage',
    ],
    right: 2,
    why: 'Generosity lies between stinginess (too little giving) and wastefulness (too much). Refusing to give at all is the deficiency.',
  },
  {
    ask: 'A new town ordinance bans a peaceful public protest. Which view of law and morality is sound?',
    replies: [
      'Anything legal is automatically moral',
      'Nothing the government does can be questioned morally',
      'Morality and law are identical',
      'The law can be criticized on moral grounds, even though it is valid law',
    ],
    right: 3,
    why: 'A law is a legal fact; its justice is a moral question. People use moral reasons to challenge laws, as in many reform movements.',
  },
  {
    ask: 'A competent, fully informed adult declines a recommended treatment. Which medical principle most strongly supports respecting her choice?',
    replies: [
      'Justice',
      'Autonomy',
      'Beneficence',
      'Utility',
    ],
    right: 1,
    why: 'Autonomy is the patient’s right to decide about her own body. Beneficence may push the doctor to persuade, but not to override.',
  },
  {
    ask: 'Which is the strongest sign of a good ethical argument about a hard case?',
    replies: [
      'It is stated loudly and without doubt',
      'It matches what most people already think',
      'It gives reasons from more than one view and says what would change its mind',
      'It avoids taking any position',
    ],
    right: 2,
    why: 'A good ethical argument gives reasons, considers consequences, duties and character, and stays open to evidence. Volume and popularity are not reasons, and refusing to decide is not an answer.',
  },
];
