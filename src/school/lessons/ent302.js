// ENT 302 — Business Models & Lean Startup. Professor Rafaela Zubiaurre, the Stall
// Workshop, the Launch Yard (Goldmark, the Business Campus).
// Taking a validated idea and making it a business: the business model canvas (Alexander
// Osterwalder's nine blocks), revenue models, pricing and unit economics (contribution
// margin, CAC, churn, lifetime value, payback), the lean startup's minimum viable product
// and build-measure-learn loop (Eric Ries), and the pivot / persevere / stop decision with
// runway. ENT 301 owns finding the problem and testing demand; ENT 303 owns funding.
// Numbers that tie out:
//   meal box $30 − $18 = $12; fixed $2,400 → 200 boxes to break even;
//   LTV example $20 × 60% = $12 a month, churn 5% → 20 months → $240; CAC $80 → 3:1, payback 6.7 months;
//   LTV exercise $25 × 60% = $15, churn 4% → 25 months → $375;
//   scarf price test: $18 × 30 → $300 profit; $24 × 22 → $352 (yarn $8);
//   runway: $24,000 / (5,000 − 2,000) = 8 months; $36,000 / (7,000 − 1,000) = 6 months.
// The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ent302-1',
    title: 'The business model canvas',
    minutes: 14,
    goals: [
      'Name the nine blocks of the business model canvas',
      'Fill in a canvas for a small business',
      'Say why each block is a guess to test',
    ],
    steps: [
      {
        say: 'Welcome to ENT 302. You have a problem that is real. Now you need a business around it. Today, one page that holds the whole business.',
        board: {
          title: 'ENT 302 · The business model canvas',
          lines: [
            'A business model: how a company creates and earns value',
            'The canvas: nine boxes on one page',
            'Each box is a guess until a customer confirms it',
          ],
        },
      },
      { say: 'Look at the big canvas on the wall behind me. Alexander Osterwalder drew it. Nine boxes. Founders fill it in with pencil, because it will change.' },
      {
        say: 'The right half of the page faces the customer. Start there, since everything else exists to serve them.',
        board: {
          title: 'The customer side',
          lines: [
            'Customer segments: who exactly you serve',
            'Value propositions: the problem you solve for them',
            'Channels: how you reach them and deliver',
            'Customer relationships: how you keep them',
            'Revenue streams: what they pay, and how',
          ],
        },
      },
      {
        say: 'The left half is the engine that makes it work. It decides your costs.',
        board: {
          title: 'The business side',
          lines: [
            'Key resources: what you must have (people, tools, cash)',
            'Key activities: what you must do every day',
            'Key partners: who you depend on',
            'Cost structure: what all that costs',
          ],
        },
      },
      { say: 'Osterwalder and Yves Pigneur published the canvas in a book called Business Model Generation. Teams use it in garages and in big companies alike.' },
      { say: 'Fill it in this order: segment, then value proposition. A vague segment, “everyone,” makes every other box vague. Pick someone you could name.' },
      { say: 'The value proposition says why that person would pick you. Use their words from the interviews, not yours. Say the problem, then the gain.' },
      { say: 'Channels are how they find you and how you deliver. Relationships are what keeps them: a text, a reminder, a loyalty card, a community.' },
      { say: 'Revenue streams say who pays what for what. Costs list the biggest items. If revenue doesn’t clearly beat costs on paper, stop and think.' },
      {
        say: 'Here is Sunniva’s scarf business, one line a box. Notice how specific each line is.',
        board: {
          title: 'Sunniva’s canvas, short form',
          lines: [
            'Segment: gift buyers at weekend markets. Value: warm, unique',
            'Channels: stall, Instagram. Relationship: knows repeat buyers',
            'Revenue: $20 a scarf. Resources: her loom, her time',
            'Activities: dyeing, knitting. Partner: the yarn supplier',
            'Costs: yarn $8 a scarf, $50 stall fee',
          ],
        },
      },
      {
        check: {
          ask: 'Which block does “Sell at weekend markets and through Instagram” belong in?',
          replies: ['Key activities', 'Channels', 'Customer segments', 'Value propositions'],
          right: 1,
          why: 'Channels are how a business reaches customers and delivers. Markets and Instagram are routes to the customer. Segments say who they are.',
        },
      },
      { say: 'Sketch it on paper or a whiteboard. Putting it all on one page makes the holes show: a block you can’t fill is a question you haven’t asked.' },
      { say: 'Ash Maurya later made the Lean Canvas for startups, swapping a few blocks for problem, solution, key metrics and unfair advantage. Same idea.' },
      {
        lab: {
          title: 'Sorting sticky notes onto the canvas',
          at: 0,
          intro: 'Come to the demonstration table. The big canvas is laid out with blank boxes and a pile of sticky notes. Let’s place a few.',
          steps: [
            {
              do: 'Read the first sticky note',
              ask: 'The note reads “The stall’s $50 weekend fee.” Which box?',
              replies: ['Revenue streams', 'Cost structure', 'Key partners'],
              right: 1,
              why: 'A fee Sunniva pays is a cost. Cost structure lists what the business spends to operate.',
            },
            {
              do: 'Read the second note',
              ask: 'The note reads “Her yarn supplier, who gives her a bulk discount.” Which box?',
              replies: ['Key partners', 'Channels', 'Customer relationships'],
              right: 0,
              why: 'A supplier the business depends on is a key partner.',
            },
            {
              do: 'Read the third note',
              see: 'The note reads “Gift buyers who want something warm and different.” It could go in two boxes, and the professor smiles: that is the segment and part of the value together.',
            },
            {
              do: 'Place the segment',
              ask: 'Which box takes “gift buyers at weekend markets”?',
              replies: ['Customer segments', 'Value propositions', 'Channels'],
              right: 0,
              why: 'It names who she serves. The value proposition would say what she gives them: warm, one-of-a-kind scarves.',
            },
            {
              do: 'Find the weakest box',
              ask: 'The canvas has “Customer relationships” blank. What does that say?',
              replies: [
                'Nothing, it is optional',
                'She hasn’t thought about how to keep customers and bring them back',
                'The scarves are bad',
              ],
              right: 1,
              why: 'An empty box is a question: how will she get a second purchase? Empty boxes show where to think next.',
            },
          ],
          record: 'In your own words: which box on this canvas is Sunniva’s biggest guess, and how could she test it?',
          after: 'The canvas is a map of guesses. Mark the riskiest in color, and test them first.',
        },
      },
      {
        check: {
          ask: 'A founder writes “everyone who likes music” as the customer segment. What is the problem?',
          replies: [
            'It is too small',
            'It is so broad that nothing else on the canvas can be specific',
            'Musicians are not customers',
          ],
          right: 1,
          why: '“Everyone” has no shared problem, channel or price. A segment you could list and reach makes the value and channels concrete.',
        },
      },
      { pause: 'Questions about a block? In a minute you’ll fill one out yourself for a service business.' },
      {
        code: {
          title: 'Fill in a canvas',
          kind: 'write',
          prompt: 'Fill in all nine blocks for a campus bike-repair service, one line each, in your own words. Be specific, and give the price as a dollar figure in Revenue streams.',
          starter: 'Customer segments:\nValue propositions:\nChannels:\nCustomer relationships:\nRevenue streams:\nKey resources:\nKey activities:\nKey partners:\nCost structure:',
          tests: [
            { name: 'Nine labeled lines', count: '^[A-Za-z ]+:', flags: 'm', min: 9, max: 9 },
            { name: 'All nine blocks are named', uses: '(?=[\\s\\S]*customer segments)(?=[\\s\\S]*value propositions)(?=[\\s\\S]*channels)(?=[\\s\\S]*customer relationships)(?=[\\s\\S]*revenue streams)(?=[\\s\\S]*key resources)(?=[\\s\\S]*key activities)(?=[\\s\\S]*key partner)(?=[\\s\\S]*cost structure)', flags: 'i' },
            { name: 'Gives a price in dollars in Revenue streams', uses: 'revenue streams:[^\\n]*\\$\\d', flags: 'i' },
            { name: 'The segment is not “everyone”', lacks: '\\beveryone\\b', flags: 'i' },
            { name: 'At least 60 words', words: [60, 300] },
          ],
          hints: [
            'Start with a person you could name: “College students who own a bike and live off campus.”',
            'Value: what changes for them, such as a bike fixed at their door in a day. Revenue: a price, such as $40 a repair.',
            'Costs are the biggest things you pay for: parts, tools, a phone plan, your own time. Key partners could be a bike shop for parts.',
          ],
          solution: 'Customer segments: College students who own a bike and live off campus.\nValue propositions: A bike fixed at their door in a day, at a fair fixed price.\nChannels: Posters in dorms, a text number and word of mouth.\nCustomer relationships: Text updates and a reminder for a spring tune-up.\nRevenue streams: A flat $40 per repair, plus $15 for a tune-up add-on.\nKey resources: A cargo bike, a tool kit and a parts supplier account.\nKey activities: Diagnosing, repairing and scheduling pickups.\nKey partners: A local bike shop for parts and a campus housing office.\nCost structure: Parts, tool upkeep, a phone plan and my own time.',
          review: 'The professor looks for a specific segment, a value stated as a change for that person, a concrete price, a believable channel, and costs that match the activities.',
          after: 'One page, nine guesses. Now you know which ones you still have to prove.',
        },
      },
      {
        note: {
          prompt: 'Which one of the nine boxes on your own idea is the riskiest guess? Write it down and say how you would test it this week.',
          example: 'Revenue: will students pay $40? Test: text 30 students and ask for a $5 deposit.',
        },
      },
    ],
    recap: [
      'The business model canvas puts the whole business on one page in nine blocks.',
      'The customer side has segments, value, channels, relationships and revenue; the other side has resources, activities, partners and costs.',
      'Fill in the segment first and be specific, because every other block depends on it.',
      'Every box is a guess; mark the riskiest and test them first.',
    ],
    words: [
      { term: 'business model', means: 'How a company creates value for customers, delivers it, and earns money from it.' },
      { term: 'customer segment', means: 'A specific group of people a business serves, who share a problem.' },
      { term: 'value proposition', means: 'The problem you solve for a customer, and the gain, in their terms.' },
      { term: 'channel', means: 'The way a business reaches customers and delivers to them.' },
      { term: 'revenue stream', means: 'A way the business earns money: who pays, for what, and how.' },
      { term: 'key resource', means: 'Something the business needs to have to work: people, equipment, money or skills.' },
      { term: 'cost structure', means: 'The main costs of running the business, fixed and variable.' },
    ],
    homework: {
      deed: 'Draw a one-page canvas for your idea',
      how: 'On a sheet of paper draw nine boxes in the canvas layout. Fill in one line per box for your idea, starting with a specific customer segment and the value you give them. Mark the three riskiest boxes in color. Then show it to one person who fits your segment and ask which box looks most wrong to them.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ent302-2',
    title: 'Revenue, pricing and unit economics',
    minutes: 14,
    goals: [
      'Pick a revenue model and a starting price with a reason',
      'Work out profit on one unit and the break-even volume',
      'Estimate a customer’s lifetime value and compare it to what it costs to win them',
    ],
    steps: [
      {
        say: 'Welcome back. A busy business is not the same as a profitable one. Today we do the arithmetic of one customer.',
        board: {
          title: 'ENT 302 · Revenue and unit economics',
          lines: [
            'Revenue models: how money comes in',
            'Pricing: what to charge and why',
            'Unit economics: profit on one customer',
            'Lifetime value against cost to win',
          ],
        },
      },
      {
        say: 'First, how money comes in. Most businesses use one of a few models, and many mix them.',
        board: {
          title: 'Revenue models',
          lines: [
            'One-time sale: a scarf, a repair, a course',
            'Subscription: a monthly fee for ongoing access',
            'Usage-based: pay for what you use, like a ride',
            'Commission: a cut of sales on a marketplace',
            'Advertising: others pay to reach your audience',
          ],
        },
      },
      { say: 'Pricing is not your cost plus a bit. The cost is a floor. The ceiling is what the customer thinks the result is worth to them.' },
      { say: 'Three anchors help. What it costs you, what competitors charge, and what the problem costs the customer. Price near the third when you can.' },
      { say: 'Test prices rather than guess. People often charge too little because they price against their own cost and fear, not against the value they deliver.' },
      {
        say: 'Now unit economics. Pick a unit, usually one customer or one order. Then ask: after the costs of that unit, what is left?',
        board: {
          title: 'Unit economics',
          lines: [
            'Contribution margin = price − variable cost per unit',
            'Example: meal box $30 − $18 (food, box, shipping) = $12',
            'Break-even units = fixed costs ÷ contribution margin',
            'CAC = cost to win one customer',
          ],
        },
      },
      { say: 'Fixed costs, like software and a shared kitchen, are paid whatever you sell. Variable costs rise with each box. The margin pays the fixed costs first.' },
      {
        solve: {
          title: 'Break-even on meal boxes',
          prompt: 'A meal-box business sells each box for $30 and spends $18 on food, packaging and delivery per box. Its fixed costs are $2,400 a month. How many boxes a month does it need to sell to break even?',
          answer: 200,
          tolerance: 0,
          unit: 'boxes',
          hints: [
            'Contribution margin per box is price minus variable cost.',
            'It is $12 a box. Divide the $2,400 of fixed costs by it.',
          ],
          solution: 'Contribution margin = 30 − 18 = $12 a box. Break-even = 2,400 ÷ 12 = 200 boxes a month.',
          after: 'Two hundred boxes. Every box past that earns $12 of profit. That is the shape of the business in one number.',
        },
      },
      { say: 'Watch for hidden variable costs: delivery, payment fees, refunds, your own hours. Leaving them out makes a poor business look rich.' },
      { say: 'A subscription adds a new idea: customers leave. Churn is the share who cancel each month. At 5% a month, the average customer stays about 20 months.' },
      {
        say: 'Lifetime value, LTV, is what a customer earns for you in total. It needs the monthly margin and the lifetime. Watch the example.',
        board: {
          title: 'Lifetime value',
          lines: [
            'Lifetime in months ≈ 1 ÷ monthly churn',
            'LTV = monthly gross profit × lifetime in months',
            'Example: $20 a month × 60% margin = $12 a month',
            'Churn 5% → 20 months → LTV = 12 × 20 = $240',
            'CAC $80 → LTV ÷ CAC = 3; payback = 80 ÷ 12 ≈ 6.7 months',
          ],
        },
      },
      { say: 'A common rule of thumb: LTV at least three times CAC, and payback within a year. It’s a guide, not a law, but a ratio near one is trouble.' },
      {
        solve: {
          title: 'Lifetime value of a subscriber',
          prompt: 'A subscription costs $25 a month, and 60% of that is gross profit after delivery costs. Monthly churn is 4%, so the average customer stays 1 ÷ 0.04 months. What is the lifetime value of one customer?',
          answer: 375,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Monthly gross profit is 60% of $25. The lifetime is 1 ÷ 0.04 months.',
            'Gross profit is $15 a month and the lifetime is 25 months. Multiply.',
          ],
          solution: 'Monthly gross profit: 25 × 0.60 = $15. Lifetime: 1 ÷ 0.04 = 25 months. LTV = 15 × 25 = $375.',
          after: '$375 per customer. Anything you spend to win one, up to a third of that, is within the rule of thumb.',
        },
      },
      {
        check: {
          ask: 'A subscription’s LTV is $240 and CAC is $120. What does that suggest?',
          replies: [
            'A healthy margin, since LTV beats CAC',
            'Thin: LTV is only 2 times CAC, below the usual rule of 3',
            'Fine, because LTV is positive',
          ],
          right: 1,
          why: '240 ÷ 120 = 2. The business does earn more than it spends, but it leaves little room for fixed costs and mistakes. Lower CAC or raise price, margin or retention.',
        },
      },
      {
        lab: {
          title: 'A price test at the stall',
          at: 1,
          intro: 'Come over to the stalls. Sunniva wants to know her price. She tried $18 one week and $24 the next. Her yarn costs $8 a scarf.',
          steps: [
            {
              do: 'Read week one',
              see: 'At $18 a scarf, Sunniva sold 30 scarves. Customers hardly paused to think about the price.',
            },
            {
              do: 'Work out week one’s profit',
              ask: 'Each scarf at $18 leaves $18 − $8 = $10. What was the week’s profit before the booth fee?',
              replies: ['$180', '$300', '$540'],
              right: 1,
              why: '30 scarves × $10 = $300. The booth fee is the same in both weeks, so it can be left out of the comparison.',
            },
            {
              do: 'Read week two',
              see: 'At $24 she sold 22 scarves. A few people said “a bit much,” and one said “$24 is fine for wool.”',
            },
            {
              do: 'Work out week two’s profit',
              ask: 'Each scarf at $24 leaves $16. What was the week’s profit?',
              replies: ['$352', '$300', '$528'],
              right: 0,
              why: '22 × $16 = $352, which beats $300. She sold fewer scarves and earned $52 more, and she did less knitting.',
            },
            {
              do: 'Decide the next test',
              ask: 'What is the best next step?',
              replies: [
                'Lock in $24 for good',
                'Try $28 for a week and compare',
                'Go back to $18 because more people bought',
              ],
              right: 1,
              why: 'Two data points show a direction, not the peak. Test one price step at a time, and keep what earns the most profit, not the most sales.',
            },
          ],
          record: 'In your own words: why is profit, not units sold, the number to compare when testing prices?',
          after: 'Raising the price lost eight sales and gained $52. Owners who never test prices usually leave money behind.',
        },
      },
      {
        check: {
          ask: 'A product sells for $20 and costs $8 to make. A 20% price cut makes it $16. How many more units must you sell to keep the same total profit?',
          replies: ['20% more', '50% more', '25% more'],
          right: 1,
          why: 'Margin falls from $12 to $8 a unit, so you need 12 ÷ 8 = 1.5 times as many: 50% more units. Cutting price costs more than it looks.',
        },
      },
      { say: 'Payback is the last check. Divide CAC by monthly gross profit. If winning a customer takes ten months to repay, your cash is tied up that long.' },
      { pause: 'Questions on the formulas? They’re the same ones that investors and bank officers will ask you about.' },
      {
        explain: {
          ask: 'Explain in your own words why LTV must be compared with CAC, and what you would do if LTV were lower than CAC.',
          look: ['LTV', 'CAC', 'lose', 'price', 'retention', 'cost'],
          model: 'LTV is what a customer earns me in total, and CAC is what it costs to win them. If LTV is lower than CAC I lose money on every customer, so I would raise price, cut the cost to serve or win them more cheaply, or keep them longer.',
        },
      },
    ],
    recap: [
      'Common revenue models are one-time sale, subscription, usage, commission and advertising.',
      'Cost is only the price’s floor; the customer’s value is the ceiling.',
      'Contribution margin = price − variable cost; break-even units = fixed costs ÷ contribution margin.',
      'LTV = monthly gross profit × lifetime (≈ 1 ÷ churn); compare it with CAC, and aim for about 3 or more.',
    ],
    words: [
      { term: 'contribution margin', means: 'Price minus the variable cost of one unit: what each sale contributes to fixed costs and profit.' },
      { term: 'unit economics', means: 'The revenue and costs of one customer or one order, used to judge whether growth makes money.' },
      { term: 'churn', means: 'The share of customers who leave in a period, such as a month.' },
      { term: 'lifetime value', means: 'The total gross profit an average customer brings over the whole time they stay. Also LTV.' },
      { term: 'CAC', means: 'Customer acquisition cost: marketing and sales spend divided by the new customers it won.' },
      { term: 'payback period', means: 'How many months of a customer’s gross profit it takes to repay what you spent winning them.' },
      { term: 'subscription', means: 'A model in which customers pay a repeating fee for continued access.' },
    ],
    homework: {
      deed: 'Work out the unit economics of one thing you could sell',
      how: 'Take your idea or any small business you know. Write its price, the variable cost of one unit, and the monthly fixed costs. Compute the contribution margin and break-even units a month. If it recurs, guess monthly churn and compute the lifetime and LTV. Then change the price by 20% up and down, and see which makes the most profit.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ent302-3',
    title: 'Minimum viable product and fast tests',
    minutes: 14,
    goals: [
      'Say what a minimum viable product is, and what it is not',
      'Write a hypothesis a small build can prove or disprove',
      'Tell a vanity metric from one that guides decisions',
    ],
    steps: [
      {
        say: 'Welcome back. You have a model on paper. Now we find out which parts of it are true, by building the smallest thing that can teach you.',
        board: {
          title: 'ENT 302 · MVP and fast tests',
          lines: [
            'An MVP is the smallest build that tests the biggest risk',
            'Build, measure, learn: round and round',
            'Write the hypothesis before you build',
            'Measure what guides decisions, not what flatters',
          ],
        },
      },
      { say: 'Eric Ries, who wrote The Lean Startup, defined an MVP as the version of a product that lets you learn the most about customers with the least effort.' },
      { say: 'Minimum doesn’t mean bad. It means small enough to build this week and sharp enough that its results settle a real question.' },
      {
        say: 'The whole method is a loop. Each turn takes days, not months. The faster you turn it, the more you learn before the money runs out.',
        board: {
          title: 'Build – Measure – Learn',
          lines: [
            'Idea: a guess about customers',
            'Build: the smallest test of the guess',
            'Measure: what real customers actually do',
            'Learn: keep, change or drop the guess',
          ],
        },
      },
      {
        say: 'An MVP isn’t always software. There are several kinds, and one of them usually fits.',
        board: {
          title: 'Kinds of MVP',
          lines: [
            'Concierge: do the service by hand for a few customers',
            'Wizard of Oz: looks automatic, people work behind it',
            'Single feature: build only the one thing that matters',
            'Piecemeal: stitch together tools that already exist',
          ],
        },
      },
      { say: 'The story is told of Zappos: its founder photographed shoes at local stores, posted them online, and bought a pair at retail whenever one sold.' },
      { say: 'No warehouse, no inventory. Just one question answered: will people buy shoes online? Notice the small build.' },
      { say: 'Tell customers what it is. A concierge or a pre-order is fine as long as you are honest, deliver what you promised and refund anyone who asks.' },
      { say: 'Pick the riskiest guess in your model, the one that would sink it if false. Test that one first, not the easy one.' },
      {
        say: 'Write each test as a hypothesis with a number and a time limit. If it can’t fail, it can’t teach you anything.',
        board: {
          title: 'A testable hypothesis',
          lines: [
            'We believe [who] will [do what].',
            'We will know we are right if [number] of [number] do it',
            'within [time].',
            'Example: 8 of 40 students text-booked a repair within 14 days',
          ],
        },
      },
      {
        check: {
          ask: 'A meal-planning founder has a model but no product. Which MVP is smallest and most useful?',
          replies: [
            'Build a full mobile app with accounts and payments',
            'Plan meals by hand each week for five customers and charge them',
            'Hire three engineers to start',
          ],
          right: 1,
          why: 'A concierge MVP tests whether people value and pay for the result before any software exists. The other two spend months guessing.',
        },
      },
      {
        lab: {
          title: 'A concierge test at the stalls',
          at: 1,
          intro: 'Come to the stalls. Sunniva wants to test custom-name scarves without buying a machine. She will knit five to order by hand. Let’s run it.',
          steps: [
            {
              do: 'Choose the smallest test',
              ask: 'Which is the smallest useful test of “people will pay $30 for a custom-name scarf”?',
              replies: [
                'Order a $3,000 embroidery machine first',
                'Take five paid orders and knit them by hand',
                'Post a photo and count the likes',
              ],
              right: 1,
              why: 'Five paid, hand-made orders test willingness to pay at almost no cost. A machine is a big bet before the question is answered, and likes cost nothing.',
            },
            {
              do: 'Open orders for the week',
              see: 'Her bar: 10% of people who stop must order. By Saturday 40 stop; 6 order a custom scarf and pay a $10 deposit. Two ask for a different yarn.',
            },
            {
              do: 'Work out the rate',
              ask: '6 of 40 ordered. What is the conversion rate?',
              replies: ['6%', '15%', '40%'],
              right: 1,
              why: '6 ÷ 40 = 0.15, so 15%. Her hypothesis needed 10%, so this passes.',
            },
            {
              do: 'Knit the five and watch',
              see: 'Each scarf takes her 3 hours by hand, twice what she guessed. She runs out of time for the sixth order. Customers love the result.',
            },
            {
              do: 'Read the lesson',
              ask: 'What did the test just teach her that a survey could not?',
              replies: [
                'People like scarves',
                'Demand is there, but hand-making costs more time than priced',
                'She should quit',
              ],
              right: 1,
              why: 'Demand passed, and a new risk showed up: time per scarf. The next test is price or process, not whether anyone wants it.',
            },
          ],
          record: 'In your own words: what did the concierge test tell Sunniva about demand, and what new question did it open?',
          after: 'That’s build, measure, learn. The answer made the next question sharper.',
        },
      },
      {
        solve: {
          title: 'Did the hypothesis hold?',
          prompt: 'The hypothesis said: at least 10% of 80 trial users will pay. In the test, 6 of the 80 paid. What percent paid?',
          answer: 7.5,
          tolerance: 0.01,
          unit: 'percent',
          hints: [
            'Divide the number who paid by the number who tried it.',
            '6 ÷ 80 = 0.075. Multiply by 100.',
          ],
          solution: '6 ÷ 80 = 0.075, which is 7.5%. The bar was 10%, so the hypothesis failed. Change the price, the offer or the audience and test again.',
          after: 'Seven and a half, under 10. A failed test is cheap, and that’s why you ran a small one.',
        },
      },
      { say: 'Be careful what you track. A vanity metric makes you feel good but doesn’t say what to do: total downloads, page views, total signups ever.' },
      {
        say: 'An actionable metric changes what you do next. It is a rate or a cohort: of the people who started this week, how many came back?',
        board: {
          title: 'Vanity or actionable?',
          lines: [
            'Vanity: total signups ever, page views, likes',
            'Actionable: share of this week’s users who return',
            'Actionable: conversion from visit to paid',
            'Retention % = users still active ÷ users who started × 100',
          ],
        },
      },
      {
        solve: {
          title: 'Retention',
          prompt: '20 people started using your product in week one. In week four, 9 of those same people were still using it. What is the week-four retention, in percent?',
          answer: 45,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Retention divides the people still active by the people who started.',
            '9 ÷ 20 = 0.45.',
          ],
          solution: 'Retention = 9 ÷ 20 = 0.45, which is 45%. Nearly half still use it after a month, a good sign that it solves something real.',
          after: 'Retention is the best early answer to the question “does this actually help?”',
        },
      },
      { pause: 'Questions on picking a test or on what to measure? Next you’ll write a hypothesis of your own.' },
      {
        code: {
          title: 'Write a testable hypothesis',
          kind: 'write',
          prompt: 'Write a hypothesis for a small test of your idea or a campus bike-repair service: who will do what, how many of how many, and within what time. Two or three sentences, with numbers.',
          starter: 'People will like our product.',
          tests: [
            { name: 'Starts from “We believe”', uses: '\\bwe believe\\b', flags: 'i' },
            { name: 'States how you will know (“We will know”)', uses: '\\bwe will know\\b', flags: 'i' },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Sets a time limit (within, by, days, weeks)', uses: '\\b(within|days|weeks|hours)\\b', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
          ],
          hints: [
            'Begin: “We believe college students with a bike will pay $40 for…”',
            'Then: “We will know we are right if at least 8 of the 40 students we text…”',
            'Close with the time: “…book a repair within 14 days.”',
          ],
          solution: 'We believe college students with a bike will pay $40 for a door-to-door repair. We will know we are right if at least 8 of the 40 students we text book a repair within 14 days.',
          review: 'The professor looks for a specific person and action, numbers that could prove it wrong, and a time limit.',
          after: 'Forty texts, a threshold, two weeks. If it fails, you’ll know by Saturday week, and you’ll know what to change.',
        },
      },
      {
        check: {
          ask: 'A team reports “10,000 app downloads this year!” but only 200 people use it weekly. Which number should guide them?',
          replies: [
            'The 10,000 downloads',
            'The 200 weekly users, and whether the share returning is rising',
            'Neither, since both are small',
          ],
          right: 1,
          why: 'Downloads is a vanity number that only goes up. Weekly use and returning share show whether the product helps. Track those.',
        },
      },
      {
        note: {
          prompt: 'Name the riskiest guess in your model and the smallest test, by hand if need be, that could settle it. Add the number that would count as a pass.',
          example: 'Risk: students will pay $40. Test: text 40 students, book jobs by hand. Pass: 8 book in two weeks.',
        },
      },
    ],
    recap: [
      'An MVP is the smallest build that tests your riskiest guess; it can be a hand-run service.',
      'Build, measure, learn is a loop to turn quickly, and each turn should answer one question.',
      'A hypothesis names who, what, how many and by when, so that it can fail.',
      'Vanity metrics flatter; actionable ones, like retention and conversion, tell you what to do next.',
    ],
    words: [
      { term: 'minimum viable product', means: 'The smallest version of a product that lets you learn from real customers. Also MVP.' },
      { term: 'concierge MVP', means: 'Delivering the service by hand to a few customers before building any software.' },
      { term: 'hypothesis', means: 'A specific guess, with numbers and a time limit, that a test can prove or disprove.' },
      { term: 'build-measure-learn', means: 'The lean startup loop: build a small test, measure what customers do, learn, and repeat.' },
      { term: 'vanity metric', means: 'A number that looks good but does not tell you what to do, like total signups ever.' },
      { term: 'actionable metric', means: 'A number that shows cause and effect and guides decisions, like retention or conversion.' },
      { term: 'retention', means: 'The share of users who are still using a product after a period of time.' },
    ],
    homework: {
      deed: 'Run a one-week MVP test for your idea',
      how: 'Write a hypothesis with who, what, how many and by when. Then run the smallest test you can, by hand if needed: offer your service to 10 to 40 real people, or take 3 to 5 paid orders. Count what happened. Compute the conversion rate, compare it with your threshold, and write what you learned and what you would test next.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ent302-4',
    title: 'Pivot, persevere or stop',
    minutes: 14,
    goals: [
      'Say what pivot, persevere and stop mean, and when each fits',
      'Work out how many months of runway a business has',
      'Write a short decision memo that rests on evidence',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of ENT 302. After every few rounds of tests, a founder faces the same three choices. Today you’ll make them well.',
        board: {
          title: 'ENT 302 · Pivot, persevere or stop',
          lines: [
            'Persevere: the evidence supports the plan',
            'Pivot: change one big thing, keep what you learned',
            'Stop: the evidence or the money has run out',
          ],
        },
      },
      { say: 'Look at the failure shelf by the wall. Most new businesses close, and most close because of cash or because no one wanted the product.' },
      { say: 'Persevere means your results are on track: the hypotheses hold, or are improving each round. Keep going, and test the next risk.' },
      {
        say: 'To pivot is to change a fundamental part of the business while keeping what you learned. The pivots usually fall into a few families.',
        board: {
          title: 'Kinds of pivot',
          lines: [
            'Customer segment: same product, a different buyer',
            'Problem: same customers, a different problem',
            'Solution: same problem, a different product',
            'Channel or price: a different way to sell or charge',
          ],
        },
      },
      { say: 'Instagram began as Burbn, a check-in app with many features. Its founders saw people loved the photos, cut the rest, and relaunched as a photo app.' },
      { say: 'Slack came from a company building a game, Glitch. The game didn’t last, but the team’s chat tool did, so they made the tool the product.' },
      { say: 'Both kept what they had learned and changed one thing. A pivot is not panic or a restart. It’s a decision, made on evidence, to aim somewhere else.' },
      {
        say: 'The evidence is what you measured against the bars you set. Compare, don’t guess. Lay all of it on one page before you decide.',
        board: {
          title: 'The evidence page',
          lines: [
            'Conversion: did it beat the bar you set?',
            'Retention: do people keep using it?',
            'Price tests: what do they pay, and does profit rise?',
            'What customers said and did, in their own words',
          ],
        },
      },
      {
        say: 'Then check the money. Runway is how many months you can keep going. It sets how many more tests you can afford.',
        board: {
          title: 'Runway',
          lines: [
            'Net burn = monthly expenses − monthly revenue',
            'Runway (months) = cash in the bank ÷ net burn',
            'Example: $24,000 cash; expenses $5,000, revenue $2,000',
            'Net burn $3,000 → runway 24,000 ÷ 3,000 = 8 months',
          ],
        },
      },
      {
        solve: {
          title: 'How long can you last?',
          prompt: 'A startup has $36,000 in the bank. Its expenses are $7,000 a month and it earns $1,000 a month in revenue. How many months of runway does it have?',
          answer: 6,
          tolerance: 0,
          unit: 'months',
          hints: [
            'Net burn is expenses minus revenue.',
            'Net burn is $6,000 a month. Divide $36,000 by it.',
          ],
          solution: 'Net burn = 7,000 − 1,000 = $6,000 a month. Runway = 36,000 ÷ 6,000 = 6 months.',
          after: 'Six months. A pivot takes months to test, so decide while you still have a few turns of the loop left.',
        },
      },
      {
        check: {
          ask: 'A founder has 8 months of runway, a failed test, and an idea for a new customer segment. What is the wisest timing?',
          replies: [
            'Wait until the last month to see if things improve',
            'Decide now and use the runway for two or three tests of the new direction',
            'Spend the cash on advertising the old plan',
          ],
          right: 1,
          why: 'Each test takes weeks, so waiting leaves no turns of the loop. Deciding early turns runway into learning.',
        },
      },
      { say: 'The sunk cost trap is the main enemy. “We’ve already spent a year” is not a reason to continue. Money and time already spent are gone either way.' },
      { say: 'The cure is to write kill criteria in advance: “If conversion is under 5% after three tests, we change the segment.” Then follow them.' },
      {
        lab: {
          title: 'A review meeting on the stage',
          at: 2,
          intro: 'Come up to the pitch stage. Alderic plays a founder reviewing three months of data. Help him decide what the evidence says.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Alderic’s bike-repair test: bar was 8% of texted students booking. Result: 3%. Faculty, tried last week: 6 of 9 asked for a repair, and they’d pay $60. Runway is 9 months.',
            },
            {
              do: 'Judge the student test',
              ask: 'The student test hit 3% against an 8% bar. What does that say?',
              replies: [
                'The students are not buying at this price, so the plan as written is not working',
                'It proves bike repair never works',
                'Nothing: three percent is close enough',
              ],
              right: 0,
              why: 'The result is clearly under the bar, so the guess did not hold. It doesn’t kill the whole idea, but it says change something.',
            },
            {
              do: 'Judge the faculty finding',
              ask: 'Six of nine faculty asked for a repair at a higher price. How strong is that?',
              replies: [
                'Promising, but only nine people: test it properly',
                'Conclusive: switch the business tomorrow',
                'Meaningless, since it is only nine',
              ],
              right: 0,
              why: 'It’s a strong signal from a small sample. A short, bar-based test with 30 faculty would show if it holds.',
            },
            {
              do: 'Make the call',
              ask: 'Given 9 months of runway, what should Alderic do?',
              replies: [
                'Stop: one failed test is enough',
                'Persevere with students at the same price',
                'Pivot toward faculty and test it with a set bar',
              ],
              right: 2,
              why: 'The old segment missed its bar, and a nearby segment shows demand at a higher price. A customer-segment pivot, with nine months to test it, uses what was learned.',
            },
            {
              do: 'Write the kill criteria',
              see: 'Alderic writes on the board: “If under 8 of 30 faculty book within three weeks, we stop this and look for another segment.” He signs it.',
            },
          ],
          record: 'In your own words: what made this a pivot and not a stop or a persevere?',
          after: 'He kept what worked, changed the segment, and wrote the end condition in advance. That’s the discipline.',
        },
      },
      {
        solve: {
          title: 'Is it compounding?',
          prompt: 'A product’s monthly revenue was $1,000, then $1,200, then $1,440. What was the growth rate from each month to the next, in percent?',
          answer: 20,
          tolerance: 0,
          unit: 'percent',
          hints: [
            'Growth is the change divided by the earlier month.',
            '200 ÷ 1,000 = 0.20, and 240 ÷ 1,200 = 0.20.',
          ],
          solution: 'First month to second: (1,200 − 1,000) ÷ 1,000 = 0.20 = 20%. Second to third: (1,440 − 1,200) ÷ 1,200 = 0.20 = 20%. Steady 20% monthly growth.',
          after: 'Steady 20% growth is a persevere signal. If it were flat or shrinking, you’d ask harder questions.',
        },
      },
      {
        check: {
          ask: 'A founder says, “We can’t stop now, we have put $40,000 and two years into this.” What is the flaw?',
          replies: [
            'Two years is too short to judge',
            'There is none: the investment justifies continuing',
            'That money and time are gone either way, so only future evidence should decide',
          ],
          right: 2,
          why: 'That is the sunk cost fallacy. The $40,000 is spent whether she continues or not. The only question is whether the next dollar and month have a good chance of paying off.',
        },
      },
      { pause: 'Questions on the decision? Next you’ll write a short decision memo. It’s the best way to keep a feeling from deciding for you.' },
      {
        code: {
          title: 'Write a decision memo',
          kind: 'write',
          prompt: 'Write a short memo (three to six sentences) recommending pivot, persevere or stop for the bike-repair business: say which, give the numbers that support it, and say why. No “gut” or “feel”.',
          starter: 'I feel like we should keep going.',
          tests: [
            { name: 'Makes a call: pivot, persevere or stop', uses: '\\b(pivot|persevere|stop)\\b', flags: 'i' },
            { name: 'Gives a reason (uses “because”)', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Cites at least two numbers', count: '\\d+', min: 2 },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Rests on evidence, not feeling (no gut, feel or feeling)', lacks: '\\b(gut|feel|feels|feeling)\\b', flags: 'i' },
            { name: 'Between 40 and 120 words', words: [40, 120] },
          ],
          hints: [
            'Start with the call: “I recommend we pivot to faculty customers.”',
            'Add numbers from the review: students booked 3% against an 8% bar; 6 of 9 faculty asked.',
            'Say why with “because,” and mention the runway: 9 months, enough for two more tests.',
          ],
          solution: 'I recommend we pivot to faculty customers, not stop. We missed our bar with students: only 3% booked, against the 8% we set. But 6 of the 9 faculty we asked wanted a repair, because their campus bike shop is booked for weeks. We have 9 months of runway, enough for two more tests aimed at faculty.',
          review: 'The professor looks for a clear call, the key numbers from the evidence, a stated reason, a nod to runway, and no appeal to feelings.',
          after: 'A memo like that can be read by a partner, a mentor or an investor, and argued with. That’s what makes it useful.',
        },
      },
      {
        note: {
          prompt: 'For your own idea, write the kill criteria now: the result, by when, that would make you change course or stop.',
          example: 'If under 8 of 30 people book within three weeks, I change the segment. If two segments fail, I stop.',
        },
      },
      { say: 'That’s the lean loop end to end: guess, test small, read the evidence, decide. Next door, ENT 303 asks how to fund what survives.' },
    ],
    recap: [
      'Persevere when the evidence is on track, pivot to change one big part while keeping what you learned, and stop when the evidence or the money is gone.',
      'Runway = cash ÷ net monthly burn, and net burn = expenses − revenue.',
      'The sunk cost fallacy says “we have already spent so much”; only future evidence should decide.',
      'Write kill criteria in advance and decide in a short memo built on numbers.',
    ],
    words: [
      { term: 'pivot', means: 'A deliberate change to one fundamental part of a business, such as customer, problem or price, based on evidence.' },
      { term: 'persevere', means: 'To keep going on the current plan because the evidence supports it.' },
      { term: 'runway', means: 'How many months a business can operate before its cash runs out.' },
      { term: 'net burn', means: 'Monthly spending minus monthly revenue: how fast cash is falling.' },
      { term: 'sunk cost', means: 'Money or time already spent that cannot be recovered, and so should not drive the next decision.' },
      { term: 'kill criteria', means: 'Results set in advance that, if reached, mean you change course or stop.' },
    ],
    homework: {
      deed: 'Write a decision memo and kill criteria for your idea',
      how: 'Gather the results of your tests so far: interviews, demand test, MVP. Compute your runway in months (cash ÷ monthly net burn; use your own savings if that is the cash). Write a half-page memo: pivot, persevere or stop, with at least two numbers and the reason. Then write kill criteria: a result and a date that would change your course. Show it to someone you trust.',
    },
  },
];

