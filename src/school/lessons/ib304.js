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
      { say: 'The most common first mistake is picking a country because it is big, or because someone liked the trip. We will use a method instead.' },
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
      { say: 'Population is not a market. A market is people who want your product, can pay for it, and can be reached. Each condition cuts the number down.' },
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
          after: 'A rough number like this is good to within a factor of two. Its job is to rank countries, not to appear in an audit.',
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
              see: 'Trucking adds $300. Landed cost: 8,000 + 1,200 + 920 + 300 = $10,420, or $260.50 a carton. Your $200 mug is now 30% dearer, before the importer earns a cent.',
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
      { say: 'Must-adapt is the easy case. The U.S. uses 120 volts, most of Europe 230, so appliances must suit the supply. Halal rules shape food in many countries.' },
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
          after: 'A product that costs $30 at home sits at $46.80 there. You can cut costs, change channels, or accept a smaller premium market.',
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
          replies: ['Enter Brindle at once, at any price', 'Check results against the stage-gate goals, then decide on more', 'Stop, since a pilot proves nothing', 'Build a factory in Aster without more data'],
          right: 1,
          why: 'A stage-gate means money is released when set goals are met. Good pilot results justify a closer look at the next step, not an automatic leap.',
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
          solution: 'I recommend that Larkspur enter Aster first. Aster is close to us in culture, language and law, has no duty under its free-trade deal, and has high incomes and a strong outdoor culture. Brindle is bigger, but a 20 percent duty and cheap local rivals would squeeze us, and Corvin’s rules and distance make it a poor first step. We should enter through a local distributor on a two-year contract with sales targets. We will switch to metric sizes and add the labels Aster’s law requires. The entry costs $450,000, so we break even after 75,000 bottles. The main risk is a weak distributor, so we keep the right to replace it.',
          review: 'Look for a clear recommendation first, reasons tied to the case facts (duty, income, distance), a mode that fits a firm with little cash, required changes before optional ones, a correct break-even, and a named risk.',
          after: 'That is the shape of a real recommendation. Short, ordered, and honest about the risk.',
        },
      },
      { say: 'Last idea: stage the entry. Pilot first, then set what you would need to see to go further, and what would make you stop.' },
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
      { term: 'exclusive distributor', means: 'a distributor given the sole right to sell your product in a market' },
      { term: 'stage-gate', means: 'a checkpoint where a project must meet set goals before getting more money' },
    ],
    homework: {
      deed: 'Write a one-page plan for taking a product abroad',
      how: 'Pick a real small product or a business idea and one country. Write one page that answers the five questions: where, how, what changes, how much, what if. Include a break-even number and name your three weakest assumptions.',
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
];
