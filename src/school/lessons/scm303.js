// SCM 303 — Logistics & Inventory. Professor Ezekiel Mwangangi, the Warehouse
// (the Guild Hall, Goldmark). Transport modes and their costs (truckload against
// less-than-truckload, ocean against air, intermodal), the warehouse and the
// order's path through it (receiving, put-away, slotting, picking, cross-docking,
// cycle counts), inventory models (EOQ, safety stock, the reorder point) and the
// way back and the last leg (returns and their disposition, last-mile cost per
// stop, the perfect order). Recurring numbers:
//   Truckload $2,000 flat against LTL $130 a pallet → 16 pallets and up: truckload.
//   Jackets: ocean $1,500 + 30 days' carrying; air $9,000 + 3 days' (20% a year).
//   Slotting: kettle 400 picks at 60 ft, lid 40 picks at 20 ft; swapped saves 28,800 ft.
//   EOQ: D 12,000, S $50, H $3 → 632; total cost $1,897. Safety stock: d 80,
//   σ 15, L 4 days, z 1.65 → 49.5; reorder point 370.
//   Van $360 a day: 90 stops $4.00, 60 stops $6.00. Perfect order .95 × .98 × .97 × .99 = 89.4%.
// Its stations: 0 the demonstration table (the model container and four shipment
// cards), 1 the crates and pallets (Hadiza: the truck's count, the slotting, the
// returned boxes), 2 the manifest desk (Marcus). SCM 301 covers the chain end to
// end; SCM 302 buying; SCM 304 forecasting, network design and the bullwhip. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'scm303-1',
    title: 'Transportation modes and costs',
    minutes: 13,
    goals: [
      'Match a shipment to the mode that suits its weight, value and deadline',
      'Choose between a full truckload and less-than-truckload',
      'Weigh freight cost against the cost of goods tied up in transit',
    ],
    steps: [
      {
        say: 'Welcome back to the Warehouse. Buying decides what comes in. Now we move it, and moving is a big share of a chain’s cost and time.',
        board: {
          title: 'SCM 303 · Lesson 1: Transportation',
          lines: [
            'Five modes: truck, rail, ocean, air, pipeline',
            'Each trades speed against cost',
            'Truckload or less-than-truckload',
            'Freight cost against goods in transit',
          ],
        },
      },
      { say: 'In the U.S., most freight by weight rides on trucks. They go door to door and leave tomorrow, but are not the cheapest way to haul heavy goods far.' },
      {
        say: 'Each mode has a job. Learn the pattern, and most choices make themselves.',
        board: {
          title: 'The five modes',
          lines: [
            'Truck: flexible, door to door, medium cost, medium speed',
            'Rail: heavy bulk over long land routes; cheap, slow',
            'Ocean: cheapest per ton for long hauls; very slow',
            'Air: fastest and costliest; light, urgent, high value',
            'Pipeline: liquids and gas; cheap, fixed route',
          ],
        },
      },
      { say: 'Freight is priced by weight and distance. A ton moved one mile is a ton-mile. Cost per ton-mile roughly rises from ocean to rail to truck to air.' },
      { say: 'Boxes changed everything. A container moves from ship to train to truck unopened. That is intermodal transport, and it cut handling costs.' },
      {
        lab: {
          title: 'Four shipment cards',
          at: 0,
          intro: 'Come to the demonstration table. The model container is here, and I have four shipment cards. Pick the mode for each.',
          steps: [
            {
              do: 'Read card 1: grain',
              ask: '40 tons of grain, moving 1,200 miles, no rush. Which mode?',
              replies: ['Air', 'Rail', 'Truck'],
              right: 1,
              why: 'Heavy, cheap per ton, no deadline. Rail (or a barge on a river) is made for it. Air would cost more than the grain is worth.',
            },
            {
              do: 'Read card 2: lab samples',
              ask: '30 kg of lab samples a hospital needs by tomorrow. Which mode?',
              replies: ['Ocean', 'Rail', 'Air'],
              right: 2,
              why: 'Light, valuable, urgent. The extra cost of air is small against the cost of a late result. Speed is what you are buying.',
            },
            {
              do: 'Read card 3: canned soup',
              ask: '18 pallets of canned soup going 600 miles in three days. Which mode?',
              replies: ['A truck', 'A cargo plane', 'A container ship'],
              right: 0,
              why: 'It needs door-to-door delivery on a schedule of days. A truck is the standard answer.',
            },
            {
              do: 'Read card 4: sneakers',
              ask: '20,000 pairs of sneakers made overseas, six weeks to spare. Which mode?',
              replies: ['Air, because shoes are valuable', 'Ocean, in containers', 'Pipeline'],
              right: 1,
              why: 'Plenty of time, a big volume, and a long route. Ocean in containers is far cheaper per pair than air.',
            },
            {
              do: 'Send the model container through',
              see: 'You lift the model off the ship, set it on a train car, then on a truck bed. The box never opens. Only the carrier changes. That is intermodal.',
            },
          ],
          record: 'In your own words: what makes a shipment right for air instead of ocean?',
          after: 'The mode is a trade. You pay money to buy time, or give up time to save money.',
        },
      },
      { say: 'Cost also depends on density. Pillows fill a trailer and weigh little, so carriers charge for the space they take, not only their weight.' },
      {
        say: 'Now truck costs. A truck quote is either a full truckload, a flat price for the whole trailer, or less-than-truckload, a price per pallet.',
        board: {
          title: 'Truckload against LTL',
          lines: [
            'Truckload (TL): $2,000 flat, any number of pallets that fit',
            'LTL: $130 a pallet, shared with other shippers',
            'Break-even: 2,000 ÷ 130 = 15.4 pallets',
            '12 pallets: LTL $1,560 beats TL',
            '18 pallets: TL $2,000 beats LTL $2,340',
          ],
        },
      },
      { say: 'LTL freight is handled more, because it stops at terminals to be sorted. More touches mean more damage and more delay. That is a cost the quote hides.' },
      { say: 'Quotes grow extras. Fuel surcharges and special services, like a lift gate or a home delivery, are added on. The first price is not the bill.' },
      {
        check: {
          ask: 'A truckload costs $2,000 flat. LTL costs $130 a pallet. You have 10 pallets. What is cheaper?',
          replies: [
            'Truckload, because a truck should go full',
            'LTL: $1,300 against $2,000',
            'Truckload, because the price is fixed',
          ],
          right: 1,
          why: '10 × 130 = $1,300, which is less than $2,000. A half-empty truck does not matter if you pay less than the full price.',
        },
      },
      {
        say: 'Speed has a price on the other side too. Goods on a ship are goods you paid for and cannot sell. Count that money-in-motion cost.',
        board: {
          title: 'Ocean against air: 1,000 jackets worth $50,000',
          lines: [
            'Carrying cost = value × 20% a year × days ÷ 365',
            'Ocean: freight $1,500 + 30 days: $822 = $2,322',
            'Air: freight $9,000 + 3 days: $82 = $9,082',
            'Ocean is cheaper, unless a late jacket loses sales',
          ],
        },
      },
      { say: 'Air wins when delay is costly: a product launch, a fashion trend, a stopped production line. Then a day is worth far more than 20% a year implies.' },
      {
        check: {
          ask: 'When does paying for air freight make the most sense?',
          replies: [
            'When the goods are light, valuable or urgent',
            'When the goods are heavy and cheap',
            'Whenever the route is long',
          ],
          right: 0,
          why: 'Air charges a lot by weight, so it suits light goods. Valuable goods carry the cost easily. And urgent ones pay for the days saved.',
        },
      },
      {
        solve: {
          title: 'Where truckload wins',
          prompt: 'A full truckload costs $1,750 flat. Less-than-truckload costs $140 a pallet. What is the smallest number of pallets for which the truckload is cheaper?',
          answer: 13,
          unit: 'pallets',
          hints: [
            'Find the number of pallets where LTL costs exactly the truckload price: 1,750 ÷ 140.',
            '1,750 ÷ 140 = 12.5. At 12 pallets LTL is still cheaper ($1,680). Which whole number comes next?',
          ],
          solution: 'LTL cost = 140 × pallets. Break-even = 1,750 ÷ 140 = 12.5 pallets. At 12 pallets LTL costs $1,680 (cheaper). At 13 it costs $1,820, so the truckload wins from 13.',
          after: 'Carriers know this. A shipper at 11 pallets may simply add pallets to fill a truck.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the cheapest freight rate not always the cheapest way to ship?',
          look: ['time', 'carrying', 'handling', 'damage', 'inventory'],
          model: 'A cheaper mode is usually slower, so goods sit in transit and tie up money, and a late shipment can lose sales. LTL is cheap per pallet but handled more, so it risks damage and delay.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: choose the mode by weight, value and deadline, then count both freight and the goods in motion.' },
    ],
    recap: [
      'Truck is flexible, rail and ocean are cheap and slow for heavy goods, air is fast and dear, and pipeline serves liquids and gas.',
      'Intermodal moves a container from ship to train to truck without opening it.',
      'Truckload is a flat price; LTL is per pallet. TL wins above the break-even number of pallets.',
      'Count carrying cost for goods in transit: value × yearly rate × days ÷ 365.',
    ],
    words: [
      { term: 'intermodal', means: 'moving freight in one container by more than one mode, such as ship, rail and truck' },
      { term: 'truckload (TL)', means: 'a shipment that uses a whole trailer for a flat price' },
      { term: 'LTL', means: 'less-than-truckload: a small shipment priced per pallet and shared with others' },
      { term: 'ton-mile', means: 'one ton moved one mile; freight rates are often compared per ton-mile' },
      { term: 'carrying cost', means: 'the cost of the money tied up in goods that are stored or in transit' },
      { term: 'surcharge', means: 'an extra fee added to a freight quote, such as for fuel' },
    ],
    homework: {
      deed: 'Get two real freight or shipping quotes and compare their true cost',
      how: 'Use a carrier’s website (UPS, FedEx, USPS or a freight marketplace) to price sending a 20 lb box 1,000 miles by ground and by the fastest air. Record price, delivery date and any surcharges. Work out the extra dollars per day saved by air.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'scm303-2',
    title: 'Warehousing and fulfillment',
    minutes: 13,
    goals: [
      'Follow an order through the warehouse from receiving to shipping',
      'Place fast-moving items to cut walking distance',
      'Name the main picking methods and when to use them',
    ],
    steps: [
      {
        say: 'A warehouse looks like a quiet building full of boxes. It is really a machine that changes big, slow deliveries into small, fast orders.',
        board: {
          title: 'SCM 303 · Lesson 2: Warehousing',
          lines: [
            'Receive · put away · store · pick · pack · ship',
            'Where an item sits changes how far people walk',
            'Pick methods: discrete, batch, zone, wave',
            'Fulfillment and counting what you hold',
          ],
        },
      },
      { say: 'Warehouses do three jobs: they hold stock, they combine many suppliers’ goods into one order, and they break big loads into small ones.' },
      { say: 'Hadiza, our dock clerk, checks each shipment against the manifest. Errors made at the door spread through every step after it.' },
      {
        say: 'Think of six steps. The dock, then the shelf, then back to the dock again, only in a different box.',
        board: {
          title: 'The warehouse flow',
          lines: [
            '1 Receive: count and check against the manifest',
            '2 Put away: scan the carton to a bin',
            '3 Store, 4 Pick: pull items for orders',
            '5 Pack: scan, weigh, label',
            '6 Ship: load the truck',
          ],
        },
      },
      { say: 'Picking takes the most labor, often half the work in the building. Most of a picker’s time is walking, which earns nothing.' },
      {
        say: 'So walking is what layout attacks. The trick is slotting: put the items picked most often closest to the pack area, at waist height.',
        board: {
          title: 'Slotting by pick frequency',
          lines: [
            'Kettle: 400 picks a day. Lid: 40 picks a day.',
            'Round trip = 2 × distance to the dock',
            'Kettle at 60 ft, lid at 20 ft: 400×120 + 40×40 = 49,600 ft',
            'Swap them: 400×40 + 40×120 = 20,800 ft',
            'Saved: 28,800 ft a day, with no new equipment',
          ],
        },
      },
      { say: 'Warehouses sort items by ABC analysis. A few A items, often a fifth of the range, make about four fifths of the picks. Those get the best spots.' },
      {
        check: {
          ask: 'A pharmacy’s 20 best sellers make up 80% of its picks. Where should they be stored?',
          replies: [
            'Spread evenly through the building',
            'Near the packing area, easy to reach',
            'In the farthest corner to save good space',
          ],
          right: 1,
          why: 'The fast movers are walked to most. Putting them close cuts the biggest share of the walking. Slow movers can go to the far racks.',
        },
      },
      {
        lab: {
          title: 'A truck arrives at the dock',
          at: 1,
          intro: 'Come over to the crates and pallets. Hadiza has a truck at the dock. Follow the kettles from the door to the carton.',
          steps: [
            {
              do: 'Check the truck against the manifest',
              ask: 'The manifest says 24 cartons. You count 22, and one has a crushed corner. What goes on the delivery receipt before the driver leaves?',
              replies: [
                'Sign clean and sort it out later',
                'Refuse the whole load and send the truck back',
                'The shortage of 2 and the damaged carton, then sign',
              ],
              right: 2,
              why: 'The receipt is the proof. Note the shortage and damage before the driver leaves. A clean signature makes the claim much harder.',
            },
            {
              do: 'Put the cartons away',
              see: 'You scan each carton, and the system picks a bin and shows it on the screen. You scan the bin to confirm. A carton in the wrong bin is stock nobody can find.',
            },
            {
              do: 'Pick an order',
              ask: 'The kettle sells 400 a day and a spare lid sells 4. Where should the kettle’s bin be?',
              replies: [
                'Near the dock end of the pick aisle',
                'On the top shelf at the back',
                'Anywhere. It makes no difference',
              ],
              right: 0,
              why: 'Slot by pick frequency. The kettle is walked to 100 times as often as the lid, so it gets the close, easy spot.',
            },
            {
              do: 'Pack and weigh the box',
              see: 'The packer scans the box against the order and puts it on a scale. The system knows what it should weigh. If the scale disagrees, the box is opened and checked.',
            },
            {
              do: 'Run a cycle count on one bin',
              ask: 'The record says 120 kettles. You count 117. What is the bin’s inventory accuracy?',
              replies: ['97.5%', '102.6%', '3%'],
              right: 0,
              why: '117 ÷ 120 = 0.975, or 97.5%. Counting a few bins every day, a cycle count, finds errors without shutting the whole building.',
            },
          ],
          record: 'In your own words: where in this flow could a small error grow into a big one?',
          after: 'Good warehouses are boring on purpose. Every step is scanned, so every mistake is caught early.',
        },
      },
      {
        say: 'Now picking methods. They differ in how many orders a picker handles in one walk.',
        board: {
          title: 'Four ways to pick',
          lines: [
            'Discrete: one picker, one order at a time. Simple.',
            'Batch: pick many orders’ same item in one walk, sort later.',
            'Zone: each picker works one area; the order passes along.',
            'Wave: orders released in timed groups to match trucks.',
          ],
        },
      },
      {
        check: {
          ask: 'Fifty orders each want one pair of the same sneaker. Which picking method saves the most walking?',
          replies: [
            'Discrete picking: one trip per order',
            'Batch picking: one trip for all fifty pairs, then sort',
            'Zone picking: one picker for each pair',
          ],
          right: 1,
          why: 'Batch picking takes the same item for many orders in one walk. Discrete would make fifty trips to the same shelf.',
        },
      },
      { say: 'Some goods never need shelves. Cross-docking moves a delivery straight from one truck to another, unstored. It suits fresh food and fast movers.' },
      {
        check: {
          ask: 'Which product suits cross-docking best?',
          replies: [
            'Seasonal goods stored for months',
            'Fresh milk for stores, delivered daily',
            'Rarely used spare parts',
          ],
          right: 1,
          why: 'Cross-docking skips storage, so it suits goods that sell fast and spoil. Slow or seasonal goods need a shelf.',
        },
      },
      { say: 'Online orders add a twist. Orders are small, one to three items, and promised quickly. A fulfillment center is built for pick, pack and ship at speed.' },
      { say: 'Many small firms use a third-party logistics provider, a 3PL, who stores, picks and ships for them. They pay by the pallet and by the order.' },
      {
        solve: {
          title: 'Move the fast mover',
          prompt: 'Item P is picked 300 times a day and sits 50 ft from the dock. Item Q is picked 30 times a day and sits 10 ft away. Each pick is a round trip. How many feet a day are saved by swapping them?',
          answer: 21600,
          unit: 'ft a day',
          accept: ['21,600'],
          hints: [
            'Walking now: P is 300 trips × 2 × 50 ft, Q is 30 trips × 2 × 10 ft. Add them.',
            'Now = 30,000 + 600 = 30,600 ft. Swapped: P at 10 ft, Q at 50 ft. Work that out and subtract.',
          ],
          solution: 'Now: 300 × 2 × 50 + 30 × 2 × 10 = 30,000 + 600 = 30,600 ft. Swapped: 300 × 2 × 10 + 30 × 2 × 50 = 6,000 + 3,000 = 9,000 ft. Saved = 21,600 ft a day.',
          after: 'Most of the day is walking, so a layout change like this is worth a lot.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should the fastest-selling item sit closest to the dock?',
          look: ['picks', 'walking', 'distance', 'time'],
          model: 'The fastest seller is picked the most, so every foot closer saves walking on many trips a day. Slow sellers are picked rarely, so putting them farther away costs little.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: scan every step, put the busy items close, and pick in the way that saves the most walking.' },
    ],
    recap: [
      'The flow is receive, put away, store, pick, pack and ship, with a scan at each step.',
      'Picking is the biggest labor cost and walking is most of it. Slot the fastest movers closest to the pack area.',
      'Pick by discrete, batch, zone or wave, depending on order size and volume.',
      'Cycle counts keep inventory accurate. Cross-docking skips storage for fast, perishable goods.',
    ],
    words: [
      { term: 'put-away', means: 'moving received goods to their storage location' },
      { term: 'slotting', means: 'choosing where each item is stored, usually by how often it is picked' },
      { term: 'ABC analysis', means: 'ranking items by importance, such as by how many picks they make' },
      { term: 'batch picking', means: 'picking the same item for many orders in one trip, then sorting' },
      { term: 'cross-docking', means: 'moving goods straight from inbound to outbound trucks without storing them' },
      { term: 'cycle count', means: 'counting a few bins every day to check the records' },
      { term: '3PL', means: 'third-party logistics provider: a company that stores and ships goods for others' },
    ],
    homework: {
      deed: 'Map the flow of a store or kitchen and find one slotting change',
      how: 'Choose a place you can watch: a grocery stock room, your kitchen, a garage. Sketch where things are kept. List the five things you reach for most. Walk a day’s worth of trips in your head and say which two items you would swap to save the most steps. If you can, make the swap for a week.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'scm303-3',
    title: 'Inventory models: order size and safety stock',
    minutes: 14,
    goals: [
      'Find the economic order quantity from demand and costs',
      'Compute a safety stock and a reorder point for a service level',
      'Explain why shorter lead times mean less safety stock',
    ],
    steps: [
      {
        say: 'Inventory is a promise to a customer. Too little and you break it. Too much and you pay for a warehouse full of cash that is not working.',
        board: {
          title: 'SCM 303 · Lesson 3: Inventory models',
          lines: [
            'How much to order each time? EOQ',
            'How early to reorder? Reorder point',
            'How much cushion? Safety stock',
            'The cost of ordering against the cost of holding',
          ],
        },
      },
      { say: 'Two costs pull against each other. Every order costs something to place, and every unit held costs to keep. One wants big orders, the other small.' },
      {
        say: 'Order often and in small lots, and ordering costs pile up. Order rarely in huge lots, and holding costs pile up. The best order size sits between.',
        board: {
          title: 'The economic order quantity',
          lines: [
            'D = demand a year · S = cost per order',
            'H = holding cost per unit per year',
            'EOQ = √(2DS ÷ H)',
            'Yearly cost = (D ÷ Q) × S + (Q ÷ 2) × H',
            'Average stock is half an order, Q ÷ 2',
          ],
        },
      },
      {
        say: 'Try it. A shop sells 12,000 units a year. An order costs $50. Holding a unit costs $3 a year. Here is what happens at three order sizes.',
        board: {
          title: 'D = 12,000 · S = $50 · H = $3',
          lines: [
            'Q = 300: ordering $2,000 + holding $450 = $2,450',
            'Q = 1,200: ordering $500 + holding $1,800 = $2,300',
            'EOQ = √(2 × 12,000 × 50 ÷ 3) = √400,000 = 632',
            'Q = 632: $949 + $948 = $1,897, the lowest',
          ],
        },
      },
      { say: 'At the best size, the yearly ordering cost and the yearly holding cost are equal. That is a handy check on your arithmetic.' },
      { say: 'The model has assumptions: steady demand, a fixed cost per order and a known lead time. Real life bends them, so round to a practical pack size.' },
      {
        check: {
          ask: 'The cost to place an order doubles, and nothing else changes. What happens to the EOQ?',
          replies: [
            'It falls, because orders cost more',
            'It rises, by about 41%',
            'It doubles',
          ],
          right: 1,
          why: 'Costlier orders mean you should place fewer, larger ones. S is under a square root, so doubling it multiplies EOQ by √2, about 1.41.',
        },
      },
      {
        solve: {
          title: 'The economic order quantity',
          prompt: 'A store sells 4,800 units a year. Each order costs $75 to place. Holding a unit costs $6 a year. What is the economic order quantity? Round to the nearest unit.',
          answer: 346.4,
          tolerance: 1,
          unit: 'units',
          accept: ['346'],
          hints: [
            'EOQ = √(2DS ÷ H). Work out 2 × 4,800 × 75 first.',
            '2 × 4,800 × 75 = 720,000. Divide by 6 to get 120,000. Now take the square root.',
          ],
          solution: 'EOQ = √(2 × 4,800 × 75 ÷ 6) = √(720,000 ÷ 6) = √120,000 ≈ 346 units.',
          after: 'Around 14 orders a year. A buyer would round to 350, or to the supplier’s case size.',
        },
      },
      { say: 'Two kinds of stock. Cycle stock is what you use between orders; it falls near zero before a delivery. Safety stock is the cushion beneath it.' },
      {
        say: 'Now timing. Suppliers take time to deliver, the lead time. You must reorder while there is still stock to last until the delivery arrives.',
        board: {
          title: 'The reorder point',
          lines: [
            'Reorder point = demand during lead time + safety stock',
            'Daily demand 80, lead time 4 days: 320 units',
            'If demand is steady, 320 is enough. It is not steady.',
            'Safety stock covers the surprise',
          ],
        },
      },
      {
        say: 'Demand is not the same every day. Safety stock covers a bad stretch above the average. How much you need depends on the service you want.',
        board: {
          title: 'Safety stock',
          lines: [
            'SS = z × σ(daily) × √(lead time in days)',
            'Service level 90% → z 1.28 · 95% → 1.65 · 99% → 2.33',
            'σ = 15 a day, L = 4, 95%: 1.65 × 15 × 2 = 49.5',
            'Reorder point = 320 + 50 = 370',
          ],
        },
      },
      { say: 'The z number comes from the normal curve: how many standard deviations of cushion you buy. Higher service costs more stock than you would guess.' },
      { say: 'Notice lead time sits under a square root. Cutting the lead time from 16 days to 4 halves your safety stock. Speed saves money here.' },
      {
        check: {
          ask: 'Lead time rises from 4 days to 16 days. Demand and service level stay the same. What happens to safety stock?',
          replies: [
            'It rises fourfold',
            'It stays the same',
            'It doubles',
          ],
          right: 2,
          why: 'Safety stock grows with √L. √16 is 4 and √4 is 2, so it doubles. Four times the lead time costs twice the cushion.',
        },
      },
      {
        check: {
          ask: 'A firm moves its service level from 95% (z = 1.65) to 99% (z = 2.33). About how much more safety stock does it need?',
          replies: [
            'About 41% more',
            'About 4% more',
            'None; service levels are free',
          ],
          right: 0,
          why: '2.33 ÷ 1.65 is about 1.41. Chasing the last few points of service costs a lot of stock, so choose the service level on purpose.',
        },
      },
      {
        solve: {
          title: 'When to reorder',
          prompt: 'Demand averages 100 units a day, with a standard deviation of 20 a day. Lead time is 9 days. You want a 95% service level (z = 1.65). What is the reorder point?',
          answer: 999,
          tolerance: 1,
          unit: 'units',
          hints: [
            'First the demand during the lead time: 100 × 9. Then the safety stock: 1.65 × 20 × √9.',
            'Demand in lead time = 900. Safety stock = 1.65 × 20 × 3 = 99. Add them.',
          ],
          solution: 'Demand during lead time = 100 × 9 = 900. Safety stock = 1.65 × 20 × √9 = 1.65 × 20 × 3 = 99. Reorder point = 900 + 99 = 999 units.',
          after: 'When the stock on the shelf hits about 999, place the order. The cushion is the last 99.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does keeping safety stock cost money, and why does a shorter lead time lower it?',
          look: ['holding', 'cushion', 'lead time', 'uncertainty', 'cost'],
          model: 'Safety stock is extra units kept just in case, and holding them costs cash, space and risk of spoilage. A shorter lead time leaves less time for demand to surprise you, so a smaller cushion is enough.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: the EOQ balances ordering against holding, and safety stock buys service at a price that rises with uncertainty.' },
    ],
    recap: [
      'EOQ = √(2DS ÷ H) balances yearly ordering cost against yearly holding cost; at the best size they are equal.',
      'Reorder point = demand during lead time + safety stock.',
      'Safety stock = z × daily standard deviation × √lead time. A higher service level means a bigger z.',
      'Shorter lead times cut safety stock, with a square-root effect.',
    ],
    words: [
      { term: 'economic order quantity', means: 'the order size that minimizes the sum of ordering and holding cost (EOQ)' },
      { term: 'ordering cost', means: 'the cost of placing and receiving one order, whatever its size' },
      { term: 'holding cost', means: 'the yearly cost of keeping one unit in stock' },
      { term: 'lead time', means: 'the time between placing an order and receiving it' },
      { term: 'safety stock', means: 'extra stock kept to cover surprises in demand or supply' },
      { term: 'reorder point', means: 'the stock level at which a new order is placed' },
      { term: 'service level', means: 'the chance of not running out during a lead time' },
    ],
    homework: {
      deed: 'Find the EOQ and reorder point for something you use up',
      how: 'Pick something you buy repeatedly, such as coffee, printer paper or pet food. Estimate yearly use, the cost of a trip to buy it, and what it costs a year to keep one unit on hand (use 20% of its price). Work out the EOQ, then the reorder point for a lead time of 3 days with a small cushion. Compare with what you do now.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'scm303-4',
    title: 'Returns, last-mile delivery and customer service',
    minutes: 13,
    goals: [
      'Follow a return through reverse logistics and choose its disposition',
      'Explain why the last mile costs so much and what lowers it',
      'Calculate a perfect-order rate and cost per stop',
    ],
    steps: [
      {
        say: 'Everything so far went one way, to the customer. Some of it comes back. And the last few miles are the most expensive and the most visible.',
        board: {
          title: 'SCM 303 · Lesson 4: Returns and the last mile',
          lines: [
            'Reverse logistics: the way back',
            'Disposition: what to do with a return',
            'The last mile: hub to front door',
            'Customer service you can measure',
          ],
        },
      },
      { say: 'Online shopping makes returns normal. Shoppers order two sizes and return one. Each return is a trip back, and someone has to pay for it.' },
      {
        say: 'A return is a process, not a mistake. It follows its own set of steps, in reverse of the way out.',
        board: {
          title: 'The return flow',
          lines: [
            'Authorize: the customer gets a return label or number',
            'Ship back, then receive at the returns dock',
            'Inspect: what is the condition?',
            'Disposition: restock, repair, resell, liquidate, recycle',
          ],
        },
      },
      { say: 'Companies set their return policy to win customers, and it has a price. Free returns bring buyers in and send boxes back.' },
      { say: 'Disposition is the key decision. The sooner the item is back on a shelf, the less value it loses. Delay it and it goes out of season.' },
      {
        lab: {
          title: 'Three returns at the dock',
          at: 1,
          intro: 'Come over to the crates and pallets. Hadiza has three returned boxes. Decide what happens to each.',
          steps: [
            {
              do: 'Open return A: sealed box',
              ask: 'A sealed, unopened blender in perfect condition, returned within a week. What is the disposition?',
              replies: [
                'Restock it and sell it as new',
                'Scrap it',
                'Sell it to a liquidator at a deep discount',
              ],
              right: 0,
              why: 'Unopened and sealed is the best return. It goes back on the shelf as new, with almost no loss.',
            },
            {
              do: 'Open return B: worn jacket',
              ask: 'A jacket worn once. The tags are gone, and there is a stain on the sleeve. What is the disposition?',
              replies: [
                'Restock as new',
                'Clean it, then sell it at a discount as a second-quality item',
                'Throw it away without a look',
              ],
              right: 1,
              why: 'It cannot be sold as new, but it still has value. Cleaning it and selling it as a discounted second beats a total write-off.',
            },
            {
              do: 'Open return C: dead speaker',
              ask: 'A speaker that arrived broken from the factory. Who should get it next?',
              replies: [
                'The warehouse’s shelf, as new',
                'A donation bin',
                'The supplier, for a credit',
              ],
              right: 2,
              why: 'A factory defect is the supplier’s problem. Returning it to the supplier gets the company its money back.',
            },
            {
              do: 'Count the cost of return B',
              see: 'Hadiza adds up the jacket: the return label, the time to inspect and clean it, and a markdown from $80 to $56. A return costs money even when the item sells again.',
            },
          ],
          record: 'In your own words: why do returns cost money even when the item can be resold?',
          after: 'The cost is the trip, the handling and the markdown. A sealed return is cheap. A worn one is not.',
        },
      },
      {
        solve: {
          title: 'What a return costs',
          prompt: 'An $80 item comes back. Return shipping is $10 and handling is $6. It is resold later at 75% of its price. What does the return cost the seller, ignoring the original sale?',
          answer: 36,
          unit: 'dollars',
          accept: ['$36'],
          hints: [
            'Three costs: return shipping, handling, and the markdown on the resale price.',
            'Markdown = 25% of $80 = $20. Add $10 and $6.',
          ],
          solution: 'Resale price = 0.75 × 80 = $60, so the markdown = $20. Cost = 10 shipping + 6 handling + 20 markdown = $36.',
          after: 'Add the outbound shipping that was wasted and the true cost is higher still. Free returns are not free.',
        },
      },
      { say: 'Now the last mile. It is the final trip from a local hub to the customer’s door. Each stop might be one box, so the cost per stop is high.' },
      {
        say: 'The cost of a route is mostly the van and the driver, whether the van makes 60 stops or 90. So density, stops per route, is the lever.',
        board: {
          title: 'Cost per stop',
          lines: [
            'Van and driver: $360 a day',
            '90 stops: $360 ÷ 90 = $4.00 a stop',
            '60 stops: $360 ÷ 60 = $6.00 a stop',
            'More stops on the same street, lower cost per stop',
          ],
        },
      },
      { say: 'Failed deliveries add cost. If no one is home, the driver returns another day. So firms use lockers, pick-up points and delivery windows.' },
      {
        check: {
          ask: 'Which change cuts the last-mile cost per stop the most?',
          replies: [
            'Adding a second van on the same route',
            'Offering a one-hour delivery window',
            'Making more stops on each route, such as grouping orders by street',
          ],
          right: 2,
          why: 'The van and driver cost is fixed for the day, so spreading it over more stops lowers each stop’s share. Extra vans and tight windows add cost.',
        },
      },
      {
        say: 'How do you measure service? One strict measure is the perfect order. An order is perfect only if everything went right.',
        board: {
          title: 'The perfect order',
          lines: [
            'On time × in full × undamaged × correct paperwork',
            '95% × 98% × 97% × 99% = 89.4%',
            'Four good numbers can make one weak one',
            'Fill rate: units shipped ÷ units ordered',
          ],
        },
      },
      { say: 'Multiplying is the point: good steps each let some orders fail, and the failures pile up. It is an estimate; counting flawless orders is exact.' },
      {
        check: {
          ask: 'A warehouse is 96% on time, 99% in full, 98% damage-free and 100% right on paperwork. What is its perfect-order rate?',
          replies: [
            'About 93%',
            'About 98%',
            'About 100%',
          ],
          right: 0,
          why: '0.96 × 0.99 × 0.98 × 1.00 ≈ 0.931. You multiply the rates, not average them. Averaging gives 98%, which hides the failures.',
        },
      },
      { say: 'Service is also about how failure is handled. Tracking, a quick apology and an easy return policy often win a customer back.' },
      {
        note: {
          prompt: 'Think of the last package or return you handled. Write what went smoothly, what went wrong, and what the seller could have done better.',
          example: 'Delivered a day late with no warning. A text the day before would have helped.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: plan the way back as carefully as the way out, and measure service by the whole order.' },
    ],
    recap: [
      'Reverse logistics runs authorize, ship back, receive, inspect and disposition. Faster handling saves value.',
      'Disposition options run from restock as new to repair, resell, return to supplier, liquidate or recycle.',
      'The last mile is costly because each stop is small. Higher stop density lowers the cost per stop.',
      'A perfect order must be on time, complete, undamaged and correctly documented. Multiply the rates.',
    ],
    words: [
      { term: 'reverse logistics', means: 'moving goods back from the customer for return, repair, resale or recycling' },
      { term: 'disposition', means: 'the decision about what to do with a returned item' },
      { term: 'last mile', means: 'the final leg of delivery, from a local hub to the customer' },
      { term: 'stop density', means: 'the number of delivery stops on a route' },
      { term: 'perfect order', means: 'an order delivered on time, complete, undamaged and with correct paperwork' },
      { term: 'fill rate', means: 'the share of ordered units that were shipped from stock' },
    ],
    homework: {
      deed: 'Compare three stores’ return policies and price one return',
      how: 'Find the return policies of three retailers you use. For each, write the time limit, who pays the return shipping, and whether the refund is cash or store credit. Then pick one item you might return and estimate what the return would cost the seller using shipping, handling and markdown.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'scm303-5',
    title: 'Freight quotes on harder cases',
    minutes: 13,
    goals: [
      'Find the billable weight of a parcel from its size and its scale weight',
      'Read an LTL quote by freight class, density and extra charges',
      'Compare two quotes on the same basis before you pick one',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you learned the modes and the truckload sum. Now we price real shipments, where the first number on a quote fools people.',
        board: {
          title: 'SCM 303 · Lesson 5: Freight quotes',
          lines: [
            'Parcels: you pay for size as well as weight',
            'LTL: freight class, set mostly by density',
            'Extras: fuel surcharge and accessorials',
            'Compare quotes on the same basis',
          ],
        },
      },
      { say: 'Start with parcels. A big, light box takes up truck space it does not pay for by weight. So carriers charge for its size too.' },
      {
        say: 'That is dimensional weight. Multiply the box’s length, width and height in inches, then divide by the carrier’s number.',
        board: {
          title: 'Dimensional (DIM) weight',
          lines: [
            'DIM weight = L × W × H (inches) ÷ divisor',
            'UPS and FedEx in the U.S.: divisor 139',
            'Billable weight = the larger of DIM and scale weight',
            'Round inches and pounds up to whole numbers',
            '24 × 18 × 12 = 5,184 ÷ 139 = 37.3 → billed 38 lb',
          ],
        },
      },
      { say: 'Divisors differ by carrier and change from time to time. USPS uses 166 for larger boxes. Always check the carrier’s current rule.' },
      { say: 'The lesson for a seller is simple: a smaller box saves money. A 15 lb lamp in a box billed at 38 lb pays for 23 pounds of air.' },
      {
        solve: {
          title: 'What will you be billed?',
          prompt: 'A box measures 20 × 16 × 14 inches and weighs 22 lb on the scale. The carrier’s divisor is 139, and it rounds up to the next whole pound. What is the billable weight?',
          answer: 33,
          unit: 'lb',
          hints: [
            'Multiply the three sides, then divide by 139. Compare the result with 22 lb.',
            '20 × 16 × 14 = 4,480. 4,480 ÷ 139 = 32.2. Round up, then take the larger of that and 22.',
          ],
          solution: 'DIM weight = 20 × 16 × 14 ÷ 139 = 4,480 ÷ 139 = 32.2, rounded up to 33 lb. The scale says 22 lb. Billable weight is the larger: 33 lb.',
          after: 'A box two inches shorter on one side would save several billed pounds on every shipment. Packaging is a freight decision.',
        },
      },
      { say: 'Now LTL. In the U.S., LTL freight is sorted into classes, from 50 to 500, under a national system called the NMFC. A lower class is cheaper.' },
      {
        say: 'Class is set mostly by density, the pounds per cubic foot. Dense freight packs tight and is cheap to move. Light, bulky freight costs more.',
        board: {
          title: 'Density for an LTL pallet',
          lines: [
            'Cubic feet = L × W × H in inches ÷ 1,728',
            'Pallet 48 × 40 × 48 in = 92,160 ÷ 1,728 = 53.3 ft³',
            'At 800 lb: 800 ÷ 53.3 = 15 lb per ft³',
            'Higher density → lower class → lower rate',
          ],
        },
      },
      { say: 'Measure the whole pallet, wood and overhang included. Carriers measure it again at the terminal. If yours was wrong, they bill a reclass fee.' },
      {
        check: {
          ask: 'Two pallets are the same size. One weighs 300 lb and one 900 lb. Which is likely in the lower, cheaper freight class?',
          replies: [
            'The 300 lb pallet, because it is lighter',
            'The 900 lb pallet, because it is denser',
            'Both are the same, because size sets the class',
          ],
          right: 1,
          why: 'Same space, three times the weight: the heavy pallet is three times as dense. Dense freight earns a lower class, so its rate per pound is lower.',
        },
      },
      { say: 'Then the extras. A quote has a base rate, a fuel surcharge as a percent, and accessorials: a lift gate, an inside delivery, a call before delivery.' },
      {
        lab: {
          title: 'Two LTL quotes, side by side',
          at: 0,
          intro: 'Come to the demonstration table. I have two real-looking LTL quotes for the same two pallets. Let us find the true cost.',
          steps: [
            {
              do: 'Read quote A',
              see: 'Carrier A: base $420, fuel surcharge 30% of the base, lift gate $75. Transit 3 days. The shipment goes to a small shop with no loading dock.',
            },
            {
              do: 'Read quote B',
              see: 'Carrier B: base $480, fuel surcharge 20% of the base, lift gate included. Transit 2 days.',
            },
            {
              do: 'Total quote A',
              ask: 'What does quote A really cost?',
              replies: ['$420', '$546', '$621'],
              right: 2,
              why: 'Fuel is 30% × 420 = $126. Base 420 + 126 + 75 lift gate = $621. The shop has no dock, so the lift gate is not optional.',
            },
            {
              do: 'Total quote B',
              ask: 'What does quote B really cost, and which is the better buy?',
              replies: ['$576, so B is cheaper and faster', '$480, so B is far cheaper', '$576, so A is still cheaper'],
              right: 0,
              why: 'Fuel is 20% × 480 = $96, so B = $576. B looked $60 higher at the base rate but is $45 cheaper in full, and a day faster.',
            },
          ],
          record: 'In your own words: why is the base rate a poor way to compare two quotes?',
          after: 'Line the quotes up on the same basis: every charge, the same service, the transit time. Only then compare.',
        },
      },
      { say: 'Here are the mistakes people really make. They forget the lift gate, guess the weight, or compare a 2-day quote with a 5-day one as if equal.' },
      {
        say: 'Before you book, check your own work with a short list. It takes a minute and saves a bill you did not expect.',
        board: {
          title: 'Check before you book',
          lines: [
            'Weight and size measured, not guessed',
            'Every charge added: fuel, lift gate, residential',
            'Same service and transit time on each quote',
            'Delivery address type: dock, shop or home',
          ],
        },
      },
      {
        check: {
          ask: 'A quote looks cheapest but the delivery is to a home with no dock. What should you check before you book it?',
          replies: [
            'Nothing: the cheapest quote wins',
            'Whether it adds residential and lift-gate charges',
            'Whether the carrier has a nice website',
          ],
          right: 1,
          why: 'Home deliveries usually add a residential fee, and with no dock you need a lift gate. Those can turn the cheapest quote into the costliest.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a light but bulky item often cost more to ship than its weight suggests?',
          look: ['space', 'density', 'dimensional', 'billable', 'class'],
          model: 'It fills space in the truck that could carry heavier, paying freight. So parcel carriers bill dimensional weight, and LTL carriers put low-density freight in a higher class.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: price the space as well as the weight, add every charge, and compare quotes on the same basis.' },
    ],
    recap: [
      'DIM weight = L × W × H ÷ the carrier’s divisor. You pay for the larger of DIM weight and scale weight.',
      'LTL freight is classed mostly by density, pounds per cubic foot. Denser freight gets a lower, cheaper class.',
      'A quote’s true cost is base rate plus fuel surcharge plus accessorials such as a lift gate or residential fee.',
      'Compare quotes on the same service and transit time, with measured weights and sizes.',
    ],
    words: [
      { term: 'dimensional weight', means: 'a weight worked out from a box’s size, used to bill light, bulky parcels' },
      { term: 'billable weight', means: 'the weight a carrier charges for: the larger of the scale weight and the DIM weight' },
      { term: 'freight class', means: 'an LTL rating from 50 to 500 under the NMFC, set mostly by density; lower is cheaper' },
      { term: 'density', means: 'weight divided by volume, in pounds per cubic foot' },
      { term: 'accessorial', means: 'an extra service charged on top of the base freight rate, such as a lift gate' },
      { term: 'reclass', means: 'a carrier changing a shipment’s freight class after measuring it, and billing the difference' },
    ],
    homework: {
      deed: 'Measure three boxes at home and find each one’s billable weight',
      how: '1. Find three boxes or packages at home. 2. Measure each in inches, rounding up, and weigh it on a bathroom or kitchen scale. 3. Work out DIM weight with the divisor 139 and write the billable weight. 4. For the worst one, find a smaller box that would fit the item and work out the pounds you would save. Keep the table as your record.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'scm303-6',
    title: 'Warehouse accuracy: counts and picks',
    minutes: 13,
    goals: [
      'Run a blind cycle count and work out inventory record accuracy',
      'Plan how often to count each item with ABC counting',
      'Find the root cause of a picking error instead of only fixing it',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson two you followed an order through the warehouse. Today we make sure the numbers in the system match the shelf.',
        board: {
          title: 'SCM 303 · Lesson 6: Warehouse accuracy',
          lines: [
            'Blind counts: count first, compare after',
            'Record accuracy: bins that match ÷ bins counted',
            'ABC counting: count what matters more often',
            'Pick errors and their root causes',
          ],
        },
      },
      { say: 'If the system says ten and the shelf has six, the website sells four kettles you do not have. Inventory accuracy is customer service.' },
      { say: 'A blind count means the counter does not see the expected number. If you show it, people tend to find exactly what they were told to find.' },
      { say: 'Count before the day’s picking starts, or freeze the bin while you count. A count taken while pickers pull from the bin is wrong by design.' },
      {
        say: 'Record accuracy is the share of bins where the count matches the system, within a set tolerance. Many sites aim for 98% or better.',
        board: {
          title: 'Inventory record accuracy',
          lines: [
            'Bins counted: 250',
            'Bins matching the system: 235',
            'Accuracy = 235 ÷ 250 = 94%',
            'Each miss: recount, then find out why',
          ],
        },
      },
      {
        say: 'You cannot count everything every day. So count by value: A items often, C items rarely. That is ABC cycle counting.',
        board: {
          title: 'ABC cycle counting (one common plan)',
          lines: [
            'A: the few items with most of the value: monthly',
            'B: the middle group: every quarter',
            'C: the many low-value items: once or twice a year',
            'Plus: count any bin that goes to zero or looks wrong',
          ],
        },
      },
      {
        check: {
          ask: 'Why should the counter not see the system’s quantity before counting?',
          replies: [
            'It makes counting faster',
            'People tend to find the number they expect, so errors stay hidden',
            'The system’s number is secret',
          ],
          right: 1,
          why: 'A blind count is an honest test. If the counter knows the answer, a short bin is easy to miss or round up.',
        },
      },
      {
        lab: {
          title: 'A blind count with Hadiza',
          at: 1,
          intro: 'Come over to the crates. Hadiza has a count sheet with no quantities on it. Count three bins, then we compare.',
          steps: [
            {
              do: 'Count bin 14: mugs',
              see: 'You count 4 full cases of 12 and 7 loose mugs: 55. Hadiza checks the system: 55. A match.',
            },
            {
              do: 'Count bin 15: tea towels',
              ask: 'You count 3 packs. The system says 36. What should you check first?',
              replies: ['Whether a pack holds 12 towels', 'Whether to adjust the system to 3', 'Whether to throw the count away'],
              right: 0,
              why: 'Probably a unit-of-measure mix-up. If a pack is 12, then 3 packs is 36 and the bin is right. Always check the unit before you call a miss.',
            },
            {
              do: 'Count bin 16: teapots',
              see: 'You count 18 teapots. The system says 20. You recount: still 18. Hadiza finds 2 teapots in bin 61, right beside it. Someone put them away in the wrong bin.',
            },
            {
              do: 'Choose the fix for bin 16',
              ask: 'What is the best fix?',
              replies: [
                'Adjust the system down by 2 and move on',
                'Move the 2 teapots to bin 16, and ask why the put-away scan did not catch it',
                'Write off the 2 teapots as lost',
              ],
              right: 1,
              why: 'The stock is not lost, only misplaced. Fix the location, then find the cause: a skipped bin scan, or two bin labels that look alike.',
            },
          ],
          record: 'In your own words: why look for the cause of a count error, not just correct the number?',
          after: 'An adjustment fixes today. A root cause fixes every day after. Good warehouses track both.',
        },
      },
      { say: 'A miss costs more than the item. Someone recounts, a customer waits, and the planner orders stock you already had. Small errors grow.' },
      { say: 'Picking errors follow the same rule. A wrong item, a wrong quantity, a missed line: each is caught, counted and traced to a cause.' },
      { say: 'Pick accuracy is correct lines divided by lines picked. Audits at the pack bench and customer complaints both feed the count.' },
      {
        say: 'Ask why, more than once, until you reach something you can change. It is called the five whys, and it is used across industry.',
        board: {
          title: 'Five whys: a wrong mug shipped',
          lines: [
            'Why wrong? The picker took the blue mug, not the green',
            'Why? They sit in bins side by side',
            'Why not caught? The pick was not scanned',
            'Why? The scanner was slow, so pickers skip it',
            'Fix: a faster scanner, and split the look-alikes',
          ],
        },
      },
      { say: 'Notice the answer was not “the picker was careless.” Blame stops the questions. Most errors come from a process that makes them easy.' },
      {
        check: {
          ask: 'A picker ships the wrong size of the same shirt three times in a week. What is the best first step?',
          replies: [
            'Give the picker a warning',
            'Look at how the sizes are stored and whether picks are scanned',
            'Stop selling that shirt',
          ],
          right: 1,
          why: 'Repeated errors point to the process. Sizes that look alike side by side, with no scan check, invite mistakes from anyone.',
        },
      },
      {
        solve: {
          title: 'Pick accuracy for the week',
          prompt: 'In one week a warehouse picks 4,000 order lines. Audits find 30 lines with the wrong item and 10 with the wrong quantity. What is the pick accuracy, in percent?',
          answer: 99,
          unit: '%',
          accept: ['99%', '99.0'],
          hints: [
            'Count all the lines with an error: wrong item plus wrong quantity.',
            '40 errors out of 4,000 lines. Correct lines = 3,960. Divide by 4,000.',
          ],
          solution: 'Errors = 30 + 10 = 40. Correct lines = 4,000 − 40 = 3,960. Accuracy = 3,960 ÷ 4,000 = 0.99 = 99%.',
          after: '99% sounds fine, but it is 40 unhappy customers a week. Many sites aim for 99.5% or higher.',
        },
      },
      {
        note: {
          prompt: 'Write down one mistake you make again and again at home or work. Ask why five times and write the change you could make.',
          example: 'I forget my keys. Why? No set place. Fix: a hook by the door.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: count blind, count what matters most often, and fix the cause, not only the number.' },
    ],
    recap: [
      'Count blind, so the counter does not see the expected number. Check the unit of measure before calling a miss.',
      'Record accuracy = matching bins ÷ bins counted. Pick accuracy = correct lines ÷ lines picked.',
      'ABC cycle counting counts high-value items most often and low-value items least.',
      'Trace each error with the five whys to a process you can change. Blame stops the search.',
    ],
    words: [
      { term: 'blind count', means: 'a count in which the counter is not shown the expected quantity' },
      { term: 'record accuracy', means: 'the share of locations whose counted quantity matches the system' },
      { term: 'ABC counting', means: 'counting high-value items often and low-value items rarely' },
      { term: 'unit of measure', means: 'the unit a quantity is kept in: each, pack, case or pallet' },
      { term: 'root cause', means: 'the underlying reason an error happened, which, if fixed, stops it coming back' },
      { term: 'five whys', means: 'asking why again and again until you reach a cause you can change' },
    ],
    homework: {
      deed: 'Run a blind count of one shelf at home and trace one miss',
      how: '1. Choose a shelf, drawer or pantry with at least 15 kinds of item. 2. Have someone write the counts they expect, without showing you, or write your own guesses first and hide them. 3. Count each item. 4. Compare, and work out your accuracy as matches ÷ items. 5. For the biggest miss, ask why five times and write the fix. Keep the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'scm303-7',
    title: 'Order size and safety stock on real data',
    minutes: 14,
    goals: [
      'Put demand, lead time and spread in the same time unit before you calculate',
      'Work an EOQ and a reorder point from a supplier’s price and a holding rate',
      'Check your answer with the equal-costs test and common sense',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson three you met EOQ, safety stock and the reorder point. Today the data is messy, the way it arrives at work.',
        board: {
          title: 'SCM 303 · Lesson 7: Inventory on real data',
          lines: [
            'Same time unit for demand, spread and lead time',
            'Holding cost = yearly rate × unit price',
            'A worked case, then two on your own',
            'Check: at the EOQ the two costs are equal',
          ],
        },
      },
      { say: 'The most common mistake is mixed units. Demand comes weekly, lead time in days, and the spread from a monthly report. Convert first.' },
      {
        say: 'Here are the formulas again, with the rule written beside them. Every time number must be in the same unit.',
        board: {
          title: 'The formulas, with the rule',
          lines: [
            'EOQ = √(2 × D × S ÷ H), D and H per year',
            'Safety stock = z × σ × √L',
            'σ and L in the SAME unit: days with days',
            'Reorder point = demand during lead time + safety stock',
          ],
        },
      },
      { say: 'Holding cost is rarely handed to you. Firms state it as a yearly rate, often 20 to 30% of the item’s price: money, space, insurance, damage.' },
      {
        say: 'Now a worked case. A shop sells 100 tea kettles a week. Watch each number land in the right unit.',
        board: {
          title: 'Worked case: tea kettles',
          lines: [
            'D = 100 a week × 52 = 5,200 a year · S = $30',
            'Price $12, holding 25% → H = $3 a year',
            'EOQ = √(2 × 5,200 × 30 ÷ 3) = √104,000 ≈ 322',
            'σ = 20 a week, L = 2 weeks, z = 1.65',
            'SS = 1.65 × 20 × √2 ≈ 47 · ROP = 200 + 47 = 247',
          ],
        },
      },
      { say: 'Check it. Ordering: 5,200 ÷ 322 × $30 is about $484. Holding: 322 ÷ 2 × $3 is about $483. Equal, so the EOQ is right.' },
      { say: 'Now the trap. Use a weekly spread with a lead time of 14 days, and you get 1.65 × 20 × √14, about 123. That is more than double, for nothing.' },
      {
        check: {
          ask: 'Daily demand has a spread of 8 units. The lead time is 3 weeks. What lead time do you put in the safety stock formula?',
          replies: ['3', '21', '√3'],
          right: 1,
          why: 'The spread is daily, so the lead time must be in days too: 3 weeks = 21 days. Then √21 goes in the formula.',
        },
      },
      {
        solve: {
          title: 'EOQ from a price and a rate',
          prompt: 'A clinic uses 2,400 boxes of gloves a year. Each order costs $25 to place and receive. A box costs $20, and the clinic’s holding rate is 15% a year. What is the EOQ?',
          answer: 200,
          unit: 'boxes',
          hints: [
            'First find H: 15% of $20.',
            'H = $3. EOQ = √(2 × 2,400 × 25 ÷ 3) = √40,000.',
          ],
          solution: 'H = 0.15 × 20 = $3 a box a year. EOQ = √(2 × 2,400 × 25 ÷ 3) = √40,000 = 200 boxes. Check: ordering 12 × 25 = $300; holding 100 × 3 = $300.',
          after: 'Equal costs, so it checks. Twelve orders a year, one a month: a plan the clinic can live with.',
        },
      },
      {
        say: 'A higher service level costs more stock, and the cost climbs fast near the top. That is why nobody plans for 100%.',
        board: {
          title: 'Service level and z',
          lines: [
            '90% → z = 1.28',
            '95% → z = 1.65',
            '98% → z = 2.05',
            '99% → z = 2.33: about 41% more stock than 95%',
          ],
        },
      },
      { say: 'Set the level by item. A cheap item that stops a line deserves 99%. A pricey item that customers will wait for may need only 90%.' },
      { say: 'And the spread must come from real data: a few months of daily or weekly sales. A guess at sigma makes a guess at safety stock.' },
      {
        solve: {
          title: 'Safety stock at 99%',
          prompt: 'Daily demand for a spare part has a standard deviation of 12 units. The lead time is 9 days. The firm wants a 99% service level, z = 2.33. What is the safety stock?',
          answer: 83.88,
          unit: 'units',
          accept: ['84'],
          hints: [
            'Both the spread and the lead time are in days, so you can use them as they are.',
            'Safety stock = 2.33 × 12 × √9 = 2.33 × 12 × 3.',
          ],
          solution: 'σ and L are both in days. Safety stock = 2.33 × 12 × √9 = 2.33 × 12 × 3 = 83.88, about 84 units.',
          after: 'At 95% it would be 1.65 × 36 = 59.4. The last four points of service cost about 24 units of stock.',
        },
      },
      { say: 'Last, common sense. Suppliers sell in cases, so round the EOQ to a whole case. The cost curve is flat near the bottom, so that costs little.' },
      {
        check: {
          ask: 'Your EOQ comes out as 322, but the supplier sells only in cases of 24. What is sensible?',
          replies: [
            'Order 322 loose units anyway',
            'Order 13 or 14 cases, about 312 or 336',
            'Refuse to order until the supplier sells singles',
          ],
          right: 1,
          why: 'The total cost barely changes near the EOQ, so a whole number of cases close to it is fine. Pick the one that fits your space and cash.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must demand spread and lead time be in the same unit?',
          look: ['days', 'weeks', 'unit', 'square root', 'safety stock'],
          model: 'The formula adds up the spread over each period of the lead time. If the spread is per week but the lead time is in days, you count fourteen weeks instead of two, and the safety stock comes out far too big.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: convert first, calculate second, then check that the costs balance and the answer makes sense.' },
    ],
    recap: [
      'Put every time number in one unit before you calculate: demand, spread and lead time.',
      'Holding cost H = yearly holding rate × unit price. At the EOQ, yearly ordering and holding costs are equal.',
      'Safety stock grows quickly near 100% service: 99% needs about 41% more than 95%.',
      'Round the EOQ to whole cases. The cost curve is flat near its lowest point.',
    ],
    words: [
      { term: 'holding rate', means: 'the yearly cost of keeping an item, as a percent of its price' },
      { term: 'service level', means: 'the chance of not running out during a lead time' },
      { term: 'z value', means: 'the number of standard deviations of cushion needed for a chosen service level' },
      { term: 'case pack', means: 'the fixed number of units a supplier ships in one case' },
      { term: 'standard deviation', means: 'a measure of how much demand swings around its average' },
    ],
    homework: {
      deed: 'Log a week of use for one item and set its safety stock',
      how: '1. Pick one item you use daily: milk, coffee, printer paper at work. 2. Write down how much you use each day for seven days. 3. Find the average and the standard deviation (a spreadsheet’s AVERAGE and STDEV.S do it). 4. Take your lead time as the days until your next shopping trip. 5. Work out safety stock at 95% (z = 1.65) and the reorder point. Keep the log and the sums.',
      link: 'https://support.microsoft.com/en-us/office/stdev-s-function-7d69cf97-0c1f-4acf-be27-f3e83904cc23',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'scm303-8',
    title: 'Returns and the last mile, by the numbers',
    minutes: 13,
    goals: [
      'Work out the recovery rate on a batch of returns',
      'Find the true cost per delivered package when some deliveries fail',
      'Measure service correctly and catch the common slips',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson four showed the way back and the last mile. Today you put numbers on both and learn where the numbers lie.',
        board: {
          title: 'SCM 303 · Lesson 8: Returns and last mile, by the numbers',
          lines: [
            'Recovery rate: value regained ÷ value returned',
            'Cost per delivered package, failures counted',
            'Perfect order: multiply, never average',
            'On time against which promise?',
          ],
        },
      },
      { say: 'Returns are measured two ways. The return rate is units returned divided by units sold. Online clothing runs far higher than stores do.' },
      { say: 'The recovery rate asks how much value you got back. It is the money regained from returns divided by what they were worth new.' },
      {
        say: 'Here are the two return numbers side by side. One counts boxes; the other counts dollars.',
        board: {
          title: 'Two return measures',
          lines: [
            'Return rate = units returned ÷ units sold',
            '1,000 sold, 120 back → 12%',
            'Recovery rate = value regained ÷ value new',
            'Fast sorting raises recovery; slow sorting lowers it',
          ],
        },
      },
      {
        lab: {
          title: 'Fifty returns on the dock',
          at: 1,
          intro: 'Come to the crates. Hadiza sorted fifty returned lamps, each worth $40 new. Let us find out what the batch is worth now.',
          steps: [
            {
              do: 'Read Hadiza’s sort',
              see: '30 sealed: restock as new at $40. 12 opened with scuffs: sell as seconds at 60%. 5 dead on arrival: back to the supplier for full credit. 3 smashed: recycle for nothing.',
            },
            {
              do: 'Value the seconds',
              ask: 'What is each scuffed lamp worth as a second?',
              replies: ['$16', '$24', '$40'],
              right: 1,
              why: '60% of $40 = $24. The markdown is $16 a lamp.',
            },
            {
              do: 'Add up what came back',
              ask: 'What is the batch worth after the sort?',
              replies: ['$1,688', '$2,000', '$1,488'],
              right: 0,
              why: '30 × 40 = 1,200, plus 12 × 24 = 288, plus 5 × 40 = 200 in credit, plus 0. Total $1,688.',
            },
            {
              do: 'Find the recovery rate',
              ask: 'The batch was worth 50 × $40 = $2,000 new. What is the recovery rate?',
              replies: ['15.6%', '84.4%', '100%'],
              right: 1,
              why: '1,688 ÷ 2,000 = 0.844. The firm got back 84.4% of the value, before paying for shipping and handling.',
            },
          ],
          record: 'In your own words: what would raise this batch’s recovery rate next month?',
          after: 'Faster sorting, better packaging and clear product pages all lift recovery. Every lamp sealed in its box is a lamp sold twice.',
        },
      },
      { say: 'Now the last mile. In lesson four, cost per stop was the day’s cost over the stops. But some stops fail: nobody home, wrong address.' },
      {
        say: 'A failed stop costs the trip and comes back tomorrow. So measure the cost per package actually delivered.',
        board: {
          title: 'Cost per delivered package',
          lines: [
            'Van and driver: $400 a day, 80 stops tried',
            'Per stop tried: 400 ÷ 80 = $5.00',
            '8 failed: 72 delivered',
            'Per delivered: 400 ÷ 72 = $5.56',
            'And the 8 ride again tomorrow',
          ],
        },
      },
      {
        check: {
          ask: 'A route costs $450 a day. The driver tries 90 stops and 15 fail. What is the cost per delivered package?',
          replies: ['$5.00', '$6.00', '$4.50'],
          right: 1,
          why: '90 − 15 = 75 delivered. $450 ÷ 75 = $6.00. Using stops tried, $5.00, hides the cost of the failures.',
        },
      },
      { say: 'Lockers, pick-up points and a text before arrival all cut failed stops. They are cheap compared with a second trip.' },
      { say: 'A wrong address is the costliest failure. Checking addresses at checkout, before the box ships, is the cheapest fix of all.' },
      { say: 'Now service. Lesson four said to multiply the parts of a perfect order. The slip people make at work is to average them.' },
      {
        solve: {
          title: 'A perfect-order rate',
          prompt: 'Last month a warehouse shipped 97% on time, 99% in full, 98% undamaged, and 99.5% with correct paperwork. Treating these as independent, what is the perfect-order rate, in percent, to one decimal place?',
          answer: 93.6,
          tolerance: 0.1,
          unit: '%',
          accept: ['93.6%'],
          hints: [
            'Write each rate as a decimal and multiply all four.',
            '0.97 × 0.99 = 0.9603. Then × 0.98, then × 0.995.',
          ],
          solution: '0.97 × 0.99 = 0.9603. × 0.98 = 0.9411. × 0.995 = 0.9364. That is 93.6%. Averaging would give 98.4% and hide that about one order in sixteen fails.',
          after: 'Four numbers in the high nineties made one in the low nineties. That is the point of the measure.',
        },
      },
      {
        say: 'Also ask: on time against which date? The carrier’s promise, the date you quoted, or the date the customer asked for? They give different scores.',
        board: {
          title: 'Checking a service number',
          lines: [
            'Multiply the parts; do not average them',
            'On time to the date the customer was promised',
            'Count failed deliveries in the cost',
            'Count orders, not boxes, for the perfect order',
          ],
        },
      },
      { say: 'Honest measures can look worse at first. That is fine. A number that flatters you cannot tell you what to fix.' },
      {
        check: {
          ask: 'A carrier is 99% on time to its own promised dates, but customers were promised two days sooner. What should you report?',
          replies: [
            '99%, since the carrier met its promise',
            'On time against the date the customer was promised',
            'Nothing, since the carrier is responsible',
          ],
          right: 1,
          why: 'The customer judges you by your promise. Measure against it, then fix the gap: a faster service, or an honest delivery date.',
        },
      },
      {
        note: {
          prompt: 'Think of a number your school, team or job reports about itself. Write how it could flatter, and how you would measure it honestly.',
          example: 'Our club counts sign-ups, not people who come back. I would count second visits.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: count what you got back, count the failures, and measure against the promise the customer heard.' },
    ],
    recap: [
      'Return rate = units returned ÷ units sold. Recovery rate = value regained ÷ value of the returns new.',
      'Cost per delivered package = the day’s route cost ÷ packages delivered, so failed stops are counted.',
      'Perfect order: multiply the parts. Averaging hides the failures.',
      'Measure on time against the date the customer was promised.',
    ],
    words: [
      { term: 'return rate', means: 'units returned divided by units sold' },
      { term: 'recovery rate', means: 'the value regained from returns divided by their value new' },
      { term: 'failed delivery', means: 'a stop where the package could not be handed over and must be tried again' },
      { term: 'pick-up point', means: 'a locker or shop where customers collect parcels, cutting failed stops' },
    ],
    homework: {
      deed: 'Score your own last five deliveries as perfect orders',
      how: '1. Look up your last five online orders, or a family member’s with their OK. 2. For each, note the promised date and the real date, whether it came complete and undamaged, and whether the receipt was right. 3. Mark each order perfect or not, and work out your perfect-order rate. 4. Write one sentence on what failed most often. Keep the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'scm303-9',
    title: 'On the job: bringing in an import',
    minutes: 14,
    goals: [
      'Read the main documents of an ocean import and spot a mismatch',
      'Explain who pays for what under FOB and DDP',
      'Work out a landed cost per unit and report it to a manager',
    ],
    steps: [
      {
        say: 'Unit three is the job as people do it today. First case: Lena runs logistics for a small housewares firm in Ohio. Kettles are coming from Vietnam.',
        board: {
          title: 'SCM 303 · Lesson 9: Bringing in an import',
          lines: [
            'The case: 1,500 kettles, Vietnam to Ohio',
            'Incoterms: who pays and who carries the risk',
            'The papers: invoice, packing list, bill of lading',
            'Customs, duty and the landed cost',
          ],
        },
      },
      { say: 'Her manager wants one answer: what does each kettle cost us on our shelf? Getting there takes the documents, the terms and the sums.' },
      {
        say: 'Start with the deal’s terms. Incoterms are standard trade terms published by the International Chamber of Commerce. The current set is Incoterms 2020.',
        board: {
          title: 'Four common Incoterms',
          lines: [
            'EXW: buyer collects at the seller’s door, pays all',
            'FOB port: seller loads it on the ship; buyer pays on',
            'CIF port: seller pays freight and insurance to port',
            'DDP: seller delivers, duty paid; buyer pays nothing more',
          ],
        },
      },
      { say: 'Lena bought FOB Haiphong. So once the kettles are loaded on the ship in Vietnam, the freight, the insurance and the risk are hers.' },
      {
        check: {
          ask: 'Lena buys FOB Haiphong. A container is damaged at sea. Whose risk is it?',
          replies: ['The Vietnamese seller’s', 'Lena’s company’s, as the buyer', 'The customs broker’s'],
          right: 1,
          why: 'Under FOB the risk passes to the buyer once the goods are on board at the named port. That is why buyers on FOB terms insure the cargo.',
        },
      },
      {
        say: 'Three papers travel with the goods. Each must agree with the others, or the shipment can sit at the port while someone fixes it.',
        board: {
          title: 'The three core documents',
          lines: [
            'Commercial invoice: what, how many, price, origin',
            'Packing list: cartons, weights, what is in each',
            'Bill of lading: the carrier’s receipt and contract',
            'They must match: counts, names, weights',
          ],
        },
      },
      { say: 'In the U.S., an ocean importer must file an Importer Security Filing, the 10+2, at least 24 hours before the goods are loaded abroad.' },
      { say: 'Most importers hire a licensed customs broker to file the entry. The broker classifies each product under the Harmonized Tariff Schedule.' },
      { say: 'The code sets the duty rate. Classifying well is skilled work, and the importer, not only the broker, is responsible for getting it right.' },
      {
        lab: {
          title: 'Checking the papers with Marcus',
          at: 2,
          intro: 'Come over to the manifest desk. Marcus, our customs broker, has Lena’s papers. Let us check them before the ship sails.',
          steps: [
            {
              do: 'Compare the invoice and packing list',
              ask: 'The invoice says 1,500 kettles. The packing list says 125 cartons of 12. What do you conclude?',
              replies: ['They agree: 125 × 12 = 1,500', 'They disagree by 12 kettles', 'You cannot tell without opening cartons'],
              right: 0,
              why: '125 × 12 = 1,500. The counts match. A broker checks this first, because a mismatch can hold up the entry.',
            },
            {
              do: 'Check the ISF date',
              ask: 'The ship loads in Haiphong on Friday at noon. When must the ISF be filed, at the latest?',
              replies: ['When the ship reaches the U.S.', 'Thursday at noon, 24 hours before loading', 'Within a week of arrival'],
              right: 1,
              why: 'The ISF is due at least 24 hours before loading at the foreign port. Late or missing ISF filings can bring penalties.',
            },
            {
              do: 'Look up the duty rate',
              see: 'Marcus finds the kettle’s line in the Harmonized Tariff Schedule and the rate for goods from Vietnam. He says rates have changed often lately, so he checks on the day.',
            },
            {
              do: 'Hear Marcus on a shortcut',
              ask: 'The seller offers to write a lower price on the invoice to cut the duty. What should Lena do?',
              replies: ['Accept: it saves money', 'Refuse: undervaluing goods to customs is illegal', 'Accept, if the broker agrees'],
              right: 1,
              why: 'Importers must declare the true value and use reasonable care. Undervaluing is customs fraud, with penalties and seized goods. Say no in writing.',
            },
          ],
          record: 'In your own words: why do the invoice, packing list and bill of lading need to agree?',
          after: 'Customs works on trust and checks. Clean, matching papers move fast. Messy ones get held, and holds cost storage every day.',
        },
      },
      { say: 'Now the sum. In the U.S., duty is usually charged on the price paid for the goods, not counting ocean freight and insurance.' },
      {
        say: 'The landed cost is everything it took to get the goods onto your own shelf. Divide by the units to compare with a local supplier.',
        board: {
          title: 'Landed cost',
          lines: [
            'Goods (FOB price) + ocean freight and insurance',
            '+ duty (rate × goods value) + broker and fees',
            '+ drayage: the truck from port to warehouse',
            '÷ units = landed cost per unit',
          ],
        },
      },
      {
        solve: {
          title: 'Lena’s landed cost per kettle',
          prompt: '1,500 kettles cost $30,000 FOB. Ocean freight and insurance: $3,200. Duty: 4% of the $30,000. Broker and government fees: $400. Drayage from the port: $700. What is the landed cost per kettle?',
          answer: 23.67,
          tolerance: 0.02,
          unit: 'dollars',
          accept: ['$23.67'],
          hints: [
            'Duty = 0.04 × 30,000 = $1,200. Add all five costs.',
            '30,000 + 3,200 + 1,200 + 400 + 700 = 35,500. Divide by 1,500.',
          ],
          solution: 'Duty = 0.04 × 30,000 = $1,200. Total = 30,000 + 3,200 + 1,200 + 400 + 700 = $35,500. Per kettle = 35,500 ÷ 1,500 = $23.67.',
          after: 'The kettle cost $20 at the port and $23.67 on the shelf. That gap is what logistics people are paid to know.',
        },
      },
      { say: 'Lena’s email to her manager puts the answer first: $23.67 a kettle landed. Then the main costs, the arrival date, and one risk: a duty change.' },
      {
        check: {
          ask: 'A local supplier offers the same kettle at $22.50 delivered. Lena’s import lands at $23.67. What does a careful planner say?',
          replies: [
            'The import is cheaper, since $20 is less than $22.50',
            'The local offer is cheaper per kettle, and faster too',
            'They cannot be compared',
          ],
          right: 1,
          why: 'Compare landed cost with delivered cost: $22.50 beats $23.67. The import only looked cheaper at the factory gate. Weeks of transit add carrying cost too.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a buyer compare suppliers on landed cost, not on the price at the factory?',
          look: ['freight', 'duty', 'fees', 'landed', 'per unit'],
          model: 'The factory price leaves out freight, insurance, duty, broker fees and the truck from the port. Those can add a lot, so a far-away supplier that looks cheaper may cost more on your shelf than a near one.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: know your Incoterm, keep the papers matching, declare honestly, and report the landed cost.' },
    ],
    recap: [
      'Incoterms 2020 set who pays and who carries the risk. Under FOB, the buyer takes over once goods are on board.',
      'The commercial invoice, packing list and bill of lading must agree. In the U.S., ocean imports need an ISF 24 hours before loading.',
      'Duty = the rate for the product’s tariff code × the declared value. Declare the true value; undervaluing is fraud.',
      'Landed cost = goods + freight and insurance + duty + fees + drayage, divided by the units.',
    ],
    words: [
      { term: 'Incoterms', means: 'standard trade terms from the ICC that say who pays and who carries the risk at each stage' },
      { term: 'FOB', means: 'free on board: the seller loads the goods on the ship, then cost and risk pass to the buyer' },
      { term: 'bill of lading', means: 'the carrier’s receipt for the goods and its contract to carry them' },
      { term: 'commercial invoice', means: 'the seller’s bill, listing the goods, quantities, prices and origin; customs uses it' },
      { term: 'ISF (10+2)', means: 'the U.S. Importer Security Filing, due 24 hours before ocean cargo is loaded abroad' },
      { term: 'HTS code', means: 'a product’s number in the Harmonized Tariff Schedule, which sets its duty rate' },
      { term: 'landed cost', means: 'the full cost of getting goods to your own location, per unit' },
      { term: 'drayage', means: 'the short truck move of a container from a port or rail yard' },
    ],
    homework: {
      deed: 'Look up a real product’s tariff code and work out a landed cost',
      how: '1. Pick a product you own that was made abroad (the label says where). 2. On the U.S. tariff schedule site, search for its kind of product and note the code and the general duty rate (it may differ by country; note that). 3. Imagine importing 500 at a price you estimate. Add a guessed freight of 10% of the value, the duty, $300 of fees and $500 of drayage. 4. Work out the landed cost per unit and write a three-line email with the answer first.',
      link: 'https://hts.usitc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'scm303-10',
    title: 'On the job: running a warehouse shift',
    minutes: 13,
    goals: [
      'Spot the common safety hazards on a warehouse floor and the rules behind them',
      'Read a shift’s key numbers: units per hour, accuracy, dock-to-stock',
      'Hand the shift over in a short, clear report',
    ],
    steps: [
      {
        say: 'Second case. Andre is a new shift lead at a regional warehouse. Tonight he runs the floor for eight hours with six pickers and two forklift drivers.',
        board: {
          title: 'SCM 303 · Lesson 10: A warehouse shift',
          lines: [
            'Safety first: forklifts, docks, lifting, aisles',
            'The tools: the WMS and the scanners',
            'The numbers: units per hour, accuracy, dock-to-stock',
            'The handoff report at the end',
          ],
        },
      },
      { say: 'The warehouse runs on a WMS, a warehouse management system. It assigns bins, sends picks to scanners and records every move.' },
      {
        say: 'Andre’s night has a rhythm. Each part has a time, and the trucks set the clock.',
        board: {
          title: 'Andre’s shift plan',
          lines: [
            '10 p.m.: safety walk and a five-minute team huddle',
            '10:15: receive two inbound trucks, put away',
            '11:00 to 5:00: picking waves for the morning trucks',
            '5:30: last truck loaded by cutoff',
            '6:00: handoff report to the day lead',
          ],
        },
      },
      { say: 'The huddle matters. Five minutes on the night’s volume, any short stock, and one safety point sets up everyone to work the same plan.' },
      { say: 'Warehouses can be dangerous. Forklifts, falling loads and trailers that pull away from the dock all hurt people every year. Safety comes before speed.' },
      {
        say: 'Here are the rules Andre must know. In the U.S., OSHA sets most of them. Some states add their own.',
        board: {
          title: 'Safety on the floor (U.S.)',
          lines: [
            'Forklifts: trained, evaluated drivers only (OSHA)',
            'Re-evaluated at least every three years',
            'Under 18: no forklift driving (federal labor law)',
            'Trailers: brakes set and wheels chocked before loading',
            'Aisles and exits clear; heavy loads low',
          ],
        },
      },
      { say: 'Lifting by hand hurts more workers than anything else here. Lift with your legs, keep the load close, and get help or a cart for heavy boxes.' },
      {
        lab: {
          title: 'A safety walk with Hadiza',
          at: 1,
          intro: 'Come to the crates and pallets. Hadiza walks the floor before every shift. Walk it with her and look for trouble.',
          steps: [
            {
              do: 'Look down aisle 3',
              ask: 'Two pallets of returns sit in front of the fire exit. What is the right move?',
              replies: ['Leave them until the end of the shift', 'Move them now: exits must stay clear', 'Put a sign on them'],
              right: 1,
              why: 'Exit routes must be kept clear at all times. A blocked exit is fixed before work starts, not later.',
            },
            {
              do: 'Check door 4',
              see: 'A trailer is backed in, but its wheels are not chocked and the dock lock is off. Hadiza stops the forklift driver and sets the chocks before he drives in.',
            },
            {
              do: 'Look at a stack',
              ask: 'A pallet has heavy cartons of canned goods on top of light boxes of paper towels. What should happen?',
              replies: ['Nothing; it is stable for now', 'Rebuild it: heavy at the bottom', 'Wrap it in more plastic'],
              right: 1,
              why: 'Heavy on top crushes what is below and makes the stack tip. Rebuild it: heavy and square at the bottom, labels facing out.',
            },
            {
              do: 'Watch a new hire',
              ask: 'A new worker, 17, offers to drive a forklift because a driver is out sick. What does Andre say?',
              replies: ['Yes, if he is careful', 'No: he is too young and not trained or evaluated', 'Yes, for short trips only'],
              right: 1,
              why: 'Federal law bars workers under 18 from driving forklifts outside farm work, and every driver must be trained and evaluated first.',
            },
          ],
          record: 'In your own words: which hazard on the walk could hurt someone fastest, and why?',
          after: 'Walking the floor before the shift takes ten minutes. It is the cheapest safety tool a warehouse has.',
        },
      },
      { say: 'Now the numbers. Units per hour, or UPH, is units picked divided by labor hours. Rate goals are common, and they must be fair and safe.' },
      {
        say: 'Here is Andre’s scoreboard for the night. Each number has a reason to exist.',
        board: {
          title: 'The shift’s key numbers',
          lines: [
            'UPH: units picked ÷ labor hours',
            'Pick accuracy: correct lines ÷ lines picked',
            'Dock-to-stock: hours from arrival to put away',
            'On-time ship: orders on the truck by cutoff',
          ],
        },
      },
      {
        solve: {
          title: 'Units per hour for the shift',
          prompt: 'Six pickers each work 8 hours. Together they pick 3,360 units. What is the shift’s units per hour, per picker-hour?',
          answer: 70,
          unit: 'units per hour',
          hints: [
            'Labor hours = pickers × hours each.',
            '6 × 8 = 48 labor hours. 3,360 ÷ 48 = ?',
          ],
          solution: 'Labor hours = 6 × 8 = 48. UPH = 3,360 ÷ 48 = 70 units per labor hour.',
          after: 'Seventy is a number to watch over weeks, not to whip people with in one night.',
        },
      },
      { say: 'Watch speed and accuracy together. A picker who goes fast by skipping scans raises UPH and lowers accuracy. The customer pays for that.' },
      { say: 'Rules differ by state, so check yours. Everywhere, a rate goal that pushes people to skip safety is a bad goal, and leads should say so.' },
      { say: 'Some states, such as California and New York, have warehouse quota laws: workers must be told the quota, and breaks do not count against it.' },
      {
        check: {
          ask: 'UPH went up 15% this week, but pick accuracy fell from 99.6% to 98.5%. What should Andre do first?',
          replies: [
            'Celebrate the higher rate',
            'Find out why errors rose, such as skipped scans',
            'Raise the rate goal again',
          ],
          right: 1,
          why: 'Errors went up nearly four times. Speed bought with mistakes costs returns and reships. Find the cause before praising the rate.',
        },
      },
      {
        check: {
          ask: 'What belongs first in a shift handoff report?',
          replies: [
            'A list of everyone who was late',
            'What is unfinished or at risk for the next shift',
            'A full copy of every scan',
          ],
          right: 1,
          why: 'The next lead needs to know what is open: late trucks, short stock, an injury, a broken scanner. The numbers come next.',
        },
      },
      {
        note: {
          prompt: 'Write Andre’s three-line handoff: one open problem, one number from the shift, and one safety note for the next lead.',
          example: 'Door 4 trailer half loaded, due out 6 a.m. UPH 70, accuracy 99.4%. Aisle 3 light flickering; reported.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: walk the floor before you push the rate, watch speed and accuracy together, and hand over what is open.' },
    ],
    recap: [
      'In the U.S., OSHA requires trained, evaluated forklift drivers, and federal law bars drivers under 18.',
      'Chock trailers, keep exits clear, stack heavy loads low, and lift with your legs or get help.',
      'UPH = units ÷ labor hours. Read it with pick accuracy, dock-to-stock time and on-time shipping.',
      'A handoff starts with what is open or at risk, then the numbers, then safety notes.',
    ],
    words: [
      { term: 'WMS', means: 'a warehouse management system: software that directs and records every move of stock' },
      { term: 'UPH', means: 'units per hour: units handled divided by labor hours' },
      { term: 'dock-to-stock', means: 'the time from a delivery’s arrival to its being put away and available' },
      { term: 'wheel chock', means: 'a wedge placed against a trailer’s wheel so it cannot roll during loading' },
      { term: 'OSHA', means: 'the U.S. Occupational Safety and Health Administration, which sets workplace safety rules' },
      { term: 'handoff', means: 'a short report passing open work and risks to the next shift' },
    ],
    homework: {
      deed: 'Do a safety walk of a storage space and write a three-line handoff',
      how: '1. Walk a storage space you use: a garage, a basement, a stock room at work with your manager’s OK. 2. List every hazard you see: blocked exits, heavy items up high, things that could tip or trip someone. 3. Fix the easy ones yourself only if safe (nothing heavy without help, no ladders alone). 4. Write a three-line handoff: what is open, what you fixed, what needs a person with the right skills.',
      link: 'https://www.osha.gov/warehousing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'scm303-11',
    title: 'On the job: the planner’s inventory review',
    minutes: 14,
    goals: [
      'Sort items into A, B and C by yearly dollar usage in a spreadsheet',
      'Read inventory turns and days of supply to find shortages and excess',
      'Write a short memo that answers a manager’s question with numbers',
    ],
    steps: [
      {
        say: 'Third case. Priya plans stock for an online pet supply store. Her manager writes: we keep running out of best sellers, yet the warehouse is full. Why?',
        board: {
          title: 'SCM 303 · Lesson 11: The planner’s review',
          lines: [
            'The question: out of some items, too much of others',
            'ABC: which items carry the money',
            'Turns and days of supply',
            'A memo that answers the question',
          ],
        },
      },
      { say: 'This is one of the most common requests a planner gets. The tool is a spreadsheet: one row per item, and a few columns that tell the story.' },
      {
        say: 'Step one is ABC. Multiply each item’s yearly units by its cost. Sort from largest to smallest and add a running percent of the total.',
        board: {
          title: 'ABC by yearly dollar usage',
          lines: [
            'Yearly $ = yearly units × unit cost',
            'Sort high to low; add a running total in percent',
            'A: items up to about 80% of the dollars',
            'B: the next 15% · C: the last 5%',
            'Often about 20% of items are A',
          ],
        },
      },
      { say: 'The cutoffs are a rule of thumb, not a law. Firms set their own. The point is to spend your attention where the money is.' },
      {
        say: 'Here are five of Priya’s items. Look at the columns she added: dollars a year, and days of supply on hand.',
        board: {
          title: 'Priya’s sheet (five items)',
          lines: [
            'Dog food 30 lb: $480,000 a year · 4 days on hand',
            'Cat litter: $210,000 a year · 6 days on hand',
            'Fish tank kit: $36,000 a year · 140 days on hand',
            'Bird swing: $4,000 a year · 300 days on hand',
            'Hamster wheel: $3,500 a year · 210 days on hand',
          ],
        },
      },
      { say: 'Days of supply is stock on hand divided by average daily use. Four days of dog food with a ten-day lead time means a stockout is coming.' },
      {
        check: {
          ask: 'Dog food has 4 days of supply. The supplier’s lead time is 10 days. What does that tell Priya?',
          replies: [
            'Nothing yet; wait and see',
            'She will run out before a new order can arrive unless she acts now',
            'She has too much dog food',
          ],
          right: 1,
          why: 'Four days of stock cannot cover a ten-day wait. She should order now, ask for a faster delivery, and fix its reorder point.',
        },
      },
      { say: 'The pattern is common. Slow C items were bought in big lots long ago and sit for months. The A items, which sell every hour, were set too lean.' },
      {
        say: 'One number sums up the whole store: inventory turns. How many times a year does the stock sell through?',
        board: {
          title: 'Inventory turns',
          lines: [
            'Turns = cost of goods sold ÷ average inventory',
            'Both at cost, for the same year',
            'Days on hand ≈ 365 ÷ turns',
            'More turns: less cash sitting on shelves',
          ],
        },
      },
      {
        solve: {
          title: 'The store’s turns',
          prompt: 'Last year the store’s cost of goods sold was $1,800,000. Its average inventory, at cost, was $450,000. How many inventory turns did it make?',
          answer: 4,
          unit: 'turns',
          hints: [
            'Turns = cost of goods sold ÷ average inventory.',
            '1,800,000 ÷ 450,000 = ?',
          ],
          solution: 'Turns = 1,800,000 ÷ 450,000 = 4 turns a year. That is about 365 ÷ 4 ≈ 91 days of stock on hand on average.',
          after: 'Four turns, with A items out of stock, means the money is in the wrong items. That is Priya’s headline.',
        },
      },
      { say: 'Good turns depend on the trade. A grocery may turn stock many times a year, a furniture store far fewer. Compare with your own past and your peers.' },
      { say: 'Then the fix: raise the reorder points of the A items, using lesson seven’s sums, and stop buying slow C items in big lots.' },
      { say: 'Honesty matters here. Stock that will never sell is excess and obsolete, E&O. Say so, and plan to clear it, even if a write-off looks bad.' },
      {
        code: {
          title: 'Priya’s memo',
          kind: 'write',
          prompt: 'Write Priya’s memo to her manager in 50 to 120 words. Answer the question first, give at least one number, recommend two actions, and ask for a decision.',
          starter: 'Hi, I looked at the inventory. There are some problems with some items. I will keep looking.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Names A items or best sellers', uses: '\\bA items?\\b|best sellers?', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Recommends something', uses: 'recommend|propose|suggest', flags: 'i' },
            { name: 'Asks for a decision', uses: '\\b(approve|decision|decide|ok to|agree)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the answer: our money is in slow items while our best sellers are set too lean.',
            'Then the facts: dog food has 4 days of supply against a 10-day lead time; the fish tank kits have 140 days. Then two actions, and ask her to approve.',
          ],
          solution: 'Hi Ruth, short answer: our cash is in slow items while our A items, the best sellers, are set too lean. Dog food has 4 days of supply against a 10-day lead time, but fish tank kits have 140 days. We turn our stock 4 times a year. I recommend two actions: raise the reorder points on our 30 A items this week, and clear about $20,000 of slow C stock with a sale. Can you approve both by Friday? The sheet is attached.',
          review: 'Look for the answer in the first sentence, real numbers, two clear actions, and a request with a date. No blame, no jargon without a reason.',
          after: 'That memo can be read in thirty seconds and acted on. That is the standard.',
        },
      },
      {
        check: {
          ask: 'Which item should Priya count and review most often?',
          replies: ['The bird swing', 'The dog food', 'The hamster wheel'],
          right: 1,
          why: 'Dog food is the biggest A item by dollars and is close to running out. A items get the most frequent counts and the closest watch.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a store be out of stock and overstocked at the same time?',
          look: ['A items', 'C items', 'slow', 'reorder point', 'cash'],
          model: 'The stock is in the wrong items. Slow C items were bought in large lots and sit for months, tying up cash and space, while fast A items have reorder points set too low and run out.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: sort by dollars, read days of supply, and tell the manager the answer first, with numbers and a request.' },
    ],
    recap: [
      'ABC sorts items by yearly dollar usage. A items, often about 20% of items, carry most of the value and get the most attention.',
      'Days of supply = stock on hand ÷ average daily use. Compare it with the lead time.',
      'Turns = cost of goods sold ÷ average inventory, both at cost. Days on hand ≈ 365 ÷ turns.',
      'A planner’s memo gives the answer first, the numbers, the actions, and a clear request.',
    ],
    words: [
      { term: 'ABC analysis', means: 'sorting items by yearly dollar usage into A, B and C groups' },
      { term: 'days of supply', means: 'how many days the stock on hand will last at the average rate of use' },
      { term: 'inventory turns', means: 'cost of goods sold divided by average inventory: how often stock sells through in a year' },
      { term: 'E&O', means: 'excess and obsolete inventory: stock that is more than needed or will not sell' },
      { term: 'write-off', means: 'removing stock’s value from the books because it cannot be sold' },
    ],
    homework: {
      deed: 'Build an ABC sheet for 15 things you buy and write a three-line memo',
      how: '1. In a spreadsheet, list 15 things your household buys again and again. 2. Estimate the units a year and the price, and add a column for yearly dollars. 3. Sort high to low and add a running percent. 4. Mark A, B and C. 5. Write a three-line memo to yourself or your family: the answer first, one number, one change. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'scm303-12',
    title: 'On the job: carriers, claims and the customer',
    minutes: 14,
    goals: [
      'Score carriers on a few honest measures',
      'File a freight damage claim the way the rules expect',
      'Tell a customer about a delay in a clear, honest email',
    ],
    steps: [
      {
        say: 'Last case of the unit. Sam coordinates shipping for a furniture maker in North Carolina. Today a sofa arrived torn, and a big order is running late.',
        board: {
          title: 'SCM 303 · Lesson 12: Carriers, claims, customers',
          lines: [
            'A carrier scorecard',
            'Freight claims: proof and deadlines',
            'Drivers’ hours and the ethics of pushing',
            'The email to the customer',
          ],
        },
      },
      { say: 'A shipper uses several carriers. To choose well, Sam scores them every quarter, the same way buyers score suppliers.' },
      {
        say: 'Keep the scorecard short. Four or five measures, the same for every carrier, from your own records.',
        board: {
          title: 'A carrier scorecard',
          lines: [
            'On-time pickup and on-time delivery',
            'Claims: loads with loss or damage ÷ loads',
            'Invoice accuracy: bills right the first time',
            'Tender acceptance: loads offered that it took',
          ],
        },
      },
      {
        solve: {
          title: 'Which carrier is more on time?',
          prompt: 'Carrier A delivered 480 of 500 loads on time last quarter. Carrier B delivered 441 of 450 on time. What is carrier B’s on-time rate, in percent?',
          answer: 98,
          unit: '%',
          accept: ['98%'],
          hints: [
            'On-time rate = loads on time ÷ loads delivered.',
            '441 ÷ 450 = 0.98. Carrier A’s is 480 ÷ 500.',
          ],
          solution: 'Carrier B: 441 ÷ 450 = 0.98 = 98%. Carrier A: 480 ÷ 500 = 96%. B has fewer loads but a better rate.',
          after: 'Compare rates, not counts. A had more on-time loads, but B was on time more often.',
        },
      },
      { say: 'Now the torn sofa. Lesson two taught you to note damage on the delivery receipt. The customer wrote the tear on it before signing. Good.' },
      {
        say: 'In the U.S., a federal law called the Carmack Amendment makes interstate truck carriers liable for loss and damage, within limits.',
        board: {
          title: 'A freight claim (U.S. trucking)',
          lines: [
            'Note damage on the delivery receipt; take photos',
            'Keep the item and its packaging for inspection',
            'File in writing, with the amount, within 9 months',
            'Attach the bill of lading, receipt, invoice, photos',
            'The carrier must acknowledge it within 30 days',
          ],
        },
      },
      { say: 'Hidden damage, found after the driver left, is harder to prove. Open cartons soon and report it within days. Many carriers ask within five days.' },
      {
        check: {
          ask: 'A customer finds a torn sofa two days after a clean delivery. What should Sam ask them to do first?',
          replies: [
            'Throw the box away and send the sofa back',
            'Keep the sofa and packaging, take photos, and report it now',
            'Wait a month to see if it gets worse',
          ],
          right: 1,
          why: 'Concealed damage needs fast reporting and evidence. The carrier may inspect, and the packaging shows how the damage happened.',
        },
      },
      { say: 'Claims take time, so Sam does not make the customer wait. He sends a new sofa now and recovers the cost from the carrier later.' },
      { say: 'Now the late order. The carrier says the driver is out of hours. That is not an excuse; it is the law.' },
      {
        say: 'Truck drivers’ hours are capped by federal rules, recorded on an electronic logging device. Tired drivers cause crashes.',
        board: {
          title: 'Drivers’ hours (U.S., property carriers)',
          lines: [
            'At most 11 hours driving after 10 hours off duty',
            'No driving past the 14th hour on duty',
            'Logged on an electronic logging device (ELD)',
            'Never ask a driver to bend these rules',
          ],
        },
      },
      {
        check: {
          ask: 'A sales manager asks Sam to get the driver to push through the night to make the delivery. What should Sam do?',
          replies: [
            'Ask the driver quietly to skip the log',
            'Refuse, and tell the customer the honest new time',
            'Offer the driver a bonus to keep driving',
          ],
          right: 1,
          why: 'Pressuring a driver past legal hours is unsafe and illegal for shipper and carrier alike. Plan the time honestly and tell the customer.',
        },
      },
      { say: 'Now the hardest part: telling the customer. A good delay email is short and does four things: owns it, gives facts, gives a new date, and offers help.' },
      { say: 'Tell it early. A customer who hears bad news at 9 a.m. can plan around it. One who hears it at 5 p.m. feels let down twice.' },
      {
        code: {
          title: 'Sam’s email to the customer',
          kind: 'write',
          prompt: 'Write Sam’s email to the store’s buyer in 50 to 120 words. Say sorry, give the reason in plain words, give the new delivery date, and offer something or a way to reach you.',
          starter: 'Hi. Your order is late because of the carrier. Not our fault. It will come.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Apologizes', uses: 'sorry|apologi', flags: 'i' },
            { name: 'Gives a new date or day', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|\\b\\d{1,2}(st|nd|rd|th)?\\b', flags: 'i' },
            { name: 'Offers help or contact', uses: 'call|reach|contact|let me know|phone|reply', flags: 'i' },
            { name: 'Does not blame', lacks: 'not our fault', flags: 'i' },
          ],
          hints: [
            'Open with the apology and the fact: your order of 40 sofas will arrive late.',
            'Then the reason (the driver reached his legal driving limit), the new day and time, what you are doing (a tracked delivery, a discount on freight) and how to reach you.',
          ],
          solution: 'Hi Maria, I am sorry: your order of 40 sofas will not arrive today as promised. The driver reached his legal limit on driving hours after a long delay at a closed highway, and he cannot drive again until morning. The new delivery is Thursday between 8 and 10 a.m. I will track the truck myself and text you when it leaves. We will also refund the freight on this order. Please call me at any time if this causes trouble on your floor.',
          review: 'Look for an honest apology, a plain reason with no blame, a firm new time, a concrete step taken, and an easy way to reach Sam.',
          after: 'That is the email a buyer forwards to her boss with the words: these people are good to work with.',
        },
      },
      {
        note: {
          prompt: 'Write the four or five measures you would use to score anyone who delivers things to you: a pizza shop, a courier, a school bus.',
          example: 'Pizza: on time, right order, hot, polite, easy to fix a mistake.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: score carriers on facts, file claims with proof and on time, respect the drivers’ hours, and tell the customer early.' },
    ],
    recap: [
      'Score carriers on a few measures from your own records: on-time pickup and delivery, claims, invoice accuracy.',
      'In the U.S., note damage on the receipt, keep the goods, and file a written claim within 9 months.',
      'Drivers may drive at most 11 hours after 10 off, within a 14-hour window. Never push them past it.',
      'A delay email apologizes, gives the plain reason, a new time, a step taken, and a way to reach you.',
    ],
    words: [
      { term: 'carrier scorecard', means: 'a regular rating of carriers on the same few measures' },
      { term: 'freight claim', means: 'a written demand to a carrier to pay for goods lost or damaged in transit' },
      { term: 'concealed damage', means: 'damage found only after the delivery was signed for, inside the packaging' },
      { term: 'Carmack Amendment', means: 'the U.S. law making interstate carriers liable for loss and damage, within limits' },
      { term: 'hours of service', means: 'the federal rules limiting how long truck drivers may drive and work' },
      { term: 'ELD', means: 'electronic logging device: records a truck driver’s driving hours' },
      { term: 'tender acceptance', means: 'the share of loads offered to a carrier that it agrees to take' },
    ],
    homework: {
      deed: 'Score three delivery services you use and write one honest delay message',
      how: '1. Pick three services that deliver to you: couriers, a grocery service, a food app. 2. Score each from 1 to 5 on four measures you choose, using your own recent orders. 3. Pick the weakest and write a short, polite message to its customer service about one real problem, or a model delay email for a club or job you have. Send it if it is real, or save it.',
      link: 'https://www.fmcsa.dot.gov/regulations/hours-of-service',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'scm303-13',
    title: 'Your project: plan a stock system for a real shelf',
    minutes: 14,
    goals: [
      'Choose a real storage space and 10 to 20 items to manage',
      'List the data each item needs and how you will collect it',
      'Plan the four sittings of the project and what each leaves behind',
    ],
    steps: [
      {
        say: 'For these last four lessons you build one thing and keep it: a working stock system for a real shelf, closet or pantry that you look after.',
        board: {
          title: 'SCM 303 · Lesson 13: Plan your stock system',
          lines: [
            'The project: a min/max stock system for a real space',
            'Pick the space and 10 to 20 items',
            'List the data and how to collect it',
            'Plan four sittings: plan, do, check, finish',
          ],
        },
      },
      { say: 'This is what an inventory planner does for a living, at a size you can manage. Everything from units one to three goes into it.' },
      {
        say: 'Here is what you will have at the end. Each lesson builds one part, and each homework is that part, done in real life.',
        board: {
          title: 'The finished project',
          lines: [
            '1. An item sheet: use, lead time, price, location',
            '2. A min and a max for each item, on a label',
            '3. A two-week log: stockouts, counts, fixes',
            '4. A one-page summary with before and after',
          ],
        },
      },
      {
        say: 'Choose a space you are allowed to change and can check every few days. Good choices are at home, or for a group that says yes.',
        board: {
          title: 'Good spaces to pick',
          lines: [
            'Your kitchen pantry or household supplies',
            'A club’s or team’s supply closet, with the leader’s OK',
            'A volunteer food pantry shelf, with the coordinator’s OK',
            'Office supplies at your job, with your manager’s OK',
          ],
        },
      },
      { say: 'Keep it safe. Leave out medicines, cleaning chemicals and anything heavy stored up high. Those need their own rules and the right people.' },
      { say: 'Pick 10 to 20 items you use up and buy again. Fewer is too easy to learn from. More will drown you in counting.' },
      { say: 'Mix fast and slow items. Rice and paper towels move every week; spices and batteries barely move. You will treat them differently.' },
      {
        say: 'For each item you need a few facts. Write them as columns in a spreadsheet or on a ruled page.',
        board: {
          title: 'The item sheet’s columns',
          lines: [
            'Item and unit (roll, can, box, pack)',
            'Use per week, from a real count',
            'Lead time: days until it can be restocked',
            'Price per unit, and where it is stored',
            'On hand today',
          ],
        },
      },
      { say: 'Use per week should come from counting, not memory. Count on day one, again a week later, and add anything bought in between.' },
      { say: 'Lead time at home is the days until you can restock: your next shopping trip, or a delivery’s usual wait. Write the real number.' },
      {
        check: {
          ask: 'What is the best way to find how much paper towel your home uses a week?',
          replies: [
            'Guess from memory',
            'Count the rolls today and in a week, adding any bought in between',
            'Use the number on the package',
          ],
          right: 1,
          why: 'A real count beats memory every time. Start count + bought − end count = used. That is the same sum a warehouse runs.',
        },
      },
      {
        lab: {
          title: 'Planning with Rosa',
          at: 0,
          intro: 'Come to the demonstration table. Rosa volunteers at a church food pantry. Her shelf runs out of some things and overflows with others.',
          steps: [
            {
              do: 'Read Rosa’s card',
              see: 'The pantry is open three days a week. Rosa’s shelf has about 40 kinds of item. Deliveries come every Tuesday. The coordinator has said yes to her project.',
            },
            {
              do: 'Choose the scope',
              ask: 'How many items should Rosa start with?',
              replies: ['All 40, to be complete', 'The 15 given out most, plus any that ran out lately', 'Only 3, to keep it easy'],
              right: 1,
              why: 'Fifteen busy items carry most of the work, like A items. She can add more once the system runs.',
            },
            {
              do: 'Find the lead time',
              ask: 'Deliveries come weekly, on Tuesdays, and an order must be in by Friday. What lead time should Rosa use?',
              replies: ['1 day', 'About 4 days, from Friday’s order to Tuesday', 'A month'],
              right: 1,
              why: 'Lead time runs from placing the order to the goods being on the shelf: Friday to Tuesday. Her minimum must cover those days and a cushion.',
            },
            {
              do: 'Set the schedule',
              see: 'Rosa writes four dates: plan this week, count and set labels next week, log for two weeks, then write it up. Each date has a thing to show.',
            },
          ],
          record: 'In your own words: what would make Rosa’s project fail, and how could she plan around it?',
          after: 'A plan that names its dates and its outputs gets done. One that says “sometime” does not.',
        },
      },
      {
        solve: {
          title: 'How many cans were used?',
          prompt: 'On Monday Rosa counts 60 cans of beans. On Wednesday a delivery adds 30. The next Monday she counts 24. How many cans were given out that week?',
          answer: 66,
          unit: 'cans',
          hints: [
            'Used = start count + received − end count.',
            '60 + 30 − 24 = ?',
          ],
          solution: 'Used = 60 + 30 − 24 = 66 cans in the week.',
          after: 'Forget the delivery and you would say 36. Every receipt must be counted in.',
        },
      },
      {
        check: {
          ask: 'Which space is a poor choice for this project?',
          replies: [
            'Your own pantry',
            'A club closet the leader said yes to',
            'A shop’s stockroom where you have no permission',
          ],
          right: 2,
          why: 'You must be allowed to count and change the space. Without permission it is not your project, and it may not be legal to touch.',
        },
      },
      {
        note: {
          prompt: 'Write your project card: the space, who said yes if it is not yours, the 10 to 20 items, and your four dates.',
          example: 'Space: our kitchen pantry. Items: 14. Dates: plan Sat, count next Sat, log two weeks, write up the 28th.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep every count and every photo. A project you can show is worth far more than one you can only describe.' },
      { say: 'So today in one line: choose a real space you may change, pick the items that matter, and plan four dated sittings.' },
    ],
    recap: [
      'The project is a working min/max stock system for a real space you are allowed to manage.',
      'Pick 10 to 20 items you use up. Leave out medicines, chemicals and heavy items stored high.',
      'For each item record unit, use per week from a real count, lead time, price, location and on hand.',
      'Used = start count + received − end count. Plan four dated sittings, each with something to show.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'min/max system', means: 'a simple stock rule: reorder when you hit the min, and fill back up to the max' },
      { term: 'item sheet', means: 'a list of the items managed, with the facts needed to plan each one' },
      { term: 'project card', means: 'a short page naming a project’s space, items, dates and outputs' },
    ],
    homework: {
      deed: 'Choose your space, list your items and take the first count',
      how: '1. Choose your space and, if it is not yours, get a clear yes from the person in charge. 2. Pick 10 to 20 items. 3. Make the item sheet with the columns from today. 4. Count every item and write it in, with the date. 5. Write your project card with four dates. Save the sheet and the card; next week you count again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'scm303-14',
    title: 'Your project: set the mins and maxes',
    minutes: 14,
    goals: [
      'Work out each item’s weekly use from two counts',
      'Set a min (reorder point) and a max (order-up-to level) for every item',
      'Label the shelf and place the fast movers where they are easiest to reach',
    ],
    steps: [
      {
        say: 'Welcome back. You counted last week and again this week. Today you turn those counts into a rule for every item, and put it on the shelf.',
        board: {
          title: 'SCM 303 · Lesson 14: Set the mins and maxes',
          lines: [
            'Weekly use from your two counts',
            'Min = use during lead time + a cushion',
            'Max = min + one order’s worth',
            'Labels on the shelf; fast movers in front',
          ],
        },
      },
      { say: 'First, use. For each item: last week’s count, plus anything bought, minus today’s count. Write it in the use per week column.' },
      { say: 'Keep the sheet simple: one row per item. A spreadsheet will do the sums for you once the formulas are in the first row.' },
      { say: 'One week is a short sample. If an item looks odd, a party or a guest, ask whether it was a normal week and adjust with care.' },
      {
        say: 'Now the min. It is your reorder point from lesson three, in a form you can use at home: enough to last until you restock, plus a cushion.',
        board: {
          title: 'Setting the min',
          lines: [
            'Min = weekly use × lead time in weeks + cushion',
            'Lead time: until your next shopping trip or delivery',
            'Cushion: about half a week of use for most items',
            'More cushion for items you cannot run out of',
          ],
        },
      },
      { say: 'At home you will not have a standard deviation yet. A cushion of half a week’s use is a fair start. Week two’s log will tell you if it is right.' },
      {
        solve: {
          title: 'The min for paper towels',
          prompt: 'Your home uses 3 rolls of paper towel a week. You shop once a week, so the lead time is 1 week. You want a cushion of 2 rolls. What is the min, the count at which you put it on the list?',
          answer: 5,
          unit: 'rolls',
          hints: [
            'Min = weekly use × lead time in weeks + cushion.',
            '3 × 1 + 2 = ?',
          ],
          solution: 'Min = 3 × 1 + 2 = 5 rolls. When the shelf drops to 5, paper towels go on the shopping list.',
          after: 'Five rolls covers the week until the trip, with two to spare. That is a reorder point.',
        },
      },
      {
        say: 'Then the max. It is how high you fill back up. Set it from the pack you buy and the space you have, not from a sale price.',
        board: {
          title: 'Setting the max',
          lines: [
            'Max = min + the amount you usually buy',
            'Round to the pack size: a 12-pack is 12',
            'Towels: min 5 + one 12-pack = max 17',
            'Check it fits the shelf; if not, buy smaller packs',
          ],
        },
      },
      {
        check: {
          ask: 'Coffee: you use 1 bag a week, shop every 2 weeks, and keep a cushion of 1 bag. What is the min?',
          replies: ['1 bag', '2 bags', '3 bags'],
          right: 2,
          why: 'Min = 1 × 2 + 1 = 3 bags. The lead time is two weeks here, because that is how long until you can restock.',
        },
      },
      {
        lab: {
          title: 'Labeling bins with Hadiza',
          at: 1,
          intro: 'Come over to the crates. Hadiza labels every bin with its min and max. Make three labels with her, the way you will at home.',
          steps: [
            {
              do: 'Read the label format',
              see: 'Each label shows the item, the unit, MIN and MAX in large numbers, and the date set. Hadiza says a label you cannot read from a step away does not get used.',
            },
            {
              do: 'Label the rice',
              ask: 'Rice: use 2 bags a week, lead time 1 week, cushion 1, buy 4 at a time. What do the min and max say?',
              replies: ['Min 3, max 7', 'Min 2, max 4', 'Min 4, max 8'],
              right: 0,
              why: 'Min = 2 × 1 + 1 = 3. Max = 3 + 4 = 7. Reorder at 3; fill back to 7.',
            },
            {
              do: 'Place the fast movers',
              ask: 'Rice is used daily; the cake mix twice a year. Which gets the front shelf at waist height?',
              replies: ['The cake mix', 'The rice', 'Whichever came first'],
              right: 1,
              why: 'Slotting from lesson two: the item reached for most goes in the easiest spot. Rare items go high, low or at the back.',
            },
            {
              do: 'Add the shopping list',
              see: 'Hadiza tapes a sheet beside the shelf: when an item hits its min, write it down. The list is the order. No one has to remember.',
            },
          ],
          record: 'In your own words: why does a min on the label work better than remembering to buy things?',
          after: 'The label makes the rule visible. Anyone in the house can see that rice at 3 means rice on the list.',
        },
      },
      { say: 'Mistakes to catch now: a min below one week’s use, a max that will not fit the space, and units that mix single cans with 6-packs.' },
      {
        say: 'Before you leave the shelf, run this short check. It catches the mistakes people really make on day one.',
        board: {
          title: 'Check your labels',
          lines: [
            'Min at least one lead time of use',
            'Max fits the space you really have',
            'One unit per item: cans or 6-packs, not both',
            'Fast movers at the front, at waist height',
          ],
        },
      },
      { say: 'Finally, take a photo of the shelf before you rearrange it, and one after. Those photos go in your finished project.' },
      { say: 'Then start the log: one line each time something hits its min, runs out, or overflows. Date, item and what happened.' },
      {
        check: {
          ask: 'An item’s min is 2, but you use 4 a week and shop weekly. What is wrong?',
          replies: [
            'Nothing',
            'The min is below a week’s use, so it will run out before you shop',
            'The max is too high',
          ],
          right: 1,
          why: 'With a weekly trip the min must cover at least a week’s use: 4, plus a cushion. A min of 2 guarantees a stockout.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the min and the max for, and how is each one set?',
          look: ['reorder', 'lead time', 'cushion', 'pack', 'space'],
          model: 'The min says when to reorder: enough to last until the restock arrives, plus a cushion. The max says how far to fill up: the min plus what you usually buy, limited by pack size and the space you have.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: use your counts, set a min and a max for each item, label the shelf, and start the log.' },
    ],
    recap: [
      'Weekly use = last count + bought − this count. A real count beats memory.',
      'Min = weekly use × lead time in weeks + a cushion. It is your reorder point.',
      'Max = min + the amount you usually buy, rounded to the pack and fitted to the space.',
      'Label every item with its min and max, put fast movers in front, and keep a dated log.',
    ],
    words: [
      { term: 'min', means: 'the stock level at which you reorder: the reorder point' },
      { term: 'max', means: 'the level you fill back up to when you restock' },
      { term: 'cushion', means: 'extra stock kept in case use runs high or the restock is late: a simple safety stock' },
      { term: 'shelf label', means: 'a tag on the shelf showing an item’s min and max' },
      { term: 'stockout', means: 'running out of an item when it is wanted' },
    ],
    homework: {
      deed: 'Set a min and max for every item, label the shelf and start the log',
      how: '1. Take your second count and work out the weekly use for each item. 2. Set the min and max on your item sheet. 3. Take a before photo, then move the fast movers to the easiest spots. 4. Make a readable label for each item and a shopping list sheet beside the shelf. 5. Take an after photo and start a dated log. Save the sheet and both photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'scm303-15',
    title: 'Your project: check the log and improve',
    minutes: 14,
    goals: [
      'Measure your system from its log: stockouts, fill rate and overflow',
      'Find the cause of each miss and change the min or max that caused it',
      'Rotate stock first in, first out so nothing goes stale',
    ],
    steps: [
      {
        say: 'Welcome back. Your shelf has run on its labels for two weeks, and you kept a log. Today we read it like a planner and make the system better.',
        board: {
          title: 'SCM 303 · Lesson 15: Check and improve',
          lines: [
            'Read the log: stockouts, overflow, near misses',
            'Fill rate: times it was there ÷ times wanted',
            'Find the cause; change the min or max',
            'First in, first out: nothing goes stale',
          ],
        },
      },
      { say: 'A system nobody checks drifts. Use changes with the season, packs change size, and your first guesses were only guesses. Checking is part of the job.' },
      {
        say: 'Start with three numbers from the log. They tell you whether the system is doing its job.',
        board: {
          title: 'Three numbers from your log',
          lines: [
            'Stockouts: how many times something ran out',
            'Fill rate: times on hand when wanted ÷ times wanted',
            'Overflow: items over the max or not fitting the shelf',
            'Compare with your before count and photos',
          ],
        },
      },
      {
        solve: {
          title: 'Your shelf’s fill rate',
          prompt: 'Over two weeks, people in your home went to the shelf for a tracked item 40 times. Three times it was not there. What was the fill rate, in percent?',
          answer: 92.5,
          unit: '%',
          accept: ['92.5%'],
          hints: [
            'Times it was there = 40 − 3.',
            '37 ÷ 40 = ?',
          ],
          solution: 'Times on hand when wanted = 40 − 3 = 37. Fill rate = 37 ÷ 40 = 0.925 = 92.5%.',
          after: 'Three misses in two weeks. Now find out which items they were, and why.',
        },
      },
      { say: 'Next, each miss gets a cause. Use the five whys from lesson six. The cause is usually one of a few things, and each has its own fix.' },
      {
        say: 'Here are the usual causes of a stockout, with the change each one calls for.',
        board: {
          title: 'Why did it run out?',
          lines: [
            'Use was higher than counted → raise the min',
            'The trip came late → add cushion, or a longer lead time',
            'Hit the min but no one wrote it down → move the list',
            'Bought less than the max → buy to the max',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Rosa’s two-week log',
          at: 0,
          intro: 'Come to the demonstration table. Rosa brought her pantry log. Read it with me and decide what to change.',
          steps: [
            {
              do: 'Read the beans line',
              ask: 'Beans: min 50, max 110. The log shows the shelf hit 0 on the second Monday, a day before delivery. What should change?',
              replies: ['Lower the max', 'Raise the min: use was higher than planned', 'Stop stocking beans'],
              right: 1,
              why: 'The min did not cover the days until delivery. Rosa checks her counts: use rose to 80 a week. She raises the min to cover it.',
            },
            {
              do: 'Read the pasta line',
              see: 'Pasta: max 60, but 95 boxes arrived in a donation and spilled onto the floor. Rosa notes it: donations come in big lots she cannot control.',
            },
            {
              do: 'Decide on the pasta',
              ask: 'What is a sensible fix for the pasta overflow?',
              replies: ['Refuse donations', 'Keep a small overflow spot and use it first', 'Throw out the extra'],
              right: 1,
              why: 'Donations are good news. A marked overflow spot, used first, keeps the main shelf tidy and nothing wasted.',
            },
            {
              do: 'Check the dates',
              see: 'Rosa finds three cans of soup past their best-by date at the back. Newer cans were put in front of them. She moves the oldest to the front and makes a rule: new stock goes behind.',
            },
          ],
          record: 'In your own words: what one change would most improve Rosa’s shelf, and why?',
          after: 'Every change Rosa made came from her log, not a hunch. That is how planners improve a system.',
        },
      },
      { say: 'Rosa also wrote down her changes: beans min up to 70, max up to 150, and an overflow spot for donations. Next week’s log will test them.' },
      { say: 'The soup shows a classic rule: first in, first out, or FIFO. New stock goes behind the old, so the oldest is used first.' },
      {
        check: {
          ask: 'You buy fresh milk. Where should you put it in the fridge?',
          replies: ['In front of the older milk', 'Behind the older milk', 'Anywhere'],
          right: 1,
          why: 'First in, first out. The older carton goes in front so it is used before its date. Stores rotate stock this way every day.',
        },
      },
      { say: 'Food has dates, and some items do not keep. A max that looks fine for rice may be far too high for bread or fresh fruit.' },
      { say: 'Change one thing at a time where you can, and write it in the log with the date. Then the next week tells you whether the change worked.' },
      {
        say: 'Look for improvements beyond the numbers too. A planner asks: could this be simpler, faster or cheaper?',
        board: {
          title: 'Other improvements to try',
          lines: [
            'Move an item that people struggle to reach',
            'Drop an item no one uses; free the space',
            'Buy a bigger pack only if it fits and keeps',
            'Put the list where people really pass by',
          ],
        },
      },
      { say: 'Do not chase zero stockouts on everything. As in lesson seven, the last few points of service cost the most. Save the extra cushion for what matters.' },
      {
        check: {
          ask: 'One item never ran out but sat at its max all two weeks, with no use. What does the log suggest?',
          replies: [
            'Raise its max',
            'Lower its max, or drop it from the shelf',
            'Count it every day',
          ],
          right: 1,
          why: 'Stock that never moves is excess: it uses space and may go stale. Lower the max, or take the item off the tracked list.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should every change to the system come from the log?',
          look: ['evidence', 'cause', 'min', 'max', 'test'],
          model: 'The log shows what really happened, so the change fixes a real cause instead of a hunch. Writing the change down with a date lets the next week show whether it worked.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: measure from the log, fix each miss at its cause, rotate stock, and write down every change.' },
    ],
    recap: [
      'Read three numbers from the log: stockouts, fill rate and overflow. Fill rate = times on hand ÷ times wanted.',
      'Trace each stockout to its cause and change the min, the max, the cushion or the list to match.',
      'First in, first out: new stock goes behind old, so nothing goes past its date.',
      'Change one thing at a time, date it in the log, and check it the next week.',
    ],
    words: [
      { term: 'FIFO', means: 'first in, first out: using the oldest stock first' },
      { term: 'fill rate', means: 'the share of times an item was on hand when it was wanted' },
      { term: 'overflow', means: 'stock above the max or beyond the space set for it' },
      { term: 'best-by date', means: 'the date a maker says food is at its best quality' },
      { term: 'continuous improvement', means: 'making small, tested changes again and again, based on evidence' },
    ],
    homework: {
      deed: 'Score two weeks of your log, fix three items and record the changes',
      how: '1. Total your log: stockouts, times wanted if you tracked them, and overflow. 2. Work out the fill rate. 3. Pick the three worst items, ask why each went wrong, and change its min, max or cushion. 4. Rotate the shelf so the oldest stock is in front. 5. Write each change with the date in the log, and save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'scm303-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page project summary with before and after numbers',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next in logistics and inventory',
    ],
    steps: [
      {
        say: 'Last lesson. Your system works and you have the log to prove it. Today you finish it, show it, and learn to talk about it at work.',
        board: {
          title: 'SCM 303 · Lesson 16: Finish and show',
          lines: [
            'A one-page summary: problem, build, results',
            'Before and after numbers and photos',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'People hiring in logistics want proof you can handle real stock, real numbers and real people. Your project is that proof, in miniature.' },
      {
        say: 'The summary is one page. A busy reader should get the point from the first two lines.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The problem, in one sentence',
            'What you built: items, mins, maxes, labels, log',
            'Results: before and after, in numbers',
            'What you changed after checking, and why',
            'What you would do next',
          ],
        },
      },
      { say: 'Results need numbers. Stockouts before and after, the fill rate, money or space saved, food not wasted. Use the counts you really took.' },
      {
        solve: {
          title: 'How much did stockouts fall?',
          prompt: 'In the two weeks before your system, your home ran out of tracked items 8 times. In the last two weeks it ran out 2 times. By what percent did stockouts fall?',
          answer: 75,
          unit: '%',
          accept: ['75%'],
          hints: [
            'Percent change = (before − after) ÷ before.',
            '(8 − 2) ÷ 8 = 6 ÷ 8 = ?',
          ],
          solution: 'Fall = (8 − 2) ÷ 8 = 6 ÷ 8 = 0.75, so stockouts fell 75%.',
          after: 'Say the raw numbers too: from 8 to 2. A percent with no base can hide how small a sample was.',
        },
      },
      { say: 'Be honest about the size. Two weeks and fifteen items is a small test. Say so. A careful claim earns more trust than a big one.' },
      {
        say: 'A résumé line starts with a strong verb, says what you built, and ends with a result in numbers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you built + the result in numbers',
            '“Designed a min/max stock system for a 15-item',
            'food pantry shelf; cut stockouts from 8 to 2',
            'in two weeks and set up FIFO rotation.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Responsible for inventory',
            'Set up a min/max system for 15 pantry items, cutting stockouts from 8 to 2 in two weeks',
            'Hard-working team player who loves logistics',
          ],
          right: 1,
          why: 'It says what you did, at what size, with a result someone can check. The others are claims with no evidence.',
        },
      },
      {
        say: 'In an interview, tell it as a STAR story: the situation, the task, the actions you took, and the result.',
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: the shelf kept running out of some items',
            'Task: build a simple rule to stop it',
            'Action: counted, set mins and maxes, logged, fixed',
            'Result: stockouts 8 → 2; nothing expired',
          ],
        },
      },
      { say: 'Keep it near two minutes. Bring a photo of the labeled shelf and a printout of the sheet. A thing you can hand over is remembered.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write the top of your one-page summary in 50 to 120 words: the problem, what you built, a result with numbers, and one thing you would do next.',
          starter: 'I did a project about inventory. It went well.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Says what you built or set up', uses: '\\b(built|set up|designed|created|made)\\b', flags: 'i' },
            { name: 'Names the min or max', uses: '\\bmin|\\bmax|reorder', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what is next', uses: '\\bnext\\b', flags: 'i' },
          ],
          hints: [
            'Open with the problem in one sentence: what kept going wrong on the shelf.',
            'Then what you built (items, mins and maxes, labels, a log), the before and after numbers, and one next step, such as adding the freezer.',
          ],
          solution: 'Our kitchen pantry kept running out of staples while other items went stale at the back. I built a min/max system for 15 items: I counted use for a week, set a min and a max for each, labeled the shelf and kept a dated log. After one round of fixes, stockouts fell from 8 in two weeks to 2, the fill rate reached 95%, and nothing expired. Next, I will add the freezer and track spending.',
          review: 'Look for the problem first, a clear account of what was built, real numbers before and after, an honest scale, and a concrete next step.',
          after: 'That paragraph, a photo and the sheet are a portfolio piece. Keep them together.',
        },
      },
      { say: 'What next? Learn spreadsheets well: lookups, pivot tables and charts. Every logistics job uses them every day.' },
      {
        say: 'Then look at the field’s own paths. These are real, widely known options in the U.S.',
        board: {
          title: 'What to learn next',
          lines: [
            'SCM 304: forecasting, network design, the bullwhip',
            'ASCM certificates: CPIM (inventory), CLTD (logistics)',
            'Entry jobs: inventory clerk, logistics coordinator',
            'A warehouse or shipping job teaches what books cannot',
          ],
        },
      },
      { say: 'Before paying for any certificate, check its current price and rules, and whether employers you want actually ask for it.' },
      {
        check: {
          ask: 'In an interview you are asked about a weakness in your project. What is the best answer?',
          replies: [
            'Say it had none',
            'Name the small test size and how you would test it longer',
            'Change the subject to another project',
          ],
          right: 1,
          why: 'Naming a real limit and how you would fix it shows judgment. Interviewers trust people who know the edges of their own work.',
        },
      },
      {
        note: {
          prompt: 'Write your STAR story for this project in four lines, one for each letter, with real numbers.',
          example: 'S: pantry ran out weekly. T: stop it. A: counts, mins, labels, log. R: stockouts 8 → 2.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: show the work with real numbers, tell it plainly, and keep learning. Thank you for a fine term in the Warehouse.' },
    ],
    recap: [
      'A one-page summary gives the problem, what you built, before and after numbers, and what is next.',
      'A résumé line is a verb, what you built and a result in numbers. Tell it in an interview as a STAR story.',
      'Be honest about scale: a small, careful claim earns more trust than a big one.',
      'Next: spreadsheet skills, SCM 304, a hands-on job, and possibly an ASCM certificate such as CPIM or CLTD.',
    ],
    words: [
      { term: 'portfolio piece', means: 'a finished piece of work you can show an employer, with evidence' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'CPIM', means: 'Certified in Planning and Inventory Management, a certificate from ASCM' },
      { term: 'CLTD', means: 'Certified in Logistics, Transportation and Distribution, a certificate from ASCM' },
      { term: 'pivot table', means: 'a spreadsheet tool that sums and groups rows to answer a question fast' },
    ],
    homework: {
      deed: 'Finish your one-page project summary and write your résumé line',
      how: '1. Write the one-page summary: problem, build, before and after numbers, changes, next step. 2. Add the before and after photos and the final item sheet. 3. Write one résumé line and your four-line STAR story. 4. Show it to one person, a family member, a friend or a teacher, and ask one question about it. Save everything in one folder.',
      link: 'https://www.ascm.org/learning-development/certifications-credentials/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A truckload costs $1,500 flat. LTL costs $110 a pallet. You have 16 pallets. What is the better choice?',
    replies: [
      'LTL, because it is priced per pallet',
      'Truckload, by $260',
      'LTL, by $260',
      'They cost the same',
    ],
    right: 1,
    why: 'LTL for 16 pallets is 16 × 110 = $1,760. The truckload is $1,500, which is $260 less. The break-even is 1,500 ÷ 110 = 13.6 pallets.',
  },
  {
    ask: 'A hospital needs 2 kg of a high-value medical part by tomorrow morning, 1,500 miles away. Which mode fits?',
    replies: ['Ocean freight', 'Rail', 'Pipeline', 'Air freight'],
    right: 3,
    why: 'It is light, valuable and urgent. Air’s high price per kilo matters little for 2 kg, and no other mode can make the deadline.',
  },
  {
    ask: 'Item X is picked 500 times a day and item Y 5 times. You can place one close to the dock and the other far. What saves the most walking?',
    replies: [
      'X close, Y far',
      'Y close, X far',
      'Put them side by side far away',
      'Place them by alphabet',
    ],
    right: 0,
    why: 'Walking distance is weighted by the number of picks. X is picked 100 times as often, so it earns the close spot.',
  },
  {
    ask: 'A truck arrives with 20 cartons on the manifest but only 19 on the dock. What should the receiver do?',
    replies: [
      'Sign clean and file a claim later',
      'Refuse the entire delivery',
      'Note the shortage on the delivery receipt and then sign',
      'Wait until the next day to count again',
    ],
    right: 2,
    why: 'The delivery receipt is the evidence. Noting the shortage before the driver leaves protects the claim. Signing clean weakens it.',
  },
  {
    ask: 'Yearly demand is 20,000 units. An order costs $40 and holding costs $2 per unit a year. What is the EOQ, about?',
    replies: ['400 units', '632 units', '1,265 units', '894 units'],
    right: 3,
    why: 'EOQ = √(2 × 20,000 × 40 ÷ 2) = √800,000 ≈ 894 units.',
  },
  {
    ask: 'At the economic order quantity, how do the yearly ordering cost and the yearly holding cost compare?',
    replies: [
      'Ordering cost is double the holding cost',
      'They are equal',
      'Holding cost is zero',
      'Ordering cost is zero',
    ],
    right: 1,
    why: 'The total is lowest where the two curves cross, so at the EOQ the two yearly costs are equal. It makes a good check on your arithmetic.',
  },
  {
    ask: 'Daily demand has a standard deviation of 10 units. Lead time is 25 days. You want a 95% service level (z = 1.65). What is the safety stock?',
    replies: ['16.5 units', '41.3 units', '82.5 units', '165 units'],
    right: 2,
    why: 'Safety stock = 1.65 × 10 × √25 = 1.65 × 10 × 5 = 82.5 units.',
  },
  {
    ask: 'Demand averages 50 a day, the lead time is 6 days and the safety stock is 40 units. What is the reorder point?',
    replies: ['300 units', '340 units', '90 units', '240 units'],
    right: 1,
    why: 'Demand during lead time = 50 × 6 = 300. Add the safety stock of 40: 340 units.',
  },
  {
    ask: 'A returned toaster was unopened and sealed, and is returned within a week. What is the best disposition?',
    replies: [
      'Restock it for sale as new',
      'Liquidate it at a deep discount',
      'Recycle it for parts',
      'Send it back to the supplier for credit',
    ],
    right: 0,
    why: 'An unopened return is as good as new, so restocking it keeps its full value. The other options throw away value or are for items that are damaged or defective.',
  },
  {
    ask: 'A delivery van costs $420 a day. It makes 70 stops on a dense route and 40 on a spread-out route. What is the cost per stop on the spread-out route?',
    replies: ['$6.00', '$8.40', '$10.50', '$12.00'],
    right: 2,
    why: '$420 ÷ 40 = $10.50 a stop. On the dense route it is $420 ÷ 70 = $6.00. Density is the lever for last-mile cost.',
  },
  {
    ask: 'A parcel measures 18 × 18 × 12 inches and weighs 10 lb on the scale. The carrier divides by 139 and rounds up. What weight is billed?',
    replies: ['10 lb', '18 lb', '28 lb', '38 lb'],
    right: 2,
    why: '18 × 18 × 12 = 3,888. 3,888 ÷ 139 = 27.97, rounded up to 28 lb. That beats the 10 lb scale weight, so 28 lb is billed.',
  },
  {
    ask: 'In a blind count the system says 48 tea towels, and you count 4 packs. What should you check first?',
    replies: [
      'How many towels are in one pack',
      'Whether to adjust the system down to 4',
      'Whether someone stole 44 towels',
      'Whether to skip the bin this month',
    ],
    right: 0,
    why: 'It is probably a unit-of-measure mix-up. If a pack holds 12, 4 packs is 48 and the bin is right. Check the unit before calling a miss.',
  },
  {
    ask: 'Daily demand has a standard deviation of 10 units. The lead time is 4 weeks. For 95% service (z = 1.65), what is the safety stock?',
    replies: ['33 units', '16.5 units', '46.7 units', '87.3 units'],
    right: 3,
    why: 'The spread is daily, so the lead time must be 28 days. 1.65 × 10 × √28 ≈ 87.3. Using 4 weeks gives 33, a mixed-units error.',
  },
  {
    ask: 'A delivery route costs $480 a day. The driver tries 100 stops, and 20 fail. What is the cost per package actually delivered?',
    replies: ['$4.80', '$6.00', '$5.33', '$24.00'],
    right: 1,
    why: '100 − 20 = 80 delivered. $480 ÷ 80 = $6.00. Dividing by stops tried, $4.80, hides the cost of the failures.',
  },
  {
    ask: 'A U.S. firm buys goods FOB Shanghai. Who pays the ocean freight to the U.S.?',
    replies: [
      'The buyer',
      'The seller in Shanghai',
      'The customs broker',
      'U.S. Customs and Border Protection',
    ],
    right: 0,
    why: 'Under FOB the seller loads the goods on the ship at the named port. From there the freight, insurance and risk belong to the buyer.',
  },
  {
    ask: '2,000 units cost $40,000 FOB. Freight and insurance are $4,000, duty is 5% of the goods’ value, and fees plus drayage are $2,000. What is the landed cost per unit?',
    replies: ['$20.00', '$22.00', '$24.00', '$25.00'],
    right: 2,
    why: 'Duty = 5% × 40,000 = $2,000. Total = 40,000 + 4,000 + 2,000 + 2,000 = $48,000. Per unit = 48,000 ÷ 2,000 = $24.00.',
  },
  {
    ask: 'A 17-year-old warehouse worker in the U.S. offers to drive a forklift for a sick coworker. What is the right answer?',
    replies: [
      'Yes, if someone watches him',
      'Yes, if he has driven one before',
      'Yes, for short trips only',
      'No: federal law bars under-18 workers from driving forklifts outside farm work',
    ],
    right: 3,
    why: 'Federal child labor rules bar workers under 18 from driving forklifts in non-farm jobs, and OSHA requires every driver to be trained and evaluated.',
  },
  {
    ask: 'A store’s cost of goods sold was $900,000 last year, and its average inventory at cost was $150,000. How many inventory turns did it make?',
    replies: ['3 turns', '6 turns', '9 turns', '15 turns'],
    right: 1,
    why: 'Turns = 900,000 ÷ 150,000 = 6. That is about 365 ÷ 6 ≈ 61 days of stock on hand on average.',
  },
  {
    ask: 'Under U.S. hours-of-service rules, after 10 hours off duty, how many hours may a property-carrying truck driver drive at most?',
    replies: ['11 hours', '8 hours', '14 hours', '16 hours'],
    right: 0,
    why: 'Up to 11 hours of driving, and none after the 14th hour on duty. Shippers must never press a driver to go past these limits.',
  },
  {
    ask: 'You use 6 cans a week, shop every 2 weeks, and keep a cushion of 3 cans. What should the min, your reorder point, be?',
    replies: ['9 cans', '12 cans', '18 cans', '15 cans'],
    right: 3,
    why: 'Min = weekly use × lead time in weeks + cushion = 6 × 2 + 3 = 15 cans. At 15, the cans go on the shopping list.',
  },
];
