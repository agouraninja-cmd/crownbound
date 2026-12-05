// POLS 203 — International Relations. Professor Ilhan Barutcu, the Council
// Chamber (the Agora, Highstrand Commons). States, power and the main theories;
// war, peace and security; trade, aid and international law; climate, migration
// and health — as an introductory international relations course teaches them.
// Its stations: 0 the demonstration table (case cards and tokens), 1 the lectern
// (Odalys, the debate student), 2 the ballot table (the locked ballot box).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pols203-1',
    title: 'States, power and the main theories',
    minutes: 13,
    goals: [
      'Explain why world politics has no ruler above the states',
      'Compare the realist, liberal and constructivist views',
      'Read a real event through more than one theory',
    ],
    steps: [
      {
        say: 'Welcome to International Relations. Today the big question: why do countries so often distrust each other, and why do they sometimes cooperate anyway?',
        board: {
          title: 'POLS 203 · Lesson 1: States, power, theories',
          lines: [
            'Anarchy: no ruler above the states',
            'Realism: power and fear',
            'Liberalism: trade, rules and democracy',
            'Constructivism: ideas and identity',
          ],
        },
      },
      { say: 'Start with a fact. Inside a country, you can call the police or a court. Between countries, there is nobody to call. That one fact drives everything.' },
      { say: 'We date the modern state system to the Peace of Westphalia, 1648. Each state governs its own territory and no one outranks it. That is sovereignty.' },
      {
        say: 'Scholars use the word anarchy for this. It does not mean chaos. It only means no world government. Copy the idea down.',
        board: {
          title: 'Anarchy in world politics',
          lines: [
            'Inside a state: a government, police, courts (hierarchy)',
            'Between states: no higher authority (anarchy)',
            'Anarchy is not chaos. It means no one above the states.',
            'Each state must look out for itself: self-help',
          ],
        },
      },
      {
        say: 'Realism takes anarchy most seriously. Thucydides, Hans Morgenthau and Kenneth Waltz say states put survival first, and power is how they get it.',
        board: {
          title: 'Realism',
          lines: [
            'States are the main actors',
            'Anarchy means states must rely on themselves',
            'Power, especially military and economic, is what counts',
            'Balance of power: states team up against a rising threat',
          ],
        },
      },
      { say: 'Realists point to the security dilemma. When one state arms to feel safe, its neighbor feels less safe and arms too. Both end up poorer and no safer.' },
      {
        check: {
          ask: 'Country A doubles its army for defense. Neighbor B reads it as a threat and does the same. Which idea fits best?',
          replies: ['Comparative advantage', 'The security dilemma', 'Soft power', 'Collective security'],
          right: 1,
          why: 'Each side acted to feel safer, and each side’s steps made the other feel less safe. That spiral is the security dilemma.',
        },
      },
      {
        say: 'Liberalism answers: anarchy is not the whole story. Trade, shared rules and the kind of government a country has can all change how states behave.',
        board: {
          title: 'Liberalism',
          lines: [
            'Cooperation can pay, so states build rules and institutions',
            'Trade ties make war costly; institutions: UN, WTO, EU',
            'Democratic peace: democracies rarely fight each other',
            'Kant wrote about a league of republics in 1795',
          ],
        },
      },
      { say: 'Careful with the democratic peace. Democracies rarely fight one another. They have fought plenty of wars against non-democracies.' },
      {
        say: 'Constructivism asks where interests come from. Alexander Wendt wrote that anarchy is what states make of it. Ideas shape who counts as a friend.',
        board: {
          title: 'Constructivism',
          lines: [
            'Ideas and identities shape what states want',
            'Friend or enemy is a social fact, not only a material one',
            'Wendt: a few North Korean weapons worry the U.S. more',
            '  than many British ones. Same weapons, different meaning.',
          ],
        },
      },
      { say: 'Now power itself. Hard power is force and money. Joseph Nye added soft power: getting others to want what you want, through attraction and legitimacy.' },
      { say: 'Scholars also count polarity: how many great powers there are. The Cold War was bipolar: the U.S. and the Soviet Union. Today, people debate it.' },
      {
        lab: {
          title: 'Three lenses on one case',
          at: 0,
          intro: 'Come to the demonstration table. Three case cards are laid out. For each, decide which theory explains it best.',
          steps: [
            {
              do: 'Read card one',
              see: 'Two neighbors each build a bigger army “for defense.” Neither wants war. Each says it only reacts to the other, and both budgets keep climbing.',
            },
            {
              do: 'Name the idea at work',
              ask: 'Which theory most directly explains card one?',
              replies: ['Realism: the security dilemma under anarchy', 'Constructivism: a shared identity', 'Liberalism: a court settling a trade dispute'],
              right: 0,
              why: 'Each state fears the other in a system with no higher authority, and each arms to be safe. That is the realist security dilemma.',
            },
            {
              do: 'Read card two',
              see: 'Two trading partners disagree over fishing rights. Instead of ships, they send lawyers to a standing tribunal that both joined years ago, and they accept its ruling.',
            },
            {
              do: 'Name the idea at work',
              ask: 'Which theory does card two fit best?',
              replies: ['Realism: the strong take what they can', 'Liberalism: institutions and shared rules settle disputes', 'Neither; this cannot happen'],
              right: 1,
              why: 'Both sides gain from keeping the trade going and trust a shared institution. Liberals expect that kind of cooperation.',
            },
            {
              do: 'Read card three',
              see: 'A country’s neighbors have more tanks than it does, yet it feels safe. They are old allies who see themselves as one community. A rival with fewer tanks alarms it much more.',
            },
            {
              do: 'Name the idea at work',
              ask: 'What explains card three?',
              replies: ['Raw military numbers alone', 'Identity and shared meaning: who counts as friend or enemy', 'The price of tariffs'],
              right: 1,
              why: 'The tanks are the same either way. What differs is the meaning each side gives them, which is the constructivist point.',
            },
          ],
          record: 'In your own words: which of the three lenses feels most true to you, and what does it leave out?',
          after: 'Good. No lens is complete. Analysts switch lenses to see what each one hides.',
        },
      },
      { pause: PAUSE },
      { say: 'Do not treat these as teams to join. They are lenses. Realism sees the danger, liberalism sees the deals, and constructivism sees the meaning.' },
      {
        check: {
          ask: 'A treaty creates a court that most states then use to settle border disputes peacefully. Which view expects this?',
          replies: ['Liberalism, because institutions can make cooperation easier', 'Realism, because anarchy forbids all cooperation', 'Neither theory expects it', 'Only a world government could do this'],
          right: 0,
          why: 'Liberals expect shared rules to make cooperation easier. Realists do not deny cooperation. They doubt it lasts when power shifts.',
        },
      },
      {
        check: {
          ask: 'Which is an example of soft power, as Nye used the term?',
          replies: ['Moving troops to a border', 'Raising tariffs on imports', 'Students worldwide wanting to study in a country and admiring its culture', 'Freezing another country’s bank accounts'],
          right: 2,
          why: 'Soft power works through attraction and legitimacy. Troops, tariffs and frozen accounts are forms of hard power.',
        },
      },
      {
        code: {
          title: 'Read a news story through two lenses',
          kind: 'write',
          prompt: 'Pick a recent international event. In four to eight sentences, explain it first as a realist would, then as a liberal or constructivist would.',
          starter: 'The event I picked is',
          tests: [
            { name: 'Between 50 and 170 words', words: [50, 170] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names realism or a realist', uses: '\\brealis(m|t|ts)\\b', flags: 'i' },
            { name: 'Names a second lens', uses: '\\b(liberal|liberalism|constructivis[mt]s?)\\b', flags: 'i' },
            { name: 'Gives a reason with a link word', uses: '\\b(because|since|so|therefore)\\b', flags: 'i' },
          ],
          hints: [
            'Say what happened in a sentence or two, with no theory yet.',
            'Then: “A realist would say…” and “A liberal would say…”, each with a because.',
          ],
          solution: 'Two neighbors keep raising their defense budgets. A realist would say this is a security dilemma, because each state fears the other and there is no higher authority to guarantee safety. A liberal would say both sides pay a high price for arming, so they should build a treaty with inspections to cut the cost. The same facts look different through each lens. A realist sees danger, and a liberal sees a chance for a deal.',
          review: 'Look for a clear event, a realist reading (anarchy, fear, power) and a liberal or constructivist reading (institutions, trade, identity), each tied to the event by a reason.',
          after: 'That is the core skill of this course: the same event, seen two ways.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is world politics called anarchy, and why does that matter?',
          look: ['anarchy', 'higher', 'authority', 'self-help', 'sovereign'],
          model: 'Anarchy means no authority above the states. Each state has to look after its own safety, which drives fear, arms races and the search for allies, though states can also build shared rules.',
        },
      },
    ],
    recap: [
      'World politics is anarchic: no authority stands above sovereign states, though that does not mean chaos.',
      'Realism stresses power, fear and the balance of power. Liberalism stresses trade, institutions and democracy.',
      'Constructivism stresses ideas and identity: what a weapon or a neighbor means depends on how it is understood.',
      'Hard power is force and money. Soft power is attraction. Use several lenses on one event.',
    ],
    words: [
      { term: 'sovereignty', means: 'a state’s right to govern its own territory without outside rule' },
      { term: 'anarchy', means: 'the lack of any authority above the states' },
      { term: 'security dilemma', means: 'when one state’s steps for safety make others feel less safe' },
      { term: 'balance of power', means: 'states joining against a rising threat so that none dominates' },
      { term: 'soft power', means: 'getting what you want by attraction and legitimacy, not force' },
      { term: 'polarity', means: 'how many great powers dominate the system' },
    ],
    homework: {
      deed: 'Explain one news story with two theories',
      how: 'Read one article from a major news site about two countries. Write three sentences: the facts, a realist reading and a liberal or constructivist one. Fifteen minutes.',
      link: 'https://www.cfr.org/global-conflict-tracker',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pols203-2',
    title: 'War, peace and security',
    minutes: 13,
    goals: [
      'Explain with the bargaining model why costly wars still happen',
      'Tell deterrence, collective security and a ceasefire apart',
      'Describe how wars end and how the UN Security Council acts',
    ],
    steps: [
      {
        say: 'War is the hardest question in this field. It is terribly costly, so why do states fight at all? Today we look at the best answers.',
        board: {
          title: 'POLS 203 · Lesson 2: War, peace, security',
          lines: [
            'Why costly wars happen',
            'Deterrence and the nuclear age',
            'The UN and collective security',
            'How wars end',
          ],
        },
      },
      { say: 'Think about it. If both sides know who would win, they could skip the fighting and split things as the war would. Fighting wastes lives and money.' },
      {
        say: 'James Fearon made this puzzle famous in 1995. Since war is costly, a deal both sides prefer almost always exists. So why does bargaining fail?',
        board: {
          title: 'The bargaining model of war',
          lines: [
            'War is costly, so a deal both sides prefer usually exists',
            'Fight only if bargaining fails. Three reasons it can:',
            '1. Private information and bluffing',
            '2. Commitment problems: a promise cannot be trusted',
            '3. Issues that cannot be split',
          ],
        },
      },
      { say: 'Private information: each side knows its own strength and has reason to exaggerate it. A bluff and a real threat look alike until tested.' },
      { say: 'Commitment problems: a rival is weak now but growing. It promises peace, but once strong it could break the promise, so striking first can look wiser.' },
      { say: 'Indivisible issues: a holy city cannot easily be cut in half. Scholars debate how often this is the true cause, since many issues can be traded.' },
      {
        check: {
          ask: 'A rising power promises to respect today’s borders. Its rival fears it will break the promise once stronger. What problem is this?',
          replies: ['Private information', 'An indivisible issue', 'A commitment problem', 'Soft power'],
          right: 2,
          why: 'The promise cannot be enforced once the balance of power shifts. That is the commitment problem, which can push the weaker side to fight sooner.',
        },
      },
      {
        solve: {
          title: 'Is there a deal both sides prefer?',
          prompt: 'A and B dispute a prize worth 100. If they fight, A wins with probability 0.6 and B with 0.4. Fighting costs A 20 and costs B 30. What is A’s expected value of fighting?',
          answer: 40,
          unit: 'points',
          hints: [
            'A’s expected prize is its chance times 100. Then subtract A’s cost of fighting.',
            '0.6 × 100 = 60. Then 60 − 20 = 40.',
          ],
          solution: 'A’s expected prize is 0.6 × 100 = 60, minus its cost of 20, which is 40. B’s is 0.4 × 100 − 30 = 10. Any deal giving A at least 40 and B at least 10 beats war, and that range is wide.',
          after: 'Forty for A and ten for B, from a prize of 100. That leaves 50 points of room for a deal. War wastes it.',
        },
      },
      {
        say: 'Now how states try to prevent war. Deterrence threatens a cost so large that the other side holds back. Compellence threatens to make it act.',
        board: {
          title: 'Deterrence and compellence',
          lines: [
            'Deterrence: stop an action that has not happened yet',
            'Compellence: force an action, or reverse one',
            'Both need a credible threat and clear signals',
            'Thomas Schelling wrote the classic work on both',
          ],
        },
      },
      { say: 'Nuclear weapons sharpened this. Each superpower could destroy the other even after being hit first. Strategists called it mutual assured destruction.' },
      { say: 'The 1962 Cuban Missile Crisis was the closest brush; both sides conceded. The 1968 Non-Proliferation Treaty tried to stop the bomb spreading.' },
      {
        say: 'Another path is collective security: the members promise to treat an attack on one as a problem for all. The UN Security Council is the main example.',
        board: {
          title: 'The UN Security Council',
          lines: [
            '15 members: 5 permanent, 10 elected for two-year terms',
            'Permanent five: U.S., U.K., France, Russia, China',
            'A resolution needs 9 votes and no veto from the five',
            'It can authorize sanctions, peacekeepers or force',
          ],
        },
      },
      { say: 'The veto is the catch. Any of the five can block action, so the Council often freezes when great powers disagree. Defenders say it keeps them in.' },
      {
        lab: {
          title: 'The Security Council vote',
          at: 1,
          intro: 'Come to the lectern. Odalys is rehearsing a Council debate. Follow the votes and tell her what happens.',
          steps: [
            {
              do: 'Hear the draft resolution',
              see: 'Odalys reads a draft that would send peacekeepers to a country in civil war. It needs nine of fifteen votes, and none of the five permanent members may vote no.',
            },
            {
              do: 'Count the first vote',
              ask: 'Eleven vote yes, four abstain, nobody votes no. What happens?',
              replies: ['It passes', 'It fails: it needs all fifteen', 'It fails because of abstentions'],
              right: 0,
              why: 'It needs nine yes votes and no veto. Eleven yes beats nine. An abstention is not a veto, so a permanent member can abstain and let it pass.',
            },
            {
              do: 'Count the second vote',
              ask: 'Fourteen vote yes. One permanent member votes no. What happens?',
              replies: ['It passes with fourteen', 'It is vetoed and fails', 'It goes to the General Assembly to pass'],
              right: 1,
              why: 'A no vote from any of the five is a veto. Fourteen yes is not enough. That is why the Council can be blocked.',
            },
            {
              do: 'Ask Odalys the fair-minded question',
              ask: 'Odalys asks: is the veto a flaw or a feature?',
              replies: ['Only a flaw', 'Only a feature', 'Both: it can block action, but it keeps the great powers inside the system'],
              right: 2,
              why: 'Critics say it paralyzes the Council. Defenders say the great powers would leave the organization without it. Each view has real evidence.',
            },
          ],
          record: 'In your own words: should the five permanent members keep their veto? Give one reason on each side.',
          after: 'Argue the side you dislike, and you will see why this stays unsolved after eighty years.',
        },
      },
      {
        say: 'How do wars end? Usually by victory, a negotiated settlement or a stalemate. A ceasefire only stops the shooting. A peace treaty settles the terms.',
        board: {
          title: 'How wars end',
          lines: [
            'Victory: one side defeats the other',
            'Negotiated settlement: a treaty both accept',
            'Ceasefire or armistice: fighting stops, issues remain',
            'Korea: armistice in 1953, no peace treaty even now',
          ],
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Two armies stop firing and hold their lines, but no one signs a treaty about the border. What is this?',
          replies: ['A peace treaty', 'A ceasefire or armistice', 'Collective security', 'Compellence'],
          right: 1,
          why: 'The shooting stopped, but the underlying dispute is unresolved. Korea has lived under an armistice since 1953.',
        },
      },
      {
        check: {
          ask: 'A state warns that any invasion of its ally will bring a harsh response, so that no invasion starts. This is',
          replies: ['Compellence, since it forces action', 'A ceasefire', 'Deterrence, since it aims to stop an action before it starts', 'Soft power'],
          right: 2,
          why: 'The aim is to prevent an act that has not happened yet, which is deterrence. Compellence would demand a change from something already under way.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which of Fearon’s three reasons for war do you find most convincing, and why?',
          example: 'I find commitment problems convincing because…',
        },
      },
    ],
    recap: [
      'Because war is costly, a deal usually exists. War happens when bargaining fails: bluffing, commitment problems or hard-to-split issues.',
      'Deterrence prevents an action. Compellence demands one. Both need a credible threat.',
      'The UN Security Council has fifteen members. Nine yes votes are needed, and any of the five permanent members can veto.',
      'A ceasefire stops the fighting. A peace treaty settles the terms. Many conflicts live in between.',
    ],
    words: [
      { term: 'bargaining model of war', means: 'the view that war happens only when states fail to reach a deal they would prefer' },
      { term: 'commitment problem', means: 'when a promise cannot be trusted once the balance of power changes' },
      { term: 'deterrence', means: 'threatening costs so a rival does not take an action' },
      { term: 'compellence', means: 'threatening costs to make a rival act or reverse course' },
      { term: 'collective security', means: 'an agreement that an attack on one is a concern of all' },
      { term: 'veto', means: 'a permanent member’s power to block a Security Council resolution' },
    ],
    homework: {
      deed: 'Trace one current conflict through the bargaining model',
      how: 'Pick a conflict in the news. Write which of the three bargaining problems best fits it and one fact that supports your view. Twenty minutes.',
      link: 'https://www.un.org/securitycouncil/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pols203-3',
    title: 'Trade, aid and international law',
    minutes: 13,
    goals: [
      'Explain comparative advantage with a worked example',
      'Describe what tariffs, the WTO and foreign aid do',
      'Say why international law works even without a world police',
    ],
    steps: [
      {
        say: 'War makes the headlines. But most of what countries do together is quieter: they trade, send money and sign agreements. Today we study how.',
        board: {
          title: 'POLS 203 · Lesson 3: Trade, aid, law',
          lines: [
            'Why trade pays: comparative advantage',
            'Tariffs, the WTO and who loses',
            'Aid: what it is and the debate',
            'International law without a world police',
          ],
        },
      },
      { say: 'Start with a puzzle. Suppose one country is better at making everything than another. Does it still gain from trading with the weaker one?' },
      { say: 'David Ricardo showed in 1817 that yes, it does. The key is opportunity cost: what you give up to make one more unit of something.' },
      {
        say: 'Copy this example. It is the most important idea in trade theory, and it takes only a minute to see.',
        board: {
          title: 'Comparative advantage: a worked example',
          lines: [
            'One worker-day makes:  Cloth    Wine',
            '  Country X:             10       5',
            '  Country Y:              4       4',
            'X beats Y at both, but the costs of each good differ',
          ],
        },
      },
      { say: 'In X, one wine costs two cloth, since 10 divided by 5 is 2. In Y, one wine costs just one cloth. So Y gives up less to make wine.' },
      { say: 'Y has the comparative advantage in wine, and X in cloth. If each specializes and they trade, both can end up with more than each could make alone.' },
      {
        solve: {
          title: 'Opportunity cost of cloth',
          prompt: 'Using the table: in Country Y one worker-day makes 4 cloth or 4 wine. How many wine does Y give up to make 1 more cloth?',
          answer: 1,
          unit: 'wine',
          hints: [
            'Divide the wine Y could make by the cloth it could make in the same day.',
            '4 wine ÷ 4 cloth = 1 wine per cloth.',
          ],
          solution: 'A worker-day makes either 4 cloth or 4 wine, so each cloth costs 4 ÷ 4 = 1 wine. In X, each cloth costs 5 ÷ 10 = 0.5 wine, which is cheaper, so X should make the cloth.',
          after: 'Right. X pays half a wine for each cloth, and Y pays a whole one. That gap is where the gains from trade come from.',
        },
      },
      { say: 'Trade still has losers. A factory closes when cheaper imports arrive. The country may gain overall, which does not comfort the workers who lost jobs.' },
      {
        say: 'Governments respond with tariffs, which are taxes on imports. They protect some local jobs and raise prices for everyone who buys the good.',
        board: {
          title: 'Tariffs and trade rules',
          lines: [
            'Tariff: a tax on imported goods',
            'Helps protected producers, raises prices for buyers',
            '1930 Smoot-Hawley tariffs: others retaliated, trade fell',
            'GATT (1947), then the WTO (1995): rules and a dispute panel',
          ],
        },
      },
      {
        check: {
          ask: 'A country adds a tariff on imported steel. Who most likely gains and who pays?',
          replies: ['Domestic steel makers gain; buyers of steel pay more', 'Everyone gains equally', 'Foreign steel makers gain; domestic makers lose', 'Nobody is affected'],
          right: 0,
          why: 'The tariff shields local producers from cheaper rivals, and the higher price falls on firms and families that buy steel. The cost is spread widely and the gain is concentrated.',
        },
      },
      {
        lab: {
          title: 'Trading at the table',
          at: 0,
          intro: 'Come to the demonstration table. Two piles of tokens stand for Country X and Country Y, one worker-day each. We will trade, then add a tariff.',
          steps: [
            {
              do: 'Count each country’s output with no trade',
              see: 'Each splits its day half and half. X makes 5 cloth and 2.5 wine. Y makes 2 cloth and 2 wine. Neither can get more than its own day allows.',
            },
            {
              do: 'Let each specialize in its comparative advantage',
              see: 'X puts the whole day on cloth: 10 cloth. Y puts the whole day on wine: 4 wine. Now they swap at 3 cloth for 2 wine, a price between their home costs.',
            },
            {
              do: 'Count what Y holds after the swap',
              ask: 'Y sent 2 wine to X and got 3 cloth. What does Y hold now?',
              replies: ['3 cloth and 2 wine', '2 cloth and 2 wine', '3 cloth and 4 wine'],
              right: 0,
              why: 'Y made 4 wine, sent 2 away and kept 2, plus 3 cloth. Before, it had 2 cloth and 2 wine. It now has an extra cloth and no less wine.',
            },
            {
              do: 'Count what X holds after the swap',
              ask: 'X holds 7 cloth and 2 wine, versus 5 cloth and 2.5 wine before. Is X better off?',
              replies: ['Yes: at home half a wine costs 1 cloth, and X gained 2 cloth', 'No: it lost half a wine', 'It cannot be told'],
              right: 0,
              why: 'At home X can trade 2 cloth for a wine. So the half wine it gave up is worth 1 cloth, and it gained 2 cloth. Both countries are better off.',
            },
            {
              do: 'Add a 50% tariff on wine in X',
              see: 'Wine now costs X’s buyers half again as much. Any wine maker left in X does better, X’s buyers pay more, and Y sells less wine and so can buy less cloth.',
            },
          ],
          record: 'In your own words: who could be hurt by free trade, and what could a government do about it besides a tariff?',
          after: 'Trade creates a bigger pie, not an equal slice. Good policy asks who gets hurt and how to help them.',
        },
      },
      {
        say: 'Aid is a different tool. Official development assistance is public money given or lent cheaply to poorer countries. The UN target is 0.7% of income.',
        board: {
          title: 'Foreign aid',
          lines: [
            'Official development assistance (ODA): public money to help',
            'Goal set by the UN: 0.7% of rich countries’ income',
            'Only a handful of donors reach it.',
            'Marshall Plan, 1948: credited with helping Europe recover',
          ],
        },
      },
      { say: 'Does aid work? Economists argue. Jeffrey Sachs says a big push can end poverty traps. William Easterly says top-down aid often fails.' },
      { say: 'Aid is also about interests. Donors use it to win friends and to fight disease at its source. Both motives are real, and both are in the budget.' },
      {
        say: 'Last, international law. There is no world police. So why does anyone obey? Treaties bind states that agree to them, and customs build over time.',
        board: {
          title: 'International law',
          lines: [
            'Sources: treaties and long-held custom',
            'Pacta sunt servanda: agreements must be kept',
            'ICJ (The Hague): disputes between states, by consent',
            'ICC: tries individuals for the gravest crimes (Rome Statute)',
          ],
        },
      },
      { say: 'States mostly comply because they want others to keep promises too, and a bad reputation is costly. The 1949 Geneva Conventions rest on that.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'Why do states usually follow treaties even though no police force can make them?',
          replies: ['They never break them', 'Reciprocity and reputation: they want others to keep promises to them', 'The UN arrests violators', 'Treaties are not real law'],
          right: 1,
          why: 'Enforcement is weak, but states depend on each other’s promises. Breaking one invites retaliation and costs trust that is hard to rebuild.',
        },
      },
      {
        check: {
          ask: 'Which court tries individual people accused of genocide or war crimes?',
          replies: ['The International Court of Justice', 'The World Trade Organization panel', 'The Security Council', 'The International Criminal Court'],
          right: 3,
          why: 'The ICJ hears disputes between states. The ICC, created by the Rome Statute, tries individuals. Not every state has joined it, and the U.S. has not.',
        },
      },
      {
        explain: {
          ask: 'Explain comparative advantage in your own words, using the cloth and wine idea.',
          look: ['opportunity cost', 'specialize', 'trade', 'give up', 'both'],
          model: 'A country has a comparative advantage in what it can make at the lower opportunity cost. If each specializes in that good and trades, both can end up with more, even if one is better at everything.',
        },
      },
    ],
    recap: [
      'Comparative advantage rests on opportunity cost: specialize in what you give up least to make, even if another country beats you at everything.',
      'Tariffs shield some producers and raise prices for buyers. The WTO sets trade rules and hears disputes.',
      'Foreign aid is public money for poorer countries. Scholars still argue about how much it helps.',
      'International law relies on consent, reciprocity and reputation, not on a world police force.',
    ],
    words: [
      { term: 'comparative advantage', means: 'the ability to make a good at a lower opportunity cost than others' },
      { term: 'opportunity cost', means: 'what you give up to get something else' },
      { term: 'tariff', means: 'a tax on imported goods' },
      { term: 'WTO', means: 'the World Trade Organization, which sets trade rules and settles disputes' },
      { term: 'official development assistance', means: 'government money given to help poorer countries develop' },
      { term: 'ICC', means: 'the International Criminal Court, which tries individuals for grave crimes' },
    ],
    homework: {
      deed: 'Find where one product you own was made',
      how: 'Check the labels on five things you own: your phone, shirt, shoes and so on. List where each was made and guess one reason that country makes it. Fifteen minutes.',
      link: 'https://www.wto.org/english/thewto_e/whatis_e/whatis_e.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pols203-4',
    title: 'Global problems: climate, migration, health',
    minutes: 13,
    goals: [
      'Explain why shared problems are hard to solve with collective action',
      'Describe how the Paris Agreement, the Refugee Convention and the WHO work',
      'Analyze a current crisis with a short checklist',
    ],
    steps: [
      {
        say: 'Some problems cross every border: a warming climate, people forced from home, a virus. No country can solve them alone. So why is cooperation so hard?',
        board: {
          title: 'POLS 203 · Lesson 4: Global problems',
          lines: [
            'Why shared problems are hard: collective action',
            'Climate and the Paris Agreement',
            'Migration and refugees',
            'Health and a checklist for any crisis',
          ],
        },
      },
      { say: 'The core trouble is the free rider. Everyone gains if the problem is fixed, but each country would like others to pay. If all think so, nobody pays.' },
      {
        say: 'Try the numbers. Ten countries. Each unit of cutting emissions costs the country 4 and gives every country, itself included, a benefit of 1.',
        board: {
          title: 'A collective action problem',
          lines: [
            '10 countries. Cutting costs you 4. Benefits every country 1.',
            'You cut alone: benefit 1, cost 4 = net −3',
            'Everyone cuts: benefit 10, cost 4 = net +6',
            'Others cut, you do not: benefit 9, cost 0 = net +9',
          ],
        },
      },
      { say: 'See the trap? Everyone cutting beats nobody cutting, yet each country does best by letting others cut. That is a collective action problem.' },
      {
        solve: {
          title: 'The free rider’s payoff',
          prompt: 'Ten countries. Cutting emissions costs the country 4 and gives every country, itself included, a benefit of 1. Nine cut and you do not. What is your net payoff?',
          answer: 9,
          unit: 'points',
          hints: [
            'You get 1 from each of the nine who cut. You pay nothing.',
            '9 × 1 = 9, minus a cost of 0.',
          ],
          solution: 'Nine others each give you a benefit of 1, so you gain 9. You did not cut, so you pay 0. Net: +9. A country that cuts gets 10 − 4 = 6, so cheating pays more, which is the problem.',
          after: 'Nine beats six. That gap is why treaties need ways to reward cutting and to watch for cheating.',
        },
      },
      {
        say: 'Climate shows it clearly. A 1992 UN convention set the goal, Kyoto in 1997 set targets for rich states, and Paris in 2015 tried something new.',
        board: {
          title: 'The Paris Agreement (2015)',
          lines: [
            'Goal: hold warming well below 2°C, aim for 1.5°C',
            'Each country sets its own pledge (a national contribution)',
            'Pledges are voluntary and reviewed every five years',
            'Idea: public pressure ratchets ambition up over time',
          ],
        },
      },
      { say: 'That is a trade-off. Paris drew in nearly every country because pledges are self-set. But no one can be forced, so it runs on trust and pressure.' },
      {
        check: {
          ask: 'Why did the Paris Agreement let each country set its own pledge?',
          replies: ['To make every country’s cuts identical', 'To bring in many countries, even though no one can be forced', 'Because science set no goal', 'To avoid reviewing pledges'],
          right: 1,
          why: 'Voluntary pledges won broad participation. The cost is that nothing makes a country meet its pledge, so the treaty relies on transparency and reviews.',
        },
      },
      {
        say: 'Now migration. Words matter here, since each has a different legal meaning. Copy these.',
        board: {
          title: 'Migrants, refugees, asylum seekers',
          lines: [
            'Migrant: a person moving to another country, for any reason',
            'Refugee: outside their country with a well-founded fear of',
            '  persecution (race, religion, nationality, opinion, group)',
            'Asylum seeker: asks for protection, claim not yet decided',
            'Internally displaced: forced from home, still in the country',
          ],
        },
      },
      { say: 'The 1951 Refugee Convention is the key treaty. Its central rule is non-refoulement: no sending a person back to where they face persecution.' },
      { say: 'Politics is where the law gets hard. Countries decide who qualifies, how fast, and who pays. Most refugees live in countries next to their own.' },
      {
        lab: {
          title: 'Sorting cases at the ballot table',
          at: 2,
          intro: 'Come to the ballot table. Three case folders are locked in the box. Read each and sort them into the right category.',
          steps: [
            {
              do: 'Open folder one',
              see: 'Amira left her country after soldiers threatened her for her political views. She now stands at a border asking to stay, and an officer has not yet ruled on her request.',
            },
            {
              do: 'Sort Amira',
              ask: 'What is Amira at this moment?',
              replies: ['An asylum seeker', 'An internally displaced person', 'A tourist'],
              right: 0,
              why: 'She has crossed a border and asked for protection, but no one has yet decided her claim. If it is granted, she becomes a recognized refugee.',
            },
            {
              do: 'Open folder two',
              see: 'Luis moved to another country for a better-paying job. He has a work visa. Nobody threatens him at home. He misses his family but feels free to go back.',
            },
            {
              do: 'Sort Luis',
              ask: 'What is Luis?',
              replies: ['A refugee', 'A migrant', 'An asylum seeker'],
              right: 1,
              why: 'He moved by choice for work and faces no persecution. Many migrants move for work, study or family. Refugee status needs a well-founded fear of persecution.',
            },
            {
              do: 'Open folder three',
              see: 'A family flees a war to a safer town in their own country. They never cross a border. They live in a school gym and wait.',
            },
            {
              do: 'Sort the family',
              ask: 'What are they?',
              replies: ['Refugees', 'Migrants', 'Internally displaced people'],
              right: 2,
              why: 'The Refugee Convention covers people outside their own country. They are still inside it, so they are internally displaced and need help from their own government and aid groups.',
            },
          ],
          record: 'In your own words: why does the legal word matter for someone seeking help?',
          after: 'The word decides who gets protection and who gets paperwork. Precision can mean safety.',
        },
      },
      { say: 'The Convention’s definition leaves out people who flee only hunger, poverty or storms. Politics argues over that gap, so get the words right first.' },
      {
        say: 'Health is the third example. The WHO was founded in 1948 to coordinate. Smallpox was eradicated in 1980, the best proof that shared effort can win.',
        board: {
          title: 'Global health cooperation',
          lines: [
            'WHO (1948): a UN agency that coordinates and advises',
            'International Health Regulations: rules for reporting outbreaks',
            'Smallpox: declared eradicated in 1980',
            'Limits: the WHO cannot force a state to act or to share data',
          ],
        },
      },
      { say: 'Outbreaks cross borders fast, so the rules ask every state to report one quickly. Compliance is uneven, since a report can cost trade and tourism.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A person flees war and is still inside their own country, living in a camp. Which term fits?',
          replies: ['Refugee', 'Migrant', 'Asylum seeker', 'Internally displaced person'],
          right: 3,
          why: 'Refugees are outside their home country. A person forced from home who stays within its borders is internally displaced.',
        },
      },
      {
        say: 'To analyze a crisis, use a short checklist. Copy it. It works on a flood, a coup or a trade war.',
        board: {
          title: 'A checklist for any international crisis',
          lines: [
            'Who are the actors, and what does each want?',
            'What power does each have (force, money, votes, ideas)?',
            'Which rules or institutions apply, and do they bind?',
            'What are the options, and who would pay for each?',
          ],
        },
      },
      {
        code: {
          title: 'Analyze a crisis',
          kind: 'write',
          prompt: 'Pick a current international problem. In four to eight sentences, name the actors, what each wants and one rule or institution that applies.',
          starter: 'The problem I chose is',
          tests: [
            { name: 'Between 55 and 180 words', words: [55, 180] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names actors or countries', uses: '\\b(country|countries|state|states|government|governments|actors?|group|groups)\\b', flags: 'i' },
            { name: 'Says what an actor wants', uses: '\\b(want|wants|wanted|aim|aims|goal|goals|interest|interests)\\b', flags: 'i' },
            { name: 'Names a rule, treaty or institution', uses: '\\b(treaty|agreement|convention|law|UN|WHO|WTO|court|rules?|institution)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|since|so|therefore)\\b', flags: 'i' },
          ],
          hints: [
            'Say what the problem is in one sentence, then who the main actors are.',
            'Then: “Country A wants…, while B wants… The … treaty applies because…”',
          ],
          solution: 'The problem I chose is two countries sharing a river that one wants to dam. The upstream country wants cheap power, and the downstream country wants steady water for its farms. Neither can be forced, because no authority stands above them. A treaty on shared water could apply, but it only binds states that agreed to it. The likeliest option is a deal with shared data and fixed release levels, since both sides lose if the dispute escalates.',
          review: 'Look for a clear problem, named actors, what each wants, a rule or institution that applies and a reason connecting them.',
          after: 'That is analysis, not opinion. You described the situation before you said what should happen.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which of the three problems seems hardest to solve by treaty, and why?',
          example: 'Migration seems hardest because…',
        },
      },
    ],
    recap: [
      'Shared problems invite free riding: each country does best when others pay, so everyone can end up worse off.',
      'The Paris Agreement relies on voluntary national pledges reviewed every five years. It brings in many countries but cannot force them.',
      'A refugee is outside their country with a well-founded fear of persecution. Non-refoulement bars sending them back to danger.',
      'To analyze a crisis, ask who the actors are, what they want, what power they have, what rules apply and what the options cost.',
    ],
    words: [
      { term: 'free rider', means: 'a party that enjoys a shared benefit without paying its share' },
      { term: 'collective action problem', means: 'when individually sensible choices leave everyone worse off' },
      { term: 'Paris Agreement', means: 'the 2015 climate treaty built on voluntary national pledges' },
      { term: 'refugee', means: 'a person outside their country with a well-founded fear of persecution' },
      { term: 'non-refoulement', means: 'the rule against returning a person to a place where they face persecution' },
      { term: 'WHO', means: 'the World Health Organization, the UN agency for coordinating health' },
    ],
    homework: {
      deed: 'Run the crisis checklist on one news story',
      how: 'Pick a crisis in the news. Answer the four checklist questions in a short paragraph before you say what should be done. Twenty minutes.',
      link: 'https://www.un.org/en/global-issues',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pols203-5',
    title: 'Applying the theories to a hard case',
    minutes: 13,
    goals: [
      'Work a case in four steps: facts, predictions, gaps, best fit',
      'Say what each lens predicts and what it cannot explain',
      'State a judgment with an honest level of confidence',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know the lenses. Today you use them on a hard case, the way an analyst does, one step at a time.',
        board: {
          title: 'Lesson 5: Applying the theories',
          lines: [
            'Facts first, theory second',
            'Say what each lens predicts',
            'Test the predictions against the facts',
            'Pick the best fit, or a mix',
          ],
        },
      },
      { say: 'The usual mistake is to pick a theory first and then hunt for facts that fit it. Start with the facts: who did what, when, and what each side said.' },
      {
        say: 'Here is a made-up case. Varn builds a naval base on an island off Teska’s coast. Teska orders missiles and calls its allies. Copy the facts.',
        board: {
          title: 'Case: Varn and Teska',
          lines: [
            'Varn builds a naval base on Isle Orrin, near Teska’s coast',
            'Varn says: it guards shipping lanes, not an attack',
            'Teska buys missiles and asks its allies for help',
            'Both belong to the same regional trade group',
            'Their leaders have met every year for ten years',
          ],
        },
      },
      { say: 'Notice what is not in the list. No one has fired a shot, and the trade group still meets. Things that did not happen are facts too.' },
      {
        say: 'Here is the method. Four steps, in this order. Every hard case in this course can be worked this way.',
        board: {
          title: 'Four steps',
          lines: [
            '1. List the facts, with dates and sources',
            '2. State what each lens would predict',
            '3. Ask what each lens cannot explain',
            '4. Choose the best fit, and say how sure you are',
          ],
        },
      },
      { say: 'Step two. A realist predicts Teska reads the base as a threat, arms and seeks allies. That is the security dilemma, and the facts match.' },
      { say: 'A liberal predicts that the trade group and ten years of meetings pull both toward a deal. That matches too, since talks go on. Two lenses can fit.' },
      { say: 'Step three is where good analysis happens. Realism struggles to explain why they still talk. Liberalism struggles to explain the missile order.' },
      { say: 'A constructivist asks how each side describes the other. If Varn says “partner” and Teska says “rival”, identity matters. You need their words.' },
      {
        say: 'Now the mistakes people really make. Learn these four and you will catch them in your own work and in other people’s.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Theory first, facts second',
            'Treating one event as proof of a theory',
            'Mixing up what a state says with what it wants',
            'Calling a lens wrong because it misses one fact',
          ],
        },
      },
      { say: 'The last one matters most. A lens that misses one fact is not dead. Ask which lens explains the most facts, and what you still do not know.' },
      { say: 'Then say how sure you are. “Likely”, “possible” and “unclear” are honest words. An analyst who fakes certainty loses trust the first time he is wrong.' },
      {
        lab: {
          title: 'Three new cases, three verdicts',
          at: 0,
          intro: 'Come to the demonstration table. Three new case cards are laid out. Use the four steps on each one.',
          steps: [
            {
              do: 'Read card one',
              see: 'A large country joins a small neighbor’s defense pact. A year later the small country cuts its own army, saying it now feels safe. No ally has been attacked.',
            },
            {
              do: 'Pick the lens that fits',
              ask: 'Which idea does card one fit best?',
              replies: ['Balance of power: the small state relies on a stronger friend', 'The security dilemma: both sides arm', 'Soft power: students admire the large country'],
              right: 0,
              why: 'The small state joined with a stronger one for safety and then relaxed. That is the realist logic of balancing and alliance.',
            },
            {
              do: 'Read card two',
              see: 'Two countries cut trade ties after a quarrel. Their leaders say it hurts them both, yet each waits for the other to give in first. Talks have stopped.',
            },
            {
              do: 'Find what the lens cannot explain',
              ask: 'A liberal expects trade ties to keep peace. What does card two show?',
              replies: ['Trade ties never matter', 'Ties help, but anger and pride can outweigh them, so the lens misses part of the story', 'The liberal view is proved right'],
              right: 1,
              why: 'One case does not disprove liberalism. It shows the lens misses something here. Say that, and look for what else is going on.',
            },
            {
              do: 'Read card three',
              see: 'A country’s officials say a rival is “an old friend”, yet they spend more each year on border forts. Analysts disagree about which signal counts.',
            },
            {
              do: 'Choose the careful wording',
              ask: 'Which sentence is the most careful judgment?',
              replies: ['Words show the truth, so they are friends', 'Spending is all that counts, so they are enemies', 'Words and spending conflict, so we judge it unclear and watch what changes'],
              right: 2,
              why: 'When signals conflict, an honest analyst says so, names what would settle it and states low confidence rather than choosing a side too early.',
            },
          ],
          record: 'In your own words: which step of the four was hardest on these cards, and why?',
          after: 'Good. Step three, what the lens cannot explain, is the one beginners skip.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Teska’s missiles arrive, yet its leaders keep praising Varn as “a friend and partner.” What is the most careful reading?',
          replies: ['Realism is proved wrong', 'Its actions suggest fear and its words suggest friendship, so check which one leads', 'Constructivism is proved right', 'Nothing can be said about it'],
          right: 1,
          why: 'Actions and words conflict. A good analyst says so, then looks for more evidence rather than declaring one lens the winner.',
        },
      },
      {
        check: {
          ask: 'Which habit keeps you from picking a theory before you look at the case?',
          replies: ['Reading only sources that agree with you', 'Choosing the lens you like best', 'Listing the facts, with dates and sources, before any theory', 'Quoting only one side'],
          right: 2,
          why: 'Writing the facts first, with sources, gives every lens the same starting point. Then the lenses compete on the facts.',
        },
      },
      {
        code: {
          title: 'Write an analyst’s note on Varn and Teska',
          kind: 'write',
          prompt: 'Write five to eight sentences on the Varn and Teska case: the key facts, a realist reading, a liberal or constructivist reading, one thing neither explains, and how sure you are.',
          starter: 'Varn built a base on Isle Orrin.',
          tests: [
            { name: 'Between 70 and 190 words', words: [70, 190] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Gives a realist reading', uses: '\\brealis(m|t|ts)\\b', flags: 'i' },
            { name: 'Gives a second lens', uses: '\\b(liberal|liberalism|constructivis[mt]s?)\\b', flags: 'i' },
            { name: 'Says how sure you are', uses: '\\b(likely|possible|unclear|probably|unlikely)\\b', flags: 'i' },
            { name: 'Gives a reason with because', uses: '\\bbecause\\b', flags: 'i' },
          ],
          hints: [
            'Open with two or three facts, in plain words and without a theory yet.',
            'Then give each lens a sentence with a because, and name one thing neither lens explains.',
          ],
          solution: 'Varn built a naval base on Isle Orrin near Teska’s coast, and Teska answered by buying missiles. Both still belong to the same trade group, and their leaders still meet every year. A realist would say this is a security dilemma, because Teska cannot be sure the base is only defensive. A liberal would say the trade group and the yearly meetings give both sides reasons to bargain. Neither lens explains why Teska arms while it still talks. I think a deal is possible but not certain, because the missile order shows real fear. My confidence is medium.',
          review: 'Look for facts first, two lenses each tied to the facts by a reason, one honest gap, and a confidence word.',
          after: 'That is a real analyst’s note. Short, sourced in spirit, and honest about doubt.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps of the method in your own words.',
          example: 'Facts first, then what each lens predicts, then what each cannot explain, then the best fit and how sure I am.',
        },
      },
    ],
    recap: [
      'Work every case in four steps: list facts, state predictions, find what each lens cannot explain, then choose the best fit.',
      'Start with the facts, with dates and sources. A theory chosen first bends the evidence.',
      'One missed fact does not kill a lens. Ask which lens explains the most, and what you still do not know.',
      'Say how sure you are with plain words like likely, possible and unclear.',
    ],
    words: [
      { term: 'case study', means: 'a close look at one real or realistic event to test ideas' },
      { term: 'prediction', means: 'what a theory says should happen if it is right' },
      { term: 'confidence level', means: 'how sure an analyst is of a judgment, in plain words' },
      { term: 'confirmation bias', means: 'noticing only the facts that fit what you already believe' },
    ],
    homework: {
      deed: 'Test two lenses on one real news story',
      how: '1. Pick a story about two countries from a major news site. 2. List five facts with their dates. 3. Write what realism and liberalism would each predict. 4. Mark which facts each lens explains and which it does not. 5. Finish with one sentence of judgment and a confidence word. Keep it to one page, about thirty minutes.',
      link: 'https://www.cfr.org/global-conflict-tracker',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pols203-6',
    title: 'Working the bargaining model',
    minutes: 13,
    goals: [
      'Compute each side’s expected value of fighting',
      'Find the room for a deal, and see how optimism erases it',
      'Spot the common slips in bargaining arithmetic',
    ],
    steps: [
      {
        say: 'Today is the arithmetic of war and bargaining. Fearon’s model gets sharp once you put numbers in. The method is the same every time.',
        board: {
          title: 'Lesson 6: The bargaining model, worked',
          lines: [
            '1. Value of fighting = chance of winning × prize − cost',
            '2. Work it out for both sides',
            '3. Add the two values together',
            '4. If the total is under the prize, a deal exists',
          ],
        },
      },
      { say: 'The prize is whatever they dispute, scaled to 100 so the math is easy. The chance of winning is a belief, not a fact. Each side holds its own.' },
      {
        say: 'Worked example. A wins with chance 0.7. Fighting costs A 15 and costs B 25. Watch the four steps.',
        board: {
          title: 'Worked example',
          lines: [
            'A: 0.7 × 100 − 15 = 55',
            'B: 0.3 × 100 − 25 = 5',
            'Total: 55 + 5 = 60, and the prize is 100',
            'Room saved by not fighting: 100 − 60 = 40',
          ],
        },
      },
      { say: 'Any split that gives A at least 55 and B at least 5 beats war for both. There are 40 points of room, so a deal exists.' },
      { say: 'B may get as little as 5. A deal can be harsh and still beat fighting for both. Peace here is not justice. It is just better than war.' },
      {
        solve: {
          title: 'The least B should accept',
          prompt: 'A wins with chance 0.6. The prize is 100. Fighting costs A 10 and costs B 30. What is the least B should accept to prefer a deal over war?',
          answer: 10,
          unit: 'points',
          hints: [
            'B’s chance of winning is 1 − 0.6. Multiply it by 100, then subtract B’s cost.',
            '0.4 × 100 = 40. Then 40 − 30 = 10.',
          ],
          solution: 'B wins with chance 1 − 0.6 = 0.4. B’s value of fighting is 0.4 × 100 − 30 = 10. A’s is 0.6 × 100 − 10 = 50. The total is 60, so a deal has 40 points of room.',
          after: 'Ten for B and fifty for A. Forty points of room, and war throws it away.',
        },
      },
      {
        say: 'Now the key twist: beliefs. Suppose each side thinks it has a 0.7 chance of winning. Both cannot be right, but both can believe it.',
        board: {
          title: 'When both sides are optimistic',
          lines: [
            'Each side thinks: chance of winning = 0.7',
            'Prize 100. Fighting costs each side 15',
            'Each side’s value: 0.7 × 100 − 15 = 55',
            'Both want 55 at least. Can 55 + 55 fit in 100?',
          ],
        },
      },
      {
        solve: {
          title: 'Two optimists',
          prompt: 'Each of two states believes it will win with chance 0.7. The prize is 100, and fighting costs each 15. Add the two states’ expected values of fighting. What is the total?',
          answer: 110,
          unit: 'points',
          hints: [
            'Work out one state’s value first: chance × 100 − cost.',
            'Each is 0.7 × 100 − 15 = 55. Add the two.',
          ],
          solution: 'Each state expects 0.7 × 100 − 15 = 55 from fighting. Together they expect 55 + 55 = 110, which is more than the prize of 100. No split gives both what they expect.',
          after: 'A hundred and ten out of a hundred. By their own beliefs there is no deal both prefer.',
        },
      },
      { say: 'That is the private information problem as arithmetic. Optimism pushes both values up, the room for a deal vanishes and fighting looks fair.' },
      { say: 'Real leaders do this. In 1914 many people expected a short war. It lasted four years. Wrong beliefs about the odds and the cost are very expensive.' },
      { say: 'Fighting also reveals information. Each battle shows what each side can do, beliefs update, and room for a deal can reopen. So wars end.' },
      {
        say: 'Mistakes first-time students make with the model. Check your own work against this list.',
        board: {
          title: 'Common slips',
          lines: [
            'Forgetting to subtract the cost of fighting',
            'Chances that add past 1 by accident',
            'Reading the model as proof that war is always rational',
            'Using one cost for both sides when they differ',
          ],
        },
      },
      { say: 'One more piece, the commitment problem. Today A is weak and B offers a fair split, but A is growing. A’s promise not to demand more later is cheap.' },
      { say: 'So B may strike first. Fixes make the promise believable: an outside guarantor, a treaty with monitoring, or a split that shifts as power shifts.' },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'A wins with chance 0.5 and the prize is 100. Fighting costs A 10. What is A’s expected value of fighting?',
          replies: ['50', '40', '60', '10'],
          right: 1,
          why: 'Chance times prize is 0.5 × 100 = 50. Subtract the cost of 10 to get 40. Forgetting the cost gives the common wrong answer of 50.',
        },
      },
      {
        check: {
          ask: 'Which conclusion does the bargaining model actually support?',
          replies: ['War is always rational', 'Peace is always fair', 'Costly war leaves room for a deal, so a war needs an explanation', 'Bluffing never happens'],
          right: 2,
          why: 'The model does not say war is smart. It says costly war leaves room for a deal, so we must ask why bargaining failed: beliefs, commitment or an issue that cannot be split.',
        },
      },
      {
        check: {
          ask: 'What does optimism by both sides do to the room for a deal?',
          replies: ['It can shrink or erase it', 'It makes it larger', 'It has no effect', 'It turns it into a commitment problem'],
          right: 0,
          why: 'Each side’s expected value of fighting rises, so the demands add up to more than the prize. The room for a deal narrows or vanishes.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why might two optimistic states fight even though war is costly for both?',
          look: ['optimistic', 'chance', 'deal', 'costs', 'beliefs'],
          model: 'Each side believes it will probably win, so each expects more from fighting than the prize can give both. The demands add up to more than the whole, so no deal both prefer is visible, and they fight.',
        },
      },
    ],
    recap: [
      'The value of fighting is chance of winning times the prize, minus the cost. Work it out for both sides and add.',
      'If the two values add to less than the prize, a deal both prefer exists. The gap is the room for a deal.',
      'Optimism can push both values up until they add to more than the prize. Then fighting looks fair to each side.',
      'Commitment problems arise when a promise cannot be trusted as power shifts. Guarantees and monitoring can help.',
    ],
    words: [
      { term: 'expected value', means: 'the average result: chance of each outcome times its worth, added up' },
      { term: 'bargaining range', means: 'the deals both sides prefer to fighting' },
      { term: 'optimism', means: 'believing your chance of winning is better than it is' },
      { term: 'cheap talk', means: 'a promise or threat that costs nothing to make or break' },
    ],
    homework: {
      deed: 'Run the bargaining model on one real dispute',
      how: '1. Pick a real standoff from the news between two parties. 2. Give the prize a value of 100 and make an honest guess at each side’s chance of winning and cost. 3. Work out each side’s expected value and the total. 4. Write three sentences: is there room for a deal, and if there is none, which of the three reasons fits. Write down that your numbers are guesses. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pols203-7',
    title: 'Trade numbers: tariffs and the balance',
    minutes: 13,
    goals: [
      'Find a comparative advantage from opportunity costs',
      'Work out a tariff’s effect on a price and its revenue',
      'Read a trade balance without jumping to conclusions',
    ],
    steps: [
      {
        say: 'Trade is where politics meets the price tag. Today you practice the numbers, so you can check a claim yourself before you repeat it.',
        board: {
          title: 'Lesson 7: Trade numbers',
          lines: [
            'Opportunity cost: who should make what',
            'Tariffs: what they do to a price',
            'The trade balance, and what it does not say',
          ],
        },
      },
      {
        say: 'Fresh numbers. In one worker-day, country P can make 8 tractors or 4 tons of grain. Country Q can make 2 tractors or 2 tons of grain.',
        board: {
          title: 'Two countries, two goods',
          lines: [
            'P, one worker-day: 8 tractors or 4 tons of grain',
            'Q, one worker-day: 2 tractors or 2 tons of grain',
            'P is better at both: absolute advantage',
            'But trade turns on what each gives up',
          ],
        },
      },
      { say: 'P is better at both goods. That is absolute advantage. But trade turns on opportunity cost, what you give up. Compare the cost of a ton of grain.' },
      { say: 'In P, a ton of grain costs 2 tractors (8 ÷ 4). In Q, a ton costs 1 tractor (2 ÷ 2). Q gives up less, so Q has the comparative advantage in grain.' },
      { say: 'So Q grows grain, P builds tractors, and they trade. A common slip is to compare the bigger numbers. Always divide: what you give up per unit gained.' },
      {
        solve: {
          title: 'What a tractor costs P',
          prompt: 'Use the same numbers: in one worker-day P makes 8 tractors or 4 tons of grain. What does one tractor cost P, in tons of grain?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'tons of grain',
          accept: ['1/2'],
          hints: [
            'Divide what P gives up by what P gains: grain over tractors.',
            '4 tons divided by 8 tractors.',
          ],
          solution: 'If P makes tractors for a day, it gives up 4 tons of grain to make 8 tractors. One tractor costs 4 ÷ 8 = 0.5 tons of grain. Check: in Q a tractor costs 2 ÷ 2 = 1 ton, so P has the comparative advantage in tractors.',
          after: 'Half a ton for P, a whole ton for Q. P is the tractor country.',
        },
      },
      {
        say: 'Now tariffs. A tariff is a tax on an import, charged as a percent of its value at the border. Here is the arithmetic.',
        board: {
          title: 'Tariff arithmetic',
          lines: [
            'Shirt value at the border: $20',
            'Tariff: 25%. Duty: 0.25 × 20 = $5',
            'Cost at the border: 20 + 5 = $25',
            'Duty on many items = rate × value × number',
          ],
        },
      },
      { say: 'The store price may rise by more. Local makers can raise prices too, since foreign shirts cost more. Who pays depends on buyers and sellers.' },
      { say: 'Economists find importers and buyers often carry much of a tariff’s cost, though how much varies. The foreign seller may cut its price a little.' },
      {
        solve: {
          title: 'Duty on a shipment',
          prompt: 'A country puts a 20% tariff on 5,000 jackets, each valued at $50 at the border. How much does it collect in duty?',
          answer: 50000,
          unit: 'dollars',
          accept: ['$50,000'],
          hints: [
            'First the duty on one jacket: the rate times its value.',
            '0.20 × 50 = $10 a jacket. Then multiply by 5,000.',
          ],
          solution: 'Duty on one jacket is 0.20 × $50 = $10. For 5,000 jackets that is 5,000 × $10 = $50,000. The importer pays it to the government before the jackets are released.',
          after: 'Fifty thousand dollars. Governments do collect real revenue this way.',
        },
      },
      { say: 'Trade makes winners and losers. Cheaper goods help buyers, but workers in an industry facing imports may lose jobs. Politics lives in that split.' },
      { say: 'Governments use tariffs to raise money, protect an industry, punish another country or bargain. The reason matters: each has its own test of success.' },
      {
        say: 'Now the trade balance. Read it carefully, because politicians often bend it.',
        board: {
          title: 'The trade balance',
          lines: [
            'Balance = exports − imports',
            'Exports 300, imports 350: balance −50, a deficit',
            'A deficit is not the same as debt',
            'Ask what is imported: fuel to burn, or machines to build?',
          ],
        },
      },
      { say: 'A deficit means a country buys more than it sells. It is not automatically a loss. Buying machines to grow differs from borrowing to consume.' },
      {
        lab: {
          title: 'Read a trade table',
          at: 0,
          intro: 'Come to the demonstration table. A table of one country’s trade is laid out. Read it before you judge it.',
          steps: [
            {
              do: 'Read the first table',
              see: 'Country Z sold 90 billion dollars of goods and bought 120 billion in a year. The tariff on its imports averages 5%.',
            },
            {
              do: 'Work out the balance',
              ask: 'What is Z’s goods trade balance?',
              replies: ['+30 billion', '−30 billion', '−210 billion'],
              right: 1,
              why: 'Exports minus imports is 90 − 120 = −30, a deficit of 30 billion dollars.',
            },
            {
              do: 'Read the second table',
              see: 'A minister says the deficit proves other countries cheat. The table shows Z imports mostly machines that its factories use to make exports.',
            },
            {
              do: 'Judge the minister',
              ask: 'What is the careful response to the minister?',
              replies: ['Agree: any deficit proves cheating', 'Ask why the deficit exists and what is imported before drawing a conclusion', 'Ignore the numbers'],
              right: 1,
              why: 'A deficit can come from many causes. Machines that make exports point to investment, not cheating. Check the causes before the claim.',
            },
            {
              do: 'Test a tariff',
              ask: 'Z puts a 10% tariff on 400 million dollars of machines. What is the duty?',
              replies: ['4 million dollars', '40 million dollars', '400 million dollars'],
              right: 1,
              why: 'Ten percent of 400 million is 40 million. That cost lands on the factories that buy the machines, which can hurt its exports.',
            },
          ],
          record: 'In your own words: what would you check before agreeing with a claim that a trade deficit is bad?',
          after: 'Good. Read the cause behind the number, not only the number.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'A 30% tariff applies to a good valued at $10 at the border. What does it cost at the border?',
          replies: ['$13', '$3', '$10.30', '$30'],
          right: 0,
          why: 'Duty is 0.30 × 10 = $3. The cost at the border is 10 + 3 = $13. A tariff adds a percent of the value, not a flat 30 cents.',
        },
      },
      {
        check: {
          ask: 'Country M has a trade deficit. Which statement is safest?',
          replies: ['M is losing money on every trade', 'M owes other countries the full deficit in cash today', 'The deficit means M is cheating', 'The deficit alone does not say whether M is better or worse off'],
          right: 3,
          why: 'A deficit can come from growth, from investment or from borrowing to consume. You need the cause to judge it.',
        },
      },
      {
        note: {
          prompt: 'Write the steps for finding who has a comparative advantage in a good.',
          example: 'Divide what each country gives up by what it gains. The one that gives up less has the comparative advantage.',
        },
      },
    ],
    recap: [
      'Comparative advantage comes from opportunity cost: what a country gives up per unit. Divide, then compare.',
      'A tariff adds a percent of the border value to the cost. Duty is rate times value times the number of units.',
      'Who pays a tariff depends on buyers and sellers. Importers and buyers often carry much of it.',
      'A trade balance is exports minus imports. A deficit alone does not tell you whether a country is better or worse off.',
    ],
    words: [
      { term: 'absolute advantage', means: 'being able to make more of a good than another country with the same inputs' },
      { term: 'opportunity cost', means: 'what you give up in order to get something else' },
      { term: 'duty', means: 'the tax paid on an imported good' },
      { term: 'trade balance', means: 'exports minus imports over a period' },
      { term: 'deficit', means: 'when imports are larger than exports' },
    ],
    homework: {
      deed: 'Check one trade claim against the numbers',
      how: '1. Find a news claim about a tariff or a trade deficit. 2. Find the actual numbers on a data site such as the World Bank or the U.S. Census Bureau. 3. Work out the balance or the duty yourself, showing the arithmetic. 4. Write three sentences: what the claim said, what the numbers say and what you still would want to know. Save it as a page. About thirty minutes.',
      link: 'https://data.worldbank.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pols203-8',
    title: 'Free riders and people on the move',
    minutes: 13,
    goals: [
      'Read a free-rider problem from a payoff table',
      'Name the ways states escape a collective action problem',
      'Sort a case into refugee, asylum seeker, displaced person or migrant',
    ],
    steps: [
      {
        say: 'Two skills today. First, reading a free-rider problem from a payoff table. Second, sorting people on the move into the right category.',
        board: {
          title: 'Lesson 8: Free riders and people on the move',
          lines: [
            'Payoff tables and the free rider',
            'How states get out of the trap',
            'Refugee, asylum seeker, displaced, migrant',
          ],
        },
      },
      {
        say: 'Two countries each choose to cut emissions or not. Cutting costs the cutter 4. Each cut gives every country a benefit of 3. Copy the setup.',
        board: {
          title: 'The payoff table',
          lines: [
            'Both cut: each pays 4 and gets 3 + 3, so nets 2',
            'Neither cuts: 0 each',
            'Only A cuts: A pays 4, gets 3, nets −1',
            'B, doing nothing, gets 3 and nets +3',
          ],
        },
      },
      { say: 'See why B is a free rider. B enjoys the benefit of A’s cut and pays nothing. Meanwhile A, who paid, ends up worse off than if neither had cut.' },
      {
        solve: {
          title: 'The other free rider',
          prompt: 'Same table: cutting costs the cutter 4, and each cut gives every country a benefit of 3. Now B cuts and A does not. What does A net?',
          answer: 3,
          unit: 'points',
          hints: [
            'A pays nothing. Count only what A receives from B’s cut.',
            'A gets the benefit of one cut, which is 3, and pays 0.',
          ],
          solution: 'A did not cut, so A pays 0. B’s cut gives every country a benefit of 3, so A receives 3. A nets 3 − 0 = +3, while B nets 3 − 4 = −1.',
          after: 'Plus three for the free rider. The table is symmetric.',
        },
      },
      { say: 'Whatever B does, A nets more by not cutting: 3 beats 2, and 0 beats −1. A dominant strategy. Both reason so and end at 0, though 2 each was possible.' },
      { say: 'That shape is every collective action problem: fish quotas, climate, a shared river. All gain from cooperating, yet each is tempted to let others pay.' },
      {
        say: 'How do states escape? Four main tools, and real agreements usually combine several.',
        board: {
          title: 'Ways out of the trap',
          lines: [
            'Repetition: they meet again, so cheating is punished later',
            'Small groups: a cheater is easy to see',
            'Monitoring and penalties for breaking the rules',
            'Linkage: tie the issue to something each side values',
          ],
        },
      },
      { say: 'A real success: the 1987 Montreal Protocol on ozone-harming chemicals. It had monitoring, trade limits on non-members and help for poorer countries.' },
      { say: 'Now people on the move. The law asks: are they outside their own country, why did they leave, and what has the receiving state decided?' },
      {
        say: 'The 1951 Refugee Convention is the starting point. Learn the four terms and what separates them.',
        board: {
          title: 'Four terms',
          lines: [
            'Refugee: outside home country, well-founded fear of persecution',
            'Asylum seeker: has asked for protection, awaits a decision',
            'Internally displaced: forced to flee but still in own country',
            'Migrant: moved by choice, mostly for work or family',
          ],
        },
      },
      { say: 'The persecution must be for race, religion, nationality, social group or political opinion. People fleeing war alone may fall under other rules.' },
      { say: 'One rule matters most: non-refoulement. A state may not send a person back to where they face persecution. It is a core of refugee law.' },
      {
        say: 'Mistakes to avoid when you sort cases. You will see all four in the news.',
        board: {
          title: 'Common slips',
          lines: [
            'Calling every person on the move a refugee',
            'Treating “asylum seeker” as an insult',
            'Forgetting that displaced people may not have left home country',
            'Judging by nationality alone, not by the person’s situation',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting cases at the ballot table',
          at: 2,
          intro: 'Come to the ballot table. Four case files are in the locked box. Sort each person correctly.',
          steps: [
            {
              do: 'Open the first file',
              ask: 'Tomas left a town with few jobs and moved abroad for better pay. No one threatens him. What is he?',
              replies: ['A migrant', 'A refugee', 'An asylum seeker'],
              right: 0,
              why: 'He moved by choice for work and faces no persecution. That is a migrant. Refugee law does not cover him.',
            },
            {
              do: 'Open the second file',
              ask: 'Salma fled threats over her political views, crossed a border and filed a claim that is still pending. What is she?',
              replies: ['A refugee already recognized', 'A migrant by choice', 'An asylum seeker'],
              right: 2,
              why: 'She has asked for protection and awaits a decision. Once her claim is approved she would be recognized as a refugee.',
            },
            {
              do: 'Open the third file',
              ask: 'Nikhil’s family fled fighting but live in a camp inside their own country. What are they?',
              replies: ['Refugees', 'Internally displaced persons', 'Asylum seekers'],
              right: 1,
              why: 'They have not crossed an international border. People forced to flee within their own country are internally displaced.',
            },
            {
              do: 'Open the fourth file',
              ask: 'Rana’s claim was approved, but the state sends her home to face the threat. Which principle is broken?',
              replies: ['Comparative advantage', 'Non-refoulement', 'The balance of power'],
              right: 1,
              why: 'A state may not return a person to a place where they face persecution. That is non-refoulement.',
            },
          ],
          record: 'In your own words: which two terms did you find easiest to mix up, and what separates them?',
          after: 'Good. Sorting correctly decides what rights a person has and which agency helps them.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Ten countries fish one shared stock. Which approach best stops each from overfishing?',
          replies: ['Ask each to promise to be good', 'Trust that fish will recover on their own', 'A quota with monitoring and a penalty for breaking it', 'Let the strongest country decide alone'],
          right: 2,
          why: 'A promise alone leaves each country tempted to free ride. Monitoring and penalties change the payoffs so that cheating costs more than it gains.',
        },
      },
      {
        check: {
          ask: 'Which fact alone makes someone internally displaced rather than a refugee?',
          replies: ['They have not crossed an international border', 'They are poor', 'They are in a camp', 'They have no passport'],
          right: 0,
          why: 'A refugee is outside the home country. Someone forced to flee but still inside it is internally displaced, whatever the cause or the camp.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does each country have a reason not to cut emissions even when all would gain from cutting?',
          look: ['free', 'rider', 'cost', 'others', 'benefit'],
          model: 'Cutting costs the cutter, but the benefit goes to everyone. So each country does better by letting the others pay and enjoying the result. If all reason that way, nobody cuts and all lose.',
        },
      },
    ],
    recap: [
      'In a free-rider payoff table, not contributing is the dominant strategy, so each side ends worse off than if all cooperated.',
      'States escape the trap by repetition, small groups, monitoring with penalties and linkage. The Montreal Protocol combined several.',
      'A refugee is outside the home country with a well-founded fear of persecution. An asylum seeker awaits a decision.',
      'Internally displaced people are still inside their country. Non-refoulement bars sending a person back to persecution.',
    ],
    words: [
      { term: 'dominant strategy', means: 'a choice that is best for you whatever the other side does' },
      { term: 'free rider', means: 'someone who enjoys a shared benefit without paying for it' },
      { term: 'linkage', means: 'tying one issue to another so a deal is worth more to each side' },
      { term: 'non-refoulement', means: 'the rule against sending a person back to persecution' },
      { term: 'asylum seeker', means: 'a person who has asked a state for protection and awaits a decision' },
      { term: 'internally displaced person', means: 'someone forced to flee home but still inside their own country' },
    ],
    homework: {
      deed: 'Sort the people in one news story',
      how: '1. Find a news report about people fleeing or moving between countries. 2. Write down each group mentioned and what the story says about why they left and where they are now. 3. Label each group as refugee, asylum seeker, internally displaced or migrant, or write “unclear” and say what you would need to know. 4. Write two sentences on whether the headline used the words correctly. About twenty minutes.',
      link: 'https://www.unhcr.org/refugee-statistics/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pols203-9',
    title: 'The analyst’s one-page brief',
    minutes: 13,
    goals: [
      'Sort what you read into fact, claim and assessment',
      'Write a bottom-line-first brief with a confidence level',
      'Send it to a manager the way a professional would',
    ],
    steps: [
      {
        say: 'Unit three is the job. You are a junior analyst. At nine your manager writes: “Port strike in Karvia. What does it mean for us? Brief by three.”',
        board: {
          title: 'Lesson 9: The one-page brief',
          lines: [
            'The request: what does it mean for us, by 3 p.m.?',
            'Your tools: news, official statements, data, your lenses',
            'Your product: one page, bottom line first',
          ],
        },
      },
      { say: 'Real analysts work this way. Embassies, banks, shipping firms and policy offices all employ people who turn messy news into one clear page.' },
      { say: 'First, ask your manager one question: what decision will this brief serve? A brief with no decision behind it is a history essay.' },
      {
        say: 'Here is the shape of the page. Readers are busy, so the answer comes first and the support follows.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Bottom line first (BLUF): the answer in two sentences',
            'Key facts: what is known, with sources',
            'Assessment: what it likely means, and why',
            'What to watch: signs that would change the answer',
            'Confidence: high, medium or low',
          ],
        },
      },
      { say: 'BLUF means bottom line up front. It is a habit from military and government writing. A busy reader may read only your first two sentences.' },
      { say: 'Next, sort what you read. A fact can be checked. A claim is what someone says. An assessment is your judgment. Never present a claim as a fact.' },
      {
        say: 'Reliability has parts. Ask how close the source is to events, whether it has a record of being right, and whether it has a reason to spin.',
        board: {
          title: 'Weighing a source',
          lines: [
            'Close to events? A witness beats a rumor',
            'A record of accuracy? Has it been right before?',
            'A motive to spin? An interested party is still useful',
            'Independent? Two sources that agree beat one',
          ],
        },
      },
      { say: 'Use probability words on purpose. U.S. intelligence analysts have written standards: separate facts from judgments, and state confidence.' },
      {
        say: 'Keep a fixed ladder of words, and always give a reason. A forecast without a reason is just a guess.',
        board: {
          title: 'Words of likelihood',
          lines: [
            'Almost certain',
            'Likely',
            'Roughly even chance',
            'Unlikely',
            'Very unlikely',
          ],
        },
      },
      { say: 'Then send it like a professional: a short email, the brief pasted below, a subject line with the answer, and an offer to update.' },
      { say: 'Last, ethics. Do not hide what cuts against your view. If the evidence is thin, say so. Your manager decides well only if you were honest.' },
      { say: 'And never slide from what you know into what you hope. If the answer is “we do not know yet,” write it, then say what would tell you.' },
      {
        lab: {
          title: 'Triage four sources',
          at: 0,
          intro: 'Come to the demonstration table. Four items on Karvia’s coup attempt are laid out. Weigh each one before it goes in your brief.',
          steps: [
            {
              do: 'Read the anonymous post',
              ask: 'An anonymous post says the president has fled. How should you treat it?',
              replies: ['As a fact, because it is vivid', 'As a claim to check against an independent source', 'Ignore it forever'],
              right: 1,
              why: 'An anonymous post cannot be checked or held to account. It is a lead. Look for a second, independent source before it enters your brief.',
            },
            {
              do: 'Read the army’s statement',
              ask: 'The army says order is restored. What is that?',
              replies: ['A claim by an interested party, useful but not neutral', 'A neutral fact', 'A lie'],
              right: 0,
              why: 'The army has a motive to say so. The statement tells you what it wants believed, but it is not proof, and it is not necessarily false.',
            },
            {
              do: 'Read the wire reports',
              ask: 'Two respected wire services, each with staff on the spot, report soldiers at the radio station. What does that do?',
              replies: ['Nothing; it is just a claim', 'It raises confidence: independent reporters agree on a checkable fact', 'It proves the coup will succeed'],
              right: 1,
              why: 'Independent sources agreeing on a checkable fact is strong evidence for that fact. It says nothing yet about how the coup will end.',
            },
            {
              do: 'Write the judgment',
              ask: 'You have soldiers at the radio station, the army’s statement and no sign of the president. Which wording is best?',
              replies: ['“The coup has surely succeeded.”', '“Nobody can know anything.”', '“The coup is likely holding in the capital; we have not confirmed where the president is.”'],
              right: 2,
              why: 'It states a judgment with a likelihood word, names the limits of the evidence and says what is unconfirmed.',
            },
          ],
          record: 'In your own words: what makes one source more reliable than another?',
          after: 'Good. Weighing sources before you write is most of the job.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Which opening is the best bottom line for a busy manager?',
          replies: ['Karvia has a long history of unrest.', 'Likely a short delay: our shipments may slip about a week, so tell customers by Friday.', 'Many experts disagree about the strike.', 'Here is everything I found.'],
          right: 1,
          why: 'It gives the answer, a likelihood word and the action. The others make the reader dig for the point.',
        },
      },
      {
        check: {
          ask: 'A draft says “Sources say the army has taken the capital.” What is the best improvement?',
          replies: ['Say who: two wire reports and an army statement', 'Add the word “obviously”', 'Delete the sentence', 'Make it shorter'],
          right: 0,
          why: 'A reader should know whose claim it is and how many independent sources there are. “Sources say” hides both.',
        },
      },
      {
        code: {
          title: 'Write the bottom line of a brief',
          kind: 'write',
          prompt: 'Your manager asks whether a port strike in Karvia will delay your shipments. The union gave 72 hours’ notice and the government has opened talks. Write four to seven sentences: bottom line, why, what to do, what to watch, and your confidence.',
          starter: 'Bottom line:',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Uses a likelihood word', uses: '\\b(likely|unlikely|probably|almost certain|roughly even)\\b', flags: 'i' },
            { name: 'Gives a reason with because', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Says what to watch', uses: '\\b(watch|sign|signal)\\b', flags: 'i' },
            { name: 'States confidence', uses: '\\b(confidence|confident)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the answer and a likelihood word, not with background.',
            'Then give the reason, one action, one sign to watch, and a confidence sentence.',
          ],
          solution: 'Bottom line: the strike is likely to delay our shipments by a few days, so we should plan for it. The union gave 72 hours’ notice, so a stoppage is real, and talks have opened, so it is unlikely to last beyond a week. We should confirm trucking and warn two customers because their orders ship on Friday. Watch for talks collapsing or for the government ordering workers back, since either would change this. My confidence is medium: I have the notice and the talks, but not the union’s demands.',
          review: 'Look for the answer first, a likelihood word, a reason, an action, a sign to watch and an honest confidence level.',
          after: 'That is a real bottom line. A manager can act on it in thirty seconds.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should a brief keep facts, claims and assessments apart?',
          look: ['fact', 'claim', 'assessment', 'source', 'trust'],
          model: 'A fact can be checked, a claim is what someone says, and an assessment is my judgment. Mixing them hides how sure I am, and the reader cannot tell what to trust or what to double check.',
        },
      },
    ],
    recap: [
      'Ask first what decision the brief serves. Then put the bottom line in the first two sentences.',
      'Keep facts, claims and assessments apart. Never present a claim as a fact, and say whose claim it is.',
      'Weigh each source: close to events, a record of accuracy, a motive to spin, and whether it is independent.',
      'Use a fixed ladder of likelihood words, give a reason, say what to watch and state your confidence.',
    ],
    words: [
      { term: 'BLUF', means: 'bottom line up front: the answer comes in the first sentences' },
      { term: 'assessment', means: 'an analyst’s judgment drawn from the facts' },
      { term: 'claim', means: 'something a person or group says, not yet checked' },
      { term: 'source reliability', means: 'how far a source can be trusted, by closeness, record and motive' },
      { term: 'indicator', means: 'a visible sign that would change an assessment' },
      { term: 'confidence level', means: 'how sure the analyst is: high, medium or low' },
    ],
    homework: {
      deed: 'Write a one-page brief on a country in the news',
      how: '1. Pick one country with a story this week and invent a reader who must decide something. 2. Find three sources of different kinds. 3. List five items and label each fact, claim or assessment. 4. Write one page: bottom line first, key facts with sources, assessment, what to watch, confidence. 5. Keep it under 400 words. About forty minutes.',
      link: 'https://www.cfr.org/backgrounders',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pols203-10',
    title: 'A company meets a tariff',
    minutes: 13,
    goals: [
      'Work out a landed cost with and without a tariff',
      'Weigh the options a company has when a duty rises',
      'Report a number and a recommendation to a boss',
    ],
    steps: [
      {
        say: 'Next case. You work for Harbor Home, a small firm that imports ceramic mugs. The owner asks: “A new tariff was announced. What does it do to us?”',
        board: {
          title: 'Lesson 10: A company meets a tariff',
          lines: [
            'The company imports mugs and sells them at $9 each',
            'The change: duty rises from 10% to 25%',
            'Your job: the cost, the options, an email by tomorrow',
          ],
        },
      },
      { say: 'Global companies employ people like you in trade compliance, sourcing and supply chain. They turn a headline into a number the owner can act on.' },
      {
        say: 'Start with the paperwork. A commercial invoice says what was bought and for how much. A bill of lading is the carrier’s receipt. Customs reads both.',
        board: {
          title: 'The import paperwork',
          lines: [
            'Commercial invoice: what was bought, and for how much',
            'Bill of lading: the carrier’s receipt for the shipment',
            'Product code: decides which duty rate applies',
            'Customs broker: files the entry for the importer',
          ],
        },
      },
      { say: 'Every product has a Harmonized System code. Its first six digits are the same in most countries. Each country adds digits for its own schedule.' },
      { say: 'In the U.S. the schedule is the Harmonized Tariff Schedule, kept by the International Trade Commission and free to search online.' },
      {
        say: 'Now the owner’s real question: what does each mug cost by the time it reaches the warehouse? That is the landed cost.',
        board: {
          title: 'Landed cost per mug',
          lines: [
            'Landed cost = price + freight + duty (+ fees)',
            'Price at the factory: $4.00. Freight: $0.50',
            'Duty at 10% of the $4.00 goods value: $0.40',
            'Landed cost today: $4.00 + $0.50 + $0.40 = $4.90',
          ],
        },
      },
      { say: 'In the U.S., duty is generally charged on the goods’ value, not on international freight. A licensed customs broker can confirm the rule.' },
      {
        solve: {
          title: 'Landed cost at 25%',
          prompt: 'A mug costs $4.00 at the factory and $0.50 in freight. Duty is now 25% of the $4.00 goods value. What is the landed cost per mug?',
          answer: 5.5,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$5.50', '5.50'],
          hints: [
            'First the duty: 25% of the goods value, which is $4.00.',
            'Duty is $1.00. Add price, freight and duty.',
          ],
          solution: 'Duty is 0.25 × $4.00 = $1.00. Landed cost is $4.00 + $0.50 + $1.00 = $5.50, up from $4.90 at 10%.',
          after: 'Five fifty a mug, up sixty cents.',
        },
      },
      { say: 'Selling at $9, profit per mug was $9 − $4.90 = $4.10 before other costs. At $5.50 it is $3.50. The owner wants to know what that does over a year.' },
      {
        solve: {
          title: 'The extra bill for the year',
          prompt: 'Harbor Home imports 10,000 mugs a year. Duty per mug rises from $0.40 to $1.00. How much more does the company pay in duty each year?',
          answer: 6000,
          unit: 'dollars',
          accept: ['$6,000'],
          hints: [
            'First the rise in duty per mug: $1.00 minus $0.40.',
            '$0.60 a mug, times 10,000 mugs.',
          ],
          solution: 'The rise is $1.00 − $0.40 = $0.60 a mug. Over 10,000 mugs that is 10,000 × $0.60 = $6,000 more duty a year.',
          after: 'Six thousand dollars. That is the number the owner will remember.',
        },
      },
      {
        say: 'Then the options. Each has a cost, and your job is to put a number or a risk on each one, not just list them.',
        board: {
          title: 'Options, and what each costs',
          lines: [
            'Absorb it: profit per mug falls',
            'Raise the price: some buyers walk away',
            'New supplier: samples, checks, a new risk',
            'Wait: the rule may change or add exemptions',
          ],
        },
      },
      { say: 'Check the rules before you act. Tariffs can have exclusions and start dates. Read the official notice, not only the headline, and ask your broker.' },
      { say: 'Sanctions differ from tariffs: they ban dealing with certain people, firms or countries. U.S. firms screen suppliers against free lists.' },
      { say: 'Ethics: describe and value goods honestly. If a supplier offers to label mugs as another product to cut duty, say no. That is customs fraud.' },
      {
        lab: {
          title: 'Switch suppliers?',
          at: 0,
          intro: 'Come to the demonstration table. Two supplier quotes are on the table. Work out whether switching pays.',
          steps: [
            {
              do: 'Read the quotes',
              see: 'Supplier A, now at 25% duty: $4.00 a mug. Supplier B, in a country with no new tariff: $4.60 a mug, $0.80 freight, plus a one-time $400 sample and audit fee.',
            },
            {
              do: 'Work out B’s landed cost',
              ask: 'B has no duty. What is B’s landed cost per mug?',
              replies: ['$5.40', '$5.90', '$4.60'],
              right: 0,
              why: 'Price plus freight: $4.60 + $0.80 = $5.40. A’s landed cost is $5.50, so B is $0.10 cheaper per mug.',
            },
            {
              do: 'Check the sample fee',
              ask: 'On 10,000 mugs, B saves $0.10 a mug. Does the saving cover the $400 fee in the first year?',
              replies: ['No: $400 is more than the saving', 'Yes: $1,000 saved against $400 spent', 'Cannot tell'],
              right: 1,
              why: '10,000 × $0.10 = $1,000, which is more than the $400 fee. On cost alone, switching pays within the first year.',
            },
            {
              do: 'List what is still unknown',
              ask: 'What should a careful analyst still check before recommending the switch?',
              replies: ['Nothing; cost decides', 'Only the supplier’s website', 'Quality, delivery time, and whether the new country has its own duties or rules'],
              right: 2,
              why: 'A cheaper landed cost means little if quality or delivery fails, or a new rule applies. Say what you checked and what you did not.',
            },
          ],
          record: 'In your own words: which cost surprised you most in the landed-cost list?',
          after: 'Good. Your email will say what the numbers show, and what they do not show yet.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Which is an honest, lawful way to cut a company’s duty bill?',
          replies: ['Describe the mugs as cheaper items', 'Move to a supplier in a country with a lower rate, or ask a broker about legal exemptions', 'State a lower price on the invoice', 'Mark the wrong country of origin'],
          right: 1,
          why: 'Lawful choices change what you buy, where or how, or use rules that exist. Misdescribing price, product or origin is customs fraud.',
        },
      },
      {
        check: {
          ask: 'What do the first six digits of a Harmonized System code do?',
          replies: ['Show the importer’s name', 'Show the duty rate in every country', 'Identify the product in the same way in most countries', 'Show the freight cost'],
          right: 2,
          why: 'The first six digits are shared across most countries. Each country adds its own digits and sets its own duty rate.',
        },
      },
      {
        code: {
          title: 'Email the owner',
          kind: 'write',
          prompt: 'Write five to eight sentences to the owner of Harbor Home: the new landed cost, what it does to profit, your recommendation, and what you do not know yet.',
          starter: 'Hi,',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Gives the $5.50 landed cost', uses: '5\\.50' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|suggest)\\b', flags: 'i' },
            { name: 'Gives a reason with because', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Says what is not yet known', uses: '\\b(do not know|don’t know|not yet|confirm|unsure)\\b', flags: 'i' },
          ],
          hints: [
            'Put the number first: the new landed cost and what it does to the $9 price.',
            'Then your recommendation with a because, and one thing you still need to confirm.',
          ],
          solution: 'Hi, the new 25% duty raises our landed cost per mug from $4.90 to $5.50. At our $9 price, profit per mug falls from $4.10 to $3.50 before other costs. Over 10,000 mugs that is $6,000 a year more in duty. I recommend we get a quote from a second supplier in a country without the new tariff, because on cost alone it may pay off in the first year. I do not know yet about quality or delivery times, so I would confirm both before we switch. I will also ask our broker whether any exemption applies.',
          review: 'Look for the number first, the effect on profit, a recommendation with a reason, and an honest list of what is unknown.',
          after: 'That is an email an owner can act on.',
        },
      },
      {
        note: {
          prompt: 'List the three costs in a landed cost and say what each one is.',
          example: 'Price at the factory, freight to the warehouse and the duty charged at the border.',
        },
      },
    ],
    recap: [
      'Landed cost is price plus freight plus duty (and fees). Work it out per unit, then for a year.',
      'In the U.S. the duty rate comes from the product’s code in the Harmonized Tariff Schedule. A customs broker helps file it.',
      'Options when a duty rises: absorb it, raise the price, change supplier or wait. Put a number or a risk on each.',
      'Describe and value goods honestly. Misdescribing them to cut duty is customs fraud.',
    ],
    words: [
      { term: 'landed cost', means: 'the full cost of a good delivered to the buyer’s warehouse' },
      { term: 'Harmonized System', means: 'the worldwide product code, six digits shared by most countries' },
      { term: 'commercial invoice', means: 'the seller’s bill listing what was sold and for how much' },
      { term: 'bill of lading', means: 'the carrier’s receipt and contract for a shipment' },
      { term: 'customs broker', means: 'a licensed professional who files import paperwork for others' },
      { term: 'sanctions', means: 'legal bans on dealing with certain people, firms or countries' },
    ],
    homework: {
      deed: 'Build a landed-cost sheet for one product',
      how: '1. Pick one small product that could be imported, like a mug or a scarf. 2. In a spreadsheet make columns: price, freight, duty rate, landed cost. 3. Look up the product’s duty rate in the U.S. tariff search. 4. Add a second row where the duty rate rises by 15 points. 5. Write two sentences on which row you would show an owner and why. Save the file. About thirty minutes.',
      link: 'https://hts.usitc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pols203-11',
    title: 'The aid worker’s case: needs and a report',
    minutes: 13,
    goals: [
      'State the four humanitarian principles and apply them to a choice',
      'Turn headcounts into water and toilet needs using Sphere minimums',
      'Write the short situation report donors expect',
    ],
    steps: [
      {
        say: 'Third case. A river has flooded the Marn district. You are a junior program officer, and your boss needs a first donor report tonight.',
        board: {
          title: 'Lesson 11: The aid worker’s case',
          lines: [
            'A flood in Marn district, three days ago',
            '1,200 people are sheltering in one school',
            'Your tasks: assess needs, set priorities, write the report',
          ],
        },
      },
      { say: 'Aid workers in the U.N., in charities and in government agencies are paid to turn chaos into priorities. Fast, honest numbers are their main tool.' },
      {
        say: 'Start with principles. Humanitarian work runs on four. They are why armed groups on every side may let an aid team through.',
        board: {
          title: 'The four humanitarian principles',
          lines: [
            'Humanity: ease suffering wherever it is found',
            'Impartiality: help by need alone',
            'Neutrality: take no side in a conflict',
            'Independence: not driven by any government’s aims',
          ],
        },
      },
      { say: 'Impartiality shows up in daily choices. The family most in need goes first, not the one that shares your language, religion or donor.' },
      { say: 'Before you act, ask the people affected what they need, in their own words. Aid that nobody asked for tends to go unused.' },
      { say: 'The first tool is a rapid needs assessment: how many people, who is most at risk, and what water, food, shelter and care exist now.' },
      { say: 'Collect answers in a spreadsheet or a survey app such as KoboToolbox, with a column for who gave each number and when. Numbers change by the hour.' },
      {
        say: 'Standards help you check yourself. The Sphere Handbook, written by aid agencies, sets minimums for emergencies. Here are two you will use today.',
        board: {
          title: 'Sphere rules of thumb',
          lines: [
            'Water: at least 15 liters per person per day',
            'Toilets: no more than 20 people for each one',
            'Count by group: women, children, older people, disabled',
          ],
        },
      },
      {
        solve: {
          title: 'Water for the school',
          prompt: 'The school shelters 1,200 people. At the Sphere minimum of 15 liters per person per day, how many liters of water are needed each day?',
          answer: 18000,
          unit: 'liters',
          accept: ['18,000'],
          hints: [
            'Multiply the number of people by the liters each one needs.',
            '1,200 × 15.',
          ],
          solution: '1,200 people × 15 liters = 18,000 liters a day. That is about three loads of a 6,000-liter water tanker each day.',
          after: 'Eighteen thousand liters a day, every day, until the water system works again.',
        },
      },
      {
        solve: {
          title: 'Toilets for the school',
          prompt: 'Sphere says no more than 20 people for each toilet. At least how many toilets does a camp of 1,200 people need?',
          answer: 60,
          unit: 'toilets',
          hints: [
            'Divide the number of people by the people each toilet may serve.',
            '1,200 ÷ 20.',
          ],
          solution: '1,200 ÷ 20 = 60 toilets at least. The school has two, so the gap is 58.',
          after: 'Sixty needed against two standing. That is a clear priority.',
        },
      },
      { say: 'Count people in groups: women, children, older people, people with disabilities. A total hides who is left out.' },
      { say: 'Protection comes with the work. Staff must never exploit or abuse people in need, and aid is never traded. Report concerns at once.' },
      { say: 'Do no harm: ask how your aid might hurt. Free food can undercut local farmers. Listen to affected people before and after.' },
      {
        say: 'Now the report. A situation report, called a sitrep, is short and follows the same order every time, so donors can find things fast.',
        board: {
          title: 'The sitrep',
          lines: [
            'What happened and when',
            'Who is affected, counted by group',
            'What has been done so far',
            'What is missing, against a standard',
            'What we need next, and who to contact',
          ],
        },
      },
      {
        lab: {
          title: 'Priorities in Marn',
          at: 0,
          intro: 'Come to the demonstration table. Day three of the flood. Read the assessment and decide, using the principles and the standards.',
          steps: [
            {
              do: 'Read the assessment',
              see: 'Day three: 1,200 sheltering at the school. 300 are children under five. One tap for water. Two toilets. A washed-out bridge has cut off 80 older people in the upper village.',
            },
            {
              do: 'Find a gap against the standard',
              ask: 'Which figure shows a clear gap against a Sphere minimum?',
              replies: ['Two toilets for 1,200 people', 'Three days since the flood', 'The school is large'],
              right: 0,
              why: 'The standard asks for about 60 toilets, so two is far short. Compare each need to a standard, not to a feeling.',
            },
            {
              do: 'Answer the donor’s request',
              ask: 'A donor offers more funds if aid goes only to people from its favored region. What do the principles say?',
              replies: ['Take it: money is money', 'Decline conditions that break impartiality, and look for other funds', 'Hide the condition in the report'],
              right: 1,
              why: 'Help goes by need alone. A condition that breaks impartiality costs the group the trust that gets it access. Say so openly.',
            },
            {
              do: 'Decide about the cut-off group',
              ask: 'The 80 older people cannot reach the school. What is the right step?',
              replies: ['Leave them: they are few', 'Wait for the bridge to repair itself', 'Plan to reach them, because they may be at high risk and need decides'],
              right: 2,
              why: 'Small groups cut off from help are often the most at risk. Impartiality means need decides, not numbers or convenience.',
            },
          ],
          record: 'In your own words: which principle would be hardest to keep under pressure, and why?',
          after: 'Good. Principles are easy to state and hard to keep. That is why they are written down.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Why count the shelter’s people by group instead of giving one total?',
          replies: ['Totals are always wrong', 'It looks more official', 'A total can hide who is missing out or most at risk', 'Donors require long lists'],
          right: 2,
          why: 'Children, older people, women and people with disabilities may have needs a total never shows. Counting by group lets you find them.',
        },
      },
      {
        check: {
          ask: 'Which line belongs in a sitrep?',
          replies: ['Water: 1 tap for 1,200 people against a need of about 18,000 liters a day', 'A long history of the river', 'Our group’s opinion of the government', 'A list of every worker’s name'],
          right: 0,
          why: 'A sitrep states facts, counts and gaps against a standard, and what is needed. History and opinion do not help a donor decide.',
        },
      },
      {
        code: {
          title: 'Write the sitrep’s first paragraph',
          kind: 'write',
          prompt: 'Write five to eight sentences of a sitrep for Marn: what happened, the numbers, the main gaps in water and toilets, and what you ask donors for.',
          starter: 'Situation:',
          tests: [
            { name: 'Between 60 and 180 words', words: [60, 180] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Gives the 1,200 count', uses: '1,?200' },
            { name: 'Mentions water', uses: '\\bwater\\b', flags: 'i' },
            { name: 'Mentions toilets or sanitation', uses: '\\b(toilet|toilets|latrine|latrines|sanitation)\\b', flags: 'i' },
            { name: 'Makes a request', uses: '\\b(we request|we need|we ask)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what happened, when and how many people are affected.',
            'Give each gap as a number against a standard, then finish with what you request.',
          ],
          solution: 'Three days ago the river flooded Marn district. About 1,200 people, including 300 children under five, are sheltering in one school. They share one water tap, against a need of about 18,000 liters a day. There are two toilets for 1,200 people, where the standard asks for at least 60. A washed-out bridge has cut off about 80 older people in the upper village. We need tankers, 58 more toilets and a way to reach the cut-off group. We request funds and a bridge survey this week.',
          review: 'Look for facts with numbers first, gaps against a standard, an attention to the most at risk, and a clear request.',
          after: 'That paragraph is what a donor wants: facts, gaps and a clear ask.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what do impartiality and neutrality mean for an aid worker?',
          look: ['need', 'sides', 'conflict', 'impartial', 'neutral'],
          model: 'Impartiality means help goes by need alone, whoever the person is. Neutrality means the aid group takes no side in the conflict, so everyone can trust it enough to let it work.',
        },
      },
    ],
    recap: [
      'The four humanitarian principles are humanity, impartiality, neutrality and independence. Impartiality means help by need alone.',
      'Check needs against Sphere minimums: at least 15 liters of water per person per day, and no more than 20 people per toilet.',
      'Count people by group, protect them from abuse, and ask how your aid might do harm.',
      'A sitrep gives facts, counts, gaps against standards, and a clear request, in the same order each time.',
    ],
    words: [
      { term: 'humanitarian principles', means: 'humanity, impartiality, neutrality and independence' },
      { term: 'impartiality', means: 'giving help according to need alone' },
      { term: 'needs assessment', means: 'a quick survey of who needs what after a disaster' },
      { term: 'Sphere Handbook', means: 'a set of minimum standards for emergency aid, written by aid agencies' },
      { term: 'sitrep', means: 'a short situation report on a crisis for donors or managers' },
    ],
    homework: {
      deed: 'Draft a one-page sitrep for a real disaster',
      how: '1. Pick one recent disaster listed on ReliefWeb. 2. Find five numbers: people affected, people displaced, and at least one need. 3. Write a one-page sitrep with the headings from the board. 4. Write the source and date next to every number. 5. Add one sentence that names a group at high risk. About forty minutes.',
      link: 'https://reliefweb.int',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pols203-12',
    title: 'The diplomat’s desk: negotiating and readouts',
    minutes: 13,
    goals: [
      'Tell a position from an interest and plan a negotiation',
      'Find the range of deals both sides could accept',
      'Write a readout of a meeting that the capital can act on',
    ],
    steps: [
      {
        say: 'Fourth case. Varn and Teska agree to talks on fishing rights near Isle Orrin. You are the junior diplomat who prepares your delegation’s papers.',
        board: {
          title: 'Lesson 12: The diplomat’s desk',
          lines: [
            'The talks: fishing rights near Isle Orrin',
            'Your job: prepare the papers before, write up after',
            'Your tools: interests, a walk-away plan, a draft text',
          ],
        },
      },
      { say: 'Diplomats are a country’s professional negotiators and reporters. The same skills serve foreign ministries, the U.N. and company offices.' },
      {
        say: 'First, positions and interests. A position is what a side demands. An interest is why it wants it. Deals are built on interests.',
        board: {
          title: 'Position versus interest',
          lines: [
            'Position: “We keep the whole fishing zone.”',
            'Interest: jobs in the fishing towns, food, pride at home',
            'One interest can be met in several ways',
            'Ask “why” before you ask “how much”',
          ],
        },
      },
      { say: 'Fisher and Ury made this standard in Getting to Yes. Two sides rarely value everything alike, and that is where trades come from.' },
      { say: 'Next, your walk-away. If talks fail, what do you do? Your best alternative to a negotiated agreement is your BATNA.' },
      {
        say: 'Tie it to lesson six. The deals both sides prefer to no deal are the bargaining range. Find the range, then aim for your favored end of it.',
        board: {
          title: 'Know your walk-away',
          lines: [
            'BATNA: your best alternative to an agreement',
            'A strong BATNA lets you say no',
            'Bargaining range: deals both sides prefer to none',
            'Aim for your favored end, but stay inside it',
          ],
        },
      },
      {
        solve: {
          title: 'The width of the range',
          prompt: 'Varn needs at least 40,000 tonnes of catch a year, or it walks away. Teska can give up at most 70,000 tonnes. How wide is the range of catch quotas both could accept, in tonnes?',
          answer: 30000,
          unit: 'tonnes',
          accept: ['30,000'],
          hints: [
            'The range runs from Varn’s minimum to Teska’s maximum.',
            '70,000 minus 40,000.',
          ],
          solution: 'Any quota from 40,000 to 70,000 tonnes works for both. The width is 70,000 − 40,000 = 30,000 tonnes. Each side will push toward its own end of that range.',
          after: 'Thirty thousand tonnes of room. The talks decide where in it they land.',
        },
      },
      { say: 'Prepare a goal, a limit and a list of things you could trade. Rank them. Something cheap for you and valuable to them is the best currency.' },
      { say: 'Prepare questions, not just speeches. Good negotiators ask more than they tell, and they write down what the other side says it needs.' },
      {
        say: 'Your delegation needs a few papers. Each has one job, and each is short enough that people will read it in the car.',
        board: {
          title: 'The delegation’s papers',
          lines: [
            'Briefing memo: facts, history, their likely demands',
            'Talking points: three messages in plain words',
            'Red lines and fallbacks: kept private',
            'A draft text with [brackets] around open points',
          ],
        },
      },
      { say: 'Agreements are drafted with brackets around words not yet agreed. Everyone sees what is settled and what is open.' },
      { say: 'Protocol matters too. Formal messages between governments are diplomatic notes, in the third person. A 1961 treaty protects embassies and diplomats.' },
      { say: 'After each meeting you write a readout: who met, what was agreed, what is open, what comes next. The capital acts on it, so keep it accurate.' },
      { say: 'Ethics: never invent concessions or put words in the other side’s mouth. Trust is the real asset. A diplomat who lies once is hard to believe again.' },
      {
        lab: {
          title: 'Position or interest?',
          at: 1,
          intro: 'Come to the lectern. Odalys is playing Varn’s negotiator. Listen to what she says and tell positions from interests.',
          steps: [
            {
              do: 'Hear her opening',
              see: 'Odalys says: “We keep the whole zone. That is final.” A moment later she adds that the three fishing towns have lost half their jobs in five years.',
            },
            {
              do: 'Name the position',
              ask: 'Which sentence states Varn’s position?',
              replies: ['“We keep the whole zone.”', 'The towns lost half their jobs', 'Neither is a position'],
              right: 0,
              why: 'A position is the demand itself. The lost jobs explain why Varn wants it, which makes them an interest.',
            },
            {
              do: 'Name the interest',
              ask: 'Which is the interest behind it?',
              replies: ['Ten years of annual talks', 'Keeping the whole zone', 'Jobs for the fishing towns'],
              right: 2,
              why: 'Jobs are what Varn cares about. The zone is only one way to protect them, so other ways may satisfy the same need.',
            },
            {
              do: 'Offer a trade',
              ask: 'Which offer meets Varn’s interest without giving up the whole zone?',
              replies: ['Teska takes the whole zone', 'A joint fishing fund and a quota that protects the towns’ jobs', 'Walk away'],
              right: 1,
              why: 'It protects the jobs, which is Varn’s real need, and leaves Teska access. That is the kind of trade that interests make possible.',
            },
            {
              do: 'Test the walk-away',
              ask: 'Teska can buy fish abroad for a little more. Does that strengthen its hand?',
              replies: ['Yes: it can say no more easily', 'No: it changes nothing', 'Only if it hides the fact'],
              right: 0,
              why: 'A good alternative to agreement is power. The weaker the alternative, the harder it is to say no.',
            },
          ],
          record: 'In your own words: think of a real disagreement. What was the position, and what was the interest?',
          after: 'Good. Ask “why” first. The answer is where the deal usually hides.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'In a draft treaty, a phrase is in [brackets]. What does that mean?',
          replies: ['It is the most important phrase', 'It is a secret clause', 'It was agreed unanimously', 'It is an open point, not yet agreed'],
          right: 3,
          why: 'Brackets mark text still being negotiated. Everyone can see at a glance what is settled and what is open.',
        },
      },
      {
        check: {
          ask: 'What should a readout of a meeting do?',
          replies: ['Make the meeting sound better than it was', 'Give only the other side’s mistakes', 'Say accurately what was said, agreed and left open, and what comes next', 'Avoid anything that was not agreed'],
          right: 2,
          why: 'The capital makes decisions from your report. It must be accurate and complete, including what was not agreed.',
        },
      },
      {
        code: {
          title: 'Write a readout',
          kind: 'write',
          prompt: 'Varn and Teska met for the first round. Write five to eight sentences: who met, what was agreed, what is still open, and what happens next.',
          starter: 'Readout:',
          tests: [
            { name: 'Between 60 and 170 words', words: [60, 170] },
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Names both sides', uses: '\\bVarn\\b[\\s\\S]*\\bTeska\\b|\\bTeska\\b[\\s\\S]*\\bVarn\\b' },
            { name: 'Says what was agreed', uses: '\\bagree[ds]?\\b', flags: 'i' },
            { name: 'Says what is still open', uses: '\\b(not yet|open|unresolved|still)\\b', flags: 'i' },
            { name: 'Says what comes next', uses: '\\b(next|will meet|follow up|follow-up)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who met and when, in one sentence.',
            'Then list what was agreed, what is still open, and the next step with a date.',
          ],
          solution: 'Delegations from Varn and Teska met for two hours on Tuesday. Both agreed to exchange catch data for the last three years. They also agreed that talks will cover quotas and not the status of Isle Orrin. The size of the quota is still open, with Varn asking for 60,000 tonnes and Teska offering 45,000. Teska raised a joint fund for the fishing towns, and Varn said it would study the idea. The next round will be held in two weeks, and each side will bring its own figures. We recommend a first draft with brackets around the quota.',
          review: 'Look for who met, what was agreed, what is open, and a next step, kept honest and short.',
          after: 'That is a readout the capital can act on.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what is the difference between a position and an interest? Give an example.',
          look: ['position', 'interest', 'demand', 'why', 'need'],
          model: 'A position is what someone demands, such as keeping the whole fishing zone. An interest is why they want it, such as jobs for their fishing towns. The same interest can often be met in other ways, which is where deals come from.',
        },
      },
    ],
    recap: [
      'A position is what a side demands. An interest is why it wants it. Ask “why” first, because interests allow trades.',
      'Know your BATNA, the best alternative to agreement. The range of deals both sides prefer to no deal is where you aim.',
      'Prepare a briefing memo, talking points, private limits and a draft text with brackets around open points.',
      'After a meeting write an accurate readout: who met, what was agreed, what is open, what comes next.',
    ],
    words: [
      { term: 'position', means: 'what a side says it demands in a negotiation' },
      { term: 'interest', means: 'the need or concern behind a position' },
      { term: 'BATNA', means: 'your best alternative to a negotiated agreement' },
      { term: 'readout', means: 'a short report of a meeting: what was said, agreed and open' },
      { term: 'diplomatic note', means: 'a formal written message between governments, in the third person' },
    ],
    homework: {
      deed: 'Prepare a negotiation sheet for a real disagreement',
      how: '1. Pick a real, low-stakes disagreement of your own, such as sharing chores, a schedule or a bill. 2. Write your position and your interest, and your best guess of theirs. 3. Write your BATNA and three things you could trade. 4. Write the first question you will ask. 5. If you hold the talk, write a three-sentence readout afterward. Save the page. About thirty minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pols203-13',
    title: 'Project: plan your issue brief',
    minutes: 13,
    goals: [
      'Narrow a topic into a question two pages can answer',
      'Name a reader and plan about five sources of four kinds',
      'Set the limits and the schedule of the project',
    ],
    steps: [
      {
        say: 'Unit four is your own project: a two-page issue brief on one real international issue. It is yours to keep. Today you plan it.',
        board: {
          title: 'Lesson 13: Plan your issue brief',
          lines: [
            '13 Plan it: question, reader, sources',
            '14 Do it: sources, timeline, lenses, a draft',
            '15 Check it: facts, the other side, a reader',
            '16 Finish it: two pages, two minutes, a résumé line',
          ],
        },
      },
      { say: 'You have made a one-page brief, a landed-cost sheet, a sitrep and a negotiation sheet. The project uses all those skills on a subject you pick.' },
      {
        say: 'Step one is the question. A topic like “trade” is too wide. A question like “Why have two neighbors not settled their sea border?” fits in two pages.',
        board: {
          title: 'Narrowing a topic',
          lines: [
            'Topic: too wide to answer',
            'Issue: two parties and a dispute',
            'Question: starts with why, how or what next',
            'Test: can two pages and five sources answer it?',
          ],
        },
      },
      { say: 'Pick something you can care about for a month, with plenty written about it: a trade dispute, a border claim, an aid crisis, a treaty or sanctions.' },
      { say: 'Step two is the reader. Name one real person: a friend, a relative, a teacher, an imagined manager. A brief for everyone is useful to no one.' },
      { say: 'Say what decision your reader faces. For a friend planning a trip, whether to go. For a manager, whether to ship. The decision shapes the brief.' },
      {
        say: 'Step three is a source plan. You want about five sources of four kinds, so no single viewpoint carries the whole brief.',
        board: {
          title: 'Source plan',
          lines: [
            'News: two outlets that differ in outlook',
            'Official: a treaty, a statement, a U.N. document',
            'Data: World Bank, U.N. Comtrade, UNHCR',
            'Analysis: a think tank or a university researcher',
          ],
        },
      },
      { say: 'Official documents are primary sources: the treaty text, the speech itself. A news story about the treaty is secondary. Prefer primary.' },
      { say: 'Set a date window. International issues move. Write “as of” and a date on page one, and use the latest numbers you can find, with their years.' },
      {
        say: 'Step four is scope. What will you not cover? Cutting is part of planning. Write three things out of scope so you do not drift.',
        board: {
          title: 'Scope: what stays out',
          lines: [
            'Years before the ones your reader needs',
            'Third countries that are not central',
            'Side issues, however interesting',
            'Write them down so you can say no later',
          ],
        },
      },
      { say: 'Finally, time. Four sittings: this plan, research and a draft, checking, then the finish. Put them on your calendar, thirty to forty minutes each.' },
      { say: 'Start a source log in the first hour: for each source, the title, author, date, link and what you took from it. Rebuilding it later is painful.' },
      {
        lab: {
          title: 'Test the plan',
          at: 0,
          intro: 'Come to the demonstration table. Draft questions and sources are laid out. Pick what will hold up for two pages.',
          steps: [
            {
              do: 'Read the draft questions',
              see: 'Card A: “Talk about Africa.” Card B: “Why did two governments fail to agree on a shared river treaty, and what could break the deadlock?” Card C: “Is war bad?”',
            },
            {
              do: 'Pick the best question',
              ask: 'Which card is the best question for a two-page brief?',
              replies: ['Card A', 'Card B', 'Card C'],
              right: 1,
              why: 'It names two parties and a dispute, asks why and what next, and can be answered with five sources. A and C are far too wide.',
            },
            {
              do: 'Choose a reader',
              ask: 'Which reader will make your brief sharper?',
              replies: ['Everyone online', 'No one in particular', 'A named shipping manager deciding whether to reroute cargo'],
              right: 2,
              why: 'A named reader with a decision tells you what to include and what to leave out. “Everyone” gives you no way to choose.',
            },
            {
              do: 'Sort the sources',
              ask: 'Which one is a primary source on a trade deal?',
              replies: ['The text of the agreement itself', 'A newspaper summary of it', 'An opinion column about it'],
              right: 0,
              why: 'A primary source is the thing itself. Summaries and opinions about it are secondary. Use both, but start with the text.',
            },
          ],
          record: 'In your own words: what makes a question good enough to answer in two pages?',
          after: 'Good. A narrow question and a named reader solve half the project before you start.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Which choice leaves your brief with a real chance of finishing?',
          replies: ['A topic as wide as a whole continent', 'A question about two parties that five sources can answer', 'A question with no reader in mind', 'A question nobody has written about'],
          right: 1,
          why: 'A brief is short, so the question must be narrow, and there must be enough written about it to answer it honestly.',
        },
      },
      {
        check: {
          ask: 'Why use sources of different kinds, such as news, official, data and analysis?',
          replies: ['It makes the list longer', 'No single viewpoint then carries the whole brief', 'It saves time', 'Readers expect four of each'],
          right: 1,
          why: 'Each kind has its own blind spots. News is fast, official documents show what a side says, data gives numbers, analysis explains.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In four to seven sentences, state your question as a question, name your reader, list your sources and say what you will leave out.',
          starter: 'My question is',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Asks the question', uses: '\\?' },
            { name: 'Names the reader', uses: '\\b(reader|audience)\\b', flags: 'i' },
            { name: 'Mentions sources', uses: '\\bsources?\\b', flags: 'i' },
            { name: 'Sets limits', uses: '\\b(leave out|out of scope|will not cover|will not)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the question itself, ending in a question mark.',
            'Then the reader and their decision, the kinds of sources, and what you will not cover.',
          ],
          solution: 'My question is: why have two neighbors failed to agree on a shared river treaty, and what could break the deadlock? My reader is a manager at a shipping firm who must decide whether to reroute cargo. I plan five sources: two news reports, the draft treaty text, a World Bank data table and one think tank analysis. I will leave out the history before 1990 because it is not needed for the decision. I will also not cover any third countries. The brief will be as of this month.',
          review: 'Look for a narrow question, a named reader with a decision, planned kinds of sources, and honest limits.',
          after: 'That is a real project plan. Keep it where you can see it for the next three lessons.',
        },
      },
      {
        note: {
          prompt: 'Write your question, your reader and your five planned sources.',
          example: 'Why did talks stall over a river treaty? Reader: a shipping manager. Sources: two news, treaty text, data table, analysis.',
        },
      },
    ],
    recap: [
      'Narrow a topic into a question about two parties and a dispute that two pages can answer.',
      'Name one real reader and the decision they face. That choice decides what goes in and what stays out.',
      'Plan about five sources of four kinds: news, official, data and analysis. Prefer primary sources when you can.',
      'Write your limits and your schedule down, and start a source log in the first hour.',
    ],
    words: [
      { term: 'source log', means: 'a list of every source with title, author, date, link and what you took from it' },
      { term: 'primary source', means: 'the original thing itself, such as a treaty text or a speech' },
      { term: 'secondary source', means: 'a report or study about the original thing' },
      { term: 'scope', means: 'what a project covers, and what it deliberately leaves out' },
      { term: 'researchable question', means: 'a narrow question that real sources can answer' },
    ],
    homework: {
      deed: 'Plan my issue brief: question, reader, five sources',
      how: '1. Choose one real international issue that interests you. 2. Write your question in one line, as a question. 3. Name your reader and the decision they face. 4. Start a source log and enter at least five sources of the four kinds. 5. Write three things that are out of scope. 6. Put three more thirty-minute sittings on your calendar. Save it all in one folder. About forty minutes.',
      link: 'https://www.cfr.org/backgrounders',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pols203-14',
    title: 'Project: research and draft the brief',
    minutes: 13,
    goals: [
      'Build a dated timeline and quote each side in its own words',
      'Find numbers with a year, unit and source',
      'Write a rough first draft with every section',
    ],
    steps: [
      {
        say: 'Today you do the work: gather, sort and draft. Aim for a rough two pages by the end, not a polished one.',
        board: {
          title: 'Lesson 14: Research and draft',
          lines: [
            '1. A dated timeline',
            '2. Each side’s position, in its own words',
            '3. Two or three numbers, with years and sources',
            '4. The lenses, then the draft',
          ],
        },
      },
      { say: 'Work in that order. Each step feeds the next. Resist writing the assessment until the timeline and positions are done.' },
      {
        say: 'Timeline first. List at least eight dated events, each with a source. Many arguments dissolve once you line up what happened and when.',
        board: {
          title: 'A timeline entry',
          lines: [
            'Date: the day, or the month and year',
            'Actor: who did it',
            'Action: what they did, as a checkable fact',
            'Source: where you found it, in your log',
          ],
        },
      },
      { say: 'Write events as facts a reader can check: “On 12 March the two governments signed X.” Not “tensions rose.” Save words like that for your assessment.' },
      {
        say: 'Next, positions. Find what each government says in its own words. Quote it exactly, with the date and place. Never paraphrase an opponent’s position.',
        board: {
          title: 'Say, do, gap',
          lines: [
            'Say: what a side states in public',
            'Do: what it actually does, with dates',
            'Gap: where the two differ',
            'The gap is often the best finding in a brief',
          ],
        },
      },
      { say: 'Watch what each side does as well as what it says. A gap between a speech and an action is often the most interesting finding in the whole brief.' },
      {
        say: 'Numbers third. Find two or three: trade, people displaced, military spending, a fishing catch. Every number needs a year, a unit and a source.',
        board: {
          title: 'A number done right',
          lines: [
            'Weak: “Trade fell.”',
            'Strong: “Trade fell from [A] to [B] billion dollars',
            '  between [year] and [year], per [source].”',
            'Check units: millions are not billions',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change',
          prompt: 'A data table shows trade between two countries was 5.0 billion dollars one year and 4.0 billion the next. By what percent did it fall?',
          answer: 20,
          unit: 'percent',
          accept: ['-20', '−20', '20%'],
          hints: [
            'Percent change is the change divided by the starting figure.',
            'The change is 1.0 on a start of 5.0.',
          ],
          solution: 'The change is 5.0 − 4.0 = 1.0. Divided by the starting figure, 1.0 ÷ 5.0 = 0.20, so trade fell by 20 percent. Always divide by the starting figure, not the new one.',
          after: 'Twenty percent. Dividing by the new figure, 4.0, is a common slip that gives 25.',
        },
      },
      { say: 'Use lateral reading on sites you do not know. Before reading, open new tabs and search about the publisher: who funds it, what others say.' },
      { say: 'Then the lenses. Write a few sentences on what realism, liberalism and constructivism each say about your case, tied to your facts.' },
      { say: 'Now draft in the shape of lesson nine: bottom line, key facts, assessment, what to watch, confidence. Your timeline and numbers are the raw material.' },
      { say: 'Do not polish. A rough draft with every section is worth more than a perfect first paragraph. Lesson fifteen is for improving it.' },
      { say: 'Keep your source log current as you go. It is much harder to rebuild at the end, and it is what lets someone else trust your work.' },
      {
        lab: {
          title: 'Say, do, gap',
          at: 1,
          intro: 'Come to the lectern. Odalys reads two lines about Varn. Look for the gap between what it says and what it does.',
          steps: [
            {
              do: 'Hear the two lines',
              see: 'Odalys reads a speech by Varn’s leader: “We seek peace and open waters.” Then she reads a notice from Varn’s navy: three weeks of live-fire drills in the disputed zone starting 4 May.',
            },
            {
              do: 'Find the gap',
              ask: 'What is the gap between what Varn says and does?',
              replies: ['It talks of peace while announcing military drills in the disputed zone', 'There is no gap', 'The speech was a lie'],
              right: 0,
              why: 'The words and the action point different ways. State the gap without calling it a lie, because drills and peace talk can both be genuine.',
            },
            {
              do: 'Write the timeline line',
              ask: 'Which is the best timeline entry?',
              replies: ['“Tensions rose in spring.”', '“On 4 May Varn’s navy announced three weeks of live-fire drills in the zone.”', '“Varn was aggressive.”'],
              right: 1,
              why: 'It is dated, specific and checkable, and it names who did what. The others are judgments, not facts.',
            },
            {
              do: 'Handle a number',
              ask: 'Source A gives 4.1 billion dollars of trade for a year and source B gives 3.7. What do you do?',
              replies: ['Pick the bigger one', 'Average them without saying so', 'Report both with sources and look into why they differ'],
              right: 2,
              why: 'Sources count differently, for example goods only or goods and services. Say which you used and why, rather than hide the conflict.',
            },
          ],
          record: 'In your own words: where could a say-do gap appear in your own issue?',
          after: 'Good. A brief that shows the gap tells readers something the headlines do not.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Why quote a government’s position exactly instead of summarizing it?',
          replies: ['Quotes fill space', 'It is easier to write', 'A summary can bend it; an exact quote lets readers judge for themselves', 'Governments only say one thing'],
          right: 2,
          why: 'Paraphrase can slide toward your own view. An exact quote with a date and place keeps you honest and lets the reader check you.',
        },
      },
      {
        check: {
          ask: 'What makes a timeline entry strong?',
          replies: ['It is dated, specific and sourced, saying who did what', 'It uses strong adjectives', 'It states the cause of the event', 'It is as long as possible'],
          right: 0,
          why: 'A reader can check a dated, sourced event. Causes and judgments belong in the assessment, not the timeline.',
        },
      },
      {
        code: {
          title: 'Write three timeline facts and a number',
          kind: 'write',
          prompt: 'For Varn and Teska, write three to six sentences: three dated events as checkable facts, then one trade number with a year, a unit and a source placeholder.',
          starter: 'On',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'At least three month names', count: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b', min: 3 },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Names a source', uses: '\\b(source|per|according to)\\b', flags: 'i' },
          ],
          hints: [
            'Each event gets a date, an actor and an action, like “On 4 May Varn’s navy announced…”.',
            'Then a number with its year and unit, and say where it came from.',
          ],
          solution: 'On 4 May Varn’s navy announced three weeks of live-fire drills in the disputed zone. On 9 May Teska’s foreign ministry said the drills threatened its fishing fleet. On 21 June the two governments agreed to hold talks in September. Trade between them fell from 5.0 to 4.0 billion dollars between 2022 and 2023, according to the customs data source in my log.',
          review: 'Look for dated, specific, checkable events, and a number with a year, a unit and a source.',
          after: 'That is the raw material of a good brief. Specific, dated and sourced.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does it help a brief to set what a state says beside what it does?',
          look: ['say', 'do', 'gap', 'words', 'actions'],
          model: 'What a state says shows what it wants believed, and what it does shows its real choices. Where they differ, there is something to explain, and that gap is often the most useful thing a reader learns.',
        },
      },
    ],
    recap: [
      'Work in order: a dated timeline, each side’s position in its own words, numbers with years and sources, then the lenses and the draft.',
      'Write events as checkable facts with a date and an actor. Keep judgments for the assessment.',
      'Set what each side says beside what it does. The gap is often the best finding.',
      'Percent change is the change divided by the starting figure. Draft rough and complete, and keep the source log current.',
    ],
    words: [
      { term: 'timeline', means: 'a list of dated events in the order they happened' },
      { term: 'lateral reading', means: 'checking a site by searching about it in other tabs before you read it' },
      { term: 'say-do gap', means: 'the difference between what a state says and what it does' },
      { term: 'percent change', means: 'the change divided by the starting figure, times 100' },
      { term: 'draft', means: 'a rough version written to be improved later' },
    ],
    homework: {
      deed: 'Research and write a rough draft of my issue brief',
      how: '1. Open your plan from lesson thirteen. 2. Log at least five sources. 3. Write a timeline of eight dated events. 4. Quote each side’s position with date and place. 5. Find two numbers with year, unit and source. 6. Write a rough draft with the five sections from lesson nine, as rough as you like. Save it in your project folder. About forty-five minutes.',
      link: 'https://data.worldbank.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pols203-15',
    title: 'Project: check and improve the brief',
    minutes: 13,
    goals: [
      'Check each fact against a second independent source',
      'Argue against your own assessment and answer it',
      'Remove loaded words and get a reader’s test',
    ],
    steps: [
      {
        say: 'Your draft is done. Now you try to break it. Good analysts test their own work before anyone else does. We use four tests.',
        board: {
          title: 'Lesson 15: Check and improve',
          lines: [
            'Facts: can I source each one twice?',
            'Other side: can I argue against myself?',
            'Words: neutral and exact?',
            'Reader: does the bottom line land in 30 seconds?',
          ],
        },
      },
      { say: 'Why bother? Because a brief that is wrong once is doubted forever. Checking is what turns a student’s page into something a reader can rely on.' },
      { say: 'Test one, facts. Highlight every claim of fact in your draft. For each, ask where it came from and whether a second independent source agrees.' },
      { say: 'Independent means not copying the first. Many news stories repeat one wire report, so two stories from one wire are one source.' },
      { say: 'Check dates and numbers against the original. A typo in a number travels. Check the units, millions against billions, and the years.' },
      { say: 'Test two, the other side. Write the best case against your assessment in four sentences, as its smartest supporter would. Does your draft answer it?' },
      {
        say: 'If it does not, change the assessment, soften the confidence, or add the objection and your answer. Any of the three makes the brief better.',
        board: {
          title: 'Arguing against yourself',
          lines: [
            '1. State your assessment',
            '2. Write the best case against it, four sentences',
            '3. Does your draft answer that case?',
            '4. If not: change it, soften it, or add the answer',
          ],
        },
      },
      {
        say: 'Test three, words. Loaded words tell the reader what to think. Use the plain term both sides would accept, and quote when you cannot.',
        board: {
          title: 'Plain, exact words',
          lines: [
            'Say “government” unless the evidence earns a stronger word',
            'Say “claims” when it is a claim',
            'Cut “obviously”, “clearly” and “everyone knows”',
            'Name actors: “the army said”, not “it is said”',
          ],
        },
      },
      { say: 'Check predictions too. Each “will” should become “likely” or “unlikely” with a reason, and each “what to watch” item should be something visible.' },
      { say: 'Test four, the reader. Hand your draft to your named reader or a friend. After thirty seconds, ask them to tell you the bottom line.' },
      { say: 'Do not defend yourself. Take notes. If they are confused, the page is confused, and that is the cheapest feedback you will ever get.' },
      {
        say: 'Fix in order of cost to the reader. Wrong facts first, a missing bottom line next, then loaded words, then style. Here are the common faults.',
        board: {
          title: 'Common faults',
          lines: [
            'One source for a big claim',
            'A number without a year or unit',
            'A prediction stated as a fact',
            'Many facts, no assessment',
            'The answer buried on page two',
          ],
        },
      },
      {
        lab: {
          title: 'Mend a weak draft',
          at: 0,
          intro: 'Come to the demonstration table. A weak draft is laid out. Find what is wrong and mend it, one fault at a time.',
          steps: [
            {
              do: 'Read the weak draft',
              see: '“Varn’s aggressive regime will obviously attack. Experts agree. Trade collapsed last year.” There are no sources and no dates anywhere on the page.',
            },
            {
              do: 'Find the loaded words',
              ask: 'Which words most need replacing?',
              replies: ['“aggressive regime” and “obviously”', '“Experts” and “trade”', '“last year”'],
              right: 0,
              why: 'They tell the reader what to think instead of showing evidence. Use “government”, and show what it did.',
            },
            {
              do: 'Fix the claim',
              ask: 'What does “Experts agree” need?',
              replies: ['More adjectives', 'Names and sources for the experts, and what they said', 'Nothing'],
              right: 1,
              why: 'An unnamed crowd cannot be checked. Name who said what, or cut the line.',
            },
            {
              do: 'Fix the number',
              ask: 'What is missing from “Trade collapsed last year”?',
              replies: ['A louder word', 'Nothing', 'A figure, a unit, the years compared and a source'],
              right: 2,
              why: '“Collapsed” is a judgment. A figure with units, years and a source lets the reader decide.',
            },
            {
              do: 'Fix the prediction',
              ask: 'Which is the best rewrite of “will obviously attack”?',
              replies: ['“Will definitely attack.”', '“Might attack.”', '“An attack is possible, but with no sign of preparations we judge it unlikely this month.”'],
              right: 2,
              why: 'It uses a likelihood word, gives a reason and a time frame, and implies what to watch.',
            },
          ],
          record: 'In your own words: which fault is most likely in your own draft, and how will you check?',
          after: 'Good. Notice that none of the repairs needs fancy writing. They need evidence and plain words.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Two newspaper stories on a treaty both quote the same wire report. How many independent sources do you have?',
          replies: ['Two', 'One', 'Three', 'None'],
          right: 1,
          why: 'Both stories rest on one wire report. Independence means different reporters or documents, not copies of the same one.',
        },
      },
      {
        check: {
          ask: 'What is the point of writing the strongest case against your own view?',
          replies: ['To make the brief longer', 'To confuse the reader', 'To prove your view is perfect', 'To find your weak spots before readers do'],
          right: 3,
          why: 'If your draft cannot answer its best critic, change the view, the confidence or the argument. That is how analysis gets better.',
        },
      },
      {
        code: {
          title: 'Rewrite the weak paragraph',
          kind: 'write',
          prompt: 'Rewrite the weak paragraph in three to six sentences: replace the loaded words, name who said what with a date, give a number with a year, and turn the prediction into a judgment with a likelihood word.',
          starter: 'Varn’s aggressive regime will obviously attack. Experts agree. Trade collapsed last year.',
          tests: [
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'No loaded words', lacks: '\\b(obviously|clearly|everyone knows|regime)\\b', flags: 'i' },
            { name: 'Says who said it', uses: '\\b(said|according to|reported)\\b', flags: 'i' },
            { name: 'Uses a likelihood word', uses: '\\b(likely|unlikely|possible)\\b', flags: 'i' },
            { name: 'Includes a figure or date', uses: '\\d' },
          ],
          hints: [
            'Swap the loaded words for plain ones, and say who said what and when.',
            'Give a number with its year, then restate the prediction as “possible” or “unlikely” with a reason.',
          ],
          solution: 'According to Varn’s navy notice of 4 May, it will hold live-fire drills in the zone for three weeks. Teska’s foreign ministry said the drills are a threat. An attack is possible, but we see no sign of preparations, so we judge it unlikely this month. Trade between the two fell, according to customs data, though the exact figures are still to be confirmed.',
          review: 'Look for plain words, named sources with dates, a figure, and a likelihood word with a reason.',
          after: 'That is a paragraph a skeptical reader can trust.',
        },
      },
      {
        note: {
          prompt: 'List the four tests, and write down one fault your own draft probably has.',
          example: 'Facts, the other side, words, a reader. My draft has one source for the main claim.',
        },
      },
    ],
    recap: [
      'Test your own draft four ways: facts, the other side, words and a reader.',
      'Check each fact against a second independent source. Two stories from one wire report are one source.',
      'Write the strongest case against your view and answer it, soften your confidence or change your view.',
      'Cut loaded words, turn “will” into “likely” or “unlikely” with a reason, and fix wrong facts before style.',
    ],
    words: [
      { term: 'independent source', means: 'a source that did its own reporting rather than copying another' },
      { term: 'loaded word', means: 'a word that tells the reader what to think without evidence' },
      { term: 'red team', means: 'to argue against your own view to find its weak spots' },
      { term: 'objection', means: 'the best argument against your assessment' },
      { term: 'bottom line', means: 'the answer, in one or two sentences at the top' },
    ],
    homework: {
      deed: 'Test my brief: facts, the other side, words, a reader',
      how: '1. Open your draft. 2. Check five facts against a second independent source and fix any that fail. 3. Write the strongest argument against your assessment in four sentences and add your answer to the draft. 4. Replace every loaded word. 5. Give the draft to one person and write down what they say the bottom line is after thirty seconds. 6. Save the new version. About forty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pols203-16',
    title: 'Project: finish and show the brief',
    minutes: 13,
    goals: [
      'Finish a two-page brief and a two-minute talk',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn and try next',
    ],
    steps: [
      {
        say: 'Last lesson. Today you turn the checked draft into a finished two-page brief, a two-minute talk, and a line for your résumé or portfolio.',
        board: {
          title: 'Lesson 16: Finish and show',
          lines: [
            'A finished, trimmed two-page brief',
            'A two-minute spoken version',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Layout first. Two pages, one idea per section, with the headings from lesson nine. Put your name, your reader’s name and an as-of date at the top.',
        board: {
          title: 'The finished brief',
          lines: [
            'A title that holds the answer',
            'Bottom line (two sentences) and confidence',
            'Key facts, dated and sourced',
            'Assessment: the lenses, and each side’s case',
            'What to watch, then a numbered source list',
          ],
        },
      },
      { say: 'Trim. Cut any sentence your reader would not miss. Short is a gift. Put the source list on its own half page and number it.' },
      { say: 'Save two copies: a document you can edit and a PDF that looks the same everywhere. Name the file clearly, like “Issue Brief – Topic – Month Year”.' },
      {
        say: 'Now the spoken version. Two minutes: the question, the bottom line, two facts, the strongest objection with your answer, and what to watch.',
        board: {
          title: 'Two minutes, in order',
          lines: [
            'Question and bottom line first',
            'Two facts, with where they came from',
            'The strongest objection, and your answer',
            'What to watch, and what would change your mind',
          ],
        },
      },
      { say: 'Practice aloud twice with a timer. Say numbers slowly and name where they came from. Spoken, “according to the World Bank” does the job of a footnote.' },
      { say: 'Now show it. Send the brief to your named reader with two sentences: what it is, and one question you want them to answer about it.' },
      { say: 'A portfolio is a folder or page of your best work, with a line on each. A brief like this shows research, judgment and clear writing.' },
      {
        say: 'On a résumé, say what you did with a verb, a number and a result. Compare “Studied trade” with a line built from the pattern on the board.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + how many + result',
            'Wrote a two-page issue brief on [topic] for [reader]',
            'Used [number] sources: treaty text, data, analyses',
            'Gave a two-minute talk; revised after feedback',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: situation, task, what you did, result. Then name one thing you would change. Honest doubt sounds strong.' },
      { say: 'Stay honest. Say exactly what was your work and what was a source’s. Never pass off another analyst’s idea as your own. Cite it.' },
      { say: 'What next? Join Model U.N. or a debate club, take POLS 303 for research methods, study a language, and run the four tests on the news every day.' },
      { say: 'For work, look at think tanks, aid groups, a city or state office, and federal jobs on USAJOBS. A finished brief is a good thing to bring.' },
      { say: 'You now have a method and one finished piece. Keep adding briefs. Ten of them make a portfolio, and the tenth will be better than the first.' },
      {
        lab: {
          title: 'The two-minute talk',
          at: 1,
          intro: 'Come to the lectern. Odalys will time you. Two minutes, bottom line first. Let us rehearse the key moments.',
          steps: [
            {
              do: 'Choose your opening',
              ask: 'Which is the best way to open?',
              replies: ['“So, um, my topic is…”', '“I looked at a lot of articles.”', '“Bottom line: talks will likely stall this year, and here is why.”'],
              right: 2,
              why: 'It gives the answer in the first sentence. The audience then listens for the reasons, as a busy reader would.',
            },
            {
              do: 'Take a hard question',
              ask: 'Someone asks about something you did not research. What is the best reply?',
              replies: ['Make up an answer', '“I did not look at that. Here is what I do know, and I can check.”', 'Change the subject'],
              right: 1,
              why: 'Saying what you did not cover is honest, and it keeps people trusting what you did cover.',
            },
            {
              do: 'Plan the close',
              ask: 'What belongs in the last twenty seconds?',
              replies: ['What to watch, and what would change your mind', 'An apology for any mistakes', 'A list of every source'],
              right: 0,
              why: 'It tells the audience what to do or look for next, and shows your confidence is tied to evidence that can change.',
            },
          ],
          record: 'In your own words: what is the one sentence you want your listener to remember?',
          after: 'Good. If your listener remembers one sentence, make it your bottom line.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: ['“Interested in the world.”', '“Studied trade.”', '“Did a project.”', '“Wrote a two-page brief on a trade dispute using six sources and three theories.”'],
          right: 3,
          why: 'It uses a verb, names the product, the reader and the number of sources, so an employer can picture the work.',
        },
      },
      {
        check: {
          ask: 'Why save your brief as a PDF as well as a document?',
          replies: ['A PDF is always shorter', 'It looks the same on every device and cannot be changed by accident', 'It avoids citing sources', 'Employers require it'],
          right: 1,
          why: 'A PDF keeps your layout fixed for any reader. Keep the editable version too, for improving it later.',
        },
      },
      {
        code: {
          title: 'Write your résumé line and your interview answer',
          kind: 'write',
          prompt: 'Write four to seven sentences: a résumé line for your issue brief, then a short interview answer that names the situation, what you did, a result and one thing you would change.',
          starter: 'Project:',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Starts with an action verb', uses: '\\b(wrote|prepared|researched|analyzed|presented)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions sources', uses: '\\bsources?\\b', flags: 'i' },
            { name: 'Names what you would change', uses: '\\b(would change|next time|learned)\\b', flags: 'i' },
          ],
          hints: [
            'Start the résumé line with a verb, then add the product, the reader and a number.',
            'For the interview, say what you did and the result, then one thing you would change.',
          ],
          solution: 'Wrote a two-page issue brief on a river treaty dispute for a shipping manager, using 6 sources and 3 theories. My task was to say whether talks would stall and what to watch. I built a timeline of eight dated events, checked each fact against a second source and argued against my own view. A friend read it and could state my bottom line in thirty seconds. Next time I would start the source log on the first day, because rebuilding it cost time.',
          review: 'Look for a verb, a product, a number, a sources count and an honest thing to change.',
          after: 'That is a résumé line and a story you can really say out loud.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what did you do in this project, and what would you change next time?',
          look: ['question', 'sources', 'timeline', 'checked', 'change'],
          model: 'I picked a narrow question, found sources of different kinds, built a dated timeline, checked my facts and argued against myself, then wrote a two-page brief. Next time I would start the source log sooner.',
        },
      },
    ],
    recap: [
      'Finish with two pages, a bottom line first, a numbered source list and an as-of date. Keep a PDF and an editable copy.',
      'Prepare a two-minute spoken version: question, bottom line, two facts, the strongest objection and what to watch.',
      'On a résumé use verb, what, how many and result. In an interview tell it as a short story, and name what you would change.',
      'Keep going: Model U.N., POLS 303, a language, and more briefs. Credit every source honestly.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder or page of your best work, with a line on each' },
      { term: 'résumé bullet', means: 'one line on a résumé: a verb, a task, a number and a result' },
      { term: 'source list', means: 'a numbered list at the end of a brief of every source used' },
      { term: 'as-of date', means: 'the date up to which the brief’s information is current' },
    ],
    homework: {
      deed: 'Finish my brief, save a PDF and share it with one person',
      how: '1. Trim your checked draft to two pages with a numbered source list and an as-of date. 2. Save an editable copy and a PDF. 3. Practice the two-minute talk aloud twice with a timer. 4. Send the PDF to your named reader with one question. 5. Write your résumé line and put everything in a folder named Portfolio. About forty minutes.',
      link: 'https://www.usajobs.gov',
    },
  },
];

// ─────────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'Why do scholars call world politics anarchic?',
    replies: ['States are always at war', 'No authority stands above the sovereign states', 'The UN rules all states', 'Trade has no rules'],
    right: 1,
    why: 'Anarchy means no world government, not chaos. Each state must look after itself, though it can still build shared rules.',
  },
  {
    ask: 'Two rivals each add troops because they fear the other, and both feel less safe. Which idea does this describe?',
    replies: ['Comparative advantage', 'Non-refoulement', 'Soft power', 'The security dilemma'],
    right: 3,
    why: 'Each side’s steps for safety make the other side feel threatened, so both spend more and neither is safer.',
  },
  {
    ask: 'Which view says that a nuclear weapon’s meaning depends on whether its owner is seen as a friend or an enemy?',
    replies: ['Constructivism', 'Realism alone', 'Mercantilism', 'Deterrence theory'],
    right: 0,
    why: 'Constructivists hold that ideas and identity shape how material things are read. The same weapons can alarm or reassure depending on the relationship.',
  },
  {
    ask: 'In the bargaining model, why are costly wars still fought?',
    replies: ['Wars never cost anything', 'Bargaining can fail: bluffing, commitment problems or hard-to-split issues', 'Leaders prefer losing', 'A deal is never possible'],
    right: 1,
    why: 'Since war wastes resources, a deal usually exists. Fighting happens when private information, untrustworthy promises or indivisible issues block it.',
  },
  {
    ask: 'A resolution gets thirteen yes votes in the Security Council, but one permanent member votes no. What happens?',
    replies: ['It passes by a large majority', 'It goes to a court', 'It is vetoed and fails', 'The General Assembly decides'],
    right: 2,
    why: 'A no vote from any of the five permanent members is a veto, whatever the other votes.',
  },
  {
    ask: 'Country X makes 6 cloth or 3 wine a day. Country Y makes 2 cloth or 2 wine. Who has the comparative advantage in cloth?',
    replies: ['Y, because it has fewer workers', 'Neither', 'Y, because it is worse at wine', 'X, because a cloth costs it only half a wine'],
    right: 3,
    why: 'In X a cloth costs 3 ÷ 6 = 0.5 wine. In Y it costs 2 ÷ 2 = 1 wine. X gives up less, so X has the comparative advantage in cloth.',
  },
  {
    ask: 'A government taxes imported shoes. Who most likely pays more?',
    replies: ['Shoppers who buy shoes', 'Foreign governments directly', 'Domestic shoe makers', 'Nobody'],
    right: 0,
    why: 'A tariff raises the price of the imported good and often of local competitors’ goods too. Domestic makers gain protection and buyers pay for it.',
  },
  {
    ask: 'Why do states usually keep treaties with no world police to make them?',
    replies: ['Treaties are impossible to break', 'The ICC arrests breakers every time', 'Reciprocity and reputation make breaking a promise costly', 'Because the UN holds their money'],
    right: 2,
    why: 'States rely on others’ promises too. A reputation for breaking agreements makes future deals harder.',
  },
  {
    ask: 'Why is climate change a collective action problem?',
    replies: ['Every country benefits from cuts it does not pay for, so each hopes others will pay', 'Climate science is unknown', 'Only one country is affected', 'Cuts cost nothing'],
    right: 0,
    why: 'Everyone gains from lower emissions, but each country can do even better by letting others bear the cost. That is free riding.',
  },
  {
    ask: 'Maria fled her country after threats over her religion. She is in a camp across the border and her claim has been approved. What is she?',
    replies: ['A tourist', 'An internally displaced person', 'A refugee', 'A voluntary migrant'],
    right: 2,
    why: 'She is outside her country with a well-founded fear of persecution, and her claim is accepted. That is a refugee.',
  },
  {
    ask: 'Each of two states believes it has a 70% chance to win a prize worth 100, and fighting costs each 15. Why might they still fight?',
    replies: ['Fighting is free', 'Each expects 55 from war, so together they expect more than the prize and see no deal worth taking', 'Their expected values add to less than 100', 'War is always the best option'],
    right: 1,
    why: 'Each expects 0.7 × 100 − 15 = 55, so together 110 from a prize of 100. Optimism leaves no deal both seem to prefer.',
  },
  {
    ask: 'A 25% tariff applies to mugs valued at $8.00 at the border. What is the duty on one mug?',
    replies: ['$0.25', '$25.00', '$8.25', '$2.00'],
    right: 3,
    why: 'Duty is the rate times the value: 0.25 × $8.00 = $2.00 a mug. Freight is not part of that value in the U.S.',
  },
  {
    ask: 'A flood shelter holds 600 people. At the Sphere minimum of 15 liters per person per day, how much water is needed each day?',
    replies: ['9,000 liters', '900 liters', '4,000 liters', '90,000 liters'],
    right: 0,
    why: 'Multiply the people by the liters each: 600 × 15 = 9,000 liters a day.',
  },
  {
    ask: 'Which opening line is best in a one-page brief for a busy manager?',
    replies: ['The history of the region goes back centuries.', 'Many analysts disagree about this.', 'Likely a short delay: our shipment will slip about a week, so tell customers by Friday.', 'Here are all the facts I found.'],
    right: 2,
    why: 'It gives the answer, a likelihood word and the action. The other lines make the reader dig for the point.',
  },
  {
    ask: 'An aid group gives food first to the families in greatest need, whatever their religion or politics. Which principle is that?',
    replies: ['Neutrality', 'Independence', 'Humanity', 'Impartiality'],
    right: 3,
    why: 'Impartiality means help goes by need alone. Neutrality is about taking no side in a conflict.',
  },
  {
    ask: 'A treaty to protect a fish stock has no monitoring or penalties. What will each state be tempted to do?',
    replies: ['Take more than its quota, hoping others hold back', 'Take less than its quota', 'Leave the treaty at once, every time', 'Ask the Security Council for permission'],
    right: 0,
    why: 'Each state gains by free riding on the others’ restraint. Monitoring and penalties change that payoff.',
  },
  {
    ask: 'An anonymous post says a president has fled. What should an analyst do with it?',
    replies: ['Report it as a fact', 'Ignore it forever', 'Treat it as a claim and look for independent confirmation', 'Wait until the army denies it'],
    right: 2,
    why: 'An anonymous post cannot be checked, so it is a lead. It enters a brief only when an independent source backs it.',
  },
  {
    ask: 'Two countries each demand a whole island. Which question best reveals their interests?',
    replies: ['How big is your army?', 'Why do you need it, and what would you do with it?', 'Who will back down first?', 'Which of you is stronger?'],
    right: 1,
    why: 'Asking why shifts from the demand to the need behind it. Interests can often be met in more than one way.',
  },
  {
    ask: 'After drafting a brief, which step best finds its weak spots?',
    replies: ['Writing the strongest case against your own assessment and checking your draft answers it', 'Reading it quickly again', 'Adding more adjectives', 'Deleting the source list'],
    right: 0,
    why: 'Arguing against yourself exposes unanswered objections while you can still change the view or the confidence.',
  },
  {
    ask: 'A supplier offers to label your mugs as a different product so you pay a lower duty. What should you do?',
    replies: ['Accept: everyone does it', 'Accept if the price is good', 'Say nothing and keep the invoice', 'Decline: false descriptions are customs fraud, so look for lawful ways to cut cost'],
    right: 3,
    why: 'Misdescribing goods is customs fraud, and the importer is liable. Honest options include another supplier or a legal exemption.',
  },
];
