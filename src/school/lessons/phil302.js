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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phil302-5',
    title: 'Taking an Argument Apart',
    minutes: 13,
    goals: [
      'Lay out an argument as numbered premises and a conclusion',
      'Find the hidden premise that does the real work',
      'Test each premise instead of just disliking the conclusion',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, practice. Unit 1 gave you theories. Now you use them on messy, real arguments. First skill: taking an argument apart.',
        board: {
          title: 'PHIL 302 · Lesson 5: Taking an Argument Apart',
          lines: [
            '1. Find the conclusion',
            '2. List the stated premises, numbered',
            '3. Add the hidden premise',
            '4. Test each premise, one at a time',
          ],
        },
      },
      { say: 'Most political arguments arrive as a mood, not a list. “Taxes are theft.” That is a slogan. To judge it, we first need to see what it rests on.' },
      { say: 'Step one: find the conclusion. Ask what the speaker wants you to believe or do. Words like “so,” “therefore” and “thus” often point right at it.' },
      { say: 'Step two: list the premises, the reasons offered, and number them. Step three: ask what else must be true for those reasons to reach that conclusion.' },
      {
        say: 'That missing piece is the hidden premise. Here is the slogan laid out the way an analyst would write it. Copy it.',
        board: {
          title: 'Case: “Taxes are theft”',
          lines: [
            '1. Taxes take money by force, without each person’s consent',
            '2. Taking property by force without consent is theft',
            '3. Theft is wrong',
            'C. So taxes are wrong',
          ],
        },
      },
      { say: 'Premise 2 was never said aloud. People skip it, and it is exactly where the fight is. Always ask which premise carries the weight.' },
      {
        check: {
          ask: 'Which premise would a defender of taxes most likely challenge?',
          replies: [
            'Premise 3, since nobody thinks theft is wrong',
            'Premise 2: a tax passed by an elected government may not be taking without consent',
            'The conclusion, by simply insisting taxes are good',
            'None; the argument cannot be challenged',
          ],
          right: 1,
          why: 'A defender can say a tax passed by an elected legislature, open to challenge in court, is not a thief’s taking. Premise 3 is hard to deny. Rejecting a conclusion alone is not an objection.',
        },
      },
      { say: 'This argument is valid: if the premises were all true, the conclusion would have to be true. But valid is not sound. One false premise ruins it.' },
      {
        say: 'Now an argument for taxes, so you see both sides get the same treatment. Copy it, with its hidden premise in brackets.',
        board: {
          title: 'Case: “Everyone should pay for the roads”',
          lines: [
            '1. Nearly everyone relies on the road system',
            '2. Enjoying a shared good while others pay is unfair (fair play)',
            '[3. A compulsory tax is a fair way to share the cost]',
            'C. So everyone should pay for the roads through taxes',
          ],
        },
      },
      {
        check: {
          ask: 'In the road argument, which line is the hidden premise?',
          replies: [
            'Roads cost a lot of money',
            'Nearly everyone relies on the road system',
            'A compulsory tax is a fair way to share the cost',
            'Roads should be free of charge',
          ],
          right: 2,
          why: 'Premises 1 and 2 would also fit a voluntary toll. The step to a compulsory tax is the missing piece, and a critic like Nozick would aim there first.',
        },
      },
      {
        say: 'Four mistakes to watch for, in others and in yourself. Copy the list.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Attacking the person, not the argument',
            'The strawman: refuting a weaker version',
            'Rejecting a conclusion with no bad premise found',
            'Never noticing the hidden premise',
          ],
        },
      },
      { say: 'The cure for the strawman is the steelman. State the other side’s argument so well that they say, “Yes, exactly.” Do it before you reply.' },
      {
        check: {
          ask: 'Which is a steelman of “Taxes are theft”?',
          replies: [
            'Only people who want to pay nothing say that',
            'People have a real claim to their earnings; force taking needs a justification they share',
            'Taxes are theft, and there is nothing more to say',
            'Taxes are fine because the government needs money',
          ],
          right: 1,
          why: 'A steelman gives the view its strongest, most reasonable form. The first reply attacks motives, the third repeats the slogan, and the fourth changes the subject.',
        },
      },
      { say: 'Now you do one. Same method: conclusion, premises, then the hidden piece. Take your time, and use the hints.' },
      {
        solve: {
          title: 'Find the hidden premise',
          prompt: 'Argument: “Nobody should be forced to wear a motorcycle helmet, because adults own their own bodies.” Which hidden premise makes it work? (A) Helmets do not save lives. (B) The government may not override an adult’s choice about a risk to only himself. (C) Motorcycles are very safe. Answer A, B or C.',
          answer: 'B',
          hints: [
            'The stated premise is about ownership of one’s body. What must follow from that for the conclusion to hold?',
            'The argument would still work even if helmets do save lives.',
          ],
          solution: 'B. The stated reason, ownership of one’s body, only reaches the conclusion if it also means the government may not override a choice that risks only the chooser. Answers A and C are claims about facts that the argument does not need.',
          after: 'Good. Notice the premise is a claim about values, and a person can reasonably dispute it.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, write one out. Take a plain, ordinary opinion and put it in the same form. The writing desk will check the shape.' },
      {
        code: {
          title: 'Lay out the argument',
          kind: 'write',
          prompt: 'Lay out this opinion as an argument: “Public libraries should stay open late, because students need a quiet place to study.” Write two numbered premises (1. and 2.), then a line starting “Hidden premise:” and a line starting “Conclusion:”.',
          starter: 'Libraries should stay open late.',
          tests: [
            { name: 'Two numbered premises', count: '^\\s*\\d\\.', min: 2, flags: 'm' },
            { name: 'A line that begins “Hidden premise:”', uses: '^\\s*hidden premise:', flags: 'im' },
            { name: 'A line that begins “Conclusion:”', uses: '^\\s*conclusion:', flags: 'im' },
            { name: 'Between 25 and 120 words', words: [25, 120] },
          ],
          hints: [
            'Put each reason on its own line: “1. Students need a quiet place to study.” Then a second reason on a line starting “2.”.',
            'Ask yourself: if a service meets a real need, who should pay to keep it open? That unstated step is your hidden premise.',
          ],
          solution: '1. Students need a quiet place to study.\n2. Many students have no quiet place at home.\nHidden premise: If a public service meets a real need that people cannot meet alone, the town should fund the hours it takes to meet it.\nConclusion: Public libraries should stay open late.',
          review: 'The professor looks for numbered premises that really support the conclusion, and a hidden premise that is a value or a fact the argument needs but never states, not a repeat of a premise.',
          after: 'That is the whole method. Practice it on anything: ads, speeches, comment threads.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why test the premises of an argument instead of arguing with its conclusion?',
          look: ['premise', 'hidden', 'valid', 'steelman', 'conclusion', 'true'],
          model: 'If an argument is valid, the conclusion follows from the premises, so the only way to answer it is to show a premise is false or doubtful. That includes the hidden premise. Arguing with the conclusion alone proves nothing, and I should state the other side at its strongest first.',
        },
      },
      { say: 'Next time we use this method with Rawls and Nozick on a real policy, with real numbers.' },
    ],
    recap: [
      'To judge an argument, find the conclusion, number the premises and add the hidden premise; the fight is often there.',
      'A valid argument with one false premise proves nothing, so test the premises one at a time and not just the conclusion.',
      'Steelman the other side before you reply; attacking the person or a weak version is a mistake.',
    ],
    words: [
      { term: 'premise', means: 'a reason offered in support of a conclusion' },
      { term: 'conclusion', means: 'the claim an argument is trying to establish' },
      { term: 'hidden premise', means: 'an unstated assumption the argument needs in order to work' },
      { term: 'valid', means: 'an argument whose conclusion must be true if its premises are' },
      { term: 'strawman', means: 'refuting a weak or distorted version of someone’s view' },
      { term: 'steelman', means: 'stating an opponent’s view in its strongest form before replying' },
    ],
    homework: {
      deed: 'Take apart one real opinion piece or slogan on a page and keep it',
      how: '1. Pick a short opinion piece, editorial or campaign slogan (a local or campus paper works). 2. Write its conclusion in one line. 3. List its stated premises, numbered. 4. Write the hidden premise. 5. Mark the weakest premise and say why. 6. Write a two-sentence steelman of the other side. Keep the page.',
      link: 'https://plato.stanford.edu/entries/logic-informal/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phil302-6',
    title: 'Testing a Theory on a Real Policy',
    minutes: 14,
    goals: [
      'Work out what a policy costs a real household before arguing about it',
      'Ask what Rawls and Nozick would each need to know about the same policy',
      'Name the facts that would change your own answer',
    ],
    steps: [
      {
        say: 'At work, nobody asks you “Rawls or Nozick?” They ask whether a policy holds up. Today we test one policy against both theories.',
        board: {
          title: 'PHIL 302 · Lesson 6: A Theory on a Real Policy',
          lines: [
            'Case: a levy to pay for school lunches',
            'Step 1: who pays, who gains, how much?',
            'Step 2: what question does each theory ask?',
            'Step 3: what facts would change the answer?',
          ],
        },
      },
      {
        say: 'The case. Millbrook proposes a yearly levy of 0.5% of a home’s assessed value, to pay for free lunches for students from low-income families.',
        board: {
          title: 'Case: the Millbrook lunch levy',
          lines: [
            'Levy: 0.5% of assessed home value, every year',
            'Purpose: free school lunches for low-income students',
            'The question: should the council pass it?',
          ],
        },
      },
      { say: 'Before any theory, ask plain questions. Who pays? Who gains? How much? How would anyone know it worked? An analyst writes those answers down first.' },
      { say: 'Numbers come first. Philosophy without numbers argues about a cartoon. So begin by finding what this costs one real household.' },
      {
        solve: {
          title: 'The levy on one home',
          prompt: 'Millbrook’s levy is 0.5% of a home’s assessed value each year. A home is assessed at $240,000. How much does the levy cost that household in a year?',
          answer: 1200,
          unit: 'dollars',
          accept: ['$1,200', '1200 dollars'],
          hints: [
            '0.5% is 0.005 as a decimal.',
            'Multiply 0.005 by 240,000.',
          ],
          solution: '0.5% = 0.005. 0.005 × 240,000 = $1,200 a year, which is $100 a month.',
          after: 'Now we know what is being asked of the owner. Keep that figure in front of you.',
        },
      },
      { say: 'A hundred dollars a month is small to some households and heavy to others. Who is which? That question about fairness is already in the numbers.' },
      {
        say: 'Rawls first. Copy the questions a Rawlsian would put to the levy.',
        board: {
          title: 'The Rawlsian test',
          lines: [
            'Are equal basic liberties left intact?',
            'Does it help the least advantaged?',
            'Is the help real, or only promised?',
            'Could the worst-off do better another way?',
          ],
        },
      },
      {
        say: 'Now Nozick. His questions are about history and consent, not outcomes. Copy them too.',
        board: {
          title: 'The Nozickian test',
          lines: [
            'Did the owners acquire their property justly?',
            'Does the levy take it without their consent?',
            'Is a voluntary route possible (gifts, donations)?',
            'If past wrongs exist, is rectification owed?',
          ],
        },
      },
      {
        check: {
          ask: 'Which fact would matter MOST to a Nozickian judging the levy?',
          replies: [
            'How many students would be fed',
            'Whether the owners’ holdings were justly acquired and the levy takes them without consent',
            'How the lunches taste',
            'The average test score in town',
          ],
          right: 1,
          why: 'Nozick judges by how holdings arose and whether they are taken without consent. The number of students fed is an outcome, and outcomes are what he says do not settle justice.',
        },
      },
      { say: 'Notice the two theories ask different questions. The disagreement is not only about facts. It is also about which question is the right one to ask.' },
      { say: 'That is useful at work. When two people disagree about a policy, first find out whether they disagree about facts or about which question matters.' },
      {
        solve: {
          title: 'Which plan does the difference principle pick?',
          prompt: 'Millbrook compares three plans. Plan 1, no levy: worst-off group $28,000 a year, town average $64,000. Plan 2, the lunch levy: worst-off $31,000, average $63,000. Plan 3, a bigger levy with a new program: worst-off $30,000, average $60,000. Which does the difference principle favor? (1, 2 or 3)',
          answer: 2,
          hints: [
            'The principle ranks plans by how the worst-off fare.',
            'Compare $28,000, $31,000 and $30,000. Ignore the averages.',
          ],
          solution: 'Plan 2. The worst-off group does best there, at $31,000, against $28,000 and $30,000. The principle ignores the averages.',
          after: 'Those figures were handed to us; an analyst must find them. Rawls meant the principle for a whole society’s institutions, so this is practice.',
        },
      },
      {
        check: {
          ask: 'A critic says the lunches might not reach the neediest students. What follows for a Rawlsian?',
          replies: [
            'Nothing; good intentions are enough',
            'The case is weaker until evidence shows it reaches them, or a better design is found',
            'The levy is automatically unjust',
            'Rawls would then favor no help at all',
          ],
          right: 1,
          why: 'The difference principle is about real effects on the worst-off. If the money does not reach them, the argument loses its support, and a better design may be called for.',
        },
      },
      {
        say: 'A habit worth keeping: write down what would change your mind. If nothing could, you are not reasoning. You are defending.',
        board: {
          title: 'Before you decide',
          lines: [
            'Cost to one real household, in dollars',
            'The strongest question from each theory',
            'The facts I still do not have',
            'What would change my mind',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best “what would change my mind?” for someone who supports the levy?',
          replies: [
            'Nothing could',
            'Strong evidence that the lunches do not reach or help the intended students',
            'Hearing that someone disagrees',
            'Learning that the levy is legal',
          ],
          right: 1,
          why: 'A good test names a fact that bears on the argument’s main premise. Legality and disagreement do not touch whether the levy does what supporters say it does.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, say it in writing. Three or four sentences: what each theory says, and which you find stronger here, with its price.' },
      {
        code: {
          title: 'Two theories, one levy',
          kind: 'write',
          prompt: 'In three to six sentences, say what Rawls and Nozick would each say about Millbrook’s lunch levy, then which answer you find stronger and what it costs you.',
          starter: 'It depends.',
          tests: [
            { name: 'Mentions Rawls', uses: 'rawls', flags: 'i' },
            { name: 'Mentions Nozick', uses: 'nozick', flags: 'i' },
            { name: 'Names a cost or a problem with the view you pick', uses: '\\b(cost|costs|price|but|however|although|problem)\\b', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 140 words', words: [40, 140] },
          ],
          hints: [
            'Start with one sentence for each thinker: what question he asks about the levy.',
            'Then pick one and add what it costs: “This view is stronger because … but it …”.',
          ],
          solution: 'Rawls would ask whether the levy raises the position of the worst-off, and would support it if the lunches really reach them. Nozick would ask whether the owners’ property was justly held and whether the levy takes it without consent. I find Rawls stronger here, because a child’s hunger is not her choice. The cost is that I overrule some owners’ claim to their own money, so I need good evidence that the lunches work.',
          review: 'The professor looks for each thinker’s own question, not just a slogan, and a real cost named for the side the student picks.',
          after: 'That is what a good brief does: both questions asked, one answer chosen, its price named.',
        },
      },
      {
        note: {
          prompt: 'Which theory was harder to answer for this policy, and what fact would you most want before you decided?',
          example: 'Nozick was harder, because I do not know how Millbrook’s owners got their land. I would want data on whether the lunches reach the kids who need them.',
        },
      },
      { say: 'Next time: how a group’s way of counting votes can decide the winner before anyone votes.' },
    ],
    recap: [
      'Start with real numbers, such as a levy’s cost to one household, before arguing about the principle.',
      'Rawls asks how the worst-off fare; Nozick asks how holdings arose and whether they are taken without consent. They ask different questions.',
      'Write down what facts would change your mind; a view nothing can change is a defense, not reasoning.',
    ],
    words: [
      { term: 'levy', means: 'a tax charged for a particular purpose' },
      { term: 'assessed value', means: 'the value the local government sets on a property for tax purposes' },
      { term: 'stakeholder', means: 'a person or group who gains, loses or has a say in a decision' },
      { term: 'rectification', means: 'putting right an earlier injustice in how holdings were gained' },
      { term: 'empirical question', means: 'a question that evidence, not argument alone, must settle' },
    ],
    homework: {
      deed: 'Test one real local tax or fee against Rawls and Nozick on one page',
      how: '1. Find a real local tax, fee or program (a school levy, a transit fare, a park fee) on your city or county website. 2. Work out its cost to one household with the real figures. 3. Write what a Rawlsian and a Nozickian would each ask. 4. Say which facts you would need. 5. Write which answer you find stronger and what it costs. Keep the page.',
      link: 'https://www.usa.gov/local-governments',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phil302-7',
    title: 'Counting Votes: Same Voters, Different Winners',
    minutes: 14,
    goals: [
      'Count one set of ballots by plurality, runoff and Borda count',
      'Say when a winner is not the one most voters could accept',
      'Work out a jury-theorem probability and name its assumptions',
    ],
    steps: [
      {
        say: 'A club has to choose a project, and everyone votes. Who wins? That depends on how you count. Today you count the same ballots three ways.',
        board: {
          title: 'PHIL 302 · Lesson 7: Counting Votes',
          lines: [
            'Plurality: most first-place votes wins',
            'Runoff: drop last place, then count again',
            'Borda: 2 points for first, 1 for second, 0 for last',
            'Same voters, different winners',
          ],
        },
      },
      { say: 'In lesson 3 you met the voting cycle and Arrow’s warning. Now we use real arithmetic. The skill here is exact counting, and then asking what it means.' },
      { say: 'Why does counting matter? Clubs, boards, councils and companies all vote. Whoever picks the rule has already shaped the result, so learn to check it.' },
      { say: 'Plurality is the simplest rule: one vote each, most votes wins. A runoff adds a second round. Borda uses the whole ranking, not just first place.' },
      {
        say: 'Here are nine ballots for a club’s project: a garden (A), a library corner (B) or a mural (C). Copy them carefully.',
        board: {
          title: 'The club’s nine ballots',
          lines: [
            '4 voters: A first, B second, C last',
            '3 voters: B first, C second, A last',
            '2 voters: C first, B second, A last',
            'Total: 9 voters',
          ],
        },
      },
      {
        lab: {
          title: 'Count the club’s ballots three ways',
          at: 1,
          intro: 'Come to the round table. Jun has laid out the nine ballots in stacks. Count them three ways and compare.',
          steps: [
            {
              do: 'Count first-place votes (plurality)',
              ask: 'Which project wins by plurality?',
              replies: ['A, the garden, with 4', 'B, the library corner, with 3', 'C, the mural, with 2'],
              right: 0,
              why: 'A has 4 first-place votes, B has 3 and C has 2. Plurality picks the most first places, even without a majority.',
            },
            {
              do: 'Run a runoff of the top two, A against B',
              ask: 'Who wins A against B, if everyone keeps the order they ranked?',
              replies: ['A, with 4 votes', 'B, with 5 votes', 'It is a tie'],
              right: 1,
              why: 'The 4 voters ranking A first choose A. The other 5 rank B above A (the 3 with B first, and the 2 with C first and B second). B wins 5 to 4.',
            },
            {
              do: 'Count Borda points for B',
              see: 'B gets 1 point from each of the 4 voters ranking it second, 2 points from each of the 3 ranking it first, and 1 point from each of the 2 ranking it second: 4 + 6 + 2 = 12. A gets 8 and C gets 7.',
            },
            {
              do: 'Compare the three results',
              ask: 'What does this one set of ballots show?',
              replies: ['Different counting rules can pick different winners', 'Plurality always finds the best choice', 'Voters changed their minds'],
              right: 0,
              why: 'Plurality picked A. Runoff and Borda both picked B. Nobody’s opinion changed. Only the counting rule did.',
            },
          ],
          record: 'In your own words: which counting rule would you want if the choice affected you?',
          after: 'That is the point of Arrow’s warning: how you count is itself a choice with consequences.',
        },
      },
      { say: 'Notice something about A, the plurality winner. Five of the nine voters, more than half, rank A dead last. That should make you pause.' },
      {
        check: {
          ask: 'Five of nine voters rank A last, yet A wins by plurality. What does that suggest?',
          replies: [
            'A is the most broadly acceptable choice',
            'A can win on a loyal minority while most voters would rather avoid it',
            'The count must be wrong',
            'Plurality is always fairest',
          ],
          right: 1,
          why: 'A has the largest minority (4 of 9) but a majority ranks it last. That is a warning about plurality when there are three or more options.',
        },
      },
      {
        say: 'B is the Condorcet winner: it beats every other option in head-to-head votes. Not every election has one, as the cycle in lesson 3 showed.',
        board: {
          title: 'B against each rival',
          lines: [
            'B vs A: B wins 5 to 4',
            'B vs C: B wins 7 to 2',
            'B beats everyone head to head',
            'Plurality still chose A',
          ],
        },
      },
      {
        solve: {
          title: 'Votes after the last place drops out',
          prompt: 'In a town election 100 voters pick among three candidates. First choices: L 40, M 35, N 25. Suppose all of N’s voters rank M above L. After N is eliminated and those ballots move to their next choice, how many votes does M have?',
          answer: 60,
          hints: [
            'N has the fewest first-place votes, so N is dropped first.',
            'Add N’s 25 votes to M’s 35.',
          ],
          solution: 'N is last with 25 votes and drops out. All 25 of those ballots go to M, their next choice. M has 35 + 25 = 60, and L has 40. M wins.',
          after: 'This is how ranked-choice voting works. Maine and a number of cities use it, so check your own area.',
        },
      },
      { say: 'Two fair-sounding rules gave two different winners. Neither is a mistake. Each rewards something different: first choices, or broad acceptability.' },
      { say: 'So a careful analyst reports the rule with the result. “B won under a runoff, A under plurality” is honest. “B won” alone hides a choice.' },
      {
        check: {
          ask: 'Which rule gives the most weight to how voters rank their second and third choices?',
          replies: [
            'Plurality',
            'A single winner-take-all vote on first choices',
            'The Borda count',
            'A coin toss',
          ],
          right: 2,
          why: 'Borda counts every rank, so second choices matter. Plurality looks only at first choices, and the other two options ignore rankings entirely.',
        },
      },
      {
        say: 'Back to Condorcet’s jury idea. If each voter is right with chance p, you can compute how often a majority is right. Copy the formula for three voters.',
        board: {
          title: 'Majority of three, each right with chance p',
          lines: [
            'Exactly two right: 3 × p² × (1 − p)',
            'All three right: p³',
            'Majority right = the two added together',
          ],
        },
      },
      {
        solve: {
          title: 'A jury of three',
          prompt: 'Three voters each independently choose the right option with probability 0.7. The majority is right if at least two are right. Use 3 × p² × (1 − p) + p³. What is the probability that the majority is right? (Three decimal places.)',
          answer: 0.784,
          tolerance: 0.002,
          hints: [
            'p² = 0.49, and 1 − p = 0.3, so 3 × 0.49 × 0.3 = 0.441.',
            'p³ = 0.343. Add the two parts.',
          ],
          solution: '3 × 0.49 × 0.3 = 0.441. p³ = 0.7 × 0.7 × 0.7 = 0.343. Together 0.441 + 0.343 = 0.784, so the majority is right 78.4% of the time, up from 70% for one voter.',
          after: 'The group is more reliable than one person. But only if the assumptions hold.',
        },
      },
      {
        check: {
          ask: 'Which would break the jury theorem’s assumptions in a real election?',
          replies: [
            'Voters decide independently',
            'Voters are each better than a coin flip',
            'Most voters copy one persuasive influencer',
            'There are only two options',
          ],
          right: 2,
          why: 'The theorem needs independent voters who are each likelier right than wrong. If most simply copy one source, the group is only as reliable as that source.',
        },
      },
      { say: 'So when you read that a group “chose” something, ask how it counted, who set the rule and whether a different rule would have chosen otherwise.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why can the same ballots produce different winners, and why does that matter for a group’s decisions?',
          look: ['plurality', 'runoff', 'Borda', 'rule', 'winner', 'ballots'],
          model: 'Each counting rule gives weight to different things: plurality counts only first choices, runoff drops the weakest and recounts, Borda counts every rank. So the same ballots can produce different winners, which means the choice of rule shapes the result and a group should pick its rule before it knows who benefits.',
        },
      },
      { say: 'Next time: laws that limit liberty, and how to test them one question at a time.' },
    ],
    recap: [
      'Plurality, runoff and the Borda count can pick different winners from the very same ballots; the rule is itself a choice.',
      'A plurality winner can be one most voters rank last; the Condorcet winner beats every rival head to head, if there is one.',
      'The jury theorem gives a group a better chance than one person, but only for independent voters who are each likelier right than wrong.',
    ],
    words: [
      { term: 'plurality', means: 'winning with the most first-place votes, even without a majority' },
      { term: 'runoff', means: 'a second count among the leaders, or after the last place is dropped' },
      { term: 'Borda count', means: 'a method that gives points for each rank and adds them up' },
      { term: 'Condorcet winner', means: 'the option that beats every other in head-to-head votes' },
      { term: 'ranked-choice voting', means: 'a ballot where voters rank candidates and last place is dropped round by round' },
    ],
    homework: {
      deed: 'Hold a tiny ranked vote with friends and count it three ways',
      how: '1. Ask 5 to 9 people (friends, family, a club) to rank three options, such as a place to eat or a movie, on paper. 2. Count by plurality. 3. Count the runoff. 4. Count the Borda points. 5. Write down whether the winners differ and which result you would call fairest. Keep the tally sheet.',
      link: 'https://plato.stanford.edu/entries/voting-methods/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phil302-8',
    title: 'Liberty, Harm and Protest: Testing a Law',
    minutes: 13,
    goals: [
      'Run five questions on any law that limits liberty',
      'Tell harm to others apart from harm to oneself, and soft from hard paternalism',
      'Judge a protest in two steps: does it fit the form, and is the cause serious',
    ],
    steps: [
      {
        say: 'Laws take away small freedoms every day. Some are easy to defend and some are not. Today you get five questions to test any of them.',
        board: {
          title: 'PHIL 302 · Lesson 8: Testing a Law',
          lines: [
            '1. What freedom does it limit?',
            '2. What harm is it for, and to whom?',
            '3. Is there evidence it works?',
            '4. Is there a less restrictive way?',
            '5. Who bears the cost, and is that fair?',
          ],
        },
      },
      { say: 'Recall Berlin: negative liberty is freedom from interference. Today’s five questions turn that idea into a tool you can use on a real law.' },
      {
        say: 'John Stuart Mill gave the key rule in On Liberty, in 1859. Copy it in plain words.',
        board: {
          title: 'Mill’s harm principle (1859)',
          lines: [
            'Power over a person, against his will, is justified',
            'to prevent harm to others',
            'It is not justified merely for his own good',
          ],
        },
      },
      { say: 'That is why question two asks “harm to whom?” Harm to others can justify a law. Harm only to the chooser is the hard case: paternalism.' },
      { say: 'Mill did not say people never err. He said the person living the life usually knows it best, and that adults learn by choosing, including badly.' },
      {
        lab: {
          title: 'Two park rules',
          at: 1,
          intro: 'Come to the round table. Jun has two rules a city council is considering. Run the five questions on each.',
          steps: [
            {
              do: 'Read rule one: no smoking near the playground',
              see: 'The council wants to protect the children who play there. Smoke drifts to people nearby, though outdoors it is thinner than in a closed room.',
            },
            {
              do: 'Ask question two: harm to whom?',
              ask: 'Under Mill’s harm principle, is the playground rule an easier case or a harder one?',
              replies: ['Easier: it protects other people, not only the smoker', 'Harder: it only protects the smoker', 'The harm principle never allows any law'],
              right: 0,
              why: 'The rule aims to prevent harm to bystanders, which is what the harm principle allows. That makes it an easier case than a rule protecting only the chooser.',
            },
            {
              do: 'Read rule two: adult cyclists must wear helmets',
              see: 'Here the person protected is mainly the rider. Supporters point to public costs of crashes. Opponents say choosing a risk for yourself is part of liberty.',
            },
            {
              do: 'Ask question four: a less restrictive way?',
              ask: 'Which option limits liberty less than a fine?',
              replies: ['A free helmet giveaway and a safety campaign', 'A larger fine', 'A jail term'],
              right: 0,
              why: 'Offering help and information leaves the choice with the rider. If a gentler tool reaches the goal, the heavier one limits liberty for nothing.',
            },
          ],
          record: 'In your own words: which of the two rules is easier to defend, and why?',
          after: 'The same five questions work on rules at school, at work and on the road.',
        },
      },
      {
        say: 'Philosophers split paternalism in two. Copy the difference.',
        board: {
          title: 'Two kinds of paternalism',
          lines: [
            'Soft: help someone whose choice is not fully informed or free',
            'Example: a warning label on a risky product',
            'Hard: override a choice that is informed and free',
            'Example: banning adults from a risk they understand',
          ],
        },
      },
      {
        check: {
          ask: 'A law requires clear nutrition labels so buyers know what they are choosing. Which kind of rule is it closest to?',
          replies: [
            'Hard paternalism: it overrides the buyer',
            'Soft paternalism: it helps the buyer choose and does not override the choice',
            'Not a limit on anyone’s liberty at all',
            'A rule to prevent harm to others',
          ],
          right: 1,
          why: 'A label improves the information behind a choice and leaves the choice alone. That is much milder than banning the product. It does bind the sellers, who must print it, but it leaves the buyer free.',
        },
      },
      { say: 'Protest has its own test. Recall lesson 4: public, nonviolent, conscientious, and ready to accept the penalty. Rawls added two more conditions.' },
      {
        say: 'Copy the checklist. It gives you two separate questions: does the act fit the form, and is the cause serious?',
        board: {
          title: 'Is it civil disobedience?',
          lines: [
            'Public, not secret',
            'Nonviolent',
            'Accepts the legal penalty',
            'Aimed at a serious, clear injustice',
            'Ordinary appeals tried first, in good faith',
          ],
        },
      },
      { say: 'A case. A group stays seated in the council chamber after a vote and waits to be arrested. They had already testified at three hearings.' },
      {
        check: {
          ask: 'Does the seated group fit the form of civil disobedience?',
          replies: [
            'No, because any law-breaking is violence',
            'Mostly yes; the open question is whether the cause is serious enough',
            'No, because they should have hidden who they are',
            'Yes, because the council is always wrong',
          ],
          right: 1,
          why: 'They are public, nonviolent, accept arrest and tried ordinary appeals first. Whether the injustice is serious is a separate question that people will still dispute.',
        },
      },
      { say: 'See the two parts. People argue about “is it civil disobedience?” when they really mean “is the cause good?” Say which question you are arguing about.' },
      {
        check: {
          ask: 'Why does question four ask whether there is a less restrictive way?',
          replies: [
            'Because if a gentler tool reaches the goal, a heavier one limits liberty for nothing',
            'Because laws should never limit anything',
            'Because gentler tools are always cheaper',
            'Because the harm principle forbids all fines',
          ],
          right: 0,
          why: 'Any limit on liberty needs a reason. If a milder step does the same job, the extra limit has no reason behind it.',
        },
      },
      { pause: PAUSE },
      { say: 'Now you try. Take a new rule and run questions two, three and four on it, in your own words.' },
      {
        code: {
          title: 'Run the questions on a new rule',
          kind: 'write',
          prompt: 'A city bans selling sugary drinks over 16 ounces. In 50 to 130 words, answer question 2 (harm to whom?), question 3 (what evidence would you want?) and question 4 (a less restrictive way?).',
          starter: 'This rule is bad.',
          tests: [
            { name: 'Says who is harmed', uses: '\\bharm', flags: 'i' },
            { name: 'Names the evidence you would want', uses: '\\b(evidence|data|study|studies)\\b', flags: 'i' },
            { name: 'Offers a less restrictive way', uses: '(less restrictive|instead|alternative|gentler)', flags: 'i' },
            { name: 'Between 50 and 130 words', words: [50, 130] },
          ],
          hints: [
            'Who is harmed by a big sugary drink, mostly: the buyer, or others? Say which.',
            'Think of milder tools: labels, price signals, education, smaller default sizes. Then say what evidence would show whether the ban works.',
          ],
          solution: 'The main harm falls on the buyer through health problems, with some public costs, so this is a harder case than protecting bystanders. I would want evidence that people really drink less under the ban, not just that they refill. A less restrictive way would be calorie labels and a campaign, which leave the choice with the buyer. If those worked, the ban would limit liberty for little gain.',
          review: 'The professor looks for harm to the right party, a named kind of evidence and at least one gentler alternative, with no moralizing.',
          after: 'Good. You can now ask the right questions of almost any rule you are handed.',
        },
      },
      {
        note: {
          prompt: 'Pick one rule that limits you right now (school, work, road, home). Which of the five questions does it answer worst?',
          example: 'The parking rule at my job. It never says what harm it prevents or whether a gentler rule would work.',
        },
      },
      { say: 'Next, Unit 3. We leave the seminar table and look at how people are paid to do this work.' },
    ],
    recap: [
      'Test a law with five questions: the freedom limited, the harm and to whom, the evidence, a less restrictive way, and who bears the cost.',
      'Harm to others can justify a law; harm only to the chooser is paternalism, soft if it helps the choice and hard if it overrides it.',
      'Judge a protest in two steps: does it fit the form of civil disobedience, and is the cause serious enough? Keep the two apart.',
    ],
    words: [
      { term: 'harm principle', means: 'Mill’s rule that power over a person is justified to prevent harm to others' },
      { term: 'paternalism', means: 'limiting someone’s freedom for their own good' },
      { term: 'soft paternalism', means: 'stepping in only where a choice is not fully informed or free' },
      { term: 'hard paternalism', means: 'overriding a choice that is informed and free' },
      { term: 'less restrictive alternative', means: 'a gentler way of reaching the same goal' },
    ],
    homework: {
      deed: 'Run the five questions on one real rule near you and write one page',
      how: '1. Choose a real rule you live under (a campus policy, a town ordinance, a workplace rule). 2. Write the five questions down the page. 3. Answer each in a sentence or two, finding one real fact if you can. 4. Write whether you would keep the rule, change it or drop it, and why. Keep the page.',
      link: 'https://plato.stanford.edu/entries/paternalism/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phil302-9',
    title: 'The One-Page Policy Memo',
    minutes: 13,
    goals: [
      'Lay out a policy memo with the bottom line first',
      'Turn a total cost into a cost per resident',
      'Say plainly what you do not know',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. People are paid to use this subject: staffers, analysts, advocates. Their daily tool is a short memo, so you write one today.',
        board: {
          title: 'PHIL 302 · Lesson 9: The Policy Memo',
          lines: [
            'Case: should the library stay open late?',
            'You work for a city councilmember',
            'The vote is Thursday; she has two minutes',
          ],
        },
      },
      { say: 'The case. Your boss, a city councilmember, stops you in the hall. Should the library stay open until 9 on weeknights? The vote is Thursday.' },
      { say: 'She will not read ten pages. A memo is a decision tool for a busy reader. The standard shape is the bottom line first, then the reasons.' },
      {
        say: 'Government offices call this “bottom line up front.” Copy the layout. You will see it in city halls, nonprofits and companies alike.',
        board: {
          title: 'The one-page memo',
          lines: [
            'Heading: To, From, Date, Re',
            'Bottom line: your recommendation, in 2 or 3 sentences',
            'Background: what is known, with sources',
            'Options and what each costs',
            'What we do not know',
          ],
        },
      },
      { say: 'The tools are plain: a word processor for the memo, a spreadsheet (Excel or Google Sheets) for costs. City budgets are public, and many are online.' },
      {
        say: 'Costs first. The library says each open hour costs $120 in staff and utilities. Copy the plan, and keep every figure with its source.',
        board: {
          title: 'The late-hours plan, in numbers',
          lines: [
            'Two more hours a night',
            'Four nights a week, 50 weeks a year',
            'Each open hour costs $120 (library’s estimate)',
            'Town population: 80,000',
          ],
        },
      },
      {
        solve: {
          title: 'The yearly cost of the extra hours',
          prompt: 'Two extra hours a night, four nights a week, 50 weeks a year, at $120 for each open hour. What is the cost for the year?',
          answer: 48000,
          unit: 'dollars',
          accept: ['$48,000', '48000 dollars'],
          hints: [
            'First count the extra hours in a year: 2 × 4 × 50.',
            'Then multiply those 400 hours by $120.',
          ],
          solution: '2 hours × 4 nights × 50 weeks = 400 extra hours. 400 × $120 = $48,000 a year.',
          after: 'That is the number the council will see. Now make it mean something to a voter.',
        },
      },
      { say: 'A total alone says little. Divide it by the people it serves. Memos turn totals into per-person terms, because that is how voters feel a cost.' },
      {
        solve: {
          title: 'Cost per resident',
          prompt: 'The town has 80,000 residents. The extra hours cost $48,000 a year. What is the cost per resident per year?',
          answer: 0.6,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$0.60', '60 cents', '0.60'],
          hints: [
            'Divide the total by the number of residents.',
            '48,000 ÷ 80,000.',
          ],
          solution: '$48,000 ÷ 80,000 residents = $0.60 per resident per year, about 60 cents.',
          after: 'Sixty cents a person. A fair way to present it, as long as you also say who gets the benefit.',
        },
      },
      {
        say: 'Now the values. Your Unit 1 theories help you list them. Each line on this board is a question a councilmember can answer.',
        board: {
          title: 'Values in tension',
          lines: [
            'Who gains? Students with no quiet place at home',
            'Who pays? All taxpayers, about 60 cents each',
            'Does it reach the worst-off? Check who actually uses it',
            'Is there a cheaper way? Fewer nights, a pilot',
          ],
        },
      },
      { say: 'You may have a view. A staffer states the options fairly first, then recommends and says why. Never bury an option the boss may dislike.' },
      {
        check: {
          ask: 'What belongs in the first lines of the memo?',
          replies: [
            'The history of the library',
            'A list of every person who called the office',
            'Your recommendation, its cost and the decision needed by Thursday',
            'A long quote from a philosopher',
          ],
          right: 2,
          why: 'The reader may stop after three sentences, so the first lines carry what she needs to act on. Background and detail come after that.',
        },
      },
      { say: 'Honesty about gaps is standard. “We do not yet know how many students would use late hours” is a strong sentence. A guess dressed up as fact is not.' },
      {
        check: {
          ask: 'The library tried a one-week pilot, and 200 students came. Which sentence is honest?',
          replies: [
            'Hundreds of students will use the hours every night',
            'The pilot proves the program works',
            'About 200 students came during a one-week pilot; use over a full year may differ',
            'Nobody will use the late hours',
          ],
          right: 2,
          why: 'It reports the fact, says how small the sample was and admits the uncertainty. The others claim more than one week of data can show.',
        },
      },
      { say: 'A staff memo can often be requested by the public under public records laws; check your state. Write nothing you would not defend.' },
      {
        check: {
          ask: 'You favor late hours. How should the memo treat the option to leave hours as they are?',
          replies: [
            'Leave it out, so the council is not confused',
            'State it fairly, with its own cost and who it serves, then give your recommendation',
            'Mention it only to criticize it',
            'List it last, without any numbers',
          ],
          right: 1,
          why: 'The reader needs every real option, fairly stated, to decide. A memo that hides one is advocacy dressed as analysis, and it breaks trust when found out.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the part she reads first. Keep it short and exact, and include one thing you do not know.' },
      {
        code: {
          title: 'The bottom line',
          kind: 'write',
          prompt: 'Write the “bottom line” of the memo in 40 to 90 words. Recommend a choice, mention the $48,000 cost, say a decision is needed by Thursday, and name one thing you do not know.',
          starter: 'The library should probably stay open.',
          tests: [
            { name: 'Gives a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Names the $48,000 cost', uses: '48,000' },
            { name: 'Mentions the Thursday vote', uses: 'thursday', flags: 'i' },
            { name: 'Admits what is unknown', uses: '(do not|don’t|doesn’t|does not|not yet) know|unknown|unclear|uncertain', flags: 'i' },
            { name: 'Between 40 and 90 words', words: [40, 90] },
          ],
          hints: [
            'Start with “I recommend …” so the reader sees your answer at once. Then give the cost.',
            'Finish with a gap: “We do not yet know how many …”. State when the vote is.',
          ],
          solution: 'I recommend a one-semester pilot of the late hours, at a cost of $48,000 a year if made permanent, about 60 cents per resident. The council must decide by Thursday. The hours would help students who lack a quiet place at home. We do not yet know how many students would use them across a full year, so a pilot lets the council find out before it commits.',
          review: 'The professor looks for the recommendation first, the cost and the deadline stated, and a real gap named without hedging the rest.',
          after: 'That is a memo’s first paragraph. Everything below it only supports it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a memo put the bottom line first, and why admit what you do not know?',
          look: ['bottom line', 'reader', 'recommend', 'unknown', 'options', 'honest'],
          model: 'The reader is busy and may stop early, so the first lines must hold the recommendation, the cost and the decision needed. Saying what you do not know is honest and tells the reader how much weight to put on each claim. It is also what keeps the memo trusted.',
        },
      },
      { say: 'Next, a different document: a proposed rule, and how a citizen or a staffer answers it.' },
    ],
    recap: [
      'A policy memo puts the bottom line first: recommendation, cost and the decision needed, then background, options and unknowns.',
      'Turn a total into a per-person figure, such as $48,000 over 80,000 residents, and state who gains as well as who pays.',
      'State every real option fairly and say what you do not know; a staff memo may become public.',
    ],
    words: [
      { term: 'memo', means: 'a short document that tells a busy reader what to decide and why' },
      { term: 'bottom line up front', means: 'putting the recommendation in the first lines, before the reasons' },
      { term: 'stakeholder', means: 'a person or group who gains, loses or has a say in a decision' },
      { term: 'per capita', means: 'per person, found by dividing a total by the number of people' },
      { term: 'public records law', means: 'a law letting the public request many government documents' },
    ],
    homework: {
      deed: 'Write a one-page memo to a decision-maker you could really send',
      how: '1. Pick a small real decision (a club budget, a campus bus schedule, a library’s hours). 2. Find one public number in a real document. 3. Write the headings: To, From, Date, Re. 4. Write the bottom line, then options with costs, and what you do not know. 5. Work out a cost per person. 6. Keep it to one page and save it as a file.',
      link: 'https://www.usa.gov/local-governments',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phil302-10',
    title: 'Reading a Bill, Answering a Rule',
    minutes: 14,
    goals: [
      'Tell a statute from a regulation and say who writes each',
      'Follow a bill through Congress, with real vote counts',
      'Write the opening of a useful public comment',
    ],
    steps: [
      {
        say: 'Advocates and staffers spend a lot of time on two documents: a bill, and a proposed rule. Today you learn to read both and to answer one.',
        board: {
          title: 'PHIL 302 · Lesson 10: A Bill, A Rule',
          lines: [
            'Statute: a law passed by a legislature',
            'Regulation: a rule an agency writes under a statute',
            'Public comment: how citizens answer a proposed rule',
          ],
        },
      },
      { say: 'The case. You work for a tenants’ rights nonprofit. A federal agency proposes a rule on how rental fees must be shown. Your director wants a reply.' },
      {
        say: 'First, where law comes from. In the U.S., a bill is introduced, goes to a committee, then to a floor vote, and the same text must pass both chambers.',
        board: {
          title: 'How a bill becomes a statute',
          lines: [
            '1. A member introduces the bill',
            '2. A committee studies it, may amend it, and votes',
            '3. The House and the Senate each pass the same text',
            '4. The President signs it or vetoes it',
            '5. Congress may override a veto: two-thirds of each chamber',
          ],
        },
      },
      { say: 'The tool is congress.gov, from the Library of Congress. It is free and shows a bill’s text, status and votes. Read the bill itself, not news of it.' },
      { say: 'A statute usually sets a goal in general words. An agency then writes the detailed rules. That is a regulation, and it has the force of law.' },
      { say: 'This matters for your work. If you want to change how a law works day to day, the rulemaking may be a better place to speak than the legislature.' },
      {
        check: {
          ask: 'Congress passes a law telling an agency to protect clean drinking water. Who writes the detailed limits on each pollutant?',
          replies: [
            'The President alone, with no agency',
            'The agency, through the rulemaking process, under the statute',
            'The Supreme Court',
            'Each citizen, by voting on every number',
          ],
          right: 1,
          why: 'Statutes set goals and powers. Agencies fill in the details through rulemaking, and courts can review whether the rule fits the statute.',
        },
      },
      {
        say: 'A proposed rule is published in the Federal Register, with a deadline for comments. You send yours through regulations.gov. Copy the stages.',
        board: {
          title: 'Rulemaking in short',
          lines: [
            'Agency publishes a proposed rule (Federal Register)',
            'Public comment period, often 30 to 60 days',
            'Agency reads the comments, may change the rule',
            'Final rule is published and takes effect later',
          ],
        },
      },
      { say: 'Here is Locke in modern form. Notice and comment is a small, real way for the governed to speak before a rule binds them. It is a piece of consent.' },
      {
        solve: {
          title: 'Overriding a veto',
          prompt: 'Assume all 435 House seats are filled and every member votes. How many yes votes does the House need to override a presidential veto? (Two-thirds.)',
          answer: 290,
          hints: [
            'Two-thirds of 435 is 435 × 2 ÷ 3.',
            '435 ÷ 3 = 145, so two-thirds is 2 × 145.',
          ],
          solution: '435 ÷ 3 = 145, and 2 × 145 = 290. The Senate must pass it by two-thirds as well, which is 67 of 100 if all senators vote.',
          after: 'That high bar is why most vetoes stand. Worth knowing before you promise a client a law.',
        },
      },
      {
        say: 'A comment is not a vote. Agencies look for facts and arguments they had not considered, and must respond to significant points. Copy what works.',
        board: {
          title: 'A comment that gets read',
          lines: [
            'Say who you are and why you care, briefly',
            'Cite the exact section you mean',
            'State your position: support, oppose or change',
            'Give a reason and evidence, not just feeling',
            'Say exactly what you would change',
          ],
        },
      },
      {
        check: {
          ask: 'Which comment will an agency find most useful?',
          replies: [
            '“This rule is terrible. Withdraw it.”',
            'The same form letter, sent a thousand times',
            '“Section 3 hides the fee. A renter I know paid $75 over the ad. I urge a total price.”',
            'A long personal attack on the agency’s director',
          ],
          right: 2,
          why: 'It cites a section, gives a specific fact and asks for a specific change. Agencies tend to treat identical form letters as one idea, and an attack tells them nothing.',
        },
      },
      { say: 'Two cautions. Comments are generally public, so leave out private details such as your health or exact address. And only claim facts you can back up.' },
      {
        check: {
          ask: 'Your own landlord charged you a hidden fee. Which part belongs in a public comment?',
          replies: [
            'Your full address and phone number',
            'The fact that you were charged an undisclosed fee, and its amount, without private details',
            'A guess about what other landlords do',
            'Nothing, since a comment is only a vote',
          ],
          right: 1,
          why: 'A specific personal experience is real evidence. Keep private details out, and do not turn a guess about others into a claim of fact.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the opening of a real comment. Stay specific and calm. The desk will check that the parts are there.' },
      {
        code: {
          title: 'Open a public comment',
          kind: 'write',
          prompt: 'Write the opening of a public comment (60 to 150 words) on the proposed fee rule. Cite a section, say “I support” or “I urge”, give a reason with “because”, and ask for one specific change.',
          starter: 'I think the rule is bad.',
          tests: [
            { name: 'Cites a section', uses: '\\bsection\\b|§', flags: 'i' },
            { name: 'States a position (I support, I oppose, I urge)', uses: '\\bI (support|oppose|urge|recommend|ask)\\b', flags: 'i' },
            { name: 'Gives a reason with “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Between 60 and 150 words', words: [60, 150] },
          ],
          hints: [
            'Begin with who you are in a clause, then “I support Section 3 because …”.',
            'End with the change you want: “I urge the agency to require …”.',
          ],
          solution: 'I work with renters at a tenants’ nonprofit. I support the intent of Section 3 because renters often discover fees only after applying. I urge the agency to require a single total monthly price, including every mandatory fee, at the start of the listing. In our experience, renters who see the full price early can compare apartments fairly, and honest landlords are not undercut by those who hide charges.',
          review: 'The professor looks for a cited section, a clear position, a reason that is evidence and not feeling, and one specific change.',
          after: 'That is a comment an agency can use. Real ones have more detail, but the shape is this.',
        },
      },
      {
        note: {
          prompt: 'Name one rule or law near you that you know little about. Where would you find its actual text, and who wrote it?',
          example: 'The campus parking rules. I would find the text on the university site, and the campus police wrote them under a board policy.',
        },
      },
      { say: 'Next: the room where these decisions get argued, and how to run it fairly.' },
    ],
    recap: [
      'A statute is passed by a legislature; a regulation is a detailed rule an agency writes under it.',
      'A bill needs both chambers and the President’s signature; a veto override takes two-thirds of each, 290 of 435 in the House.',
      'A useful comment cites a section, takes a position, gives evidence and asks for a specific change; it is not a vote.',
    ],
    words: [
      { term: 'statute', means: 'a law passed by a legislature' },
      { term: 'regulation', means: 'a detailed rule written by an agency under a statute' },
      { term: 'Federal Register', means: 'the daily publication of proposed and final federal rules' },
      { term: 'public comment', means: 'a statement the public may send to an agency about a proposed rule' },
      { term: 'veto override', means: 'a two-thirds vote of each chamber to pass a law over a veto' },
    ],
    homework: {
      deed: 'Find a real proposed rule and draft a comment on it',
      how: '1. Go to regulations.gov and search for a proposed rule on a topic you know about, one still open for comment. 2. Read the summary and one section. 3. Write a comment of 100 to 200 words using the board’s five parts. 4. Save it as a file. Send it only if you are sure of your facts and have left out private details.',
      link: 'https://www.regulations.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phil302-11',
    title: 'Running a Fair Public Meeting',
    minutes: 14,
    goals: [
      'Set ground rules and time limits that treat speakers equally',
      'Ask for reasons that people of any view could weigh',
      'Write a neutral summary after a divided meeting',
    ],
    steps: [
      {
        say: 'Decisions about housing, schools and parks are argued in meetings. Someone has to run them fairly. Today you are that person.',
        board: {
          title: 'PHIL 302 · Lesson 11: A Fair Meeting',
          lines: [
            'Case: a four-story apartment building near a park',
            'The neighbors are divided',
            'You are the facilitator, not a side',
          ],
        },
      },
      { say: 'The case. A neighborhood association must answer a developer’s plan for a four-story apartment building by the park. Opinions run hot, and you chair.' },
      {
        say: 'A facilitator’s job is not to win. It is to make sure the decision comes out of a fair process, so that even people who lose can say they were heard.',
        board: {
          title: 'The chair’s three promises',
          lines: [
            'Everyone is held to the same rules',
            'Every side gets a real chance to speak',
            'The result is reported honestly',
          ],
        },
      },
      { say: 'Fair process matters even to the winners. A decision from a rigged meeting is fragile, and nobody will trust the next meeting you run.' },
      {
        say: 'Real facilitators use plain tools: an agenda, ground rules and a sign-up sheet. Copy the kit.',
        board: {
          title: 'The facilitator’s kit',
          lines: [
            'Agenda posted before the meeting',
            'Ground rules: respond to ideas, not to people',
            'A time limit for each speaker, the same for all',
            'A sign-up sheet, and a way to hear from absent people',
            'Minutes or a summary afterward',
          ],
        },
      },
      { say: 'For formal votes, many clubs use Robert’s Rules of Order, first published in 1876. A member moves, another seconds, then all discuss and vote.' },
      { say: 'If you chair a public body, like a council or school board, your state’s open meetings law applies. Details differ, so check before you run one.' },
      {
        solve: {
          title: 'How many speakers fit',
          prompt: 'Public comment gets 60 minutes. Each speaker gets 3 minutes, plus 30 seconds to change places at the microphone. How many speakers can be heard in the hour?',
          answer: 17,
          hints: [
            'Each speaker takes 3 minutes and 30 seconds in all, which is 3.5 minutes.',
            'Divide 60 by 3.5 and round down; a speaker cannot be cut in half.',
          ],
          solution: '3 minutes + 0.5 minute = 3.5 minutes each. 60 ÷ 3.5 = 17.1, so 17 speakers fit (17 × 3.5 = 59.5 minutes).',
          after: 'Do this sum before the meeting. If 40 people sign up, you must decide fairly what to do.',
        },
      },
      {
        say: 'There is a deeper idea here. Rawls called it public reason: give reasons that fellow citizens of any belief could weigh. Copy the contrast.',
        board: {
          title: 'Reasons others can weigh',
          lines: [
            'Public-spirited: traffic, noise, rents, jobs, park shade',
            'Not persuasive to others: “I do not like those people”',
            'Not persuasive to others: “My group always loses”',
            'Ask: what is your reason, and what would change it?',
          ],
        },
      },
      {
        lab: {
          title: 'Run the hearing',
          at: 1,
          intro: 'Come to the round table. Jun is playing the audience. You are in the chair. Make the fair call at each step.',
          steps: [
            {
              do: 'Open the meeting with ground rules',
              see: 'You post the agenda, set a 3-minute limit for every speaker and one rule: respond to ideas, not to people. A sign-up sheet sits by the door.',
            },
            {
              do: 'The first speaker runs long',
              ask: 'She is at five minutes and others are waiting. What is the fair move?',
              replies: ['Thank her, point to the shared limit, and offer to take written comments', 'Let her finish because she feels strongly', 'Cut her microphone without a word'],
              right: 0,
              why: 'The limit works only if it applies to everyone. Offering written comments respects her without taking time from the others.',
            },
            {
              do: 'Look at the sign-up sheet',
              see: 'Everyone on it lives near the site. A renter from across town, who may need the housing, did not sign up and may not know about the meeting.',
            },
            {
              do: 'Decide how to widen the room',
              ask: 'What most improves the fairness of this hearing?',
              replies: ['Invite comments by email and ask who is not in the room', 'Count only the people present', 'End the meeting early'],
              right: 0,
              why: 'People who cannot attend, or did not hear of it, still have a stake. Widening the channels makes the process fairer, whatever the outcome.',
            },
            {
              do: 'Plan the order of votes on three motions',
              ask: 'Why does the order of votes on three motions matter?',
              replies: ['When majorities can cycle, the order can decide the winner', 'It never matters', 'Only the first motion is ever counted'],
              right: 0,
              why: 'You met the cycle in lesson 3. Whoever sets the agenda can set the outcome, so a fair chair announces the order in advance and does not rig it.',
            },
          ],
          record: 'In your own words: which fair-process rule would matter most to you if you were on the losing side?',
          after: 'That is what facilitators do all day: protect the process so the result can be trusted.',
        },
      },
      { say: 'Tocqueville warned in 1835 of the tyranny of the majority, and Mill echoed him. A fair meeting protects minority voices, even when they will lose.' },
      {
        check: {
          ask: 'A speaker says, “You only oppose this because you own a house here.” What should the chair do?',
          replies: [
            'Let it pass; everyone can say what they like',
            'Remind the room to respond to ideas, and invite the speaker to address the argument',
            'Ban the speaker from all future meetings',
            'Agree with the speaker, to calm the room',
          ],
          right: 1,
          why: 'The ground rule exists for this. The chair applies it calmly and evenly, and redirects to the argument. It is not a punishment, and the chair takes no side.',
        },
      },
      {
        check: {
          ask: 'The most senior member keeps speaking out of turn. Which response best protects fairness?',
          replies: [
            'Let him, because he has more experience',
            'Apply the same turn-taking rule to him, politely and openly',
            'Ignore him and hope he stops',
            'Ask the quiet members to leave',
          ],
          right: 1,
          why: 'A rule that bends for the powerful is not a rule. Applying it to everyone, in the open, keeps the process trusted.',
        },
      },
      { pause: PAUSE },
      { say: 'After the meeting comes the summary. Neutral writing is a skill. Report what each side said, fairly, and what happens next.' },
      {
        code: {
          title: 'The neutral summary',
          kind: 'write',
          prompt: 'Write a summary email of 60 to 140 words after the hearing. Thank people, say what “some residents” said, what “others” said, and the next step. Use no loaded words such as obviously or ridiculous.',
          starter: 'The meeting went badly.',
          tests: [
            { name: 'Thanks the participants', uses: '\\bthank', flags: 'i' },
            { name: 'Reports what some residents said', uses: '\\bsome (residents|neighbors|speakers|people)\\b', flags: 'i' },
            { name: 'Reports what others said', uses: '\\bothers\\b', flags: 'i' },
            { name: 'Names a next step', uses: '\\bnext\\b', flags: 'i' },
            { name: 'Uses no loaded words', lacks: '\\b(obviously|ridiculous|absurd|clearly wrong|idiots?)\\b', flags: 'i' },
            { name: 'Between 60 and 140 words', words: [60, 140] },
          ],
          hints: [
            'Start with thanks, then “Some residents said …” and “Others said …”, giving each side its best reason.',
            'End with the next step: when the council votes and how to send more comments.',
          ],
          solution: 'Thank you to everyone who came to Tuesday’s hearing on the proposed apartment building. Some residents said the building would add much-needed homes near transit and jobs. Others said it would bring more traffic and shade the park. Several speakers asked for a smaller building and a traffic study. The next step is a council vote on the fifteenth. We welcome written comments until then, and we will post these notes on the association’s page.',
          review: 'The professor looks for each side stated in its own best terms, no side favored by wording, and one clear next step.',
          after: 'That email could go to the whole neighborhood. Both sides would recognize themselves in it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a facilitator make a divided meeting fair without taking a side?',
          look: ['rules', 'equal', 'time', 'reasons', 'minority', 'process', 'summary'],
          model: 'The facilitator sets the same ground rules and time limits for everyone, applies them evenly, widens who can take part, asks for reasons others could weigh, and reports each side fairly afterward. The aim is a process that even the losers can accept as fair.',
        },
      },
      { say: 'Notice the chair never said which side was right. Neutrality is not having no view. It is keeping your view out of the way of the process.' },
      { say: 'Next: honesty in the work itself, when someone wants you to prove a conclusion they already chose.' },
    ],
    recap: [
      'A fair meeting runs on an agenda, ground rules and one time limit for all, plus a way to hear people who are not in the room.',
      'Ask for reasons fellow citizens of any belief could weigh (Rawls’s public reason), and protect minority voices.',
      'Whoever sets the order of votes can shape the winner; announce it in advance. Close with a neutral summary of each side.',
    ],
    words: [
      { term: 'facilitator', means: 'the person who runs a meeting fairly without taking a side' },
      { term: 'ground rules', means: 'agreed rules about how people will speak and treat each other' },
      { term: 'public reason', means: 'reasons that fellow citizens of any belief could weigh' },
      { term: 'tyranny of the majority', means: 'the danger that a majority overrides a minority’s basic interests' },
      { term: 'open meetings law', means: 'a state law that requires many public bodies to meet in public' },
    ],
    homework: {
      deed: 'Watch one real public meeting and write a neutral summary',
      how: '1. Watch part of a real city council, school board or neighborhood meeting, in person or from a posted video (many are free online). 2. Note the time limits, how many people spoke, and one reason you thought was public-spirited. 3. Write a neutral 150-word summary with “some said” and “others said”. 4. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phil302-12',
    title: 'Honest Advocacy: Bias, Sources and Conflicts',
    minutes: 14,
    goals: [
      'Separate advocacy from analysis and label each honestly',
      'Check a source for who wrote it, who paid and what it really says',
      'Handle a conflict of interest by disclosing it',
    ],
    steps: [
      {
        say: 'Sooner or later someone will want you to prove a conclusion they already chose. Today is about doing honest work under that pressure.',
        board: {
          title: 'PHIL 302 · Lesson 12: Honest Advocacy',
          lines: [
            'Case: “Just find numbers that help our plan”',
            'Advocacy and analysis are different jobs',
            'Check sources; disclose conflicts',
          ],
        },
      },
      { say: 'The case. You work for an advocacy group. Your manager says, “Write up the research on our plan, and pick the numbers that help.” What do you do?' },
      { say: 'Advocacy is honorable. Arguing hard for a view is how a free society works. The line is crossed when advocacy is passed off as neutral analysis.' },
      {
        say: 'So the first rule is a label. Copy the difference.',
        board: {
          title: 'Advocacy vs analysis',
          lines: [
            'Analysis: weigh all the evidence, report what it shows',
            'Advocacy: make the strongest case for one side',
            'Both are fine when each is labeled for what it is',
            'The wrong: advocacy disguised as analysis',
          ],
        },
      },
      { say: 'Kant’s publicity test: a policy is wrong if it only works in secret. Rule of thumb: if you would blush to publish your method, it is likely dishonest.' },
      {
        check: {
          ask: 'Which report fails the publicity test?',
          replies: [
            'An advocacy brief labeled “our case for the plan”',
            'A study that reports results and the evidence against its own plan',
            'A “neutral review” written to hide the evidence against a plan the author’s group backs',
            'A memo stating its funder at the top',
          ],
          right: 2,
          why: 'The third would embarrass its author if its method were known. The others are open about what they are, or about the evidence that cuts against them.',
        },
      },
      { say: 'Next, sources. Before you cite anything, ask who wrote it, who paid, when, and how the numbers were gathered. Open the source and read it yourself.' },
      { say: 'Tools that summarize quickly can also invent a source that sounds real. Every source you cite must be one you opened and read. No exceptions.' },
      {
        say: 'Here is a quick checklist for any source. Copy it and keep it by your desk.',
        board: {
          title: 'Check a source',
          lines: [
            'Who wrote it? Who paid for it?',
            'When? Is it still current?',
            'How were the numbers gathered?',
            'Does the body say what the headline says?',
          ],
        },
      },
      {
        say: 'Headlines often use the most dramatic way to state a number. “Up 50%” can mean a tiny change. Always ask: 50% of what? Copy the two ways.',
        board: {
          title: 'Two ways to say one change',
          lines: [
            'Percentage points: new minus old',
            'Percent change: the change divided by the old figure',
            'Honest reports give both',
          ],
        },
      },
      {
        solve: {
          title: 'Points versus percent',
          prompt: 'A poll says support for a plan rose from 10% to 15%. By how many percentage points did support rise?',
          answer: 5,
          unit: 'percentage points',
          accept: ['5 points', '5 percentage points'],
          hints: [
            'Subtract the old figure from the new one.',
            '15 − 10.',
          ],
          solution: '15% − 10% = 5 percentage points.',
          after: 'Now say that change as a percent of the starting figure.',
        },
      },
      {
        solve: {
          title: 'The same change, as a percent',
          prompt: 'Support rose from 10% to 15%. What is the percent increase relative to the starting 10%? A headline might call it “up by” this much.',
          answer: 50,
          unit: 'percent',
          accept: ['50%', '50 percent'],
          hints: [
            'Divide the change (5 points) by the starting figure (10).',
            '5 ÷ 10 = 0.5.',
          ],
          solution: '5 ÷ 10 = 0.5, which is 50%. So “up 50%” and “up 5 points” describe the same change. An honest report gives both.',
          after: 'A report that gives only the dramatic one is not lying, but it is leaning. Give the plain one too.',
        },
      },
      { say: 'Conflicts of interest are a separate matter. A conflict is when your own gain could bend your judgment. Having one is not a sin. Hiding one is.' },
      {
        check: {
          ask: 'You are asked to score grant applications, and one applicant is your roommate. What is the standard move?',
          replies: [
            'Score it, and say nothing',
            'Disclose the relationship and step back from scoring that application',
            'Score it extra harshly to be safe',
            'Ask your roommate to score it',
          ],
          right: 1,
          why: 'Disclose, and let someone without the tie decide. Scoring harshly is also biased, and secrecy is the real fault.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the hard part: saying no without wrecking the relationship. A short, calm email works best. Offer what you can do, not only what you cannot.' },
      {
        code: {
          title: 'Write to your manager',
          kind: 'write',
          prompt: 'Write a short email (55 to 130 words) to your manager. Say you can write the strongest case for the plan, labeled as advocacy, that you will include the evidence against it, and that you will disclose who paid for the sources.',
          starter: 'Hi, I will do it.',
          tests: [
            { name: 'Calls it advocacy', uses: 'advocacy', flags: 'i' },
            { name: 'Says it will be labeled', uses: '\\blabel', flags: 'i' },
            { name: 'Mentions the evidence against the plan', uses: '\\bagainst\\b', flags: 'i' },
            { name: 'Promises disclosure', uses: 'disclos', flags: 'i' },
            { name: 'Between 55 and 130 words', words: [55, 130] },
          ],
          hints: [
            'Start by saying yes to what you can do: “I can write the strongest case for our plan.”',
            'Then give the conditions: label it advocacy, include evidence against it, and disclose funders.',
          ],
          solution: 'Thanks for the assignment. I can write the strongest possible case for our plan, and I think it will be persuasive. I would like to label it clearly as advocacy, include the main evidence against the plan and answer it, and disclose who funded each source. That way no one can say we hid anything, and our credibility stays high with readers who disagree with us. Happy to talk it through today.',
          review: 'The professor looks for a warm tone, a real offer of help, and each condition stated plainly without lecturing.',
          after: 'That is a professional email: yes to the work, plain about the terms.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can someone argue hard for a view and still be honest?',
          look: ['advocacy', 'label', 'evidence', 'disclose', 'sources', 'honest'],
          model: 'They can say openly that they are making the strongest case for one side, use only sources they have read, include the evidence against their view, and disclose conflicts and funders. Advocacy is honest when it is labeled and when it does not hide the facts.',
        },
      },
      { say: 'Unit 4 is yours: a project of your own, real and finished. First, choose a question.' },
    ],
    recap: [
      'Advocacy and analysis are different jobs; both are honest when each is labeled for what it is.',
      'Check a source for author, funder, date and method, and read it yourself; give both points and percent.',
      'Disclose a conflict of interest and let someone without the tie decide; hiding it is the fault.',
    ],
    words: [
      { term: 'advocacy', means: 'making the strongest case for one side of an issue' },
      { term: 'analysis', means: 'weighing all the evidence and reporting what it shows' },
      { term: 'conflict of interest', means: 'a situation where your own gain could bend your judgment' },
      { term: 'disclosure', means: 'stating a conflict or a funder openly so readers can judge' },
      { term: 'percentage point', means: 'the plain difference between two percentages' },
      { term: 'publicity test', means: 'Kant’s test: would your method survive being made public?' },
    ],
    homework: {
      deed: 'Fact-check one news claim with three real sources and write it up',
      how: '1. Pick one claim with a number in it from a news story or social post. 2. Find the original source and two others. 3. For each, note author, funder, date and method. 4. Say whether the claim was fair, using points and percent where needed. 5. Write 150 words and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phil302-13',
    title: 'Plan: Pick a Question and Map Who It Touches',
    minutes: 13,
    goals: [
      'Choose a local question small enough for a two-page brief',
      'Map who gains, who loses and who decides',
      'Name two values in tension and one real reader',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4: your project. Over four lessons you will write a real two-page policy brief on a local question and send it to someone who can act.',
        board: {
          title: 'PHIL 302 · Unit 4: Your Project',
          lines: [
            'A two-page policy brief on a real local question',
            'Lesson 13: plan · 14: do · 15: check · 16: show',
            'Each homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why a brief? A hiring manager can hold it in her hand. It shows research, clear writing and fair reasoning. And it might actually change something.' },
      { say: 'The biggest risk is a question too big. “How do we fix housing?” cannot be answered in two pages. “Should we allow a four-story building on Elm?” can.' },
      {
        say: 'Copy the test for a good question.',
        board: {
          title: 'A good brief question',
          lines: [
            'Local, so the facts can be found',
            'A choice for a named decision-maker',
            'Real people on more than one side',
            'Small enough for two pages',
            'You do not already know the answer',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a four-sitting policy brief?',
          replies: [
            'How should the world end poverty?',
            'Is capitalism fair?',
            'Should the city add a crosswalk at Elm and Fifth?',
            'Why is politics so divided?',
          ],
          right: 2,
          why: 'It is local, has a named decision-maker, can be answered with facts you can find, and has people on more than one side. The others are far too large for two pages.',
        },
      },
      { say: 'Next, stakeholders: people who gain, lose or have a say. List more than the obvious ones. The missing person is where a brief usually goes wrong.' },
      {
        lab: {
          title: 'Map the crosswalk’s stakeholders',
          at: 1,
          intro: 'Come to the round table. Jun has a sample question for you: a new crosswalk at Elm and Fifth. Map who is touched by it.',
          steps: [
            {
              do: 'List the obvious people',
              see: 'Pedestrians gain a safer crossing. Drivers lose a little time. The city public works office pays for paint, signs and lights.',
            },
            {
              do: 'Look for people who are easy to forget',
              ask: 'Who is most likely to be missing from that first list?',
              replies: ['A nearby shop owner who might lose parking, and a resident who uses a wheelchair', 'Nobody; the list is complete', 'People who live in another country'],
              right: 0,
              why: 'The shop owner may lose a parking space, and a wheelchair user may need curb ramps. Missing stakeholders are where a thin brief goes wrong.',
            },
            {
              do: 'Find who decides',
              see: 'The decision belongs to the city’s traffic office and the council’s budget vote. Your brief should go to the person who can say yes.',
            },
            {
              do: 'Name two values in tension',
              ask: 'Which pair is most clearly in tension here?',
              replies: ['Pedestrian safety and drivers’ convenience', 'Gravity and friction', 'Red and blue paint'],
              right: 0,
              why: 'Safety and convenience pull against each other, so a good brief says how it weighs them and why.',
            },
          ],
          record: 'In your own words: who would be hardest to hear from in your own question, and how could you reach them?',
          after: 'That map is the spine of the brief. Everything else hangs from it.',
        },
      },
      { say: 'Then name the values in tension: safety and convenience, fairness and cost, liberty and the common good. Your Unit 1 theories help you say them.' },
      {
        check: {
          ask: 'Which pair of values is in tension for a rule that bans cars from a main street?',
          replies: [
            'Clean air and quiet versus drivers’ access and shop deliveries',
            'Paper and ink',
            'Past and future dates',
            'Hunger and thirst',
          ],
          right: 0,
          why: 'Health and quiet for walkers pull against access for drivers and shops. A brief should name that tension and weigh it, not pretend it is absent.',
        },
      },
      {
        say: 'Last, your reader. Name one person or body: a council member, school board or campus office. Look up who really decides. No reader, no brief.',
        board: {
          title: 'Your question card',
          lines: [
            'Question: one sentence, a real choice',
            'Decision-maker: a person or office',
            'Affected: five stakeholders',
            'Two values in tension',
          ],
        },
      },
      {
        say: 'Plan your time. Four sittings of 30 to 45 minutes. Put the dates on your calendar today, so the project does not slide.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1: plan (today)',
            'Sitting 2: sources and draft',
            'Sitting 3: check and revise',
            'Sitting 4: finish, send, show',
          ],
        },
      },
      { say: 'Do not research yet. Today you only notice what you will need to know. That list becomes the next lesson’s homework.' },
      { say: 'Keep an open mind about the answer. If you already know what you will recommend, you will look only for facts that agree, and the brief will show it.' },
      { pause: PAUSE },
      { say: 'Now write your question card. Use the sample crosswalk if your own question is not chosen yet. The desk checks that each part is there.' },
      {
        code: {
          title: 'The question card',
          kind: 'write',
          prompt: 'Write a question card of 40 to 100 words with four labeled lines: “Question:”, “Decision-maker:”, “Affected:” and “Values in tension:”.',
          starter: '',
          tests: [
            { name: 'A line that begins “Question:”', uses: '^\\s*question:', flags: 'im' },
            { name: 'A line that begins “Decision-maker:”', uses: '^\\s*decision-maker:', flags: 'im' },
            { name: 'A line that begins “Affected:”', uses: '^\\s*affected:', flags: 'im' },
            { name: 'A line that begins “Values in tension:”', uses: '^\\s*values in tension:', flags: 'im' },
            { name: 'Between 40 and 100 words', words: [40, 100] },
          ],
          hints: [
            'Write each label at the start of its own line, then a short answer after it.',
            'For “Affected:” list at least four groups of people, and include one that is easy to forget.',
          ],
          solution: 'Question: Should the city add a marked crosswalk with a signal at Elm and Fifth?\nDecision-maker: The city traffic office, then the council’s budget vote.\nAffected: Pedestrians, drivers, a nearby shop owner who may lose parking, residents who use wheelchairs, and the public works office that pays.\nValues in tension: Pedestrian safety against drivers’ convenience, and cost against fairness to those who walk.',
          review: 'The professor looks for a question that is one real choice, a decision-maker who can act, a stakeholder list that includes someone easily forgotten, and two values that truly pull against each other.',
          after: 'That card is your compass. Keep it open for the next three lessons.',
        },
      },
      {
        note: {
          prompt: 'Which question would you like to work on? Write it, and one reason you care about it.',
          example: 'Should my campus keep the library open until midnight in exam week? I stay up late studying there.',
        },
      },
      { say: 'Next time you gather real evidence and draft the options.' },
    ],
    recap: [
      'A good brief question is local, a real choice for a named decision-maker, with people on more than one side and small enough for two pages.',
      'Map the stakeholders, including the easy-to-forget ones, and name who decides.',
      'Name two values in tension and one real reader; plan four sittings and put them on the calendar.',
    ],
    words: [
      { term: 'policy brief', means: 'a short document that gives a decision-maker the facts, options and a recommendation' },
      { term: 'stakeholder', means: 'a person or group who gains, loses or has a say in a decision' },
      { term: 'decision-maker', means: 'the person or body with the power to say yes or no' },
      { term: 'scope', means: 'how much a project tries to cover' },
      { term: 'values in tension', means: 'two good things that cannot both be fully had' },
    ],
    homework: {
      deed: 'Choose your project question and fill in the question card',
      how: '1. Think of a real local decision (campus, town, school, workplace) you care about. 2. Write it as one question with a yes or no or a choice. 3. Look up who actually decides and write the name or office. 4. List at least five stakeholders, one easy to forget. 5. Write two values in tension. 6. Put four sittings on your calendar. Save the card as a file.',
      link: 'https://www.usa.gov/elected-officials',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phil302-14',
    title: 'Do: Gather Sources and Draft the Options',
    minutes: 14,
    goals: [
      'Keep a source log with who, when and what each source proves',
      'Write two or three options, including doing nothing, with costs',
      'Draft the body of the brief with both theories’ questions in it',
    ],
    steps: [
      {
        say: 'Lesson 14: do the work. You have a question card. Now you gather real evidence, write the options and draft the brief’s body.',
        board: {
          title: 'PHIL 302 · Lesson 14: Gather and Draft',
          lines: [
            'A source log, kept as you go',
            'Two or three options, including “do nothing”',
            'The draft body, with costs',
          ],
        },
      },
      { say: 'Start with primary sources: the thing itself, such as the policy text, meeting minutes, a budget line or official data. News about them comes second.' },
      {
        say: 'Keep a source log from the first minute. Make it a table in a document or spreadsheet. Copy the columns.',
        board: {
          title: 'The source log',
          lines: [
            'Source and link',
            'Who made it, and who paid',
            'Date',
            'The one claim it supports',
          ],
        },
      },
      { say: 'For local numbers, the Census Bureau’s QuickFacts page gives population and basic figures for any U.S. town. Your city or school site has budgets.' },
      {
        check: {
          ask: 'Which is a primary source for a question about a new crosswalk?',
          replies: [
            'A friend’s opinion',
            'A news story about the crosswalk',
            'The city traffic office’s posted study and the council minutes',
            'A social media post',
          ],
          right: 2,
          why: 'The study and minutes are the thing itself. The others report on it, or just express opinions, and can be wrong or out of date.',
        },
      },
      { say: 'Talk to one real person if you can. Ask a stakeholder what the decision-maker should know. Ask permission before quoting or recording anyone.' },
      { say: 'Next, options. Write two or three. One must be “do nothing,” because it is always a real choice with its own costs.' },
      {
        say: 'For each option, write what it costs, who gains and who loses. Copy the layout and keep it parallel.',
        board: {
          title: 'One option, laid out',
          lines: [
            'Option A: what exactly would be done',
            'Cost: one-time and yearly, per person too',
            'Who gains, and how',
            'Who loses, and how',
            'What we do not know',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per resident',
          prompt: 'Option B costs $18,000 a year. The town has 12,000 residents. What does it cost per resident per year?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$1.50', '1.50'],
          hints: [
            'Divide the yearly cost by the number of residents.',
            '18,000 ÷ 12,000.',
          ],
          solution: '$18,000 ÷ 12,000 = $1.50 per resident per year.',
          after: 'A figure like that goes straight into the brief, with its source beside it.',
        },
      },
      {
        solve: {
          title: 'A small survey',
          prompt: 'You ask 40 neighbors about the crosswalk, and 28 say they support it. What percent support it?',
          answer: 70,
          unit: 'percent',
          accept: ['70%', '70 percent'],
          hints: [
            'Divide the supporters by the number asked.',
            '28 ÷ 40 = 0.7.',
          ],
          solution: '28 ÷ 40 = 0.70, which is 70%. State the sample too: 70% of 40 neighbors you asked, not of the whole town.',
          after: 'Always give the sample size and say how you picked it. A small survey is a hint, not proof.',
        },
      },
      {
        say: 'Now the analysis. Use two lenses from this class: Rawls asks how the worst-off fare; Mill asks whose harm it is and whether a gentler way exists.',
        board: {
          title: 'Two lenses on any option',
          lines: [
            'Rawls: who are the worst-off, and are they helped?',
            'Mill: is the harm to others, or only to the chooser?',
            'Is there a less restrictive way?',
            'What do the facts say about each?',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence applies Mill’s harm lens to the crosswalk?',
          replies: [
            'Drivers dislike waiting, so the crosswalk is bad',
            'It mainly prevents harm to pedestrians, which can justify a small limit on drivers',
            'Philosophy cannot say anything about crosswalks',
            'All rules are unjust',
          ],
          right: 1,
          why: 'The harm principle allows limits to prevent harm to others, here pedestrians. Mere dislike of a delay is a weak reason against it.',
        },
      },
      { say: 'Keep the language plain. Short sentences, no jargon you have not explained, and the same names for things throughout. Your reader is busy.' },
      { say: 'Draft the body in one pass, even if rough. Do not polish yet. A rough whole is worth more than a perfect first page; next lesson you fix it.' },
      { pause: PAUSE },
      { say: 'Write the options section now, as a short paragraph. Name two options, give costs and say who gains. The desk checks the parts.' },
      {
        code: {
          title: 'The options paragraph',
          kind: 'write',
          prompt: 'Write the options section in 60 to 160 words. Use “Option A” and “Option B”. Give a cost with a $ sign for each, say who gains, and say what you do not know.',
          starter: '',
          tests: [
            { name: 'Names Option A', uses: 'option a', flags: 'i' },
            { name: 'Names Option B', uses: 'option b', flags: 'i' },
            { name: 'Gives costs with $', count: '\\$\\s?\\d', min: 2 },
            { name: 'Says who gains', uses: '\\b(gain|gains|benefit|benefits|helps)\\b', flags: 'i' },
            { name: 'Names something unknown', uses: '(do not|don’t|does not|not yet) know|unknown|unclear|uncertain', flags: 'i' },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'Write one short block for each option: what is done, what it costs, who gains.',
            'End with a sentence about a gap, such as how many people would use it.',
          ],
          solution: 'Option A is to do nothing. It costs $0 and keeps the street as it is, but pedestrians keep crossing at risk. Option B is a marked crosswalk with a signal at Elm and Fifth. It costs $18,000 a year to maintain, about $1.50 per resident. Pedestrians and drivers on a busy street benefit, and the shop owner on the corner may lose two parking spaces. We do not yet know how many people would use the crosswalk, so a count at peak hours would help.',
          review: 'The professor looks for options that are actually different, a cost for each, honest gains and losses, and one gap named.',
          after: 'That is the engine of the brief. The rest is framing, checking and polish.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why include “do nothing” as an option, and why log every source?',
          look: ['do nothing', 'cost', 'source', 'log', 'honest', 'check'],
          model: 'Doing nothing is always a real choice with its own costs, so leaving it out would hide something from the reader. A source log lets me and my reader check where each claim came from, keeps me honest and makes the next step, checking, much easier.',
        },
      },
      { say: 'Next time you check the draft hard, from the other side.' },
    ],
    recap: [
      'Start with primary sources and keep a log of who made each, when, and what claim it supports.',
      'Write two or three options, including doing nothing, each with its cost, who gains, who loses and what is unknown.',
      'Give per-person costs and the size of any sample; bring in two lenses, such as Rawls’s worst-off and Mill’s harm.',
    ],
    words: [
      { term: 'primary source', means: 'the original document or data itself, not a report about it' },
      { term: 'source log', means: 'a table of every source with its author, date and the claim it supports' },
      { term: 'option', means: 'one real way to answer the question, with its costs and effects' },
      { term: 'sample size', means: 'how many people or cases a number is based on' },
      { term: 'status quo', means: 'the way things are now if nothing changes' },
    ],
    homework: {
      deed: 'Gather three real sources and draft your options section',
      how: '1. Find three sources about your question, at least one primary (a policy text, minutes, a budget, data). 2. Log each: source, link, author or funder, date, the one claim it supports. 3. Write two or three options, including doing nothing, with costs and who gains and loses. 4. Work out one per-person cost. 5. Save the log and the draft options as files.',
      link: 'https://www.census.gov/quickfacts',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phil302-15',
    title: 'Check and Improve: Facts, Steelman, Fresh Eyes',
    minutes: 13,
    goals: [
      'Run a five-pass check on your own draft',
      'Write a fair steelman of the side you disagree with',
      'Use a fresh reader to find what you cannot see',
    ],
    steps: [
      {
        say: 'Lesson 15: check and improve. A first draft is a start. Today you test it hard, the way a skeptical reader would, and then fix it.',
        board: {
          title: 'PHIL 302 · Lesson 15: Check and Improve',
          lines: [
            '1. Facts: trace every number to a source',
            '2. Argument: premises, hidden premise',
            '3. Fairness: steelman the other side',
            '4. Plain words: short and clear',
            '5. A fresh reader',
          ],
        },
      },
      {
        say: 'Pass one is facts. Go through the draft and underline every number and claim of fact. Next to each, find its place in your source log.',
        board: {
          title: 'Pass one: facts',
          lines: [
            'Underline every number and claim of fact',
            'Find each in the source log',
            'Recompute every sum and percent',
            'Cut or soften what you cannot source',
          ],
        },
      },
      {
        solve: {
          title: 'A number from your own draft',
          prompt: 'Your draft says enrollment rose from 800 to 920 students. What is the percent increase?',
          answer: 15,
          unit: 'percent',
          accept: ['15%', '15 percent'],
          hints: [
            'Find the change first: 920 − 800.',
            'Divide the change, 120, by the starting figure, 800.',
          ],
          solution: '920 − 800 = 120. 120 ÷ 800 = 0.15, which is 15%. Check the arithmetic in your own draft the same way.',
          after: 'Wrong arithmetic in a brief costs you trust you cannot easily win back.',
        },
      },
      { say: 'Pass two is the argument itself. Use lesson 5. Write your main argument as numbered premises and a conclusion, and find its hidden premise.' },
      {
        check: {
          ask: 'Your brief says: “The city should build it because it is safe.” What do you test first?',
          replies: [
            'Whether the word “safe” is too long',
            'The hidden premise: that safety outweighs the cost and the other values',
            'Whether the reader likes you',
            'Nothing; “safe” settles it',
          ],
          right: 1,
          why: 'Safety is one value among others. The argument works only if safety outweighs cost and convenience, and that is the premise to test and defend.',
        },
      },
      {
        say: 'Pass three is fairness. Write the strongest version of the other side. If an opponent would say “yes, that is my view,” you are fair.',
        board: {
          title: 'The steelman test',
          lines: [
            'State their view as they would',
            'Give their best reason, not their worst',
            'Say what they care about',
            'Then say why you still differ, or whether you changed',
          ],
        },
      },
      { say: 'This is hard, and that is the point. It is also a gift. A decision-maker who sees you understand the other side trusts the rest of what you say.' },
      { say: 'If writing the steelman changes your mind a little, good. That is not weakness. It is the whole point of the exercise.' },
      {
        check: {
          ask: 'Which is the best opening of a steelman about a shop owner who opposes the crosswalk?',
          replies: [
            'Shop owners only care about money',
            'The owner fears losing parking will cost customers, and the shop supports jobs',
            'Shop owners are always wrong',
            'The owner has no point worth hearing',
          ],
          right: 1,
          why: 'It states the owner’s real concern the way she would, and notes what she cares about. The others dismiss her with no reason.',
        },
      },
      { say: 'Pass four is plain words. Read the draft aloud; where you stumble, the reader will too. Cut long sentences and define each term at first use.' },
      { say: 'Pass five is a fresh reader. Ask someone who does not know the topic, and, if you can, one who disagrees. Give them the draft and say nothing.' },
      {
        say: 'Then ask three questions and write down the answers without arguing. Copy them.',
        board: {
          title: 'Three questions for your reader',
          lines: [
            'What do you think I am asking?',
            'What would you decide, and why?',
            'Where did you get lost or stop believing me?',
          ],
        },
      },
      { say: 'Do not defend. Every confused look is a free bug report. If two readers trip on the same spot, rewrite that spot, even if you think it is clear.' },
      { pause: PAUSE },
      { say: 'Write your steelman paragraph now. Choose the side you disagree with and give it its best reasons, fairly.' },
      {
        code: {
          title: 'The steelman paragraph',
          kind: 'write',
          prompt: 'Write a steelman of the side you disagree with, in 50 to 130 words. Begin with “Supporters of the other view” or “Those who disagree”, give two reasons they would accept as theirs, and say what they care about.',
          starter: 'The other side is wrong.',
          tests: [
            { name: 'Begins by naming the other side', uses: '^\\s*(supporters of the other view|those who disagree|opponents|critics)', flags: 'i' },
            { name: 'Gives reasons with “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Says what they care about', uses: '\\b(care|value|worry|worries|concern|concerned)\\b', flags: 'i' },
            { name: 'Uses no insults', lacks: '\\b(stupid|idiots?|fools?|ignorant|selfish)\\b', flags: 'i' },
            { name: 'Between 50 and 130 words', words: [50, 130] },
          ],
          hints: [
            'Start: “Those who disagree say …” and give their best reason, in terms they would accept.',
            'Add what they care about, such as jobs, safety, cost or fairness, and why.',
          ],
          solution: 'Those who disagree with a new crosswalk care about the corner’s businesses and about keeping traffic moving. They worry that losing two parking spaces will reduce customer visits, because many shoppers arrive by car. They also value predictable travel times, since delivery drivers and commuters use the street every day. These are real concerns, and any brief should answer them with evidence rather than dismiss them.',
          review: 'The professor looks for a view the opponents would recognize, reasons they would own, and no mockery or hint of contempt.',
          after: 'If that paragraph could be read aloud to the other side, you have done it well.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check your own draft from the other side, and what does a fresh reader find?',
          look: ['steelman', 'fresh', 'reader', 'facts', 'hidden', 'fair', 'confused'],
          model: 'Checking from the other side finds weak premises and unfairness I cannot see from inside my own view. A fresh reader finds the places where I am unclear, because they lack what is in my head. Each confusion points to a spot to fix, and facts get traced to sources so the brief can be trusted.',
        },
      },
      { say: 'Next, the last step: finish it, send it and show it.' },
    ],
    recap: [
      'Check in five passes: facts to sources, the argument and its hidden premise, a steelman, plain words, then a fresh reader.',
      'Recompute your own numbers, such as percent change; an arithmetic slip costs trust.',
      'Ask a reader three questions and do not defend; if two readers trip at the same spot, rewrite it.',
    ],
    words: [
      { term: 'fact-check', means: 'tracing each claim of fact back to a reliable source' },
      { term: 'steelman', means: 'stating the other side’s view in its strongest, fairest form' },
      { term: 'fresh reader', means: 'someone who has not seen your draft and does not know the topic' },
      { term: 'revision', means: 'changing a draft after checking it, not just correcting typing' },
      { term: 'percent change', means: 'the change divided by the starting figure' },
    ],
    homework: {
      deed: 'Check your draft in five passes, get a reader and revise',
      how: '1. Trace every number in your draft to your source log; recompute any percent. 2. Write your main argument as numbered premises and a conclusion; find the hidden premise. 3. Write a steelman paragraph of the other side. 4. Read the draft aloud and cut long sentences. 5. Give it to a reader and ask the three questions. 6. Revise. Save both versions.',
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phil302-16',
    title: 'Finish and Show It: Send, Résumé, Interview',
    minutes: 13,
    goals: [
      'Finish the brief and send it to the person who can act',
      'Describe the project on a résumé in one strong line',
      'Tell its story in a one-minute interview answer, and name what to study next',
    ],
    steps: [
      {
        say: 'Lesson 16: finish and show it. A brief nobody reads is only a draft. Today you polish it, send it and learn to talk about it.',
        board: {
          title: 'PHIL 302 · Lesson 16: Finish and Show',
          lines: [
            'Polish: two pages, clear headings, sources listed',
            'Send it to the real decision-maker',
            'Put it on a résumé and in an interview',
          ],
        },
      },
      {
        say: 'The finished brief has a standard look. Copy the list, then check your own against it.',
        board: {
          title: 'The finished brief',
          lines: [
            'Title, your name, the date and the reader',
            'Bottom line first: your recommendation',
            'Background, options with costs, analysis',
            'What we do not know; then sources listed',
            'Two pages, saved as a PDF',
          ],
        },
      },
      { say: 'Before sending, protect people. Remove anything private. If you quote someone, get permission to use their name, or say “a nearby shop owner.”' },
      { say: 'Now the email, in three or four sentences. Say who you are, what the attached brief is, and the one thing you ask: a reply, five minutes or a hearing.' },
      {
        check: {
          ask: 'Which request in the email is best?',
          replies: [
            'Please read this and fix everything',
            'Could you reply by Friday to say whether the traffic office would consider this option?',
            'I hope you agree with me completely',
            'Nothing; just attach the file',
          ],
          right: 1,
          why: 'It asks one small, specific, easy-to-answer thing with a date. Vague or huge requests tend to get no answer at all.',
        },
      },
      {
        code: {
          title: 'The cover email',
          kind: 'write',
          prompt: 'Write the cover email (40 to 100 words) to your decision-maker. Say who you are, that your two-page brief is attached, and ask one specific thing with a date. Thank them.',
          starter: 'Hi.',
          tests: [
            { name: 'Mentions the attached brief', uses: '\\b(attached|attach|attachment)\\b', flags: 'i' },
            { name: 'Asks one clear thing', uses: '\\b(could you|would you|please|I would like to ask)\\b', flags: 'i' },
            { name: 'Gives a date or day', uses: '\\b(monday|tuesday|wednesday|thursday|friday|week|month|january|february|march|april|may|june|july|august|september|october|november|december)\\b', flags: 'i' },
            { name: 'Thanks the reader', uses: '\\bthank', flags: 'i' },
            { name: 'Between 40 and 100 words', words: [40, 100] },
          ],
          hints: [
            'Open with who you are in one clause, then say the brief is attached and what it covers.',
            'Make one ask with a date: “Could you let me know by Friday …”, and then thank them.',
          ],
          solution: 'Dear Ms. Alvarez, I am a resident of Elm Street and a student of political philosophy. I have attached a two-page brief on adding a crosswalk at Elm and Fifth, with costs and options. Could you let me know by Friday whether the traffic office would consider it at its next review? Thank you for your time, and I am glad to answer any questions.',
          review: 'The professor looks for a short, polite note with a single concrete request and a deadline, with no pressure or flattery.',
          after: 'Send a version of that to a real person and you have done more than most.',
        },
      },
      { say: 'Next, the résumé. Employers skim. One line can carry a whole project. Use a strong verb, say what, and give something countable.' },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: [
            'Did a school project about crosswalks',
            'Wrote a two-page policy brief on a crosswalk; interviewed 3 people; sent it to the city',
            'Interested in politics and philosophy',
            'Helped with a paper',
          ],
          right: 1,
          why: 'It starts with a strong verb, names the work and gives countable detail: two pages, three interviews, a real recipient. The others are vague.',
        },
      },
      {
        say: 'For an interview, use a simple story form. Situation, task, action, result. Copy it and prepare a 60-second answer.',
        board: {
          title: 'The one-minute story',
          lines: [
            'Situation: a real local question',
            'Task: write a brief for a decision-maker',
            'Action: sources, options, steelman, a fresh reader',
            'Result: what you sent and what happened',
          ],
        },
      },
      { say: 'Practice it twice out loud before any interview. A story you have said aloud once comes out far smoother than one you only thought through.' },
      { say: 'Be honest about the result. “I sent it and got no reply yet” is fine. “It changed the city’s mind” is not, unless it did. Real work shows real skill.' },
      { say: 'Name the skills it shows: research, clear writing, weighing both sides fairly, checking facts and handling disagreement. Employers want those.' },
      {
        say: 'For a portfolio, keep the PDF and a short note on what you did. Do not publish private details. A link to your own page or a drive folder is enough.',
        board: {
          title: 'Show it three ways',
          lines: [
            'Résumé: one line with a verb and a number',
            'Portfolio: the PDF and a short note',
            'Interview: the one-minute story',
          ],
        },
      },
      { say: 'What next? Read Mill’s On Liberty, free online. Ask your counselor about statistics and economics, which strengthen any brief. Write one a month.' },
      {
        check: {
          ask: 'Your brief got no reply. What is the best honest line in an interview?',
          replies: [
            'It changed the city’s policy',
            'I sent it, no reply yet, but I learned to research and write for a decision-maker',
            'I would rather not mention it',
            'The city ignored good ideas',
          ],
          right: 1,
          why: 'It is true, shows the skill and avoids both exaggeration and bitterness. Employers value honest, specific accounts.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how will you describe your brief to an employer in about a minute?',
          look: ['question', 'sources', 'options', 'steelman', 'sent', 'result', 'skills'],
          model: 'I chose a real local question, gathered primary sources, wrote options with costs, steelmanned the other side and had a fresh reader check it. Then I sent a two-page brief to the decision-maker. It shows I can research, write clearly and weigh a disagreement fairly.',
        },
      },
      { say: 'That completes PHIL 302. You can reason about power and justice, and you have made something real from it. Go and send it.' },
    ],
    recap: [
      'Finish with a title, bottom line first, options with costs, unknowns and listed sources, in two pages saved as a PDF, with private details removed.',
      'Send it with a short email that makes one specific request and a date; describe it on a résumé with a strong verb and countable details.',
      'Tell the story honestly in a minute: situation, task, action, result; study statistics and economics next, and read Mill.',
    ],
    words: [
      { term: 'cover email', means: 'a short note that introduces an attached document and makes one request' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show others' },
      { term: 'résumé bullet', means: 'one line starting with a strong verb that shows what you did' },
      { term: 'STAR story', means: 'an answer built from situation, task, action and result' },
      { term: 'attribution', means: 'naming where a claim or quotation came from' },
    ],
    homework: {
      deed: 'Send your finished brief and write your résumé line and one-minute story',
      how: '1. Finish the brief: two pages, bottom line first, sources listed, private details removed; save it as a PDF. 2. Write a three-sentence cover email with one request and a date, and send it to the real decision-maker. 3. Write one résumé line for the project. 4. Write a 60-second story using situation, task, action, result and say it aloud once. Save all four.',
      link: 'https://plato.stanford.edu/',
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
  {
    ask: 'Seven voters: 3 rank P>Q>R, 2 rank Q>R>P, 2 rank R>Q>P. P wins by plurality. Which option beats each of the others head to head?',
    replies: [
      'P, since it has the most first places',
      'R, since it is ranked first twice',
      'Q, which beats P 4 to 3 and R 5 to 2',
      'None; they are in a cycle',
    ],
    right: 2,
    why: 'Q beats P (the 2 and 2 voters prefer Q: 4 to 3) and beats R (3 + 2 prefer Q: 5 to 2). Plurality picked P, but Q is the Condorcet winner.',
  },
  {
    ask: 'Three voters each pick the right option with probability 0.6, independently. Using 3p²(1−p) + p³, about how often is the majority right?',
    replies: [
      'About 0.65',
      'About 0.60, the same as one voter',
      'About 0.72',
      'About 0.80',
    ],
    right: 0,
    why: '3 × 0.36 × 0.4 = 0.432, plus 0.6³ = 0.216, gives 0.648. The group beats one voter only because the voters are independent and each better than chance.',
  },
  {
    ask: 'A speaker answers an argument by saying, “You only think that because you are a landlord.” What mistake is this?',
    replies: [
      'A steelman of the other side',
      'Finding the hidden premise',
      'A valid argument with a true premise',
      'Attacking the person instead of the argument',
    ],
    right: 3,
    why: 'Even if the speaker is a landlord, the argument stands or falls on its premises. Pointing at the person avoids them.',
  },
  {
    ask: 'A city bans smoking in a park mainly to protect other visitors. On Mill’s harm principle, this rule is…',
    replies: [
      'Always forbidden, since all limits on liberty are wrong',
      'An easier case, since it aims to prevent harm to others',
      'Hard paternalism, since it protects only the smoker',
      'Irrelevant to the principle',
    ],
    right: 1,
    why: 'The harm principle allows limits to prevent harm to others. A rule protecting bystanders fits it much better than one protecting only the chooser.',
  },
  {
    ask: 'You are writing a one-page memo for a councilmember who has two minutes to read it. What goes first?',
    replies: [
      'The history of the issue',
      'Every person who called the office',
      'The recommendation, its cost and the decision needed',
      'A long quotation from a philosopher',
    ],
    right: 2,
    why: 'A memo puts the bottom line first, because the reader may stop early. The history and detail come after.',
  },
  {
    ask: 'An agency proposes a rule on food labels. Which public comment is most likely to be useful?',
    replies: [
      '“This is awful. Cancel it.”',
      'A copy of a form letter signed by thousands',
      '“I urge a change in Section 2 because shoppers misread serving sizes; here is a survey of 300.”',
      'A message insulting the agency’s head',
    ],
    right: 2,
    why: 'It names a section, gives a reason and evidence and asks for a change. Agencies weigh substance, not volume or tone.',
  },
  {
    ask: 'At a public hearing each speaker is held to 3 minutes. One loud speaker has gone past 8 and others wait. The chair should…',
    replies: [
      'Let him finish because he feels strongly',
      'Cut his microphone with no warning',
      'End the hearing',
      'Thank him, apply the same limit as for everyone, and offer written comments',
    ],
    right: 3,
    why: 'A limit that bends for the loudest is not a rule. Applying it evenly and offering another channel keeps the process fair.',
  },
  {
    ask: 'You are asked to review proposals, and one comes from your cousin’s company. The standard response is to…',
    replies: [
      'Review it quietly, since you can be fair',
      'Disclose the relationship and step back from that proposal',
      'Reject it, to prove you are fair',
      'Ask your cousin to write your review',
    ],
    right: 1,
    why: 'A conflict of interest is handled by disclosure and recusal. Secrecy, and even over-harsh scoring, are both forms of bias.',
  },
  {
    ask: 'Which question is best scoped for a four-sitting policy brief to a real decision-maker?',
    replies: [
      'What is the best form of government?',
      'How can all injustice end?',
      'Should the school board start classes later in the morning?',
      'Is democracy better than monarchy?',
    ],
    right: 2,
    why: 'It is local, has a named decision-maker and can be answered with real facts. The others are too big for two pages and have no one who can act.',
  },
  {
    ask: 'Which is the strongest résumé line for a finished policy brief?',
    replies: [
      'Wrote a two-page policy brief on a local school start-time question and sent it to the school board',
      'Did a school project',
      'Good at writing and politics',
      'Helped a friend with a paper',
    ],
    right: 0,
    why: 'It begins with a strong verb, names the work and gives countable detail and a real recipient. The others say nothing a reader can check.',
  },
];
