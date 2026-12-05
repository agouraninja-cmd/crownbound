// POLS 301 — Political Theory. Professor Ilhan Barutcu, the Council Chamber
// (the Agora, Highstrand Commons). Why have government (Hobbes and Locke);
// liberty, equality and justice; democracy, rights and their critics; using
// theory to argue about today — as an introductory political theory course
// teaches them. Its stations: 0 the demonstration table (case cards and tokens),
// 1 the lectern (Odalys, the debate student), 2 the ballot table.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pols301-1',
    title: 'Why have government at all: Hobbes and Locke',
    minutes: 13,
    goals: [
      'Describe the state of nature and the social contract',
      'Compare Hobbes’s and Locke’s answers to why we need government',
      'Say what each thinker allows a government to do',
    ],
    steps: [
      {
        say: 'Welcome to Political Theory. We start with the oldest question: why should anyone obey a government? Why not just live free of all of them?',
        board: {
          title: 'POLS 301 · Lesson 1: Hobbes and Locke',
          lines: [
            'The state of nature: life with no government',
            'The social contract',
            'Hobbes: fear and a strong sovereign',
            'Locke: rights and limited government',
          ],
        },
      },
      { say: 'Philosophers answer with a thought experiment. Imagine away the police, courts and laws. What would people be like, and what would they build?' },
      {
        say: 'That imagined condition is the state of nature. It is not history. It is a test: if a government would be worth having, it must beat life without one.',
        board: {
          title: 'The state of nature, the social contract',
          lines: [
            'State of nature: life with no government at all',
            'A thought experiment, not a claim about history',
            'Social contract: people agree to form a government',
            'The test: the state must beat life without it',
          ],
        },
      },
      { say: 'Thomas Hobbes published Leviathan in 1651, as England’s civil wars ended. He had seen order break down, and it shaped all he wrote.' },
      {
        say: 'Hobbes thought people are roughly equal in strength and compete for the same things. With no one to enforce rules, fear is rational.',
        board: {
          title: 'Hobbes (1651)',
          lines: [
            'Without government: a war of all against all',
            'Life “solitary, poor, nasty, brutish, and short”',
            'Fear of violent death leads people to seek peace',
            'Solution: hand power to one sovereign who can enforce it',
          ],
        },
      },
      { say: 'Hobbes also thought the contract is not optional. Once the sovereign keeps the peace, you owe it obedience, because the alternative is the war again.' },
      { say: 'So Hobbes’s people give up most of their freedom for safety. The sovereign has wide power, because a weak one would let the war return.' },
      {
        check: {
          ask: 'For Hobbes, why do people leave the state of nature?',
          replies: ['They want to vote', 'They are drawn to art and culture', 'They fear violence and want a power that can keep order', 'They want to protect property from taxes'],
          right: 2,
          why: 'Hobbes’s motive is fear of violent death. Safety is worth almost any price, so people agree to a sovereign strong enough to keep the peace.',
        },
      },
      {
        say: 'John Locke published his Second Treatise in 1689, after the Glorious Revolution. His state of nature is milder, with a natural law all can reason out.',
        board: {
          title: 'Locke (1689)',
          lines: [
            'Natural rights before any government: life, liberty, property',
            'Natural law: no one may harm another’s life, health or goods',
            'Trouble: no neutral judge, so each judges their own case',
            'Solution: government by consent, to protect these rights',
          ],
        },
      },
      { say: 'The difference matters. For Locke, government protects rights that already exist. So its job limits its power, and so does consent.' },
      { say: 'If a government attacks the rights it was built to protect, Locke said, the people may resist and replace it. Jefferson’s Declaration echoes him.' },
      { say: 'Let us test both men on a small case. Watch what happens in a village that loses its courts and police, and ask which thinker the facts fit.' },
      {
        lab: {
          title: 'Life with no government',
          at: 0,
          intro: 'Come to the demonstration table. Six figures stand for a village with no government at all. We will see what each thinker expects.',
          steps: [
            {
              do: 'Remove the courts and the police',
              see: 'One villager takes a neighbor’s stored grain. The neighbor cannot appeal to anyone. Each is both victim and judge, and the argument turns to threats.',
            },
            {
              do: 'Ask what Hobbes would predict',
              ask: 'Hobbes sees this and says what?',
              replies: ['It will end well on goodwill alone', 'Without a sovereign, fear leads to conflict', 'Rights will protect everyone'],
              right: 1,
              why: 'With no enforcer, each fears attack, so each strikes first or arms. Hobbes expects the spiral to continue until a sovereign ends it.',
            },
            {
              do: 'Ask what Locke would say is missing',
              ask: 'What does Locke say is missing most?',
              replies: ['A king with no limits', 'A neutral judge to decide and enforce, by consent', 'More weapons'],
              right: 1,
              why: 'For Locke, people know the law of nature, but each judges in their own cause. They consent to an impartial authority that protects their rights.',
            },
            {
              do: 'Form a government and give it two powers',
              see: 'The villagers appoint a judge to settle quarrels and a watch to enforce rulings. For Locke the powers stop at protecting rights. Hobbes would give the judge more latitude.',
            },
            {
              do: 'Have the judge seize all the grain for “safety”',
              ask: 'How does Locke respond to this?',
              replies: ['It is fine if safety is the aim', 'The government has broken its trust, and resistance may be justified', 'Only the king can decide'],
              right: 1,
              why: 'A government that attacks the property it was formed to protect has abused its trust. Locke says the people may resist and form another.',
            },
          ],
          record: 'In your own words: which of the two, Hobbes or Locke, gives the better reason to obey a government, and why?',
          after: 'The two start from the same experiment and end in different places. That is what makes them worth reading.',
        },
      },
      { say: 'Critics ask who was in the contract. Carole Pateman argued it left women out, and Charles Mills argued a racial contract excluded others.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'Locke says a government has acted against its purpose. What follows, in his view?',
          replies: ['Nothing; the government is always right', 'The people may resist and replace it', 'The government gains more power', 'The state of nature becomes the law'],
          right: 1,
          why: 'Locke ties a government’s authority to its protecting rights. If it destroys them, the trust is broken and the people may act.',
        },
      },
      {
        check: {
          ask: 'Which pairing is right?',
          replies: ['Hobbes: limited government; Locke: absolute sovereign', 'Hobbes: strong sovereign for safety; Locke: limited government by consent', 'Both: no government is needed', 'Both: pure democracy'],
          right: 1,
          why: 'Hobbes accepts wide power for peace. Locke limits power to protecting rights and requires consent. The pairings in the other replies are reversed or wrong.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what is the social contract and why did Hobbes and Locke want one?',
          look: ['state of nature', 'consent', 'government', 'safety', 'rights'],
          model: 'The social contract is the idea that government rests on an agreement among people. Hobbes thought people agree to a sovereign out of fear. Locke thought they consent so a neutral government protects their rights.',
        },
      },
    ],
    recap: [
      'The state of nature is a thought experiment: life with no government. A government must beat it to be worth having.',
      'Hobbes: fear of a war of all against all leads people to give wide power to a sovereign.',
      'Locke: people have rights before government, and consent to a limited one that protects them.',
      'For Locke a government that breaks its trust may be resisted. Critics ask who was included in the contract.',
    ],
    words: [
      { term: 'state of nature', means: 'an imagined life with no government, used to test why we need one' },
      { term: 'social contract', means: 'the idea that government rests on an agreement among the governed' },
      { term: 'sovereign', means: 'the holder of final authority in a state' },
      { term: 'natural rights', means: 'rights people are said to have before and apart from any government' },
      { term: 'consent', means: 'agreement by the governed that gives a government its right to rule' },
    ],
    homework: {
      deed: 'Read a page of Hobbes or Locke and write what it means',
      how: 'Open the free text of Leviathan chapter 13 or Locke’s Second Treatise chapter 2. Read one page and write three sentences saying what the author claims. Twenty minutes.',
      link: 'https://plato.stanford.edu/entries/hobbes-moral-political/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pols301-2',
    title: 'Liberty, equality and justice',
    minutes: 13,
    goals: [
      'Tell negative liberty from positive liberty',
      'Explain Rawls’s veil of ignorance and the difference principle',
      'Compare Rawls with Nozick and the utilitarians on justice',
    ],
    steps: [
      {
        say: 'Today three words everyone uses and almost no one defines: liberty, equality and justice. Theorists spend careers on how they fit together.',
        board: {
          title: 'POLS 301 · Lesson 2: Liberty, equality, justice',
          lines: [
            'Two kinds of liberty',
            'Kinds of equality',
            'Rawls and the veil of ignorance',
            'Nozick and the utilitarians',
          ],
        },
      },
      {
        say: 'Start with liberty. Isaiah Berlin split it in 1958 into two ideas. They sound alike, but they lead in very different directions.',
        board: {
          title: 'Two concepts of liberty (Berlin, 1958)',
          lines: [
            'Negative: freedom from interference by others',
            'Positive: the power to act on your own purposes',
            'Negative asks: who stops me?',
            'Positive asks: who or what governs my life?',
          ],
        },
      },
      { say: 'Example. Anyone may walk into a library: negative liberty. If a person cannot read, that freedom is thin. Positive liberty cares about that.' },
      { say: 'John Stuart Mill gave the classic limit in On Liberty, 1859: the harm principle. Power over a person is justified only to prevent harm to others.' },
      { say: 'Mill’s examples were mostly about speech, belief and lifestyle. He thought a society gains from many ways of living, and loses when it forces one.' },
      {
        check: {
          ask: 'A law bans a person from doing something that harms only themselves. Which view most plainly objects?',
          replies: ['Mill’s harm principle', 'Hobbes’s sovereign', 'Rawls’s original position', 'Utilitarian ledgers'],
          right: 0,
          why: 'Mill holds that the only good reason to restrict an adult is to prevent harm to others. A law protecting people from themselves is the paternalism he opposed.',
        },
      },
      { say: 'The two ideas can clash. A rule letting everyone act freely may leave some unable to act at all. Theorists differ on which worry comes first.' },
      {
        say: 'Now equality. It is not one idea either. Ask: equal what? Copy three common answers.',
        board: {
          title: 'Equal what?',
          lines: [
            'Equal rights: the same legal standing for all',
            'Equal opportunity: a fair start, whatever your background',
            'Equal outcome: similar results, such as income',
            'Most theories defend the first and argue about the others',
          ],
        },
      },
      {
        say: 'John Rawls’s A Theory of Justice, 1971, is the best-known modern answer. He asks: what rules would you pick if you did not know your place in society?',
        board: {
          title: 'Rawls: the veil of ignorance',
          lines: [
            'Choose society’s rules without knowing who you will be',
            'Rich or poor, healthy or sick, any race or sex?',
            'You do not know. So you choose fairly.',
            'Fairness means rules you could accept from any position',
          ],
        },
      },
      {
        say: 'Rawls argues the veil leads to two principles: equal basic liberties, then fair opportunity, with inequality only if it helps the worst off.',
        board: {
          title: 'Rawls’s two principles',
          lines: [
            '1. Equal basic liberties for everyone',
            '2a. Fair equality of opportunity',
            '2b. Difference principle: inequality only if it helps',
            '    the least advantaged',
          ],
        },
      },
      {
        lab: {
          title: 'Choosing behind the veil',
          at: 2,
          intro: 'Come to the ballot table. You are about to choose a society, and the lid hides who you will be in it. Pick carefully.',
          steps: [
            {
              do: 'Read the three societies',
              see: 'Society A: incomes of 10, 20, 30 for a poor, middle and rich person. Society B: 15, 18, 20. Society C: 5, 40, 100. You must pick one without knowing your place.',
            },
            {
              do: 'Pick the safest one',
              ask: 'Which gives the best result for whoever ends up worst off?',
              replies: ['Society A', 'Society B', 'Society C'],
              right: 1,
              why: 'The worst-off person in B gets 15, in A gets 10 and in C gets 5. If you fear landing at the bottom, B is the safest choice. That is the logic of the difference principle.',
            },
            {
              do: 'Ask what a utilitarian would count',
              ask: 'Which society has the highest average income?',
              replies: ['Society A', 'Society B', 'Society C'],
              right: 2,
              why: 'C averages about 48, against 20 in A and about 18 in B. A view that adds up total gains could favor C. Rawls objects that the worst-off person fares worst there.',
            },
            {
              do: 'Challenge the choice',
              ask: 'A gambler says C is worth the risk. How does Rawls reply?',
              replies: ['Gambling is always forbidden', 'Choosing the basic rules of society is too serious to gamble on', 'Averages do not exist'],
              right: 1,
              why: 'Rawls thinks the stakes are your entire life chances, so a cautious rule is rational. Critics reply that people might reasonably take risks for higher averages.',
            },
          ],
          record: 'In your own words: would you choose behind the veil as Rawls expects, or take a gamble, and why?',
          after: 'Whichever you chose, you had to defend a rule you could live with from any seat. That is Rawls’s whole method.',
        },
      },
      { say: 'Rawls does not demand equal incomes. He allows unequal pay if it leaves the poorest better off than an equal split would. That is the key test.' },
      {
        solve: {
          title: 'The worst-off person',
          prompt: 'Rawls’s difference principle picks the society where the worst-off person does best. Society A: 10, 20, 30. Society B: 15, 18, 20. Society C: 5, 40, 100. What income does the worst-off person have in the society it picks? Incomes are in thousands of dollars a year.',
          answer: 15,
          unit: 'thousand dollars',
          hints: [
            'Find the smallest number in each society.',
            'The smallest numbers are 10, 15 and 5. Pick the largest of those.',
          ],
          solution: 'The worst-off person gets 10 in A, 15 in B and 5 in C. The difference principle picks the society where that minimum is highest: B, at 15.',
          after: 'Fifteen. Notice that B is not the richest. It is the one that treats its poorest best.',
        },
      },
      {
        say: 'Robert Nozick answered Rawls in 1974. Justice is not a pattern of results. It is how things came about: was each holding gained fairly?',
        board: {
          title: 'Nozick: entitlement',
          lines: [
            'Just if gained fairly, passed on freely, or repaired if wronged',
            'Taxing earnings to redistribute treats people as tools',
            'Supports only a minimal state (courts, police, defense)',
            'Rawls asks about the pattern. Nozick asks about the path.',
          ],
        },
      },
      { say: 'Utilitarians, from Bentham and Mill, say the right policy produces the greatest total well-being. Critics say that can sacrifice individuals.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A critic says a policy is unfair because it takes earnings people gained legitimately to spread among others. Whose argument is this?',
          replies: ['Rawls’s', 'Hobbes’s', 'Nozick’s', 'Berlin’s'],
          right: 2,
          why: 'Nozick holds that if holdings were gained and passed on fairly, redistribution by the state violates people’s rights. That is the entitlement view.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which would you choose, Rawls or Nozick, and what is the strongest reason against your choice?',
          example: 'I lean toward … because …, but the best objection is …',
        },
      },
    ],
    recap: [
      'Negative liberty is freedom from interference. Positive liberty is the power to act on your own purposes.',
      'Mill’s harm principle: restrict a person only to prevent harm to others.',
      'Rawls: choose rules behind a veil of ignorance. You would guarantee equal liberties and allow inequality only if it helps the worst off.',
      'Nozick judges justice by how holdings came about, not by their pattern. Utilitarians count total well-being.',
    ],
    words: [
      { term: 'negative liberty', means: 'freedom from interference by others' },
      { term: 'positive liberty', means: 'the power to act on your own purposes and govern your own life' },
      { term: 'harm principle', means: 'Mill’s rule that power over a person is justified only to prevent harm to others' },
      { term: 'veil of ignorance', means: 'Rawls’s device: choosing rules without knowing your place in society' },
      { term: 'difference principle', means: 'Rawls’s rule that inequality is just only if it helps the least advantaged' },
      { term: 'utilitarianism', means: 'the view that the right act or policy produces the most overall well-being' },
    ],
    homework: {
      deed: 'Run the veil test on a rule you live under',
      how: 'Pick one real rule, such as a school policy or a local law. Write whether you would accept it if you did not know whose seat you would take. Fifteen minutes.',
      link: 'https://plato.stanford.edu/entries/original-position/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pols301-3',
    title: 'Democracy, rights and their critics',
    minutes: 13,
    goals: [
      'Give the best arguments for democracy and the best against it',
      'Explain why rights can limit majorities',
      'Show with a voting example that majority rule has paradoxes',
    ],
    steps: [
      {
        say: 'Almost everyone says they believe in democracy. Today we test that belief against its best critics. A view is only strong if it survives them.',
        board: {
          title: 'POLS 301 · Lesson 3: Democracy and rights',
          lines: [
            'Why democracy? Why not rule by the wise?',
            'The tyranny of the majority',
            'Rights as limits',
            'A paradox in majority voting',
          ],
        },
      },
      {
        say: 'The oldest critic is Plato. In the Republic he compared a state to a ship. Passengers do not vote on who steers, so why should voters pick leaders?',
        board: {
          title: 'The case against: Plato',
          lines: [
            'Governing is a skill, like navigating a ship',
            'Voters may be swayed by charm and fear',
            'Better: rule by the wise (philosopher-kings)',
            'Modern echo: epistocracy, rule by the knowledgeable',
          ],
        },
      },
      { say: 'A modern version is Jason Brennan’s 2016 book Against Democracy. He argues voters often know little and that this can lead to bad policy.' },
      { say: 'Brennan does not say no one should vote. He argues for ways to give the better informed more weight, such as a voter test. Many find that risky.' },
      {
        say: 'Defenders have strong replies. Who decides who the wise are? And those who rule without being accountable tend to rule for themselves.',
        board: {
          title: 'The case for democracy',
          lines: [
            'Accountability: bad rulers can be removed peacefully',
            'Equal respect: each person counts the same',
            'Learning: ordinary people know their own needs best',
            'No fair test exists for who is wise enough to rule',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest reply to Plato’s ship analogy?',
          replies: ['Ships do not exist', 'No fair way to pick the wise, and unaccountable rulers serve themselves', 'Voters are always right', 'Skill never matters in government'],
          right: 1,
          why: 'Defenders do not claim voters are always wise. They say the wise ruler is hard to identify, and accountability protects against abuse.',
        },
      },
      { say: 'Aristotle gave a milder worry long before. He feared democracy could become rule by the poor for themselves, as oligarchy is rule by the rich.' },
      {
        say: 'Another worry: majorities can be cruel. Madison feared factions in Federalist 10, and Tocqueville warned in the 1830s of the tyranny of the majority.',
        board: {
          title: 'Tyranny of the majority',
          lines: [
            'A majority can use its votes to harm a minority',
            'Madison, Federalist 10: factions, diluted in a large republic',
            'Tocqueville, 1830s: public opinion as a quiet tyranny',
            'Mill: social pressure can bind harder than law',
          ],
        },
      },
      {
        say: 'So democracies add rights. A right is a claim a majority cannot simply vote away. The Bill of Rights puts some things beyond a vote.',
        board: {
          title: 'Rights as limits',
          lines: [
            'A right is a claim that holds even against a majority',
            'Negative rights: do not interfere (free speech)',
            'Positive rights: provide something (education)',
            'The Universal Declaration of Human Rights, 1948',
          ],
        },
      },
      { say: 'Yet if unelected judges can overrule voters, is that democratic? Defenders say rights protect democracy. Critics say judges overreach.' },
      {
        check: {
          ask: 'A town votes to ban a minority religion’s worship. A court strikes the ban down as violating a right. Which tension is this?',
          replies: ['Positive versus negative liberty', 'Majority rule versus rights that limit it', 'State of nature versus contract', 'Equal outcome versus equal opportunity'],
          right: 1,
          why: 'The majority’s vote ran into a protected right. Whether courts should be able to overrule voters is one of democracy’s oldest tensions.',
        },
      },
      { say: 'Now an arithmetic worry. Before the paradox, remember what a vote does: it adds up preferences. Whether adding makes sense is the question.' },
      {
        say: 'Even a clean vote can mislead. The Marquis de Condorcet showed in 1785 that majorities can go in circles. Take three voters and three options.',
        board: {
          title: 'The voting paradox (Condorcet, 1785)',
          lines: [
            'Voter 1: A over B over C',
            'Voter 2: B over C over A',
            'Voter 3: C over A over B',
            'Pairs: A beats B, B beats C, and C beats A. A cycle.',
          ],
        },
      },
      {
        solve: {
          title: 'Count the circle',
          prompt: 'Voters: (1) A>B>C, (2) B>C>A, (3) C>A>B. In a head-to-head vote between C and A, how many of the three voters prefer C?',
          answer: 2,
          unit: 'voters',
          hints: [
            'Check each voter: does that voter rank C above A?',
            'Voter 1 ranks A above C. Voters 2 and 3 rank C above A.',
          ],
          solution: 'Voter 1: A over C. Voter 2: C is second, A third, so C over A. Voter 3: C first, so C over A. That is 2 to 1 for C. A beats B 2 to 1, and B beats C 2 to 1, so the majority is in a circle.',
          after: 'Two. Every option loses to another, so the result depends on the order of the votes. Who sets the agenda matters.',
        },
      },
      { say: 'The lesson: a majority vote can depend on how the question is framed. That does not make voting worthless. It means rules and agendas matter.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'Why is the Condorcet cycle a problem for the idea that majority rule shows what the people want?',
          replies: ['The people want nothing', 'There may be no single option a majority prefers to every other', 'Voters cannot count', 'Every vote is unanimous'],
          right: 1,
          why: 'In the example every option loses to some other, so there is no clear will of the majority. The winner may depend on the order of votes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: give one argument against democracy and the best reply to it.',
          look: ['accountability', 'knowledge', 'majority', 'rights', 'wise'],
          model: 'Plato said voters are unfit to steer the state and the wise should rule. The reply is that no one can reliably tell who the wise are, and rulers who do not answer to the people tend to rule for themselves.',
        },
      },
    ],
    recap: [
      'Plato and modern critics argue ruling takes knowledge. Defenders answer with accountability, equal respect and the lack of a fair test for the wise.',
      'Madison and Tocqueville feared the majority could harm minorities. Rights are claims a majority cannot simply vote away.',
      'Rights that limit majorities raise their own question: how much should unelected courts decide?',
      'Condorcet’s paradox shows majority preferences can cycle, so agendas and voting rules shape outcomes.',
    ],
    words: [
      { term: 'tyranny of the majority', means: 'a majority using its power to oppress a minority' },
      { term: 'faction', means: 'Madison’s word for a group united by a common interest against others or the public good' },
      { term: 'right', means: 'a claim that holds even against what a majority wants' },
      { term: 'epistocracy', means: 'rule by those with the most knowledge' },
      { term: 'Condorcet paradox', means: 'a cycle in majority preferences, with no option beating all others' },
    ],
    homework: {
      deed: 'Find a right that limits a majority and say why it is there',
      how: 'Read the first ten amendments or the UN’s Universal Declaration. Pick one right and write three sentences on what vote it keeps off the table. Fifteen minutes.',
      link: 'https://www.un.org/en/about-us/universal-declaration-of-human-rights',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pols301-4',
    title: 'Using theory to argue about today',
    minutes: 13,
    goals: [
      'Lay out an argument as premises and a conclusion',
      'State the strongest version of a view you reject',
      'Apply two theories to one current dispute',
    ],
    steps: [
      {
        say: 'Last lesson. Theory is not only for old books. It is a toolkit for arguing about the present, and the first tool is knowing what an argument is.',
        board: {
          title: 'POLS 301 · Lesson 4: Theory in use',
          lines: [
            'Premises and a conclusion',
            'Steelmanning: the best version of the other side',
            'Objections and replies',
            'Applying theories to a dispute',
          ],
        },
      },
      {
        say: 'An argument gives reasons for a conclusion. The reasons are premises. A good one is valid (it follows) and sound (the premises are true).',
        board: {
          title: 'The shape of an argument',
          lines: [
            'Premise 1: Restrict people only to prevent harm to others.',
            'Premise 2: Skipping a helmet harms only the rider.',
            'Conclusion: So a helmet law is not justified.',
            'Ask: does it follow? Is each premise true?',
          ],
        },
      },
      { say: 'Notice the move. Disagreement usually lives in one premise. Find it, and a shouting match becomes a question you can test.' },
      { say: 'Philosophers use small examples because the structure shows. Change one fact, such as who pays, and watch the conclusion shift.' },
      {
        check: {
          ask: 'In the helmet argument, someone says a crash also costs others, since public hospitals treat the rider. Which premise are they attacking?',
          replies: ['Premise 1: harm is the only reason', 'Premise 2: skipping a helmet harms only the rider', 'The conclusion alone', 'None of them'],
          right: 1,
          why: 'They say the harm is not confined to the rider. If that is true, Mill’s own principle might allow a law. The dispute is about the premise, not about Mill.',
        },
      },
      {
        say: 'Now the most useful habit here. Before you reject a view, state it so well that its holder says, “Yes, that is what I think.” That is steelmanning.',
        board: {
          title: 'Steelman, then answer',
          lines: [
            'Strawman: a weak version that is easy to knock down',
            'Steelman: the strongest version of the view',
            'Then give your best objection to it',
            'Then ask: what would the other side reply?',
          ],
        },
      },
      { say: 'Lawyers do this too. A good one can state the other side’s case so well that the judge nods. That skill wins arguments and prevents blunders.' },
      { say: 'Why bother? Beating a weak version teaches nothing and leaves the real view untouched. Beating the strong one earns your conclusion.' },
      {
        lab: {
          title: 'Argue the side you dislike',
          at: 1,
          intro: 'Come to the lectern. Odalys has your assignment: defend a side you may not hold. Build the argument one step at a time.',
          steps: [
            {
              do: 'Read the question',
              see: 'Odalys reads: “A city requires everyone to wear a seat belt, with a fine. Defend the side you find harder.” She says she always picks the side she likes least.',
            },
            {
              do: 'Write the best reason for the law',
              ask: 'Which is the strongest reason for the law?',
              replies: ['Because people like rules', 'It prevents serious harm and costs to others, and the burden on freedom is small', 'The judge said so'],
              right: 1,
              why: 'A good argument names a real value, here preventing harm and shared costs, and shows the burden on liberty is small. The other replies give no reason.',
            },
            {
              do: 'Write the best reason against the law',
              ask: 'Which is the strongest reason against?',
              replies: ['Laws are bad', 'Adults decide risks to themselves; the state should not act as parent', 'Nobody uses seat belts'],
              right: 1,
              why: 'This is Mill’s anti-paternalism. It names a value, self-rule over your own life, and says why the law crosses a line.',
            },
            {
              do: 'Find the premise the two sides really dispute',
              ask: 'What are they really disagreeing about?',
              replies: ['Whether cars exist', 'Whether the harm falls only on the driver or also on others', 'Who the mayor is'],
              right: 1,
              why: 'If the harm is only to oneself, Mill favors liberty. If it spreads to others, even Mill allows a law. Naming the premise is the point of the exercise.',
            },
            {
              do: 'Judge the debate',
              see: 'Odalys: “I did not change my mind. But now I can say what the best version of the other side is, and where we split. That is a better place to start.”',
            },
          ],
          record: 'In your own words: the best argument for the side you disagree with, in two sentences.',
          after: 'Winning is not the point. Understanding why a thoughtful person believes it is.',
        },
      },
      { say: 'Now to the present. The hard part is not knowing the theory. It is using it on a messy case, where facts and values are tangled together.' },
      {
        say: 'Now put two theories on one dispute. Take free speech on large online platforms. A Millian and a Rawlsian would start in different places.',
        board: {
          title: 'One dispute, two lenses',
          lines: [
            'Dispute: should platforms remove harmful speech?',
            'Millian: protect speech unless it causes harm to others',
            'Rawlsian: would you accept the rule from any seat?',
            'Each tells you which facts to look for',
          ],
        },
      },
      { say: 'Neither lens settles it. Each tells you what to ask: how much harm, to whom, and who decides. A theory organizes questions. It does not skip them.' },
      { say: 'Debate has a manner too. State the best form of the other view before you object, and thank whoever finds your weak premise. That is how we learn.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'You describe a view you oppose in a way its supporters would call unfair. What have you done?',
          replies: ['Steelmanned it', 'Built a strawman', 'Used the veil of ignorance', 'Proved your point'],
          right: 1,
          why: 'A strawman is a weak version of a view that is easy to beat. It does not answer the real view. Steelmanning does the reverse.',
        },
      },
      {
        say: 'A note on humility. Theory sharpens thinking, but does not make your side right. The best thinkers change their minds when the best objection lands.',
      },
      {
        code: {
          title: 'The strongest objection, and a reply',
          kind: 'write',
          prompt: 'State a view you hold on a public issue in one sentence. Then give the strongest objection to it and a reply, in five to eight sentences.',
          starter: 'I think that',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'States a view', uses: '\\b(I think|I believe|I hold|I feel|I support|I oppose|I argue|I agree|I disagree|my view|my position|should|ought)\\b', flags: 'i' },
            { name: 'Gives an objection', uses: '\\b(objection|objects?|critics?|opponents?|against this|worry|worries|challenge|however|but)\\b', flags: 'i' },
            { name: 'Gives a reply', uses: '\\b(reply|replies|respond|response|answer|in return|counter|even so|still)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|since|therefore|thus|so that)\\b', flags: 'i' },
          ],
          hints: [
            'One sentence for your view. Then “The strongest objection is…” in the opponent’s best words.',
            'Finish with “I would reply that…” and give a reason.',
          ],
          solution: 'I think cities should require adults to wear seat belts. The strongest objection is that competent adults should decide risks to themselves, since the harm of an unbuckled driver falls mostly on that driver. Opponents add that the state should not treat adults as children. I would reply that crashes also cost other people, because public hospitals and insurance spread the bill. The burden on freedom is also very small, since buckling takes a second. Even so, the objection is serious, and I would drop my view if the costs to others were shown to be tiny.',
          review: 'Look for a clear view, an objection stated in a form its holder would accept, a real reply with a reason, and some honesty about what could change the writer’s mind.',
          after: 'That paragraph is the whole class in miniature: a view, its best challenge, and an answer.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is one view you hold that you could now defend better, and what is the objection to it?',
          example: 'I hold that … The best objection is …',
        },
      },
    ],
    recap: [
      'An argument is premises and a conclusion. Disagreements usually live in one premise, so find it.',
      'Steelman a view you reject: state it so well its holder would agree. A strawman is a weak copy.',
      'Theories do not settle disputes, but each tells you which questions and facts to look for.',
      'A good thinker states the best objection to their own view and says what could change their mind.',
    ],
    words: [
      { term: 'premise', means: 'a reason offered in support of a conclusion' },
      { term: 'valid', means: 'of an argument: the conclusion follows from its premises' },
      { term: 'sound', means: 'of an argument: valid, with premises that are true' },
      { term: 'steelman', means: 'the strongest version of a view, stated fairly' },
      { term: 'strawman', means: 'a weak version of a view that is easy to attack' },
      { term: 'paternalism', means: 'limiting a person’s freedom for their own good' },
    ],
    homework: {
      deed: 'Steelman a view you disagree with, in one paragraph',
      how: 'Pick a public issue where you hold a view. Write the best argument for the other side, one a supporter would sign. Then write what you would reply. Twenty minutes.',
      link: 'https://plato.stanford.edu/entries/paternalism/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pols301-5',
    title: 'Reading a great text without getting lost',
    minutes: 13,
    goals: [
      'Find the claim, the reason and the example in a hard passage',
      'Tell an author’s own view from an objection he is reporting',
      'Summarize a passage in two or three honest sentences',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you met Hobbes and Locke. Now you read them yourself, because the real skill is reading hard prose.',
        board: {
          title: 'POLS 301 · Lesson 5: Reading a great text',
          lines: [
            'Claim: what the author wants you to believe',
            'Reason: why, according to the author',
            'Example: the case that makes it concrete',
            'Objection: what the author expects you to say back',
          ],
        },
      },
      { say: 'Old texts feel hard for three reasons: long sentences, odd spelling, and big claims tucked into small asides. A method beats raw effort.' },
      { say: 'Read a paragraph once for the gist. Read it again with a pencil. Mark C for a claim, R for a reason and E for an example. Then say it back.' },
      {
        say: 'Try Hobbes, chapter 13 of Leviathan. He says people are roughly equal, because even the weakest can kill the strongest by scheming or teaming up.',
        board: {
          title: 'Hobbes, Leviathan ch. 13, marked up',
          lines: [
            'C: people are roughly equal in what matters here',
            'R: the weak can kill the strong, by plotting or by allies',
            'E: a weak man who plots, or joins with allies',
            'So: nobody is safe, and fear spreads',
          ],
        },
      },
      { say: 'Notice the order. Equality is only a step. Hobbes uses it to reach his real point: with no one safe, everyone has reason to strike first.' },
      {
        check: {
          ask: 'In the marked passage, “the weak can kill the strong” is which part?',
          replies: ['The final conclusion about government', 'A reason supporting the claim of rough equality', 'An objection from a critic', 'A question Hobbes leaves open'],
          right: 1,
          why: 'It is the reason for the claim that people are roughly equal. Equality is itself a step toward Hobbes’s larger conclusion about fear and the need for a sovereign.',
        },
      },
      { say: 'Now Locke. In chapter 5 of the Second Treatise he asks how anyone comes to own anything, when the earth begins as common property.' },
      {
        say: 'His answer is labor. You own your body and its work. When you mix your labor with something unowned, like picking acorns, it becomes yours.',
        board: {
          title: 'Locke, Second Treatise ch. 5, marked up',
          lines: [
            'C: labor turns common things into private property',
            'R: you own your body, so you own its work',
            'E: acorns gathered, apples picked, land tilled',
            'Limits: leave enough, and as good, for others; no waste',
          ],
        },
      },
      { say: 'The limits matter as much as the claim. You may not take so much that it spoils, or leave others nothing. A reader who skips them misreads him.' },
      {
        check: {
          ask: 'A student writes: “Locke says you can own anything you want.” What did the student skip?',
          replies: ['Nothing; that is his view', 'His limits: enough and as good left for others, and no spoilage', 'His claim that government owns everything', 'His belief that labor creates no rights'],
          right: 1,
          why: 'Locke’s claim comes with limits. You may take what you can use without waste, and only while enough, and as good, remains for others.',
        },
      },
      { say: 'Three common mistakes: taking a description for a wish, quoting a line without its limits, and mixing a view he reports with a view he holds.' },
      {
        say: 'Hobbes’s “solitary, poor, nasty, brutish, and short” describes life without a sovereign. He does not say all life is like that.',
        board: {
          title: 'Three misreadings to catch',
          lines: [
            'Description taken for a wish or a verdict',
            'A line quoted without its limits or its condition',
            'An objection the author reports, read as his own view',
          ],
        },
      },
      { say: 'You will see that last one often. Authors raise a rival view to answer it. Does he say “some think” or “I say”? That tells you whose view it is.' },
      { say: 'Now try it at the demonstration table. Four case cards are laid out, each a sentence from a paraphrased passage. Sort them.' },
      {
        lab: {
          title: 'Sorting a passage: claim, reason, example',
          at: 0,
          intro: 'Come to the demonstration table. Each card is one sentence of a paraphrased passage. Decide what job it does.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'Card: “Since you own your body, you own what your body does.” Its job?',
              replies: ['A reason', 'An objection', 'An example'],
              right: 0,
              why: 'It supports the claim that labor creates ownership. It is the “because” behind the conclusion, so it is a reason.',
            },
            {
              do: 'Read the second card',
              ask: 'Card: “A woman gathers acorns beneath an oak.” Its job?',
              replies: ['The main claim', 'An example', 'A limit'],
              right: 1,
              why: 'It makes the idea concrete with a single case. Examples illustrate. They do not prove the claim by themselves.',
            },
            {
              do: 'Read the third card',
              ask: 'Card: “Some will say the earth belongs to everyone, so no one may take any of it.” Whose view?',
              replies: ['Locke’s own', 'An objection he is about to answer', 'Hobbes’s'],
              right: 1,
              why: '“Some will say” signals a rival view that the author raises in order to reply. Reading it as his own is the classic misreading.',
            },
            {
              do: 'Read the last card',
              see: 'Card: “But no one may take more than they can use before it spoils.” The card is a limit. Locke attaches it to his claim so that ownership does not become waste.',
            },
          ],
          record: 'In your own words: how can you tell an author’s own view from a view he is only reporting?',
          after: 'Good. Sorting each sentence by its job turns a wall of old prose into a short argument you can check.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend how to read a hard passage: what you mark, and what small phrase tells you whose view a sentence is.',
          look: ['claim', 'reason', 'example', 'some', 'objection', 'view'],
          model: 'Read for the gist, then mark the claim, the reason and the example. Watch for phrases like “some say”, which signal a view the author reports in order to answer, not his own.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Summarize Locke on property',
          kind: 'write',
          prompt: 'In two or three sentences, in your own words, state Locke’s claim about how property begins and the limit he puts on it. Do not use quotation marks.',
          starter: '',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Names the claim: labor and ownership', uses: '\\blabou?r', flags: 'i' },
            { name: 'Names a limit', uses: '\\b(limit|enough|spoil|waste|as good|leave)\\b', flags: 'i' },
            { name: 'No quotation marks', lacks: '[“”"]' },
          ],
          hints: [
            'Start with: “Locke argues that people come to own things when…”',
            'Add one sentence beginning “But he limits this because…” and name the limit.',
          ],
          solution: 'Locke argues that people come to own things when they mix their labor with what nature provides, since each person owns his own body and its work. But he limits this by saying you must leave enough, and as good, for others and may not let what you take spoil.',
          review: 'Look for a claim and a because, then the limit, in the writer’s own words. No copying, no quotation marks, and no view added that Locke did not hold.',
          after: 'That is a summary an examiner would accept: a claim, its reason, its limit.',
        },
      },
      { say: 'Check your own work like this. Could someone who never read Locke understand it? Does it have a claim and a because? Did you leave any limit out?' },
    ],
    recap: [
      'Mark claim, reason and example. The claim is rarely the first sentence.',
      'Phrases like “some say” signal a view the author reports in order to answer it.',
      'A summary keeps the claim, its reason and its limits, in your own words.',
    ],
    words: [
      { term: 'claim', means: 'the point an author wants the reader to accept' },
      { term: 'reason', means: 'a statement offered in support of a claim' },
      { term: 'paraphrase', means: 'to put an idea in your own words, keeping the meaning' },
      { term: 'proviso', means: 'a condition attached to a claim, such as Locke’s limits' },
      { term: 'primary source', means: 'the original text, not a summary of it' },
    ],
    homework: {
      deed: 'Read one page of Locke or Hobbes and mark claim, reason, example',
      how: '1) Open a free text: Hobbes’s Leviathan chapter 13 or Locke’s Second Treatise chapter 5. 2) Read one page. 3) Print it or copy it into a document and mark C, R and E. 4) Write a three-sentence summary in your own words. Save the page. Twenty-five minutes.',
      link: 'https://plato.stanford.edu/entries/locke-political/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pols301-6',
    title: 'Justice by the numbers: veil, maximin, entitlement',
    minutes: 13,
    goals: [
      'Pick the option the difference principle favors from a table of incomes',
      'Tell what makes an average and a worst-off group choose differently',
      'Use Nozick’s ballgame example to test a fairness claim',
    ],
    steps: [
      {
        say: 'Unit one gave you Rawls and Nozick in words. Today you test them on numbers, because a theory is easier to trust once it has chosen something.',
        board: {
          title: 'POLS 301 · Lesson 6: Justice by the numbers',
          lines: [
            'Rawls: judge a society by how its worst-off fare',
            'Maximin: pick the option with the best worst case',
            'Harsanyi: pick the best average instead',
            'Nozick: fair if the steps were free',
          ],
        },
      },
      { say: 'Behind Rawls’s veil of ignorance you do not know your place. So he says you would guard against landing at the bottom.' },
      {
        say: 'That gives a rule of thumb called maximin: look at the worst outcome in each option, then choose the option where that worst outcome is highest.',
        board: {
          title: 'Three societies, five people each',
          lines: [
            'A: 12  30  40  50  68    average 40',
            'B: 25  30  32  35  38    average 32',
            'C: 20  25  30  35  40    average 30',
            'Maximin: look at the lowest number in each row',
          ],
        },
      },
      { say: 'Society A is richest on average but leaves one person at 12. Society B has a lower average, yet its worst-off person earns 25. Different bets.' },
      {
        solve: {
          title: 'What does maximin pick?',
          prompt: 'Use the three societies on the board: A (12, 30, 40, 50, 68), B (25, 30, 32, 35, 38), C (20, 25, 30, 35, 40). What is the worst-off income in the society maximin picks?',
          answer: 25,
          unit: 'income units',
          hints: [
            'Find the lowest number in each row: 12, 25 and 20.',
            'Maximin picks the row whose lowest number is highest, which is society B.',
          ],
          solution: 'Worst-off incomes are A: 12, B: 25, C: 20. Maximin picks the largest of these, which is B, whose worst-off person earns 25.',
          after: 'Right. B wins on the worst case even though A has the highest average.',
        },
      },
      {
        say: 'Before the second rule, a caution. The difference principle speaks of the least advantaged group, not one unlucky person.',
        board: {
          title: 'Reading the rules carefully',
          lines: [
            'Maximin: a rule of thumb for choosing behind the veil',
            'Difference principle: judge by the least advantaged group',
            'Neither asks for equal incomes',
            'Both ask: who is at the bottom, and are they better off?',
          ],
        },
      },
      { say: 'John Harsanyi replied that people behind the veil would maximize the average, since each place is equally likely. Rawls said that gambles with lives.' },
      {
        solve: {
          title: 'What does the average pick?',
          prompt: 'Using the same three societies, what is the average income of society A? (Add the five incomes and divide by five.)',
          answer: 40,
          unit: 'income units',
          hints: [
            'Add: 12 + 30 + 40 + 50 + 68.',
            'The sum is 200. Divide by 5.',
          ],
          solution: '12 + 30 + 40 + 50 + 68 = 200. Divided by 5 that is 40. A has the highest average, so Harsanyi’s rule picks A.',
          after: 'So the same table gives two answers. The theories differ in what they fear.',
        },
      },
      {
        check: {
          ask: 'A policy lifts the worst-off group from 20 to 24 and the richest from 80 to 120. Does it pass the difference principle?',
          replies: ['No, inequality grew', 'Yes, the worst-off group is better off', 'No, the rich gained more', 'Yes, because the average rose'],
          right: 1,
          why: 'The difference principle allows inequality if it benefits the worst-off. Here the worst-off gain, so it passes, even though the gap grew. Whether 20 to 24 is enough is another debate.',
        },
      },
      { say: 'Compare the worst-off group before and after a policy. Do not look at the gap, and do not look at the average. Look at the bottom.' },
      { say: 'Many students think Rawls just wants equality. He does not. Inequalities are allowed, but only when they help those at the bottom.' },
      {
        check: {
          ask: 'A policy cuts the richest from 100 to 60 and the worst-off from 20 to 18. What does Rawls say?',
          replies: ['Fine, it is more equal', 'Fine, the average stayed the same', 'It fails, since the worst-off lose', 'It fails, because the rich should keep more'],
          right: 2,
          why: 'The difference principle looks at the worst-off. They are worse off, so the policy fails, even though the gap narrowed. Rawls does not value equality for its own sake.',
        },
      },
      { say: 'Robert Nozick came at it another way. In 1974 he asked: start with a distribution you like, then let people freely spend their money.' },
      {
        say: 'Basketball star Wilt Chamberlain signs a deal. Each home ticket carries an extra 25 cents for him. A million fans happily pay it over a season.',
        board: {
          title: 'Nozick’s Wilt Chamberlain example',
          lines: [
            'Start with a distribution you think is just',
            'A million fans each choose to pay 25 cents',
            'Chamberlain ends up far richer, by free choices',
            'Is the new distribution unjust? If not, why?',
          ],
        },
      },
      {
        solve: {
          title: 'How much did he earn?',
          prompt: 'In Nozick’s example, one million fans each pay 25 cents extra over a season. How many dollars does Chamberlain receive?',
          answer: 250000,
          unit: 'dollars',
          accept: ['$250,000', '250000'],
          hints: [
            '25 cents is $0.25.',
            'One million times $0.25.',
          ],
          solution: '1,000,000 × $0.25 = $250,000. Nozick’s point: nobody was forced, so a large gain from small free choices is not unjust on its face.',
          after: 'That is his challenge to anyone who wants to keep a pattern fixed: free choices disturb it.',
        },
      },
      { say: 'Nozick’s lesson is about process. Free choices undo any pattern you like, so keeping it takes constant interference. That is his charge.' },
      { say: 'Rawls’s side can reply. The deal happens inside rules of money, contract and tax that no one chose, and those background rules should be fair.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: which is the better test of a just society, how its worst-off fare or how freely its steps were taken? Why?',
          example: 'I think … because …',
        },
      },
    ],
    recap: [
      'Maximin picks the option with the best worst case. Harsanyi’s rule picks the best average. They can disagree.',
      'The difference principle permits inequality only when it helps the worst-off. It is not a demand for equality.',
      'Nozick tests patterns with free choices. Rawls replies that the background rules must be fair too.',
    ],
    words: [
      { term: 'maximin', means: 'choose the option whose worst outcome is best' },
      { term: 'difference principle', means: 'Rawls: inequalities are just only if they help the worst-off' },
      { term: 'original position', means: 'Rawls’s imagined choice of rules behind the veil' },
      { term: 'entitlement', means: 'Nozick: what you hold is just if you got it by fair steps' },
      { term: 'background institutions', means: 'the basic rules of property, contract and tax' },
    ],
    homework: {
      deed: 'Apply maximin to two options in your own life or town',
      how: '1) Pick a real choice with two options, such as two bus plans, two school budgets or two dorm rules. 2) List who is affected and how each option treats the worst-off person. 3) Write which option maximin picks and which option an average picks. 4) Note whether they agree. Twenty minutes.',
      link: 'https://plato.stanford.edu/entries/original-position/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pols301-7',
    title: 'Voting rules: one electorate, three winners',
    minutes: 13,
    goals: [
      'Count first choices, a runoff and a Borda score on one set of ballots',
      'Say why the same voters can elect different people under different rules',
      'Name what Arrow’s theorem says about a perfect voting rule',
    ],
    steps: [
      {
        say: 'Democracy must turn many preferences into one result. Unit one showed a circle of preferences can break majority rule. Now we count real ballots.',
        board: {
          title: 'POLS 301 · Lesson 7: Voting rules',
          lines: [
            'Plurality: most first choices wins',
            'Runoff: top two meet again',
            'Borda: points for every rank',
            'Condorcet winner: beats everyone head to head',
          ],
        },
      },
      {
        say: 'One hundred voters rank three candidates, A, B and C. Copy the ballots. Forty rank A first, thirty-five rank C first, and twenty-five rank B first.',
        board: {
          title: '100 voters, three candidates',
          lines: [
            '40 voters: A > B > C',
            '35 voters: C > B > A',
            '25 voters: B > C > A',
            '(“>” means ranked above)',
          ],
        },
      },
      { say: 'Under plurality, only first choices count. A has 40, C has 35 and B has 25. So A wins with 40 percent, and sixty percent preferred someone else.' },
      { say: 'Many places add a runoff for this reason. The top two, A and C, meet again, and the voters whose first choice is out choose between them.' },
      { say: 'Ranked-choice voting does that in one step from the rankings. Maine uses it for federal races, and New York City for primaries.' },
      {
        say: 'Before you count, learn the Borda rule. With three candidates, a first place earns two points, second earns one, and third earns none.',
        board: {
          title: 'Borda with three candidates',
          lines: [
            'First place: 2 points. Second: 1. Third: 0.',
            'Each voter hands out 3 points in all',
            'Multiply each ballot’s points by how many voters hold it',
            'Check: all scores add up to voters × 3',
          ],
        },
      },
      { say: 'Walk through the ballots to see how it works. Use the ballot table: I have the tallies laid out as cards.' },
      {
        lab: {
          title: 'Three rules, one set of ballots',
          at: 2,
          intro: 'Come to the ballot table. The hundred ballots are laid out in three piles. Run each rule.',
          steps: [
            {
              do: 'Count first choices',
              ask: 'Who wins by plurality?',
              replies: ['A, with 40 votes', 'B, with 25 votes', 'C, with 35 votes'],
              right: 0,
              why: 'A has the most first choices, 40 against 35 for C and 25 for B. Plurality ignores everything below first place.',
            },
            {
              do: 'Run the runoff, A against C',
              ask: 'Who wins when only A and C remain?',
              replies: ['A, with 40', 'C, with 60', 'It is a tie'],
              right: 1,
              why: 'The 40 A voters back A. The 35 C voters back C, and so do the 25 B voters, who rank C above A. C wins 60 to 40.',
            },
            {
              do: 'Compare B with each rival',
              ask: 'B against A, head to head. Who wins?',
              replies: ['A, 40 to 60', 'B, 60 to 40', 'A tie, 50 to 50'],
              right: 1,
              why: 'The 35 C voters and the 25 B voters both rank B above A: 60 voters. Only the 40 A voters prefer A. B also beats C, 65 to 35, so B is the Condorcet winner.',
            },
            {
              do: 'Score the Borda count',
              see: 'With three candidates, first place earns 2 points, second earns 1 and third earns 0. A scores 80, C scores 95 and B scores 125. Borda also elects B.',
            },
          ],
          record: 'In your own words: which winner is fairest here, and why do the rules disagree?',
          after: 'Three rules, three winners from the same hundred people. The rule is part of the result.',
        },
      },
      {
        solve: {
          title: 'Check the Borda score',
          prompt: 'Using the ballots (40: A>B>C, 35: C>B>A, 25: B>C>A) and points of 2, 1 and 0, what is candidate C’s Borda score?',
          answer: 95,
          unit: 'points',
          hints: [
            'C is first for 35 voters (2 points each), second for 25 voters (1 point each), and third for 40 voters (0).',
            '35 × 2 = 70, plus 25 × 1 = 25.',
          ],
          solution: 'C: 35 × 2 = 70, plus 25 × 1 = 25, plus 40 × 0 = 0. Total 95. A has 80 and B has 125. The totals add to 300, which is 100 voters times 3 points.',
          after: 'Checking that the totals add up is the quick test that you did not slip.',
        },
      },
      {
        check: {
          ask: 'What is a Condorcet winner?',
          replies: ['The candidate with the most first choices', 'The candidate who beats every rival in head-to-head votes', 'The candidate with the highest Borda score always', 'The candidate who wins the runoff'],
          right: 1,
          why: 'A Condorcet winner beats each rival one on one. Sometimes none exists, as in the circle from unit one. When one exists, many people think it should win.',
        },
      },
      { say: 'Real voters also think ahead. If B’s supporters expect A to win, some may vote for C. Rules differ in how much they invite that kind of gaming.' },
      { say: 'Is any rule perfect? In 1951 Kenneth Arrow proved that with three or more options, no ranked rule meets a short list of fairness conditions at once.' },
      {
        say: 'This does not mean voting is hopeless. It means every rule trades something. You pick the rule whose weaknesses you can live with, and say so openly.',
        board: {
          title: 'What each rule risks',
          lines: [
            'Plurality: a spoiler splits the vote; may lack a majority',
            'Runoff: can eliminate the Condorcet winner, as here',
            'Borda: sensitive to who else is on the ballot',
            'Arrow: no ranked rule is free of every flaw',
          ],
        },
      },
      {
        check: {
          ask: 'In the ballots above, which rule elected the candidate who beats everyone head to head?',
          replies: ['Plurality', 'Runoff', 'Borda', 'None of the three'],
          right: 2,
          why: 'B is the Condorcet winner. Plurality elected A and the runoff elected C. Borda elected B, though Borda does not always match the Condorcet winner.',
        },
      },
      { say: 'In real life the rule is itself a choice, made by a vote or a ballot measure. Ask who picked the rule, and who would gain from changing it.' },
      { say: 'Mistakes to avoid: calling plurality “the majority’s choice”, forgetting a runoff can drop a widely liked candidate, and not checking point totals.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain how the same voters can elect three different people, and what that says about the choice of voting rule.',
          look: ['plurality', 'runoff', 'Borda', 'rule', 'first choice', 'head to head'],
          model: 'Plurality counts first choices only. A runoff drops all but two, and Borda scores every rank. Each uses different information from the same ballots, so the winner depends on the rule chosen.',
        },
      },
    ],
    recap: [
      'Plurality, runoff and Borda can give three different winners from the same ballots.',
      'A Condorcet winner beats every rival head to head. Sometimes none exists.',
      'Arrow: no ranked voting rule satisfies every fairness condition at once, so every rule trades something.',
    ],
    words: [
      { term: 'plurality', means: 'the most votes, even if under half' },
      { term: 'runoff', means: 'a second round between the top two candidates' },
      { term: 'Borda count', means: 'points for each rank on every ballot, then added up' },
      { term: 'Condorcet winner', means: 'the candidate who beats every other in head-to-head votes' },
      { term: 'spoiler', means: 'a candidate who splits a bloc’s vote and changes the winner' },
      { term: 'ranked-choice voting', means: 'voters rank candidates; the last-place one drops out round by round' },
    ],
    homework: {
      deed: 'Run three voting rules on a real choice you make with friends',
      how: '1) Ask 7 to 10 friends or family to rank 3 options, such as dinner places or movies, on a slip of paper. 2) Count first choices, a runoff and a Borda score (2, 1, 0). 3) Write down whether the three rules agree. 4) Save your tally. Twenty-five minutes.',
      link: 'https://plato.stanford.edu/entries/social-choice/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pols301-8',
    title: 'Rights in conflict: the harm test in practice',
    minutes: 12,
    goals: [
      'Apply Mill’s harm principle to a concrete rule in four questions',
      'Separate harm to others from harm only to oneself, and from offense',
      'Write a short, balanced application of a theory to a case',
    ],
    steps: [
      {
        say: 'Rights collide in practice. Your music is a right to you and noise to your neighbor. Today you apply Mill’s harm principle to cases.',
        board: {
          title: 'POLS 301 · Lesson 8: The harm test',
          lines: [
            'Mill, On Liberty (1859): the harm principle',
            'Power over a person is justified to stop harm to others',
            'A person’s own good alone is not enough',
            'Four questions turn this into a method',
          ],
        },
      },
      { say: 'Mill’s rule: the only good reason for using power against someone, against their will, is to prevent harm to others. Your own good is not enough.' },
      {
        say: 'That sounds clean. In practice you need questions. Use these four on any proposed rule, in this order.',
        board: {
          title: 'The harm test, in four questions',
          lines: [
            '1. Who is affected, and how?',
            '2. Is the harm to others, or only to the person himself?',
            '3. Is it real harm, or only offense or dislike?',
            '4. Is the rule narrow, or a blunter tool than needed?',
          ],
        },
      },
      {
        say: 'Case one: a town bans amplified music after 10 PM. Neighbors who cannot sleep are affected. The harm is to others, real, and the rule is narrow.',
        board: {
          title: 'Case 1: a quiet-hours rule',
          lines: [
            'Affected: neighbors who cannot sleep',
            'Harm to others? Yes, loss of sleep',
            'Real harm, not just taste? Yes',
            'Narrow? Yes, one hour of the day',
          ],
        },
      },
      {
        say: 'Mill also defended free speech with the same spirit. Silencing an opinion may silence a truth, part of a truth, or leave a true belief unchallenged.',
        board: {
          title: 'Mill on free speech, in three parts',
          lines: [
            'The silenced opinion may be true',
            'It may hold part of the truth',
            'Even if false, it keeps the true view alive and examined',
          ],
        },
      },
      { say: 'Back to case one: the quiet-hours rule passes the test. That is the point. Mill is not against all rules, only rules that do not answer to harm.' },
      {
        check: {
          ask: 'A town fines adults for riding a bicycle without a helmet. Mill’s test asks first:',
          replies: ['Whether most people agree', 'Whether the rule mainly protects the rider himself', 'Whether helmets are cheap', 'Whether the town can afford to enforce it'],
          right: 1,
          why: 'The key question is whether the harm is to others or only to the person. A helmet rule mostly protects the rider, which is why Mill would resist it and others would argue costs spread to the public.',
        },
      },
      { say: 'Case two is harder. A resident paints a political slogan on a garage in colors some neighbors find ugly. They feel offended. Is that harm?' },
      { say: 'Mill would say no: offense is not harm. Some later thinkers, like Joel Feinberg, say very serious offense can count. Mere dislike does not.' },
      {
        check: {
          ask: 'Neighbors dislike a garage slogan. On Mill’s test, what follows?',
          replies: ['The slogan can be banned, since people dislike it', 'It is offense, not harm, so the harm test gives no reason to ban it', 'It must be removed within a week', 'Only the mayor can decide'],
          right: 1,
          why: 'On the standard reading, offense or dislike is not harm. Without harm to others, the harm test offers no ground for banning it, though other rules may apply.',
        },
      },
      { say: 'Case three mixes the two. A seat-belt rule mostly protects the wearer, but injuries also cost others, in emergency care and insurance.' },
      { say: 'That is a real argument. Whether the cost to others is large enough to justify a rule is the heart of the debate, not a trick of the test.' },
      {
        say: 'Write your application as a short record of the decision. Keep it to four parts, so a busy reader can find each part at a glance.',
        board: {
          title: 'A decision record',
          lines: [
            'Facts: who is affected, and what is known',
            'Test: the four answers, in order',
            'Open question: what the test cannot settle',
            'What would change my mind',
          ],
        },
      },
      { say: 'Good applications do three things: name who is affected, admit what the test cannot decide, and say which facts would change the answer.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Apply the harm test',
          kind: 'write',
          prompt: 'A town proposes banning adults from using electric scooters on the sidewalk. Apply Mill’s harm test in five to seven sentences, and name one fact that would change your view.',
          starter: 'On Mill’s test, the question is',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Five to seven sentences', sentences: [5, 7] },
            { name: 'Says who is affected or harmed', uses: '\\b(pedestrians?|walkers?|riders?|neighbors?|people|harm)\\b', flags: 'i' },
            { name: 'Uses the harm to others idea', uses: '\\b(harm|injur|risk)\\w*\\b.*\\b(others?|pedestrians?|walkers?)\\b|\\b(others?|pedestrians?|walkers?)\\b.*\\b(harm|injur|risk)', flags: 'i' },
            { name: 'Names a fact that would change the view', uses: '\\b(if|unless|depends|would change|evidence|data)\\b', flags: 'i' },
          ],
          hints: [
            'Say who is affected: pedestrians on the sidewalk, and the riders. Is the risk to others or to the rider?',
            'Say whether the rule is narrow. Then finish with “My view would change if…” and a fact.',
          ],
          solution: 'On Mill’s test, the question is whether scooters on sidewalks harm others, not whether they annoy people. Pedestrians can be injured by collisions, which is harm to others and not only to the rider. So some rule is justified. But a full ban is blunt if a speed limit or a bike lane would do the job. I would favor a narrow rule, such as a walking-pace limit on crowded sidewalks. My view would change if local injury data showed few collisions, since then the harm would be too small for any ban.',
          review: 'Look for a clear statement of who is harmed and whether it is harm to others, the narrowness question, honesty about what the test leaves open, and a fact that would change the answer.',
          after: 'Good. You used the theory to ask better questions, not to avoid deciding.',
        },
      },
      {
        note: {
          prompt: 'In your own words: where does Mill’s harm test give a clear answer, and where does it leave the real argument?',
          example: 'The test is clear when … but leaves open …',
        },
      },
    ],
    recap: [
      'Mill: power over a person is justified to prevent harm to others, not for his own good alone.',
      'Ask four questions: who is affected, harm to others or himself, real harm or offense, and is the rule narrow.',
      'A good application names what the test cannot settle and the fact that would change the answer.',
    ],
    words: [
      { term: 'harm principle', means: 'Mill: power over a person is justified only to prevent harm to others' },
      { term: 'paternalism', means: 'limiting a person’s freedom for their own good' },
      { term: 'offense', means: 'upset or dislike, which Mill does not count as harm' },
      { term: 'narrow rule', means: 'a rule that goes no further than the harm requires' },
    ],
    homework: {
      deed: 'Run the four-question harm test on one real local rule',
      how: '1) Pick a real rule you can read: a campus policy, a city ordinance or an apartment rule. 2) Answer the four questions in writing. 3) Say whether the rule passes and what fact would change your answer. 4) Save the page. Twenty-five minutes.',
      link: 'https://plato.stanford.edu/entries/mill-moral-political/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pols301-9',
    title: 'The one-page memo: theory in a staffer’s hands',
    minutes: 13,
    goals: [
      'Lay out a one-page policy memo that a busy official can use',
      'Use a value lens to compare two options fairly',
      'Report public comments accurately and say what they cannot show',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Theory rarely appears as a lecture at work. It appears as a memo. Today you write one, the way a city council staffer does.',
        board: {
          title: 'POLS 301 · Lesson 9: The one-page memo',
          lines: [
            'The case: a council vote on Tuesday',
            'The product: one page, due Monday noon',
            'The reader: busy, smart, not an expert',
            'The test: can she decide from this page?',
          ],
        },
      },
      { say: 'The case: Councilmember Rivera votes Tuesday on closing Main Street to cars on Saturdays. Her aide, Dana, must give her one page by Monday noon.' },
      { say: 'Dana does not ask what she personally thinks. She asks what the councilmember needs to know to choose well, and what she might regret not knowing.' },
      {
        say: 'Staff memos follow a standard shape. Busy readers stop early, so the answer goes first, then the facts, the options, and your recommendation.',
        board: {
          title: 'The shape of a policy memo',
          lines: [
            'Heading: To, From, Date, Re',
            'Bottom line: your recommendation in two sentences',
            'Background: the three facts that matter most',
            'Options: two or three, each with pros and cons',
            'Recommendation, and what is still unknown',
          ],
        },
      },
      { say: 'Dana drafts in Google Docs or Word. She pulls facts from the city’s agenda packet, the staff report and the municipal code.' },
      { say: 'A memo is judged by one test. Could the councilmember vote well from this page alone, with no one in the room to explain it?' },
      {
        say: 'This is where theory helps. Read each option through a lens from this class. A lens does not decide. It shows what an option asks of people.',
        board: {
          title: 'Lenses for the Main Street closure',
          lines: [
            'Liberty: whose freedom to drive or park is limited?',
            'Harm: who is hurt now, by traffic, noise, or lost sales?',
            'Fairness: who gains, and who pays, and are they the same?',
            'Consent: were the affected people asked?',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the “bottom line” of the memo?',
          replies: ['A history of the street since 1900', 'The council should approve a six-month Saturday pilot, with a review in March', 'A list of every email received', 'A quotation from Rawls'],
          right: 1,
          why: 'The bottom line is the answer, stated first: what to do and when to check. Background and quotations come after, if at all.',
        },
      },
      { say: 'Dana lists two options. Option A: a six-month Saturday pilot with a review. Option B: no closure, and a bike lane instead. She treats both fairly.' },
      { say: 'Fair means giving each option its strongest case, in words its supporters would accept. That is the steelman from unit one, as a work habit.' },
      {
        say: 'Dana also has public comments: 120 emails. Counting them is easy. Saying what they mean is the careful part. A pile of emails is not a poll.',
        board: {
          title: 'Reporting public comments',
          lines: [
            'Count: 78 support, 30 oppose, 12 neutral, out of 120',
            'Say it plainly: 65% of comments supported',
            'Say what it is not: not a random sample of residents',
            'Say who wrote: mostly people who chose to write',
          ],
        },
      },
      {
        solve: {
          title: 'What share supported?',
          prompt: 'Of 120 public comments, 78 support the closure, 30 oppose it and 12 are neutral. What percent of the comments support it?',
          answer: 65,
          unit: 'percent',
          hints: [
            'Divide 78 by 120.',
            '78 ÷ 120 = 0.65.',
          ],
          solution: '78 ÷ 120 = 0.65, which is 65 percent. Report it as “65 percent of the comments received”, never as “65 percent of residents”.',
          after: 'Right. Notice the care in the wording. A wrong claim here would embarrass the councilmember.',
        },
      },
      {
        check: {
          ask: 'Which sentence about those 120 emails is the most honest?',
          replies: ['Residents support the closure by 65 percent', 'Most of the 120 comments received supported it, but they are not a random sample', 'The emails prove the closure is popular', 'The 12 neutral emails should be ignored'],
          right: 1,
          why: 'It says what was counted and what it cannot show. People who write in are not a random sample, so a count of emails is not a poll of residents.',
        },
      },
      { say: 'The ethics are simple and strict. Be accurate. Say what you do not know. Never hide the best argument against your own recommendation.' },
      { say: 'Last, the handoff. Dana emails the memo with two lines on top: the bottom line and a promise to answer questions before Tuesday. Short, plain, useful.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the bottom line and the options',
          kind: 'write',
          prompt: 'Write the top of Dana’s memo: a two-sentence bottom line, then Option A and Option B each in one sentence with a main pro and a main con.',
          starter: 'Bottom line:',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Starts with a bottom line', uses: 'bottom line', flags: 'i' },
            { name: 'Gives a recommendation', uses: '\\b(recommend|should|approve|propose|suggest)\\b', flags: 'i' },
            { name: 'Names Option A and Option B', uses: 'Option A[\\s\\S]*Option B' },
            { name: 'Gives a pro and a con', uses: '\\b(but|however|although|downside|risk|cost|concern)\\b', flags: 'i' },
          ],
          hints: [
            'Write “Bottom line:” then two sentences: what you recommend and when it should be reviewed.',
            'Then “Option A:” with one pro and one con, and “Option B:” with the same.',
          ],
          solution: 'Bottom line: I recommend approving a six-month Saturday pilot with a review in March. It tests the idea at low cost and keeps the option to reverse. Option A, the pilot: it gives shoppers and walkers more room and it can be undone, but some shops may lose Saturday drivers. Option B, no closure and a new bike lane: it avoids disruption, but it does little for the walkers who now crowd the narrow sidewalks.',
          review: 'Look for the answer first, a clear recommendation, two options each fairly stated with a pro and a con, and no claims the facts cannot support.',
          after: 'That is the top of a real memo. The rest is facts, and the facts have to be right.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which lens from this class would help most on a real decision you face, and what would it make you ask?',
          example: 'The harm lens would make me ask …',
        },
      },
    ],
    recap: [
      'A policy memo puts the bottom line first: heading, answer, three facts, two or three options, recommendation, unknowns.',
      'Value lenses (liberty, harm, fairness, consent) show what each option asks of people. They do not decide.',
      'Report public comments as a count of comments received, not as a poll of residents.',
    ],
    words: [
      { term: 'bottom line', means: 'the answer or recommendation, stated first' },
      { term: 'agenda packet', means: 'the documents a public body publishes before a meeting' },
      { term: 'staff report', means: 'the staff’s written analysis of an item on the agenda' },
      { term: 'pilot', means: 'a trial of a policy for a limited time, to learn from it' },
      { term: 'sample', means: 'the people actually measured; a self-selected sample is not random' },
    ],
    homework: {
      deed: 'Write a one-page memo on a real local decision, bottom line first',
      how: '1) Find a real item on a city council, school board or campus senate agenda (search your city’s website). 2) Read its staff report. 3) Write a one-page memo to a pretend decision-maker: heading, bottom line, three facts, two options, recommendation. 4) Save it as a document. Forty minutes.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pols301-10',
    title: 'Three minutes at the lectern: public comment',
    minutes: 13,
    goals: [
      'Build a three-minute public comment around one ask and two reasons',
      'Fit a spoken comment into a time limit using words per minute',
      'Handle a hard question calmly and honestly',
    ],
    steps: [
      {
        say: 'Many local meetings give residents about three minutes of public comment. A few clear minutes can change a vote. Today you plan and rehearse one.',
        board: {
          title: 'POLS 301 · Lesson 10: Public comment',
          lines: [
            'The case: three minutes, one agenda item',
            'One ask. Two reasons. One true story or fact.',
            'Say your ask first, and again at the end',
            'Respect the clock and the room',
          ],
        },
      },
      { say: 'The setting is a council meeting. In the U.S. the law generally requires such meetings to be open, and public comment is how residents speak up.' },
      {
        say: 'You usually sign up first, on a card or online form, with your name and the agenda item number. Many also accept written comment, often by email.',
        board: {
          title: 'Before you speak',
          lines: [
            'Find the agenda and the item number',
            'Learn the time limit and how to sign up',
            'Check for written comment by email',
            'Check your town’s rules; they differ',
          ],
        },
      },
      {
        say: 'The speaker who wins attention is the one who is easy to follow. Pick one ask. Give two reasons. Add one fact or story that only you could tell.',
        board: {
          title: 'A three-minute comment',
          lines: [
            'Open: name, item number, and your ask (15 seconds)',
            'Reason one, with a fact (45 seconds)',
            'Reason two, from your own experience (45 seconds)',
            'Answer the likeliest objection (30 seconds)',
            'Close: repeat your ask and thank them (15 seconds)',
          ],
        },
      },
      { say: 'Why one ask? A council cannot act on a list of ten wishes. Say “I ask you to vote yes on item 7,” and the listener knows exactly what you want.' },
      {
        check: {
          ask: 'Which opening is strongest for a three-minute comment?',
          replies: ['“I have a lot to say about many things”', '“I am Sam Lee, on item 7, and I ask you to vote yes on the Saturday pilot”', '“First, a little history of this town”', '“I am sorry to take your time”'],
          right: 1,
          why: 'It gives name, item and ask in one breath. The council knows who is speaking, what about, and what you want before the clock runs down.',
        },
      },
      { say: 'Your one true story matters most. A fact anyone could look up is useful. A moment from your own life is what a council member remembers.' },
      { say: 'Time matters. People speak at roughly 130 words a minute. A comment written for the page is almost always too long when spoken.' },
      {
        solve: {
          title: 'How many words fit?',
          prompt: 'A speaker talks at about 130 words per minute and has a three-minute limit. About how many words should the comment run, at most?',
          answer: 390,
          tolerance: 10,
          unit: 'words',
          hints: [
            'Words per minute times minutes.',
            '130 × 3.',
          ],
          solution: '130 words a minute × 3 minutes = 390 words. Aim lower, around 350, to leave room for a pause and a thank you.',
          after: 'So the whole comment fits on one page. Cut anything that does not serve your one ask.',
        },
      },
      { say: 'Now the ethics. Tell the truth and check your numbers. Criticize the proposal, never the person. Public comment is often posted online.' },
      {
        say: 'So leave out other people’s private details, and anything you would not want an employer to read. Public comment is not private talk.',
        board: {
          title: 'Good manners and good ethics',
          lines: [
            'Be accurate; check every number',
            'Attack the proposal, not the person',
            'Leave out others’ private details',
            'Remember: it is on the record',
          ],
        },
      },
      { say: 'Members may ask questions. If you do not know, say so: “I do not have that figure, but I will send it.” An honest gap beats a guess.' },
      {
        check: {
          ask: 'You wrote 520 words. At about 130 words a minute, what should you do?',
          replies: ['Speak faster', 'Cut it to about 350 words', 'Read it and stop at the buzzer', 'Add more to use the full time'],
          right: 1,
          why: 'At 130 words a minute, 520 words takes four minutes, so you would be cut off before your ask. Cut to what serves your one ask and leave room for a pause.',
        },
      },
      { say: 'Practice aloud, not in your head. Read it to a mirror or record it on your phone, and time it. Your ear catches long sentences your eye misses.' },
      { say: 'Come to the lectern. I will put you on the clock. Odalys, our debate student, will play the council with questions.' },
      {
        lab: {
          title: 'Rehearsal at the lectern',
          at: 1,
          intro: 'Come to the lectern. The clock is set to three minutes. Odalys is the council. Run your comment.',
          steps: [
            {
              do: 'Read the clock',
              ask: 'The clock shows 0:45 left and you have not given your second reason. What now?',
              replies: ['Rush through every point', 'Skip to your strongest remaining reason and close with your ask', 'Stop and apologize', 'Keep going past the buzzer'],
              right: 1,
              why: 'Cut to what matters. Give the best remaining reason, then close with the ask. Speaking past the limit loses the room.',
            },
            {
              do: 'Face the council’s question',
              ask: 'A member asks: “What about shops that lose Saturday customers?” You do not know the data. You say:',
              replies: ['“That is a silly question.”', '“Some shops may lose drivers. I do not have figures, but a pilot would measure it.”', '“No shops will lose anything.”', '“I refuse to answer.”'],
              right: 1,
              why: 'It concedes the fair worry, admits the gap, and points to how it could be answered. Honest and useful beats defensive.',
            },
            {
              do: 'Close your comment',
              see: 'You say: “I ask you to vote yes on item 7. Thank you.” Odalys nods and notes it in the minutes. The whole comment ran 2 minutes 50 seconds.',
            },
          ],
          record: 'In your own words: what is the one thing a council member should remember from your comment?',
          after: 'That is public comment: one ask, two reasons, honest answers, and done on time.',
        },
      },
      {
        explain: {
          ask: 'Explain how to build a three-minute comment: what goes first, what goes in the middle, and what goes last.',
          look: ['ask', 'reason', 'fact', 'objection', 'repeat', 'time'],
          model: 'Open with your name, the item and one clear ask. Give two reasons with a fact or story, answer the likeliest objection, and close by repeating the ask. Keep it near 350 words.',
        },
      },
      { pause: 'Any questions? Ask about timing, wording, or what to do when you are nervous.' },
    ],
    recap: [
      'Public comment: one ask, two reasons, one fact or story, and the ask again at the end.',
      'At about 130 words a minute, three minutes is roughly 390 words, so write around 350.',
      'Be truthful and civil. Say “I do not have that figure” when you do not, and remember it is on the record.',
    ],
    words: [
      { term: 'public comment', means: 'time set aside for residents to speak to a public body' },
      { term: 'agenda item', means: 'one numbered topic a public body will discuss or decide' },
      { term: 'ask', means: 'the single action you want the body to take' },
      { term: 'open meeting law', means: 'a law requiring public bodies to meet in public' },
      { term: 'on the record', means: 'kept in the official minutes or recording' },
    ],
    homework: {
      deed: 'Watch 15 minutes of a real public meeting and log what worked',
      how: '1) Find a recorded city council or school board meeting online (most towns post them). 2) Watch the public comment portion. 3) For three speakers, note their ask, their reasons and whether they kept to time. 4) Write two lines on what you would copy and what you would avoid. Twenty-five minutes.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pols301-11',
    title: 'Running a fair meeting: majority rule, minority rights',
    minutes: 13,
    goals: [
      'Walk a motion through the steps of Robert’s Rules of Order',
      'Work out quorum and the vote a motion needs, with abstentions',
      'Write a clean minutes entry for a motion',
    ],
    steps: [
      {
        say: 'Democracy is also a procedure. Clubs, boards and councils use rules of order so the majority decides and the minority is still heard.',
        board: {
          title: 'POLS 301 · Lesson 11: A fair meeting',
          lines: [
            'The case: a student club votes on dues',
            'The tool: Robert’s Rules of Order, and the bylaws',
            'Majority decides, the minority is heard first',
            'The record: the minutes',
          ],
        },
      },
      { say: 'The case: the Hiking Club has 30 members. Its bylaws let a plain vote set dues, and the treasurer wants $15, not $10. The president runs the vote.' },
      { say: 'Henry Martyn Robert published his rules in 1876 for ordinary groups. They echo Locke’s idea that power rests on consent.' },
      { say: 'First, a quorum. A quorum is the number who must be present for votes to count. Unless the bylaws say otherwise, it is a majority of the members.' },
      {
        say: 'Then a motion goes through fixed steps. Each step protects someone. The second shows more than one member wants to talk about it.',
        board: {
          title: 'The life of a motion',
          lines: [
            '1. A member gets the floor and moves: “I move that…”',
            '2. Another member seconds it',
            '3. The chair states the question; members debate',
            '4. The chair calls the vote; announces the result',
          ],
        },
      },
      {
        solve: {
          title: 'How many make a quorum?',
          prompt: 'The Hiking Club has 30 members and its bylaws say nothing about quorum, so the default applies. What is the smallest number present that makes a quorum?',
          answer: 16,
          unit: 'members',
          hints: [
            'The default is a majority of all members.',
            'Half of 30 is 15, and a majority is more than half.',
          ],
          solution: 'A majority of 30 is more than 15, so 16. With 15 present, there is no quorum and no vote can be taken.',
          after: 'Right. Always read the bylaws first. They can set a different quorum.',
        },
      },
      {
        say: 'Votes next. Most motions pass by a majority of votes cast, and abstentions are not counted. Motions that limit members’ rights need two-thirds.',
        board: {
          title: 'Votes in Robert’s Rules',
          lines: [
            'Most motions: majority of votes cast (abstentions ignored)',
            'Two-thirds: limit debate, end debate, suspend the rules',
            'Check your bylaws; they come first',
            'Some groups count majority of those present instead',
          ],
        },
      },
      {
        check: {
          ask: '20 members vote on dues: 9 yes, 7 no, 4 abstain. Under majority of votes cast, what happens?',
          replies: ['It fails, because 9 is under 11', 'It passes, 9 of the 16 votes cast', 'It ties', 'It needs two-thirds'],
          right: 1,
          why: 'Abstentions are not votes cast. Sixteen votes were cast, and 9 is more than half of 16, so it passes.',
        },
      },
      {
        check: {
          ask: 'Which motion normally needs a two-thirds vote under Robert’s Rules?',
          replies: ['Approving last month’s minutes', 'Ending debate on a motion', 'Adjourning at the usual time', 'Raising the dues by one dollar'],
          right: 1,
          why: 'Ending debate cuts off members’ right to speak, so it needs two-thirds. Ordinary motions, like dues or minutes, pass by a majority of votes cast.',
        },
      },
      { say: 'Why two-thirds to end debate? Because cutting off discussion takes away the minority’s main tool. The rule asks the majority to be extra sure.' },
      {
        solve: {
          title: 'Two-thirds of votes cast',
          prompt: 'A motion to end debate gets 18 yes and 9 no, with no abstentions. How many yes votes were needed for two-thirds of the votes cast?',
          answer: 18,
          unit: 'votes',
          hints: [
            'Votes cast are 18 plus 9.',
            'Two-thirds of 27 is exactly 18.',
          ],
          solution: '18 + 9 = 27 votes cast. Two-thirds of 27 is 18, so exactly 18 yes votes were needed, and the motion passed with none to spare.',
          after: 'Exactly enough passes. Remember to round up when two-thirds is not a whole number.',
        },
      },
      { say: 'A motion can also be amended. Each amendment gets its own second, debate and vote, before the main motion is decided.' },
      { say: 'Most clubs vote by voice first. If the chair cannot tell, a show of hands settles it, and any member may call for a standing vote.' },
      { say: 'Fairness lives in small habits. The chair alternates between those for and against. A member who has not spoken goes before one who has spoken twice.' },
      { say: 'A fair chair also stays neutral. If the president wants to debate, she hands the gavel to the vice president first.' },
      {
        say: 'Then the minutes. Minutes record what was done, not what was said. They are the group’s legal memory, so keep them short and exact.',
        board: {
          title: 'What goes in the minutes',
          lines: [
            'Who moved, who seconded',
            'The motion, in the words adopted',
            'The result: carried or failed, with the vote',
            'Not who said what in debate',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the minutes entry',
          kind: 'write',
          prompt: 'Maya moved to raise dues from $10 to $15, and Ben seconded. The vote was 17 yes, 8 no, 2 abstentions, so it passed. Write the minutes entry in one to three sentences.',
          starter: '',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Names the mover and the seconder', uses: 'Maya[\\s\\S]*Ben|Ben[\\s\\S]*Maya', flags: 'i' },
            { name: 'Uses moved and seconded', uses: 'moved[\\s\\S]*seconded|seconded[\\s\\S]*moved', flags: 'i' },
            { name: 'Gives the result', uses: '\\b(carried|passed|adopted)\\b', flags: 'i' },
            { name: 'Gives the vote', uses: '17[\\s\\S]*8', flags: '' },
          ],
          hints: [
            'Begin with “Maya moved, and Ben seconded, that…”',
            'End with “The motion carried, 17 to 8, with 2 abstentions.”',
          ],
          solution: 'Maya moved, and Ben seconded, that the annual dues be raised from $10 to $15. The motion carried, 17 to 8, with 2 abstentions.',
          review: 'Look for mover, seconder, the motion in clear words, and the result with the vote. No debate, no opinions.',
          after: 'That entry is exactly what a secretary writes. Short, complete, impartial.',
        },
      },
      {
        explain: {
          ask: 'Explain how Robert’s Rules protect the minority while letting the majority decide.',
          look: ['majority', 'minority', 'second', 'debate', 'two-thirds', 'vote'],
          model: 'The majority decides at the vote, but every member can speak first. A second shows interest, debate is heard, and limiting debate needs two-thirds, so a bare majority cannot silence others.',
        },
      },
    ],
    recap: [
      'A motion is moved, seconded, debated, and voted on. Each step protects someone.',
      'Quorum is by default a majority of members. Most motions pass by a majority of votes cast, with abstentions ignored.',
      'Limiting debate takes two-thirds. Minutes record what was done, not who said what.',
    ],
    words: [
      { term: 'quorum', means: 'the number who must be present for the group to act' },
      { term: 'motion', means: 'a formal proposal that the group take some action' },
      { term: 'second', means: 'a second member’s support, so the question can be debated' },
      { term: 'bylaws', means: 'a group’s own written rules, which override the default' },
      { term: 'minutes', means: 'the official record of what a meeting did' },
      { term: 'chair', means: 'the member who runs the meeting' },
    ],
    homework: {
      deed: 'Read a real group’s bylaws and answer three questions',
      how: '1) Find the bylaws of a club, HOA, union, or student government (ask or search online). 2) Write down its quorum, how a motion passes, and how bylaws can be changed. 3) Write one sentence on whether the rules protect the minority. Save the page. Twenty-five minutes.',
      link: 'https://www.robertsrules.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pols301-12',
    title: 'Delegate or trustee? Representation and conflicts',
    minutes: 13,
    goals: [
      'Contrast the delegate and trustee views of representing others',
      'Spot a conflict of interest and say what disclosure and recusal mean',
      'Write a request for ethics advice before a vote',
    ],
    steps: [
      {
        say: 'Officials face two old questions. Whom do I serve, and what must I stay out of? Today we take both, with a case from a planning commission.',
        board: {
          title: 'POLS 301 · Lesson 12: Representation and ethics',
          lines: [
            'The case: a planning commissioner, a rezoning',
            'Delegate or trustee: how to represent others',
            'Conflict of interest: disclose, then step back',
            'The advice: ask before you vote',
          ],
        },
      },
      { say: 'The case: Priya serves on a planning commission. A rezoning comes up on land next to her brother’s small shop. She must vote in two weeks.' },
      { say: 'First, representation. In 1774 Edmund Burke told his Bristol voters a representative owes them his judgment, not only obedience to their opinions.' },
      {
        say: 'That is the trustee view: use your own best judgment for the people’s good. The other view is the delegate: carry out what your constituents want.',
        board: {
          title: 'Two pictures of a representative',
          lines: [
            'Delegate: votes as the voters instruct',
            'Trustee: votes on his own judgment, for their good',
            'Burke, Bristol, 1774: the trustee’s case',
            'Real officials often mix the two',
          ],
        },
      },
      {
        check: {
          ask: 'A councilmember says: “My neighbors want X, but I studied the data and Y is better, so I vote Y.” Which view is she using?',
          replies: ['Delegate', 'Trustee', 'Neither; she is breaking the law', 'Social contract'],
          right: 1,
          why: 'She puts her own informed judgment above the voters’ current wishes. That is Burke’s trustee view. Voters can still judge her at the next election.',
        },
      },
      { say: 'Neither is always right. Delegates can be swept along by a loud crowd. Trustees can grow arrogant. Good officials explain themselves either way.' },
      { say: 'Now the second question. A conflict of interest is when your private interest, or a close relative’s, could pull your judgment away from the public’s.' },
      {
        say: 'It does not mean you did wrong. It means no one can be sure. So the rules ask two moves: disclose the interest, and often step back.',
        board: {
          title: 'Disclose, then recuse',
          lines: [
            'Conflict: a private interest that could sway the vote',
            'Disclose: say what it is, on the record',
            'Recuse: do not take part in the decision',
            'Rules differ by state and office; check yours',
          ],
        },
      },
      { say: 'Many officials file a yearly form listing income and property, such as California’s Statement of Economic Interests. It reveals conflicts early.' },
      {
        check: {
          ask: 'Priya’s brother owns a shop beside the land to be rezoned. What is the safest first step?',
          replies: ['Vote quietly, since no one will know', 'Ask the city attorney or ethics office before the vote', 'Ask her brother how to vote', 'Wait and see what other members do'],
          right: 1,
          why: 'Rules about relatives and property vary. Asking the city attorney or the ethics office first protects her and the public, and is exactly what such offices are for.',
        },
      },
      { say: 'Gifts follow similar rules. Many places cap them or ban them from anyone with business before the body. If unsure, decline and ask.' },
      {
        say: 'Not just “is it legal?” Ask “would a fair observer trust my vote?” It echoes the veil of ignorance: judge as if blind to whose interest is at stake.',
        board: {
          title: 'Questions to ask before a vote',
          lines: [
            'Do I, or a relative, gain or lose from this?',
            'Would a fair observer trust my vote?',
            'Have I disclosed it, on the record?',
            'Have I asked the lawyer or ethics office?',
          ],
        },
      },
      { say: 'Disclosure also protects the public’s trust in the decision. A conflict found later can put a vote in doubt, and can end a career.' },
      { say: 'In writing, Priya sends a short email to the city attorney. It states the facts plainly, asks one question, and names the date of the vote. No spin.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Ask for ethics advice',
          kind: 'write',
          prompt: 'Write Priya’s email to the city attorney in four to six sentences: state the facts, ask whether she should recuse, and give the vote date, March 12.',
          starter: 'Dear City Attorney,',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'States the brother’s shop', uses: '\\b(brother)\\b', flags: 'i' },
            { name: 'Mentions the rezoning', uses: '\\b(rezon\\w*)\\b', flags: 'i' },
            { name: 'Asks about recusal', uses: '\\b(recus\\w*|conflict|step back|abstain)\\b', flags: 'i' },
            { name: 'Gives the date', uses: 'March 12', flags: '' },
            { name: 'Four to six sentences', sentences: [4, 6] },
          ],
          hints: [
            'First state the facts: your role, the rezoning, and your brother’s shop next door.',
            'Then ask one clear question about recusal, mention March 12, and thank them.',
          ],
          solution: 'Dear City Attorney, I serve on the planning commission, and a rezoning on the parcel beside my brother’s shop comes before us. My brother owns that shop, and I want to handle this correctly. Should I disclose this and recuse myself from the vote? The vote is on March 12, so I would be grateful for your advice before then. Thank you for your help.',
          review: 'Look for plain facts, one clear question about recusal, the date of the vote, and no attempt to argue for a particular answer.',
          after: 'That is the right habit: ask early, state facts plainly, and let the lawyer decide.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when would you want an official to act as a delegate, and when as a trustee?',
          example: 'I would want a delegate when … and a trustee when …',
        },
      },
    ],
    recap: [
      'Delegate: vote as the voters instruct. Trustee: vote your own best judgment, as Burke argued in 1774.',
      'A conflict of interest is a private interest that could sway a public decision. Disclose it, and often step back.',
      'When unsure, ask the city attorney or ethics office before the vote, in writing, with the facts.',
    ],
    words: [
      { term: 'delegate', means: 'a representative who follows his voters’ instructions' },
      { term: 'trustee', means: 'a representative who uses his own judgment for their good' },
      { term: 'conflict of interest', means: 'a private interest that could sway a public decision' },
      { term: 'disclosure', means: 'stating a conflict openly, on the record' },
      { term: 'recusal', means: 'stepping out of a decision because of a conflict' },
    ],
    homework: {
      deed: 'Find your local officials’ conflict-of-interest rules and summarize them',
      how: '1) Search your city, county or campus for its ethics or conflict-of-interest policy. 2) Write down what must be disclosed, when someone must step back, and a gift limit if there is one. 3) Write two sentences on whether you think the rules are strict enough. Save the page. Thirty minutes.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pols301-13',
    title: 'Project, step 1: plan your civic brief',
    minutes: 13,
    goals: [
      'Choose a real local decision you can speak to, with a date and a decider',
      'Turn it into one ask, two lenses and three facts to find',
      'Write a project plan you can finish in four short sittings',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you write a civic brief: a one-page argument on a real local decision, sent to those who decide it.',
        board: {
          title: 'POLS 301 · Lesson 13: Plan your civic brief',
          lines: [
            'The project: a one-page brief on a real local decision',
            'Sent to the body that decides it',
            'Plus a three-minute spoken version',
            'Four sittings: plan, write, test, send',
          ],
        },
      },
      { say: 'Why this project? It uses the whole class: a reasoned argument, a value lens, a steelman, an honest ask, and a real audience. And you keep it.' },
      { say: 'It is also safe and free. A resident writing as himself to a public body is ordinary civic life. You need a computer or paper and a few hours.' },
      {
        say: 'Step one is choosing the decision. It must be real, local, undecided, and small enough to learn in a week. Think campus, school, town.',
        board: {
          title: 'A good topic is',
          lines: [
            'Real: a body will actually decide it',
            'Local: a campus, a school, a town, a neighborhood',
            'Open: not yet decided, with a date',
            'Small: you can learn the facts in a week',
          ],
        },
      },
      { say: 'Good examples: campus library hours, a bus route change, a bike lane, a school start time, a park rule, a parking limit, one street’s zoning.' },
      {
        say: 'A quick filter saves days. Before you commit, ask four questions about the topic, and only go on if the answers are yes.',
        board: {
          title: 'Is this topic ready?',
          lines: [
            'Can I name who decides it?',
            'Is there a date, or an open comment window?',
            'Can I find three official facts about it?',
            'Do I know who disagrees, and why?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best topic for this project?',
          replies: ['Whether the country should change its constitution', 'Whether the town council should extend library hours on Sundays, on next month’s agenda', 'Whether people are happy', 'A decision made ten years ago'],
          right: 1,
          why: 'It is real, local, open and small, with a body and a date. National questions are too big, and a decision already made leaves nobody to ask.',
        },
      },
      { say: 'Find the decider and the date. Search your town’s website for the council or board, its agenda and its comment rules. Note the meeting date.' },
      {
        say: 'Now plan the brief itself. Write one ask, in a sentence: what you want the body to do. Choose two lenses from this class. List three facts to find.',
        board: {
          title: 'The plan, on one page',
          lines: [
            'Ask: “Vote yes on item 7, the Sunday library hours”',
            'Lens 1 and lens 2: for example fairness and harm',
            'Fact 1, fact 2, fact 3 to look up, with sources',
            'Who will disagree, and their best point',
          ],
        },
      },
      { say: 'Facts come from official sources: the staff report, the agenda packet, the municipal code and the census. Avoid claims you cannot source.' },
      { say: 'A great plan names the strongest opponent. If you cannot say what the other side wants and why, you do not yet understand the issue. Find out.' },
      {
        check: {
          ask: 'Which of these is a clear single ask?',
          replies: ['“Please improve the library”', '“Vote yes on item 7, to open the library Sundays from 1 to 5”', '“Think about students more”', '“Look into hours and parking”'],
          right: 1,
          why: 'It names the action, the item and the detail. A body can say yes or no to it. Vague wishes give them nothing to vote on.',
        },
      },
      { say: 'Plan your time too. Four sittings of 30 to 45 minutes: plan, draft, test, send. Put them on your calendar and work back from the meeting date.' },
      { say: 'Be honest about what you do not know. Your brief will say so. That candor is a strength, and it protects your credibility.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In six to nine sentences, write your plan: the decision and the body that will decide it, the date, your one ask, your two lenses, and the strongest opposing point.',
          starter: 'The decision I will write about is',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Six to nine sentences', sentences: [6, 9] },
            { name: 'Names a body that decides', uses: '\\b(council|board|commission|committee|senate|district|trustees|college|university|city)\\b', flags: 'i' },
            { name: 'Gives a date or time', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|next|week|date|on the agenda)\\b', flags: 'i' },
            { name: 'States an ask', uses: '\\b(ask|want|vote|approve|reject|adopt)\\b', flags: 'i' },
            { name: 'Names two lenses', uses: '\\b(liberty|harm|fairness|equality|consent|justice|rights?)\\b[\\s\\S]*\\b(liberty|harm|fairness|equality|consent|justice|rights?)\\b', flags: 'i' },
            { name: 'Names the opposing point', uses: '\\b(oppos\\w*|objection|critics?|other side|disagree\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Say what is being decided, by whom, and when.',
            'Then your ask, your two lenses, and “The strongest opposing point is…”',
          ],
          solution: 'The decision I will write about is whether the city council should open the main library on Sundays from 1 to 5. The council will vote at its meeting on the second Tuesday of next month. My ask is that members vote yes on the Sunday hours. I will use two lenses, fairness and harm, because students who work weekdays have little access now. The strongest opposing point is the staff cost, so I will find the figures. I will also look up how many people use the building on Saturdays.',
          review: 'Look for a real, local, open decision with a body and a date, one specific ask, two named lenses, and an honest statement of the best opposing point.',
          after: 'That plan is your map. Keep it. The next three lessons follow it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does your decision matter to you, and who else is affected?',
          example: 'This matters to me because … and it also affects …',
        },
      },
    ],
    recap: [
      'Choose a decision that is real, local, open and small, with a body and a date.',
      'The plan: one clear ask, two lenses, three facts to find, and the strongest opposing point.',
      'Put four sittings on your calendar and work back from the meeting date.',
    ],
    words: [
      { term: 'ask', means: 'the single action you want the body to take' },
      { term: 'decider', means: 'the body or official with power to decide' },
      { term: 'lens', means: 'a theory used to see what a choice asks of people' },
      { term: 'staff report', means: 'the staff’s written analysis of an agenda item' },
      { term: 'municipal code', means: 'the collected laws of a city or town' },
    ],
    homework: {
      deed: 'Project step 1: choose your decision and write the one-page plan',
      how: '1) Pick a real local decision from an agenda (campus, school or town). 2) Write the body, the date and your single ask. 3) Pick two lenses and name the strongest opponent. 4) List three facts to find and where. 5) Save the plan; you will use it in the next three lessons. Thirty-five minutes.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pols301-14',
    title: 'Project, step 2: write the draft',
    minutes: 13,
    goals: [
      'Draft the brief in the memo shape, with the ask first',
      'Source every number and keep sentences short enough to read quickly',
      'Write the strongest objection fairly and answer it',
    ],
    steps: [
      {
        say: 'Today you write. Your plan is the map. The draft only has to be complete and honest, not perfect. Fixing it comes next lesson.',
        board: {
          title: 'POLS 301 · Lesson 14: Write the draft',
          lines: [
            'Bottom line first: your ask in two sentences',
            'Three facts, each with its source',
            'Your two lenses, applied to the facts',
            'The best objection, and your reply',
          ],
        },
      },
      { say: 'Start with the ask. “I ask the council to vote yes on item 7.” Then one sentence of why. A reader who stops there should still know what you want.' },
      { say: 'Gather facts from your sources. Copy each number and write where it came from, such as “staff report, page 3.” Keep no number you cannot trace.' },
      {
        say: 'Use the Census Bureau’s QuickFacts for population, the staff report for costs, and the municipal code for rules. Official sources beat memory.',
        board: {
          title: 'Where facts come from',
          lines: [
            'Costs, hours, counts: the staff report and agenda packet',
            'The rules: the municipal code or the policy itself',
            'Population: census.gov QuickFacts',
            'Write the source beside every number',
          ],
        },
      },
      {
        check: {
          ask: 'You remember that “about 5,000 students use the library.” What do you do before putting it in the brief?',
          replies: ['Use it, since it sounds right', 'Find the official figure, or say “I do not have a figure” instead', 'Round it to 10,000', 'Leave it in and hope no one checks'],
          right: 1,
          why: 'An unsourced number is a risk to your credibility. Find the official figure, or say plainly that you do not have one.',
        },
      },
      { say: 'Write short. Busy readers skim. Aim for sentences that average about 15 to 20 words, and keep each paragraph to one idea.' },
      {
        solve: {
          title: 'Average sentence length',
          prompt: 'Your draft paragraph has 140 words in 7 sentences. What is the average sentence length, in words?',
          answer: 20,
          unit: 'words',
          hints: [
            'Divide words by sentences.',
            '140 ÷ 7.',
          ],
          solution: '140 ÷ 7 = 20 words per sentence. That is at the top of a readable range. If you are above 25, split some sentences.',
          after: 'Short sentences are kind to the reader. Count yours.',
        },
      },
      {
        say: 'Now apply a lens to a fact. Do not just say “this is fair.” Say who gains, who pays, and how you know. Theory works when it points at facts.',
        board: {
          title: 'A lens pointed at a fact',
          lines: [
            'Weak: “Sunday hours are fair.”',
            'Better: “Sixty percent of students work weekdays [source].”',
            'So: weekday-only hours leave them the least access',
            'That is the fairness case, in one chain',
          ],
        },
      },
      { say: 'Next, the objection. Write the strongest opposing point in words its holder would accept. If it is a straw man, the whole brief loses credit.' },
      { say: 'Then answer it. A good reply either shows the objection is smaller than it seems, or says what you would do about it, such as a trial period.' },
      {
        check: {
          ask: 'Which objection paragraph is the best one to include?',
          replies: ['“Opponents just want to save money.”', '“Staff put the cost at $9,000 a year [source]. It is real, and I answer it below.”', '“Nobody could object.”', '“Critics are being unreasonable.”'],
          right: 1,
          why: 'It states the objection fairly, with its own number, and promises an answer. The others dismiss opponents instead of engaging them.',
        },
      },
      { say: 'Keep each fact in its own sentence, with its number early. “Staff estimate $9,000 a year” is easier to check than a long sentence that buries it.' },
      { say: 'Be fair about uncertainty. If you do not know how many students would use the hours, say so, and suggest a trial that would find out.' },
      {
        say: 'Order matters too. A reader gives most attention to the top and the end. Put your ask in both places, and the facts between them.',
        board: {
          title: 'The order of the brief',
          lines: [
            'Top: the ask, in two sentences',
            'Middle: facts, lenses, objection and reply',
            'End: the ask again, and thanks',
            'Name, date, and the agenda item number',
          ],
        },
      },
      { say: 'Keep your tone calm. A brief is not a rant. The more reasonable you sound, the more likely a busy member is to read to the end.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        code: {
          title: 'The objection and your reply',
          kind: 'write',
          prompt: 'Write the middle of your brief: a fair statement of the strongest objection, with a source if you have one, then your reply, in four to seven sentences.',
          starter: 'The strongest objection is',
          tests: [
            { name: 'Between 60 and 170 words', words: [60, 170] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'States an objection', uses: '\\b(objection|oppon\\w+|critics?|concern|worry|worries)\\b', flags: 'i' },
            { name: 'Gives a reply', uses: '\\b(reply|respond|answer|however|but|I would|we could|a trial|pilot)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|since|so that|therefore)\\b', flags: 'i' },
            { name: 'Uses a number or a source', uses: '\\d|source|report|figure', flags: 'i' },
          ],
          hints: [
            'State the objection in the words its supporter would use, with the number it rests on.',
            'Then “I would reply that…” with a reason, and one small step that meets the worry.',
          ],
          solution: 'The strongest objection is cost. Staff estimate that Sunday hours would cost about $9,000 a year, according to the staff report, and that money must come from somewhere else. This is a real concern, and opponents are right that every budget has limits. But I would reply that a six-month trial would cost half as much and would tell us how many students come. Because the trial measures use, the council could end it if few students came. That keeps the cost modest and the decision reversible.',
          review: 'Look for the objection stated in its holder’s best words, a sourced number, a reply that engages with it and a reason, and a calm tone.',
          after: 'That paragraph is the heart of a trustworthy brief. It treats the opposition as reasonable.',
        },
      },
      {
        explain: {
          ask: 'Explain what makes a draft trustworthy: how you handle facts, the objection, and what you do not know.',
          look: ['source', 'objection', 'fair', 'uncertain', 'number', 'reply'],
          model: 'Every number gets a source. The strongest objection is stated fairly, in the opponent’s words, then answered. What I do not know, I say, and I suggest how to find out.',
        },
      },
    ],
    recap: [
      'Draft in order: the ask first, three sourced facts, two lenses applied to those facts, then the best objection and your reply.',
      'Write a source beside every number. If you cannot trace it, cut it or say you do not have it.',
      'Keep sentences near 15 to 20 words and your tone calm and fair.',
    ],
    words: [
      { term: 'source', means: 'where a fact came from, so a reader can check it' },
      { term: 'steelman', means: 'the strongest fair version of a view you oppose' },
      { term: 'credibility', means: 'the trust a reader gives you because you are accurate' },
      { term: 'QuickFacts', means: 'the Census Bureau’s free page of facts about a place' },
    ],
    homework: {
      deed: 'Project step 2: write the full first draft of your brief',
      how: '1) Open your plan. 2) Write the ask and the bottom line first. 3) Add three facts with the source beside each. 4) Apply two lenses to the facts. 5) Write the strongest objection and your reply. 6) Keep it near one page and save it. Forty-five minutes.',
      link: 'https://www.census.gov/quickfacts',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pols301-15',
    title: 'Project, step 3: test and improve the brief',
    minutes: 13,
    goals: [
      'Fact-check every number in your draft against its source',
      'Find a strawman, a buried ask or loaded wording in a draft',
      'Cut and revise after a reader who disagrees has tried to break it',
    ],
    steps: [
      {
        say: 'Today you test your draft, as a staffer would before a boss sees it. A draft that has been attacked by a friend is stronger than one that has not.',
        board: {
          title: 'POLS 301 · Lesson 15: Test and improve',
          lines: [
            'Check every number against its source',
            'Hunt for a strawman, a buried ask, loaded words',
            'Give it to a reader who disagrees',
            'Cut to one page and revise',
          ],
        },
      },
      { say: 'First check the facts. Open your sources beside your draft and tick each number. Look for typos, a wrong year, or the wrong column.' },
      {
        say: 'Then check the arithmetic. A common mistake is saying something “doubled” or “tripled” when the change is much smaller. Compute the change yourself.',
        board: {
          title: 'Percent change',
          lines: [
            'Change = new − old',
            'Percent change = change ÷ old × 100',
            '400 to 640: change 240; 240 ÷ 400 = 60%',
            '“Doubled” means +100%, not +60%',
          ],
        },
      },
      {
        solve: {
          title: 'Fact-check “doubled”',
          prompt: 'A draft says parking tickets “doubled,” from 400 last year to 640 this year. By what percent did they actually rise?',
          answer: 60,
          unit: 'percent',
          hints: [
            'Subtract: 640 − 400.',
            '240 ÷ 400 = 0.6.',
          ],
          solution: '640 − 400 = 240. 240 ÷ 400 = 0.60, so 60 percent. It rose 60 percent, not 100, so “doubled” is wrong. Say “rose 60 percent.”',
          after: 'Exactly. One inflated word can sink a brief and the writer’s name.',
        },
      },
      {
        say: 'Next, look for common flaws. Four turn up in nearly every first draft, and each has a quick fix. Learn to spot them by name.',
        board: {
          title: 'Four flaws and their fixes',
          lines: [
            'Strawman: restate the other side at its strongest',
            'Buried ask: move it to the top',
            'Loaded word: swap it for a plain fact',
            'Unsupported number: add a source, or cut it',
          ],
        },
      },
      { say: 'Notice that none of these is about style. Each one costs you the reader’s trust, which is the only thing a brief really has.' },
      { say: 'Also look for gaps. If your ask has a cost, the brief must say who pays. If it helps one group, the brief must say who does not benefit.' },
      { say: 'Then find a reader who disagrees. Ask: where is this unfair, where is it weak, what would you say against it? Do not defend. Just listen.' },
      {
        check: {
          ask: 'A friend who disagrees says your brief ignores the cost. What is the best response?',
          replies: ['Explain why they are wrong', 'Thank them, check the cost, and add a fair paragraph on it', 'Delete the friend’s comment', 'Argue until they agree'],
          right: 1,
          why: 'A reader who disagrees is doing you a favor. If the point is fair, put it in. If it is wrong, your reply to it will be stronger once you have written it down.',
        },
      },
      {
        say: 'Give your reader a clear job. Hand over the draft and ask three things, and nothing else, so they do not fix your commas.',
        board: {
          title: 'Three questions for your reader',
          lines: [
            'What do you think I am asking for?',
            'Where did you stop believing me?',
            'What is the best point against it?',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader says: “I think you are asking for a study.” But you want a vote. What does that show?',
          replies: ['The reader is careless', 'Your ask is unclear and needs rewriting', 'Nothing; readers are often wrong', 'You should ask for a study'],
          right: 1,
          why: 'If a fair reader cannot say what you want, the ask is buried or vague. Rewrite it so the first two sentences state it plainly.',
        },
      },
      { say: 'Cut next. A brief that runs two pages is rarely read twice. Remove any sentence that does not serve your ask, and any fact you cannot source.' },
      { say: 'Fix the tone last. Replace loaded words like “desperate” or “greedy” with plain facts. Anger makes a reader defensive, and facts persuade.' },
      { say: 'Read it aloud. Where you stumble, the reader will stumble. Replace jargon with plain words. Say “rule” instead of “regulatory framework.”' },
      { say: 'Come to the table. I have set out a flawed draft in four paragraphs. Find what is wrong, as you would in a friend’s work.' },
      {
        lab: {
          title: 'Red-team a draft',
          at: 0,
          intro: 'Come to the demonstration table. A draft brief is laid out in four paragraph cards. Find its flaws.',
          steps: [
            {
              do: 'Read the opening paragraph',
              ask: 'The draft opens with a paragraph of history, and the ask appears only in the closing. The flaw?',
              replies: ['A buried ask', 'A strawman', 'A loaded word'],
              right: 0,
              why: 'The reader should know what you want within two sentences. Move the ask to the top, as the bottom line.',
            },
            {
              do: 'Read the objection paragraph',
              ask: '“Opponents just want to keep students out.” The flaw?',
              replies: ['An unsupported number', 'A strawman: a weak version of the opposing view', 'A good steelman'],
              right: 1,
              why: 'It assigns the opponents a motive they would not accept. A steelman uses their strongest reason, such as cost.',
            },
            {
              do: 'Read the facts paragraph',
              ask: '“Thousands of students are desperate for Sunday hours.” The flaw?',
              replies: ['It is too short', 'No source, a vague number and a loaded word', 'It is too fair'],
              right: 1,
              why: '“Thousands” has no source, and “desperate” is loaded. Replace both with a sourced figure and plain wording.',
            },
            {
              do: 'Read the closing',
              see: 'The closing states the ask and thanks the council. A closing is the right place to repeat it, but the ask must come first too. After the fixes, the draft is half as long and every sentence does a job.',
            },
          ],
          record: 'In your own words: what is the first flaw you will look for in your own draft?',
          after: 'Good eyes. The same four flaws turn up in almost every first draft, including professionals’.',
        },
      },
      {
        explain: {
          ask: 'Explain how you will test your own brief: what you check, who you ask, and what you cut.',
          look: ['numbers', 'source', 'disagrees', 'cut', 'ask', 'strawman'],
          model: 'I check every number against its source, then give the draft to a reader who disagrees and write down what they say. I cut any sentence that does not serve my ask and fix strawmen and loaded words.',
        },
      },
      { pause: 'Any questions? Ask about fact-checking, readers, or what to cut.' },
    ],
    recap: [
      'Check every number against its source and recompute any “doubled” or “tripled” claim: percent change is change ÷ old.',
      'Hunt four flaws: the strawman, the buried ask, the loaded word and the unsupported number.',
      'Give the draft to a reader who disagrees, take their points seriously, and cut to one page.',
    ],
    words: [
      { term: 'fact-check', means: 'to compare each claim with its source' },
      { term: 'percent change', means: 'the change divided by the old value, times 100' },
      { term: 'strawman', means: 'a weak, unfair version of an opposing view' },
      { term: 'loaded word', means: 'a word that carries a judgment under the name of a fact' },
      { term: 'red team', means: 'a reader whose job is to find what is wrong' },
    ],
    homework: {
      deed: 'Project step 3: fact-check, test with a skeptic, and cut your draft',
      how: '1) Tick every number in your draft against its source and fix any error. 2) Give the draft to a friend who disagrees and write down their three strongest points. 3) Add or fix at least one paragraph in response. 4) Cut to one page and read it aloud. 5) Save version two. Forty minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pols301-16',
    title: 'Project, step 4: send it, show it, name it',
    minutes: 13,
    goals: [
      'Send the brief to the right body in the right way and keep a copy',
      'Write a truthful résumé line and a 30-second interview story',
      'Name your next steps in political theory and public work',
    ],
    steps: [
      {
        say: 'Today you finish. A brief in a drawer helps no one. You will send it, keep a record, and learn to describe the work honestly to employers.',
        board: {
          title: 'POLS 301 · Lesson 16: Send it and show it',
          lines: [
            'Send it the way the body accepts comment',
            'Keep a copy and the proof you sent it',
            'Name it on a résumé, truthfully',
            'Tell it as a 30-second story',
          ],
        },
      },
      { say: 'First, how to send. Check the body’s website for public comment: an email address, an online form, a speaker card, or all three. Use the one it names.' },
      { say: 'Write a short cover note: who you are, the agenda item number, your ask in one sentence, and the brief attached. Then attach one clean file.' },
      { say: 'What you send is generally a public record. Leave out your phone number, others’ private details and anything you would not want posted.' },
      {
        say: 'Writing to officials as a resident is ordinary civic life. Paid lobbying has its own rules, so say plainly you write as a resident.',
        board: {
          title: 'Sending safely',
          lines: [
            'Use the channel the body names',
            'Say who you are, as a resident or student',
            'Assume it will be public',
            'Keep a copy and a record of when you sent it',
          ],
        },
      },
      {
        check: {
          ask: 'Which cover note is the best?',
          replies: ['“Hi, I have many thoughts, see attached.”', '“I am a student. On item 7, I ask you to vote yes on Sunday hours. Brief attached.”', '“You people never listen.”', '“Please call me on my mobile to discuss.”'],
          right: 1,
          why: 'It says who you are, the item and the ask, and attaches the brief. It is courteous and private. The others are vague, rude or share personal contact details.',
        },
      },
      { say: 'Then the spoken version. If you can attend or watch, you may also give your three-minute comment from lesson ten, built from the brief you wrote.' },
      { say: 'Whatever happens, claim no credit you did not earn. The vote may go either way. Your result is that you made your case well.' },
      {
        say: 'Now name it for a résumé. Start with a strong verb, say what and for whom, and add a number. Never say you changed the vote unless you did.',
        board: {
          title: 'A truthful résumé line',
          lines: [
            'Begin with a verb: Wrote, Researched, Presented',
            'Say what and to whom: a policy brief to the city council',
            'Add a fact: on a proposal affecting 5,000 students',
            'Not: “Changed city policy” unless it did',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['“Helped with politics”', '“Wrote a one-page policy brief on library hours and submitted it to the city council”', '“Saved the library”', '“Was in charge of the council”'],
          right: 1,
          why: 'It says what you did, on what, to whom, and stops there. The others are vague or claim results you cannot prove.',
        },
      },
      { say: 'In an interview, tell it as a 30-second story: the situation, your task, your action, and the result. Be specific, and be honest about the outcome.' },
      {
        say: 'A portfolio can hold the brief, with your name, the date and one line on what you learned. Keep the sent email as proof.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: a council was deciding on Sunday library hours',
            'Task: I wanted to make a fair case for students',
            'Action: I researched, wrote a brief, tested it, sent it',
            'Result: submitted before the vote; here is what I learned',
          ],
        },
      },
      { say: 'Where next? Take POLS 302 or 303 next. Read Federalist 10 and 51, Mill’s On Liberty, and Rawls’s Justice as Fairness: A Restatement.' },
      { say: 'And keep doing it. Attend a real meeting, join a debate team or campus group, or volunteer where decisions are made. Skill grows with use.' },
      { pause: 'Any questions? Ask about sending, résumés, or where to go next.' },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one truthful résumé line, in 15 to 40 words, about your civic brief. Start with a verb, say what and to whom, and include a number.',
          starter: 'Helped with a project on a local issue',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Wrote|Drafted|Researched|Analyzed|Prepared|Presented|Submitted|Compiled|Developed)\\b', flags: 'i' },
            { name: 'Says to whom', uses: '\\b(council|board|commission|committee|senate|trustees|district|college|city)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Does not start with I or My', lacks: '^\\s*(I|My|We)\\b' },
            { name: 'Does not claim credit for the result', lacks: '\\b(changed|saved|won|fixed|persuaded)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “Researched and wrote…” and say what the brief was about.',
            'Add who received it and one number, such as pages, sources or people affected.',
          ],
          solution: 'Researched and wrote a one-page policy brief citing three official sources on Sunday library hours and submitted it to the city council before its vote affecting 5,000 students.',
          review: 'Look for a strong opening verb, a clear description of what was done and to whom, a real number, and no claim that the vote changed because of it.',
          after: 'That line is true and specific, which is what employers trust.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what did you learn from doing this project that no lecture could have taught you?',
          example: 'I learned that …',
        },
      },
    ],
    recap: [
      'Send the brief through the channel the body names, with a short cover note, and keep a copy and the date sent.',
      'A truthful résumé line starts with a verb, says what and to whom, adds a number, and claims no result you cannot prove.',
      'Tell it in 30 seconds: situation, task, action, result. Then keep attending, reading and writing.',
    ],
    words: [
      { term: 'cover note', means: 'a short message that introduces an attached document' },
      { term: 'public record', means: 'a document a public body must keep and may release' },
      { term: 'portfolio', means: 'a collection of your work you can show others' },
      { term: 'lobbying', means: 'paid or organized efforts to influence officials, often regulated' },
    ],
    homework: {
      deed: 'Project step 4: send your brief and write your résumé line',
      how: '1) Find how your body accepts comment and send your final brief with a short cover note, or save it as an email draft if the meeting has passed. 2) Save a copy and the date. 3) Write your résumé line and a 30-second story. 4) Put the brief and the line in a folder. Thirty-five minutes.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
];

