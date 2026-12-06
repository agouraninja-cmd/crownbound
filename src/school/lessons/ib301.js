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
              see: 'Y now makes 4 radios and no shirts. The world still wants its 6 radios, so X must make the other 2 itself.',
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

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ib301-5',
    title: 'Practice: tariffs and landed cost',
    minutes: 13,
    goals: [
      'Work out the landed cost of an import, line by line',
      'Tell a U.S.-style customs value from a CIF value, and the duty each gives',
      'Catch the common mistakes on an import’s paperwork before customs does',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the ideas. Now we practice them on real paperwork, until you can do them without me.',
        board: {
          title: 'IB 301 · Lesson 5: Tariffs and landed cost',
          lines: [
            'Unit 2: Practice',
            'Today: what an import really costs at your door',
            'A worked example, then yours, then one alone',
          ],
        },
      },
      { say: 'A buyer who looks only at the supplier’s price is in for a shock. Freight, insurance, duty and fees all land on top of it.' },
      {
        say: 'Landed cost is everything it takes to get the goods to your door, ready to sell.',
        board: {
          title: 'Landed cost',
          lines: [
            'Product cost: the price on the invoice',
            '+ international freight and insurance',
            '+ duty (rate × customs value)',
            '+ customs broker and government fees',
            '+ inland delivery to your door',
          ],
        },
      },
      { say: 'The duty rate comes from the tariff schedule. Every product has a code in the Harmonized System, kept by the World Customs Organization.' },
      {
        say: 'The first six digits of that code are shared by nearly every country. Each country adds digits of its own; the U.S. uses ten.',
        board: {
          title: 'Codes and values',
          lines: [
            'HS code: 6 digits, shared worldwide',
            'U.S. HTS code: 10 digits, published by the USITC',
            'U.S. customs value: price paid, without intl. freight',
            'EU and most others: CIF = goods + freight + insurance',
          ],
        },
      },
      { say: 'That last line trips people up. The same shipment owes different duty in different countries, because the base is different.' },
      {
        check: {
          ask: 'You import goods worth $10,000, with $1,000 of freight and insurance. Duty is 5%. What duty is owed where goods are valued on a CIF basis?',
          replies: ['$500', '$550', '$1,050', '$50'],
          right: 1,
          why: 'CIF value = $10,000 + $1,000 = $11,000, and 5% of that is $550. A country that leaves freight out, as the U.S. generally does, would charge 5% of $10,000: $500.',
        },
      },
      {
        say: 'Here is a worked example: 2,000 desk lamps from Vietnam into the U.S., at $10 each.',
        board: {
          title: 'Worked: 2,000 lamps into the U.S.',
          lines: [
            'Goods: 2,000 × $10 = $20,000',
            'Freight $1,800 + insurance $200 = $2,000',
            'Duty: 6% × $20,000 = $1,200 (rate assumed)',
            'Broker and fees $300 · trucking $500',
            'Landed: $24,000, or $12.00 a lamp',
          ],
        },
      },
      { say: 'Look at the per-lamp number. The supplier said $10, but the lamp really costs $12. Price the shelf from $12, or your margin vanishes.' },
      {
        lab: {
          title: 'Checking the papers on a pallet',
          at: 1,
          intro: 'Come to the crates. A pallet of those lamps has landed, and the broker wants the papers checked before customs sees them.',
          steps: [
            {
              do: 'Read the carton marks',
              see: 'Each carton reads MADE IN VIETNAM, 50 lamps, 12 kg. Hadiza counts 40 cartons: 2,000 lamps, just as the packing list says.',
            },
            {
              do: 'Check the commercial invoice',
              ask: 'The invoice shows $20,000 for the lamps and $1,800 for ocean freight. For U.S. duty, which value is usually used?',
              replies: ['$20,000, the price paid for the goods', '$21,800, goods plus freight', '$1,800, the freight alone'],
              right: 0,
              why: 'The U.S. values imports at the price paid, which generally leaves out international freight and insurance. The EU and many others add them in: the CIF value.',
            },
            {
              do: 'Look up the tariff code',
              see: 'Marcus finds a 10-digit U.S. code. Its first six digits are the HS code almost every country uses; the last four are U.S. detail that sets the rate.',
            },
            {
              do: 'Read the second invoice',
              ask: 'A second invoice lists only “goods, assorted, $5,000.” What is wrong?',
              replies: ['Nothing; customs accepts it', 'It is too vague to classify and value', 'The amount is too small to declare'],
              right: 1,
              why: 'Customs needs a clear description, quantity and value for each item. A vague invoice brings holds, inspections and penalties. Ask the supplier for a proper one.',
            },
          ],
          record: 'Write the three things on an invoice that customs needs for each item.',
          after: 'Brokers catch these every day. A clean invoice is the cheapest way to clear customs fast.',
        },
      },
      {
        solve: {
          title: 'Landed cost of a backpack',
          prompt: 'You import 500 backpacks at $16 each into the U.S. Freight is $900, insurance $100, duty is 10% of the goods’ value, and broker and fees are $200. What is the landed cost per backpack?',
          answer: 20,
          unit: 'dollars',
          hints: [
            'Goods: 500 × $16. The U.S. charges duty on the goods, not the freight.',
            'Goods $8,000, duty $800. Add 900 + 100 + 200, then divide by 500.',
          ],
          solution: 'Goods 500 × $16 = $8,000. Duty 10% × $8,000 = $800. Total 8,000 + 900 + 100 + 800 + 200 = $10,000. $10,000 ÷ 500 = $20.00 a backpack.',
          after: 'Twenty dollars, not sixteen. That four-dollar gap is where import margins go to die.',
        },
      },
      { say: 'Check yours the way a broker would. Does each line make sense, and is the total above the price you paid? It always must be.' },
      { say: 'Now one more on your own, in a country that values goods on a CIF basis.' },
      {
        solve: {
          title: 'Duty on a CIF basis',
          prompt: 'The same 500 backpacks go instead to a country that charges 10% duty on the CIF value. Goods are $8,000, freight $900 and insurance $100. What duty is owed?',
          answer: 900,
          unit: 'dollars',
          hints: [
            'CIF value = goods + freight + insurance.',
            'CIF is $9,000. Take 10% of it.',
          ],
          solution: 'CIF = 8,000 + 900 + 100 = $9,000. Duty = 10% × $9,000 = $900, which is $100 more than in the U.S. for the same box.',
        },
      },
      {
        say: 'Now the mistakes I saw most at the dock.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Leaving freight or fees out of landed cost',
            'The wrong code, so the wrong duty rate',
            'Duty on the wrong base: price paid vs CIF',
            'A vague invoice: “goods, assorted”',
            'Missing the extra duties on some origins',
          ],
        },
      },
      { say: 'That last one matters now. The U.S. adds extra tariffs on some goods from some countries, on top of the schedule. Always check the current rules.' },
      {
        check: {
          ask: 'Your landed cost comes out lower than the invoice price. What does that tell you?',
          replies: ['Duty was refunded', 'You made an error: landed cost is never below the price paid', 'The supplier gave a discount', 'Freight was free'],
          right: 1,
          why: 'Landed cost is the price plus everything on top, so it cannot be lower than the price paid. If it is, a line was subtracted or left out. Check each one.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of landed cost, and one quick way to check your own total.',
          example: 'Price, freight and insurance, duty, fees, inland. Check: the total is never below the price.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice reading a country’s risk from real data, not from numbers I hand you.' },
    ],
    recap: [
      'Landed cost = price + freight and insurance + duty + fees + inland delivery. Price your goods from it, not from the invoice.',
      'HS codes share six digits worldwide; the U.S. HTS uses ten. The code sets the duty rate.',
      'The U.S. generally charges duty on the price paid; the EU and many others on the CIF value.',
      'Check the total is above the price, the invoice is specific, and any extra duties on the origin.',
    ],
    words: [
      { term: 'landed cost', means: 'the full cost of getting imported goods to your door: price, freight, insurance, duty, fees and delivery' },
      { term: 'Harmonized System', means: 'the worldwide product code list, kept by the World Customs Organization, that tariffs are set by' },
      { term: 'HTS code', means: 'the 10-digit U.S. tariff code for a product, built on its 6-digit HS code' },
      { term: 'customs value', means: 'the value of imported goods that the duty rate is applied to' },
      { term: 'CIF', means: 'cost, insurance and freight: goods plus shipping and insurance to the port of arrival' },
      { term: 'customs broker', means: 'a licensed specialist who files import entries and pays duties on behalf of importers' },
    ],
    homework: {
      deed: 'Work out the landed cost of one imported product',
      how: 'Pick something you own that was made abroad. Search the U.S. Harmonized Tariff Schedule for it and note its code and general duty rate (extra tariffs may apply). Assume an order of 500, freight of 10% of the price and $150 in fees. Work out the landed cost per unit on paper or in a sheet.',
      link: 'https://hts.usitc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ib301-6',
    title: 'Practice: country risk from real data',
    minutes: 13,
    goals: [
      'Find a country’s governance and corruption scores in free public sources',
      'Put scores from different sources on one 0–10 scale and weigh them',
      'Test whether a ranking survives different weights before you report it',
    ],
    steps: [
      {
        say: 'In lesson 2 you scored two countries with numbers I gave you. Today you find the numbers yourself, from sources anyone can check.',
        board: {
          title: 'IB 301 · Lesson 6: Risk from real data',
          lines: [
            'Real sources, free and public',
            'Every score on one scale',
            'Test whether the answer survives new weights',
          ],
        },
      },
      {
        say: 'Four free sources cover most of what a first look needs.',
        board: {
          title: 'Free, trusted sources',
          lines: [
            'World Bank Worldwide Governance Indicators (WGI)',
            'Transparency International’s Corruption Perceptions Index',
            'IMF World Economic Outlook: growth, inflation, debt',
            'U.S. State Department travel advisories, levels 1–4',
          ],
        },
      },
      { say: 'The WGI rate six areas, such as political stability and the rule of law. Each comes as an estimate from about −2.5 to 2.5, and as a percentile rank.' },
      { say: 'The Corruption Perceptions Index runs from 0, highly corrupt, to 100, very clean. On both sources, higher is better.' },
      {
        say: 'The first job is one scale. Our scorecard runs 0 to 10, so convert each number before you weigh it.',
        board: {
          title: 'Put it on a 0–10 scale',
          lines: [
            'A 0–100 score or percentile: divide by 10',
            'A WGI estimate (−2.5 to 2.5): add 2.5, then × 2',
            'If higher is worse (inflation): 10 − score',
            'Write the year beside every number',
          ],
        },
      },
      { say: 'A worked case. Country C has a stability percentile of 70, a rule of law estimate of 0.5, and a corruption index of 45.' },
      {
        say: 'Convert each, weigh them 40, 30 and 30 as before, and add.',
        board: {
          title: 'Worked: Country C',
          lines: [
            'Stability: 70 ÷ 10 = 7.0 → × 0.4 = 2.80',
            'Rule of law: (0.5 + 2.5) × 2 = 6.0 → × 0.3 = 1.80',
            'Corruption: 45 ÷ 10 = 4.5 → × 0.3 = 1.35',
            'Total: 5.95 out of 10',
          ],
        },
      },
      {
        solve: {
          title: 'Score Country D',
          prompt: 'Country D has a stability percentile of 55, a rule of law estimate of −0.5 and a corruption index of 62. Weigh them 40, 30 and 30. What is its score out of 10?',
          answer: 5.26,
          tolerance: 0.01,
          hints: [
            'Convert first: 55 → 5.5; (−0.5 + 2.5) × 2 → 4.0; 62 → 6.2.',
            '5.5 × 0.4 = 2.2, 4.0 × 0.3 = 1.2, 6.2 × 0.3 = 1.86. Add them.',
          ],
          solution: 'Stability 55 ÷ 10 = 5.5 × 0.4 = 2.20. Rule of law (−0.5 + 2.5) × 2 = 4.0 × 0.3 = 1.20. Corruption 62 ÷ 10 = 6.2 × 0.3 = 1.86. Total 2.20 + 1.20 + 1.86 = 5.26.',
          after: 'Right. Show that working beside the score, so a reader can check every number.',
        },
      },
      { say: 'Good. Keep the working beside the score, the way you just did. A number nobody can trace is a number nobody should trust.' },
      {
        check: {
          ask: 'A source rates inflation risk 0–10, where 10 is the worst. A country scores 7. What goes on your scorecard, where higher is safer?',
          replies: ['7', '3', '0.7', '17'],
          right: 1,
          why: 'Flip it: 10 − 7 = 3. Forget to, and a high-inflation country looks safer than it is. It is one of the most common scorecard errors.',
        },
      },
      { say: 'Now the step most people skip. Change the weights, and see whether your answer still stands.' },
      { say: 'In lesson 2, A beat B, 6.3 to 6.2, at weights of 40, 30 and 30. But weights are a judgment. What if stability matters most to us?' },
      {
        solve: {
          title: 'New weights for Country B',
          prompt: 'Country B scored 8 on stability, 4 on rule of law and 6 on transfer risk. Weigh them 60, 20 and 20 instead. What is its score?',
          answer: 6.8,
          tolerance: 0.01,
          hints: [
            'Multiply each score by its new weight: 0.6, 0.2 and 0.2.',
            '8 × 0.6 = 4.8, 4 × 0.2 = 0.8, 6 × 0.2 = 1.2. Add them.',
          ],
          solution: '8 × 0.6 = 4.8, 4 × 0.2 = 0.8, 6 × 0.2 = 1.2. Total 6.8. Country A at the same weights: 6 × 0.6 + 8 × 0.2 + 5 × 0.2 = 6.2.',
        },
      },
      { say: 'A now scores 6.2, so B wins. A gap of 0.1 was never a finding. Tell your reader the ranking turns on the weights.' },
      {
        say: 'Here are the other mistakes to catch in your own work.',
        board: {
          title: 'Check your scorecard',
          lines: [
            'Old data: is every number from the latest year?',
            'One source only: does a second one agree?',
            'Counting one thing twice: violence and stability',
            'A close score reported as a clear winner',
          ],
        },
      },
      {
        check: {
          ask: 'Country E scores 6.4 and Country F 6.3. With other fair weights, F comes first. How should you report it?',
          replies: ['E is the safer country', 'F is the safer country', 'Too close to call: it depends on the weights', 'Rule both countries out'],
          right: 2,
          why: 'When fair weights flip the order, the gap is smaller than your uncertainty. Say it is close, name what it turns on, and let the reader weigh it.',
        },
      },
      {
        explain: {
          ask: 'Explain why you rescale every source before weighing it, and why you try other weights before reporting.',
          look: ['scale', 'compare', 'weights', 'close'],
          model: 'Sources use different scales, so a 45 and a 0.5 cannot be added until both are on 0 to 10. Weights are a judgment, so if a fair change flips the ranking, the result is too close to call, and the reader should know.',
        },
      },
      { pause: PAUSE },
      { say: 'A score is only a start. Next time we read the terms of a real deal abroad, clause by clause.' },
    ],
    recap: [
      'The World Bank WGI, the Corruption Perceptions Index, the IMF and State Department advisories are free, trusted starting points.',
      'Put every number on one 0–10 scale before weighing: divide, shift and stretch, or flip it if higher is worse.',
      'Show your working and the year of every number, so anyone can check it.',
      'Try other fair weights. If the order flips, report it as close, not as a winner.',
    ],
    words: [
      { term: 'Worldwide Governance Indicators', means: 'World Bank ratings of six areas of governance, such as stability and rule of law, for about 200 economies' },
      { term: 'Corruption Perceptions Index', means: 'Transparency International’s yearly 0–100 score of how corrupt each country’s public sector is seen to be' },
      { term: 'percentile rank', means: 'the share of countries a country scores above, from 0 to 100' },
      { term: 'normalize', means: 'convert numbers from different scales onto one common scale' },
      { term: 'sensitivity test', means: 'changing an assumption, such as a weight, to see if the answer changes' },
    ],
    homework: {
      deed: 'Score two real countries and test your weights',
      how: 'Pick two countries. From the World Bank WGI, note each one’s political stability percentile and rule of law estimate; from the Corruption Perceptions Index, its latest score. Convert to 0–10, weigh 40/30/30, then 60/20/20. Write the year of each number and whether the order flips.',
      link: 'https://www.worldbank.org/en/publication/worldwide-governance-indicators',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ib301-7',
    title: 'Practice: the terms of a deal abroad',
    minutes: 14,
    goals: [
      'Read an Incoterms rule and say who pays and when the risk passes',
      'Check a contract for governing law, disputes, force majeure and payment',
      'Ask a partner abroad for changes in a way that keeps the deal warm',
    ],
    steps: [
      {
        say: 'In lesson 3 you met Marcus’s contract. Today you read one the way a buyer’s team does, clause by clause, and catch what costs money.',
        board: {
          title: 'IB 301 · Lesson 7: The terms of a deal',
          lines: [
            'Who pays for what, and when the risk moves',
            'Which law, and where disputes are settled',
            'What happens when the world gets in the way',
          ],
        },
      },
      { say: 'Start with delivery. Most sales abroad name an Incoterms rule, written by the International Chamber of Commerce. The current set is Incoterms 2020.' },
      {
        say: 'Each rule says who pays which costs, and the moment the risk of loss passes from seller to buyer.',
        board: {
          title: 'Five Incoterms you will see',
          lines: [
            'EXW: the buyer collects at the seller’s door',
            'FCA: the seller hands goods to the buyer’s carrier',
            'FOB: risk passes once the goods are on the ship',
            'CIF: seller pays freight and insurance to the port',
            'DDP: seller delivers to the buyer, duty paid',
          ],
        },
      },
      { say: 'Here is the trap. Under CIF the seller pays freight to your port, but the risk passed to you when the goods were loaded at the start.' },
      {
        check: {
          ask: 'Goods are sold CIF Rotterdam. The ship sinks halfway there. Who bears the loss?',
          replies: ['The seller, who paid the freight', 'The buyer, since the risk passed at loading', 'The shipping line, always', 'Nobody: the sale is canceled'],
          right: 1,
          why: 'Under CIF, the risk passes to the buyer once the goods are on board at the port of shipment. The buyer then claims on the insurance the seller bought.',
        },
      },
      { say: 'Another common mistake: FOB and CIF are meant for sea and inland waterways. For goods in containers, the ICC suggests FCA or CIP instead.' },
      { say: 'Next, the law. A sale of goods between firms in member countries falls under the UN sales treaty, the CISG, unless the contract opts out.' },
      {
        say: 'The U.S. is a member. So a careful contract says plainly which law governs, and how disputes are settled.',
        board: {
          title: 'Law and disputes',
          lines: [
            'Governing law: which country’s law applies',
            'Forum: which courts, or arbitration where',
            'CISG applies unless the contract excludes it',
            'Arbitral awards: enforced in 170+ countries',
            '(under the New York Convention of 1958)',
          ],
        },
      },
      { say: 'That treaty is why Marcus prefers arbitration. A court’s ruling can be hard to enforce abroad. An arbitral award usually is not.' },
      { say: 'Read every clause as if the deal has gone wrong. That is the only time anybody reads a contract closely.' },
      {
        lab: {
          title: 'Marking up a sales contract',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has a new contract for tools from Shanghai. Pen in hand, let us mark it up before we sign.',
          steps: [
            {
              do: 'Read the delivery clause',
              ask: 'It says “FOB Shanghai,” but the goods are sealed into containers at an inland depot. What would you suggest?',
              replies: ['Keep FOB, since it is standard', 'Use FCA, which fits a container handover', 'Use EXW, so the seller does more'],
              right: 1,
              why: 'Containers change hands before they reach the ship, so FOB leaves a gap in who bears the risk. FCA fits that handover. EXW would make the buyer do more, not less.',
            },
            {
              do: 'Read the law and dispute clauses',
              see: 'There are none. Marcus circles the gap: if it goes wrong, nobody knows which law applies or where to bring a claim.',
            },
            {
              do: 'Read the force majeure clause',
              see: 'It excuses delay for “war, flood, fire or strike” but not an epidemic or a port closure. Marcus adds both, and a duty to give notice within 10 days.',
            },
            {
              do: 'Read the payment clause',
              ask: 'Payment: 100% in advance, by wire, to an account in a third country. What is the biggest worry?',
              replies: ['The buyer carries all the risk, and that account is a red flag', 'The seller is too exposed', 'Nothing: wires are always safe'],
              right: 0,
              why: 'Paying everything up front leaves the buyer nothing if the goods never come, and an account in a third country is a classic fraud sign. Confirm it by phone, on a number you already have.',
            },
          ],
          record: 'List the three clauses you would change first, and why.',
          after: 'That markup is real work. Buyers and their lawyers do exactly this before every big order.',
        },
      },
      { say: 'Now culture. You will send these changes to the seller. How you ask decides whether they agree.' },
      {
        say: 'Low-context partners want the change stated plainly. High-context partners also want the relationship kept, and room to say yes gracefully.',
        board: {
          title: 'Asking for changes across cultures',
          lines: [
            'Lead with the shared goal: a deal that lasts',
            'Ask, don’t accuse: “Could we add…?”',
            'Give the reason in one line',
            'Offer a call; the answer may come there',
          ],
        },
      },
      {
        code: {
          title: 'Asking for two changes',
          kind: 'write',
          prompt: 'Write a short, courteous email to the seller, Ms. Lin, asking for two changes: FCA in place of FOB, and a governing law clause with arbitration.',
          starter: 'Your contract is wrong. You must change FOB and add a law clause. This is unacceptable.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Asks for FCA', uses: '\\bFCA\\b' },
            { name: 'Asks for governing law or arbitration', uses: 'arbitrat|governing law', flags: 'i' },
            { name: 'No orders or blame', lacks: 'you must|unacceptable|wrong', flags: 'i' },
          ],
          hints: [
            'Open with thanks and the shared goal, then ask each change as a question with its reason.',
            'Try “Could we use FCA Shanghai in place of FOB, since the containers are handed over inland?” Then offer a call.',
          ],
          solution: 'Dear Ms. Lin, thank you for the draft contract; we are glad to be working with you. We would like to ask for two small changes. Could we use FCA Shanghai in place of FOB, since the containers are handed over at the inland depot? Could we also add a governing law clause, with arbitration in Singapore, so any dispute has a clear path? We would be happy to talk both through on a call this week. Best regards, Sam',
          review: 'Courteous and specific: it names each clause, the change wanted and why, asks rather than orders, and offers a call.',
          after: 'Specific and kind. You named each clause, the change and the reason. That is how changes get accepted.',
        },
      },
      {
        check: {
          ask: 'Which part of a sales contract tells you when the risk of loss moves to the buyer?',
          replies: ['The governing law clause', 'The Incoterms rule in the delivery terms', 'The force majeure clause', 'The payment clause'],
          right: 1,
          why: 'The Incoterms rule sets who pays which costs and where the risk passes. Governing law, force majeure and payment matter too, but they answer other questions.',
        },
      },
      {
        note: {
          prompt: 'For FOB, CIF and DDP, write who pays the main freight and where the risk passes.',
          example: 'CIF: the seller pays freight and insurance to the port; the risk passes when loaded at the start.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last of our practice: reading a real firm’s strategy and structure from its own reports.' },
    ],
    recap: [
      'An Incoterms 2020 rule sets who pays which costs and where the risk passes. Under CIF it passes at loading, not arrival.',
      'Use FCA or CIP for containers; FOB and CIF are for sea and inland waterways.',
      'Check governing law, the dispute forum, force majeure and payment. The CISG applies unless the contract opts out.',
      'Ask for changes kindly and specifically: the clause, the change and the reason.',
    ],
    words: [
      { term: 'Incoterms', means: 'the International Chamber of Commerce’s rules for who pays which delivery costs and when risk passes' },
      { term: 'FCA', means: 'Free Carrier: the seller hands the goods to the buyer’s carrier, and the risk passes there' },
      { term: 'DDP', means: 'Delivered Duty Paid: the seller bears all costs and risks to the buyer’s door, import duty included' },
      { term: 'CISG', means: 'the UN Convention on Contracts for the International Sale of Goods, a treaty on cross-border sales' },
      { term: 'force majeure', means: 'a clause excusing a party from performing when events beyond its control prevent it' },
      { term: 'governing law clause', means: 'the clause naming which country’s or state’s law applies to a contract' },
    ],
    homework: {
      deed: 'Find the law and dispute terms in a contract you agreed to',
      how: 'Open the terms of service of an app or online store you use. Find the governing law clause and the dispute clause: court or arbitration, and where. Then read the ICC’s page on Incoterms and write which rule you would ask for if you bought a container of goods abroad, and why.',
      link: 'https://iccwbo.org/business-solutions/incoterms-rules/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ib301-8',
    title: 'Practice: diagnosing a firm’s strategy',
    minutes: 13,
    goals: [
      'Place a business on the integration–responsiveness grid from evidence',
      'Avoid the common mistakes in labeling a firm’s strategy and structure',
      'Write a diagnosis with a call, evidence and what would change your mind',
    ],
    steps: [
      {
        say: 'In lesson 4 you learned four strategies and four structures. Today you diagnose real kinds of firms, and back each call with evidence.',
        board: {
          title: 'IB 301 · Lesson 8: Diagnose a global firm',
          lines: [
            'Two pressures: integration and responsiveness',
            'Four strategies, four structures',
            'Today: the evidence first, the label second',
          ],
        },
      },
      {
        say: 'Here is the grid again. Place a business by how hard each pressure pulls on it.',
        board: {
          title: 'The grid',
          lines: [
            'Low on both: international',
            'High integration, low local: global',
            'Low integration, high local: multidomestic',
            'High on both: transnational',
          ],
        },
      },
      { say: 'Evidence of integration pressure: a standard product, huge fixed costs, buyers who compare prices worldwide. Think memory chips.' },
      { say: 'Evidence of local pressure: tastes, languages, laws or stores that differ by country. Think packaged food, TV shows and insurance.' },
      {
        lab: {
          title: 'Placing four businesses on the grid',
          at: 0,
          intro: 'Come to the demonstration table. The grid is chalked out, and here are four businesses to place, one at a time.',
          steps: [
            {
              do: 'Place the memory-chip maker',
              ask: 'Its chips are the same everywhere, its plants cost billions, and buyers shop on price. Where does it go?',
              replies: ['Global', 'Multidomestic', 'International'],
              right: 0,
              why: 'Strong pressure to cut cost and almost none to adapt: a global strategy, with a few huge plants serving the world.',
            },
            {
              do: 'Place the packaged-soup maker',
              ask: 'Flavors, labels and stores differ by country, and soup is heavy to ship far. Where does it go?',
              replies: ['Global', 'Multidomestic', 'International'],
              right: 1,
              why: 'Local tastes and rules pull hard, and shipping soup far adds cost. Each country gets its own recipes and often its own plant: multidomestic.',
            },
            {
              do: 'Place the fast-food chain',
              ask: 'It runs one system and brand worldwide, but adds local dishes to every menu. Where does it go?',
              replies: ['International', 'Global', 'Transnational'],
              right: 2,
              why: 'It standardizes the kitchen system and buying for cost, and adapts the menu for taste. Both pressures are high: transnational.',
            },
            {
              do: 'Place the software start-up abroad',
              see: 'It sells its home product with the screens translated, and little else. Low pressure on both, for now: the international strategy. Many firms start here.',
            },
          ],
          record: 'For one of the four, write the two facts that decided where you placed it.',
          after: 'Notice you placed each one by facts about its product and buyers, not by its name or its home country.',
        },
      },
      { say: 'The fast-food chain is worth a second look. Both pressures pull hard, so it standardizes what customers never see and adapts what they do.' },
      { say: 'Now the mistakes. The first is labeling a firm by where its headquarters sits. A U.S. firm can be thoroughly multidomestic.' },
      {
        say: 'And the others I see in student reports.',
        board: {
          title: 'Common mistakes',
          lines: [
            'One label for a firm with many businesses',
            'Taking the firm’s slogan as the evidence',
            'Mixing strategy (what) with structure (how)',
            'Ignoring the reports: segments show the structure',
          ],
        },
      },
      { say: 'A big firm can run its chip unit as global and its snack unit as multidomestic. Diagnose each business on its own.' },
      { say: 'Strategy is the choice of how to compete across countries. Structure is how the people are arranged to carry that choice out.' },
      {
        check: {
          ask: 'A firm’s annual report splits its results into Americas, Europe and Asia-Pacific. What does that suggest about its structure?',
          replies: ['Worldwide product divisions', 'Geographic area divisions', 'No structure at all', 'An international division only'],
          right: 1,
          why: 'Segments split by region usually mirror a geographic structure, since that is how top managers review results. Read the management section to confirm.',
        },
      },
      { say: 'That is how you check your own work: find the evidence in the firm’s own report. Its segments, its plants, and what it says it adapts.' },
      {
        say: 'A good diagnosis has three parts. Make the call, give two pieces of evidence, and say what would change your mind.',
        board: {
          title: 'A diagnosis in three parts',
          lines: [
            'The call: “mainly a multidomestic strategy”',
            'Evidence: two facts from the firm’s own report',
            'The doubt: what would change your mind',
          ],
        },
      },
      {
        code: {
          title: 'Diagnose Larkspur Paints',
          kind: 'write',
          prompt: 'Larkspur Paints sells house paint in 30 countries. Colors and solvent rules differ by country, paint is heavy to ship, it has a plant in each region, and it reports by region. Write your diagnosis in three to six sentences.',
          starter: 'Larkspur is global because it is big.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Makes a call: multidomestic', uses: 'multidomestic', flags: 'i' },
            { name: 'Gives evidence with a reason', uses: '\\b(because|since|evidence)\\b', flags: 'i' },
            { name: 'Says what would change your mind', uses: 'change my mind|would change|unless|if it ', flags: 'i' },
          ],
          hints: [
            'The call first: which pressure is stronger for paint? Then two facts from the description.',
            'Try: “Larkspur follows a mainly multidomestic strategy, because…” and end with “If it…, I would change my view.”',
          ],
          solution: 'Larkspur Paints follows a mainly multidomestic strategy. The evidence is strong, because colors and solvent rules differ by country and paint is too heavy to ship far, so each region has its own plant. Its results are reported by region, which suggests a geographic area structure to match. If it began making one standard range in a few central plants, I would change my mind and call it global.',
          review: 'A clear call, at least two facts from the case used as evidence, and an honest statement of what would change the diagnosis.',
          after: 'Good. That paragraph would stand up in a meeting, because every claim has a reason a reader can check.',
        },
      },
      {
        check: {
          ask: 'Which of these is a strategy, not a structure?',
          replies: ['Reporting to a product boss and a region boss', 'Selling one standard product worldwide', 'Grouping units by continent', 'Setting up an international division'],
          right: 1,
          why: 'Selling one standard product worldwide is a choice of how to compete: the global strategy. The other three are ways of arranging people, which is structure.',
        },
      },
      {
        note: {
          prompt: 'Write the three parts of a diagnosis, and one place in an annual report to find the evidence.',
          example: 'Call, evidence, doubt. Evidence: the segment note shows whether it reports by product or region.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Practice. Next unit you go to work: real cases, done the way people who are paid to do this do them.' },
    ],
    recap: [
      'Place each business by evidence: a standard product and high fixed costs mean integration; differing tastes and rules mean responsiveness.',
      'Diagnose each business on its own, not the firm by its home country or its slogan.',
      'Strategy is how a firm competes across countries; structure is how its people are arranged. Report segments hint at the structure.',
      'A diagnosis gives the call, two pieces of evidence, and what would change your mind.',
    ],
    words: [
      { term: 'integration–responsiveness grid', means: 'a two-pressure chart that places a business’s best international strategy' },
      { term: 'segment reporting', means: 'the part of a company’s financial statements that splits results by product line or region' },
      { term: 'diagnosis', means: 'a reasoned judgment about what is going on, backed by evidence' },
      { term: 'fixed costs', means: 'costs that do not change with how much is made, such as a plant' },
    ],
    homework: {
      deed: 'Diagnose one real company’s global strategy in a paragraph',
      how: 'Pick a company that sells abroad. Open its latest annual report (10-K) on EDGAR. Read its business section and its segment note. Write a three-part diagnosis: the strategy you think it follows, two facts from the report as evidence, and what would change your mind.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ib301-9',
    title: 'On the job: choosing a supplier abroad',
    minutes: 14,
    goals: [
      'Compare two foreign suppliers on landed cost, time, quality and risk',
      'Check what a trade deal’s rules of origin and forced-labor law mean for a choice',
      'Write a buyer’s memo that leads with the answer and names what is unproven',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. From now on each lesson is a real request, worked the way paid staff work it.',
        board: {
          title: 'IB 301 · Lesson 9: Choosing a supplier abroad',
          lines: [
            'Unit 3: On the Job',
            'The request: compare two suppliers by Friday',
            'Tools: a landed-cost sheet, samples, a memo',
          ],
        },
      },
      { say: 'Priya runs buying at Cormorant Tools. Her email reads: “Vietnam or Mexico for our 10,000 wrenches a quarter? Your view by Friday.”' },
      { say: 'A paid analyst never compares unit prices and stops there. You compare landed cost, time, quality, risk and the rules for each country.' },
      {
        say: 'Here are the two quotes, set out per wrench, as you would in a spreadsheet.',
        board: {
          title: 'The two quotes, per wrench',
          lines: [
            'Vietnam: $3.00 FOB · ocean $0.40 · 35 days',
            'Mexico: $3.40 · truck $0.15 · 5 days',
            'Vietnam duty: 9% of $3.00 (rate assumed)',
            'Mexico duty: 0% under USMCA, if origin is proven',
            'Fees $0.05 each · inland trucking $0.08 Vietnam',
          ],
        },
      },
      { say: 'USMCA is the trade deal between the U.S., Mexico and Canada. Goods that meet its rules of origin cross duty-free, if the importer can prove it.' },
      {
        solve: {
          title: 'Landed cost of a Vietnam wrench',
          prompt: 'Using the board: price $3.00, ocean freight $0.40, duty 9% of the $3.00 price, fees $0.05 and inland trucking $0.08. What is the landed cost of one wrench from Vietnam?',
          answer: 3.8,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Duty first: 9% of $3.00.',
            'Duty is $0.27. Add 3.00 + 0.40 + 0.27 + 0.05 + 0.08.',
          ],
          solution: 'Duty = 0.09 × $3.00 = $0.27. Landed = 3.00 + 0.40 + 0.27 + 0.05 + 0.08 = $3.80 a wrench.',
        },
      },
      { say: 'Mexico lands at $3.40 + $0.15 + $0.05 = $3.60. So the dearer quote makes the cheaper wrench, by twenty cents.' },
      {
        solve: {
          title: 'A quarter’s saving',
          prompt: 'Vietnam lands at $3.80 a wrench and Mexico at $3.60. Cormorant buys 10,000 wrenches a quarter. How much does Mexico save each quarter?',
          answer: 2000,
          unit: 'dollars',
          hints: [
            'Find the gap per wrench first.',
            '$0.20 a wrench × 10,000 wrenches.',
          ],
          solution: '$3.80 − $3.60 = $0.20 a wrench. $0.20 × 10,000 = $2,000 a quarter, or $8,000 a year.',
        },
      },
      { say: 'Then time. Thirty-five days at sea is cash tied up in stock, and a long wait if a batch is bad. Five days by truck lets you order closer to need.' },
      {
        check: {
          ask: 'Why can a 35-day sea route cost more than its freight bill suggests?',
          replies: ['Ships charge by the day', 'Stock in transit ties up cash, and a bad batch is slow to replace', 'Ocean freight cannot be insured', 'Customs charges extra for slow goods'],
          right: 1,
          why: 'Goods at sea are paid for but not yet sellable, so cash is tied up for weeks. And if a batch fails, the next one is a month away, so you hold more safety stock.',
        },
      },
      {
        say: 'Price is not the only test. Every sourcing choice now also checks quality, people and the law.',
        board: {
          title: 'Beyond price',
          lines: [
            'Quality: samples first, then a factory audit',
            'Forced labor: U.S. law bars goods made with it',
            'Origin: can the supplier prove the trade deal?',
            'A backup: never one source for a key part',
          ],
        },
      },
      { say: 'U.S. law bars goods made with forced labor. Since 2022 it presumes goods from China’s Xinjiang region are, unless the importer proves otherwise.' },
      {
        lab: {
          title: 'Opening the samples',
          at: 1,
          intro: 'Come to the crates. Both suppliers sent twenty sample wrenches. Hadiza has the gauge ready.',
          steps: [
            {
              do: 'Gauge the Vietnam samples',
              see: 'The forging is clean, but two of the twenty have jaws that do not close square. A 10% fault rate in a sample is a warning, not a verdict.',
            },
            {
              do: 'Gauge the Mexico samples',
              see: 'All twenty pass the gauge. The carton holds a signed certification of origin for USMCA, dated last month.',
            },
            {
              do: 'Ask about the steel',
              ask: 'The Mexico supplier buys its steel bar from a mill in another country. Why does that matter?',
              replies: ['It may decide whether the wrench qualifies under USMCA', 'It never matters if the wrench is made in Mexico', 'Only the steel’s color matters'],
              right: 0,
              why: 'Rules of origin look at where the inputs come from and how much they are changed. Ask for the supplier’s origin analysis before you count on zero duty.',
            },
            {
              do: 'Trace the steel to its mill',
              see: 'Both suppliers name their mills. Neither is in a barred region. Hadiza files the answers with the date, so the trace can be shown if customs asks.',
            },
          ],
          record: 'Write what you would tell Priya about quality from these samples, and what you would test next.',
          after: 'Samples, a gauge and a written trace. That is real due diligence, and it cost an afternoon.',
        },
      },
      { say: 'A sample is the cheapest audit you will ever do. Write down what you saw, and date it.' },
      {
        check: {
          ask: 'Vietnam lands at $3.80 and Mexico at $3.60, but Mexico’s USMCA origin is not yet proven. What is the honest recommendation?',
          replies: ['Vietnam, since its quote is lower', 'Mexico, once origin is proven; without it, Vietnam is cheaper', 'Split the order with no more checks', 'Wait a year and quote again'],
          right: 1,
          why: 'Without USMCA, Mexico pays 9% of $3.40, about $0.31, and lands near $3.91, above Vietnam. The answer turns on that proof, so say so.',
        },
      },
      {
        say: 'Now tell Priya. A memo to a manager has a shape she can read in a minute.',
        board: {
          title: 'A memo to a manager',
          lines: [
            'First line: the answer',
            'Then: the two or three numbers that matter',
            'Then: the one thing still to confirm',
            'Last: what you need from her, and by when',
          ],
        },
      },
      {
        code: {
          title: 'Memo to Priya',
          kind: 'write',
          prompt: 'Write Priya a short memo recommending a supplier. Give the landed costs, the main reason, and the one thing still to confirm.',
          starter: 'Hi Priya. I looked at both. They both have good points and bad points. Let me know what you think.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Gives the landed costs', uses: '3\\.80[\\s\\S]*3\\.60|3\\.60[\\s\\S]*3\\.80' },
            { name: 'Names the origin proof still needed', uses: 'USMCA|origin', flags: 'i' },
          ],
          hints: [
            'Start with “I recommend…” and the supplier. Then the two landed costs.',
            'Add the quality finding, then the condition: Mexico wins only if its USMCA origin is proven. End with what you need and when.',
          ],
          solution: 'Hi Priya, I recommend Mexico for the wrenches, on one condition. Landed, a Mexican wrench costs $3.60 against $3.80 from Vietnam, which saves about $2,000 a quarter. Mexico also ships in 5 days instead of 35, and all twenty of its samples passed our gauge. The saving depends on USMCA: without proof of origin, Mexico lands near $3.91. Could you ask the supplier for its origin analysis by Wednesday, so I can confirm before Friday?',
          review: 'The answer first, the landed costs right, the condition named plainly, and a clear ask with a date.',
          after: 'That memo works without the spreadsheet open, and it does not hide the doubt. Managers trust that.',
        },
      },
      {
        explain: {
          ask: 'Explain to Priya, in your own words, why the dearer quote can be the cheaper wrench.',
          look: ['landed', 'duty', 'freight', 'USMCA'],
          model: 'The quote is only the price at the factory. Freight, fees and duty land on top. Vietnam’s wrench pays more freight and a 9% duty, while Mexico’s pays almost no freight and no duty under USMCA, so it costs less at our door.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: Marcus has a new customer abroad, and something about the order does not feel right.' },
    ],
    recap: [
      'Compare suppliers on landed cost, time, quality and risk, never on the quote alone.',
      'A trade deal’s zero duty holds only if the goods meet its rules of origin, and the importer can prove it.',
      'U.S. law bars goods made with forced labor; trace key inputs back to their source and keep the record.',
      'A buyer’s memo leads with the answer, gives the key numbers, names what is unproven, and asks for what you need.',
    ],
    words: [
      { term: 'sourcing', means: 'choosing and managing the suppliers a firm buys from' },
      { term: 'USMCA', means: 'the United States–Mexico–Canada Agreement, the trade deal between the three countries' },
      { term: 'rules of origin', means: 'a trade deal’s tests for whether goods count as made in a member country' },
      { term: 'due diligence', means: 'the careful checks a firm makes before a deal, such as audits, samples and traces' },
      { term: 'lead time', means: 'the time from placing an order to having the goods' },
    ],
    homework: {
      deed: 'Compare two sellers of one product on landed cost',
      how: 'Pick something you might buy online that ships from abroad. Find two sellers, one at home and one abroad. For each, add the price, shipping, any import charges shown, and the delivery time. Write which you would buy and the one thing you could not check.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ib301-10',
    title: 'On the job: screening a customer abroad',
    minutes: 14,
    goals: [
      'Ask the four questions of an export check: what, where, who and what for',
      'Use the screening lists and spot the red flags in an order',
      'Escalate a doubtful order to compliance in a short, factual note',
    ],
    steps: [
      {
        say: 'An order from a new customer abroad is good news, until it isn’t. Today we check one the way an export team must, before anything ships.',
        board: {
          title: 'IB 301 · Lesson 10: Screening a customer',
          lines: [
            'Before you ship: who, what, where and what for',
            'Tools: the screening list, the item’s classification',
            'Red flags, and who to tell',
          ],
        },
      },
      { say: 'Marcus has an order: 300 precision gauges for Halvard Trading, a firm nobody here has heard of, shipping to a free-trade zone.' },
      {
        say: 'Every export check asks four questions.',
        board: {
          title: 'The four questions',
          lines: [
            'What: the item’s export classification',
            'Where: the destination, and any sanctions on it',
            'Who: the buyer, the end user and every party',
            'What for: the end use',
          ],
        },
      },
      { say: 'In the U.S., most exports fall under the Export Administration Regulations, run by the Commerce Department’s Bureau of Industry and Security.' },
      { say: 'Most everyday goods are classed EAR99. They need no license to most places, but never to an embargoed country, a barred party or a banned use.' },
      { say: 'Sanctions are run by the Treasury’s Office of Foreign Assets Control, OFAC. Its best-known list names people and firms Americans must not deal with.' },
      { say: 'You do not search each list by hand. The government’s free Consolidated Screening List searches many at once, from Commerce, State and Treasury.' },
      {
        check: {
          ask: 'The buyer’s name returns no match on the screening list. Are you done?',
          replies: ['Yes: a clean search clears the order', 'No: screen the end user and other parties, and look for red flags', 'Yes, if the item is EAR99', 'No: only a lawyer may search the list'],
          right: 1,
          why: 'A clean name is one check. You also screen the end user, banks and forwarders, the destination and the end use, and you look for red flags.',
        },
      },
      {
        say: 'Commerce publishes a list of red flags. Here are the ones I watched for most.',
        board: {
          title: 'Red flags',
          lines: [
            'A vague answer, or none, about the end use',
            'The item does not fit the buyer’s business',
            'Cash for a costly item, or odd payment routes',
            'A freight forwarder as the final destination',
            'No interest in training, warranty or setup',
          ],
        },
      },
      {
        lab: {
          title: 'Screening the Halvard order',
          at: 2,
          intro: 'Come to the manifest desk. Here is Halvard’s file. Let us check it the way the rules expect, and write down what we find.',
          steps: [
            {
              do: 'Search every name',
              see: 'Halvard Trading: no match. Its consignee, a forwarder in the free-trade zone: no match. Marcus prints both results, with the date, for the file.',
            },
            {
              do: 'Read the end-use answer',
              ask: 'Asked what the gauges are for, Halvard writes: “general purposes.” What do you make of it?',
              replies: ['Fine: that is a normal answer', 'A red flag: a vague end use needs follow-up', 'A reason to raise the price'],
              right: 1,
              why: 'A buyer who will not say what a product is for is on Commerce’s own red-flag list. Ask again, in writing, for the end user and the use.',
            },
            {
              do: 'Check the payment and the service',
              see: 'They offer the full $96,000 in cash, wired from a fourth country, and they decline installation, training and the warranty.',
            },
            {
              do: 'Decide the next step',
              ask: 'Three red flags and no clear end user. What do you do?',
              replies: ['Ship it, since no name matched', 'Hold the order and escalate it to compliance', 'Delete the emails and move on'],
              right: 1,
              why: 'Red flags must be resolved before shipping, not ignored. Hold it, keep the records, and escalate. Looking away on purpose is no defense under the rules.',
            },
          ],
          record: 'Write the three red flags you found in Halvard’s order.',
          after: 'That is the job. Most orders are clean. Your work is to notice the one that isn’t.',
        },
      },
      { say: 'You do not decide this alone. Escalate to your compliance officer, and never tell a customer how to get around a rule.' },
      { say: 'The penalties are real: heavy fines, prison for willful breaches, and the loss of the right to export. Keep export records at least five years.' },
      {
        say: 'Telling compliance means writing an escalation. It is short, factual and neutral.',
        board: {
          title: 'An escalation note',
          lines: [
            'What: the order, the item, the value',
            'Who: every party, and the screening results',
            'Why: each red flag, stated as a fact',
            'Ask: a hold, and the decision you need',
          ],
        },
      },
      {
        code: {
          title: 'Escalating the Halvard order',
          kind: 'write',
          prompt: 'Write a short note to your compliance officer about the Halvard order. State the facts, the red flags and the screening result, and ask for a decision while the order is on hold.',
          starter: 'Halvard are probably crooks. Ship it or not, your call.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Names the customer', uses: 'Halvard' },
            { name: 'States the red flags or end use', uses: 'red flag|end use|end-use', flags: 'i' },
            { name: 'Says the order is on hold', uses: '\\bhold', flags: 'i' },
            { name: 'Facts, not name-calling', lacks: 'crook|criminal|shady|scam', flags: 'i' },
          ],
          hints: [
            'Start with the order: who, what, how many, what value. Then the screening result.',
            'List each red flag as a fact, say you have put the order on hold, and ask for a decision.',
          ],
          solution: 'Hi Dana, I have put an order on hold and need your review. Halvard Trading ordered 300 precision gauges, worth $96,000, for delivery to a forwarder in a free-trade zone. Both names came back clear on the Consolidated Screening List today. However, I see three red flags: the end use was given only as “general purposes,” they want to pay in cash wired from a fourth country, and they declined installation, training and the warranty. Could you advise whether we may proceed, and what more we should ask them?',
          review: 'Facts only: the order, the screening result, each red flag, the hold and a clear ask. No guesses about motives.',
          after: 'Good. Facts and red flags are what compliance can act on.',
        },
      },
      { say: 'Notice what that note leaves out: guesses about motives. A compliance officer acts on facts you can show.' },
      {
        check: {
          ask: 'Halvard asks which product description would avoid needing a license. What do you do?',
          replies: ['Suggest wording that avoids the license', 'Do not advise them: record it and tell compliance', 'Change the invoice yourself', 'Ignore it and ship'],
          right: 1,
          why: 'Helping a customer evade the rules is itself a violation. Note the question, which is one more red flag, and pass it to compliance.',
        },
      },
      {
        note: {
          prompt: 'Write the four questions of an export check, and three red flags, in your own words.',
          example: 'What is it, where is it going, who gets it, what is it for? Red flags: vague end use, cash, a forwarder as the destination.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: your manager is flying to a new market and wants a one-page brief on it first.' },
    ],
    recap: [
      'An export check asks what the item is, where it goes, who gets it and what it is for.',
      'Most everyday goods are EAR99, but no item may go to an embargoed place, a barred party or a banned use.',
      'Screen every party on the Consolidated Screening List, then look for red flags. A clean name is not the end.',
      'Hold and escalate doubtful orders with a short, factual note; never coach a customer around a rule.',
    ],
    words: [
      { term: 'Export Administration Regulations', means: 'the U.S. rules on exporting most goods, software and technology, run by the Commerce Department' },
      { term: 'EAR99', means: 'the class for everyday U.S. goods that need no export license to most places' },
      { term: 'OFAC', means: 'the U.S. Treasury’s Office of Foreign Assets Control, which runs economic sanctions' },
      { term: 'Consolidated Screening List', means: 'a free U.S. government search of the lists of barred people and firms' },
      { term: 'end use', means: 'what the buyer will actually use a product for' },
      { term: 'red flag', means: 'a warning sign that an order may break the rules and needs checking' },
    ],
    homework: {
      deed: 'Try the government’s screening search and read its red flags',
      how: 'Open the Consolidated Screening List search on trade.gov. Search a made-up company name and see what a “no match” looks like, then read what each column of a result means. Read Commerce’s list of red flags and write the three you think would be easiest to miss, and why.',
      link: 'https://www.trade.gov/consolidated-screening-list',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ib301-11',
    title: 'On the job: a country brief for your manager',
    minutes: 13,
    goals: [
      'Fill a one-page country brief from free, current public sources',
      'Put the bottom line first and date every number',
      'Check a brief the way a busy manager will read it',
    ],
    steps: [
      {
        say: 'Today’s request is one you will get often. Priya flies to a new market in two weeks and wants one page on it before she goes.',
        board: {
          title: 'IB 301 · Lesson 11: A country brief',
          lines: [
            'The request: one page before a trip',
            'Tools: public data, your scorecard, a template',
            'The result: a brief read in two minutes',
          ],
        },
      },
      { say: 'A brief is not a school report. She will read the top in thirty seconds. Everything below it is there to back that top up.' },
      {
        say: 'Most firms use a template something like this.',
        board: {
          title: 'A one-page country brief',
          lines: [
            'Bottom line: go, go with care, or wait, and why',
            'Market: size, growth, and what we would sell',
            'Risks: your scorecard, and the top two risks',
            'Rules: tariffs, trade deals, compliance flags',
            'Practical: travel advice, culture, next steps',
          ],
        },
      },
      { say: 'If a line does not back up the bottom line, cut it. One page is a discipline, not a limit you squeeze words into.' },
      { say: 'For the market, use IMF and World Bank data: GDP, growth, inflation, population. Note the year of each number, as in lesson 6.' },
      { say: 'For trade, the Commerce Department publishes free Country Commercial Guides, written by its own staff in each country. Start there.' },
      { say: 'For travel, check the State Department’s advisory. Level 1 is normal precautions, 2 increased caution, 3 reconsider travel, 4 do not travel.' },
      {
        check: {
          ask: 'Priya’s destination carries a Level 3 travel advisory. Where does it belong in the brief?',
          replies: ['Nowhere: travel is her own choice', 'Near the top, with its reasons and the date you checked', 'Only if she asks', 'In a footnote, rounded down to Level 2'],
          right: 1,
          why: 'Level 3, “reconsider travel,” bears on her safety and on the firm’s duty of care. Put it high, with the reasons the advisory gives and the date you checked it.',
        },
      },
      {
        say: 'Write the bottom line first. Many offices call it BLUF: bottom line up front.',
        board: {
          title: 'Bottom line up front',
          lines: [
            'The answer in the first sentence',
            'The one or two reasons that drive it',
            'The biggest risk, and what you would do',
            'A date: data goes stale',
          ],
        },
      },
      {
        code: {
          title: 'The top of the Veltria brief',
          kind: 'write',
          prompt: 'Your data on Veltria: growth 4.1% and inflation 9% (IMF, 2025); your risk score 5.9 of 10; a 12% tariff on hand tools; no trade deal with the U.S.; travel Level 2. Write the brief’s opening paragraph, bottom line first.',
          starter: 'Veltria is a country with a long history and many people. It has an economy.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Opens with the bottom line', uses: '^\\s*(bottom line|recommendation|go\\b|wait\\b|we should|I recommend)', flags: 'i' },
            { name: 'Names the tariff', uses: '12\\s?%' },
            { name: 'Names a risk: inflation or the advisory', uses: 'inflation|Level 2', flags: 'i' },
            { name: 'Dates the data', uses: '20\\d\\d' },
          ],
          hints: [
            'Start with “Bottom line:” and go, go with care, or wait.',
            'Then the reason (growth), the cost (the 12% tariff), the biggest risk (9% inflation) and what to do, citing IMF, 2025.',
          ],
          solution: 'Bottom line: go with care. Veltria’s economy is growing at 4.1% a year (IMF, 2025), so demand for our tools should rise. Two things squeeze margins: a 12% tariff on hand tools, with no U.S. trade deal to cut it, and 9% inflation that can erode prices we set in local money. Our risk score is a middling 5.9 of 10, and travel is at Level 2, increased caution. I suggest a small first order priced in dollars while we test demand.',
          review: 'The answer first, each claim backed by a dated number, the main risks named, and a concrete next step.',
          after: 'Good. She knows what to do by the end of your first sentence, and why by the end of the second.',
        },
      },
      { say: 'Then check it the way she will read it. Cover all but the first two lines. Do they still tell her what to do and why?' },
      {
        say: 'Here is what makes managers stop trusting briefs.',
        board: {
          title: 'Brief mistakes',
          lines: [
            'Facts with no answer',
            'Old numbers with no dates',
            'One source for a big claim',
            'Text copied and never checked',
            'The worst risk hidden in the last line',
          ],
        },
      },
      { say: 'Copying matters. If you draft with an AI tool, check every number against its source yourself. You sign the brief, not the tool.' },
      {
        check: {
          ask: 'Which opening line serves a busy manager best?',
          replies: [
            'Veltria is a large country in the south.',
            'Go with care: demand is growing, but a 12% tariff and 9% inflation squeeze margins.',
            'There are many things to consider about Veltria.',
            'Please see the attached data.',
          ],
          right: 1,
          why: 'It gives the answer and the reasons in one line. The others make her dig for the answer, or give none at all.',
        },
      },
      {
        explain: {
          ask: 'Explain why a brief puts its answer first, and why every number carries a date.',
          look: ['busy', 'answer', 'date', 'trust'],
          model: 'A manager may read only the top, so the answer must be there. Data changes, so a date tells her how fresh each number is and lets her trust it, or check it again.',
        },
      },
      { pause: PAUSE },
      { say: 'Last case of this unit: putting the firm’s first person in a new country, and running it within the rules.' },
    ],
    recap: [
      'A country brief is one page: bottom line, market, risks, rules and practical notes.',
      'Use free, current sources: the IMF, the World Bank, Country Commercial Guides and State Department advisories.',
      'Put the bottom line first, date every number, and put the biggest risk high, never last.',
      'Check every number yourself, even in a draft from a tool. You sign the brief.',
    ],
    words: [
      { term: 'country brief', means: 'a short document summing up a country as a place to do business, for a decision' },
      { term: 'BLUF', means: 'bottom line up front: putting the answer or request in a document’s first sentence' },
      { term: 'Country Commercial Guide', means: 'a free U.S. Commerce Department report on doing business in a country' },
      { term: 'travel advisory', means: 'the State Department’s 1–4 rating of a country’s safety for travelers, with reasons' },
      { term: 'duty of care', means: 'an employer’s obligation to take reasonable steps to keep staff safe, including on trips' },
    ],
    homework: {
      deed: 'Write a one-page brief on a country you might do business in',
      how: 'Pick a country. Read its Country Commercial Guide on trade.gov, its latest State Department advisory, and its growth and inflation from the IMF. Fill the five-part template on one page, bottom line first, with a source and a year beside every number.',
      link: 'https://www.trade.gov/country-commercial-guides',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ib301-12',
    title: 'On the job: setting up and running abroad',
    minutes: 14,
    goals: [
      'Choose between a contractor, an employer of record, a branch and a subsidiary',
      'Explain the arm’s-length rule and the global minimum tax in plain words',
      'List the people, tax and data checks before a first hire abroad',
    ],
    steps: [
      {
        say: 'Last case of the unit. Cormorant wants its first salesperson in Germany. Priya asks you how to set it up, and what to watch.',
        board: {
          title: 'IB 301 · Lesson 12: Setting up abroad',
          lines: [
            'The request: our first person in a new country',
            'Choices: contractor, EOR, branch, subsidiary',
            'Running it: people, tax and data rules',
          ],
        },
      },
      { say: 'In lesson 4 you met branches and subsidiaries. Today adds a lighter option that many firms now use for their first hires abroad.' },
      {
        say: 'Four ways to put a person in a new country, from light to heavy.',
        board: {
          title: 'Light to heavy',
          lines: [
            'Contractor: only for truly independent work',
            'Employer of record (EOR): a local firm employs her',
            'Branch: part of the parent, registered locally',
            'Subsidiary: a separate local company',
          ],
        },
      },
      { say: 'An employer of record is a firm that legally employs your person there, runs payroll and follows local labor law, for a fee. You direct her work.' },
      { say: 'Beware the cheap route. Calling a full-time worker a contractor to skip the rules is misclassification, and most countries penalize it.' },
      {
        lab: {
          title: 'Planning the first hire in Germany',
          at: 0,
          intro: 'Come to the demonstration table. Here is Priya’s plan on one sheet. Let us walk it step by step and mark what needs care.',
          steps: [
            {
              do: 'Choose how to hire her',
              ask: 'Cormorant wants one salesperson in Germany within six weeks, to test the market. What fits best?',
              replies: ['Form a subsidiary first', 'Use an employer of record for now', 'Call her a freelancer to save cost'],
              right: 1,
              why: 'An EOR can hire legally within weeks, with no new company. Calling a full-time employee a freelancer is misclassification, which local law punishes.',
            },
            {
              do: 'Read her contract’s leave',
              see: 'The EOR’s contract gives 25 days of paid leave. Germany’s legal minimum on a five-day week is 20 days; 25 to 30 is common there.',
            },
            {
              do: 'Plan the customer data',
              ask: 'She will keep EU customers’ names and emails in our U.S. system. What must be in place?',
              replies: ['Nothing: it is business data', 'A lawful basis under the GDPR, and an approved way to move the data', 'Only a strong password'],
              right: 1,
              why: 'Names and emails are personal data under the GDPR. You need a lawful basis to hold them and an approved route to the U.S., such as the EU–U.S. Data Privacy Framework.',
            },
            {
              do: 'Check what she may sign',
              see: 'Tax counsel warns: if she signs contracts for Cormorant, the firm may create a taxable presence in Germany. For now she sells, and headquarters signs.',
            },
          ],
          record: 'Write the two points on Priya’s plan you would ask a German lawyer about.',
          after: 'Notice how much of setting up abroad is asking the right expert the right question. That is the skill.',
        },
      },
      { say: 'Workplace law differs too. In much of Europe dismissal is far harder than in a U.S. at-will job, and notice periods are long. Hire with care.' },
      {
        say: 'Then tax, and the one rule that matters most between parts of a single firm.',
        board: {
          title: 'Transfer pricing',
          lines: [
            'Sales inside one group still need a price',
            'The rule: the arm’s-length price',
            '= what unrelated firms would charge',
            'Tax authorities check it, and can adjust it',
          ],
        },
      },
      { say: 'Why the rule? A firm could sell cheaply to its unit in a low-tax country and move its profit there. Arm’s length stops that.' },
      {
        solve: {
          title: 'Profit moved by a price',
          prompt: 'Cormorant’s U.S. parent sells 10,000 wrenches to its German unit at $2.50 each. Unrelated distributors pay $4.00 for the same wrench. How much profit has moved out of the U.S. by pricing below arm’s length?',
          answer: 15000,
          unit: 'dollars',
          hints: [
            'Find the gap per wrench between the arm’s-length price and the price charged.',
            '$4.00 − $2.50 = $1.50 a wrench, times 10,000.',
          ],
          solution: 'Arm’s-length price $4.00 − price charged $2.50 = $1.50 a wrench. $1.50 × 10,000 = $15,000 of profit booked in Germany instead of the U.S.',
        },
      },
      { say: 'Fifteen thousand dollars of profit, moved by a price. That is exactly what tax authorities look for, on both sides.' },
      { say: 'There is also a global minimum tax. Since 2024 many countries apply a 15% floor to groups with revenue of €750 million or more.' },
      {
        check: {
          ask: 'Under the global minimum tax, a large group pays 9% on €100 million of profit in one country. Roughly what top-up is owed?',
          replies: ['€15 million', '€6 million', '€9 million', 'None'],
          right: 1,
          why: '15% − 9% = 6% of €100 million, about €6 million. That is simplified: the real rules allow some carve-outs, and a tax adviser works out the exact figure.',
        },
      },
      {
        say: 'Last, data. Customer names and emails are personal data, and Europe guards it closely.',
        board: {
          title: 'The GDPR at a glance',
          lines: [
            'Covers personal data of people in the EU',
            'You need a lawful basis to use it',
            'Moving it out of the EU needs an approved route',
            'Fines: up to €20 million or 4% of world turnover',
          ],
        },
      },
      { say: 'None of this is yours to sign off alone. At work you bring in local counsel, a tax adviser and the EOR. Your job is the plan and the questions.' },
      {
        check: {
          ask: 'The new German salesperson starts signing customer contracts for Cormorant. Why might tax counsel worry?',
          replies: ['Contracts must be in English', 'It can create a taxable presence for Cormorant in Germany', 'Salespeople may never sign anything', 'It breaks the GDPR'],
          right: 1,
          why: 'Staff who habitually conclude contracts for a foreign firm can create a permanent establishment, so the firm owes tax there. Who may sign is a tax decision.',
        },
      },
      {
        note: {
          prompt: 'Write the handoff list you would give Priya: four things to settle before her first hire starts.',
          example: 'EOR contract checked; leave and notice per local law; GDPR basis and data route; who signs contracts.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. Next unit is yours: one real project, from the plan to a finished brief you can show.' },
    ],
    recap: [
      'A first hire abroad can go through an employer of record before a branch or subsidiary. Never misclassify an employee as a contractor.',
      'Prices between parts of one firm must be at arm’s length. Many countries also apply a 15% global minimum tax to large groups.',
      'The GDPR covers EU personal data: a lawful basis, an approved route out, and fines up to 4% of world turnover.',
      'Local counsel and tax advisers sign off. Your job is the plan, the handoff list and the right questions.',
    ],
    words: [
      { term: 'employer of record', means: 'a firm that legally employs a worker in a country on behalf of another company' },
      { term: 'misclassification', means: 'treating an employee as an independent contractor, avoiding the employer’s legal duties' },
      { term: 'transfer pricing', means: 'the prices charged between companies in the same group' },
      { term: 'arm’s-length principle', means: 'the rule that related firms must price as unrelated firms would' },
      { term: 'permanent establishment', means: 'a taxable presence a foreign firm creates in a country, such as staff who sign contracts' },
      { term: 'GDPR', means: 'the EU’s General Data Protection Regulation, its law on personal data' },
    ],
    homework: {
      deed: 'Draft a first-hire checklist for one foreign country',
      how: 'Pick a country. From its government’s or the EU’s official pages, find the minimum paid leave, the usual notice period and its data-protection law. Write a four-item checklist for a first hire there, and the two questions you would ask a local lawyer.',
      link: 'https://europa.eu/youreurope/business/index_en.htm',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ib301-13',
    title: 'Your project: plan a global business brief',
    minutes: 12,
    goals: [
      'Choose a real company, one foreign country and one question you can answer',
      'List the sources each part of the brief will come from',
      'Write a one-page scope with a finish date',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. Over four lessons you will make one real thing: a global business brief on a real company, done in your own time.',
        board: {
          title: 'IB 301 · Lesson 13: Plan your project',
          lines: [
            'Unit 4: Your Project',
            'The project: a global brief on one real company',
            'Today: choose it, scope it and plan it',
          ],
        },
      },
      { say: 'Here is the brief. Pick a real public company, and one foreign country where it sells, makes or buys. Then answer one question about it.' },
      {
        say: 'The finished brief, about two pages, uses every unit of this class.',
        board: {
          title: 'What the brief covers',
          lines: [
            'Why it is there: the motive (lesson 1)',
            'The country’s risk: your scorecard (lessons 2, 6)',
            'The rules: tariffs, contracts, compliance (5, 7, 10)',
            'How it runs: strategy and structure (4, 8)',
            'Your bottom line, first (lesson 11)',
          ],
        },
      },
      { say: 'Choose a company that files a U.S. annual report, a 10-K, so the facts are public and free. A firm you buy from makes the work more interesting.' },
      { say: 'Then a country. Its 10-K lists subsidiaries in Exhibit 21, and often names its main foreign markets and suppliers in the business section.' },
      {
        say: 'A good project asks one question you can actually answer.',
        board: {
          title: 'Good and weak questions',
          lines: [
            'Weak: “Tell me about Nike in Vietnam.”',
            'Good: “Should Nike grow its sourcing in Vietnam?”',
            'Good: “What is its biggest risk in Mexico?”',
            'One firm, one country, one question',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question is best scoped for a two-page brief?',
          replies: [
            'Everything about global business',
            'How does a big tech firm work around the world?',
            'What is the biggest risk to one firm’s plants in one country, and how could it cut it?',
            'Is globalization good?',
          ],
          right: 2,
          why: 'One firm, one country and one question you can answer from public sources. The others are too wide to finish, or are matters of opinion with no firm in them.',
        },
      },
      { say: 'Next, your sources. You already know them all. List them now, so you are not hunting for them later.' },
      {
        say: 'Plan where each part of the brief will come from.',
        board: {
          title: 'Your source list',
          lines: [
            'The firm’s 10-K on EDGAR: segments, risks, Exhibit 21',
            'The WGI and the CPI: your scorecard',
            'The HTS or the country’s tariff: duty on its product',
            'A Country Commercial Guide; the travel advisory',
          ],
        },
      },
      { say: 'Last, the plan. Four steps across four lessons: plan today, gather and score next, then check and improve, then finish and show.' },
      {
        code: {
          title: 'Your project scope',
          kind: 'write',
          prompt: 'Fill in the six lines of your scope: the company, the country, your one question, why it matters, your sources, and the date you will finish.',
          starter: 'Company: \nCountry: \nQuestion: \nWhy it matters: \nSources: \nFinish by: ',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Names the company', uses: 'Company:[ \\t]*[A-Za-z0-9]' },
            { name: 'Names the country', uses: 'Country:[ \\t]*[A-Za-z]' },
            { name: 'Asks one question', uses: 'Question:[^\\n]*\\?' },
            { name: 'Lists the 10-K among the sources', uses: 'Sources:[^\\n]*(10-K|EDGAR)', flags: 'i' },
            { name: 'Sets a finish date', uses: 'Finish by:[ \\t]*[A-Za-z0-9]' },
          ],
          hints: [
            'Write each line in full. The question line should end with a question mark.',
            'For sources, name the 10-K on EDGAR, the WGI, the Corruption Perceptions Index, the HTS and a Country Commercial Guide.',
          ],
          solution: 'Company: Nike, Inc.\nCountry: Vietnam\nQuestion: What is the biggest risk to Nike’s footwear sourcing in Vietnam, and how could it reduce it?\nWhy it matters: Its 10-K says contract factories in Vietnam make a large share of its shoes, so trouble there would hit sales worldwide.\nSources: the latest 10-K on EDGAR (business, risk factors, Exhibit 21), the World Bank WGI, the Corruption Perceptions Index, the HTS, and the Country Commercial Guide for Vietnam.\nFinish by: four weeks from today, one step a week.',
          review: 'One real firm, one country, one answerable question, the reason it matters, real sources, and a date.',
          after: 'That page is your contract with yourself. Every later step points back to it.',
        },
      },
      { say: 'Keep it small enough to finish. A finished two-page brief beats a brilliant ten-page plan that never ends.' },
      { say: 'Set a finish date four weeks out, and one step a week. A date on paper is what turns a good idea into a finished brief.' },
      {
        check: {
          ask: 'Where in a company’s 10-K do you find its list of subsidiaries?',
          replies: ['The cover page', 'Exhibit 21', 'The auditor’s letter', 'The stock price table'],
          right: 1,
          why: 'Exhibit 21 lists a company’s significant subsidiaries and where each is organized. It is the quickest map of where a firm has set up abroad.',
        },
      },
      {
        note: {
          prompt: 'Write your company, your country and your one question, and why you chose them.',
          example: 'Nike in Vietnam: what is the biggest risk to its shoe sourcing there? I wear its shoes, and so much is made there.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is that scope, written for real. Next time we gather the facts and score your country.' },
    ],
    recap: [
      'Your project is a two-page global brief on one real company, one country and one question.',
      'Choose a firm with a 10-K, and check the country appears in its business section, risk factors or Exhibit 21.',
      'List your sources now: the 10-K, the WGI and CPI, the tariff, a Country Commercial Guide.',
      'Write a six-line scope with a finish date, and keep it small enough to finish.',
    ],
    words: [
      { term: 'scope', means: 'what a project will and will not cover, set down before the work starts' },
      { term: '10-K', means: 'the annual report a U.S. public company files with the SEC' },
      { term: 'Exhibit 21', means: 'the part of a 10-K that lists a company’s significant subsidiaries' },
      { term: 'research question', means: 'the one question a project sets out to answer' },
      { term: 'deliverable', means: 'the finished thing a project hands over, such as a report' },
    ],
    homework: {
      deed: 'Choose your company, country and question, and write the scope',
      how: 'Pick a public company and one foreign country it sells, makes or buys in. Open its latest 10-K on EDGAR and confirm the country appears in its business section, risk factors or Exhibit 21. Write the six-line scope: company, country, question, why it matters, sources, finish date.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ib301-14',
    title: 'Your project: gather the facts and score',
    minutes: 13,
    goals: [
      'Find the facts a global brief needs in a company’s 10-K',
      'Keep a fact table with a source and a date for every number',
      'Score your country and draft bullets under each heading',
    ],
    steps: [
      {
        say: 'Step two: do the work. Today you gather the facts for your brief and score your country, with methods you already know.',
        board: {
          title: 'IB 301 · Lesson 14: Gather and score',
          lines: [
            'Step 2 of 4: do the work',
            'From the 10-K: how much, where, and what risks',
            'From public data: the scorecard and the duty',
          ],
        },
      },
      { say: 'Start in the 10-K. Four places hold most of what a global brief needs.' },
      {
        say: 'Here they are. Read them with your one question beside you.',
        board: {
          title: 'Four places in a 10-K',
          lines: [
            'Item 1, Business: where it sells, makes and buys',
            'Item 1A, Risk Factors: the risks it names itself',
            'The notes: revenue by region or country',
            'Exhibit 21: its subsidiaries, by country',
          ],
        },
      },
      { say: 'Risk factors are written by lawyers to warn investors, so they list everything. Note the ones that name your country or its region.' },
      { say: 'The revenue note gives you scale. Work out what share of sales comes from abroad, or from your country’s region.' },
      {
        solve: {
          title: 'Share of sales abroad',
          prompt: 'A firm reports $40.0 billion of revenue: $27.6 billion in the U.S. and the rest abroad. What percent of its revenue comes from abroad?',
          answer: 31,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Abroad = total − U.S.',
            '$12.4 billion ÷ $40.0 billion, times 100.',
          ],
          solution: 'Abroad = 40.0 − 27.6 = $12.4 billion. 12.4 ÷ 40.0 = 0.31, so 31% of revenue comes from abroad.',
        },
      },
      { say: 'Thirty-one percent. A number like that tells your reader how much the world beyond home matters to this firm.' },
      { say: 'Some firms split revenue only into broad regions, not countries. Then say so plainly, and use the region as your best figure.' },
      {
        say: 'Keep a fact table as you go: each fact, its number, its source, and the page or date. You will thank yourself in step three.',
        board: {
          title: 'Your fact table',
          lines: [
            'Fact · Number · Source · Page or date',
            '“Share of sales abroad” · 31% · 10-K, FY2025 · p. 48',
            'One row a fact; no fact without a source',
          ],
        },
      },
      {
        lab: {
          title: 'Building the fact table',
          at: 2,
          intro: 'Come to the manifest desk. Marcus keeps every shipment traceable. Let us build your fact table the same way.',
          steps: [
            {
              do: 'Enter the scorecard numbers',
              see: 'Your country’s WGI stability percentile, rule of law estimate and CPI score go in, each turned to 0–10 and dated, as in lesson 6.',
            },
            {
              do: 'Look up the duty',
              ask: 'Your firm ships its product from the U.S. into your country. Whose tariff sets the duty?',
              replies: ['The U.S. HTS', 'Your country’s own tariff schedule', 'No one’s: exports are duty-free everywhere'],
              right: 1,
              why: 'Duty is charged by the country the goods enter. For an export, find the importing country’s rate, often in its Country Commercial Guide or the WTO’s tariff data.',
            },
            {
              do: 'Add a fact from a blog post',
              ask: 'A blog says the firm “is leaving” your country, and gives no source. What do you do with it?',
              replies: ['Put it in as a fact', 'Find a primary source, such as a filing or a major outlet, first', 'Leave the source column blank'],
              right: 1,
              why: 'An unsourced claim is a lead, not a fact. Check it in the firm’s own filings or a reliable outlet. If you cannot, leave it out.',
            },
            {
              do: 'Count the rows',
              see: 'Fifteen facts, each with a number, a source and a date. Marcus nods: a brief built on this table can be checked by anyone.',
            },
          ],
          record: 'Write the three facts in your table that matter most for your question.',
          after: 'That table is the backbone of your brief. Everything you claim will point to a row in it.',
        },
      },
      { say: 'Then the scorecard. Same weights as before, 40, 30 and 30, then once more with other fair weights. Note whether the picture changes.' },
      {
        check: {
          ask: 'Your firm’s 10-K says “we face risks in all the countries where we operate.” How useful is that for your brief?',
          replies: ['Very: quote it as the main finding', 'A little: look for risks that name your country or region', 'Not at all: risk factors are never useful', 'Very: it proves your country is risky'],
          right: 1,
          why: 'A blanket warning names nothing specific. The useful risk factors name your country, its region or something that happens there, such as a supplier or a law.',
        },
      },
      { say: 'Draft as you go, roughly. Under each heading of your brief, write two or three bullets now. Polish is for step three.' },
      {
        say: 'Here are the headings to draft under.',
        board: {
          title: 'Draft under each heading',
          lines: [
            'Bottom line: a first guess, to be tested',
            'Why it is there: the motive, with evidence',
            'Risks: your score and the top two risks',
            'Rules: the duty, trade deals, compliance flags',
            'How it runs: its strategy and structure',
          ],
        },
      },
      {
        check: {
          ask: 'What belongs in your fact table’s source column?',
          replies: ['“The internet”', '“Company 10-K, fiscal 2025, page 48”', '“I think so”', 'Nothing, if the fact is well known'],
          right: 1,
          why: 'A source a reader can find again: the document, the year and the page. “The internet” cannot be checked, and well-known facts are often wrong or out of date.',
        },
      },
      {
        explain: {
          ask: 'Explain why every fact in your table needs a source and a date.',
          look: ['check', 'source', 'date', 'trust'],
          model: 'A source lets anyone check the fact, including me in step three. A date shows how fresh it is, since numbers change every year. Together they make the brief trustworthy.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework: fill the fact table and the scorecard for real, and draft your bullets. Next time we check it all and make it better.' },
    ],
    recap: [
      'The 10-K’s business section, risk factors, revenue notes and Exhibit 21 hold most of a global brief’s facts.',
      'Keep a fact table: each fact, its number, its source and its page or date.',
      'Treat unsourced claims as leads: find a primary source or leave them out.',
      'Score your country at two sets of weights, and draft bullets under every heading.',
    ],
    words: [
      { term: 'risk factors', means: 'Item 1A of a 10-K, where a company lists the risks that could hurt it' },
      { term: 'fact table', means: 'a working list of every fact used, with its number, source and date' },
      { term: 'primary source', means: 'the original record of a fact, such as a filing or official data' },
      { term: 'segment note', means: 'the part of the financial statements that splits revenue by product or region' },
    ],
    homework: {
      deed: 'Build your fact table and score your country',
      how: 'Using your company’s 10-K, the WGI, the CPI and the tariff for its main product, build a fact table of at least twelve rows, each with a source and a date. Score your country at 40/30/30 and one other set of weights. Draft two or three bullets under each heading.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ib301-15',
    title: 'Your project: check and improve your brief',
    minutes: 13,
    goals: [
      'Check every fact and sum in your draft against its source',
      'Test the brief’s logic and balance, and name the case against you',
      'Use a real reader’s answers to make it clearer',
    ],
    steps: [
      {
        say: 'Step three. A first draft is never the brief. Today you check it like an auditor, then improve it like an editor.',
        board: {
          title: 'IB 301 · Lesson 15: Check and improve',
          lines: [
            'Step 3 of 4: make it right, then make it clear',
            'Check the facts, the sums and the logic',
            'Then a real reader',
          ],
        },
      },
      { say: 'First the facts. Go down your fact table and open each source again. Is the number right, and is it the latest year?' },
      {
        say: 'Here are the checks, in order.',
        board: {
          title: 'The checks, in order',
          lines: [
            'Facts: every number matches its source',
            'Sums: every percent and score worked again',
            'Logic: each claim backs the bottom line',
            'Balance: the case against you is there too',
            'Clarity: a stranger gets it in two minutes',
          ],
        },
      },
      { say: 'Do them in that order. There is no point polishing a sentence whose number is wrong.' },
      { say: 'Work out every number again yourself, not just the hard ones. Most errors I found in reports were in the easy sums.' },
      {
        solve: {
          title: 'Fix the percent',
          prompt: 'Your draft says sales in the region rose from $2.5 billion to $3.0 billion, “up 16.7%.” What is the correct percent increase?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Percent change = change ÷ the OLD value × 100.',
            'Change is $0.5 billion. Divide by $2.5 billion.',
          ],
          solution: 'Change = 3.0 − 2.5 = $0.5 billion. 0.5 ÷ 2.5 = 0.20, so up 20%. The draft divided by the new value, 3.0, which gives 16.7%.',
        },
      },
      {
        say: 'That is the commonest slip in business writing. Percent change divides by the old number, never the new one.',
        board: {
          title: 'Percent change',
          lines: [
            'Change ÷ old value × 100',
            '2.5 → 3.0: 0.5 ÷ 2.5 = 20%',
            'Not 0.5 ÷ 3.0 = 16.7%',
          ],
        },
      },
      { say: 'Then the logic. Read your bottom line, then each section, and ask: does this back it, weaken it, or neither? Cut the neithers.' },
      { say: 'Then balance. A brief that only argues one way is a sales pitch. Name the strongest point against your bottom line, and answer it.' },
      {
        check: {
          ask: 'Your scorecard puts the country at 6.1, but other fair weights give 5.4. What should your brief do?',
          replies: ['Report only 6.1', 'Report both, and say the risk view depends on the weights', 'Drop the scorecard', 'Average them without saying so'],
          right: 1,
          why: 'As in lesson 6, a result that moves with fair weights must be reported as uncertain. Give both, say what drives the gap, and let the reader judge.',
        },
      },
      {
        say: 'Now a real reader. Find one person, a friend or a family member, and give them two minutes with your brief.',
        board: {
          title: 'The reader test',
          lines: [
            'Give it to someone outside the class',
            'Ask: what should the firm do, and why?',
            'If they cannot say, your top is unclear',
            'Ask: what confused you? Fix that first',
          ],
        },
      },
      { say: 'Do not explain while they read. Your brief will not have you beside it when a manager opens it.' },
      { say: 'Then write down what they said, word for word. Their confusion is your to-do list, most important item first.' },
      {
        code: {
          title: 'Rewrite a weak paragraph',
          kind: 'write',
          prompt: 'Rewrite this paragraph so it opens with what the firm should do, gives one number with its source and year in brackets, and names the strongest point against it.',
          starter: 'There are a lot of things going on in Vietnam that are important. Some of them are good and some are bad. The company should maybe think about it. Things are changing a lot there these days.',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'The first sentence says what the firm should do', uses: '^[^.]*\\bshould\\b', flags: 'i' },
            { name: 'Cites a source and year in brackets', uses: '\\([^)]*20\\d\\d[^)]*\\)' },
            { name: 'Names the point against it', uses: '\\b(however|but|although|on the other hand)\\b', flags: 'i' },
            { name: 'No vague filler', lacks: 'a lot of things|maybe think|things are changing', flags: 'i' },
          ],
          hints: [
            'Start with “The firm should…” and your recommendation.',
            'Then one fact with its source and year in brackets, then “However, …” for the risk, and how to answer it.',
          ],
          solution: 'The firm should keep growing its sourcing in Vietnam, with a second country as a backup. Its stability score is a solid 6.2 of 10 on our scorecard (World Bank WGI, 2024), and its factories already make a large share of the firm’s shoes. However, so much output in one country is a risk in itself, as factory closures during the pandemic showed. A second source would cost more per pair, but it would protect sales if Vietnam stalls.',
          review: 'The recommendation first, a sourced and dated number, the strongest counterpoint named and answered, and no filler.',
          after: 'Better. Same facts, but now a reader knows what to do, why, and what could go wrong.',
        },
      },
      {
        check: {
          ask: 'Your reader says the brief is clear but “too long.” It runs three and a half pages. What do you cut first?',
          replies: ['The bottom line', 'Facts that neither back nor weaken the bottom line', 'Every source', 'The risks'],
          right: 1,
          why: 'Cut what does no work. The bottom line, the sources and the risks are the brief’s spine; facts that neither support nor challenge it are the fat.',
        },
      },
      {
        note: {
          prompt: 'Write the three changes your reader’s answers made you want, most important first.',
          example: 'Move the recommendation to the top; date the tariff figure; cut the history section.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework: run every check on your brief, test it on one real reader, and make the changes. Next time you finish it and show it.' },
    ],
    recap: [
      'Check in order: facts, sums, logic, balance, clarity. Fix the numbers before polishing the words.',
      'Percent change divides by the old value, never the new.',
      'Name the strongest point against your bottom line, and answer it.',
      'Test the brief on a real reader: if they cannot say what to do and why, fix the top first.',
    ],
    words: [
      { term: 'percent change', means: 'the change between two values divided by the old value, times 100' },
      { term: 'counterargument', means: 'the strongest point against your conclusion' },
      { term: 'reader test', means: 'giving a draft to a real reader and asking what it says, to find what is unclear' },
      { term: 'fact-check', means: 'checking each fact and number against its source' },
    ],
    homework: {
      deed: 'Check your brief and test it on a real reader',
      how: 'Open every source in your fact table and confirm each number and year. Work out every sum again. Add the strongest point against your bottom line. Give the brief to one person for two minutes, ask what the firm should do and why, then make the three most important changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ib301-16',
    title: 'Your project: finish it and show it',
    minutes: 12,
    goals: [
      'Finish a clean final brief and a one-minute spoken version',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next in international business',
    ],
    steps: [
      {
        say: 'Last step, and last lesson. Today you finish the brief, show it to someone, and learn to talk about it so it opens doors.',
        board: {
          title: 'IB 301 · Lesson 16: Finish and show',
          lines: [
            'Step 4 of 4: finish it, share it, name it',
            'A clean final brief and a one-minute version',
            'Then: your résumé, your interviews, what’s next',
          ],
        },
      },
      { say: 'Finishing means a clean copy: your name, the date, a title that states the question, sources at the end, and no notes to yourself left in.' },
      {
        say: 'Here is the final checklist.',
        board: {
          title: 'The final checklist',
          lines: [
            'A title that states the question; name and date',
            'The bottom line in the first two lines',
            'Every number sourced and dated',
            'The case against you named and answered',
            'Saved as a PDF: two pages, plus sources',
          ],
        },
      },
      { say: 'Save it as a PDF. It looks the same on every screen, and nobody can change it by accident.' },
      { say: 'Then the one-minute version. Many people will never read two pages, but they will listen for a minute: your bottom line, two reasons, one risk.' },
      { say: 'Share it with someone who would care: a teacher, a mentor, someone who works in trade. Ask them one question back.' },
      {
        code: {
          title: 'A résumé bullet and a summary',
          kind: 'write',
          prompt: 'Write a résumé bullet for your project, then a blank line, then a two-sentence summary for a portfolio or an email.',
          starter: 'I was responsible for doing a project about a company.',
          tests: [
            { name: 'Two parts: the bullet, then the summary', paragraphs: [2, 2] },
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'The bullet starts with an action verb', uses: '^\\s*[-•]?\\s*(Researched|Analyzed|Wrote|Assessed|Evaluated|Prepared|Built)\\b', flags: 'i' },
            { name: 'Says what you made', uses: 'brief|report', flags: 'i' },
            { name: 'Has a number in it', uses: '\\d' },
            { name: 'No “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Begin the bullet with a verb such as “Researched,” name the brief, and add a number and your recommendation.',
            'Then a blank line, and two sentences: what you did and how, and where the reader can see it.',
          ],
          solution: '- Researched and wrote a two-page global business brief on Nike’s shoe sourcing in Vietnam, scoring country risk from 3 public measures and recommending a second-country backup.\n\nFor my international business class, I chose one real company and one country, built a sourced fact table from its 10-K and public data, and tested the brief on a real reader before finishing it. The full brief and its sources are attached.',
          review: 'An action verb, the thing made, a number and the recommendation in the bullet; a short, honest summary of how it was done.',
          after: 'Notice the bullet starts with a verb, names what you made, shows a number and says what you found. Recruiters read that.',
        },
      },
      { say: 'That bullet works because it shows what you did, not what you were in charge of. Keep every bullet on your résumé to that standard.' },
      {
        say: 'In an interview, tell it with STAR: situation, task, action, result. Two minutes, and end on what you learned.',
        board: {
          title: 'Telling it in an interview: STAR',
          lines: [
            'Situation: the company, the country, the question',
            'Task: what you set out to find',
            'Action: the sources, the scorecard, the checks',
            'Result: your recommendation, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time you analyzed a risk.” What is the strongest way to begin?',
          replies: [
            '“I’m a very analytical person.”',
            '“For a class brief, I asked what most threatened one firm’s factories in one country…”',
            '“I don’t have any work experience yet.”',
            '“Risk is very important in business.”',
          ],
          right: 1,
          why: 'It starts STAR with a real situation and question. Claims about yourself prove nothing, and saying you have no experience throws away the project you do have.',
        },
      },
      { say: 'Be honest about what it is: a class project from public data, not consulting for the firm. Said plainly, that is still impressive.' },
      {
        say: 'And here is what to learn next, if this class caught you.',
        board: {
          title: 'What to learn next',
          lines: [
            'IB 302: currency risk and paying across borders',
            'IB 303: managing across cultures',
            'IB 304: choosing a market and how to enter it',
            'The CGBP credential, from NASBITE International',
            'Free: trade.gov’s export guides and webinars',
          ],
        },
      },
      { say: 'And keep the habit. When a headline mentions tariffs, sanctions or a factory moving, ask this class’s questions: why there, what risk, which rules.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            '“Responsible for a global project.”',
            '“Researched one firm’s sourcing risk in Vietnam and recommended a backup.”',
            '“Good at international business.”',
            '“Did a lot of research online.”',
          ],
          right: 1,
          why: 'It starts with a verb, names a concrete thing made, and says what was found. The others are duties or claims a recruiter cannot check.',
        },
      },
      {
        explain: {
          ask: 'Give your project’s bottom line in under a minute, as you would to an interviewer.',
          look: ['company', 'country', 'risk', 'recommend'],
          model: 'I looked at Nike’s shoe sourcing in Vietnam. Vietnam scores well on stability and makes a large share of its shoes, but that concentration is the biggest risk. I recommended keeping Vietnam and building a second source as a backup.',
        },
      },
      { pause: PAUSE },
      { say: 'That is IB 301. You can now read a trade deal, a risk, a contract and a firm. Go and use it. It has been a real pleasure.' },
    ],
    recap: [
      'Finish with a clean PDF: a question for a title, the bottom line first, every number sourced and dated.',
      'Have a one-minute version: your bottom line, two reasons, one risk.',
      'On a résumé, start with an action verb and name what you made and found; in an interview, use STAR.',
      'Next: IB 302, 303 and 304, the CGBP credential, and trade.gov’s free guides.',
    ],
    words: [
      { term: 'STAR method', means: 'telling an example in an interview as situation, task, action and result' },
      { term: 'action verb', means: 'a verb that opens a résumé bullet with what you did, such as “researched”' },
      { term: 'portfolio', means: 'a collection of finished work you can show employers' },
      { term: 'CGBP', means: 'Certified Global Business Professional, a credential in international trade from NASBITE International' },
    ],
    homework: {
      deed: 'Finish your brief, share it, and add it to your résumé',
      how: 'Run the final checklist and save the brief as a PDF. Practice the one-minute version out loud twice, then share the brief with one person who would care and ask them one question. Add your résumé bullet, and write your STAR answer in four lines.',
      link: 'https://www.trade.gov/learn-how-export',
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
  {
    ask: 'You import goods with a $12,000 invoice price, $1,000 of freight and insurance, 5% duty on the price paid, and $500 in fees. What is the landed cost?',
    replies: ['$14,100', '$13,500', '$12,600', '$14,150'],
    right: 0,
    why: 'Duty is 5% of $12,000 = $600. Landed cost = 12,000 + 1,000 + 600 + 500 = $14,100. On a CIF basis the duty would be $650, giving $14,150.',
  },
  {
    ask: 'Goods are sold CIF Rotterdam, and they are damaged at sea on the way. Who bears the risk of that loss?',
    replies: ['The seller, because it paid the freight', 'The buyer, because the risk passed when the goods were loaded', 'The port of Rotterdam', 'The customs broker'],
    right: 1,
    why: 'Under CIF the seller pays freight and insurance to the named port, but the risk passes to the buyer once the goods are on board at shipment. The buyer claims on the insurance.',
  },
  {
    ask: 'A risk source rates inflation 0–10, where 10 is worst. A country scores 8. On your scorecard, where higher means safer, what do you enter?',
    replies: ['8', '0.8', '2', '18'],
    right: 2,
    why: 'Flip a score where higher is worse: 10 − 8 = 2. Entering 8 would make a high-inflation country look safe.',
  },
  {
    ask: 'A new customer will not say what a costly product is for, wants to pay cash from a third country, and declines the warranty. What should you do?',
    replies: ['Ship it if no name matches the screening list', 'Raise the price to cover the risk', 'Ask the customer which wording avoids a license', 'Hold the order, keep the records and escalate to compliance'],
    right: 3,
    why: 'These are red flags on the Commerce Department’s own list. A clean name search is not enough: hold the order, document it, and let compliance decide.',
  },
  {
    ask: 'Wrenches from Mexico cross into the U.S. duty-free only if they meet USMCA’s rules of origin. What must the importer be able to do?',
    replies: ['Prove the goods qualify, with the supplier’s origin records', 'Show the wrenches were trucked, not shipped', 'Pay the duty first and claim it back later in every case', 'Nothing: all goods from Mexico are duty-free'],
    right: 0,
    why: 'A trade deal’s zero duty holds only for goods that meet its rules of origin, and the importer must be able to prove it. Where the inputs come from can decide it.',
  },
  {
    ask: 'A U.S. parent sells 5,000 units to its foreign unit at $6 each. Unrelated buyers pay $10. How much profit has the low price moved abroad?',
    replies: ['$50,000', '$30,000', '$20,000', '$4,000'],
    right: 2,
    why: 'Transfer prices must be at arm’s length. The gap is $10 − $6 = $4 a unit, times 5,000 = $20,000 of profit booked abroad instead of in the U.S.',
  },
  {
    ask: 'A firm wants one salesperson in a new country within weeks, to test the market, without forming a company there. What fits best?',
    replies: ['Form a subsidiary first', 'Call her a freelancer to skip local labor law', 'Open a branch and wait for registration', 'Hire her through an employer of record'],
    right: 3,
    why: 'An employer of record employs her legally under local law and runs payroll, with no new company. Calling a full-time worker a freelancer is misclassification.',
  },
  {
    ask: 'Your manager will read only the first two lines of your country brief. What must those lines hold?',
    replies: ['The bottom line and the main reason for it', 'The country’s history and population', 'A list of every source used', 'A thank-you to the reader'],
    right: 0,
    why: 'Bottom line up front: the answer and what drives it come first. Everything below backs it up, so a busy reader still knows what to do.',
  },
  {
    ask: 'Your draft says regional sales rose from $4 billion to $5 billion, “up 20%.” What is the correct percent change?',
    replies: ['20%', '1%', '25%', '80%'],
    right: 2,
    why: 'Percent change divides by the old value: (5 − 4) ÷ 4 = 25%. Dividing by the new value, 5, gives the wrong 20%.',
  },
  {
    ask: 'Which résumé bullet best describes a class project on a firm’s risk abroad?',
    replies: ['“Responsible for an international project.”', '“Very interested in global business.”', '“Did lots of online research about a company.”', '“Analyzed one firm’s sourcing risk in Vietnam and recommended a backup supplier.”'],
    right: 3,
    why: 'A strong bullet starts with an action verb, names what was made or done, and says what was found. Duties and claims cannot be checked.',
  },
];
