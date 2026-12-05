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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mkt201-5',
    title: 'Sizing and choosing a segment on a real case',
    minutes: 14,
    goals: [
      'Size a segment from the bottom up and list the assumptions behind it',
      'Sort real customers by behavior, not by labels like “student”',
      'Turn a segment’s size into the share you could honestly win',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. This unit is practice on messier cases, until you are sure. Today we size and choose a segment.',
        board: {
          title: 'MKT 201 · Practice: choosing a segment',
          lines: [
            'Size it from the bottom up, one filter at a time',
            'Write down every assumption',
            'Sort people by what they do, not by a label',
            'Then ask: how much of it can I really win?',
          ],
        },
      },
      { say: 'Our case: a campus has 18,000 students. A friend wants to start a bike repair stand. Is there a segment here worth chasing?' },
      {
        say: 'Start with the crowd and filter down. Each filter is a guess, so each one goes on a list of assumptions you can check later.',
        board: {
          title: 'Worked example: bike repair stand',
          lines: [
            '18,000 students',
            '× 40% live off campus = 7,200',
            '× 30% bike to class = 2,160',
            '× 25% would pay for yearly tune-ups = 540',
            '× $60 a year = $32,400 a year',
          ],
        },
      },
      { say: 'That $32,400 is the segment, not your income. And every percent in it is a guess. Keep the list: where did each number come from?' },
      { say: 'Real people do this at work. A shop owner sizes a niche before ordering stock, and a founder does it before asking anyone for money.' },
      { say: 'Good sources for a filter: a census table, your school’s enrollment page, a short survey of twenty friends, or the shop’s own sales records.' },
      {
        check: {
          ask: 'A founder says, “There are 20 million students in the country. If we win just 1%, that is 200,000 customers.” What is wrong?',
          replies: [
            'Nothing. One percent is a cautious goal.',
            'The 1% has no reason behind it. Build up from people you can reach.',
            'He should have said 5%, since students love bikes.',
            'Students are a poor market in general.',
          ],
          right: 1,
          why: 'Top-down numbers sound safe, but “just 1%” is a hope, not a plan. Start with the people you can actually reach and work up, as we did with 18,000.',
        },
      },
      { say: 'Your turn. Same method, a different town. Multiply down one filter at a time and write each step.' },
      { say: 'Watch the units as you go. Filters shrink the crowd, so the number of households falls at each step. Only the last step turns it into dollars.' },
      {
        solve: {
          title: 'Size the dog-walking segment',
          prompt: 'A neighborhood has 8,000 households. 35% own a dog. Of those, 40% are away at work 8+ hours a day. Of those, 15% would hire a walker, at $750 a year. How many dollars a year is the segment worth?',
          answer: 126000,
          tolerance: 100,
          unit: 'dollars a year',
          accept: ['$126,000', '126000'],
          hints: [
            'One filter at a time. 8,000 × 0.35 = 2,800 dog households.',
            '2,800 × 0.40 = 1,120. Then × 0.15 = 168 households.',
            '168 households × $750.',
          ],
          solution: '8,000 × 0.35 = 2,800. × 0.40 = 1,120. × 0.15 = 168 households. 168 × $750 = $126,000 a year.',
          after: 'Right. Now notice how few households, 168, sit inside that big number. That is the real count of people you must find.',
        },
      },
      {
        say: 'Here is a trap. Labels hide differences. Two students may share age and income and still want opposite things. Sort by what they do.',
        board: {
          title: 'Label or behavior?',
          lines: [
            '“Student” is a label. It tells you little.',
            '“Rides daily, in the rain, with a flat tire” is behavior.',
            'Behavior shows the need and how to reach them.',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting eight bike riders by behavior',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has eight rider comments for the repair stand. Two of them are both “students,” but watch what they say.',
          steps: [
            {
              do: 'Read the eight comments',
              see: 'Jo: “I ride daily, can’t fix a flat.” Sam: “I ride twice a semester.” Ria: “I fix my own bike.” Lee: “I ride daily, can’t fix it.” Pat: “A weekend toy.” Kim: “Same as Lee.” Tom: “I fix my own.” Eve: “Same as Sam.”',
            },
            {
              do: 'Group them by what they do',
              ask: 'Which riders are the best targets for a paid repair stand?',
              replies: ['Ria and Tom, who know bikes', 'Sam and Eve, who rarely ride', 'Jo, Lee and Kim, who ride daily and cannot fix a bike'],
              right: 2,
              why: 'They depend on the bike and cannot repair it, so they have a real need that a paid stand could meet.',
            },
            {
              do: 'Ask Kofi what he would test first',
              see: 'Kofi: “I would not ask them if they like the stand. I would ask Lee and Kim what they did the last time a tire went flat, and what it cost them.”',
            },
            {
              do: 'Count the segment in your notes',
              ask: 'Of the eight, how many ride daily and want paid repair help?',
              replies: ['Two: Lee and Kim', 'Three: Jo, Lee and Kim', 'Eight: they are all students'],
              right: 1,
              why: 'Jo, Lee and Kim all ride daily and want help. Three of eight is a small sample, so treat it as a hint to check, not as proof.',
            },
          ],
          record: 'In your own words: why do two students of the same age sometimes belong in different segments?',
          after: 'Exactly. Behavior shows who will really buy. Labels only show who is in the room.',
        },
      },
      {
        check: {
          ask: 'You sized a segment at $90,000 a year. A teammate asks how sure you are. What is the best answer?',
          replies: [
            'Very sure. I used a calculator.',
            'Here are my four assumptions and how I will check the shakiest one.',
            'It is the right number because the math works.',
            'I would rather not say, since it might change.',
          ],
          right: 1,
          why: 'Arithmetic only copies your guesses. Showing the assumptions, and testing the weakest, is how you check your own work.',
        },
      },
      {
        say: 'Last step: from the segment to your share. A one-person stand cannot serve everyone. Capacity sets the real limit.',
        board: {
          title: 'From segment to share',
          lines: [
            'Share = what you can serve ÷ what the segment spends',
            'Example: 20 clients × $750 = $15,000',
            '$15,000 ÷ $126,000 ≈ 11.9% of the segment',
          ],
        },
      },
      {
        solve: {
          title: 'Your share of the segment',
          prompt: 'The dog-walking segment is worth $126,000 a year. You are one person who can handle 30 clients at $750 a year each. What percent of the segment is that?',
          answer: 17.9,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['17.86', '17.9%'],
          hints: ['Your revenue at full capacity: 30 × $750.', '$22,500 ÷ $126,000, then × 100.'],
          solution: '30 × $750 = $22,500. $22,500 ÷ $126,000 = 0.1786, about 17.9% of the segment.',
          after: 'Almost a fifth of the segment from one person. That is a bold target, and worth asking if it is believable.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why list your assumptions when you size a segment?',
          look: ['guess', 'check', 'assumption', 'test', 'wrong'],
          model: 'Each filter is a guess. A list shows which numbers are shaky, so you can check the weakest one before you spend money on it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One more habit: ask what each segment will not do. A group that will not pay is a crowd, not a market.' },
      { say: 'Today in one line: size from the bottom up, sort by behavior, list your assumptions, and cap your share by what you can really serve.' },
    ],
    recap: [
      'Size a segment from the bottom up, one filter at a time. A top-down “just 1%” is a hope, not a plan.',
      'Write down every assumption, so you know which guess to check first.',
      'Sort people by what they do. Two people with the same label can want opposite things.',
      'Your share is limited by capacity: what you can serve divided by what the segment spends.',
    ],
    words: [
      { term: 'bottom-up sizing', means: 'estimating a market by multiplying real filters, starting from people you can reach' },
      { term: 'assumption', means: 'a guess your estimate depends on, to be written down and checked' },
      { term: 'capacity', means: 'the most customers you can actually serve' },
      { term: 'share', means: 'the part of a segment’s spending that your business wins' },
      { term: 'sample', means: 'the few people you studied, standing in for the larger group' },
    ],
    homework: {
      deed: 'Size one real segment and list its assumptions in a sheet',
      how: '1. Pick something you could sell to people near you (tutoring, dog walking, bike repair, baked goods).\n2. In a spreadsheet or on paper, start with a real crowd (households in your zip code, students at your school; look the number up).\n3. Write three or four filters, each with a percent you can defend.\n4. Multiply down to customers and then to dollars a year.\n5. Add a column “where this number came from” and mark the shakiest one.\n6. Save or photograph the page.',
      link: 'https://www.census.gov/quickfacts',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mkt201-6',
    title: 'Repairing weak positioning and mixed signals',
    minutes: 14,
    goals: [
      'Spot the common faults in a positioning statement',
      'Repair a weak statement so it names one benefit and real proof',
      'Audit the four Ps of a product for mixed signals',
    ],
    steps: [
      {
        say: 'Unit one taught the positioning statement. Today you become an editor. Most statements you meet are weak, and fixing them is a skill.',
        board: {
          title: 'MKT 201 · Practice: repair a position',
          lines: [
            'Five common faults',
            'A before-and-after repair',
            'Audit the four Ps for mixed signals',
            'Write a repaired statement of your own',
          ],
        },
      },
      {
        say: 'Here are the five faults I see most. If you can name them, you can fix them.',
        board: {
          title: 'Five faults',
          lines: [
            '1. Target too broad (“everyone”)',
            '2. Category vague (“a great company”)',
            '3. Benefit is a feature (“has 12 flavors”)',
            '4. Proof is a boast (“because we care”)',
            '5. Too many benefits at once',
          ],
        },
      },
      {
        say: 'Watch a repair. Before: “For everyone, FreshBox is a great meal service with amazing food because we care.” Four faults in one line.',
        board: {
          title: 'Before → after',
          lines: [
            'BEFORE: For everyone, FreshBox is a great meal service',
            'with amazing food because we care.',
            'AFTER: For busy parents, FreshBox is the dinner kit',
            'that gets a real meal on the table in 20 minutes,',
            'because every kit arrives chopped and measured.',
          ],
        },
      },
      { say: 'The repair picked one target, named a category, turned “amazing” into a time you can count, and offered proof a customer can see in the box.' },
      { say: 'Notice what the repair gave up: it no longer speaks to singles or retirees. That loss is the price of being clear to someone.' },
      { say: 'When you edit, read the statement aloud to a friend. If they cannot say it back in one breath, it is still too busy.' },
      {
        check: {
          ask: 'Which fault does this contain? “For hikers, TrailMix is the snack with 14 ingredients, because we are passionate.”',
          replies: [
            'Target too broad',
            'The benefit is a feature, and the proof is a boast',
            'Too many benefits at once',
            'There is no category',
          ],
          right: 1,
          why: '“14 ingredients” is a feature, not what the hiker gets, and “we are passionate” cannot be checked. Try: lasts all day on the trail, because each bag has 400 calories.',
        },
      },
      {
        lab: {
          title: 'Auditing the four Ps on the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has pinned up a new tea, “Hearth,” positioned as a calm, premium treat. Let’s check the four Ps against that promise.',
          steps: [
            {
              do: 'Read the four mock-ups',
              see: 'Product: matte black tin, loose-leaf tea. Price tag: $4.99 with a “50% OFF” star. Place: a stack by the register at a gas station. Promotion: a loud neon banner, “SALE! SALE!”',
            },
            {
              do: 'Find the P that fits the position',
              ask: 'Which of the four Ps matches “calm and premium”?',
              replies: ['The product: the matte tin', 'The price: 50% off', 'The place: the gas station', 'The promotion: neon SALE banner'],
              right: 0,
              why: 'The quiet tin and the loose leaf suit a premium treat. The other three work against it.',
            },
            {
              do: 'Ask Imogen what to change first',
              see: 'Imogen: “Pick the loudest mismatch. The neon sale banner. It tells the customer this is a bargain, which undoes the tin. Fix the promotion, then the shelf.”',
            },
            {
              do: 'Choose the repair',
              ask: 'Which repair keeps the position consistent?',
              replies: ['Keep the sale banner but make it larger', 'A calm card in a tea shop, sold at the full price', 'Move it to the gas station’s front window', 'Add more discount stars'],
              right: 1,
              why: 'A calm message, a tea shop and a steady price all say the same thing as the tin. Discounts and a gas station would keep sending mixed signals.',
            },
          ],
          record: 'In your own words: what is a “mixed signal,” and which of the four Ps usually causes it?',
          after: 'Good eye. A position is only as strong as its weakest P.',
        },
      },
      { say: 'Mixed signals often come from one lazy P: a bargain price on a luxury product, or a fancy ad for a product the shop can not stock.' },
      { say: 'A quick test on any statement: would your customer, reading it, know what to expect and what to compare you with? If not, repair it.' },
      { say: 'Next, before you write, name the rival. Your customer’s real alternative may be a free habit, like making coffee at home, not another brand.' },
      {
        check: {
          ask: 'A premium pet-food brand sells only through big discount warehouses with “Lowest price!” ads. What is the main problem?',
          replies: [
            'The product P is too strong',
            'Price, place and promotion tell a different story from the premium product',
            'There are too few segments',
            'Nothing. Warehouses sell more.',
          ],
          right: 1,
          why: 'Three Ps say “cheap” while the product says “premium.” Customers sense the clash, and neither group is satisfied.',
        },
      },
      {
        say: 'Your turn. Below is a flawed statement. Repair it: one target, one benefit that has a number or a picture, and proof a customer could check.',
        board: {
          title: 'Your repair task',
          lines: [
            'Fix: For everyone, SwiftFit is the best gym with',
            'great quality because we are the best.',
            'Keep the template: For…, X is the… that…, because…',
            'Name one target and one checkable benefit.',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Repair the positioning statement',
          prompt: 'Rewrite the statement for a gym aimed at one group of people. Keep the template: For…, SwiftFit is the…that…because…. Use one benefit you can count or see and a reason to believe it.',
          starter: 'For everyone, SwiftFit is the best gym with great quality because we are the best.',
          tests: [
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'Starts with “For”', uses: '^\\s*for\\s', flags: 'i' },
            { name: 'Names a category and a benefit with “that”', uses: '\\bthat\\b', flags: 'i' },
            { name: 'Gives a reason with “because”', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Drops the empty words (everyone, best, great, amazing)', lacks: '\\b(everyone|best|great|amazing|quality)\\b', flags: 'i' },
            { name: 'Holds a number or a clock time', uses: '\\d', flags: '' },
          ],
          hints: [
            'Pick who it is for: shift workers, new parents, over-50s, students.',
            'A benefit you can count: “a 30-minute workout,” “open at 4 AM.”',
            'Proof: what the customer would see, like “every class has 6 people.”',
          ],
          solution: 'For night-shift nurses, SwiftFit is the gym that stays open all night, so you can train at 3 AM, because a staffed desk and classes of 8 people run all night.',
          review: 'The professor looks for one clear target, a benefit that can be counted, a reason that can be checked, and none of the empty words.',
          after: 'Much stronger. A nurse reads that and knows if it is for her.',
        },
      },
      {
        note: {
          prompt: 'Write the fault you make most often in positioning, and how you will catch it next time.',
          example: 'I tend to list features. Next time I will ask: so what does the customer get?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In a real job you will do this on a brand’s website, a pitch deck or a package. The skill is the same: find the fault, name it, fix it.' },
      { say: 'Today in one line: edit a position the way you would edit a sentence, and then make sure every P says the same thing.' },
    ],
    recap: [
      'Five common faults: target too broad, vague category, feature as benefit, boasting proof, too many benefits.',
      'Repair a statement by choosing one target, one countable benefit and proof a customer can check.',
      'Audit the four Ps against the position; one mismatched P undoes the rest.',
      'A good test: would the customer know what to expect and what to compare you with?',
    ],
    words: [
      { term: 'mixed signal', means: 'two of the four Ps telling the customer opposite stories' },
      { term: 'reason to believe', means: 'the proof a customer can check that backs up the main benefit' },
      { term: 'feature', means: 'a fact about the product, such as an ingredient or a size' },
      { term: 'benefit', means: 'what the customer gets from a feature, in their terms' },
      { term: 'audit', means: 'a careful check of something against a standard' },
    ],
    homework: {
      deed: 'Repair a real brand’s positioning and audit its four Ps',
      how: '1. Choose a local business or brand that you suspect is unclear.\n2. Find its website or storefront and write what it says to customers, word for word.\n3. Label any of the five faults you see.\n4. Write a repaired positioning statement in the template.\n5. In four short lines, say what its product, price, place and promotion say, and mark any mixed signals.\n6. Keep the page.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mkt201-7',
    title: 'Price math: margin targets, discounts and tests',
    minutes: 14,
    goals: [
      'Set a price from a target margin',
      'Work out how many more units a discount demands',
      'Read a small price test without overreading it',
    ],
    steps: [
      {
        say: 'You know markup from margin and how break-even works. Today we use them the way a manager does: to set a price and to say yes or no to a discount.',
        board: {
          title: 'MKT 201 · Practice: price math',
          lines: [
            'Price from a target margin',
            'What a discount really costs',
            'Reading a small price test',
            'The mistakes that catch beginners',
          ],
        },
      },
      {
        say: 'First: price from a margin. If you want a 40% margin, the cost is 60% of the price. So divide the cost by 0.6, not multiply by 1.4.',
        board: {
          title: 'Price from a target margin',
          lines: [
            'Price = cost ÷ (1 − margin)',
            'Cost $12, margin 40%: $12 ÷ 0.6 = $20',
            'Check: $20 − $12 = $8, and $8 ÷ $20 = 40%',
          ],
        },
      },
      { say: 'People often add 40% to cost and call it a 40% margin. That gives $16.80, whose margin is only about 28.6%. Always check by dividing by the price.' },
      { say: 'Why does it matter? Rent, payroll and tax come out of margin. Too thin a margin and a good month still ends in a loss.' },
      {
        solve: {
          title: 'Price for a margin',
          prompt: 'A phone case costs $18 to make. You want a 30% margin. What price should you charge, to the nearest cent?',
          answer: 25.71,
          tolerance: 0.05,
          unit: 'dollars',
          accept: ['$25.71', '25.714'],
          hints: ['Margin is a share of the price, so cost is 70% of the price.', 'Divide $18 by 0.7.'],
          solution: 'Cost is 100% − 30% = 70% of the price. $18 ÷ 0.7 = $25.71. Check: $25.71 − $18 = $7.71, and $7.71 ÷ $25.71 = 30%.',
          after: 'Good. Notice that $18 × 1.3 would have given $23.40, a margin of only 23%.',
        },
      },
      { say: 'Round to the cent, then check the margin once more. A price a few cents low quietly eats the margin you set.' },
      { say: 'Next, discounts. They feel generous and they are sometimes right, to clear old stock or win a first customer. But count the cost first.' },
      {
        say: 'Now discounts. A price of $20 with a $12 variable cost earns $8 a unit. Take 25% off, so $15, and each unit earns only $3.',
        board: {
          title: 'What a discount costs',
          lines: [
            'Before: $20 − $12 = $8 earned a unit',
            '25% off: $15 − $12 = $3 a unit',
            'A quarter off the price took 62.5% off the earnings',
            'You need far more than 25% more sales',
          ],
        },
      },
      {
        check: {
          ask: 'A product sells for $50 with a $30 variable cost. A 20% discount drops the price to $40. By how much does each unit’s earning fall?',
          replies: ['20%', '25%', '50%', '10%'],
          right: 2,
          why: 'Earnings per unit fall from $20 to $10, which is half. Discounts hit the earning, not the price, so they cost much more than they look.',
        },
      },
      {
        solve: {
          title: 'Break-even after a discount',
          prompt: 'Fixed costs are $1,600 a month. The price is $20 and the variable cost is $12. A sale cuts the price to $15. How many units must sell a month to break even? Round up to a whole unit.',
          answer: 534,
          unit: 'units',
          accept: ['533.4', '533.33'],
          hints: ['Earning a unit now: $15 − $12 = $3.', '$1,600 ÷ $3 = 533.3. Part of a unit cannot be sold, so round up.'],
          solution: 'Contribution is $15 − $12 = $3. $1,600 ÷ $3 = 533.3, so 534 units. At the old price it was $1,600 ÷ $8 = 200 units.',
          after: 'Look at that: 200 units became 534. A discount of 25% demanded more than two and a half times the sales.',
        },
      },
      {
        say: 'Now a test at the demonstration table. A small candle seller tries three prices over three weeks. We will see how much to trust it.',
        board: {
          title: 'Reading a price test',
          lines: [
            'Same product, a different price each week',
            'Look at revenue and at profit',
            'Ask: was anything else different that week?',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the candle price test',
          at: 0,
          intro: 'Come to the demonstration table. A candle seller tried three prices. Each candle costs $6 to make. Let’s read her results.',
          steps: [
            {
              do: 'Read the three weeks',
              see: 'Week 1: price $10, 120 sold. Week 2: price $12, 100 sold. Week 3: price $15, 60 sold. Week 3 was a rainy week with a school holiday.',
            },
            {
              do: 'Work out each week’s profit',
              ask: 'Each candle costs $6. Which price gave the most profit?',
              replies: ['$10: 120 × $4 = $480', '$12: 100 × $6 = $600', '$15: 60 × $9 = $540'],
              right: 1,
              why: '$12 earned $600, more than $480 or $540. Revenue was $1,200, $1,200 and $900, so revenue alone would have missed the answer.',
            },
            {
              do: 'Ask what could spoil the test',
              see: 'The seller: “Week 3 was rainy and a holiday. Fewer people walked by. Maybe $15 would have done fine on a normal week.”',
            },
            {
              do: 'Decide what to do next',
              ask: 'What is the most honest reading?',
              replies: ['$12 is proven best', '$12 looks best, but retest $12 and $15 in similar weeks', 'Raise the price to $20', 'Prices cannot be tested'],
              right: 1,
              why: 'Three weeks, one rainy, is a hint. Rerunning the two top prices in similar weeks tells you far more.',
            },
          ],
          record: 'In your own words: why look at profit and not only at revenue or number sold?',
          after: 'That is how a careful seller reads a test: use it, but doubt it.',
        },
      },
      {
        check: {
          ask: 'A shop’s $10 and $12 prices both brought in $1,200 in a week. What should it look at next?',
          replies: ['Which price is prettier', 'Profit, because making more units costs more', 'Nothing. They are equal.', 'Only the units sold'],
          right: 1,
          why: 'Equal revenue hides a difference: at $10 you sold more units, so you spent more making them. Profit shows which price keeps more.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a 20% discount need much more than 20% extra sales to pay for itself?',
          look: ['margin', 'earn', 'per unit', 'cost', 'profit'],
          model: 'The discount comes straight out of the money earned on each unit, not out of the cost. So each sale earns far less, and you need many more sales to make the same profit.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Two more beginner mistakes. One: pricing from your own wallet, since you are not your customer. Two: forgetting fixed costs like rent and software.' },
      { say: 'Customers also read price as a signal. A very low price can make a product seem poor, which is why price must fit the position.' },
      { say: 'A fair price test changes one thing, runs for similar weeks, and records the weather, the holidays and anything else that could move sales.' },
      { say: 'Today in one line: price from the margin you want, count what a discount really costs, and read a small test with a doubtful eye.' },
    ],
    recap: [
      'Price = cost ÷ (1 − margin). Check by dividing the profit by the price.',
      'A discount comes out of your earning per unit, so it demands many more sales to break even.',
      'Look at profit, not only revenue. Equal revenue can hide very different profit.',
      'A small price test is a hint. Rerun the top prices in similar conditions before you commit.',
    ],
    words: [
      { term: 'target margin', means: 'the share of the price you want to keep as profit' },
      { term: 'contribution', means: 'price minus the variable cost of one unit' },
      { term: 'discount', means: 'a cut from the usual price' },
      { term: 'price test', means: 'trying different prices in a planned way to see how buyers respond' },
      { term: 'revenue', means: 'the money brought in by sales, before costs' },
    ],
    homework: {
      deed: 'Build a price and break-even sheet for a product idea',
      how: '1. Pick a product or service you could sell: cookies, tutoring, a printed design.\n2. In a spreadsheet, list its fixed monthly costs and the variable cost of one unit.\n3. Choose a target margin and compute the price: cost ÷ (1 − margin).\n4. Compute the break-even units at that price.\n5. Add a line for a 20% discount: the new price, new contribution and new break-even.\n6. Save the sheet and write one sentence on what the discount would demand.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mkt201-8',
    title: 'Reading results without fooling yourself',
    minutes: 14,
    goals: [
      'Compute rates, cost per sale and profit for a campaign',
      'Compare two ads fairly when their numbers are small',
      'Name the three traps that make a campaign look better than it was',
    ],
    steps: [
      {
        say: 'Last unit you learned the ladder of results. Today you work it on real-looking numbers, and learn how people fool themselves with them.',
        board: {
          title: 'MKT 201 · Practice: reading results',
          lines: [
            'Work the ladder with real numbers',
            'Cost per sale and profit',
            'Comparing two ads fairly',
            'Three traps',
          ],
        },
      },
      {
        say: 'A small shop spends $300 on an online ad for its $30 gift boxes. We follow the ladder: seen, clicked, bought.',
        board: {
          title: 'Worked example: gift boxes',
          lines: [
            '20,000 saw the ad',
            '400 clicked: 2% click rate',
            '40 bought: 10% of clicks',
            '40 × $30 = $1,200 revenue',
            '$300 ÷ 40 sales = $7.50 cost per sale',
          ],
        },
      },
      { say: 'Each rung has its own rate. A weak click rate means the ad is not drawing people. A weak buy rate means the page or the price is losing them.' },
      { say: 'Now profit. Say each box earns a 40% margin before the ad cost. Gross profit is $480. Take off the $300 ad and $180 is left.' },
      {
        solve: {
          title: 'Profit after the campaign',
          prompt: 'A campaign costs $500. 60 customers buy at $45 each. The margin is 50% before the campaign’s cost. What profit is left after the $500?',
          answer: 850,
          unit: 'dollars',
          accept: ['$850'],
          hints: ['Revenue: 60 × $45 = $2,700.', 'Gross profit is 50% of $2,700 = $1,350. Then subtract $500.'],
          solution: '60 × $45 = $2,700. 50% margin → $1,350. $1,350 − $500 = $850 profit after the campaign cost.',
          after: 'That is the number the owner cares about. Revenue was $2,700, but $850 is what stayed.',
        },
      },
      {
        say: 'Now two ads. Each cost $200 and reached 10,000 people. Ad A: 300 clicks and 15 buyers. Ad B: 200 clicks and 20 buyers. Which is better?',
        board: {
          title: 'Two ads, same spend',
          lines: [
            'Ad A: 300 clicks, 15 buyers',
            'Ad B: 200 clicks, 20 buyers',
            'A: 5% of clicks buy · B: 10% of clicks buy',
            'Same $200 → A $13.33 a sale, B $10 a sale',
          ],
        },
      },
      {
        solve: {
          title: 'Convert clicks to buyers',
          prompt: 'Ad B had 200 clicks and 20 buyers. What percent of its clicks turned into buyers?',
          answer: 10,
          unit: 'percent',
          accept: ['10%'],
          hints: ['Buyers ÷ clicks.', '20 ÷ 200 = 0.10.'],
          solution: '20 ÷ 200 = 0.10, or 10%. Ad A converted 15 of 300, which is 5%.',
          after: 'Yes. Ad A got more clicks, but Ad B turned twice as many of them into customers.',
        },
      },
      {
        say: 'Careful. Fifteen against twenty buyers is a tiny gap, and a few lucky days could flip it. Run it longer before you declare a winner.',
      },
      {
        check: {
          ask: 'Ad A got 15 buyers and Ad B 20 over one weekend. What is the fair conclusion?',
          replies: [
            'B is the proven winner',
            'B looks better, but the numbers are small. Run both longer.',
            'A and B are exactly equal',
            'Neither ad worked',
          ],
          right: 1,
          why: 'With so few sales, chance can swing the gap. B is the one to bet on, but rerun the test before you stop using A.',
        },
      },
      {
        say: 'Now the three traps: sales that would have come anyway, changing two things at once, and showing only the number that looks best.',
        board: {
          title: 'Three traps',
          lines: [
            '1. Credit for sales that would have come anyway',
            '2. Changing two things at once (new ad and new price)',
            '3. Showing only the flattering number',
            'Fix: a baseline, one change, every number',
          ],
        },
      },
      { say: 'Spend is a number you control. Whether it paid is a number you must measure. Keep both in the same sheet, with the date range beside them.' },
      { say: 'A baseline is what you would have sold without the campaign: last month, or a similar week. Only the sales above it belong to the campaign.' },
      {
        check: {
          ask: 'A bakery sells 100 loaves a week. After a flyer drive, it sells 110. The flyers cost $50 and each loaf earns $1.50. What is the campaign’s profit?',
          replies: ['$110, from 110 loaves', 'A loss of $35: 10 extra loaves earn $15, less $50', '$165', '$0'],
          right: 1,
          why: 'Only the extra 10 loaves belong to the flyers: 10 × $1.50 = $15. Subtract $50 and you lose $35. Counting all 110 would have hidden the loss.',
        },
      },
      {
        check: {
          ask: 'A team launches a new ad and raises its price in the same week. Sales fall. What is the problem with the test?',
          replies: [
            'The ad was too short',
            'Two changes happened at once, so no one knows which caused the drop',
            'Prices should never change',
            'Sales always fall in a test',
          ],
          right: 1,
          why: 'With two changes you cannot tell which one mattered. Change one thing at a time, then read the result.',
        },
      },
      {
        note: {
          prompt: 'Describe a time you judged something good or bad on too little evidence. What would a baseline have shown?',
          example: 'I thought my study group helped after one good quiz. My baseline was usually 70.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Round numbers honestly. If 7 of 40 people bought, say “about 18%” and give the 7 and the 40, so a reader can check you.' },
      { say: 'Managers trust a result more when you show the bad numbers too. A report that hides the weak rung will not be trusted twice.' },
      { say: 'Today in one line: count every rung, compare to a baseline, change one thing at a time and show every number.' },
    ],
    recap: [
      'Work the ladder: reach, clicks, buyers, then cost per sale and profit after the campaign cost.',
      'Compare ads by what share of clicks buy, but with small numbers, run them longer first.',
      'Count only the sales above a baseline; the rest would have come anyway.',
      'Change one thing at a time, and show every number, not only the flattering one.',
    ],
    words: [
      { term: 'conversion rate', means: 'the share of people at one step who go on to the next, such as clicks that become buyers' },
      { term: 'cost per sale', means: 'what you spent divided by the sales you got' },
      { term: 'baseline', means: 'what would have happened without the campaign' },
      { term: 'gross profit', means: 'revenue minus the direct cost of making what was sold' },
      { term: 'chance', means: 'random luck that can swing small numbers' },
    ],
    homework: {
      deed: 'Score a real ad or promotion with a results sheet and baseline',
      how: '1. Find an ad or promotion you can see numbers for: your own post, a club poster you made, or a made-up one with invented but realistic numbers.\n2. Make a small table: reach, responses, sales, spend.\n3. Compute the click or response rate, the conversion rate, the cost per sale and the profit.\n4. Write the baseline: what you would have had without it.\n5. Write two sentences: did it pay, and how sure are you?\n6. Save the page.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mkt201-9',
    title: 'The client brief: from “more customers” to a plan',
    minutes: 14,
    goals: [
      'Ask a client the questions that turn a wish into a creative brief',
      'Write the parts of a one-page brief, with a number for success',
      'Send the brief back for sign-off in a short, clear email',
    ],
    steps: [
      {
        say: 'Now we leave practice and go to work. Each lesson in this unit is one real case. Today: a bakery owner walks in and says, “I need more customers.”',
        board: {
          title: 'MKT 201 · On the job: the client brief',
          lines: [
            'A wish is not a plan',
            'Five questions to ask the client first',
            'The one-page brief',
            'The email that gets it signed off',
          ],
        },
      },
      { say: 'Maria owns Corner Loaf, a small bakery. She wants a flyer by Friday. A weak marketer starts designing. A good one starts asking.' },
      {
        say: 'Five questions turn “more customers” into something you can do. Ask them in a meeting or a short call, and write down the answers.',
        board: {
          title: 'Five questions for the client',
          lines: [
            '1. What should happen, in numbers, by when?',
            '2. Who exactly do you want to reach?',
            '3. What is the one thing they should remember?',
            '4. What is the budget and the deadline?',
            '5. What has worked or failed before?',
          ],
        },
      },
      { say: 'Maria answers: 40 new customers in a month, families within a mile, fresh bread baked at 6 AM, $120 for printing, flyers out by Saturday.' },
      { say: 'Now you can write the brief. Agencies, in-house teams and freelancers all use one, because it keeps everyone aiming at the same thing.' },
      {
        say: 'A brief fits on one page. Tools: a Google Doc or Word template is plenty. Designers then work from it in a tool like Canva or Adobe Express.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Objective: 40 new customers in 30 days',
            'Audience: families within a mile',
            'Single message: fresh bread, baked at 6 AM',
            'Call to action + tracking: bring the flyer, code LOAF10',
            'Budget $120 · Deadline: out by Saturday',
          ],
        },
      },
      { say: 'The tracking line is the one beginners forget. If the flyer carries a code, a coupon or a QR link, you can count who came because of it.' },
      {
        check: {
          ask: 'A client says, “Make us look more modern.” What is the best next move?',
          replies: [
            'Redesign the logo right away',
            'Ask what should change for customers, in numbers and by when',
            'Say yes and start a mood board',
            'Tell her modern is not a goal',
          ],
          right: 1,
          why: '“More modern” is a wish. Asking what should change for customers, and by how much, gives you an objective you can measure.',
        },
      },
      {
        lab: {
          title: 'Judging three flyers against the brief',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen pinned up three flyer drafts for Corner Loaf. Check each one against Maria’s brief.',
          steps: [
            {
              do: 'Read the three drafts',
              see: 'A: “Corner Loaf! Cakes, bread, pies, coffee, sandwiches, catering, gift cards!” B: “Fresh bread, baked at 6 AM. Bring this flyer, get 10% off.” C: A big photo and the logo, with no words.',
            },
            {
              do: 'Find the single message',
              ask: 'Which draft carries one message and a way to count responses?',
              replies: ['A: it lists everything', 'B: one message and a reason to bring the flyer', 'C: the photo says it all'],
              right: 1,
              why: 'B has one message and an action. Because the flyer has to be brought in, Maria can count them. A buries the point and C has no action.',
            },
            {
              do: 'Check the claim with Imogen',
              see: 'Imogen: “The claim must be true. If the bread is not really baked at 6 AM, the flyer promises something the shop cannot keep. We confirm with Maria before it prints.”',
            },
            {
              do: 'Check the reading',
              ask: 'What else should Imogen check before sending B to the printer?',
              replies: ['That the text is big and dark enough to read at a glance', 'That the font is rare', 'That it has more colors'],
              right: 0,
              why: 'A flyer is read in seconds, often outdoors. Large, high-contrast text, and photos and fonts you are allowed to use, come before decoration.',
            },
          ],
          record: 'In your own words: what makes draft B work, and what does the code or the “bring this flyer” line give the owner?',
          after: 'Right. A brief gives you a standard to judge the work by, not just a taste.',
        },
      },
      { say: 'Notice what Maria did not say: “be creative.” A brief gives the creativity a target, so the clever part has a job to do.' },
      { say: 'Standards matter at work. Claims must be true, because advertising that misleads breaks the law in the U.S. and loses a client’s trust.' },
      { say: 'Use only photos, music and fonts you have the right to use. A stock photo site’s license, or Maria’s own pictures, keep you safe.' },
      {
        say: 'Last step: tell the client what you heard, and ask her to confirm it before you spend her money. A short email does it.',
        board: {
          title: 'The sign-off email',
          lines: [
            'Thank them, in one line',
            'State the objective, audience, message and budget',
            'Give the deadline and the tracking idea',
            'Ask them to confirm; start only after they do',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the sign-off email to Maria',
          prompt: 'Write a short email to Maria that confirms the brief: the objective with a number, the budget, and a request that she confirm before you start. Replace the vague draft.',
          starter: 'Hi Maria, I will make you a nice flyer to get more customers. Thanks.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'States the objective or goal', uses: '\\b(objective|goal)\\b', flags: 'i' },
            { name: 'Uses numbers', uses: '\\d', flags: '' },
            { name: 'Mentions the budget', uses: '\\bbudget\\b', flags: 'i' },
            { name: 'Asks her to confirm or approve', uses: '\\b(confirm|approve|sign off)\\b', flags: 'i' },
            { name: 'Drops vague words (nice, stuff, things)', lacks: '\\b(nice|stuff|things)\\b', flags: 'i' },
          ],
          hints: [
            'Open by thanking her, then state the objective as a number and a date.',
            'Name the audience and the single message in one sentence.',
            'End by asking her to confirm before you start the design.',
          ],
          solution: 'Hi Maria, thanks for talking today. Here is the plan for the flyer. The objective is 40 new customers in 30 days, counted with the code LOAF10 at the register. The audience is families within a mile, and the single message is fresh bread, baked at 6 AM. The budget is $120 for printing, and the flyers go out the first Saturday. Please reply to confirm these points, and I will start the design once you approve. Thanks, Sam',
          review: 'The professor looks for a counted objective, a clear audience and message, the budget, and a plain request to confirm, in a polite tone.',
          after: 'That is an email an employer would be glad to see: short, specific and ready to be signed.',
        },
      },
      {
        check: {
          ask: 'Why wait for the client to confirm the brief before you start designing?',
          replies: [
            'It is a legal rule',
            'It makes the client feel important',
            'A shared, written target prevents costly rework and disputes',
            'Designers cannot start without a signature',
          ],
          right: 2,
          why: 'A misunderstanding found after the printing costs real money. A written, confirmed brief gives both sides one target to judge the work by.',
        },
      },
      {
        note: {
          prompt: 'Write the first two questions you would ask a real client, and why each matters.',
          example: 'What should happen in numbers, by when? Otherwise I cannot tell whether the work succeeded.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Today in one line: ask five questions, write a one-page brief with a number, and get it confirmed before you design a thing.' },
    ],
    recap: [
      'A wish like “more customers” becomes a plan only after you ask for numbers, an audience, one message, a budget and history.',
      'A one-page brief holds objective, audience, single message, call to action with tracking, budget and deadline.',
      'Claims in marketing must be true, and photos, music and fonts must be ones you may use.',
      'Send the brief back by email and start only once the client confirms it.',
    ],
    words: [
      { term: 'creative brief', means: 'a one-page plan that tells everyone what a piece of marketing is for and who it is for' },
      { term: 'objective', means: 'the result you want, stated with a number and a date' },
      { term: 'call to action', means: 'the one thing you want the reader to do next' },
      { term: 'tracking code', means: 'a coupon, code or link that lets you count who responded' },
      { term: 'sign-off', means: 'the client’s written approval to go ahead' },
    ],
    homework: {
      deed: 'Write a one-page brief for a real small business or club',
      how: '1. Choose a business, club or event near you that wants more customers or members. Ask the owner or organizer five questions (or use your own project).\n2. Write their answers on one page: objective with a number and date, audience, single message, call to action with a tracking idea, budget, deadline.\n3. Write a short email that sends the brief back and asks them to confirm.\n4. Send it (or save it as a draft) and keep the page.',
      link: 'https://www.canva.com/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mkt201-10',
    title: 'Talking to customers: interviews and short surveys',
    minutes: 14,
    goals: [
      'Write interview questions about what people did, not what they might do',
      'Spot and rewrite leading questions',
      'Tally a small survey in a spreadsheet and say what it can and cannot show',
    ],
    steps: [
      {
        say: 'Our next case. A founder has an idea: a laundry pickup service for students. She wants to know if anyone will pay. How does she find out?',
        board: {
          title: 'MKT 201 · On the job: talking to customers',
          lines: [
            'Ask about the past, not the future',
            'Leading questions and their repairs',
            'A short survey and a tally',
            'Respect: consent and privacy',
          ],
        },
      },
      { say: 'She could ask friends, “Would you use this?” Almost everyone says yes to be kind. Yes costs nothing. Past behavior is more reliable.' },
      {
        say: 'Kofi, our researcher, asks about the last time the problem happened. A real story shows the need, the cost and what people did about it.',
        board: {
          title: 'Ask about the past',
          lines: [
            'Weak: “Would you use a laundry pickup service?”',
            'Better: “What did you do the last time you needed',
            'laundry done?” Then: “How much did that cost?”',
            'Stories beat opinions.',
          ],
        },
      },
      {
        say: 'A leading question pushes the answer. “Don’t you think laundry is a pain?” invites a yes. A neutral one lets people say what they truly think.',
        board: {
          title: 'Leading questions',
          lines: [
            'Leading: “Don’t you love saving time?”',
            'Leading: “Wouldn’t a pickup be great?”',
            'Neutral: “How do you handle laundry now?”',
            'Rule: leave your hopes out of the question.',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is the best for learning whether students need the service?',
          replies: [
            'Wouldn’t you love not doing laundry?',
            'Would you pay $15 a week for pickup?',
            'Tell me about the last time you did laundry. What was the hardest part?',
            'Do you think laundry is a waste of time?',
          ],
          right: 2,
          why: 'It asks for a real past event and lets the person name the problem. The other three hint at the answer or ask for a guess about the future.',
        },
      },
      {
        lab: {
          title: 'Choosing questions at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has five draft questions for the laundry study. Help him keep the ones that give true answers.',
          steps: [
            {
              do: 'Read the five drafts',
              see: '1. “What did you do last time you needed laundry done?” 2. “Wouldn’t a pickup service be great?” 3. “How much did your last trip cost?” 4. “Would you tell friends about this?” 5. “How often do you wash clothes a month?”',
            },
            {
              do: 'Keep the good ones',
              ask: 'Which set is the best to keep?',
              replies: ['1, 3 and 5', '2, 4 and 5', '1, 2 and 4'],
              right: 0,
              why: 'Questions 1, 3 and 5 ask about real, recent behavior and cost. Question 2 leads, and 4 asks for a flattering guess about the future.',
            },
            {
              do: 'Ask Kofi what to do with the number',
              see: 'Kofi: “Interviews tell you why. A survey tells you how many. Start with five or six interviews, then ask the same questions to a few dozen people in a short form.”',
            },
            {
              do: 'Think about who is asked',
              ask: 'The founder only asks her roommates. What is the risk?',
              replies: ['None. Roommates are honest.', 'They are a small, similar group and may not match all students', 'Roommates cannot use forms'],
              right: 1,
              why: 'A few friends may share her habits. Reach people a little different from you, and say how many you asked.',
            },
          ],
          record: 'In your own words: why is “what did you do last time” a better question than “would you use this”?',
          after: 'That is the core of customer research: collect what people did, then count it.',
        },
      },
      { say: 'Write down who you asked and how you found them. You will need that line when you report what the answers mean.' },
      { say: 'Keep a survey short: five to eight questions, so people finish it. Free tools such as Google Forms collect the answers into a spreadsheet for you.' },
      { say: 'Mix question types. Multiple choice is easy to count. One open question, like “What was the hardest part?”, shows you things you did not think to ask.' },
      {
        say: 'In the sheet, one row per person. To count how many chose an answer, use a COUNTIF formula, then divide by the number of rows.',
        board: {
          title: 'Tallying in a spreadsheet',
          lines: [
            'One row per person, one column per question',
            '=COUNTIF(B2:B49, "laundromat")  → how many',
            '=COUNTA(B2:B49)  → how many answered',
            'Share = count ÷ answered',
          ],
        },
      },
      {
        solve: {
          title: 'Tally a small survey',
          prompt: '48 students answered. 30 said they did their last laundry at an off-campus laundromat. What percent of the 48 is that?',
          answer: 62.5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['62.5%', '62.50'],
          hints: ['Divide the count by the number who answered.', '30 ÷ 48, then × 100.'],
          solution: '30 ÷ 48 = 0.625, which is 62.5%. In a sheet: =COUNTIF(B2:B49,"laundromat")/COUNTA(B2:B49).',
          after: 'Good. And say how you sampled: “62.5% of 48 students I surveyed” is honest. “62.5% of all students” is not.',
        },
      },
      { say: 'Be honest about the limits. Forty-eight people from one dorm cannot speak for a whole university. Say who you asked and how many.' },
      {
        check: {
          ask: 'In a survey of 48 students at one dorm, 62.5% used a laundromat. What is the honest way to report it?',
          replies: [
            'Most students use laundromats',
            '62.5% of the 48 students I surveyed at one dorm did',
            'Laundromats are used by nearly two thirds of all adults',
            'The survey proves the service will succeed',
          ],
          right: 1,
          why: 'Your result belongs to the people you actually asked. Stretching it to all students or all adults claims more than your sample can support.',
        },
      },
      { say: 'Respect the people you ask. Tell them why you are asking, ask only what you need, and keep names out of your notes unless they agree.' },
      { say: 'If people are under 18, get a parent’s or guardian’s permission and follow your school’s rules. Never use a “survey” as a cover for a sales pitch.' },
      {
        code: {
          kind: 'write',
          title: 'Rewrite three leading questions',
          prompt: 'Replace the leading questions with exactly three neutral ones about what students did and what it cost. Use “last time” in at least one.',
          starter: 'Don’t you think laundry is a pain? Would you like a pickup service? Wouldn’t you love to save time?',
          tests: [
            { name: 'Exactly three questions', count: '\\?', min: 3, max: 3 },
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Asks about the “last time”', uses: '\\blast time\\b', flags: 'i' },
            { name: 'Asks how often, how much or what did', uses: '\\b(how (often|much|many)|what did)\\b', flags: 'i' },
            { name: 'No leading phrases', lacks: '(don.t you|wouldn.t you|would you (like|love|buy|use)|\\blove\\b|\\bgreat\\b)', flags: 'i' },
          ],
          hints: [
            'Start with “What did you do the last time…”',
            'Add a number question: how often, or how much it cost.',
            'Leave out words like “love,” “great” and “don’t you.”',
          ],
          solution: 'What did you do the last time you needed laundry done? How often do you wash clothes in a month? How much did your last load cost you?',
          review: 'The professor looks for neutral questions about past behavior and cost, with no hint of the answer the asker hopes for.',
          after: 'Much better. Those three questions will get you stories and numbers you can trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do people say yes to “Would you use this?” and why can’t you trust that yes?',
          look: ['polite', 'cost', 'nothing', 'past', 'behavior'],
          model: 'Saying yes is polite and costs nothing, so people do it to be kind. What they actually did last time shows a real need, so ask about that.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Today in one line: ask about the past, keep your hopes out of the question, count carefully and report only what your sample shows.' },
    ],
    recap: [
      'Ask what people did and what it cost the last time, not whether they would use something.',
      'A leading question hints at the answer. Rewrite it to be neutral.',
      'Interviews show why, surveys show how many; tally with one row per person and a COUNTIF.',
      'Report results for the people you really asked, and treat them with consent and privacy.',
    ],
    words: [
      { term: 'leading question', means: 'a question worded so that it pushes the person toward a certain answer' },
      { term: 'interview', means: 'a one-on-one conversation to learn how a person thinks and acts' },
      { term: 'survey', means: 'a short set of questions asked of many people so the answers can be counted' },
      { term: 'sample', means: 'the people you actually asked, who stand in for a larger group' },
      { term: 'consent', means: 'a person’s clear agreement to take part, once they know why you are asking' },
    ],
    homework: {
      deed: 'Interview three real people and tally one answer',
      how: '1. Pick a problem you could solve for people near you (a study tool, a service, a product).\n2. Write three neutral questions about what people did the last time it happened and what it cost.\n3. Ask three adults who agree to answer (no names in your notes unless they say yes).\n4. Write their answers in a sheet with one row each, then tally one answer and write one sentence on what you can and cannot say from only three people.\n5. Keep the sheet.',
      link: 'https://www.google.com/forms/about/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mkt201-11',
    title: 'The manager’s question: “Can we run 20% off?”',
    minutes: 14,
    goals: [
      'Build a small discount table in a spreadsheet',
      'Answer a manager with a number: how many more units a discount needs',
      'Describe a sale honestly and offer alternatives to a deep discount',
    ],
    steps: [
      {
        say: 'Your next case lands in your inbox. You work for an outdoor store. The manager writes: “Can we run 20% off the water bottle this week?”',
        board: {
          title: 'MKT 201 · On the job: the discount question',
          lines: [
            'Turn a request into a table',
            'Spreadsheet formulas you will use',
            'The honest answer, with a number',
            'Alternatives, and the rules on sale prices',
          ],
        },
      },
      { say: 'First step at any job: restate the request in your own words and ask what the manager wants to happen. Here, to sell more, or to clear stock?' },
      { say: 'A weak answer is “sure” or “no.” A strong one is a number. Managers want to know what a decision will cost and what it must earn.' },
      {
        say: 'Collect the facts first: price $40, variable cost $22, about 500 bottles in a normal week. Then build a small table in Google Sheets or Excel.',
        board: {
          title: 'The facts',
          lines: [
            'Price $40 · Variable cost $22',
            'Usual week: 500 bottles',
            'Earning per bottle: $40 − $22 = $18',
            'Usual weekly earning: 500 × $18 = $9,000',
          ],
        },
      },
      {
        say: 'Put each fact in its own cell and let formulas do the arithmetic, so you can change a number and watch the answer move.',
        board: {
          title: 'Formulas for the table',
          lines: [
            'B2 price · B3 cost · B4 discount (0.20)',
            'New price:  =B2*(1-B4)',
            'Earning per unit:  =B2*(1-B4)-B3',
            'Units to match:  =9000/(B2*(1-B4)-B3)',
          ],
        },
      },
      { say: 'At 20% off the price is $32 and each bottle earns $10, not $18. To keep $9,000 the store must sell 900 bottles, which is 80% more than usual.' },
      {
        check: {
          ask: 'At 20% off, the store must sell 900 bottles to earn what 500 earned. What does that tell the manager?',
          replies: [
            'A 20% discount needs only 20% more sales',
            'It needs about 80% more sales just to stand still on earnings',
            'Discounts always raise profit',
            'The price is now too low to sell',
          ],
          right: 1,
          why: 'The discount is paid out of the money each bottle earns, so earnings per bottle fall from $18 to $10. The store needs far more sales to break even on the change.',
        },
      },
      {
        lab: {
          title: 'Build the discount table',
          at: 0,
          intro: 'Come to the demonstration table. We will fill in the table for 10%, 20% and 30% off, using the water bottle’s numbers.',
          steps: [
            {
              do: 'Fill in the 10% row',
              ask: 'At 10% off, the price is $36. Each bottle earns $14. How many bottles match $9,000?',
              replies: ['643', '500', '900'],
              right: 0,
              why: '$9,000 ÷ $14 = 642.9, so 643 bottles. That is about 29% more than the usual 500.',
            },
            {
              do: 'Fill in the 30% row',
              ask: 'At 30% off, the price is $28 and each bottle earns $6. How many bottles match $9,000?',
              replies: ['750', '1,500', '900'],
              right: 1,
              why: '$9,000 ÷ $6 = 1,500 bottles. That is triple the usual sales, and the store may not have the stock or the shoppers.',
            },
            {
              do: 'Ask the buyer about the stock',
              see: 'The buyer: “We have 800 bottles in the stockroom. A 20% sale needing 900 would sell us out and still not reach $9,000.”',
            },
            {
              do: 'Choose the recommendation',
              ask: 'What is the best recommendation to the manager?',
              replies: ['Run 30% off to move the stock fast', 'Skip the deep cut; try 10% or a bundle, and compare with last week', 'Run 20% off for the whole month'],
              right: 1,
              why: 'The table shows deep cuts need unreachable sales. A small discount or a bundle costs less, and comparing with a normal week tells you if it helped.',
            },
          ],
          record: 'In your own words: how does a table of three discounts help a manager decide?',
          after: 'That is exactly the analysis a manager can act on: a few rows, a clear number and a recommendation.',
        },
      },
      {
        solve: {
          title: 'The 15% question',
          prompt: 'Price $40, variable cost $22, usual earning $9,000 a week. A 15% discount makes the price $34. How many bottles must sell in a week to earn $9,000?',
          answer: 750,
          unit: 'bottles',
          hints: ['New price: $40 × 0.85 = $34. Earning per bottle: $34 − $22.', '$12 a bottle. Now $9,000 ÷ $12.'],
          solution: '$40 × 0.85 = $34. $34 − $22 = $12 earned a bottle. $9,000 ÷ $12 = 750 bottles, which is 50% more than usual.',
          after: 'Good. Notice that 15% off needed 50% more sales. The gap widens quickly.',
        },
      },
      { say: 'Alternatives often cost less than a cut: a bundle, such as a bottle with a free carabiner, loyalty points, or free shipping over a limit.' },
      { say: 'A bundle keeps the price on the tag and adds value. The shopper feels a gain, and your cost is only the extra item.' },
      { say: 'If the store truly needs to clear stock, a discount can be right. The point is to choose it with the numbers in front of you.' },
      {
        say: 'Now the rules. In the U.S., a “regular” or “was” price in an ad should be a price you really charged. A fake “was” price misleads shoppers.',
        board: {
          title: 'Honest sale prices',
          lines: [
            '“Was $40” must be a real earlier price',
            'State the end date and any limits plainly',
            'Do not run out of stock on a sale you advertised',
            'Check your state and the FTC’s guidance',
          ],
        },
      },
      {
        check: {
          ask: 'A store marks a jacket “Was $200, now $100,” but it never sold the jacket for $200. What is the problem?',
          replies: [
            'Nothing. It is just marketing.',
            'The “was” price is not real, which can mislead shoppers and break advertising rules',
            'The jacket should cost less',
            'The sale price is too high',
          ],
          right: 1,
          why: 'A comparison price that was never charged gives shoppers a false picture of the saving. Use real prices, and check your state’s and the FTC’s rules.',
        },
      },
      {
        note: {
          prompt: 'Write the two sentences you would send the manager: your recommendation and the number behind it.',
          example: 'I would not run 20% off. It needs 900 bottles, 80% above normal. I suggest 10% with a bundle.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'When you send the answer, keep it short: the recommendation, the number behind it, and the table attached for anyone who wants to check.' },
      { say: 'Today in one line: answer a discount request with a table, a number and an alternative, and keep every price honest.' },
    ],
    recap: [
      'Turn a request into a small table: price, cost, discount, earning per unit and units needed to match.',
      'A discount comes out of the earning per unit, so 20% off can demand about 80% more sales.',
      'A good answer to a manager gives a number, a recommendation and an alternative such as a bundle.',
      'Comparison prices in ads should be real, and a sale should state its end date and limits.',
    ],
    words: [
      { term: 'earning per unit', means: 'the price minus the variable cost of one unit' },
      { term: 'units to match', means: 'how many units must sell at a new price to earn what was earned before' },
      { term: 'bundle', means: 'two or more items sold together as one offer' },
      { term: 'reference price', means: 'the “regular” or “was” price an ad compares a sale price with' },
      { term: 'stock', means: 'the goods a store holds ready to sell' },
    ],
    homework: {
      deed: 'Build a three-row discount table in a spreadsheet and write the memo',
      how: '1. Choose a product with a price you can find (a store item, or one you invent).\n2. In a spreadsheet, enter price, variable cost and a usual weekly sales figure.\n3. Add three rows for 10%, 20% and 30% off using the formulas from class: new price, earning per unit, units to match.\n4. Write three sentences to an imaginary manager: your recommendation, the number behind it, and one alternative to a discount.\n5. Save the sheet and the memo.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mkt201-12',
    title: 'The results report and the honest ad',
    minutes: 14,
    goals: [
      'Pull numbers from an ad dashboard into a one-page results report',
      'Write the report so a busy manager can act on it',
      'Keep a campaign truthful: claims, endorsements and disclosure',
    ],
    steps: [
      {
        say: 'Last case in this unit. A café ran a month of free social posts with a coupon code. Your manager says, “Tell me how it went.” What do you send?',
        board: {
          title: 'MKT 201 · On the job: the report and the honest ad',
          lines: [
            'Where the numbers come from',
            'The one-page report',
            'Writing it for a busy manager',
            'Truth in advertising',
          ],
        },
      },
      {
        say: 'Numbers come from three places: the platform’s dashboard (every social site has one), the till or coupon count, and your own sheet.',
        board: {
          title: 'Where the numbers come from',
          lines: [
            'Platform dashboard: reach, likes, link clicks',
            'The till: how many used the coupon code',
            'Your sheet: spend, dates, the baseline',
            'Export to a spreadsheet; keep the dates',
          ],
        },
      },
      { say: 'Tracking links help. Many teams add tags, called UTM tags, to a web address so their analytics show which post sent each visitor.' },
      {
        say: 'A good report is one page, with the answer first. Managers read the top and stop. Put what happened, against the goal, in the first line.',
        board: {
          title: 'The one-page report',
          lines: [
            '1. Result against the objective (45 of 60 goal)',
            '2. The key numbers: reach, clicks, orders, spend',
            '3. What we learned',
            '4. What I recommend next',
          ],
        },
      },
      { say: 'Our café aimed for 60 coupon orders in a month. Spend was $150 in time and printing. 45 orders came in, and each order earns about $8 in gross profit.' },
      {
        solve: {
          title: 'Profit after the campaign',
          prompt: 'The café’s campaign cost $150. It brought 45 coupon orders, each earning about $8 in gross profit. What is the profit after the $150?',
          answer: 210,
          unit: 'dollars',
          accept: ['$210'],
          hints: ['Gross profit: 45 × $8.', 'Then subtract the $150 spent.'],
          solution: '45 × $8 = $360 gross profit. $360 − $150 = $210 profit after the campaign cost. The objective was 60 orders, so it hit 75% of the goal.',
          after: 'So it missed the target and still made money. A fair report says both.',
        },
      },
      {
        check: {
          ask: 'The campaign hit 45 of its 60-order goal and made $210. Which opening line is the most honest?',
          replies: [
            'Great success: we crushed it!',
            'The campaign reached 75% of its goal (45 of 60 orders) and earned $210 after costs.',
            'The campaign failed.',
            'Results were mixed.',
          ],
          right: 1,
          why: 'It gives the result against the goal and the profit, with numbers. The other lines hype, condemn or say nothing a manager can use.',
        },
      },
      { say: 'Say what you could not measure, such as walk-ins who never used the code. Naming a gap builds trust more than hiding it.' },
      { say: 'Include what you learned, even if it is humble: which post got the most coupon use, which day was best, and what you could not measure.' },
      { say: 'End with one recommendation and one reason. “Repeat with two posts a week, since the Tuesday post brought half the orders.”' },
      {
        code: {
          kind: 'write',
          title: 'Write the results email',
          prompt: 'Write a short email to the café manager reporting the month: the result against the goal, the profit, what you learned, and one recommendation.',
          starter: 'The campaign went great and was a huge success. People loved it. Let’s do more.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Reports the result against the objective or goal', uses: '\\b(objective|goal)\\b', flags: 'i' },
            { name: 'Gives numbers (two-digit or more)', uses: '\\d{2}', flags: '' },
            { name: 'Gives a dollar amount', uses: '\\$\\d', flags: '' },
            { name: 'Makes a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'Avoids hype (great success, huge, crushed, amazing)', lacks: '(great success|\\bhuge\\b|crushed|amazing)', flags: 'i' },
          ],
          hints: [
            'Open with the result against the goal: 45 of 60 orders.',
            'Give the money: $150 spent, $210 left after costs.',
            'Finish with “I recommend…” and one reason.',
          ],
          solution: 'Hi Jo, here are the results for the month. Our objective was 60 coupon orders, and we got 45, which is 75% of the goal. We spent $150 and earned about $360 in gross profit, so $210 was left after costs. The Tuesday post brought about half of the orders, and we could not measure walk-ins who did not use the code. I recommend repeating the campaign with two posts a week, since the best post worked and the cost was low. I can send the full sheet if you want it. Thanks, Sam',
          review: 'The professor looks for the result stated against the goal, honest numbers with a dollar figure, what was learned, one clear recommendation, and no hype.',
          after: 'That is a report a manager can use: short, honest and ready for a decision.',
        },
      },
      {
        say: 'Now the honest ad. In the U.S., advertising must be truthful and must not mislead, and claims need evidence before you make them.',
        board: {
          title: 'Truth in advertising',
          lines: [
            'Claims must be true and backed by evidence',
            'Paid or free-product endorsements must be disclosed',
            'No fake reviews, and no hiding the real price',
            'Rules vary by place; check the FTC and your state',
          ],
        },
      },
      { say: 'If a creator is paid, or given a product for free, to post about it, the post should say so clearly, such as “#ad” or “sponsored” where people see it.' },
      {
        check: {
          ask: 'A café gives a student a free drink to post about it. What should the post include?',
          replies: [
            'Nothing, since the drink was small',
            'A clear note such as “#ad” or “free drink from the café”',
            'A fake 5-star review',
            'A claim that the coffee cures tiredness',
          ],
          right: 1,
          why: 'Followers should know when a post was paid for or given freebies. A clear disclosure, and no invented health claims, keeps the campaign honest.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why lead a report with the result against the goal instead of with the story of the work?',
          look: ['manager', 'time', 'decision', 'goal', 'first'],
          model: 'A busy manager may read only the top. The result against the goal is what they need to decide, so it goes first and the story comes after.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Attach your sheet, but do not make the manager open it. The email should work alone, with the sheet there for anyone who wants to check.' },
      { say: 'Today in one line: gather numbers from the dashboard and the till, lead with the result, recommend one next step and keep the ad true.' },
    ],
    recap: [
      'Numbers come from the platform dashboard, the till or coupon count, and your own sheet of spend and dates.',
      'A one-page report leads with the result against the goal, then key numbers, lessons and one recommendation.',
      'Report honestly: a missed goal that still made money is told as exactly that, with the numbers.',
      'Ads must be truthful and backed by evidence, and paid or free-gift endorsements must be disclosed.',
    ],
    words: [
      { term: 'dashboard', means: 'a page on an ad or social platform that shows the results of your posts' },
      { term: 'UTM tag', means: 'a label added to a web address so analytics show which campaign sent a visitor' },
      { term: 'disclosure', means: 'a clear statement that a post was paid for or came with free gifts' },
      { term: 'substantiation', means: 'evidence that supports a claim made in an ad' },
      { term: 'endorsement', means: 'a person’s public praise for a product' },
    ],
    homework: {
      deed: 'Write a one-page results report for a real or practice campaign',
      how: '1. Choose a small campaign: a post you or a club made, or one you invent with realistic numbers.\n2. Collect reach, responses, orders, spend and a baseline, from a platform dashboard if you have one.\n3. Write a one-page report: result against the goal, the key numbers, what you learned, one recommendation.\n4. Check that every claim is true and any paid or free-gift post would carry a clear disclosure.\n5. Save the page.',
      link: 'https://www.ftc.gov/business-guidance/advertising-marketing',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mkt201-13',
    title: 'Project: plan a one-page marketing plan with a test',
    minutes: 14,
    goals: [
      'Choose a real, small project you can market in your own life',
      'Write an objective with a number, an action and a date',
      'Plan how you will learn about customers and count results',
    ],
    steps: [
      {
        say: 'This last unit is yours. Over four lessons you will build one real thing: a one-page marketing plan, plus a small test you actually run.',
        board: {
          title: 'MKT 201 · Your project: the plan',
          lines: [
            'Project: a one-page marketing plan and a two-week test',
            'Lesson 13: plan it',
            'Lesson 14: do it',
            'Lesson 15: check and improve · Lesson 16: show it',
          ],
        },
      },
      { say: 'Why a project? “Studied marketing” is a weak résumé line. “Planned and tested a campaign, with results” is something an employer can picture.' },
      {
        say: 'First, pick the subject. It must be real, small and yours to act on, so you can finish in two weeks with no money at risk.',
        board: {
          title: 'Five checks for a project',
          lines: [
            'Real: real people could want it',
            'Small: a two-week test is enough',
            'Countable: you can count a response',
            'Safe and free: no money or privacy at risk',
            'Yours: you have the right to promote it',
          ],
        },
      },
      { say: 'Good choices: your own side service, like tutoring or dog walking, a club event, or a local shop whose owner agrees you may try this. Ask first.' },
      { say: 'Never market what you have no right to promote, and never make claims you cannot back. Your plan must pass the same honesty test as a job.' },
      {
        lab: {
          title: 'Choosing a project at the focus-group table',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has three project ideas from students. Let’s run each through the five checks.',
          steps: [
            {
              do: 'Read the three ideas',
              see: 'Dev: promote his own weekend car-wash service. Lia: promote her school’s robotics club open house, with the teacher’s OK. Max: run a paid ad campaign for a brand he likes, using $200 of savings.',
            },
            {
              do: 'Find the weak project',
              ask: 'Which project fails the checks most clearly?',
              replies: ['Dev’s car wash', 'Lia’s open house', 'Max’s paid campaign for a brand he does not own'],
              right: 2,
              why: 'Max risks real savings, and he has no right to promote that brand. Dev and Lia have something real, small, countable, free and theirs.',
            },
            {
              do: 'Ask Kofi about Lia’s count',
              see: 'Kofi: “For the open house, a sign-up form gives Lia her count. For the car wash, Dev can count bookings by a code word. Both are easy to measure.”',
            },
            {
              do: 'Choose the right fix',
              ask: 'How could Max rescue his project?',
              replies: ['Spend more to learn faster', 'Promote something of his own for free, such as a tutoring offer', 'Pick a bigger brand'],
              right: 1,
              why: 'He needs something he has the right to promote and can test without risking his savings. A small service of his own fits.',
            },
          ],
          record: 'In your own words: which project will you choose, and which of the five checks does it pass?',
          after: 'Good. A small, honest project teaches more than a big risky one.',
        },
      },
      {
        say: 'Next, the objective. Use the form from the brief: a number, an action and a date. A vague goal cannot be marked a success or a failure.',
        board: {
          title: 'The objective',
          lines: [
            'Vague: “raise awareness of my tutoring”',
            'Measurable: “25 sign-ups by the end of week two”',
            'A number + an action + a date',
            'Pick an action you can count: sign-up, booking, visit',
          ],
        },
      },
      {
        check: {
          ask: 'Which objective can you actually judge at the end of two weeks?',
          replies: [
            'Get people excited about my bake sale',
            'Sell out all 60 cookies at Saturday’s sale',
            'Build a stronger brand',
            'Make the sale feel more modern',
          ],
          right: 1,
          why: 'It has a number, an action and a date, so on Saturday night you know whether it worked. The others cannot be counted.',
        },
      },
      {
        check: {
          ask: 'Which project passes the five checks best?',
          replies: [
            'Promoting a famous brand with $200 of your savings',
            'Promoting your own dog-walking service with a free poster and a sign-up form',
            'Promoting a shop that has not agreed, using its logo',
            'Promoting a product you have not made yet',
          ],
          right: 1,
          why: 'It is real, small, countable, free and yours to promote. The others risk money, lack permission, or have nothing real to offer.',
        },
      },
      {
        say: 'Third, plan how you will learn about customers: three short interviews about what people did last time, in plain neutral words.',
        board: {
          title: 'Your research plan',
          lines: [
            'Three people who might really be customers',
            'Three neutral questions about last time and cost',
            'No names in your notes unless they agree',
            'Under 18? Ask a parent or guardian first',
          ],
        },
      },
      { say: 'Keep the test small on purpose. Two weeks and a hundred people is plenty to learn from, and small is easier to finish than big.' },
      { say: 'Fourth, plan the count. Decide now how a response will be measured: a form link, a code word, a sign-up sheet or a tally of messages.' },
      {
        code: {
          kind: 'write',
          title: 'Write your objective',
          prompt: 'Write your project’s objective in one or two sentences: a number, a countable action, a date, and how you will count it. Replace the vague draft.',
          starter: 'I want more awareness and better engagement.',
          tests: [
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Holds a number', uses: '\\d', flags: '' },
            { name: 'Gives a date or deadline with “by”', uses: '\\bby\\b', flags: 'i' },
            { name: 'Names a countable action (sign-ups, orders, bookings, visits…)', uses: '(sign.?ups?|orders|customers|bookings|visits|members|reservations)', flags: 'i' },
            { name: 'Drops vague words (more, better, awareness, improve)', lacks: '\\b(more|better|awareness|improve|engagement)\\b', flags: 'i' },
          ],
          hints: [
            'Pick one action to count: sign-ups, bookings or orders.',
            'Add a number and a date, such as “25… by the end of week two.”',
            'Add how you will count: a form link, a code word or a sheet.',
          ],
          solution: 'My objective is to get 25 sign-ups for my tutoring service by the end of week two, counted with a form link on one poster and one online post.',
          review: 'The professor looks for a number, a countable action, a deadline and a way of counting, with no vague words.',
          after: 'Now you can win or lose, and that is exactly what makes it a real objective.',
        },
      },
      { say: 'Keep a project folder: a document, a sheet and a place for photos. Everything you make goes there, and it becomes your portfolio.' },
      { say: 'Write the timeline: interviews and drafts first, then launch, two weeks of testing, and a count at the end.' },
      {
        note: {
          prompt: 'Write your project in one sentence, and the one thing you are most unsure about.',
          example: 'I will promote my tutoring to parents on my street. I am unsure whether anyone will sign up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Today in one line: pick something real, small and yours, give it a number and a date, and decide how you will count.' },
    ],
    recap: [
      'A good project is real, small, countable, safe and free, and yours to promote.',
      'An objective needs a number, a countable action and a date.',
      'Plan three short interviews with neutral questions, and decide how responses will be counted.',
      'Keep a project folder; it becomes your portfolio piece.',
    ],
    words: [
      { term: 'project', means: 'one piece of work with a goal, a start and an end, that you finish and can show' },
      { term: 'objective', means: 'the result you aim for, stated with a number, an action and a date' },
      { term: 'timeline', means: 'the plan of what happens in which week or day' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'test', means: 'a small, planned trial that shows whether an idea works' },
    ],
    homework: {
      deed: 'Choose your project and write its objective and research plan',
      how: '1. Choose a real project from the five checks: your own small service, a club event, or a local shop that agrees (ask first).\n2. Write its objective: a number, a countable action and a date.\n3. Write three neutral interview questions and name three people you could ask.\n4. Decide how you will count responses (a form link, a code word or a sign-up sheet).\n5. Make a project folder and save the page of your plan in it.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mkt201-14',
    title: 'Project: talk to customers and build the test',
    minutes: 14,
    goals: [
      'Run your interviews and turn them into a segment and a position',
      'Fill in the four Ps for your project on one page',
      'Write and check the flyer or post you will test',
    ],
    steps: [
      {
        say: 'Time to do the work. Today you turn your three interviews into a segment, a positioning statement and a four Ps sheet, then build the test.',
        board: {
          title: 'MKT 201 · Your project: do it',
          lines: [
            'Read your interviews for a pattern',
            'Choose a segment and write the position',
            'Fill in the four Ps on one page',
            'Write and check your test message',
          ],
        },
      },
      { say: 'Start with the interviews. Lay your three sets of notes side by side. What did people do the last time, and what did it cost?' },
      {
        say: 'Look for what repeats. Even three people can show a pattern of need. Mark the words they used, because those words belong in your message.',
        board: {
          title: 'Reading your interviews',
          lines: [
            'Underline what they did last time',
            'Underline the cost or the pain, in their words',
            'Circle anything two people said',
            'Treat three people as a hint, not proof',
          ],
        },
      },
      { say: 'If your interviews surprise you, good. Change the plan to fit what people really did, not what you hoped they would say.' },
      { say: 'Now choose your target segment. Pick the group whose last-time story shows the clearest need, and describe them by what they do.' },
      {
        say: 'Write the position in the template from unit one. One target, one category, one countable benefit and a reason a customer can check.',
        board: {
          title: 'Your positioning statement',
          lines: [
            'For [a group defined by what they do],',
            '[your project] is the [category]',
            'that [one benefit you can count or see],',
            'because [proof a customer could check].',
          ],
        },
      },
      {
        check: {
          ask: 'A student writes: “For anyone, my tutoring is the best, because I care.” What is the first repair?',
          replies: [
            'Add more adjectives',
            'Name one group by what they do, and one countable benefit',
            'Make it longer',
            'Add a discount',
          ],
          right: 1,
          why: '“Anyone” and “the best” are the faults from our repair lesson. One group, one countable benefit and checkable proof make a position a customer can picture.',
        },
      },
      {
        say: 'Next, the four Ps on one page, a sentence apiece. Check each against the position. If one clashes, change it before you launch.',
        board: {
          title: 'Four Ps for your project',
          lines: [
            'Product: what exactly you offer',
            'Price: from your cost and a margin you want',
            'Place: where customers will find or reach you',
            'Promotion: the one message and the one channel',
          ],
        },
      },
      { say: 'Price honestly. Work from your costs, your time included, with cost ÷ (1 − margin), then check it against what your interviews suggest.' },
      {
        lab: {
          title: 'Checking a draft flyer at the mock-up wall',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen has a draft flyer for Dev’s car wash. Let’s check it as you will check your own.',
          steps: [
            {
              do: 'Read the draft',
              see: '“Dev’s Car Wash! The best, most amazing wash in town! Everyone welcome! Cheap prices!” Below: a photo of a shiny car and a phone number.',
            },
            {
              do: 'Find the faults',
              ask: 'Which set of faults does the draft have?',
              replies: ['Empty words and no way to count responses', 'Too much detail', 'A price that is too high'],
              right: 0,
              why: '“Best,” “amazing” and “everyone” say nothing a customer can check. And a bare phone number gives Dev no clear way to count who came from the flyer.',
            },
            {
              do: 'Ask Imogen how to repair it',
              see: 'Imogen: “Pick one group and one promise. Offer a booking by code word, so he can count: ‘Say FLYER and get the first wash for $8.’”',
            },
            {
              do: 'Choose the better version',
              ask: 'Which repair is best?',
              replies: ['“Dev’s Car Wash: the best wash around!”', '“Driveway wash in 20 minutes, $12. Text FLYER by Friday and your first wash is $8.”', '“Cheap, fast, great, friendly!”'],
              right: 1,
              why: 'It names a clear service, a time, a price and a code word with a deadline, so Dev can count replies and fulfil a promise he can keep.',
            },
          ],
          record: 'In your own words: what does the code word give Dev that a phone number alone does not?',
          after: 'Exactly. Build the counting into the message from the start.',
        },
      },
      {
        say: 'Now write your own test message. One message, one call to action, one way to count. Keep it honest: only claims you can keep.',
        board: {
          title: 'Your test message',
          lines: [
            'One group and one promise a customer can picture',
            'One call to action with a deadline',
            'One way to count: a code, a link or a reply',
            'No empty words: best, amazing, everyone',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write the test post or flyer text',
          prompt: 'Write the text of your flyer or post: one group, one promise with a number or time, one call to action with a way to count it. Replace the vague draft.',
          starter: 'Come to our amazing event, everyone is welcome, it will be great!',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Holds a number or time', uses: '\\d', flags: '' },
            { name: 'Gives a way to count (code, QR, link, reply, sign up, text)', uses: '\\b(code|QR|link|reply|sign up|sign-up|text|book)\\b', flags: 'i' },
            { name: 'Gives a deadline with “by”', uses: '\\bby\\b', flags: 'i' },
            { name: 'Drops empty words (best, amazing, great, everyone)', lacks: '\\b(best|amazing|great|everyone|awesome)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the person’s problem, or the promise with a number.',
            'Add one action: scan, text, reply or sign up.',
            'Add a deadline, and say what the code word or link counts.',
          ],
          solution: 'Is your bike flat on the way to class? Campus Bike Fix repairs flats in 15 minutes at the library steps, Tuesdays from 12 to 2. Scan the QR code to book a free first check by Friday.',
          review: 'The professor looks for one clear group and promise with a number, one call to action with a deadline, a way to count responses, and no empty words.',
          after: 'That message can be judged. Next, it goes out into the world.',
        },
      },
      {
        check: {
          ask: 'Before you post your message, what should you confirm?',
          replies: [
            'That it has a large photo',
            'That every claim is true and you may promote the thing, and that the count works',
            'That it uses a trendy font',
            'That at least ten people have liked it',
          ],
          right: 1,
          why: 'Truth, the right to promote, and a working count come first. A message you cannot keep, or cannot measure, wastes the test.',
        },
      },
      { say: 'Note the launch date and place, because your baseline and your result depend on them.' },
      { say: 'Privacy: a form should ask only what it needs, say why, and stay private. Do not post other people’s names, photos or details without permission.' },
      { say: 'Launch plan: once it is checked, put it out for two weeks. Ask before posting a poster or handing out flyers, since schools and shops have rules.' },
      {
        explain: {
          ask: 'In your own words: why build the way of counting into the message before you launch?',
          look: ['count', 'measure', 'after', 'can', 'result'],
          model: 'If the message has no code, link or reply, you cannot tell afterward who came because of it. Building in the count lets you judge the test.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Today in one line: let your interviews pick the segment, write one clear position, make the four Ps agree, and build the count into your message.' },
    ],
    recap: [
      'Read your interviews for what people did and what it cost, then choose a segment by behavior.',
      'Write a position with one group, one countable benefit and checkable proof.',
      'Fill in the four Ps on one page and fix any P that clashes with the position.',
      'Build the count into your message, check every claim, and protect people’s privacy.',
    ],
    words: [
      { term: 'pattern', means: 'something that repeats across several people’s answers' },
      { term: 'code word', means: 'a word customers say or write so you can count who came from your message' },
      { term: 'launch', means: 'the day your message first goes out to real people' },
      { term: 'privacy', means: 'a person’s right to control who knows their details' },
      { term: 'baseline', means: 'what you would have had without the test' },
    ],
    homework: {
      deed: 'Run your interviews, write your position and four Ps, build your message',
      how: '1. Ask your three interviewees your neutral questions and write their answers.\n2. Underline what repeated, and choose your target segment by behavior.\n3. Write your positioning statement in the template.\n4. Fill in a one-page four Ps sheet, with your price worked out from cost and margin.\n5. Write your test flyer or post, with one call to action, a deadline and a way to count.\n6. Check every claim is true, then save everything in your project folder.\n7. With permission for any place you post, launch it and let it run two weeks. Note the launch date, the place and how you will count.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mkt201-15',
    title: 'Project: read the results and improve one thing',
    minutes: 14,
    goals: [
      'Count your test’s results and work out its rates and cost per response',
      'Compare the result with your objective and your baseline',
      'Choose one change, and say how you will test it',
    ],
    steps: [
      {
        say: 'Your test has been out in the world. Today you read what happened, honestly, and choose one thing to improve.',
        board: {
          title: 'MKT 201 · Your project: check and improve',
          lines: [
            'Count every number',
            'Work the ladder and the rates',
            'Compare with the objective and baseline',
            'Change one thing, and plan the next test',
          ],
        },
      },
      { say: 'First, collect the numbers in one sheet: how many saw it, responded, bought or signed up, and anything you spent, your time included.' },
      {
        say: 'Then work the ladder, as in practice. Each rung has a rate, and the weakest rung is the one to fix.',
        board: {
          title: 'The ladder for a small test',
          lines: [
            'Seen: 120 flyers handed out',
            'Responded: 18 scans or replies (15%)',
            'Signed up: 9 (50% of those who responded)',
            'Objective was 25 sign-ups → 36% of the goal',
          ],
        },
      },
      { say: 'Then the baseline. What would you have had without the flyers? If three of the nine were friends who would have come anyway, count six.' },
      {
        check: {
          ask: 'A test handed out 120 flyers, got 18 replies and 9 sign-ups. What share of replies turned into sign-ups?',
          replies: ['7.5%', '15%', '50%', '75%'],
          right: 2,
          why: '9 sign-ups out of 18 replies is 50%. The 7.5% is sign-ups out of flyers, which mixes two rungs. Always divide by the step just before.',
        },
      },
      {
        solve: {
          title: 'Read your own kind of test',
          prompt: 'A poster test: 200 people passed it, 24 scanned the code, and 6 booked a session. The objective was 20 bookings. What percent of the objective was reached?',
          answer: 30,
          unit: 'percent',
          accept: ['30%'],
          hints: ['Compare bookings with the objective, not with scans.', '6 ÷ 20, then × 100.'],
          solution: '6 ÷ 20 = 0.30, which is 30% of the objective. The scan rate was 24 ÷ 200 = 12%, and 6 of 24 scans booked, which is 25%.',
          after: 'So it missed by a lot. That is not failure. It is information about where to look.',
        },
      },
      {
        say: 'Find the leak. If few people respond, the message or place is the problem. If many respond but few sign up, the offer, the price or the next step is.',
        board: {
          title: 'Where is the leak?',
          lines: [
            'Few saw it → place or channel',
            'Many saw, few responded → message',
            'Many responded, few signed up → offer or price',
            'Change only the weakest part',
          ],
        },
      },
      {
        lab: {
          title: 'Diagnosing a test at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Here are the results from Lia’s robotics open house flyer. Let’s find her leak.',
          steps: [
            {
              do: 'Read her numbers',
              see: 'Lia posted flyers in 3 hallways. About 300 students passed them. 45 scanned the sign-up code. Only 5 finished the form. Her objective was 30 sign-ups.',
            },
            {
              do: 'Work the rates',
              ask: 'What share of scanners finished the form?',
              replies: ['About 11%', 'About 15%', 'About 50%'],
              right: 0,
              why: '5 ÷ 45 = 11%. The scan rate, 45 of 300, was a healthy 15%. The big leak is after the scan, in the form.',
            },
            {
              do: 'Ask Kofi what he would check',
              see: 'Kofi: “Open the form on a phone. If it has twelve questions and asks for a student ID, that is the leak. Ask three scanners why they stopped.”',
            },
            {
              do: 'Choose the one change',
              ask: 'What should Lia change for the next test?',
              replies: ['A louder flyer headline', 'Cut the form to name and email only', 'Hand out twice as many flyers'],
              right: 1,
              why: 'The flyer worked at the first rung. The leak is the form, so shorten it and keep everything else the same to see if it helps.',
            },
          ],
          record: 'In your own words: why change only one thing between two tests?',
          after: 'That is a diagnosis. You found the leak by the numbers, not by a hunch.',
        },
      },
      { say: 'Be fair to yourself and to the test. Two weeks and a hundred people cannot prove much, so say “this test showed” and not “this proves.”' },
      { say: 'Write down what surprised you. A surprise is the most valuable result of a test, because it shows what you did not know.' },
      {
        check: {
          ask: 'Your test made 9 sign-ups against a goal of 25, and nobody replied to the “book a trial” step. What is the honest report?',
          replies: [
            'It was a success because some people signed up',
            'Reached 36% of the goal; the leak is the trial step, and I will change only that next',
            'The idea is bad and should be dropped',
            'The result was good enough',
          ],
          right: 1,
          why: 'It says what happened with numbers, where the leak is, and the one next change. That is how a test turns into learning.',
        },
      },
      {
        say: 'A tidy way to keep the result: three lines in your sheet. The number against the goal, the leak, and the one change you will make next.',
        board: {
          title: 'Your results in three lines',
          lines: [
            '1. Reached: 9 of 25 sign-ups (36%)',
            '2. Leak: the form lost people after the scan',
            '3. Next: cut the form to two fields; change nothing else',
          ],
        },
      },
      { say: 'Your plan for round two: one change, the same place and dates, and a new count to compare. A small second test beats a bigger first one.' },
      { say: 'If the first result was strong, still change one thing: a second channel, or a price test. Success is also a result to examine.' },
      {
        explain: {
          ask: 'In your own words: how do you find where a campaign leaks, and why change only that part?',
          look: ['rate', 'step', 'weakest', 'one', 'compare'],
          model: 'Work the rate at each step. The step with the biggest drop is the leak. Changing only that part lets you see whether the change made the difference.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'And thank the people who helped. A short note to your interviewees, saying what you learned, is good manners and good marketing.' },
      { say: 'Today in one line: count, compare with the goal, find the weakest rung, and change one thing, not three.' },
    ],
    recap: [
      'Collect every number in one sheet: seen, responded, signed up, and what you spent including your time.',
      'Work the rate at each step by dividing by the step just before; compare the end result with the objective and a baseline.',
      'The leak is the step with the biggest drop; the fix is a change to that part only.',
      'Report honestly, with numbers: how far you got, where it leaked and the one next change.',
    ],
    words: [
      { term: 'leak', means: 'the step where the most people drop out of the ladder' },
      { term: 'scan rate', means: 'the share of people who saw a code and used it' },
      { term: 'diagnosis', means: 'finding the cause of a problem from the evidence' },
      { term: 'round two', means: 'the next test, changing only the one thing you chose' },
      { term: 'lesson learned', means: 'what the test taught you, including what surprised you' },
    ],
    homework: {
      deed: 'Count your test, find the leak and plan round two',
      how: '1. Collect your numbers: how many saw it, responded and signed up or bought, plus your costs.\n2. Make a small table and compute each step’s rate, dividing by the step before.\n3. Compare the result with your objective and with a baseline (what you would have had anyway).\n4. Name the leak and write the one change you will make.\n5. Save the table and a three-line summary in your project folder. If you could not run the test fully, use the real numbers you do have and say so.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mkt201-16',
    title: 'Project: finish it, show it and put it to work',
    minutes: 14,
    goals: [
      'Assemble the one-page plan and its results into a portfolio piece',
      'Write a résumé bullet that has a number',
      'Tell the project as a short story in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'You made a plan, ran a test and read the results. Today you finish it, so it can open doors: a portfolio, a résumé and a conversation.',
        board: {
          title: 'MKT 201 · Your project: finish and show',
          lines: [
            'Assemble the one-page plan',
            'A résumé bullet with a number',
            'The interview story in four parts',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The portfolio piece is one page, readable in a minute. Make it simple and honest, with the numbers as they were.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Goal: the objective, with number and date',
            'Customer and position, in two lines',
            'The four Ps in one line each',
            'Results, the leak, and round two',
          ],
        },
      },
      { say: 'Name what you would do differently. Employers like people who learn from their own work, and it shows you ran a real test.' },
      { say: 'Add one image: your flyer or post. Remove any private details, such as other people’s names or contact information, before you show it to anyone.' },
      { say: 'Include the misses. A result of 9 of 25, with a clear lesson, is more convincing to an employer than a plan with only good news.' },
      {
        say: 'Now the résumé. A strong bullet starts with a verb, says what you did, and ends with a number. Weak bullets say “responsible for.”',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: Responsible for helping with marketing stuff.',
            'Strong: Planned and ran a two-week flyer test for',
            'a campus service, tracking 38 sign-ups from 120 flyers.',
            'Verb + what you did + a number you can prove',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Helped with marketing for my club',
            'Responsible for social media',
            'Ran a two-week poster test for a club event, counting 31 sign-ups from 200 passers-by',
            'Passionate about marketing and branding',
          ],
          right: 2,
          why: 'It starts with a verb, says what was done and gives numbers a person could ask about. The others state a feeling or a duty with no proof.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Write your résumé bullet',
          prompt: 'Write one résumé bullet about your project. Start with a verb, say what you did, and include a number from your test. Replace the weak draft.',
          starter: 'Responsible for helping with marketing stuff.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Starts with an action verb', uses: '^\\s*(Planned|Designed|Ran|Led|Built|Created|Launched|Wrote|Tested|Interviewed|Analyzed|Grew|Organized|Promoted)\\b', flags: 'i' },
            { name: 'Holds a number', uses: '\\d', flags: '' },
            { name: 'Avoids weak phrases (responsible for, helped, stuff, passionate)', lacks: '(responsible for|\\bhelped\\b|\\bstuff\\b|passionate)', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Planned, Ran, Tested or Interviewed.',
            'Say what you did and for whom, in plain words.',
            'End with a number you can prove from your sheet.',
          ],
          solution: 'Planned and ran a two-week flyer test for a campus bike-repair stand, tracking 38 sign-ups from 120 flyers after interviewing 6 riders.',
          review: 'The professor looks for a verb first, a clear action, a number the student can prove, and no weak phrases.',
          after: 'Now a recruiter can ask you about a real result.',
        },
      },
      { say: 'Only write numbers you can back up. If an interviewer asks, you should be able to show the sheet.' },
      {
        say: 'In an interview, tell the project as a story with four parts. It takes about a minute and answers “Tell me about a time you…” questions.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: what the project was and why',
            'Action: what you did (interviews, message, test)',
            'Result: the numbers, honestly',
            'Learning: the leak and what you changed',
          ],
        },
      },
      { say: 'Example: “I tested whether neighbors would pay for dog walking. I interviewed three and ran a flyer with a code word.”' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time something didn’t work.” How should you use the project?',
          replies: [
            'Say nothing went wrong',
            'Tell the missed goal with numbers, the leak you found and the one change you made',
            'Blame the customers',
            'Say you would rather not talk about it',
          ],
          right: 1,
          why: 'Employers value a person who measures, finds the cause and acts. A clear miss with a lesson is a strong answer.',
        },
      },
      { say: 'It goes on: “It got 9 sign-ups against a goal of 25. The form leaked, so I cut it to two fields for round two.”' },
      { say: 'Keep it. Put the page and the sheet in a folder or a simple online portfolio, and update it when you run round two.' },
      {
        say: 'What to learn next? The classes after this one go deeper on each skill you used. Pick the one that matches the leak you found.',
        board: {
          title: 'What to learn next',
          lines: [
            'MKT 301 Consumer Behavior: why people choose',
            'MKT 302 Marketing Research: asking and sampling well',
            'MKT 303 Digital Marketing & Analytics: channels, A/B tests',
            'MKT 304 Brand Strategy & Sales: brand and selling',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your project teach you that reading about marketing could not?',
          look: ['test', 'real', 'customer', 'number', 'learned'],
          model: 'Running a real test showed how hard it is to get people to respond, and how numbers show where the problem is. Reading alone could not show me that.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Today in one line: finish it honestly, say it with a number, tell it as a story, and keep going. Well done. You have done real marketing.' },
    ],
    recap: [
      'A one-page plan holds the goal, the customer and position, the four Ps and the honest results with the lesson.',
      'A strong résumé bullet starts with a verb and ends with a number you can prove.',
      'Tell the project in an interview as situation, action, result and learning, misses included.',
      'Keep the page and the sheet in a portfolio, and choose your next class by the leak you found.',
    ],
    words: [
      { term: 'portfolio piece', means: 'a finished example of your work that you can show to an employer or a school' },
      { term: 'résumé bullet', means: 'one line on a résumé that starts with a verb and shows a result' },
      { term: 'action verb', means: 'a strong word for something you did, like planned, ran or tested' },
      { term: 'interview story', means: 'a short, true account of what you did, the result and what you learned' },
      { term: 'round two', means: 'the next test, with one change' },
    ],
    homework: {
      deed: 'Finish your one-page plan and write your bullet and story',
      how: '1. Assemble your one page: goal, customer and position, four Ps, your flyer or post, results, the leak and round two. Remove other people’s private details.\n2. Write one résumé bullet that starts with a verb and has a number you can prove.\n3. Write your four-part interview story in about 100 words, and say it aloud once to a friend or to your phone’s recorder.\n4. Put the page, the sheet and the bullet in one folder you can share.\n5. If you can, show it to a real owner or teacher and ask for one piece of feedback.',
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
      'For new parents, Calm Cart is the grocery delivery that won’t wake the baby, because drivers skip the bell.',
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
  {
    ask: 'A neighborhood has 5,000 households. 20% have a toddler, and 30% of those would pay $240 a year for a babysitting-swap app. How much is the segment worth a year?',
    replies: ['$7,200', '$72,000', '$240,000', '$360,000'],
    right: 1,
    why: '5,000 × 0.20 = 1,000; × 0.30 = 300 households; × $240 = $72,000. Multiply down one filter at a time, then by yearly spend.',
  },
  {
    ask: 'A bag costs $14 to make. You want a 30% margin. What price should you charge?',
    replies: ['$18.20', '$42.00', '$20.00', '$46.67'],
    right: 2,
    why: 'Cost is 70% of the price, so $14 ÷ 0.7 = $20. Adding 30% to cost gives $18.20, a margin of only 23%, and dividing by 0.3 is wrong.',
  },
  {
    ask: 'Price $30, variable cost $18, and 400 sell a week. A 10% discount makes the price $27. How many units must sell to earn what $30 earned (round up)?',
    replies: ['534', '440', '400', '600'],
    right: 0,
    why: 'Before: $12 × 400 = $4,800. After: $27 − $18 = $9 a unit, and $4,800 ÷ $9 = 533.3, so 534. A 10% cut needs about 33% more sales.',
  },
  {
    ask: 'Which question is the best to ask in a customer interview?',
    replies: [
      'Wouldn’t you love a service like this?',
      'Would you pay $20 a month for it?',
      'Don’t you think the current way is a pain?',
      'What did you do the last time this problem came up?',
    ],
    right: 3,
    why: 'It asks about a real past event and does not hint at the answer. The others lead, or ask for a guess about the future.',
  },
  {
    ask: 'A store sells 200 mugs a week. After a promotion it sells 230. The promotion cost $60 and each mug earns $4. What is the promotion’s profit?',
    replies: ['$860', '$60', '$120', '$920'],
    right: 1,
    why: 'Only the 30 extra mugs belong to the promotion: 30 × $4 = $120. Subtract the $60 cost to get $60. Counting all 230 mugs would overstate it.',
  },
  {
    ask: 'Two ads cost the same. Ad A: 400 clicks and 20 buyers. Ad B: 250 clicks and 20 buyers. Which statement is fair?',
    replies: [
      'Ad A is better because it had more clicks',
      'They are identical',
      'Ad B turned a larger share of its clicks into buyers (8% against 5%)',
      'Neither ad can be judged',
    ],
    right: 2,
    why: 'Both got 20 buyers, but B did it from fewer clicks, a better conversion rate. With small numbers, still rerun the test before you decide.',
  },
  {
    ask: 'A client says, “I need more customers.” Which should go into the brief as the objective?',
    replies: [
      'Get 40 new customers in 30 days, counted with a coupon code',
      'Build brand awareness',
      'Look more modern',
      'Be creative and fresh',
    ],
    right: 0,
    why: 'An objective needs a number, an action and a date, and a way to count. The others cannot be judged as met or missed.',
  },
  {
    ask: 'Your campaign hit 45 of a 60-order goal and earned $210 after costs. What is the best opening line for the report?',
    replies: [
      'The campaign was a huge success.',
      'The campaign failed.',
      'The campaign reached 75% of its goal (45 of 60 orders) and earned $210 after costs.',
      'There were many results to review.',
    ],
    right: 2,
    why: 'It states the result against the goal with numbers, so a busy manager can decide. The other lines hype, condemn or tell nothing.',
  },
  {
    ask: 'A café gives a student a free drink in return for an Instagram post. What should the post include?',
    replies: [
      'Nothing, since the drink was cheap',
      'A claim that the drink is the healthiest in town',
      'A five-star rating written by the café',
      'A clear disclosure such as “#ad” or “free drink from the café”',
    ],
    right: 3,
    why: 'Followers should know when a post was paid or came with a free gift. A clear disclosure keeps the ad honest, and invented claims or ratings do not.',
  },
  {
    ask: 'Your test handed out 120 flyers and got 12 sign-ups (10%). Your goal was 30. A teammate wants to redo the headline, the price and the place at once. What is the better plan?',
    replies: [
      'Change all three, to improve faster',
      'Change one thing, such as the weakest step, and compare with the 10%',
      'Drop the project, since the goal was missed',
      'Print twice as many flyers and hope',
    ],
    right: 1,
    why: 'With three changes you could not tell which one mattered. Change the weakest step only, keep the rest the same and compare with your baseline.',
  },

];
