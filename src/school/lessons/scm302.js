// SCM 302 — Procurement & Supplier Management. Professor Ezekiel Mwangangi, the
// Warehouse (the Guild Hall, Goldmark). How a company buys: make or buy and the
// choice of suppliers (a weighted scorecard), preparing a negotiation (interests,
// BATNA, the zone of agreement) and the contract's terms (payment terms such as
// 2/10 net 30), total cost of ownership (landed cost, hidden costs, lifecycle
// cost), and supplier performance (on-time-in-full, parts per million) and
// ethics (codes of conduct, audits). Recurring numbers:
//   Make or buy: tooling $20,000, make $4, buy $6 → break-even 10,000 units.
//   Scorecard 40/35/25: A = 9, 6, 7 → 7.45; B = 6, 9, 8 → 7.55 (the lab).
//   Negotiation: buyer's walk-away $50 + $2 switching = $52; seller's floor $46.
//   TCO per unit: P 12.80 against Q 11.50; the lamp 10.64.
// Its stations: 0 the demonstration table (the negotiation cards), 1 the crates
// and pallets (Hadiza: two suppliers' sample cartons; two pallets), 2 the manifest
// desk (Marcus: a supplier's audit file). SCM 301 covers the chain end to end and
// its metrics, risk and resilience; SCM 303 the movement and holding of goods;
// IB 301 the contract abroad. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'scm302-1',
    title: 'Sourcing: make, buy and choose suppliers',
    minutes: 13,
    goals: [
      'Decide whether to make or buy an item by finding the break-even volume',
      'Compare suppliers with a weighted scorecard',
      'Choose between single, dual and multiple sourcing',
    ],
    steps: [
      {
        say: 'Welcome back to the Warehouse. Until now you studied how goods move. Today we start on how a company decides what to buy, and from whom.',
        board: {
          title: 'SCM 302 · Lesson 1: Sourcing',
          lines: [
            'Sourcing: deciding where an item comes from',
            'First question: make it or buy it?',
            'Second question: buy it from whom?',
            'Today: break-even, strategies, the scorecard',
          ],
        },
      },
      { say: 'Here is why buyers matter. A manufacturer often spends half or more of every sales dollar on what it buys. That is where the money is.' },
      {
        say: 'Say a company sells $100 and keeps $10. It spends $60 on purchases. Watch what a small saving there does compared with selling more.',
        board: {
          title: 'A saved dollar versus a sold dollar',
          lines: [
            'Sales $100 · purchases $60 · other costs $30 · profit $10',
            'Save 5% on purchases: $3 saved, profit becomes $13',
            'That is 30% more profit from a 5% saving',
            'To earn $3 by selling, at a 10% margin, you need $30 more sales',
          ],
        },
      },
      { say: 'A saved dollar goes straight to profit. A sold dollar only brings the cents left after its costs. That is why the Warehouse teaches buying.' },
      { say: 'Before you pick a supplier, ask a harder question. Should we buy this at all, or make it ourselves? That is the make-or-buy decision.' },
      {
        say: 'Companies make what is core: the part that makes the product special, or that they must keep secret. They buy what others do better or cheaper.',
        board: {
          title: 'Make or buy: break-even',
          lines: [
            'Make: tooling $20,000 a year + $4 a unit',
            'Buy: $6 a unit',
            'Break-even = 20,000 ÷ (6 − 4) = 10,000 units',
            '8,000 units: make $52,000, buy $48,000: buy',
            '12,000 units: make $68,000, buy $72,000: make',
          ],
        },
      },
      { say: 'Making has a fixed cost, so it only pays when the volume is big enough to spread it. Below the break-even you buy. Above it you make.' },
      {
        check: {
          ask: 'A bakery’s secret glaze is the reason customers come. A glaze maker offers it cheaper. Should the bakery make or buy the glaze?',
          replies: [
            'Buy it: the cheaper price always wins',
            'Make it: it is the core of the product and the secret is the edge',
            'Buy it: bakeries should never make ingredients',
          ],
          right: 1,
          why: 'The glaze is what the bakery is known for. Buying means handing the recipe to someone else. Make what makes you special, buy the rest.',
        },
      },
      {
        say: 'Now suppose you will buy. There are three sourcing strategies, and each trades one thing for another.',
        board: {
          title: 'How many suppliers?',
          lines: [
            'Single source: one supplier. Close bond; one failure stops you.',
            'Dual source: two. A backup, some leverage.',
            'Multiple: many. Most choice and leverage, more work each.',
          ],
        },
      },
      { say: 'Many buyers split the volume, say 70 and 30, between two suppliers. The smaller one is a live backup, and the bigger one knows it has a rival.' },
      {
        check: {
          ask: 'Your only supplier of a vital part has a fire and cannot ship for two months. Which earlier choice would have protected you?',
          replies: [
            'A longer contract with that supplier',
            'A lower price from that supplier',
            'A qualified second supplier taking part of the volume',
          ],
          right: 2,
          why: 'A second source that already knows your part can ramp up. A longer contract or a lower price from the same supplier does nothing about a fire.',
        },
      },
      {
        say: 'To compare suppliers fairly, use a scorecard. List what matters, give each a weight, score each supplier, multiply and add.',
        board: {
          title: 'The weighted scorecard',
          lines: [
            'Weights: price 50% · quality 30% · delivery 20%',
            'Supplier C scores 8, 7, 5: 4.0 + 2.1 + 1.0 = 7.1',
            'Supplier D scores 6, 9, 8: 3.0 + 2.7 + 1.6 = 7.3',
            'D wins, though C is cheaper',
          ],
        },
      },
      { say: 'The weights are your strategy. A medical-device maker puts quality first. A fashion buyer who needs speed weights delivery higher.' },
      { say: 'Setting weights first matters. If you score first, it is easy to nudge the weights until your favorite wins.' },
      {
        lab: {
          title: 'Two suppliers, one sample each',
          at: 1,
          intro: 'Come over to the crates. Hadiza pulled fifty cartons from each supplier’s latest delivery. We are going to score them.',
          steps: [
            {
              do: 'Open Supplier A’s sample',
              see: 'A is the cheaper supplier. Of 50 cartons, 6 had a problem: 4 were dented and 2 held the wrong count. Hadiza notes A arrived two days late.',
            },
            {
              do: 'Open Supplier B’s sample',
              see: 'B charges more. Of 50 cartons, only 1 was dented and every count was right. B arrived on the promised day.',
            },
            {
              do: 'Work out A’s problem rate',
              ask: 'What share of A’s sampled cartons had a problem?',
              replies: ['6%', '12%', '8%'],
              right: 1,
              why: '6 of 50 is 6 ÷ 50 = 0.12, or 12%. B’s rate is 1 of 50, which is 2%.',
            },
            {
              do: 'Score both on the sheet',
              ask: 'Weights: price 40%, quality 35%, delivery 25%. A scores 9, 6, 7. B scores 6, 9, 8. Whose total is higher?',
              replies: ['A, with 7.45', 'B, with 7.55', 'They tie at 7.5'],
              right: 1,
              why: 'A: 3.6 + 2.1 + 1.75 = 7.45. B: 2.4 + 3.15 + 2.0 = 7.55. B wins narrowly, even though A is cheaper.',
            },
            {
              do: 'Read what a close score means',
              see: 'Hadiza taps the sheet: 7.45 against 7.55 is close. A close score is a reason to look harder, not to flip a coin.',
            },
          ],
          record: 'In your own words: why is the cheapest supplier not always the best one?',
          after: 'That is a real supplier comparison. Buyers do it on a spreadsheet, but it starts with a sample on a pallet.',
        },
      },
      { say: 'When the score is close, go and look. Visit the plant, call two of its customers, check its finances and run a small trial order first.' },
      {
        solve: {
          title: 'Make or buy: the break-even',
          prompt: 'A firm can buy a part for $6 each, or make it with $18,000 a year of tooling and $3 a unit to make. At how many units a year do making and buying cost the same?',
          answer: 6000,
          unit: 'units',
          hints: [
            'Each part made saves you the difference between the buy price and the making cost. How much is that per unit?',
            'The saving is 6 − 3 = $3 a unit. The tooling is $18,000. How many $3 savings pay for it?',
          ],
          solution: 'Saving per unit made = 6 − 3 = $3. Break-even = fixed cost ÷ saving = 18,000 ÷ 3 = 6,000 units. Above that, make; below it, buy.',
          after: 'And that is the logic behind every factory’s make-or-buy list.',
        },
      },
      {
        note: {
          prompt: 'Think of something you buy again and again. Write down how you choose where to buy it, and which criteria you really use.',
          example: 'Coffee: price 30%, taste 50%, distance 20%.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: decide make or buy by the break-even, then choose with a weighted scorecard whose weights you set first.' },
    ],
    recap: [
      'A dollar saved in purchasing goes straight to profit, so buying has a big effect on earnings.',
      'Make-or-buy break-even = fixed cost ÷ (buy price − variable cost to make). Make above it, buy below.',
      'Single, dual and multiple sourcing trade price and closeness against the risk of one failure.',
      'A weighted scorecard compares suppliers fairly, but set the weights first and look closely when scores are near.',
    ],
    words: [
      { term: 'sourcing', means: 'deciding where an item comes from and choosing the suppliers' },
      { term: 'make or buy', means: 'the choice between producing an item yourself or buying it from a supplier' },
      { term: 'break-even', means: 'the volume at which two options cost the same' },
      { term: 'single sourcing', means: 'buying an item from one supplier only' },
      { term: 'dual sourcing', means: 'buying an item from two suppliers' },
      { term: 'scorecard', means: 'a table of criteria, weights and scores used to compare suppliers' },
    ],
    homework: {
      deed: 'Score three real options for something you buy, with weights',
      how: 'Pick something you buy often or soon: a phone plan, groceries, a laptop. Choose three options. On paper, list four criteria (price, quality, convenience and one of your own), give weights that add to 100%, score each option 1 to 10, multiply and add. Write which wins and whether the winner surprised you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'scm302-2',
    title: 'Negotiation and contracts',
    minutes: 13,
    goals: [
      'Prepare a negotiation with interests, a BATNA and a zone of agreement',
      'Trade concessions instead of giving up price alone',
      'Work out what payment terms such as 2/10 net 30 are worth',
    ],
    steps: [
      {
        say: 'Today we negotiate. Most people think it is a talent for talking. It is mostly preparation done before anyone sits down.',
        board: {
          title: 'SCM 302 · Lesson 2: Negotiation',
          lines: [
            'Interests: what each side really needs',
            'BATNA: your best alternative if talks fail',
            'ZOPA: the prices both sides could accept',
            'Contracts and payment terms: what gets written down',
          ],
        },
      },
      { say: 'Start with interests. A position is what someone says: “I want $50.” An interest is why: “I must hold my margin on this contract.”' },
      { say: 'Two sides can fight forever over positions and still have interests that fit together. A buyer who needs speed may pay more for fast delivery.' },
      { say: 'Your strongest tool is not a clever line. It is a good alternative. Negotiators call it the BATNA: the best alternative to a negotiated agreement.' },
      {
        check: {
          ask: 'A buyer has a firm quote of $50 a unit from a second supplier. What does that quote do for the talk with the first supplier?',
          replies: [
            'Nothing: only the first supplier’s offer counts',
            'It forces the buyer to accept $50 from the first supplier',
            'It sets a walk-away point and gives the buyer leverage',
          ],
          right: 2,
          why: 'The quote is the buyer’s BATNA. It says what the buyer gets if the talk fails, so the buyer can say no to a worse deal and mean it.',
        },
      },
      {
        say: 'Now put numbers on it. Your BATNA sets your walk-away price. The overlap between two sides’ walk-away prices is the zone of agreement, the ZOPA.',
        board: {
          title: 'The zone of agreement',
          lines: [
            'Buyer: a second supplier quotes $50 + $2 a unit to switch',
            'Buyer’s walk-away: $50 + $2 = $52',
            'Seller’s floor: $46 (its alternative buyer pays that)',
            'ZOPA: $46 to $52. Any price there beats walking away.',
            'No overlap, no deal',
          ],
        },
      },
      { say: 'Notice the switching cost raised the buyer’s walk-away price. A good BATNA counts every cost of using it, not only the quoted price.' },
      {
        lab: {
          title: 'The two cards',
          at: 0,
          intro: 'Come to the demonstration table. I have a buyer’s card and a seller’s card, face down. We will find the zone of agreement.',
          steps: [
            {
              do: 'Turn over the buyer’s card',
              see: 'The buyer needs 10,000 lamps a year. A second supplier quotes $50 each, but switching tooling would cost the buyer $2 more on every lamp.',
            },
            {
              do: 'Turn over the seller’s card',
              see: 'The seller makes each lamp for $41 and will not sell below $46. Another customer would take the capacity at $46.',
            },
            {
              do: 'Find the buyer’s walk-away price',
              ask: 'Above what price should the buyer walk away?',
              replies: ['$50', '$46', '$52'],
              right: 2,
              why: 'The alternative costs $50 plus $2 to switch, so $52 a lamp. Any price above that is worse than walking away.',
            },
            {
              do: 'Mark the zone on the table',
              ask: 'Which prices are inside the zone of agreement?',
              replies: ['$46 to $52', '$41 to $50', '$50 to $52'],
              right: 0,
              why: 'The seller will accept $46 or more. The buyer will pay $52 or less. The overlap is $46 to $52.',
            },
            {
              do: 'Let the buyer open at $44',
              see: 'The seller shakes its head: $44 is below its floor of $46, so it can never be a deal. An opening far outside the zone, with no reason behind it, can sour the talk.',
            },
            {
              do: 'Settle at $49',
              ask: 'The two settle at $49. Who got more of the $6 zone?',
              replies: ['The seller got more', 'The buyer got more', 'Each got $3, an even split'],
              right: 2,
              why: 'The seller gained 49 − 46 = $3 over its floor. The buyer saved 52 − 49 = $3 under its limit. An even split of the $6.',
            },
          ],
          record: 'In your own words: why did the buyer’s walk-away price rise above the other supplier’s $50 quote?',
          after: 'Real talks hide the cards. Your job is to estimate theirs, and to know your own cold.',
        },
      },
      {
        say: 'Price is not the only thing on the table. Trade concessions that cost you little and are worth much to them, and the other way round.',
        board: {
          title: 'More than price',
          lines: [
            'Volume: a bigger yearly commitment for a lower price',
            'Payment: a faster or slower payment',
            'Delivery: dates, who pays freight, a stocking site',
            'Contract length and flexibility to change volume',
            'Never give a concession for nothing',
          ],
        },
      },
      {
        check: {
          ask: 'The supplier will not go below $50 a unit. Which move could still make the deal better for both?',
          replies: [
            'Offer a larger yearly volume in return for a lower price',
            'Raise your own opening offer to show goodwill',
            'Stop talking until they call you',
          ],
          right: 0,
          why: 'A bigger, steadier order is worth something to the supplier, so a price break can be traded for it. That creates value instead of just splitting it.',
        },
      },
      {
        say: 'A deal needs a contract, and a contract is for the day things go wrong. These are the terms to read before signing.',
        board: {
          title: 'What a supply contract settles',
          lines: [
            'Price, and how it may change · quantity: minimum and maximum',
            'Specifications and the quality test; warranty',
            'Delivery dates, and who bears the freight risk',
            'Payment terms and penalties for late or short delivery',
            'How either side can end it; confidentiality; disputes',
          ],
        },
      },
      { say: 'Contract types differ in who carries risk. A fixed-price contract makes the supplier carry cost surprises. Cost-plus makes the buyer carry them.' },
      { say: 'Always have a lawyer read a contract before you sign. What counts as a valid term differs by state and country. This lesson is not legal advice.' },
      {
        say: 'Last, payment terms. “2/10 net 30” means: take 2% off if you pay within 10 days, or pay the full amount by day 30.',
        board: {
          title: 'The cost of skipping a discount',
          lines: [
            'Invoice $50,000 on 2/10 net 30',
            'Pay on day 10: $49,000. Pay on day 30: $50,000.',
            'Skipping costs $1,000 to borrow $49,000 for 20 days',
            '(2 ÷ 98) × (365 ÷ 20) = 37.2% a year',
          ],
        },
      },
      { say: 'That is a very expensive loan. A company that can borrow at 8% should take the discount nearly every time.' },
      {
        solve: {
          title: 'What does 1/10 net 30 really cost?',
          prompt: 'Terms are 1/10 net 30. Skipping the 1% discount means paying 20 days later. What is that worth as a yearly rate, in percent? Use 365 days a year. Round to one decimal.',
          answer: 18.4,
          tolerance: 0.2,
          unit: '% a year',
          accept: ['18.4%', '18.43'],
          hints: [
            'Per $100 of invoice, paying early costs $99, so skipping costs $1 on $99 for 20 days. What is 1 ÷ 99?',
            '1 ÷ 99 = 1.0101% for 20 days. There are 365 ÷ 20 = 18.25 such periods in a year. Multiply.',
          ],
          solution: 'Cost for 20 days = 1 ÷ 99 = 1.0101%. Periods a year = 365 ÷ 20 = 18.25. Yearly rate = 1.0101% × 18.25 ≈ 18.4%.',
          after: 'Even a 1% discount is worth more than most loans cost. That is why buyers watch the terms.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a BATNA, and why does a good one change how you negotiate?',
          look: ['alternative', 'walk away', 'leverage', 'fails'],
          model: 'A BATNA is the best thing you can do if the negotiation fails. A strong one lets you walk away from a bad deal, so the other side cannot push you past your limit.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: know your interests, your BATNA and the zone, trade more than price, and read the terms.' },
    ],
    recap: [
      'An interest is why you want something. Talks improve when each side learns the other’s interests.',
      'Your BATNA is your best alternative if talks fail, with every cost of using it counted. It sets your walk-away price.',
      'The ZOPA is the overlap between both sides’ walk-away prices. No overlap means no deal.',
      'Terms matter as much as price. With 2/10 net 30, skipping the discount costs about 37% a year.',
    ],
    words: [
      { term: 'interest', means: 'the real need behind what someone asks for' },
      { term: 'BATNA', means: 'best alternative to a negotiated agreement: what you do if talks fail' },
      { term: 'walk-away price', means: 'the worst price you would still accept, set by your BATNA' },
      { term: 'ZOPA', means: 'zone of possible agreement: the range both sides would accept' },
      { term: 'payment terms', means: 'when and how the buyer pays, such as 2/10 net 30' },
      { term: 'fixed-price contract', means: 'a contract where the price stays set, so the supplier bears cost surprises' },
      { term: 'cost-plus contract', means: 'a contract paying the supplier’s cost plus an agreed margin, so the buyer bears cost surprises' },
    ],
    homework: {
      deed: 'Write a one-page prep sheet for a real negotiation and try it',
      how: 'Pick something real you could negotiate: a phone or internet bill, a lease, a used item. Write: your interests, your BATNA and walk-away, your guess at theirs, your opening and three concessions you could trade. Then actually ask for a better price or term, and write down what happened.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'scm302-3',
    title: 'Total cost of ownership',
    minutes: 13,
    goals: [
      'List the costs that sit beneath a purchase price',
      'Calculate the total cost per unit of two suppliers and compare them',
      'Compare equipment over its life, with maintenance and resale',
    ],
    steps: [
      {
        say: 'A quote says what you pay the supplier. It does not say what the item will cost you. Today we learn to count the second number.',
        board: {
          title: 'SCM 302 · Lesson 3: Total cost of ownership',
          lines: [
            'Price: what is on the quote',
            'Landed cost: price + freight + duty + handling',
            'Total cost of ownership: everything, over the item’s life',
            'The lowest price is often not the lowest cost',
          ],
        },
      },
      { say: 'Picture an iceberg. The purchase price is the tip above the water. Most of the cost sits below the surface, where nobody looked.' },
      {
        say: 'Total cost of ownership, or TCO, adds every cost that comes with buying and using an item, in the order they appear.',
        board: {
          title: 'What goes into TCO',
          lines: [
            'Before: finding, qualifying and setting up the supplier',
            'The buy: price, freight, insurance, duty and taxes',
            'Holding: extra stock because of long lead times',
            'Quality: inspection, rework, scrap, returns',
            'After: maintenance, running costs, disposal, resale',
          ],
        },
      },
      { say: 'Why is TCO hard to see? The costs sit in different departments. Buying sees the price, the warehouse sees the stock, support sees the returns.' },
      { say: 'Holding cost is real money: stock ties up cash, takes space and can go stale. A common figure is 15 to 30 percent of its value a year.' },
      { say: 'Include only costs that differ between the options. A cost that is the same either way cannot change which one wins.' },
      {
        say: 'Here is a part from two suppliers. Supplier P quotes $10 and Supplier Q quotes $11. Look at what each really costs per unit.',
        board: {
          title: 'Cost per unit, P against Q',
          lines: [
            'Price: P 10.00 · Q 11.00',
            'Freight: P 0.90 · Q 0.20',
            'Duty: P 0.50 · Q 0.00',
            'Holding + quality: P 1.40 · Q 0.30',
            'TCO: P 12.80 · Q 11.50',
          ],
        },
      },
      { say: 'Q looked a dollar dearer, yet it costs $1.30 less per part. P is far away, taxed, slow and sloppy, and all of it lands on you.' },
      {
        lab: {
          title: 'Two pallets, one hidden cost',
          at: 1,
          intro: 'Come over to the crates. Hadiza has a pallet of lamps from each supplier. Freight is charged by the pallet. Let us see what that does.',
          steps: [
            {
              do: 'Count the lamps on Pallet A',
              see: 'Supplier A packs its lamps in tall, loose cartons. Only 400 lamps fit on a pallet before it gets wobbly.',
            },
            {
              do: 'Count the lamps on Pallet B',
              see: 'Supplier B packs compact cartons that stack tight. 500 lamps fit on a pallet of the same size.',
            },
            {
              do: 'Work out freight per lamp for A',
              ask: 'A pallet costs $200 to ship. What is the freight cost per lamp from A?',
              replies: ['$0.40', '$0.50', '$0.20'],
              right: 1,
              why: '$200 ÷ 400 lamps = $0.50 per lamp.',
            },
            {
              do: 'Work out freight per lamp for B',
              ask: 'And from B, with 500 lamps on the pallet?',
              replies: ['$0.50', '$0.45', '$0.40'],
              right: 2,
              why: '$200 ÷ 500 lamps = $0.40 per lamp. Tighter packing means less freight on each lamp.',
            },
            {
              do: 'Add freight to the quoted price',
              ask: 'A quotes $8.00 a lamp. B quotes $8.05. Which lamp is cheaper once it lands?',
              replies: ['A, at $8.50', 'B, at $8.45', 'They tie'],
              right: 1,
              why: 'A: 8.00 + 0.50 = $8.50. B: 8.05 + 0.40 = $8.45. The supplier that looked dearer is cheaper by five cents a lamp.',
            },
          ],
          record: 'In your own words: how can a supplier with the higher price end up costing less?',
          after: 'Five cents on a lamp looks small. On a million lamps a year it is $50,000, and nobody saw it on the quote.',
        },
      },
      {
        check: {
          ask: 'Forklift A: $30,000, $2,000 a year to maintain, $6,000 resale after 5 years. B: $24,000, $4,000 a year, $2,000 resale. Cheaper over 5 years?',
          replies: [
            'B: it costs $6,000 less to buy',
            'A: $34,000 against $42,000',
            'They cost the same',
          ],
          right: 1,
          why: 'A: 30,000 + 5 × 2,000 − 6,000 = $34,000. B: 24,000 + 5 × 4,000 − 2,000 = $42,000. Equipment is judged over its life, with resale taken off.',
        },
      },
      { say: 'For equipment the sum is: purchase, plus running and maintenance over its life, minus what you get back when you sell it. Pick the lower total.' },
      { say: 'One honest note: a dollar spent in year five is worth less than one today. Real analysts discount future costs. The idea is the same.' },
      {
        say: 'TCO is a negotiating tool too. Show a cheap supplier the other costs, then ask them to fix those: better packing, faster delivery, fewer defects.',
        board: {
          title: 'Using TCO',
          lines: [
            'Compare suppliers on landed cost, not quoted price',
            'Find the biggest hidden cost and ask the supplier to cut it',
            'Pay a little more for much less trouble',
            'Always say what you left out of the sum',
          ],
        },
      },
      {
        solve: {
          title: 'The offshore lamp',
          prompt: 'An offshore lamp costs $8.00. Add freight $1.10, duty of 6% of the price, extra holding cost $0.70 and returns: 3% of lamps come back, each costing $12. What is the total cost per lamp?',
          answer: 10.64,
          tolerance: 0.02,
          unit: 'dollars',
          accept: ['$10.64'],
          hints: [
            'Duty is 6% of $8.00. Returns cost 3% × $12 per lamp on average. Work out both.',
            'Duty = $0.48. Returns = $0.36 per lamp. Add price, freight, duty, holding and returns.',
          ],
          solution: 'Duty = 0.06 × 8.00 = $0.48. Returns = 0.03 × 12 = $0.36. Total = 8.00 + 1.10 + 0.48 + 0.70 + 0.36 = $10.64 per lamp.',
          after: 'A local lamp quoted at $9.50 can land cheaper than this one. The iceberg strikes again.',
        },
      },
      {
        check: {
          ask: 'A local supplier quotes $9.50, with freight $0.30, no duty, holding $0.20 and returns $0.12. Against the $10.64 offshore lamp, it is…',
          replies: [
            'Dearer, since its quote is $1.50 higher',
            'Exactly equal',
            'Cheaper at $10.12 total',
          ],
          right: 2,
          why: '9.50 + 0.30 + 0 + 0.20 + 0.12 = $10.12. It looked $1.50 dearer on the quote and is 52 cents cheaper in total.',
        },
      },
      {
        note: {
          prompt: 'Pick something you own, such as a phone, a bike or a car. List its costs after the day you bought it.',
          example: 'Laptop: $900 price, $80 case and charger, $150 repair, $200 resale.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: count the iceberg, not the tip, and compare on total cost.' },
    ],
    recap: [
      'The purchase price is only part of what an item costs. TCO counts everything from setup to disposal.',
      'Landed cost adds freight, insurance, duty and handling to the price. Holding and quality add more.',
      'A supplier with a higher quote can have a lower TCO, as the lamp and the pallets showed.',
      'For equipment, compare purchase plus running costs over its life, minus resale.',
    ],
    words: [
      { term: 'total cost of ownership', means: 'all the costs of buying and using an item, not only its price (TCO)' },
      { term: 'landed cost', means: 'the price plus freight, insurance, duty and handling to the point of use' },
      { term: 'holding cost', means: 'the yearly cost of keeping stock: cash tied up, space, insurance, spoilage' },
      { term: 'duty', means: 'a tax charged on goods when they cross a border' },
      { term: 'resale value', means: 'what you can sell equipment for at the end of its use' },
    ],
    homework: {
      deed: 'Work out the 3-year total cost of two real products',
      how: 'Choose two versions of something you might buy: two printers, two phones, two cars. For each, list the price, running costs (ink, power, fuel), repairs or a warranty, and what you could resell it for after three years. Add it up. Write which is cheaper in truth and how far it is from the cheaper sticker.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'scm302-4',
    title: 'Supplier performance and ethics',
    minutes: 13,
    goals: [
      'Measure a supplier with on-time-in-full and parts per million',
      'Choose an action when a supplier falls short',
      'Check a supplier’s ethical practices with an audit',
    ],
    steps: [
      {
        say: 'You picked a supplier and signed a contract. The job is not done. Now you have to know how they are doing, and how they treat their people.',
        board: {
          title: 'SCM 302 · Lesson 4: Performance and ethics',
          lines: [
            'Measure: delivery, quality, cost, response',
            'Review: scorecards and meetings',
            'Act: fix, develop or leave',
            'Ethics: codes of conduct and audits',
          ],
        },
      },
      { say: 'What gets measured gets managed. Most buyers track a handful of numbers for each supplier and review them every month.' },
      {
        say: 'Two numbers every buyer knows. On-time-in-full is the share of orders that came on the promised day and with the full quantity.',
        board: {
          title: 'Two key measures',
          lines: [
            'OTIF = orders on time AND in full ÷ all orders',
            '200 orders, 170 on time and in full: 85%',
            'PPM = defective units ÷ units received × 1,000,000',
            '30 defective in 20,000: 1,500 parts per million',
          ],
        },
      },
      { say: 'An order that is on time but short is a miss. So is one that is complete but a day late. OTIF is strict on purpose.' },
      { say: 'Parts per million, or PPM, counts defects. A good plant can run in the hundreds, and some industries want it far lower.' },
      {
        check: {
          ask: 'A supplier ships 500 units and 4 are defective. What is the defect rate in parts per million?',
          replies: ['40', '800', '8,000', '4,000'],
          right: 2,
          why: '4 ÷ 500 = 0.008. Times 1,000,000 is 8,000 PPM. A lot of 500 is small, so a few defects look big.',
        },
      },
      {
        check: {
          ask: 'A reliable supplier has one bad month after a flood at its plant. What is the best first response?',
          replies: [
            'Ask for a corrective action plan and track the next months',
            'Cancel the contract today',
            'Do nothing: one month is only noise',
          ],
          right: 0,
          why: 'One bad month with a clear cause calls for a plan and closer tracking, not a break. Ignoring it risks a pattern. Exiting wastes a good relationship.',
        },
      },
      {
        say: 'Other measures matter too: lead time and how steady it is, how fast they answer, price against plan, and whether they bring ideas.',
        board: {
          title: 'A supplier scorecard',
          lines: [
            'Delivery: OTIF, lead time',
            'Quality: PPM, rejected lots',
            'Cost: price against plan, hidden costs',
            'Service: response time, ideas, flexibility',
          ],
        },
      },
      { say: 'When a supplier slips, do not jump to firing. Ask for a corrective action plan: what went wrong, who fixes it, by when, and how you will check.' },
      {
        say: 'You have four choices, in order of how much you invest in the supplier.',
        board: {
          title: 'What to do about a weak supplier',
          lines: [
            'Develop: teach, share forecasts, fix it together',
            'Corrective action: a written plan and a date',
            'Probation: less business until it improves',
            'Exit: move the business, with a transition plan',
          ],
        },
      },
      { say: 'Now the harder part, ethics. A company answers for how its suppliers treat people, even when the factory is across the world.' },
      {
        say: 'In 2013 the Rana Plaza building in Bangladesh collapsed and more than 1,100 people died. Garment factories in it made clothes for well-known brands.',
        board: {
          title: 'What a code of conduct covers',
          lines: [
            'No forced or child labor; no work below the legal age',
            'Hours: a limit (many codes say 60 a week) and a day off',
            'Pay at least the legal wage; safe, sound buildings',
            'No bribery; honest records; care for the environment',
          ],
        },
      },
      { say: 'Many brands changed after that. They began to publish supplier lists, require building and fire inspections, and sign binding safety agreements.' },
      {
        lab: {
          title: 'Reading a supplier’s audit file',
          at: 2,
          intro: 'Come over to the manifest desk. Marcus has the audit file of a supplier that makes our fabric. We will read it as an auditor would.',
          steps: [
            {
              do: 'Read the on-site audit notes',
              see: 'The auditor’s notes: time cards show 11-hour shifts, six days a week, which is 66 hours. Two fire exits were found chained shut. Wages matched the contract.',
            },
            {
              do: 'Compare the notes with our code',
              ask: 'Our code allows at most 60 hours a week. What does the audit show?',
              replies: [
                'No finding: wages are right, so the factory is compliant',
                'Only the hours matter; exits are the factory’s own business',
                'Hours break the code, and the chained exits are a serious safety risk',
              ],
              right: 2,
              why: '66 is over 60. Chained exits can kill people in a fire. Right wages do not cancel either problem.',
            },
            {
              do: 'Decide the first response',
              ask: 'The exits are the most urgent finding. What should the buyer do first?',
              replies: [
                'Wait for the next yearly audit',
                'Move every order away tonight, saying nothing',
                'Require the exits to be cleared at once, then verify with a follow-up visit',
              ],
              right: 2,
              why: 'Danger now needs a fix now, checked by a visit. Pulling out silently leaves the workers in the building and ends your power to improve it.',
            },
            {
              do: 'Check the paper trail',
              see: 'Marcus shows the fabric’s customs papers. They name a mill the supplier never listed with us. This supplier has a sub-supplier we have not audited.',
            },
            {
              do: 'Decide what that means',
              ask: 'What does the unlisted mill tell you?',
              replies: [
                'Nothing: only direct suppliers matter',
                'There is a tier you cannot see, and risks may sit there',
                'The documents are always wrong, so ignore them',
              ],
              right: 1,
              why: 'Your supplier’s suppliers are part of your chain. You cannot manage risk in a tier you cannot see. Ask for a full list and map it.',
            },
          ],
          record: 'In your own words: why do audits not catch every problem, and what else could a buyer use?',
          after: 'An audit is a snapshot. Unannounced visits, worker interviews and a hotline give a truer picture.',
        },
      },
      { say: 'Audits are only a snapshot. A factory can clean up for a visit it knows is coming. Unannounced visits, worker interviews and hotlines help.' },
      { say: 'There are laws too. In the U.S., the Foreign Corrupt Practices Act bars paying bribes to foreign officials, even through a supplier or agent.' },
      { say: 'On labor, the International Labour Organization, the United Nations agency for work, sets 15 as the general minimum age and 18 for dangerous work.' },
      {
        solve: {
          title: 'On time and in full',
          prompt: 'A supplier delivered 250 orders. 20 arrived late. Another 15 arrived on time but short. None of the late orders was also short. What is the on-time-in-full rate, as a percent?',
          answer: 86,
          tolerance: 0.2,
          unit: '%',
          accept: ['86%', '86.0'],
          hints: [
            'An order counts only if it was both on time and complete. How many orders failed at least one test?',
            '20 late + 15 short = 35 failed. So 250 − 35 = 215 were on time and in full. Divide by 250.',
          ],
          solution: 'Orders that failed = 20 + 15 = 35, with no overlap. On time and in full = 250 − 35 = 215. OTIF = 215 ÷ 250 = 0.86, or 86%.',
          after: 'Late and short are different failures. OTIF counts a buyer’s experience: did the whole order show up on the day?',
        },
      },
      {
        note: {
          prompt: 'Look at a piece of clothing or a phone you own. Write what you know, and what you do not know, about who made its parts.',
          example: 'Tag says made in Vietnam, but I do not know who made the fabric.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: measure the supplier, act in steps, and look beyond the first tier at how the work is done.' },
    ],
    recap: [
      'Track delivery (OTIF), quality (PPM), cost and service for each supplier, and review them on a schedule.',
      'OTIF counts only orders that were both on time and complete. PPM is defects ÷ units × 1,000,000.',
      'Act in steps: develop, a corrective action plan, probation, and exit if nothing changes.',
      'Ethical sourcing means a code of conduct, audits, worker voice and knowing your suppliers’ suppliers.',
    ],
    words: [
      { term: 'OTIF', means: 'on-time-in-full: the share of orders that arrive on time and complete' },
      { term: 'PPM', means: 'parts per million: defective units per million units received' },
      { term: 'corrective action plan', means: 'a written plan saying what went wrong, who fixes it, by when and how it will be checked' },
      { term: 'code of conduct', means: 'the rules for labor, safety, ethics and the environment a supplier agrees to follow' },
      { term: 'audit', means: 'a check of a supplier’s records and site against a standard' },
      { term: 'tier', means: 'a level in the chain: your supplier is tier 1 and its suppliers are tier 2' },
    ],
    homework: {
      deed: 'Read a real company’s supplier code of conduct and list 3 questions',
      how: 'Search for “supplier code of conduct” plus the name of a large company you buy from. Find its limits on working hours, its rule on forced and child labor, and its right to audit. Write what each says, and three questions you would ask a supplier to prove it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'scm302-5',
    title: 'Scorecards and break-even under pressure',
    minutes: 13,
    goals: [
      'Score price by a rule and test whether the weights change the winner',
      'Report a close or flipping result honestly',
      'Run a make-or-buy sum and read it against the forecast',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you learned the tools. Now we sharpen them on harder numbers and learn where they trick people.',
        board: {
          title: 'SCM 302 · Lesson 5: Scorecards under pressure',
          lines: [
            'Score price by a formula, not by feel',
            'Test the weights: does the winner change?',
            'Make-or-buy with a fuller sum',
            'Check your own work before you present it',
          ],
        },
      },
      { say: 'Start with a trap. A scorecard asks for a score on price. What does a 7 mean? Many people give the cheapest a 10 and guess the rest.' },
      {
        say: 'Guessing lets feelings in. Use a rule: the lowest quote scores 10, and every other quote scores 10 times the lowest, divided by its own price.',
        board: {
          title: 'Scoring price by a rule',
          lines: [
            'Quotes: $40, $44 and $50 for the same part',
            'Lowest, $40, scores 10.0',
            '$44 scores 10 × 40 ÷ 44 = 9.1',
            '$50 scores 10 × 40 ÷ 50 = 8.0',
            'Same rule for every supplier, every time',
          ],
        },
      },
      { say: 'Now the weights. They must add to 100%, and you set them before you see any scores. Write them down, with the date, on the same page.' },
      { say: 'Here is what beginners miss. The winner can depend on the weights. If a small change in weights flips the winner, the decision is not clear.' },
      {
        say: 'Look at two suppliers, X and Y, scored on price, quality and delivery. Watch what happens when we shift the weights.',
        board: {
          title: 'Do the weights flip the winner?',
          lines: [
            'X scores 8, 6, 9 · Y scores 6, 9, 7',
            'Weights 50/30/20: X 7.6, Y 7.1. X wins.',
            'Weights 30/50/20: X 7.2, Y 7.7. Y wins.',
            'The choice hinges on price against quality',
          ],
        },
      },
      { say: 'When the winner flips, do not hide it. Tell your manager: it depends on how much we value quality, and here is what each choice gives up.' },
      {
        check: {
          ask: 'With weights 40/40/20, X and Y both total 7.4. What is the best thing to do?',
          replies: [
            'Flip a coin and move on',
            'Look beyond the numbers: a trial order, a site visit, the risks',
            'Pick the cheaper one without saying why',
          ],
          right: 1,
          why: 'A tie says the scorecard has nothing more to tell you. Trial orders, visits and risk checks break the tie with real evidence.',
        },
      },
      {
        lab: {
          title: 'Three quotes on the sheet',
          at: 1,
          intro: 'Come over to the crates. Hadiza laid out sample cartons from three bidders for the same part. We will score them by the rule.',
          steps: [
            {
              do: 'Read the three quotes',
              see: 'P quotes $40 a unit, Q $44 and R $50. Hadiza notes that P’s sample cartons were crushed on one corner and P arrived a day late. Q and R were clean and on time.',
            },
            {
              do: 'Score Q’s price',
              ask: 'By the rule, the lowest quote scores 10. What price score does Q get?',
              replies: ['10.0', '9.1', '8.0'],
              right: 1,
              why: '10 × 40 ÷ 44 = 9.09, so 9.1. R, at $50, would get 8.0.',
            },
            {
              do: 'Total P and Q on the sheet',
              ask: 'Weights: price 50%, quality 30%, delivery 20%. P scores 10, 5, 6. Q scores 9.1, 8, 8. Whose total is higher?',
              replies: ['P, with 7.7', 'Q, about 8.6', 'They tie at 8.0'],
              right: 1,
              why: 'P: 5.0 + 1.5 + 1.2 = 7.7. Q: 4.55 + 2.4 + 1.6 = 8.55, about 8.6. Q’s better quality and delivery outweigh its higher price.',
            },
            {
              do: 'Change the weights to 80/10/10',
              see: 'Hadiza reweighs: price 80%, quality 10%, delivery 10%. P: 8.0 + 0.5 + 0.6 = 9.1. Q: 7.28 + 0.8 + 0.8 = 8.88. Now P wins.',
            },
            {
              do: 'Decide what to tell the manager',
              ask: 'The winner flips with the weights. What is the honest report?',
              replies: [
                'Show only the weights under which your favorite wins',
                'Say P wins on price, Q on quality and delivery, and ask which matters more',
                'Average the two results and call it a tie',
              ],
              right: 1,
              why: 'The decision depends on a value judgment that belongs to the manager. Your job is to make the trade-off plain, not to hide it.',
            },
          ],
          record: 'In your own words: why should the weights be fixed before the scores are known?',
          after: 'Weights are a statement of strategy. Change them after you see the scores and the card stops being evidence.',
        },
      },
      { say: 'Now make-or-buy with a fuller sum. Real cases have more than one cost, and some of what matters is not money at all.' },
      {
        say: 'Here is a bigger case. Watch how close the forecast is to the break-even, because that is where the risk hides.',
        board: {
          title: 'Make or buy: a fuller sum',
          lines: [
            'Make: tooling $36,000 a year + $5.50 a unit',
            'Buy: $8.00 a unit',
            'Break-even = 36,000 ÷ (8.00 − 5.50) = 14,400 units',
            'At 12,000 units: make $102,000, buy $96,000. Buy.',
          ],
        },
      },
      { say: 'A break-even is only as good as the forecast. If demand could be 12,000 or 17,000, you are near the line, and making locks in a fixed cost.' },
      { say: 'Also ask what the sum leaves out. Do you have the skill and the space? Will quality hold? Would buying expose a secret? Numbers first, then these.' },
      {
        check: {
          ask: 'Tooling is $10,000 a year, making costs $3 a unit and buying costs $5. You expect 4,000 units a year. What should you do?',
          replies: [
            'Make: tooling is a one-time cost',
            'Buy: 4,000 is below the break-even of 5,000',
            'Make: $3 is less than $5',
          ],
          right: 1,
          why: 'Break-even = 10,000 ÷ (5 − 3) = 5,000 units. At 4,000 making costs $22,000 and buying $20,000. The per-unit price hides the fixed cost.',
        },
      },
      {
        solve: {
          title: 'How much does making save?',
          prompt: 'Making a part needs $24,000 a year of tooling plus $4.50 a unit. Buying costs $7.50 a unit. You need 10,000 units a year. How many dollars a year does making save compared with buying?',
          answer: 6000,
          unit: 'dollars',
          accept: ['$6,000'],
          hints: [
            'Work out the whole-year cost of making and of buying at 10,000 units. Making includes the tooling.',
            'Making: 24,000 + 10,000 × 4.50 = 69,000. Buying: 10,000 × 7.50 = 75,000. Take the difference.',
          ],
          solution: 'Make = 24,000 + 45,000 = $69,000. Buy = 75,000. Saving = 75,000 − 69,000 = $6,000 a year. Break-even is 24,000 ÷ 3 = 8,000 units, so 10,000 is above it.',
          after: 'Notice you were above the break-even, so making wins. Always say how far above the line the forecast sits.',
        },
      },
      {
        note: {
          prompt: 'Think of a choice you made lately by feel. Write the criteria you used and the weights you would give them now.',
          example: 'Choosing a gym: price 30%, distance 40%, equipment 30%.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: score price by a rule, test the weights, and tell the truth when the answer depends on them.' },
    ],
    recap: [
      'Score price by a rule: the lowest quote gets 10 and the others get 10 × lowest ÷ their quote.',
      'Test your weights. If the winner flips, report both results and the trade-off, and ask which matters more.',
      'Break-even = fixed cost ÷ (buy price − variable cost to make). Say how near the forecast is to it.',
      'A tie or a close score is a reason to gather more evidence: trial orders, visits, references.',
    ],
    words: [
      { term: 'price score', means: 'a score for price worked out by a rule, with the lowest quote at 10' },
      { term: 'sensitivity test', means: 'changing an input, such as the weights, to see whether the answer changes' },
      { term: 'forecast', means: 'an estimate of how much you will need' },
      { term: 'fixed cost', means: 'a cost that stays the same whatever the volume, such as tooling' },
    ],
    homework: {
      deed: 'Score three real options by the price rule, then flip the weights',
      how: '1. Pick something you will really buy: a phone plan, a printer, a backpack. 2. Find three options and note each price. 3. Score price with the rule (lowest = 10, others 10 × lowest ÷ price). 4. Add two criteria of your own, give weights that add to 100%, score, and find the winner. 5. Change the weights twice, 20 points either way, and note whether the winner changes. Write two sentences on what you would tell a friend.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'scm302-6',
    title: 'Negotiation drills: anchors, trades and terms',
    minutes: 13,
    goals: [
      'Open with an anchor you can defend with a reason',
      'Trade concessions with if-then offers',
      'Put a price on faster payment and find a discount that helps both sides',
    ],
    steps: [
      {
        say: 'In unit one you built the map: interests, a BATNA and the zone. Today you drill the moves. Negotiating improves with practice, like any skill.',
        board: {
          title: 'SCM 302 · Lesson 6: Negotiation drills',
          lines: [
            'Open with an anchor you can defend',
            'Trade with if-then offers',
            'Put a price on payment terms',
            'Mistakes that give value away',
          ],
        },
      },
      { say: 'First move: the opening offer. Whoever names the first number often pulls the final price toward it. That pull is called anchoring.' },
      {
        say: 'Aim your opening toward the edge of the zone, never outside it, and give one reason. Here is the difference.',
        board: {
          title: 'Anchoring',
          lines: [
            'Buyer’s limit $32.50 · seller’s floor $28.00',
            'Open at $29.00, because another quote is $31.00',
            'Open at $20.00: so far off it sounds like a joke',
            'A reason: a quote, last year’s price, a cost',
            'An anchor with no reason is just a number',
          ],
        },
      },
      { say: 'Second move: never give a concession for nothing. Use an if-then offer. If you do this for me, then I will do that for you.' },
      {
        say: 'An if-then offer ties each give to a get. It also keeps a record, because you can say afterward what each side agreed to.',
        board: {
          title: 'If-then offers',
          lines: [
            'Weak: “All right, I can go up to $31.”',
            'Strong: “If you hold $30.50, I will raise volume to 60,000.”',
            'Make a small concession first, then ask for one back',
            'Write each trade down so nothing is forgotten',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is an if-then offer?',
          replies: [
            'I can pay a little more if I have to',
            'If you ship every Monday, I will sign for two years',
            'Let us just meet in the middle',
          ],
          right: 1,
          why: 'An if-then offer links a give to a get: Monday shipping for a two-year commitment. The others concede or split without asking for anything back.',
        },
      },
      { say: 'Third move: when the other side opens high, do not split the difference on reflex. A seller who opens at $34 knows the midpoint will be near $31.' },
      { say: 'Whatever you say, listen too. Ask why the seller wants what it asks for. The answer is often cheaper to give than you expected.' },
      {
        lab: {
          title: 'A haggle at the table',
          at: 0,
          intro: 'Come to the demonstration table. New cards this time. A buyer and a seller are haggling over one part.',
          steps: [
            {
              do: 'Read the buyer’s card',
              see: 'The buyer needs 40,000 parts a year. A second supplier quotes $31.00, and switching would add $1.50 a part. So the buyer’s limit is $32.50.',
            },
            {
              do: 'Read the seller’s card',
              see: 'The seller makes the part for $24 and will not go below $28. Its plant has idle time in the slow season, so more volume would help it.',
            },
            {
              do: 'Choose the buyer’s opening',
              ask: 'Which opening is best for the buyer?',
              replies: [
                '$20.00, to scare the seller',
                '$29.00, with the $31.00 quote as the reason',
                '$32.50, the limit, to save time',
              ],
              right: 1,
              why: 'A figure near the low end of the zone, backed by a real quote, is firm and believable. $20.00 would likely end the talk and $32.50 hands over the whole zone.',
            },
            {
              do: 'Hear the seller’s counter',
              see: 'The seller counters at $34.00. That is above the buyer’s limit of $32.50, so a deal at that price is impossible. Both sides know it.',
            },
            {
              do: 'Answer with a trade',
              ask: 'Which reply uses the seller’s idle slow season?',
              replies: [
                'If you take 60,000 parts a year, I can pay $30.50.',
                'I cannot pay more than $32.50, take it or leave it.',
                'Let us split the difference at $31.50.',
              ],
              right: 0,
              why: 'The seller wants volume in the slow season. More parts cost the buyer little to promise and are worth a lot to the seller, so they can be traded for price.',
            },
            {
              do: 'Test the midpoint',
              ask: 'The buyer opened at $29 and the seller at $34. Why is splitting at $31.50 by reflex risky?',
              replies: [
                'The midpoint is always above the buyer’s limit',
                'Whoever opened more extremely pulls the midpoint toward themselves',
                'The midpoint is below the seller’s floor',
              ],
              right: 1,
              why: 'Splitting the difference rewards the more extreme opening. Use reasons and trades, and let the number come from your interests.',
            },
          ],
          record: 'In your own words: what makes an opening offer believable?',
          after: 'The trade worked because each side gave what was cheap for it and valuable to the other.',
        },
      },
      { say: 'Fourth, payment terms are a kind of currency. Paying sooner helps a seller who borrows money. If you have the cash, you can ask for a price in return.' },
      {
        say: 'Here is the sum. A $100,000 order, paid on day 15 instead of day 45, reaches the seller 30 days sooner.',
        board: {
          title: 'What faster payment is worth',
          lines: [
            'Pay on day 15 instead of day 45: 30 days sooner',
            'Seller borrows at 9%: 9% × 30 ÷ 365 = 0.74%',
            'Your cash is worth 6%: 6% × 30 ÷ 365 = 0.49%',
            'A discount between 0.49% and 0.74% helps both',
          ],
        },
      },
      { say: 'That is a zone of agreement for terms. A 0.6% discount for paying 30 days sooner beats splitting the price, because both sides come out ahead.' },
      { say: 'Say your offer plainly, then stop talking. A pause after an offer is a tool. The person who rushes to fill the silence often concedes first.' },
      {
        check: {
          ask: 'A seller offers 0.9% off for paying 30 days sooner. Your cash is worth 6% a year, which is 0.49% over 30 days. Take it?',
          replies: [
            'Yes: 0.9% beats the 0.49% your cash would earn',
            'No: any discount under 1% is too small',
            'No: paying early is always a mistake',
          ],
          right: 0,
          why: 'You gain 0.9% for giving up 0.49% of earnings. Early payment is a good trade whenever the discount beats what your money would earn.',
        },
      },
      {
        solve: {
          title: 'The break-even discount',
          prompt: 'Your cash is worth 6% a year. You can pay an invoice 30 days sooner. What is the smallest discount, in percent, that makes paying early worth it? Use 365 days a year. Round to two decimals.',
          answer: 0.49,
          tolerance: 0.02,
          unit: '%',
          accept: ['0.49%', '0.5'],
          hints: [
            'The discount must beat what the cash would earn in 30 days. That is the yearly rate times the fraction of a year.',
            '6% × 30 ÷ 365 = ? Work out 30 ÷ 365 first, about 0.0822.',
          ],
          solution: '30 ÷ 365 = 0.0822 of a year. 6% × 0.0822 = 0.493%. Any discount above about 0.49% beats keeping the cash for 30 days.',
          after: 'The same sum, with the seller’s rate, gives the other end of the zone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an if-then offer better than a plain concession?',
          look: ['trade', 'in return', 'give', 'ask'],
          model: 'A plain concession gives something away for nothing. An if-then offer asks for something back, so each give is paid for and the deal stays balanced.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: anchor with a reason, trade with if-then, and price your payment terms.' },
    ],
    recap: [
      'Open near the edge of the zone with one real reason. An anchor with no reason is only a number.',
      'Use if-then offers: tie every concession to something you get back, and write the trades down.',
      'Do not split the difference by reflex. The more extreme opening pulls the midpoint toward itself.',
      'Faster payment is worth money. A discount above your cash’s earnings and below the seller’s borrowing cost helps both.',
    ],
    words: [
      { term: 'anchor', means: 'the first number named in a negotiation, which pulls the final price toward it' },
      { term: 'concession', means: 'something you give up during a negotiation' },
      { term: 'if-then offer', means: 'a concession tied to something you get in return' },
      { term: 'cost of money', means: 'the yearly rate a borrower pays, or cash earns, used to value paying sooner or later' },
    ],
    homework: {
      deed: 'Try an if-then trade on a real term, not price, and log the result',
      how: '1. Pick a real thing you pay for: a phone or internet plan, a gym, a subscription, a rent or fee. 2. Decide what you could offer that costs you little (autopay, a longer term, a referral) and what you want (a waived fee, a lower rate, a later due date). 3. Write one if-then sentence. 4. Ask for it by phone or chat, with a polite reason. 5. Log what they said, what you got, and what you would do differently.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'scm302-7',
    title: 'Landed cost and total cost on real quotes',
    minutes: 13,
    goals: [
      'Put quotes with different price terms on the same basis',
      'Add holding and quality costs to a landed cost',
      'Test an uncertain input to see whether the winner changes',
    ],
    steps: [
      {
        say: 'Quotes arrive in different shapes. One says delivered, another says FOB port. Comparing them as they stand is comparing a price with a price plus tax.',
        board: {
          title: 'SCM 302 · Lesson 7: Total cost on real quotes',
          lines: [
            'Compare quotes on the same basis',
            'FOB and delivered prices',
            'Landed cost, then holding and quality',
            'Test the guesses that could change the answer',
          ],
        },
      },
      {
        say: 'Buyers use standard trade terms called Incoterms, written by the International Chamber of Commerce. Three you will meet often are these.',
        board: {
          title: 'Three price terms',
          lines: [
            'FOB port: seller puts goods on the ship; you pay the rest',
            'DDP: seller delivers to you and pays the duty too',
            'EXW: you collect the goods at the seller’s door',
            'Ask: what is included, and where does risk pass?',
          ],
        },
      },
      { say: 'Name the exact term in the contract, with the place, so nobody argues later about who pays for what. That is not legal advice, only good habit.' },
      { say: 'Write down where each number came from, such as a quote, a website or a call. A colleague should be able to check and update your sheet.' },
      { say: 'Now a case. Supplier A quotes $6.20 FOB port. Supplier B quotes $7.00 delivered, duty paid. You cannot tell which is cheaper until you add to A.' },
      {
        say: 'Add what A leaves out, line by line. In the U.S., duty is usually figured on the goods’ price, not on the freight.',
        board: {
          title: 'Landed cost of A',
          lines: [
            'Price FOB port 6.20 · ocean freight 0.35',
            'Insurance 0.5% of price 0.03 · duty 4% of price 0.25',
            'Trucking to our door 0.15',
            'Landed: 6.20 + 0.35 + 0.03 + 0.25 + 0.15 = 6.98',
            'B is 7.00 delivered. A looks two cents cheaper.',
          ],
        },
      },
      { say: 'Two cents is nothing. A ship takes weeks, so you must hold more stock. Add that holding cost and watch the picture change.' },
      { say: 'Check units too. A price per case and a price per piece are not the same. Divide by what is in the box before you compare.' },
      {
        say: 'Say A needs 30 extra days of stock, and holding costs 20% of the value a year.',
        board: {
          title: 'Add holding cost',
          lines: [
            'Holding for 30 days: 6.20 × 0.20 × 30 ÷ 365 = 0.10',
            'A: 6.98 + 0.10 = 7.08',
            'B: 7.00, no extra stock',
            'B is now 8 cents cheaper per unit',
          ],
        },
      },
      {
        check: {
          ask: 'Both suppliers need the same $500 inspection setup. When you compare them, what do you do with that $500?',
          replies: [
            'Add it to the supplier that looks cheaper',
            'Leave it out: it is the same either way',
            'Add it to both and double it',
          ],
          right: 1,
          why: 'A cost that is the same under every option cannot change which one wins. Leave it out of the comparison and keep the sum clean.',
        },
      },
      { say: 'Quality costs come next. A damaged unit costs the replacement, the handling, and sometimes a customer. Price it from your own records, not a guess.' },
      {
        lab: {
          title: 'Counting what went wrong',
          at: 1,
          intro: 'Come over to the crates. Hadiza counted what went wrong in the last 1,000 units from each supplier.',
          steps: [
            {
              do: 'Count A’s damaged units',
              see: 'Supplier A, shipped by sea: 30 of 1,000 units arrived damaged or short.',
            },
            {
              do: 'Count B’s damaged units',
              see: 'Supplier B, delivered by truck: 5 of 1,000 units arrived damaged.',
            },
            {
              do: 'Price a bad unit',
              ask: 'Each bad unit costs $9 to replace and handle. What does A’s damage cost per unit shipped?',
              replies: ['$0.09', '$0.27', '$0.30'],
              right: 1,
              why: '30 bad units × $9 = $270. $270 ÷ 1,000 units = $0.27 per unit shipped.',
            },
            {
              do: 'Add it to the totals',
              ask: 'A’s landed cost with holding was $7.08. B’s was $7.00, plus its own damage cost of $0.045. Which supplier is cheaper, and by how much?',
              replies: [
                'B, by about 30 cents',
                'B, by 8 cents, the same as before',
                'A, by 5 cents',
              ],
              right: 0,
              why: 'A: 7.08 + 0.27 = 7.35. B: 7.00 + 0.045 = 7.045. The gap grows from 8 cents to about 30 cents once quality is counted.',
            },
            {
              do: 'Scale it to a year',
              ask: 'You buy 200,000 units a year. About how much does that 30-cent gap cost each year?',
              replies: ['$6,000', '$60,000', '$600,000'],
              right: 1,
              why: '0.305 × 200,000 = $61,000, so about $60,000 a year. A small gap per unit becomes real money at volume.',
            },
          ],
          record: 'In your own words: why did the damage rate matter more than the freight difference?',
          after: 'Hadiza’s count did what no quote could. Your own receiving records are the best evidence a buyer has.',
        },
      },
      {
        solve: {
          title: 'Landed cost of supplier C',
          prompt: 'Supplier C quotes $12.00 FOB port. Add ocean freight $0.60, insurance of 1% of the price, duty of 5% of the price, and trucking $0.28. What is the landed cost per unit?',
          answer: 13.6,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$13.60', '13.60'],
          hints: [
            'Work out insurance and duty as percents of $12.00 first.',
            'Insurance = 0.12 and duty = 0.60. Now add the price, freight, insurance, duty and trucking.',
          ],
          solution: 'Insurance = 0.01 × 12.00 = $0.12. Duty = 0.05 × 12.00 = $0.60. Landed = 12.00 + 0.60 + 0.12 + 0.60 + 0.28 = $13.60.',
          after: 'A twelve-dollar quote that lands at $13.60 is thirteen percent higher. Always add before comparing.',
        },
      },
      { say: 'Last, test your guesses. The holding rate might be 15% or 30%. Run the sum at both. If the winner does not change, stop arguing about the rate.' },
      {
        check: {
          ask: 'You are unsure whether your holding rate is 15% or 30%. What should you do?',
          replies: [
            'Pick the rate that makes your favorite win',
            'Run the comparison at both rates and see whether the winner changes',
            'Ignore holding cost because you are unsure',
          ],
          right: 1,
          why: 'A sensitivity test shows whether the uncertainty matters. If the winner holds at both rates, the guess does not change the decision.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a quote that says “delivered” not be compared directly with one that says “FOB port”?',
          look: ['freight', 'duty', 'included', 'same basis'],
          model: 'They include different things. A delivered quote already has freight and maybe duty in it, and an FOB quote does not. You must add the missing costs to put both on the same basis.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: put every quote on one basis, add what the quote leaves out, and test what you guessed.' },
    ],
    recap: [
      'FOB, DDP and EXW say who pays freight, duty and risk. Always ask what a quote includes before comparing.',
      'Landed cost = price + freight + insurance + duty + trucking. Holding and quality costs come on top.',
      'Costs that are the same under every option can be left out of the comparison.',
      'Test uncertain inputs at both ends. If the winner does not change, the guess does not matter.',
    ],
    words: [
      { term: 'Incoterms', means: 'standard international trade terms that say who pays for freight, insurance and duty, and who bears the risk' },
      { term: 'FOB', means: 'free on board: the seller loads the goods on the ship and the buyer pays and bears risk from there' },
      { term: 'DDP', means: 'delivered duty paid: the seller delivers to the buyer and pays the duty' },
      { term: 'holding rate', means: 'the yearly cost of holding stock as a share of its value' },
    ],
    homework: {
      deed: 'Compare two sellers of one item on the same basis, with all costs',
      how: '1. Choose one item you may buy, such as a used textbook, headphones or a printer. 2. Find two sellers. 3. For each, write the price, shipping, tax, return policy and how long delivery takes. 4. Add what is missing so both are on the same basis, and add a guess for the cost of a return or a defect. 5. Write which is cheaper in total, and whether the answer changes if your guess changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'scm302-8',
    title: 'Reading a supplier scorecard and finding causes',
    minutes: 13,
    goals: [
      'Read a trend and combine PPM correctly from totals',
      'Use a Pareto table to find the few causes that matter',
      'Ask why until you reach a cause you can change',
    ],
    steps: [
      {
        say: 'A scorecard is only useful if you read it right. Most mistakes come from looking at one number alone, or from adding numbers the wrong way.',
        board: {
          title: 'SCM 302 · Lesson 8: Reading a scorecard',
          lines: [
            'Read a trend, not one month',
            'Combine PPM from totals',
            'Pareto: find the few causes that matter',
            'Ask “why” until you reach a cause',
          ],
        },
      },
      { say: 'Start with trends. A supplier at 90% on-time-in-full looks fine. But one that was at 96% and slid to 90% is heading somewhere bad.' },
      {
        say: 'Here are five months for one supplier. Each month alone is passable. Together they tell a story.',
        board: {
          title: 'A trend',
          lines: [
            'OTIF by month: Jan 96 · Feb 94 · Mar 93 · Apr 91 · May 90',
            'Each month looks passable',
            'Together: five months of steady decline',
            'Ask now, before it reaches 80%',
          ],
        },
      },
      { say: 'Second, combining months. To get parts per million over several months, add up the defects and the units. Do not average the monthly numbers.' },
      {
        say: 'Watch what goes wrong when you average instead of adding.',
        board: {
          title: 'Combining PPM',
          lines: [
            'May: 18 defects in 12,000 units = 1,500 PPM',
            'June: 45 defects in 15,000 units = 3,000 PPM',
            'Wrong: average of 1,500 and 3,000 = 2,250',
            'Right: 63 defects ÷ 27,000 units = 2,333 PPM',
          ],
        },
      },
      { say: 'The wrong answer flatters the supplier, because the worse month was also the bigger one. Always add the totals first, then divide.' },
      {
        check: {
          ask: 'A supplier had 10 defects in 5,000 units in March and 10 defects in 20,000 units in April. What is the combined PPM?',
          replies: ['1,250', '800', '500', '2,000'],
          right: 1,
          why: '20 defects ÷ 25,000 units = 0.0008, which is 800 PPM. The average of 2,000 and 500 is 1,250, which overstates it.',
        },
      },
      { say: 'Third, find the few causes behind most of the trouble. A Pareto table lists causes from biggest to smallest. A couple usually make up most of it.' },
      {
        say: 'Say Hadiza sorted 100 bad units by what was wrong with them.',
        board: {
          title: 'A Pareto table',
          lines: [
            'Defects in 100 bad units, by cause',
            'Wrong label 41 · dented 27 · short count 18',
            'Cracked 9 · other 5',
            'Top two: 41 + 27 = 68 of 100',
            'Fix those two first',
          ],
        },
      },
      { say: 'Fix the biggest cause first. Then ask whether the cause is on the supplier’s side or yours. Sometimes your own habits make a supplier look bad.' },
      {
        lab: {
          title: 'The late orders',
          at: 2,
          intro: 'Come over to the manifest desk. Marcus has the receiving log for the last 200 orders from one supplier. Let us find what is behind the late ones.',
          steps: [
            {
              do: 'Read the log summary',
              see: 'Of 200 orders, 30 arrived late. None was short. Marcus has split them by the day we created the order.',
            },
            {
              do: 'Read the Thursday and Friday orders',
              see: 'Orders created Monday to Wednesday: 120 orders, 6 late. Orders created Thursday or Friday: 80 orders, 24 late.',
            },
            {
              do: 'Work out the Thursday-Friday rate',
              ask: 'What share of the Thursday and Friday orders were late?',
              replies: ['12%', '30%', '24%'],
              right: 1,
              why: '24 ÷ 80 = 0.30, or 30%.',
            },
            {
              do: 'Work out the Monday-Wednesday rate',
              ask: 'And what share of the Monday to Wednesday orders?',
              replies: ['5%', '6%', '20%'],
              right: 0,
              why: '6 ÷ 120 = 0.05, or 5%. The rate is six times higher at the end of the week.',
            },
            {
              do: 'Look at the order dates',
              see: 'Marcus checks the paper. Thursday orders were created on Thursday but not approved until Monday, because our own approver is out on Thursdays and Fridays. The supplier got them with no time to ship.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the best fix?',
              replies: [
                'Fine the supplier for every late order',
                'Name a backup approver for Thursdays and Fridays, then watch the late rate',
                'Place all orders on Mondays only',
              ],
              right: 1,
              why: 'The delay was ours. Fixing our own approval step addresses the cause, and tracking the late rate proves whether it worked.',
            },
          ],
          record: 'In your own words: how did splitting the late orders by day reveal the cause?',
          after: 'Splitting the data was the whole trick. A single OTIF number never showed it.',
        },
      },
      { say: 'To find a cause, keep asking why. Stop when you reach something somebody can change. Here is that chain for the same case.' },
      {
        say: 'Five whys is a habit, not a law. Sometimes it takes three, and sometimes six.',
        board: {
          title: 'Asking why',
          lines: [
            'Orders arrive late. Why? The truck leaves late.',
            'Why? The orders reach the supplier after its cutoff.',
            'Why? Thursday orders sit unapproved until Monday.',
            'Why? Our approver is out two days a week.',
            'Cause: our own approval step',
          ],
        },
      },
      {
        check: {
          ask: 'Late orders cluster on orders our team released on Fridays. What is the best next step?',
          replies: [
            'Drop the supplier at once',
            'Raise the price you pay',
            'Look at our own release process for Friday orders and talk to the supplier',
          ],
          right: 2,
          why: 'The pattern points at our own process as much as the supplier. Check ours, then work on it together. Firing a supplier for our own delay fixes nothing.',
        },
      },
      {
        solve: {
          title: 'Which causes matter most',
          prompt: 'A supplier’s 240 defects had these causes: labels 96, dents 60, short counts 48, cracks 24, other 12. What percent of all defects come from the top two causes?',
          answer: 65,
          tolerance: 0.2,
          unit: '%',
          accept: ['65%'],
          hints: [
            'Find the two largest causes and add them.',
            'Labels 96 + dents 60 = 156. Divide by 240, then multiply by 100.',
          ],
          solution: 'Top two = 96 + 60 = 156. 156 ÷ 240 = 0.65, or 65%. Fixing labels and dents would remove about two thirds of the defects.',
          after: 'Two causes out of five carry most of the weight. That is why a Pareto table saves effort.',
        },
      },
      {
        note: {
          prompt: 'Pick something you rely on, such as a bus, a delivery or a class assignment. Write three numbers you could track to judge it.',
          example: 'Bus: minutes late, buses missed per week, days it was full.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: read the trend, add totals before dividing, split the data, and keep asking why.' },
    ],
    recap: [
      'Read a scorecard as a trend over several months, not as one number.',
      'Combine PPM by adding defects and units first, then dividing. Never average the monthly rates.',
      'A Pareto table shows the few causes that carry most of the defects. Fix those first.',
      'Split the data and ask why until you reach a cause. It is sometimes your own process, not the supplier’s.',
    ],
    words: [
      { term: 'trend', means: 'the direction a number moves over several periods' },
      { term: 'Pareto table', means: 'a list of causes sorted from biggest to smallest to show which few matter most' },
      { term: 'root cause', means: 'the underlying reason a problem happens, which you can fix' },
      { term: 'receiving log', means: 'the record of what arrived, when, and in what condition' },
    ],
    homework: {
      deed: 'Track 10 real deliveries and find one cause behind the late ones',
      how: '1. Collect 10 recent deliveries you can check: online orders, a meal service, mail, or the bus. Use order emails if you have no log. 2. For each, write the promised date and the actual date. 3. Mark each late or on time and work out the on-time rate. 4. Sort the late ones by something you can see: day of the week, seller, time of order. 5. Write one likely cause and one thing you could change.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'scm302-9',
    title: 'Running a request for quotation',
    minutes: 14,
    goals: [
      'Choose between an RFI, an RFQ and an RFP and write a fair specification',
      'Compare quotes in a sheet after dropping bids that miss the spec',
      'Write a short recommendation a manager can act on',
    ],
    steps: [
      {
        say: 'Today is a workday. Dana runs a small coffee roaster. She says: we need 5,000 bags for the spring blend, quotes by Friday, and I need your pick.',
        board: {
          title: 'SCM 302 · Lesson 9: Running an RFQ',
          lines: [
            'The case: 5,000 bags for a coffee roaster',
            'RFI, RFQ or RFP: which to send',
            'Same request, same deadline, every bidder',
            'Compare in a sheet, then tell the manager',
          ],
        },
      },
      { say: 'Your first job is to know what to ask for. Three documents are common. They sound alike and they do different jobs.' },
      {
        say: 'Learn the three by their jobs. Most buyers use them in this order when they are starting with a new market.',
        board: {
          title: 'Three kinds of request',
          lines: [
            'RFI, request for information: who can do this?',
            'RFQ, request for quotation: price this exact spec',
            'RFP, request for proposal: suggest a solution and price it',
            'A defined item gets an RFQ; an open problem gets an RFP',
          ],
        },
      },
      { say: 'Bags are a defined item, so you send an RFQ. An RFQ is fair only if every bidder prices the same thing. That means a written specification.' },
      {
        say: 'Keep the spec short and checkable. Anything a bidder could read two ways will come back as two different prices.',
        board: {
          title: 'The spec for Dana’s bags',
          lines: [
            'Holds 12 ounces of whole-bean coffee',
            'Resealable, with a one-way valve',
            'Printed in one color, our logo, artwork supplied',
            'Quantity 5,000, delivered to our door',
            'Quote due Friday, 5 p.m., valid for 30 days',
          ],
        },
      },
      { say: 'Send the same request, the same facts and the same deadline to every bidder, three to five of them. If one asks a question, share the answer with all.' },
      { say: 'Keep bids confidential. Never tell one bidder another’s price to push it down. It is unfair, and many companies’ rules and many contracts forbid it.' },
      { say: 'For a new U.S. supplier, also ask for paperwork: a W-9 tax form, proof of insurance and a short questionnaire. Accounts needs the W-9 to pay them.' },
      {
        lab: {
          title: 'Three bids and three samples',
          at: 1,
          intro: 'Come over to the crates. Hadiza has a sample bag and a quote from each of the three bidders for Dana’s order.',
          steps: [
            {
              do: 'Read the three quotes',
              see: 'Bidder 1: $0.31 a bag, delivered. Bidder 2: $0.27 a bag, plus $300 freight on the whole order. Bidder 3: $0.29 a bag, delivered.',
            },
            {
              do: 'Check each sample against the spec',
              see: 'Bidders 1 and 2 sent resealable bags with a one-way valve. Bidder 3’s sample bag has no valve at all, and the spec asks for one.',
            },
            {
              do: 'Decide about Bidder 3',
              ask: 'What do you do with Bidder 3’s quote?',
              replies: [
                'Keep it: it is cheaper than Bidder 1',
                'Mark it as not meeting the spec and ask for a new quote with the valve',
                'Choose it and fit a valve ourselves later',
              ],
              right: 1,
              why: 'A bid that misses the spec is not the same product, so its price cannot be compared. Ask for a corrected quote or leave it out.',
            },
            {
              do: 'Put Bidder 2 on a delivered basis',
              ask: 'What is Bidder 2’s total for 5,000 bags, with freight?',
              replies: ['$1,350', '$1,650', '$1,500'],
              right: 1,
              why: '5,000 × $0.27 = $1,350, plus $300 freight = $1,650. That is $0.33 a bag.',
            },
            {
              do: 'Compare the totals',
              ask: 'Bidder 1’s total is $1,550. Which compliant bid is cheaper, and by how much?',
              replies: ['Bidder 1, by $100', 'Bidder 2, by $300', 'Bidder 2, by $100'],
              right: 0,
              why: 'Bidder 2’s $0.27 looked cheapest, but with freight it totals $1,650, which is $100 more than Bidder 1’s $1,550.',
            },
            {
              do: 'Read the lead times',
              ask: 'Dana needs the bags in three weeks. Bidder 1 quotes four weeks and Bidder 2 two weeks. What next?',
              replies: [
                'Recommend Bidder 1 and say nothing about timing',
                'Ask Bidder 1 whether it can ship in three weeks, and tell Dana the risk and the option',
                'Switch to Bidder 2 because it is faster',
              ],
              right: 1,
              why: 'A cheaper bid that misses the date is not a solution. Ask if the date can be met, and give Dana the risk and the $100 option of Bidder 2.',
            },
          ],
          record: 'In your own words: why did the lowest per-bag price not give the lowest total?',
          after: 'That is a real bid comparison: drop what fails the spec, put the rest on one basis, then look at the dates.',
        },
      },
      { say: 'Back at your desk, put the quotes in a sheet, in Excel or Google Sheets. One row for each bidder and one column for each cost.' },
      {
        say: 'Keep the sheet plain enough that Dana can read it in a minute.',
        board: {
          title: 'The comparison sheet',
          lines: [
            'Columns: bidder · unit price · setup · freight · total',
            'One row each, all for the same quantity: 5,000',
            'Add a column: meets the spec? yes or no',
            'Drop bids that fail before you compare price',
            'Keep notes: lead time, terms, references',
          ],
        },
      },
      {
        solve: {
          title: 'The all-in price per bag',
          prompt: 'A bidder quotes $0.27 a bag for 5,000 bags and charges $300 freight for the whole order. What is its all-in price per bag, in dollars?',
          answer: 0.33,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['$0.33'],
          hints: [
            'First find the whole order’s cost: 5,000 bags at $0.27, plus the freight.',
            '5,000 × 0.27 = 1,350. Add 300 to get 1,650, then divide by 5,000 bags.',
          ],
          solution: 'Bags = 5,000 × 0.27 = $1,350. Add freight $300 = $1,650. Per bag = 1,650 ÷ 5,000 = $0.33.',
          after: 'Always put a quote on a per-unit, delivered basis. That is how you compare it with the others.',
        },
      },
      {
        check: {
          ask: 'The lowest bidder has no resealable top, which the spec requires. What do you do?',
          replies: [
            'Pick it anyway and ask for the top later',
            'Mark it as not meeting the spec, and ask it to re-quote or leave it out',
            'Tell the other bidders its price so they can beat it',
          ],
          right: 1,
          why: 'A bid that misses the spec is not comparable. Asking for a corrected quote is fair. Sharing its price with others breaks bid confidentiality.',
        },
      },
      { say: 'Now the message to Dana. A manager wants the answer first, then the reason, then the risk. Four short lines beat two pages.' },
      {
        say: 'Here is the shape of the email. You will write one in a moment.',
        board: {
          title: 'The recommendation email',
          lines: [
            'Line 1: what you recommend and the total cost',
            'Line 2: why, in one or two facts',
            'Line 3: the risk and what you will do about it',
            'Line 4: what you need from her, and by when',
            'Attach the sheet; do not paste it in',
          ],
        },
      },
      {
        code: {
          title: 'Write to Dana',
          kind: 'write',
          prompt: 'Write the email to Dana in 45 to 110 words. Recommend a bidder, give the total cost, give a reason, name one risk and say what you need from her.',
          starter: 'Hi Dana, I got the quotes. Bidder 1 is OK. Let me know.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Says what you recommend', uses: 'recommend', flags: 'i' },
            { name: 'Gives a dollar total', uses: '\\$\\s?\\d' },
            { name: 'Names a risk', uses: 'risk|lead time|three weeks|four weeks|concern', flags: 'i' },
            { name: 'Asks Dana for something', uses: '\\b(please|need|let me know|tell me|confirm)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the answer: “I recommend Bidder 1 at $1,550 total.”',
            'Then give one reason (meets the spec, $100 cheaper than Bidder 2 with freight), one risk (four weeks against her three), and what you need from her (a decision by a day).',
          ],
          solution: 'Hi Dana, I recommend Bidder 1 for the 5,000 bags at $1,550 total, delivered, which is $0.31 a bag. It meets the spec, with a resealable top and a one-way valve, and it is $100 cheaper than Bidder 2 once freight is added. The risk is lead time: Bidder 1 quotes four weeks and you need the bags in three. I am asking whether it can ship sooner. Please tell me by Thursday if Bidder 2 at $1,650 is worth it. The sheet is attached.',
          review: 'Look for the recommendation first, a total in dollars, one or two reasons that are facts, an honest risk, and a clear request with a time. Warm and short.',
          after: 'Good. Dana can act on that without opening anything else.',
        },
      },
      {
        check: {
          ask: 'A bidder asks whether the bag could hold 14 ounces instead of 12. That would change the spec. What do you do?',
          replies: [
            'Tell only that bidder yes, to win its goodwill',
            'Ignore the question',
            'Decide first, then send the answer to every bidder',
          ],
          right: 2,
          why: 'A change to the spec must reach all bidders at once, or they are no longer pricing the same thing and the comparison is unfair.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must every bidder get the same request and the same deadline?',
          look: ['same', 'fair', 'compare', 'spec'],
          model: 'So every bid prices the same thing. If bidders see different requests, their prices cannot be compared, and a bidder with extra information has an unfair edge.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: write a clear spec, send it to everyone alike, put the bids on one basis, and tell your manager the answer first.' },
    ],
    recap: [
      'An RFI finds suppliers, an RFQ prices a defined spec, and an RFP asks for a solution and a price.',
      'Send every bidder the same spec, facts and deadline. Share answers with all, and keep bids confidential.',
      'Drop bids that miss the spec, then compare the rest per unit on a delivered basis in one sheet.',
      'Tell the manager the recommendation first, then the reason, the risk and what you need from her.',
    ],
    words: [
      { term: 'RFQ', means: 'request for quotation: a request for prices on a defined item' },
      { term: 'RFP', means: 'request for proposal: a request for a solution and its price' },
      { term: 'specification', means: 'a written description of exactly what is to be bought' },
      { term: 'bid', means: 'a supplier’s offer in answer to a request' },
      { term: 'W-9', means: 'a U.S. tax form a supplier fills in so it can be paid and reported' },
    ],
    homework: {
      deed: 'Run a mini RFQ for something small and compare three quotes in a sheet',
      how: '1. Choose a small thing a group you know buys: club T-shirts, flyers, a cake, trophies. 2. Write a spec in five lines: what, how many, size or quality, delivery, deadline. 3. Send the same message to three sellers, or if you cannot, use three published prices. Do not order unless you would anyway. 4. Put the quotes in a sheet with every cost, a total per unit and a column for meets-the-spec. 5. Write the four-line recommendation email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'scm302-10',
    title: 'From order to payment: the three-way match',
    minutes: 14,
    goals: [
      'Follow a purchase from requisition to payment and the papers behind each step',
      'Run a three-way match and work out what is owed',
      'Spot the controls that stop errors and fraud',
    ],
    steps: [
      {
        say: 'Accounts sends you an invoice for 500 cartons and a note: the warehouse says only 480 arrived. Do we pay? That is an ordinary Tuesday for a buyer.',
        board: {
          title: 'SCM 302 · Lesson 10: From order to payment',
          lines: [
            'The case: an invoice that does not match',
            'Requisition, order, receipt, invoice, payment',
            'The three-way match',
            'Controls that stop mistakes and fraud',
          ],
        },
      },
      { say: 'Behind every payment is a chain of records. They live in an ERP system, such as SAP or Oracle, or in accounting software such as QuickBooks.' },
      {
        say: 'Learn the chain in order. Each link is a record, and each record has an owner.',
        board: {
          title: 'The buying chain',
          lines: [
            'Requisition: someone asks to buy, a manager approves',
            'Purchase order, the PO: the formal order to the supplier',
            'Receiving report: what truly arrived, counted',
            'Invoice: the supplier’s bill',
            'Payment: only after the match',
          ],
        },
      },
      { say: 'The PO is the heart of it. It names the item, quantity, agreed price, delivery date and terms. It turns a quote into a binding order.' },
      { say: 'A rule many companies keep is no PO, no pay. It stops people from ordering by phone and leaving accounts to find out afterward.' },
      { say: 'Now the check. The three-way match compares the PO, the receiving report and the invoice. Quantity, price and terms must agree.' },
      {
        say: 'Here is the invoice that arrived, set beside the other two papers.',
        board: {
          title: 'The three-way match',
          lines: [
            'PO: 500 cartons at $4.20 = $2,100',
            'Receiving report: 480 arrived, signed',
            'Invoice: 500 cartons at $4.20 = $2,100',
            'Mismatch: the invoice bills 20 that did not arrive',
            'Pay for what arrived: 480 × $4.20 = $2,016',
          ],
        },
      },
      { say: 'Small differences happen. So firms set a tolerance, such as 2% or $50. Inside it the invoice is paid. Outside it a person looks.' },
      {
        check: {
          ask: 'A PO says 200 units at $5.00. Receiving counted 200. The invoice says 200 at $5.25. What should happen?',
          replies: [
            'Pay the invoice: the count is right',
            'Hold payment and ask the supplier to correct the price or explain',
            'Pay $5.00 a unit and tell nobody',
          ],
          right: 1,
          why: 'The price does not match the PO, so the match fails. Hold the invoice, ask for a corrected one or an explanation, and keep the record straight.',
        },
      },
      {
        lab: {
          title: 'Three papers clipped together',
          at: 2,
          intro: 'Come over to the manifest desk. Marcus has three papers clipped together for one order of cartons, and a second invoice on top.',
          steps: [
            {
              do: 'Read the three papers',
              see: 'PO: 500 cartons at $4.20, terms 2/10 net 30. Receiving report, signed by Hadiza: 480 cartons in good order. Invoice dated May 3: 500 cartons at $4.20, $2,100.',
            },
            {
              do: 'Find the mismatch',
              ask: 'What does not match?',
              replies: [
                'The price',
                'The quantity: the invoice bills 20 cartons that did not arrive',
                'The payment terms',
              ],
              right: 1,
              why: 'The price is $4.20 on both. The invoice bills 500 but only 480 arrived.',
            },
            {
              do: 'Work out what is owed',
              ask: 'What is owed for the cartons that arrived?',
              replies: ['$2,100', '$2,016', '$1,975'],
              right: 1,
              why: '480 × $4.20 = $2,016. Ask the supplier for a corrected invoice or a credit note for the other 20 cartons.',
            },
            {
              do: 'Look at the second invoice',
              see: 'A second invoice from the same supplier is for 300 cartons at $4.35. The PO says $4.20. It also carries a note: “Our bank account has changed. Please pay the new account below.”',
            },
            {
              do: 'Price the difference',
              ask: 'The price is 15 cents over the PO on 300 cartons. What is the overcharge?',
              replies: ['$15', '$45', '$450'],
              right: 1,
              why: '0.15 × 300 = $45. Small per unit, but the invoice still fails the match.',
            },
            {
              do: 'Handle the bank note',
              ask: 'What do you do about the new bank account?',
              replies: [
                'Pay the new account to be safe',
                'Call the supplier on a number from your own files and pay nothing until it is confirmed',
                'Reply to the email and ask whether it is true',
              ],
              right: 1,
              why: 'A reply goes to whoever sent the email, who may be a fraudster. A number from your own records reaches the real supplier.',
            },
          ],
          record: 'In your own words: why check bank-detail changes by phone and not by email?',
          after: 'Changed bank details are a classic fraud. One phone call to a known number stops it.',
        },
      },
      { say: 'Two more controls matter. The first is to split the jobs. The person who orders should not be the one who receives the goods and approves the payment.' },
      {
        say: 'When one person does all three, a fake supplier or a padded invoice can go unseen. Here is the whole set of controls in one place.',
        board: {
          title: 'Controls that protect the company',
          lines: [
            'Split duties: order, receive and pay by different people',
            'No PO, no pay',
            'Check new bank details by phone, on a known number',
            'Check for repeated invoice numbers',
            'Keep every paper under its PO number',
          ],
        },
      },
      { say: 'Fraud is why this matters. A common one is an email saying our bank details have changed. Always check using a number already on file.' },
      {
        say: 'Now terms. They tell you when to pay, and they are counted from a date written on the paper.',
        board: {
          title: 'Terms on a real invoice',
          lines: [
            'Invoice dated May 3 · terms 2/10 net 30',
            'Discount deadline: May 13',
            'Full amount due: June 2',
            'Check whether days count from invoice or delivery',
          ],
        },
      },
      {
        solve: {
          title: 'Taking the discount',
          prompt: 'The invoice is for the 480 cartons that arrived: $2,016. The terms are 2/10 net 30. How much do you pay if you take the discount?',
          answer: 1975.68,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$1,975.68'],
          hints: [
            'The discount is 2% of the invoice. Find 2% of $2,016 first.',
            '2% of 2,016 is 40.32. Subtract it from 2,016.',
          ],
          solution: 'Discount = 0.02 × 2,016 = $40.32. You pay 2,016 − 40.32 = $1,975.68, on or before the discount deadline.',
          after: 'Two percent for paying twenty days early is worth taking if your cash allows. We priced that in lesson two.',
        },
      },
      {
        check: {
          ask: 'The same invoice number arrives twice, a week apart, for the same amount. What do you do?',
          replies: [
            'Pay both: they may be separate orders',
            'Pay the second because it is newer',
            'Hold the second and check it against what was already paid',
          ],
          right: 2,
          why: 'Repeated invoice numbers are a classic double-payment risk. Check the payment record, and pay only what is truly owed.',
        },
      },
      {
        note: {
          prompt: 'Think of one real purchase of yours with a receipt. Write which three records would prove you got what you paid for.',
          example: 'Order confirmation, delivery photo, card statement.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: match the order, the receipt and the invoice, pay what is right, and trust nothing that asks for new bank details by email.' },
    ],
    recap: [
      'The buying chain is requisition, purchase order, receiving report, invoice and payment, each with its own record.',
      'A three-way match compares the PO, the receiving report and the invoice. Pay for what arrived, at the agreed price.',
      'Set a tolerance, hold invoices outside it, and ask the supplier for a corrected invoice or a credit note.',
      'Split ordering, receiving and paying between people, and check changed bank details by phone on a known number.',
    ],
    words: [
      { term: 'purchase order', means: 'the formal order a buyer sends a supplier, naming item, quantity, price and terms (PO)' },
      { term: 'receiving report', means: 'the record of what truly arrived and in what condition' },
      { term: 'three-way match', means: 'checking the PO, receiving report and invoice agree before paying' },
      { term: 'tolerance', means: 'the small difference a company lets pass without review' },
      { term: 'segregation of duties', means: 'giving ordering, receiving and paying to different people to stop fraud' },
      { term: 'credit note', means: 'a document from a supplier that reduces what you owe' },
    ],
    homework: {
      deed: 'Check one real purchase against its order, delivery and charge',
      how: '1. Choose a real purchase from the last month: an online order, a subscription or a bill. 2. Gather three records: the order confirmation, the delivery or usage record, and the charge on your card or bank statement. 3. Check quantity, price and date across all three. 4. Note any difference, however small. 5. Write what you would do to fix it, and one habit you will keep, such as saving confirmation emails.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'scm302-11',
    title: 'Price rises, renewals and honest dealing',
    minutes: 14,
    goals: [
      'Test a supplier’s price rise against its costs and a published index',
      'Describe a fair price-adjustment clause',
      'Follow the rules on gifts, conflicts of interest and collusion',
    ],
    steps: [
      {
        say: 'Dana is back. Your carton supplier writes: because of rising costs, prices go up 8% next quarter. She asks: is that fair, and what do we say?',
        board: {
          title: 'SCM 302 · Lesson 11: Price rises and renewals',
          lines: [
            'The case: a supplier asks for 8% more',
            'Find out what is behind the increase',
            'A fair price clause tied to an index',
            'Honest dealing: gifts, conflicts, collusion',
          ],
        },
      },
      { say: 'Do not answer on the spot, and do not simply accept. Your first job is to learn what the increase is made of.' },
      { say: 'Ask for a cost breakdown. Suppliers differ in how open they are, but many will show the shares: materials, labor, overhead and margin.' },
      {
        say: 'Now test the ask against what those costs did. Here are the numbers the supplier gave.',
        board: {
          title: 'What is behind 8%?',
          lines: [
            'Carton $4.00: materials 50%, labor 25%, overhead 15%, margin 10%',
            'Materials up 3% · labor up 4% · overhead flat',
            'Justified rise: 50% × 3% + 25% × 4% = 2.5%',
            '2.5% of $4.00 = $0.10',
            'The ask is 8%, which is $0.32',
          ],
        },
      },
      { say: 'Where do you check the cost moves? In public data. In the U.S., the Bureau of Labor Statistics publishes producer price indexes for many goods.' },
      { say: 'Never say they are lying. Say: here is what I see in the data, help me understand the gap. The facts do the pushing, not the tone.' },
      {
        check: {
          ask: 'Materials are 60% of a price, and the materials index rose 5%. Other costs are flat. What rise do the costs justify?',
          replies: ['3%', '5%', '12%'],
          right: 0,
          why: 'Only the materials share moved: 60% × 5% = 3%. The index rise is not the price rise, because materials are only part of the price.',
        },
      },
      { say: 'Now think of the clause, not just this one rise. A good contract says how the price may change. A common method ties it to a published index.' },
      {
        say: 'A clause like this means you stop arguing over each rise, because the rule decides.',
        board: {
          title: 'A price adjustment clause',
          lines: [
            'Price changes once a quarter, with 60 days’ notice',
            'Change = index movement × the share of price it covers',
            'It works both ways: prices can fall as well as rise',
            'A cap: no more than 5% in any year',
            'A right to re-bid if the cap is passed',
          ],
        },
      },
      {
        lab: {
          title: 'The renewal across the table',
          at: 0,
          intro: 'Come to the demonstration table. The supplier’s card and the buyer’s card are out for the carton renewal.',
          steps: [
            {
              do: 'Read the supplier’s card',
              see: 'The price now is $4.00. The supplier asks for +8%, to $4.32. Its cost shares are materials 50%, labor 25%, overhead 15%, margin 10%. Materials are up 3%, labor up 4%, overhead flat.',
            },
            {
              do: 'Work out the justified rise',
              ask: 'What total rise do those cost moves justify?',
              replies: ['2.5%', '3.5%', '8%'],
              right: 0,
              why: 'Materials: 50% × 3% = 1.5%. Labor: 25% × 4% = 1.0%. Overhead: none. Total 2.5%.',
            },
            {
              do: 'Read the buyer’s card',
              see: 'The buyer’s alternative: another carton maker quotes $4.12 delivered, and switching would cost about $0.08 a carton. The buyer uses 100,000 cartons a year.',
            },
            {
              do: 'Price the buyer’s walk-away',
              ask: 'What is the highest price the buyer should accept before switching?',
              replies: ['$4.12', '$4.20', '$4.32'],
              right: 1,
              why: 'The alternative costs $4.12 plus $0.08 to switch, so $4.20. Any price above that is worse than walking away.',
            },
            {
              do: 'Choose the reply',
              ask: 'Which reply is best?',
              replies: [
                'We accept 8%. You know your business.',
                'Costs look like 2.5%. We can do $4.10 from next quarter, with a year of orders.',
                'Eight percent is robbery. We are leaving.',
              ],
              right: 1,
              why: '$4.10 is the old price plus the justified 2.5%. Offering a year of volume for price stability is an if-then trade. Both extremes close the door.',
            },
            {
              do: 'Count what is at stake',
              ask: 'On 100,000 cartons a year, how much more does 8% cost than the 2.5% rise?',
              replies: ['$22,000', '$32,000', '$55,000'],
              right: 0,
              why: '8% is $0.32 and 2.5% is $0.10, a gap of $0.22. Times 100,000 cartons is $22,000 a year.',
            },
          ],
          record: 'In your own words: what did the cost breakdown give the buyer that the 8% letter did not?',
          after: 'The breakdown turned an argument about fairness into arithmetic. That is the whole skill.',
        },
      },
      { say: 'Honest dealing matters in these talks. Buyers get gifts, favors and friendly offers. Most companies have a policy, often with a small value limit.' },
      { say: 'A conflict of interest is a personal tie that could sway your choice, such as a relative who owns a bidder. Say so in writing and step aside.' },
      {
        say: 'One rule above the rest: do not agree with competitors on prices or to rig bids. That is illegal in the U.S. and many other countries.',
        board: {
          title: 'Honest dealing',
          lines: [
            'Gifts: follow the policy and decline anything of value',
            'Conflicts: disclose any tie and step aside',
            'Bids stay confidential, for every bidder',
            'No price-fixing, no bid-rigging, ever',
            'When unsure, ask compliance or the company lawyer',
          ],
        },
      },
      {
        check: {
          ask: 'A supplier’s rep offers you two $200 game tickets while a contract is out for bid. What do you do?',
          replies: [
            'Accept: it is only a game',
            'Decline, and tell your manager about the offer',
            'Accept, but tell no one',
          ],
          right: 1,
          why: 'A gift of value during a bid looks like influence, even if you mean none. Declining and telling your manager keeps your choice clean.',
        },
      },
      {
        solve: {
          title: 'The justified price rise',
          prompt: 'A part costs $5.00. Its supplier’s costs are materials 40% and labor 30%, the rest flat. Materials rose 6% and labor rose 2%. What price rise per part do those costs justify, in dollars?',
          answer: 0.15,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['$0.15'],
          hints: [
            'Work out the percent rise of the whole price: each share times its change, then add.',
            'Materials 40% × 6% = 2.4%. Labor 30% × 2% = 0.6%. The total is 3.0% of $5.00.',
          ],
          solution: 'Materials: 0.40 × 6% = 2.4%. Labor: 0.30 × 2% = 0.6%. Total rise = 3.0%. 3.0% of $5.00 = $0.15 per part.',
          after: 'Now you can answer a letter with numbers, not feelings.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why tie a price to a published index instead of arguing about each rise?',
          look: ['index', 'fair', 'public', 'both'],
          model: 'An index is public and neutral, so both sides trust it. The price moves by a rule, in both directions, so there is no new argument each time.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: ask for the breakdown, test it against public data, and keep your dealing clean.' },
    ],
    recap: [
      'Answer a price rise with a cost breakdown. Rise = each cost share × its change, added up.',
      'Use public data, such as a producer price index, and keep a calm tone: help me understand the gap.',
      'A price-adjustment clause ties price to an index, works both ways, and has notice and a cap.',
      'Decline gifts of value during a bid, disclose conflicts, keep bids confidential and never fix prices.',
    ],
    words: [
      { term: 'cost breakdown', means: 'a supplier’s split of its price into materials, labor, overhead and margin' },
      { term: 'price index', means: 'a published number showing how prices of a group of goods have moved' },
      { term: 'price adjustment clause', means: 'a contract term that says how and when the price may change' },
      { term: 'conflict of interest', means: 'a personal tie that could affect a business decision' },
      { term: 'collusion', means: 'competitors secretly agreeing, for example to fix prices or rig bids' },
    ],
    homework: {
      deed: 'Look up a real price index and draft a reply to a price rise',
      how: '1. Open the Bureau of Labor Statistics producer price index page and pick a product group you know, such as paper or food. 2. Note its percent change over the last 12 months. 3. Imagine a supplier asking 8% more: guess a cost split (materials, labor, overhead, margin) and work out the justified rise. 4. Write a four-sentence reply that asks for the breakdown, cites the index, and offers a trade. Save it as a file.',
      link: 'https://www.bls.gov/ppi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'scm302-12',
    title: 'Onboarding a new supplier',
    minutes: 14,
    goals: [
      'List what a supplier file holds and why each item is there',
      'Screen a supplier for money, rules and risk before the first order',
      'Write a clear corrective action request',
    ],
    steps: [
      {
        say: 'Dana has picked a new bag maker, Brightline Packaging, and wants to start Monday. Before the first order, your company must onboard the supplier.',
        board: {
          title: 'SCM 302 · Lesson 12: Onboarding a supplier',
          lines: [
            'The case: a new supplier wants to start Monday',
            'The onboarding file: what to collect',
            'Screens: money, rules and risk',
            'Approve, hold or reject, in writing',
          ],
        },
      },
      { say: 'Onboarding protects you. A supplier file shows you checked who you are paying, that they are who they claim, and that they can do the work.' },
      {
        say: 'Here is the usual list. Each paper answers one question.',
        board: {
          title: 'The onboarding file',
          lines: [
            'Tax form: a W-9 for a U.S. supplier',
            'Certificate of insurance, with the limits you require',
            'Quality certificate, such as ISO 9001, in date',
            'Signed code of conduct and conflict-of-interest form',
            'Bank details, verified by a call',
          ],
        },
      },
      { say: 'The W-9 says who gets the payment. Insurance says who pays if something goes wrong. A quality certificate says they follow a recognized system.' },
      { say: 'ISO 9001 is a quality management standard from the International Organization for Standardization. A certificate lapses, so check its date.' },
      { say: 'Screen for legal risk too. In the U.S., firms check that a supplier is not on the sanctions lists of the Treasury’s Office of Foreign Assets Control.' },
      { say: 'Add a financial check. A supplier close to going broke is a supply risk. A credit report or recent statements will show how it is doing.' },
      {
        say: 'Then look at the chain. You met these risks in SCM 301: where the goods come from, and what happens if one plant stops.',
        board: {
          title: 'Screens before the first order',
          lines: [
            'Sanctions: check the U.S. Treasury lists',
            'Financial health: credit report, statements',
            'Insurance limits meet our rule',
            'Ownership: any tie to our own staff?',
            'Sub-suppliers: who else is in the chain?',
          ],
        },
      },
      {
        lab: {
          title: 'Brightline’s file, item by item',
          at: 2,
          intro: 'Come over to the manifest desk. Marcus has Brightline Packaging’s onboarding file open. We will check it item by item, as an approver would.',
          steps: [
            {
              do: 'Read what is in the file',
              see: 'The file has a W-9, a signed code of conduct, a bank letter and insurance of $500,000 in liability cover. Our rule says $1,000,000. The ISO 9001 certificate expired in March. The credit report is steady.',
            },
            {
              do: 'Check the insurance',
              ask: 'Our rule requires $1,000,000 of cover. Brightline has $500,000. What is the finding?',
              replies: [
                'No finding: some insurance is enough',
                'The cover is half of what we require, so it must be raised or an exception approved',
                'Reject Brightline at once',
              ],
              right: 1,
              why: 'A shortfall against your own rule is a finding. The fix is more cover or a written exception from the right person, not a silent pass.',
            },
            {
              do: 'Check the quality certificate',
              ask: 'The ISO certificate expired in March. What do you ask for?',
              replies: [
                'A current certificate, or proof that renewal is under way',
                'Nothing: they were certified once',
                'A discount on price',
              ],
              right: 0,
              why: 'A lapsed certificate says nothing about today. Ask for the current one or proof of renewal.',
            },
            {
              do: 'Run the sanctions search',
              see: 'Marcus runs Brightline’s name and owners through the Treasury’s sanctions search. No match. He saves a screenshot with the date in the file.',
            },
            {
              do: 'Read the owner’s name',
              see: 'The form lists the owner as Priya Nair. The buyer on the account, Sam Nair, declared no link. When asked, Sam says Priya is his cousin.',
            },
            {
              do: 'Decide the status',
              ask: 'What status should the file get?',
              replies: [
                'Approved: no need to wait for anything',
                'On hold until the papers arrive and the tie is disclosed, with someone else leading',
                'Rejected for good, and Sam is disciplined',
              ],
              right: 1,
              why: 'The gaps can be fixed and the tie can be managed. Hold the first order, get the papers, disclose in writing, and hand the decision to someone else.',
            },
          ],
          record: 'In your own words: which finding was the most serious, and why?',
          after: 'Notice the tie was found because the form asked. Most conflicts are managed fine once they are written down.',
        },
      },
      {
        check: {
          ask: 'A supplier’s ISO 9001 certificate expired in March, and it is now June. What do you do?',
          replies: [
            'Accept it: they were certified once',
            'Ask for a current certificate or proof of renewal before approving',
            'Delete the quality requirement from the file',
          ],
          right: 1,
          why: 'The certificate shows nothing once it has lapsed. Ask for a current one or proof that renewal is under way before approving.',
        },
      },
      { say: 'When something is missing, say so plainly and say what is needed. A short written note, with a date, protects everyone.' },
      { say: 'That note has a name: a corrective action request, or CAR. It says what is wrong, what must be fixed, by when, and how you will check.' },
      {
        say: 'Keep a CAR calm and exact. It is a work document, not a complaint.',
        board: {
          title: 'A corrective action request',
          lines: [
            'What we found: the exact fact, and the document',
            'What the rule or contract requires',
            'What we need, and by what date',
            'How we will check it',
            'What happens if it is not done, stated calmly',
          ],
        },
      },
      {
        code: {
          title: 'Write to Brightline',
          kind: 'write',
          prompt: 'Write a short email to Brightline. Name the two problems, say what you need and by what date, and say what happens next. Use 50 to 120 words.',
          starter: 'Your file is bad. Fix it.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Names the insurance problem', uses: 'insurance', flags: 'i' },
            { name: 'Names the certificate problem', uses: 'ISO|certificate', flags: 'i' },
            { name: 'Gives a date or time limit', uses: '(by|before|within)\\s+(\\w+\\s+){0,2}(\\d+|Friday|Monday|Tuesday|Wednesday|Thursday|days|weeks)', flags: 'i' },
            { name: 'Says what happens next', uses: 'first order|hold|until|approv', flags: 'i' },
          ],
          hints: [
            'Open politely, then name each problem with its fact: the cover is $500,000 against $1,000,000 required, and the ISO certificate expired in March.',
            'Give a date to send both, and say what happens next: the first order waits until they arrive.',
          ],
          solution: 'Hello Priya, thank you for sending Brightline’s file. Two items need attention before we can place a first order. First, your certificate of insurance shows $500,000 of liability cover, and our requirement is $1,000,000. Second, your ISO 9001 certificate expired in March, so please send the current one or proof that renewal is under way. Please send both by June 20. We will hold the first order until we have them, and we will review the file again within two business days.',
          review: 'Look for two named problems with their facts, a date, what happens next, and a calm and respectful tone.',
          after: 'Clear and fair. A supplier can act on that without a phone call.',
        },
      },
      {
        check: {
          ask: 'Brightline’s owner turns out to be your buyer’s cousin. What is the right move?',
          replies: [
            'Say nothing: the price is good',
            'Disclose it in writing and have someone else lead the decision',
            'Reject Brightline without further checking',
          ],
          right: 1,
          why: 'A family tie is not wrong in itself. Disclosing it and handing the decision to someone else keeps the choice clean for everyone.',
        },
      },
      {
        note: {
          prompt: 'Write down three things a company should know about a supplier before it sends the first payment.',
          example: 'Who owns it, whether it is insured, and that its bank details are real.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: check the file, screen the risks, and put what is missing in writing with a date.' },
    ],
    recap: [
      'An onboarding file holds a tax form, insurance, a quality certificate, signed rules and verified bank details.',
      'Screen for sanctions, financial health, insurance limits, ownership ties and sub-suppliers before the first order.',
      'A corrective action request states the fact, the requirement, what is needed by when, and how it will be checked.',
      'Disclose any personal tie in writing and let someone else lead the decision.',
    ],
    words: [
      { term: 'onboarding', means: 'the checks and paperwork that approve a new supplier before the first order' },
      { term: 'certificate of insurance', means: 'a document from an insurer showing what cover a supplier has' },
      { term: 'ISO 9001', means: 'an international standard for quality management systems' },
      { term: 'sanctions list', means: 'a government list of people and firms you may not do business with' },
      { term: 'corrective action request', means: 'a written request to a supplier to fix a named problem by a date (CAR)' },
    ],
    homework: {
      deed: 'Build an onboarding checklist for a real business you depend on',
      how: '1. Pick a real business your family or a club pays regularly, such as an internet provider, a landlord or a print shop. 2. Write the eight onboarding items from the lesson: tax form, insurance, quality proof, signed rules, bank details, sanctions check, financial health, ownership ties. 3. Mark which ones you could check from public sources and which you could not. 4. Write a three-line status: approve, hold or reject, and why. 5. Write one sentence of a corrective action request for the biggest gap.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'scm302-13',
    title: 'Your project: plan your buying file',
    minutes: 14,
    goals: [
      'Pick a real purchase and write the need before looking at suppliers',
      'Set criteria and weights before collecting any quotes',
      'Plan the data to collect and the four sittings of the project',
    ],
    steps: [
      {
        say: 'For these last four lessons you build one thing and keep it: a buying file. It is a buyer’s work on a real purchase from your own life.',
        board: {
          title: 'SCM 302 · Lesson 13: Plan your buying file',
          lines: [
            'The project: a buying file for a real purchase',
            'Pick something you buy again and again',
            'Write the need, the criteria and the weights',
            'Plan the data and the four sittings',
          ],
        },
      },
      { say: 'What goes in the file? Four parts, plus a log of what you asked and what you were told. Everything we learned goes into one of them.' },
      {
        say: 'Here are the four parts. Each lesson from now on builds one, and each homework is that part, done in real life.',
        board: {
          title: 'The buying file',
          lines: [
            '1. Need and spec: what, how much, by when',
            '2. Scorecard: criteria, weights, scores',
            '3. Total cost: three options, every cost',
            '4. One-page recommendation, and the ask log',
            'Four sittings: plan, do, check, finish',
          ],
        },
      },
      { say: 'Choose well. Pick something you, or a group you belong to, buys again and again, worth at least about $100 a year, where you have a real choice.' },
      { say: 'Good picks: groceries, a phone plan, printer ink, club supplies, a team’s jerseys. Choose something you would honestly like to spend less on.' },
      { say: 'Avoid anything where a mistake could hurt someone, such as medicine or safety gear. Avoid anything that needs a signed contract just to get a quote.' },
      { say: 'Step one is the need. Write what you need, how much a year, and what good enough looks like. Do it before you look at a single supplier.' },
      {
        say: 'Here is a need statement a buyer could use. Notice that every line can be checked.',
        board: {
          title: 'A need statement',
          lines: [
            'Need: printing for the robotics club’s flyers',
            'Amount: about 600 pages a year',
            'Must have: color, ready within three days',
            'Nice to have: double-sided, pickup near school',
            'Budget: under $150 a year',
          ],
        },
      },
      { say: 'Then the criteria and weights. Pick four or five that matter, weight them to 100%, and write them down before you collect quotes, as in lesson five.' },
      {
        check: {
          ask: 'When should you set the weights for your scorecard?',
          replies: [
            'After you see the scores, so they fit',
            'Before you collect any quotes',
            'After you choose a supplier',
          ],
          right: 1,
          why: 'Weights are your strategy. If you set them after seeing the scores, you can nudge them until your favorite wins, and the card stops being evidence.',
        },
      },
      {
        lab: {
          title: 'Maya’s snack project',
          at: 0,
          intro: 'Come to the demonstration table. Maya is the treasurer of a hiking club. Her project card is here, and we will plan it with her.',
          steps: [
            {
              do: 'Read Maya’s card',
              see: 'Maya buys trail snacks for 25 people every month: about $90 at the nearest grocery store. Nobody has ever compared that with anything. One member has a nut allergy.',
            },
            {
              do: 'Write the need',
              ask: 'Which need statement is best?',
              replies: [
                'Cheap snacks for the club',
                '25 servings of nut-free trail snacks a month, under $80, picked up by the first Friday',
                'The best snacks we can find',
              ],
              right: 1,
              why: 'It says how much, what is required, the budget and the date, so each option can be checked against it. The others cannot be checked at all.',
            },
            {
              do: 'Set the criteria',
              ask: 'Which set of weights is set up right?',
              replies: [
                'Price 40, quality 25, convenience 20, nut-free safety 15, written before any quotes',
                'Price 50, quality 30, convenience 30, fixed after seeing the prices',
                'No weights: just pick the cheapest',
              ],
              right: 0,
              why: 'The first adds to 100, includes the safety need, and was set first. The second adds to 110 and was fitted to the prices.',
            },
            {
              do: 'Choose the options',
              ask: 'How many options should Maya compare, and which?',
              replies: [
                'Only the store she uses now',
                'Three or four, including the current store and one she has not tried',
                'Ten, to be thorough',
              ],
              right: 1,
              why: 'Three or four gives a real comparison without drowning in data. Include the current choice, or you will never know whether switching helps.',
            },
            {
              do: 'Plan the data',
              see: 'Maya lists for each option: price per serving, delivery cost, minimum order, nut-free labeling (the allergic member still reads every label), returns, and the date and source of each number.',
            },
            {
              do: 'Set the schedule',
              ask: 'What is a sensible plan for Maya’s four sittings?',
              replies: [
                'Everything in one night before the deadline',
                'Plan, collect, check, then write, saving the file after each sitting',
                'Collect first and decide the weights last',
              ],
              right: 1,
              why: 'Short sittings in order, each saved, keep the work honest and doable. Deciding weights last would let the scores steer the weights.',
            },
          ],
          record: 'In your own words: why did Maya’s need statement include a date and a budget?',
          after: 'A plan this clear takes half an hour, and it saves hours of wandering later.',
        },
      },
      { say: 'Write your data plan before you collect the data. For each option note the price per unit, extra costs, minimums, and where every number came from.' },
      {
        say: 'Here is the plan in a few lines. Keep it beside your sheet while you work.',
        board: {
          title: 'The data plan',
          lines: [
            'For each option: price per unit and extra costs',
            'Minimum order, delivery or pickup, return policy',
            'Quality evidence: a sample, reviews, a reference',
            'The date and source of every number',
            'Who you will ask, how, and when',
          ],
        },
      },
      { say: 'Plan four sittings of about thirty minutes each. Plan is today. Then do, then check and improve, then finish and show it. Put them in your calendar.' },
      {
        check: {
          ask: 'A friend says: just find three stores and pick the cheapest. What does that skip?',
          replies: [
            'Nothing: that is the whole job',
            'The need and the criteria, so you may compare the wrong things',
            'The names of the stores',
          ],
          right: 1,
          why: 'Without a need and weights you do not know what cheapest should mean. Quality, safety, delivery and risks never enter the comparison.',
        },
      },
      {
        solve: {
          title: 'How big is the prize?',
          prompt: 'A club buys 25 servings a month at $3.60 each. A saving of 10% on the yearly spend would be worth how many dollars?',
          answer: 108,
          unit: 'dollars',
          accept: ['$108'],
          hints: [
            'First find the yearly spend: servings a year times the price.',
            '25 × 12 = 300 servings. 300 × 3.60 = $1,080 a year. Then take 10%.',
          ],
          solution: 'Servings a year = 25 × 12 = 300. Yearly spend = 300 × $3.60 = $1,080. Ten percent = $108.',
          after: 'Sizing the prize first tells you how much effort a purchase deserves.',
        },
      },
      {
        note: {
          prompt: 'Name your project: what you will buy, about how much you spend on it a year, and why you chose it.',
          example: 'Printer ink for home: about $120 a year, and I never compared brands.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: pick a real purchase, write the need first, set your weights, and plan the data and the sittings.' },
    ],
    recap: [
      'A buying file holds a need and spec, a scorecard, a total-cost table, a one-page recommendation and an ask log.',
      'Choose a repeat purchase worth about $100 a year or more, with a real choice and no contract to sign.',
      'Write the need with amounts, must-haves and a budget before you look at any supplier.',
      'Set weights that add to 100% before collecting quotes, and plan the data and four short sittings.',
    ],
    words: [
      { term: 'buying file', means: 'the record of a purchase decision: need, scorecard, total cost, recommendation and log' },
      { term: 'need statement', means: 'a short, checkable description of what is needed, how much, and by when' },
      { term: 'criteria', means: 'the things that matter in choosing, each given a weight' },
      { term: 'ask log', means: 'a dated list of who you asked, what you asked and what they answered' },
    ],
    homework: {
      deed: 'Write the need, weights and data plan for your buying file',
      how: '1. Choose your purchase: something you or a group buys repeatedly, worth about $100 a year or more, with a real choice and nothing to sign. 2. Write the need statement: what, how much a year, must-haves, nice-to-haves, budget. 3. Estimate the yearly spend. 4. Choose four or five criteria with weights adding to 100%, and write them now. 5. List three or four options to compare, including your current one. 6. Write the data you will collect and the dates of your next three sittings. Save it as one page called Part 1.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'scm302-14',
    title: 'Your project: collect and compare',
    minutes: 14,
    goals: [
      'Ask for quotes plainly and keep a dated log of every answer',
      'Put every option on the same delivered per-unit basis',
      'Read the small print that changes a ranking',
    ],
    steps: [
      {
        say: 'Today you gather the data for your file. The aim: the same facts on every option, so the comparison is fair, and a note of where each came from.',
        board: {
          title: 'SCM 302 · Lesson 14: Collect and compare',
          lines: [
            'Collect the same facts on every option',
            'Ask for quotes politely and plainly',
            'Put every number on one basis',
            'Log the date and source of everything',
          ],
        },
      },
      { say: 'Where do facts come from? Published prices, a shelf tag, a phone call, an email. A quote by email is best, because it is in writing.' },
      { say: 'When you ask a seller for a quote, be plain and polite. Say who you are, what you need, how much and by when. Ask for the total with every fee.' },
      {
        say: 'Here is a short quote request. You can copy its shape for your own.',
        board: {
          title: 'A quote request',
          lines: [
            'Who: “I handle purchasing for the robotics club.”',
            'What: 600 color flyers, letter size, double-sided',
            'When: needed by the 15th, pickup or delivery',
            'Ask: the total price with every fee and tax',
            'Thank them and say when you will decide',
          ],
        },
      },
      { say: 'Never sign or pay anything just to get a quote. If a seller wants a deposit or a contract to quote, leave that option as not quoted.' },
      { say: 'Be honest. Do not pretend to be a bigger buyer than you are, and do not claim another quote that you do not have.' },
      { say: 'Now put the data on one basis. Pack sizes, units and shipping rules differ, so divide to a common unit: per use, per ounce, per page, per month.' },
      {
        say: 'Watch how a sticker price misleads when the pack and the shipping differ.',
        board: {
          title: 'One basis',
          lines: [
            'A: 12-pack, $15.00, shipping included',
            'B: 18-pack, $21.60, plus $6.00 shipping',
            'Sticker per unit: A $1.25 · B $1.20',
            'Delivered: A $1.25 · B (21.60 + 6.00) ÷ 18 = $1.53',
            'The cheaper sticker lost',
          ],
        },
      },
      {
        check: {
          ask: 'Seller B charges $20 for 10 units plus $5 delivery. Seller A charges $2.40 a unit delivered. Which is cheaper per unit?',
          replies: [
            'B, at $2.00',
            'A, at $2.40, since B is $2.50 delivered',
            'They are equal',
          ],
          right: 1,
          why: 'B delivered is (20 + 5) ÷ 10 = $2.50 a unit. The sticker $2.00 left out the delivery, so A is ten cents cheaper.',
        },
      },
      {
        lab: {
          title: 'Three boxes, three tags',
          at: 1,
          intro: 'Come over to the crates. Hadiza clipped a price tag to three boxes of the same product. We will put them on one basis.',
          steps: [
            {
              do: 'Read the three tags',
              see: 'Box 1: 12 units, $15.00, free shipping. Box 2: 18 units, $21.60, $6.00 shipping. Box 3: 30 units, $33.00, $9.00 shipping.',
            },
            {
              do: 'Price Box 3 delivered',
              ask: 'What is Box 3 per unit, delivered?',
              replies: ['$1.10', '$1.40', '$1.30'],
              right: 1,
              why: '(33 + 9) ÷ 30 = 42 ÷ 30 = $1.40 a unit. Its sticker $1.10 left out the shipping.',
            },
            {
              do: 'Rank them',
              ask: 'Box 2 is $1.53 delivered. Which box is cheapest per unit?',
              replies: [
                'Box 3, at its sticker $1.10',
                'Box 1, at $1.25',
                'Box 2, at $1.20',
              ],
              right: 1,
              why: 'Delivered per unit: Box 1 $1.25, Box 3 $1.40, Box 2 $1.53. Shipping changed the order that the stickers showed.',
            },
            {
              do: 'Read the small print on Box 1',
              see: 'Hadiza reads the fine print on Box 1: free shipping applies only to orders of $50 or more. The club orders about $15 at a time, so $5.00 shipping applies.',
            },
            {
              do: 'Price Box 1 again',
              ask: 'With $5.00 shipping on a $15.00 order, what is Box 1 per unit delivered?',
              replies: ['$1.25', '$1.67', '$1.42'],
              right: 1,
              why: '(15 + 5) ÷ 12 = 20 ÷ 12 = $1.67 a unit.',
            },
            {
              do: 'Rank them again',
              ask: 'For a small order, which box is now cheapest per unit?',
              replies: [
                'Box 3, at $1.40',
                'Box 1, at $1.67',
                'Box 2, at $1.53',
              ],
              right: 0,
              why: 'Box 3 at $1.40 beats Box 2 at $1.53 and Box 1 at $1.67. The small print flipped the winner, so always read the shipping rules.',
            },
          ],
          record: 'In your own words: how did the small print change which option was cheapest?',
          after: 'The best number in the file is useless until you know what it leaves out.',
        },
      },
      { say: 'Add the other costs for the whole year: shipping on each order, tax, any membership fee, and what a bad unit costs. Use your own records if you can.' },
      { say: 'Keep an ask log. One line each: date, who, how, what you asked and what you got. It is proof of your work, and it feeds your memo.' },
      {
        say: 'A good log is short and honest. Note anything odd, such as a surprise fee or a slow reply.',
        board: {
          title: 'The ask log',
          lines: [
            'Date · who · how · what you asked · answer',
            'May 4 · Print Co · email · 600 flyers · $118 total',
            'May 4 · QuickPrint · web form · same · no reply yet',
            'May 5 · School library · phone · same · $0.10 a page',
            'Note anything odd: a surprise fee, a slow reply',
          ],
        },
      },
      {
        solve: {
          title: 'Delivered cost per unit',
          prompt: 'A seller offers a 24-pack for $30.00 plus $8.00 shipping on the order. What does one unit cost delivered, in dollars? Round to the cent.',
          answer: 1.58,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$1.58'],
          hints: [
            'The shipping belongs to the whole order. Add it to the price first.',
            '30.00 + 8.00 = 38.00. Divide by the 24 units.',
          ],
          solution: 'Order total = 30.00 + 8.00 = $38.00. Per unit = 38.00 ÷ 24 = $1.583, or $1.58.',
          after: 'Delivered per unit is the number that goes in your sheet. The sticker price does not.',
        },
      },
      {
        check: {
          ask: 'A seller gives you a price in a phone call. What do you do right away?',
          replies: [
            'Trust your memory and move on',
            'Write it in the log with the date, the person’s name and what was included',
            'Ask them to send nothing in writing',
          ],
          right: 1,
          why: 'A number with no date, name or scope is easy to forget or misremember. A written note is proof, and it lets you ask for the same terms later.',
        },
      },
      {
        note: {
          prompt: 'Write the first three lines of your own ask log: who you will ask, how, and when.',
          example: 'Print Co · email · tomorrow morning.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: ask the same question of everyone, put every price on a delivered per-unit basis, and log it all.' },
    ],
    recap: [
      'Collect the same facts for every option, and record the date and source of each number.',
      'Ask for quotes plainly and politely. Never sign or pay to get one, and never claim a quote you do not have.',
      'Put every option on a delivered per-unit basis. Packs, shipping and minimums can reverse a ranking.',
      'Read the small print, such as free shipping above a minimum, and keep a dated ask log.',
    ],
    words: [
      { term: 'delivered per-unit cost', means: 'the total cost to get the item, divided by the number of units' },
      { term: 'minimum order', means: 'the smallest order a seller will accept or the amount needed for a benefit such as free shipping' },
      { term: 'quote', means: 'a seller’s stated price for a defined request' },
      { term: 'small print', means: 'the conditions on an offer, such as fees, minimums and limits' },
    ],
    homework: {
      deed: 'Collect data on your options and compare them per unit',
      how: '1. Open your Part 1 page. 2. For each option, collect price, shipping, tax, minimum order and a piece of quality evidence. 3. Ask at least two sellers for a written price in a plain, polite message. Do not pay a deposit or sign anything. 4. Log every number with its date and source in your ask log. 5. Work out the delivered cost per unit and per year for each option, and note any small print that changed the order. Save it as Part 2.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'scm302-15',
    title: 'Your project: check, stress-test and improve',
    minutes: 14,
    goals: [
      'Check the data and arithmetic and stress-test the scorecard and costs',
      'Make one real ask to improve the front-runner’s deal',
      'Spot your own bias and get a second pair of eyes',
    ],
    steps: [
      {
        say: 'Now the careful part. You have a winner on paper. Before you tell anyone, try to break your own answer. A buyer who does that is trusted.',
        board: {
          title: 'SCM 302 · Lesson 15: Check and improve',
          lines: [
            'Check the data and the arithmetic',
            'Stress-test the scorecard and the costs',
            'Make one real ask to improve the deal',
            'Look for your own bias',
          ],
        },
      },
      { say: 'First, check the data. Re-add every total and check the units. Look at the biggest number and the smallest, and ask whether each makes sense.' },
      { say: 'A rough estimate is a good check. If one quote is far from the rest, ask why. It could be a typo, a different product, a hidden fee or a real bargain.' },
      { say: 'Second, stress-test the scorecard as in lesson five. Change the weights both ways and see whether the winner holds. Here is a small case.' },
      {
        say: 'Two finalists are scored on price, convenience and quality.',
        board: {
          title: 'A stress test',
          lines: [
            'Store 9, 6, 7 · Online 7, 9, 8 (price, convenience, quality)',
            'Weights 50/30/20: Store 7.7 · Online 7.8',
            'Weights 60/25/15: Store 7.95 · Online 7.65',
            'Close, and it flips with the price weight',
            'Say so in the memo',
          ],
        },
      },
      { say: 'Third, stress-test the costs. What if usage doubles or halves? What if shipping rises? Find the input that moves the answer most, and say so.' },
      {
        check: {
          ask: 'One seller’s price is half of every other quote. What is the sensible first move?',
          replies: [
            'Order at once before it ends',
            'Ask what is different: the product, the size, the fees, or a mistake',
            'Ignore it as a trick',
          ],
          right: 1,
          why: 'A price far from the pack is a question, not a prize. Find out what it includes before you rely on it, or throw it away.',
        },
      },
      { say: 'Fourth, make one real ask to improve the deal. You now have leverage: another quote and a clear need. Ask the front-runner for something.' },
      {
        say: 'Use what you learned in lessons two and six. Give a reason, offer a trade, and never invent a quote.',
        board: {
          title: 'A real ask',
          lines: [
            'Ask for what you can justify: a price match',
            'Or trade: “If I order monthly, can you waive shipping?”',
            'Mention the other quote only if it is true',
            'Say thank you, and log the answer',
            'No answer is an answer too: log it',
          ],
        },
      },
      {
        lab: {
          title: 'Stress-testing Maya’s file',
          at: 0,
          intro: 'Come to the demonstration table. Maya’s snack file is laid out: two finalists and a scorecard to stress-test.',
          steps: [
            {
              do: 'Read the scorecard',
              see: 'Maya’s weights are price 50%, convenience 30%, quality 20%. Store scores 9, 6, 7. Online scores 7, 9, 8. Store totals 7.7 and Online totals 7.8.',
            },
            {
              do: 'Shift the weights',
              ask: 'Weights move to price 60%, convenience 25%, quality 15%. Who wins now?',
              replies: ['Online, with 7.65', 'Store, with 7.95', 'They tie'],
              right: 1,
              why: 'Store: 5.4 + 1.5 + 1.05 = 7.95. Online: 4.2 + 2.25 + 1.2 = 7.65. A ten-point shift in price weight reversed the result.',
            },
            {
              do: 'Read the flip',
              ask: 'What does the flip tell Maya?',
              replies: [
                'The scorecard is broken',
                'The two are close, and the choice depends on how much price matters',
                'She may pick whichever she likes',
              ],
              right: 1,
              why: 'A flip means neither option clearly wins. The honest report says it depends on how much the club values price, and shows both results.',
            },
            {
              do: 'Stress the cost',
              ask: 'Online charges a flat $15 monthly delivery fee. At 25 people it is $0.60 each. What is it each if the club grows to 40?',
              replies: ['$0.60', '$0.38', '$0.15'],
              right: 1,
              why: '15 ÷ 40 = 0.375, about $0.38 each. A flat fee gets cheaper per person as the club grows, which favors Online.',
            },
            {
              do: 'Make the ask',
              ask: 'Which ask to the Online seller is best?',
              replies: [
                'Match the Store’s price or I will leave',
                'If I order monthly for a year, can you waive the $15 delivery fee?',
                'Give me a discount, please',
              ],
              right: 1,
              why: 'It is an if-then offer with a reason: a year of steady orders for a fee that costs the seller little. The others give no reason or no trade.',
            },
            {
              do: 'Write for the memo',
              ask: 'What should the memo say about the close score?',
              replies: [
                'Hide it and show only one total',
                'Say it is close, show both weightings and recommend by the stated priority',
                'Say Online won, with no detail',
              ],
              right: 1,
              why: 'Trust comes from showing the close call, how it flips, and the reason for the pick. A single hidden total cannot be checked.',
            },
          ],
          record: 'In your own words: what makes a recommendation trustworthy when the scores are close?',
          after: 'Maya did not need a perfect answer. She needed an honest one with the trade-off in plain sight.',
        },
      },
      { say: 'Now look for your own bias. People favor the first option they saw, the one they already use, and the one that proves what they hoped.' },
      {
        say: 'You cannot remove bias, but you can plan around it.',
        board: {
          title: 'Common biases',
          lines: [
            'Anchoring: leaning on the first number you saw',
            'Status quo: favoring what you already use',
            'Confirmation: noticing only what you hoped for',
            'Fix: set weights first, then ask a friend to check',
          ],
        },
      },
      { say: 'A second pair of eyes is the best check there is. Ask someone to find one mistake in your sheet, and thank them when they do.' },
      {
        check: {
          ask: 'You liked the first store you quoted. It scores 8.1, and two others score 8.2 and 8.3. What is a sound step?',
          replies: [
            'Keep the first: it was first',
            'Raise its weights a little',
            'Ask a friend to score the options without the names and compare',
          ],
          right: 2,
          why: 'A blind second scoring checks for bias. With a gap this small, your preference could be steering the scores.',
        },
      },
      {
        solve: {
          title: 'Where do the two options meet?',
          prompt: 'Option A costs $4 a unit. Option B has a $120 yearly membership and then costs $3 a unit. At how many units a year do they cost the same?',
          answer: 120,
          unit: 'units',
          accept: ['120 units'],
          hints: [
            'B saves $1 on every unit, but you pay $120 first. How many units does it take for the saving to cover the membership?',
            'Break-even = membership ÷ saving per unit = 120 ÷ (4 − 3).',
          ],
          solution: 'B saves 4 − 3 = $1 a unit. The $120 membership is paid back after 120 ÷ 1 = 120 units. Above that B is cheaper, below it A is.',
          after: 'Stress-testing usage is just break-even again. If you are close to the line, say so.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you test your own answer before you present it?',
          look: ['weights', 'flip', 'trust', 'mistake'],
          model: 'Testing shows whether the answer holds when the weights or costs change. It catches mistakes before others do, and it makes the recommendation trustworthy because the weak points are named.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: check the data, stress-test the answer, make one real ask, and let someone else look for your mistakes.' },
    ],
    recap: [
      'Re-add every total, check units, and ask why when one quote sits far from the others.',
      'Stress-test the weights and the cost inputs. If the winner flips, say so and report both results.',
      'Make one real ask with a reason and a trade, mention only true quotes, and log the answer.',
      'Plan around bias: set weights first, score blind where you can, and ask a friend to find a mistake.',
    ],
    words: [
      { term: 'stress test', means: 'changing inputs to see whether an answer still holds' },
      { term: 'bias', means: 'a habit of thinking that tilts a decision, such as favoring the first option seen' },
      { term: 'status quo bias', means: 'favoring what you already use only because you use it' },
      { term: 'blind scoring', means: 'scoring options without seeing which supplier is which' },
    ],
    homework: {
      deed: 'Stress-test your file, make one real ask, and ask a friend to check it',
      how: '1. Re-add every total in your sheet and check units. 2. Change your top weight by 10 points each way and note whether the winner changes. 3. Change one cost input, such as usage up or down by half, and note the effect. 4. Make one real ask to your front-runner: a price match or an if-then trade with a reason, and log the answer. 5. Ask a friend to find one mistake or doubtful number. Fix it. Save your notes as Part 3.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'scm302-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Write a one-page recommendation memo with the answer first',
      'Turn the file into a résumé line with a true number',
      'Tell the project as a short story and plan what to learn next',
    ],
    steps: [
      {
        say: 'You have a file. Now you finish it, so a busy person can use it in one page, and so you can show the work to an employer.',
        board: {
          title: 'SCM 302 · Lesson 16: Finish and show it',
          lines: [
            'The one-page recommendation memo',
            'The file as a portfolio piece',
            'A résumé line that is true and has numbers',
            'Telling it in an interview, and what is next',
          ],
        },
      },
      { say: 'The memo comes first. Put the recommendation at the top, then the reason, the numbers, the risks and what you need. It should fit on one page.' },
      {
        say: 'Here is the order. Every reader of a memo wants the answer before the story.',
        board: {
          title: 'The one-page memo',
          lines: [
            'Top: the recommendation and the yearly cost',
            'Why: two or three facts, with numbers',
            'The table: three options, total yearly cost',
            'Risks, and what would change the answer',
            'Next step, who does it, by when',
          ],
        },
      },
      { say: 'Say what would change the answer. That marks an honest analysis: if usage doubles, or price matters more, here is what I would pick instead.' },
      { say: 'Use plain words. Write numbers with units and dates. Attach the sheet, and keep the ask log behind it in case someone asks where a number came from.' },
      { say: 'Then the portfolio. A portfolio piece is something you can show. Take out private details such as names and addresses, and keep the method visible.' },
      { say: 'Keep it in a folder you can share: the memo as a PDF, the sheet, and a short note on what you learned. Three files are plenty.' },
      { say: 'Now the résumé. A good line has an action verb, what you did, and a number that is true. Never stretch it, because interviewers will ask.' },
      {
        say: 'Compare a weak line with a strong one, and notice what the strong one has.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Responsible for buying supplies.”',
            'Better: “Compared four suppliers on a weighted scorecard.”',
            'Best adds a result: “…saving the club $240 a year.”',
            'Use only numbers you can show from your file',
            'Past tense, specific, short',
          ],
        },
      },
      {
        solve: {
          title: 'The saving, as a percent',
          prompt: 'A club paid $560 a year before your project and will pay $480 a year after. What percent did the yearly cost fall by? Round to one decimal.',
          answer: 14.3,
          tolerance: 0.1,
          unit: '%',
          accept: ['14.3%', '14.29'],
          hints: [
            'First find how many dollars the cost fell by: before minus after.',
            'The fall is 80 dollars. Divide it by the old cost, $560, then multiply by 100.',
          ],
          solution: 'Fall = 560 − 480 = $80. Percent = 80 ÷ 560 = 0.1429, or about 14.3%.',
          after: 'Divide by the old figure, not the new one. That is the usual slip, and employers notice it.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is best, if it is true?',
          replies: [
            'Helped with club purchases',
            'Compared four suppliers on a scorecard and negotiated free shipping, cutting cost 14%',
            'Responsible for buying',
          ],
          right: 1,
          why: 'It has an action verb, the method, a negotiated result and a number. The others say nothing a reader can check or picture.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines about your buying file. Start with an action verb, say what you compared, and include a true number.',
          starter: 'Responsible for buying stuff for the club.',
          tests: [
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'Uses an action verb', uses: '\\b(compared|negotiated|analyzed|built|scored|evaluated|sourced|reduced|cut|saved)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the method', uses: 'scorecard|total cost|quote|supplier|vendor|compared', flags: 'i' },
            { name: 'Avoids vague phrases', lacks: 'responsible for|helped with|worked on', flags: 'i' },
          ],
          hints: [
            'Begin with a verb in the past tense, such as “Compared” or “Negotiated.”',
            'Say what you compared and add one number from your own file, such as how many options or what percent you saved.',
          ],
          solution: 'Compared four snack suppliers for a 25-person hiking club on a weighted scorecard and total cost, then negotiated free delivery, cutting yearly spend by 14%.',
          review: 'Look for a past-tense action verb, a clear method, one honest number, and no filler. It should be short enough to read in five seconds.',
          after: 'Good. Make sure every word of it is true and that you can show it from your file.',
        },
      },
      { say: 'In an interview, tell it as a story in four parts: the situation, the task, what you did, and the result. Then say what you would change next time.' },
      {
        say: 'That last part, what you would do differently, shows judgment, and good interviewers listen for it.',
        board: {
          title: 'Telling it',
          lines: [
            'Situation: the club bought snacks with no comparison',
            'Task: find a better deal, fairly',
            'Action: scored four options and negotiated one trade',
            'Result: lower yearly cost, with the numbers',
            'Lesson: what I would change next time',
          ],
        },
      },
      {
        check: {
          ask: 'What goes first on a one-page recommendation memo?',
          replies: [
            'The long story of how you searched',
            'A list of every email you sent',
            'The recommendation and its yearly cost',
          ],
          right: 2,
          why: 'A busy reader wants the answer first. The story and the log can sit behind it for anyone who asks.',
        },
      },
      { say: 'What next? SCM 303 covers logistics and inventory, and SCM 304 analytics and strategy. Keep building spreadsheet skill: sums, lookups, pivots.' },
      { say: 'Professionals also earn credentials: ISM offers the CPSM and ASCM the CSCP. They are optional, so check what employers near you ask for.' },
      {
        note: {
          prompt: 'Write your project as a story in four parts: situation, task, action and result. Add one thing you would change.',
          example: 'Situation: I printed flyers at the first place I found.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: answer first, show the work behind it, say it with true numbers, and keep learning.' },
    ],
    recap: [
      'A one-page memo opens with the recommendation and its cost, then the reasons, the table, the risks and the next step.',
      'Say what would change the answer, keep numbers with units and dates, and keep the sheet and log behind the memo.',
      'A résumé line has an action verb, what you did and a true number. Percent change divides by the old figure.',
      'Tell the project as situation, task, action and result, and add what you would change next time.',
    ],
    words: [
      { term: 'recommendation memo', means: 'a short document that opens with the choice you advise and why' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'action verb', means: 'a strong verb in the past tense that starts a résumé line, such as compared or negotiated' },
      { term: 'CPSM', means: 'Certified Professional in Supply Management, a credential from ISM' },
      { term: 'CSCP', means: 'Certified Supply Chain Professional, a credential from ASCM' },
    ],
    homework: {
      deed: 'Finish your buying file: memo, folder, résumé line and story',
      how: '1. Write the one-page memo: recommendation and yearly cost first, then reasons, a small table, risks, what would change the answer, and the next step. 2. Save the memo as a PDF, your sheet and a short note on what you learned in one folder, with private details removed. 3. Write one résumé line with a true number. 4. Say your project story aloud once in four parts, and record it on your phone if you like. 5. Send the memo to the person it helps, such as a friend, family member or club, and note what they say.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A firm can make a part with $9,000 a year of tooling and $2 a unit, or buy it at $5. At 4,000 units a year, which is cheaper?',
    replies: ['Make, by $3,000', 'Buy, by $3,000', 'Make, by $1,000', 'Buy, by $9,000'],
    right: 0,
    why: 'Making: 9,000 + 4,000 × 2 = $17,000. Buying: 4,000 × 5 = $20,000. Break-even is 9,000 ÷ 3 = 3,000 units, and 4,000 is above it, so make.',
  },
  {
    ask: 'Weights: quality 50%, price 30%, delivery 20%. P scores quality 9, price 5, delivery 6. Q scores 7, 8, 8. Who wins?',
    replies: ['P, with 7.2', 'Q, with 7.5', 'Q, with 7.3', 'P, with 7.8'],
    right: 1,
    why: 'P: 4.5 + 1.5 + 1.2 = 7.2. Q: 3.5 + 2.4 + 1.6 = 7.5. P leads on quality, but Q is well ahead on price and delivery, which carry half the weight together.',
  },
  {
    ask: 'Why should a buyer improve its BATNA before a negotiation starts?',
    replies: [
      'It lets the buyer open at a price far below the seller’s cost',
      'It guarantees that the seller accepts the buyer’s first offer',
      'It sets a better walk-away point, so the buyer can refuse a weak deal',
      'It removes the need to prepare an opening offer',
    ],
    right: 2,
    why: 'The BATNA is what you do if the talk fails. A better one means you lose less by walking away, so you can hold out for a better deal.',
  },
  {
    ask: 'A buyer will pay at most $30 a unit. A seller will accept no less than $26. What is true?',
    replies: [
      'No deal is possible',
      'Only $30 works for both',
      'Only $26 works for both',
      'Any price from $26 to $30 works for both',
    ],
    right: 3,
    why: 'The zone of agreement runs from the seller’s floor to the buyer’s ceiling: $26 to $30. Both are better off with any price inside it.',
  },
  {
    ask: 'An invoice of $20,000 has terms 2/10 net 30. How much do you pay if you settle on day 10?',
    replies: ['$19,600', '$19,800', '$20,400', '$20,000'],
    right: 0,
    why: '2% of $20,000 is $400, so you pay $19,600. Paying on day 30 costs the full $20,000.',
  },
  {
    ask: 'A part is $5.00. Freight is $0.40, duty is 10% of the price, holding is $0.30 and quality costs are $0.20. What is the total cost per unit?',
    replies: ['$5.90', '$6.40', '$6.10', '$5.40'],
    right: 1,
    why: 'Duty = $0.50. Total = 5.00 + 0.40 + 0.50 + 0.30 + 0.20 = $6.40. $5.90 forgets the duty.',
  },
  {
    ask: 'Machine X: $50,000, $3,000 a year to run, $10,000 resale after 4 years. Machine Y: $42,000, $5,000 a year, $4,000 resale. Which costs less over 4 years?',
    replies: [
      'Y, because it costs $8,000 less to buy',
      'They cost the same',
      'Y, by $6,000',
      'X: $52,000 against $58,000',
    ],
    right: 3,
    why: 'X: 50,000 + 12,000 − 10,000 = $52,000. Y: 42,000 + 20,000 − 4,000 = $58,000. Over its life X costs $6,000 less.',
  },
  {
    ask: 'A supplier shipped 400 orders. 40 of them were late or short, with no order both. What is its OTIF?',
    replies: ['10%', '95%', '60%', '90%'],
    right: 3,
    why: '400 − 40 = 360 orders were on time and in full. 360 ÷ 400 = 90%.',
  },
  {
    ask: 'An audit finds that a supplier passed its yearly visit, but workers tell a hotline they are made to work 70-hour weeks. What is the best conclusion?',
    replies: [
      'The audit is right, so the workers must be wrong',
      'A scheduled audit can miss problems; investigate with an unannounced visit and worker interviews',
      'Hotline reports never count as evidence',
      'End the contract with no further checks',
    ],
    right: 1,
    why: 'An announced audit is a snapshot a factory can prepare for. A hotline report is a signal to dig deeper, not to ignore or to act on blindly.',
  },
  {
    ask: 'Why do many buyers keep a second, smaller supplier for a vital part?',
    replies: [
      'It guarantees the lowest price from both',
      'It makes a scorecard unnecessary',
      'It lowers the risk of a stoppage and gives the buyer leverage',
      'It lets the buyer avoid writing contracts',
    ],
    right: 2,
    why: 'A second source is a live backup if the first fails, and the first supplier knows it has a rival. It costs some volume discount and more effort.',
  },
  {
    ask: 'The lowest bid on a request for quotation lacks a feature the written spec requires. What do you do?',
    replies: [
      'Choose it: the lowest price wins',
      'Tell the other bidders its price so they can match it',
      'Mark it as not meeting the spec and ask it to re-quote',
      'Add the missing feature yourself later',
    ],
    right: 2,
    why: 'A bid that misses the spec is not the same product, so its price cannot be compared. Ask for a corrected quote or leave it out. Sharing its price with others breaks confidentiality.',
  },
  {
    ask: 'M scores 9 on price and 5 on quality. N scores 6 and 9. Weights are price 60%, quality 40%. Who wins, and what happens if the weights swap?',
    replies: [
      'M wins 7.4 to 7.2; with the weights swapped, N wins',
      'N wins both ways',
      'M wins both ways',
      'They tie at 7.3 either way',
    ],
    right: 0,
    why: 'M: 5.4 + 2.0 = 7.4; N: 3.6 + 3.6 = 7.2. Swapped: M = 3.6 + 3.0 = 6.6 and N = 2.4 + 5.4 = 7.8. The winner depends on the weights, so say so.',
  },
  {
    ask: 'Your cash is worth 6% a year, or 0.49% over 30 days. A seller offers 0.3% off for paying 30 days sooner. Should you take it?',
    replies: [
      'Yes: any discount is worth taking',
      'Yes: 0.3% is bigger than 0.49%',
      'No: paying early is always a mistake',
      'No: 0.3% is less than your cash would earn in 30 days',
    ],
    right: 3,
    why: 'Paying early gives up 0.49% of earnings to gain 0.3%. That is a loss. A discount must beat what the money would earn before it is worth taking.',
  },
  {
    ask: 'A buyer’s limit is $32.50. A competing quote of $31.00 is in hand. Which opening offer is the best anchor?',
    replies: [
      '$40, to leave room to come down',
      '$29, giving the $31.00 quote as the reason',
      '$32.50, to save time',
      '$20, so low that the seller must respond',
    ],
    right: 1,
    why: 'An opening near the low end of the zone, with a real reason, is firm and believable. $40 is above the limit, $32.50 gives away the whole zone, and $20 may end the talk.',
  },
  {
    ask: 'A part is $10.00 FOB. Freight is $0.50, insurance is 1% of the price, duty is 5% of the price and trucking is $0.20. What is the landed cost?',
    replies: ['$10.70', '$11.00', '$11.30', '$11.50'],
    right: 2,
    why: 'Insurance $0.10 and duty $0.50. Landed = 10.00 + 0.50 + 0.10 + 0.50 + 0.20 = $11.30. Leaving out insurance gives $11.20, and leaving out duty gives $10.80.',
  },
  {
    ask: 'Month 1 had 9 defects in 3,000 units. Month 2 had 11 defects in 17,000 units. What is the combined PPM?',
    replies: ['1,000', '1,824', '3,000', '647'],
    right: 0,
    why: '20 defects ÷ 20,000 units = 0.001, which is 1,000 PPM. Averaging the two months’ rates, 3,000 and 647, gives 1,824, which overstates it.',
  },
  {
    ask: 'A PO says 100 units at $8. Receiving counted 90. The invoice bills 100 units at $8, or $800. How much do you owe for what arrived?',
    replies: ['$800', '$810', '$728', '$720'],
    right: 3,
    why: '90 × $8 = $720. Hold the invoice and ask the supplier for a corrected invoice or a credit note for the 10 units that did not arrive.',
  },
  {
    ask: 'A new supplier’s insurance certificate shows $500,000 of cover. Your rule requires $1,000,000. What is the sound step?',
    replies: [
      'Approve it: some cover is enough',
      'Hold the first order until cover is raised or a written exception is approved',
      'Reject the supplier for good',
      'Ask the supplier to lower your rule',
    ],
    right: 1,
    why: 'A shortfall against your own rule is a finding. The fix is more cover or a written exception from the right person, not a silent pass or an automatic ban.',
  },
  {
    ask: 'Materials are 30% of a supplier’s price and labor is 20%. Materials rose 10% and labor rose 5%. The rest is flat. What price rise do the costs justify?',
    replies: ['15%', '7.5%', '4%', '2.5%'],
    right: 2,
    why: 'Materials: 30% × 10% = 3.0%. Labor: 20% × 5% = 1.0%. Total 4%. Adding the raw changes, 15%, ignores that each is only a share of the price.',
  },
  {
    ask: 'In a buying file, Store beats Online, but the winner flips if the price weight moves 10 points. What should the memo say?',
    replies: [
      'It is close and depends on how much price matters; here is the pick under each',
      'Store wins; leave out the stress test',
      'Average both results and call it a tie',
      'Do not send a memo until the result is clear',
    ],
    right: 0,
    why: 'Trust comes from showing the close call and the reason for the pick. A single hidden total cannot be checked, and waiting for certainty delays a useful answer.',
  },
];
