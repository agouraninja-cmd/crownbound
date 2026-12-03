// MKT 201 — Principles of Marketing. Professor Seraphina Okpabi, the Brand Studio
// (the Launch Yard). Customers, needs and segments; positioning and the four Ps;
// pricing, promotion and channels; measuring a campaign. Its stations: 0 the
// demonstration table (a price test), 1 the mock-up wall (Imogen: packaging and
// ads), 2 the focus-group table (Kofi: what people did, not what they say).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mkt201-1',
    title: 'Customers, needs and market segments',
    minutes: 13,
    goals: [
      'Tell a need from a want and from demand',
      'Split a market into segments and test whether a segment is worth pursuing',
      'Estimate the size of a segment in customers and dollars',
    ],
    steps: [
      {
        say: "Welcome to the Brand Studio. I'm Professor Okpabi. Before we draw a single logo, we are going to talk about people.",
        board: {
          title: 'MKT 201 · Lesson 1: Customers and segments',
          lines: [
            'Needs, wants and demand',
            'Why one market is really several',
            'Four ways to slice a market',
            'Is a segment worth chasing? Size it',
          ],
        },
      },
      { say: 'I sold shoes for years and then coffee. The best idea I ever had in either job was to stop talking and ask a customer what happened that morning.' },
      {
        say: 'Three words that sound alike. A need is a gap a person feels. A want is a particular way to fill it. Demand is a want with money behind it.',
        board: {
          title: 'Need, want, demand',
          lines: [
            'Need: a gap I feel (I am hungry; I must get to work)',
            'Want: the specific thing I picture (a burrito; a scooter)',
            'Demand: a want I can pay for, and will',
            'Marketing does not invent needs. It shapes wants.',
          ],
        },
      },
      { say: 'You are hungry at noon. That is the need. You picture a burrito. That is the want. You have nine dollars and a place two blocks away. That is demand.' },
      {
        check: {
          ask: 'A commuter’s bike is stolen. She says, “I need an electric scooter.” What is her underlying need?',
          replies: ['An electric scooter', 'A reliable way to get to work', 'Something that looks modern', 'A cheaper bike'],
          right: 1,
          why: 'The scooter is one want. The need is getting to work. A bus pass, a ride share or a new bike fill the same need, so they are all competitors.',
        },
      },
      { say: 'This matters because it widens your view. If you sell scooters, your rivals are not only other scooters. They are anything that gets her to work.' },
      {
        say: 'Now the second idea. A market is rarely one crowd. It is several groups who want different things. Splitting it up is called segmentation.',
        board: {
          title: 'Four ways to segment',
          lines: [
            'Demographic: age, income, family, job',
            'Geographic: city, climate, urban or rural',
            'Behavioral: how often, how much, loyal or not',
            'Psychographic: values, lifestyle, attitudes',
          ],
        },
      },
      { say: 'Picture a coffee shop by a college. Commuters want speed. Students want a table and Wi-Fi. Retirees want a chat. One menu cannot serve all three well.' },
      {
        lab: {
          title: 'Sorting a focus group into segments',
          at: 2,
          intro: 'Come over to the focus-group table. Kofi has the notes from six coffee-shop customers. Let’s see who belongs together.',
          steps: [
            {
              do: 'Read the six comments',
              see: 'Dana: “I grab one on the way to the train.” Luis: “I need a plug and a quiet corner.” Marge: “I come for the people.” Ben: “Same as Dana, I’m late.” Ana: “Same as Luis, finals.” Walt: “Marge saves me a seat.”',
            },
            {
              do: 'Group them by what they want',
              ask: 'How many natural groups are in the six comments?',
              replies: ['Two', 'Three', 'Six, since everyone is different'],
              right: 1,
              why: 'Dana and Ben want speed. Luis and Ana want a place to work. Marge and Walt want company. Three groups, each with a different need.',
            },
            {
              do: 'Ask Kofi how he found out',
              see: 'Kofi: “I did not ask what coffee they like. I asked what they did the last time they were in. The answers split the room almost by themselves.”',
            },
            {
              do: 'Name the basis of the split',
              ask: 'Which kind of segmentation did these three groups come from?',
              replies: ['Geographic', 'Behavioral: what they do and want when they visit', 'Demographic: age alone'],
              right: 1,
              why: 'The groups differ in how and why they use the shop. Age alone would not separate them: a student and a retiree could both want a quiet corner.',
            },
          ],
          record: 'In your own words: why is “the last time you did it” a better question than “what do you like”?',
          after: 'Good. Real segments come from real behavior. Kofi does this in every project.',
        },
      },
      {
        check: {
          ask: 'A gym splits members into “comes 4+ times a week,” “comes once a week” and “has not come in a month.” Which basis is that?',
          replies: ['Demographic', 'Geographic', 'Psychographic', 'Behavioral'],
          right: 3,
          why: 'It is sorted by what members do: how often they use the gym. Behavioral segments are often the easiest to measure, because the business already has the data.',
        },
      },
      {
        say: 'You cannot chase every segment. A segment is worth pursuing if it passes four tests.',
        board: {
          title: 'Is a segment worth pursuing?',
          lines: [
            'Measurable: you can say who is in it and how many',
            'Reachable: you can get a message or product to them',
            'Big enough: enough customers to pay for the effort',
            'Different: they respond differently from other groups',
          ],
        },
      },
      { say: 'The group you pick to serve is your target market. A small, specific one is called a niche. Niches are not a weakness. Many small firms live in one.' },
      {
        say: 'To see if a segment is big enough, size it. Start with the crowd, then multiply down by each filter. Here is a worked example.',
        board: {
          title: 'Sizing a segment: pet food',
          lines: [
            '40,000 households in town',
            '× 30% own a dog = 12,000',
            '× 20% buy premium food = 2,400',
            '× $300 a year each = $720,000 a year',
          ],
        },
      },
      { say: 'That $720,000 is the segment’s yearly spending. Your share will be only part of it, so the next question is always, how much of it can I win?' },
      {
        solve: {
          title: 'Size a segment',
          prompt: 'A town has 25,000 households. 12% keep backyard chickens. Of those, 25% would buy organic feed, at about $180 a year each. How many dollars a year is that segment worth?',
          answer: 135000,
          tolerance: 100,
          unit: 'dollars a year',
          accept: ['$135,000', '135000'],
          hints: [
            'Multiply down one filter at a time. 25,000 × 0.12 = ?',
            '3,000 households keep chickens. 25% of them is 750 households. Now multiply by $180.',
          ],
          solution: '25,000 × 0.12 = 3,000 households with chickens. 3,000 × 0.25 = 750 would buy organic feed. 750 × $180 = $135,000 a year.',
          after: 'Small, but real. A feed shop can decide with that number whether a niche pays for a shelf.',
        },
      },
      {
        check: {
          ask: 'Which description is a usable segment, by the four tests?',
          replies: [
            'Everyone who might someday want coffee',
            'People who feel good about their lives',
            'Commuters within a mile of the station who buy a drink before 9 AM',
            'Anyone with a pulse and a wallet',
          ],
          right: 2,
          why: 'Only the commuters can be counted, reached at the station, and are likely to respond to speed. The others cannot be measured or reached, and they are not different from anyone else.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “everyone” a poor target market, even for a product everyone could use?',
          look: ['different', 'needs', 'message', 'reach', 'money'],
          model: 'People want different things, so one message fits no one well. A narrower target lets you speak to real needs, reach them cheaply and spend limited money where it works.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: find a group with a real need, check it passes the four tests, and put a dollar figure on it before you spend anything.' },
    ],
    recap: [
      'A need is a gap, a want is a chosen way to fill it, and demand is a want backed by money.',
      'Segments are groups that want different things: demographic, geographic, behavioral or psychographic.',
      'A good segment is measurable, reachable, big enough and different in how it responds.',
      'Size a segment by multiplying the crowd down through each filter, then by yearly spend.',
    ],
    words: [
      { term: 'need', means: 'a gap a person feels between how things are and how they want them' },
      { term: 'demand', means: 'a want that a person can pay for and is willing to' },
      { term: 'segmentation', means: 'splitting a market into groups that want different things' },
      { term: 'target market', means: 'the segment or segments a business chooses to serve' },
      { term: 'niche', means: 'a small, specific segment that a business can serve very well' },
      { term: 'behavioral segmentation', means: 'grouping customers by what they do: how often, how much, how loyal' },
    ],
    homework: {
      deed: 'Segment the customers of one local business and size one group',
      how: 'Pick a coffee shop, gym or store you visit. Watch for 20 minutes, or recall your last three visits. Write down three groups of customers and what each wants. Pick one and size it: how many people in your town or campus could be in it, and what might each spend a year? A rough estimate is fine, so long as you show the multiplication.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mkt201-2',
    title: 'Positioning and the four Ps',
    minutes: 13,
    goals: [
      'Write a positioning statement for a product',
      'Name the four Ps and describe a product with them',
      'Check that all four Ps tell the same story',
    ],
    steps: [
      {
        say: 'Last time we chose someone to serve. Today we decide what to say to them, and what to put in front of them.',
        board: {
          title: 'MKT 201 · Lesson 2: Positioning and the four Ps',
          lines: [
            'Positioning: the place in the customer’s mind',
            'A positioning statement, in one sentence',
            'The four Ps: product, price, place, promotion',
            'All four must tell one story',
          ],
        },
      },
      { say: 'Hear “overnight delivery” or “the safest car,” and one brand likely pops up. That is positioning. It is what you do to the mind, not the product.' },
      {
        say: 'Positioning is the spot your product holds in the customer’s mind, next to the alternatives. Pick it on purpose, or someone else will.',
        board: {
          title: 'Positioning',
          lines: [
            'The place your product holds in the customer’s mind,',
            'compared with the alternatives they could choose.',
            'It answers: why this one, for me, instead of that one?',
          ],
        },
      },
      {
        say: 'A classic template makes you commit. For a target customer, our brand is the category that benefit, because reason to believe.',
        board: {
          title: 'The positioning statement',
          lines: [
            'For [target customer],',
            '[brand] is the [category]',
            'that [one main benefit],',
            'because [reason to believe].',
          ],
        },
      },
      { say: 'Here is one. For busy commuters, Quick Cup is the coffee stop that serves you in two minutes, because your order is made before you reach the counter.' },
      { say: 'Notice it names one benefit. A brand that claims to be cheapest, best and fastest is believed on none.' },
      {
        check: {
          ask: 'Which positioning statement is strongest?',
          replies: [
            'We are a great company with quality products for everyone.',
            'For night owls, Page One is the café open till 2 AM, because it keeps a kitchen staffed.',
            'Our café offers coffee, tea, pastries, sandwiches and Wi-Fi.',
            'We are the best, the cheapest and the friendliest.',
          ],
          right: 1,
          why: 'It names a target, a category, a single benefit and a reason to believe. The others list features or claim everything, which a customer cannot picture.',
        },
      },
      {
        say: 'Positioning is what you decide. The four Ps are how you carry it out. McCarthy named them in 1960, and they still work as a checklist.',
        board: {
          title: 'The four Ps',
          lines: [
            'Product: what it is and what it does',
            'Price: what the customer gives up',
            'Place: where and how they can get it',
            'Promotion: how they hear about it',
          ],
        },
      },
      {
        lab: {
          title: 'Four Ps on the mock-up wall',
          at: 1,
          intro: 'Come over to the mock-up wall. Imogen has two jars of honey mocked up. Same honey inside. Let’s read the Ps off each one.',
          steps: [
            {
              do: 'Look at jar A',
              see: 'Plain label, bright yellow lid, $4.99, stacked on a bottom shelf at a discount grocer, and a coupon in the weekly flyer.',
            },
            {
              do: 'Look at jar B',
              see: 'Cream label with the beekeeper’s name and hive location, wooden dipper tied on, $14, sold at a farmers’ market and a gift shop, and a short story card inside the box.',
            },
            {
              do: 'Name each jar’s position',
              ask: 'Which positioning fits jar B?',
              replies: ['The cheapest honey in town', 'A local, handmade gift worth paying more for', 'The honey for everyday baking'],
              right: 1,
              why: 'The label, price, shops and story card all say the same thing: local, handmade and giftable. Jar A says low-price and everyday.',
            },
            {
              do: 'Swap B’s place to the discount grocer',
              ask: 'Jar B, $14, goes on the discount grocer’s bottom shelf. What happens?',
              replies: ['Nothing changes: it is the same honey', 'The Ps clash: shoppers there expect a low price and may skip it', 'Sales climb because more people pass the shelf'],
              right: 1,
              why: 'Place sends a signal. A $14 jar among bargains breaks the story, and the shoppers who would pay $14 are not there to see it.',
            },
          ],
          record: 'In your own words: jar A and B hold the same honey. List the four ways they differ.',
          after: 'That is the wheel on the wall. Change one P and check what it does to the other three.',
        },
      },
      { say: 'Change one P, check the others. A premium product with a discount price on a dollar-store shelf is confused. Customers can feel it.' },
      { say: 'A position also needs a rival. Before you write yours, name the one alternative your customer would pick if you did not exist.' },
      { say: 'Imogen, our designer, says a brand is a promise kept. The four Ps are four places that promise can be kept or broken.' },
      {
        check: {
          ask: 'A luxury watch brand starts selling at a low price in a supermarket. Which problem comes up first?',
          replies: [
            'The product gets cheaper to make',
            'Price and place now contradict the premium position',
            'Promotion no longer matters',
            'Nothing: more places always means more sales',
          ],
          right: 1,
          why: 'Price and place send a different message than the brand’s promise. Premium buyers may drift away, and bargain shoppers may still not trust it.',
        },
      },
      {
        say: 'Now you try. Write a positioning statement in the template. Pick any product you know: a shop, an app, a brand of shoes.',
        board: {
          title: 'Your turn',
          lines: [
            'One target customer, not “everyone”',
            'One benefit, in plain words',
            'A reason to believe it',
            'Short enough to say in one breath',
          ],
        },
      },
      {
        code: {
          title: 'Write a positioning statement',
          kind: 'write',
          prompt: 'Write one positioning statement for a product, in the form: For [target], [brand] is the [category] that [benefit], because [reason].',
          starter: 'For ',
          tests: [
            { name: 'Starts with “For”', uses: '^\\s*For\\s' },
            { name: 'Names the brand with “is the”', uses: '\\bis the\\b', flags: 'i' },
            { name: 'Names one benefit with “that”', uses: '\\bthat\\b', flags: 'i' },
            { name: 'Gives a reason with “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 20 and 45 words', words: [20, 45] },
            { name: 'Not aimed at “everyone”', lacks: '\\beveryone\\b', flags: 'i' },
          ],
          hints: [
            'Fill the template in order: target, brand, category, benefit, reason.',
            'Keep it to one sentence and one benefit. Make the target a real group, like “night-shift nurses.”',
          ],
          solution: 'For night-shift nurses, Dawn Bakery is the neighborhood bakery that has hot bread ready at 6 AM when your shift ends, because our bakers start work at 3 AM and sell nothing older than a day.',
          review: 'The professor looks for a specific target, a clear category, ONE benefit a customer would care about, and a reason to believe it that is a fact, not a boast.',
          after: 'That one sentence will guide your product, price, place and promotion. If a choice does not fit it, change the choice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a positioning statement name only ONE main benefit?',
          look: ['believe', 'remember', 'one', 'claim', 'clear'],
          model: 'Customers remember one clear idea. A brand claiming to be cheapest, best and fastest is believed on none, and the Ps cannot all be built around three promises.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: pick one place in the customer’s mind, then make all four Ps agree on it.' },
    ],
    recap: [
      'Positioning is the place your product holds in the customer’s mind, compared with the alternatives.',
      'A positioning statement names a target, a category, one benefit and a reason to believe.',
      'The four Ps are product, price, place and promotion.',
      'The Ps must agree. A premium product at a bargain price in a bargain shop sends a mixed message.',
    ],
    words: [
      { term: 'positioning', means: 'the place a product holds in the customer’s mind compared with the alternatives' },
      { term: 'positioning statement', means: 'one sentence naming target, category, benefit and reason to believe' },
      { term: 'four Ps', means: 'product, price, place and promotion: the marketing mix' },
      { term: 'marketing mix', means: 'the combination of the four Ps a firm uses to serve its target market' },
      { term: 'reason to believe', means: 'a fact that makes the main benefit credible' },
    ],
    homework: {
      deed: 'Read the four Ps off a brand you like and spot a mismatch',
      how: 'Choose a brand or store you know well. On one page, write what its product, price, place and promotion each say, in a sentence apiece. Then write a one-sentence positioning statement for it. Finally look for one P that does not fit the rest and say what you would change. Ten to fifteen minutes is plenty.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mkt201-3',
    title: 'Pricing, promotion and channels',
    minutes: 14,
    goals: [
      'Price a product from its cost, its value to customers and its competitors',
      'Compute a break-even quantity',
      'Choose a promotion and a channel that fit the target customer',
    ],
    steps: [
      {
        say: 'Price is the only P that brings money in. The other three spend it. So it is worth doing carefully.',
        board: {
          title: 'MKT 201 · Lesson 3: Price, promotion, channels',
          lines: [
            'Three views of price: cost, value, competitors',
            'Break-even: when you stop losing money',
            'Promotion: how people hear about you',
            'Channels: how the product reaches them',
          ],
        },
      },
      {
        say: 'Three things set a price. Cost sets the floor. Customer value sets the ceiling. Competitors tell you where the market already sits.',
        board: {
          title: 'Three views of price',
          lines: [
            'Cost: below this you lose money on every sale',
            'Value: above this customers walk away',
            'Competition: what they can get elsewhere',
            'Your price lives between the floor and the ceiling.',
          ],
        },
      },
      { say: 'The simplest method is cost-plus. Add a markup to your cost. A tote bag costs $4 to make, you add 50%, and you charge $6.' },
      {
        say: 'Careful with two words that sound alike. Markup is the profit as a share of cost. Margin is the profit as a share of price.',
        board: {
          title: 'Markup vs margin',
          lines: [
            'Cost $4, price $6, profit $2',
            'Markup = 2 ÷ 4 = 50% (of cost)',
            'Margin = 2 ÷ 6 = 33% (of price)',
            'Same $2, two different percentages',
          ],
        },
      },
      {
        check: {
          ask: 'A mug costs $5 to make and sells for $8. What is the markup on cost?',
          replies: ['37.5%', '60%', '3%', '160%'],
          right: 1,
          why: 'Profit is $3. Markup = profit ÷ cost = 3 ÷ 5 = 60%. The 37.5% figure divides by the price, which is the margin, not the markup.',
        },
      },
      { say: 'Cost-plus is easy, but it ignores the customer. A bottle of water costs a dime and sells for a dollar at the airport. The value is not the cost.' },
      {
        lab: {
          title: 'A price test at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A candle stall tried three prices on three Saturdays. Each candle costs $3 to make. Let’s read the results.',
          steps: [
            {
              do: 'Read the sales sheet',
              see: 'Week 1, price $5: 200 candles sold. Week 2, price $6: 170 sold. Week 3, price $7: 120 sold. Same stall, same weather, same crowd.',
            },
            {
              do: 'Work out each week’s revenue',
              ask: 'Which price brought in the most revenue (price × candles)?',
              replies: ['$5: $1,000', '$6: $1,020', '$7: $840'],
              right: 1,
              why: '$5 × 200 = $1,000. $6 × 170 = $1,020. $7 × 120 = $840. Revenue was highest at $6, but not by much.',
            },
            {
              do: 'Subtract the cost of making them',
              ask: 'Each candle costs $3. Which price made the most profit?',
              replies: ['$5: profit $400', '$6: profit $510', '$7: profit $480'],
              right: 1,
              why: 'Profit = (price − $3) × candles. $5: 2 × 200 = $400. $6: 3 × 170 = $510. $7: 4 × 120 = $480. $6 wins.',
            },
            {
              do: 'Compare $6 with $7',
              see: 'At $7 the stall sold 50 fewer candles than at $6 but kept a dollar more on each one. The loss of volume outweighed the extra dollar. A higher price is not always better.',
            },
          ],
          record: 'In your own words: why is the best price for profit not the lowest or the highest one?',
          after: 'That is how a price test works. Test, count, and let sales tell you what the customer thinks the candle is worth.',
        },
      },
      {
        say: 'Costs come in two kinds. Fixed costs stay put, like rent. Variable costs rise per unit, like wax. Price minus variable cost is your contribution.',
        board: {
          title: 'Break-even',
          lines: [
            'contribution per unit = price − variable cost',
            'break-even units = fixed costs ÷ contribution',
            'Example: rent $600; price $6; wax and wick $3',
            'Contribution $3 → 600 ÷ 3 = 200 candles',
          ],
        },
      },
      { say: 'Sell fewer than 200 and you lose money. Sell 201 and you are in profit. Ask that question before you launch.' },
      {
        solve: {
          title: 'Break-even for a food stand',
          prompt: 'A stand pays $900 a month in fixed costs. A burrito sells for $9 and costs $4 in ingredients and wrapping. How many burritos must it sell a month to break even?',
          answer: 180,
          unit: 'burritos',
          hints: [
            'Contribution per unit is the price minus the variable cost: 9 − 4 = ?',
            'Contribution is $5 a burrito. Break-even is fixed costs divided by that: 900 ÷ 5.',
          ],
          solution: 'Contribution = $9 − $4 = $5 per burrito. Break-even = $900 ÷ $5 = 180 burritos a month.',
          after: 'Six a day. A good question to ask yourself is whether you can sell six a day.',
        },
      },
      {
        say: 'Next, promotion. Its one job is to get the right people to know, care and act. The usual tools are listed on the board.',
        board: {
          title: 'Promotion tools',
          lines: [
            'Advertising: paid messages in media',
            'Sales promotion: coupons, samples, short-term deals',
            'Public relations: stories others tell about you',
            'Personal selling: a person making the case',
          ],
        },
      },
      { say: 'Price also speaks. A very low price can hint at poor quality, and a high one at the best. That is why price must match the position.' },
      { say: 'Pick tools by who you want to reach. Samples suit a new snack. A salesperson suits a $40,000 machine. A coupon on a luxury item cheapens it.' },
      {
        say: 'Channels are the route from you to the customer. Direct means you sell to them. Indirect means a retailer or distributor stands in between.',
        board: {
          title: 'Channels',
          lines: [
            'Direct: your own site, your own shop, a stand',
            'Indirect: grocery stores, resellers, distributors',
            'Each middleman takes a cut but brings reach',
            'Choose where your target customer already shops',
          ],
        },
      },
      {
        check: {
          ask: 'A tiny hot-sauce maker wants fans to taste it before they buy. Which fits best?',
          replies: [
            'A national TV commercial',
            'Free samples at farmers’ markets and food festivals',
            'A discount coupon in a direct-mail flyer',
            'A salesperson visiting every home in the state',
          ],
          right: 1,
          why: 'Taste is the product. Samples let people try it where food lovers already gather, at low cost. The TV ad is far too costly and the home visits too slow.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a business lose money while selling more at a lower price?',
          look: ['margin', 'cost', 'volume', 'profit', 'contribution'],
          model: 'Each sale at the lower price brings in less above its cost. If the extra units do not make up for the smaller gain on every unit, total profit falls even as sales rise.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: price between your cost and the customer’s value, know your break-even, and promote in the places your customer already looks.' },
    ],
    recap: [
      'Cost sets a floor, customer value a ceiling and competitors show where the market sits.',
      'Markup is profit over cost. Margin is profit over price. Do not mix them up.',
      'Break-even units = fixed costs ÷ (price − variable cost).',
      'Promote and distribute where the target customer already looks and shops.',
    ],
    words: [
      { term: 'markup', means: 'profit added to cost, as a percent of cost' },
      { term: 'margin', means: 'profit as a percent of the selling price' },
      { term: 'fixed cost', means: 'a cost that stays the same however much you sell, like rent' },
      { term: 'variable cost', means: 'a cost that rises with each unit made or sold' },
      { term: 'break-even', means: 'the number of units at which revenue exactly covers all costs' },
      { term: 'channel', means: 'the route a product takes from the business to the customer' },
      { term: 'promotion', means: 'the tools used to make the target customer aware and persuade them to act' },
    ],
    homework: {
      deed: 'Compute a break-even for a small business idea',
      how: 'Think of a simple product you could sell, like cookies, tutoring or phone cases. List its fixed costs per month and the variable cost of one unit. Choose a price you would honestly charge. Work out contribution per unit and the break-even number of units. Write one sentence on whether that number looks easy or hard to reach, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mkt201-4',
    title: 'Measuring a campaign',
    minutes: 13,
    goals: [
      'Set a campaign objective that can be measured',
      'Read a campaign’s results from reach to sale',
      'Judge whether a campaign paid for itself',
    ],
    steps: [
      {
        say: 'You have a target, a position, a price and a message. Now the hard question. Did it work? Today we learn to answer with numbers, not feelings.',
        board: {
          title: 'MKT 201 · Lesson 4: Measuring a campaign',
          lines: [
            'Start with one measurable objective',
            'The ladder: seen, clicked, bought',
            'Cost per sale and the return on spend',
            'Learning from what did not work',
          ],
        },
      },
      { say: 'A campaign is a planned push with a start, an end and a budget, aimed at one goal: a sale, a sign-up, a visit. Without a goal you cannot judge it.' },
      {
        say: 'Good objectives are specific and countable. “Get more attention” fails. “Sell 200 pairs of the new sneaker online in 30 days” passes.',
        board: {
          title: 'A measurable objective',
          lines: [
            'What: sell 200 pairs',
            'Who: runners within 20 miles',
            'When: in 30 days',
            'How much it may cost: $3,000',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a measurable campaign objective?',
          replies: [
            'Build awareness',
            'Be everyone’s favorite brand',
            'Get 500 sign-ups for the free trial by the end of March',
            'Look modern',
          ],
          right: 2,
          why: 'It has a number, an action and a date, so on April 1 you can say yes or no. The others cannot be counted.',
        },
      },
      {
        say: 'Results sit on a ladder. Many people see the ad. Fewer click. Fewer still buy. Each step has a rate, and each rate shows where the campaign leaks.',
        board: {
          title: 'The ladder of results',
          lines: [
            'Reach: how many people saw it (impressions)',
            'Response: how many acted, e.g. clicked or called',
            'Sales: how many actually bought',
            'Rates: clicks ÷ views; buyers ÷ clicks',
          ],
        },
      },
      {
        lab: {
          title: 'Reading two ads at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen ran two versions of a flyer for the same bakery, each to 1,000 homes. Let’s read the results.',
          steps: [
            {
              do: 'Read flyer A’s results',
              see: 'Flyer A, a cheerful photo of cupcakes: 1,000 homes, 60 people used the coupon, and 18 of them bought a full-price box on the same visit.',
            },
            {
              do: 'Read flyer B’s results',
              see: 'Flyer B, a plain list of weekly specials: 1,000 homes, 30 people used the coupon, and 24 of them bought a full-price box on the same visit.',
            },
            {
              do: 'Compare response',
              ask: 'Which flyer got more people to respond at all?',
              replies: ['Flyer A: 60 against 30', 'Flyer B: it had the better offer', 'They tied'],
              right: 0,
              why: 'A brought 60 coupon users and B only 30. A caught attention better, and that is a real result.',
            },
            {
              do: 'Compare sales',
              ask: 'Which flyer turned more of its responders into box buyers?',
              replies: ['Flyer A: 18 buyers', 'Flyer B: 24 buyers', 'Neither: the numbers are too small'],
              right: 1,
              why: 'Flyer B’s 24 of 30 (80%) beat flyer A’s 18 of 60 (30%). Fewer people responded, but they were readier to buy.',
            },
          ],
          record: 'In your own words: which flyer would you send again and why? What number did you pick it on?',
          after: 'Right: the objective decides the winner. If you want sales, B won. If you wanted new faces in the shop, A did better.',
        },
      },
      { say: 'Notice how the answer depended on the objective. A campaign that wins on attention can lose on sales. That is why you name the goal first.' },
      {
        say: 'Now the money. Cost per sale is what you spent divided by the sales you got. Return on spend compares the profit you made with what you spent.',
        board: {
          title: 'Cost and return',
          lines: [
            'cost per sale = campaign cost ÷ sales',
            'profit = sales revenue × margin − campaign cost',
            'return on spend = profit ÷ campaign cost',
            'A negative return means the campaign lost money',
          ],
        },
      },
      {
        say: 'A worked example. A campaign costs $2,000 and brings 50 sales of $40 each. Revenue is $2,000. Cost per sale is $40.',
        board: {
          title: 'Worked example',
          lines: [
            'Cost $2,000 · 50 sales × $40 = $2,000 revenue',
            'Gross margin on the product: 50%',
            'Gross profit = 2,000 × 0.50 = $1,000',
            'Profit after the ads = 1,000 − 2,000 = −$1,000',
          ],
        },
      },
      { say: 'Revenue equaled the spend, and it still lost money, because half the revenue went to making the product. Revenue is not profit.' },
      { say: 'Keep the arithmetic honest: count every cost, including design and your own time, and count only the sales the campaign really caused.' },
      { say: 'Different goals need different yardsticks: awareness is counted in reach, a launch in first-time buyers, loyalty in repeat purchases.' },
      {
        solve: {
          title: 'Did the campaign pay?',
          prompt: 'A campaign costs $1,500 and brings 100 sales at $30 each. The product’s gross margin is 60%. What is the profit after the campaign’s cost, in dollars?',
          answer: 300,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$300'],
          hints: [
            'Revenue is 100 × $30. Gross profit is that times 0.60.',
            'Revenue $3,000; gross profit $1,800. Now subtract the $1,500 campaign cost.',
          ],
          solution: 'Revenue = 100 × $30 = $3,000. Gross profit = 3,000 × 0.60 = $1,800. Profit after the campaign = 1,800 − 1,500 = $300. Return on spend = 300 ÷ 1,500 = 20%.',
          after: 'A 20% return: it paid, but not by a lot. Next time, see whether a cheaper channel can do the same job.',
        },
      },
      {
        check: {
          ask: 'A campaign gets 10,000 views and 400 clicks. What is the click rate?',
          replies: ['0.04%', '4%', '25%', '40%'],
          right: 1,
          why: 'Click rate = clicks ÷ views = 400 ÷ 10,000 = 0.04, which is 4%. Dividing the other way gives 25, a different thing entirely.',
        },
      },
      { say: 'One last habit: ask what would have happened anyway. If a coupon went to people who already shop with you, you gave away margin.' },
      {
        code: {
          title: 'Write a campaign verdict',
          kind: 'write',
          prompt: 'Cost $800, 40 sales of $50 each, 40% gross margin. In 2 to 4 sentences, give the profit after the campaign cost, say whether it paid, and name one change to try.',
          starter: 'The campaign ',
          tests: [
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'Gives the profit: nothing left after the cost', uses: '\\$0(?![\\d,]|\\.\\d)|\\bzero\\b|break[- ]?even|broke even', flags: 'i' },
            { name: 'Says whether it paid', uses: '\\b(paid|pay|lost|loss|broke even|break-even|did not|didn.t)\\b', flags: 'i' },
            { name: 'Names a change to try', uses: '\\b(try|next time|change|test|cheaper|raise|lower|target)\\b', flags: 'i' },
            { name: 'Between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Revenue is 40 × $50. Gross profit is that times 0.40. Then subtract $800.',
            'Revenue $2,000, gross profit $800, campaign cost $800: profit $0. It broke even. What would you change?',
          ],
          solution: 'The campaign brought in $2,000 and a gross profit of $800, which exactly matched its $800 cost, so it broke even with zero profit. It did not pay. Next time I would try a cheaper channel, or aim at people who already like the product.',
          review: 'The professor looks for correct arithmetic (revenue $2,000, gross profit $800, profit $0), a clear verdict, and one realistic change.',
          after: 'Break-even with a lot of work. It also tells you what to try next.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a campaign with healthy sales still lose money?',
          look: ['revenue', 'profit', 'margin', 'cost'],
          model: 'Sales are revenue, and some of that pays for making the product. If the profit left over is less than what the campaign cost, the campaign lost money even though sales looked good.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: set the goal first, count each rung of the ladder, and judge by profit, not by how busy the campaign felt.' },
    ],
    recap: [
      'A campaign needs a measurable objective: a number, an action and a date.',
      'Results climb a ladder from reach to response to sales, and each step has a rate.',
      'Cost per sale = campaign cost ÷ sales. Profit = revenue × margin − campaign cost.',
      'Revenue is not profit. Judge a campaign against its goal and its cost.',
    ],
    words: [
      { term: 'campaign', means: 'a planned push with a goal, a budget and a start and end date' },
      { term: 'impression', means: 'one time an ad is shown to a person' },
      { term: 'click rate', means: 'clicks divided by views, as a percent' },
      { term: 'cost per sale', means: 'the campaign cost divided by the number of sales it brought' },
      { term: 'return on spend', means: 'the profit after campaign cost, as a share of that cost (often called ROI)' },
      { term: 'gross margin', means: 'the share of revenue left after the direct cost of the product' },
    ],
    homework: {
      deed: 'Write a measurable objective and a results sheet for a pretend campaign',
      how: 'Imagine a campaign for a school club or a small business you know. Write an objective with a number, an action and a date. Invent a budget and results for reach, responses and sales, with rates. Compute the cost per sale and the profit after the campaign. Then write one sentence saying whether you would run it again.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bike-share company says, “People need electric scooters.” Thinking in terms of needs, what should the company study first?',
    replies: ['How many scooters rivals sell', 'How people get around the city, and what else could fill that need', 'Which colors scooters come in', 'The cost of batteries'],
    right: 1,
    why: 'The need is getting around. A scooter is one want, and buses, bikes and walking all fill the same need, so they are competitors too.',
  },
  {
    ask: 'A bank groups customers as “saves monthly,” “saves rarely” and “never saves.” Which basis of segmentation is this?',
    replies: ['Geographic', 'Demographic', 'Behavioral', 'Psychographic'],
    right: 2,
    why: 'The groups are sorted by what customers do. Behavioral segments come from actions, such as how often someone buys or saves.',
  },
  {
    ask: 'A town has 10,000 households. 20% have a toddler. Half of those would pay $200 a year for a safety service. How much is the segment worth?',
    replies: ['$100,000', '$400,000', '$200,000', '$1,000,000'],
    right: 2,
    why: '10,000 × 0.20 = 2,000 households with a toddler. Half of them is 1,000. 1,000 × $200 = $200,000 a year. $400,000 forgets the half.',
  },
  {
    ask: 'Which positioning statement names a target, a category, one benefit and a reason to believe?',
    replies: [
      'We make good bread.',
      'Best bread, best price, best service.',
      'Our brand is for everyone who loves quality.',
      'For new parents, Calm Cart is the grocery delivery that arrives without waking the baby, because drivers never ring the bell.',
    ],
    right: 3,
    why: 'Only the last has all four parts: a target (new parents), a category (grocery delivery), one benefit and a reason to believe. The others are vague or claim everything.',
  },
  {
    ask: 'A premium running-shoe brand cuts its price in half and puts the shoes in a bargain bin. Which idea from class explains the risk?',
    replies: [
      'The four Ps send mixed messages that clash with the position',
      'Variable costs are now fixed',
      'The target market has shrunk to a niche',
      'Break-even has fallen',
    ],
    right: 0,
    why: 'Price and place now say “bargain” while the position says “premium.” The four Ps must tell one story or customers distrust the brand.',
  },
  {
    ask: 'A scarf costs $12 to make and sells for $20. What is the margin?',
    replies: ['40%', '60%', '67%', '8%'],
    right: 0,
    why: 'Profit is $8. Margin = profit ÷ price = 8 ÷ 20 = 40%. The markup on cost would be 8 ÷ 12, about 67%.',
  },
  {
    ask: 'Rent is $1,200 a month. Each unit sells for $15 and costs $9 to make. How many units must be sold a month to break even?',
    replies: ['80', '100', '133', '200'],
    right: 3,
    why: 'Contribution per unit is $15 − $9 = $6. Break-even = $1,200 ÷ $6 = 200 units.',
  },
  {
    ask: 'Which channel choice fits a $50,000 piece of factory equipment sold to a few dozen buyers?',
    replies: ['Coupons in a newspaper insert', 'Personal selling by a trained representative', 'Free samples at festivals', 'A billboard on a highway'],
    right: 1,
    why: 'A big, complex purchase by few buyers needs a person who can explain, answer questions and negotiate. Mass tools waste money on people who cannot buy.',
  },
  {
    ask: 'Which is a measurable campaign objective?',
    replies: ['Make people love us', 'Be more visible', 'Increase buzz', 'Win 300 new subscribers by June 30'],
    right: 3,
    why: 'It has a number, an action and a date, so you can say whether it succeeded. The others cannot be counted.',
  },
  {
    ask: 'A campaign costs $1,000 and brings 40 sales of $50 each at a 50% gross margin. What is the profit after the campaign cost?',
    replies: ['$1,000', '$0', '−$1,000', '$500'],
    right: 1,
    why: 'Revenue is 40 × $50 = $2,000. Gross profit is half of that, $1,000. Subtract the $1,000 campaign cost: profit is $0. It broke even.',
  },
];
