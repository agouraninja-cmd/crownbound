// SCM 301 — Supply Chain Fundamentals. Professor Ezekiel Mwangangi, the
// Warehouse (the Guild Hall, Goldmark). A supply chain end to end (a cup of
// coffee from farm to café; upstream and downstream; plan, source, make,
// deliver, return), suppliers, buyers and the three flows (goods, money,
// information; tiers; payment terms; push and pull), the metrics of cost, speed
// and service (inventory turns, lead time, on-time, fill rate, the perfect
// order), and risk and resilience (single points of failure, expected loss,
// buffers, backups). Recurring numbers:
//   Coffee lead time: 10 + 5 + 28 + 4 + 7 + 3 = 57 days.
//   The dock's week: 200 orders, 184 on time (92%), 192 complete (96%), both ≈ 88%;
//   freight $5,200 on $104,000 of sales (5%); overnight: $9,100.
//   Control boards: 12,000 on the racks, 400 a day = 30 days; supplier out 45 days.
// Procurement is SCM 302's; transportation, warehousing and inventory models
// (order size, safety stock) SCM 303's; forecasting, network design and the
// bullwhip effect SCM 304's. Its stations: 0 the demonstration table, 1 the
// crates and pallets (Hadiza), 2 the manifest desk (Marcus). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'scm301-1',
    title: 'What a supply chain is, end to end',
    minutes: 12,
    goals: [
      'Map a product’s chain from raw material to the customer',
      'Use upstream and downstream to say where a firm sits in a chain',
      'Name the five processes every chain runs and add up its lead time',
    ],
    steps: [
      {
        say: 'Welcome to the Warehouse. I’m Professor Mwangangi. I ran logistics for an importer. Nobody notices a supply chain until it breaks.',
        board: {
          title: 'SCM 301 · Lesson 1: The chain, end to end',
          lines: [
            'Raw material → supplier → maker → mover → store → you',
            'Upstream and downstream',
            'Five processes run through every chain',
          ],
        },
      },
      { say: 'Think about your morning coffee. Grown in a highland, dried, bagged, shipped, roasted, packed, trucked, brewed. Eight hands before it reached you.' },
      {
        say: 'That whole path is a supply chain. It is a network of separate firms, not one company, and someone has to make them work as one.',
        board: {
          title: 'Supply chain',
          lines: [
            'The firms and steps from raw material to the customer’s hands',
            'A network of separate organizations, not a single firm',
            'SCM (supply chain management): planning it so it works as one',
          ],
        },
      },
      {
        say: 'Here is the coffee chain in a line. Notice where the beans change form and where they just change place.',
        board: {
          title: 'A cup of coffee, farm to café',
          lines: [
            'Farm → mill → exporter → ship → importer → roaster → café',
            'Form changes: at the mill (dried, hulled) and the roaster',
            'Place changes: truck, port, ship, truck',
            'Each stop is usually a different company',
          ],
        },
      },
      {
        say: 'To talk about a chain we need two words. Pick the firm you are studying. Toward its raw materials is upstream, and toward its customers is downstream.',
        board: {
          title: 'Upstream and downstream',
          lines: [
            'Upstream: toward the raw materials (suppliers)',
            'Downstream: toward the customer (distributors, stores)',
            'The firm you study is the focal firm',
            'For the roaster: farm and mill upstream, café downstream',
          ],
        },
      },
      {
        check: {
          ask: 'A shoe brand buys leather from a tannery and sells through a retail chain. Looking at the brand, which firm is downstream?',
          replies: ['The tannery', 'The retail chain', 'The cattle farm', 'None of them'],
          right: 1,
          why: 'Downstream is toward the customer, so the retailer is downstream. The tannery and farm are upstream, toward the raw material.',
        },
      },
      { say: 'Real chains are rarely a straight line. They are webs. A car has thousands of parts that come from many suppliers, and each of them has suppliers too.' },
      {
        say: 'Whatever the product, a chain runs five processes. The classic SCOR model, from the Association for Supply Chain Management, names them.',
        board: {
          title: 'Five processes (SCOR)',
          lines: [
            'Plan: decide what to make and move, and when',
            'Source: buy the materials and parts',
            'Make: turn them into the product',
            'Deliver: store it and move it to the customer',
            'Return: take back what comes back',
          ],
        },
      },
      {
        check: {
          ask: 'A store takes back a defective blender and ships it to the maker. Which of the five processes is that?',
          replies: ['Source', 'Make', 'Return', 'Plan'],
          right: 2,
          why: 'Taking back goods and sending them upstream is Return. Chains run backward too, for defects, repairs and recycling.',
        },
      },
      { say: 'What is a chain for? The right product, in the right place, at the right time, at the right cost. Miss any one and a customer notices.' },
      { say: 'Managing it means three jobs at once: design the chain, run it day to day, and fix it when it breaks. Today is the design view.' },
      { say: 'Time is part of every chain. Add up how long each step takes and you have the end-to-end lead time, the wait from the first step to the customer.' },
      {
        solve: {
          title: 'Add up the coffee’s journey',
          prompt: 'In this example chain: farm to mill 10 days, mill to port 5, ocean voyage 28, customs 4, roasting and packing 7, delivery to the café 3. What is the total end-to-end time in days?',
          answer: 57,
          unit: 'days',
          hints: [
            'Add every stage: 10 + 5 + 28 + 4 + 7 + 3.',
            '10 + 5 = 15, + 28 = 43, + 4 = 47, + 7 = 54, + 3 = ?',
          ],
          solution: '10 + 5 + 28 + 4 + 7 + 3 = 57 days. The ocean is the longest single step, but the other five steps together take 29 days.',
          after: 'Almost two months. The coffee in your cup was picked well before you put the date in your calendar.',
        },
      },
      { say: 'Hadiza is on the dock. She has a pallet of green coffee, and she will walk you through it, back to the farm and forward to the cup.' },
      {
        lab: {
          title: 'Follow one pallet of coffee',
          at: 1,
          intro: 'Come to the crates and pallets. Hadiza has green coffee on the dock. We will trace it back to the farm and forward to a café.',
          steps: [
            {
              do: 'Read the label on the sacks',
              see: 'Burlap sacks of green, unroasted beans, stamped with a country, a mill and a lot number. The lot number lets a buyer trace the beans back to the mill that dried them.',
            },
            {
              do: 'Trace the pallet back',
              ask: 'The mill buys coffee cherries from farmers. Looking at the mill, the farmers are…',
              replies: ['Downstream of the mill', 'Upstream of the mill', 'The mill’s customers'],
              right: 1,
              why: 'Farmers supply the mill, and supply comes from upstream, toward the raw material.',
            },
            {
              do: 'Follow it forward',
              see: 'The sacks go by truck to a port, then in a shipping container. An importer clears customs and a roaster buys the lot. A distributor trucks bagged coffee to cafés.',
            },
            {
              do: 'Find where the beans change form',
              ask: 'Which two stops change the beans themselves, not just where they are?',
              replies: ['The ship and the warehouse', 'The port and the truck', 'The mill and the roaster'],
              right: 2,
              why: 'The mill dries and hulls the beans, and the roaster turns green beans into brown. The others only move or hold them.',
            },
            {
              do: 'Count the organizations',
              ask: 'In this simplified chain, about how many separate organizations touch the beans, farm to café?',
              replies: ['One or two', 'Six to ten', 'More than a hundred'],
              right: 1,
              why: 'Farmer, mill, exporter, shipping line, importer, roaster, distributor and café make eight. Real chains have more once you count trucking, customs and packaging.',
            },
          ],
          record: 'In your own words: pick something you bought this week and list at least five stops from raw material to you.',
          after: 'A map like this is where every supply chain job begins.',
        },
      },
      {
        note: {
          prompt: 'Write the chain for your breakfast today: name the stops from raw material to your plate, and mark which stops change the food’s form.',
          example: 'Cereal: farm → mill → factory → …',
        },
      },
      { pause: PAUSE },
      { say: 'A chain is a network of firms that must work as one. Next time we look at who sits where, and what flows between them.' },
    ],
    recap: [
      'A supply chain is a network of separate firms that turn raw material into a product in a customer’s hands.',
      'Upstream is toward raw materials and suppliers. Downstream is toward customers.',
      'Every chain runs five processes: plan, source, make, deliver and return.',
      'End-to-end lead time is the sum of every stage’s time.',
    ],
    words: [
      { term: 'supply chain', means: 'the network of firms and steps that turn raw material into a product in a customer’s hands' },
      { term: 'upstream', means: 'toward the raw materials and suppliers' },
      { term: 'downstream', means: 'toward the customer' },
      { term: 'focal firm', means: 'the company you are studying in a chain' },
      { term: 'lead time', means: 'the time from the start of a process or order until the goods arrive' },
      { term: 'SCOR', means: 'a model that describes a chain as plan, source, make, deliver and return' },
    ],
    homework: {
      deed: 'Map the supply chain of one thing you own',
      how: 'Pick something you own and find where it was made from the label or the company’s website. Some companies publish supplier lists. Draw the chain on paper from raw material to you, with at least six stops, and mark upstream and downstream from the seller’s point of view.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'scm301-2',
    title: 'Suppliers, buyers and the flow of goods',
    minutes: 13,
    goals: [
      'Name the tiers of suppliers and say who sits where',
      'Tell the three flows apart and say which way each runs',
      'Tell push from pull and make-to-stock from make-to-order',
    ],
    steps: [
      {
        say: 'Welcome back. Last time you drew the chain. Today we look at what moves along it, who is linked to whom, and what starts the work.',
        board: {
          title: 'SCM 301 · Lesson 2: Suppliers, buyers, flows',
          lines: [
            'Tiers: who sells to whom, back and back',
            'Three flows: goods, money, information',
            'Push and pull: what starts the work',
          ],
        },
      },
      { say: 'See the barcode scan on the wall? June 26, 1974, in Troy, Ohio: a pack of Wrigley’s gum. A store learned what had sold, at once. Hold that thought.' },
      {
        say: 'A firm has suppliers, and its suppliers have suppliers. We number them by distance from the firm.',
        board: {
          title: 'Tiers',
          lines: [
            'Tier 1: sells directly to the focal firm',
            'Tier 2: sells to tier 1',
            'Tier 3: sells to tier 2. Raw material is often here',
            'Customers run the other way: distributor, store, you',
          ],
        },
      },
      { say: 'A bike brand buys wheels from a wheel maker, tier 1. That maker buys rims from an extruder, tier 2. The extruder buys metal from a smelter, tier 3.' },
      { say: 'Most firms know tier 1 well and tiers 2 and 3 poorly. Many disruptions start there, where nobody is looking. We come back to that in Lesson 4.' },
      { say: 'On the other side are buyers. Some are businesses, some are shoppers. A distributor is a customer to the maker and a supplier to the store.' },
      {
        say: 'Three things travel along a chain at once. Learn them as three flows, and learn which way each one runs.',
        board: {
          title: 'The three flows',
          lines: [
            'Goods: downstream, from materials to the customer',
            'Money: upstream, payment back toward suppliers',
            'Information: both ways: orders, forecasts, tracking, sales',
            'Returns: goods can flow upstream too',
          ],
        },
      },
      {
        say: 'Money has its own rules. Suppliers send an invoice, and the terms say when it is due. You will see these abbreviations on real invoices.',
        board: {
          title: 'Payment terms',
          lines: [
            'Net 30: pay the whole invoice within 30 days',
            '2/10 net 30: take 2% off if you pay within 10 days',
            'Pay late: the supplier is financing you',
            'Pay early: you earn a discount',
          ],
        },
      },
      { say: 'A slow-paying buyer is borrowing from its suppliers for free. A small supplier can run out of cash waiting for the payment, and fail.' },
      {
        solve: {
          title: 'Take the discount',
          prompt: 'An invoice for $10,000 carries terms of 2/10 net 30. You pay on day 8. How much do you pay?',
          answer: 9800,
          unit: 'dollars',
          hints: [
            'You paid inside the 10 days, so the 2% discount applies. What is 2% of $10,000?',
            '$10,000 − $200 = ?',
          ],
          solution: 'The 2% discount applies because you paid within 10 days. 2% of $10,000 is $200. You pay $10,000 − $200 = $9,800.',
          after: 'Two percent for paying twenty days early adds up to a high yearly return. Many firms take every discount they can.',
        },
      },
      { say: 'Information makes the other two flows work. An order, a shipping notice, a tracking number, a scan at the register: each is information moving.' },
      {
        check: {
          ask: 'A store scans each sale, and the supplier’s system sees the numbers by morning. Which flow is that?',
          replies: ['Goods moving downstream', 'Information moving upstream', 'Money moving downstream', 'A return'],
          right: 1,
          why: 'Sales data going from the store back toward the supplier is information flowing upstream. It lets the supplier plan with facts instead of guesses.',
        },
      },
      {
        say: 'One more question: what starts the work? Either a forecast says to build, or a real order does.',
        board: {
          title: 'Push and pull',
          lines: [
            'Push: build to a forecast, then push goods to stores',
            'Pull: build when real demand arrives',
            'Make-to-stock: finished goods wait on shelves',
            'Make-to-order: built after the customer orders',
          ],
        },
      },
      { say: 'A bakery that bakes 100 loaves before opening is pushing. A sandwich shop that makes yours when you order is pulling. Most chains blend both.' },
      {
        check: {
          ask: 'A bike shop assembles a custom bike only after you pick the parts and pay a deposit. Which is it?',
          replies: ['Make-to-order, a pull system', 'Make-to-stock, a push system', 'A return flow', 'Neither, since it uses a forecast'],
          right: 0,
          why: 'Building after the order is make-to-order, and the customer’s order pulls the work. Make-to-stock builds first and sells later.',
        },
      },
      {
        lab: {
          title: 'Follow the paperwork of one order',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has one order’s papers. We will see all three flows in the documents.',
          steps: [
            {
              do: 'Read the purchase order',
              see: 'The buyer orders 500 cases of olive oil by May 10 at $40 a case. A purchase order is the buyer’s offer, and once the supplier accepts it, it is usually a binding contract.',
            },
            {
              do: 'Scan the pallets at the dock',
              see: 'The packing list says 500 cases. The brass scanner counts 480. Twenty cases are missing. The invoice has already arrived: $20,000, net 30.',
            },
            {
              do: 'Decide what to do with the gap',
              ask: 'What is the right move?',
              replies: ['Pay the full invoice', 'Reject the whole load', 'Record the shortage and tell the supplier before paying'],
              right: 2,
              why: 'Compare the order, the receiving record and the invoice. This is the three-way match. Pay for what arrived, and tell the supplier about the shortage.',
            },
            {
              do: 'Work out what is owed',
              ask: 'How much does the buyer owe for the cases that arrived?',
              replies: ['$19,200', '$20,000', '$18,000'],
              right: 0,
              why: '480 cases × $40 = $19,200. The invoice says $20,000, which would overpay by $800.',
            },
          ],
          record: 'In your own words: why do companies match the order, the receipt and the invoice before paying?',
          after: 'A small habit like this stops a lot of overpaying, and it keeps the three flows honest with each other.',
        },
      },
      {
        explain: {
          ask: 'Explain the three flows to a friend using a pizza delivery: what moves as goods, as money and as information?',
          look: ['goods', 'money', 'information', 'order'],
          model: 'Goods: the pizza moves from the shop to you. Money: your payment moves back to the shop. Information: your order goes to the shop, and a tracking update comes back to you.',
        },
      },
      { pause: PAUSE },
      { say: 'Tiers show who is linked to whom. Flows show what moves between them. Push and pull show what starts it all.' },
    ],
    recap: [
      'Suppliers are numbered by tier: tier 1 sells to the focal firm, tier 2 to tier 1, and so on.',
      'Three flows: goods run downstream, money upstream, information both ways.',
      '2/10 net 30 means a 2% discount for paying in 10 days, otherwise the full amount in 30.',
      'Push builds to a forecast. Pull builds when demand arrives. Match the order, receipt and invoice before paying.',
    ],
    words: [
      { term: 'tier', means: 'a supplier’s distance from the focal firm: tier 1 sells to it, tier 2 sells to tier 1' },
      { term: 'purchase order', means: 'a buyer’s document asking a supplier for goods at set terms' },
      { term: 'invoice', means: 'a supplier’s bill for goods or services delivered' },
      { term: 'payment terms', means: 'the agreed time and discounts for paying an invoice, such as net 30' },
      { term: 'three-way match', means: 'checking that the order, the receiving record and the invoice agree before paying' },
      { term: 'make-to-order', means: 'building a product only after a customer orders it' },
    ],
    homework: {
      deed: 'Trace the three flows of one online order',
      how: 'Open your email and find one order you already placed. List each message it produced: confirmation, shipping notice, tracking, delivery, receipt. Mark each as goods, money or information, and say which way it moved.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'scm301-3',
    title: 'Metrics: cost, speed and service',
    minutes: 13,
    goals: [
      'Work out cost, speed and service measures from a chain’s numbers',
      'Calculate inventory turns and a perfect-order rate',
      'Explain how cost, speed and service pull against each other',
    ],
    steps: [
      {
        say: 'Welcome back. You know the shape of a chain. Now: how do you tell whether it is working? You measure, and there are three things to measure.',
        board: {
          title: 'SCM 301 · Lesson 3: Metrics',
          lines: [
            'Cost: what the chain spends',
            'Speed: how long it takes',
            'Service: how well customers are served',
            'The three pull against each other',
          ],
        },
      },
      { say: 'Hadiza keeps a clipboard at the dock. It is the most honest document in the building. We will read it together in a moment.' },
      {
        say: 'Start with cost. Two measures turn up in almost every chain: spending as a share of sales, and inventory turns.',
        board: {
          title: 'Cost measures',
          lines: [
            'Cost as % of sales = chain cost ÷ sales',
            'Cost per unit shipped',
            'Inventory turns = cost of goods sold ÷ average inventory',
            'Days of inventory = 365 ÷ turns',
          ],
        },
      },
      { say: 'Turns says how many times a year you sell through your stock. A high number means little cash sits on shelves, but too high and you will run out.' },
      {
        solve: {
          title: 'Inventory turns',
          prompt: 'A store’s cost of goods sold for the year was $2,400,000. Its average inventory was $400,000. How many inventory turns is that?',
          answer: 6,
          unit: 'turns',
          hints: [
            'Turns = cost of goods sold ÷ average inventory.',
            '$2,400,000 ÷ $400,000 = ?',
          ],
          solution: 'Turns = $2,400,000 ÷ $400,000 = 6. The stock sells through six times a year. Days of inventory = 365 ÷ 6, about 61 days of stock.',
          after: 'Six turns means the average item sits about two months before it sells.',
        },
      },
      {
        check: {
          ask: 'A grocer’s inventory turns rise from 12 to 20 in a year. What is a real risk if the cause is simply holding less stock?',
          replies: ['Spoilage rises', 'Stockouts, because the shelves run bare', 'Prices rise automatically', 'Nothing, because higher is always better'],
          right: 1,
          why: 'Faster turns mean less cash tied up, but with thinner stock a surge in demand empties shelves. Better turns should come from better flow, not from running short.',
        },
      },
      {
        say: 'Next, speed. It is more than how fast. It is also how steady, because customers plan around the promise.',
        board: {
          title: 'Speed measures',
          lines: [
            'Lead time: from order placed to goods in hand',
            'Cycle time: how long one step takes',
            'Total lead time = the sum of the stages',
            'Steady beats fast and wild: 9 days always beats 5 to 15',
          ],
        },
      },
      { say: 'If lead time swings between five days and fifteen, the customer must plan for fifteen. A reliable nine is more useful than an average that jumps.' },
      {
        say: 'Third is service: did the customer get what was promised? Four measures cover most of it.',
        board: {
          title: 'Service measures',
          lines: [
            'On-time rate = orders on time ÷ orders shipped',
            'Fill rate = units shipped from stock ÷ units ordered',
            'In full: the whole order arrived, not part of it',
            'Perfect order: on time, in full, undamaged, right paperwork',
          ],
        },
      },
      {
        check: {
          ask: 'A store orders 500 units. The warehouse ships 470 from stock. What is the fill rate?',
          replies: ['6%', '47%', '94%', '106%'],
          right: 2,
          why: 'Fill rate = units shipped ÷ units ordered = 470 ÷ 500 = 0.94, or 94%. The 6% that is missing is the shortfall.',
        },
      },
      {
        lab: {
          title: 'Read the dock’s weekly scorecard',
          at: 1,
          intro: 'Come to the crates. Hadiza has her clipboard for the week. We will turn her tally marks into measures.',
          steps: [
            {
              do: 'Read the shipping log',
              see: 'Hadiza’s log: 200 customer orders shipped this week. 184 left on the promised day and 16 left late. Of the 200, 192 went out complete.',
            },
            {
              do: 'Work out the on-time rate',
              ask: 'What is the on-time rate?',
              replies: ['84%', '92%', '16%'],
              right: 1,
              why: '184 on time ÷ 200 shipped = 0.92, or 92%. The 84% comes from subtracting the wrong way.',
            },
            {
              do: 'Estimate the perfect-order share',
              ask: 'On time 92%, complete 96%. Treating the two as separate, about what share was both on time and complete?',
              replies: ['94%', '88%', '96%'],
              right: 1,
              why: 'Rates multiply: 0.92 × 0.96 = 0.883, about 88%. The average, 94%, hides how each failure counts against the same order.',
            },
            {
              do: 'Add up the cost',
              see: 'Hadiza: “Freight and handling cost $5,200 this week, against $104,000 of sales.”',
            },
            {
              do: 'Work out the cost share',
              ask: 'What is chain cost as a percent of sales?',
              replies: ['5%', '20%', '0.5%'],
              right: 0,
              why: '$5,200 ÷ $104,000 = 0.05, or 5%. Cost as a share of sales is the number a manager compares month to month.',
            },
            {
              do: 'Test overnight shipping for every order',
              ask: 'Overnight lifts on-time to 99%, but the freight bill climbs to $9,100 a week. Is it worth it?',
              replies: ['Always, since speed wins', 'Never, since cost wins', 'It depends on what the extra $3,900 buys'],
              right: 2,
              why: 'The change costs $3,900 more a week. Whether it pays depends on what late orders cost in lost customers. Compare the two before you decide.',
            },
          ],
          record: 'In your own words: pick one thing you would measure first at a pizza shop, and why.',
          after: 'Metrics tell you where to look. They do not tell you what to value.',
        },
      },
      { say: 'Notice how flaws multiply. If each of four steps is 95% right, the perfect-order rate is 0.95 × 0.95 × 0.95 × 0.95, about 81%.' },
      {
        say: 'Cost, speed and service pull against each other. Improving one usually costs another. That is why strategy begins with choosing what to win on.',
        board: {
          title: 'The three pull against each other',
          lines: [
            'Faster usually costs more (air instead of ocean, extra stock)',
            'Better service needs stock or speed, which cost money',
            'Cheaper often means slower or thinner service',
            'Decide which one you win on, and hold the others steady',
          ],
        },
      },
      { say: 'A discount grocer wins on cost. A hospital supplier wins on service, since a missing item is worse than a late one. Zara is known for speed.' },
      {
        check: {
          ask: 'A hospital supplier tries to cut costs by holding less stock. Which measure will most likely get worse first?',
          replies: ['Cost as % of sales', 'Fill rate', 'Inventory turns', 'Lead time of its suppliers'],
          right: 1,
          why: 'Less stock means more orders that cannot be filled from shelves, so fill rate falls first. Turns and cost may look better, which is why a single metric misleads.',
        },
      },
      { say: 'One last rule. Define each metric exactly, name its data source, and give it an owner. “On time” could mean the promised date or the customer’s date.' },
      {
        note: {
          prompt: 'Pick a business you know. Which of cost, speed or service does it win on, and what is your evidence?',
          example: 'Business: …  It wins on: …  Evidence: …',
        },
      },
      { pause: PAUSE },
      { say: 'Cost, speed and service. Measure all three, know which one you win on, and watch for the trade-offs.' },
    ],
    recap: [
      'Cost measures include chain cost as a percent of sales and inventory turns (cost of goods sold ÷ average inventory).',
      'Speed is lead time, and steadiness matters as much as fast.',
      'Service measures include on-time rate, fill rate, and the perfect order, which multiplies each rate.',
      'Cost, speed and service pull against each other, so a firm chooses what to win on.',
    ],
    words: [
      { term: 'inventory turns', means: 'how many times a year a firm sells through its average stock: cost of goods sold ÷ average inventory' },
      { term: 'lead time', means: 'the time from placing an order to having the goods' },
      { term: 'fill rate', means: 'the share of ordered units shipped from stock' },
      { term: 'on-time rate', means: 'the share of orders that arrive by the promised date' },
      { term: 'perfect order', means: 'an order that is on time, complete, undamaged and correctly documented' },
      { term: 'cost of goods sold', means: 'what a firm paid for the goods it sold in a period' },
    ],
    homework: {
      deed: 'Work out inventory turns for a real retailer',
      how: 'On EDGAR open a retailer’s latest annual report (10-K). Find cost of sales on the income statement and inventory on the balance sheet, this year and last. Divide cost of sales by the average of the two inventories, and write what the number means.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'scm301-4',
    title: 'Risk and resilience',
    minutes: 13,
    goals: [
      'Name the kinds of supply chain risk and find a single point of failure',
      'Work out an expected loss and compare it with the cost of a backup',
      'Explain how buffers and backups buy resilience and what they cost',
    ],
    steps: [
      {
        say: 'Welcome back. You have drawn the chain and measured it. Now the part I care about most: what happens when something breaks.',
        board: {
          title: 'SCM 301 · Lesson 4: Risk and resilience',
          lines: [
            'Risks: what can break',
            'Single points of failure',
            'Buffers and backups cost money, every year',
          ],
        },
      },
      { say: 'In 2011 an earthquake and tsunami in Japan stopped factories that made parts for car makers around the world. Plants far away had to idle.' },
      { say: 'In March 2021 a container ship, the Ever Given, ran aground in the Suez Canal and blocked it for about six days. Hundreds of ships queued.' },
      {
        say: 'These are different kinds of breaks. Naming the kind is the first step to planning for it.',
        board: {
          title: 'Kinds of supply risk',
          lines: [
            'Supply: a supplier fails, quality slips, a part runs short',
            'Demand: orders swing or collapse',
            'Transport: port, canal, weather, strike',
            'Disaster and politics: quakes, floods, war, tariffs',
            'Cyber and people: hacks, fraud, labor trouble',
          ],
        },
      },
      {
        say: 'Not every risk deserves the same attention. Two questions rank them: how likely is it, and how bad would it be?',
        board: {
          title: 'Sizing a risk',
          lines: [
            'Likelihood: how often might it happen?',
            'Impact: how much would it cost if it did?',
            'Expected loss = chance per year × cost of one event',
            'Rare but huge can outweigh common but small',
          ],
        },
      },
      {
        solve: {
          title: 'Expected loss',
          prompt: 'A part has one supplier. There is a 2% chance in a year of a major outage there, and an outage would cost the firm $5,000,000 in lost sales. What is the expected yearly loss?',
          answer: 100000,
          unit: 'dollars',
          hints: [
            'Expected loss = probability × cost. 2% is 0.02 as a decimal.',
            '0.02 × $5,000,000 = ?',
          ],
          solution: 'Expected loss = 0.02 × $5,000,000 = $100,000 a year. It is an average over many years: most years cost nothing, and one bad year costs the whole $5 million.',
          after: 'A backup that costs less than that is worth a close look. The average hides the fact that one bad year can be ruinous.',
        },
      },
      {
        check: {
          ask: 'A backup supplier would cost $40,000 a year. The single-source expected loss is $100,000. What is the best reading?',
          replies: ['Skip it, since the loss only happens sometimes', 'Buy it, since 40,000 is less than 100,000, with no more questions', 'Worth a serious look, but check how much of the loss it would actually prevent', 'The numbers cannot be compared'],
          right: 2,
          why: 'The numbers point toward a backup. The next question is how much of the loss it prevents and how fast it can start. A backup that cannot ship in time prevents little.',
        },
      },
      {
        say: 'Chains break in the same few places. Each is a single point of failure: one supplier, site or route that, if lost, stops everything.',
        board: {
          title: 'Where chains are fragile',
          lines: [
            'Single source: one supplier for a part',
            'One site, city, port or country',
            'No view past tier 1',
            'Long, lean chains with no slack',
          ],
        },
      },
      { say: 'Lean, just-in-time chains hold little stock. They save cash, and they break fast. Just-in-case chains hold more. Neither is right always.' },
      {
        say: 'Resilience is a chain’s ability to take a shock and recover. A handful of tools buy it, and each has a cost.',
        board: {
          title: 'Building resilience',
          lines: [
            'Buffer: extra stock. Protects fast, ties up cash',
            'Dual sourcing: a second supplier, already qualified',
            'Flexibility: spare capacity, plants that make more than one item',
            'Visibility: know tiers 2 and 3, watch events',
            'Plan: a playbook for when it happens',
          ],
        },
      },
      { say: 'Time matters. If the supplier is down 45 days and your stock lasts 30, you stop for 15. Resilience is buying time, with stock or a second source.' },
      {
        lab: {
          title: 'How long can the line last?',
          at: 1,
          intro: 'Come to the crates. Hadiza is counting control boards, a part with one supplier. We will see how long the line can run.',
          steps: [
            {
              do: 'Count the boards on the racks',
              see: 'Hadiza counts 12,000 control boards on the racks. The assembly line uses 400 a day, and no more are due until the supplier delivers.',
            },
            {
              do: 'Work out the days of cover',
              ask: 'How many days will the stock last?',
              replies: ['12 days', '30 days', '48 days'],
              right: 1,
              why: '12,000 boards ÷ 400 a day = 30 days of cover.',
            },
            {
              do: 'Read the supplier’s news',
              see: 'The only supplier, in one city, reports a flood at its factory. It says it will be back in 45 days.',
            },
            {
              do: 'Work out the stoppage',
              ask: 'If nothing else changes, how many days will the line stop?',
              replies: ['15 days', '45 days', '30 days'],
              right: 0,
              why: 'The stock covers 30 days, and the supplier is out 45. The gap is 45 − 30 = 15 days of no boards, and no output.',
            },
            {
              do: 'Switch on a second source',
              see: 'A second supplier, already qualified, can ship 200 boards a day starting on day 10. The line still uses 400 a day.',
            },
            {
              do: 'Check whether the line stops now',
              ask: 'The main supplier returns on day 45. Does the line stop?',
              replies: ['No, the stock lasts until the main supplier returns', 'Yes, for 15 days', 'Yes, for 5 days'],
              right: 0,
              why: 'Days 0–10 use 4,000 boards, leaving 8,000. From day 10 the line draws a net 200 a day. Until day 45 that is 7,000, so 1,000 are left over.',
            },
          ],
          record: 'In your own words: what are you paying for with a backup supplier, and when does it pay off?',
          after: 'Resilience is bought in advance. It never looks like a win until the day it is needed.',
        },
      },
      {
        check: {
          ask: 'A hurricane closes the only port a firm uses for all its imports. Which weakness did the storm expose?',
          replies: ['No view past tier 1', 'A single source of supply', 'A single point of failure: one port', 'Too much safety stock'],
          right: 2,
          why: 'When one site, city or port carries everything, one event stops everything. A second port or a second route spreads the risk.',
        },
      },
      { say: 'Visibility matters too. After 2011, many firms began mapping their suppliers’ suppliers, and some found one plant behind many parts.' },
      { say: 'Resilience costs money every year, storm or no storm. A hospital will pay a lot for it, a T-shirt seller a little. Know what a stockout costs.' },
      {
        explain: {
          ask: 'In your own words: why can a lean chain be both efficient and fragile?',
          look: ['stock', 'buffer', 'efficient', 'fragile', 'slack'],
          model: 'A lean chain holds very little stock or spare capacity, which saves money. But with no slack, a single delay or failure shows up at once, because nothing is in reserve to cover it.',
        },
      },
      { pause: PAUSE },
      { say: 'Nobody notices a supply chain until it breaks. Now you know where to look before it does.' },
    ],
    recap: [
      'Risks come in kinds: supply, demand, transport, disaster and politics, and cyber and people.',
      'Expected loss = chance per year × cost of one event. Compare it with the cost of a backup, then check how much the backup prevents.',
      'Chains are fragile at single sources, single sites, tiers they cannot see, and long lean chains with no slack.',
      'Buffers, second sources, flexibility, visibility and a plan buy resilience, and they cost money every year.',
    ],
    words: [
      { term: 'single point of failure', means: 'one supplier, site or route whose failure stops the whole chain' },
      { term: 'resilience', means: 'a chain’s ability to absorb a shock and recover' },
      { term: 'safety stock', means: 'extra inventory held to cover surprises' },
      { term: 'dual sourcing', means: 'using two qualified suppliers for the same part' },
      { term: 'just-in-time', means: 'a lean approach that holds very little stock and receives parts only as needed' },
      { term: 'expected loss', means: 'the chance of an event in a year times what it would cost' },
    ],
    homework: {
      deed: 'Read the supply risks in a real annual report',
      how: 'On EDGAR open the latest annual report (10-K) of a company that makes physical goods. Find Item 1A, Risk Factors, and read the supply chain risks. List three of them and mark each: supply, demand, transport, disaster, or cyber.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A retailer takes back a defective toaster and sends it to the maker for a refund. Which of the five SCOR processes is that?',
    replies: ['Plan', 'Source', 'Make', 'Return'],
    right: 3,
    why: 'Taking back goods and sending them upstream is Return. Chains run backward too, for defects, repairs and recycling.',
  },
  {
    ask: 'A bakery buys flour from a miller, and the miller buys wheat from a farm. Relative to the bakery, the farm is…',
    replies: ['A tier 2 supplier', 'A tier 1 supplier', 'A customer', 'A downstream firm'],
    right: 0,
    why: 'The miller sells directly to the bakery, so it is tier 1. The farm sells to the miller, so it is tier 2, and it sits upstream.',
  },
  {
    ask: 'A bike shop builds a custom bike only after the customer picks the parts and pays a deposit. Which is it?',
    replies: ['Make-to-order, a pull system', 'Make-to-stock, a push system', 'A forecast-driven return', 'Neither, since the shop is small'],
    right: 0,
    why: 'Building after the order is make-to-order. The customer’s order pulls the work, instead of a forecast pushing goods to the shelf.',
  },
  {
    ask: 'An $8,000 invoice carries terms of 2/10 net 30. You pay on day 9. How much do you pay?',
    replies: ['$8,160', '$8,000', '$7,840', '$7,200'],
    right: 2,
    why: 'Paying within 10 days earns the 2% discount. 2% of $8,000 is $160, so you pay $7,840.',
  },
  {
    ask: 'A firm’s cost of goods sold was $2,000,000 and its average inventory $250,000. How many inventory turns?',
    replies: ['0.125', '8', '80', '2,000,000'],
    right: 1,
    why: 'Turns = cost of goods sold ÷ average inventory = $2,000,000 ÷ $250,000 = 8. The stock sells through eight times a year.',
  },
  {
    ask: 'A warehouse got orders for 800 units and shipped 760 from stock. What is the fill rate?',
    replies: ['95%', '5%', '105%', '76%'],
    right: 0,
    why: 'Fill rate = units shipped ÷ units ordered = 760 ÷ 800 = 0.95, or 95%. The other 5% is the shortfall.',
  },
  {
    ask: 'An order passes four steps, and each is done right 90% of the time. About what share of orders are perfect?',
    replies: ['90%', '81%', '72%', '66%'],
    right: 3,
    why: 'The rates multiply: 0.9 × 0.9 × 0.9 × 0.9 = 0.656, about 66%. Small flaws at each step compound across the chain.',
  },
  {
    ask: 'A firm switches every shipment from ocean to air freight. Which result is most likely?',
    replies: ['Lower cost and slower delivery', 'Higher cost and faster delivery', 'No change in cost or speed', 'Higher cost and slower delivery'],
    right: 1,
    why: 'Air is faster and costs more per unit. Whether it pays depends on what late deliveries cost. Speed usually trades against cost.',
  },
  {
    ask: 'A part has one supplier. There is a 4% chance a year of an outage that would cost $1,500,000. What is the expected yearly loss?',
    replies: ['$60,000', '$600,000', '$37,500', '$1,500,000'],
    right: 0,
    why: 'Expected loss = 0.04 × $1,500,000 = $60,000. It is an average, so any single bad year costs far more.',
  },
  {
    ask: 'A firm’s supplier for one key part is in a single city, and no other supplier is qualified. This is best called…',
    replies: ['Healthy competition', 'Safety stock', 'A single point of failure', 'A return flow'],
    right: 2,
    why: 'One source in one place means one event can stop the line. A second qualified source or some safety stock would spread the risk.',
  },
];
