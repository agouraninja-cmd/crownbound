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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'scm301-5',
    title: 'Mapping a chain and finding the slow step',
    minutes: 13,
    goals: [
      'Map a chain step by step, with days and who does each step',
      'Tell work time from waiting time and add up a lead time',
      'Pick the step a firm can really shorten, and check a map against a real order',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: Practice. In Unit 1 you learned the parts of a chain. Now you use them on messier cases, the kind a real firm hands you.',
        board: {
          title: 'SCM 301 · Lesson 5: Mapping and the slow step',
          lines: [
            'A map has steps, days and who does each one',
            'Work time and waiting time',
            'The slow step is not always the long one',
          ],
        },
      },
      { say: 'Today’s firm is small. It sells insulated steel bottles online. The factory is overseas, the warehouse is in the U.S., and customers want them fast.' },
      {
        say: 'Here is how a working analyst maps a chain. Four moves, in this order, every time.',
        board: {
          title: 'How to map a chain',
          lines: [
            '1. List every step in order, first material to customer',
            '2. Write who does it and how many days it takes',
            '3. Mark each step WORK or WAIT',
            '4. Add the days, then test the total on a real order',
          ],
        },
      },
      { say: 'Work is when the goods are being made, moved or packed. Wait is when they sit: in a queue, in a yard, behind a customs hold, waiting for a signature.' },
      { say: 'Write the steps as a list, never a paragraph. A list can be added up, checked, and handed to someone else.' },
      {
        say: 'Here is the bottle chain. The factory buys steel, makes the bottles, and waits until it has enough to fill a container.',
        board: {
          title: 'The bottle chain',
          lines: [
            'Factory buys steel: 12 days',
            'Factory makes the bottles: 18 days',
            'Waits for a full container: 7 days',
            'Ocean voyage: 30 days',
            'Port and customs 6 · truck 4 · pick and pack 2 · parcel 3',
          ],
        },
      },
      { say: 'Do the first move yourself. Add every stage on the board, from the steel to the customer’s door.' },
      {
        solve: {
          title: 'Total time of the bottle chain',
          prompt: 'Stages in days: steel 12, making 18, container wait 7, ocean 30, port and customs 6, truck 4, pick and pack 2, parcel 3. What is the end-to-end time?',
          answer: 82,
          unit: 'days',
          hints: [
            'Add all eight numbers. Take them in pairs: 12 + 18, then 7 + 30, then 6 + 4, then 2 + 3.',
            '30 + 37 + 10 + 5 = ?',
          ],
          solution: '12 + 18 + 7 + 30 + 6 + 4 + 2 + 3 = 82 days. Notice that 13 of those days, the container wait and the port, are the goods sitting still.',
          after: 'Eighty-two days. A bottle ordered online today was steel in a factory almost three months ago.',
        },
      },
      { say: 'The ocean is the biggest step at 30 days. But nobody here can make a ship go faster. So ask a better question: which step can we change?' },
      {
        say: 'Cutting the biggest step is a trap. Cut the step you control, and prefer a wait to a move, since waiting adds days and no value.',
        board: {
          title: 'Which step to attack',
          lines: [
            'Not the biggest step: the one the firm controls',
            'Waits are usually the cheapest days to cut',
            'Work steps: change the method',
            'Moves: change the mode, which costs money',
          ],
        },
      },
      {
        check: {
          ask: 'The 7-day container wait happens because the factory ships only full containers. Which change attacks that wait?',
          replies: ['Ship smaller lots more often, or share a container', 'Buy a faster ocean ship', 'Raise the price of the bottles', 'Hire more warehouse pickers'],
          right: 0,
          why: 'The wait comes from filling a container. Smaller, more frequent lots, or a shared container, remove the queue. A faster ship would not touch it.',
        },
      },
      {
        solve: {
          title: 'The new total',
          prompt: 'The firm ships smaller lots and the container wait falls from 7 days to 2. Other stages: 12, 18, 30, 6, 4, 2, 3. What is the new end-to-end time?',
          answer: 77,
          unit: 'days',
          hints: [
            'Add the new list: 12 + 18 + 2 + 30 + 6 + 4 + 2 + 3.',
            'The old total was 82. You cut 5 days from the wait.',
          ],
          solution: '12 + 18 + 2 + 30 + 6 + 4 + 2 + 3 = 77 days, which is 82 − 5. Smaller lots usually cost more freight per bottle, so a good map shows that trade too.',
          after: 'Five days saved, at some extra freight cost. Time is only worth buying if customers value it.',
        },
      },
      {
        say: 'Maps go wrong in predictable ways. Here are the mistakes I have seen most, so you can catch them in your own work.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Mixing calendar days and business days',
            'Using the promised time, not what really happened',
            'Missing a step nobody owns, like a customs hold',
            'Drawing one line when there are two suppliers',
            'Never testing the total on a real order',
          ],
        },
      },
      { say: 'Notice the order: you map first and judge second. Many bad decisions start from a map that nobody tested against a real order.' },
      {
        check: {
          ask: 'Your map says the chain takes 82 days. One real order took 97. What do you do first?',
          replies: ['Trust the map: the order was unlucky', 'Find which stages ran over on the real order', 'Throw that order out of the data', 'Add 15 days to every stage'],
          right: 1,
          why: 'The gap is information. Compare each stage’s real days with the map and find the one that ran long. One order is a clue. Several orders are a pattern.',
        },
      },
      { say: 'Hadiza keeps chains like this on cards. Come to the demonstration table. We will lay the bottle chain out and test it against a real order.' },
      {
        lab: {
          title: 'Time-stack the bottle chain',
          at: 0,
          intro: 'Come to the demonstration table. The bottle chain is laid out as cards, each with its days and a tag, WORK or WAIT.',
          steps: [
            {
              do: 'Read the cards in order',
              see: 'Eight cards in a row: steel 12, making 18, container wait 7 (WAIT), ocean 30, port and customs 6 (WAIT), truck 4, pick and pack 2, parcel 3. Total 82.',
            },
            {
              do: 'Add up the WAIT cards',
              ask: 'The WAIT cards total 13 days. About what share of the 82 days is waiting?',
              replies: ['16%', '25%', '40%'],
              right: 0,
              why: '13 ÷ 82 = 0.158, about 16%. Roughly one day in six, the goods are not moving or changing at all.',
            },
            {
              do: 'Size up the ocean card',
              ask: 'What share of the 82 days is the 30-day ocean voyage?',
              replies: ['30%', '37%', '50%'],
              right: 1,
              why: '30 ÷ 82 = 0.366, about 37%. It is the biggest step, but the firm cannot change it cheaply.',
            },
            {
              do: 'Lay a real order on top',
              see: 'A real order took 91 days. Steel 12, making 18, container wait 16, then ocean 30, port 6, truck 4, pick and pack 2, parcel 3 as planned.',
            },
            {
              do: 'Find the extra days',
              ask: 'Where did the extra 9 days come from?',
              replies: ['The ocean voyage', 'Customs', 'The wait for a full container'],
              right: 2,
              why: 'The container wait was 16 days against a plan of 7, which is 9 extra. Every other stage matched the map.',
            },
          ],
          record: 'In your own words: why is the biggest step not always the best one to cut?',
          after: 'A map is a starting conversation. One real order will correct it fast.',
        },
      },
      {
        note: {
          prompt: 'Pick one delivery you waited for. Write its stages with days, and mark each one WORK or WAIT.',
          example: 'Ordered Mon · packed Tue (WORK) · sat at the carrier hub Wed–Thu (WAIT) · …',
        },
      },
      { pause: PAUSE },
      { say: 'A good map has times, owners and a check against reality. Next, we turn the same chain into numbers a manager can read at a glance.' },
    ],
    recap: [
      'To map a chain: list the steps, add who and how many days, mark WORK or WAIT, then test the total on a real order.',
      'Waiting time adds days and no value, and it is often the cheapest time to cut.',
      'Attack the step the firm controls, not simply the longest one, and count what cutting it costs.',
      'When the map and a real order disagree, compare stage by stage to find the step that ran over.',
    ],
    words: [
      { term: 'work time', means: 'days when the goods are being made, moved or packed' },
      { term: 'wait time', means: 'days when the goods sit still, in a queue, a yard or a hold' },
      { term: 'end-to-end time', means: 'the total days from the first step to the customer' },
      { term: 'bottleneck', means: 'the step that limits how much or how fast the whole chain can go' },
      { term: 'calendar days', means: 'every day counted, weekends included' },
    ],
    homework: {
      deed: 'Time-stack one real delivery you received',
      how: '1. Open your email and pick one order you received. 2. Write the date you ordered, the date it shipped, any tracking updates, and the date it arrived. 3. Work out the days between each pair. 4. Mark each gap WORK (moving or packing) or WAIT (sitting). 5. Circle the longest wait. Keep the page as the start of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'scm301-6',
    title: 'Scorecards that tell the truth',
    minutes: 13,
    goals: [
      'Combine rates from groups of different sizes the right way',
      'Work out inventory turns from average inventory and count a perfect order',
      'Spot the denominator and definition mistakes that make a scorecard lie',
    ],
    steps: [
      {
        say: 'Last time we mapped time. Today we practice the measures from Lesson 3 on harder numbers, because scorecards go wrong in quiet ways.',
        board: {
          title: 'SCM 301 · Lesson 6: Scorecards that tell the truth',
          lines: [
            'Combining rates from groups of different sizes',
            'Inventory turns with average inventory',
            'Perfect orders: count them, do not multiply',
          ],
        },
      },
      { say: 'A scorecard is only worth the trust it earns. The most common lie is not a lie at all. It is the wrong denominator, the number you divide by.' },
      {
        say: 'Every rate is a count over a base. Before you read one, ask what is being counted and what it is divided by.',
        board: {
          title: 'Read a rate in two questions',
          lines: [
            'What is counted? orders, lines or units',
            'What is it divided by? shipped, ordered or promised',
            'On time: against the date promised to the customer',
            'Same words, different base, different number',
          ],
        },
      },
      { say: 'Two warehouses report on-time rates. The east one says 95%, the west one says 80%. The boss asks for one company number. Your move.' },
      {
        say: 'The tempting answer is to average 95 and 80 and get 87.5%. That is wrong when the groups are different sizes. You weight by orders.',
        board: {
          title: 'Combine rates by counts',
          lines: [
            'East: 200 orders, 190 on time (95%)',
            'West: 800 orders, 640 on time (80%)',
            'Add the counts: on time ÷ orders, never average the rates',
          ],
        },
      },
      {
        solve: {
          title: 'The company on-time rate',
          prompt: 'East shipped 200 orders and 190 were on time. West shipped 800 and 640 were on time. What is the company’s on-time rate, as a percent?',
          answer: 83,
          unit: '%',
          hints: [
            'Add the on-time orders: 190 + 640. Add all the orders: 200 + 800.',
            '830 ÷ 1,000 = ?',
          ],
          solution: 'On time: 190 + 640 = 830. Orders: 200 + 800 = 1,000. 830 ÷ 1,000 = 83%. The simple average, 87.5%, hides that most orders came from the weaker warehouse.',
          after: '83%, not 87.5. The big group counts for more, as it should.',
        },
      },
      {
        check: {
          ask: 'Store A had 10 orders, all on time. Store B had 90 orders, 50 on time. What is the combined on-time rate?',
          replies: ['75%', '60%', '80%', '55%'],
          right: 1,
          why: 'On time: 10 + 50 = 60. Orders: 10 + 90 = 100. So 60%. The simple average of 100% and 56% would wrongly give 78%.',
        },
      },
      { say: 'The same trap hides in words. An order, an order line and a unit are three different bases. A report that does not say which is hard to trust.' },
      { say: 'Now inventory turns. In Lesson 3 you divided by average inventory. In practice, “average” usually means the start and end, added and halved.' },
      {
        solve: {
          title: 'Turns from the start and end of the year',
          prompt: 'Cost of goods sold for the year: $2,000,000. Inventory at the start of the year: $300,000. At the end: $500,000. How many inventory turns?',
          answer: 5,
          unit: 'turns',
          hints: [
            'Average inventory = (start + end) ÷ 2 = ($300,000 + $500,000) ÷ 2.',
            'Turns = $2,000,000 ÷ average inventory.',
          ],
          solution: 'Average inventory = ($300,000 + $500,000) ÷ 2 = $400,000. Turns = $2,000,000 ÷ $400,000 = 5. Days of inventory = 365 ÷ 5 = 73.',
          after: 'Five turns, 73 days. Using only the ending $500,000 would have said 4, and that would be a different story.',
        },
      },
      { say: 'Days of inventory is the friendlier number. Five turns is hard to feel, but seventy-three days of stock is easy to picture.' },
      {
        say: 'Classic mistake: turns use cost of goods sold, what the stock cost the firm, not sales. Sales include profit, so they inflate the number.',
        board: {
          title: 'Turns: three traps',
          lines: [
            'Use cost of goods sold, not sales',
            'Use average inventory, not just the end number',
            'Compare like with like: a grocer and a jeweler differ',
            'A seasonal firm needs more than two data points',
          ],
        },
      },
      {
        say: 'Last measure: the perfect order. In Lesson 3 we multiplied two rates. In practice you count the orders that passed every test.',
        board: {
          title: 'Perfect order: count it',
          lines: [
            'Test each order: on time, complete, undamaged',
            'Perfect orders ÷ all orders',
            'Multiplying assumes failures are unrelated. They often are not',
          ],
        },
      },
      {
        check: {
          ask: 'A manager says the warehouse is 99% on time. You find “on time” means the truck left by the promised day, not that it arrived. What is wrong?',
          replies: ['Nothing, since leaving is what the warehouse controls', 'The base is wrong: customers care when it arrives', 'Rates cannot be measured in days', 'It should be measured against last year'],
          right: 1,
          why: 'The customer is served on arrival. A leave-by number can look great while deliveries run late. Measure against the date promised to the customer.',
        },
      },
      { say: 'Hadiza will show you a real month. Her board holds more than one rate, and one of them stands on a shaky base. Come to the crates.' },
      {
        lab: {
          title: 'Audit Hadiza’s month',
          at: 1,
          intro: 'Come to the crates. Hadiza has a month of orders. We will test each number on her board before we trust it.',
          steps: [
            {
              do: 'Read the month’s tally',
              see: 'Hadiza: “1,000 orders went out. 930 on time, 960 complete. I checked every order against every test and 905 were perfect.”',
            },
            {
              do: 'Find the perfect-order rate',
              ask: 'What is the perfect-order rate?',
              replies: ['93%', '90.5%', '89.3%'],
              right: 1,
              why: '905 ÷ 1,000 = 90.5%, counted straight. Multiplying 0.93 × 0.96 gives 89.3%, which is not what happened, because late and short orders often overlap.',
            },
            {
              do: 'Check the lines',
              see: 'Those 1,000 orders had 4,000 order lines in all. 3,880 lines were filled complete from stock.',
            },
            {
              do: 'Work out the line fill rate',
              ask: 'What is the line fill rate?',
              replies: ['97%', '96%', '88%'],
              right: 0,
              why: '3,880 ÷ 4,000 = 0.97, or 97%. Lines are not units and not orders, so always say which base you used.',
            },
            {
              do: 'Judge the claim',
              ask: 'Hadiza’s manager wants to report 96% as the order fill rate. Is that fair?',
              replies: ['Yes, 960 of 1,000 orders went complete, which is 96%', 'No, it should be 97%', 'No, it should be 93%'],
              right: 0,
              why: '960 complete ÷ 1,000 orders = 96%. The 97% is by lines. Both are fine as long as each is named for what it counts.',
            },
          ],
          record: 'In your own words: what two questions do you ask before you trust any rate?',
          after: 'Ask what is counted and what it is divided by. That habit catches most bad scorecards.',
        },
      },
      {
        explain: {
          ask: 'A friend says the average of two on-time rates is the company rate. Explain why that can be wrong and what to do instead.',
          look: ['weight', 'orders', 'counts', 'different sizes'],
          model: 'If the groups are different sizes, the bigger group matters more. Add the on-time counts and the total orders, then divide. Do not average the percentages.',
        },
      },
      { pause: PAUSE },
      { say: 'A scorecard is a promise of how the numbers were made. Name the base, count the whole, and your numbers will hold up.' },
    ],
    recap: [
      'Every rate is a count over a base. Ask what is counted and what it is divided by before you trust it.',
      'Combine rates from different-sized groups by adding the counts, not by averaging the percentages.',
      'Turns use cost of goods sold over average inventory. Days of inventory is 365 divided by turns.',
      'Count perfect orders directly. Multiplying rates assumes failures are unrelated, and they are often not.',
    ],
    words: [
      { term: 'denominator', means: 'the number you divide by, the base of a rate' },
      { term: 'weighted average', means: 'an average where bigger groups count for more' },
      { term: 'average inventory', means: 'usually the start and end of the period added together and halved' },
      { term: 'order line', means: 'one product on one order, so an order with four items has four lines' },
      { term: 'line fill rate', means: 'order lines filled complete divided by order lines ordered' },
    ],
    homework: {
      deed: 'Fix a scorecard: combine rates the right way',
      how: '1. Find three groups with a rate: for example your last three months of delivery times from your orders, or any three teams’ scores. 2. Write the count and the total for each. 3. Work out the combined rate by adding counts. 4. Work out the simple average of the percentages too. 5. Write one line on why they differ. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'scm301-7',
    title: 'Cost, speed and service: making the trade',
    minutes: 13,
    goals: [
      'Work out what goods tied up in transit cost a firm',
      'Compare two shipping choices on total cost, not freight alone',
      'Say what a faster choice must rescue to pay for itself',
    ],
    steps: [
      {
        say: 'You know cost, speed and service pull against each other. Today you practice making the trade with real arithmetic, the way a planner does.',
        board: {
          title: 'SCM 301 · Lesson 7: Making the trade',
          lines: [
            'Goods in transit are money tied up',
            'Total cost: freight plus the cost of waiting',
            'What must speed rescue to pay for itself?',
          ],
        },
      },
      { say: 'The case: the bottle firm is bringing in 5,000 bottles for the holidays. Each costs the firm $20, so $100,000 of goods are on the water.' },
      { say: 'Notice how a bad choice usually happens: someone sees one line, the freight, picks the smaller number, and never asks what the rest costs.' },
      { say: 'Two choices. Ocean: 30 days, $4,000 freight. Air: 5 days, $14,500 freight. Which is cheaper? Careful: freight is not the whole bill.' },
      {
        say: 'While goods travel, the firm has paid for them but cannot sell them. That cash is stuck. The cost of holding stock is a share of its value per year.',
        board: {
          title: 'Cost of goods in transit',
          lines: [
            'Carrying cost = value × yearly rate × days ÷ 365',
            'Firms often use a yearly rate near 20%: this firm does',
            'It covers interest, insurance, loss and obsolescence',
            'Longer transit means more money stuck',
          ],
        },
      },
      {
        solve: {
          title: 'The ocean’s carrying cost',
          prompt: 'The goods are worth $100,000. The firm’s carrying rate is 20% a year. Ocean transit is 30 days. What does carrying the goods in transit cost, to the nearest dollar?',
          answer: 1644,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Carrying cost = $100,000 × 0.20 × 30 ÷ 365.',
            '$100,000 × 0.20 = $20,000 a year. Then × 30 ÷ 365.',
          ],
          solution: '$100,000 × 0.20 = $20,000 a year. For 30 days: $20,000 × 30 ÷ 365 = $1,643.84, about $1,644.',
          after: 'About $1,644 of cost that never shows on a freight bill.',
        },
      },
      { say: 'Do the same for air at 5 days: $20,000 × 5 ÷ 365 is about $274. Now add each option’s freight and the carrying cost. That is the total.' },
      {
        say: 'Put the two options side by side. The shape of this table is what you will hand a manager.',
        board: {
          title: 'Ocean against air, total cost',
          lines: [
            'Ocean: freight $4,000 + carrying $1,644 = $5,644',
            'Air: freight $14,500 + carrying $274 = $14,774',
            'Air costs $9,130 more in all, and arrives 25 days sooner',
            'Does 25 days earlier earn back $9,130?',
          ],
        },
      },
      {
        check: {
          ask: 'Which statement about the two options is true?',
          replies: ['Air saves money because its carrying cost is lower', 'Ocean costs less in total, and is slower', 'The two cost about the same', 'Air is cheaper because freight is not the whole bill'],
          right: 1,
          why: 'Air’s carrying cost saves about $1,370, but its freight is $10,500 higher. Ocean is cheaper overall by about $9,130. Faster costs more here.',
        },
      },
      { say: 'So when is air worth it? When the speed earns back its cost. For a seasonal item, a missed season is a lost sale. That is the number you need to know.' },
      {
        solve: {
          title: 'The break-even',
          prompt: 'Air costs $9,130 more in all. Each bottle that would sell only if it arrives in time earns $10 of margin. How many bottles must air rescue to break even?',
          answer: 913,
          tolerance: 1,
          unit: 'bottles',
          hints: [
            'Divide the extra cost by the margin per bottle.',
            '$9,130 ÷ $10 = ?',
          ],
          solution: '$9,130 ÷ $10 per bottle = 913 bottles. Air pays for itself only if at least 913 of the 5,000 would otherwise be lost, about 18%.',
          after: 'That is the question for a manager: would 913 of these sales really be lost?',
        },
      },
      { say: 'That is a manager’s question, and a fair one. Your job is not to say yes or no. It is to put the number in front of the person who decides.' },
      {
        say: 'Few firms pick all ocean or all air. A common answer is a split: most by ocean, with a small air shipment to cover the surge, and a firm cut-off date.',
        board: {
          title: 'The middle path',
          lines: [
            'Most by ocean, a slice by air for the surge',
            'Order early enough that air is the exception',
            'Decide the rule before the season, not during it',
            'Review after: how much did speed really earn?',
          ],
        },
      },
      {
        check: {
          ask: 'A firm says: “Air costs too much. Always use ocean.” What is the flaw in always?',
          replies: ['Ocean is never reliable', 'It ignores what a stockout costs', 'Air is always cheaper once you count carrying cost', 'Freight is the only cost that matters'],
          right: 1,
          why: 'An always-rule skips the one number that decides it: what happens when the goods arrive late. Compare total cost to the cost of a missed sale each time.',
        },
      },
      { say: 'Come to the demonstration table. A planner has three plans on cards and a demand forecast, and she wants the one that fits the season.' },
      {
        lab: {
          title: 'Choose the mode for a surge',
          at: 0,
          intro: 'Come to the demonstration table. Three shipping plans for the holiday bottles lie on cards, each with its totals.',
          steps: [
            {
              do: 'Read the three plans',
              see: 'Plan A: all ocean, $5,644 total, arrives day 30. Plan B: all air, $14,774, arrives day 5. Plan C: 4,000 ocean and 1,000 air, $7,470 total, the air slice arrives day 5.',
            },
            {
              do: 'Check plan C’s ocean slice',
              ask: 'Ocean freight for 4,000 bottles is 80% of $4,000. What is it?',
              replies: ['$3,200', '$800', '$4,800'],
              right: 0,
              why: '$4,000 × 0.8 = $3,200. Ocean freight scales with the number of bottles you put on the boat.',
            },
            {
              do: 'Read the demand forecast',
              see: 'The planner expects steady sales of 4,000 bottles through the season, with the holiday week likely to add up to 1,000 more at a sudden peak.',
            },
            {
              do: 'Pick the plan',
              ask: 'Which plan fits the forecast best?',
              replies: ['Plan A, since it is cheapest', 'Plan B, since air always wins', 'Plan C: ocean for the steady 4,000, air for the peak'],
              right: 2,
              why: 'The steady part can wait for the boat. Only the peak needs speed, so the air slice buys protection where it matters, at far lower cost than all air.',
            },
            {
              do: 'Test the plan',
              ask: 'The peak never comes and air sat unsold. What is the lesson?',
              replies: ['The plan was foolish', 'The cost of the air slice is the price of insurance', 'Always ship by ocean'],
              right: 1,
              why: 'A hedge can cost something and not pay off. Judge the decision on what you knew then, and review the forecast so the next one is better.',
            },
          ],
          record: 'In your own words: why is the cheapest freight not always the cheapest choice?',
          after: 'Total cost, plus what a miss costs. That is how supply chain managers settle the trade.',
        },
      },
      {
        note: {
          prompt: 'Describe a choice you made where faster or cheaper cost you something else. What would you have wanted to know first?',
          example: 'I paid for rush shipping because the gift was late. I should have ordered a week earlier…',
        },
      },
      { pause: PAUSE },
      { say: 'Freight is the visible cost. Waiting and missing are the quiet ones. Count all three and the trade becomes a number you can defend.' },
    ],
    recap: [
      'Goods in transit tie up cash: carrying cost is value × yearly rate × days ÷ 365.',
      'Compare options on total cost, freight plus carrying cost, not on freight alone.',
      'Break-even asks how many sales a faster choice must rescue: extra cost ÷ margin per unit.',
      'A split plan can protect the peak without paying for speed on everything.',
    ],
    words: [
      { term: 'carrying cost', means: 'what it costs to hold stock or goods in transit, as a share of their value per year' },
      { term: 'total cost', means: 'all costs of a choice added up, not just the visible one' },
      { term: 'margin', means: 'the money a sale earns after the cost of the goods' },
      { term: 'break-even', means: 'the point where the gain from a choice exactly equals its cost' },
      { term: 'stockout', means: 'running out of an item when a customer wants it' },
    ],
    homework: {
      deed: 'Compare two ways to get something to you: total cost',
      how: '1. Pick a real item you could buy online with two delivery choices, such as standard against fast. 2. Write each price, shipping and wait in days. 3. For the item’s price, work out the carrying cost of the longer wait at 20% a year. 4. Write which is cheaper in total and what the faster wait is worth to you in dollars. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'scm301-8',
    title: 'Sizing risk and stress-testing a chain',
    minutes: 13,
    goals: [
      'Rank risks by expected yearly loss and by worst case',
      'Stress-test how many days of cover a firm has',
      'Compare the cost of a backup with the loss it protects against',
    ],
    steps: [
      {
        say: 'Last unit-two lesson. In Lesson 4 you met risk and expected loss. Now you use them the way a risk analyst does: rank, stress-test, decide.',
        board: {
          title: 'SCM 301 · Lesson 8: Sizing and stress-testing',
          lines: [
            'A risk register: what, how likely, how bad',
            'Expected loss and the worst case',
            'Stress test: how long can we last?',
          ],
        },
      },
      { say: 'Every company with a supply chain keeps a list of what could go wrong. It is called a risk register, and it can be a plain spreadsheet.' },
      {
        say: 'A register has six columns. Fill them in honestly, with ranges when you do not know exactly, and revisit them every few months.',
        board: {
          title: 'A risk register',
          lines: [
            'Risk: what could happen, in one plain line',
            'Chance a year, and cost if it happens',
            'Expected yearly loss = chance × cost',
            'Owner: who watches it. Action: what we will do',
          ],
        },
      },
      { say: 'A register is a living page. A risk nobody owns is a risk nobody watches, so every row gets a name and a date to be reviewed.' },
      { say: 'Start with one number. A supplier’s plant has a 5% chance a year of a shutdown that would cost the firm $240,000. What is the expected yearly loss?' },
      {
        solve: {
          title: 'One risk, sized',
          prompt: 'A 5% chance a year of a $240,000 loss. What is the expected yearly loss, in dollars?',
          answer: 12000,
          unit: 'dollars',
          hints: [
            'Expected loss = chance × cost. 5% is 0.05.',
            '0.05 × $240,000 = ?',
          ],
          solution: '0.05 × $240,000 = $12,000 a year. It is an average over many years. In any one year the firm pays nothing, or all $240,000.',
          after: 'Expected loss is a ruler for comparing risks, not a forecast of a bad year.',
        },
      },
      { say: 'Here beginners slip. Expected loss treats a rare giant loss like a common small one. A firm can survive $10,000 often, but not $900,000 once.' },
      {
        say: 'So a good register shows two numbers for every risk. The average over time, and the worst case the firm could actually survive or not.',
        board: {
          title: 'Rank two ways',
          lines: [
            'By expected yearly loss: the long-run average',
            'By worst case: could we survive one hit?',
            'A big worst case can outrank a small average',
            'Cheap fixes first, whatever the rank',
          ],
        },
      },
      {
        check: {
          ask: 'Risk A: 20% a year, $50,000 loss. Risk B: 1% a year, $2,000,000 loss. Which has the larger expected yearly loss?',
          replies: ['A, at $10,000', 'B, at $20,000', 'They are equal', 'A, at $100,000'],
          right: 1,
          why: 'A: 0.20 × $50,000 = $10,000. B: 0.01 × $2,000,000 = $20,000. B is larger, and its worst case could close the firm.',
        },
      },
      { say: 'Now a stress test. Pick one supplier and imagine it vanishes. The question is how many days the firm keeps running on what it has.' },
      {
        solve: {
          title: 'Cost of a stoppage',
          prompt: 'The line uses 300 units a day and has 9,000 on hand. The supplier is out for 40 days. Each day the line is stopped costs $8,000. What is the cost of the stoppage?',
          answer: 80000,
          unit: 'dollars',
          hints: [
            'Days of cover = 9,000 ÷ 300. Days stopped = 40 minus the cover.',
            '30 days of cover, so 10 days stopped. 10 × $8,000 = ?',
          ],
          solution: 'Cover = 9,000 ÷ 300 = 30 days. Stopped days = 40 − 30 = 10. Cost = 10 × $8,000 = $80,000.',
          after: 'Ten days stopped, $80,000. Ten more days of cover may well cost less than that to hold. That is the comparison to make.',
        },
      },
      { say: 'Notice that the answer came from two plain numbers, stock and daily use. You do not need a model for a stress test, only division.' },
      {
        say: 'The same arithmetic tells you the price of a fix. Compare what a backup costs a year with the expected loss it removes.',
        board: {
          title: 'Is the backup worth it?',
          lines: [
            'Backup cost a year against expected loss removed',
            'Example: $25,000 a year against a $12,000 expected loss',
            'On average the backup loses money, but the worst case is big',
            'Look for a cheaper step first: safety stock, a spare supplier',
          ],
        },
      },
      {
        check: {
          ask: 'A backup costs $25,000 a year. It cuts a $12,000 expected loss and removes a $240,000 worst case. What is a sound way to think?',
          replies: ['Reject it: $25,000 is more than $12,000', 'Buy it without thinking: backups always pay', 'Weigh whether the firm could survive the worst case, and look for a cheaper fix', 'Ignore the worst case: it is rare'],
          right: 2,
          why: 'Expected loss alone says no. But if $240,000 would hurt badly, the firm may pay for protection, or find a cheaper way such as more stock.',
        },
      },
      { say: 'Marcus keeps one for an importer. Come to the manifest desk and help him rank it.' },
      {
        lab: {
          title: 'Rank a risk register with Marcus',
          at: 2,
          intro: 'Come to the manifest desk. Marcus keeps a small risk register for an importer. Help him rank it.',
          steps: [
            {
              do: 'Read the register',
              see: 'Port strike: 20% a year, $50,000. Sole resin supplier burns down: 2%, $900,000. Ordering system hacked: 5%, $200,000. A truck runs late: 90%, $500.',
            },
            {
              do: 'Find the biggest average',
              ask: 'Which risk has the largest expected yearly loss?',
              replies: ['Port strike, $10,000', 'Resin supplier fire, $18,000', 'System hack, $10,000'],
              right: 1,
              why: '0.02 × $900,000 = $18,000, ahead of $10,000 for the strike and for the hack. A small chance of a big loss still tops the list.',
            },
            {
              do: 'Look past the average',
              ask: 'Marcus says the firm could not survive $900,000. What does that change?',
              replies: ['Nothing: the average is all that matters', 'The fire becomes the top priority whatever the average says', 'The late truck should go first'],
              right: 1,
              why: 'A loss the firm cannot survive is not just an average. It needs action, such as a second supplier, even if the yearly average looks modest.',
            },
            {
              do: 'Choose a cheap first step',
              ask: 'A second qualified resin supplier will take months. What can be done at once?',
              replies: ['Hope the plant stays safe', 'Raise safety stock of resin while the second supplier is qualified', 'Cancel the resin orders'],
              right: 1,
              why: 'Extra stock buys time right away. The long fix, a second source, goes on the action list with an owner and a date.',
            },
          ],
          record: 'In your own words: why can a rare risk outrank a common one?',
          after: 'Rank by average and by worst case, and put an owner and a date on every action.',
        },
      },
      {
        note: {
          prompt: 'Write three things that could go wrong in the supply of something you rely on each week, with a rough chance and cost of each.',
          example: 'Bus route stops: 10% a month, I lose a day of work…',
        },
      },
      { pause: PAUSE },
      { say: 'Unit 2 is done: you can map, measure, trade and size risk. Unit 3 takes you onto the job, where these ideas meet real forms and real emails.' },
    ],
    recap: [
      'A risk register lists each risk with its chance, its cost, the expected yearly loss, an owner and an action.',
      'Rank by expected loss and also by worst case, because a loss a firm cannot survive needs action either way.',
      'A stress test divides stock by daily use to find days of cover, then costs the days stopped.',
      'Compare a backup’s yearly cost with the loss it removes, and look for a cheaper step first.',
    ],
    words: [
      { term: 'risk register', means: 'a list of what could go wrong, how likely, how costly, who owns it and what to do' },
      { term: 'expected loss', means: 'the chance of a loss times its cost, as a long-run average' },
      { term: 'worst case', means: 'the largest loss a risk could cause in one event' },
      { term: 'stress test', means: 'imagining a failure and working out how long and how much it would hurt' },
      { term: 'days of cover', means: 'how many days the stock on hand would last at the daily use rate' },
    ],
    homework: {
      deed: 'Write a small risk register for one thing you depend on',
      how: '1. Pick one thing you rely on weekly, such as your phone service, your bus, or the store you buy groceries from. 2. List four ways its supply could fail. 3. For each, write a rough chance a year and what it would cost you in dollars or hours. 4. Work out expected loss for each and rank them. 5. Add one cheap action for the top risk. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'scm301-9',
    title: 'The late shipment: finding it and telling the customer',
    minutes: 13,
    goals: [
      'Follow a shipment through its paperwork: PO, shipping notice, bill of lading, tracking',
      'Say what you know, what you do not, and when you will know more',
      'Write a status message a customer can act on',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3: On the Job. Each lesson is one real case with real paperwork. Today: a late shipment and a customer who wants to know.',
        board: {
          title: 'SCM 301 · Lesson 9: The late shipment',
          lines: [
            'Find it: the paper trail',
            'Tell it: facts, a date, a next update',
            'Never promise what you do not know',
          ],
        },
      },
      { say: 'You work at a distributor, in customer service. An email arrives from Dana, a buyer at a bike shop chain: “Where is PO 4471? It was due Friday.”' },
      {
        say: 'Before you answer Dana, you find the shipment. Four documents tell the story, and every logistics office uses them in some form.',
        board: {
          title: 'The paper trail',
          lines: [
            'Purchase order (PO): what the customer ordered and when',
            'Advance ship notice (ASN): the shipper’s “it’s on its way”',
            'Bill of lading (BOL): the carrier’s receipt and contract',
            'Tracking: the carrier’s own status page or portal',
          ],
        },
      },
      { say: 'Why the bill of lading matters: the driver signs it at loading. It shows what the carrier says it took, so it settles who had the goods when.' },
      { say: 'In your order system, PO 4471 is 12 pallets of helmets due Friday. The ASN went out Wednesday. The bill of lading shows 12 pallets, signed Wednesday.' },
      {
        say: 'Now the carrier’s tracking. It says: arrived at the terminal Thursday, then “delayed, equipment,” and an estimated delivery of Tuesday.',
        board: {
          title: 'What you know, and what you do not',
          lines: [
            'Known: 12 pallets left Wednesday, reached the terminal Thursday',
            'Known: the carrier says the delay is equipment',
            'Estimate, not a fact: delivery Tuesday',
            'Unknown: whether Tuesday will hold',
          ],
        },
      },
      {
        check: {
          ask: 'Dana phones and asks, “So it arrives Tuesday, right?” What is the best answer?',
          replies: ['“Yes, Tuesday for sure.”', '“The carrier estimates Tuesday. I’ll confirm tomorrow morning and tell you.”', '“I can’t say anything until it arrives.”', '“Call the carrier, it’s their problem.”'],
          right: 1,
          why: 'Tuesday is the carrier’s estimate. Say so, then say when you will check again. A promise you cannot keep costs you the customer’s trust.',
        },
      },
      { say: 'That is the whole discipline of a status message. Lead with the facts, separate fact from estimate, and give a time for the next update.' },
      {
        say: 'A good status message answers the customer’s four questions, in this order. Keep it short. People read it between meetings.',
        board: {
          title: 'A good status message',
          lines: [
            '1. What happened: one plain line, no blame',
            '2. New date, and how sure we are',
            '3. What they can do: options, such as a split shipment',
            '4. When you will update them next',
          ],
        },
      },
      { say: 'Leave out “sorry for any inconvenience.” It sounds like a form letter. If an apology is due, say what you are sorry for in a plain sentence.' },
      {
        check: {
          ask: 'Which line belongs in a status message?',
          replies: ['“Per my last email, as previously stated.”', '“It’s the carrier’s fault.”', '“I’ll send you another update by noon tomorrow.”', '“Please be patient.”'],
          right: 2,
          why: 'A promised update time gives the customer something to plan around. Blame and vague pleas give them nothing to act on.',
        },
      },
      { say: 'One more rule: never change the story to protect yourself. If the delay was your warehouse’s mistake, say so. Customers forgive mistakes, not spin.' },
      { say: 'Come to the manifest desk. Marcus has the papers for PO 4471 on his desk, and we will go through them as you would on the job.' },
      {
        lab: {
          title: 'Follow the paper trail of PO 4471',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has the papers for PO 4471. Read them in order, as you would on the job.',
          steps: [
            {
              do: 'Open the purchase order',
              see: 'PO 4471 from Ridgeline Cycles: 12 pallets of helmets, due Friday. It is the customer’s order and the promise you are measured against.',
            },
            {
              do: 'Read the bill of lading',
              see: 'The BOL, signed by the driver on Wednesday: 12 pallets, sealed trailer. It is the carrier’s receipt for the goods and the contract to move them.',
            },
            {
              do: 'Check the carrier’s tracking',
              see: 'Wednesday: picked up. Thursday: at the terminal. Friday: “delayed, equipment.” Estimated delivery Tuesday.',
            },
            {
              do: 'Prove who had the pallets',
              ask: 'Which document shows the carrier took 12 pallets from your dock?',
              replies: ['The purchase order', 'The bill of lading', 'The tracking page'],
              right: 1,
              why: 'The driver’s signature on the bill of lading shows what the carrier received and when. The PO shows only what was ordered.',
            },
            {
              do: 'Plan the first words to Dana',
              ask: 'Dana calls Friday afternoon. What do you say first?',
              replies: ['“It will be there today.”', '“It’s late. Here is what I know, and when I’ll know more.”', '“The carrier lost it.”'],
              right: 1,
              why: 'Start with the truth you have, and a time for the next word. It stops the second and third phone calls.',
            },
          ],
          record: 'In your own words: which parts of the status are facts and which are estimates?',
          after: 'Facts first, estimates labelled, next update promised. That is the habit.',
        },
      },
      {
        code: {
          title: 'Write Dana’s status email',
          kind: 'write',
          prompt: 'Reply to Dana about PO 4471: 12 pallets of helmets due Friday. The carrier picked them up Wednesday and they reached its terminal Thursday. An equipment problem is delaying the truck, and the carrier now estimates Tuesday. Offer a partial shipment if she needs some sooner, and promise an update.',
          starter: 'Hi Dana, your order is late. Sorry for any inconvenience. We are working on it.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Names the PO, 4471', uses: '4471' },
            { name: 'Gives the carrier’s estimate, Tuesday', uses: 'Tuesday' },
            { name: 'Says what happened: the equipment problem', uses: 'equipment' },
            { name: 'Promises an update', uses: 'update' },
            { name: 'No form-letter phrases', lacks: 'inconvenience|per my last email|to whom it may concern', flags: 'i' },
          ],
          hints: [
            'Open with the PO and what happened in one plain line. Then the date, called an estimate.',
            'Offer a choice, such as shipping some pallets another way, and finish with when you will update her.',
          ],
          solution: 'Hi Dana,\n\nPO 4471, the 12 pallets of helmets due Friday, is delayed. The carrier picked it up Wednesday and it reached their terminal Thursday, but the truck for the last leg has an equipment problem.\n\nThe carrier now estimates delivery on Tuesday. That is their estimate, not a promise, and I will confirm it with them tomorrow morning.\n\nIf you need helmets sooner, we can ship part of the order by a different carrier. Tell me how many pallets matter most.\n\nI will send you an update by noon tomorrow either way.\n\nThank you,\nSam',
          review: 'The email should lead with the facts, mark Tuesday as an estimate, offer a real option, promise an update time, and avoid blame and form-letter phrases.',
          after: 'That is a message a buyer can plan around, and it took four short paragraphs.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new coworker why you tell a customer “the carrier estimates Tuesday” and not “it arrives Tuesday.”',
          look: ['estimate', 'promise', 'trust', 'carrier'],
          model: 'Tuesday is the carrier’s guess, not something I control. If I promise it and it slips, the customer stops trusting me. Saying estimate, plus when I will check again, stays honest.',
        },
      },
      { pause: PAUSE },
      { say: 'Customers rarely mind a delay they hear about early. They mind surprises. Next: the weekly numbers that warn you before the customer does.' },
    ],
    recap: [
      'Find a late shipment through its paper trail: the PO, the ship notice, the bill of lading and the carrier’s tracking.',
      'The bill of lading is the carrier’s receipt and contract. It shows what the carrier took and when.',
      'A good status message gives what happened, the new date and how sure it is, the options, and when you will update next.',
      'Say estimate when it is an estimate, never blame, and never change the story to protect yourself.',
    ],
    words: [
      { term: 'purchase order', means: 'the buyer’s order, listing what is wanted, how much and when' },
      { term: 'advance ship notice', means: 'a message from the shipper that an order has left, often called an ASN' },
      { term: 'bill of lading', means: 'the carrier’s receipt for goods taken and the contract to move them' },
      { term: 'carrier', means: 'the company that moves the goods, such as a trucking or shipping line' },
      { term: 'status message', means: 'a short update to a customer on where an order stands' },
    ],
    homework: {
      deed: 'Write a status message for a real delayed or tracked order',
      how: '1. Pick a package you are waiting for or got late in the past. 2. Write down the order date, the promised date, and every tracking update with its date. 3. Write a 70 to 120 word message you would send a customer in that situation: what happened, the new date marked as an estimate, one option, and when you will update. 4. Read it as the customer. Cut anything that sounds like a form letter. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'scm301-10',
    title: 'The weekly scorecard, built in a spreadsheet',
    minutes: 13,
    goals: [
      'Build on-time, fill and perfect-order measures from an order export',
      'Clean the data and write down the definitions you used',
      'Report the result in a few clear sentences to a manager',
    ],
    steps: [
      {
        say: 'On the job, scorecards live in spreadsheets: Excel or Google Sheets. Today you do what a junior analyst does every Monday morning.',
        board: {
          title: 'SCM 301 · Lesson 10: The weekly scorecard',
          lines: [
            'The request, and the export',
            'Clean it, then count it',
            'Write down your definitions, then report',
          ],
        },
      },
      { say: 'The case: Priya, the operations manager, writes, “Can I have last week’s on-time and fill rates by Monday?” The warehouse system gives you an export.' },
      {
        say: 'Always begin the same way. Keep one untouched copy of the export, and work on a second tab. If a number is questioned, you can start again.',
        board: {
          title: 'A safe way to work in a sheet',
          lines: [
            'Tab 1: the raw export. Never edit it',
            'Tab 2: your working copy, with helper columns',
            'Tab 3: the summary a manager reads',
            'A notes cell: every definition you used',
          ],
        },
      },
      { say: 'Each row is one order. After its number and customer come promised (C), delivered (D), ordered (E) and shipped (F). You add helper columns.' },
      {
        say: 'A helper column turns each row into a 1 or a 0. Then a total or an average gives you the rate. The formulas are plain.',
        board: {
          title: 'Helper columns',
          lines: [
            'OnTime: =IF(D2<=C2,1,0)  delivered on or before promised',
            'Complete: =IF(F2>=E2,1,0)  shipped at least what was ordered',
            'Perfect: =G2*H2  both tests passed',
            'Rate: =AVERAGE(G2:G401) or =SUM(G2:G401)/COUNT(G2:G401)',
          ],
        },
      },
      { say: 'The trick is simple. A test passed is a 1, a test failed is a 0, and an average of ones and zeros is exactly a percentage.' },
      { say: 'Do one by hand first. A spreadsheet only does what you tell it, so know the answer to a small case before you trust a formula on four hundred rows.' },
      {
        solve: {
          title: 'The perfect-order rate by hand',
          prompt: 'Five orders (promised, delivered, ordered, shipped): A1 Mon, Mon, 100, 100. A2 Tue, Wed, 50, 50. A3 Wed, Wed, 80, 60. A4 Thu, Thu, 40, 40. A5 Fri, Fri, 30, 30. What percent were perfect?',
          answer: 60,
          unit: '%',
          hints: [
            'A perfect order is on time and complete. Check each row for both.',
            'A2 was a day late. A3 shipped 60 of 80. A1, A4 and A5 pass both. That is 3 of 5.',
          ],
          solution: 'A1, A4 and A5 are on time and complete. A2 delivered a day late. A3 shipped 60 of 80 units. So 3 of 5 orders were perfect, which is 60%.',
          after: 'Sixty percent. A single formula over these rows should give the same number. If it does not, the formula is wrong.',
        },
      },
      {
        solve: {
          title: 'Unit fill rate on the same five',
          prompt: 'Same five orders. Units ordered: 100, 50, 80, 40, 30. Units shipped: 100, 50, 60, 40, 30. What is the unit fill rate, as a percent to one decimal?',
          answer: 93.3,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Add the shipped units and the ordered units separately.',
            'Shipped 280, ordered 300. 280 ÷ 300 = ?',
          ],
          solution: 'Shipped: 100 + 50 + 60 + 40 + 30 = 280. Ordered: 100 + 50 + 80 + 40 + 30 = 300. 280 ÷ 300 = 0.933, or 93.3%.',
          after: 'Notice that the unit fill rate is 93.3% while only 60% of orders were perfect. They answer different questions.',
        },
      },
      { say: 'Two measures, two stories. Perfect orders count happy customers, and unit fill counts how much of what they wanted arrived. Report both.' },
      {
        check: {
          ask: 'One order in the export has a blank delivered date. The order has not been delivered yet. What is the safest way to handle it?',
          replies: ['Count it as on time', 'Count it as late', 'Leave it out of the rate and say how many orders are still open', 'Fill in the promised date'],
          right: 2,
          why: 'Counting it either way invents a fact. A blank cell reads as zero, so D2<=C2 would call it on time. Take open orders out, and say how many there are.',
        },
      },
      { say: 'Real exports are messy: duplicate rows, blank cells, and dates the sheet reads as text. Analysts look for these before counting.' },
      {
        say: 'Three quick checks before any count. They take two minutes and have saved many a Monday.',
        board: {
          title: 'Check the data before you count',
          lines: [
            'Duplicates: does one order number appear twice?',
            'Blanks: which cells are empty, and why?',
            'Dates: do they right-align, as real dates do?',
            'Totals: does the row count match the system’s?',
          ],
        },
      },
      {
        check: {
          ask: 'A column of dates is left-aligned in your sheet. What does that usually mean?',
          replies: ['The dates are especially accurate', 'The sheet is reading them as text, so comparing them may give wrong answers', 'The dates are in the future', 'Nothing important'],
          right: 1,
          why: 'Real dates right-align. Text dates can sort and compare wrongly, so a formula like delivered ≤ promised may mislead. Convert them first.',
        },
      },
      { say: 'Come to the crates. Hadiza pulled this week’s export, and she warns me it is untidy. Let us clean it before we count anything.' },
      {
        lab: {
          title: 'Clean the export with Hadiza',
          at: 1,
          intro: 'Come to the crates. Hadiza has this week’s export open. It is untidy, so clean it before you count anything.',
          steps: [
            {
              do: 'Look over the export',
              see: 'The export has 412 rows. Two order numbers appear twice. Six delivered-date cells are blank, and the dates in column D are left-aligned text.',
            },
            {
              do: 'Deal with the repeats',
              ask: 'Two order numbers appear twice. What do you do first?',
              replies: ['Count both rows, since more orders look better', 'Check whether they are the same order entered twice, then count it once', 'Delete the first row of each'],
              right: 1,
              why: 'Look at the rows before you act. If they are the same order, count it once. If they are really two shipments, keep both and note it.',
            },
            {
              do: 'Handle the six blanks',
              ask: 'Six orders have no delivered date, because they are still on the road. How do you report?',
              replies: ['Count them late', 'Report on the delivered orders and say six are still open', 'Count them on time'],
              right: 1,
              why: 'The week’s rate is on delivered orders: 404 after removing the two duplicates and the six open ones. Say so, so nobody reads the rate as final.',
            },
            {
              do: 'Pick a definition',
              ask: 'Priya said “on time.” You decide it means delivered on or before the promised date. What next?',
              replies: ['Keep it in your head', 'Write the definition in your notes cell and in your message', 'Change it each week to fit the data'],
              right: 1,
              why: 'A rate means nothing without its definition. Writing it down lets the next analyst repeat your work exactly, and lets Priya challenge it.',
            },
          ],
          record: 'In your own words: why keep the raw export on a tab you never edit?',
          after: 'Clean, define, then count. That order is what makes a scorecard trustworthy.',
        },
      },
      {
        code: {
          title: 'Report the week to Priya',
          kind: 'write',
          prompt: 'Write Priya’s summary. Facts: 412 rows in the export; 2 were duplicates and 6 were still open, leaving 404 delivered orders. 364 were on time (90%). The unit fill rate was 96%. Of the 40 late orders, 28 came from delays at one carrier terminal. On time means delivered on or before the promised date.',
          starter: 'Hi Priya, here are the numbers for last week. They look pretty good overall.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Gives the on-time rate, 90%', uses: '90%' },
            { name: 'Gives the fill rate, 96%', uses: '96%' },
            { name: 'Says how many orders were counted, 404', uses: '404' },
            { name: 'Says what on time means', uses: 'on or before|defined|definition|means', flags: 'i' },
            { name: 'Mentions the open orders', uses: '\\b(6|six)\\b' },
          ],
          hints: [
            'Lead with the two rates and how many orders they are based on.',
            'Then name the main cause of the late orders, say what on time means, and mention the six that are still open.',
          ],
          solution: 'Hi Priya,\n\nLast week 404 delivered orders were counted. 90% were on time, and the unit fill rate was 96%. On time means delivered on or before the promised date.\n\nOf the 40 late orders, 28 came from delays at one carrier terminal. That is where I would look first.\n\nI removed two duplicate rows, and six orders were still on the road, so the rates cover delivered orders only. I will update them when those six arrive.\n\nThe working sheet is saved with the raw export beside it.\n\nBest,\nSam',
          review: 'A good summary leads with the numbers and the number of orders behind them, defines on time, names the main cause of lateness, and says what was left out and why.',
          after: 'Short, defined and honest. A manager can act on that.',
        },
      },
      {
        note: {
          prompt: 'Which one number would you put at the top of a weekly scorecard for something you care about, and what would you define about it?',
          example: 'Hours of sleep: nights with 7 or more hours. Defined as in bed asleep, not just in bed…',
        },
      },
      { pause: PAUSE },
      { say: 'A sheet, a few formulas and an honest note on what you counted. That is most of the job of a supply chain analyst.' },
    ],
    recap: [
      'Keep the raw export untouched, work on a copy, and write down every definition you use.',
      'Helper columns turn each row into a 1 or 0, and an average or a sum gives the rate.',
      'Check for duplicates, blanks, text dates and totals before you count.',
      'Report the rate with the number of orders behind it, the cause you found, and what you left out.',
    ],
    words: [
      { term: 'export', means: 'a file of rows pulled out of a company’s system, often a CSV' },
      { term: 'helper column', means: 'an extra column that tests each row so you can total it' },
      { term: 'duplicate', means: 'a row that repeats another, often the same order entered twice' },
      { term: 'definition', means: 'the exact rule you used to count something, written down' },
      { term: 'scorecard', means: 'a short report of the measures a manager follows' },
    ],
    homework: {
      deed: 'Build a small scorecard in a spreadsheet from your own data',
      how: '1. Choose five to ten rows of data you already have, such as past deliveries (promised date, arrived date) or a week of your own habit log. 2. In Google Sheets or Excel, put them on one tab and leave it untouched. 3. Copy to a second tab and add a helper column with an IF formula, then work out the rate. 4. Write the definition in a notes cell. 5. Write two sentences reporting the result. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'scm301-11',
    title: 'Receiving the truck: counts, damage and claims',
    minutes: 13,
    goals: [
      'Receive a delivery against its paperwork, counting before you sign',
      'Note shortages and damage on the receipt and set damaged goods apart',
      'Say what a shortage is worth and what happens at the three-way match',
    ],
    steps: [
      {
        say: 'Receiving is where a chain’s paperwork meets the real boxes. Today you stand on the dock, as the receiving clerk, with a truck backed up to the door.',
        board: {
          title: 'SCM 301 · Lesson 11: Receiving the truck',
          lines: [
            'Count what is actually on the truck',
            'Write exceptions on the receipt before you sign',
            'Set damaged goods apart, then tell purchasing',
          ],
        },
      },
      { say: 'The case: a truck brings canned tomatoes. The order is 20 pallets of 60 cases at $18 a case. The driver hands you the bill of lading and a clipboard.' },
      {
        say: 'There is a sequence, and good clerks do it the same way every time. The order protects the company from signing for what it did not get.',
        board: {
          title: 'Receiving, step by step',
          lines: [
            '1. Check the seal number against the bill of lading',
            '2. Count pallets and cases, ideally a blind count',
            '3. Look over the goods for damage, wet, leaks, torn wrap',
            '4. Note every exception on the receipt, then sign',
            '5. Scan into the system and set damaged goods apart',
          ],
        },
      },
      { say: 'A blind count means you count first, before you look at the number on the paper. It stops you from seeing what you expect to see.' },
      {
        check: {
          ask: 'What does a blind count mean?',
          replies: ['Counting with the lights off', 'Counting what arrived before you look at the quantity on the paperwork', 'Letting the driver count', 'Counting only damaged goods'],
          right: 1,
          why: 'You count first, then compare to the paper. If you read the paper first, a tired mind tends to confirm it.',
        },
      },
      { say: 'Now the part that costs money when it goes wrong. The driver says, “Just sign, I’m running late.” Your signature says what you received.' },
      {
        say: 'Signing clean, with no notes, tells the carrier everything arrived fine, and later claims get much harder. Write the problem down before you sign.',
        board: {
          title: 'The exception note',
          lines: [
            'Say what: “19 of 20 pallets received, 1 short”',
            'Say the damage: “3 cases crushed, pallet 7”',
            'Take photographs of the pallet and the damage',
            'Sign, and keep your copy of the receipt',
          ],
        },
      },
      {
        check: {
          ask: 'A pallet’s corner is crushed and cases leak. The driver is in a hurry. What should you do?',
          replies: ['Sign clean and report it tomorrow', 'Refuse every pallet', 'Write the damage on the receipt, photograph it, then sign', 'Throw the cases away quietly'],
          right: 2,
          why: 'A written note on the receipt, with photos, is your evidence. Signing clean can weaken a later claim, and throwing the goods away destroys the proof.',
        },
      },
      {
        say: 'Who pays depends on the shipping terms, the contract and who owned the goods in transit. That is for purchasing. Your job is the evidence.',
        board: {
          title: 'Your job and not your job',
          lines: [
            'Your job: an honest count and a written note',
            'Your job: photos, and damaged goods set apart',
            'Not your job: deciding who is at fault',
            'Claims have deadlines, so report at once',
          ],
        },
      },
      { say: 'Damaged goods are set apart and tagged. This matters most for food and medicine, since a damaged case back on the shelf can harm a customer.' },
      {
        solve: {
          title: 'What the shortage is worth',
          prompt: 'The PO was 20 pallets of 60 cases at $18 a case. The truck brought 19 pallets, and 3 cases on one pallet were crushed and cannot be sold. What is the value of the cases missing or damaged?',
          answer: 1134,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'One pallet is missing: how many cases? Add the 3 crushed ones.',
            '60 + 3 = 63 cases. 63 × $18 = ?',
          ],
          solution: 'One missing pallet is 60 cases, plus 3 crushed cases is 63 cases. 63 × $18 = $1,134. The good cases that arrived number 1,137.',
          after: '$1,134, backed by a count, a note and photos. That is a claim someone can pay.',
        },
      },
      { say: 'Once received, goods are scanned into the warehouse management system, the WMS. The scan makes the computer’s stock match the shelves.' },
      { say: 'Then the paperwork meets accounting. The three-way match compares the PO, your receiving record and the supplier’s invoice before anyone pays.' },
      { say: 'Hadiza is on the dock with a truck of tomatoes. Come to the crates and receive it with her, from the seal to the scan.' },
      {
        lab: {
          title: 'Receive the truck of tomatoes',
          at: 1,
          intro: 'Come to the crates and pallets. Hadiza has a truck at the door. Receive it from the seal to the scan.',
          steps: [
            {
              do: 'Check the seal',
              see: 'Hadiza breaks the seal in front of the driver. Its number matches the bill of lading. That shows the trailer was not opened in transit.',
            },
            {
              do: 'Count the pallets',
              ask: 'You count 19 pallets. The bill of lading says 20. What goes on the receipt?',
              replies: ['20 pallets received', '19 of 20 pallets received, 1 short', 'Nothing yet'],
              right: 1,
              why: 'Write exactly what you counted, and the shortfall. The receipt records the truth, not the plan.',
            },
            {
              do: 'Inspect the pallets',
              see: 'One pallet’s bottom layer has three crushed cases leaking juice. The wrap is torn at one corner. Hadiza photographs the pallet.',
            },
            {
              do: 'Deal with the crushed cases',
              ask: 'Where do the crushed cases go?',
              replies: ['Back on the rack with the rest', 'Set apart, tagged and photographed', 'Into the trash with no record'],
              right: 1,
              why: 'Set apart so they cannot be shipped by mistake, and kept long enough to be inspected for the claim.',
            },
            {
              do: 'Scan into the system',
              see: 'The scanner records 19 pallets and 1,137 good cases. Purchasing’s screen now shows 63 cases short of the order.',
            },
            {
              do: 'Predict the match',
              ask: 'The supplier’s invoice is for the full 1,200 cases. What should happen at the three-way match?',
              replies: ['The invoice is paid in full', 'Payment is held until the shortage is settled with the supplier', 'The receiving record is changed to 1,200'],
              right: 1,
              why: 'The match finds the mismatch. Payment waits, and purchasing settles it with the supplier. Changing the record to fit the invoice would be falsifying it.',
            },
          ],
          record: 'In your own words: what makes your receiving note useful as evidence?',
          after: 'An honest count and a written note. Everyone downstream depends on them.',
        },
      },
      {
        note: {
          prompt: 'Write the exact words you would put on the receipt for this truck: the shortage, the damage and where it was.',
          example: '19 of 20 pallets received, 1 short. Pallet 7: 3 cases crushed, leaking…',
        },
      },
      { pause: PAUSE },
      { say: 'The dock is the last place a mistake can be caught cheaply. Next: what to do when the problem is bigger than a few cases.' },
    ],
    recap: [
      'Receive in order: check the seal, count blind, inspect, write exceptions on the receipt, then sign and scan.',
      'Signing clean with no note weakens a later claim, so write the shortage and damage before you sign.',
      'Set damaged goods apart and keep photos. Who pays depends on the contract and is for purchasing to settle.',
      'The three-way match holds payment when the receiving record and the invoice disagree.',
    ],
    words: [
      { term: 'receiving', means: 'checking and recording goods when they arrive at a dock' },
      { term: 'blind count', means: 'counting the goods before looking at the quantity on the paperwork' },
      { term: 'exception', means: 'anything that differs from the order, such as a shortage or damage' },
      { term: 'claim', means: 'a request to a carrier or supplier to pay for goods lost or damaged' },
      { term: 'warehouse management system', means: 'software that tracks stock and where it sits, called a WMS' },
    ],
    homework: {
      deed: 'Receive a delivery like a clerk: count, check, note',
      how: '1. The next time a package or grocery delivery arrives at your home, count the items before you look at the packing slip or receipt. 2. Compare with the paper and write any difference. 3. Inspect for damage and take a photo of anything wrong. 4. If everything matches, write that. 5. Write the two-line note a receiving clerk would write. Keep the page and photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'scm301-12',
    title: 'Traceability, recalls and doing right by the chain',
    minutes: 13,
    goals: [
      'Trace a lot forward through a chain and find where it is now',
      'Run the three moves of a recall: hold, locate, notify',
      'Say what honest and responsible work looks like when a chain has a problem',
    ],
    steps: [
      {
        say: 'Some of the most important chain work happens on the worst day. A product may be unsafe, and the firm must find every unit fast. That is traceability.',
        board: {
          title: 'SCM 301 · Lesson 12: Traceability and recalls',
          lines: [
            'Lots and records: knowing where it went',
            'Hold, locate, notify',
            'Honest and responsible work',
          ],
        },
      },
      { say: 'The case: a supplier calls. Frozen spinach from lot L2417 may be contaminated. You work in quality at a food distributor. Where do you start?' },
      {
        say: 'You start with the lot number. Every case is printed with a code that says which batch it came from. Without it, you could only recall everything.',
        board: {
          title: 'Traceability',
          lines: [
            'Lot number: a code for one batch of one product',
            'One step back: who supplied this lot to us',
            'One step forward: who we shipped it to',
            'Records kept for both: receiving and shipping by lot',
          ],
        },
      },
      { say: 'A firm with good records finds the affected units in hours. A firm with poor ones may have to pull a whole product line and warn the public.' },
      {
        say: 'A recall always runs in the same three moves, and the first one happens before you know the full picture.',
        board: {
          title: 'The three moves',
          lines: [
            '1. Hold: stop shipping the lot, today',
            '2. Locate: where is every case, in our hands or sold on',
            '3. Notify: tell the next link in the chain, and regulators',
            'Keep a written log of every step and time',
          ],
        },
      },
      {
        check: {
          ask: 'You learn lot L2417 may be unsafe, but you are not sure yet. What is the first move?',
          replies: ['Wait for lab results before doing anything', 'Hold the lot so no more of it ships', 'Tell customers nothing is wrong', 'Throw the lot away without records'],
          right: 1,
          why: 'Holding costs a little and protects people. You can release the lot later if the tests are clear. Waiting can send more unsafe goods out.',
        },
      },
      { say: 'Who must be told depends on the product. In the U.S., the FDA oversees most food, the USDA meat and poultry, and the CPSC most consumer goods.' },
      { say: 'Now locate. The lot was 4,800 cases. Some never left the plant, some sit in your two distribution centers, and some went on to stores.' },
      {
        solve: {
          title: 'Where is the lot now?',
          prompt: 'Lot L2417: 4,800 cases. 1,000 never left the plant. North DC received 2,000 and sent 1,300 on to stores. South DC received 1,800 and sent 1,100 on to stores. How many cases are in stores?',
          answer: 2400,
          unit: 'cases',
          hints: [
            'Stores received what the two DCs sent on. Add the two numbers.',
            '1,300 + 1,100 = ?',
          ],
          solution: 'Stores received 1,300 from North and 1,100 from South, so 2,400 cases. Check: 1,000 + 2,000 + 1,800 = 4,800, the whole lot.',
          after: '2,400 cases in stores, out of the firm’s hands. Those are the ones that need a notice.',
        },
      },
      {
        solve: {
          title: 'What you can pull yourself',
          prompt: 'Same lot. How many cases of L2417 are still inside the two distribution centers, North and South, now?',
          answer: 1400,
          unit: 'cases',
          hints: [
            'North holds 2,000 minus what it sent on. South holds 1,800 minus what it sent on.',
            '(2,000 − 1,300) + (1,800 − 1,100) = ?',
          ],
          solution: 'North: 2,000 − 1,300 = 700. South: 1,800 − 1,100 = 700. Together 1,400 cases are in the DCs, plus 1,000 still at the plant.',
          after: 'That is 2,400 cases the firm can lock down at once.',
        },
      },
      { say: 'Notice what you are not doing yet: deciding fault. Traceability is about finding goods fast. Blame and cost are sorted out afterward.' },
      {
        say: 'Notify means a clear written notice to your customers. It has to be easy to act on, because the person reading it is busy and may be nervous.',
        board: {
          title: 'A recall notice',
          lines: [
            'Name the product and the exact lot',
            'Say what to do: stop selling, set aside, do not discard',
            'Say who to contact, with a phone number',
            'No reassurance you cannot back up',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in a recall notice?',
          replies: ['“This is probably nothing to worry about.”', '“Please remove lot L2417 from sale and set it aside.”', '“Do what you think is best.”', '“We will explain more when we feel like it.”'],
          right: 1,
          why: 'Name the lot and the action. Reassurance you cannot support can lead people to keep selling an unsafe product.',
        },
      },
      {
        say: 'There is a quieter side to this work: doing right by people along the chain. Firms are expected to know who makes their goods, and how.',
        board: {
          title: 'Doing right by the chain',
          lines: [
            'Know your tier 1, and ask about tiers 2 and 3',
            'Audits and a supplier code of conduct, followed up',
            'U.S. Customs can detain goods tied to forced labor',
            'Report problems early, and never hide a defect',
          ],
        },
      },
      { say: 'Many firms have an ethics line where anyone can report a problem. If you see something unsafe or dishonest, say so early. It costs less than later.' },
      {
        lab: {
          title: 'Trace lot L2417 on the table',
          at: 0,
          intro: 'Come to the demonstration table. The recall is laid out as a map: the plant, two distribution centers and the stores.',
          steps: [
            {
              do: 'Read the map',
              see: 'Lot L2417 starts at the plant. Arrows go to North DC and South DC, and from each DC to a row of stores. Each arrow has a case count.',
            },
            {
              do: 'Pick the records',
              ask: 'Which record tells you which stores got cases from North DC?',
              replies: ['The employee schedule', 'The quarterly sales report', 'The shipping records by lot'],
              right: 2,
              why: 'Shipping records by lot show where each lot went. That is exactly why firms keep them.',
            },
            {
              do: 'Make the first call',
              ask: 'Store 14 says they have already sold half of what they got. What do you ask them?',
              replies: ['Nothing, it is too late', 'How many are left, and whether they can tell which customers bought some', 'Tell them not to worry'],
              right: 1,
              why: 'Find what is still on the shelf and ask whether buyers can be warned, for example through loyalty card records. Sold units still matter.',
            },
            {
              do: 'Log it',
              see: 'Hadiza writes in the log: hold placed 9:10, DC counts done 11:30, store notices sent 13:00. Each line has a time and a name.',
            },
          ],
          record: 'In your own words: why does the log matter after the recall is over?',
          after: 'Hold, locate, notify, and write it all down. That is how a recall stays small.',
        },
      },
      {
        code: {
          title: 'Write the notice to the stores',
          kind: 'write',
          prompt: 'Write a notice to the store managers. Product: frozen spinach, lot L2417, which may be contaminated. They must stop selling it and set it aside without throwing it away. Give a phone number: 555-0142. Do not reassure them beyond what you know.',
          starter: 'Hello stores, there is a small issue with some spinach. It is probably nothing to worry about.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Names the lot, L2417', uses: 'L2417' },
            { name: 'Says to stop selling or remove it', uses: 'stop selling|remove|pull', flags: 'i' },
            { name: 'Says who to call', uses: '555-0142' },
            { name: 'Says not to throw it away', uses: 'do not (throw|discard)|don.t (throw|discard)|set aside|set it aside', flags: 'i' },
            { name: 'No empty reassurance', lacks: 'nothing to worry|probably (nothing|fine|safe)|no risk', flags: 'i' },
          ],
          hints: [
            'Open with the product, the lot and what you want done, in the first two lines.',
            'Say to set it aside and not discard it, give the phone number, and leave out reassurance.',
          ],
          solution: 'To all store managers:\n\nPlease stop selling frozen spinach from lot L2417 today. The supplier has told us it may be contaminated, and we are treating it as unsafe until tests say otherwise.\n\nRemove every case from the shelves and freezers, check for the lot number printed on the case, and set it aside. Do not throw it away yet. We need a count of what you have.\n\nCall us at 555-0142 with the number of cases on hand and the number sold. We will update you as soon as we learn more.\n\nThank you for acting quickly.',
          review: 'A good notice names the lot, tells the reader exactly what to do, says not to discard, gives a phone number, and does not reassure beyond what is known.',
          after: 'Plain, specific and easy to act on. That is what a recall notice is for.',
        },
      },
      {
        explain: {
          ask: 'Explain why a firm holds a lot first and asks questions afterward when a recall may be needed.',
          look: ['hold', 'safe', 'cost', 'release'],
          model: 'Holding a lot costs a little and can be undone if the tests are clear. Waiting may send unsafe goods to customers, which cannot be undone. So hold first, then find out.',
        },
      },
      { pause: PAUSE },
      { say: 'You now know how supply chain people work on an ordinary day and a bad one. In Unit 4 you build something of your own to keep.' },
    ],
    recap: [
      'A lot number lets a firm trace goods one step back to the supplier and one step forward to every customer.',
      'A recall runs in three moves: hold the lot, locate every case, notify the next link, and log each step.',
      'A recall notice names the product and lot, says what to do and whom to call, and avoids reassurance it cannot support.',
      'Responsible work means knowing your suppliers, following up on audits, and reporting problems early and honestly.',
    ],
    words: [
      { term: 'lot number', means: 'a code printed on goods that names the batch they came from' },
      { term: 'traceability', means: 'the ability to follow goods back to their source and forward to every customer' },
      { term: 'recall', means: 'a request to stop using or selling a product and send it back, often for safety' },
      { term: 'hold', means: 'stopping a lot from shipping or being used until it is cleared' },
      { term: 'code of conduct', means: 'a firm’s written rules for how its suppliers must treat workers and the environment' },
    ],
    homework: {
      deed: 'Trace a lot code on something in your own home',
      how: '1. In your kitchen or home, find three products with a lot, batch or best-by code printed on them. 2. Write each code and the product. 3. Pick one product and, using only what is on its label and the maker’s website, write down who made it and where. 4. Look up how the maker says to report a problem or check recalls. 5. Write two sentences on what you could and could not trace. Do not open or test anything.',
      link: 'https://www.recalls.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'scm301-13',
    title: 'Your project: plan a supply chain brief',
    minutes: 12,
    goals: [
      'Choose one product that makes a good project and ask one clear question about its chain',
      'List sources and label every fact as confirmed, inferred or unknown',
      'Write a short plan for the four sittings of the project',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4: Your Project. For four lessons you build one real thing, in your own life, that you can keep and show. Today you plan it.',
        board: {
          title: 'SCM 301 · Lesson 13: Plan your brief',
          lines: [
            'One product, one question, two pages',
            'Sources, and what is a fact',
            'Four sittings: plan, build, test, finish',
          ],
        },
      },
      {
        say: 'The project is a supply chain brief: two pages on one product you use. It is the kind of thing an analyst hands a manager.',
        board: {
          title: 'The project',
          lines: [
            'A two-page brief on ONE product you use',
            'Page 1: the chain map and the numbers',
            'Page 2: the risks and one recommendation',
            'Built from public facts and your own order history',
          ],
        },
      },
      { say: 'Every step uses what you have learned: mapping, lead time, scorecard measures, risk. Nothing new to buy, and nothing to ask anyone for permission.' },
      {
        say: 'Choosing the product is half the battle. A good one lets you find real facts and real data. A poor one leaves you guessing.',
        board: {
          title: 'Choosing the product',
          lines: [
            'A physical product with a label or a clear maker',
            'Bought more than once, so you have order history',
            'The seller says something public about where it is made',
            'Not too complicated: a bag of coffee beats a car',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best product for this project?',
          replies: ['A song you stream', 'A bag of coffee beans you have ordered online five times', 'A friend’s secret recipe', 'Something you saw once in a shop'],
          right: 1,
          why: 'Coffee is physical, has a label and a seller’s site, and five orders give you real delivery data. The others offer little to trace or measure.',
        },
      },
      {
        say: 'Next, a question. A brief that tries to say everything says nothing. A brief answers one question, so choose one you could actually answer.',
        board: {
          title: 'A brief answers a question',
          lines: [
            'Weak: “Tell me about my coffee’s supply chain.”',
            'Strong: “How long does my coffee take, and what could break it?”',
            'A good question can be answered with numbers',
          ],
        },
      },
      { say: 'Then sources. Use the label, the maker’s site, the seller’s shipping page, an annual report if the seller is public, news, and your own order emails.' },
      { say: 'Give yourself a rule: if you cannot find a fact in ten minutes, tag it unknown and move on. Perfect information is not the goal.' },
      {
        say: 'This is the rule that makes a brief honest. Every fact gets one of three tags, so the reader knows how far to trust it.',
        board: {
          title: 'Facts, guesses and unknowns',
          lines: [
            'Confirmed: a named source says so, and you note it',
            'Inferred: a fair guess from clues, and you say why',
            'Unknown: you could not find it, and you say what would help',
            'Never present a guess as a fact',
          ],
        },
      },
      {
        check: {
          ask: 'The company’s site never names its factory. You think it is in the country on the label. How do you write it?',
          replies: ['“The factory is in that country.”', '“Inferred: probably in that country, from the label’s origin mark.”', 'Leave the stop off the map', 'Pick a factory you have heard of'],
          right: 1,
          why: 'A guess with its reason is honest and useful. A flat claim could be wrong, and leaving it out hides a real gap in the chain.',
        },
      },
      { say: 'Stay on safe, legal ground: public information and your own accounts only. Do not pose as someone else to get facts, or copy private documents.' },
      {
        say: 'Four sittings, one for each lesson. Each one has real homework, and each homework is a piece of the brief. By the end you hold the whole thing.',
        board: {
          title: 'The four sittings',
          lines: [
            'Lesson 13: plan it (today)',
            'Lesson 14: build the map and measure your orders',
            'Lesson 15: test it, stress it, improve it',
            'Lesson 16: finish it, show it, name it on a résumé',
          ],
        },
      },
      { say: 'Keep each sitting short, 20 to 40 minutes. A project done in four small pieces is a project that gets done.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in your own words: the product you chose, the one question your brief will answer (end it with a question mark), the sources you will use, and the order history you will measure.',
          starter: 'I will study something and write about it.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Asks one clear question', uses: '\\?' },
            { name: 'Names the sources', uses: 'source|label|website|site|report', flags: 'i' },
            { name: 'Mentions past orders', uses: 'order', flags: 'i' },
            { name: 'Says the brief is two pages', uses: 'two pages|two-page|2 pages|2-page', flags: 'i' },
          ],
          hints: [
            'Start with the product, then write the question as a real question, with a question mark.',
            'Say where the facts will come from, mention your past orders, and say the brief will be two pages.',
          ],
          solution: 'My product is a bag of coffee beans that I have ordered online six times. My question is: how long does it take to reach me, and what could break that chain? I will use the label, the roaster’s website and shipping page, news about the origin country, and my own order emails. I will measure delivery time on my past orders. I will tag every fact as confirmed, inferred or unknown. The result will be a two-page brief with a map, a table of numbers, four risks and one recommendation.',
          review: 'A good plan names one product, asks one answerable question, lists real sources and the order data, and says the brief is two pages.',
          after: 'That plan is clear enough to start tomorrow, and it fits on half a page.',
        },
      },
      {
        note: {
          prompt: 'List three products you could use and note, for each, whether it has a label, a public maker and past orders. Circle the best one.',
          example: 'Coffee beans: label yes, roaster’s site yes, six orders. Circle.',
        },
      },
      { pause: PAUSE },
      { say: 'A clear question and honest tags will carry the whole project. Next time, we build the map and measure your own orders.' },
    ],
    recap: [
      'Choose one physical product you use, with a label, a public maker and past orders you can measure.',
      'A brief answers one question that can be answered with numbers.',
      'Tag every fact confirmed, inferred or unknown, and never present a guess as a fact.',
      'Use only public information and your own accounts, and plan the project in four short sittings.',
    ],
    words: [
      { term: 'brief', means: 'a short report that answers one question for a reader who must decide something' },
      { term: 'source', means: 'where a fact comes from, such as a label, a website or an order email' },
      { term: 'confirmed', means: 'a fact that a named source states directly' },
      { term: 'inferred', means: 'a fair guess drawn from clues, marked as a guess with its reason' },
      { term: 'scope', means: 'what the project covers and what it leaves out' },
    ],
    homework: {
      deed: 'Pick your product and write your one-page project plan',
      how: '1. List three products you use and pick the best one: physical, labelled, with five or more past orders in your email. 2. Write your one question. 3. List five sources you will check and where each one is. 4. Count how many past orders you can find in email and note the dates. 5. Write a half-page plan: product, question, sources, four sittings. Save it as the first page of your project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'scm301-14',
    title: 'Your project: build the map and measure your orders',
    minutes: 13,
    goals: [
      'Build a chain map of your product with every fact tagged',
      'Measure delivery time from your own past orders',
      'Say what the numbers tell you and what they cannot',
    ],
    steps: [
      {
        say: 'This is the sitting where the project becomes real. You have a product and a question. Now you build the map and put numbers on it.',
        board: {
          title: 'SCM 301 · Lesson 14: Build and measure',
          lines: [
            'The map: stops, who, what, and the tag',
            'Your orders: promised and actual days',
            'Average, range and on-time rate',
          ],
        },
      },
      {
        say: 'Start with the map. Work from the label and the maker’s own site, and write what each stop does. Use the style from Lesson 5, with WORK and WAIT.',
        board: {
          title: 'Build the map',
          lines: [
            'List stops from raw material to your door, in order',
            'Write who runs each stop, if a source says',
            'Write what happens: makes, moves or waits',
            'Tag each stop: confirmed, inferred or unknown',
          ],
        },
      },
      { say: 'Aim for six to eight stops. Fewer and you have no map, more and you are guessing. Mark which stops are upstream and which downstream of the seller.' },
      {
        say: 'You will find gaps. Almost no firm publishes its whole chain. A gap is a finding, not a failure, so handle it the same way every time.',
        board: {
          title: 'Gaps are findings',
          lines: [
            'Tag the stop unknown',
            'Note what would fill it: a supplier list, a label, a record',
            'Never fill a gap with a guess dressed as a fact',
            'List your gaps on page 2 of the brief',
          ],
        },
      },
      { say: 'Your order history is the best data you will have. Nobody else holds it, and it measures the one part of the chain that touches you.' },
      {
        check: {
          ask: 'The seller’s page says roasted in Ohio, but not where the beans were grown. How do you map the farm?',
          replies: ['Skip it', 'Write the country on the bag’s label and tag it confirmed, with the label as source', 'Name a farm you read about once', 'Say the beans come from nowhere'],
          right: 1,
          why: 'A bag often names the country or region. That is a confirmed fact with a source. The farm itself may stay unknown, and you say so.',
        },
      },
      { say: 'Now the data. Open your email and find every past order of your product. Note the date ordered, the date promised, and the date it arrived.' },
      { say: 'Keep the table plain: one row an order, one column for each date or count. A plain table is easy to check, and checking is what makes it believable.' },
      {
        say: 'From those rows, three numbers tell a planner almost everything. You have already met each of them.',
        board: {
          title: 'Three numbers from your orders',
          lines: [
            'Average days: the total days ÷ the number of orders',
            'Range: shortest to longest, the spread',
            'On-time rate: orders on or before promised ÷ all orders',
            'Plan for the long end, not the average',
          ],
        },
      },
      {
        solve: {
          title: 'The average delivery time',
          prompt: 'A seller promised delivery in 5 days. Five of your orders arrived in 4, 6, 5, 9 and 6 days. What is the average delivery time?',
          answer: 6,
          unit: 'days',
          hints: [
            'Add the five numbers, then divide by 5.',
            '4 + 6 + 5 + 9 + 6 = 30. 30 ÷ 5 = ?',
          ],
          solution: '4 + 6 + 5 + 9 + 6 = 30 days across 5 orders. 30 ÷ 5 = 6 days. The range runs from 4 to 9 days.',
          after: 'Six days on average, against a promise of five.',
        },
      },
      {
        solve: {
          title: 'The on-time rate',
          prompt: 'Same five orders, promised in 5 days: they took 4, 6, 5, 9 and 6 days. An order is on time if it took 5 days or fewer. What is the on-time rate?',
          answer: 40,
          unit: '%',
          hints: [
            'Which orders took 5 days or fewer?',
            'Only the 4-day and the 5-day orders. That is 2 of 5.',
          ],
          solution: 'Orders of 4 and 5 days are on time, which is 2 orders. The 6, 9 and 6 day orders are late. 2 ÷ 5 = 40%.',
          after: 'Forty percent on time, though the average is only a day over. Averages hide the late ones.',
        },
      },
      {
        check: {
          ask: 'Your orders took 4 to 9 days, average 6. You need the item for a trip and must be sure to have it. How many days of delivery do you plan for?',
          replies: ['4, the best case', '6, the average', '9, the longest you have seen', '5, the promise'],
          right: 2,
          why: 'When being late is costly, plan for the long end of the range, not the average. The average will be beaten about half the time.',
        },
      },
      { say: 'Be careful about what five orders can show. They are a small sample, from one seller, in one season. They can suggest a pattern, not prove one.' },
      { say: 'Say that in the brief. A line like “based on five orders, so treat as a rough guide” makes your numbers more trustworthy, not less.' },
      { say: 'Hadiza has a labeled box on the dock, a real example of what you will see on your own products. Come over and read it with her.' },
      {
        lab: {
          title: 'Build a map from a label',
          at: 1,
          intro: 'Come to the crates. Hadiza has a labeled box. Read what it can tell you and what it cannot.',
          steps: [
            {
              do: 'Read the label',
              see: 'The box says: “Made in Portugal. Imported by Seabright Goods, Newark, NJ. Lot 24-117.” Hadiza notes that “made in” names a country, not a factory.',
            },
            {
              do: 'Sort what you can confirm',
              ask: 'Which of these can you confirm from the label alone?',
              replies: ['The country of origin and the importer', 'Who grew the raw materials', 'Which ship carried it'],
              right: 0,
              why: 'The label names the country and the importer. It says nothing about raw materials or the ship, which stay unknown until you find a source.',
            },
            {
              do: 'Check the importer’s site',
              see: 'The importer’s site says it ships from a New Jersey warehouse within two business days of an order. It names no factory.',
            },
            {
              do: 'Record the factory',
              ask: 'How should the map show the factory?',
              replies: ['Name one you have heard of', 'Unknown, with a note on what would confirm it', 'Leave the stop out'],
              right: 1,
              why: 'An honest unknown, plus how to find out (a supplier list, an import record), is a better map than a made-up name.',
            },
            {
              do: 'Mark a wait',
              ask: 'Which stop on this chain is most likely a WAIT?',
              replies: ['The truck from the warehouse to you', 'The goods sitting in the importer’s warehouse before shipping', 'The factory making the item'],
              right: 1,
              why: 'Goods sitting in a warehouse are waiting. The importer’s own page says two business days, so that wait is partly confirmed.',
            },
          ],
          record: 'In your own words: which parts of your product’s map are confirmed, and which are unknown?',
          after: 'A map with honest unknowns is worth more than a pretty one with guesses.',
        },
      },
      {
        explain: {
          ask: 'Explain why you would plan around the longest delivery time you have seen and not the average, when being late is costly.',
          look: ['average', 'longest', 'late', 'range'],
          model: 'The average is beaten about half the time, so planning on it means being late about half the time. Plan on the long end of the range when a miss hurts.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a map and numbers. Next time, we test them hard, because a brief is only as good as its weakest figure.' },
    ],
    recap: [
      'Build the map from the label and the maker’s own pages: six to eight stops, who does what, WORK or WAIT, and a tag on each.',
      'Mark gaps as unknown and say what would fill them. A gap is a finding.',
      'From past orders, work out the average, the range and the on-time rate.',
      'Plan for the long end of the range when late is costly, and say that a handful of orders is only a rough guide.',
    ],
    words: [
      { term: 'range', means: 'the gap between the shortest and the longest value' },
      { term: 'sample', means: 'the small set of orders or cases you actually measured' },
      { term: 'country of origin', means: 'the country named on a product label as where it was made' },
      { term: 'importer', means: 'the firm that brings goods into a country and often puts its name on them' },
      { term: 'on-time rate', means: 'the share of orders that arrived on or before the promised day' },
    ],
    homework: {
      deed: 'Build your chain map and measure at least five of your orders',
      how: '1. From your label and the maker’s site, list six to eight stops from raw material to your door, with who runs each if known. 2. Tag every stop confirmed, inferred or unknown, with its source. 3. In a sheet, list at least five past orders: date ordered, date promised, date arrived. 4. Work out the days for each, then the average, the range and the on-time rate. 5. Write two sentences on what the numbers say. Save the map and the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'scm301-15',
    title: 'Your project: test it, stress it, improve it',
    minutes: 13,
    goals: [
      'Check your numbers and sources the way a reviewer would',
      'Build a short risk list and size one risk in dollars or hours',
      'Turn your findings into one specific, costed recommendation',
    ],
    steps: [
      {
        say: 'A first draft is never the brief. Today you attack your own work, find the weak figures, size the risks, and decide what you would actually recommend.',
        board: {
          title: 'SCM 301 · Lesson 15: Test, stress, improve',
          lines: [
            'Check the numbers and the sources',
            'A short risk list, sized',
            'One specific recommendation',
          ],
        },
      },
      { say: 'Take your time with this part. A mistake you find today costs a minute. The same mistake found by your reader costs you their trust.' },
      {
        say: 'Start with a reviewer’s checklist. Five questions, asked in order, catch most of the mistakes in a first draft.',
        board: {
          title: 'Check your own work',
          lines: [
            '1. Recompute every number from the raw data',
            '2. Does every fact have a tag and a source?',
            '3. Are guesses labelled as guesses?',
            '4. Does the map add up to the lead time?',
            '5. Does each claim answer your question?',
          ],
        },
      },
      { say: 'Number one is the one people skip. Redo every calculation from the raw rows. If your average changes, you found a mistake before your reader did.' },
      {
        check: {
          ask: 'Your draft says “on-time rate 80%” but the raw rows show 2 of 5 orders on time. What do you do?',
          replies: ['Keep 80%, it looks better', 'Recompute from the rows, correct it to 40%, and check the other numbers too', 'Delete the on-time rate', 'Round it to 50%'],
          right: 1,
          why: 'The rows are the evidence. Correct the number and recheck others, because one slip often sits beside another.',
        },
      },
      { say: 'Next, get a reader. Hand your draft to one friend and ask them to say back what it finds. If they cannot, the brief is not clear yet.' },
      { say: 'Sizing a risk does not need exact numbers. A rough chance and a rough cost, honestly labelled, is enough for a personal brief.' },
      {
        say: 'Now the risks. A short list beats a long one. Pick the four that could really hurt you as a buyer of this product, and size each one.',
        board: {
          title: 'A short risk list',
          lines: [
            'Four risks, in plain words',
            'How often a year, from your own orders if you can',
            'What each one costs you: dollars or hours',
            'Expected cost = times a year × cost each time',
          ],
        },
      },
      {
        solve: {
          title: 'Size one risk',
          prompt: 'You order 12 times a year. In your history 3 of 12 orders came late, and each late order costs you $8 in rush buying elsewhere. What is the expected yearly cost of lateness?',
          answer: 24,
          unit: 'dollars',
          hints: [
            'Late share = 3 ÷ 12 = 0.25. Late orders a year = 12 × 0.25.',
            '3 late orders a year × $8 = ?',
          ],
          solution: '3 of 12 is 25%. Over 12 orders that is about 3 late orders a year. 3 × $8 = $24 a year.',
          after: 'A small number, and honest. Not every risk needs a dramatic number.',
        },
      },
      { say: 'Now a recommendation. The weakest briefs end with “be more resilient.” The strongest end with one thing, who does it, what it costs and what it saves.' },
      { say: 'Look at your recommendation as your reader would. If it costs more than it saves, say so, and say what you would do instead.' },
      {
        say: 'A recommendation worth reading has four parts. Hold yours up against this board before you write it.',
        board: {
          title: 'A recommendation',
          lines: [
            'One action, stated plainly',
            'Who does it, and by when',
            'What it costs',
            'What it saves or protects, with a number',
          ],
        },
      },
      {
        solve: {
          title: 'The recommendation’s value',
          prompt: 'A backup brand would cut your $24 expected lateness cost by three quarters, but costs you $10 a year more. What is the net benefit a year, in dollars?',
          answer: 8,
          unit: 'dollars',
          hints: [
            'Three quarters of $24 is the saving.',
            '$24 × 0.75 = $18. Then subtract the $10 extra cost.',
          ],
          solution: 'Saving: 0.75 × $24 = $18. Cost: $10. Net benefit: $18 − $10 = $8 a year. A small gain, so say that it is small.',
          after: '$8 a year. Honest and small. A reader trusts a small real number over a big vague claim.',
        },
      },
      {
        check: {
          ask: 'Which recommendation is best?',
          replies: ['Improve supply chain resilience', 'Order 5 days earlier and keep one spare bag: $12 once, avoids most rush buys', 'Be careful about delays', 'Switch brands at some point'],
          right: 1,
          why: 'It names one action, a cost and a benefit. The others cannot be done or checked.',
        },
      },
      { say: 'Marcus has read a thousand reports from interns and analysts. Come to the manifest desk. He has a draft with the usual flaws, and wants your eye.' },
      {
        lab: {
          title: 'Review a draft with Marcus',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has a draft brief with some familiar flaws. Find them.',
          steps: [
            {
              do: 'Read the first claim',
              see: 'The draft says: “The shoes are made in Vietnam because everyone knows that.” The label only says “Made in” and the maker’s site names no country.',
            },
            {
              do: 'Fix the claim',
              ask: 'What is wrong with that line?',
              replies: ['It is a guess presented as a fact, with no source', 'It is too short', 'Vietnam is spelled wrong'],
              right: 0,
              why: 'No source supports it. It should be tagged inferred, with its reason, or unknown.',
            },
            {
              do: 'Read the lead time',
              see: 'The draft says: “Delivery takes 4 days.” Marcus checks the table: that is from one order. The other four took 6, 5, 9 and 6 days.',
            },
            {
              do: 'Fix the number',
              ask: 'What should the draft say?',
              replies: ['Delivery takes 4 days', 'Average 6 days across five orders, range 4 to 9', 'Delivery is quick'],
              right: 1,
              why: 'Use all the data, show the range, and say how many orders it rests on.',
            },
            {
              do: 'Read the recommendation',
              see: 'The draft ends: “The company should improve its logistics.” Marcus underlines it twice.',
            },
            {
              do: 'Sharpen it',
              ask: 'Which rewrite is best?',
              replies: ['“Logistics matter a lot.”', '“Order ten days ahead. It is free, and my slowest order, 9 days, still arrives.”', '“The company should try harder.”'],
              right: 1,
              why: 'It is specific, it is something the reader can do, and it names a benefit.',
            },
          ],
          record: 'In your own words: which flaw in this draft would be easiest to make in your own?',
          after: 'Source every fact, use all the data, and make the recommendation something a person can do.',
        },
      },
      {
        note: {
          prompt: 'Write the one sentence that sums up what your brief found. Then underline the number that supports it.',
          example: 'My coffee takes 6 days on average, but up to 9, so I should order 10 days early.',
        },
      },
      { pause: PAUSE },
      { say: 'A tested brief is one you can defend. Next time, we put it into its final form and learn how to show it.' },
    ],
    recap: [
      'Check your own work: recompute every number from the raw rows, tag every fact, and label every guess.',
      'Get one reader to say back what your brief finds. If they cannot, it is not clear yet.',
      'Keep a short risk list of four, sized by how often and what each costs: expected cost = times a year × cost each time.',
      'A good recommendation is one action, who and when, what it costs and what it saves, with a number.',
    ],
    words: [
      { term: 'reviewer', means: 'someone who checks work for mistakes before it goes out' },
      { term: 'raw data', means: 'the original rows or records that a number was worked out from' },
      { term: 'expected cost', means: 'how often something happens in a year times what it costs each time' },
      { term: 'recommendation', means: 'the one action you suggest, with its cost and benefit' },
      { term: 'net benefit', means: 'what an action saves minus what it costs' },
    ],
    homework: {
      deed: 'Test your draft, size four risks and write your recommendation',
      how: '1. Recompute every number in your sheet from the raw rows and fix any slip. 2. Check that every fact has a tag and a source. 3. Ask one friend to read your draft and say back what it finds. Note what confused them. 4. List four risks, with times a year and cost each, and work out the expected yearly cost of each. 5. Write one recommendation: the action, its cost and what it saves. Save the revised draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'scm301-16',
    title: 'Your project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Lay out the finished brief with the answer first',
      'Write a résumé bullet and a short interview answer with real numbers',
      'Choose what to learn next after this class',
    ],
    steps: [
      {
        say: 'Last sitting. You have a tested brief. Today you give it its final shape, learn to show it honestly, and decide where to go from here.',
        board: {
          title: 'SCM 301 · Lesson 16: Finish and show it',
          lines: [
            'Two pages, the answer first',
            'A résumé bullet and a 30-second story',
            'Where to learn next',
          ],
        },
      },
      {
        say: 'A busy reader gives your brief one minute. Put the answer on top. Then the map, the numbers, the risks and the recommendation, in that order.',
        board: {
          title: 'The two pages',
          lines: [
            'Top of page 1: the question and the answer, two lines',
            'Page 1: the map, and the table of your numbers',
            'Page 2: four risks, sized, and one recommendation',
            'Foot of page 2: sources, tags and what is unknown',
          ],
        },
      },
      { say: 'Use one picture and one table. A hand-drawn map photographed clearly is fine. Neatness and honesty beat decoration.' },
      { say: 'Read it like the stranger who will see it. Can they tell what you found in the first ten seconds? If not, rewrite the top two lines.' },
      {
        check: {
          ask: 'A reader opens your brief. Which should sit at the very top?',
          replies: ['The history of the company', 'A long list of sources', 'The question and the answer in two lines', 'Your thanks to your friends'],
          right: 2,
          why: 'Readers who stop after ten seconds should still know what you found. Everything else supports the answer.',
        },
      },
      { say: 'Save it as a PDF with a clear name, like “Coffee supply chain brief.” Keep the sheet and the map photo beside it in one project folder.' },
      {
        say: 'To show it, you have three places. Each needs one honest line, in different words for different readers.',
        board: {
          title: 'Showing your work',
          lines: [
            'Portfolio: the PDF in a shared folder or a free page',
            'Résumé: one bullet, with a verb and a number',
            'Interview: a 30-second story',
            'Only claim what you really did',
          ],
        },
      },
      { say: 'A résumé bullet starts with a plain verb, says what you did and ends with a number. “Mapped” and “measured” are true. “Managed a supply chain” is not.' },
      {
        check: {
          ask: 'Which résumé bullet is best for this project?',
          replies: ['Responsible for supply chain analysis', 'Studied supply chains in depth', 'Mapped a 7-stop chain and measured delivery on 6 orders (average 6 days)', 'Expert in global logistics'],
          right: 2,
          why: 'It starts with true verbs, says what was done and gives numbers a reader can check. The others claim much and show nothing.',
        },
      },
      {
        say: 'For an interview, tell it as a short story. Four beats: the situation, what you did, what you found, and what you would do next.',
        board: {
          title: 'A 30-second story',
          lines: [
            'Situation: the question you wanted to answer',
            'Action: what you did, in one or two verbs',
            'Result: the number and the finding',
            'Next: what you would do with more time',
          ],
        },
      },
      { say: 'Say your limits aloud. “It was five orders, so a rough guide.” Interviewers trust people who know what their data cannot tell them.' },
      {
        say: 'Where next? Here: SCM 302 on buying and suppliers, SCM 303 on logistics and inventory, SCM 304 on forecasting. Each builds on what you finished.',
        board: {
          title: 'What to learn next',
          lines: [
            'SCM 302: sourcing, contracts and supplier performance',
            'SCM 303: transport, warehouses and inventory models',
            'SCM 304: forecasting, network design, the bullwhip',
            'Spreadsheet skills, and a real project every term',
          ],
        },
      },
      { say: 'Beyond school, groups such as ASCM and CSCMP offer courses and certifications. Check what they cost and who qualifies before you pay for any.' },
      { say: 'Hadiza will play an interviewer, and I want you to answer her with your project. Come to the crates, and speak the way you would to a stranger.' },
      {
        lab: {
          title: 'A practice interview at the dock',
          at: 1,
          intro: 'Come to the crates. Hadiza will play an interviewer and ask about your project. Pick the answer you would give.',
          steps: [
            {
              do: 'Take the first question',
              see: 'Hadiza says: “Tell me about a project you are proud of.”',
            },
            {
              do: 'Choose your opening',
              ask: 'Which opening is best?',
              replies: ['“I did a project for a class.”', '“I wanted to know how long my coffee takes and what could break that, so I mapped it.”', '“It was really hard and a lot of work.”'],
              right: 1,
              why: 'It states the question and the action in one breath. A reader hears a purpose, not a chore.',
            },
            {
              do: 'Take the follow-up',
              see: 'Hadiza asks: “How sure are you of your numbers?”',
            },
            {
              do: 'Answer honestly',
              ask: 'Which answer is best?',
              replies: ['“Completely sure.”', '“Six orders, so a rough guide. I tagged each fact confirmed, inferred or unknown.”', '“I did not check.”'],
              right: 1,
              why: 'Naming your limits and your method shows judgment. Overclaiming is the quickest way to lose trust.',
            },
            {
              do: 'Finish well',
              ask: 'She asks, “What would you do next?” Which is strongest?',
              replies: ['“Nothing, I am done.”', '“Track another season of orders and compare a second seller.”', '“Study more.”'],
              right: 1,
              why: 'A concrete next step shows you see what is still unknown.',
            },
          ],
          record: 'In your own words: how will you say what your project found, in two sentences?',
          after: 'Purpose, method, limits, next step. That is a strong answer to nearly any project question.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet and your story',
          kind: 'write',
          prompt: 'Write a résumé bullet for your project, then a short interview answer of three or four sentences. Use real numbers. Start the bullet with a verb, and finish the answer with a recommendation or next step.',
          starter: 'I was responsible for looking at supply chains.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Uses real numbers', uses: '\\d' },
            { name: 'Starts with a doing verb', uses: 'Mapped|Measured|Built|Compared|Analyzed|Tracked|Tested', flags: 'i' },
            { name: 'Gives a recommendation or next step', uses: 'recommend|next|would', flags: 'i' },
            { name: 'No empty claims', lacks: 'responsible for|duties included|expert in', flags: 'i' },
          ],
          hints: [
            'Write the bullet first: verb, what you did, and a number in brackets.',
            'Then tell the story: the question, what you did, the finding with a number, and what you would do next.',
          ],
          solution: 'Résumé bullet: Mapped the supply chain of a bag of coffee across 7 stops, measured delivery on 6 of my own orders (average 6 days, range 4 to 9), and recommended ordering 10 days early.\n\nInterview answer: I wanted to know how a product I buy reaches me. I mapped the stops from public sources, tagged each fact as confirmed, inferred or unknown, and measured my own orders. The average was 6 days, but the slowest was 9, so I recommended ordering early. With more time I would track a full season.',
          review: 'A good answer starts the bullet with a true verb, uses numbers that match the brief, names the finding, and ends with a recommendation or next step.',
          after: 'Short, true and checkable. That is a bullet an employer can believe.',
        },
      },
      {
        explain: {
          ask: 'Explain your project in 30 seconds to someone who knows nothing about supply chains: your question, what you did and what you found.',
          look: ['question', 'map', 'orders', 'found'],
          model: 'I wanted to know how long my coffee takes to arrive and what could break that. I mapped the stops, measured my own orders, and found the average is 6 days but the worst was 9, so I would order early.',
        },
      },
      { pause: PAUSE },
      { say: 'You started with a cup of coffee and ended with a brief you can show. Supply chain people learn this way: trace one thing honestly, end to end.' },
    ],
    recap: [
      'Put the answer first. The finished brief is two pages: the map and numbers, then risks and one recommendation, with sources and unknowns at the foot.',
      'A résumé bullet starts with a true verb and ends with a number you can show. Never claim more than you did.',
      'A 30-second story has four beats: the question, what you did, what you found with limits, and what you would do next.',
      'Keep learning by doing: SCM 302–304 here, spreadsheet skills, and a new real project each term.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé bullet', means: 'one short line on a résumé that says what you did and what resulted' },
      { term: 'limits', means: 'what your data or method cannot show, stated honestly' },
      { term: 'headline', means: 'the answer to your question, put at the very top' },
      { term: 'next step', means: 'what you would do with more time or data' },
    ],
    homework: {
      deed: 'Finish your brief, save it as a PDF and write your résumé bullet',
      how: '1. Lay out the two pages: question and answer on top, the map and table, then risks and the recommendation, and sources and unknowns at the foot. 2. Save as a PDF in your project folder with the sheet and map. 3. Write one résumé bullet with a verb and real numbers. 4. Practice your 30-second story aloud once and record it on your phone. 5. Take your address, order numbers and any account details off the PDF, then send it to one person you trust and ask what they would change. Keep all of it.',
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
  {
    ask: 'A chain map lists stages of 9, 15, 4, 28 and 6 days. What is the end-to-end time?',
    replies: ['52 days', '58 days', '62 days', '66 days'],
    right: 2,
    why: '9 + 15 + 4 + 28 + 6 = 62 days. Add every stage, and then test the total against a real order.',
  },
  {
    ask: 'Store X had 50 orders with 45 on time. Store Y had 150 orders with 105 on time. What is the combined on-time rate?',
    replies: ['75%', '80%', '70%', '90%'],
    right: 0,
    why: 'On time: 45 + 105 = 150. Orders: 50 + 150 = 200. So 150 ÷ 200 = 75%. Averaging 90% and 70% would wrongly give 80%.',
  },
  {
    ask: 'A firm’s cost of goods sold was $1,800,000. Inventory was $200,000 at the start of the year and $400,000 at the end. How many inventory turns?',
    replies: ['4.5', '9', '3', '6'],
    right: 3,
    why: 'Average inventory = ($200,000 + $400,000) ÷ 2 = $300,000. Turns = $1,800,000 ÷ $300,000 = 6.',
  },
  {
    ask: 'Goods worth $50,000 spend 15 days at sea. The firm’s carrying cost is 24% a year. About what does carrying them in transit cost?',
    replies: ['$329', '$493', '$1,200', '$3,000'],
    right: 1,
    why: '$50,000 × 0.24 × 15 ÷ 365 = $493. Carrying cost is value × yearly rate × days ÷ 365.',
  },
  {
    ask: 'A customer’s order is delayed by a truck breakdown. The carrier estimates Thursday. Which message is best?',
    replies: ['“The carrier estimates Thursday. I will confirm tomorrow morning and update you.”', '“It will arrive Thursday for sure.”', '“Sorry for any inconvenience. We are working on it.”', '“The carrier caused this, so contact them.”'],
    right: 0,
    why: 'It separates fact from estimate and promises an update. A flat promise, a form phrase or blame gives the customer nothing to plan around.',
  },
  {
    ask: 'A driver wants you to sign now. One pallet’s corner is crushed and cases are leaking. What should a receiving clerk do?',
    replies: ['Sign clean and report it tomorrow', 'Refuse the whole truck', 'Write the damage on the receipt, photograph it, and then sign', 'Throw the damaged cases away'],
    right: 2,
    why: 'A written note and photos are the evidence for a claim. A clean signature weakens it, and throwing goods away destroys the proof.',
  },
  {
    ask: 'A supplier says lot A55 of a food may be unsafe. Which record lets you find where the lot went?',
    replies: ['The staff holiday calendar', 'Last year’s sales summary', 'The supplier’s advertising', 'Your shipping records by lot number'],
    right: 3,
    why: 'Shipping records by lot show which customers received which batch. That is what traceability is for.',
  },
  {
    ask: 'An order export shows the same order number on two rows. What should an analyst do before counting?',
    replies: ['Count both, since it is more orders', 'Check whether it is one order entered twice, and count it once if so', 'Delete the whole file', 'Change one of the numbers'],
    right: 1,
    why: 'Look before acting. A true duplicate is counted once. If the rows are two real shipments, both stay.',
  },
  {
    ask: 'In your brief, the maker’s site never names its factory, but you think it is in the country on the label. How should you write it?',
    replies: ['Inferred: probably in that country, from the label’s origin mark', 'The factory is in that country', 'Leave the stop off the map', 'Name a famous factory'],
    right: 0,
    why: 'A guess with its reason is honest. A flat claim could be wrong, and leaving it out hides a real gap.',
  },
  {
    ask: 'Which résumé bullet is best for a project that measured six of your own deliveries?',
    replies: ['Responsible for logistics projects', 'Expert in supply chains', 'Studied delivery times in depth', 'Measured delivery time on 6 orders (average 6 days, range 4 to 9) and recommended ordering early'],
    right: 3,
    why: 'It starts with a true verb, says what was done and gives numbers a reader can check. The others claim much and prove nothing.',
  },
];
