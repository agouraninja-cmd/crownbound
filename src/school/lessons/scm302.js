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
];
