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
          why: 'Dearer orders mean you should place fewer, larger ones. S is under a square root, so doubling it multiplies EOQ by √2, about 1.41.',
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
];
