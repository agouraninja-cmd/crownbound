// SUST 302 — Local Food Systems & Certification. Professor Kekoa Alapai, the Hayloft in the
// Great Barn (Greenmantle). Short supply chains (markets, CSAs, co-ops); food hubs,
// institutions and farm to school; certifications and labels; food access, waste and
// community food security. U.S. practice (USDA, EPA). Stations: 0 the demonstration table,
// 1 the farm map (here a county map of farms, a hub and schools), 2 the watershed model
// (not used); Leilani the extension educator. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sust302-1',
    title: 'Short supply chains: markets, CSAs and co-ops',
    minutes: 13,
    goals: [
      'Compare a short supply chain with a long one',
      'Explain how a CSA shares risk between farmer and members',
      'Tell a consumer co-op from a producer co-op',
    ],
    steps: [
      {
        say: 'Welcome back to the Hayloft. Today we follow food from a field to a plate and ask one question: how many hands touch it on the way?',
        board: {
          title: 'SUST 302 · Lesson 1: Short supply chains',
          lines: [
            'Long chain and short chain',
            'Markets, stands and the CSA',
            'Co-ops: who owns them',
            'What “local” means',
          ],
        },
      },
      { say: 'A supply chain is the path food takes from farm to eater. Most food travels a long one, and each step in it takes a share of the price.' },
      {
        say: 'Here is the usual long chain, next to a short one.',
        board: {
          title: 'Long chain and short chain',
          lines: [
            'Long: farm → packer or processor → distributor → store → you',
            'Short: farm → you (a market, stand, box or website)',
            'Farmers get roughly 15 cents of the food dollar overall',
            'Direct sales keep more of the price with the farm',
          ],
        },
      },
      { say: 'That 15 cents is a USDA national figure, and it changes by year. It covers all food, even heavily processed, so a single carrot is different.' },
      { say: 'But the lesson holds. Fewer steps means the farmer can keep more of the price. The catch is that the farmer now does the selling too.' },
      {
        check: {
          ask: 'A farmer starts selling lettuce straight to customers at a weekend market instead of to a distributor. What changes most?',
          replies: ['The farmer gets a bigger share of each sale but takes on the selling work', 'The farmer no longer needs to grow anything differently', 'The price always drops'],
          right: 0,
          why: 'Skipping middlemen leaves more of the price with the farm, but the farmer now pays for the time, stall and marketing the distributor used to handle.',
        },
      },
      {
        say: 'The most familiar short chain is the farmers market. The farmer sets the price, meets the buyer, and learns what people want.',
        board: {
          title: 'Direct-to-customer routes',
          lines: [
            'Farmers market: a day, a stall, a fee',
            'Farm stand: sales at the farm itself',
            'CSA: members pay ahead for a share of the harvest',
            'Online or delivery: a box ordered from the farm',
          ],
        },
      },
      {
        say: 'The CSA is the cleverest of these. CSA stands for community supported agriculture. Members pay for a share of the season before it starts.',
        board: {
          title: 'How a CSA works',
          lines: [
            'Spring: members pay a set price for a season’s share',
            'Summer: each week the farm packs a box',
            'The farmer gets cash early, when seed and labor cost most',
            'Members share the harvest’s good luck and bad',
          ],
        },
      },
      {
        lab: {
          title: 'Opening a CSA box',
          at: 0,
          intro: 'Come to the demonstration table. Leilani has a CSA box from week three. Let us unpack it and see who carries what.',
          steps: [
            {
              do: 'Open the box and lay it out',
              see: 'Two heads of lettuce, a bunch of radishes, a bag of snap peas, spinach and a bunch of green onions. Everything is spring food, and the box has a printed note naming the farm.',
            },
            {
              do: 'Read the farmer’s note',
              ask: 'The note says hail killed half the strawberries, so none are in the box this week. What does that show about a CSA?',
              replies: ['The member gets a refund', 'Members share the risk of a poor crop', 'The farmer buys strawberries elsewhere'],
              right: 1,
              why: 'In a CSA the member bought a share of whatever the farm grows. A bad crop is shared, and a good one often means extra in the box.',
            },
            {
              do: 'Check the season’s price',
              ask: 'A share costs $520 for 26 weekly boxes. What does the farmer gain by being paid in spring?',
              replies: ['Cash for seed and labor before the harvest', 'A way to avoid growing vegetables', 'A higher price per radish'],
              right: 0,
              why: 'Spring is when seed, plants and labor cost money and nothing has been sold yet. Pre-payment fills that gap and cuts the farmer’s need to borrow.',
            },
            {
              do: 'Look for what is missing',
              see: 'There is no tomato and no corn, because those are not ripe yet. The box follows the seasons, so members learn to cook what is ready, not what they planned.',
            },
          ],
          record: 'In your own words: who takes on more risk in a CSA, the farmer or the member, and why?',
          after: 'Both share it. That is the heart of a CSA: the farmer and the eater share the weather together.',
        },
      },
      {
        say: 'Now some arithmetic. A farmer should know what a share works out to each week, and whether a market stall really pays better.',
        board: {
          title: 'Two quick calculations',
          lines: [
            'Weekly price = season price ÷ number of weeks',
            '$520 ÷ 26 = $20 a week',
            'Market net = sales − stall fee − other costs',
            'Compare it with the same crop sold wholesale',
          ],
        },
      },
      {
        solve: {
          title: 'Market or wholesale?',
          prompt: 'A farmer sells 200 lb of tomatoes at a market for $3.50 per lb and pays a $30 stall fee. The wholesale buyer would pay $1.75 per lb, no fee. How many more dollars does the market bring in after the fee?',
          answer: 320,
          unit: 'dollars',
          hints: [
            'Market: 200 × $3.50, then subtract the $30 fee.',
            'Market net is $670. Wholesale is 200 × $1.75 = $350. Subtract.',
          ],
          solution: 'Market: 200 × 3.50 = $700; minus the $30 fee = $670. Wholesale: 200 × 1.75 = $350. Difference: 670 − 350 = $320 more at the market.',
          after: 'Do not forget what this leaves out: the hours spent at the stall. A real farmer subtracts the time too.',
        },
      },
      {
        say: 'A third kind of short chain is the co-op. A cooperative is a business owned by the people who use it, usually run one member, one vote.',
        board: {
          title: 'Two kinds of co-op',
          lines: [
            'Consumer co-op: shoppers own the store',
            'Producer co-op: farmers own it to market or process',
            'Both: members own it; usually one member, one vote',
            'Profits go back to members, often by how much they used it',
          ],
        },
      },
      { say: 'Many dairy farmers belong to a producer co-op that collects and sells their milk. A food store owned by its shoppers is a consumer co-op.' },
      {
        check: {
          ask: 'A group of fruit growers pools its crop to sell under one name, and each grower gets one vote. What is this?',
          replies: ['A consumer co-op', 'A farmers market', 'A producer co-op'],
          right: 2,
          why: 'The owners are the producers, and they pool to sell. A consumer co-op is owned by shoppers; a market is just a place where sellers set up.',
        },
      },
      { say: 'Why join a co-op at all? Alone, a small farm or a small shopper has little power. Together, members can buy, sell and bargain at scale.' },
      { say: 'One last point. Is “local” a legal word? Not on most labels. Federal law sets one meaning for some USDA programs: under 400 miles, or the same state.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why a farmer might choose a CSA over a farmers market, and one drawback.',
          look: ['paid', 'ahead', 'risk', 'share'],
          model: 'A CSA pays the farmer before the season, shares the risk of a bad crop with members, and gives steady customers. The drawback is that the farmer must plan a box every week and cannot count on every crop doing well.',
        },
      },
    ],
    recap: [
      'A short supply chain has fewer steps, so more of the price can stay with the farm, but the farmer takes on the selling.',
      'In a CSA members pay ahead for a share of the season, and farmer and members share the weather’s risk.',
      'A co-op is owned by its members, usually one member one vote: shoppers in a consumer co-op, farmers in a producer co-op.',
      '“Local” has no single legal meaning on most labels; always ask where and how far.',
    ],
    words: [
      { term: 'supply chain', means: 'the path food takes from farm to eater' },
      { term: 'farmers market', means: 'a market where farmers sell directly to shoppers' },
      { term: 'CSA', means: 'community supported agriculture: members pay ahead for a share of a farm’s harvest' },
      { term: 'cooperative', means: 'a business owned by the people who use it, usually one member one vote' },
      { term: 'direct sales', means: 'selling straight to the customer without a middleman' },
      { term: 'local food', means: 'food from nearby, with no single legal distance in general use' },
    ],
    homework: {
      deed: 'Find three short-chain food sellers within 30 miles of you',
      how: 'Search “farmers market,” “CSA” and “food co-op” near your zip code. Write the name of one of each, how a customer buys, and one thing you would want to ask the seller.',
      link: 'https://www.localharvest.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sust302-2',
    title: 'Food hubs, institutions and farm to school',
    minutes: 13,
    goals: [
      'Explain what a food hub does that a single small farm cannot',
      'Name what a school or hospital needs from a food supplier',
      'Describe the main parts of farm to school',
    ],
    steps: [
      {
        say: 'Markets and CSAs serve households. But the big buyers in a town are schools, hospitals and colleges. Today is about reaching them.',
        board: {
          title: 'SUST 302 · Lesson 2: Hubs and institutions',
          lines: [
            'Why a small farm cannot do it alone',
            'The food hub',
            'What institutions need',
            'Farm to school',
          ],
        },
      },
      { say: 'Picture a school district that wants local carrots. It serves thousands of lunches a day. It cannot buy from fifteen farms on fifteen invoices.' },
      {
        say: 'That is the gap a food hub fills. A hub gathers food from many farms and sells it in volume to buyers who want one order.',
        board: {
          title: 'The food hub',
          lines: [
            'Aggregates: collects from many local farms',
            'Distributes: trucks, cold storage, delivery',
            'Markets: finds and serves buyers',
            'Gives farmers a way in; gives buyers one invoice',
          ],
        },
      },
      { say: 'Hubs come in many shapes: nonprofits, farmer-owned co-ops, private companies. What they share is the job, not the ownership.' },
      { say: 'A common description, from USDA research, calls a hub a business that manages aggregation, distribution and marketing of source-identified local food.' },
      { say: '“Source-identified” matters. The buyer can say which farm grew it, and the farmer gets credit for the name.' },
      {
        check: {
          ask: 'Which job does a food hub do for a small farm that the farm usually cannot do alone?',
          replies: ['Choose what to grow', 'Combine its crop with others’ and sell to big buyers', 'Set the weather', 'Grow the food'],
          right: 1,
          why: 'A hub aggregates many small harvests into volumes that institutions need, and handles delivery and invoices so the farmer can keep farming.',
        },
      },
      {
        say: 'Institutions have their own rules. If you want to sell to a hospital kitchen, here is what they usually ask for.',
        board: {
          title: 'What institutions need',
          lines: [
            'Food safety: audits or certification (such as GAP)',
            'Liability insurance',
            'Steady volume, on schedule',
            'Uniform sizing, packing and invoices',
            'A price that fits a tight budget',
          ],
        },
      },
      { say: 'GAP stands for Good Agricultural Practices, an audit of how a farm handles food safety. Some farms get it as a group, which lowers the cost.' },
      {
        lab: {
          title: 'The county map: farms, hub and school',
          at: 1,
          intro: 'Come to the farm map. Today Leilani has pinned six farms, a food hub and a school district on it. Let us plan a delivery.',
          steps: [
            {
              do: 'Read the pins',
              see: 'Six farms lie within 40 miles of the hub, which sits among them. One grows carrots, one apples, two lettuce and greens, one potatoes, one eggs. The school district is ten miles beyond the hub.',
            },
            {
              do: 'Ask what the school wants',
              ask: 'The school wants carrots, apples and potatoes weekly, on one invoice. Who should supply the order?',
              replies: ['Each farm sends its own truck and invoice', 'The hub, collecting from three farms', 'The school drives to each farm'],
              right: 1,
              why: 'The hub can pick up from the three farms, combine one order and bill once. That makes buying local practical for the school.',
            },
            {
              do: 'Check the school’s food safety rules',
              ask: 'The school requires a GAP audit. Two small farms do not have it. What is a good first step?',
              replies: ['Skip the audit rule', 'Pursue group certification through the hub or extension', 'Give up on those farms'],
              right: 1,
              why: 'Extension offices and hubs often help farms prepare for audits, sometimes as a group. A rule is a goal to meet, not a wall.',
            },
            {
              do: 'Count the miles',
              see: 'The longest trip is 40 miles from farm to hub and ten more to school. A truck can do all three pickups in a morning, so the food reaches the cafeteria within a day or two of harvest.',
            },
          ],
          record: 'In your own words: what does the hub do here that none of the six farms could easily do alone?',
          after: 'That is a food hub on a map. Behind each pin is a person who worked out how to fit one more link into the chain.',
        },
      },
      {
        say: 'Now the school side. Farm to school is a national movement with three parts, all supported by USDA grants.',
        board: {
          title: 'Farm to school: three parts',
          lines: [
            'Local food in the cafeteria',
            'School gardens',
            'Education: farm visits, cooking, nutrition lessons',
            'Schools may use a geographic preference when buying',
          ],
        },
      },
      { say: 'Geographic preference lets a school give extra weight to local sellers when buying unprocessed food. Without it, the cheapest bid usually wins.' },
      { say: 'Now money, because a hub has to pay its own way. It buys from farms, adds its costs, and sells for a bit more. The leftover is its margin.' },
      {
        solve: {
          title: 'A hub’s margin',
          prompt: 'A hub pays farms $1.40 per lb for potatoes and sells to a school for $1.80 per lb. Its own costs (trucks, storage, staff) are $0.30 per lb. How much does the hub keep over 5,000 lb?',
          answer: 500,
          unit: 'dollars',
          hints: [
            'Per pound: $1.80 − $1.40 − $0.30.',
            'That leaves $0.10 per lb. Multiply by 5,000.',
          ],
          solution: 'Per pound: 1.80 − 1.40 − 0.30 = $0.10. Over 5,000 lb: 0.10 × 5,000 = $500.',
          after: 'Ten cents a pound is thin. That is why many hubs lean on grants or volume to survive.',
        },
      },
      {
        check: {
          ask: 'A hub’s margin is only $0.10 a pound. What is the best conclusion?',
          replies: ['Hubs are a scam', 'Thin margins mean volume and steady buyers matter a great deal', 'Farmers should be paid nothing'],
          right: 1,
          why: 'Small margins need large volumes and reliable orders. Many hubs also use grants. Neither farmers nor buyers should be squeezed to the point of quitting.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Imagine you run a hub. Write one buyer you would call first and one farm problem you would need to solve first.',
          example: 'First buyer: the county hospital. First problem: the farms have no shared cold storage, so produce wilts before delivery.',
        },
      },
      { say: 'Next time: you have seen the word organic on a label. What does it, and a dozen cousins, actually promise? We sort fact from marketing.' },
    ],
    recap: [
      'A food hub aggregates, distributes and markets food from many local farms, so big buyers can get one order.',
      'Institutions ask for food safety audits (such as GAP), insurance, steady volume and uniform packing.',
      'Farm to school has three parts: local food in meals, school gardens, and education.',
      'Hubs run on thin margins, so volume and steady buyers decide whether they survive.',
    ],
    words: [
      { term: 'food hub', means: 'a business that gathers, stores, markets and delivers food from many local farms' },
      { term: 'aggregation', means: 'combining small amounts from many farms into larger orders' },
      { term: 'institution', means: 'a large buyer such as a school, hospital or college' },
      { term: 'GAP', means: 'Good Agricultural Practices: an audit of a farm’s food safety practices' },
      { term: 'farm to school', means: 'programs that put local food, gardens and food lessons into schools' },
      { term: 'geographic preference', means: 'a rule that lets a school give weight to local sellers when buying' },
    ],
    homework: {
      deed: 'Look up your local school district’s farm to school activity',
      how: 'Search “[your school district] farm to school” or the USDA Farm to School Census map for your state. Note whether the district buys local food, runs a garden, or has nothing listed. If nothing, write one question you would ask the food service director.',
      link: 'https://www.fns.usda.gov/farm-to-school',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sust302-3',
    title: 'Certifications and labels explained',
    minutes: 13,
    goals: [
      'Tell a certified claim from a plain marketing word',
      'Say what a few common labels do and do not promise',
      'Write an honest sign for a farm that is not certified',
    ],
    steps: [
      {
        say: 'Walk down a grocery aisle and count the claims: natural, local, free-range, non-GMO. Some mean a lot. Some mean almost nothing.',
        board: {
          title: 'SUST 302 · Lesson 3: Labels and certifications',
          lines: [
            'Certified or just a claim?',
            'What common labels promise',
            'What they leave out',
            'Being honest when you are not certified',
          ],
        },
      },
      { say: 'The key question is who checks. A certification means someone independent audited the farm against written rules. A claim is only the seller’s word.' },
      {
        say: 'Three kinds of label to sort in your head.',
        board: {
          title: 'Who stands behind the label?',
          lines: [
            'Government standard: the law defines it, someone inspects',
            'Third-party certification: a private group audits to its rules',
            'Plain claim: the seller says so, little checking',
            'Ask: who defines it, and who checks?',
          ],
        },
      },
      { say: 'Why do labels exist? Buyers cannot see how food was grown. A label is a promise, and a certification is a way to back it up.' },
      { say: 'USDA Organic is the clearest government standard. A farm follows national rules and is inspected every year by an accredited certifier.' },
      { say: 'There is an exemption. A farm with $5,000 or less in yearly organic sales need not be certified. It must follow the rules but cannot use the seal.' },
      { say: 'Above that amount, a farm cannot call its products organic without certification. Doing the same practices is not the same as being certified.' },
      {
        check: {
          ask: 'A farm grosses $40,000 a year and farms without synthetic pesticides, but is not certified. May it label its vegetables “organic”?',
          replies: ['Yes, since the practices match', 'No, it is above the exemption and needs certification', 'Yes, if the sign is handwritten'],
          right: 1,
          why: 'Above $5,000 in organic sales a farm needs certification to use the word. Matching the practices does not matter without the paperwork and inspection.',
        },
      },
      {
        say: 'Other labels come from private groups. Some are strong; they have written rules and audits. Here are a few you will meet.',
        board: {
          title: 'A few common labels',
          lines: [
            'Fair Trade Certified: third-party, for farmer and worker pay',
            'Certified Humane: third-party animal-care standards',
            'Non-GMO Project Verified: a nonprofit verifies, not USDA',
            'Certified Naturally Grown: peer review, built for direct sellers',
          ],
        },
      },
      { say: 'None of this makes uncertified food bad. Many careful farms are not certified. The labels just help a stranger know what is being promised.' },
      { say: 'Certified Naturally Grown was made for small direct sellers. Growers inspect each other, so it costs far less than organic certification.' },
      {
        say: 'Now the tricky ones. Some words sound better than they are.',
        board: {
          title: 'Words that promise less than they sound',
          lines: [
            '“Natural” on meat: no artificial ingredients, minimal processing',
            '   It says nothing about how the animal was raised',
            '“Cage-free” eggs: hens not in cages, may still be indoors',
            '“Hormone-free” chicken: hormones are banned in poultry anyway',
          ],
        },
      },
      {
        lab: {
          title: 'Five labels at the demonstration table',
          at: 0,
          intro: 'Come to the table. Leilani has set out five products with five labels. Sort what each one promises and what it leaves out.',
          steps: [
            {
              do: 'Pick up the chicken labeled “natural”',
              ask: 'What does “natural” on a chicken tell you about how the bird was raised?',
              replies: ['It was raised outdoors', 'Nothing about how it was raised', 'It was fed no antibiotics'],
              right: 1,
              why: 'For meat and poultry, “natural” speaks to ingredients and processing: nothing artificial and minimal processing. It says nothing about outdoors or drugs.',
            },
            {
              do: 'Pick up the eggs labeled “cage-free”',
              ask: 'What can you be sure of with cage-free eggs?',
              replies: ['The hens were never in a barn', 'The hens were not kept in cages', 'The hens ranged on pasture'],
              right: 1,
              why: 'Cage-free means not in cages. The birds may be inside a crowded barn. Pasture-raised is a different claim, with its own rules or certifier.',
            },
            {
              do: 'Pick up the jar with the green USDA Organic seal',
              see: 'The seal means a certifier inspected the producer and the product follows the federal organic rules. The label also names the certifier.',
            },
            {
              do: 'Pick up the bag stamped Fair Trade Certified',
              ask: 'What is this label mainly about?',
              replies: ['Local miles', 'Fair pay and conditions for farmers and workers', 'Pesticide use'],
              right: 1,
              why: 'Fair Trade certification focuses on fair prices, safe conditions and worker protections, mostly in imported goods like coffee and cocoa.',
            },
            {
              do: 'Pick up the milk labeled “from local farms”',
              ask: 'What should you do about a “local” claim with no certifier named?',
              replies: ['Trust it fully', 'Ask which farms and how far, since the word has no set meaning', 'Ignore it, since local is always false'],
              right: 1,
              why: '“Local” has no single legal definition on most labels. A good seller can name the farms. That is a fair question to ask.',
            },
          ],
          record: 'In your own words: which of these five labels would make you pay more, and why?',
          after: 'Sorting by who stands behind a label is the habit. It turns a wall of words into a short list of questions.',
        },
      },
      {
        say: 'Back to you as a farmer. Say you grow vegetables carefully, but you are not certified. How do you sell honestly, without a fancy label?',
        board: {
          title: 'An honest sign',
          lines: [
            'Say what you actually do, in plain words',
            'Say what you are not (not certified), if it matters',
            'Invite questions or a farm visit',
            'Never use a regulated word you have not earned',
          ],
        },
      },
      {
        code: {
          title: 'Write an honest farm-stand sign',
          kind: 'write',
          prompt: 'You grow vegetables, gross $30,000 a year, use no synthetic pesticides, and are not certified organic. Write a short sign for your stand. Do not use the word organic.',
          starter: '',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'Avoids the word “organic”', lacks: '\\borganic\\b', flags: 'i' },
            { name: 'Says what you actually do (no, never, without)', uses: '\\b(no|never|without|don.t|do not)\\b', flags: 'i' },
            { name: 'Says you are not certified', uses: '(\\b(not|isn.t|aren.t|never)\\s+(\\w+\\s+)?certified|uncertified|\\b(no|without)\\s+(\\w+\\s+)?certification|(\\bnot|n.t)\\s+(have|hold)\\s+(\\w+\\s+)?certification)', flags: 'i' },
            { name: 'Invites questions (ask, visit, talk, come)', uses: '\\b(ask|visit|talk|come|see)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with what you do in the field: “We grow without synthetic pesticides.”',
            'Then be plain that you are not certified, and end by inviting a question or a farm visit.',
          ],
          solution: 'We grow our vegetables without synthetic pesticides. We are not certified, so we will not use any official label. Ask us about how we grow, or come out and visit the farm on Saturday mornings.',
          review: 'The professor looks for a plain description of practices, a candid statement that the farm is not certified, and an invitation to ask questions, without using a regulated word.',
          after: 'That sign is honest and still sells. Trust at a stand often comes from a face and a plain answer.',
        },
      },
      {
        check: {
          ask: 'A product is labeled “hormone-free” chicken. What is the most accurate thing to say?',
          replies: ['Rare and special', 'Not meaningful, since federal rules do not allow hormones in poultry anyway', 'Illegal'],
          right: 1,
          why: 'Hormones are not permitted in raising poultry in the U.S., so every chicken is hormone-free. The claim tells you nothing that sets one brand apart.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three labels you have seen this week and, for each, who defines it and who checks it, as best you can tell.',
          example: 'USDA Organic: the federal government defines it; accredited certifiers inspect.',
        },
      },
    ],
    recap: [
      'Ask of any label: who defines it, and who checks? Government standard, third-party certification, or plain claim.',
      'USDA Organic is government-defined and inspected; a farm above $5,000 in organic sales needs certification to use the word.',
      'Natural, cage-free and hormone-free (on poultry) promise less than they sound like.',
      'A farm that is not certified can sell honestly by describing what it does and saying so plainly.',
    ],
    words: [
      { term: 'certification', means: 'an independent check that a farm follows written rules' },
      { term: 'certifier', means: 'an accredited group that inspects farms and approves organic status' },
      { term: 'third-party', means: 'an outside group that is neither the buyer nor the seller' },
      { term: 'USDA Organic', means: 'the federal organic standard, shown by the green USDA seal' },
      { term: 'cage-free', means: 'a claim that hens are not kept in cages; they may be indoors' },
      { term: 'claim', means: 'a statement on a label that may or may not be checked' },
    ],
    homework: {
      deed: 'Audit five food labels in your kitchen',
      how: 'Pick five foods that make a claim (natural, organic, local, free-range, non-GMO…). For each, write the claim, who defines it, and whether anyone checks it. Look up one claim you cannot explain.',
      link: 'https://www.ams.usda.gov/rules-regulations/organic',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sust302-4',
    title: 'Food access, waste and community food security',
    minutes: 14,
    goals: [
      'Explain food insecurity and what community food security aims for',
      'Name ways a community can improve access to good food',
      'Rank ways to cut food waste, and work out meals recovered',
    ],
    steps: [
      {
        say: 'We have talked about growing and selling food. The last piece is the people who cannot reach it, and the food that never gets eaten.',
        board: {
          title: 'SUST 302 · Lesson 4: Access, waste and security',
          lines: [
            'Food security and insecurity',
            'Why access fails',
            'What communities do about it',
            'Wasted food and how to rank the fixes',
          ],
        },
      },
      { say: 'Start with a word. Food security means all people, at all times, have enough food for an active, healthy life. Insecurity is when they do not.' },
      { say: 'Recent USDA surveys put food insecurity at around 13 percent of U.S. households, about one in eight.' },
      { say: 'Not all of it is going hungry. Many of those households eat cheaper, plainer food, or worry the food will run out before the money comes.' },
      {
        say: 'Why do people lack food in a country that grows so much? Usually one of four gaps.',
        board: {
          title: 'Four gaps in access',
          lines: [
            'Money: food costs more than the budget allows',
            'Distance: no full-service grocery store nearby',
            'Transport: no car, or no bus that goes there',
            'Time and knowledge: work hours, cooking skills',
          ],
        },
      },
      { say: 'A place with little access to a full-service grocery is called a food desert. USDA maps them using income and distance.' },
      { say: 'Food security is not just calories. It also means food that is nutritious and culturally right for the people eating it.' },
      { say: 'Community food security applies that to a whole place: everyone there can get healthy food, ideally from a local food system the town helps shape.' },
      {
        check: {
          ask: 'A neighborhood has plenty of corner stores selling chips and soda, but the nearest supermarket is a long bus ride. Which gap is most clear?',
          replies: ['No one there likes vegetables', 'Distance and transport to fresh, healthy food', 'Farmers grow too much'],
          right: 1,
          why: 'Food is for sale, but the healthy food is far from where people live. That is an access problem, not a preference one.',
        },
      },
      {
        say: 'Communities respond in many ways. Here are tools linked back to the local food you learned about.',
        board: {
          title: 'Ways a community can respond',
          lines: [
            'SNAP and WIC: benefits at stores and farmers markets',
            'Match programs: extra produce money for SNAP shoppers',
            'Food banks and pantries; mobile markets',
            'Community gardens; farm to school; gleaning',
          ],
        },
      },
      { say: 'SNAP is the largest federal food assistance program. Many farmers markets take SNAP, and some programs match what a shopper spends on produce.' },
      { say: 'A food bank is a warehouse that supplies many pantries. A pantry is the local place where a family picks up groceries.' },
      { say: 'Gleaning means gathering good crops left in fields after harvest, or never picked, and giving them away. Volunteers do it with the farmer’s blessing.' },
      {
        say: 'Now waste. USDA estimates that 30 to 40 percent of the U.S. food supply goes uneaten. That is food, land, water and labor thrown away.',
      },
      {
        say: 'EPA ranks the fixes on its Wasted Food Scale, which in 2023 replaced its older food recovery hierarchy. Prevention is best; landfill is worst.',
        board: {
          title: 'EPA’s Wasted Food Scale, best first',
          lines: [
            '1. Prevent: make and buy less surplus',
            '2. Donate to feed people, or upcycle into new food',
            '3. Feed animals',
            '4. Compost, or a digester that makes biogas',
            'Last: landfill or burning',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting the waste',
          at: 0,
          intro: 'Come to the demonstration table. Leilani has four food waste situations. Place each one on the scale.',
          steps: [
            {
              do: 'Take the first card: a bakery bakes far too many loaves',
              ask: 'Where on the hierarchy is the best fix?',
              replies: ['Bake fewer to begin with', 'Send them to the landfill', 'Compost the extras'],
              right: 0,
              why: 'Prevention is the top step. Food never made as surplus is the cheapest to deal with.',
            },
            {
              do: 'Take the second card: day-old loaves, still wholesome',
              ask: 'What is the best use of loaves that are still good?',
              replies: ['Compost them', 'Donate them to a food pantry', 'Feed them to pigs'],
              right: 1,
              why: 'Food that is still safe and good goes to people first. The Bill Emerson Good Samaritan Act protects donors who give in good faith.',
            },
            {
              do: 'Take the third card: bruised apples, unfit for sale',
              ask: 'What is a good step after people?',
              replies: ['Feed them to livestock', 'Landfill them', 'Leave them as is'],
              right: 0,
              why: 'Next on the scale is feeding animals. Only what cannot be used that way should drop to compost or a digester.',
            },
            {
              do: 'Take the fourth card: coffee grounds and peel scraps',
              ask: 'Where do scraps that no one can eat belong?',
              replies: ['Landfill', 'Compost', 'Pantry'],
              right: 1,
              why: 'Scraps people cannot eat can become soil in a compost pile instead of methane in a landfill. Compost or a digester is the best fate for true leftovers.',
            },
          ],
          record: 'In your own words: why is feeding people ranked above composting?',
          after: 'Notice the pattern. The best fix is not to waste, and the worst is a landfill.',
        },
      },
      { say: 'One simple fix: date labels. “Best by” and “use by” are mostly about quality, not safety. Only infant formula has a federal rule on dates.' },
      {
        say: 'Last, numbers. Feeding America counts 1.2 pounds of food as one meal. That lets us turn rescued pounds into meals.',
        board: {
          title: 'Pounds to meals',
          lines: [
            'Food wasted = total × waste share',
            'Food recovered = wasted × share donated',
            'Meals = pounds recovered ÷ 1.2',
            'Example: 600 lb × 0.4 = 240 lb → 200 meals',
          ],
        },
      },
      {
        solve: {
          title: 'Meals from a grocery store',
          prompt: 'A small grocery discards 12% of the 5,000 lb of food it handles each week. It starts donating half of that to a food bank. How many meals a week is that, at 1.2 lb per meal?',
          answer: 250,
          unit: 'meals',
          hints: [
            'Discarded: 5,000 × 0.12 = 600 lb a week.',
            'Half of that is 300 lb. Divide by 1.2.',
          ],
          solution: 'Discarded: 0.12 × 5,000 = 600 lb. Donated: half, so 300 lb. Meals: 300 ÷ 1.2 = 250.',
          after: '250 meals a week from one store, with no new food grown. Multiply by the stores in a county and it adds up.',
        },
      },
      {
        check: {
          ask: 'A town gives free produce boxes but only on Tuesday mornings at one site across town. What might limit its impact?',
          replies: ['Too many farmers', 'Time and transport gaps that keep people from picking them up', 'Boxes that weigh too little'],
          right: 1,
          why: 'Access has to fit people’s lives: where, when and how they travel. A great program that people cannot reach feeds fewer.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says hunger is just about not growing enough food. Explain why that is not the whole story.',
          look: ['access', 'money', 'distance', 'waste'],
          model: 'The U.S. grows plenty and wastes 30 to 40 percent of it. The gaps are access: money, distance, transport, and time. Fixing hunger means reaching people and cutting waste, not only growing more.',
        },
      },
    ],
    recap: [
      'Food security means all people can always get enough healthy food; insecurity affects about 13 percent of U.S. households.',
      'Access fails through money, distance, transport and time. Communities answer with SNAP matches, pantries, gardens, mobile markets and gleaning.',
      'EPA’s Wasted Food Scale ranks waste fixes: prevent, donate or upcycle, feed animals, compost or digest, landfill last.',
      'Pounds of food recovered divided by 1.2 gives meals; date labels are mostly about quality, not safety.',
    ],
    words: [
      { term: 'food security', means: 'all people have reliable access to enough healthy food' },
      { term: 'food insecurity', means: 'not having reliable access to enough food' },
      { term: 'food desert', means: 'an area with little access to a full-service grocery store' },
      { term: 'SNAP', means: 'the federal food assistance program for low-income households' },
      { term: 'food bank', means: 'a warehouse that collects food and supplies many pantries' },
      { term: 'gleaning', means: 'gathering leftover or unsold crops to give away' },
      { term: 'Wasted Food Scale', means: 'EPA’s ranking of the best ways to handle surplus food; it replaced the food recovery hierarchy in 2023' },
    ],
    homework: {
      deed: 'Map where your community can get food help and fresh food',
      how: 'Use Feeding America’s food bank finder or your state’s food bank site. Write down the nearest pantry, one farmers market that accepts SNAP, and one barrier (hours, distance, cost) that someone might meet.',
      link: 'https://www.feedingamerica.org/find-your-local-foodbank',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sust302-5',
    title: 'Which channel pays? Net per hour',
    minutes: 13,
    goals: [
      'Work out net income and net income per hour for a sales channel',
      'Compare two channels fairly, using the same crop',
      'Spot the costs a quick comparison leaves out',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned the routes food takes. Now we test them with the numbers a farm bookkeeper uses.',
        board: {
          title: 'SUST 302 · Lesson 5: Which channel pays?',
          lines: [
            'One crop, two channels',
            'Net income and net per hour',
            'The costs people forget',
            'Checking your own sums',
          ],
        },
      },
      { say: 'You already know direct sales keep more of each price. But more per pound is not the same as more for a day’s work. Hours are money too.' },
      {
        say: 'Here is the method. It works for any crop and any channel.',
        board: {
          title: 'The net-per-hour method',
          lines: [
            'Revenue = pounds sold × price per pound',
            'Net = revenue − fees − other costs of selling',
            'Hours = packing + driving + selling',
            'Net per hour = net ÷ hours',
          ],
        },
      },
      { say: 'Let us run it on one crop. A farm has 120 pounds of beets. It can sell them at a market or to a grocer who will take them all at the farm.' },
      {
        say: 'Here are both channels worked through, side by side.',
        board: {
          title: 'Worked case: 120 lb of beets',
          lines: [
            'Market: 120 × $3.00 = $360, minus $25 fee = $335 net',
            'Market hours: 6, so $335 ÷ 6 = about $55.83 an hour',
            'Grocer: 120 × $1.50 = $180, no fee, 1 hour',
            'Grocer: $180 ÷ 1 = $180 an hour',
          ],
        },
      },
      { say: 'Surprised? The market pays twice the price per pound, yet the grocer pays more for each hour of work. Both facts are true at once.' },
      {
        check: {
          ask: 'In the beet case, which channel gives more net income per hour of the farmer’s time?',
          replies: ['The market, because the price per pound is higher', 'The grocer, at $180 an hour against about $56', 'They are exactly equal'],
          right: 1,
          why: 'The grocer takes the whole crop in one hour. The market pays more per pound but eats six hours of packing, driving and standing at the stall.',
        },
      },
      { say: 'That does not make the grocer the winner. A farm with spare hours and a stall that sells out may do better at the market.' },
      { say: 'The sums do not pick a winner for you. They let you decide with open eyes, and they show what each channel asks of the farmer.' },
      {
        say: 'Three mistakes show up again and again. Learn to catch them in your own work.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Counting pounds picked, not pounds sold',
            'Leaving out hours: packing, driving, setup',
            'Leaving out costs: fuel, bags, signs, fees',
            'Comparing price per box with price per pound',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer says, “The market pays $2 a pound and wholesale only $1, so the market wins.” What should you ask first?',
          replies: ['Did all the crop sell, and how many hours did each channel take?', 'Is the market stall bigger than the wholesale dock?', 'Does the wholesale buyer pay in cash?'],
          right: 0,
          why: 'Price per pound is only one piece. Unsold produce earns nothing, and hours decide what a day of work pays.',
        },
      },
      {
        lab: {
          title: 'Reading a farm’s ledger',
          at: 0,
          intro: 'Come to the demonstration table. Leilani has a farm’s sales slip and time log from one market Saturday. Let us find the real net per hour.',
          steps: [
            {
              do: 'Open the sales slip',
              see: 'Salad greens: 80 lb picked, 70 lb sold at $4.00 a pound. The other 10 lb wilted and went to the compost. The stall fee was $20.',
            },
            {
              do: 'Open the time log',
              ask: 'The log says 1.5 hours packing, 1.5 hours driving and 2 hours at the stall. How many hours go in the net-per-hour sum?',
              replies: ['2 hours, only the stall time', '5 hours, all of it', '3 hours, packing and driving'],
              right: 1,
              why: 'All the time the farmer spent on this sale counts: packing, the drive and the stall. Leaving any out makes the market look better than it was.',
            },
            {
              do: 'Look for a missing cost',
              ask: 'Fuel for the 30-mile round trip is not on the sheet. What should the farmer do?',
              replies: ['Leave it out because it is small', 'Add an estimate of the fuel to the costs', 'Take it off the pounds sold'],
              right: 1,
              why: 'Fuel is a real cost of selling at this market. Even a rough estimate is better than pretending it is zero.',
            },
            {
              do: 'Read the corrected result',
              see: 'With fuel at $12 the net is 280 − 20 − 12 = $248 for 5 hours, about $49.60 an hour. Now the farmer can set that beside wholesale and decide.',
            },
          ],
          record: 'In your own words: which of the three mistakes did the farmer almost make, and what fixed it?',
          after: 'That is bookkeeping at its most useful. A few honest minutes with a ledger can change what a farm decides to do next season.',
        },
      },
      { say: 'Now you try one. Read the case slowly, and watch the pounds sold, not the pounds picked.' },
      { say: 'Write the four lines of the method down the page first: revenue, net, hours, net per hour. Then fill each in. It keeps you from skipping a step.' },
      {
        solve: {
          title: 'Tomatoes at the market',
          prompt: 'A farmer brings 80 lb of tomatoes to a market and sells 70 lb at $4.00 per lb. The stall fee is $20. Selling the tomatoes takes 5 hours in all. What is the net income per hour?',
          answer: 52,
          unit: 'dollars an hour',
          hints: [
            'Revenue uses pounds sold: 70 × $4.00. Then subtract the $20 fee.',
            'Net is $260. Divide by 5 hours.',
          ],
          solution: 'Revenue: 70 × 4.00 = $280. Net: 280 − 20 = $260. Per hour: 260 ÷ 5 = $52.',
          after: 'Good. Notice the 10 unsold pounds earned nothing. They only show up as a lower net per hour.',
        },
      },
      { say: 'One more, a different channel. A farm stand at the farm has no fee and no drive, but someone has to mind the stand.' },
      {
        solve: {
          title: 'The farm stand',
          prompt: 'A farm stand sells 120 lb of squash at $2.00 per lb. There is no fee, but bags and a sign cost $15, and someone tends the stand for 3 hours. What is the net income per hour?',
          answer: 75,
          unit: 'dollars an hour',
          hints: [
            'Revenue is 120 × $2.00. Subtract the $15 for bags and the sign.',
            'Net is $225. Divide by 3 hours.',
          ],
          solution: 'Revenue: 120 × 2.00 = $240. Net: 240 − 15 = $225. Per hour: 225 ÷ 3 = $75.',
          after: 'Right. A stand at home saves the drive and the fee, which is why so many small farms start there.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, why can a channel that pays more per pound still pay less per hour?',
          look: ['hours', 'time', 'unsold', 'pound'],
          model: 'A higher price per pound only helps if the crop sells and the hours stay small. A market can pay more per pound but cost many hours of packing, driving and selling, plus a fee, so the net per hour may be lower.',
        },
      },
      { say: 'Next time we do the same careful sums for a CSA: how many members a farm needs, and what a share is worth to the person who pays for it.' },
    ],
    recap: [
      'Net per hour = (pounds sold × price − fees − costs) ÷ all the hours the sale took.',
      'A channel that pays more per pound can pay less per hour once the time and the unsold crop are counted.',
      'Catch the usual mistakes: pounds picked instead of sold, forgotten hours, forgotten costs, and mixed units.',
      'The sums do not pick a winner; they let a farm choose a channel on purpose.',
    ],
    words: [
      { term: 'revenue', means: 'the money a sale brings in, before costs' },
      { term: 'net income', means: 'revenue minus the costs of making the sale' },
      { term: 'net per hour', means: 'net income divided by the hours the work took' },
      { term: 'stall fee', means: 'what a market charges a vendor for a space' },
      { term: 'ledger', means: 'a record of money in and out, and often of time' },
    ],
    homework: {
      deed: 'Work out net per hour for a real food sale you can watch',
      how: '1. Pick a real small seller: a farmers market stall, a farm stand, or a school bake or garden sale. 2. Ask (or estimate) what they sold, the price, any fee, and the hours. 3. Write the net and net per hour using the method. 4. Note one cost they might be leaving out. Keep the page.',
      link: 'https://www.ams.usda.gov/local-food-directories/farmersmarkets',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sust302-6',
    title: 'CSA math: members, break-even and value',
    minutes: 13,
    goals: [
      'Work out how many members a CSA needs to cover its costs',
      'Compare what a share costs with what its box is worth',
      'Pack a fair box and tell members when it falls short',
    ],
    steps: [
      {
        say: 'In unit one you learned what a CSA is. Today you run its numbers, the way a farm does before the first seed goes in.',
        board: {
          title: 'SUST 302 · Lesson 6: CSA math',
          lines: [
            'Break-even members',
            'Weekly price and box value',
            'What the sums leave out',
            'Packing a fair box',
          ],
        },
      },
      {
        say: 'There are only a few formulas. Write them down; you will use them again.',
        board: {
          title: 'Four CSA formulas',
          lines: [
            'Break-even members = season cost ÷ share price',
            'Weekly price = share price ÷ number of weeks',
            'Box value = pounds × grocery price per pound',
            'Value check = season box value − share price',
          ],
        },
      },
      { say: 'Season cost means everything: seed, plants, labor, fuel, boxes, insurance, and a fair wage for the farmer. Leave the farmer out and the sum lies.' },
      {
        say: 'Here is a worked case: a twenty-week CSA.',
        board: {
          title: 'Worked case: a 20-week CSA',
          lines: [
            'Season cost: $18,000 (with the farmer’s wage)',
            'Share price: $600',
            'Members needed: 18,000 ÷ 600 = 30',
            'Weekly price: 600 ÷ 20 = $30 a week',
          ],
        },
      },
      { say: 'Thirty members only just covers the costs. A bad crop, a few dropouts or a price rise puts the farm in the red, so most farms aim a little higher.' },
      {
        check: {
          ask: 'A farm’s season costs $9,000 and each share sells for $450. How many members does it need to break even?',
          replies: ['20', '45', '2,025'],
          right: 0,
          why: '9,000 ÷ 450 = 20. A real farm would want a few more than that as a cushion.',
        },
      },
      { say: 'Your turn. Take a bigger farm and a different share price.' },
      { say: 'Work in two steps and say each aloud: what is the season cost, and what does one member pay? The answer is the first divided by the second.' },
      {
        solve: {
          title: 'How many members?',
          prompt: 'A CSA farm’s season costs $24,000, including the farmer’s wage. Each share sells for $500. How many members does it need to break even?',
          answer: 48,
          unit: 'members',
          hints: [
            'Divide the season cost by the share price.',
            '24,000 ÷ 500.',
          ],
          solution: 'Break-even members = 24,000 ÷ 500 = 48.',
          after: 'Right. And a prudent farm would sign up more than 48 to leave room for a dropout or two.',
        },
      },
      {
        say: 'Now catch the errors. These are the ones that sink a first-year CSA.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Leaving the farmer’s own wage out of the cost',
            'Counting members who might drop out as sure',
            'Pricing by the box and forgetting the weeks',
            'Not telling members when a box is short',
          ],
        },
      },
      {
        check: {
          ask: 'A farm figures its costs without paying the farmer a wage and says it “breaks even.” What does that really mean?',
          replies: ['The farmer worked for nothing', 'The farm made a large profit', 'The members overpaid'],
          right: 0,
          why: 'Break-even without the farmer’s wage means the farmer’s own labor was free. That cannot last for many seasons.',
        },
      },
      { say: 'A member asks a different question: is the box worth what I pay? Compare the box with the same food at a grocery store, by the pound.' },
      { say: 'Compare like with like. Price a basket of the same vegetables, at the same quality, by weight. Organic against conventional is not a fair match.' },
      {
        solve: {
          title: 'Is the share worth it?',
          prompt: 'A share costs $600 for 20 weeks. Each box averages 9 lb of produce, and the same food costs about $3.50 per lb at a store. How many dollars more than the share price is the season’s produce worth?',
          answer: 30,
          unit: 'dollars',
          hints: [
            'One box is worth 9 × $3.50. Then multiply by 20 weeks.',
            'The season is worth $630. Subtract the $600.',
          ],
          solution: 'Box value: 9 × 3.50 = $31.50. Season: 31.50 × 20 = $630. Value check: 630 − 600 = $30.',
          after: 'Only a little ahead. Freshness, variety and knowing the farmer add to the value, but a box that feels like a bad deal loses members.',
        },
      },
      {
        lab: {
          title: 'Packing a fair box',
          at: 0,
          intro: 'Come to the demonstration table. It is packing day for a 40-member CSA. Leilani has the harvest tally. Let us pack fairly.',
          steps: [
            {
              do: 'Read the harvest tally',
              see: 'Tomatoes 120 lb, cucumbers 80 lb, peppers 60 lb. The farm picked 260 lb in all for 40 members.',
            },
            {
              do: 'Divide the harvest',
              ask: 'How many pounds go in each of the 40 boxes if they are packed evenly?',
              replies: ['6.5 lb', '5.2 lb', '8 lb'],
              right: 0,
              why: '260 ÷ 40 = 6.5 lb a box. Dividing the total by the number of members is how a packer checks fairness.',
            },
            {
              do: 'Compare with the promise',
              ask: 'The sign-up sheet promised about 8 lb a box. What should the farm do?',
              replies: ['Say nothing and hope no one weighs the box', 'Tell members the box is light this week and what will make it up', 'Charge a smaller share next year'],
              right: 1,
              why: 'Honesty keeps members. A short note about a light week, and a plan for the next one, costs little and builds trust.',
            },
            {
              do: 'Read the packing note',
              see: 'The farm adds a card: “A light week: 6.5 lb. Peppers came in slowly. Expect an extra pound of tomatoes next week.” Members read it with the box.',
            },
          ],
          record: 'In your own words: why is a short note better than a quiet light box?',
          after: 'That is what a fair CSA does. Members forgive a light week they were told about. They do not forgive one they were not.',
        },
      },
      { say: 'Many CSAs also offer half shares, payment plans, or work shares where a member helps on the farm for a discount. Each one widens who can join.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one way a CSA could make a share easier to afford for a family, and one cost to the farm of doing it.',
          example: 'Paying in three installments helps families spread the cost; the farm must wait for part of its cash and track the payments.',
        },
      },
      { say: 'Next time we leave the sums for the labels. You will meet fresh cases and judge them the way an inspector does.' },
    ],
    recap: [
      'Break-even members = season cost ÷ share price, and the cost must include the farmer’s wage.',
      'Value check: weekly pounds × store price × weeks, minus the share price. A fair CSA is near break-even for the member.',
      'Plan a cushion for dropouts and bad weather; do not treat break-even as success.',
      'When a box is short, tell members what happened and when it will be made up.',
    ],
    words: [
      { term: 'break-even', means: 'the point where income exactly covers costs' },
      { term: 'share price', means: 'what a member pays for a season of boxes' },
      { term: 'season cost', means: 'all the farm’s costs for the CSA season, including the farmer’s wage' },
      { term: 'box value', means: 'what a week’s box would cost at a store, by the pound' },
      { term: 'installment', means: 'one of several smaller payments that together make up a full price' },
    ],
    homework: {
      deed: 'Price a real CSA share and test its value',
      how: '1. Find one real CSA near you (search a CSA directory). 2. Write its share price, weeks and any pounds or items it lists. 3. Price a sample box at a store, by the pound. 4. Work out the value check. 5. Write one sentence on whether you think it is fair and why.',
      link: 'https://www.localharvest.org/csa/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sust302-7',
    title: 'Label drills: fresh cases',
    minutes: 13,
    goals: [
      'Judge a new label claim with three questions',
      'Read the tiers of organic wording on packaged food',
      'Answer a shopper’s question honestly when a farm is not certified',
    ],
    steps: [
      {
        say: 'In unit one you learned who stands behind a label. Today you act as the inspector, with cases you have not seen before.',
        board: {
          title: 'SUST 302 · Lesson 7: Label drills',
          lines: [
            'Three questions for any claim',
            'The tiers of organic wording',
            'Fixing a misleading sign',
            'Answering a shopper honestly',
          ],
        },
      },
      {
        say: 'Ask these three questions of every claim. Together they take about ten seconds.',
        board: {
          title: 'Three questions',
          lines: [
            'Who defines this word?',
            'Who checks that it is true?',
            'What does it leave out?',
            'No definition and no checker: it is only a claim',
          ],
        },
      },
      { say: 'Organic on packaged food comes in tiers, and the wording on the front tells you which tier you are holding.' },
      {
        say: 'Learn these four. Shoppers and cooks meet them every day.',
        board: {
          title: 'Organic tiers on packaged food',
          lines: [
            '“100% organic”: every ingredient; may use the seal',
            '“Organic”: at least 95% organic; may use the seal',
            '“Made with organic oats” etc.: at least 70%; no seal',
            'Under 70%: organic only in the ingredient list',
          ],
        },
      },
      { say: 'Organic does not mean nothing was sprayed. Approved natural pesticides are allowed, along with a short list of approved substances.' },
      {
        check: {
          ask: 'A box of granola says “Made with organic oats” and is about 75% organic ingredients. May it show the USDA Organic seal?',
          replies: ['Yes, any organic claim may use the seal', 'No, only products with at least 95% organic ingredients may', 'Yes, if “natural” is on the box too'],
          right: 1,
          why: '“Made with organic” products need at least 70% organic ingredients but may not carry the seal. The seal needs 95% or more.',
        },
      },
      { say: 'Case two is a farm-stand sign for eggs. The farmer means well. Watch what each phrase actually promises.' },
      { say: 'Before you read it, guess. Which of the three phrases do you think a shopper would be most impressed by, and which would a checker accept?' },
      {
        say: 'Read the sign, then the problem with each phrase.',
        board: {
          title: 'A sign to fix',
          lines: [
            'Sign: “Pasture-raised, hormone-free, all-natural eggs”',
            'Hormone-free: no hormones are allowed in poultry anyway',
            'All-natural: no checker, and it says little about hens',
            'Pasture-raised: not defined in federal rules for eggs',
          ],
        },
      },
      { say: 'The fix is not to drop the claims. Say what is true and checkable: the hens go out on a fenced field most days, and anyone may come and see.' },
      {
        check: {
          ask: 'Which sign is the most honest for a farm that is not certified?',
          replies: ['“Our hens roam a fenced pasture most days. Ask to see it.”', '“Totally organic, trust us.”', '“Natural, hormone-free, the best eggs.”'],
          right: 0,
          why: 'It says what actually happens and invites a check. The other two ask for trust or use vague words, and “totally organic” is a claim a farm over the $5,000 exemption may make only if it is certified.',
        },
      },
      {
        solve: {
          title: 'Does it need certification?',
          prompt: 'A farm sold $4,200 of vegetables last year, all grown by organic methods. Does it have to be certified to call them organic? Type yes or no.',
          answer: 'no',
          accept: ['No', 'no.'],
          hints: [
            'Think of the small-farm exemption from unit one.',
            'Farms with $5,000 or less in yearly organic sales are exempt.',
          ],
          solution: 'Farms with $5,000 or less in gross yearly organic sales need no certification. They must still follow the organic rules, and they may not use the USDA seal.',
          after: 'Right. Many small farms live in this exemption, which is why “ask the farmer” is such good advice.',
        },
      },
      { say: 'Why does all this matter? A false claim breaks trust, and in the U.S. misleading labels can break the law. Honest words protect a farm.' },
      { say: 'You will use this on both sides of the table: as a shopper reading a label, and as a seller writing one. The three questions work for both.' },
      {
        lab: {
          title: 'The vendor table',
          at: 0,
          intro: 'Come to the demonstration table. Leilani has set out four vendor labels. Judge each with the three questions.',
          steps: [
            {
              do: 'Read the honey jar: “Pure, natural, local”',
              ask: 'Which of those words could a shopper actually check?',
              replies: ['Pure', 'Natural', 'Local, by asking where the hives stand'],
              right: 2,
              why: 'Local can be checked by asking where the hives are. Pure and natural have no single meaning on a label.',
            },
            {
              do: 'Read the lettuce bag: “USDA Organic” with a seal',
              ask: 'What is the best way to check this claim?',
              replies: ['Look up the certifier in USDA’s Organic Integrity Database', 'Trust it because the bag is green', 'Ask the cashier to taste it'],
              right: 0,
              why: 'USDA keeps a public database of certified operations. A seal with a certifier’s name can be looked up in minutes.',
            },
            {
              do: 'Read the chicken package: “No hormones added”',
              ask: 'What is the useful thing to know about this claim on chicken?',
              replies: ['It makes this brand healthier than others', 'It is true of all chicken, so it does not set this brand apart', 'It means the chicken is organic'],
              right: 1,
              why: 'Federal rules prohibit hormones in poultry. The claim is true but is not a reason to choose this brand over another.',
            },
            {
              do: 'Read the strawberry sign: “Non-GMO”',
              see: 'No genetically engineered strawberries are sold in U.S. stores, so every strawberry is non-GMO. The sign is true but tells you nothing extra.',
            },
          ],
          record: 'In your own words: which of the four labels would you trust most, and which question did you use to decide?',
          after: 'Good. The three questions work on any label, even ones you have never seen.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Answer a shopper honestly',
          kind: 'write',
          prompt: 'A shopper asks, “Is your lettuce organic?” Your farm grows without synthetic sprays but is not certified. Write the reply you would give at the stand, in 25 to 90 words.',
          starter: 'Yes, totally organic, trust me.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Says plainly that the farm is not certified', uses: 'not (yet )?(USDA )?certified|isn’t (yet )?certified|are not certified|aren’t certified', flags: 'i' },
            { name: 'Says what the farm actually does', uses: 'spray|pesticide|compost|cover crop|practice', flags: 'i' },
            { name: 'Does not use “trust me”', lacks: 'trust me', flags: 'i' },
            { name: 'Does not claim “totally organic”', lacks: 'totally organic', flags: 'i' },
          ],
          hints: [
            'Start with the plain fact: you are not certified. Then say what you do.',
            'Offer something the shopper can check, such as a visit or a question about your practices.',
          ],
          solution: 'We are not certified organic, so I will not call it that. What I can tell you is that we use compost and cover crops and we do not use synthetic sprays. You are welcome to visit the farm and see how we grow it, or ask me anything about our practices.',
          review: 'The professor looks for honesty about certification, what the farm actually does, and an open invitation to check, in a friendly voice.',
          after: 'That is a trustworthy answer. It earns more trust than a loose “organic” ever would.',
        },
      },
      {
        explain: {
          ask: 'In your own words, explain how you would check a claim on a label you have never seen.',
          look: ['who', 'defines', 'checks', 'ask'],
          model: 'I ask who defines the word, who checks it, and what it leaves out. If there is a seal I look up the certifier. If it is only a claim I ask the seller what they actually do.',
        },
      },
      { say: 'Next time we finish the practice unit with food access and waste, where the arithmetic is simple but the stakes are people’s meals.' },
    ],
    recap: [
      'Ask three questions of every claim: who defines it, who checks it, what does it leave out?',
      'Packaged organic comes in tiers: 100% organic and organic (95%+) may use the seal; made with organic (70%+) may not.',
      'Some true claims say nothing, like hormone-free chicken or non-GMO strawberries.',
      'An uncertified farm can be honest by saying what it does and inviting a check.',
    ],
    words: [
      { term: 'claim', means: 'a statement on a label or sign that someone makes about food' },
      { term: 'certifier', means: 'an accredited group that inspects farms against a standard' },
      { term: 'exemption', means: 'a rule that excuses a small operation from a requirement' },
      { term: 'ingredient list', means: 'the list on a package of what the food is made of, most first' },
      { term: 'misleading', means: 'true on the surface but likely to give a false idea' },
    ],
    homework: {
      deed: 'Judge five real labels with the three questions',
      how: '1. Walk a grocery store or look at your kitchen and write down five claims on real food labels (for example natural, local, cage-free, organic, non-GMO). 2. For each write who defines it, who checks it and what it leaves out. 3. Mark each one trustworthy, partly or only a claim. Keep the page.',
      link: 'https://www.ams.usda.gov/rules-regulations/organic',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sust302-8',
    title: 'Meals, waste audits and produce matches',
    minutes: 13,
    goals: [
      'Turn pounds of food into meals and back',
      'Work out how much waste a business keeps out of the landfill',
      'Work out what a produce match program adds to a shopper’s money',
    ],
    steps: [
      {
        say: 'This is the last practice lesson. The arithmetic is simple, but it measures something real: how many people got a meal, and how much food was saved.',
        board: {
          title: 'SUST 302 · Lesson 8: Meals and waste',
          lines: [
            'Pounds to meals',
            'The waste audit',
            'Produce match programs',
            'Mistakes to catch',
          ],
        },
      },
      {
        say: 'Four formulas cover almost everything a pantry or program reports.',
        board: {
          title: 'Four formulas',
          lines: [
            'Meals = pounds of food ÷ 1.2',
            'Pounds = meals × 1.2',
            'Kept out % = (donated + fed to animals + composted) ÷ total',
            'Match total = SNAP spent + match, up to the cap',
          ],
        },
      },
      { say: 'The 1.2 is the figure Feeding America uses: 1.2 pounds of food make one meal. Programs report with it so their numbers can be compared.' },
      { say: 'Keep your units straight. Pounds, tons and meals are different things, and one sum must use only one of them at a time.' },
      {
        say: 'Here is a worked waste audit for a grocery store, one week.',
        board: {
          title: 'Worked case: a waste audit',
          lines: [
            'Total unsold food: 500 lb',
            'Donated 200 lb, composted 150 lb, landfill 150 lb',
            'Donated meals: 200 ÷ 1.2 = about 167',
            'Kept out of landfill: (200 + 150) ÷ 500 = 70%',
          ],
        },
      },
      {
        check: {
          ask: 'A store weighs 800 lb of waste: 300 lb donated, 100 lb fed to animals and 400 lb landfilled. What percent stayed out of the landfill?',
          replies: ['37.5 percent', '75 percent', '50 percent'],
          right: 2,
          why: '300 + 100 = 400 lb stayed out, and 400 ÷ 800 = 50 percent. The landfill share is the other 50 percent.',
        },
      },
      { say: 'Your turn with meals. A gleaning crew gathered food that would have rotted in a field.' },
      { say: 'Gleaning crews also weigh what they pick, because a donor and a funder will both ask. A scale and a clipboard are the whole toolkit.' },
      {
        solve: {
          title: 'Gleaned pounds to meals',
          prompt: 'A gleaning group collects 3,600 lb of vegetables from fields after harvest and gives them to a food bank. Using 1.2 lb per meal, how many meals is that?',
          answer: 3000,
          unit: 'meals',
          hints: [
            'Divide the pounds by 1.2.',
            '3,600 ÷ 1.2.',
          ],
          solution: 'Meals = pounds ÷ 1.2 = 3,600 ÷ 1.2 = 3,000 meals.',
          after: 'A good morning’s work for a few volunteers. Always divide, never multiply, when you go from pounds to meals.',
        },
      },
      { say: 'Next is the other kind of number a program reports: how much money reached shoppers and farmers through its produce match.' },
      {
        say: 'Now a produce match, the kind you met in unit one. Many markets run them with grants.',
        board: {
          title: 'A produce match, in numbers',
          lines: [
            'A shopper spends SNAP dollars on produce',
            'The program adds a match, often dollar for dollar',
            'A daily cap limits the match, for example $20',
            'Total produce money = SNAP spent + match',
          ],
        },
      },
      {
        solve: {
          title: 'The capped match',
          prompt: 'A market matches SNAP produce spending dollar for dollar, up to $20 a day. A shopper spends $30 of SNAP on produce in one day. How many dollars of produce money does she have in all?',
          answer: 50,
          unit: 'dollars',
          hints: [
            'The match is $30, but the cap is $20. Which is smaller?',
            'Match is $20. Add it to the $30 spent.',
          ],
          solution: 'Dollar for dollar would be $30, but the daily cap is $20, so the match is $20. Total: 30 + 20 = $50.',
          after: 'Yes. A cap protects a grant’s budget. Programs must say it plainly so no shopper is surprised at the booth.',
        },
      },
      {
        say: 'Four small errors cause most wrong reports. Learn to catch them before a funder does.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Multiplying by 1.2 when you should divide',
            'Ignoring the cap on a match',
            'Counting the same food twice (picked, then donated)',
            'Mixing pounds, tons and meals in one sum',
          ],
        },
      },
      {
        check: {
          ask: 'A pantry has 1,500 lb of food and reports “1,800 meals” by multiplying by 1.2. What is wrong?',
          replies: ['Meals should be pounds divided by 1.2, about 1,250', 'Nothing; 1.2 is a multiplier', 'It should be divided by 2'],
          right: 0,
          why: '1,500 ÷ 1.2 = 1,250 meals. Multiplying reports more meals than the food can make.',
        },
      },
      {
        lab: {
          title: 'A school’s waste audit',
          at: 0,
          intro: 'Come to the demonstration table. A school team weighed one lunch’s waste in three bins. Let us read their audit and choose a first fix.',
          steps: [
            {
              do: 'Weigh the three bins',
              see: 'Whole, unpeeled fruit: 45 lb. Plate scraps: 90 lb. Kitchen trim and peels: 25 lb. The total is 160 lb.',
            },
            {
              do: 'Work out the fruit’s share',
              ask: 'What percent of the 160 lb is whole fruit?',
              replies: ['28 percent', '45 percent', '56 percent'],
              right: 0,
              why: '45 ÷ 160 = 0.28, so about 28 percent. The percent is the part divided by the whole.',
            },
            {
              do: 'Choose the first fix',
              ask: 'Which fix ranks highest on the Wasted Food Scale?',
              replies: ['A share table, so whole fruit goes to students who want it', 'Compost every bin', 'Send every bin to the landfill'],
              right: 0,
              why: 'Preventing waste and feeding people rank above composting. Whole fruit that has not been eaten is still good food.',
            },
            {
              do: 'Plan the re-weigh',
              see: 'Next month the team weighs the same three bins on the same weekday. If the whole fruit fell, the fix worked. If not, they try another.',
            },
          ],
          record: 'In your own words: why weigh again after a fix instead of just trusting that it worked?',
          after: 'That is how real programs improve: weigh, change one thing, weigh again.',
        },
      },
      { say: 'Notice what the audit did. It turned a vague feeling that we waste a lot into numbers, and numbers tell you where to start.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one place you could run a small waste audit in your own life, and what you would weigh or count.',
          example: 'My kitchen: I would weigh the food I throw away for one week and sort it into fruit, leftovers and trim.',
        },
      },
      { say: 'Unit three leaves practice for the job. You will manage a market, a CSA, a school purchase and a food access program, one lesson each.' },
    ],
    recap: [
      'Meals = pounds ÷ 1.2. Going the other way, pounds = meals × 1.2.',
      'Percent kept out of the landfill = (donated + composted + fed to animals) ÷ total × 100.',
      'A match program adds dollars up to a cap; total produce money = SNAP spent + capped match.',
      'Catch the usual errors: multiplying instead of dividing, ignoring caps, double counting and mixed units.',
    ],
    words: [
      { term: 'waste audit', means: 'weighing and sorting waste to see what is thrown away and why' },
      { term: 'diversion', means: 'keeping waste out of the landfill by donating, feeding or composting it' },
      { term: 'match program', means: 'a program that adds extra produce money when SNAP shoppers spend at a market' },
      { term: 'cap', means: 'an upper limit, such as the most match a shopper may get in a day' },
      { term: 'share table', means: 'a school table where students leave unopened food for others to take' },
    ],
    homework: {
      deed: 'Do a one-week waste log at home',
      how: '1. For one week, write down every food item you throw away, with a rough weight in ounces or a count. 2. Sort the list into leftovers, fruit and vegetables, and trim. 3. Find the biggest group and one way to prevent it. 4. Work out the percent that group is of the total. Keep the page.',
      link: 'https://www.epa.gov/sustainable-management-food/wasted-food-scale',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sust302-9',
    title: 'On the job: the farmers market manager',
    minutes: 14,
    goals: [
      'Name the documents a market manager keeps and why',
      'Reconcile SNAP tokens and check a fee budget',
      'Handle a vendor complaint fairly and write to vendors about a rule',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. For four lessons you will do the work as people paid to do it do it, starting with the manager of a Saturday market.',
        board: {
          title: 'SUST 302 · Lesson 9: The market manager',
          lines: [
            'A Saturday market with 24 vendors',
            'The roster and the rules',
            'Scales, tokens and fees',
            'Writing to vendors',
          ],
        },
      },
      { say: 'Your case: you manage a Saturday farmers market with 24 vendors, 200 shoppers on a good morning, and a phone already buzzing at 7 AM.' },
      { say: 'A manager is part host, part referee and part bookkeeper. A market lives on trust, built on rules that are written down and applied evenly.' },
      {
        say: 'Four documents carry most of the job.',
        board: {
          title: 'The manager’s documents',
          lines: [
            'Vendor application and market rules',
            'Vendor roster (a spreadsheet)',
            'Certificates of insurance on file',
            'Weekly fee and token log',
          ],
        },
      },
      { say: 'The roster is a spreadsheet: vendor, products, farm location, insurance expiry, fees paid. Read it before each season, not just in a crisis.' },
      { say: 'Insurance first. Markets usually ask vendors for product liability coverage and a certificate of insurance. Ask your market’s insurer what it needs.' },
      {
        say: 'Some rules differ from place to place. Know which office you answer to for each.',
        board: {
          title: 'Rules that vary by place',
          lines: [
            'Producer-only: vendors sell what they grew or made',
            'Scales: approved for trade, checked by your state',
            'Prepared food: health department rules and permits',
            'Sales tax: differs by state and by product',
          ],
        },
      },
      { say: 'Check your state’s agriculture department, its weights and measures office and your county health department. I cannot give you their rules.' },
      {
        check: {
          ask: 'A vendor sells tomatoes by the pound on a basic kitchen scale. What should the manager ask?',
          replies: ['Is the scale approved for trade and checked as the state requires?', 'Is it the same brand as the other vendors’ scales?', 'Is the scale new?'],
          right: 0,
          why: 'Selling by weight needs a scale approved for trade, and many states inspect them. A fair scale protects the shopper and the honest vendor.',
        },
      },
      { say: 'Now SNAP. Many markets run a central EBT terminal at a booth. A shopper swipes a card and gets tokens to spend with any vendor.' },
      {
        say: 'Here is how the tokens move, and why counting them matters.',
        board: {
          title: 'How SNAP tokens work',
          lines: [
            'Shopper swipes an EBT card at the market booth',
            'The booth hands out tokens in $1 or $5 values',
            'Shopper spends tokens with vendors',
            'Vendors turn tokens in; the market pays them back',
            'Count tokens out and in every week',
          ],
        },
      },
      { say: 'The market owes each vendor for every token turned in, and owes the program honest records. A gap between tokens out and in must be explained.' },
      {
        solve: {
          title: 'Tokens still out',
          prompt: 'On Saturday the booth gave out $620 in SNAP tokens. By Sunday vendors had turned in $585 of tokens. How many dollars of tokens are still with shoppers or unaccounted for?',
          answer: 35,
          unit: 'dollars',
          hints: [
            'Tokens out minus tokens turned in.',
            '620 − 585.',
          ],
          solution: 'Tokens still out = 620 − 585 = $35. Some may be spent next week; a manager checks and notes the difference.',
          after: 'Right. Tokens can carry over a week or two, but a gap that keeps growing is a flag.',
        },
      },
      { say: 'Fees are the other number. Stall fees pay for insurance, signs, a part-time helper and the booth. A market should break even or keep a small reserve.' },
      {
        solve: {
          title: 'The weekly budget',
          prompt: 'A market has 24 vendors who each pay a $35 fee on Saturday. Its weekly costs (insurance share, signs, helper, supplies) are $700. How many dollars are left over in the week?',
          answer: 140,
          unit: 'dollars',
          hints: [
            'Fees collected are 24 × $35.',
            'Fees are $840. Subtract the $700.',
          ],
          solution: 'Fees: 24 × 35 = $840. Left over: 840 − 700 = $140.',
          after: 'Good. That small surplus pays for a bad weather week. A market with none is one rainy Saturday from trouble.',
        },
      },
      { say: 'The hardest part of the job is the awkward case. A vendor sells oranges under a sign that says “from our farm,” and your county grows no oranges.' },
      {
        check: {
          ask: 'You suspect a vendor is reselling bought-in produce as his own. What is the best first step?',
          replies: ['Ban him in front of customers right now', 'Read the written rule, ask him to explain, and offer a farm visit', 'Ignore it to avoid trouble'],
          right: 1,
          why: 'Start with the written rule and a private, fair conversation. A farm visit settles the question for everyone. Public scenes and silence both damage trust.',
        },
      },
      {
        lab: {
          title: 'Checking the roster',
          at: 0,
          intro: 'Come to the demonstration table. Here is the market’s roster. Let us check it before the season opens.',
          steps: [
            {
              do: 'Read the roster',
              see: 'Row 7: Hilltop Orchards, apples, insurance expired in March. Row 12: Sunny Citrus, oranges, address is a warehouse two states away. Row 19: Dana’s Bakery, bread, no permit noted.',
            },
            {
              do: 'Look at Hilltop’s insurance',
              ask: 'Hilltop’s certificate expired in March. What does the manager do?',
              replies: ['Ask for a new certificate before the vendor sells again', 'Let it go because apples are safe', 'Raise Hilltop’s fee'],
              right: 0,
              why: 'The market’s own insurance often depends on current vendor coverage. An expired certificate is a paperwork gap to close before the next sale.',
            },
            {
              do: 'Look at Dana’s bread',
              ask: 'Dana sells bread. What is the right question?',
              replies: ['What flour do you use?', 'Does your state or county require a permit for baked goods, and do you have it?', 'Can you bake more loaves?'],
              right: 1,
              why: 'Rules for homemade foods differ by state and county. The manager’s job is to ask for whatever that place requires, not to guess.',
            },
            {
              do: 'Look at Sunny Citrus',
              ask: 'Under a producer-only rule, what is a fair response to Sunny Citrus?',
              replies: ['Ask where the citrus is grown, and point to a reseller category if the market has one', 'Accept anyone who pays the fee', 'Ban every citrus seller'],
              right: 0,
              why: 'A rule applied evenly begins with a question. Some markets have a clearly labeled reseller space so shoppers know who grew what.',
            },
          ],
          record: 'In your own words: what are two things a manager should check before each season?',
          after: 'That is the quiet part of the job. A clean roster is what makes Saturday run smoothly.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write to the vendors',
          kind: 'write',
          prompt: 'The market will start taking SNAP through tokens on the first Saturday of next month. Write the email to vendors, in 70 to 170 words, in two to four short paragraphs.',
          starter: 'Tokens start. Be ready.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
            { name: 'Names the day, Saturday', uses: 'Saturday', flags: 'i' },
            { name: 'Explains what tokens or EBT are', uses: 'token|EBT', flags: 'i' },
            { name: 'Tells vendors who to ask or when to reply', uses: 'question|contact|reply|call|email me|ask', flags: 'i' },
          ],
          hints: [
            'Put the change and the date in the first sentence, then explain how it works for a vendor.',
            'End with a way to ask questions, and what the vendor must do before the first Saturday.',
          ],
          solution: 'Starting the first Saturday of next month, our market will accept SNAP through tokens. This means more neighbors can shop with you.\n\nHere is how it works. Shoppers swipe an EBT card at the market booth and receive tokens. They spend the tokens with any vendor. At the end of the day, bring your tokens to the booth and we will pay you for them.\n\nPlease do not give change for tokens. If you have questions, reply to this email or call me. I will also hold a short walk-through before opening on the first Saturday.',
          review: 'The professor looks for the change and the date up front, a clear step-by-step of how tokens work for the vendor, and a way to ask questions, in a friendly, direct tone.',
          after: 'That is a clear message. Vendors will read this at a kitchen table, so the details need to be right.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a market manager keep written rules and a roster?',
          look: ['fair', 'rules', 'trust', 'insurance'],
          model: 'Written rules let the manager treat every vendor the same, which builds trust. The roster tracks insurance and permits so a gap is caught before it becomes a problem for the market or for shoppers.',
        },
      },
    ],
    recap: [
      'A market manager keeps an application and rules, a roster, insurance certificates and a fee and token log.',
      'Scales for selling by weight, prepared food permits and sales tax differ by state; ask the right office.',
      'Reconcile SNAP tokens every week: tokens out minus tokens turned in, and explain any gap.',
      'Handle complaints with the written rule, a private conversation and a farm visit, never a public scene.',
    ],
    words: [
      { term: 'vendor roster', means: 'the market’s list of vendors with their products, insurance and fees' },
      { term: 'certificate of insurance', means: 'a paper from an insurer showing a vendor’s coverage' },
      { term: 'producer-only', means: 'a market rule that vendors sell only what they grow or make' },
      { term: 'weights and measures', means: 'the state office that checks that scales and measures are fair' },
      { term: 'EBT token', means: 'a market coin that a shopper buys with an EBT card and spends with vendors' },
      { term: 'reconcile', means: 'to check that two records of the same money agree' },
    ],
    homework: {
      deed: 'Write a one-page market manager’s checklist from a real market’s rules',
      how: '1. Find a real farmers market’s vendor rules or application online. 2. List the rules about insurance, who may sell what, fees, and SNAP or EBT. 3. Write a one-page start-of-season checklist a manager could use. 4. Mark one rule you would explain to a new vendor in person. Keep the page.',
      link: 'https://www.ams.usda.gov/local-food-directories/farmersmarkets',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sust302-10',
    title: 'On the job: running a CSA season',
    minutes: 14,
    goals: [
      'Use a crop plan sheet to keep a weekly box promise',
      'Set up a sign-up form and payment plan that members can follow',
      'Write a clear weekly note to members, including on a short week',
    ],
    steps: [
      {
        say: 'You coordinate a CSA for a farm of three people. Sixty members will open a box every week for twenty-two weeks, and your job is to keep that promise.',
        board: {
          title: 'SUST 302 · Lesson 10: Running a CSA',
          lines: [
            'A 60-member, 22-week CSA',
            'The crop plan sheet',
            'Sign-up and payment',
            'The weekly note to members',
          ],
        },
      },
      { say: 'A CSA coordinator is the bridge between the field and the kitchen table. The farm grows; you make sure growing and promises line up.' },
      { say: 'The main tool is a crop plan in a spreadsheet, such as Excel or Google Sheets: one row for each crop, one column for each week.' },
      {
        say: 'Here is what the sheet holds.',
        board: {
          title: 'The crop plan sheet',
          lines: [
            'Row: each crop (lettuce, beets, kale, tomatoes…)',
            'Columns: weeks 1 to 22',
            'Cell: units per member that week',
            'Total column: units × 60 members',
            'Flag any week with a thin box',
          ],
        },
      },
      {
        say: 'A good box has a mix: a green, a root, something fruiting or sweet, and an herb or a surprise. Members tire of the same three things.',
        board: {
          title: 'A balanced weekly box',
          lines: [
            'A leafy green (lettuce, kale, chard)',
            'A root (beets, carrots, potatoes)',
            'Something fruiting or sweet (tomatoes, peppers, berries)',
            'An herb or a surprise, with a tip to use it',
          ],
        },
      },
      { say: 'Sign-up comes before the season. Use an online form, such as Google Forms, and keep members’ details private and in one place.' },
      {
        say: 'Ask only what you need. Keep the form short.',
        board: {
          title: 'The sign-up form',
          lines: [
            'Name, email and phone',
            'Share size and pickup site',
            'Payment: in full or in installments',
            'Vacation and skipped-week rule',
            'Who to contact with questions',
          ],
        },
      },
      { say: 'Offer payment in full or in two or three installments, with dates in writing. A sliding scale or a work share widens who can join.' },
      {
        check: {
          ask: 'A member will be away for two weeks. What is the best policy to have ready?',
          replies: ['A rule on the sign-up form: swap the pickup, send a friend, or donate the box', 'No rule; decide each time', 'Charge extra for missed boxes'],
          right: 0,
          why: 'A rule written in advance treats every member alike and saves the coordinator from deciding each time. Donating the box keeps the food from being wasted.',
        },
      },
      { say: 'Back to the field. The plan says how much of each crop is needed. The grower must plant more, because plants are lost between seed and box.' },
      {
        solve: {
          title: 'How many lettuce plants?',
          prompt: 'You need 60 heads of lettuce a week. About 80 percent of the plants set out survive to harvest. How many plants must be set out each week to harvest 60 heads?',
          answer: 75,
          unit: 'plants',
          hints: [
            'Heads wanted = plants set out × 0.80.',
            'Divide 60 by 0.80.',
          ],
          solution: 'Plants set out = 60 ÷ 0.80 = 75.',
          after: 'Yes. A grower always plants more than the harvest needs. Dividing by the survival rate is the usual way to find out how much more.',
        },
      },
      { say: 'Things go wrong in a CSA season: a flood, hail, a heat wave. What members remember is not the loss. It is whether they were told.' },
      {
        check: {
          ask: 'Hail ruined the week’s tomatoes. What is the best message to members?',
          replies: ['Say nothing and hope no one notices', 'Say early what happened, what is in the box instead, and when tomatoes may return', 'Blame the weather and refund nothing'],
          right: 1,
          why: 'Members accepted the risk of a CSA. What they ask is honesty: what happened, what they get, and what comes next.',
        },
      },
      {
        say: 'Back to the plan sheet. Compare the week’s total with what members were promised. The check takes a minute and catches a thin week before packing day.',
        board: {
          title: 'The Monday check',
          lines: [
            'Promised total = members × pounds per box',
            'Planned total = the sheet’s harvest for the week',
            'Gap = promised − planned',
            'A gap means more of something, or a note to members',
          ],
        },
      },
      {
        solve: {
          title: 'Is the box short?',
          prompt: 'The sign-up sheet promised about 7 lb of produce per box for 60 members. The plan for week 12 shows 390 lb harvested in total. How many pounds short of the promise is the plan?',
          answer: 30,
          unit: 'pounds',
          hints: [
            'Promised total is 60 × 7 lb.',
            'Promised is 420 lb. Subtract the 390.',
          ],
          solution: 'Promised: 60 × 7 = 420 lb. Short: 420 − 390 = 30 lb.',
          after: 'Thirty pounds is half a pound a box. Small, but worth a line in the newsletter and a bit more next week.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the week 10 newsletter note',
          kind: 'write',
          prompt: 'Write the weekly note for week 10 in 60 to 160 words, in two or three paragraphs. The box has kohlrabi, a new vegetable for many members, and there are no tomatoes this week.',
          starter: 'No tomatoes. Kohlrabi in the box.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Two or three paragraphs', paragraphs: [2, 3] },
            { name: 'Says what is in the box this week', uses: 'this week', flags: 'i' },
            { name: 'Names kohlrabi', uses: 'kohlrabi', flags: 'i' },
            { name: 'Gives one way to cook or eat it', uses: 'peel|slice|roast|raw|grate|slaw', flags: 'i' },
          ],
          hints: [
            'Open with what is in the box and the one thing members will not see, tomatoes.',
            'Give a simple way to use kohlrabi, such as peeling and slicing it raw.',
          ],
          solution: 'Hello, members. This week’s box has lettuce, beets, kale, carrots and a new vegetable: kohlrabi. There are no tomatoes this week. The plants are slow to ripen after the cool spell, and we expect them within two weeks.\n\nKohlrabi looks odd, but it is easy. Cut off the leaves, peel the round bulb, slice it thin and eat it raw with a little salt, or grate it into a slaw. You can also roast it in wedges. The leaves are good cooked like kale.\n\nThank you for sharing the season with us.',
          review: 'The professor looks for a clear list of what is in the box, plain honesty about the missing crop with a reason and a time, and a practical way to cook the unfamiliar vegetable.',
          after: 'That is a note members will read. Plain words, a reason and a recipe win loyalty.',
        },
      },
      {
        explain: {
          ask: 'In your own words, explain how a crop plan sheet helps a CSA keep its weekly promise.',
          look: ['plan', 'week', 'member', 'short'],
          model: 'The sheet shows every crop by week and multiplies by the number of members. A coordinator can see a thin week early, plant more or change the box, and tell members before packing day.',
        },
      },
      { say: 'Next, a different customer: a school district with a tight budget, a loading dock and rules of its own.' },
    ],
    recap: [
      'A crop plan sheet lists each crop by week with units per member and a total; use it to spot a thin week early.',
      'A short sign-up form, written rules for vacations and payment, and a sliding scale or work share keep a CSA fair and open.',
      'A grower plants more than the harvest needs: plants to set out = heads wanted ÷ survival rate.',
      'When something goes wrong, tell members early what happened, what they get and what comes next.',
    ],
    words: [
      { term: 'crop plan', means: 'a schedule of what to plant and harvest, and how much, week by week' },
      { term: 'sign-up form', means: 'the form where members choose a share, a pickup site and a payment plan' },
      { term: 'work share', means: 'a share where a member helps on the farm in exchange for a lower price' },
      { term: 'pickup site', means: 'the place and time where members collect boxes' },
      { term: 'survival rate', means: 'the fraction of plants that live to harvest' },
    ],
    homework: {
      deed: 'Build a 6-week box plan for a made-up CSA in a spreadsheet',
      how: '1. In Google Sheets or Excel, list 8 crops down the side and weeks 1 to 6 across the top. 2. Pick crops that really are in season in your area (check your state’s extension site). 3. Put how many units each member gets each week. 4. Add a total for 40 members. 5. Flag any week that looks thin. Save the file.',
      link: 'https://www.localharvest.org/csa/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sust302-11',
    title: 'On the job: farm to school coordinator',
    minutes: 14,
    goals: [
      'Turn a food service director’s wish into a product specification',
      'Work out the cost per serving and the number of cases for an order',
      'Write a request for a quote and check a delivery against the order',
    ],
    steps: [
      {
        say: 'Today you are a farm to school coordinator at a regional food hub. A school district wants local apples, and you are the person who makes that happen.',
        board: {
          title: 'SUST 302 · Lesson 11: Farm to school',
          lines: [
            'A district asks for local apples',
            'The product specification',
            'Cost per serving and cases',
            'Quotes, safety papers and delivery',
          ],
        },
      },
      { say: 'The email arrives: the food service director wants local apples for five fall weeks, one apple for each of 1,800 students every school day.' },
      { say: 'Food service directors work to tight budgets and strict rules. Your first job is to turn their wish into a plain order a farm can price.' },
      {
        say: 'That plain order is a product specification, or spec. Five lines are enough.',
        board: {
          title: 'The product specification',
          lines: [
            'Item: apples, a named variety or size range',
            'Pack: cases of 40 lb',
            'Quantity: cases per week',
            'Delivery: day, time and loading dock',
            'Price: per case, and per serving',
          ],
        },
      },
      {
        say: 'A farm cannot give an honest price from “some apples.” It needs size, pack and delivery. The spec saves everyone’s time.',
        board: {
          title: 'A farm needs three things to quote',
          lines: [
            'Size and pack: what, and in what box',
            'Volume: how many cases, how often',
            'Delivery: where, when and who receives it',
          ],
        },
      },
      { say: 'Next, safety and paperwork. A district will ask a farm for a food safety plan or a GAP audit, and for a certificate of liability insurance.' },
      { say: 'Procurement is a school’s word for buying. A district follows federal, state and its own rules. Ask its business office what applies here.' },
      {
        say: 'Here are the documents that pass between you, the farm and the school.',
        board: {
          title: 'Documents in the exchange',
          lines: [
            'Product specification sheet',
            'Quote and price list',
            'Certificate of insurance',
            'Food safety letter or GAP certificate',
            'Invoice and delivery receipt',
          ],
        },
      },
      { say: 'Geographic preference, from unit one, lets a district give extra weight to local sellers when it asks for bids on unprocessed foods like apples.' },
      {
        solve: {
          title: 'Cost per serving',
          prompt: 'A case holds 40 lb of apples and costs $38. One case gives about 100 apples. What is the cost of one apple, in dollars?',
          answer: 0.38,
          tolerance: 0.005,
          unit: 'dollars',
          hints: [
            'Cost per serving = case price ÷ servings in a case.',
            '38 ÷ 100.',
          ],
          solution: 'Cost per apple = 38 ÷ 100 = $0.38.',
          after: 'Thirty-eight cents an apple. A food service director always thinks in cost per serving, so say your price that way.',
        },
      },
      {
        check: {
          ask: 'A farmer says apples cost $0.95 a pound. The food service director asks, “What is that per apple?” What should you do?',
          replies: ['Convert the price to cost per serving using the weight of an apple', 'Tell her pounds are the only fair measure', 'Raise the price'],
          right: 0,
          why: 'Directors budget per student meal, not per pound. Converting your price to a per-serving figure shows you understand the buyer.',
        },
      },
      { say: 'Now volume. The farm needs to know how many cases to pick, pack and load.' },
      {
        solve: {
          title: 'Cases for the order',
          prompt: 'The district wants 1,800 apples a day for 5 school days in a week. A case holds 100 apples. How many cases does the weekly order need?',
          answer: 90,
          unit: 'cases',
          hints: [
            'Apples a week = 1,800 × 5.',
            'That is 9,000 apples. Divide by 100.',
          ],
          solution: 'Apples: 1,800 × 5 = 9,000. Cases: 9,000 ÷ 100 = 90.',
          after: 'Ninety cases a week. A single small orchard might not manage it, which is why a hub gathers from several.',
        },
      },
      { say: 'Delivery day matters as much as price. The school’s cook counts what arrives against the order, checks quality, and signs the receipt.' },
      {
        check: {
          ask: 'The truck arrives with 80 cases of the 90 ordered. What should the receiving cook do?',
          replies: ['Sign for 90 cases anyway', 'Write 80 on the delivery receipt and call the farm about the 10 short', 'Refuse everything without a word'],
          right: 1,
          why: 'A receipt should record what truly arrived. That gives a record to correct the invoice and to make up the shortfall.',
        },
      },
      {
        lab: {
          title: 'Choosing the farms',
          at: 1,
          intro: 'Come to the farm map. Three orchards are pinned within 30 miles of the hub. Let us see which can fill the order.',
          steps: [
            {
              do: 'Read the pins',
              see: 'Orchard A has a GAP certificate and insurance, and can supply 50 cases a week. Orchard B has insurance but no food safety audit, and can supply 30. Orchard C has neither, and can supply 20.',
            },
            {
              do: 'Count what is ready',
              ask: 'The order is 90 cases a week. How many cases can A and B supply together?',
              replies: ['80', '100', '50'],
              right: 0,
              why: '50 + 30 = 80 cases, so A and B are 10 short of the 90 the school needs.',
            },
            {
              do: 'Plan the gap',
              ask: 'What is the best way to close the 10-case gap and the paperwork gaps?',
              replies: ['Ask B and C about getting a food safety plan, and ask C for insurance; use extension help', 'Ignore the paperwork and take their apples', 'Cut the school’s order to 50 cases'],
              right: 0,
              why: 'Farms can close paperwork gaps with time and help, often from extension. The goal is a reliable order, not a perfect list.',
            },
          ],
          record: 'In your own words: which farm would you ask first, and what would you ask it?',
          after: 'That is the daily work of a hub: fit real farms to a real order, one gap at a time.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Request a quote from a farm',
          kind: 'write',
          prompt: 'Write the email to Orchard A asking for a quote, in 70 to 170 words. Include the pack, the quantity, the delivery and the paperwork you need.',
          starter: 'We want apples. How much?',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Gives the pack or the weight', uses: 'case|lb|pound', flags: 'i' },
            { name: 'Gives the quantity or the weekly need', uses: '\\d', flags: '' },
            { name: 'States the delivery', uses: 'deliver', flags: 'i' },
            { name: 'Asks for safety or insurance papers', uses: 'insurance|GAP|food safety', flags: 'i' },
          ],
          hints: [
            'Say who you are and what the school wants, then the five spec lines: apples, cases of 40 lb, 90 cases a week, delivery day, price.',
            'Finish by asking for the quote and for the insurance and food safety papers, with a date to reply.',
          ],
          solution: 'Hello, I am the farm to school coordinator at the regional food hub. A school district wants local apples for five weeks this fall, and we would like a quote from you.\n\nThe order is 90 cases a week, packed in cases of 40 lb, delivered to the hub every Tuesday morning. Please send a price per case and tell us the varieties and sizes you can offer.\n\nPlease also send your certificate of liability insurance and your GAP certificate or food safety plan. If you can reply by Friday, we can confirm the order next week. Thank you.',
          review: 'The professor looks for a clear spec (pack, quantity, delivery), a request for a price, a request for the safety and insurance papers, and a date to reply.',
          after: 'That email gives a farm everything it needs to say yes or no quickly.',
        },
      },
      {
        note: {
          prompt: 'Write one question you would ask a food service director before promising a delivery.',
          example: 'Does your loading dock take deliveries before 8 AM, and who signs for them?',
        },
      },
      { say: 'Last in the job unit: a program that helps people who cannot afford enough fresh food, and the care that work asks for.' },
    ],
    recap: [
      'A product specification names the item, pack, quantity, delivery and price; it lets a farm quote honestly.',
      'Directors think in cost per serving: case price ÷ servings per case.',
      'Districts ask for food safety papers and insurance, and follow purchasing rules their business office can explain.',
      'Check every delivery against the order and write the true count on the receipt.',
    ],
    words: [
      { term: 'specification', means: 'a short written description of exactly what a buyer wants' },
      { term: 'procurement', means: 'the rules and process a school or agency uses to buy' },
      { term: 'cost per serving', means: 'the price of one portion, such as one apple' },
      { term: 'receiving', means: 'checking a delivery against the order when it arrives' },
      { term: 'request for a quote', means: 'a message asking a seller what it would charge for a described order' },
    ],
    homework: {
      deed: 'Write a one-page product spec for a local food a school could buy',
      how: '1. Pick one food grown near you that a school could use (for example apples, carrots or greens). 2. Write the five spec lines: item, pack, quantity per week for a school of 600, delivery, and a price you find from a real source. 3. Work out the cost per serving. 4. List three papers a farm should have ready. Keep the page.',
      link: 'https://www.fns.usda.gov/farm-to-school',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sust302-12',
    title: 'On the job: food access program coordinator',
    minutes: 14,
    goals: [
      'Name what a produce match program tracks and why',
      'Work out the figures a funder asks for',
      'Write a short, honest, respectful report and handle shoppers’ privacy',
    ],
    steps: [
      {
        say: 'You coordinate a nonprofit’s produce match, which runs at four farmers markets. A funder’s report is due on Friday, and today you build it.',
        board: {
          title: 'SUST 302 · Lesson 12: Food access coordinator',
          lines: [
            'A produce match at four markets',
            'What to track',
            'Dignity and privacy',
            'The funder’s report',
          ],
        },
      },
      { say: 'A food access program helps people afford fresh food in a way that respects them. The work is half numbers and half care.' },
      {
        say: 'Start with the data. A funder needs only a few clear numbers.',
        board: {
          title: 'What to track',
          lines: [
            'Shoppers: how many, and how many came back',
            'SNAP dollars spent on produce',
            'Match dollars given',
            'Dollars that reached local farmers',
            'Market days run',
          ],
        },
      },
      { say: 'Tools are simple. A tally at the booth or a token log feeds a spreadsheet, such as Google Sheets, and the sheet makes the report.' },
      { say: 'Count dollars and visits, not people’s stories or situations. The program needs to know what happened, not why a person came.' },
      { say: 'Keep one master sheet with a row for each market day. When the report is due, the totals are a minute’s work, and so is a check for typing mistakes.' },
      {
        say: 'Respect is part of the job. Shoppers must be treated like any other customer.',
        board: {
          title: 'Dignity rules',
          lines: [
            'Ask only what the program needs',
            'No photos of shoppers without clear permission',
            'No names in reports',
            'Same line, same welcome as every customer',
            'Let people choose their own produce',
          ],
        },
      },
      {
        check: {
          ask: 'A funder asks for a photo of a shopper using the match. What is the best response?',
          replies: ['Photograph shoppers at the booth without asking', 'Offer photos of the stall, and a shopper photo only with freely given, written permission', 'Skip the report'],
          right: 1,
          why: 'A shopper’s dignity matters more than a good photo. Many shoppers say yes when asked, but they must be free to say no.',
        },
      },
      { say: 'Gleaning and pantry work add rules of their own. Volunteers follow the farm’s safety rules, wash hands and handle food as carefully as market produce.' },
      { say: 'In the U.S., the Bill Emerson Good Samaritan Act protects donors who give food in good faith. It does not replace common sense about safe handling.' },
      { say: 'Now the numbers. After eight market days, here is what the sheet shows.' },
      {
        solve: {
          title: 'Produce money in all',
          prompt: 'Over eight market days, shoppers spent $4,200 of SNAP dollars on produce and the program gave $3,900 in match. How many dollars of produce did shoppers have to spend in all?',
          answer: 8100,
          unit: 'dollars',
          hints: [
            'Total produce money = SNAP spent + match given.',
            '4,200 + 3,900.',
          ],
          solution: 'Total = 4,200 + 3,900 = $8,100.',
          after: 'Eight thousand one hundred dollars, nearly all of it going to local farmers. That is the headline of the report.',
        },
      },
      {
        solve: {
          title: 'How much was matched?',
          prompt: 'Using the same figures, what percent of the $4,200 SNAP spending was matched by the $3,900 in match dollars? Round to the nearest whole percent.',
          answer: 93,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Percent = match ÷ SNAP spent × 100.',
            '3,900 ÷ 4,200 is about 0.93.',
          ],
          solution: '3,900 ÷ 4,200 = 0.9286, about 93 percent. A daily cap, or purchases that were not matched, would keep it a little under dollar for dollar.',
          after: 'A funder reading “93 percent matched” will ask about the cap. Be ready to explain it.',
        },
      },
      {
        say: 'A good report has four parts and fits on a page.',
        board: {
          title: 'Report in four parts',
          lines: [
            'What we did: markets, dates, the match rule',
            'The numbers: shoppers, SNAP spent, match given',
            'What we learned: one honest finding, even a problem',
            'What is next: one clear plan',
          ],
        },
      },
      {
        check: {
          ask: 'The report’s numbers look good, but shoppers say the 11 AM line at the booth is too long. What should the report say?',
          replies: ['Nothing, to avoid worrying the funder', 'The long line, as an honest finding, and what you will change', 'Only the problems'],
          right: 1,
          why: 'Funders trust coordinators who name a problem and a plan. A report with only good news looks like a report with something to hide.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the report summary',
          kind: 'write',
          prompt: 'Write the summary for the funder in 90 to 200 words, in two to four paragraphs. Use the real numbers from this lesson, one honest finding and one plan.',
          starter: 'The program went well.',
          tests: [
            { name: 'Between 90 and 200 words', words: [90, 200] },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
            { name: 'Uses real numbers', uses: '\\d', flags: '' },
            { name: 'Says who the program served', uses: 'shopper|famil|customer', flags: 'i' },
            { name: 'Gives a plan for what comes next', uses: 'next|will|plan', flags: 'i' },
          ],
          hints: [
            'Open with what the program did and the main figure: $8,100 of produce money over eight market days.',
            'Then give one honest finding, such as the long line at 11 AM, and the next step you will take.',
          ],
          solution: 'Over eight market days at four markets, our produce match helped shoppers using SNAP buy more fresh food. Shoppers spent $4,200 in SNAP on produce, and the program added $3,900 in match, so shoppers had $8,100 to spend with local farmers.\n\nWhat we learned is that the booth line was too long around 11 AM, which discouraged some shoppers. We also learned that most families came back at least twice.\n\nNext month we will open a second token booth at the busiest market and train two more volunteers. We will report the change in waiting time in our next update.',
          review: 'The professor looks for the real figures, a respectful way of speaking about shoppers, one honest problem and one concrete next step.',
          after: 'That is a report a funder can trust: numbers, a fair finding and a plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should a food access program protect shoppers’ privacy and dignity?',
          look: ['dignity', 'privacy', 'trust', 'choice'],
          model: 'People who use the program are customers like any other. Protecting their privacy and letting them choose keeps them coming, and a program that treats people well keeps their trust and its funders’ trust too.',
        },
      },
      { say: 'That ends the job unit. Next you start your own project: a local food guide that is yours to keep, built over four lessons.' },
    ],
    recap: [
      'A produce match tracks shoppers, SNAP dollars, match dollars, dollars to farmers and market days.',
      'Count dollars and visits, not people’s stories; keep names out of reports and ask before photographing anyone.',
      'Total produce money = SNAP spent + match given; percent matched = match ÷ SNAP spent × 100.',
      'A good report has what you did, the numbers, an honest finding and what is next.',
    ],
    words: [
      { term: 'produce match', means: 'extra produce money added when a SNAP shopper spends at a market' },
      { term: 'funder', means: 'a government agency, foundation or donor that pays for a program' },
      { term: 'dignity', means: 'being treated as a person with worth and choices, like any customer' },
      { term: 'gleaning', means: 'gathering unsold or leftover crops to give away' },
      { term: 'Good Samaritan Act', means: 'the U.S. law that protects people who donate food in good faith' },
    ],
    homework: {
      deed: 'Write a one-page report for a made-up produce match using real steps',
      how: '1. Make up realistic numbers for a market produce match over four weeks (shoppers, SNAP spent, match given). 2. Work out total produce money and percent matched. 3. Write a short report with four parts: what we did, the numbers, one honest finding, what is next. 4. Reread it and remove anything that could identify a shopper. Keep the page.',
      link: 'https://www.fns.usda.gov/snap/retailer-locator',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sust302-13',
    title: 'Your project: plan your local food guide',
    minutes: 14,
    goals: [
      'Choose a reader and a question your guide will answer',
      'Pick a basket of six items and five or six sources',
      'Set a plan for the four sittings of the project',
    ],
    steps: [
      {
        say: 'For the next four lessons you build one thing: a one-page guide to getting good local food where you live. It is checked, finished and yours to keep.',
        board: {
          title: 'SUST 302 · Lesson 13: Plan your guide',
          lines: [
            'The project in one sentence',
            'A reader and a question',
            'A basket of six items',
            'Sources and a schedule',
          ],
        },
      },
      { say: 'Why a guide? It forces real answers: where can I buy it, when, how do I pay, and what does it cost? Every job in this class ends in a page like it.' },
      {
        say: 'Here is what the finished page will answer.',
        board: {
          title: 'What the guide will answer',
          lines: [
            'Where can I buy local food near me?',
            'When is each place open?',
            'How do I pay (cash, card, SNAP or EBT)?',
            'What does a basket cost at each place?',
            'What do the labels I see actually mean?',
          ],
        },
      },
      { say: 'First choose one reader. It could be you, a relative, or a friend on a tight budget. A guide for everyone is a guide for no one.' },
      { say: 'Then fix the area: a zip code, a town or a distance, such as within 15 miles. Without it you will drift into an endless list.' },
      { say: 'Next, the basket. It is how you compare prices fairly, so choose it with care.' },
      {
        say: 'A basket is a short, fixed list priced the same way in each place.',
        board: {
          title: 'The basket',
          lines: [
            'Six everyday items in season where you live',
            'One unit each: price per pound or per dozen',
            'Same quality: do not compare organic with not',
            'Include one item whose label you want to decode',
          ],
        },
      },
      { say: 'Now the sources. Aim for five or six: a market or farm stand, a CSA or co-op, a grocery store as a baseline, and a place that helps with food costs.' },
      { say: 'That last one might be a pantry, or a market that takes SNAP or WIC. List it as information for anyone, never as a guess about your reader.' },
      {
        say: 'Your sheet needs the same columns for every source, so each one can be compared at a glance.',
        board: {
          title: 'The source sheet',
          lines: [
            'Name and kind (market, CSA, co-op, store, pantry)',
            'Address or website',
            'Hours and season',
            'How to pay',
            'Basket price, with the date you checked it',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a guide like this?',
          replies: ['Everything about food in my state', 'Where can a family within 15 miles of me buy local vegetables, when, and for how much?', 'What is the meaning of local food?'],
          right: 1,
          why: 'It names a reader, an area and three things the page must answer. The other two are too wide or are not about a decision anyone has to make.',
        },
      },
      { say: 'Why include an ordinary grocery store? Without one you cannot say whether the local food costs more or less. It is your baseline.' },
      {
        check: {
          ask: 'Why does the guide list an ordinary grocery store beside the market and the CSA?',
          replies: ['To advertise the store', 'It gives a baseline for comparing prices', 'The law requires it'],
          right: 1,
          why: 'A comparison needs something to compare to. The store’s basket price shows how the local sources stack up.',
        },
      },
      { say: 'Last, the time. Be honest about it, and plan for a little more than you think.' },
      {
        solve: {
          title: 'Time for the facts',
          prompt: 'You will check 6 sources, and each takes about 15 minutes by phone or website. How many hours of work is that in all?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'hours',
          hints: [
            'Minutes in all = 6 × 15.',
            '90 minutes. Divide by 60.',
          ],
          solution: 'Minutes: 6 × 15 = 90. Hours: 90 ÷ 60 = 1.5.',
          after: 'An hour and a half of checking. Add some for travel and for the calls nobody answers, and plan two sittings.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 50 to 140 words: your reader, your area, your six basket items, and the date you will finish.',
          starter: 'I will make a food guide.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Names the reader', uses: 'reader|audience|for my|for a|for me', flags: 'i' },
            { name: 'Names the area', uses: 'miles|zip|county|town|neighborhood|city', flags: 'i' },
            { name: 'Mentions the basket', uses: 'basket|six items|6 items', flags: 'i' },
            { name: 'Gives a finish date', uses: 'by |deadline|within|week|Sunday|Saturday|Friday', flags: 'i' },
          ],
          hints: [
            'Start with the reader and the area in one sentence.',
            'Then list the six basket items and end with the day you will have the finished page.',
          ],
          solution: 'My reader is my cousin, a college student on a tight budget. My guide covers places within 15 miles of our town where she can buy local food, with hours, how to pay and prices. My basket has six items: carrots, apples, eggs, lettuce, potatoes and milk. I will list six sources, including a farmers market, a co-op, a store as a baseline and a food pantry. I will finish the one-page guide by the end of next week.',
          review: 'The professor looks for a clear reader, a limited area, a specific six-item basket and a real finish date.',
          after: 'That is a plan you can carry out. Notice how every vague word became a choice.',
        },
      },
      {
        note: {
          prompt: 'Write your reader and the one question they would ask first.',
          example: 'My roommate: “Where can I get fresh vegetables near campus without a car?”',
        },
      },
      { say: 'Next time you collect the facts. You will need a spreadsheet, a phone and a little courage for the calls.' },
    ],
    recap: [
      'A guide needs one reader, one area and a question the page can answer.',
      'The basket is six everyday items priced in the same unit and quality at every source.',
      'List five or six sources, with a grocery store as a baseline and at least one place that helps with food costs.',
      'Give every source the same columns so they can be compared at a glance.',
    ],
    words: [
      { term: 'basket', means: 'a short fixed list of foods priced the same way in every place' },
      { term: 'baseline', means: 'a usual price or standard to compare other prices to' },
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'source', means: 'a place or person that a fact comes from' },
      { term: 'SNAP', means: 'the federal food assistance program for low-income households' },
    ],
    homework: {
      deed: 'Write your one-page guide plan and start your source sheet',
      how: '1. Write your reader, area and the question your guide answers. 2. Choose six basket items in season near you, each with a unit (per lb, per dozen). 3. List five or six sources, including one market or farm stand, one CSA or co-op, one grocery store and one place that helps with food costs. 4. Make a spreadsheet with the five columns from the lesson. 5. Save it as your project file.',
      link: 'https://www.ams.usda.gov/local-food-directories',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sust302-14',
    title: 'Your project: gather the facts',
    minutes: 14,
    goals: [
      'Collect facts from a website, a call and a visit, and record where each came from',
      'Compare prices fairly by converting them to one unit',
      'Make a short, polite phone call to a seller or market',
    ],
    steps: [
      {
        say: 'Today you collect. The guide is only as good as its facts, so every fact gets written down with where it came from and the date you got it.',
        board: {
          title: 'SUST 302 · Lesson 14: Gather the facts',
          lines: [
            'Three ways to get a fact',
            'Record source and date',
            'Compare prices fairly',
            'A short phone call',
          ],
        },
      },
      {
        say: 'There are three ways to get a fact, and each has a weakness.',
        board: {
          title: 'Three ways to get a fact',
          lines: [
            'Website or social page: fast, but it may be old',
            'Phone or message: current, and you can ask a person',
            'A visit: you see the real prices and labels',
            'Best: two ways for anything a reader will act on',
          ],
        },
      },
      { say: 'Your spreadsheet gets one row per source and two extra columns: where you learned each fact, and the date you checked.' },
      { say: 'Start with the easy facts from websites, then use calls and visits to fill the gaps. You will not ask a question their site answers.' },
      { say: 'Hours and seasons need special care. A market may run Saturdays from May to October, then move indoors or close. Write the season beside the hours.' },
      { say: 'Prices are tricky because sellers use different units. Write the price exactly as shown, then convert it to your basket’s unit.' },
      {
        say: 'A fair comparison follows four rules.',
        board: {
          title: 'Fair price comparison',
          lines: [
            'Same item and the same unit (per lb or per dozen)',
            'Same quality: note organic or not',
            'Divide the price by the weight or the count',
            'Write the store and the date',
          ],
        },
      },
      {
        solve: {
          title: 'Carrots per pound',
          prompt: 'A grocery store sells carrots in a 2 lb bag for $2.50. What is the price per pound?',
          answer: 1.25,
          tolerance: 0.005,
          unit: 'dollars per pound',
          hints: [
            'Price per pound = bag price ÷ pounds in the bag.',
            '2.50 ÷ 2.',
          ],
          solution: 'Price per pound = 2.50 ÷ 2 = $1.25.',
          after: 'A dollar and a quarter a pound. Now a market selling carrots by the bunch is easy to compare.',
        },
      },
      {
        solve: {
          title: 'Eggs per dozen',
          prompt: 'A farm stand sells 18 eggs for $6.00. What is the price per dozen?',
          answer: 4,
          tolerance: 0.005,
          unit: 'dollars per dozen',
          hints: [
            'Find the price of one egg first: 6.00 ÷ 18.',
            'One egg is about $0.333. Multiply by 12.',
          ],
          solution: 'Price per egg: 6.00 ÷ 18 = $0.3333. A dozen is 12 eggs: 0.3333 × 12 = $4.00.',
          after: 'Four dollars a dozen. Converting to a common unit is the heart of a fair comparison.',
        },
      },
      {
        check: {
          ask: 'A market lists strawberries at $5 a pint and a store at $4 for a one-pound box. Why can you not compare them yet?',
          replies: ['A pint and a pound are different units, so convert before comparing', 'Markets and stores cannot be compared', 'Strawberries are always the same price'],
          right: 0,
          why: 'A pint measures volume and a pound measures weight. Find a pounds-per-pint figure or choose one unit for the basket, then compare.',
        },
      },
      { say: 'Now the phone call. Most people are glad to help, and a short, clear call goes a long way.' },
      {
        say: 'A good call has five parts and takes two minutes.',
        board: {
          title: 'A short call script',
          lines: [
            'Say who you are',
            'Say why: a project making a local food guide',
            'Ask three clear questions',
            'Say thank you',
            'Write it down while you talk',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening for a call to a market manager is best?',
          replies: ['“Hi, I’m working on a local food guide for a class. Could I ask three quick questions?”', '“Tell me everything about your market.”', '“Are you the manager? Answer fast, please.”'],
          right: 0,
          why: 'It says who you are, why you are calling and how long it will take. A person can say yes to that.',
        },
      },
      { say: 'When you read labels at a store or stall, write the exact words you see. Then use the three questions from lesson seven on each claim.' },
      { say: 'Be a good guest. Ask a stall holder before you take a photo, never record other shoppers, and ask before you quote a person by name.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your call script',
          kind: 'write',
          prompt: 'Write the words you will say when you call a market manager or farm, in 50 to 120 words. Include who you are, why you call, at least two questions, and a thank you.',
          starter: 'Hello, tell me about your market.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Says why you are calling', uses: 'guide|project|class', flags: 'i' },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Asks about hours, price or payment', uses: 'hours|open|price|SNAP|EBT|pay', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Open with your name and the guide you are making.',
            'Ask two or three short questions, such as the hours, the season and whether they take SNAP or EBT, and end with thanks.',
          ],
          solution: 'Hello, my name is Sam, and I am making a one-page guide to local food for a class project. Do you have two minutes for three quick questions? First, what are your hours, and what months are you open? Second, how can customers pay: cash, card, or SNAP and EBT? Third, may I describe your market in my guide, with your hours and address? Thank you very much. I will send you a copy if you would like one.',
          review: 'The professor looks for who you are, why you are calling, two or three clear questions and a courteous close, in words you could really say aloud.',
          after: 'Good. Read it aloud once before you call. It will feel much less scary.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do you write the source and the date beside every fact?',
          look: ['source', 'date', 'check', 'change'],
          model: 'Prices and hours change, so a fact is only as good as its date. Knowing the source lets me check it again, and it shows my reader and any employer that I did the work carefully.',
        },
      },
      { say: 'Next time you hunt for your own mistakes. Every good guide has some, and the best authors find them first.' },
    ],
    recap: [
      'Collect facts three ways: website, phone and visit; use two for anything a reader will act on.',
      'Record the source and the date beside every fact; hours need the season too.',
      'Compare prices in one unit: divide the price by the weight or count, and note the quality.',
      'A good call says who you are, why you are calling, asks a few clear questions and says thank you.',
    ],
    words: [
      { term: 'source', means: 'where a fact came from' },
      { term: 'unit price', means: 'the price of one pound, one dozen or one other fixed amount' },
      { term: 'convert', means: 'to change a measure into a different unit, such as 18 eggs into dozens' },
      { term: 'season', means: 'the months a market, farm or crop is open or available' },
      { term: 'script', means: 'the words you plan to say, written down first' },
    ],
    homework: {
      deed: 'Collect facts on four sources and price your basket at two',
      how: '1. Using your sheet from lesson 13, fill in hours, season, address and how to pay for at least four sources. 2. Use two ways to get any fact that matters (website, then a call or visit). 3. Price your six basket items at two sources and convert each to the basket’s unit. 4. Write the source and the date beside every fact. 5. Be polite on calls and ask before photographing anything. Save the sheet.',
      link: 'https://www.localharvest.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sust302-15',
    title: 'Your project: check and improve it',
    minutes: 14,
    goals: [
      'Find the common errors in a guide and fix them',
      'Confirm key facts with a second source and work out a price change',
      'Test your page on a real reader and keep a change log',
    ],
    steps: [
      {
        say: 'Today you hunt for your own mistakes. Professionals build a checking step into every job, because a reader acts on what you wrote.',
        board: {
          title: 'SUST 302 · Lesson 15: Check and improve',
          lines: [
            'Where errors hide',
            'A second source',
            'A test with a real reader',
            'The change log',
          ],
        },
      },
      {
        say: 'Mistakes in a guide like yours hide in the same few places.',
        board: {
          title: 'Where errors hide',
          lines: [
            'Old hours or old prices',
            'Mixed units, such as per bag next to per pound',
            '“Local” taken on trust, with no distance',
            'A number typed wrong',
            'A missing way to pay or reach the seller',
          ],
        },
      },
      { say: 'Any fact a reader will act on, such as hours, price or SNAP, gets a second source or a phone call. If the two disagree, ask the person who knows.' },
      { say: 'Read your sheet once from the reader’s side. Pretend you have never heard of any of these places, and ask what you would need to know to go there.' },
      { say: 'When a price differs from your sheet, work out how much it changed. Percent change is the change divided by the old price.' },
      {
        say: 'Here is a worked change.',
        board: {
          title: 'Worked case: a price changed',
          lines: [
            'Your sheet: $3.20 per lb',
            'The farmer says it is $3.50 now',
            'Change = 3.50 − 3.20 = $0.30',
            'Percent change = 0.30 ÷ 3.20 × 100 = about 9.4%',
          ],
        },
      },
      {
        solve: {
          title: 'Eggs went up',
          prompt: 'Your sheet says eggs cost $4.00 a dozen. The seller says they are $4.50 now. By what percent did the price rise?',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Change = 4.50 − 4.00. Divide it by the old price, 4.00.',
            '0.50 ÷ 4.00 = 0.125.',
          ],
          solution: 'Change: 4.50 − 4.00 = $0.50. Percent: 0.50 ÷ 4.00 × 100 = 12.5 percent.',
          after: 'Divide by the old price, not the new one. That is the mistake people make most often with percents.',
        },
      },
      {
        check: {
          ask: 'A website says a market closes at 1 PM. The manager tells you on the phone it closes at noon. What do you do?',
          replies: ['Use the later time to be safe', 'Use the manager’s answer, note the date, and tell them the website seems wrong', 'List both times'],
          right: 1,
          why: 'The person who runs the market knows. Write down the date you asked, and a polite note to them may fix the website for everyone.',
        },
      },
      { say: 'Checking yourself is not enough, because you know what you meant. A real reader shows you what the page actually says.' },
      { say: 'Choose a reader who is a little like the person you wrote for. A friend who likes you too much to complain is a poor test, so ask for honesty.' },
      {
        say: 'Here is the reader test. It takes five minutes.',
        board: {
          title: 'The reader test',
          lines: [
            'Hand over the page and say nothing about it',
            'Ask three questions: hours, price, how to pay',
            'Time them and watch where they pause',
            'Fix what slowed them, not what you like',
          ],
        },
      },
      {
        solve: {
          title: 'Faster to find',
          prompt: 'Your first reader took 90 seconds to find a market’s hours. You want it under 30 seconds. By what percent must the time be cut, to the nearest tenth?',
          answer: 66.7,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'The cut is 90 − 30 seconds.',
            'Divide 60 by the old time, 90.',
          ],
          solution: 'Cut: 90 − 30 = 60 seconds. Percent: 60 ÷ 90 × 100 = about 66.7 percent.',
          after: 'Two thirds. Moving hours into their own table column is a common way to do it.',
        },
      },
      {
        check: {
          ask: 'A reader took 90 seconds to find the hours because they were buried in a long paragraph. What is the best fix?',
          replies: ['Tell readers to read more slowly', 'Add more text so they have all the facts', 'Put hours in a table column labeled Hours'],
          right: 2,
          why: 'Fix the page, not the reader. A labeled column lets an eye jump straight to the answer.',
        },
      },
      { say: 'Keep a change log: what you changed, why, and the date. It is also proof of the work. An employer likes to see that you check and improve.' },
      { say: 'Now practice on someone else’s draft. Spotting errors in a page you did not write is easier, and it trains your eye for your own.' },
      {
        lab: {
          title: 'Review the draft guide',
          at: 1,
          intro: 'Come to the farm map. Leilani has pinned a draft county food guide beside it. Find what is wrong before a reader does.',
          steps: [
            {
              do: 'Read row one',
              ask: 'It lists carrots at “$2.50” at a market and “$1.40 per lb” at a store. What is wrong?',
              replies: ['The units are not the same, so they cannot be compared', 'The store is too cheap to be true', 'Nothing is wrong'],
              right: 0,
              why: 'The market price has no unit. It might be per bunch or per bag. A guide must give both in the same unit.',
            },
            {
              do: 'Read row two',
              see: 'Market hours say “Saturday 8–1.” There is no season, and no date checked. The market is open only from May to October.',
            },
            {
              do: 'Fix row two',
              ask: 'What is the best fix for row two?',
              replies: ['Add the season, May to October, and the date you confirmed it', 'Delete the row', 'Leave it because Saturday is clear enough'],
              right: 0,
              why: 'A reader who goes in March would find the market closed. The season and the date checked prevent that.',
            },
            {
              do: 'Read row three',
              ask: 'A farm stand says “local lettuce” with no distance or location. What should the guide add?',
              replies: ['Nothing; local is clear enough', 'How far away the farm is, and how you know', 'A different color for the word local'],
              right: 1,
              why: 'Local has no single legal meaning on most labels. A distance and a source make the claim something a reader can use.',
            },
          ],
          record: 'In your own words: which of the three errors is the one you are most likely to make in your own guide?',
          after: 'That is a careful review. The best proofreaders ask a question about every line.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your “how I checked” note',
          kind: 'write',
          prompt: 'Write a short note for the bottom of your guide, in 40 to 110 words, saying how you checked it: your sources, one fact you confirmed a second way, and one thing you fixed.',
          starter: 'I checked it.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says how the facts were checked', uses: 'second source|called|phone|asked|visited|website', flags: 'i' },
            { name: 'Gives a number or a date', uses: '\\d', flags: '' },
            { name: 'Names something that was fixed', uses: 'changed|fixed|corrected|updated', flags: 'i' },
          ],
          hints: [
            'Say which facts you checked and by what means: a call, a visit, a website.',
            'Name one thing you corrected, and give the date you checked.',
          ],
          solution: 'I checked this guide on May 4. I confirmed each market’s hours by phone or on its own website, and I priced the six basket items myself at two stores. I called the manager of the Saturday market to confirm its season, and I corrected the hours that an older website listed wrongly. I also changed the carrot price to a price per pound so it compares fairly. Please tell me if you spot anything that has changed.',
          review: 'The professor looks for plain statements of how the facts were checked, a date, and an honest account of one correction.',
          after: 'Good. A note like this tells a reader the guide is careful, and invites them to help keep it right.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do you test your guide on a real reader instead of only rereading it yourself?',
          look: ['reader', 'know', 'confuse', 'fix'],
          model: 'I know what I meant, so my own eyes skip over problems. A real reader shows me where the page is unclear or slow, and I can fix exactly that.',
        },
      },
      { say: 'Next, the last lesson: you finish the page, share it, and learn to say what you did on a résumé and in an interview.' },
    ],
    recap: [
      'Errors hide in old hours and prices, mixed units, unchecked “local” claims, typos and missing ways to pay.',
      'Confirm any fact a reader will act on with a second source; when two disagree, ask the person who knows.',
      'Percent change = change ÷ old value × 100. Divide by the old value, not the new.',
      'Test the page on a real reader, fix what slowed them, and keep a dated change log.',
    ],
    words: [
      { term: 'second source', means: 'a different place or person that confirms a fact' },
      { term: 'percent change', means: 'the change divided by the old value, times 100' },
      { term: 'reader test', means: 'watching a real person use your page without your help' },
      { term: 'change log', means: 'a list of what you changed, why and when' },
      { term: 'proofread', means: 'to read carefully for mistakes before others see it' },
    ],
    homework: {
      deed: 'Check your guide, test it on a reader and keep a change log',
      how: '1. Re-check hours, season and the payment method for every source with a second source, such as a call. 2. Fix any mixed units. 3. Give your draft to one person and ask the three reader-test questions; time them. 4. Make at least five changes. 5. Write a change log: what changed, why, the date. Save the log with your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sust302-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Finish a one-page guide that someone else can use',
      'Share it with real people and plan to keep it up to date',
      'Describe the project on a résumé and in a 60-second interview story',
    ],
    steps: [
      {
        say: 'Today you finish. A guide is done when somebody else can use it without you in the room. Then you show it, and you learn to say what you did.',
        board: {
          title: 'SUST 302 · Lesson 16: Finish and show',
          lines: [
            'The one-page layout',
            'Sharing it, and keeping it fresh',
            'Résumé and portfolio',
            'A 60-second story and next steps',
          ],
        },
      },
      {
        say: 'Here is a layout that works. Keep it to a single page.',
        board: {
          title: 'The one-page layout',
          lines: [
            'Title, and who the guide is for',
            'A table: source, hours, how to pay, basket price',
            'A small “how to read labels” box, three lines',
            'A list of places that help with food costs',
            'The date checked, and how to reach you',
          ],
        },
      },
      { say: 'Always put the date on it. Prices and hours change, so a dated page is honest, and an undated one is a trap.' },
      { say: 'Write it for the reader you chose in lesson thirteen. If a line does not help them, cut it. A short page is a page people read.' },
      { say: 'Now share it. Give a copy to three people who might use it, tell them it is a first version, and ask them to tell you what is wrong.' },
      { say: 'Offer a copy to the places you called, too. Share only what is already public, and ask first before you name or quote any person.' },
      { say: 'Keep a copy and plan to refresh it each season. Markets open and close, and a guide that is rechecked twice a year stays useful.' },
      {
        say: 'Now to say what you did. A résumé line is short and starts with a strong verb.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Start with a verb: Researched, Compiled, Compared',
            'Say what you made and for whom',
            'Use your real numbers: sources, prices, people',
            'In a portfolio, attach or link the page',
          ],
        },
      },
      { say: 'Be exact and honest. If you checked five sources, write five. A true small number beats an inflated big one, and an interviewer may ask you about it.' },
      {
        check: {
          ask: 'Which résumé line is strongest for this project?',
          replies: ['Responsible for local food stuff', 'Compiled a one-page guide to 6 local food sources and confirmed hours and prices by phone', 'Helped with food'],
          right: 1,
          why: 'It begins with a verb and says what was made, how many sources and how the facts were checked. The others say almost nothing.',
        },
      },
      { say: 'In an interview someone may say, “Tell me about a project.” You need a short story, about a minute long.' },
      {
        say: 'Use four beats, in this order.',
        board: {
          title: 'A 60-second story',
          lines: [
            'The problem: why you made it',
            'What you did: the steps, with one number',
            'The result: who used it, what they said',
            'What you learned, or would do next',
          ],
        },
      },
      {
        check: {
          ask: 'In a 60-second project story, which beat comes last?',
          replies: ['The problem you started with', 'Your full name and address', 'What you learned or would do next'],
          right: 2,
          why: 'Ending on what you learned shows growth, and gives the interviewer an easy question to follow up on.',
        },
      },
      { say: 'What next? Volunteer at a farmers market or a food pantry, visit your county extension office, or join a local farm to school or food policy group.' },
      { say: 'In this school, AGSC 302 looks at the policy and programs behind food, and the capstone in AGSC 303 builds a whole plan for a farm.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your guide project, 20 to 45 words, starting with a past-tense verb and using a real number.',
          starter: 'Responsible for food stuff.',
          tests: [
            { name: 'Between 20 and 45 words', words: [20, 45] },
            { name: 'Starts with a past-tense verb', uses: '^\\s*[A-Z][a-z]+ed\\b', flags: '' },
            { name: 'Uses a number', uses: '\\d', flags: '' },
            { name: 'Does not say “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Researched, Compiled or Compared.',
            'Say what you made, how many sources it covers, and how you checked it.',
          ],
          solution: 'Researched and compiled a one-page local food guide covering 6 sources within 15 miles, comparing a six-item basket and confirming hours and payment options by phone.',
          review: 'The professor looks for a strong verb, a clear product, real numbers and honesty about the scale of the work.',
          after: 'That line could go on a résumé today. Change the numbers to your own.',
        },
      },
      {
        code: {
          title: 'Write your 60-second story',
          kind: 'write',
          prompt: 'Write what you would say in an interview about your guide project, in 70 to 140 words. Cover the problem, what you did, a result and what you learned.',
          starter: 'I made a guide.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Speaks in the first person', uses: '\\bI\\b', flags: '' },
            { name: 'Names the guide', uses: 'guide', flags: 'i' },
            { name: 'Uses a number', uses: '\\d', flags: '' },
            { name: 'Says what you learned or would do next', uses: 'learned|next time|would', flags: 'i' },
          ],
          hints: [
            'Open with the problem: why you made the guide.',
            'Include one number, one result, and end with what you learned.',
          ],
          solution: 'I noticed that my cousin did not know where to buy fresh local food on a student budget. So I made a one-page guide to 6 sources within 15 miles, with hours, how to pay and the price of a six-item basket. I confirmed the key facts by phone and tested the page on two readers. My cousin used it to find a Saturday market that takes SNAP. What I learned is that a guide is only useful if it is checked and dated, and next time I would add a map.',
          review: 'The professor looks for the four beats in order, a real number, a result for a real person and a reflective ending, in natural spoken words.',
          after: 'Read that aloud twice, and it becomes something you can say without notes.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you will do in the next month to keep learning about local food, and who or what could help.',
          example: 'Volunteer one Saturday at the farmers market, and ask the manager how vendors are chosen.',
        },
      },
      { say: 'That is your project, and it is yours to keep. You did what people in this field do for a living: found the facts, checked them and told people.' },
    ],
    recap: [
      'A finished guide is one page, dated, written for one reader, with a table, a label box, a help list and contact.',
      'Share it with three people, ask for corrections, share only public facts, and refresh it each season.',
      'A strong résumé line starts with a verb and uses your real numbers; be exact and honest.',
      'A 60-second story has four beats: the problem, what you did, the result, and what you learned or would do next.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé bullet', means: 'one short line on a résumé describing something you did' },
      { term: 'extension office', means: 'a local office of the land-grant university that gives farm and food advice' },
      { term: 'food policy council', means: 'a local group that works on the food system of a town or county' },
      { term: 'refresh', means: 'to recheck and update a guide so its facts stay true' },
    ],
    homework: {
      deed: 'Finish your guide, share it with three people and write your résumé line',
      how: '1. Put your guide on one page with the layout from the lesson, including the date checked and your contact. 2. Share it with three people and ask each to tell you one thing to fix. 3. Make those fixes. 4. Write your résumé line and your 60-second story, using your real numbers. 5. Save the final page, the change log and the line together in one folder.',
      link: 'https://www.feedingamerica.org/find-your-local-foodbank',
    },
  },
];

