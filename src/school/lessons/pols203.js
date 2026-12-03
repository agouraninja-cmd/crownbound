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
            'Trade ties make war costly (the UN, WTO, EU are examples)',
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
      { say: 'Scholars also count poles: how many great powers there are. The Cold War was bipolar, the U.S. and the Soviet Union. Today people debate what we have.' },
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
      { say: 'The 1962 Cuban Missile Crisis was the closest brush; both sides backed down. The 1968 Non-Proliferation Treaty tried to stop the bomb spreading.' },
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
              replies: ['It passes', 'It fails: only nine can pass', 'It fails because of abstentions'],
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
      link: 'https://www.un.org/securitycouncil/content/current-members',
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
            'The 1930 Smoot-Hawley tariffs: retaliation as trade fell',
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
              see: 'Wine now costs X’s buyers half again as much. X’s own wine makers do better, X’s buyers pay more, and Y sells less wine and buys less cloth.',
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
            'Marshall Plan, 1948: a famous example that worked',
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
      link: 'https://www.wto.org/english/thewto_e/whatis_e/tif_e/fact2_e.htm',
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
          intro: 'Come to the ballot table. Four case folders are locked in the box. Read each and sort them into the right category.',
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
      { say: 'Between a refugee and a migrant there is also a line that politics argues over. That is why the exact words matter before anyone argues.' },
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
];
