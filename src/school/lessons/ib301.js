// IB 301 — The Global Business Environment. Professor Ezekiel Mwangangi, the
// Warehouse (the Guild Hall, Goldmark). Why firms trade and invest abroad
// (comparative advantage, tariffs, FDI and its motives), how institutions,
// economic systems and political risk shape a country as a place to do business,
// how culture and the law differ (common and civil law, intellectual property,
// bribery, a contract's clauses), and how a multinational is formed and
// organized (parent, subsidiary, branch; the four strategies; the four
// structures). Recurring numbers:
//   Shirts and radios: X makes 6 shirts or 2 radios an hour, Y 2 shirts or 1 radio;
//   a radio costs X 3 shirts and Y 2. Four hours each, alone: 16 shirts, 6 radios;
//   with Y on radios only and X on 1 hour of radios: 18 shirts, 6 radios.
//   Risk scorecard weights 40 / 30 / 30: A = 6, 8, 5 → 6.3; B = 8, 4, 6 → 6.2.
// Its stations: 0 the demonstration table (the two workshops), 1 the crates and
// pallets (Hadiza: Cormorant Tools), 2 the manifest desk (Marcus: a sales
// contract). IB 302 goes deep on currency and political-risk investment, IB 303
// on culture frameworks and negotiating; IB 304 on choosing a market and the
// entry mode. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ib301-1',
    title: 'Why firms go global: trade and investment',
    minutes: 13,
    goals: [
      'Use opportunity cost to show why two countries both gain from trade',
      'Name the main barriers to trade and work out the duty on a shipment',
      'Tell trade from foreign direct investment and name why firms invest abroad',
    ],
    steps: [
      {
        say: 'Welcome to the Warehouse. I’m Professor Mwangangi. For twenty years I watched freight cross borders, and I still stop to look at every container.',
        board: {
          title: 'IB 301 · Lesson 1: Why go global?',
          lines: [
            'Trade: selling goods and services across a border',
            'Investment: owning operations across a border',
            'Today: why countries trade, and why firms build abroad',
          ],
        },
      },
      { say: 'See the model container? In 1956 a trucker named Malcom McLean sent the first container ship out of Newark. Shipping got cheap, and trade grew.' },
      { say: 'Once shipping is cheap, a simple question gets louder. Why buy a shirt from far away when you could sew one at home?' },
      {
        say: 'Start with what each place does best. Say Country X and Country Y each have one hour of labor to spend. Here is what an hour makes.',
        board: {
          title: 'One hour of labor makes…',
          lines: [
            'Country X: 6 shirts, or 2 radios',
            'Country Y: 2 shirts, or 1 radio',
            'X is better at both: an absolute advantage in each',
            'So why would X ever trade with Y?',
          ],
        },
      },
      { say: 'Because the question is not who is better. It is what each one gives up. What you give up to get something is its opportunity cost.' },
      {
        say: 'Look at radios. To make one, X gives up 3 shirts, and Y gives up only 2. Y is the cheaper radio maker, even though X is faster.',
        board: {
          title: 'Opportunity cost',
          lines: [
            'Opportunity cost = what you give up to get something',
            'X: 1 radio costs 3 shirts (6 ÷ 2)',
            'Y: 1 radio costs 2 shirts (2 ÷ 1)',
            'Lower opportunity cost = comparative advantage',
            'Y should make radios. X should make shirts.',
          ],
        },
      },
      {
        solve: {
          title: 'Whose chair is cheaper?',
          prompt: 'In one hour, Pia can bake 12 loaves or build 3 chairs. Quinn can bake 4 loaves or build 2 chairs. How many loaves does one chair cost Pia?',
          answer: 4,
          unit: 'loaves',
          hints: [
            'Pia gives up 12 loaves to build 3 chairs. What does one chair cost her?',
            'Divide: 12 loaves ÷ 3 chairs.',
          ],
          solution: 'Pia: 12 loaves ÷ 3 chairs = 4 loaves per chair. Quinn: 4 ÷ 2 = 2 loaves per chair. Quinn gives up less for a chair, so Quinn has the comparative advantage in chairs and Pia in bread.',
          after: 'Notice Pia bakes faster and builds faster than Quinn. Quinn still has the cheaper chair.',
        },
      },
      {
        lab: {
          title: 'Two workshops, one trade',
          at: 0,
          intro: 'Come to the demonstration table. Two model workshops, X and Y, each get four hours. We will see what trading does.',
          steps: [
            {
              do: 'Run both workshops alone for four hours',
              see: 'Each splits its time evenly. X makes 12 shirts and 4 radios. Y makes 4 shirts and 2 radios. Together: 16 shirts and 6 radios.',
            },
            {
              do: 'Move all of Y’s time to radios',
              see: 'Y now makes 4 radios and no shirts. The world is 2 radios short of its old 6, so X must make those two itself.',
            },
            {
              do: 'Let X make the 2 missing radios, then shirts',
              ask: 'X needs 1 hour for 2 radios and spends its other 3 hours on shirts. How many shirts?',
              replies: ['12 shirts', '18 shirts', '24 shirts'],
              right: 1,
              why: 'X makes 6 shirts an hour, so 3 hours is 18 shirts. The world still has 6 radios, and shirts are up from 16 to 18.',
            },
            {
              do: 'Set a price for the swap',
              ask: 'Y sells radios to X and takes shirts. Which price in shirts per radio leaves both better off?',
              replies: ['1.5 shirts', '2.5 shirts', '3.5 shirts'],
              right: 1,
              why: 'Y can make a radio for the cost of 2 shirts, so it needs more than 2. X can make one for 3 shirts, so it will pay less than 3. 2.5 fits between.',
            },
          ],
          record: 'In your own words: why do both countries gain even though X is better at making both goods?',
          after: 'That is comparative advantage, from David Ricardo in 1817. It is one of the oldest durable ideas in economics.',
        },
      },
      {
        say: 'Governments do not always let trade flow. They put up barriers. Know the four and you can read most trade news.',
        board: {
          title: 'Barriers to trade',
          lines: [
            'Tariff: a tax on imports. Duty = rate × customs value',
            'Quota: a cap on how much may come in',
            'Nontariff: safety rules, labels, licenses, red tape',
            'Subsidy: aid to local firms that lets them undersell',
          ],
        },
      },
      { say: 'Governments cite jobs, young industries and national security. The cost shows up as higher prices for buyers, and often as retaliation abroad.' },
      {
        check: {
          ask: 'A country charges a 15% ad valorem tariff, meaning 15% of value. A shipment of lamps has a customs value of $20,000. What duty is owed?',
          replies: ['$300', '$3,000', '$15,000', '$23,000'],
          right: 1,
          why: 'Duty = rate × customs value = 0.15 × $20,000 = $3,000. The importer pays it at the border, and it usually ends up in the shelf price.',
        },
      },
      { say: 'Trade is only half the story. Firms do not just sell abroad. They build abroad, and buy abroad. That is foreign investment.' },
      {
        say: 'There are two kinds, and the difference is control.',
        board: {
          title: 'Two kinds of foreign investment',
          lines: [
            'FDI (foreign direct investment): a lasting, controlling stake',
            'Often counted as owning 10% or more of the voting shares',
            'Portfolio investment: shares or bonds held for return only',
            'FDI: build a plant, buy a company, open an office',
          ],
        },
      },
      { say: 'A pension fund buying foreign shares is a portfolio investor. A carmaker building a plant there does FDI. One wants returns, one wants to run it.' },
      {
        say: 'Why would a firm take on the work of building abroad? Economists find four main motives.',
        board: {
          title: 'Why firms invest abroad',
          lines: [
            'Market-seeking: be near the customers',
            'Resource-seeking: ore, oil, farmland, labor',
            'Efficiency-seeking: lower the cost of the same output',
            'Strategic-asset seeking: brands, technology, talent',
          ],
        },
      },
      {
        check: {
          ask: 'A software firm opens a lab in a city famous for its AI researchers, mainly to hire them. Which motive is that?',
          replies: ['Market-seeking', 'Efficiency-seeking', 'Strategic-asset seeking'],
          right: 2,
          why: 'The firm wants talent it cannot get at home, which is a strategic asset. Market-seeking is about customers, and efficiency-seeking about cutting cost.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a country that is better at making everything still gain by trading?',
          look: ['opportunity cost', 'comparative', 'give up', 'specialize'],
          model: 'What matters is what each country gives up, not who is faster. Each should make what it gives up least to make, then trade. Both end up with more than if each made everything alone.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: countries gain by doing what costs them least, and firms go abroad to sell, to source, to save and to learn.' },
    ],
    recap: [
      'Comparative advantage is about opportunity cost, not who is faster. Both sides gain by specializing and trading.',
      'Tariffs, quotas, nontariff rules and subsidies are the main barriers. Duty = rate × customs value.',
      'FDI is a lasting, controlling stake abroad. Portfolio investment is shares held only for return.',
      'Firms invest abroad to find customers, resources, lower cost or strategic assets.',
    ],
    words: [
      { term: 'opportunity cost', means: 'what you give up to get something' },
      { term: 'comparative advantage', means: 'the ability to make something at a lower opportunity cost than another producer' },
      { term: 'tariff', means: 'a tax a government charges on imported goods' },
      { term: 'quota', means: 'a limit on the quantity of a good that may be imported' },
      { term: 'foreign direct investment', means: 'a lasting, controlling stake in a business in another country' },
      { term: 'portfolio investment', means: 'foreign shares or bonds held only to earn a return, without control' },
    ],
    homework: {
      deed: 'Find where ten things you own were made',
      how: 'Check the tags and labels on ten things you own and list each one’s country of origin. Pick one country and look up its top exports at the Observatory of Economic Complexity. Write two sentences on why it might have a comparative advantage in those goods.',
      link: 'https://oec.world',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ib301-2',
    title: 'Institutions, politics and political risk',
    minutes: 13,
    goals: [
      'Explain how institutions and economic systems shape doing business',
      'Name the main political risks and a tool for each',
      'Score a country on a weighted risk scorecard and read the result',
    ],
    steps: [
      {
        say: 'Welcome back. Today is about the ground a firm stands on abroad: the rules, the government, and what happens when either changes.',
        board: {
          title: 'IB 301 · Lesson 2: Institutions and risk',
          lines: [
            'Institutions: the rules of the game',
            'Economic systems: who decides what gets made',
            'Political risk: when the rules change against you',
          ],
        },
      },
      { say: 'Hadiza at the dock matches every box to a manifest. A country’s institutions do the same job for a whole economy. They make a deal predictable.' },
      {
        say: 'Institutions are the rules that shape behavior. Economist Douglass North called them “the rules of the game.” Some are written, some are habit.',
        board: {
          title: 'Institutions',
          lines: [
            'Formal: laws, courts, property rights, regulators',
            'Informal: customs, norms, trust',
            'Strong: a contract signed Monday still holds on Friday',
            'Weak: the answer depends on who you know',
          ],
        },
      },
      { say: 'Where institutions are strong, a court enforces a contract, and no official can change the terms with a phone call. That is worth real money.' },
      {
        check: {
          ask: 'You are an investor. Which is the best sign of strong institutions?',
          replies: ['Very low wages', 'Courts that enforce contracts the same way for locals and foreigners', 'A large population'],
          right: 1,
          why: 'Predictable, even-handed enforcement lets you plan. Low wages and a big market matter, but they say nothing about whether your rights will hold.',
        },
      },
      {
        say: 'Next, how a country organizes its economy. Almost none is pure. Most are mixes, and the mix changes who you deal with.',
        board: {
          title: 'Economic systems',
          lines: [
            'Market economy: prices and private firms decide most things',
            'Command economy: the state plans and owns most production',
            'Mixed: markets, plus a strong government role in some sectors',
            'Most countries are mixed. The mix is what differs.',
          ],
        },
      },
      { say: 'In a sector the state shapes, your partner may be a state-owned firm. Its goals can include jobs and policy, not only profit. Ask what it wants.' },
      { say: 'Politics turns into risk. Political risk is the chance that a political decision or event hurts the value of what you own abroad.' },
      {
        say: 'There are five kinds to learn. They are different problems with different cures.',
        board: {
          title: 'Five political risks',
          lines: [
            'Expropriation: the government takes assets (nationalization)',
            'Transfer: you cannot convert or move profits out',
            'Contract or rule change: new taxes, a license pulled',
            'Political violence: war, coups, riots, terrorism',
            'Sanctions: laws that forbid dealing with a country or firm',
          ],
        },
      },
      { say: 'Outright seizure is rare. Mexico took over foreign oil firms in 1938. Slow squeezes are common: a tax rises, a permit stalls. Sanctions hit anywhere.' },
      {
        say: 'You cannot predict a coup. But you can compare countries with the same checklist. A few sources help.',
        board: {
          title: 'Measuring risk',
          lines: [
            'Corruption Perceptions Index: 0 to 100, higher is cleaner',
            'World Bank governance indicators: rule of law, stability',
            'Country ratings from banks, insurers and agencies',
            'Then your own scorecard: factors, weights, scores',
          ],
        },
      },
      { say: 'In a scorecard you choose the factors that matter to your business. Then you weight them, score each country, and add up weight times score.' },
      {
        solve: {
          title: 'Score Country A',
          prompt: 'A firm weights three factors: rule of law 40%, political stability 30%, ability to move profits out 30%. Country A scores 6, 8 and 5 out of 10 (higher is safer). What is its weighted score?',
          answer: 6.3,
          tolerance: 0.05,
          unit: 'out of 10',
          hints: [
            'Multiply each score by its weight as a decimal: 6 × 0.40, 8 × 0.30, 5 × 0.30.',
            '2.4 + 2.4 + 1.5 = ?',
          ],
          solution: 'Rule of law 6 × 0.40 = 2.4. Stability 8 × 0.30 = 2.4. Profit transfer 5 × 0.30 = 1.5. Total = 2.4 + 2.4 + 1.5 = 6.3 out of 10.',
          after: 'One number. Now watch what it can hide.',
        },
      },
      {
        check: {
          ask: 'Country B scores 8, 4 and 6 on the same factors: 8 × 0.4 + 4 × 0.3 + 6 × 0.3 = 6.2. A scored 6.3. How should a manager read this?',
          replies: ['A is clearly the safer country', 'Ignore the weights and average the scores', 'Look at B’s 4: weak stability may matter more than the total'],
          right: 2,
          why: 'A gap of 0.1 is noise. A total can hide one weak factor that this firm cannot live with. Read the parts, not only the sum.',
        },
      },
      {
        say: 'You do not always walk away from risk. You manage it. Four tools cover most cases.',
        board: {
          title: 'Managing political risk',
          lines: [
            'Insure it: political risk insurance (MIGA, DFC)',
            'Share it: local partners and local lenders',
            'Stage it: invest in steps, keep the exit open',
            'Write it: contracts with international arbitration',
          ],
        },
      },
      { say: 'MIGA is part of the World Bank Group. DFC is a U.S. government agency. Both can insure against seizure, war and blocked currency transfer.' },
      {
        check: {
          ask: 'A firm fears it will not be allowed to convert its profits into dollars. Which tool targets exactly that?',
          replies: ['Political risk insurance that covers blocked transfer', 'A bigger advertising budget', 'Raising prices at home'],
          right: 0,
          why: 'Blocked transfer is a covered risk in political risk insurance. Advertising and home prices do nothing about a government’s rule on currency.',
        },
      },
      {
        note: {
          prompt: 'Pick one country you might one day do business in. Name the two political risks that worry you most there, and one way to reduce each.',
          example: 'Country: …  Risk 1: …  How I would reduce it: …',
        },
      },
      { pause: PAUSE },
      { say: 'Strong institutions, a clear picture of who is in charge, and a plan for each risk. That is how you go abroad with your eyes open.' },
    ],
    recap: [
      'Institutions are the rules of the game. Strong ones make contracts and property rights predictable.',
      'Most economies are mixed. In some sectors your partner may be a state-owned firm with other goals.',
      'Five political risks: expropriation, transfer limits, rule changes, violence and sanctions.',
      'A weighted scorecard compares countries, but read the parts, because a total can hide a weak factor.',
    ],
    words: [
      { term: 'institutions', means: 'the formal and informal rules that shape how people and firms behave' },
      { term: 'expropriation', means: 'a government taking over private property, often a foreign firm’s' },
      { term: 'political risk', means: 'the chance that politics reduces the value of a foreign investment' },
      { term: 'sanctions', means: 'legal limits on trade or dealings with a country, firm or person' },
      { term: 'state-owned enterprise', means: 'a company owned wholly or largely by a government' },
      { term: 'political risk insurance', means: 'cover against losses from seizure, war or blocked currency transfer' },
    ],
    homework: {
      deed: 'Score one country on a three-factor risk scorecard',
      how: 'Choose a country. Look up its Corruption Perceptions Index score and the U.S. State Department’s travel advisory level for it. Add one more factor of your own, like rule of law. Give each a weight, score the country out of 10, and write one sentence on what the total hides.',
      link: 'https://www.transparency.org/en/cpi',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ib301-3',
    title: 'Culture and legal systems abroad',
    minutes: 13,
    goals: [
      'Explain how culture shows up in buying, meetings and communication',
      'Tell common law from civil law and say what it means for a contract',
      'Name the key legal risks abroad: trademarks, bribery and product rules',
    ],
    steps: [
      {
        say: 'Welcome back. Today you learn that the same box, the same price and the same handshake can mean something different on the other side of a border.',
        board: {
          title: 'IB 301 · Lesson 3: Culture and law',
          lines: [
            'Culture: what is normal there',
            'Law: what is required there',
            'Both bind you. Only one has bailiffs.',
          ],
        },
      },
      { say: 'Marcus, our customs broker, says half his job is knowing one product is a different thing in every country. Same goods, different codes and rules.' },
      { say: 'Culture is a group’s shared values, beliefs and habits. It is a pattern, not a stereotype, and people vary. Treat it as a question, not an answer.' },
      {
        say: 'Here is where culture touches a business. Think of these as a checklist before you go.',
        board: {
          title: 'Where culture shows up',
          lines: [
            'Language: names, slogans, instructions',
            'Religion and custom: holidays, diet, dress, the work week',
            'Time: strict clock or flexible, fast deals or slow',
            'Communication: what is said versus what is meant',
            'Buying: who decides, haggling, brand loyalty',
          ],
        },
      },
      { say: 'Communication trips people most. Edward Hall split it two ways. In low-context cultures words carry the meaning, as in the U.S. and Germany.' },
      { say: 'In high-context cultures much meaning sits in the setting and the relationship, as often in Japan and Arab countries. A “yes” may mean “I hear you.”' },
      { say: 'Products bend to culture too. McDonald’s in India does not sell beef and runs a large vegetarian menu. The brand is the same. The food is not.' },
      {
        check: {
          ask: 'You pitch a partner in a high-context culture. They answer, “That would be difficult.” What is the best reading?',
          replies: ['It may be a polite no, so ask a follow-up question', 'An invitation to push harder', 'A technical problem to fix by Friday'],
          right: 0,
          why: 'In many high-context settings a direct “no” is rude, so refusals come softly. Ask what would make it possible. Their answer tells you where you really stand.',
        },
      },
      { say: 'Culture is custom. Law is a rule backed by force. Start with the two big families of law, because they change how contracts work.' },
      {
        say: 'Most legal systems are some mix of these, and the mix tells you what to expect in court.',
        board: {
          title: 'Legal systems',
          lines: [
            'Common law: judges’ past rulings are precedent',
            'U.S., U.K., Canada, Australia, India and more',
            'Civil law: a written code first, judges apply it',
            'France, Germany, Brazil, Japan, most of Europe and Latin America',
            'Religious and customary law matter in some places',
          ],
        },
      },
      { say: 'Common-law contracts often spell out everything, because courts follow the words. In civil-law places the code fills gaps, so contracts run shorter.' },
      {
        check: {
          ask: 'A U.S. firm’s 60-page contract meets a partner in a civil-law country who thinks it is overkill. What best explains the gap?',
          replies: ['The partner is hiding something', 'The partner is not serious about the deal', 'The partner’s code already covers many terms that U.S. contracts spell out'],
          right: 2,
          why: 'Where a civil code supplies standard terms, parties write less. Neither side is wrong. Ask a local lawyer what the code already says.',
        },
      },
      {
        say: 'Now the biggest legal trap for a brand: intellectual property. Rights are national, and the rules differ.',
        board: {
          title: 'Protecting a brand abroad',
          lines: [
            'A patent or trademark covers one country only',
            'Many countries give a trademark to the first to FILE',
            'The U.S. leans on who first USED the mark',
            'Register early in every market you plan to enter',
            'Treaties (Paris, Madrid) make filing easier, not automatic',
          ],
        },
      },
      {
        check: {
          ask: 'A U.S. brand has never sold in Country Z, where marks go to the first to file. A local trader files the brand’s name there first. Likely result?',
          replies: ['The U.S. registration automatically covers Country Z', 'The local trader may own the name there', 'Nothing, because famous names are always protected'],
          right: 1,
          why: 'Rights are national, and first to file wins in many places. A few countries protect “well-known marks,” but you cannot count on it. File before you ship.',
        },
      },
      { say: 'Next, bribery. The U.S. Foreign Corrupt Practices Act of 1977 makes it a crime to pay a foreign official to win business, even through an agent.' },
      { say: 'The U.K. has a Bribery Act of 2010. Fines and prison are real. Product rules matter too: the EU requires a CE mark on many goods, toys to machines.' },
      {
        lab: {
          title: 'A sales contract arrives',
          at: 2,
          intro: 'Come to the manifest desk. A contract for forty pallets of chairs just came in, and Marcus wants you to read it before anyone signs.',
          steps: [
            {
              do: 'Read who is selling and who is buying',
              see: 'A U.S. furniture maker sells forty pallets of chairs to a buyer in Germany. Both countries have joined a UN treaty on sales of goods, the CISG.',
            },
            {
              do: 'Look for a governing-law clause',
              ask: 'The contract names no governing law. The CISG applies unless the parties opt out. What does that mean here?',
              replies: ['The treaty likely governs the sale by default', 'Only U.S. state law can apply', 'No law applies until a court picks one'],
              right: 0,
              why: 'A sale of goods between businesses in two member countries falls under the CISG unless they exclude it. Many contracts name a law, or opt out on purpose.',
            },
            {
              do: 'Find the dispute clause',
              see: 'It says disputes go to arbitration in a neutral city under published rules. It names the rules, the city and the language of the hearing.',
            },
            {
              do: 'Ask Marcus why arbitration',
              ask: 'Why do cross-border contracts often pick arbitration over a court?',
              replies: ['Arbitrators always side with the seller', 'An award is easier to enforce abroad than a court judgment', 'Courts refuse all foreign cases'],
              right: 1,
              why: 'The 1958 New York Convention, joined by more than 160 countries, makes courts enforce foreign arbitration awards. Court judgments have no treaty that wide.',
            },
          ],
          record: 'In your own words: name two things a cross-border contract should say about law and disputes.',
          after: 'Lawyers write these clauses. You will be the one who knows to ask for them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does registering a trademark early matter when you plan to sell in a new country?',
          look: ['national', 'first to file', 'register', 'country'],
          model: 'A trademark covers one country only, and many countries give it to whoever files first. If you wait, someone else can register your name there. Registering early in each market protects the brand.',
        },
      },
      { pause: PAUSE },
      { say: 'Ask about the custom, then check the law. A good manager does both before the first shipment leaves the dock.' },
    ],
    recap: [
      'Culture is a pattern of what is normal: language, custom, time, communication and buying habits.',
      'Common law follows precedent and tends to long contracts. Civil law starts from a written code.',
      'Trademarks and patents are national. In many countries the first to file owns the mark.',
      'Bribing a foreign official is a crime under the FCPA. Cross-border contracts name a law and a way to settle disputes.',
    ],
    words: [
      { term: 'high-context culture', means: 'one where much of the meaning is carried by the setting and the relationship' },
      { term: 'common law', means: 'a legal system built on judges’ past decisions, called precedent' },
      { term: 'civil law', means: 'a legal system built on written codes that judges apply' },
      { term: 'first to file', means: 'a rule giving a trademark to whoever registers it first' },
      { term: 'FCPA', means: 'the U.S. Foreign Corrupt Practices Act, which bans bribing foreign officials' },
      { term: 'arbitration', means: 'settling a dispute by a private judge or panel instead of a court' },
    ],
    homework: {
      deed: 'Read the rules of one market before you “sell” there',
      how: 'Pick a product and a country. Open that country’s Country Commercial Guide and write five lines: one on language or etiquette, one legal requirement for your product, one on trademarks, one risk and one thing that surprised you.',
      link: 'https://www.trade.gov/country-commercial-guides',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ib301-4',
    title: 'Global firms: forms and organization',
    minutes: 13,
    goals: [
      'Tell a parent, subsidiary and branch apart and say when each is used',
      'Place a firm on the pull between global integration and local fit',
      'Match one of four structures to a firm’s situation',
    ],
    steps: [
      {
        say: 'Welcome back. You know why firms go abroad and what they face there. Today: what the firm itself looks like once it has.',
        board: {
          title: 'IB 301 · Lesson 4: Global firms',
          lines: [
            'The forms a firm takes abroad',
            'The pull: one world versus many markets',
            'The structures that hold it together',
          ],
        },
      },
      { say: 'Hadiza says pallets go heavy at the bottom, labeled outward. A global firm is stacked the same way: weight where it holds, labels you can read.' },
      { say: 'A multinational enterprise is a firm that owns and controls operations in more than one country. That is FDI from Lesson 1, made permanent.' },
      {
        say: 'Abroad, a firm can take a few legal shapes. They are not the same, and the choice has teeth.',
        board: {
          title: 'Forms abroad',
          lines: [
            'Parent: the home firm that owns and controls',
            'Subsidiary: a separate local company the parent owns',
            'Branch: part of the parent itself, not a new company',
            'Representative office: a presence that liaises, not sells',
            'Affiliate or joint venture: partly owned with a partner',
          ],
        },
      },
      { say: 'In most places a subsidiary is its own company, so its debts and lawsuits generally stop there. A branch is the parent, so the parent is on the hook.' },
      {
        check: {
          ask: 'A U.S. firm wants a legal wall between its home assets and a risky venture abroad. Which form helps most?',
          replies: ['A branch', 'A separate local subsidiary', 'A representative office'],
          right: 1,
          why: 'A subsidiary is a separate company, so claims generally stop at it, though a parent’s guarantees and local law can change that. A branch is the parent.',
        },
      },
      {
        say: 'Every global firm feels two pressures at once. They pull in opposite directions, and the whole subject lives in that tension.',
        board: {
          title: 'The two pressures',
          lines: [
            'Global integration: one product, big scale, low cost',
            'Local responsiveness: tastes, rules and rivals differ',
            'More of one usually means less of the other',
          ],
        },
      },
      {
        say: 'Where a firm sits on those two pressures suggests a strategy. Scholars Bartlett and Ghoshal named four.',
        board: {
          title: 'Four strategies',
          lines: [
            'International: take the home playbook abroad',
            'Multidomestic: run each country on its own, tailored',
            'Global: one standard product, run from the center',
            'Transnational: global scale and local fit together',
          ],
        },
      },
      { say: 'A chipmaker sells nearly the same chip everywhere, and scale cuts cost: global. A food firm that changes recipes by country leans multidomestic.' },
      {
        check: {
          ask: 'A firm’s product varies a lot by country in taste and rules, and bigger scale saves little. Which strategy fits best?',
          replies: ['Multidomestic', 'Global', 'International, selling the home product unchanged'],
          right: 0,
          why: 'Strong local differences and weak scale gains favor tailoring each market. A global strategy needs scale to pay, and a pure international one ignores local needs.',
        },
      },
      { say: 'Transnational sounds best, but it is the hardest to run. It needs both scale and local fit. Most firms lean one way and borrow from the other.' },
      {
        say: 'Strategy needs a structure: who reports to whom. Four layouts are common.',
        board: {
          title: 'Four structures',
          lines: [
            'International division: all foreign business in one unit',
            'Worldwide product divisions: each line runs the world',
            'Geographic areas: each region runs every product',
            'Matrix: two bosses, one for product and one for region',
          ],
        },
      },
      { say: 'Fit matters. New exporter: an international division. Many products, small regional gaps: product divisions. Big gaps: geographic areas. Both: matrix.' },
      { say: 'A matrix reaches both goals but slows decisions, because people answer to two bosses. Many firms pick one main axis and add light links for the other.' },
      {
        lab: {
          title: 'Stack the firm: Cormorant Tools',
          at: 1,
          intro: 'Come to the crates and pallets. Each crate is a unit of Cormorant Tools, a made-up firm. Let’s stack them to fit its situation.',
          steps: [
            {
              do: 'Read the labels on the crates',
              see: 'Cormorant sells hand tools, power tools and garden tools in 30 countries. They are nearly identical everywhere. One big plant makes them cheaply, and only manuals and packaging change.',
            },
            {
              do: 'Place Cormorant on the two pressures',
              ask: 'Which pressure is stronger for Cormorant?',
              replies: ['Global integration', 'Local responsiveness'],
              right: 0,
              why: 'A near-identical product and big savings from one plant put integration first. Local manuals and packaging are a small adjustment.',
            },
            {
              do: 'Choose how to stack the units',
              ask: 'Three product lines, few regional differences. Which structure fits?',
              replies: ['Geographic areas', 'Worldwide product divisions', 'An international division'],
              right: 1,
              why: 'With distinct lines and little regional difference, let each line run worldwide to protect its scale. Regions matter less here.',
            },
            {
              do: 'Cormorant buys a rival in Brazil',
              see: 'The Brazilian maker comes with its own stores, brand and suppliers. Its buyers want different sizes and prices. The one-world model starts to strain.',
            },
            {
              do: 'Decide what to leave local',
              ask: 'Which decision should Cormorant most likely leave to the Brazil unit?',
              replies: ['The design of the core hand tools', 'Its choice of global supplier', 'Store formats, local sizes and pricing'],
              right: 2,
              why: 'Local knowledge counts most where customers are touched: stores, sizes, prices. Core design and bulk buying gain from staying central.',
            },
          ],
          record: 'In your own words: which decisions would you keep at headquarters, and which would you hand to a country manager?',
          after: 'Firms rebalance this every few years. There is no permanent answer, only a fit for now.',
        },
      },
      {
        note: {
          prompt: 'Pick a company you know that sells in many countries. Which of the four strategies does it seem to follow, and what is your evidence?',
          example: 'Company: …  Strategy: …  Evidence: …',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole map: why they go, what they face, and how they are built. Next you can ask where, and how, to go in.' },
    ],
    recap: [
      'A multinational owns and controls operations in more than one country. A subsidiary is a separate company, a branch is part of the parent.',
      'Two pressures pull on every global firm: global integration for cost, local responsiveness for fit.',
      'The four strategies are international, multidomestic, global and transnational.',
      'The four structures are an international division, product divisions, geographic areas and a matrix.',
    ],
    words: [
      { term: 'multinational enterprise', means: 'a firm that owns and controls operations in more than one country' },
      { term: 'subsidiary', means: 'a separate local company owned by a parent firm' },
      { term: 'branch', means: 'a foreign office or unit that is part of the parent, not a separate company' },
      { term: 'global integration', means: 'running operations as one worldwide system to gain scale and cut cost' },
      { term: 'local responsiveness', means: 'adapting products and decisions to each country’s conditions' },
      { term: 'matrix structure', means: 'an organization where people report to two bosses, such as product and region' },
    ],
    homework: {
      deed: 'Read how a real multinational is organized',
      how: 'Pick a large U.S. company you know. On the SEC’s EDGAR site, open its latest annual report (10-K). Find Exhibit 21, its list of subsidiaries, and count the countries. Then find the note on segments and decide if it splits itself by product or by region.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },
];

export const EXAM = [
  {
    ask: 'In one hour Mara can make 10 bags or 5 hats. Nell can make 6 bags or 2 hats. Who has the comparative advantage in hats?',
    replies: ['Nell, because she is slower overall', 'Neither, since Mara is faster at both', 'Mara, because a hat costs her only 2 bags', 'Nell, because a hat costs her 3 bags'],
    right: 2,
    why: 'Mara gives up 10 ÷ 5 = 2 bags per hat. Nell gives up 6 ÷ 2 = 3 bags. The lower cost wins, even though Mara is faster at both.',
  },
  {
    ask: 'A buyer in a civil-law country finds a short contract fine. What is the likeliest reason?',
    replies: ['Civil law bans long contracts', 'The code already supplies many standard terms', 'Contracts are not enforced there', 'Judges there ignore written terms'],
    right: 1,
    why: 'In civil-law systems, a written code fills gaps, so contracts spell out less. A common-law contract often lists terms because courts follow its words.',
  },
  {
    ask: 'A pension fund buys 2% of the shares of a foreign company to earn a return. What is this?',
    replies: ['Portfolio investment', 'Foreign direct investment', 'A tariff', 'Market-seeking investment'],
    right: 0,
    why: 'A small stake held for return, with no control, is portfolio investment. FDI is a lasting, controlling stake, often counted from 10% of the voting shares.',
  },
  {
    ask: 'A government tells foreign firms they may no longer send profits out of the country. Which political risk is this?',
    replies: ['Expropriation', 'Political violence', 'Sanctions', 'A transfer restriction'],
    right: 3,
    why: 'Blocking profits from leaving is a transfer restriction. Expropriation is a taking of assets, and sanctions are laws forbidding dealings with a country or firm.',
  },
  {
    ask: 'Weights: stability 50%, rule of law 30%, transfer 20%. A country scores 8, 5 and 5 (out of 10). What is its weighted score?',
    replies: ['6.0', '6.5', '7.5', '5.4'],
    right: 1,
    why: '8 × 0.5 = 4.0, 5 × 0.3 = 1.5, and 5 × 0.2 = 1.0. The total is 6.5. Multiply each score by its weight, then add.',
  },
  {
    ask: 'Your partner in a high-context culture says, “We will study it carefully.” You asked for a signed deal today. What is the safest reading?',
    replies: ['The deal is nearly signed', 'It may not be agreed, so ask what would help', 'They need a faster courier', 'They are insulting you'],
    right: 1,
    why: 'In high-context settings, softness often signals doubt. Ask what would make it work and listen for the answer. Do not read it as yes.',
  },
  {
    ask: 'A U.S. snack brand plans to enter Country Q, where marks go to the first to file. What should it do before shipping?',
    replies: ['Wait until sales are strong', 'Rely on its U.S. registration', 'Register its trademark in Country Q', 'Change the brand name later'],
    right: 2,
    why: 'Trademark rights are national. In first-to-file countries, a late filer can lose the name, so register in each target country before launch.',
  },
  {
    ask: 'A U.S. firm’s local agent offers to pay an official so the firm wins a government contract. What does the FCPA say?',
    replies: ['It is fine if the agent pays, not the firm', 'It is fine if the payment is small', 'It is fine if it is a local custom', 'It is a crime, even through an agent'],
    right: 3,
    why: 'The FCPA bans paying foreign officials to win or keep business, including through agents. Its narrow exception for small routine-service payments never covers winning a contract.',
  },
  {
    ask: 'A firm sells one standard product worldwide from a few big plants, with almost no local changes. Which strategy is this?',
    replies: ['Multidomestic', 'Global', 'International', 'Transnational'],
    right: 1,
    why: 'One standard product run from the center for scale is the global strategy. Multidomestic tailors each market, and transnational tries to do both.',
  },
  {
    ask: 'A firm has several product lines sold worldwide and strong differences between regions. It wants both views in charge. Which structure fits?',
    replies: ['Matrix', 'International division', 'Branch office', 'Worldwide product divisions only'],
    right: 0,
    why: 'A matrix gives each person a product boss and a region boss. It fits when both matter, but it slows decisions and needs clear rules.',
  },
];
