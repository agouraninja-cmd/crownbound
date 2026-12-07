// IB 304 — Global Strategy & Market Entry. Professor Ezekiel Mwangangi, the
// Warehouse (the Guild Hall, Goldmark). The capstone of the International
// Business track: choosing which markets to enter (the funnel, a market's size,
// CAGE distance, a weighted screen), the entry modes (exporting, licensing,
// franchising, joint ventures, a wholly owned subsidiary), localizing product,
// price and promotion (and the gray market), and a capstone case, Larkspur
// Outdoor (made up), taken from screen to a written plan. Recurring numbers:
//   Screen weights 40 / 20 / 25 / 15 (size, growth, ease, closeness):
//   A 6.25, B 6.8, C 7.0, D 6.15; with 60 / 10 / 20 / 10: A 7.2, D 6.7, B 6.5, C 6.0.
//   Mugs: 40 cartons × $200 = $8,000; freight and insurance $1,200; customs value
//   $9,200; duty 10% = $920; trucking $300; landed $10,420 ($260.50 a carton).
//   Price chain: landed 26 × 1.2 × 1.5 = $46.80.
//   Larkspur: sells to the distributor at $14, costs $8; entry $450,000 → 75,000 bottles.
// IB 301 taught why firms go abroad, risk, law and the forms a firm takes; this
// class uses them. The marketing tools (the four Ps) are MKT 201's. Its stations:
// 0 the demonstration table, 1 the crates and pallets (Hadiza), 2 the manifest
// desk (Marcus). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ib304-1',
    title: 'Choosing which markets to enter',
    minutes: 13,
    goals: [
      'Estimate the size of a market from a few numbers',
      'Use the four kinds of distance to judge how far a market really is',
      'Rank countries with a weighted screen and see how weights change the answer',
    ],
    steps: [
      {
        say: 'Welcome to the capstone. In IB 301 you learned why firms go abroad. This class is about doing it well, starting with the first choice: where.',
        board: {
          title: 'IB 304 · Lesson 1: Choosing markets',
          lines: [
            'Start wide, screen down to a short list',
            'Size it. Distance it. Rank it.',
            'Then go deep on two or three',
          ],
        },
      },
      { say: 'A common first mistake is picking a country because it is big, or because someone liked the trip. We will use a method instead.' },
      {
        say: 'Think of a funnel. Dozens of countries at the top, a handful after a quick screen, two or three after deep research, then one to try first.',
        board: {
          title: 'The funnel',
          lines: [
            '1. Broad screen: size, growth, income, access',
            '2. Fit screen: demand for YOUR product, rivals, rules',
            '3. Deep dive: customers, channels, costs (2 or 3 countries)',
            '4. Pilot: enter one, learn, then scale',
          ],
        },
      },
      { say: 'Population is not a market. The addressable market is people who want your product, can pay for it, and can be reached. Each cut shrinks it.' },
      {
        say: 'So size a market in steps. Start with population and keep multiplying down. Here is a made-up example.',
        board: {
          title: 'Sizing a market',
          lines: [
            'Customers = population × share who fit × share who can pay',
            'Value = customers × units a year × price',
            'Pop 20 million × 30% fit = 6 million',
            '× 50% can pay = 3 million customers',
            '3 million × 2 a year × $40 = $240 million a year',
          ],
        },
      },
      {
        solve: {
          title: 'Size a market',
          prompt: 'A country has 60 million people. 25% are the kind of buyer your product suits, and 40% of those can afford it. Each buys 3 a year at $12. What is the yearly market value, in millions of dollars?',
          answer: 216,
          unit: 'million dollars',
          hints: [
            'Customers first: 60 million × 0.25 × 0.40.',
            'That gives 6 million customers. Now multiply by 3 units and by $12.',
          ],
          solution: '60 million × 0.25 = 15 million fit the profile. × 0.40 = 6 million can pay. 6 million × 3 units = 18 million units. 18 million × $12 = $216 million a year.',
          after: 'A rough number like this can be well off. Its job is to rank countries, not to appear in an audit.',
        },
      },
      { say: 'Check your guesses against real data: national statistics, trade associations and the World Bank’s free data. Say where each number came from.' },
      {
        check: {
          ask: 'Premium espresso machines. Country P: 90 million people, low income. Country Q: 12 million, high income, café culture. Which is the bigger market?',
          replies: ['P, because it has more people', 'P, because low prices sell more', 'Q may be bigger, since far more of its people fit and can pay', 'They are equal, since both are countries'],
          right: 2,
          why: 'A market counts people who fit and can pay. A small, rich country with the right habits can be worth more than a large one where few can afford the product.',
        },
      },
      { say: 'Size is half of it. The other half is distance: a big market can be too far to serve at a profit. Pankaj Ghemawat gave us a checklist in 2001.' },
      {
        say: 'He named four distances. Each is a different kind of cost.',
        board: {
          title: 'CAGE distance',
          lines: [
            'Cultural: language, religion, norms, trust',
            'Administrative: laws, tariffs, trade deals, politics',
            'Geographic: miles, time zones, ports, borders',
            'Economic: income gaps, costs, infrastructure',
            'Far on one letter does not mean far on all four',
          ],
        },
      },
      { say: 'Distance depends on the product. Frozen food feels geographic distance. A law firm feels administrative distance. A pun feels cultural distance.' },
      {
        check: {
          ask: 'A firm finds Country R shares its language, has a free-trade deal with its home, but is 9,000 miles away. Which distance is large?',
          replies: ['Geographic', 'Cultural', 'Administrative', 'Economic'],
          right: 0,
          why: 'Same language is low cultural distance, and a trade deal is low administrative distance. Nine thousand miles is geographic distance, which hits shipping time and cost.',
        },
      },
      {
        say: 'Now put it together. A weighted screen is the scorecard you used for risk in IB 301, with new factors. Choose them, weigh them, score each country.',
        board: {
          title: 'The screening matrix',
          lines: [
            'Pick 4 to 6 factors: size, growth, ease, distance, risk',
            'Weights add up to 100%',
            'Score each country 1 to 10 on each factor',
            'Total = sum of (weight × score)',
            'Add a gate: a country that fails on risk or law is out',
          ],
        },
      },
      {
        lab: {
          title: 'Rank four countries',
          at: 1,
          intro: 'Come to the crates. Hadiza has four crates, A to D, each with a country card. We will rank them for a first export.',
          steps: [
            {
              do: 'Read the four country cards',
              see: 'A: huge but hard to enter. B: balanced. C: small, fast-growing, easy and close. D: large, middling growth, heavy paperwork. Scores run 1 to 10, and higher is better.',
            },
            {
              do: 'Score country B',
              ask: 'Weights: size 40%, growth 20%, ease 25%, closeness 15%. B scores 6, 8, 7 and 7. What is B’s total?',
              replies: ['6.8', '7.0', '27.0'],
              right: 0,
              why: '6 × 0.40 = 2.4, 8 × 0.20 = 1.6, 7 × 0.25 = 1.75, 7 × 0.15 = 1.05. The sum is 6.8. If you got 27, you added scores and skipped the weights.',
            },
            {
              do: 'Total the other three',
              see: 'A scores 6.25, C scores 7.0 and D scores 6.15. C comes out on top, B second, A third and D last.',
            },
            {
              do: 'Change the weights: size now counts 60%',
              ask: 'Size 60%, growth 10%, ease 20%, closeness 10%. Who rises to the top?',
              replies: ['Country A', 'Country B', 'Country C'],
              right: 0,
              why: 'A has the top size score, 9, so the heavier weight lifts it to 7.2 and drops C to 6.0. The ranking turns on the weights, so argue about those first.',
            },
          ],
          record: 'In your own words: why argue about the weights before anyone sees the scores?',
          after: 'A matrix is a way to think, not a verdict. Show your weights so others can challenge them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a country’s population a poor measure of its market, and what do you use instead?',
          look: ['fit', 'afford', 'reach', 'customers'],
          model: 'Many people in a country may not want the product or may not be able to pay for it. Better: start with population, then keep only those who fit, can afford it and can be reached.',
        },
      },
      { pause: PAUSE },
      { say: 'The last gate is a pilot. Even the best screen is a guess, so enter one market, learn, and let real sales set the next step.' },
      { say: 'Today you learned to shrink a world of countries to a short list. Next: how to get in.' },
    ],
    recap: [
      'Screen in a funnel: broad screen, fit screen, deep dive, then a pilot.',
      'Size a market by multiplying down: population × share who fit × share who can pay × units × price.',
      'CAGE distance: cultural, administrative, geographic and economic. Far on one is not far on all.',
      'A weighted screen ranks countries, but the weights decide the answer, so state and debate them.',
    ],
    words: [
      { term: 'market screening', means: 'narrowing many possible countries to a short list with agreed criteria' },
      { term: 'CAGE distance', means: 'cultural, administrative, geographic and economic distance between two countries' },
      { term: 'addressable market', means: 'the customers who fit the product, can pay, and can be reached' },
      { term: 'weighted score', means: 'a total that multiplies each factor’s score by its importance and adds them up' },
      { term: 'pilot', means: 'a small first entry used to learn before committing more' },
    ],
    homework: {
      deed: 'Screen five countries for one product',
      how: 'Pick a product, real or an idea, and five countries. On the World Bank’s free data site find each one’s population and GDP per person. Score them on four factors with weights you choose, total them, and write two sentences defending the top one.',
      link: 'https://data.worldbank.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ib304-2',
    title: 'Entry modes: exporting, licensing, joint ventures',
    minutes: 14,
    goals: [
      'Compare the main entry modes on control, investment and risk',
      'Work out the landed cost of an export and the income from a license',
      'Match an entry mode to a firm’s situation',
    ],
    steps: [
      {
        say: 'Welcome back. You have picked a country. Now how do you get in? There is a ladder of commitment, and each rung asks for more money and more nerve.',
        board: {
          title: 'IB 304 · Lesson 2: Entry modes',
          lines: [
            'Export · License · Joint venture · Own subsidiary',
            'More control costs more money and more risk',
            'No mode is best. Each fits a situation.',
          ],
        },
      },
      { say: 'Marcus files export paperwork all day, so we start at his desk. Exporting is the mode where a firm makes at home and sells abroad.' },
      {
        say: 'Exporting is the lowest rung. You can sell through a middleman, which is indirect, or find the buyer yourself, which is direct.',
        board: {
          title: 'Exporting',
          lines: [
            'Make at home, sell abroad',
            'Indirect: through a trading company or export agent',
            'Direct: you find the buyer or distributor yourself',
            'Low cost and risk. Less control; shipping and duty raise price',
          ],
        },
      },
      { say: 'It tests a market cheaply. The weak points: your distributor may carry your rival too, and costs pile up on the way to the shelf. Watch them pile up.' },
      {
        lab: {
          title: 'Pricing a first export order',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has your first export order: forty cartons of ceramic mugs for a store chain abroad.',
          steps: [
            {
              do: 'Read the quote',
              see: 'Forty cartons at $200 each, ex-factory: $8,000. That is the price at your door, before any shipping.',
            },
            {
              do: 'Add freight and insurance to the port abroad',
              see: 'Ocean freight and insurance come to $1,200. Many countries charge duty on cost plus freight and insurance, the CIF value.',
            },
            {
              do: 'Work out the customs value',
              ask: 'What is the customs value, goods plus freight and insurance?',
              replies: ['$8,000', '$9,200', '$10,420'],
              right: 1,
              why: '$8,000 + $1,200 = $9,200. That is the figure the border applies the duty rate to. The later costs are not part of it.',
            },
            {
              do: 'Apply a 10% duty',
              ask: 'The duty rate is 10% of the customs value. How much duty?',
              replies: ['$800', '$920', '$1,042'],
              right: 1,
              why: '10% of $9,200 is $920. Using $8,000 would give $800, which understates the bill and could be an error on the entry.',
            },
            {
              do: 'Add the importer’s trucking and total it',
              see: 'Trucking adds $300. Landed cost: 8,000 + 1,200 + 920 + 300 = $10,420, or $260.50 a carton. Your $200 carton is now about 30% dearer, before the importer earns a cent.',
            },
          ],
          record: 'In your own words: name three costs that make an exported product cost more abroad than at home.',
          after: 'This pile-up is called price escalation. It is why many exporters eventually look for another way in.',
        },
      },
      {
        say: 'The next rung is licensing. A firm lets a foreign company use its patent, brand or process in return for fees.',
        board: {
          title: 'Licensing',
          lines: [
            'Another firm uses your IP and pays you for it',
            'Royalty = rate × the licensee’s sales',
            'Little capital, fast. The licensee may turn rival.',
            'Franchising: a license plus a whole business system',
          ],
        },
      },
      { say: 'The risk is the know-how. A licensee learns your craft and may compete later. Guard it with quality checks, short terms and a registered trademark.' },
      {
        solve: {
          title: 'Export or license?',
          prompt: 'Exporting: 100,000 units a year, with $6 of profit each. Licensing: a 5% royalty on a licensee that sells 400,000 units at $20. Ignoring other costs, how many dollars a year more does exporting earn?',
          answer: 200000,
          unit: 'dollars',
          hints: [
            'Exporting: 100,000 × $6 = ?',
            'Licensing: the licensee sells 400,000 × $20, and you get 5% of that.',
          ],
          solution: 'Export: 100,000 × $6 = $600,000. Licensing: 400,000 × $20 = $8,000,000 in sales, and 5% is $400,000. Exporting earns $200,000 more, but it needs the firm’s own sales effort and capital.',
          after: 'Higher income is not the whole answer. Licensing takes almost no capital, and it may reach more countries at once.',
        },
      },
      {
        say: 'Next, the joint venture: two or more firms form a new company and share what it owns, what it costs and what it earns.',
        board: {
          title: 'Joint venture',
          lines: [
            'A new company owned by two or more firms',
            'Shares ownership, cost, risk and profit',
            'Local partner: contacts, market knowledge, permits',
            'Price: shared control, clashes, know-how may leak',
          ],
        },
      },
      { say: 'Some countries, in some sectors, require a local partner. Many joint ventures end in disputes. Write the exit terms into the contract at the start.' },
      {
        say: 'At the top is full ownership: a wholly owned subsidiary. You can build it new, which is a greenfield, or buy a going business.',
        board: {
          title: 'Wholly owned subsidiary',
          lines: [
            'Greenfield: build from scratch, slow, built your way',
            'Acquisition: buy a going business, fast, hard to blend',
            'Most control, and all of the profit',
            'Most money and political risk. Hard to exit',
          ],
        },
      },
      {
        say: 'Here they are side by side. Read it down and you see the trade.',
        board: {
          title: 'The ladder compared',
          lines: [
            'Export: control medium · investment low · risk low',
            'License: control low · investment very low · risk of rivals',
            'Joint venture: control shared · investment medium',
            'Subsidiary: control high · investment high · risk high',
          ],
        },
      },
      {
        check: {
          ask: 'A small firm has a hit sauce and little cash. It wants to be in five countries within a year. Which mode fits best?',
          replies: ['Build a factory in each country', 'Buy a competitor in each country', 'Exporting from home only, forever', 'Licensing or franchising through local partners'],
          right: 3,
          why: 'Licensing and franchising use the partner’s money and speed, so a cash-poor firm can reach many places fast. The cost is less control and some risk to its recipe and brand.',
        },
      },
      {
        check: {
          ask: 'What is the main risk of licensing your process to a foreign firm?',
          replies: ['The licensee may learn it and later compete', 'You must build a factory', 'You owe the licensee a royalty', 'You lose your home market'],
          right: 0,
          why: 'The licensee gets your know-how, and a contract cannot unteach it. That is why firms add quality controls, short terms and trademark protection.',
        },
      },
      { say: 'To choose, ask three questions. How much control do I need? How much can I afford to lose? And how fast do I need to move?' },
      {
        explain: {
          ask: 'In your own words: why does more control over a foreign market usually come with more risk?',
          look: ['control', 'investment', 'money', 'risk', 'exit'],
          model: 'To control a foreign business you usually have to own more of it, which means putting in more money and staying tied to the country’s rules and politics. If it goes badly, more is at stake and it is harder to leave.',
        },
      },
      { pause: PAUSE },
      { say: 'Most firms climb the ladder. They export, then license or partner, and build or buy once they know the market.' },
    ],
    recap: [
      'The entry modes form a ladder: exporting, licensing or franchising, joint ventures, and a wholly owned subsidiary.',
      'Landed cost adds freight, insurance, duty and local costs to the factory price. This is price escalation.',
      'Licensing earns a royalty on the licensee’s sales with little capital, but the licensee may become a rival.',
      'Choose a mode by control needed, risk you can bear and speed. Most firms climb the ladder over time.',
    ],
    words: [
      { term: 'exporting', means: 'making goods at home and selling them in another country' },
      { term: 'landed cost', means: 'the full cost of goods at the buyer’s door: price, freight, insurance, duty and local costs' },
      { term: 'licensing', means: 'letting a foreign firm use your patent, brand or process for a fee' },
      { term: 'royalty', means: 'a payment, often a percent of sales, for the use of someone’s intellectual property' },
      { term: 'joint venture', means: 'a new company owned by two or more firms that share its control and profits' },
      { term: 'greenfield', means: 'a new operation built from scratch rather than bought' },
    ],
    homework: {
      deed: 'Find which entry mode a company used abroad',
      how: 'Pick a company with a presence in another country. On EDGAR open its latest annual report and search for “joint venture,” “license” or “franchise.” Write what you found and whether it fits what you learned: why that mode?',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ib304-3',
    title: 'Localizing product, price and promotion',
    minutes: 14,
    goals: [
      'Decide what to standardize and what to adapt abroad',
      'Build a shelf price from landed cost and see how pricing can go wrong',
      'Spot a name, claim or message that will not travel',
    ],
    steps: [
      {
        say: 'Welcome back. You have chosen a market and a mode. Now the question every brand faces: keep it the same, or change it?',
        board: {
          title: 'IB 304 · Lesson 3: Localizing',
          lines: [
            'Standardize: save money, keep the brand the same',
            'Adapt: fit local rules, tastes and wallets',
            'Product, price, promotion',
          ],
        },
      },
      { say: 'You know the four Ps from marketing. Abroad, each becomes a decision. Today we take product, price and promotion. Place came up with entry modes.' },
      { say: 'It is a dial, not a switch. McDonald’s in India does not sell beef, and it runs a big vegetarian menu. Same brand, a changed product.' },
      {
        say: 'There are three reasons to adapt. Rules force you, customers want it, or the numbers favor it.',
        board: {
          title: 'Why adapt?',
          lines: [
            'Rules (must): labels, safety, standards, taxes',
            'Customers (want): taste, size, how it is used',
            'Economics (pays): the gain beats the added cost',
            'Anything not on this list is a candidate to keep',
          ],
        },
      },
      { say: 'Must-adapt is the easy case. The U.S. uses 120 volts, most of Europe 230, so appliances must suit it. Halal rules shape food in many countries.' },
      {
        check: {
          ask: 'A firm’s heater runs on 120 volts. Most of Europe uses 230 volts. What kind of change is that?',
          replies: ['A must-adapt, because of a technical standard', 'A want-to-adapt, because buyers like it', 'An optional change that only helps marketing', 'No change, since a plug adapter fixes it'],
          right: 0,
          why: 'A heater that cannot run on the local supply cannot be sold there. Rules and standards force the change. Matching local taste is a choice, not a requirement.',
        },
      },
      {
        say: 'Price is not just a currency conversion. Think about what sets the floor and what sets the ceiling.',
        board: {
          title: 'Pricing abroad',
          lines: [
            'The floor: landed cost, with freight, duty and taxes',
            'The ceiling: what local buyers earn and rivals charge',
            'Many countries show prices with VAT already inside',
            'Gray market: bought cheap in one country, resold in another',
          ],
        },
      },
      { say: 'Price low in one country and high in another, and someone buys in the cheap one and resells in the dear one. That is the gray market.' },
      { say: 'Build a shelf price from the bottom. Start at landed cost, add the distributor’s markup, then the retailer’s. Each is a percent of its own cost.' },
      {
        solve: {
          title: 'Build the shelf price',
          prompt: 'Landed cost at the importer’s dock is $26 a unit. The distributor adds a 20% markup on its cost, and the retailer adds 50% on its own cost. What is the shelf price, before sales tax?',
          answer: 46.8,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Distributor: $26 × 1.20.',
            '$26 × 1.20 = $31.20. Then the retailer: $31.20 × 1.50.',
          ],
          solution: 'Distributor price: $26 × 1.20 = $31.20. Retail price: $31.20 × 1.50 = $46.80. If it sells for $30 at home, the shelf price abroad is 56% higher.',
          after: 'A $30 product at home would sit at $46.80 there. You can cut costs, change channels, or accept a smaller premium market.',
        },
      },
      { say: 'Promotion: a message must carry meaning, not only words. Names, slogans, jokes and colors travel badly. In parts of East Asia, white means mourning.' },
      { say: 'Some countries limit what ads may say or show, such as ads aimed at children or comparisons with rivals. Check local rules before you print anything.' },
      { say: 'Channels differ too. Many Western apps and sites are blocked in mainland China, where WeChat is central. Find where your customers actually look.' },
      {
        lab: {
          title: 'Pack for a new market',
          at: 1,
          intro: 'Come to the crates. Hadiza has one crate of Brightleaf, a made-up iced-tea mix, packed for Country Q. Let’s see what must change.',
          steps: [
            {
              do: 'Open the crate and read the label',
              see: 'The box has an English label and a poster: “Cool off on the porch.” Country Q drinks tea hot with milk, most homes have no porch, and law requires a local-language ingredient list.',
            },
            {
              do: 'Decide what is required',
              ask: 'Which change is required, not optional?',
              replies: ['A new color scheme', 'A different product name', 'A local-language ingredient list'],
              right: 2,
              why: 'The law demands the ingredient list in the local language, so it is a must-adapt. Color and name are choices you test, and may keep.',
            },
            {
              do: 'Decide what to test',
              ask: 'Before changing the flavor, what should Brightleaf do first?',
              replies: ['Run taste tests with local drinkers', 'Copy a rival’s recipe', 'Launch everywhere and see what happens'],
              right: 0,
              why: 'Test before you pay for a change. A small taste test shows whether the original flavor works or whether the change is worth the cost.',
            },
            {
              do: 'Read the price tag',
              see: 'It says $4. After freight and duty it lands higher, and local tea mixes sell for the equivalent of $2. At $4, only a small premium group would buy.',
            },
            {
              do: 'Fix the poster',
              ask: 'The slogan is a pun on English words. What is the best move?',
              replies: ['Write fresh copy with local writers', 'Translate it word for word', 'Run it as is'],
              right: 0,
              why: 'A pun rarely survives translation. Local writers keep the idea, a cool, easy break, in words and images that fit how people there live.',
            },
          ],
          record: 'In your own words: which of Brightleaf’s changes were forced, which were wanted, and which were optional?',
          after: 'Forced changes first, then tested changes. Never pay to adapt what nobody asked you to change.',
        },
      },
      {
        check: {
          ask: 'A slogan was translated by one person, and the firm will run it nationwide. What is the safest next step?',
          replies: ['Run it, since a translator checked it', 'Have another translator translate it back, and test it with local speakers', 'Drop the slogan and use no words at all', 'Trust the dictionary'],
          right: 1,
          why: 'Back-translation and local tests catch wrong meanings, slang and tone before they reach print. One person’s version is a draft, not a check.',
        },
      },
      {
        say: 'Most brands keep a core and flex the edges. The core is what the brand stands for. The edges are what it can change without losing itself.',
        board: {
          title: 'Keep the core, flex the edges',
          lines: [
            'Core (usually keep): brand promise, quality, logo, key features',
            'Edges (often adapt): size, flavor, language, price, channel',
            'Test on a small scale, measure, then roll out',
          ],
        },
      },
      {
        note: {
          prompt: 'Pick a product you own. What one thing would have to change before it could be sold in a country you have never visited, and why?',
          example: 'Product: …  Change: …  Because: …',
        },
      },
      { pause: PAUSE },
      { say: 'Change what you must, test what you might, and keep what makes the brand worth buying. That is localization.' },
    ],
    recap: [
      'Adapt for three reasons: rules force you, customers want it, or the numbers favor it. Otherwise, keep.',
      'A shelf price is built up from landed cost through each markup. Landed cost is the floor.',
      'Uneven prices across countries invite the gray market.',
      'Names, slogans, colors and channels can fail to travel. Test them with local people before launch.',
    ],
    words: [
      { term: 'standardization', means: 'selling the same product, price or message in every country' },
      { term: 'adaptation', means: 'changing a product, price or message to fit a country' },
      { term: 'markup', means: 'the amount added to a firm’s cost to reach its selling price, as a percent of cost' },
      { term: 'gray market', means: 'goods bought where they are cheap and resold where they are dear, outside the maker’s channels' },
      { term: 'back-translation', means: 'translating a text back into the first language to check that its meaning held' },
      { term: 'localization', means: 'adapting a product and its marketing to a particular country or culture' },
    ],
    homework: {
      deed: 'Compare one brand’s website in two countries',
      how: 'Pick a global brand. Open its website for two different countries using the country selector. List three differences in language, products, prices or promotions. For each, decide if the cause was a rule, a customer want, or cost.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ib304-4',
    title: 'Global strategy: capstone case',
    minutes: 14,
    goals: [
      'Take a made-up firm from a market screen to an entry plan',
      'Count the entry cost and find how many sales it needs to pay back',
      'Write a short recommendation a board could act on',
    ],
    steps: [
      {
        say: 'Welcome to the capstone. Today you do the whole job on one case: pick a market, a mode, what to change, and what it costs. Then you write the plan.',
        board: {
          title: 'IB 304 · Lesson 4: Capstone case',
          lines: [
            'Screen the markets, pick one',
            'Choose a mode, decide what to localize',
            'Count the cost, write the plan',
          ],
        },
      },
      { say: 'Hadiza says a count off by one box starts a chain of phone calls. A plan with one wrong assumption does the same, only the calls cost more.' },
      {
        say: 'A good entry plan answers five questions, in this order. Keep them in front of you all day.',
        board: {
          title: 'The five questions of an entry plan',
          lines: [
            'Where: which market, and why it beat the others',
            'How: which entry mode, and why',
            'What: what we keep and what we change',
            'How much: costs, price, break-even',
            'What if: the main risks and the exit',
          ],
        },
      },
      { say: 'Here is the case. Larkspur Outdoor is a made-up U.S. company that makes insulated steel water bottles. All of it was invented for this class.' },
      {
        say: 'These are its facts. Your job is to turn them into a plan the board can vote on.',
        board: {
          title: 'Larkspur Outdoor (made up)',
          lines: [
            'Steel insulated bottles; U.S. sales $60 million, flat',
            'Sells to its distributor at $14; costs $8 to make and ship',
            'Home shelf price: $30',
            'Goal: one export market in year one',
          ],
        },
      },
      { say: 'Three made-up countries are on the table: Aster, Brindle and Corvin. Read each crate, then decide. Use the funnel, distance, modes and localizing.' },
      {
        say: 'First, some traps. These are the mistakes real firms make, and every one shows up in some case file.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Picking the biggest market without checking who can pay',
            'Copying the home price instead of building one up',
            'Ignoring local rules until the goods are at the dock',
            'Entering with no way to measure success or to exit',
          ],
        },
      },
      {
        lab: {
          title: 'The Larkspur case crates',
          at: 1,
          intro: 'Come to the crates. Three crates hold the case file for Aster, Brindle and Corvin. Read them, then recommend a first move.',
          steps: [
            {
              do: 'Read the three country cards',
              see: 'Aster: 30 million, rich, outdoorsy, no duty, close in law and language. Brindle: 120 million, fast growth, low income, 20% duty, cheap rivals. Corvin: 15 million, very rich, strict safety tests, five weeks away.',
            },
            {
              do: 'Pick the first market',
              ask: 'Which market gives Larkspur the best first entry?',
              replies: ['Brindle, because it is four times bigger', 'Corvin, because it is richest', 'Aster, because it is close, duty-free and has buyers who can pay'],
              right: 2,
              why: 'Aster is near on culture, law and trade, with no duty and buyers who can pay. Brindle is big but few can afford a premium bottle at a 20% duty. Corvin’s rules and distance make it a poor first step.',
            },
            {
              do: 'Choose how to enter',
              ask: 'Larkspur has little experience abroad and limited cash. Which mode fits year one?',
              replies: ['A local distributor on a time-limited contract with sales targets', 'Build a factory in Aster', 'Buy an Aster competitor'],
              right: 0,
              why: 'With little cash and no experience, use a partner that knows the market. A limited term and targets let Larkspur replace a weak partner. Build or buy later if sales justify it.',
            },
            {
              do: 'Decide what to localize first',
              ask: 'Aster uses metric measures and requires certain labels. What comes first?',
              replies: ['A new bottle design', 'A lower price than at home', 'Metric sizes and the labels Aster’s law requires'],
              right: 2,
              why: 'Required changes come first. Sizes and labels are rules, so they are must-adapt. A new design or a cut price is a choice to test later.',
            },
            {
              do: 'Build the shelf price',
              see: 'The distributor pays $14. Freight and insurance add $1.50, and duty is zero. The distributor marks up 25%, the retailer 50%: 14 + 1.50 = 15.50, × 1.25 = 19.375, × 1.50 = $29.06. Home is $30, so the price holds.',
            },
          ],
          record: 'In your own words: why was Aster the right first market even though Brindle is four times bigger?',
          after: 'You just used a screen, a mode, a local fit and a price. That is a market-entry plan.',
        },
      },
      { say: 'Now the money. Entering Aster costs $450,000 one time: testing, labels, a launch and a regional manager. How many bottles pay that back?' },
      {
        solve: {
          title: 'Break-even on the entry',
          prompt: 'Larkspur earns $14 − $8 = $6 per bottle sold to the Aster distributor. The entry costs $450,000. How many bottles must it sell to break even on that cost?',
          answer: 75000,
          unit: 'bottles',
          hints: [
            'Break-even units = fixed cost ÷ profit per unit.',
            '$450,000 ÷ $6 = ?',
          ],
          solution: 'Break-even = $450,000 ÷ $6 per bottle = 75,000 bottles. Only sales after that point add to profit.',
          after: 'Whether 75,000 bottles is likely depends on the market size and share. That is the next question a board will ask.',
        },
      },
      {
        check: {
          ask: 'Which is the best sign of a weak entry plan?',
          replies: ['Every number is a best case and no risk has an owner', 'It lists its assumptions and where each came from', 'It names a measure that would trigger a pause', 'It leaves room to replace a weak partner'],
          right: 0,
          why: 'A plan that assumes everything goes right is a wish. A good plan shows its assumptions, names what could go wrong and who watches it, and says what would make it stop.',
        },
      },
      {
        check: {
          ask: 'Larkspur’s pilot in Aster sells well for a year. What is the best next step?',
          replies: ['Enter Brindle at once, at any price', 'Check results against the goals set before the pilot, then decide on more', 'Stop, since a pilot proves nothing', 'Build a factory in Aster without more data'],
          right: 1,
          why: 'A stage-gate releases money only when goals set in advance are met. Good pilot results justify a closer look at the next step, not an automatic leap.',
        },
      },
      { say: 'Boards read the recommendation first. Put it up front in a sentence, then the reasons in order, then the numbers, then the biggest risk.' },
      {
        say: 'One page is plenty. Here is a shape that works for a board, a boss or a bank.',
        board: {
          title: 'A one-page plan',
          lines: [
            'The recommendation, in one sentence',
            'Why this market beat the others',
            'Mode, what we change, price',
            'Cost, break-even, timeline',
            'Biggest risk, and what we do about it',
          ],
        },
      },
      {
        code: {
          title: 'Write the recommendation',
          kind: 'write',
          prompt: 'Write a recommendation to Larkspur’s board in 70 to 200 words: which market, how to enter, what to change, the break-even, and one risk.',
          starter: 'Recommendation: ',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Names the market, Aster', uses: 'Aster' },
            { name: 'Names the entry mode', uses: 'distributor|export|licens|joint venture|subsidiary', flags: 'i' },
            { name: 'Says what to change', uses: 'metric|label|size|price|localiz|adapt', flags: 'i' },
            { name: 'Gives the break-even', uses: 'break-?even|75,?000', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
          ],
          hints: [
            'Start with the answer: “I recommend that Larkspur enter … first.” Then give two reasons.',
            'Then the mode, the changes, the break-even (75,000 bottles) and the biggest risk, one sentence each.',
          ],
          solution: 'I recommend that Larkspur enter Aster first. Aster is close to us in culture, language and law, has no import duty, and has high incomes and a strong outdoor culture. Brindle is bigger, but a 20 percent duty and cheap local rivals would squeeze us, and Corvin’s rules and distance make it a poor first step. We should enter through a local distributor on a two-year contract with sales targets. We will switch to metric sizes and add the labels Aster’s law requires. The entry costs $450,000, so we break even after 75,000 bottles. The main risk is a weak distributor, so we keep the right to replace it.',
          review: 'Look for a clear recommendation first, reasons tied to the case facts (duty, income, distance), a mode that fits a firm with little cash, required changes before optional ones, a correct break-even, and a named risk.',
          after: 'That is the shape of a real recommendation. Short, ordered, and honest about the risk.',
        },
      },
      { say: 'Last idea: stage the entry. Pilot first, then set what you must see to go further. Such a checkpoint is a stage-gate.' },
      {
        note: {
          prompt: 'List the three assumptions in your Aster plan you are least sure of, and how you would check each one.',
          example: 'Assumption: …  How I would check it: …',
        },
      },
      { pause: PAUSE },
      { say: 'You can now take a firm from a map of countries to a plan with a price and a risk. That is what this track is for. Well done.' },
    ],
    recap: [
      'An entry plan answers five questions: where, how, what changes, how much, and what if.',
      'Aster beat bigger Brindle on distance, duty and who can pay. Bigger is not better.',
      'Break-even units = one-time cost ÷ profit per unit. Larkspur needs 75,000 bottles.',
      'Lead with the recommendation, state your assumptions, name the risk, and stage the entry.',
    ],
    words: [
      { term: 'market-entry plan', means: 'a plan that says where to enter, how, what to change, what it costs and what could go wrong' },
      { term: 'break-even', means: 'the sales at which profit covers the cost of getting started' },
      { term: 'assumption', means: 'something treated as true in a plan that has not yet been proved' },
      { term: 'distributor', means: 'a firm that buys from the maker and resells to stores in a market' },
      { term: 'stage-gate', means: 'a checkpoint where a project must meet set goals before getting more money' },
    ],
    homework: {
      deed: 'Write a one-page plan for taking a product abroad',
      how: 'Pick a real small product or a business idea and one country. Write one page that answers the five questions: where, how, what changes, how much, what if. Include a break-even number and name your three weakest assumptions.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ib304-5',
    title: 'Screening with real data',
    minutes: 13,
    goals: [
      'Turn raw country data into scores on one fair scale',
      'Use a gate to rule out a country before the scores count',
      'Catch the common data mistakes in a screen',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In lesson 1 the scores were handed to you. On the job you get raw numbers, and you must turn them into scores yourself.',
        board: {
          title: 'IB 304 · Lesson 5: Screening with real data',
          lines: [
            'Raw data → scores on one scale',
            'Gates first, scores second',
            'Check the data before you trust the ranking',
          ],
        },
      },
      { say: 'Raw data comes in different units: people, dollars, percent growth, days to clear customs. You cannot add people to dollars.' },
      {
        say: 'So put every factor on the same 1-to-10 scale. The simplest way is min-max scaling: the lowest country gets 1, the highest gets 10.',
        board: {
          title: 'Min-max scaling',
          lines: [
            'Score = 1 + 9 × (value − lowest) ÷ (highest − lowest)',
            'Lowest value → 1, highest → 10',
            'If lower is better (cost, days), flip it:',
            'Score = 1 + 9 × (highest − value) ÷ (highest − lowest)',
          ],
        },
      },
      { say: 'Watch the flip. More income is good, but more days at the border is bad. Forget to flip one factor and the worst country scores best.' },
      { say: 'Try one on paper now. Four countries, one factor, and the same formula from the board.' },
      {
        solve: {
          title: 'Scale an income figure',
          prompt: 'Four countries have GDP per person of $4,000, $12,000, $25,000 and $40,000. Using min-max scaling to 1–10, what score does the $12,000 country get?',
          answer: 3,
          tolerance: 0.05,
          hints: [
            'Lowest is $4,000 and highest is $40,000, so the range is $36,000.',
            '(12,000 − 4,000) ÷ 36,000 = 0.222. Now 1 + 9 × 0.222.',
          ],
          solution: 'Range = 40,000 − 4,000 = 36,000. (12,000 − 4,000) ÷ 36,000 = 0.2222. 9 × 0.2222 = 2.0. 1 + 2 = 3.',
          after: 'Now every factor speaks the same language, and the weights can do their job.',
        },
      },
      {
        say: 'Next, gates. Some facts are not trade-offs. A country under sanctions, or one where your product is banned, is out no matter its score.',
        board: {
          title: 'Gates come first',
          lines: [
            'Sanctions or embargo on the country or buyers',
            'Product banned, or a license you cannot get',
            'Risk beyond what the firm will accept',
            'Fail a gate: out. No score can buy it back.',
          ],
        },
      },
      {
        lab: {
          title: 'A screen with a gate',
          at: 1,
          intro: 'Come to the crates. Hadiza has four new country cards, already scored. Before we total them, we check the gates.',
          steps: [
            {
              do: 'Read the totals',
              see: 'Weighted totals: E 7.4, F 6.9, G 6.1, H 5.8. A quick reader would pick E and go home early.',
            },
            {
              do: 'Read the notes on the back',
              see: 'E: the main importers there are on a U.S. sanctions list. F: no issues. G: your product needs a local safety mark, which takes six months. H: no issues.',
            },
            {
              do: 'Apply the gates',
              ask: 'Which country leads once the gates are applied?',
              replies: ['E, since it scored highest', 'F, the best country that passes every gate', 'G, since a safety mark is a gate'],
              right: 1,
              why: 'Sanctions are a gate, so E is out whatever it scores. A six-month safety mark is a cost and a delay, not a ban, so G stays in but trails F.',
            },
            {
              do: 'Ask Hadiza why the order matters',
              see: 'Hadiza: “If you score first, people fall in love with the top number and argue the gate away. Run the gates first and nobody has to.”',
            },
          ],
          record: 'In your own words: what is the difference between a gate and a low score?',
          after: 'Gates protect the firm from its own enthusiasm. Use them every time.',
        },
      },
      { say: 'Now the data mistakes. These are the ones I have seen in real screens, made by smart people in a hurry.' },
      {
        say: 'Check every column for these before you share a ranking.',
        board: {
          title: 'Five data mistakes',
          lines: [
            'Mixing years: 2019 for one country, 2024 for another',
            'Mixing currencies, or local money not converted',
            'Comparing GDP totals when per person is what matters',
            'Counting one factor twice under two names',
            'A missing value scored as zero',
          ],
        },
      },
      { say: 'GDP comes two ways. At market exchange rates it shows buying power for imports. At purchasing power parity, PPP, it shows living standards.' },
      {
        check: {
          ask: 'You will price in dollars and sell imported goods. Which income figure best shows what buyers can pay for them?',
          replies: ['GDP per person at market exchange rates', 'GDP per person at PPP', 'Total population', 'Total GDP at PPP'],
          right: 0,
          why: 'Imported goods are priced through the exchange rate, so market-rate income shows what buyers can afford. PPP is better for comparing how people live.',
        },
      },
      {
        check: {
          ask: 'Your screen scores market size and also “number of households” as separate factors. What is wrong?',
          replies: ['Nothing, more factors are better', 'Households should be weighted 50%', 'It counts size twice, so size quietly gets double weight', 'Households are not data'],
          right: 2,
          why: 'Both factors measure how big the market is. Counting it twice gives size more weight than you agreed, without anyone choosing that.',
        },
      },
      { say: 'One more trap: a single extreme country stretches the scale, and every other country bunches near the bottom. Note it when you see it.' },
      { say: 'And a missing value is not a zero. Mark it, look for another source, or give the middle score and say so in a footnote.' },
      {
        note: {
          prompt: 'Write your own checklist of the data mistakes you are most likely to make in a screen, and how you will catch each one.',
          example: 'Mistake: …  How I catch it: …',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Real data, one scale, gates first, and a hard look at the columns. That is a screen a manager can trust.' },
      { say: 'Next time we take the entry modes from lesson 2 and choose one with real numbers, and the shipping terms that come with it.' },
    ],
    recap: [
      'Put every factor on one 1-to-10 scale with min-max scaling, and flip the factors where lower is better.',
      'Run the gates before the scores: sanctions, bans and unacceptable risk rule a country out.',
      'Check for mixed years, mixed currencies, totals instead of per person, double counting and missing values.',
      'Market-rate income shows what buyers can pay for imports; PPP shows how people live.',
    ],
    words: [
      { term: 'min-max scaling', means: 'turning raw numbers into scores where the lowest gets the bottom score and the highest the top' },
      { term: 'gate', means: 'a pass-or-fail test that rules a country out whatever its score' },
      { term: 'purchasing power parity (PPP)', means: 'a way of comparing incomes by what money buys locally, not by exchange rates' },
      { term: 'double counting', means: 'measuring the same thing twice under two names, so it gets more weight than intended' },
    ],
    homework: {
      deed: 'Rescore your five countries with min-max scaling and two gates',
      how: 'Take the five countries from lesson 1’s homework. Put each factor’s raw data in a spreadsheet and convert it to 1–10 with min-max scaling, flipping any factor where lower is better. Add two gates and note who fails. Did the top country change? Write two sentences on why.',
      link: 'https://data.worldbank.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ib304-6',
    title: 'Choosing a mode with numbers, and Incoterms',
    minutes: 14,
    goals: [
      'Compare the yearly profit of two entry modes',
      'Work out a partner’s share of a joint venture’s profit',
      'Read the common Incoterms and say who pays and who bears the risk',
    ],
    steps: [
      {
        say: 'In lesson 2 you met the ladder of modes. Today you choose between two of them with real numbers, then sign the shipping terms.',
        board: {
          title: 'IB 304 · Lesson 6: Modes with numbers',
          lines: [
            'Profit a year from each mode',
            'Control and risk beside the number',
            'Incoterms: who pays, who carries the risk',
          ],
        },
      },
      { say: 'A worked example first. A firm can export to a market itself, or license a local maker to make and sell the product there.' },
      { say: 'Before you compare, count each mode’s yearly costs, not just its income. Staff, travel, trade shows and legal fees all belong in the sum.' },
      {
        say: 'Here are the numbers for each. Export earns more per unit, but costs money to run. A license earns a small share with almost no cost.',
        board: {
          title: 'Export or license? (made up)',
          lines: [
            'Export: 40,000 units × $9 profit = $360,000',
            '  less $100,000 a year for staff and shows = $260,000',
            'License: licensee sells 100,000 × $30 = $3 million',
            '  royalty 5% = $150,000, almost no cost',
            'Export earns $110,000 more, but takes cash and risk',
          ],
        },
      },
      { say: 'The number is not the whole answer. A license hands your know-how to a firm that could one day compete with you. Count that too.' },
      {
        check: {
          ask: 'The firm in the example has a secret recipe that is hard to protect by law in that country. Which way does that push the choice?',
          replies: ['Toward licensing, since it costs less', 'Toward exporting, so the recipe stays at home', 'It makes no difference', 'Toward giving the recipe away'],
          right: 1,
          why: 'A license needs the partner to know how to make it. Where know-how is hard to protect, keeping production at home keeps the secret.',
        },
      },
      { say: 'Tariffs can flip it too. A 25% duty can wipe out an export margin, while a licensee who makes the goods locally pays none.' },
      { say: 'Now one for you. A joint venture splits profit by ownership. Read the share off the contract, not off a handshake.' },
      {
        solve: {
          title: 'Your share of a joint venture',
          prompt: 'Your firm owns 49% of a joint venture abroad. Its local partner owns 51%. This year the venture makes $800,000 profit after tax. What is your firm’s share, in dollars?',
          answer: 392000,
          unit: 'dollars',
          hints: [
            'Your share = ownership × profit.',
            '0.49 × $800,000 = ?',
          ],
          solution: '0.49 × $800,000 = $392,000. The partner gets 0.51 × $800,000 = $408,000. With 51% the partner also usually holds the deciding vote.',
          after: 'Notice that 49% buys a share of the profit but not control. Many firms pay a lot to reach 51%.',
        },
      },
      {
        say: 'Once you ship, you sign terms of sale. The world uses Incoterms, rules from the International Chamber of Commerce. The current set is 2020.',
        board: {
          title: 'Four common Incoterms 2020',
          lines: [
            'EXW: buyer collects at your door and pays all after',
            'FCA: you hand goods to the buyer’s carrier, export-cleared',
            'CIF: you pay freight and insurance to their port (sea)',
            'DDP: you deliver, duty paid, to the buyer’s place',
            'Always add the place: “FCA Chicago”, “CIF Rotterdam”',
          ],
        },
      },
      { say: 'Two things move with an Incoterm: who pays each cost, and where the risk of loss passes. They are not always at the same spot.' },
      {
        lab: {
          title: 'Reading the terms on three orders',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has three orders on his desk, each with a different Incoterm. Tell him who carries what.',
          steps: [
            {
              do: 'Read order one: CIF Rotterdam',
              ask: 'Under CIF the seller pays freight to Rotterdam. The ship is damaged at sea. Whose risk was it?',
              replies: ['The seller’s, since it paid the freight', 'The buyer’s, since risk passed when goods were loaded', 'The shipping line’s, always'],
              right: 1,
              why: 'Under CIF the risk passes to the buyer once the goods are on board at the port of shipment, even though the seller pays the freight. That is why CIF includes insurance.',
            },
            {
              do: 'Read order two: DDP Lyon',
              ask: 'The French customs duty comes due. Who pays it under DDP?',
              replies: ['The seller', 'The buyer', 'They split it'],
              right: 0,
              why: 'DDP means delivered duty paid: the seller clears import customs and pays duties and taxes. It is the most work for a seller, and risky if you do not know the rules there.',
            },
            {
              do: 'Read order three: EXW Ohio',
              see: 'Marcus: “EXW looks easy, but the buyer must clear our export customs, which a foreign buyer often cannot do. For containers, FCA is the safer pick.”',
            },
            {
              do: 'Pick terms for a first-time exporter',
              ask: 'A small firm on its first export wants little work abroad and a clear handover. Which term fits best?',
              replies: ['DDP to the buyer’s door', 'FCA at its own city', 'Nothing in writing'],
              right: 1,
              why: 'FCA hands the goods over at home, export-cleared, and leaves the freight abroad, import customs and duty to the buyer. DDP would put foreign duty and tax on a beginner.',
            },
          ],
          record: 'In your own words: under CIF, why can a seller pay the freight but not carry the risk?',
          after: 'Get the Incoterm and its place right on the quote, and half of all shipping arguments never happen.',
        },
      },
      {
        say: 'Here is how the four compare for a seller. Work and risk climb as you go down the list.',
        board: {
          title: 'Seller’s work and risk',
          lines: [
            'EXW: least for the seller, hard on a foreign buyer',
            'FCA: export-cleared, handed over at home',
            'CIF: freight and insurance paid; risk passed at loading',
            'DDP: most for the seller, all the way to the door',
          ],
        },
      },
      { say: 'FOB and CIF are for sea and river freight only. For a container picked up inland, FCA and CIP are the better match.' },
      { say: 'A common slip: quoting a price “CIF” with no port named. Name the place every time, and write “Incoterms 2020” beside it.' },
      {
        check: {
          ask: 'A quote says “FOB, Incoterms 2020” and nothing else. What is missing?',
          replies: ['The named port of shipment', 'The name of the ship', 'Nothing, it is complete', 'The weight of the goods'],
          right: 0,
          why: 'An Incoterm works only with a named place, here the port of shipment. Without it, nobody knows where costs and risk change hands.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why might a firm choose a license even though exporting earns more each year?',
          look: ['cash', 'risk', 'cost', 'control'],
          model: 'A license needs almost no money or staff and carries little risk, so a firm short of cash, or facing high tariffs, may prefer a smaller sure income. The cost is less control and the risk of training a rival.',
        },
      },
      { pause: PAUSE },
      { say: 'Numbers first, then control and risk, then the terms in writing. That is how a mode is chosen at a real firm.' },
    ],
    recap: [
      'Compare modes by profit a year after their costs, then weigh control, risk and know-how.',
      'A joint venture splits profit by ownership; 51% usually brings the deciding vote.',
      'Incoterms 2020 say who pays each cost and where risk passes. Always name the place.',
      'CIF: seller pays freight, buyer bears risk from loading. DDP: seller pays duty. FCA suits new exporters.',
    ],
    words: [
      { term: 'Incoterms', means: 'standard trade terms from the International Chamber of Commerce that say who pays what and where risk passes' },
      { term: 'FCA', means: 'Free Carrier: the seller hands export-cleared goods to the buyer’s carrier at a named place' },
      { term: 'CIF', means: 'Cost, Insurance and Freight: the seller pays to the destination port; risk passes on loading' },
      { term: 'DDP', means: 'Delivered Duty Paid: the seller delivers to the buyer with import duty and taxes paid' },
      { term: 'royalty', means: 'a payment, often a percent of sales, for the right to use a brand, design or know-how' },
    ],
    homework: {
      deed: 'Map four Incoterms on one real shipment route',
      how: 'Pick a real route, such as a factory in your state to a port abroad. Draw the trip on paper: factory, truck, home port, ship, their port, the buyer. Mark where costs and where risk pass under EXW, FCA, CIF and DDP. Check yourself against the ICC’s page.',
      link: 'https://iccwbo.org/business-solutions/incoterms-rules/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ib304-7',
    title: 'Pricing abroad with taxes and currency',
    minutes: 14,
    goals: [
      'Build a shelf price abroad through markups, VAT and an exchange rate',
      'Tell a markup from a margin and avoid mixing them up',
      'Explain how a currency move changes what each sale is worth',
    ],
    steps: [
      {
        say: 'In lesson 3 you built a shelf price from a landed cost. Today we add the two things that trip people up abroad: sales taxes and currency.',
        board: {
          title: 'IB 304 · Lesson 7: Pricing abroad',
          lines: [
            'Landed cost → markups → tax → local money',
            'Markup is not margin',
            'The exchange rate moves after you set the price',
          ],
        },
      },
      {
        say: 'Here is the full chain. Each step multiplies, so small numbers early on grow by the time they reach the shelf.',
        board: {
          title: 'Price escalation',
          lines: [
            '1. Landed cost per unit (from lesson 2)',
            '2. × (1 + distributor markup)',
            '3. × (1 + retailer markup)',
            '4. × (1 + VAT or sales tax)',
            '5. × exchange rate → local price',
          ],
        },
      },
      { say: 'Most countries charge a value-added tax, VAT, inside the shelf price. In the European Union the standard rates run from 17% to 27%.' },
      { say: 'The U.S. has no VAT. States and cities add sales tax at the till instead, so a U.S. price tag usually shows the price before tax.' },
      {
        say: 'A worked example. A bottle lands at $20. The distributor marks up 30%, the retailer 40%, and VAT is 20%.',
        board: {
          title: 'Worked example (made up)',
          lines: [
            'Landed $20.00',
            '× 1.30 distributor = $26.00',
            '× 1.40 retailer = $36.40',
            '× 1.20 VAT = $43.68 on the shelf, in dollars',
          ],
        },
      },
      { say: 'Notice each markup is on the price before it. The retailer’s 40% is on $26, not on the $20 landed cost.' },
      { say: 'Now turn it into the money shoppers use. Multiply by how much local money one dollar buys.' },
      {
        solve: {
          title: 'The shelf price in euros',
          prompt: 'The bottle’s shelf price works out at $43.68. One U.S. dollar buys 0.92 euros. What is the shelf price in euros, to the cent?',
          answer: 40.19,
          tolerance: 0.05,
          unit: 'euros',
          hints: [
            'Dollars × euros per dollar = euros.',
            '$43.68 × 0.92 = ?',
          ],
          solution: '$43.68 × 0.92 = €40.1856, about €40.19. A store would likely round it to a local price point such as €39.99 or €41.99.',
          after: 'And there is your first price abroad: built up step by step, not copied from home.',
        },
      },
      { say: 'Shoppers expect local price points, like €39.99. Round to one, and check what rivals charge at that point on the shelf.' },
      {
        say: 'Now the mix-up that costs real money: markup and margin. They use the same numbers in different ways.',
        board: {
          title: 'Markup is not margin',
          lines: [
            'Markup = profit ÷ cost',
            'Margin = profit ÷ selling price',
            'Buy $80, sell $100: markup 25%, margin 20%',
            'Ask which one a partner means, every time',
          ],
        },
      },
      {
        check: {
          ask: 'A retailer says it needs “a 50% margin.” You assumed a 50% markup. Its cost is $20. What price does it really need?',
          replies: ['$30', '$40', '$25', '$50'],
          right: 1,
          why: 'A 50% margin means profit is half the selling price, so the price is $20 ÷ 0.5 = $40. A 50% markup would only give $30.',
        },
      },
      {
        say: 'Then the currency. You set a euro price today, but your costs are in dollars. If the euro falls, each sale brings home fewer dollars.',
        board: {
          title: 'Currency moves after you price',
          lines: [
            'Price in their money: you carry the currency risk',
            'Price in your money: they carry it, and may buy less',
            'Review local price lists on a set schedule',
            'Hedging tools: IB 302',
          ],
        },
      },
      {
        check: {
          ask: 'Your costs are in dollars and you sell at a fixed euro price. The euro weakens against the dollar. What happens to each sale?',
          replies: ['It brings home more dollars', 'It brings home fewer dollars', 'Nothing changes', 'The VAT rate falls'],
          right: 1,
          why: 'Each euro now buys fewer dollars, so the same euro price turns into fewer dollars and your margin shrinks.',
        },
      },
      { say: 'Wide price gaps between countries also invite the gray market from lesson 3. If the gap beats shipping costs, traders will move the goods.' },
      {
        explain: {
          ask: 'In your own words: why does invoicing in your own currency not make the currency risk vanish?',
          look: ['buyer', 'price', 'sales', 'risk'],
          model: 'Pricing in your own money moves the risk to the buyer. If their currency falls, your product costs them more, so they may buy less or ask for a discount. The risk comes back as lost sales.',
        },
      },
      { pause: PAUSE },
      { say: 'Build the chain, ask which markup or margin they mean, round to a local price point, and plan for the currency to move.' },
      { say: 'Next time is the last practice lesson: how to check your own numbers before anyone else does.' },
    ],
    recap: [
      'Price escalation: landed cost × each markup × (1 + tax) × the exchange rate.',
      'VAT is usually inside a shelf price abroad; U.S. sales tax is added at the till.',
      'Markup is profit ÷ cost, margin is profit ÷ price. A 25% markup is a 20% margin.',
      'Whoever prices in the other’s currency carries the currency risk, one way or another.',
    ],
    words: [
      { term: 'price escalation', means: 'the build-up of costs, markups and taxes that raises a price as goods move abroad' },
      { term: 'value-added tax (VAT)', means: 'a tax on sales charged in most countries, usually included in the shelf price' },
      { term: 'markup', means: 'profit as a percent of cost' },
      { term: 'margin', means: 'profit as a percent of the selling price' },
      { term: 'price point', means: 'a price shoppers are used to seeing, such as 9.99 or 39.99' },
    ],
    homework: {
      deed: 'Build a price escalation for one real product in one country',
      how: 'Pick a product you buy and a country. Look up that country’s standard VAT rate and today’s exchange rate from a bank or central bank site. Assume a landed cost, a 30% distributor and a 40% retailer markup. Build the shelf price in a spreadsheet, round to a local price point, and compare it with the real price online if you can find it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ib304-8',
    title: 'Checking your own numbers',
    minutes: 13,
    goals: [
      'Sense-check a plan’s numbers before anyone else sees them',
      'Run a simple sensitivity test on a break-even',
      'Keep an assumption log a manager can trust',
    ],
    steps: [
      {
        say: 'The last practice lesson. Every number in a plan rests on guesses. Professionals check their own work before the boss does.',
        board: {
          title: 'IB 304 · Lesson 8: Checking your numbers',
          lines: [
            'Sense-check: is it even possible?',
            'Sensitivity: which guess moves the answer most?',
            'A second pair of eyes',
          ],
        },
      },
      {
        say: 'Start with three quick sense checks. They take five minutes and catch most embarrassing errors.',
        board: {
          title: 'Three sense checks',
          lines: [
            'Size: could the market really buy this many?',
            'Units: dollars or euros? thousands or millions?',
            'Benchmark: what did a similar firm achieve?',
          ],
        },
      },
      { say: 'Take Larkspur from lesson 4. It needs 75,000 bottles to break even. Suppose Aster buys about a million insulated bottles a year.' },
      { say: 'Then 75,000 is 7.5% of the whole market, won by a newcomer. Possible, but bold. Your plan should say so and say how long it will take.' },
      {
        check: {
          ask: 'A plan says a new brand will sell 2 million units a year in a country of 3 million people, one unit each. What should you do first?',
          replies: ['Send it to the board', 'Check it: that is two in three people buying, which is very unlikely', 'Double it to be safe', 'Round it to 3 million'],
          right: 1,
          why: 'A sense check against the population shows the number is far too high for a new brand. Find the error before it reaches anyone else.',
        },
      },
      {
        say: 'Next, sensitivity. Change one assumption at a time and see how far the answer moves. The guess that moves it most is where to spend research time.',
        board: {
          title: 'Sensitivity, one guess at a time',
          lines: [
            'List each assumption with a low and a high value',
            'Change one, keep the rest, record the result',
            'Sort by how much the result swings',
            'Biggest swing on top: research that one first',
          ],
        },
      },
      { say: 'Try it on Larkspur. The distributor pays $14 and a bottle costs $8, so each earns $6. What if the distributor pushes the price down?' },
      {
        solve: {
          title: 'Break-even after a price cut',
          prompt: 'Larkspur’s entry costs $450,000. Its cost is $8 a bottle. The distributor now offers $13 instead of $14. How many bottles must Larkspur sell to break even on the entry?',
          answer: 90000,
          unit: 'bottles',
          hints: [
            'New profit per bottle = $13 − $8.',
            '$450,000 ÷ $5 = ?',
          ],
          solution: 'Profit per bottle falls from $6 to $5. Break-even = $450,000 ÷ $5 = 90,000 bottles, 15,000 more than before.',
          after: 'A price cut of about 7% raised the bottles needed by 20%. Thin margins make plans fragile.',
        },
      },
      { say: 'That is the lesson in one line: a small change in price moved the answer a lot. So the distributor’s price deserves the most checking.' },
      {
        check: {
          ask: 'Changing the freight cost by 20% moves break-even by 2%. Changing the price by 7% moves it by 20%. Which do you research first?',
          replies: ['Freight, because 20% is bigger', 'Price, because it swings the answer most', 'Neither', 'Both equally'],
          right: 1,
          why: 'Rank assumptions by how much they move the result, not by how big the change looks. Price swings break-even most, so check it first.',
        },
      },
      {
        say: 'Last, write your assumptions down where others can see them. An assumption log is a short table, and it makes a plan honest.',
        board: {
          title: 'An assumption log',
          lines: [
            'Assumption: the value you used',
            'Source: where it came from, with a date',
            'Confidence: high, medium or low',
            'Test: how you would check it, and when',
          ],
        },
      },
      {
        code: {
          title: 'Two rows of an assumption log',
          kind: 'write',
          prompt: 'Write two rows of an assumption log for the Larkspur plan, one sentence or more for each: the assumption with its number, its source, how sure you are, and how you would test it.',
          starter: 'Price: about fourteen dollars. Sales: lots.',
          tests: [
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'Gives numbers', count: '\\d', min: 2 },
            { name: 'Names a source', uses: 'source|from|according', flags: 'i' },
            { name: 'Says how sure you are', uses: 'confiden|sure|high|medium|low', flags: 'i' },
            { name: 'Says how to test it', uses: 'test|check|confirm|verify', flags: 'i' },
            { name: 'Drops vague words like “lots”', lacks: '\\blots\\b', flags: 'i' },
          ],
          hints: [
            'Row one could be the distributor’s price: $14, from their first offer, medium confidence.',
            'Row two could be year-one sales. Say where the number came from and how a pilot would test it.',
          ],
          solution: 'Assumption 1: the distributor pays $14 a bottle. Source: the distributor’s first offer by email in March. Confidence: medium, since price talks are not finished. Test: confirm it in the signed contract before launch.\n\nAssumption 2: we sell 40,000 bottles in year one. Source: 4% of an estimated one million bottles a year in Aster. Confidence: low. Test: check three months of pilot sales against a target of 10,000.',
          review: 'Look for a number in each assumption, a named source, an honest confidence level, and a concrete way to test each one.',
          after: 'Now anyone can see what your plan stands on, and which leg is weakest.',
        },
      },
      { say: 'Then hand the plan to someone who did not write it. Ask them one thing: “Which number would you bet against?” Fix what they find.' },
      { say: 'Keep each version and a line saying what changed. When a number moves later, you will know why.' },
      { say: 'None of this is about being right the first time. It is about finding your own mistakes while they are still cheap.' },
      {
        note: {
          prompt: 'Which of your own past plans or budgets would a sense check have saved? Write what you would check now.',
          example: 'The plan: …  The check that would have caught it: …',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Practice. You can screen with real data, choose a mode with numbers, price abroad and check your own work. Next: on the job.' },
    ],
    recap: [
      'Sense-check size, units and a benchmark before you share a number.',
      'Sensitivity: change one assumption at a time; research first the one that swings the result most.',
      'A small price cut can move break-even a lot: $6 to $5 per bottle took 75,000 to 90,000.',
      'Keep an assumption log: value, source, confidence and how you will test it.',
    ],
    words: [
      { term: 'sense check', means: 'a quick test that a number is even possible, against size, units or a benchmark' },
      { term: 'sensitivity analysis', means: 'changing one assumption at a time to see how much the result moves' },
      { term: 'assumption log', means: 'a table of a plan’s assumptions with their sources, confidence and tests' },
      { term: 'benchmark', means: 'a known result from a similar case used to judge whether a number is reasonable' },
    ],
    homework: {
      deed: 'Run a sensitivity test on your one-page entry plan',
      how: 'Open the one-page plan from lesson 4’s homework. In a spreadsheet, list four assumptions with a low and a high value. Change one at a time and record the break-even each gives. Sort them by the swing, and add an assumption log with a source and a test for the top two.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ib304-9',
    title: 'On the job: the export compliance check',
    minutes: 14,
    goals: [
      'Find a product’s tariff code and the duty it pays',
      'Screen a buyer against the U.S. government’s lists and spot red flags',
      'Know when a U.S. export must be reported, and when to stop and ask',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Each lesson is a real case. Today you are the new export coordinator, and an order has landed on your desk.',
        board: {
          title: 'IB 304 · Lesson 9: The compliance check',
          lines: [
            'Classify: what is it, by code?',
            'Screen: who is buying, and are they allowed to?',
            'Report: what must be filed before it ships?',
          ],
        },
      },
      { say: 'The rules here are U.S. rules, since the firm ships from the U.S. Other countries have their own. Where a rule is unclear, a firm asks its lawyers.' },
      {
        say: 'Step one: classify the goods. Almost every country uses the Harmonized System, HS, run by the World Customs Organization.',
        board: {
          title: 'Tariff codes',
          lines: [
            'HS: 6 digits, the same in about 200 countries',
            'Countries add digits: U.S. HTS for imports, 10 digits',
            'U.S. Schedule B for exports, also 10 digits',
            'The code sets the duty rate abroad',
            'Wrong code: wrong duty, delays, penalties',
          ],
        },
      },
      { say: 'Classify by what the thing is and what it is made of, not by its marketing name. A “hydration system” is still a vacuum flask.' },
      { say: 'Unsure of a code? The Census Bureau answers Schedule B questions free, and a licensed customs broker can advise. Do not guess.' },
      {
        solve: {
          title: 'The duty on a shipment',
          prompt: 'Your goods’ code carries a 6.5% duty in the buyer’s country. Customs there values the shipment at $18,400. How much duty will the importer pay, in dollars?',
          answer: 1196,
          unit: 'dollars',
          hints: [
            'Duty = rate × customs value.',
            '0.065 × $18,400 = ?',
          ],
          solution: '0.065 × $18,400 = $1,196. Note the base: the EU values goods with freight and insurance (CIF), while the U.S. leaves out the international freight.',
          after: 'Get the code right and this number is right. Get it wrong and the whole price chain is wrong.',
        },
      },
      { say: 'Step two: screen the buyer. Some people and firms are on government lists, and selling to them can be a crime, however good the order looks.' },
      {
        say: 'In the U.S. you search the Consolidated Screening List at trade.gov. It joins the lists of three departments in one free search.',
        board: {
          title: 'Screening the buyer (U.S.)',
          lines: [
            'Consolidated Screening List: one free search',
            'Treasury’s OFAC: the sanctions lists',
            'Commerce’s BIS: the Entity List and others',
            'State: debarred parties',
            'Screen the buyer, the end user and the shipping agent',
          ],
        },
      },
      {
        lab: {
          title: 'Clearing a new buyer’s order',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has a $42,000 order for industrial pumps from a buyer you have never sold to. Let’s clear it, or not.',
          steps: [
            {
              do: 'Run the buyer’s name through the list',
              see: 'One close match: a firm with a similar name, a different address, and a different country. Marcus: “A close match is not a hit. It is a question.”',
            },
            {
              do: 'Check the match',
              ask: 'The address and country differ from the listed firm. What do you do?',
              replies: ['Ship at once, it is not them', 'Record why it is not the same firm, then carry on', 'Cancel every order with a similar name'],
              right: 1,
              why: 'Compare name, address and country, and write down why you cleared it. If you cannot tell, stop and send it to compliance or a lawyer.',
            },
            {
              do: 'Read the buyer’s emails',
              see: 'The buyer offers cash up front, says no installation help is needed, will not say where the pumps will be used, and wants them sent to a freight agent in a third country.',
            },
            {
              do: 'Weigh the red flags',
              ask: 'What should happen to this order now?',
              replies: ['Ship it, cash up front is safe', 'Hold it and send it to compliance before anything ships', 'Ship half to test the buyer'],
              right: 1,
              why: 'A vague end use, no need for normal support and a detour through a third country are classic red flags. Stop, ask, and record it. Cash up front does not make an export legal.',
            },
            {
              do: 'Ask about the paperwork',
              see: 'Marcus: “Any U.S. export over $2,500 under one Schedule B code, or one that needs a license, gets Electronic Export Information filed through AESDirect before it leaves.”',
            },
          ],
          record: 'In your own words: which red flag in this order worried you most, and why?',
          after: 'That is the job. Most orders are fine. The skill is noticing the one that is not, and stopping before it ships.',
        },
      },
      {
        check: {
          ask: 'A shipment has three lines under different Schedule B codes: $1,800, $3,100 and $900. Must the U.S. exporter file Electronic Export Information?',
          replies: ['No, each line is small', 'Yes, because one line is over $2,500', 'Only if the total is over $10,000', 'Only for shipments by air'],
          right: 1,
          why: 'The test is over $2,500 for any one Schedule B code, or any export needing a license. The $3,100 line is over that limit, so EEI must be filed.',
        },
      },
      {
        say: 'Step three: does it need a license? Most ordinary goods do not. But the answer turns on three things, not one.',
        board: {
          title: 'Does it need an export license? (U.S.)',
          lines: [
            'What: the goods; most everyday items are “EAR99”',
            'Where: the country it is going to',
            'Who and why: the end user and the end use',
            'Unsure? Ask compliance, or BIS, before shipping',
          ],
        },
      },
      { say: 'So a plain pump can need a license if the buyer is listed or the use is banned. Never judge by the goods alone.' },
      { say: 'Keep records. U.S. export rules expect them kept for five years. A note of why you cleared a match can save a firm a fine years later.' },
      {
        check: {
          ask: 'Your manager says, “Just ship it, we will sort the paperwork later.” The buyer is a close match you have not cleared. What do you do?',
          replies: ['Ship it, the manager said so', 'Hold it, clear or escalate the match, and put it in writing', 'Delete the screening record', 'Ask the buyer if they are on a list'],
          right: 1,
          why: 'Exporting to a listed party can bring fines and prison, and “my boss told me to” is no defense. Hold the shipment and take it to compliance in writing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a buyer’s offer to pay in full, in cash, up front, not a reason to skip the checks?',
          look: ['screen', 'list', 'law', 'end use'],
          model: 'Getting paid only removes the credit risk. The law still forbids selling to listed parties or for banned uses, and a buyer hiding something may pay extra to skip questions. The checks still apply.',
        },
      },
      { pause: PAUSE },
      { say: 'None of this makes you a lawyer. It makes you the person who notices, stops the box, and asks the right expert in time.' },
      { say: 'Classify, screen, report, and write down what you decided. Next time: finding a partner abroad, and getting paid.' },
    ],
    recap: [
      'Classify by HS code: six digits worldwide; the U.S. uses 10-digit HTS for imports and Schedule B for exports.',
      'Screen buyer, end user and agent on the Consolidated Screening List; a close match is a question to clear and record.',
      'Red flags: vague end use, odd routing, no need for normal support. Stop and escalate.',
      'U.S. EEI is filed through AESDirect for any Schedule B line over $2,500 or any licensed export.',
    ],
    words: [
      { term: 'Harmonized System (HS)', means: 'the world’s shared six-digit code for classifying traded goods' },
      { term: 'Schedule B', means: 'the 10-digit U.S. code for classifying exports' },
      { term: 'Consolidated Screening List', means: 'a free U.S. government search across the export and sanctions lists' },
      { term: 'red flag', means: 'a sign that an order may break export rules and needs checking before it ships' },
      { term: 'Electronic Export Information (EEI)', means: 'the U.S. export filing made through AESDirect before certain goods leave' },
      { term: 'end user', means: 'the person or firm that will finally use the goods' },
    ],
    homework: {
      deed: 'Classify a product and run a practice screen',
      how: 'Pick one product in your home. Use the Census Bureau’s free Schedule B search to find its 10-digit code and write why it fits. Then search the name of one large public company on the Consolidated Screening List and note what the results page shows. Write three red flags you would watch for.',
      link: 'https://www.trade.gov/consolidated-screening-list',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ib304-10',
    title: 'On the job: a partner abroad, and getting paid',
    minutes: 14,
    goals: [
      'Check a possible distributor before signing',
      'Name the key terms of a distribution agreement',
      'Choose a payment method that fits the risk',
    ],
    steps: [
      {
        say: 'Today’s case: the firm is ready to enter a market through a distributor, as Larkspur did. Your manager asks you to find one and set terms.',
        board: {
          title: 'IB 304 · Lesson 10: A partner, and payment',
          lines: [
            'Find and check the partner',
            'Put the deal in a written agreement',
            'Choose how you will be paid',
          ],
        },
      },
      { say: 'Partners are found at trade shows, via trade groups, and through the U.S. Commercial Service, which helps exporters (some help free, some for a fee).' },
      {
        say: 'Before you sign, check them. This is due diligence: confirming the partner is real, sound and clean.',
        board: {
          title: 'Checking a partner',
          lines: [
            'Registered company? Check the official register',
            'Screened on the government lists (lesson 9)',
            'References from two brands they carry now',
            'Do they carry a rival? Can they reach your buyers?',
            'Visit, or have someone you trust visit',
          ],
        },
      },
      {
        say: 'Then put the deal in writing. A handshake works until the first disagreement. These are the terms that cause most fights.',
        board: {
          title: 'A distribution agreement',
          lines: [
            'Territory and exclusivity: where, and alone or not',
            'Term and targets: how long, and how much to sell',
            'Termination: how either side can end it',
            'Brand use, pricing, returns, payment',
            'Governing law and where disputes are settled',
          ],
        },
      },
      { say: 'Exclusivity is what partners ask for first. Give it narrowly: one country, a set term, and tied to sales targets that you can check.' },
      {
        check: {
          ask: 'A new distributor wants the exclusive rights to a whole continent for ten years, with no sales targets. What is the best reply?',
          replies: ['Sign: exclusivity keeps them keen', 'Offer one country for two years, exclusive only while targets are met', 'Refuse to work with them at all', 'Agree, but only for twenty years'],
          right: 1,
          why: 'Narrow, short and tied to targets protects you if they underperform. A continent for a decade with no targets could lock you out of a whole region.',
        },
      },
      { say: 'Targets give you a fair way out. If a partner misses them, the contract lets you narrow or end the deal without a fight.' },
      { say: 'In some countries, local law protects distributors and makes ending a contract costly. Have a local lawyer read the agreement before it is signed.' },
      {
        solve: {
          title: 'Is the distributor on target?',
          prompt: 'The agreement sets a first-year target of 20,000 units. The distributor sold 4,000 in quarter one, 5,500 in quarter two and 6,000 in quarter three. How many must it sell in quarter four to meet the target?',
          answer: 4500,
          unit: 'units',
          hints: [
            'Add up the first three quarters.',
            '20,000 − (4,000 + 5,500 + 6,000) = ?',
          ],
          solution: 'Sold so far: 4,000 + 5,500 + 6,000 = 15,500. Needed: 20,000 − 15,500 = 4,500 units in quarter four.',
          after: 'Track the target every quarter, not once a year. A surprise in month twelve is a failure of tracking.',
        },
      },
      {
        say: 'Now, getting paid. The U.S. government’s Trade Finance Guide ranks the methods from safest for the seller to safest for the buyer.',
        board: {
          title: 'Ways to be paid, safest for the seller first',
          lines: [
            'Cash in advance: paid before you ship',
            'Letter of credit: a bank promises to pay',
            'Documentary collection: banks swap papers for pay',
            'Open account: ship now, they pay in 30–90 days',
            'Consignment: paid only when it sells',
          ],
        },
      },
      { say: 'Buyers prefer the bottom of the list, sellers the top. Most trade with trusted buyers runs on open account, often with credit insurance.' },
      {
        check: {
          ask: 'A first order from a new buyer in a country with weak courts. The buyer will not pay in advance. Which method best protects the seller?',
          replies: ['Open account, 90 days', 'Consignment', 'A letter of credit from a sound bank', 'A handshake'],
          right: 2,
          why: 'Under a letter of credit a bank promises to pay once the right documents are shown. It moves the risk from an unknown buyer to a known bank.',
        },
      },
      { say: 'Whatever you choose, check the buyer’s credit first. Credit reports on foreign firms can be bought, and banks will advise.' },
      { say: 'A letter of credit pays against documents, exactly as written. A spelling mismatch can delay payment, so check every paper against the credit.' },
      {
        code: {
          title: 'Email a possible distributor',
          kind: 'write',
          prompt: 'Write a first email, 80 to 180 words, to a possible distributor abroad: who you are, what you sell, why them, the terms you have in mind, and a clear next step.',
          starter: 'hey, we want to sell our stuff in your country, interested?',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'Opens with a greeting', uses: '^(Dear|Hello|Good)', flags: 'i' },
            { name: 'Says why this partner', uses: 'because|your|you carry|you sell|your network', flags: 'i' },
            { name: 'Mentions a term: territory, target or term', uses: 'territor|target|exclusiv|year|term', flags: 'i' },
            { name: 'Proposes a next step', uses: 'call|meet|meeting|sample|reply', flags: 'i' },
            { name: 'Drops the slang', lacks: '\\b(hey|stuff)\\b', flags: 'i' },
          ],
          hints: [
            'Open politely, then one line on your firm and one on your product.',
            'Say why you chose them, sketch the terms (one country, two years, targets), and ask for a call.',
          ],
          solution: 'Dear Ms. Okoro,\n\nI am the export manager at Larkspur Outdoor, a U.S. maker of insulated steel water bottles sold in 900 stores. We are planning our first sales in Aster this year.\n\nI am writing to you because your firm already carries outdoor brands into the sporting goods stores we hope to reach, and two of your partners speak highly of you.\n\nWe have in mind a two-year agreement for Aster, exclusive while agreed sales targets are met. We can send samples and our price list this month.\n\nWould you have thirty minutes for a call next week? I am happy to meet your hours.\n\nKind regards,\nDana Reyes',
          review: 'Look for a polite opening, a short clear introduction, a specific reason for choosing this partner, sensible terms, and a concrete next step. It should be short and free of slang.',
          after: 'Clear, short and specific. That is the email that gets an answer.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would most want to ask a distributor’s current clients before you sign.',
          example: '1. … 2. … 3. …',
        },
      },
      { pause: PAUSE },
      { say: 'Check them, write it down, and choose how you are paid by how well you know the buyer. Next: researching a market like an analyst.' },
    ],
    recap: [
      'Check a partner: the register, the screening lists, references, rivals they carry, and a visit.',
      'An agreement covers territory, exclusivity, term, targets, termination and governing law.',
      'Give exclusivity narrowly and tie it to targets you track every quarter.',
      'Payment from safest for the seller: cash in advance, letter of credit, documentary collection, open account, consignment.',
    ],
    words: [
      { term: 'due diligence', means: 'checking that a partner or deal is real, sound and lawful before you commit' },
      { term: 'exclusivity', means: 'a promise that no one else will sell your product in a territory' },
      { term: 'letter of credit', means: 'a bank’s promise to pay the seller once the agreed documents are presented' },
      { term: 'open account', means: 'shipping first and letting the buyer pay later, often in 30 to 90 days' },
      { term: 'governing law', means: 'the country’s law a contract is read under, named in the contract' },
    ],
    homework: {
      deed: 'Draft a distributor checklist and a first email',
      how: 'Read the “Methods of Payment” part of the free Trade Finance Guide on trade.gov. Then write a one-page checklist for vetting a distributor and draft a first email to a made-up one for a product you like. Keep both in your project folder. Do not send it to a real firm.',
      link: 'https://www.trade.gov/trade-finance-guide',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ib304-11',
    title: 'On the job: a market brief by Friday',
    minutes: 14,
    goals: [
      'Find a market’s trade data, tariffs and outlook in free official sources',
      'Work out a growth rate from two years of data',
      'Write a short brief that leads with the answer',
    ],
    steps: [
      {
        say: 'Today’s case: your manager writes, “Is Brindle worth a look for our bottles? Two pages by Friday.” This is the most common request in the job.',
        board: {
          title: 'IB 304 · Lesson 11: A market brief',
          lines: [
            'A clear question, a short answer',
            'Free official sources, named and dated',
            'Lead with the answer; show the evidence after',
          ],
        },
      },
      { say: 'First, pin down the question. “Worth a look” means: should we spend money on a deeper study? Your brief answers yes, no, or not yet.' },
      {
        say: 'You do not need paid databases to start. These free sources are what working analysts open first.',
        board: {
          title: 'Free sources analysts use',
          lines: [
            'World Bank Open Data: population, income, growth',
            'UN Comtrade and ITC Trade Map: imports by HS code',
            'ITC Market Access Map: tariffs on your code',
            'trade.gov Country Commercial Guides: rules, channels',
            'The country’s own statistics office',
          ],
        },
      },
      { say: 'Search trade data by your product’s HS code from lesson 9. It tells you how much the country already imports of things like yours, and from whom.' },
      { say: 'Imports that are growing tell you demand is real and buyers already accept foreign goods. Growth matters as much as size.' },
      {
        say: 'To compare growth fairly across years, use the compound annual growth rate, CAGR. It is the steady yearly rate that gets you from start to end.',
        board: {
          title: 'Compound annual growth rate',
          lines: [
            'CAGR = (end ÷ start)^(1 ÷ years) − 1',
            'Imports $50 million → $72 million over 4 years',
            '72 ÷ 50 = 1.44; 1.44^(1/4) = 1.095',
            'CAGR ≈ 9.5% a year',
          ],
        },
      },
      {
        solve: {
          title: 'Import growth, year on year',
          prompt: 'Brindle imported $40 million of vacuum flasks in 2020 and $58.564 million in 2024. What is the compound annual growth rate over those four years, in percent?',
          answer: 10,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'End ÷ start = 58.564 ÷ 40 = 1.4641.',
            'Take the fourth root of 1.4641 (1.4641^0.25), then subtract 1.',
          ],
          solution: '58.564 ÷ 40 = 1.4641. 1.4641^(1/4) = 1.10, since 1.1 × 1.1 × 1.1 × 1.1 = 1.4641. 1.10 − 1 = 0.10, or 10% a year.',
          after: 'Ten percent a year doubles a market in about seven years. That gets a manager’s attention.',
        },
      },
      { say: 'Check a figure in two sources if you can. If they differ, the lab will show you why that happens.' },
      { say: 'Do not just divide the total growth by the years. 46% over four years is not 11.5% a year, because growth compounds.' },
      {
        lab: {
          title: 'Two countries, two numbers',
          intro: 'Come to the demonstration table. I have two printouts of the same trade, reported by each side. They do not agree. Let us see why.',
          steps: [
            {
              do: 'Read both printouts',
              see: 'Country A says it exported $50 million of flasks to Brindle last year. Brindle says it imported $54 million of flasks from A.',
            },
            {
              do: 'Find the gap’s cause',
              ask: 'Exports are often valued FOB, imports CIF. What does that explain?',
              replies: ['Imports include freight and insurance, so they read higher', 'One country is lying', 'Exchange rates make all trade data useless'],
              right: 0,
              why: 'The same goods are worth more on arrival because freight and insurance are added. Gaps of a few percent between such mirror figures are normal.',
            },
            {
              do: 'Look at the dates',
              see: 'Some shipments left A in December and arrived in Brindle in January, so they land in different years on each side.',
            },
            {
              do: 'Decide which to use',
              ask: 'You are sizing Brindle’s market. Which figure fits best?',
              replies: ['Brindle’s own import figure', 'Country A’s export figure', 'Whichever is bigger'],
              right: 0,
              why: 'The buyer’s side records what arrived and its value at the border, which is closer to the market you will sell into. Say which you used and why.',
            },
          ],
          record: 'In your own words: why do two countries report different numbers for the same trade?',
          after: 'No data is perfect. A good analyst says which source, which year and why, so others can follow the trail.',
        },
      },
      {
        check: {
          ask: 'Where would you look first for the duty Brindle charges on your product’s HS code?',
          replies: ['A social media post', 'ITC Market Access Map or Brindle’s official tariff schedule', 'A competitor’s ad', 'Your own guess'],
          right: 1,
          why: 'Tariffs come from official sources: the country’s customs tariff, or a free tool like Market Access Map that collects them. Always note the date.',
        },
      },
      {
        say: 'Now write it. Busy managers read the top and decide. So put the answer first, then the three reasons, then the numbers.',
        board: {
          title: 'A two-page brief',
          lines: [
            'Bottom line: yes, no, or not yet, and the next step',
            'Three reasons, each with its number',
            'Risks and what we do not know',
            'Sources, with dates, at the end',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the brief?',
          replies: ['Brindle has a long and interesting history.', 'Not yet: imports grow 10% a year, but a 20% duty and low incomes hurt a premium bottle.', 'There are many factors to consider.', 'I looked at a lot of data this week.'],
          right: 1,
          why: 'It gives the answer and the main reasons in one sentence. A manager who reads only that line can still act.',
        },
      },
      { say: 'Say what you do not know. “I could not find retail prices in Brindle” is useful. Hiding a gap is how bad decisions get made.' },
      { say: 'Keep it to two pages. Put tables and long notes in an appendix that nobody has to read to get the point.' },
      {
        explain: {
          ask: 'In your own words: why lead a brief with the answer instead of building up to it?',
          look: ['busy', 'decide', 'answer', 'first'],
          model: 'The reader is busy and needs to decide. If the answer is first, they can act after one line and read the reasons only if they want to check. Building up makes them hunt for it.',
        },
      },
      { pause: PAUSE },
      { say: 'Clear question, free official sources, growth by CAGR, answer first. That brief will get read. Next: reporting results, and the ethics of the work.' },
    ],
    recap: [
      'Pin down the question first: should we spend more to study this market?',
      'Free sources: World Bank, UN Comtrade, ITC Trade Map and Market Access Map, trade.gov guides.',
      'CAGR = (end ÷ start)^(1 ÷ years) − 1. Growth compounds, so do not just divide.',
      'Lead with the answer, give three reasons with numbers, name the gaps, and date your sources.',
    ],
    words: [
      { term: 'market brief', means: 'a short report that answers one question about a market and shows the evidence' },
      { term: 'compound annual growth rate (CAGR)', means: 'the steady yearly growth rate that turns a start value into an end value' },
      { term: 'mirror statistics', means: 'the same trade as reported by the exporting and the importing country' },
      { term: 'trade data', means: 'official records of what a country imports and exports, by product code' },
      { term: 'bottom line up front', means: 'putting the answer at the start of a report, before the reasons' },
    ],
    homework: {
      deed: 'Pull five years of import data for one product and work out its CAGR',
      how: 'Pick a product and its six-digit HS code. On UN Comtrade’s free site, find one country’s imports of it for the first and last of five years in a row. Work out the CAGR in a spreadsheet (five years of data is four years of growth, so years = 4), then write the opening line of a brief that uses it.',
      link: 'https://comtradeplus.un.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ib304-12',
    title: 'On the job: reporting results, and doing it right',
    minutes: 14,
    goals: [
      'Report a market entry’s results against the goals set before it began',
      'Work out a payback period',
      'Name the main ethics and anti-bribery rules of working abroad',
    ],
    steps: [
      {
        say: 'Last case of the unit. Larkspur entered Aster six months ago. The vice president wants a status update before Monday’s board meeting.',
        board: {
          title: 'IB 304 · Lesson 12: Reporting and ethics',
          lines: [
            'Report against the goals set in advance',
            'The numbers a board asks about',
            'Doing it right: bribery, claims, people, data',
          ],
        },
      },
      { say: 'Remember the stage-gate from lesson 4. Goals were set before the pilot. Now you report against those goals, not against new ones.' },
      {
        say: 'These are the measures boards ask about after an entry. Pick four or five and report them the same way every time.',
        board: {
          title: 'What a board asks after an entry',
          lines: [
            'Sales against target, to date',
            'Margin per unit after all costs',
            'Sell-through: how much stores sold, not just took',
            'Days to get paid by the distributor',
            'Payback: when the entry cost comes back',
          ],
        },
      },
      { say: 'Sell-through matters. A distributor can fill its shelves and stop ordering. Shipments look great until the stores are full of unsold stock.' },
      {
        solve: {
          title: 'When does the entry pay back?',
          prompt: 'Larkspur spent $450,000 to enter Aster. The market now brings in $180,000 a year in profit after all yearly costs. At that rate, how many years until the entry cost is paid back?',
          answer: 2.5,
          tolerance: 0.01,
          unit: 'years',
          hints: [
            'Payback period = one-time cost ÷ yearly profit.',
            '$450,000 ÷ $180,000 = ?',
          ],
          solution: 'Payback = $450,000 ÷ $180,000 a year = 2.5 years. It ignores the time value of money, which a finance team would add.',
          after: 'Simple payback is rough, but every board member understands it. Give it, and say what it leaves out.',
        },
      },
      {
        check: {
          ask: 'Shipments to the distributor are 10% above target, but store sales are 30% below. What should the update say?',
          replies: ['We beat the target, all is well', 'Shipments are ahead, but stores are selling slowly, so orders may soon drop', 'Hide the store numbers', 'Ask for a bigger budget at once'],
          right: 1,
          why: 'Shipments ahead of sell-through means stock is piling up in the channel. Saying so now lets the firm act before orders fall off a cliff.',
        },
      },
      {
        say: 'Lay the update out the same way every time, so the board can compare one quarter with the next at a glance.',
        board: {
          title: 'A status update',
          lines: [
            'Bottom line: on track, at risk, or off track',
            'The measures against their goals',
            'What went wrong, and what we propose',
            'What we ask the board to decide',
          ],
        },
      },
      { say: 'Bad news early is a gift to your manager. Bad news late is a crisis. Put it in the second paragraph, with what you suggest doing.' },
      {
        say: 'Now the ethics. Working abroad brings pressures you may not meet at home. The law follows you across the border.',
        board: {
          title: 'Doing it right abroad',
          lines: [
            'Bribery: the U.S. FCPA and UK Bribery Act forbid it',
            'Honest claims: local ad and labeling laws',
            'People: no forced or child labor in your supply chain',
            'Data: the EU’s GDPR protects personal data',
            'Unsure? Stop and ask your legal team',
          ],
        },
      },
      { say: 'The FCPA makes it a U.S. crime to pay a foreign official to win or keep business. Paying through an agent counts too. So does a lavish “gift.”' },
      {
        check: {
          ask: 'A customs officer says your shipment will clear today for a cash “fee” with no receipt, or sit for three weeks. What do you do?',
          replies: ['Pay it, everyone does', 'Have the agent pay it and bill you later', 'Decline, record it, and report it to your legal team at once', 'Pay half'],
          right: 2,
          why: 'At best this is a facilitation payment, which UK law and most firms ban; at worst a bribe. Paying through an agent does not help. Decline, record it and escalate.',
        },
      },
      { say: 'Ethics is also what you claim. A “made in” label or a green claim must be true where you sell, and local law decides what counts as true.' },
      { say: 'Keep your books honest too. Hiding a payment as a “consulting fee” is its own offense for many firms under U.S. law.' },
      {
        code: {
          title: 'The status update',
          kind: 'write',
          prompt: 'Write the email to the vice president, 80 to 200 words: the bottom line first, sales against target, sell-through, payback, the main risk and your recommendation.',
          starter: 'Hi, so a lot has happened in Aster, let me walk you through everything from the beginning.',
          tests: [
            { name: 'Between 80 and 200 words', words: [80, 200] },
            { name: 'Gives sales against a target', uses: 'target', flags: 'i' },
            { name: 'Mentions sell-through or store sales', uses: 'sell-?through|store sales|stores', flags: 'i' },
            { name: 'Gives the payback', uses: 'payback|pay back|2\\.5', flags: 'i' },
            { name: 'Recommends a step', uses: 'recommend|propose|suggest', flags: 'i' },
            { name: 'Does not start “from the beginning”', lacks: 'from the beginning', flags: 'i' },
          ],
          hints: [
            'First line: the answer. “Aster is on track, with one warning.”',
            'Then sales against target, sell-through, payback of 2.5 years, the risk, and what you recommend.',
          ],
          solution: 'Subject: Aster, six months in: on track, one warning\n\nBottom line: Aster is on track to pay back its $450,000 entry cost in about 2.5 years, but store sales are slower than our shipments.\n\nShipments to our distributor are 10% above target. Store sell-through, however, is 30% below plan, so stock is building up in the channel and orders may drop next quarter.\n\nThe distributor pays in 45 days, within our terms, and our margin per bottle is holding at $6.\n\nI recommend we fund a two-month in-store promotion with the distributor and hold any second market until sell-through recovers. I will report again at the end of the quarter.',
          review: 'Look for the answer first, numbers set against the goals, an honest warning about sell-through, a correct payback, and a clear recommendation.',
          after: 'Honest, short and useful. A vice president can take that into a board meeting as it is.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why report against the goals set before the pilot, rather than new ones chosen now?',
          look: ['honest', 'goals', 'before', 'decide'],
          model: 'Goals set in advance are a fair test. Choosing new goals after the results are in lets anyone call a failure a success. Fixed goals let the board decide honestly whether to go on.',
        },
      },
      { pause: PAUSE },
      { say: 'Good firms make this easy: a hotline, a gifts policy, training. Learn your firm’s rules in your first week, before you need them.' },
      { say: 'That ends On the Job. You can clear an order, sign a partner, get paid, research a market and report honestly. Next: your own project.' },
    ],
    recap: [
      'Report against the goals set before the entry: sales to target, margin, sell-through, days to pay, payback.',
      'Payback period = one-time cost ÷ yearly profit: $450,000 ÷ $180,000 = 2.5 years.',
      'Shipments ahead of sell-through mean stock is piling up. Say so early, with a plan.',
      'The FCPA and UK Bribery Act forbid bribes, even through an agent. Decline, record and escalate.',
    ],
    words: [
      { term: 'sell-through', means: 'how much of the stock a store received it actually sold to customers' },
      { term: 'payback period', means: 'how long until profits repay a one-time cost' },
      { term: 'Foreign Corrupt Practices Act (FCPA)', means: 'the U.S. law against bribing foreign officials to win business' },
      { term: 'facilitation payment', means: 'a small payment to speed routine official action; banned by many firms and by UK law' },
      { term: 'GDPR', means: 'the EU’s law protecting people’s personal data' },
    ],
    homework: {
      deed: 'Write a one-page status update and a one-line ethics rule for yourself',
      how: 'Take your plan from lessons 4 and 8. Invent six months of honest results, with one thing going wrong. Write a status email in under 200 words with the answer first and a recommendation. Then read the U.S. Department of Justice’s FCPA page and write one rule you would follow abroad.',
      link: 'https://www.justice.gov/criminal/criminal-fraud/foreign-corrupt-practices-act',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ib304-13',
    title: 'Your project: plan a market-entry brief',
    minutes: 13,
    goals: [
      'Choose a real product and three candidate countries for your own brief',
      'Write the question your brief will answer',
      'Plan the sources, the steps and the deadline',
    ],
    steps: [
      {
        say: 'This last unit is yours. Over four lessons you will write one real market-entry brief, from your own research, and keep it.',
        board: {
          title: 'IB 304 · Your project: the plan',
          lines: [
            'Project: a market-entry brief for one real product',
            'Lesson 13: plan it · 14: do the research',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'Why a project? “Took a class on global strategy” is a weak line. “Wrote a market-entry study for a real product, with data” is a strong one.' },
      {
        say: 'First, the product. It must be real, small enough to study in two weeks, and something you can research honestly from public sources.',
        board: {
          title: 'Five checks for your product',
          lines: [
            'Real: it exists, or is your own clear idea',
            'Narrow: one product, not a whole company',
            'Codable: you can find its HS code',
            'Public: what you need is in free official sources',
            'Honest: no secret data, no posing as a buyer',
          ],
        },
      },
      { say: 'Good choices: your own product idea, a local small firm whose owner agrees you may study it, or one product of a public company.' },
      { say: 'Never use an employer’s confidential numbers, and never pose as a buyer to get a firm’s prices.' },
      { say: 'If you talk to a real person, say plainly that it is a class project. Honest research is still research.' },
      {
        lab: {
          title: 'Choosing a project at the crates',
          at: 1,
          intro: 'Come to the crates. Hadiza has three project cards from students. Let us run each through the five checks.',
          steps: [
            {
              do: 'Read the three cards',
              see: 'Ana: her cousin’s coffee roastery’s whole beans into Canada, with the cousin’s OK. Ben: his employer’s product, using its private sales data. Cal: emailing importers abroad posing as a buyer to get their prices.',
            },
            {
              do: 'Find the project that passes',
              ask: 'Which project passes all five checks?',
              replies: ['Ana’s coffee beans', 'Ben’s employer’s product', 'Cal’s importer emails'],
              right: 0,
              why: 'Ana’s is real, narrow, codable, public and honest, and she has permission. Ben would use confidential data. Cal would mislead real people.',
            },
            {
              do: 'Ask Hadiza how Ben could rescue his',
              see: 'Hadiza: “Ben can study a similar product from public sources only, and leave his employer’s numbers out. Or he can ask his manager first, in writing.”',
            },
            {
              do: 'Pick three countries for Ana',
              ask: 'Ana has Canada. What makes a good set of three to compare?',
              replies: ['Three that differ in distance and size, so the screen has a real choice', 'Three neighbors that are almost the same', 'The three biggest countries on Earth'],
              right: 0,
              why: 'Your screen is only useful if the countries differ. A near, middle and far market, or a small and a large one, gives your method something to decide.',
            },
          ],
          record: 'In your own words: which product will you study, and which of the five checks was hardest to meet?',
          after: 'Good. A small honest project teaches more than a grand one built on things you should not use.',
        },
      },
      {
        say: 'Next, the question. A brief answers one question, written so that it can be answered yes, no, or not yet.',
        board: {
          title: 'The brief’s question',
          lines: [
            'Vague: “Should this go global?”',
            'Clear: “Which of Canada, Japan and Mexico should',
            '  this roastery enter first, and how?”',
            'One product, named countries, a decision',
          ],
        },
      },
      {
        check: {
          ask: 'Which question can a two-week brief actually answer?',
          replies: ['Is international business good?', 'Which of three named countries should this product enter first, and by which mode?', 'How can this firm become the biggest in the world?', 'What will happen in 2040?'],
          right: 1,
          why: 'It names the product, the choices and the decision. The others are too broad, too vague or impossible to check.',
        },
      },
      { say: 'Then plan the sources. Use the ones from lesson 11: World Bank, UN Comtrade, Market Access Map and trade.gov’s country guides.' },
      { say: 'Write down now what you will leave out. A brief on one product in three countries is a brief. Ten countries is a book you will not finish.' },
      {
        say: 'Last, the plan of work. Small steps with dates finish. One big step called “research” does not.',
        board: {
          title: 'Your two-week plan',
          lines: [
            'Days 1–2: find the HS code; set up a folder and a sheet',
            'Days 3–6: data for each country; size and screen',
            'Days 7–9: tariff, mode, price, risks',
            'Days 10–14: check, write, show',
          ],
        },
      },
      {
        check: {
          ask: 'Where should every number in your project come from?',
          replies: ['Your memory', 'A named source with a date, written beside it', 'Whatever looks right', 'A friend’s guess'],
          right: 1,
          why: 'A named, dated source lets you and any reader check the number. It is the assumption log from lesson 8, used from day one.',
        },
      },
      {
        code: {
          title: 'Write your project charter',
          kind: 'write',
          prompt: 'Write a short project charter, 50 to 150 words: your product, its likely HS code or category, the three countries, your one clear question, your sources and your deadline.',
          starter: 'I will look at going global with some product sometime.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Ends the question with a question mark', uses: '\\?' },
            { name: 'Names a source', uses: 'World Bank|Comtrade|Trade Map|Market Access|trade\\.gov|statistic', flags: 'i' },
            { name: 'Gives a deadline', uses: '\\bby\\b|deadline|weeks?', flags: 'i' },
            { name: 'Drops vague words (some, sometime)', lacks: '\\b(some|sometime)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the product and its category or HS code, then list the three countries.',
            'Write the question with a question mark, then the sources and a date.',
          ],
          solution: 'Product: whole roasted coffee beans from my cousin’s roastery, HS heading 0901. Countries: Canada, Japan and Mexico.\n\nQuestion: which of these three countries should the roastery enter first, and through which entry mode?\n\nSources: World Bank Open Data for population and income, UN Comtrade for coffee imports, ITC Market Access Map for tariffs, and the trade.gov country guides.\n\nDeadline: a two-page brief and a three-minute talk by the end of week two.',
          review: 'Look for a narrow real product, three named countries, one clear decision-shaped question, named free sources, and a deadline.',
          after: 'That is a charter. Anyone reading it knows what you will deliver, and when.',
        },
      },
      { say: 'Keep the charter short. If you cannot say the project in a few lines, it is still too big. Cut it until you can.' },
      { say: 'Set up a project folder today: a document for the brief, a spreadsheet for the data, and a sources list. It becomes your portfolio piece.' },
      {
        note: {
          prompt: 'Write your project in one sentence, and the one thing you are least sure you can find.',
          example: 'My project: …  Hardest to find: …',
        },
      },
      { pause: PAUSE },
      { say: 'Plan done. Next lesson you do the research: the code, the data, the screen and the size.' },
    ],
    recap: [
      'Pick a real, narrow, codable product you can research honestly from public sources.',
      'Write one decision-shaped question that names the product and three countries.',
      'Never use confidential data or pose as a buyer; tell real people it is a class project.',
      'Plan the work in small dated steps and give every number a named, dated source.',
    ],
    words: [
      { term: 'project charter', means: 'a short statement of what a project will deliver, how, and by when' },
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'portfolio piece', means: 'a finished piece of work kept to show employers what you can do' },
      { term: 'deliverable', means: 'the finished thing a project promises to hand over' },
    ],
    homework: {
      deed: 'Write your project charter and set up your project folder',
      how: 'Choose your product and three countries using the five checks. Write the charter: product, HS code or category, countries, question, sources, deadline. Make a folder with a document, a spreadsheet with a column per country, and a sources list. If you study someone’s business, get their OK first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ib304-14',
    title: 'Your project: do the research',
    minutes: 14,
    goals: [
      'Find your product’s HS code and each country’s tariff on it',
      'Fill your data sheet and run your screen with gates',
      'Size the market in your top country',
    ],
    steps: [
      {
        say: 'Today you do the work. By the end of this lesson’s homework, your spreadsheet should hold real numbers for all three countries.',
        board: {
          title: 'IB 304 · Your project: do it',
          lines: [
            'Code: find the HS code',
            'Data: fill the sheet, a source for each cell',
            'Screen: scale, gate, weight, rank',
            'Size: the top country’s market',
          ],
        },
      },
      { say: 'Start with the code, because the trade data and the tariffs are both looked up by it. Use the six-digit HS code, which every country shares.' },
      {
        lab: {
          title: 'Finding a product’s code',
          at: 2,
          intro: 'Come to the manifest desk. Marcus will show you how he finds a code for something he has never shipped before. We will use a steel flask.',
          steps: [
            {
              do: 'Describe the product plainly',
              see: 'Marcus types “vacuum flask, stainless steel, 500 ml” into the free Schedule B search, not the brand’s name for it.',
            },
            {
              do: 'Read the suggestion',
              see: 'It points to heading 9617: vacuum flasks and other vacuum vessels, complete, and their parts. The six digits used worldwide are 9617.00.',
            },
            {
              do: 'Choose what to search trade data by',
              ask: 'You will compare three countries’ imports. Which code do you use?',
              replies: ['The six-digit HS code, 9617.00', 'The ten-digit U.S. code', 'The brand name'],
              right: 0,
              why: 'The first six digits are shared by almost every country, so UN Comtrade and Market Access Map can compare them. The later digits differ by country.',
            },
            {
              do: 'Write it in the sheet',
              see: 'Marcus writes the code, the date and “Schedule B search, census.gov” in the sources column. “Future me always asks where it came from,” he says.',
            },
          ],
          record: 'Write your own product’s six-digit code and the words you searched to find it.',
          after: 'With the code in hand, every other source opens up to you.',
        },
      },
      {
        say: 'Now fill the sheet. One row a factor, one column a country, and a source for every number.',
        board: {
          title: 'Your data sheet',
          lines: [
            'Population and GDP per person (World Bank)',
            'Imports of your code, two years apart (Comtrade)',
            'Tariff on your code (Market Access Map)',
            'Distance notes: the four CAGE letters',
            'Gates: sanctions, bans, licenses',
          ],
        },
      },
      { say: 'If the search offers two codes, read each description in full and pick by what the thing is made of and what it does, as in lesson 9.' },
      { say: 'Use the same year for every country. If one is missing, take the nearest year and mark it. That was a lesson 5 mistake.' },
      { say: 'Work out each country’s import growth with CAGR, as in lesson 11. It often decides between two markets of similar size.' },
      {
        say: 'Then run the screen: min-max scale each factor, flip the ones where lower is better, apply the gates, then the weights.',
        board: {
          title: 'Run the screen',
          lines: [
            'Scale every factor 1 to 10',
            'Flip tariff and distance: lower is better',
            'Gates first: anyone out?',
            'Weights add to 100%; write why you chose them',
          ],
        },
      },
      {
        check: {
          ask: 'Your screen ranks Country X first. It has the highest tariff, but you forgot to flip the tariff factor. What happened?',
          replies: ['Nothing, tariffs do not matter', 'The high tariff was scored as a strength, which lifted X unfairly', 'X should be ranked last no matter what', 'The weights fixed it'],
          right: 1,
          why: 'Unflipped, the highest tariff gets the top score. Flip it so the lowest tariff scores 10, then run the screen again and see if X still leads.',
        },
      },
      { say: 'Now size the top country, multiplying down as in lesson 1. Be honest with the shares; say where each guess came from.' },
      {
        solve: {
          title: 'Size your top market',
          prompt: 'A worked case: your top country has 40 million people. 15% are the kind of buyer the product suits and half of those can afford it. Each buys one a year at $35. What is the market worth a year, in millions of dollars?',
          answer: 105,
          unit: 'million dollars',
          hints: [
            'Customers: 40 million × 0.15 × 0.5.',
            'That is 3 million customers. Now × 1 unit × $35.',
          ],
          solution: '40 million × 0.15 = 6 million who fit. × 0.5 = 3 million who can pay. 3 million × 1 a year × $35 = $105 million a year.',
          after: 'Now do the same with your own country’s numbers, and write each share’s source beside it.',
        },
      },
      {
        say: 'Last, choose a mode and build a first price. Use the ladder from lesson 2 and the price chain from lesson 7.',
        board: {
          title: 'Mode and price',
          lines: [
            'Mode: which rung, and why it fits this firm',
            'Price: landed cost → markups → tax → local money',
            'Compare with what rivals charge there',
          ],
        },
      },
      {
        check: {
          ask: 'Your product is made by a small firm with little cash and no staff abroad. Which mode is the likely first step?',
          replies: ['A wholly owned factory abroad', 'Exporting through a distributor or agent', 'Buying a rival abroad', 'A joint venture with a large bank'],
          right: 1,
          why: 'A small firm with little cash starts low on the ladder: exporting through a partner who knows the market. Larger steps come after a pilot proves demand.',
        },
      },
      { say: 'Rival prices can often be seen on big online stores in that country. Write down three, with the date, as your price benchmark.' },
      { say: 'Do not polish yet. A rough sheet with every cell sourced beats a pretty one with guesses. Next lesson is for fixing.' },
      {
        note: {
          prompt: 'Which number in your sheet was hardest to find, and what did you use instead? Write the source.',
          example: 'Hard to find: …  What I used: …  Source: …',
        },
      },
      { pause: PAUSE },
      { say: 'If your sheet is full, your screen is run and your top market is sized, the hard part is done. Next we check it.' },
    ],
    recap: [
      'Search trade data and tariffs by the six-digit HS code every country shares.',
      'Fill one sheet: a row a factor, a column a country, a dated source for every number.',
      'Run the screen as in lesson 5: scale, flip, gate, weight.',
      'Size the top market by multiplying down, then choose a mode and build a price.',
    ],
    words: [
      { term: 'data sheet', means: 'the spreadsheet that holds every number a study uses, with its source' },
      { term: 'heading', means: 'the first four digits of an HS code, naming a group of goods' },
      { term: 'price benchmark', means: 'rivals’ prices in a market, used to judge whether your price fits' },
      { term: 'tariff rate', means: 'the duty a country charges on a product, usually a percent of its customs value' },
    ],
    homework: {
      deed: 'Fill your data sheet, run your screen and size your top market',
      how: 'Find your product’s six-digit HS code. For each country, fill population, GDP per person, imports two years apart, tariff and CAGE notes, each with a dated source. Run the screen with gates. Size your top market and write down three rival prices.',
      link: 'https://www.macmap.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ib304-15',
    title: 'Your project: check it and make it better',
    minutes: 14,
    goals: [
      'Sense-check every number in your data sheet',
      'Stress-test your answer with low guesses and new weights',
      'Get a real reader’s questions and revise with a change log',
    ],
    steps: [
      {
        say: 'You have a full sheet and a first answer. Today you try to break it, before anyone else does. This is lesson 8, used on your own work.',
        board: {
          title: 'IB 304 · Your project: check and improve',
          lines: [
            'Sense-check every number',
            'Test the guesses that swing the answer',
            'Ask a reader which number they would bet against',
            'Fix it, and log what changed',
          ],
        },
      },
      {
        say: 'Go down your sheet one cell at a time with this list. Most errors are a typo, a wrong year, or thousands mixed up with millions.',
        board: {
          title: 'Check every column',
          lines: [
            'Same year and same currency for every country',
            'Lower-is-better factors flipped (tariff, distance)',
            'Gates run before the scores',
            'Market size makes sense against the population',
            'Every cell has a source and a date',
          ],
        },
      },
      { say: 'Do the sense check out loud. “Five million people, and they spend this much on my product?” If you laugh, look again.' },
      {
        check: {
          ask: 'Your sheet says a country of 5 million people buys $900 million a year of your $35 product. What do you do first?',
          replies: ['Celebrate a huge market', 'Check it: that is about five units per person a year, likely a unit slip', 'Round it to $1 billion', 'Drop the country'],
          right: 1,
          why: '$900 million ÷ $35 is about 26 million units, five for every person. For most products that is impossible, so look for thousands mixed with millions.',
        },
      },
      { say: 'Fix each error where it starts, in the data sheet, not in the brief. Then every number that depends on it is fixed too.' },
      { say: 'Then the stress test. Pick your three shakiest guesses. Give each a low value you could defend, and change one at a time.' },
      {
        solve: {
          title: 'Your market at the low guess',
          prompt: 'In lesson 14 the top country had 40 million people, 15% who suit the product, half of those able to afford it, one buy a year at $35: $105 million. If only 30% of them can afford it, what is the market worth a year, in millions of dollars?',
          answer: 63,
          unit: 'million dollars',
          hints: [
            'Keep every number the same except the share who can afford it.',
            '40 million × 0.15 × 0.30 × $35 = ?',
          ],
          solution: '40 million × 0.15 = 6 million who suit it. × 0.30 = 1.8 million who can pay. × $35 = $63 million a year, down from $105 million.',
          after: 'One guess moved the market by 40%. Now you know which number your brief stands on.',
        },
      },
      { say: 'From $105 million to $63 million on one guess. The question is not whether it shrank. It is whether your answer still holds.' },
      {
        say: 'Rerun the screen the same way with a second set of weights. Then read what happened, and say it plainly in the brief.',
        board: {
          title: 'Robust or fragile?',
          lines: [
            'Rerun the size with your low guesses',
            'Rerun the screen with a second set of weights',
            'Same winner: say the answer is robust',
            'New winner: say it depends, and on what',
          ],
        },
      },
      {
        lab: {
          title: 'A skeptic reads your brief',
          intro: 'Come to the demonstration table. I will play a skeptical manager, and you hand me a student’s draft. Let us see what survives.',
          steps: [
            {
              do: 'Hand over the draft',
              see: 'The draft says: “Enter Canada first. Market $210 million a year, tariff 0%, imports up 8% a year.” Sources are listed at the end, but two cells have none.',
            },
            {
              do: 'Hear the first question',
              ask: 'I ask, “Where does $210 million come from?” The cell has no source. What is the honest reply?',
              replies: ['Say it came from a report you read', 'Say it is your estimate, show the steps, and source it today', 'Change the subject'],
              right: 1,
              why: 'An estimate is fine when you show how you got it. Inventing a source is not. Fix the cell and add the estimate to your assumption log.',
            },
            {
              do: 'Hear the second question',
              see: 'I ask, “Which number would you bet against?” The student names the share who can afford it. Good: that is the guess to stress-test first.',
            },
            {
              do: 'Decide what goes in the brief',
              ask: 'At the low guess Canada shrinks to $120 million but stays first. What should the brief say?',
              replies: ['Nothing, since the answer did not change', 'One line: Canada stays first even at the low guess', 'Drop Canada to be safe'],
              right: 1,
              why: 'Showing that the answer survives the low case makes the brief stronger. Readers trust a test they can see.',
            },
          ],
          record: 'In your own words: which question from a skeptic would hurt your own brief most?',
          after: 'Every brief meets questions like these. Better to hear them from a friend this week than from a manager later.',
        },
      },
      { say: 'Notice what the skeptic did not ask about: fonts and colors. Hard questions go to the numbers that carry the answer.' },
      { say: 'Now find a real reader: a friend, a classmate, a family member. Give them ten minutes and one question: which number would you bet against?' },
      {
        check: {
          ask: 'Your reader says the draft is hard to follow. What do you fix first?',
          replies: ['Add more tables', 'Put the answer at the top and cut what does not support it', 'Make the font bigger', 'Ignore it, the reader is not an expert'],
          right: 1,
          why: 'Most hard-to-follow briefs bury the answer. Lead with it, as in lesson 11, and cut anything that does not help the reader decide.',
        },
      },
      {
        say: 'Then improve it in a set order, and keep a record. Your future self, and any interviewer, will want to know what changed and why.',
        board: {
          title: 'Improve, then log it',
          lines: [
            'Fix errors first, then the order, then the words',
            'Change log: the date, what changed, and why',
            'Keep the old draft; save the new one as version 2',
          ],
        },
      },
      { say: 'One temptation to watch for: changing the weights until your favorite country wins. Write down why you change a weight before you see the result.' },
      {
        explain: {
          ask: 'In your own words: why is it honest, not weak, to say “it depends” when a low guess changes your answer?',
          look: ['assumption', 'risk', 'reader', 'decide'],
          model: 'It tells the reader exactly which assumption the answer rests on, so they can judge the risk and decide what to check next. Hiding it would make the brief look surer than it is.',
        },
      },
      { pause: PAUSE },
      { say: 'Checked, stress-tested, read by someone else and improved. Next lesson we finish it and show it to the world.' },
    ],
    recap: [
      'Sense-check every cell: year, currency, flips, gates, size against population, a dated source.',
      'Stress-test the shakiest guesses one at a time and rerun the screen with new weights.',
      'Same winner means a robust answer; a new winner means say it depends, and on what.',
      'Ask a real reader which number they would bet against, fix it, and keep a change log.',
    ],
    words: [
      { term: 'stress test', means: 'rerunning a plan with bad but possible values to see if its answer still holds' },
      { term: 'robust', means: 'an answer that stays the same when the assumptions change within reason' },
      { term: 'peer review', means: 'having someone who did not write the work read it and question it' },
      { term: 'change log', means: 'a dated list of what changed in a document and why' },
    ],
    homework: {
      deed: 'Check, stress-test and revise your market-entry brief',
      how: 'Go through your data sheet with the check list. Rerun the market size with your three low guesses and the screen with a second set of weights; note whether the winner changes. Ask one person to read your draft and name the number they would bet against. Fix it, save version 2, and keep a change log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ib304-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Finish a two-page brief that leads with a recommendation and a pilot',
      'Give a three-minute talk on it',
      'Name the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. Today your brief becomes something you can hand to anyone: a finished document, a short talk, and a line on your résumé.',
        board: {
          title: 'IB 304 · Your project: finish and show',
          lines: [
            'The brief: two pages, answer first',
            'The talk: three minutes, three numbers',
            'The résumé line and the interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the shape of the finished brief. You have every part already. Today you put them in order and cut.',
        board: {
          title: 'The finished brief',
          lines: [
            'Bottom line: which country, which mode, next step',
            'Why: three reasons, each with a number',
            'Price and break-even, with the assumptions',
            'Risks, and what would make you stop',
            'Sources, dated; the data sheet in an appendix',
          ],
        },
      },
      { say: 'Make your next step the stage-gate from lesson 4: a small pilot with a goal, a date, and a point at which you would stop.' },
      { say: 'Write the bottom line last, once the rest is done. Then move it to the top. Now try it on the desk.' },
      {
        code: {
          title: 'The bottom line of your brief',
          kind: 'write',
          prompt: 'Write the opening paragraph of your brief, 60 to 150 words: the country and mode you recommend, three reasons with numbers, the main risk, and a pilot with a point at which you would stop.',
          starter: 'In this report I will look at many countries and discuss them in detail.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Makes a recommendation', uses: 'recommend|propose', flags: 'i' },
            { name: 'Gives at least three numbers', count: '\\d+', min: 3 },
            { name: 'Names the main risk', uses: 'risk', flags: 'i' },
            { name: 'Proposes a pilot or test', uses: 'pilot|test', flags: 'i' },
            { name: 'Says when you would stop', uses: 'stop|pull back|end the pilot', flags: 'i' },
            { name: 'Does not open by announcing the report', lacks: 'in this report I will', flags: 'i' },
          ],
          hints: [
            'Start with “I recommend …” and name the country and the mode.',
            'Then three reasons with numbers, the main risk, and a pilot: a goal, a length, and a stop point.',
          ],
          solution: 'Bottom line: I recommend the roastery enter Canada first by exporting through a specialty coffee distributor. Three reasons: in my data Canada’s coffee imports grew about 6% a year over five years, its tariff on our roasted coffee is 0%, and its income per person is the highest of the three countries. The main risk is price: we must sell 9,000 bags to repay a $60,000 entry cost. I propose a six-month pilot in two provinces with a target of 3,000 bags. If we sell fewer than 2,000, we stop and review before spending more.',
          review: 'Look for a clear recommendation of a country and a mode, three reasons each backed by a number, an honest main risk, and a pilot with a target and a stop point.',
          after: 'A manager could act on that paragraph alone. That is what a bottom line is for.',
        },
      },
      {
        say: 'Then the talk. Three minutes, said aloud, to a person. Practice twice with a timer. Almost everyone runs long the first time.',
        board: {
          title: 'A three-minute talk',
          lines: [
            'The question, in one line',
            'The answer, in one line',
            'Three numbers that back it',
            'The main risk and the pilot',
            'Then stop, and ask for questions',
          ],
        },
      },
      {
        check: {
          ask: 'You have three minutes in front of a manager. Which opening is best?',
          replies: ['Let me tell you how I spent the last two weeks.', 'I recommend Canada first, by exporting through a distributor. Here are three numbers why.', 'Trade is very old and very interesting.', 'I have forty slides, so let us move fast.'],
          right: 1,
          why: 'It gives the answer in the first breath, as your brief does. The listener knows where you are going and can weigh each number as it comes.',
        },
      },
      { say: 'Now your résumé. Name what you did, how you did it, and what came of it. Start each line with a verb, and use numbers where you have them.' },
      {
        say: 'Here is how Ana might write hers. Yours will name your own product and sources.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Wrote a market-entry study for a small U.S. coffee roaster',
            'Screened 3 countries on 6 factors using UN and World Bank data',
            'Sized the top market and built a price and break-even',
            'Recommended an export pilot with a target and a stop rule',
          ],
        },
      },
      { say: 'Be exact about what it was. Call it a class project or an independent study. Never suggest a firm hired you if it did not.' },
      { say: 'In an interview, tell it as a short story: the question, what you did, what you found, and what you would do differently. Keep it under two minutes.' },
      {
        check: {
          ask: 'An interviewer asks, “What would you do differently on this project?” Which answer is strongest?',
          replies: ['Nothing, it went perfectly', 'Name one real weakness, what it taught you, and how you would fix it', 'Blame the data sources', 'Say you cannot remember'],
          right: 1,
          why: 'Interviewers ask to see whether you can judge your own work. One honest weakness with a fix shows exactly the checking habit this class taught.',
        },
      },
      {
        say: 'And what to learn next, if this work suits you. These are real next steps people in the field take.',
        board: {
          title: 'What to learn next',
          lines: [
            'Export compliance: BIS seminars and webinars',
            'Trade finance: the free Trade Finance Guide at trade.gov',
            'Incoterms 2020 in depth: the ICC’s own guides',
            'A credential: NASBITE’s CGBP exam',
            'Jobs: export coordinator, trade analyst, global sales',
          ],
        },
      },
      { say: 'The CGBP is the Certified Global Business Professional credential. It covers global marketing, supply chain, trade finance and compliance.' },
      { say: 'Save the brief as a PDF in your portfolio. A real document you made, with real sources, says more in an interview than any grade.' },
      {
        note: {
          prompt: 'Write your two-minute interview story: the question, what you did, what you found, and what you would change.',
          example: 'Question: …  What I did: …  What I found: …  What I would change: …',
        },
      },
      { pause: PAUSE },
      { say: 'That ends IB 304. You can choose a market, pick a mode, price it, check it and present it. Now go and do it in real life. Well done.' },
    ],
    recap: [
      'The finished brief leads with the country, the mode and a pilot with a stop point, then backs it with numbers.',
      'The talk: the question, the answer, three numbers, the risk and the pilot, in three minutes.',
      'On a résumé, start with a verb, give numbers, and call it a class project honestly.',
      'Next steps: export compliance training, trade finance, Incoterms, and a credential such as the CGBP.',
    ],
    words: [
      { term: 'executive summary', means: 'the opening of a report that gives its answer and main reasons in a few lines' },
      { term: 'pilot', means: 'a small, time-limited first try with a goal and a point at which to stop' },
      { term: 'résumé bullet', means: 'one line on a résumé naming a thing you did, how, and its result' },
      { term: 'CGBP', means: 'Certified Global Business Professional, a trade credential from NASBITE International' },
    ],
    homework: {
      deed: 'Finish your brief, give the three-minute talk and write two résumé lines',
      how: 'Finish the two-page brief with the bottom line first and save it as a PDF in your project folder. Give the three-minute talk to one person, or record it on your phone, with a timer. Write two résumé bullets for the project, naming it as a class project, and add the brief to your portfolio.',
      link: 'https://www.trade.gov/trade-finance-guide',
    },
  },
];

export const EXAM = [
  {
    ask: 'A country has 80 million people. 10% fit your product’s profile and 50% of those can pay. How many potential customers is that?',
    replies: ['40 million', '8 million', '4 million', '400,000'],
    right: 2,
    why: '80 million × 0.10 = 8 million fit. × 0.50 = 4 million can pay. Each filter cuts the number, which is why population alone overstates a market.',
  },
  {
    ask: 'Country M speaks your language and has a free-trade deal with your home country, but it is much poorer. Which CAGE distance is largest?',
    replies: ['Cultural', 'Administrative', 'Geographic', 'Economic'],
    right: 3,
    why: 'Shared language is low cultural distance, and the trade deal lowers administrative distance. A big income gap is economic distance, which affects price, demand and costs.',
  },
  {
    ask: 'A screen scores two countries, and the firm then doubles the weight on market size. What happens to the ranking?',
    replies: ['It never changes', 'It changes only if scores change', 'It can change, because weights decide the total', 'It reverses every time'],
    right: 2,
    why: 'A total is weight × score summed. Shift the weights and a country with a high score on the newly weighted factor can rise. That is why weights should be argued first.',
  },
  {
    ask: 'Goods cost $5,000 ex-factory. Freight and insurance are $500. The duty is 10% of the CIF value. How much duty?',
    replies: ['$500', '$550', '$600', '$5,500'],
    right: 1,
    why: 'CIF value = $5,000 + $500 = $5,500. Ten percent of that is $550. Using $5,000 alone would give $500, the common slip.',
  },
  {
    ask: 'A licensee sells 200,000 units at $15 and pays the licensor a 4% royalty. How much royalty does the licensor earn?',
    replies: ['$120,000', '$3,000,000', '$12,000', '$600,000'],
    right: 0,
    why: 'Sales = 200,000 × $15 = $3,000,000. A 4% royalty is $120,000. The royalty is a percent of the licensee’s sales, not of the unit count.',
  },
  {
    ask: 'A firm needs permits and distribution in a market that requires a local partner, and it wants to share the risk. Which mode fits?',
    replies: ['Exporting through a trader', 'A joint venture', 'A wholly owned greenfield', 'Licensing only'],
    right: 1,
    why: 'A joint venture shares ownership, cost and risk, and a local partner brings permits and contacts. The price is shared control and a need for clear exit terms.',
  },
  {
    ask: 'A firm sells a game console for much less in Country X than in Country Y. A trader starts buying in X and reselling in Y. What is this called?',
    replies: ['The gray market', 'Dumping by the firm', 'A joint venture', 'Back-translation'],
    right: 0,
    why: 'Goods bought cheap in one country and resold in another outside the maker’s channels are on the gray market. Wide price gaps between countries invite it.',
  },
  {
    ask: 'A country’s law requires nutrition labels in its own language. What kind of adaptation is that?',
    replies: ['Optional, to test later', 'Want-to-adapt, because of taste', 'Must-adapt, because of a rule', 'None, since the label is the same'],
    right: 2,
    why: 'When a rule forces a change, it is a must-adapt. Customer wants and cost gains are choices you can test.',
  },
  {
    ask: 'Entering a market costs $300,000 one time. Each unit earns $12 profit. How many units are needed to break even on the entry cost?',
    replies: ['3,600', '36,000', '2,500', '25,000'],
    right: 3,
    why: '$300,000 ÷ $12 = 25,000 units. Break-even is fixed cost divided by profit per unit. Sales beyond that point add profit.',
  },
  {
    ask: 'Which choice is the strongest sign of a sound market-entry plan?',
    replies: ['It picks the largest market by population', 'It states its assumptions, names its risks, and sets a point at which to stop', 'It copies the home price in every country', 'It promises results in every case'],
    right: 1,
    why: 'Sound plans show where numbers came from, name what could go wrong, and give a stop rule. Size alone, copied prices and promises are the common mistakes.',
  },
  // ── units 2–4
  {
    ask: 'Four countries take 2, 5, 8 and 20 days to clear customs. Fewer days is better. With min-max scaling to 1–10, flipped, what does the 2-day country score?',
    replies: ['1', '2', '5.5', '10'],
    right: 3,
    why: 'Flipped: 1 + 9 × (highest − value) ÷ (highest − lowest) = 1 + 9 × (20 − 2) ÷ 18 = 10. The best value gets the top score once a lower-is-better factor is flipped.',
  },
  {
    ask: 'Under CIF, Incoterms 2020, the seller pays the freight and insurance to the destination port. Where does the risk of loss pass to the buyer?',
    replies: ['When the goods are on board the ship at the port of shipment', 'When the goods reach the destination port', 'When the buyer pays the invoice', 'When the goods reach the buyer’s warehouse'],
    right: 0,
    why: 'Under CIF, cost and risk split: the seller pays to the destination port, but the risk passes once the goods are on board at the port of shipment. That is why insurance is included.',
  },
  {
    ask: 'A retailer buys a product for $60 and sells it for $80. What are its markup and its margin?',
    replies: ['Markup 25%, margin 33%', 'Markup 20%, margin 25%', 'Markup 33%, margin 25%', 'Both 33%'],
    right: 2,
    why: 'Profit is $20. Markup is profit ÷ cost = 20 ÷ 60 ≈ 33%. Margin is profit ÷ price = 20 ÷ 80 = 25%. Always ask which one a partner means.',
  },
  {
    ask: 'A product lands at $10. The distributor marks up 25%, the retailer 60%, and VAT is 20%. What is the shelf price, in dollars?',
    replies: ['$21.00', '$24.00', '$20.00', '$22.50'],
    right: 1,
    why: '$10 × 1.25 = $12.50; × 1.60 = $20.00; × 1.20 = $24.00. Each step multiplies the one before, which is why prices escalate abroad.',
  },
  {
    ask: 'A U.S. firm ships goods abroad under three Schedule B codes worth $1,200, $2,000 and $4,000, none needing a license. Must it file Electronic Export Information?',
    replies: ['No, since no license is needed', 'Only if the whole shipment tops $10,000', 'Only for shipments by air', 'Yes, because one code’s value is over $2,500'],
    right: 3,
    why: 'EEI is filed through AESDirect when any one Schedule B code is worth over $2,500, or when the export needs a license. The $4,000 line meets the test.',
  },
  {
    ask: 'Which of these is a classic red flag on an export order?',
    replies: ['The buyer will not say where the goods will be used and wants them routed through a third country', 'The buyer asks for a product brochure', 'The buyer wants installation and training', 'The buyer asks for your standard payment terms'],
    right: 0,
    why: 'A vague end use and odd routing are warning signs that goods may reach a banned user. Stop, screen again and escalate before anything ships.',
  },
  {
    ask: 'A first order comes from an unknown buyer in a country with weak courts, and the buyer will not pay in advance. Which payment method best protects the seller?',
    replies: ['Open account, 90 days', 'Consignment', 'A letter of credit from a sound bank', 'Shipping now and invoicing later'],
    right: 2,
    why: 'A letter of credit puts a bank’s promise to pay behind the deal once the right documents are shown, moving the risk from an unknown buyer to a known bank.',
  },
  {
    ask: 'A country imported $100 million of your product in 2022 and $121 million in 2024. What is the compound annual growth rate?',
    replies: ['21%', '10%', '10.5%', '5%'],
    right: 1,
    why: '121 ÷ 100 = 1.21, and the square root of 1.21 is 1.10, so the CAGR is 10% a year. Dividing 21% by two gives 10.5%, which ignores compounding.',
  },
  {
    ask: 'A U.S. firm’s local agent abroad offers to pay a government official to speed up a contract award, and to bill it as a consulting fee. What is true?',
    replies: ['It is legal because the agent pays, not the firm', 'It is legal if the amount is small', 'It is fine if it is common in that country', 'It can break the FCPA; refuse, record it and tell the legal team'],
    right: 3,
    why: 'The FCPA forbids paying foreign officials to win or keep business, including through an agent, and hiding it as a fee is a books-and-records problem too. Refuse and escalate.',
  },
  {
    ask: 'In your project, your top country loses first place when you use a low but possible guess for the share who can afford the product. What should your brief do?',
    replies: ['Say the answer depends on that guess and propose a test of it, such as a pilot', 'Leave the low guess out so the answer looks firm', 'Change the weights until the first country wins again', 'Drop the project'],
    right: 0,
    why: 'An honest brief names the assumption the answer rests on and how to check it. Hiding the result or tuning weights to get a favorite answer misleads the reader.',
  },
];
