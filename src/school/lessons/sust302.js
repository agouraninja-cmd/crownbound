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
];