// ─────────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'Why do social contract thinkers imagine a state of nature?',
    replies: ['To test whether a government is worth having by comparing it to life without one', 'To record real history', 'To show that government is unnecessary', 'To list laws'],
    right: 0,
    why: 'The state of nature is a thought experiment, not a historical claim. A government is justified if it beats life without it.',
  },
  {
    ask: 'Hobbes would give a sovereign wide power because',
    replies: ['People are naturally generous', 'Property is sacred', 'Without a strong enforcer, fear and conflict return', 'Voters demand it'],
    right: 2,
    why: 'Hobbes feared a war of all against all. A weak sovereign could not prevent it, so he accepted wide power in exchange for peace.',
  },
  {
    ask: 'A government confiscates its citizens’ property to enrich its rulers. Locke would say',
    replies: ['It is within its rights', 'Only the king can judge', 'Property no longer exists', 'The people may resist, since it betrayed the trust it was formed for'],
    right: 3,
    why: 'For Locke, government exists to protect rights. When it attacks them, its authority is gone and the people may replace it.',
  },
  {
    ask: 'A person is legally free to enter any school but has no way to get there. Which concept of liberty reveals the problem?',
    replies: ['The harm principle', 'Positive liberty', 'Negative liberty alone', 'Entitlement'],
    right: 1,
    why: 'Negative liberty counts only the absence of interference. Positive liberty asks whether the person can really act on their purposes.',
  },
  {
    ask: 'Behind Rawls’s veil of ignorance, which society would most likely be chosen? A: 10, 20, 30. B: 12, 15, 18. C: 4, 25, 60.',
    replies: ['A', 'C', 'B', 'None can be chosen'],
    right: 2,
    why: 'The difference principle asks which society gives the worst-off person the most. B’s lowest income is 12, the highest of the minimums.',
  },
  {
    ask: 'Nozick’s critique of Rawls is mainly that',
    replies: ['Justice depends on how holdings were gained, not on a pattern of shares', 'Everyone should have the same income', 'Liberty does not matter', 'Government should be larger'],
    right: 0,
    why: 'Nozick’s entitlement view says holdings gained fairly are just, and redistributing them by force violates people’s rights.',
  },
  {
    ask: 'Which is the best reply to the claim that voters are too ignorant to choose rulers?',
    replies: ['Ignorance is impossible', 'No fair way exists to pick the wise, and unaccountable rulers tend to serve themselves', 'Elections are always correct', 'Knowledge is irrelevant'],
    right: 1,
    why: 'The reply concedes that voters err. It points out that the alternative needs someone to pick the wise, and needs a check on abuse.',
  },
  {
    ask: 'A court strikes down a popular law for violating free speech. Which tension is this?',
    replies: ['Hard versus soft power', 'Strict versus loose construction of a treaty', 'Equal outcome versus equal opportunity', 'Rights that limit majority rule'],
    right: 3,
    why: 'Rights are claims a majority cannot vote away. Courts enforcing them raise the question of how far unelected judges should overrule voters.',
  },
  {
    ask: 'Three voters rank options as A>B>C, B>C>A and C>A>B. Which statement is true?',
    replies: ['A beats every other option', 'C beats every other option', 'B beats every other option', 'Each option loses to another, so majorities cycle'],
    right: 3,
    why: 'A beats B 2–1, B beats C 2–1 and C beats A 2–1. That cycle is the Condorcet paradox.',
  },
  {
    ask: 'You call the other side’s view “just wanting free stuff,” a version its supporters reject. What have you done?',
    replies: ['Steelmanned the view', 'Applied the veil of ignorance', 'Built a strawman', 'Stated a premise'],
    right: 2,
    why: 'A strawman is a weak or unfair version that is easy to knock down. A steelman states the view so well its holder agrees.',
  },
  {
    ask: 'Society X has incomes of 10, 40, 50 and 100. Society Y has 30, 35, 40 and 45. Which does maximin choose, and why?',
    replies: ['X, because its average is higher', 'Y, because its worst-off person has 30, more than X’s 10', 'X, because it has the richest person', 'Neither, because maximin demands equal incomes'],
    right: 1,
    why: 'Maximin compares worst cases: X’s lowest is 10, Y’s is 30. Y has the better worst case, even though X has the higher average.',
  },
  {
    ask: 'A policy raises the worst-off group from 15 to 16 and the richest from 50 to 90. Under Rawls’s difference principle, it is',
    replies: ['Unjust, because the gap widened', 'Unjust, because the rich gain more', 'Just only if the average also falls', 'Acceptable, because the worst-off are better off'],
    right: 3,
    why: 'The difference principle permits inequality if it helps the worst-off, even by a little. The widening gap alone does not make it fail.',
  },
  {
    ask: 'Five voters rank A, B and C: two vote A>B>C, two vote B>A>C and one votes C>A>B. With points of 2, 1 and 0, A’s Borda score is',
    replies: ['5', '6', '7', '8'],
    right: 2,
    why: 'A gets 2 points from two voters (4), 1 point from two voters (2), and 1 point from one voter (1): 7. B scores 6 and C scores 2, adding up to 15.',
  },
  {
    ask: 'A town bans adults from climbing a rock face alone, since they might fall. What is the first question Mill’s harm test asks?',
    replies: ['Whether the harm falls on others or only on the climber', 'Whether most residents like climbing', 'Whether climbing is expensive', 'Whether the rule is popular'],
    right: 0,
    why: 'The harm principle turns on whether power is used to stop harm to others. A rule that protects only the climber from himself is paternalism, which Mill resists.',
  },
  {
    ask: 'A memo says: “50 people at a rally were asked, and 45 support the plan.” Which sentence is the most honest summary?',
    replies: ['Ninety percent of residents support the plan', 'Most voters back the plan', 'The poll shows the plan is popular', 'Of 50 rally attendees asked, 45 support it, which is not a sample of all residents'],
    right: 3,
    why: 'People at a rally chose to be there, so they are not a random sample. State what was counted and what it cannot show.',
  },
  {
    ask: 'A public comment is limited to 3 minutes and you speak about 130 words a minute. Which draft length fits best?',
    replies: ['About 520 words', 'About 350 words', 'About 900 words', 'About 130 words'],
    right: 1,
    why: 'At 130 words a minute, 3 minutes is about 390 words. Aim near 350 to leave time for a pause. 520 would take four minutes.',
  },
  {
    ask: 'A motion to end debate gets 24 yes, 11 no and 5 abstentions. It needs two-thirds of votes cast. What happens?',
    replies: ['It passes, since 24 is at least two-thirds of the 35 votes cast', 'It fails, because it needs two-thirds of 40', 'It fails, because abstentions count as no', 'It passes, because a majority voted yes'],
    right: 0,
    why: 'Abstentions are not votes cast, so 35 votes were cast. Two-thirds of 35 is 23.3, so 24 is enough.',
  },
  {
    ask: 'A commissioner’s sister owns a firm bidding on a city contract the commission will vote on. The best first step is to',
    replies: ['Vote, since the sister is not the commissioner', 'Ask the sister how to vote', 'Disclose it, ask the city attorney or ethics office, and likely step back', 'Wait until after the vote to mention it'],
    right: 2,
    why: 'A close relative’s financial interest is a classic conflict. Disclose it and get advice before the vote. Recusal is often the result.',
  },
  {
    ask: 'A draft says burglaries “tripled” from 50 to 80 in a year. What is the right fix?',
    replies: ['Leave it, since it rose a lot', 'Say they “rose 60 percent, from 50 to 80”', 'Say they “doubled”', 'Say they “rose 30 percent”'],
    right: 1,
    why: 'The change is 80 minus 50, which is 30. Thirty is 60 percent of 50. “Tripled” would be 150, so the claim is wrong.',
  },
  {
    ask: 'Which résumé line about a civic policy brief is honest and strong?',
    replies: ['Led a campaign that changed city policy', 'Helped with politics and public affairs', 'Wrote a one-page brief with three cited sources and sent it to the county board before its vote', 'Saved the community center from closing'],
    right: 2,
    why: 'It states what was done, on what and to whom, with a fact. The others are vague or claim results the writer cannot prove.',
  },
];
