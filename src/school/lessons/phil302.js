// PHIL 302 — Political Philosophy. Professor Soraya Vandekamp, the Seminar
// Room in the Atheneum (stations: the demonstration table, the round table;
// Jun the graduate assistant). Why have a state (Hobbes, Locke, the social
// contract and its critics); justice (Rawls, Nozick and a word on their
// critics); liberty, equality and democracy (Berlin's two liberties, equality
// of what, voting and Condorcet's jury, Arrow's warning); protest, power and
// global justice (civil disobedience, Weber's definition of the state, Singer
// and Rawls on duties beyond borders). PHIL 102 gave the moral theories
// (utilitarianism, Kant, virtue) and PHIL 202 the history up to Mill: this
// class applies them to the shape of a society. The class takes no party; its
// cases are chosen to show both sides. American examples where a country is
// named. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phil302-1',
    title: 'Why have a state? Hobbes and Locke',
    minutes: 13,
    goals: [
      'Say why Hobbes thought life without a state would be terrible',
      'Explain Locke’s answer: natural rights, consent and limited government',
      'State the social contract idea and one objection to it',
    ],
    steps: [
      {
        say: 'Welcome to PHIL 302. In ethics you asked what a person should do. Now we ask what a government may do, and why we should have one at all.',
        board: {
          title: 'PHIL 302 · Lesson 1: Why a State?',
          lines: [
            'Hobbes: without a state, a war of all against all',
            'Locke: rights come first; government is by consent',
            'The social contract, and its critics',
          ],
        },
      },
      { say: 'Try this. Suppose tomorrow every law, police officer and court vanished. No one is in charge. What would your street look like in a month?' },
      { say: 'Whatever you pictured, you just did what these thinkers did. They imagined life with no government, the state of nature, and asked what follows.' },
      { say: 'Thomas Hobbes wrote Leviathan in 1651, as England’s civil wars ended. He had watched order break down, much of it from exile in Paris.' },
      {
        say: 'His reasoning is a chain, and each link is plausible. Copy it down.',
        board: {
          title: 'Hobbes’s chain',
          lines: [
            'People are roughly equal in strength and wit',
            'Resources are scarce, so people compete and fear each other',
            'With no power over all, striking first looks wise',
            'Result: “war of every man against every man”',
            'Life there: “solitary, poor, nasty, brutish, and short”',
          ],
        },
      },
      { say: 'His cure is a sovereign: one authority strong enough to keep the peace. People give up much freedom for safety. That bargain is the social contract.' },
      {
        check: {
          ask: 'On Hobbes’s view, why would two peaceful neighbors with no government still end up in conflict?',
          replies: [
            'Because people are naturally cruel',
            'Each fears the other might strike first, so each has a reason to strike first',
            'Because they want to be rulers',
            'Because they cannot speak',
          ],
          right: 1,
          why: 'Hobbes’s point is about fear and no referee. Even decent people may attack first to protect themselves when nobody can enforce peace.',
        },
      },
      {
        lab: {
          title: 'The market without a law',
          at: 1,
          intro: 'Come to the round table. Jun has set out coins for a village market with no rules. You will play a seller. Let us see what Hobbes would predict.',
          steps: [
            {
              do: 'Open the stall for one day',
              see: 'You sell grain. No one enforces any promise. Some buyers pay on the spot. Others take the grain and say they will pay next week.',
            },
            {
              do: 'Check who got cheated',
              ask: 'With no way to make anyone keep a promise, what is the sensible thing for you to do?',
              replies: ['Demand payment first, and guard your stall', 'Trust everyone fully', 'Sell more grain on credit'],
              right: 0,
              why: 'With no enforcement, trust is risky. Everyone guards, hoards and trades only when they can see payment. That is the fear and insecurity Hobbes describes.',
            },
            {
              do: 'Jun adds a judge and a watch',
              see: 'Now a promise can be enforced. Credit appears, trade grows, and nobody sleeps beside a weapon. The same people behave very differently.',
            },
            {
              do: 'Count the price',
              ask: 'What have the villagers given up for this security?',
              replies: ['Some freedom to do whatever they like', 'All their property', 'Their ability to speak'],
              right: 0,
              why: 'They accept limits (you cannot take the grain) in exchange for protection. That trade is the social contract in miniature.',
            },
          ],
          record: 'In your own words: which rule that you obey would you most miss if it disappeared?',
          after: 'That is Hobbes’s argument at work. Note it is a claim about reasons, not a claim that humans are wicked.',
        },
      },
      { say: 'Locke’s Two Treatises of Government came out in 1689, just after England’s Glorious Revolution. He agreed we need a state, but shaped it differently.' },
      {
        say: 'For Locke, the state of nature is not a war. It has a law of nature: do not harm another’s life, health, liberty or property. Rights come first.',
        board: {
          title: 'Locke’s answer',
          lines: [
            'Natural rights: life, liberty, property',
            'Government exists to protect them',
            'Its power comes from the consent of the governed',
            'If it breaks that trust, people may replace it',
          ],
        },
      },
      { say: 'Compare. Hobbes’s sovereign is nearly absolute, or it could not keep the peace. Locke’s government is limited, since it exists only to guard rights.' },
      {
        check: {
          ask: 'A ruler begins seizing citizens’ homes with no trial. Which thinker is most ready to say the people may resist?',
          replies: [
            'Hobbes, since order is everything',
            'Locke, since government exists to protect rights and is held by consent',
            'Neither; both say obey',
            'Hobbes, since property is natural',
          ],
          right: 1,
          why: 'Locke ties the ruler’s authority to protecting rights. A ruler who attacks them breaks the trust, and Locke says the people may then change the government.',
        },
      },
      { say: 'Locke’s ideas echo in the Declaration of Independence: life, liberty, and the consent of the governed. Listen for him in its second paragraph.' },
      {
        say: 'The social contract has critics. David Hume, in 1748, asked a simple question: who actually signed?',
        board: {
          title: 'Social contract: the objection',
          lines: [
            'Hume (1748): no one alive ever actually signed it',
            'Defense: “tacit consent” (Locke): you stay and use the benefits',
            'Hume: staying is no consent if you cannot afford to leave',
            'Better reply: a hypothetical contract (Rawls, next time)',
            'The theory tests authority; it is not a history',
          ],
        },
      },
      {
        solve: {
          title: 'Whose idea?',
          prompt: 'Which philosopher, writing in 1651, described life without government as “solitary, poor, nasty, brutish, and short”? (Surname only.)',
          answer: 'Hobbes',
          accept: ['Thomas Hobbes'],
          hints: [
            'He wrote a book named after a sea monster from the Bible.',
            'Begins with H; the book is Leviathan.',
          ],
          solution: 'Hobbes. In Leviathan (1651) he described the state of nature as a war of all against all, and life there as solitary, poor, nasty, brutish, and short.',
          after: 'That is one of the most famous lines in political philosophy, and now you know why he said it.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do Hobbes and Locke differ on why we have government and how much power it should have?',
          look: ['Hobbes', 'Locke', 'rights', 'consent', 'security', 'limited', 'peace'],
          model: 'Hobbes says without a strong sovereign life is a war of all against all, so we trade freedom for security and give it nearly absolute power. Locke says people have rights first, government exists to protect them by consent, and it is limited and can be replaced if it fails.',
        },
      },
      { say: 'Next time: even a legitimate state has to decide who gets what. That is the question of justice.' },
    ],
    recap: [
      'Hobbes: with no state, fear and competition lead to a war of all against all, so we accept a strong sovereign for security.',
      'Locke: people have natural rights to life, liberty and property; government rests on consent and is limited by the rights it protects.',
      'The social contract is best read as a test of when authority is justified; Hume objected that no one actually signed it.',
    ],
    words: [
      { term: 'state of nature', means: 'an imagined condition with no government, used to test why we need one' },
      { term: 'social contract', means: 'the idea that political authority is justified by an agreement among the governed' },
      { term: 'sovereign', means: 'the supreme authority in a state, with the final say' },
      { term: 'natural rights', means: 'rights people have by nature, before and apart from any government' },
      { term: 'consent of the governed', means: 'the principle that a government is legitimate only if the people accept it' },
      { term: 'legitimacy', means: 'the right to rule, as opposed to mere power' },
    ],
    homework: {
      deed: 'Ask two people why they obey the law and sort their answers',
      how: 'Ask two people: “If there were no police or courts, would you still follow most laws? Why?” Write their answers and sort each reason: fear (Hobbes), respect for others’ rights (Locke), or something else. Add what you would say.',
      link: 'https://plato.stanford.edu/entries/contractarianism/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phil302-2',
    title: 'Justice: Rawls, Nozick and their critics',
    minutes: 14,
    goals: [
      'Explain Rawls’s original position, veil of ignorance and two principles',
      'Explain Nozick’s entitlement theory and the Wilt Chamberlain example',
      'Say what at least one critic finds missing in each',
    ],
    steps: [
      {
        say: 'Last time we asked why have a state. Now: what makes a society’s way of dividing money, jobs and chances fair? That is distributive justice.',
        board: {
          title: 'PHIL 302 · Lesson 2: Justice',
          lines: [
            'Rawls: choose rules behind a veil of ignorance',
            'Nozick: justice is how holdings came about',
            'Critics: community, capability, the family',
          ],
        },
      },
      { say: 'Start with a kitchen puzzle. Two children share one cake. One cuts, the other chooses. Why does the cutter cut evenly?' },
      { say: 'Because the other child picks first, she cannot cut in her own favor. That is the seed of John Rawls’s idea, in A Theory of Justice (1971).' },
      {
        say: 'He asks you to design society’s rules without knowing who you will be in it. That ignorance is the veil.',
        board: {
          title: 'Rawls’s original position',
          lines: [
            'Imagine choosing the rules of society from behind a veil',
            'You do not know your class, race, sex, talents or beliefs',
            'You know only how societies work in general',
            'Fair rules are the ones you would choose then',
          ],
        },
      },
      {
        lab: {
          title: 'Choose a society behind the veil',
          at: 0,
          intro: 'Come to the demonstration table. Jun has dealt a card for each of you. Hold it face down. You must pick a society before you look at it.',
          steps: [
            {
              do: 'Read the two societies',
              see: 'Society A: the best-off earn $200,000 a year and the worst-off $10,000. Society B: the best-off earn $80,000 and the worst-off $40,000. You will be assigned a place at random.',
            },
            {
              do: 'Choose before you look at your card',
              ask: 'If you could land anywhere, including at the bottom, which would a careful person choose?',
              replies: ['Society A, for the big top prizes', 'Society B, since even the bottom is secure', 'It makes no difference'],
              right: 1,
              why: 'Rawls argued that with stakes this high you would guard against the worst case (he called it the maximin rule), so B. Some would gamble on A, and critics press that point.',
            },
            {
              do: 'Flip your card',
              see: 'You are the worst-off in the society you chose. Anyone who designed the rules with only the top in mind would now regret it.',
            },
            {
              do: 'Compare with how people decide in life',
              ask: 'Why does the veil help produce fair rules?',
              replies: ['It stops people from rigging rules in their own favor', 'It makes everyone equal in fact', 'It removes the need for laws'],
              right: 0,
              why: 'Behind the veil nobody can write rules to benefit their own group, so what is left is what is fair to anyone. That is the point of the device.',
            },
          ],
          record: 'In your own words: think of a rule at your school or job. Would you keep it if you did not know your role?',
          after: 'That is the veil of ignorance. It is a tool for checking your own bias.',
        },
      },
      {
        say: 'From behind the veil Rawls says we would pick two principles. The first takes priority. Copy them.',
        board: {
          title: 'Rawls’s two principles',
          lines: [
            '1. Equal basic liberties for everyone (comes first)',
            '2a. Fair equality of opportunity',
            '2b. Difference principle: inequalities are allowed only',
            '    if they benefit the least advantaged',
          ],
        },
      },
      {
        check: {
          ask: 'A star engineer is paid ten times more, and the extra pay draws talent that raises the lowest wages. Does the difference principle allow it?',
          replies: [
            'No; all pay must be equal',
            'Yes, since the inequality benefits the least advantaged',
            'Only if the engineer agrees',
            'Yes, since the engineer earned it',
          ],
          right: 1,
          why: 'The difference principle allows inequality that works to the benefit of the worst-off. Mere desert is not the test for Rawls. If the extra pay did not help them, it would fail.',
        },
      },
      { say: 'Robert Nozick, Rawls’s Harvard colleague, answered in 1974 in Anarchy, State, and Utopia. He said justice is not a pattern at all. It is a history.' },
      {
        say: 'Entitlement theory asks three things about how you came to hold something. If all are fine, you are entitled to it, however unequal the result.',
        board: {
          title: 'Nozick’s entitlement theory',
          lines: [
            '1. Acquisition: did you gain it justly, from unowned things?',
            '2. Transfer: did you get it by free gift or fair trade?',
            '3. Rectification: was any past wrong put right?',
            'If yes to all, the holding is just, whatever the pattern',
          ],
        },
      },
      { say: 'His example: a million fans each pay an extra 25 cents to watch Wilt Chamberlain play. He gains $250,000, far more than anyone. Is that unjust?' },
      { say: 'Notice the method. He did not argue about fairness in general. He picked one ordinary, voluntary event and asked you to find the wrong in it.' },
      { say: 'Nozick says no: every payment was free. If so, any pattern you impose must be kept in place by constantly interfering with free choices.' },
      {
        check: {
          ask: 'What is the Rawlsian reply to the Chamberlain case?',
          replies: [
            'The fans were forced',
            'Nobody may be paid more than anyone else',
            'Free transfers count, but fair background rules and the worst-off still matter',
            'Basketball is unjust',
          ],
          right: 2,
          why: 'Rawls would say fair background conditions come first and that large inequalities must still benefit the worst-off. How far that answers Nozick is a live debate.',
        },
      },
      {
        solve: {
          title: 'Which does the difference principle choose?',
          prompt: 'Three societies list their worst-off income and their average income: A: worst $20,000, average $90,000. B: worst $35,000, average $60,000. C: worst $30,000, average $70,000. Which does the difference principle favor? (A, B or C)',
          answer: 'B',
          hints: [
            'The principle looks at the least advantaged group only.',
            'Pick the society where the worst-off do best, not the one with the highest average.',
          ],
          solution: 'B. The difference principle, much like the maximin rule, ranks societies by how the worst-off fare: A $20,000, B $35,000, C $30,000. B is best for them, even though A has the highest average.',
          after: 'Critics say that looking only at the bottom can ignore big gains for everyone else. That is a real objection.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which feels fairer to you: Rawls’s “help the worst-off” or Nozick’s “respect free exchange”? Write why, and what the other side gets right.',
          example: 'I lean toward Rawls because luck shapes who starts where, but Nozick is right that people should keep what they earn freely.',
        },
      },
      {
        say: 'Critics too. Sandel: Rawls’s chooser is cut off from the communities that make us. Amartya Sen: what can people really do? Susan Okin: the family.',
        board: {
          title: 'Critics',
          lines: [
            'Sandel: we are shaped by communities, not blank choosers',
            'Sen: look at real capabilities, not just goods',
            'Okin: justice must reach inside the family (she faults both)',
            'Each asks what the two theories leave out',
          ],
        },
      },
      { say: 'Next time we compare two values every society must weigh against each other: liberty and equality.' },
    ],
    recap: [
      'Rawls: pick rules behind a veil of ignorance; you would choose equal basic liberties, fair opportunity and the difference principle.',
      'Nozick: justice depends on history (fair acquisition, transfer, rectification), not on any pattern; the Chamberlain case is his test.',
      'Critics add what the two leave out: Sandel on community, Sen on capabilities, Okin on the family.',
    ],
    words: [
      { term: 'distributive justice', means: 'what makes a society’s division of goods and burdens fair' },
      { term: 'original position', means: 'Rawls’s imagined situation of choosing society’s rules from behind the veil' },
      { term: 'veil of ignorance', means: 'not knowing your own place, talents or beliefs when choosing rules' },
      { term: 'difference principle', means: 'inequalities are just only if they benefit the least advantaged' },
      { term: 'entitlement theory', means: 'Nozick’s view that holdings are just if gained by fair acquisition and transfer' },
      { term: 'maximin', means: 'choosing the option whose worst outcome is best' },
    ],
    homework: {
      deed: 'Apply the veil of ignorance to one real policy and write a page',
      how: 'Pick a rule you live under (a grading policy, a workplace rule, a tax, a parking rule). Imagine choosing it without knowing your role. Write one page: who gains, who loses, and whether you would keep it from behind the veil.',
      link: 'https://plato.stanford.edu/entries/rawls/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phil302-3',
    title: 'Liberty, equality and democracy',
    minutes: 13,
    goals: [
      'Separate negative and positive liberty and say where each leads',
      'Ask “equality of what?” and see why the answer matters',
      'Evaluate a democratic procedure, including its paradoxes',
    ],
    steps: [
      {
        say: 'Every politician claims to love liberty and equality. Today we ask what each one means, and how a democracy decides when they pull apart.',
        board: {
          title: 'PHIL 302 · Lesson 3: Liberty, Equality, Democracy',
          lines: [
            'Two kinds of liberty (Berlin)',
            'Equality of what?',
            'Why vote, and what voting cannot do',
          ],
        },
      },
      { say: 'Liberty first. In 1958 Isaiah Berlin gave a lecture, Two Concepts of Liberty, that sorted the word into two meanings.' },
      {
        say: 'Negative liberty is freedom from interference. Positive liberty is being your own master, acting on your own real purposes. Copy the pair.',
        board: {
          title: 'Berlin’s two concepts',
          lines: [
            'Negative: no one blocks you (freedom from)',
            'Positive: you are your own master (freedom to govern yourself)',
            'Example: a locked door vs. a craving that rules you',
            'Danger: a ruler may claim to know your “real” will',
          ],
        },
      },
      {
        check: {
          ask: 'No one stops Leo from doing anything, but a gambling habit he hates keeps ruling his choices. Which liberty is he missing?',
          replies: [
            'Negative liberty, since someone is blocking him',
            'Positive liberty: he is not master of himself',
            'Neither kind',
            'Both kinds, since gambling is illegal',
          ],
          right: 1,
          why: 'Nobody interferes, so his negative liberty is intact. But he is not steering his life by his own real purposes, and that is what positive liberty is about.',
        },
      },
      { say: 'Mill’s harm principle (On Liberty, 1859) is a rule about negative liberty: the state may interfere with you only to prevent harm to others.' },
      { say: 'Some add that liberty is worth little without the means to use it, like money or schooling. Rawls calls this its worth; Berlin kept the two apart.' },
      { say: 'Now equality. As Amartya Sen pointed out, nearly every theory wants equality of something. The question is of what: votes, chances, income, welfare?' },
      {
        say: 'Different answers give different politics. Here are the common ones.',
        board: {
          title: 'Equality of what?',
          lines: [
            'Before the law: the same rules for everyone',
            'Political: one person, one vote',
            'Opportunity: same chance, whatever your birth',
            'Outcome: the same result, such as income',
          ],
        },
      },
      { say: 'Most people accept the first two. The fight is over opportunity and outcome. To equalize outcomes, the state may have to limit some free exchanges.' },
      { say: 'That is the old tension. Some say liberty and equality conflict. Others, like Rawls, say fair equality is what makes liberty real for everyone.' },
      { say: 'Now democracy. Why should the majority decide? In 1785 the Marquis de Condorcet gave a clever argument for it and found a puzzle. The puzzle first.' },
      {
        lab: {
          title: 'The voting cycle at the round table',
          at: 1,
          intro: 'Come to the round table. Jun has three voters and three options. Let us see whether majority rule always gives a clear winner.',
          steps: [
            {
              do: 'Read the three voters’ rankings',
              see: 'Voter 1: pasta, then pizza, then tacos. Voter 2: pizza, then tacos, then pasta. Voter 3: tacos, then pasta, then pizza.',
            },
            {
              do: 'Vote pasta against pizza',
              ask: 'Which wins by majority, pasta or pizza?',
              replies: ['Pasta, two votes to one', 'Pizza, two votes to one', 'A tie'],
              right: 0,
              why: 'Voters 1 and 3 rank pasta above pizza, and only voter 2 prefers pizza. So pasta beats pizza 2 to 1.',
            },
            {
              do: 'Vote pizza against tacos',
              see: 'Voters 1 and 2 rank pizza above tacos. Pizza beats tacos, two to one.',
            },
            {
              do: 'Vote tacos against pasta',
              ask: 'Who wins? And what does the whole round show?',
              replies: ['Tacos win, so there is a cycle: no option beats every other', 'Pasta wins, so pasta is the best', 'Pizza wins'],
              right: 0,
              why: 'Voters 2 and 3 rank tacos above pasta. Pasta beats pizza, pizza beats tacos, tacos beat pasta: a cycle. Majority rule can fail to give any clear winner.',
            },
          ],
          record: 'In your own words: how should a group decide when majority votes go in a circle?',
          after: 'That is Condorcet’s paradox. In 1951 Kenneth Arrow proved a far broader result about ranked voting with three or more options.',
        },
      },
      { say: 'Arrow’s theorem does not say democracy is broken. It says every ranked voting method makes trade-offs, so how a group votes can shape what it chooses.' },
      {
        say: 'Condorcet’s argument: if each voter is likelier right than wrong, the bigger the group, the likelier its majority is right. Here is the arithmetic.',
        board: {
          title: 'Condorcet’s jury theorem',
          lines: [
            'Two options; each voter independently right with chance p > 0.5',
            'Majority of 3 is right with probability',
            '  3·p²·(1−p) + p³',
            'More voters means the majority is more likely right',
          ],
        },
      },
      {
        solve: {
          title: 'The jury of three',
          prompt: 'Three jurors each independently pick the right verdict with probability 0.6. What is the probability the majority (at least 2 of 3) is right? Give a decimal.',
          answer: 0.648,
          tolerance: 0.002,
          accept: ['64.8', '64.8%'],
          hints: [
            'Exactly two right: 3 × 0.6 × 0.6 × 0.4. Exactly three right: 0.6 × 0.6 × 0.6.',
            '3 × 0.144 = 0.432, and 0.6³ = 0.216. Add them.',
          ],
          solution: 'Exactly two right: 3 × 0.6² × 0.4 = 3 × 0.144 = 0.432. All three right: 0.6³ = 0.216. Total 0.432 + 0.216 = 0.648, better than any one juror’s 0.6.',
          after: 'The catch: it needs independent voters who are each better than chance. Biased or copying voters break the result.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Which of these would most weaken the jury theorem’s argument for a real election?',
          replies: [
            'Voters can read',
            'Most voters copy one source, so their errors are not independent',
            'There are many voters',
            'Voters are over eighteen',
          ],
          right: 1,
          why: 'The theorem needs independent judgments. If voters follow the same source, one mistake is repeated many times, and the larger group is no wiser.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can liberty and equality conflict, and how might a thinker like Rawls say they fit together?',
          look: ['liberty', 'equality', 'conflict', 'opportunity', 'real', 'worst-off'],
          model: 'To equalize incomes the state may limit some free exchanges, so liberty and equality can clash. Rawls replies that fair equality, such as equal opportunity and help for the worst-off, is what makes liberty real for everyone.',
        },
      },
      { say: 'Next time: what to do when you think the system is unjust, and what justice means across borders.' },
    ],
    recap: [
      'Negative liberty is freedom from interference; positive liberty is being your own master; Berlin warned that the second can be abused by rulers.',
      'Equality has many meanings (law, vote, opportunity, outcome), and the fight is over the last two.',
      'Majority rule can cycle (Condorcet, Arrow), and the jury theorem shows when many voters beat one, if they are independent and better than chance.',
    ],
    words: [
      { term: 'negative liberty', means: 'freedom from interference by others or the state' },
      { term: 'positive liberty', means: 'being your own master: steering your life by your own real purposes' },
      { term: 'equality of opportunity', means: 'the same chance to succeed regardless of birth' },
      { term: 'Condorcet paradox', means: 'majority preferences that go in a circle, leaving no clear winner' },
      { term: 'Arrow’s theorem', means: 'no ranked voting method with three or more options meets all of a short list of fairness conditions' },
      { term: 'jury theorem', means: 'if voters are independent and each likelier right than wrong, the larger the group, the likelier its majority is right' },
    ],
    homework: {
      deed: 'Hold a real three-option vote with two friends and check for a cycle',
      how: 'Pick three options (movies, meals, trips). Ask two friends and yourself to rank them. Write each ranking, then run all three pairwise votes. Did one option beat both others, or did you get a cycle? Write two sentences on what you learned.',
      link: 'https://plato.stanford.edu/entries/democracy/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phil302-4',
    title: 'Protest, power and global justice',
    minutes: 14,
    goals: [
      'State what makes an act civil disobedience and when it might be justified',
      'Explain Weber’s definition of the state and the difference between power and legitimacy',
      'Compare the duties we may owe to distant strangers: Singer’s argument and its critics',
    ],
    steps: [
      {
        say: 'Last lesson. If the rules are unjust, what may a citizen do? Then we look at power itself, and at justice beyond a country’s borders.',
        board: {
          title: 'PHIL 302 · Lesson 4: Protest, Power, the World',
          lines: [
            'Civil disobedience: when is breaking a law right?',
            'Power and legitimacy: Weber',
            'Global justice: do borders limit our duties?',
          ],
        },
      },
      { say: 'In 1846 Henry David Thoreau spent a night in jail for refusing a tax he said backed slavery and war. His essay on it is now called Civil Disobedience.' },
      { say: 'In 1963 Martin Luther King Jr. wrote his Letter from Birmingham Jail, answering clergymen who told him to wait. It is a classic defense of the idea.' },
      {
        say: 'Philosophers, John Rawls among them, give civil disobedience a careful definition. Copy it.',
        board: {
          title: 'Civil disobedience',
          lines: [
            'Breaks a law, openly: in public, not in secret',
            'Nonviolent',
            'Conscientious: from a moral conviction',
            'Aimed at changing a law or policy',
            'Accepts the legal penalty (Rawls, King; some disagree)',
          ],
        },
      },
      {
        lab: {
          title: 'Is it civil disobedience?',
          at: 1,
          intro: 'Come to the round table. Jun has four cards describing real kinds of protest. Sort each one against the definition.',
          steps: [
            {
              do: 'Read card one',
              ask: 'Students sit at a whites-only lunch counter, wait to be arrested, and go to court. Is this civil disobedience?',
              replies: ['Yes, it is public, nonviolent, and accepts the penalty', 'No, because it breaks a law', 'No, because it is peaceful'],
              right: 0,
              why: 'It meets every mark: public, nonviolent, conscientious, aimed at changing the law, and the protesters accept arrest. That is the classic case.',
            },
            {
              do: 'Read card two',
              ask: 'Someone secretly sets fire to a building to protest a policy. Civil disobedience?',
              replies: ['Yes, since it is conscientious', 'No, it is secret and violent', 'Yes, if the policy is unjust'],
              right: 1,
              why: 'It fails two marks: it is hidden and it is violent. Other tests may still apply, but it is not civil disobedience in this sense.',
            },
            {
              do: 'Read card three',
              see: 'A lawful march, with a permit, that goes down a planned route. It is protest, but no law is broken. Jun calls this ordinary protest, not civil disobedience.',
            },
            {
              do: 'Ask when it can be justified',
              ask: 'Which condition do many philosophers say should come first?',
              replies: ['That legal means have been tried and failed', 'That the protest is popular', 'That it is cheap'],
              right: 0,
              why: 'King describes steps before direct action: facts, negotiation, self-purification. Rawls too says to try lawful appeals first if they have a chance. Others disagree on how far that goes.',
            },
          ],
          record: 'In your own words: is there a law you would break, openly, and accept the penalty for?',
          after: 'Notice how demanding the definition is. It separates a protest of conscience from lawbreaking for gain.',
        },
      },
      { say: 'King argued that whoever breaks an unjust law openly, and accepts the penalty, shows the highest respect for the law.' },
      {
        check: {
          ask: 'Why does King say a protester should accept arrest instead of avoiding it?',
          replies: [
            'They cannot escape',
            'It shows sincerity and respect for the rule of law, and exposes the injustice',
            'It is required by every law',
            'They want to be famous',
          ],
          right: 1,
          why: 'Accepting the penalty shows the act is one of conscience, not self-interest, and makes the injustice visible. That is a mark of civil disobedience.',
        },
      },
      { say: 'Set that beside Hobbes. A state that punishes lawbreaking and a citizen who breaks a law in conscience both claim to serve a good order.' },
      { say: 'Now power. In 1919 Max Weber defined the state as the body that claims a monopoly of legitimate physical force within a territory.' },
      {
        say: 'Notice “legitimate.” A gang with guns has power. A state claims the right to use force. Whether that claim is justified is this class’s question.',
        board: {
          title: 'Power vs. legitimacy',
          lines: [
            'Weber: the state claims a monopoly of legitimate force',
            'Power: the ability to make people obey',
            'Legitimacy: the right to rule, widely accepted as such',
            'Weber’s sources: tradition, charisma, law and rules',
          ],
        },
      },
      { say: 'Finally, the world. Do we owe the same to a stranger in another country as to a neighbor? Peter Singer put it sharply in 1972.' },
      { say: 'You see a child drowning in a shallow pond. Saving her would muddy your clothes. Everyone says save her. Singer asks: what if she is far away?' },
      {
        say: 'He argues distance does not matter morally, so we may owe far more to strangers than we give. Others stress special duties. Copy both sides.',
        board: {
          title: 'Global justice: two views',
          lines: [
            'Cosmopolitan (Singer, Pogge): duties reach every person',
            'Statist or nationalist: duties are strongest to compatriots',
            'Rawls (Law of Peoples, 1999): peoples owe aid, not equality',
            'The live question: what do we owe, and who owes it?',
          ],
        },
      },
      {
        check: {
          ask: 'Which response is a standard objection to Singer’s drowning child argument?',
          replies: [
            'Children do not drown',
            'We owe special duties to those close to us, and distant aid is less certain',
            'Clothes are very valuable',
            'Moral claims have no force',
          ],
          right: 1,
          why: 'Critics point to special duties to family and community and to doubts about whether aid reaches people. Singer replies that these differences do not erase the duty.',
        },
      },
      {
        code: {
          title: 'A short argued essay',
          kind: 'write',
          prompt: 'Write a short essay on one current policy question (for example, whether the government should require seat belts, or provide a basic income). Take a side, use one idea from this class (Hobbes, Locke, Rawls, Nozick, Mill or Berlin), and answer one objection.',
          starter: 'I think the government should',
          tests: [
            { name: 'At least 120 words', words: [120, null] },
            { name: 'Two or more paragraphs', paragraphs: [2, null] },
            { name: 'Takes a side (should / should not)', uses: '\\b(should|should not|ought|must|ought not)\\b', flags: 'i' },
            { name: 'Uses a thinker or idea from the class', uses: '\\b(Hobbes|Locke|Rawls|Nozick|Mill|Berlin|veil|harm principle|difference principle|consent|liberty|justice)\\b', flags: 'i' },
            { name: 'Answers an objection', uses: '\\b(however|objection|critic|some will say|opponent|on the other hand|but)\\b', flags: 'i' },
          ],
          hints: [
            'Open with your side in one sentence: “The government should…”',
            'Give your main reason, using one thinker, such as Mill on harm, Rawls on the worst-off, or Locke on rights.',
            'Add a second paragraph stating the best objection and your reply.',
          ],
          solution: 'The government should require drivers and passengers to wear seat belts.\n\nMy reason comes from Mill. His harm principle says the state may limit liberty to prevent harm to others, and an unbelted driver who crashes can injure passengers and burden emergency workers and other drivers. A second reason is that the cost of wearing a belt is tiny while the benefit is large. However, some will say this is paternalism and that adults should accept their own risk. That objection has force. But the harm is not only to the driver, and the interference is small, so I think the rule is justified. A person who values liberty can accept it, since a belt takes a few seconds and keeps a crash from becoming a tragedy for everyone nearby.',
          review: 'Look for a clear side, one named idea from the class used correctly, two paragraphs, and an honest answer to the best objection. Do not grade the position, only the reasoning.',
          after: 'Notice that stating the best objection makes your essay stronger, not weaker. That is the habit of this class.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between power and legitimacy, and why does it matter for civil disobedience?',
          look: ['power', 'legitimacy', 'right to rule', 'force', 'unjust', 'law'],
          model: 'Power is the ability to make people obey, while legitimacy is the right to rule that people accept as justified. Civil disobedience asks whether a law or policy deserves obedience, so it turns on legitimacy, not only on whether the state has the force to enforce it.',
        },
      },
      { say: 'That is PHIL 302. Keep the habit: name the principle, test it on a case, and answer the best objection to your own view.' },
    ],
    recap: [
      'Civil disobedience is public, nonviolent, conscientious law-breaking aimed at change, usually accepting the penalty.',
      'Weber: the state claims a monopoly of legitimate force; power is the ability to make people obey, legitimacy the right to rule.',
      'Singer argues distance does not weaken our duty to help; critics stress special duties to those close to us.',
    ],
    words: [
      { term: 'civil disobedience', means: 'public, nonviolent, conscientious law-breaking meant to change a law or policy' },
      { term: 'legitimacy', means: 'the right to rule, as opposed to the mere power to enforce' },
      { term: 'monopoly of legitimate force', means: 'Weber’s mark of the state: it alone claims the right to use physical force' },
      { term: 'cosmopolitanism', means: 'the view that our moral duties reach every person, wherever they live' },
      { term: 'paternalism', means: 'limiting someone’s freedom for their own good' },
      { term: 'special obligations', means: 'duties owed to particular people, such as family or fellow citizens' },
    ],
    homework: {
      deed: 'Write a 200-word letter to a local official on a policy you care about',
      how: 'Find one real local policy (a school rule, a transit route, a zoning decision). Write 200 words to the official: state your side, give your best reason using an idea from this class, and answer the strongest objection. Send it, or save it as a draft.',
      link: 'https://plato.stanford.edu/entries/civil-disobedience/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Hobbes says that with no government, two reasonable neighbors may still end up fighting. Why?',
    replies: [
      'Because they hate each other',
      'Because each fears being attacked first and has no authority to enforce peace',
      'Because they are rich',
      'Because they have written laws',
    ],
    right: 1,
    why: 'Fear and the lack of an enforcer give each person reason to strike first. Hobbes’s argument rests on reasons, not on wickedness.',
  },
  {
    ask: 'A government begins seizing citizens’ homes at will. Which view most clearly says the governed may replace it?',
    replies: [
      'Hobbes’s: obey for the sake of order',
      'The view that law is whatever the ruler says',
      'Nozick’s Chamberlain argument',
      'Locke’s: government rests on consent and exists to protect rights',
    ],
    right: 3,
    why: 'Locke ties authority to protecting life, liberty and property. A government that attacks them breaks the trust, and the people may change it.',
  },
  {
    ask: 'Hume’s main objection to the social contract was…',
    replies: [
      'That no one actually signed it, and most people cannot leave',
      'That contracts are always unfair',
      'That governments are unnecessary',
      'That Locke was wrong about rights',
    ],
    right: 0,
    why: 'Hume noted that ordinary citizens never agreed to anything and can hardly leave. Later thinkers made the contract hypothetical instead.',
  },
  {
    ask: 'Behind Rawls’s veil of ignorance, you do not know…',
    replies: [
      'Whether you will be in a society',
      'How societies work in general',
      'Whether people can reason',
      'Your own class, talents and beliefs',
    ],
    right: 3,
    why: 'The veil hides facts about your own situation so you cannot design rules to favor yourself. You still know how societies work in general.',
  },
  {
    ask: 'Society X has a worst-off income of $25,000 and an average of $80,000. Society Y has a worst-off income of $40,000 and an average of $60,000. The difference principle favors…',
    replies: [
      'X, because of the higher average',
      'Y, because the worst-off do better',
      'They are equal',
      'Neither; it only counts liberty',
    ],
    right: 1,
    why: 'The difference principle ranks societies by how the least advantaged fare, so Y wins despite its lower average.',
  },
  {
    ask: 'Nozick’s Wilt Chamberlain example is meant to show that…',
    replies: [
      'Basketball players earn too much',
      'Free choices can upset any pattern, so keeping a pattern requires constant interference',
      'Taxes are never fair',
      'Fans are unjust',
    ],
    right: 1,
    why: 'Nozick argues that even if a perfect pattern held at first, free transfers would disturb it, so patterned justice needs ongoing intervention.',
  },
  {
    ask: 'Berlin warned that one idea of liberty can be abused by rulers who claim to know what people “really” want. Which idea?',
    replies: [
      'Negative liberty, freedom from interference',
      'Equality before the law',
      'Positive liberty, being your own master',
      'Freedom of speech',
    ],
    right: 2,
    why: 'Berlin feared that “being your own master” could be twisted into forcing people to act for their own supposed real good. Negative liberty was the idea he trusted more.',
  },
  {
    ask: 'Three voters rank options as follows: V1: A > B > C; V2: B > C > A; V3: C > A > B. What happens with majority votes?',
    replies: [
      'A wins every pairing',
      'C wins every pairing',
      'B wins every pairing',
      'A beats B, B beats C, and C beats A, a cycle',
    ],
    right: 3,
    why: 'A beats B (V1 and V3), B beats C (V1 and V2), and C beats A (V2 and V3). That is Condorcet’s paradox: no option beats all the others.',
  },
  {
    ask: 'Which condition is NOT part of the usual definition of civil disobedience?',
    replies: [
      'It is done in secret',
      'It is conscientious',
      'It is public',
      'It is nonviolent',
    ],
    right: 0,
    why: 'Civil disobedience is public, nonviolent and conscientious, and often accepts the penalty. Secrecy is the opposite of its spirit.',
  },
  {
    ask: 'Weber defines the state by its claim to a monopoly of…',
    replies: [
      'Wealth',
      'Schools',
      'Legitimate physical force within a territory',
      'The right to tax only',
    ],
    right: 2,
    why: 'For Weber a state claims the monopoly of legitimate force. “Legitimate” separates a state from a mere armed gang.',
  },
];
