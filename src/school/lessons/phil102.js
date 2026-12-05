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
              see: 'Now there is no lever. The only way to stop the trolley is to push one large man off a footbridge. Most people say no, even though it is still five lives for one.',
            },
            {
              do: 'Count only the outcomes',
              ask: 'If you count only outcomes, how do the lever case and the footbridge case compare?',
              replies: ['Identical: five lives saved, one lost, in both', 'Pushing saves more people', 'Pulling saves more people'],
              right: 0,
              why: 'Both cases save five and lose one. A theory that counts only outcomes must call them morally the same, though many people feel they differ. A good theory has to explain that gap.',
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
              see: '“I will use people as tools for my own gain without telling them.” Jun: “That one needs a different test, and we do it next.”',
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
          accept: ['rashness', 'foolhardiness', 'reckless'],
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
        say: 'Here they are.',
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phil102-5',
    title: 'One case, three lenses, in order',
    minutes: 12,
    goals: [
      'Work a case through facts, options, consequences, duties and character',
      'Tell a fact from an assumption before you argue',
      'Notice where the three lenses agree and where they split',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you met three lenses. Now you use them on real cases, in a fixed order, until the routine is a habit.',
        board: {
          title: 'Lesson 5: One Case, Three Lenses',
          lines: ['A routine you can repeat', 'Facts and options first', 'Then the three lenses'],
        },
      },
      { say: 'Here is the case. Dana owns a small café. Sam, a part-time cook, took home $12 of unsold pastries for his kids. The policy says: no taking food.' },
      {
        say: 'Hard cases go wrong when people argue before they have laid the case out. So we use five steps, every time.',
        board: {
          title: 'The routine',
          lines: [
            '1. Facts: what is known, what is only assumed',
            '2. Options: at least three, not just yes or no',
            '3. Consequences: who gains and loses under each',
            '4. Duties: promises, fairness, rights, persons as ends',
            '5. Character: what would a wise person do?',
          ],
        },
      },
      { say: 'Step one is facts. Sam took the pastries. They were headed for the bin. The policy exists. We do not know whether Sam knew they would be binned.' },
      { say: 'Write down what you know and what you are guessing. Many moral arguments are really arguments about facts that nobody checked.' },
      {
        say: 'Step two is options. Dana can fire Sam, give him a warning, or change the policy so unsold food can be taken openly at closing.',
        board: {
          title: 'Dana’s options',
          lines: ['A. Fire Sam', 'B. Written warning, keep the policy', 'C. Warn Sam, then allow open taking of food headed for the bin'],
        },
      },
      { say: 'Notice that “fire him or forgive him” is a false choice. A good list of options usually contains one you did not think of first.' },
      {
        say: 'Step three, consequences. Firing costs Sam his job and scares the staff. A warning costs little. Option C also cuts waste and removes the temptation.',
        board: {
          title: 'Step 3: Consequences',
          lines: ['A: Sam and his kids lose income; staff afraid', 'B: small cost; the rule stays unclear', 'C: less waste; fewer secret rule-breakers'],
        },
      },
      { say: 'Step four, duties. Sam broke a rule he agreed to. Dana owes all her staff fair, equal treatment. Neither should treat the other as a mere tool.' },
      { say: 'Step five, character. A fair, kind and practical owner would likely fix the rule and have a straight talk with Sam. Here, the lenses mostly agree.' },
      {
        check: {
          ask: 'Which of these belongs in the facts step?',
          replies: [
            'Sam is a thief',
            'Sam took $12 of pastries that were due to go in the bin',
            'Sam does not care about the rules',
            'Sam will do it again',
          ],
          right: 1,
          why: 'Only the second can be observed. The others are judgments or predictions. Label those as assumptions, and test them before you decide.',
        },
      },
      {
        lab: {
          title: 'The round table: run the routine',
          at: 1,
          intro: 'Come to the round table. Jun has laid out Dana’s case on cards. You will sort the cards into the five steps.',
          steps: [
            {
              do: 'Read the card “The policy exists”',
              ask: 'Which step does this card belong to?',
              replies: ['Facts', 'Options', 'Character'],
              right: 0,
              why: 'It is something known about the situation, so it is a fact. It does not yet say what anyone should do.',
            },
            {
              do: 'Read the card “Allow open taking”',
              ask: 'Which step does this card belong to?',
              replies: ['Facts', 'Options', 'Duties'],
              right: 1,
              why: 'It is something Dana could do. Putting several such cards side by side is the options step.',
            },
            {
              do: 'Read the card “Staff must be treated equally”',
              ask: 'Which lens does this card belong to?',
              replies: ['Consequences', 'Duties', 'Character'],
              right: 1,
              why: 'Fair, equal treatment is something Dana owes the staff whatever the totals say. That is the language of duty.',
            },
            {
              do: 'Compare the three lenses',
              see: 'Jun points out that all three lenses lean toward option C. “When they agree, you can act with confidence,” he says. “When they split, slow down.”',
            },
          ],
          record: 'In your own words: why did the lenses agree on this case, and what would change that?',
          after: 'Agreement is the easy outcome. The next cases will make the lenses disagree, and then the routine earns its keep.',
        },
      },
      {
        check: {
          ask: 'Which is a real list of options for Dana?',
          replies: [
            'Fire him, or do nothing',
            'Forgive him, or forgive him quietly',
            'Fire him, warn him, or change the policy',
            'Decide first, then list reasons',
          ],
          right: 2,
          why: 'A real list has distinct actions with distinct results. The first is a false choice, the second repeats itself, and the fourth is not a list of options at all.',
        },
      },
      { say: 'When the lenses split, that is not a failure. It tells you exactly where the hard part of the case is. Then you can talk about that part.' },
      {
        check: {
          ask: 'Dana’s utilitarian reading favors C, but her duty reading says Sam still broke a promise. What does the routine suggest?',
          replies: [
            'Pick the lens you like best',
            'Name the disagreement, then ask which answer you can defend to Sam and to the staff',
            'Ignore the duty reading because it is old',
            'Flip a coin',
          ],
          right: 1,
          why: 'A split is information. Say where the lenses part, then test each answer against the people affected. A decision you can explain to them is a better one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why list the facts and the options before you apply any theory?',
          look: ['facts', 'options', 'assumption', 'false choice'],
          model: 'If you skip the facts you argue from guesses, and if you skip the options you may miss a better choice than the two you first thought of. The theories only work well on a clear picture of the case.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the duty step',
          kind: 'write',
          prompt: 'Write three to five sentences applying the duty lens to Dana’s case. Name Sam, the policy, and what fairness requires of Dana.',
          starter: 'Dana should fire Sam.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names Sam', uses: '\\bSam\\b' },
            { name: 'Mentions the rule, policy or promise', uses: 'rule|policy|promise|agreed' },
            { name: 'Speaks of fairness or equal treatment', uses: 'fair|equal' },
          ],
          hints: [
            'Start with what Sam agreed to, then what Dana owes the rest of the staff.',
            'Try: “Sam agreed to the policy … Dana owes every worker fair treatment … so she should …”',
          ],
          solution: 'Sam agreed to the policy, so taking the pastries broke a rule he accepted. Dana owes every worker equal and fair treatment, so she cannot ignore it for one person. She also owes Sam respect as a person, so she should hear his side before she acts. A fair response is a clear warning and a clearer rule.',
          review: 'Look for the duties on both sides: Sam’s promise and Dana’s fairness. The answer should reach a conclusion that follows from them, not just from sympathy.',
          after: 'That is the duty lens done properly: who owes what to whom, and how that points to an action.',
        },
      },
      { say: 'For homework you will run this same routine on a real choice of your own. Five steps, in order, on paper.' },
    ],
    recap: [
      'Run the five steps in order: facts, options, consequences, duties, character.',
      'Separate what you know from what you are assuming before you argue.',
      'A good options list has at least three real choices, never just yes or no.',
      'When the lenses agree, act with confidence. When they split, name the split and slow down.',
    ],
    words: [
      { term: 'assumption', means: 'something you are taking as true without having checked it' },
      { term: 'false choice', means: 'a list of two options that hides other real possibilities' },
      { term: 'stakeholder', means: 'anyone who is affected by a decision' },
      { term: 'moral routine', means: 'a fixed order of steps for thinking through a hard case' },
    ],
    homework: {
      deed: 'Run the five-step routine on one real choice and write it on one page',
      how: '1. Pick a real choice you face this week (school, work, money or a friend). 2. On one page write the five headings: Facts, Options, Consequences, Duties, Character. 3. Give at least three options. 4. Mark every assumption with a star. 5. End with what you will do. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phil102-6',
    title: 'Counting costs and benefits honestly',
    minutes: 12,
    goals: [
      'Count the good and harm to everyone affected, not just the people who pay',
      'Work out an expected value when outcomes are uncertain',
      'Name where a tally should stop and rights take over',
    ],
    steps: [
      {
        say: 'Utilitarian thinking is useful only if the counting is honest. Today we practice the arithmetic, and the ways it goes wrong.',
        board: {
          title: 'Lesson 6: Honest Counting',
          lines: ['Count everyone affected', 'Expected value', 'Three traps, and where numbers stop'],
        },
      },
      { say: 'The plain rule: list every group affected, estimate the good and harm to each, and add it up. Those who pay are not the only ones who count.' },
      { say: 'Every number here is a guess about someone’s life. We use them because a rough comparison beats a hunch nobody can examine.' },
      {
        solve: {
          title: 'Count the neighbors too',
          prompt: 'A factory plan saves 1,000 customers $20 each. It also pollutes the air for 50 neighbors, costing each of them $500 in health and cleaning. What is the net in dollars?',
          answer: -5000,
          unit: 'dollars',
          accept: ['-$5,000', '5000 loss', 'minus 5000'],
          hints: [
            'Work out the total benefit and the total harm separately.',
            'Benefit: 1,000 × 20 = 20,000. Harm: 50 × 500 = 25,000.',
            'Net is benefit minus harm: 20,000 − 25,000.',
          ],
          solution: 'Benefit: 1,000 × $20 = $20,000. Harm: 50 × $500 = $25,000. Net = 20,000 − 25,000 = −$5,000. The plan loses overall, even though the customers like it.',
          after: 'Leave out the neighbors and the plan looks like a win. Honest counting includes the people who do not pay and do not vote.',
        },
      },
      { say: 'Notice the order of work: harms and benefits counted apart, then subtracted. Keeping them apart lets a reader check each half.' },
      {
        say: 'Most real outcomes are uncertain. The standard tool is expected value: multiply each outcome by its chance and add.',
        board: {
          title: 'Expected value',
          lines: ['Expected value = chance × size of outcome', 'Add up every outcome you could get', '50% chance of 80 units = 40 units expected', 'It is an average over many tries, not a promise'],
        },
      },
      { say: 'Chance can describe harms too. A road with a 1% yearly chance of a serious crash carries a cost even in a year with none.' },
      { say: 'A clinic offers flu shots. Each shot has a 5% chance of preventing a week of illness. Let’s turn that into a number you can compare.' },
      {
        solve: {
          title: 'Expected benefit of a clinic day',
          prompt: 'A clinic gives 400 flu shots. Each has a 0.05 chance of preventing a week of illness, which we score as 10 units of well-being. What is the expected total benefit?',
          answer: 200,
          unit: 'units',
          hints: [
            'Expected benefit per shot is chance × units.',
            'Per shot: 0.05 × 10 = 0.5 units. Now multiply by the number of shots.',
            '400 × 0.5.',
          ],
          solution: 'Per shot: 0.05 × 10 = 0.5 units. For 400 shots: 400 × 0.5 = 200 units expected.',
          after: 'Notice nobody will actually be helped by half a unit. The number is an average, useful for comparing plans, not a prediction for one person.',
        },
      },
      {
        check: {
          ask: 'Plan A gives 30 units for sure. Plan B has a 50% chance of 80 units and a 50% chance of nothing. Which has the higher expected value?',
          replies: ['A, with 30', 'They are equal', 'B, with 40', 'B, with 80'],
          right: 2,
          why: 'B is 0.5 × 80 + 0.5 × 0 = 40, which beats 30. Whether to take the gamble also depends on how bad nothing would be, a point we come back to when we count harms.',
        },
      },
      {
        say: 'Honest counting has three common traps. Keep them in your head whenever someone shows you a tidy number.',
        board: {
          title: 'Three traps',
          lines: ['1. Leaving people out: the quiet and the far away', '2. False precision: 237.46 from a guess', '3. Counting only what is easy to measure', 'Fix: show assumptions and test a high and a low guess'],
        },
      },
      { say: 'Ask three questions of any tidy tally: who is missing, how sure is this number, and what was not counted?' },
      { say: 'The third trap matters most. Money and minutes are easy to count, and friendship and trust are not. What is hard to count is still real.' },
      {
        check: {
          ask: 'Which is the false-precision trap?',
          replies: [
            'Saying the benefit is about 200, give or take 50',
            'Showing your assumptions beside the number',
            'Testing a lower and a higher guess',
            'Reporting a guess as 237.46 units, as if it were measured',
          ],
          right: 3,
          why: 'A decimal point makes a guess look like a measurement. An honest range, with assumptions shown, tells readers how far to trust it.',
        },
      },
      { say: 'A table with a low column and a high column does this honestly. The reader sees the whole range, not one confident number.' },
      { say: 'Now a limit. A tally can say a plan nets plus two even if it harms one innocent person to get there. The number cannot see that.' },
      {
        say: 'That is why many utilitarians add side constraints. Some things, like using a person as a mere tool, stay off the table whatever the sum.',
        board: {
          title: 'Where numbers stop',
          lines: ['Use the tally to compare acceptable options', 'Rights and fairness set the edge of the options', 'If the sum needs a rights violation, stop and rethink'],
        },
      },
      {
        check: {
          ask: 'A tally says harming one innocent person nets +2 overall. What does the tally leave out?',
          replies: [
            'Whether the plan violates someone’s rights',
            'The number of people',
            'Nothing, the total decides',
            'The size of the units',
          ],
          right: 0,
          why: 'A sum cannot show that someone is being used as a tool or denied what they are owed. Duties and rights set limits that the tally cannot see.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a one-line reminder for each of the three counting traps.',
          example: 'Leaving people out: ask who else is touched. False precision: give a range. Easy to measure: list what I cannot count and say so.',
        },
      },
      {
        solve: {
          title: 'Test the guess',
          prompt: 'A report says a bus line saves 300 commuters 20 minutes a day. Your low guess is 200 commuters, your high guess 400, both at 20 minutes. How many minutes a day separate the low and high totals?',
          answer: 4000,
          unit: 'minutes',
          hints: [
            'Find the low total and the high total.',
            'Low: 200 × 20 = 4,000. High: 400 × 20 = 8,000.',
            'Subtract: 8,000 − 4,000.',
          ],
          solution: 'Low: 200 × 20 = 4,000 minutes. High: 400 × 20 = 8,000 minutes. The gap is 4,000 minutes a day.',
          after: 'A gap that wide tells you the one-number answer was hiding a lot. Reporting the range is the honest version.',
        },
      },
    ],
    recap: [
      'Count everyone affected, including the people who do not pay or vote.',
      'Expected value is chance times size, added over every outcome. It is an average, not a promise.',
      'Watch three traps: leaving people out, false precision, and counting only what is easy to measure.',
      'A tally compares acceptable options. Rights and fairness set the edge of what is acceptable.',
    ],
    words: [
      { term: 'expected value', means: 'the average result of a chancy choice: each outcome times its chance, added up' },
      { term: 'false precision', means: 'giving a guess more decimal places than the evidence supports' },
      { term: 'side constraint', means: 'a limit, such as a right, that the tally may not override' },
      { term: 'net benefit', means: 'total good minus total harm' },
    ],
    homework: {
      deed: 'Make an honest cost-benefit table for a real decision, with a high and low guess',
      how: '1. Choose a real decision (a purchase, a commute, a plan for a club). 2. In a spreadsheet or on paper list every group affected, including yourself. 3. For each, write good and harm with a low and a high guess. 4. Add two totals. 5. Write one line on what the numbers cannot show. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phil102-7',
    title: 'When duties clash',
    minutes: 12,
    goals: [
      'Name several everyday duties and say why they can conflict',
      'Use a short method to rank clashing duties in a case',
      'Explain why a good decision can still leave something owed',
    ],
    steps: [
      {
        say: 'Kant gives you duties and rights. Real life gives you two of them at once, pointing in opposite directions. That is today’s problem.',
        board: {
          title: 'Lesson 7: When Duties Clash',
          lines: ['Many duties, not one', 'A method for ranking them', 'What is still owed afterward'],
        },
      },
      { say: 'The philosopher W. D. Ross wrote about this in 1930. He said we have several basic duties, and none of them always wins.' },
      {
        say: 'He called them prima facie duties: duties at first sight, which hold unless a stronger duty overrides them in the case at hand.',
        board: {
          title: 'Some basic duties (after Ross)',
          lines: ['Keep promises and be honest', 'Repair harm you have done', 'Be grateful and fair', 'Help others when you can', 'Do not harm others'],
        },
      },
      { say: 'The word that matters is “unless.” A promise binds you, but not if keeping it means letting someone die. Duties have weights, and cases change them.' },
      { say: 'Duties also come from roles. A doctor, a teacher and a parent each carry duties others do not, so one act can be right for one and wrong for another.' },
      { say: 'Here is a case. You promised to attend your sister’s recital at 7. At 6, a coworker whose child is sick asks you to cover the last hour of her shift.' },
      {
        check: {
          ask: 'Which two duties clash in the recital case?',
          replies: [
            'Honesty and fairness',
            'Keeping a promise and helping someone in need',
            'Gratitude and repairing harm',
            'Fairness and not harming',
          ],
          right: 1,
          why: 'You promised your sister, and your coworker needs help. Keeping the promise and helping both have real claims, and you cannot fully meet both.',
        },
      },
      {
        say: 'A method helps. Ask four questions of each duty. How serious is the stake? How likely is the harm? Who else can meet it? Did I create this duty?',
        board: {
          title: 'Ranking clashing duties',
          lines: ['1. How serious is what is at stake?', '2. How likely is the harm if I do not act?', '3. Could someone else meet this duty instead?', '4. Did I take this duty on, or did it find me?'],
        },
      },
      { say: 'As in Lesson 5, write the options down first. Here: go to the recital, cover the shift, or find a way to do both.' },
      { say: 'Before ranking, look for a third way. Could you ask your sister for a later arrival, or call your manager and ask for backup? Many clashes dissolve.' },
      { say: 'Now apply the questions. A sick child is more serious than a missed recital. But maybe your boss can cover. And you did choose the promise.' },
      {
        lab: {
          title: 'The demonstration table: weigh the duties',
          at: 0,
          intro: 'Come to the demonstration table. Jun has set two weights on a balance to stand for the clashing duties in the recital case.',
          steps: [
            {
              do: 'Add what is at stake',
              see: 'On one pan, a sick child’s parent loses an hour at the bedside. On the other, a sister’s recital goes unattended. The first pan dips a little lower.',
            },
            {
              do: 'Add “someone else could cover”',
              see: 'The manager is in the building and could cover the shift. The coworker’s pan lifts, because another person could meet that duty.',
            },
            {
              do: 'Choose the better move',
              ask: 'What is the best next step, before choosing between the duties?',
              replies: ['Skip the recital at once', 'Ask the manager to cover, and keep the promise', 'Cover the shift without telling anyone'],
              right: 1,
              why: 'Look for a way to meet both duties first. Asking the manager does that. If it fails, the serious stake tips the balance toward the coworker.',
            },
          ],
          record: 'In your own words: how did “could someone else cover?” change the weight of the duties?',
          after: 'Weighing duties is judgment, not arithmetic. The questions do not give an answer, but they make your answer one you can explain.',
        },
      },
      {
        check: {
          ask: 'You can keep only one of two promises. A was to a friend, about a game. B was to a patient, about a safety check. Which question helps most?',
          replies: ['Which friend is nicer?', 'Which is more convenient?', 'How serious is what is at stake in each?', 'Which did I make first?'],
          right: 2,
          why: 'The stakes differ sharply. Order, niceness and convenience are weak reasons. The seriousness of the harm if you fail matters most.',
        },
      },
      { say: 'Say you decide and the case is hard. There is one more step. Ross noticed that the duty you did not follow does not simply vanish.' },
      {
        say: 'If you break a promise for a good reason, you still owe an apology, an explanation or a make-up gesture. Philosophers call this a moral remainder.',
        board: {
          title: 'The remainder',
          lines: ['A good reason excuses, but does not erase the duty', 'Tell the person early, in person if you can', 'Offer something to make it right'],
        },
      },
      { say: 'This is also a test of your own reasoning. If you feel nothing owed after breaking a promise, you probably made the duty too light.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does it mean to call a duty prima facie, and what is still owed if you override one?',
          look: ['unless', 'stronger', 'owe', 'apology'],
          model: 'A prima facie duty holds at first sight but can be outweighed by a stronger duty in the case. If you override one, you still owe something, such as an apology or a make-up gesture, because the duty did not simply vanish.',
        },
      },
      {
        code: {
          title: 'Write the message',
          kind: 'write',
          prompt: 'You must miss your sister’s recital to help a coworker. Write a short text to your sister: say what happened, say sorry, and offer a way to make it up.',
          starter: 'Sorry, can’t come.',
          tests: [
            { name: 'Thirty to eighty words', words: [30, 80] },
            { name: 'Says sorry', uses: 'sorry|apolog' },
            { name: 'Gives the reason', uses: 'because|coworker|work|sick|emergency' },
            { name: 'Offers to make it up', uses: 'make it up|watch|recording|dinner|next|treat|call' },
          ],
          hints: [
            'Tell her early, plainly, and give the real reason in a sentence.',
            'Then offer something specific: watch a recording, take her to dinner, or hear it live next week.',
          ],
          solution: 'I’m so sorry, but I can’t be there tonight. A coworker’s child is sick and she needs me to cover the last hour of her shift. I know how much this recital matters to you, and I hate missing it. Could I watch the recording tonight, and then take you to dinner this weekend to hear all about it?',
          review: 'Look for honesty about the real reason, a plain apology without excuses piled up, and a concrete offer to make it right.',
          after: 'That message pays the remainder. It is honest, quick, and offers something real.',
        },
      },
    ],
    recap: [
      'We have several basic duties, such as promises, honesty, fairness, help and not harming. None always wins.',
      'Rank clashing duties by what is at stake, how likely the harm is, who else could meet the duty, and whether you took it on.',
      'Look for a third way before you choose between duties.',
      'A good reason to override a duty does not erase it. You still owe an explanation and some repair.',
    ],
    words: [
      { term: 'prima facie duty', means: 'a duty that holds at first sight unless a stronger duty overrides it' },
      { term: 'moral remainder', means: 'what is still owed after you override a duty for a good reason' },
      { term: 'third way', means: 'a choice that meets both clashing duties, found before choosing one' },
      { term: 'stakes', means: 'how much good or harm depends on a choice' },
    ],
    homework: {
      deed: 'Find a real clash of duties in your week and write how you ranked it',
      how: '1. Think of a time this month two duties pulled against each other (a promise and a favor, work and family). 2. Write both duties. 3. Answer the four ranking questions for each. 4. Write the third way you could have tried. 5. Write what, if anything, you still owe. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phil102-8',
    title: 'Arguing a moral case and answering objections',
    minutes: 12,
    goals: [
      'Build a short moral argument with a claim, reasons and a principle',
      'State the best objection to your own view and reply to it',
      'Spot common weak moves such as “it is legal” and slippery slopes',
    ],
    steps: [
      {
        say: 'You can now analyze a case. The last practice skill is to argue for your answer so that a stranger, even a critic, could follow it.',
        board: {
          title: 'Lesson 8: Arguing a Moral Case',
          lines: ['Claim, reasons, principle', 'The best objection and your reply', 'Weak moves to catch'],
        },
      },
      { say: 'A moral argument has a simple spine. A claim: what should be done. Reasons: the facts behind it. And a principle that links the facts to the claim.' },
      {
        say: 'The principle is the part people forget. Without it, facts alone never reach a “should.” Watch how it works.',
        board: {
          title: 'The spine of an argument',
          lines: ['Claim: Dana should change the policy', 'Reason: unsold food gets thrown away', 'Principle: avoid waste when no one is harmed', 'Therefore: allow open taking at closing'],
        },
      },
      { say: 'Good arguments are short. If you need three pages to make one point, you are probably making three arguments at once.' },
      { say: 'Say your principle out loud. If you would not defend it in other cases, the argument is weaker than it looks.' },
      {
        check: {
          ask: 'A claim says “the café should donate unsold food.” Which sentence supplies the principle?',
          replies: [
            'The café throws away food every night',
            'Food that would be wasted should go to people who need it',
            'Donating is good for the café’s image',
            'Many cafés already donate',
          ],
          right: 1,
          why: 'The principle is the general rule that links the fact to the claim. The other lines are facts or side reasons. They help, but they do not say why the fact leads to the “should.”',
        },
      },
      {
        say: 'Now the part that makes an argument honest: the objection. State the strongest objection to your own view, not a weak one you can beat easily.',
        board: {
          title: 'Objection and reply',
          lines: ['Objection: staff might take too much', 'Reply: a limit per shift keeps it fair', 'Better: say what would change your mind'],
        },
      },
      { say: 'Say what would change your mind. If nothing could, you are not arguing, you are defending. Jun’s rule from the first day applies here.' },
      { say: 'Philosophers call arguing against the strongest form of a view steelmanning. The opposite is a straw man: a weak version nobody holds.' },
      {
        check: {
          ask: 'Which is a steelman of the view “firing Sam is right”?',
          replies: [
            'People who want to fire him are heartless',
            'A rule broken with no penalty gets broken by all, so firing protects fairness to staff',
            'Sam is probably lying',
            'Firing is what bosses do',
          ],
          right: 1,
          why: 'A steelman gives the view its best reason. The first and third attack people or guess at motives, and the fourth gives no reason at all.',
        },
      },
      { say: 'Now some weak moves to catch, in others and in yourself. First: “it is legal, so it is fine.” You learned in Unit 1 that law and morality come apart.' },
      {
        say: 'Second, the slippery slope: “if we allow this, soon anything goes.” Sometimes true, but you need evidence of the steps. Third, “everyone does it.”',
        board: {
          title: 'Weak moves',
          lines: ['“It is legal” (law is not the same as right)', '“Everyone does it” (a fact is not a reason)', 'Slippery slope with no steps shown', '“It feels wrong” and nothing more'],
        },
      },
      { say: 'Also watch for loaded words. Calling a plan “a handout” or “a rescue” does the arguing before any reason is given.' },
      { say: 'Feelings are not worthless. A strong sense that something is wrong is evidence. But it is a starting point, and the argument has to say why.' },
      {
        lab: {
          title: 'The demonstration table: spot the weak move',
          at: 0,
          intro: 'Come to the demonstration table. Three short claims are on cards. Say which weak move each one makes.',
          steps: [
            {
              do: 'Read card 1',
              ask: '“Everyone pads their expenses, so mine is fine.” Which weak move is this?',
              replies: ['Slippery slope', 'Everyone does it', 'It is legal'],
              right: 1,
              why: 'The claim rests on how many people do something. How common an act is says nothing about whether it is right.',
            },
            {
              do: 'Read card 2',
              ask: '“If we let one student retake the test, nobody will ever study.” Which weak move is this?',
              replies: ['Slippery slope', 'Everyone does it', 'It is legal'],
              right: 0,
              why: 'It leaps from one retake to a collapse of studying without showing the steps in between.',
            },
            {
              do: 'Read card 3',
              ask: '“The contract allows it, so it is ethical.” Which weak move is this?',
              replies: ['Everyone does it', 'Slippery slope', 'It is legal'],
              right: 2,
              why: 'Being allowed by a contract or law is different from being right. The question of fairness is still open.',
            },
          ],
          record: 'In your own words: which weak move do you catch yourself making most?',
          after: 'Naming the move is half the cure. Now use it on your own arguments.',
        },
      },
      {
        say: 'One more tool is the swap test. Imagine the same act done to you, or by someone you do not like. If your verdict flips, something is off.',
        board: {
          title: 'The swap test',
          lines: ['Would I accept this if I were on the other side?', 'Would I say the same if my rival did it?', 'If the answer flips, find out why'],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own moral claim about a case and the principle behind it, in two lines.',
          example: 'Claim: a manager should tell a team about layoffs early. Principle: people affected by a big decision deserve fair warning.',
        },
      },
      {
        code: {
          title: 'Argue it, with an objection',
          kind: 'write',
          prompt: 'In one paragraph argue that a café should let staff take food headed for the bin. State your principle, give the strongest objection, and reply to it.',
          starter: 'Staff should be allowed to take food.',
          tests: [
            { name: 'Fifty to one hundred twenty words', words: [50, 120] },
            { name: 'States a principle', uses: 'principle|because|should|waste' },
            { name: 'Raises an objection', uses: 'objection|critic|some might|however|but' },
            { name: 'Gives a reply', uses: 'reply|answer|limit|rule|so ' },
          ],
          hints: [
            'Claim first, then the principle that links the facts to it.',
            'Name the best objection, such as staff taking too much, then say how a rule such as a limit answers it.',
          ],
          solution: 'A café should let staff take food that is headed for the bin. The principle is simple: when food would be thrown away and no one is harmed, wasting it is worse than using it. The strongest objection is that staff might take too much, or even cook extra on purpose. That is a real risk, but it has an answer: set a clear limit, allow it only at closing, and keep a sign-out sheet. With those rules the waste ends and fairness stays.',
          review: 'Check for a stated principle, an objection that is the strongest one and not a straw man, and a reply that actually answers it.',
          after: 'That paragraph does what a good moral argument does: it shows its principle and faces its best critic.',
        },
      },
    ],
    recap: [
      'A moral argument has a claim, reasons and a principle that links the facts to the claim.',
      'State the strongest objection to your own view and reply to it. That is steelmanning.',
      'Catch weak moves: “it is legal,” “everyone does it,” and slippery slopes with no steps.',
      'Use the swap test: would your verdict hold if you were on the other side?',
    ],
    words: [
      { term: 'principle', means: 'the general rule that links the facts of a case to what should be done' },
      { term: 'steelman', means: 'to state the strongest version of a view you disagree with' },
      { term: 'straw man', means: 'a weak version of a view, easy to knock down and not what anyone holds' },
      { term: 'slippery slope', means: 'the claim that one step will lead to a bad end, without showing the steps' },
      { term: 'swap test', means: 'asking whether your verdict holds if you change places with the other side' },
    ],
    homework: {
      deed: 'Write a one-page moral argument and ask one person to find the flaw',
      how: '1. Pick a real question you have an opinion about. 2. Write the claim, two reasons and the principle that links them. 3. Write the strongest objection and your reply. 4. Run the swap test and note the result. 5. Show it to one person and ask for the weakest point. Write down what they said.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phil102-9',
    title: 'Speaking up: the number you were asked to change',
    minutes: 12,
    goals: [
      'Handle a request to change a record in a calm, step-by-step way',
      'Write a factual, non-accusing email that states your concern',
      'Name the usual routes for raising a concern at work',
    ],
    steps: [
      {
        say: 'Unit 3 is about the work world. Each lesson is one realistic case, the tools people use, and something you write to a real reader.',
        board: {
          title: 'Lesson 9: Speaking Up',
          lines: ['The case: a sales number', 'The steps, from ask to escalate', 'The email you send'],
        },
      },
      { say: 'The case. You are a junior analyst at a furniture retailer. Your manager asks you to move $40,000 of January sales into December. “Just timing.”' },
      {
        say: 'Why would she ask? Quarter-end numbers drive bonuses and loan terms. Moving sales into the wrong period makes the quarter look better than it was.',
        board: {
          title: 'What is being asked',
          lines: ['Change when a sale is recorded', 'The sale happened in January', 'The report would say December', 'The reader of the report is misled'],
        },
      },
      { say: 'First, do not assume the worst. There are honest cases where a date is corrected, such as a sale entered late. So you begin by asking, not accusing.' },
      {
        say: 'Here are the steps people in finance and compliance work follow. They run from the gentlest to the strongest.',
        board: {
          title: 'The steps',
          lines: ['1. Ask a neutral question: why is this correct?', '2. Check the written policy and the facts', '3. Say plainly that you cannot record it', '4. Put it in writing, calmly', '5. Go to the next level or the hotline'],
        },
      },
      { say: 'A neutral question might be: “The invoice is dated January 6. Can you help me see why it belongs in December?” It gives her a chance to explain.' },
      { say: 'Then you check the paper trail. An invoice date, a delivery receipt and the company’s revenue policy are facts. Your feelings about her are not.' },
      {
        check: {
          ask: 'Your manager asks you to change a sale’s date. What is the best first move?',
          replies: [
            'Report her to the CEO at once',
            'Do it, then keep a private note',
            'Ask a neutral question and check the invoice and policy',
            'Post about it online',
          ],
          right: 2,
          why: 'Start with the gentlest step that could solve it. You may learn it is an honest correction, and if not you still have facts in hand.',
        },
      },
      { say: 'Say the answer is unsatisfying. You then say, calmly, that you cannot record it that way, because the books must match what happened.' },
      {
        say: 'Accurate records matter beyond one bonus. In the U.S., public companies must by law keep accurate books, and false ones can be a crime.',
        board: {
          title: 'Why accurate records matter',
          lines: ['Lenders, investors and staff rely on them', 'Public companies must keep accurate books (U.S.)', 'Your own name may be on the entry', 'Your firm may be private: the principle holds'],
        },
      },
      { say: 'Whatever the law, think of the lenses. Consequences: readers are misled. Duty: you promised honest work. Virtue: honesty that is calm and courageous.' },
      {
        say: 'Now the writing. When you put a concern in an email, stick to facts, name the specific request, and offer a way forward. No labels like “fraud.”',
        board: {
          title: 'A good concern email',
          lines: ['Facts: what was asked, dates, amounts', 'Your concern, in one plain sentence', 'What you can do instead', 'A calm tone, no accusations'],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in your email?',
          replies: [
            'You are cooking the books',
            'The invoice is dated January 6, so I can’t record it in December',
            'I think you are a dishonest manager',
            'Everyone will find out soon',
          ],
          right: 1,
          why: 'It states a fact and a limit without judging her. A calm, factual note is harder to argue with and is fair to her if she had a good reason.',
        },
      },
      { say: 'Most companies also have a route above your manager: her boss, human resources, a compliance officer or an anonymous ethics hotline.' },
      {
        say: 'Keep your own notes of dates and what was said. But do not copy confidential files home. Your notes are yours; the company’s data is not.',
        board: {
          title: 'Protect yourself, fairly',
          lines: ['Note dates, requests and replies in your own words', 'Do not take confidential files home', 'Know your route: boss, HR, compliance, hotline', 'For legal protection, talk to a lawyer'],
        },
      },
      { say: 'Legal protection for people who report problems varies by place and by kind of problem. This is not legal advice. If it gets serious, see a lawyer.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the five steps for a request you are uneasy about, in your own words.',
          example: 'Ask, check the facts, say what I cannot do, write it down calmly, go up a level or use the hotline.',
        },
      },
      {
        code: {
          title: 'Write the email',
          kind: 'write',
          prompt: 'Write a short, calm email to your manager. Mention the January 6 invoice, say you cannot record it in December, and offer to help another way.',
          starter: 'Hi, I won’t change the date.',
          tests: [
            { name: 'Sixty to one hundred twenty words', words: [60, 120] },
            { name: 'Mentions the invoice date', uses: 'January|Jan\\.? 6|invoice' },
            { name: 'Mentions accurate records', uses: 'accurate|record|books|correct' },
            { name: 'Offers a way forward', uses: 'happy to|glad to|can help|could|talk|discuss' },
            { name: 'Does not accuse', lacks: 'fraud|crook|liar|\\blying\\b|cook(ing)? the books|dishonest', flags: 'i' },
          ],
          hints: [
            'Begin with the fact: the invoice is dated January 6.',
            'Then say what you can’t do, why accurate records matter, and offer to talk or to look for an honest fix.',
          ],
          solution: 'Hi Maria, I looked at the $40,000 order you asked me to move into December. The invoice is dated January 6 and the delivery receipt matches, so I can’t record it in December without making the quarter’s records inaccurate. I’m glad to help find another way to show the strong January start, such as a note in the quarterly summary. Could we talk about it this afternoon? I want to get this right for both of us. Thanks, Sam',
          review: 'Look for facts stated first, one clear limit, no accusation, and a real offer to help. It should read as fair to the manager if she had a good reason.',
          after: 'That is a message a manager can answer, and one you will not regret if it is ever read by someone else.',
        },
      },
    ],
    recap: [
      'Begin gently: ask a neutral question, then check the written policy and the facts.',
      'Say plainly what you cannot record, and why accurate records matter to everyone who relies on them.',
      'Write concerns as facts, one clear limit and an offer to help, never as accusations.',
      'Know your routes upward, keep your own notes, do not take confidential files, and see a lawyer if it gets serious.',
    ],
    words: [
      { term: 'escalate', means: 'to take a concern to a higher level of authority' },
      { term: 'compliance', means: 'the part of a company that makes sure it follows laws and its own rules' },
      { term: 'ethics hotline', means: 'a company phone line or form for raising concerns, often anonymous' },
      { term: 'paper trail', means: 'the documents that show what happened and when' },
      { term: 'whistleblower', means: 'a person who reports wrongdoing inside an organization' },
    ],
    homework: {
      deed: 'Find your school or a company’s code of conduct and mark how to raise a concern',
      how: '1. Find a real code of conduct or academic integrity policy: your school’s, or a large company’s, which is usually public. 2. Find the section on reporting a concern. 3. List the routes it names (supervisor, HR, hotline). 4. Write the one or two sentences of neutral question you would ask in the sales case. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phil102-10',
    title: 'Consent at the bedside: a care conversation',
    minutes: 12,
    goals: [
      'Name the parts of informed consent and what capacity means',
      'Explain why a competent adult may refuse a treatment',
      'Write a short SBAR handoff for a care team',
    ],
    steps: [
      {
        say: 'Medicine is where ethics is practiced daily. Today you see the case as a nurse sees it, and learn the standard way care teams write it down.',
        board: {
          title: 'Lesson 10: Consent at the Bedside',
          lines: ['Informed consent', 'Capacity and refusal', 'The SBAR handoff'],
        },
      },
      { say: 'The case. Mrs. Alvarez, 78, needs surgery for a blocked leg artery. She says no. Her daughter says, “Please just make her.” You are her nurse.' },
      {
        say: 'Medical ethics rests on the four principles from Unit 1. The one at stake here is respect for autonomy, put to work as informed consent.',
        board: {
          title: 'Informed consent has four parts',
          lines: ['Capacity: can she understand and decide?', 'Disclosure: she is told the facts and risks', 'Understanding: she can say it back', 'Voluntariness: no pressure or coercion'],
        },
      },
      { say: 'Capacity is about a decision, not a person. An adult is presumed to have it unless there is real evidence she cannot understand, weigh and choose.' },
      { say: 'Disagreeing with the doctor is not evidence of lacking capacity. A choice that seems unwise to you is still hers if she understands what it means.' },
      {
        check: {
          ask: 'Mrs. Alvarez refuses surgery, and her doctor thinks that is a mistake. What does this show about her capacity?',
          replies: [
            'She lacks capacity, because the choice seems unwise',
            'Nothing by itself, since capacity depends on understanding, not agreement',
            'She has capacity only if she agrees',
            'Her daughter should decide',
          ],
          right: 1,
          why: 'Capacity means she can understand the facts, weigh them and communicate a choice. Refusing advice does not remove it.',
        },
      },
      { say: 'A nurse is not a judge. Her job is to notice, to listen and to pass what she hears to the doctor in a clear way. That is what the lab shows.' },
      {
        lab: {
          title: 'The round table: a capacity check',
          at: 1,
          intro: 'Come to the round table. Jun will play Mrs. Alvarez in a simple role-play so you can see what a care team listens for.',
          steps: [
            {
              do: 'Ask her to explain the surgery',
              see: 'She says: “They want to open the blocked artery in my leg. Without it I could lose the leg, but surgery at my age has risks too.”',
            },
            {
              do: 'Ask why she says no',
              see: 'She says: “My husband had this surgery and never woke up properly. I would rather keep my leg as long as I can, and take the risk.”',
            },
            {
              do: 'Decide what you have heard',
              ask: 'What does her explanation show?',
              replies: ['She cannot understand', 'She understands and has reasons of her own', 'She is being forced'],
              right: 1,
              why: 'She states the facts and the risks, and gives a reason from her own values. That is understanding and a voluntary choice, so her refusal stands.',
            },
          ],
          record: 'In your own words: what would make you doubt capacity, and what would not?',
          after: 'A team does not give up. It can keep talking, offer options and bring in help, but the decision belongs to her.',
        },
      },
      { say: 'What if she lacked capacity? Then the team looks for an advance directive she wrote earlier, or a legal surrogate such as a health care proxy.' },
      {
        say: 'Two more tools. Most hospitals offer an ethics consultation to help when team and family disagree. And confidentiality limits who is told what.',
        board: {
          title: 'Tools the care team uses',
          lines: ['Consent form: records the talk, never replaces it', 'Advance directive and health care proxy', 'Ethics consultation, when people disagree', 'Confidentiality: share only what the team needs'],
        },
      },
      { say: 'In the U.S., a law called HIPAA protects health information. The daughter may be told what the patient allows. A nurse does not decide that alone.' },
      {
        check: {
          ask: 'A signed consent form is in the chart. Mrs. Alvarez later says she does not understand the risks. What now?',
          replies: [
            'The form settles it, so proceed',
            'Pause, tell the doctor, and make sure she is properly informed',
            'Ask her daughter to sign instead',
            'Remove the form from the chart',
          ],
          right: 1,
          why: 'A form records consent but does not create it. If understanding is missing, the consent is not informed, and the team must stop and fix that.',
        },
      },
      { say: 'Good handoffs are an ethical tool too. A patient’s wishes that never reach the next shift are wishes that will not be honored.' },
      { say: 'Now the writing. Care teams hand over patients with a short script called SBAR: Situation, Background, Assessment, Recommendation.' },
      {
        say: 'It keeps a handoff short and clear, and it works in any busy job. Here is how it sounds for this case.',
        board: {
          title: 'SBAR for Mrs. Alvarez',
          lines: ['S: She has declined recommended leg surgery', 'B: 78, blocked artery, told risks, husband’s history', 'A: She understands and gives clear reasons', 'R: Please discuss options with her; offer ethics consult'],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why may a competent adult refuse treatment that her doctors recommend?',
          look: ['autonomy', 'capacity', 'understands', 'her own'],
          model: 'An adult with capacity has the right to decide what is done to her body. If she understands the facts and risks and chooses freely, her choice stands, even if the team disagrees, because respecting autonomy is part of caring for her.',
        },
      },
      {
        code: {
          title: 'Write the SBAR handoff',
          kind: 'write',
          prompt: 'Write a four-line SBAR handoff about Mrs. Alvarez for the next nurse. Start each line with Situation, Background, Assessment or Recommendation.',
          starter: 'Patient refused.',
          tests: [
            { name: 'Fifty to one hundred twenty words', words: [50, 120] },
            { name: 'Has a Situation line', uses: 'Situation' },
            { name: 'Has a Background line', uses: 'Background' },
            { name: 'Has an Assessment line', uses: 'Assessment' },
            { name: 'Has a Recommendation line', uses: 'Recommendation' },
          ],
          hints: [
            'Situation says what is happening now in one sentence.',
            'Background gives the facts, Assessment says what you think, and Recommendation says what you ask the next nurse to do.',
          ],
          solution: 'Situation: Mrs. Alvarez, 78, has declined the recommended leg artery surgery.\nBackground: She was told the benefits and risks, can explain them back, and says her husband did badly after the same operation.\nAssessment: She understands and chooses freely, so she appears to have capacity; the doctor makes the formal call.\nRecommendation: Please keep offering other options, tell the doctor, and request an ethics consult if her daughter and the team still disagree.',
          review: 'Check that each of the four parts is present and does its own job: situation now, background facts, honest assessment, and a clear request.',
          after: 'Clear, short and complete. That is a handoff the next shift can act on.',
        },
      },
    ],
    recap: [
      'Informed consent needs capacity, disclosure, understanding and voluntariness.',
      'A competent adult may refuse treatment. Disagreeing with advice is not lacking capacity.',
      'A consent form records a conversation. It does not replace it.',
      'Use SBAR for handoffs, and remember tools such as advance directives, health care proxies and ethics consultation.',
    ],
    words: [
      { term: 'informed consent', means: 'a patient’s free, informed agreement to a treatment after understanding it' },
      { term: 'capacity', means: 'the ability to understand, weigh and communicate a particular decision' },
      { term: 'advance directive', means: 'a written statement of a person’s wishes for care if they cannot speak for themselves' },
      { term: 'surrogate', means: 'a person who decides for a patient who lacks capacity' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation: a short script for handoffs' },
    ],
    homework: {
      deed: 'Write down your own care wishes and talk them over with one person',
      how: '1. Visit caringinfo.org and read about advance directives. 2. On paper write what matters most to you if you were seriously ill: three lines. 3. Name one person you would trust to speak for you. 4. Tell that person what you wrote. Keep the page. This is a conversation, not a legal form.',
      link: 'https://www.caringinfo.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phil102-11',
    title: 'Auditing a hiring screen: bias, privacy and code',
    minutes: 13,
    goals: [
      'Compare selection rates between groups using the four-fifths rule of thumb',
      'Say how bias gets into software and what a team can do about it',
      'Write a short memo to a product lead with a finding and a recommendation',
    ],
    steps: [
      {
        say: 'Technology is where ethics reaches millions of people at once. Today you act as the person asked to check whether a tool treats people fairly.',
        board: {
          title: 'Lesson 11: Auditing a Hiring Screen',
          lines: ['The case: a résumé ranker', 'Selection rates and the 4/5 rule', 'Privacy and the memo'],
        },
      },
      { say: 'The case. A company ships a tool that ranks résumés and passes the top group to a human recruiter. Your team lead asks: “Is it fair? Check.”' },
      {
        say: 'Start with the data, not a theory. Count how many people from each group the tool passed on to the recruiter, out of how many applied.',
        board: {
          title: 'Selection rate',
          lines: ['Selection rate = passed ÷ applied', 'Work it out for each group', 'Compare the lowest to the highest', 'Divide: lowest rate ÷ highest rate'],
        },
      },
      { say: 'In the U.S., federal employment guidelines give a rule of thumb: if a group’s rate is under four-fifths of the highest group’s, look closer.' },
      {
        solve: {
          title: 'Selection rates',
          prompt: 'The tool passed 60 of 100 applicants from Group A, and 36 of 100 from Group B. What is Group B’s rate divided by Group A’s rate?',
          answer: 0.6,
          hints: [
            'Rates first: Group A is 60 ÷ 100, Group B is 36 ÷ 100.',
            'A is 0.60 and B is 0.36.',
            'Divide B by A: 0.36 ÷ 0.60.',
          ],
          solution: 'Group A: 60 ÷ 100 = 0.60. Group B: 36 ÷ 100 = 0.36. Ratio = 0.36 ÷ 0.60 = 0.6. That is under 0.8, so the four-fifths rule of thumb flags it.',
          after: 'A ratio of 0.6 is below 0.8. That does not prove discrimination, but it says a closer look is needed.',
        },
      },
      { say: 'Notice the order. You counted first and judged after. A fairness question starts with numbers, not with a feeling about the product.' },
      { say: 'The rule of thumb is a flag, not a verdict. Small numbers, job requirements and other factors matter. Lawyers and statisticians decide what it proves.' },
      {
        solve: {
          title: 'A closer case',
          prompt: 'The tool passed 50 of 80 applicants from Group A, and 30 of 60 from Group B. What is Group B’s rate divided by Group A’s rate?',
          answer: 0.8,
          hints: [
            'Group A is 50 ÷ 80, Group B is 30 ÷ 60.',
            'A is 0.625 and B is 0.5.',
            '0.5 ÷ 0.625.',
          ],
          solution: 'Group A: 50 ÷ 80 = 0.625. Group B: 30 ÷ 60 = 0.5. Ratio = 0.5 ÷ 0.625 = 0.8. Exactly at the line, so it is not flagged, but it is worth watching.',
          after: 'Right at 0.8. A good analyst reports the number and says how close it is, not just “passed.”',
        },
      },
      {
        say: 'How does bias get into software? Mostly through data and proxies. A model trained on past hiring learns the past’s habits, fair or not.',
        board: {
          title: 'How bias gets in',
          lines: ['Training data reflects past decisions', 'Proxies: a zip code can stand in for race', 'Missing data: some groups are underrepresented', 'Nobody checks the results by group'],
        },
      },
      {
        check: {
          ask: 'A hiring tool never sees race but uses zip code, and it passes fewer applicants from one neighborhood. What is the likely problem?',
          replies: [
            'There is no problem, because race was not used',
            'Zip code is acting as a proxy for a protected trait',
            'The applicants are lazy',
            'The tool is too fast',
          ],
          right: 1,
          why: 'Leaving out a trait does not stop a model from learning it through proxies. Checking outcomes by group is how you catch this.',
        },
      },
      { say: 'Ask also who is not in the data. A tool tested only on people who looked like past hires may fail the people who did not.' },
      { say: 'What can a team do? Test outcomes by group, remove proxies, keep a human in the loop, and be able to explain why a person was ranked low.' },
      {
        say: 'Privacy is the second half of this case. Data about people comes with duties: collect little, use it for the stated purpose, keep it safe.',
        board: {
          title: 'Privacy practices',
          lines: ['Data minimization: collect only what you need', 'Purpose: use it only for the stated reason', 'Consent: people know and can say no', 'Security: protect it, delete it when done'],
        },
      },
      { say: 'A human recruiter in the loop is useful only if she can say no. If she always follows the ranking, the software is the real decision-maker.' },
      { say: 'The ACM, a large computing society, publishes a Code of Ethics. It says to avoid harm, be honest and respect privacy. Real engineers cite it.' },
      {
        check: {
          ask: 'A product manager wants to keep applicants’ social media handles “in case they are useful later.” Which privacy practice does this break?',
          replies: [
            'Security',
            'Consent',
            'Data minimization and stated purpose',
            'Speed',
          ],
          right: 2,
          why: 'Collecting data with no stated use breaks both minimization and purpose limits. Keep only what the hiring decision needs.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In two lines, say how you would explain the four-fifths rule to a coworker who has never heard of it.',
          example: 'Compare each group’s pass rate to the best group’s. If one is under 80% of it, look closer, because it may signal bias.',
        },
      },
      {
        code: {
          title: 'Write the memo',
          kind: 'write',
          prompt: 'Write a short memo to your product lead. Give the finding (Group B passed at 0.6 of Group A’s rate), explain why it matters, and recommend what to do.',
          starter: 'The tool has a problem.',
          tests: [
            { name: 'Sixty to one hundred thirty words', words: [60, 130] },
            { name: 'States the number', uses: '0\\.6|60%|three[- ]fifths' },
            { name: 'Mentions four-fifths or 0.8', uses: 'four-fifths|4/5|0\\.8|80%' },
            { name: 'Gives a recommendation', uses: 'recommend|should|next step|propose' },
            { name: 'Admits what it does not prove', uses: 'not prove|does not prove|doesn’t prove|further|closer look|investigate' },
          ],
          hints: [
            'Lead with the finding and the number, then the rule of thumb it was compared with.',
            'Say what the number does not prove, then recommend a next step such as checking for proxies and keeping a human review.',
          ],
          solution: 'Finding: Group B’s pass rate (36%) is 0.6 of Group A’s (60%), below the four-fifths guideline of 0.8. This does not prove the tool discriminates, because other factors may explain it, but it calls for a closer look. I recommend we check whether zip code or school name is acting as a proxy, review the training data, and keep a recruiter reviewing every rejection until we understand it. I can bring a short plan on Friday.',
          review: 'Check for a clear finding with its number, honesty about what the number does not prove, and a concrete next step. It should be readable by someone who did not do the math.',
          after: 'That memo is what a decision-maker needs: the number, its limit, and a next step.',
        },
      },
    ],
    recap: [
      'Selection rate is the number passed divided by the number who applied, worked out for each group.',
      'The four-fifths rule of thumb flags a group whose rate is under 80% of the highest group’s. It is a flag, not a verdict.',
      'Bias enters through training data and proxies such as zip code, so check outcomes by group.',
      'Collect little data, use it for its stated purpose, and write findings with the number, its limits and a next step.',
    ],
    words: [
      { term: 'selection rate', means: 'the share of a group’s applicants who are passed on or hired' },
      { term: 'four-fifths rule', means: 'a U.S. rule of thumb flagging a rate under 80% of the highest group’s' },
      { term: 'proxy', means: 'a data point, such as zip code, that stands in for a protected trait' },
      { term: 'data minimization', means: 'collecting only the data you actually need' },
      { term: 'human in the loop', means: 'a person reviews or can override the software’s decision' },
    ],
    homework: {
      deed: 'Audit what your own phone’s apps can see, and remove three you do not need',
      how: '1. Open your phone’s settings and find the privacy or permissions page. 2. List every app that can use your location, microphone or contacts. 3. For each, write whether it truly needs that. 4. Switch off or remove at least three. 5. Save your list with a one-line reason each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phil102-12',
    title: 'Gifts, vendors and conflicts of interest',
    minutes: 12,
    goals: [
      'Tell a conflict of interest from an actual wrong',
      'Follow disclose, step back and document in a purchasing case',
      'Score bids fairly with weights chosen before you see them',
    ],
    steps: [
      {
        say: 'Many jobs touch money and choices that can favor someone. Today’s case is a purchasing desk, where the question is also “does it look fair?”',
        board: {
          title: 'Lesson 12: Conflicts of Interest',
          lines: ['Gifts and vendors', 'Disclose, step back, document', 'Scoring bids fairly'],
        },
      },
      { say: 'The case. You work purchasing at a school district. A vendor bidding for a laptop contract offers you dinner and tickets. Your cousin owns a rival.' },
      {
        say: 'A conflict of interest is a situation where a personal interest could pull on your professional judgment. It is a risk, whether or not you give in.',
        board: {
          title: 'Conflict of interest',
          lines: ['A personal interest meets a professional duty', 'It can exist without any wrongdoing', 'Appearances matter: trust is the asset', 'The usual fix: disclose and step back'],
        },
      },
      { say: 'That last part matters. Even if you would judge the bids fairly, the public cannot see inside your head. Fairness has to be visible.' },
      {
        check: {
          ask: 'You are sure a vendor’s dinner would not change your vote. Is it still a conflict?',
          replies: [
            'No, because you would be fair',
            'Yes, because a gift could reasonably look like it influences you',
            'Only if you attend',
            'Only if it is expensive',
          ],
          right: 1,
          why: 'A conflict is about the situation, not your sincerity. Others cannot verify your thoughts, so trust depends on avoiding the appearance as well as the fact.',
        },
      },
      { say: 'Most employers have a gift policy: a dollar limit or a flat “no vendor gifts.” Public employees, such as school staff, usually face stricter rules.' },
      { say: 'Check your own rules. They differ by employer, by state and by whether the money is public. Never guess; read the policy or ask the ethics office.' },
      {
        say: 'Now the cousin. Family ties are the classic conflict. Here are the three habits that handle it.',
        board: {
          title: 'Three habits',
          lines: ['1. Disclose: tell your supervisor in writing, early', '2. Step back: recuse yourself from the decision', '3. Document: keep the disclosure and the reply', 'Do it before the bids are opened'],
        },
      },
      { say: 'Disclose early. A conflict you mention at the start is a footnote. The same conflict found later, after a contract is signed, looks like a cover-up.' },
      {
        check: {
          ask: 'You learn your cousin’s firm is bidding. What is the best step?',
          replies: [
            'Say nothing, since you are fair',
            'Quietly score her bid lower to look neutral',
            'Disclose in writing and ask to step out of the decision',
            'Tell your cousin the other bids',
          ],
          right: 2,
          why: 'Disclosure and recusal let others decide with full information. Scoring her lower is also biased, and sharing other bids is a worse wrong.',
        },
      },
      { say: 'The district then needs a fair way to score. A common tool is a weighted scoring sheet. The key rule is to choose the weights before opening any bid.' },
      {
        say: 'Each criterion gets a weight that adds to 100%. Each bid is scored on each criterion, then multiplied by its weight and added up.',
        board: {
          title: 'A weighted scoring sheet',
          lines: ['Price 50% · Quality 30% · Delivery 20%', 'Score each bid out of 100 on each', 'Weighted score = sum of weight × score', 'Weights fixed before the bids are read'],
        },
      },
      {
        solve: {
          title: 'Score a bid',
          prompt: 'Bid A scores 80 on price, 70 on quality and 90 on delivery. With weights of 50%, 30% and 20%, what is Bid A’s weighted score?',
          answer: 79,
          hints: [
            'Multiply each score by its weight, as a decimal: 0.5, 0.3, 0.2.',
            '0.5 × 80 = 40, and 0.3 × 70 = 21.',
            '0.2 × 90 = 18. Now add 40 + 21 + 18.',
          ],
          solution: 'Price: 0.5 × 80 = 40. Quality: 0.3 × 70 = 21. Delivery: 0.2 × 90 = 18. Total = 40 + 21 + 18 = 79.',
          after: 'A sheet like this is something everyone can check. It also makes it harder to favor a friend, because the weights were set first.',
        },
      },
      { say: 'Keep the sheet and the notes. If a losing bidder asks why, a written, weighted score is a fair answer you can show.' },
      { say: 'Why set weights first? If you see the bids and then choose weights, you can tune the rules until your favorite wins, even without meaning to.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is a conflict of interest, and what are the three habits that handle one?',
          look: ['personal interest', 'disclose', 'step back', 'document'],
          model: 'A conflict of interest is when a personal interest could pull on professional judgment, even if you never act on it. The habits are to disclose it early and in writing, step back from the decision, and keep a record.',
        },
      },
      {
        code: {
          title: 'Write the disclosure',
          kind: 'write',
          prompt: 'Write a short email to your supervisor disclosing that your cousin owns one of the bidders. Ask to step back from scoring.',
          starter: 'My cousin is bidding.',
          tests: [
            { name: 'Forty to ninety words', words: [40, 90] },
            { name: 'Names the relationship', uses: 'cousin' },
            { name: 'Asks to step back', uses: 'step (out|back|aside)|recuse|not score|not take part|remove me' },
            { name: 'Mentions the bid or contract', uses: 'bid|contract|laptop' },
            { name: 'States it before bids are opened', uses: 'before|ahead|early|right away|now' },
          ],
          hints: [
            'Say the fact first: your cousin owns a firm that is bidding on the laptop contract.',
            'Then ask to step out of the scoring, and say you are telling them now so it can be handled early.',
          ],
          solution: 'Hi Ms. Reyes, I want to flag a possible conflict before we open the bids. My cousin owns Brightline Tech, which has submitted a bid on the laptop contract. I don’t expect it to change my judgment, but I would like to step back from scoring so the process is clean. I’m happy to help with logistics instead. Please let me know how you want to handle it. Thank you.',
          review: 'Look for a plain statement of the relationship, a request to step back, and timing that shows it was raised early. No defensiveness and no long explanation.',
          after: 'Short, early and clear. That is how a conflict becomes a non-event.',
        },
      },
    ],
    recap: [
      'A conflict of interest is a situation where personal interest could pull on professional judgment. It exists with or without wrongdoing.',
      'Appearances matter because others cannot see inside you. Fairness has to be visible.',
      'Disclose early in writing, step back from the decision, and keep a record.',
      'Score bids with weights set before you see them. Check your own gift policy, since public employees usually face stricter rules.',
    ],
    words: [
      { term: 'conflict of interest', means: 'a situation where a personal interest could pull on professional judgment' },
      { term: 'recuse', means: 'to step back from a decision because of a conflict' },
      { term: 'disclosure', means: 'telling the right person about a conflict, in writing, early' },
      { term: 'weighted score', means: 'a total in which each criterion counts by an agreed percentage' },
      { term: 'gift policy', means: 'an employer’s rule on what gifts staff may accept' },
    ],
    homework: {
      deed: 'Write a disclosure for a real or practice conflict and save the policy',
      how: '1. Find a real gift or conflict policy: your school’s, a club’s or a public employer’s. 2. Note its dollar limit and its steps. 3. Think of a real conflict you have had (a friend in a group project, a relative’s business) or invent a practice one. 4. Write a five-line disclosure to the right person. Save both.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phil102-13',
    title: 'Project: plan your ethics casebook',
    minutes: 12,
    goals: [
      'Choose three real dilemmas that are hard, safe to write about and varied',
      'Set up the one-page template you will use for every case',
      'Plan your four sittings so the project gets finished',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one thing and keep it: a personal ethics casebook. Today you plan it.',
        board: {
          title: 'Lesson 13: Plan Your Casebook',
          lines: ['What the casebook is', 'Choosing three real cases', 'The template and the schedule'],
        },
      },
      { say: 'The casebook is three real dilemmas, each analyzed with the tools of this class, and then a one-page personal code that comes out of them.' },
      {
        say: 'Why this project? Employers ask how you handle hard calls. A casebook is practice, with writing you can show. And it is useful to you.',
        board: {
          title: 'The casebook',
          lines: ['Three real cases, one page each', 'Facts, options, three lenses, a decision', 'A one-page personal code at the end', 'Four sittings: plan, do, check, finish'],
        },
      },
      { say: 'Lesson 13 plans it. In 14 you write the cases. In 15 you test and improve them. In 16 you finish it and learn to show it.' },
      {
        say: 'Choose cases with care. A good case is real, hard, safe to write about, and different from the others.',
        board: {
          title: 'Choosing a case',
          lines: ['Real: it happened to you or near you', 'Hard: a good person could choose either way', 'Safe: your writing cannot hurt anyone', 'Mixed: personal, school or work, technology'],
        },
      },
      { say: 'You do not need a dramatic story. Everyday dilemmas about money, honesty, time and loyalty make the best material.' },
      { say: 'Hard means you felt pulled both ways. If the answer was obvious, you will learn nothing, so pick a time you were genuinely torn.' },
      {
        check: {
          ask: 'Which is the best choice for a casebook case?',
          replies: [
            'A time a stranger was clearly rude to you',
            'A time you were torn between being loyal to a friend and being fair to others',
            'A time you simply forgot a deadline',
            'A famous case from the news that you only half remember',
          ],
          right: 1,
          why: 'A real dilemma pulls two good things against each other. The others are either not a dilemma or not yours to analyze honestly.',
        },
      },
      { say: 'Safe matters. Change names. Drop details that could identify a person. Never include confidential information from a workplace or school record.' },
      { say: 'Describe the situation, not the people. “A teammate” and “my manager” are enough. You are studying the choice, not judging anyone.' },
      {
        check: {
          ask: 'Which detail should you remove from a casebook page?',
          replies: [
            'Your manager’s full name and your company’s private sales figures',
            'The fact that the choice was hard',
            'The city’s name in general terms',
            'What options you had',
          ],
          right: 0,
          why: 'Names and confidential figures can hurt people and break your duty to your employer. The choice itself and its options are what you are studying.',
        },
      },
      { say: 'Mix the three. One personal choice, one from school or work, and one about technology or media: a phone, a feed, an AI tool.' },
      {
        say: 'Now the template. Each case uses the same page, so you can compare them. About 250 words is plenty, because short forces you to choose.',
        board: {
          title: 'The one-page template',
          lines: ['Title and a one-line summary', 'Facts, and what I assumed', 'Three or more options', 'Consequences, duties, character', 'My decision, and what would change my mind'],
        },
      },
      { say: 'Finally, a schedule. Projects fail from vague plans. Give each sitting a job, and put the sittings on your calendar now.' },
      {
        solve: {
          title: 'Budget your sittings',
          prompt: 'You have four sittings of 45 minutes. Planning takes 30 minutes in total and the final polish takes 30 minutes. The rest is split equally among three case analyses. How many minutes is each?',
          answer: 40,
          unit: 'minutes',
          hints: [
            'First find the total time: 4 × 45.',
            'Total is 180. Subtract planning and polish: 180 − 30 − 30.',
            'Divide what is left by 3.',
          ],
          solution: 'Total: 4 × 45 = 180 minutes. Minus 30 for planning and 30 for polish leaves 120. Divide by 3 cases: 40 minutes each.',
          after: 'Forty minutes a case is realistic. A plan with real numbers is one you can keep.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three candidate cases, one line each, and why each is hard.',
          example: 'A friend’s unpaid loan: I wanted to help but felt used. A classmate sharing answers: loyalty against fairness. An AI essay tool: the rules were unclear.',
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan: three cases, labeled Case 1, Case 2 and Case 3, with a line each on what the case is and why it is hard.',
          starter: 'Case 1: money.',
          tests: [
            { name: 'Fifty to one hundred fifty words', words: [50, 150] },
            { name: 'Has Case 1', uses: 'Case 1' },
            { name: 'Has Case 2', uses: 'Case 2' },
            { name: 'Has Case 3', uses: 'Case 3' },
            { name: 'Says why each is hard', count: 'hard|torn|difficult|both ways|pulled', min: 3 },
          ],
          hints: [
            'Label each case, then write what it is in a few words.',
            'End each line with why it is hard: where you felt torn.',
          ],
          solution: 'Case 1 (personal): lending money to a friend who has not repaid before. It is hard because I want to help and I also feel used.\nCase 2 (school): whether to report a classmate who shared answers on a take-home quiz. I was torn between loyalty and fairness to everyone else.\nCase 3 (technology): using an AI tool to write part of a scholarship essay. It is hard because the rules were unclear and both ways seemed defensible.',
          review: 'Look for three different kinds of case, each real and each with the pull of two goods named. No names or private details.',
          after: 'That is a plan. Three cases, three kinds, each one genuinely hard.',
        },
      },
    ],
    recap: [
      'The project is a personal casebook: three real dilemmas analyzed with this class’s tools, plus a one-page personal code.',
      'Choose cases that are real, hard, safe to write about and different from one another.',
      'Describe the situation, not the people: change names and leave out confidential details.',
      'Use one template for every case and give each sitting a job on the calendar.',
    ],
    words: [
      { term: 'casebook', means: 'a collection of cases written up and analyzed for study' },
      { term: 'dilemma', means: 'a choice where good reasons pull in different directions' },
      { term: 'anonymize', means: 'to remove names and details that could identify a person' },
      { term: 'template', means: 'a fixed layout you reuse so each piece has the same parts' },
    ],
    homework: {
      deed: 'Choose your three cases and save a one-page plan with a schedule',
      how: '1. Open a document or notebook and title it “My Ethics Casebook.” 2. Write three real dilemmas, one line each, and why each was hard. 3. Strip out names and private details. 4. Copy in the five-part template headings. 5. Put your next three sittings on your calendar. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phil102-14',
    title: 'Project: write each case with three lenses',
    minutes: 13,
    goals: [
      'Write facts and options without slipping into judgment',
      'Give each lens a fair, short reading in plain language',
      'State a decision and say what would change your mind',
    ],
    steps: [
      {
        say: 'Today you do the real work: writing the cases. Each page follows the template, and each lens gets a fair turn.',
        board: {
          title: 'Lesson 14: Write Each Case',
          lines: ['Facts and options, plainly', 'Three lenses, two or three sentences each', 'A decision and its limit'],
        },
      },
      { say: 'We use a sample case so you see the shape. A friend asks to copy your homework because she was up all night caring for her little brother.' },
      {
        say: 'Start with facts, in short plain sentences. Leave out adjectives that judge. “She asked to copy” is a fact. “She tried to cheat” is a verdict.',
        board: {
          title: 'Facts, then options',
          lines: ['Fact: she asked to copy my homework', 'Fact: she was up late caring for her brother', 'Assumption: she would not usually ask', 'Options: refuse · let her copy · offer help'],
        },
      },
      { say: 'Options come next. Aim for three or more. Refuse, allow, and a middle path such as offering help usually cover a case like this.' },
      { say: 'Mark the assumptions. Writing “I assume she would not usually ask” keeps you honest, and tells a reader which part to question.' },
      {
        check: {
          ask: 'Which sentence belongs in the facts section?',
          replies: [
            'She was lazy',
            'She asked to copy my homework, and said she was up late',
            'She is a bad friend',
            'She will not learn anything',
          ],
          right: 1,
          why: 'It reports what was said and done. The rest are judgments or predictions and belong, labeled as such, later or not at all.',
        },
      },
      {
        say: 'Now the lenses, two or three sentences each. Consequences: who gains and loses? Duties: what is owed to whom? Character: what would a good person do?',
        board: {
          title: 'The three readings',
          lines: ['Consequences: helps her tonight, harms learning and fairness', 'Duty: honesty rules and fairness to the class', 'Character: loyal and honest, brave enough to say no kindly'],
        },
      },
      { say: 'Give every lens its best case, even the one you do not favor. A reader can tell at once when you wrote one lens carefully and the others as a joke.' },
      { say: 'Use plain words. “Duty” can be “what I owe,” and “virtue” can be “what kind of person I want to be.” Jargon hides thin thinking.' },
      {
        lab: {
          title: 'The round table: name the lens',
          at: 1,
          intro: 'Come to the round table. Jun has put sentences from casebooks on cards. Say which lens each one uses.',
          steps: [
            {
              do: 'Read card 1',
              ask: '“Copying would help her tonight but harm her learning and the class’s fairness.” Which lens?',
              replies: ['Consequences', 'Duty', 'Character'],
              right: 0,
              why: 'It weighs results for the people affected. That is the consequences lens.',
            },
            {
              do: 'Read card 2',
              ask: '“I promised to be honest in this course, and honesty does not bend for a good reason.” Which lens?',
              replies: ['Character', 'Consequences', 'Duty'],
              right: 2,
              why: 'It rests on a promise and a rule that holds whatever the results. That is the duty lens.',
            },
            {
              do: 'Read card 3',
              ask: '“A loyal and honest friend would find a way to help without cheating.” Which lens?',
              replies: ['Duty', 'Character', 'Consequences'],
              right: 1,
              why: 'It asks what a person of good character would do. That is the virtue lens.',
            },
          ],
          record: 'In your own words: which lens came to you most easily, and which was hardest to write fairly?',
          after: 'Knowing which is easiest for you tells you which one to work hardest on.',
        },
      },
      { say: 'Notice what the lenses did here. Consequences lean toward refusing, duty more strongly, and character points to a third option: help without cheating.' },
      {
        say: 'After the lenses, decide. A decision names what you would do, gives your main reason, and says what would change your mind.',
        board: {
          title: 'The decision',
          lines: ['I would: refuse, and offer to explain the problems', 'Main reason: it is honest and still kind', 'I would change my mind if: the stakes were far higher', 'Cost I accept: she may be annoyed with me'],
        },
      },
      { say: 'Say a cost you accept. Every decision has one. If you cannot name a cost, you probably have not looked at the case hard enough.' },
      {
        check: {
          ask: 'Which closing line is the strongest decision statement?',
          replies: [
            'I decided it was complicated.',
            'It depends.',
            'I would refuse and offer help, as it is honest and kind, though she may be annoyed.',
            'Everyone should decide for themselves.',
          ],
          right: 2,
          why: 'It names an action, a main reason and a cost. The others avoid deciding, which is the one thing the page is for.',
        },
      },
      { say: 'Keep each page to one screen. If it runs long, cut the weakest sentence in each section. Short pages get read and revised.' },
      { say: 'Beware of hindsight. Write what you knew at the time, not what you know now. Otherwise your past self always looks foolish or always looks wise.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you keep the facts section honest, and what must a decision statement contain?',
          look: ['facts', 'assumption', 'reason', 'cost'],
          model: 'Keep facts to what happened and was said, and label guesses as assumptions. A decision says what you would do, the main reason, what would change your mind, and a cost you accept.',
        },
      },
      {
        code: {
          title: 'Write the three lenses',
          kind: 'write',
          prompt: 'In 90 to 180 words, analyze the homework case with all three lenses, then give a decision starting with “I would”.',
          starter: 'She should not copy.',
          tests: [
            { name: 'Ninety to one hundred eighty words', words: [90, 180] },
            { name: 'Uses the consequences lens', uses: 'consequence|result|outcome|harm|benefit' },
            { name: 'Uses the duty lens', uses: 'duty|rule|promise|fair|owe' },
            { name: 'Uses the character lens', uses: 'virtue|character|honest|loyal|courage|kind' },
            { name: 'States a decision', uses: 'I would' },
          ],
          hints: [
            'Give two or three sentences to each lens: results, then duties, then character.',
            'Finish with a line beginning “I would” that names your action and your main reason.',
          ],
          solution: 'The consequences of copying are mixed. It would help her tonight, but she would learn less, and the rest of the class would be graded unfairly against her. On duty, I promised to do my own honest work, and I owe fairness to everyone in the course, so passing my answers along breaks both. On character, a loyal and honest friend would look for a way to help that is not cheating, and would have the courage to say no kindly. I would refuse to let her copy but offer to go over the problems with her tonight, mainly because that is honest and still kind.',
          review: 'Look for each lens read fairly, in plain words, and a decision that follows from them and names its reason.',
          after: 'That is one casebook page’s core. Now do it three times, on your own cases.',
        },
      },
    ],
    recap: [
      'Write facts in plain sentences with no judging words, and label every assumption.',
      'Give each lens two or three sentences and its best case, including the one you do not favor.',
      'A decision says what you would do, the main reason, what would change your mind, and a cost you accept.',
      'Write what you knew at the time, not what you know now.',
    ],
    words: [
      { term: 'hindsight bias', means: 'the habit of thinking a past outcome was more obvious than it was' },
      { term: 'verdict', means: 'a judgment stated as if it were a fact' },
      { term: 'best case', means: 'the strongest fair statement of what a view or lens says' },
      { term: 'cost accepted', means: 'the downside of your decision that you admit and take on' },
    ],
    homework: {
      deed: 'Write your three case pages with facts, options, three lenses and a decision',
      how: '1. Open your casebook page. 2. For each case write about 250 words in the five-part template. 3. Keep facts plain and mark assumptions. 4. Give each lens two or three fair sentences. 5. End each with “I would…”, a main reason, and one cost. Save all three, even if rough. Aim for about 40 minutes a case, as in your plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phil102-15',
    title: 'Project: test and improve your cases',
    minutes: 12,
    goals: [
      'Check a draft against a short quality checklist',
      'Use a real reader’s objection to improve your reasoning',
      'Revise for fairness, honesty and clarity',
    ],
    steps: [
      {
        say: 'A first draft is a guess. Today you test your three cases the way a careful writer and a fair critic would, and then you fix them.',
        board: {
          title: 'Lesson 15: Test and Improve',
          lines: ['A checklist for each page', 'A reader who pushes back', 'Revising your reasoning'],
        },
      },
      { say: 'Start with a checklist you can run yourself in a few minutes. Read each page against these questions and mark any you cannot answer yes.' },
      {
        say: 'Here are the checks. They are about reasoning and honesty, not style. Style comes last.',
        board: {
          title: 'The checklist',
          lines: ['Facts kept apart from guesses?', 'Three or more real options?', 'Each lens given its best case?', 'A decision, a reason, a cost, a way to change my mind?', 'No names or private details?'],
        },
      },
      { say: 'Next, test the swap. Imagine the same choice done to you, or by someone you dislike. If your verdict would flip, find out why and say so on the page.' },
      {
        check: {
          ask: 'You wrote that skipping a friend’s party was fine, but you would be angry if a friend skipped yours. What does the swap test show?',
          replies: [
            'Nothing, since the cases are different people',
            'That your reasoning may be biased toward yourself, and the page should address it',
            'That you should have gone',
            'That friendship does not matter',
          ],
          right: 1,
          why: 'If the verdict flips when you change places, your reasons may be favoring you. Say so, then either find the real difference or change your view.',
        },
      },
      {
        say: 'Now the strongest test: a real reader. Ask one person, not a close fan, to read one page and tell you the weakest point.',
        board: {
          title: 'Ask a reader well',
          lines: ['Choose someone honest, not just kind', 'Ask: where is my reasoning weakest?', 'Ask: what option did I miss?', 'Listen first. Do not defend.'],
        },
      },
      { say: 'Do not argue back in the moment. Write down what they say. Decide later if they are right. The point that stings often teaches the most.' },
      {
        check: {
          ask: 'A reader says: “You only really used the lens you like.” What is the best revision?',
          replies: [
            'Delete the other lenses',
            'Argue with the reader',
            'Rewrite the other lenses at their best, then see if your decision stands',
            'Add more adjectives',
          ],
          right: 2,
          why: 'The fix is to treat the neglected lenses fairly. Then you may keep your decision with better reasons, or change it.',
        },
      },
      {
        say: 'Changing your mind because of a good objection is not failure. Jun’s first rule applies: it is the whole point of the exercise.',
        board: {
          title: 'Revise or hold?',
          lines: ['Change: the objection shows a real fault', 'Hold: the objection misreads the case', 'Either way: answer it on the page'],
        },
      },
      { say: 'Read each page aloud. Where you stumble, a reader will too. Fix reasoning first and wording second, and cut any adjective that does no work.' },
      { say: 'Check the pages against each other. If two cases use the same principle in different ways, say why, or you will look as if you choose by mood.' },
      { say: 'Thank the reader, whatever they said. People who tell you the weakest point of your reasoning are doing you a favor, and they will do it again.' },
      { say: 'Keep your first drafts. Seeing how much a page changed is a good way to notice how your thinking has grown over the project.' },
      { say: 'But do not change just to please a reader. Change when the argument is good. Often the page ends the same, but stronger, with the objection answered.' },
      {
        lab: {
          title: 'The demonstration table: repair a weak page',
          at: 0,
          intro: 'Come to the demonstration table. A weak casebook paragraph is pinned up. Find what is wrong, then pick the best repair.',
          steps: [
            {
              do: 'Read the weak paragraph',
              see: 'It says: “My boss is obviously a bully. Reporting him was the only right choice. Duty and consequences both agree, so no need to think about character.”',
            },
            {
              do: 'Find the main fault',
              ask: 'What is the biggest problem in this paragraph?',
              replies: ['It is too short', 'It gives a verdict, not facts, and skips a lens', 'It uses too many options'],
              right: 1,
              why: '“Obviously a bully” is a verdict, and the paragraph waves one lens away. A page needs plain facts and a fair turn for every lens.',
            },
            {
              do: 'Pick the best repair',
              ask: 'Which is the best fix?',
              replies: ['Say the same thing more strongly', 'State what he did and said, then give all three lenses a fair reading', 'Remove the decision'],
              right: 1,
              why: 'Replacing the verdict with observed facts, and giving each lens its turn, makes the page honest and lets a reader trust the decision.',
            },
          ],
          record: 'In your own words: which fault from this paragraph might be in your own draft?',
          after: 'Everyone’s first draft has one of these. Finding yours is the work of this lesson.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the one question you will ask your reader about your weakest page.',
          example: 'Where does my reasoning on the loan case feel weakest, and what option did I miss?',
        },
      },
      {
        code: {
          title: 'Answer an objection',
          kind: 'write',
          prompt: 'A reader says your homework-case decision ignores the friend’s hard night. Write 50 to 110 words revising it: grant what is right in the point, then say how your decision changes or why it stands.',
          starter: 'The reader is wrong.',
          tests: [
            { name: 'Fifty to one hundred ten words', words: [50, 110] },
            { name: 'Grants the point', uses: 'fair point|right that|true that|she had|I agree|good point|I see' },
            { name: 'Offers a help or change', uses: 'help|offer|extension|talk|teacher|change|instead' },
            { name: 'Gives a reason', uses: 'because|so |which is why|reason' },
            { name: 'Does not attack the reader', lacks: 'wrong|stupid|clueless|ridiculous', flags: 'i' },
          ],
          hints: [
            'Start by granting what is true in the objection: the friend did have a hard night.',
            'Then say what you would add, such as asking the teacher for an extension, and why your main decision still stands.',
          ],
          solution: 'That is a fair point: she had a genuinely hard night, and my first draft treated her request as only a rule problem. I would still refuse to let her copy, because it is unfair to the rest of the class and does not help her learn. But I would add more help: offer to go through the problems with her, and suggest she ask the teacher for an extension, because her reason is a good one to give. That keeps my honesty and answers her real need.',
          review: 'Look for a real concession, a decision that either changes or is better defended, and a respectful tone toward the reader.',
          after: 'That is how a page gets better: the objection is heard, and the reasoning is stronger for it.',
        },
      },
    ],
    recap: [
      'Run a short checklist: facts apart from guesses, three real options, each lens at its best, a full decision, no private details.',
      'Use the swap test to catch reasoning that favors you.',
      'Ask a real reader for the weakest point, listen first, and decide later.',
      'Revise when the argument is good, not just to please. A stronger page often keeps the same decision with better reasons.',
    ],
    words: [
      { term: 'checklist', means: 'a short list of questions you run through to catch common faults' },
      { term: 'objection', means: 'a reason against your view, offered by someone else' },
      { term: 'concession', means: 'admitting that part of an opposing point is right' },
      { term: 'revision', means: 'rewriting to improve the reasoning, not just the wording' },
    ],
    homework: {
      deed: 'Check your three pages, get one reader’s objection, and revise',
      how: '1. Run the five-question checklist on each page and mark what fails. 2. Run the swap test on at least one. 3. Ask one honest person to read the page you like least and tell you its weakest point. Write down their words. 4. Revise all three pages. 5. Save a note listing what you changed and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phil102-16',
    title: 'Project: your code, your story, what next',
    minutes: 13,
    goals: [
      'Write a one-page personal code drawn from your three cases',
      'Describe the project on a résumé and in an interview, honestly',
      'Choose what to study next in ethics',
    ],
    steps: [
      {
        say: 'This is the last lesson of the project. You finish the casebook with a personal code, and then learn to show it to someone who matters.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: ['A personal code from your cases', 'Résumé, portfolio and interview', 'What to study next'],
        },
      },
      { say: 'Read your three cases side by side. Where did you decide the same way? Those repeated choices are the beginning of your own code.' },
      {
        say: 'A personal code is a short list of commitments in your own words. It is not a law. It is a promise to yourself, with a reason for each line.',
        board: {
          title: 'A personal code',
          lines: ['Five to seven lines, “I will…”', 'Each line from a pattern in your cases', 'One reason beside each', 'Revisit it every year'],
        },
      },
      { say: 'Revisit your code once a year. Real cases will test it, and a code that never changes was probably never used.' },
      { say: 'Make the lines concrete. “I will be honest” is easy to agree with and hard to use. “I will say a hard thing kindly and early” is something you can do.' },
      {
        check: {
          ask: 'Which is the best line for a personal code?',
          replies: [
            'I will always do the right thing',
            'I will be a good person',
            'I will tell people early if I cannot keep a promise, and offer to make it right',
            'I will never lie, no matter what',
          ],
          right: 2,
          why: 'It names a concrete action you can check. The first two are too vague to guide anything, and “never, no matter what” will break the first time duties clash.',
        },
      },
      {
        say: 'Now how to show it. First, a portfolio. One anonymized case page makes a fine writing sample, and it shows structured thinking.',
        board: {
          title: 'Showing the project',
          lines: ['Portfolio: one anonymized case page', 'Résumé: one honest line', 'Interview: tell one case in 90 seconds', 'Always: no names, no confidential details'],
        },
      },
      { say: 'On a résumé, one honest line is enough: “Wrote a three-case ethics casebook applying utilitarian, duty and virtue frameworks to real dilemmas.”' },
      { say: 'Do not claim more than you did. Do not invent numbers or say you were a consultant. Specific and true beats impressive and vague.' },
      {
        check: {
          ask: 'Which résumé line is honest and specific?',
          replies: [
            'Expert in ethics with years of experience',
            'Wrote a three-case ethics casebook applying three frameworks to real dilemmas',
            'Solved major ethical problems for companies',
            'Taught ethics to others',
          ],
          right: 1,
          why: 'It says exactly what you made and how. The others claim experience or results you do not have, and an interviewer will test them.',
        },
      },
      {
        say: 'Interviewers often ask: “Tell me about a time you faced an ethical dilemma.” Use STAR: Situation, Task, Action, Result. Then add what you learned.',
        board: {
          title: 'STAR, for an ethics question',
          lines: ['Situation: the case in two sentences', 'Task: what you had to decide', 'Action: what you did and why', 'Result and lesson: what happened, what you learned'],
        },
      },
      { say: 'Pick the case you can tell calmly, ninety seconds long. Never blame a past employer or a person by name. Talk about the choice and your reasoning.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your personal code',
          kind: 'write',
          prompt: 'Write five short lines of a personal code, each starting with “I will”, with a few words of reason after each.',
          starter: 'I will be good.',
          tests: [
            { name: 'Forty to one hundred twenty words', words: [40, 120] },
            { name: 'Five commitments', count: 'I will', min: 5 },
            { name: 'Gives reasons', count: 'because|so that|since', min: 3 },
            { name: 'Avoids “always” and “never”', lacks: '\\balways\\b|\\bnever\\b', flags: 'i' },
          ],
          hints: [
            'Each line is an action you can check: “I will say hard things early”.',
            'Add because or so that, and a short reason, to at least three lines.',
          ],
          solution: 'I will tell people early when I cannot keep a promise, because delay makes it worse. I will say a hard thing kindly, so that the person can hear it. I will check the facts before I judge anyone, since my first guess is often wrong. I will speak up when something looks unfair, even if my voice shakes. I will give a fair hearing to views I dislike, because I may learn something from them.',
          review: 'Look for concrete actions, real reasons and honesty about difficulty. It should sound like the writer, not a poster.',
          after: 'Short, concrete, and yours. Print it, and read it again in a year.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you tell one of your cases in an interview, using STAR?',
          look: ['situation', 'task', 'action', 'result'],
          model: 'I would state the situation in two sentences, say what I had to decide, explain what I did and why using the lenses, then give the result and what I learned, without naming anyone or blaming a past employer.',
        },
      },
      {
        code: {
          title: 'Tell it in an interview',
          kind: 'write',
          prompt: 'Write your 90-second answer (about 90 to 160 words) to “Tell me about a time you faced an ethical dilemma”, using STAR. Use the homework case or your own.',
          starter: 'I once had a dilemma.',
          tests: [
            { name: 'Ninety to one hundred sixty words', words: [90, 160] },
            { name: 'Says what was decided', uses: 'I decided|I chose|I told|I asked|I offered|I refused' },
            { name: 'Gives a reason', uses: 'because|reason|so that' },
            { name: 'Says what was learned', uses: 'learned|lesson|next time|taught me' },
            { name: 'Does not blame', lacks: 'idiot|stupid|terrible boss|jerk', flags: 'i' },
          ],
          hints: [
            'Situation and task first, briefly. The action and your reason are the middle.',
            'Close with the result and a plain sentence on what you learned.',
          ],
          solution: 'In a course, a friend asked to copy my homework after a hard night caring for her brother. I had to decide between loyalty to her and fairness to the class. I decided to refuse, but offered to go through the problems with her and suggested she ask the teacher for an extension, because that was honest and still kind. She was annoyed at first, but she got the extension and we worked through it together. I learned that a hard no can come with a real offer of help, and that I should say it early instead of avoiding the question.',
          review: 'Look for a compact story, a clear decision with its reason, no blame, and an honest lesson learned.',
          after: 'That answer shows judgment and honesty, and you can tell it calmly. That is what an interviewer is listening for.',
        },
      },
      { say: 'Where next? PHIL 202 tells the history behind these ideas, PHIL 201 sharpens your arguments, and PHIL 302 takes up justice and the state.' },
      { say: 'Outside the game, the Stanford Encyclopedia of Philosophy is free and careful. Some colleges run ethics bowl teams: this class as a sport.' },
    ],
    recap: [
      'A personal code is five to seven concrete lines, each with a reason, drawn from patterns in your own cases.',
      'Show the project honestly: one anonymized page as a writing sample and one specific, true résumé line.',
      'Answer “tell me about an ethical dilemma” with STAR, add what you learned, and never blame or name anyone.',
      'Keep going: PHIL 201 for arguments, PHIL 202 for history, PHIL 302 for justice and the state.',
    ],
    words: [
      { term: 'personal code', means: 'a short list of your own commitments, each with a reason' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a story in an interview' },
      { term: 'writing sample', means: 'a piece of your writing shown to an employer or school' },
      { term: 'portfolio', means: 'a collection of your work that you can show' },
    ],
    homework: {
      deed: 'Finish the casebook, add your code, and share it with one person',
      how: '1. Read your three revised pages together and mark the choices you repeat. 2. Write your five-line personal code with reasons. 3. Put the code at the end of the casebook and add a title page. 4. Write one honest résumé line and your STAR answer. 5. Share the casebook, or one anonymized page, with one person and ask what stood out. Keep it.',
      link: 'https://plato.stanford.edu/',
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
  {
    ask: 'You face a hard case at work. Before you apply any ethical theory, what should you do first?',
    replies: [
      'Pick the theory you like best',
      'Ask what your friends would do',
      'Write down the facts, mark your assumptions, and list at least three options',
      'Decide, then look for reasons',
    ],
    right: 2,
    why: 'The theories work on a clear picture of the case. Facts and options come first, or you argue from guesses and miss better choices.',
  },
  {
    ask: 'A choice has a 20% chance of producing 50 units of benefit and otherwise nothing. What is its expected value?',
    replies: ['10 units', '20 units', '30 units', '50 units'],
    right: 0,
    why: 'Expected value is chance times size: 0.2 × 50 = 10 units. It is an average over many tries, not what any one try gives.',
  },
  {
    ask: 'A report states a plan’s benefit as 412.37 units, but the numbers behind it are rough guesses. Which problem is this?',
    replies: [
      'Leaving people out of the count',
      'A slippery slope',
      'Counting only the easy things',
      'False precision, which a range with assumptions would fix',
    ],
    right: 3,
    why: 'Decimals make guesses look like measurements. An honest range, with the assumptions shown, tells readers how much to trust it.',
  },
  {
    ask: 'In an argument, “food that would be wasted should go to people who need it” is which part?',
    replies: ['The objection', 'The principle linking the facts to the claim', 'The decision', 'A weak move'],
    right: 1,
    why: 'It is the general rule that connects a fact (food is wasted) to a claim (donate it). Without it, facts alone do not reach a “should.”',
  },
  {
    ask: 'Two duties clash: a promise to a friend and a stranger’s urgent need. What should you try before choosing between them?',
    replies: [
      'Break the promise silently',
      'Ignore the stranger',
      'Ask the friend to decide',
      'Look for a third way that meets both, such as asking someone else to help',
    ],
    right: 3,
    why: 'Many clashes dissolve when you look for a way to meet both duties. If none exists, weigh the stakes, and then apologize for the one you break.',
  },
  {
    ask: 'Your manager asks you to record a January sale in December. What is the best first step?',
    replies: [
      'Do it, since she is the manager',
      'Report her to the media',
      'Ask a neutral question and check the invoice and policy before anything else',
      'Delete the sale from the records',
    ],
    right: 2,
    why: 'Start with the gentlest step that might resolve it. You may learn it is an honest correction, and if not you will have facts in hand.',
  },
  {
    ask: 'An adult patient who understands the risks refuses a treatment her doctors recommend. What should the care team do?',
    replies: [
      'Respect her refusal, keep offering options, and document it',
      'Treat her anyway, since the doctors know best',
      'Ask her family to override her',
      'Stop caring for her',
    ],
    right: 0,
    why: 'A patient with capacity may refuse treatment. The team keeps talking and offering options, but the decision is hers.',
  },
  {
    ask: 'A hiring tool passed 45 of 90 applicants from Group X and 20 of 80 from Group Y. What is Y’s rate divided by X’s rate?',
    replies: ['0.25', '0.44', '0.80', '0.50'],
    right: 3,
    why: 'X is 45 ÷ 90 = 0.5. Y is 20 ÷ 80 = 0.25. The ratio is 0.25 ÷ 0.5 = 0.5, well under the 0.8 rule of thumb, so a closer look is needed.',
  },
  {
    ask: 'A vendor bidding on your employer’s contract offers you free concert tickets. What is the best response?',
    replies: [
      'Accept, because you will stay fair',
      'Check the gift policy, decline if it is not allowed, and tell your supervisor',
      'Accept and keep it quiet',
      'Accept only if the tickets are cheap',
    ],
    right: 1,
    why: 'Gifts from bidders create a conflict even if you would stay fair. Check the policy, decline, and disclose, so that fairness is visible.',
  },
  {
    ask: 'In your ethics casebook a reader says you only gave one lens a fair hearing. What is the best revision?',
    replies: [
      'Delete the other lenses',
      'Defend your page more firmly',
      'Rewrite the other lenses at their best, then see whether your decision stands',
      'Hide your decision',
    ],
    right: 2,
    why: 'The fix is to treat the neglected lenses fairly. Then you may keep your decision with better reasons, or change it.',
  },
];