export const EXAM = [
  {
    ask: 'On the business model canvas, where would “yarn costs $8 a scarf and a $50 stall fee” go?',
    replies: ['Cost structure', 'Revenue streams', 'Key partners', 'Channels'],
    right: 0,
    why: 'What a business spends to operate, variable and fixed, is its cost structure. Revenue streams are what customers pay.',
  },
  {
    ask: 'Which customer segment is best written for a canvas?',
    replies: [
      'Everyone who likes bikes',
      'People',
      'Anyone with money',
      'College students who own a bike and live off campus',
    ],
    right: 3,
    why: 'A segment you can name and reach makes the value, channel and price concrete. Broad ones give every other box nothing to hold on to.',
  },
  {
    ask: 'A product sells for $50 and costs $30 to make and ship. Fixed costs are $4,000 a month. How many units to break even?',
    replies: ['80', '200', '133', '100'],
    right: 1,
    why: 'Contribution margin is 50 − 30 = $20. Break-even = 4,000 ÷ 20 = 200 units a month.',
  },
  {
    ask: 'A subscription earns $30 a month, 50% is gross profit, and 5% of customers cancel monthly. What is the lifetime value?',
    replies: ['$300', '$150', '$600', '$750'],
    right: 0,
    why: 'Monthly gross profit is $15. Lifetime ≈ 1 ÷ 0.05 = 20 months. LTV = 15 × 20 = $300.',
  },
  {
    ask: 'A business’s LTV is $300 and CAC is $150. What does the LTV-to-CAC ratio suggest?',
    replies: [
      'It is 2, under the usual rule of thumb of 3, so improve price, retention or CAC',
      'It is 0.5, so the business loses money',
      'It is 3, which is healthy',
      'It cannot be judged without revenue',
    ],
    right: 0,
    why: '300 ÷ 150 = 2. It makes money per customer, but with little room, below the common 3-to-1 guide.',
  },
  {
    ask: 'A $20 product costs $8 to make. A 20% price cut gives $16. Roughly how many more units must sell to keep the same total profit?',
    replies: ['20% more', '25% more', '33% more', '50% more'],
    right: 3,
    why: 'The margin falls from $12 to $8 a unit. 12 ÷ 8 = 1.5, so you need 50% more units to earn the same profit.',
  },
  {
    ask: 'Which is the best example of a concierge MVP?',
    replies: [
      'Building a full app before talking to any customer',
      'Delivering a service by hand to five paying customers before building software',
      'Running a large ad campaign',
      'Hiring a design agency',
    ],
    right: 1,
    why: 'A concierge MVP does the work manually to test whether people value and pay for it, before any build.',
  },
  {
    ask: 'Which hypothesis is best written for a test?',
    replies: [
      'People will like the product',
      'We believe students want this',
      'We believe students will pay $40; we will know if 8 of 40 we text book within 14 days',
      'Our product will do well',
    ],
    right: 2,
    why: 'It names who and what, with numbers and a time limit, so it can fail. The others cannot be proven wrong.',
  },
  {
    ask: '20 people started a product in week 1, and 14 of them were still active in week 5. What is the retention?',
    replies: ['14%', '30%', '70%', '143%'],
    right: 2,
    why: 'Retention = still active ÷ started = 14 ÷ 20 = 0.70, or 70%. A rate of the same group, not a total, tells you if the product holds people.',
  },
  {
    ask: 'A business has $45,000 in cash, spends $8,000 a month and earns $2,000 a month. How many months of runway does it have?',
    replies: ['9 months', '5.6 months', '6 months', '7.5 months'],
    right: 3,
    why: 'Net burn is 8,000 − 2,000 = $6,000 a month. Runway = 45,000 ÷ 6,000 = 7.5 months.',
  },
];