export const EXAM = [
  {
    ask: 'A farmer moves from selling through a distributor to selling directly at a farmers market. What is the most likely trade-off?',
    replies: ['A larger share of the sale price, but more work selling', 'A smaller share of the price and less work', 'Lower prices and more work', 'No change in either'],
    right: 0,
    why: 'Direct sales keep more of the price with the farm, but the farmer now does the selling the middlemen used to do.',
  },
  {
    ask: 'Members of a CSA pay in spring. Midsummer hail ruins the tomatoes. What does the CSA model say happens?',
    replies: ['The farm must refund the full share', 'Members share the shortfall and eat what the farm does produce', 'The farm buys tomatoes from a grocery', 'The share price drops on its own'],
    right: 1,
    why: 'A CSA share is a share of the harvest, good or bad. Members take part of the risk in exchange for fresh food and a known farm.',
  },
  {
    ask: 'Which business is owned by the people who use it, and usually run on one member, one vote?',
    replies: ['A food hub run for profit', 'A chain grocery', 'A farmers market stall', 'A cooperative'],
    right: 3,
    why: 'A co-op belongs to its members, whether shoppers (consumer co-op) or farmers (producer co-op), usually one member one vote.',
  },
  {
    ask: 'A school wants carrots from several small farms but only one weekly delivery and one invoice. What fits?',
    replies: ['Each farm delivering separately', 'A student driving to farms', 'A food hub that collects, delivers and bills once', 'A grocery chain only'],
    right: 2,
    why: 'Aggregating and delivering for many farms is the hub’s whole purpose. It lets institutions buy local without managing many suppliers.',
  },
  {
    ask: 'A hub pays farms $2.00 per lb, has costs of $0.40 per lb and sells for $2.60. It sells 3,000 lb. How much does it keep?',
    replies: ['$1,200', '$300', '$600', '$2,400'],
    right: 2,
    why: 'Per pound: 2.60 − 2.00 − 0.40 = $0.20. Over 3,000 lb: 0.20 × 3,000 = $600.',
  },
  {
    ask: 'Which of these is a regulated, inspected standard rather than a plain marketing word?',
    replies: ['The USDA Organic seal', '“Natural” on a jar of sauce', '“Farm fresh” on a box', '“Local” on a milk carton'],
    right: 0,
    why: 'The USDA Organic seal rests on federal rules and annual inspection by an accredited certifier. The others are loose terms or claims.',
  },
  {
    ask: 'A farm sells $60,000 a year of vegetables grown without synthetic pesticides but has no certification. What may its sign say?',
    replies: ['“Certified organic”', '“Organic”, if it follows the rules', '“USDA Organic”', 'What it does, such as “grown without synthetic pesticides”, and that it is not certified'],
    right: 3,
    why: 'Over $5,000 in organic sales, the word organic needs certification. Plain, honest description of practices is allowed.',
  },
  {
    ask: 'Eggs are labeled “cage-free.” What do you know?',
    replies: ['The hens had pasture and sunshine', 'The hens were not kept in cages, though they may be indoors', 'The hens are organic', 'The eggs are local'],
    right: 1,
    why: 'Cage-free addresses cages only. Pasture, organic or local would each need a different claim or certification.',
  },
  {
    ask: 'A bakery has 100 lb of safe, unsold bread. By EPA’s Wasted Food Scale, what is the best choice?',
    replies: ['Donate it to feed people', 'Compost it', 'Send it to a landfill', 'Burn it for fuel'],
    right: 0,
    why: 'Feeding people ranks above animal feed, compost and landfill. Good Samaritan law protects good-faith donors.',
  },
  {
    ask: 'A store donates 480 lb of food a week to a food bank. At 1.2 lb per meal, how many meals is that?',
    replies: ['576', '400', '600', '1,200'],
    right: 1,
    why: '480 ÷ 1.2 = 400 meals. Dividing by 1.2 converts pounds into meals.',
  },
  {
    ask: 'A farm sells 60 lb of squash at a market for $3.00 per lb, pays a $15 fee and spends 4 hours on the sale. What is its net income per hour?',
    replies: ['$45.00', '$180.00', '$41.25', '$165.00'],
    right: 2,
    why: 'Revenue is 60 × 3.00 = $180. Minus the $15 fee is $165. Divide by 4 hours: 165 ÷ 4 = $41.25.',
  },
  {
    ask: 'A CSA’s season costs $15,000, including the farmer’s wage, and a share sells for $500. How many members does it need to break even?',
    replies: ['30', '300', '75', '7.5'],
    right: 0,
    why: 'Break-even members = season cost ÷ share price = 15,000 ÷ 500 = 30. A real farm would want a cushion above that.',
  },
  {
    ask: 'A cereal says “Made with organic oats” and is about 75% organic ingredients. Which statement is true?',
    replies: ['It may carry the USDA Organic seal', 'It may be labeled “100% organic”', 'It must be certified “organic” to be sold', 'It may name the organic ingredient but may not carry the seal'],
    right: 3,
    why: '“Made with organic” needs at least 70% organic ingredients, but the seal is for products with at least 95% organic ingredients.',
  },
  {
    ask: 'A food bank receives 2,400 lb of vegetables. Using 1.2 lb per meal, how many meals is that?',
    replies: ['2,880', '2,000', '1,200', '4,800'],
    right: 1,
    why: 'Meals = pounds ÷ 1.2 = 2,400 ÷ 1.2 = 2,000. Multiplying would report more meals than the food can make.',
  },
  {
    ask: 'A market matches SNAP produce spending dollar for dollar, up to $20 a day. A shopper spends $15 of SNAP on produce. How much produce money does she have in all?',
    replies: ['$15', '$20', '$35', '$30'],
    right: 3,
    why: 'The match is $15, below the $20 cap. Total produce money = 15 + 15 = $30.',
  },
  {
    ask: 'At a producer-only market, a vendor’s sign says “from our farm” on oranges, though the county grows none. What is the manager’s best first step?',
    replies: ['Read the written rule together, ask where the fruit is grown and offer a farm visit', 'Ban the vendor in front of customers', 'Ignore it to avoid trouble', 'Post a warning about him'],
    right: 0,
    why: 'Start with the written rule and a private, fair conversation. A farm visit settles it. Public scenes and silence both damage trust.',
  },
  {
    ask: 'A market booth gave out $500 in SNAP tokens and vendors have turned in $440. What should the manager do about the $60?',
    replies: ['Pay vendors an extra $60', 'Keep the $60 for the market', 'Record it as tokens still out, check next week, and look into it if the gap keeps growing', 'Delete the token log'],
    right: 2,
    why: 'Tokens can be spent over several weeks, so a small gap is normal. A manager records it, rechecks, and investigates a gap that keeps growing.',
  },
  {
    ask: 'A school district wants local apples. What should a food hub coordinator write first so that farms can give a quote?',
    replies: ['A press release', 'A specification: item, pack, quantity, delivery and price', 'A list of every farm in the state', 'A thank-you card'],
    right: 1,
    why: 'A farm cannot price “some apples.” A spec gives the item, case size, weekly quantity, delivery and price in plain terms.',
  },
  {
    ask: 'Your local food guide lists a market’s hours from its website. What should you do before relying on them?',
    replies: ['Confirm them with a second source, such as a phone call to the manager', 'Nothing; a website is always right', 'Round the hours to the nearest hour', 'Delete the hours'],
    right: 0,
    why: 'Hours change by season, and websites go stale. A second source on any fact a reader will act on is basic checking.',
  },
  {
    ask: 'Which résumé line is strongest for a project that made a local food guide?',
    replies: ['Responsible for a local food guide', 'Did a project about food', 'Compiled a one-page guide to 6 local food sources and confirmed hours and prices by phone', 'Helped people eat better'],
    right: 2,
    why: 'It starts with a verb and says what was made, how many sources, and how the facts were checked. The others are vague.',
  },
];
