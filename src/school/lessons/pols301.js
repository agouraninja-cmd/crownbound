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
];
