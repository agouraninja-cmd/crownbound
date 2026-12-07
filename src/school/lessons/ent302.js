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
        say: 'The right side of the page faces the customer, with your offer in the middle. Start there; everything else exists to serve them.',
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
            'Revenue: $20 a scarf. Resources: needles, dye, her time',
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
            { name: 'Does not say “everyone” anywhere', lacks: '\\beveryone\\b', flags: 'i' },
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
              replies: ['15%', '6%', '40%'],
              right: 0,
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
                'She should quit',
                'Demand is there, but hand-making costs more time than priced',
              ],
              right: 2,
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
      { say: 'Look at the failure shelf by the wall. About half of new businesses close within five years, often from no cash or a product no one wanted.' },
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
          solution: 'I recommend we pivot to faculty customers, not stop, because the student test missed our bar: only 3% booked, against the 8% we set. But 6 of the 9 faculty we asked wanted a repair at $60. We have 9 months of runway, enough for two more tests aimed at faculty.',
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ent302-5',
    title: 'Checking a canvas for contradictions',
    minutes: 12,
    goals: [
      'Test whether the boxes of a canvas agree with each other',
      'Find the mismatch between a segment and a channel',
      'Fix a flawed canvas and check the numbers of one unit',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In lesson 1 you filled in the nine blocks. Today you read a canvas as an investor does, hunting for boxes that disagree.',
        board: {
          title: 'ENT 302 · Practice: reading a canvas',
          lines: [
            'A canvas is only useful if its boxes agree',
            'Four consistency checks, each a pair of boxes',
            'Then check the arithmetic of one unit',
          ],
        },
      },
      { say: 'Most weak canvases are not wrong in any one box. Each box looks fine alone. The trouble is between boxes. So we compare them in pairs.' },
      {
        say: 'Here is Dev’s canvas. Dev wants to mow lawns for neighbors. Read it slowly, and look for anything that does not fit.',
        board: {
          title: 'Dev’s canvas, short form',
          lines: [
            'Segment: homeowners on Oak and Elm streets, about 60 homes',
            'Value: a neat lawn without owning a mower',
            'Channels: paid ads on Instagram. Relationship: none yet',
            'Revenue: $30 a mow. Resources: a $450 mower',
            'Costs: gas $3 and a helper at $12 for each mow',
          ],
        },
      },
      {
        say: 'Four pairs to check. For each one ask: does this box make the other box work, or fight it?',
        board: {
          title: 'Four consistency checks',
          lines: [
            'Segment ↔ channel: do these people hang out where I reach?',
            'Segment ↔ relationship: how will they come back?',
            'Value ↔ price: is the price fair for that gain?',
            'Revenue ↔ costs: is there profit on one unit?',
          ],
        },
      },
      { say: 'Pair one. Dev’s segment is sixty homes on two streets. The channel is paid Instagram ads, which would mostly reach people who will never hire Dev.' },
      { say: 'A flyer on those sixty doors, or knocking, reaches exactly the segment for almost nothing. The channel should be as narrow as the segment.' },
      { say: 'Pair two. A lawn needs mowing every week. With no relationship plan, Dev cannot turn one mow into twenty. A simple weekly text fixes it.' },
      {
        check: {
          ask: 'A canvas says the segment is “busy nurses in one hospital” and the channel is “a national TV ad.” What is the mismatch?',
          replies: [
            'The channel reaches far more people than the segment, at a high cost',
            'Nurses do not watch TV',
            'The segment is too specific to be a business',
            'Nothing; a bigger channel is always better',
          ],
          right: 0,
          why: 'A TV ad is built for millions. A segment of one hospital is reached better by a flyer in the break room or a word to the nurse manager.',
        },
      },
      { say: 'Pair three, value against price. If the gain is a neat lawn every week, $30 is fair. For one mow a season, the same price would feel steep.' },
      {
        say: 'Pair four is arithmetic. For one mow: price minus the costs that come with that mow. That leftover is the contribution, and it pays for the mower.',
        board: {
          title: 'Dev’s numbers for one mow',
          lines: [
            'Price $30',
            'Variable costs: gas $3 + helper $12 = $15',
            'Contribution = 30 − 15 = $15 a mow',
            'Fixed cost: the $450 mower, paid once',
          ],
        },
      },
      {
        solve: {
          title: 'Paying off the mower',
          prompt: 'Dev earns a contribution of $15 on each mow and bought a $450 mower. How many mows does it take for the contribution to pay back the mower?',
          answer: 30,
          tolerance: 0,
          unit: 'mows',
          hints: [
            'Divide the fixed cost of the mower by the contribution of one mow.',
            '450 ÷ 15. Thirty mows is only six weeks across five lawns.',
          ],
          solution: 'Break-even = fixed cost ÷ contribution = 450 ÷ 15 = 30 mows. After the thirtieth mow, each one adds $15 of profit.',
          after: 'Thirty mows. Five lawns a week pays the mower back in six weeks. That check is why you do the arithmetic.',
        },
      },
      {
        say: 'Four mistakes show up again and again when people draw a canvas. Learn them and you will catch your own.',
        board: {
          title: 'Common canvas mistakes',
          lines: [
            'A segment of “everyone” or a long list of segments',
            'A channel you like, not one your customer uses',
            'No relationship plan for a repeat purchase',
            'A price copied from a rival, never checked against costs',
          ],
        },
      },
      { say: 'To check your own work, read the canvas aloud as the customer. Who am I? How did I hear of this? Why did I pay? Why will I pay again? Gaps will show.' },
      {
        check: {
          ask: 'Dev’s canvas lists “none yet” under relationships, and income depends on weekly mows. What should Dev do?',
          replies: [
            'Nothing; customers will come back by themselves',
            'Add a simple plan, like a weekly text and a fixed day, so one mow becomes many',
            'Raise the price',
            'Stop mowing',
          ],
          right: 1,
          why: 'A repeat business needs a way to keep customers. A fixed day and a short text costs almost nothing and turns one sale into a season.',
        },
      },
      {
        check: {
          ask: 'Dev’s price is $30 and variable costs are $15 for each mow. Which statement is true?',
          replies: [
            'The contribution is $15 a mow, so the mower pays back after 30 mows',
            'The contribution is $30 a mow',
            'The business loses money on every mow',
            'The mower cost does not matter',
          ],
          right: 0,
          why: 'Price minus variable cost is $15. Fixed costs like the mower are recovered from that $15, one mow at a time.',
        },
      },
      { say: 'Notice that none of these checks needed a new fact. You only put two boxes side by side and ask whether they agree. That is the whole skill.' },
      { pause: 'Any questions about checking a pair of boxes? Next you will fix a flawed canvas in your own words.' },
      {
        code: {
          title: 'Fix the flawed canvas',
          kind: 'write',
          prompt: 'A tutoring canvas says: Segment “all students.” Channel “a national ad campaign.” Price $20 an hour, tutor pay $22 an hour. Name two mismatches and give a fix for each. Use a dollar figure.',
          starter: '',
          tests: [
            { name: 'Names the segment problem', uses: 'segment|everyone|all students|too broad', flags: 'i' },
            { name: 'Names the channel or the price problem', uses: 'channel|ad|price|pay', flags: 'i' },
            { name: 'Gives at least one dollar figure', uses: '\\$\\d' },
            { name: 'Says what to change', uses: 'fix|change|instead|should|narrow', flags: 'i' },
            { name: 'Between 40 and 160 words', words: [40, 160] },
          ],
          hints: [
            'Look at the money first: if the tutor is paid more than the price, every hour loses money.',
            'Then the segment: “all students” has no shared problem. Pick one, like first-year students in one course.',
          ],
          solution: 'Mismatch one: the price is $20 an hour but the tutor costs $22 an hour, so each hour loses $2. The fix is a price of $35, which leaves $13 of contribution. Mismatch two: “all students” is too broad for a national ad. The fix is to narrow the segment to first-year chemistry students and reach them with flyers and the course group chat instead.',
          review: 'The professor looks for the price below cost, the segment that is too broad, a channel that does not match, and a fix with a number for each.',
          after: 'You found a loss hiding behind a nice idea. That is exactly what an investor does first.',
        },
      },
      {
        note: {
          prompt: 'Take your own idea’s canvas. Which pair of boxes agrees least, and what is one change that would fix it?',
          example: 'My segment is first-year students, but my channel is a poster in the library. I should reach them in the dorms.',
        },
      },
    ],
    recap: [
      'A canvas fails between boxes: compare them in pairs.',
      'Check segment with channel, segment with relationship, value with price, and revenue with costs.',
      'A channel should be as narrow as the segment, and a price must beat the costs of one unit.',
      'Read the canvas aloud as the customer to find the gaps.',
    ],
    words: [
      { term: 'consistency check', means: 'Comparing two parts of a plan to see whether they agree or contradict each other.' },
      { term: 'contribution', means: 'What is left of a unit’s price after its variable costs; it pays the fixed costs.' },
      { term: 'variable cost', means: 'A cost that grows with each unit sold, like gas for each mow.' },
      { term: 'fixed cost', means: 'A cost you pay whatever you sell, like a mower or a booth fee.' },
      { term: 'channel fit', means: 'How well the way you reach customers matches where the segment really is.' },
    ],
    homework: {
      deed: 'Find three mismatches in a real small business’s model',
      how: '1. Pick a small business you can watch from outside, such as a coffee cart or a campus club that sells things. 2. On paper, sketch what you can see of its canvas: who it serves, how it reaches them, what it charges. 3. Check the four pairs from today. 4. Write three lines naming a mismatch or a gap, each with one change you would try. 5. Keep the page; mark what you saw and what you guessed.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ent302-6',
    title: 'Pricing with fees, discounts and margins',
    minutes: 13,
    goals: [
      'Include percentage fees in the cost of one unit',
      'Tell margin from markup and work out each',
      'Work out how many extra sales a discount must win',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 2 you found profit on one unit with simple costs. Real prices carry card fees, discounts and returns. Today we handle those.',
        board: {
          title: 'ENT 302 · Practice: pricing with real costs',
          lines: [
            'Fees that scale with the price',
            'Margin and markup are different numbers',
            'What a discount really costs you',
          ],
        },
      },
      { say: 'Start with fees. When a customer pays by card, the processor takes a cut. In the U.S. it is often about three percent plus thirty cents. Check yours.' },
      {
        say: 'A fee has two parts: a percent of the price and a fixed amount per sale. Both are variable costs, because they come with every order.',
        board: {
          title: 'A worked example: $40 candle set',
          lines: [
            'Price $40. Materials and packaging $14',
            'Card fee: 3% of 40 = $1.20, plus $0.30 = $1.50',
            'Contribution = 40 − 14 − 1.50 = $24.50',
            'Leave the fee out and you would think $26',
          ],
        },
      },
      { say: 'It looks small, but it is a dollar fifty on every sale. On two hundred sets a month, that is three hundred dollars you thought you had.' },
      {
        solve: {
          title: 'Contribution after the card fee',
          prompt: 'A tote bag sells for $25. Materials and shipping cost $9. The card fee is 3% of the price plus $0.30 a sale. What is the contribution on one bag, in dollars?',
          answer: 14.95,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'The fee is 3% of 25, plus 30 cents.',
            'The fee is $0.75 + $0.30 = $1.05. Take 9 and 1.05 away from 25.',
          ],
          solution: 'Fee = 0.03 × 25 + 0.30 = 0.75 + 0.30 = $1.05. Contribution = 25 − 9 − 1.05 = $14.95.',
          after: '$14.95. Notice that the fee is paid on the price, so a higher price raises the fee too.',
        },
      },
      { say: 'A quick habit: for every cost, ask whether it comes with each sale or is paid once. Per-sale costs go in contribution. One-time costs are fixed.' },
      {
        say: 'Next, two numbers people mix up. Margin is profit as a share of the price. Markup is profit as a share of the cost. Same product, different percents.',
        board: {
          title: 'Margin or markup',
          lines: [
            'Margin = (price − cost) ÷ price',
            'Markup = (price − cost) ÷ cost',
            'Price $50, cost $30: profit $20',
            'Margin 20 ÷ 50 = 40%. Markup 20 ÷ 30 ≈ 67%',
          ],
        },
      },
      { say: 'Why does it matter? A shop that says “we double our cost” has a markup of 100% but a margin of only 50%. Confusing them is how people misprice.' },
      {
        check: {
          ask: 'A mug costs $6 to make and sells for $15. What is its margin?',
          replies: ['60%', '150%', '40%', '90%'],
          right: 0,
          why: 'Profit is $9. Margin = 9 ÷ 15 = 60%. The markup would be 9 ÷ 6 = 150%, a different number, which is why you name which one you mean.',
        },
      },
      {
        say: 'Now discounts. A sale feels like a small price drop, but the whole cut comes out of the margin, because the costs have not moved.',
        board: {
          title: 'What a 25% discount costs',
          lines: [
            'Was: price $20, cost $12, contribution $8',
            'Sale: price $15, cost $12, contribution $3',
            'A 25% price cut removes 62.5% of the contribution',
            'It must win far more than 25% more customers',
          ],
        },
      },
      {
        solve: {
          title: 'Volume to pay for a discount',
          prompt: 'A product sells for $20 with $12 of variable cost, and sells 100 units a month. A 25% discount drops the price to $15. How many units a month must it sell at $15 to earn the same total contribution?',
          answer: 267,
          tolerance: 1,
          unit: 'units',
          hints: [
            'Total contribution now is 100 units at $20 − $12.',
            'That is $800. At $15 each unit gives $3, so divide 800 by 3 and round up.',
          ],
          solution: 'Now: 100 × (20 − 12) = $800. On sale: $15 − $12 = $3 a unit. Needed: 800 ÷ 3 ≈ 267 units, more than two and a half times as many.',
          after: '267 units. A quarter off needed almost triple the sales. Discount with care.',
        },
      },
      { say: 'Prices also send a signal. A very low price can make a buyer doubt the product, so it is often worth testing a higher price before a lower one.' },
      { say: 'This does not mean never discount. A discount can clear stock, win a first customer, or test demand. Just know the sales number it must reach.' },
      { say: 'Returns and refunds are variable costs too. If one sale in twenty is refunded, take five percent of revenue off before you call anything profit.' },
      {
        check: {
          ask: 'A sale takes 25% off a $20 item that costs $12. Why must volume rise by more than 25%?',
          replies: [
            'The cost stays $12, so the margin falls much faster than the price',
            'Customers dislike discounts',
            'Fees go up with discounts',
            'It does not; 25% more is enough',
          ],
          right: 0,
          why: 'The price falls by $5 but the cost does not move, so contribution drops from $8 to $3. Few discounts earn that back.',
        },
      },
      { say: 'Round prices matter less than you think. Pick one that is easy to say, like $24 or $25, and keep your eye on the margin behind it.' },
      { pause: 'Any questions about fees, margin or discounts? Next you will write a short note a manager could use.' },
      {
        code: {
          title: 'Explain a discount to a manager',
          kind: 'write',
          prompt: 'Your manager wants 20% off a $30 item that costs $18 to make and ship. In 40 to 120 words, say what the contribution is before and after, and what you advise. Give dollar figures.',
          starter: '',
          tests: [
            { name: 'Gives the contribution before ($12)', uses: '\\$12\\b' },
            { name: 'Gives the contribution after ($6)', uses: '\\$6\\b' },
            { name: 'Mentions the price falling to $24', uses: '\\$24\\b' },
            { name: 'Gives advice', uses: 'advise|recommend|suggest|should|instead', flags: 'i' },
            { name: 'Between 40 and 120 words', words: [40, 120] },
          ],
          hints: [
            'Before: 30 − 18 = $12. After a 20% cut the price is $24.',
            'After: 24 − 18 = $6. The contribution is halved, so sales must double just to break even on the sale.',
          ],
          solution: 'Today each unit earns $12: $30 minus $18. At 20% off the price is $24 and each unit earns only $6, half as much. Sales would have to double just to earn the same total. I advise against a blanket discount. Try a smaller one for new customers, or a bundle that raises the order size instead.',
          review: 'The professor looks for both contributions, the halving, and advice that rests on the numbers.',
          after: 'That is a short note a manager can act on: the numbers first, then your advice.',
        },
      },
      {
        note: {
          prompt: 'Think of something you would sell. List every cost that comes with each sale, including fees and returns. What is left?',
          example: 'Candle set: $14 materials, $1.50 fee, $1 returns. Left from $40: $23.50.',
        },
      },
    ],
    recap: [
      'Card fees are variable costs with two parts: a percent of the price and a fixed amount.',
      'Margin divides profit by price; markup divides it by cost; name which one you mean.',
      'A discount comes out of margin, so it must win much more than the same percent in volume.',
      'Count returns and refunds as costs before you call anything profit.',
    ],
    words: [
      { term: 'processing fee', means: 'The cut a card processor takes from each sale, often a percent plus a fixed amount.' },
      { term: 'gross margin', means: 'Price minus direct cost, as a share of the price.' },
      { term: 'markup', means: 'Price minus cost, as a share of the cost.' },
      { term: 'refund rate', means: 'The share of sales that are returned for their money back.' },
    ],
    homework: {
      deed: 'Price a real product with every cost counted',
      how: '1. Pick something you could make or resell, such as bracelets or a printed poster. 2. Look up real prices for its materials and for a card fee at a payment service you could use. 3. In a spreadsheet or on paper, list price, each variable cost and the contribution. 4. Work out its margin and its markup. 5. Work out what a 20% discount would do to the contribution. 6. Keep the page.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ent302-7',
    title: 'CAC, churn and payback from raw numbers',
    minutes: 13,
    goals: [
      'Work out churn and cost to win a customer from raw counts',
      'Compute payback in months',
      'Spot the mistakes that make a subscription look better than it is',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 2 the numbers were handed to you. In real life they arrive as raw counts. Today you turn counts into churn, CAC and payback.',
        board: {
          title: 'ENT 302 · Practice: from raw counts',
          lines: [
            'Churn = cancellations ÷ customers at the start',
            'CAC = all selling cost ÷ new customers',
            'Payback = CAC ÷ monthly gross profit',
          ],
        },
      },
      { say: 'Meet a small case. A box service has 180 subscribers on the first of the month. During the month, 9 cancel. How fast are people leaving?' },
      {
        say: 'Churn is the share of customers lost in a period. Count cancellations, divide by the customers you began with, and say which period.',
        board: {
          title: 'Monthly churn',
          lines: [
            'Start of month: 180 customers',
            'Cancelled during the month: 9',
            'Churn = 9 ÷ 180 = 5% a month',
            'Average life ≈ 1 ÷ 0.05 = 20 months',
          ],
        },
      },
      {
        solve: {
          title: 'Churn from counts',
          prompt: 'A class-notes subscription starts the month with 250 subscribers. During the month 15 cancel, and 40 new ones join. What is its monthly churn, as a percent?',
          answer: 6,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Churn divides cancellations by the customers at the start. New joiners do not change it.',
            '15 ÷ 250.',
          ],
          solution: 'Churn = cancellations ÷ customers at the start = 15 ÷ 250 = 0.06 = 6%. The 40 who joined do not count in this measure.',
          after: '6% a month, an average life of about 17 months. Joiners can hide churn; the measure ignores them.',
        },
      },
      { say: 'Notice what churn does not tell you: who left, or why. A rate says how fast. Only a conversation says why, so call two of the people who left.' },
      {
        say: 'Now cost to win a customer. Add up everything spent on getting customers in a period, and divide by how many you won in that same period.',
        board: {
          title: 'CAC from the books',
          lines: [
            'Ads $600 + flyers $150 + your time $250 = $1,000',
            'New customers that month: 25',
            'CAC = 1,000 ÷ 25 = $40',
            'Paid-ads only: 600 ÷ 25 = $24, which flatters you',
          ],
        },
      },
      { say: 'That last line is a common trick. Leaving out your own hours, flyers or tools makes CAC look lower. Count everything you spent to sell.' },
      { say: 'Your own time counts as a cost. Ten hours of flyers at fifteen dollars an hour is $150 of CAC, even though no money left your pocket.' },
      { say: 'Free trials need care too. Someone who joins a free month and leaves never paid. Count the free month as part of what you spent to win people.' },
      {
        say: 'Payback is how long a customer takes to earn back what it cost to win them. It uses gross profit each month, not revenue.',
        board: {
          title: 'Payback',
          lines: [
            'Monthly gross profit = price × margin',
            '$18 × 70% = $12.60 a month',
            'Payback = CAC ÷ monthly gross profit',
            '40 ÷ 12.60 ≈ 3.2 months',
          ],
        },
      },
      {
        solve: {
          title: 'Payback in months',
          prompt: 'A subscription costs $30 a month, and 50% of that is gross profit. It costs $90 on average to win one subscriber. How many months until a customer has paid back the $90?',
          answer: 6,
          tolerance: 0,
          unit: 'months',
          hints: [
            'First find the monthly gross profit: 50% of $30.',
            'It is $15 a month. Divide 90 by 15.',
          ],
          solution: 'Monthly gross profit = 30 × 0.50 = $15. Payback = 90 ÷ 15 = 6 months.',
          after: 'Six months. If the average customer stays 17 months, that is a comfortable gap.',
        },
      },
      { say: 'Cash matters as well. You pay to win the customer today and earn it back slowly, so a business needs enough money in the bank to wait out the payback.' },
      { say: 'Compare payback with average life. Payback of six months with a life of twenty is healthy. Payback of fourteen with a life of fifteen is a gamble.' },
      {
        check: {
          ask: 'CAC is $60 and monthly gross profit per customer is $12. Average life is 4 months. What is wrong?',
          replies: [
            'Nothing; any customer is profitable',
            'Payback is 5 months, longer than the life, so each customer loses money',
            'CAC should include only ads',
            'Churn is too low',
          ],
          right: 1,
          why: '60 ÷ 12 = 5 months to pay back, but the customer leaves after 4. Each one costs more to win than they ever earn.',
        },
      },
      { say: 'One more trap. Early cancels are often higher in the first month or two. An average churn rate can hide that. Look at each month’s cohort if you can.' },
      {
        check: {
          ask: 'Which of these makes a subscription look better than it really is?',
          replies: [
            'Counting revenue instead of gross profit when computing payback',
            'Counting your own hours in CAC',
            'Using churn from customers at the start of the month',
            'Looking at cohorts month by month',
          ],
          right: 0,
          why: 'Revenue ignores the cost of serving the customer. Payback must use gross profit. The other three habits make the numbers more honest.',
        },
      },
      { pause: 'Any questions about churn, CAC or payback? Next you will write a three-sentence verdict on a business.' },
      {
        code: {
          title: 'A three-sentence verdict',
          kind: 'write',
          prompt: 'A subscription has CAC of $50, monthly gross profit of $10 and churn of 10% a month. In 30 to 90 words give the payback, the average life, and your verdict. Use numbers.',
          starter: '',
          tests: [
            { name: 'Gives the payback of 5 months', uses: '\\b5\\b[^.]*month|five months', flags: 'i' },
            { name: 'Gives the average life of 10 months', uses: '\\b10\\b[^.]*month|ten months', flags: 'i' },
            { name: 'Gives a verdict', uses: 'verdict|healthy|thin|risky|worth|fine|problem|poor|good', flags: 'i' },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Payback is 50 ÷ 10 months. Average life is 1 ÷ 0.10 months.',
            'Compare them: five months to pay back against ten months of life leaves five months of profit.',
          ],
          solution: 'Payback is $50 ÷ $10 = 5 months. With churn of 10% a month the average life is 1 ÷ 0.10 = 10 months. So a customer pays back the cost in half their life and gives about $50 of profit after that. The verdict: healthy but thin, so I would work on lowering CAC and keeping customers longer.',
          review: 'The professor looks for the two numbers, the comparison between them, and a verdict that follows from it.',
          after: 'Two numbers and a verdict. This is how a team reads a subscription.',
        },
      },
      {
        note: {
          prompt: 'For your own idea, what would you count in your cost to win a customer? List everything, including your time.',
          example: 'Flyers $30, my 3 hours at $15 an hour, a $20 poster. About $95 for five customers.',
        },
      },
    ],
    recap: [
      'Churn is cancellations divided by customers at the start of the period.',
      'CAC counts everything spent on selling, including your own time, divided by new customers.',
      'Payback is CAC divided by monthly gross profit; compare it with average life.',
      'Revenue instead of gross profit, and leaving out costs, make a business look better than it is.',
    ],
    words: [
      { term: 'churn', means: 'The share of customers who cancel or leave in a period.' },
      { term: 'CAC', means: 'Customer acquisition cost: all the selling spend divided by customers won.' },
      { term: 'payback period', means: 'The months a customer takes to earn back what it cost to win them.' },
      { term: 'cohort', means: 'A group of customers who joined in the same period, tracked together.' },
    ],
    homework: {
      deed: 'Work out CAC for something you really tried to sell',
      how: '1. Think of any time you tried to get people to do something: sell items, sign up for a club, join a team. 2. Write down everything you spent: money, flyers, and your hours at a rate like $15 an hour. 3. Write how many people you won. 4. Divide to get your cost per person. 5. Write a sentence saying whether it was worth it, and one cheaper way you could have done it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ent302-8',
    title: 'Designing a test and reading its result',
    minutes: 14,
    goals: [
      'Set a bar before a test and decide in advance what each result means',
      'Compute conversion rates from counts and find the leak',
      'Say honestly what a small test does and does not prove',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 3 you wrote a hypothesis. Today you run tests more carefully, and read the results without fooling yourself.',
        board: {
          title: 'ENT 302 · Practice: tests and results',
          lines: [
            'Set the bar and the plan before the test',
            'Count the right denominator',
            'Small samples are noisy: read them honestly',
          ],
        },
      },
      { say: 'The first rule is to decide before you look. Write the bar and what you will do if you miss it, clear it, or land in between.' },
      { say: 'A good test has one question, one group of people, one change and one number. If you cannot say all four in one breath, make the test smaller.' },
      {
        say: 'Here is a decision table. It is a few lines on paper, written before the test, and it keeps you honest afterward.',
        board: {
          title: 'The decision table',
          lines: [
            'Test: 100 stall visitors see the new sign',
            'Bar: at least 10 buy',
            'Clear it by far: keep going and raise the price',
            'Miss it by far: change the offer. In between: run again',
          ],
        },
      },
      { say: 'Without a plan written first, people explain any result as success. “Eight is nearly ten, so it worked.” A table written first removes that comfort.' },
      {
        say: 'Next, the denominator. Conversion is the people who did the thing, divided by the people who could have. The wrong denominator changes the story.',
        board: {
          title: 'The funnel at one stall',
          lines: [
            'Walked past: 100',
            'Stopped at the stall: 40 (a 40% stop rate)',
            'Bought: 8',
            'Of stoppers: 8 ÷ 40 = 20%. Of all: 8 ÷ 100 = 8%',
          ],
        },
      },
      { say: 'Now look for the leak. Sixty of a hundred never stopped, and thirty-two of forty who stopped never bought. Each is a different problem to fix.' },
      { say: 'Both numbers are right. Eight percent describes the business. Twenty percent tells you how well the stall sells to people who stop.' },
      {
        lab: {
          title: 'Reading Sunniva’s stall test',
          at: 1,
          intro: 'Come over to the market stalls. Sunniva tried a new sign for one morning, and she kept a tally on a card. Let’s read it together.',
          steps: [
            {
              do: 'Read the tally card',
              see: 'The card reads: passed the stall 100, stopped 40, bought 8. Her bar, written the night before, was 10 buyers out of 100 passers-by.',
            },
            {
              do: 'Work out the conversion',
              ask: 'What share of everyone who passed bought a scarf?',
              replies: ['20%', '8%', '40%'],
              right: 1,
              why: '8 buyers out of 100 who passed is 8%. The 20% figure uses the people who stopped as the base, a different question.',
            },
            {
              do: 'Compare it with the bar',
              ask: 'The bar was 10 and she got 8. What is the honest reading?',
              replies: [
                'She cleared it, because 8 is close to 10',
                'It is not clear: with 100 people, 8 against 10 can be luck, so she should run it again',
                'The new sign failed for certain',
              ],
              right: 1,
              why: 'A gap of two buyers in 100 is well within what chance produces. It is neither proof of success nor failure, so repeat the test.',
            },
            {
              do: 'Plan the next test',
              ask: 'She wonders if price is why stoppers walk away. Which next test is cleanest?',
              replies: [
                'Change the price only, for the next 100 passers-by',
                'Change the price, the sign and the display at once',
                'Ask friends what they think',
              ],
              right: 0,
              why: 'Change one thing at a time. If you change three, you cannot tell which one moved the number.',
            },
          ],
          record: 'In your own words: why is “change one thing at a time” worth the extra days it takes?',
          after: 'Sunniva’s card is a good one: bar written first, counts honest, one change next. Copy it.',
        },
      },
      { say: 'Notice her card. It took a minute to keep, and it saves her from arguing with herself later about what the morning really showed.' },
      { say: 'Run a test across a normal stretch of time. A rainy Tuesday and a sunny Saturday sell differently, so one odd day should never decide anything.' },
      {
        say: 'Words are not money. If thirty people say “great idea” and two put down a deposit or book a time, the two are your evidence.',
        board: {
          title: 'Strong and weak evidence',
          lines: [
            'Weak: “sounds great,” likes, shares, a polite maybe',
            'Stronger: they give an email or a phone number',
            'Strong: they book a time, pre-order or pay',
            'Count what people did, not what they said',
          ],
        },
      },
      {
        check: {
          ask: 'Forty people saw a flyer. Six booked a trial class. What is the conversion rate?',
          replies: ['6%', '15%', '40%', '12%'],
          right: 1,
          why: '6 ÷ 40 = 0.15, which is 15%. The base is the people who saw the offer, not the ones who booked.',
        },
      },
      {
        check: {
          ask: 'A founder says: “Thirty friends loved it, so demand is proven.” What is the problem?',
          replies: [
            'Thirty is too many',
            'Friends are polite and words are free; ask people in your segment for a booking',
            'Friends are never customers',
            'Nothing is wrong',
          ],
          right: 1,
          why: 'Friends want to be kind, and “I love it” costs nothing. A booking or pre-order from a stranger in your segment is real evidence.',
        },
      },
      { say: 'Write down what happened even when you dislike it. A test log with honest misses is worth far more than a story made only of wins.' },
      { pause: 'Any questions about setting a bar or reading a small test? Next you will work out a conversion yourself.' },
      {
        solve: {
          title: 'Conversion from counts',
          prompt: 'A club offered 48 students a free taster, and 6 of them signed up for the paid course. What was the conversion rate, as a percent?',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the people who signed up by the people who were offered.',
            '6 ÷ 48 = 0.125.',
          ],
          solution: 'Conversion = 6 ÷ 48 = 0.125 = 12.5%.',
          after: '12.5%. Now compare it with the bar you set before the test, not after.',
        },
      },
      {
        code: {
          title: 'Write a decision table',
          kind: 'write',
          prompt: 'You will offer a trial class to 40 students. In 30 to 100 words, write your bar as a number out of 40, and what you will do if you clear it, miss it badly, or land close.',
          starter: '',
          tests: [
            { name: 'Gives a bar as a number out of 40', uses: '\\b\\d+\\b[^.]*(of|out of)\\s*40|40[^.]*\\b\\d+\\b', flags: 'i' },
            { name: 'Says what happens if the bar is cleared', uses: 'clear|beat|reach|hit|above|more than', flags: 'i' },
            { name: 'Says what happens if it is missed', uses: 'miss|below|fewer|less than|under', flags: 'i' },
            { name: 'Says what to do if it is close', uses: 'close|near|between|again|repeat|rerun', flags: 'i' },
            { name: 'Between 30 and 100 words', words: [30, 100] },
          ],
          hints: [
            'Pick a bar you could defend, such as 8 of 40, which is 20%.',
            'Write three lines: if 8 or more, what next; if 3 or fewer, what next; if 4 to 7, run the test again.',
          ],
          solution: 'My bar is 8 of 40 students booking a trial class. If 12 or more book, I clear it by a wide margin and I will raise the price next. If 3 or fewer book, I miss it badly and I will change the offer, not just run it again. If 4 to 7 book, the result is close, so I will run another 40 before I decide anything.',
          review: 'The professor looks for a bar written as a number, and a separate plan for clearing it, missing it and landing near it.',
          after: 'Written before the test. That is the difference between learning and hoping.',
        },
      },
      {
        note: {
          prompt: 'Which test could you run this week on your own idea? Write the bar, the number of people, and what you would do after.',
          example: 'Flyers to 40 dorm doors. Bar: 6 text a booking. If under 3, change the offer.',
        },
      },
    ],
    recap: [
      'Write the bar and what each result will make you do before the test begins.',
      'Conversion divides people who acted by people who saw the offer; name the denominator.',
      'A small sample is noisy: a close miss or hit calls for another round, not a verdict.',
      'Bookings and payments are evidence; compliments are not. Change one thing at a time.',
    ],
    words: [
      { term: 'conversion rate', means: 'The share of people who saw an offer and did what you asked.' },
      { term: 'funnel', means: 'The steps people pass through, such as stop, try and buy, with fewer at each.' },
      { term: 'denominator', means: 'The bottom number of a fraction: the group you divide by.' },
      { term: 'decision table', means: 'A plan written before a test saying what you will do for each possible result.' },
    ],
    homework: {
      deed: 'Run a mini test on 10 people and log it',
      how: '1. Choose something small you could offer or ask, such as a study group, a swap or a tutoring slot. 2. Write the bar and your plan for each result before you start. 3. Ask 10 people in your segment, one at a time, and tally on paper how many say yes to a clear, specific commitment. 4. Work out the conversion. 5. Write two lines on what the result does and does not prove.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ent302-9',
    title: 'A canvas and a one-page brief for a client',
    minutes: 13,
    goals: [
      'Turn a vague request into a one-page brief a client can act on',
      'Mark what is a fact and what is an assumption',
      'Write the short email that sends it, with care for the client’s privacy',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Each lesson is now a case from real work. Today a small-business owner asks you for help, and you hand back one useful page.',
        board: {
          title: 'ENT 302 · On the job: the client brief',
          lines: [
            'A client gives a vague request',
            'You return one page: canvas, risks, one test',
            'Label facts and assumptions; protect their data',
          ],
        },
      },
      {
        say: 'Here is the request. Marisol runs a neighborhood bakery. She emails you: “I want a monthly cookie club. Can you look at it and tell me if it works?”',
        board: {
          title: 'The request',
          lines: [
            'Client: Marisol, a bakery with a loyal weekday crowd',
            'Idea: a cookie club, a box of 12 cookies every month',
            'She thinks: $24 a box, delivered by her on Saturdays',
            'Her question: “Does it work?”',
          ],
        },
      },
      { say: 'Notice “does it work?” cannot be answered from a chair. Your job is to turn it into smaller questions and show which one to test first.' },
      { say: 'Start by listening. Spend fifteen minutes asking: who would join, how many does she hope for, what does a box cost her, and what has she tried so far?' },
      { say: 'Take notes in her words. Later, when you write the brief, her words become the value proposition, and her numbers become the costs.' },
      { say: 'The tool is simple. Draw the nine-box canvas on one page, in a slide, a document or on paper. Clients read one page; they rarely read ten.' },
      {
        say: 'Now label every line. A fact is something she counted or you checked. An assumption is a hope. They look alike on the page, so mark them.',
        board: {
          title: 'Marisol’s canvas, labeled',
          lines: [
            'Segment: regular weekday customers (F: about 60 a week)',
            'Value: a monthly treat without choosing (A)',
            'Revenue: $24 a box (A). Costs: $9 food and box, $4 delivery (F)',
            'Channel: counter card and her Instagram (A)',
            'Key number: 30 members at $24 a month (A)',
          ],
        },
      },
      { say: 'The contribution looks like this: $24 minus $9, $4 and about $1 in card fees leaves close to $10 a box. Thirty boxes is about $300 a month.' },
      { say: 'Now pick the riskiest assumptions, the ones that sink the plan if false. Here: “thirty regulars will pay $24 every month.” Test that one.' },
      {
        check: {
          ask: 'Which line on Marisol’s canvas is a fact rather than an assumption?',
          replies: [
            'Thirty regulars will pay $24 a month',
            'Customers want a monthly treat',
            'A box costs her $9 to make, from her receipts',
            'Instagram will bring in new members',
          ],
          right: 2,
          why: 'She can show the receipts for the food and boxes. The other three are hopes about what customers will do, so they are assumptions to test.',
        },
      },
      {
        say: 'A good brief fits on one page and has four parts. Put the answer first, because busy people stop reading early.',
        board: {
          title: 'The one-page brief',
          lines: [
            'The canvas, with facts and assumptions marked',
            'The three riskiest assumptions, riskiest first',
            'One small test for the first, with a number and a date',
            'A plain answer to her question: “not yet, test first”',
          ],
        },
      },
      { say: 'Honesty matters here. Never promise the club will succeed. Say what the numbers suggest, what you do not know, and how you would find out.' },
      { say: 'Privacy matters too. Her sales figures and customer names are hers. Share them only as she approves, and ask before using the case in a portfolio.' },
      {
        say: 'Then you send it with a short email. The subject line states the point, the body gives three bullets, and the last line asks for one clear next step.',
        board: {
          title: 'The covering email',
          lines: [
            'Subject: Cookie club: promising, test 30 sign-ups first',
            'Bullet 1: the contribution, about $10 a box',
            'Bullet 2: the riskiest guess and the test',
            'Ask: “Can I help you run it on Saturday?”',
          ],
        },
      },
      {
        check: {
          ask: 'You are proud of Marisol’s case and want it in your portfolio. What do you do first?',
          replies: [
            'Post it with her real figures',
            'Ask her permission and remove her name and any figures she would not want public',
            'Change the numbers so they look better',
            'Leave it out forever',
          ],
          right: 1,
          why: 'Client information is theirs. Get permission and anonymize, then you can show the thinking without exposing her business.',
        },
      },
      { pause: 'Any questions about the brief? Next you will write the covering email for Marisol.' },
      {
        code: {
          title: 'Write the covering email',
          kind: 'write',
          prompt: 'Write the covering email to Marisol, 50 to 130 words. Start with a subject line. Give the contribution of about $10 a box, name the riskiest assumption, and ask for one next step.',
          starter: 'Subject: ',
          tests: [
            { name: 'Begins with a subject line', uses: '^subject:', flags: 'i' },
            { name: 'Gives a dollar figure for the contribution', uses: '\\$\\s?(9|10)\\b' },
            { name: 'Names the risky assumption', uses: 'assum|guess|risk|test', flags: 'i' },
            { name: 'Ends with a clear ask', uses: 'can I|could we|would you|let me know|can you|shall we|do you want', flags: 'i' },
            { name: 'Between 50 and 130 words', words: [50, 130] },
          ],
          hints: [
            'Subject line first: say the point, such as “Cookie club: promising, test first.”',
            'Then the number, then the one assumption to test, then a question that asks for a next step.',
          ],
          solution: 'Subject: Cookie club: promising, test 30 sign-ups first\n\nHi Marisol,\n\nThanks for talking it through. Each box leaves about $10 after food, delivery and card fees, so 30 members would bring in around $300 a month. The riskiest assumption is that thirty regulars will pay $24 every month. I suggest a one-week test: put a sign-up sheet at the counter and see how many name and phone number you collect. Can I help you set it up on Saturday?\n\nBest,\nSam',
          review: 'The professor looks for a subject line that states the point, the contribution, one named risk, and a single clear ask, in a polite and honest tone.',
          after: 'A subject that says the point, three facts and one ask. That is an email people answer.',
        },
      },
      {
        note: {
          prompt: 'Think of a real person who runs something small. What is one question you would ask before giving advice?',
          example: 'What has one customer cost you so far, and what did you do to win them?',
        },
      },
    ],
    recap: [
      'A vague request becomes a one-page brief: a canvas, the riskiest assumptions and one test.',
      'Mark what is a fact and what is an assumption; the riskiest assumption is the first test.',
      'Put the answer first, promise nothing you cannot know, and keep a client’s figures private.',
      'A good covering email has a subject that states the point, short bullets and one clear ask.',
    ],
    words: [
      { term: 'brief', means: 'A short document that gives someone what they need to decide or act.' },
      { term: 'assumption', means: 'A belief the plan rests on that has not yet been checked.' },
      { term: 'riskiest assumption', means: 'The guess that would sink the plan if it turned out to be false.' },
      { term: 'confidentiality', means: 'Keeping a client’s private information from people who should not see it.' },
    ],
    homework: {
      deed: 'Write a one-page brief for a small business you know',
      how: '1. Pick a real small business, club or stall near you, and imagine the owner asked for your help with a new idea. Only use what is public or what you have been told you may use. 2. Draw the nine-box canvas on one page. 3. Mark each line F for fact or A for assumption. 4. Circle the three riskiest assumptions and write one test for the first, with a number and a date. 5. Draft the covering email. Do not send it unless you know the owner and they asked.',
      link: 'https://www.sba.gov/business-guide/plan-your-business',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ent302-10',
    title: 'The unit-economics spreadsheet for a manager',
    minutes: 14,
    goals: [
      'Build a small spreadsheet with inputs, formulas and a break-even',
      'Compare scenarios for a manager’s question',
      'Write the result in a short, honest email',
    ],
    steps: [
      {
        say: 'Welcome back. A manager asks you a numbers question. People are paid to answer these with a spreadsheet, so today you build the small one they expect.',
        board: {
          title: 'ENT 302 · On the job: the sheet',
          lines: [
            'The tool: Excel or Google Sheets',
            'Inputs in one block, formulas below',
            'Scenarios, then a short email',
          ],
        },
      },
      {
        say: 'The case: you work for a meal-box company. Your manager asks: “If we drop the price from $30 to $27 for a launch month, how many boxes break even?”',
        board: {
          title: 'The manager’s question',
          lines: [
            'Today: price $30',
            'Launch idea: price $27',
            'Costs per box: food $12, packaging $2, delivery $4',
            'Card fee 3% + $0.30. Fixed costs $2,400 a month',
          ],
        },
      },
      { say: 'Open a new sheet. Put every number you assume in one block at the top, with a label beside each. These are your inputs, and only these are typed.' },
      {
        say: 'Below the inputs, build formulas that point at them. Never retype a number inside a formula, or the sheet goes stale when the input changes.',
        board: {
          title: 'The sheet, cell by cell',
          lines: [
            'B2 price 30   B3 food 12   B4 packaging 2   B5 delivery 4',
            'B6 card fee   =B2*0.03+0.30',
            'B7 contribution   =B2-B3-B4-B5-B6',
            'B8 fixed costs 2400   B9 break-even   =B8/B7',
          ],
        },
      },
      { say: 'In Excel and Google Sheets alike, a formula starts with an equals sign and names cells. Change B2 and every cell that depends on it changes.' },
      {
        lab: {
          title: 'Auditing the sheet',
          at: 0,
          intro: 'Come to the demonstration table. A teammate built a copy of this sheet and asked you to check it before it goes to the manager. Let’s audit it.',
          steps: [
            {
              do: 'Open the sheet',
              see: 'You see B2 = 30, B3 = 12, B4 = 2, B5 = 4, B6 =B2*0.03+0.30, B7 =B2-B3-B4-B5, B8 = 2400 and B9 =B8/B7. The numbers look tidy.',
            },
            {
              do: 'Check the contribution formula',
              ask: 'B7 reads =B2-B3-B4-B5. What is missing?',
              replies: ['Packaging', 'The card fee in B6', 'The fixed costs'],
              right: 1,
              why: 'The fee in B6 is a cost on every box, but B7 skips it. The contribution reads $12 when it should read $10.80.',
            },
            {
              do: 'Look at the break-even cell',
              ask: 'Suppose B9 held =2400/10.8, typed-in numbers, in place of =B8/B7. What goes wrong when the price changes?',
              replies: [
                'The break-even will not update, because the numbers are typed in',
                'Nothing, it still works',
                'The sheet refuses to calculate',
              ],
              right: 0,
              why: 'A formula with typed-in numbers does not follow the inputs. It should be =B8/B7 so it moves when you change a cell.',
            },
            {
              do: 'Decide which cells are inputs',
              ask: 'Which cells should sit in a clearly marked input block?',
              replies: [
                'Price, each cost and the fixed costs',
                'Contribution and break-even',
                'None; every number should be typed inside formulas',
              ],
              right: 0,
              why: 'Inputs are the assumptions a reader may change. Contribution and break-even are results, so they must be formulas.',
            },
          ],
          record: 'In your own words: why should an input appear in only one place in a sheet?',
          after: 'That audit takes five minutes and catches the mistakes managers hate: missing costs and numbers typed into formulas.',
        },
      },
      { say: 'Test your sheet before you send it. Change an input and watch the results move. Put in numbers you can check by hand and see that the sheet agrees.' },
      { say: 'Now answer the question. At $30 the card fee is $1.20, so the contribution is $10.80. Break-even is 2,400 divided by 10.80, about 223 boxes.' },
      {
        solve: {
          title: 'Break-even at the launch price',
          prompt: 'At a price of $27, food, packaging and delivery cost $18 a box in all, and the card fee is 3% of the price plus $0.30. Fixed costs are $2,400 a month. How many boxes must be sold to break even? Round up to a whole box.',
          answer: 305,
          tolerance: 0,
          unit: 'boxes',
          hints: [
            'The fee is 3% of 27 plus 30 cents. Contribution is 27 minus 18 minus the fee.',
            'The fee is $1.11, so the contribution is $7.89. Divide 2,400 by 7.89 and round up.',
          ],
          solution: 'Fee = 0.03 × 27 + 0.30 = $1.11. Contribution = 27 − 18 − 1.11 = $7.89. Break-even = 2,400 ÷ 7.89 ≈ 304.2, so 305 boxes.',
          after: '305 boxes at $27, against 223 at $30. The discount asks for about 80 more boxes before a cent of profit.',
        },
      },
      { say: 'Managers rarely want one number. Make a small table of three scenarios: a worst case, a likely case and a best case, changing only the inputs.' },
      {
        say: 'Label every scenario clearly and keep the same layout. If someone changes one input, they should see every result move together.',
        board: {
          title: 'Three scenarios',
          lines: [
            'Likely: price $30, food $12. Break-even 223 boxes',
            'Worst: food rises to $14. Contribution $8.80, 273 boxes',
            'Launch: price $27. Break-even 305 boxes',
            'Same sheet; only the inputs change',
          ],
        },
      },
      {
        check: {
          ask: 'A reader changes the price input from $30 to $33. What should happen in a well-built sheet?',
          replies: [
            'Nothing; they must retype each formula',
            'The fee, contribution and break-even all update by themselves',
            'Only the price cell changes',
            'The sheet shows an error',
          ],
          right: 1,
          why: 'Formulas that refer to the input cells update together. That is the reason to build a sheet and not a calculator.',
        },
      },
      { say: 'Name the file clearly, like meal-box-pricing-v2, and keep the old versions. A manager may ask next week why a number changed.' },
      { say: 'Standards for the work: label units and months, color the input cells, keep one version of the file, and record where each number came from.' },
      { say: 'Be honest about uncertainty. Twelve dollars of food is an estimate from this week’s prices, so say so and show the worst case beside the likely one.' },
      {
        check: {
          ask: 'Your manager wants the launch price. Which email opening is best?',
          replies: [
            'Here is the spreadsheet, please review',
            'At $27 we need about 305 boxes to break even, versus 223 at $30',
            'I think $27 is a great idea',
            'The numbers are complicated',
          ],
          right: 1,
          why: 'Lead with the answer and the comparison. The manager can then read the sheet for detail.',
        },
      },
      { pause: 'Any questions about building or auditing a sheet? Next you will write the email that carries the answer.' },
      {
        code: {
          title: 'Email the manager',
          kind: 'write',
          prompt: 'Write 50 to 120 words to your manager. Give break-even at $30 (223 boxes) and at $27 (305 boxes), say which costs you assumed, and say what you recommend or what you would test.',
          starter: '',
          tests: [
            { name: 'Gives the $30 break-even of 223', uses: '\\b223\\b' },
            { name: 'Gives the $27 break-even of 305', uses: '\\b305\\b' },
            { name: 'States an assumption', uses: 'assum|estimate|based on|food|cost', flags: 'i' },
            { name: 'Gives a recommendation or a next test', uses: 'recommend|suggest|propose|test|instead|would', flags: 'i' },
            { name: 'Between 50 and 120 words', words: [50, 120] },
          ],
          hints: [
            'Open with the answer: both break-even numbers in the first sentence.',
            'Then one sentence on the assumptions (costs per box) and one on what you advise.',
          ],
          solution: 'At $30 we break even at about 223 boxes a month. At the $27 launch price we need about 305, roughly 80 more, before we earn a cent. This assumes $18 of food, packaging and delivery a box, the 3% plus $0.30 card fee and $2,400 in fixed costs. I would not discount the whole month. I suggest offering $27 to the first 100 customers only, then looking at how many return at full price.',
          review: 'The professor looks for both numbers up front, the stated assumptions, and a recommendation that follows from the numbers.',
          after: 'Answer first, assumptions second, advice third. Managers read that email to the end.',
        },
      },
      {
        note: {
          prompt: 'What is one number in your own idea that you only estimate? Write how you would find out the real figure this week.',
          example: 'Delivery cost per box. I will time three deliveries and add the gas.',
        },
      },
    ],
    recap: [
      'Put every assumed number in one input block and build formulas that point at it.',
      'Audit a sheet for missing costs and for numbers typed into formulas.',
      'Compare a few scenarios by changing only inputs, and say which costs are estimates.',
      'Lead the email with the answer and the comparison, then the assumptions and your advice.',
    ],
    words: [
      { term: 'input', means: 'A number you assume and may change; it is typed once, in one marked place.' },
      { term: 'formula', means: 'A calculation in a spreadsheet cell that refers to other cells.' },
      { term: 'scenario', means: 'A set of inputs describing one possible future, such as worst or best case.' },
      { term: 'sensitivity', means: 'How much a result moves when one input changes.' },
    ],
    homework: {
      deed: 'Build a break-even sheet for a product you could sell',
      how: '1. Open a free spreadsheet (Google Sheets or Excel). 2. Choose a product you could make or resell. 3. Make an input block: price, each variable cost (check real prices at a store or online), card fee and fixed costs. 4. Add formulas for contribution and break-even. 5. Add a worst case and a best case by changing only the inputs. 6. Write a three-line note on what you would test first.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ent302-11',
    title: 'Running an honest experiment at work',
    minutes: 13,
    goals: [
      'Write an experiment brief a team can run and judge',
      'Compare two versions fairly and read a modest lift with care',
      'Name the honesty and privacy rules that apply to tests with real people',
    ],
    steps: [
      {
        say: 'Welcome back. Teams that learn quickly run small experiments all the time. Today you plan one the way a product team does, and keep it honest.',
        board: {
          title: 'ENT 302 · On the job: experiments',
          lines: [
            'The experiment brief: one page',
            'Two versions, one change, a fixed sample',
            'Honesty and privacy are part of the method',
          ],
        },
      },
      {
        say: 'The case: the meal-box company has a one-page site. Does the headline “Dinner in 30 minutes” bring more sign-ups than “Fresh food at your door”?',
        board: {
          title: 'The question',
          lines: [
            'Page A headline: Dinner in 30 minutes',
            'Page B headline: Fresh food at your door',
            'Everything else on the pages is identical',
            'Goal: more people leave an email address',
          ],
        },
      },
      { say: 'The tools are ordinary: a free page builder, a sign-up form, an email list and a spreadsheet. Bigger teams add analytics; the logic is the same.' },
      {
        say: 'Before anything runs, write the experiment brief. It stops arguments later, because everyone agreed to the rules before anyone saw the result.',
        board: {
          title: 'The experiment brief',
          lines: [
            'Hypothesis: B will get a higher sign-up rate than A',
            'Metric: sign-ups divided by visitors',
            'Sample: 200 visitors to each page, a full week',
            'Decision: what we do if B wins, loses or ties',
          ],
        },
      },
      { say: 'Send visitors to A or B at random. Alternate them, or give each half its own link. Never let people pick, or the two groups will differ.' },
      { say: 'Change one thing. If the headline and the photo and the price all differ, you will know a page won, but never why.' },
      { say: 'Do not stop early. If B is ahead after three days, it is tempting to call it. Early gaps often vanish. Run the sample you promised.' },
      {
        solve: {
          title: 'Which page converts better?',
          prompt: 'Page A had 200 visitors and 12 sign-ups. Page B had 200 visitors and 18 sign-ups. What was page B’s conversion rate, as a percent?',
          answer: 9,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Divide the sign-ups by the visitors.',
            '18 ÷ 200.',
          ],
          solution: 'B’s conversion = 18 ÷ 200 = 0.09 = 9%. Page A was 12 ÷ 200 = 6%.',
          after: '9% against 6%. That is a lift of three percentage points. The next question is whether it is real.',
        },
      },
      { say: 'Three points sounds like a lot, but it is six extra people out of two hundred. With groups this small, luck alone can move the count by that much.' },
      {
        say: 'So read it in three parts: the size of the gap, the number of people behind it, and whether it repeats. Promising is not the same as proven.',
        board: {
          title: 'Reading a modest lift',
          lines: [
            'Gap: 9% against 6% is 3 points',
            'People behind it: 6 extra sign-ups out of 200 each',
            'Verdict: promising, not settled',
            'Next: run another week, or a larger sample',
          ],
        },
      },
      {
        check: {
          ask: 'After 3 days, page B leads 11 to 7 sign-ups. The brief promised a full week. What should the team do?',
          replies: [
            'Declare B the winner and stop',
            'Keep running to the planned sample and then decide',
            'Switch everything to A',
            'Change the headline again',
          ],
          right: 1,
          why: 'Early leads often shrink. Stopping when you like the number is how people fool themselves. Run the sample you committed to.',
        },
      },
      {
        say: 'Now the rules for real people. Be honest on the page: no invented testimonials, no fake “only 2 left,” and no countdown that resets.',
        board: {
          title: 'Honesty and privacy in tests',
          lines: [
            'No fake reviews, counters or scarcity: that is deception',
            'Collect only what you need, and say why',
            'Email: real sender, honest subject, an easy opt-out',
            'Keep sign-up lists private; never sell or share them',
          ],
        },
      },
      { say: 'In the U.S., false claims and fake reviews count as deceptive advertising, and CAN-SPAM asks for a real sender, a postal address and an opt-out.' },
      { say: 'If a test promises something, such as a pre-order, you must be able to deliver it or refund it. A test is still a promise to a real person.' },
      {
        check: {
          ask: 'To make page B look popular, a teammate suggests adding “Only 3 spots left!” although there are 50. What is wrong?',
          replies: [
            'It is deceptive, and it ruins what the test can teach you',
            'Nothing; scarcity is a normal technique',
            'The number should be bigger',
            'It is fine on a test, but not on the real site',
          ],
          right: 0,
          why: 'A false claim misleads real people, and a result built on it tells you nothing about genuine demand.',
        },
      },
      { pause: 'Any questions about experiments or the rules for them? Next you will write an experiment brief.' },
      {
        code: {
          title: 'Write an experiment brief',
          kind: 'write',
          prompt: 'In 50 to 130 words, write an experiment brief for two versions of a flyer for your own idea. Give a hypothesis, the metric, the sample size and what you will do if the new version wins.',
          starter: 'Hypothesis:\nMetric:\nSample:\nDecision:',
          tests: [
            { name: 'States a hypothesis', uses: 'hypothesis', flags: 'i' },
            { name: 'Names the metric', uses: 'metric', flags: 'i' },
            { name: 'Gives a sample size', uses: '\\b\\d{2,4}\\b', flags: 'i' },
            { name: 'Says what happens if it wins', uses: 'wins|win|better|higher|more', flags: 'i' },
            { name: 'Between 50 and 130 words', words: [50, 130] },
          ],
          hints: [
            'One change only, such as the headline on the flyer, with the rest identical.',
            'Metric: people who text a booking divided by people who got a flyer. Pick a number of flyers for each version.',
          ],
          solution: 'Hypothesis: a flyer headlined “Bike fixed at your door” will get a higher booking rate than one headlined “Cheap bike repair.” Metric: texts to book, divided by flyers handed out. Sample: 60 flyers of each version, given out at random across the same dorms in one week. Decision: if the first headline gets at least 5 more bookings, I will use it on all flyers; if the gap is smaller, I will hand out another 60 of each before I choose.',
          review: 'The professor looks for one clear change, a metric as a ratio, a fixed sample, and a decision rule written before the test.',
          after: 'A hypothesis, a metric, a sample and a decision. With those four, anyone can run it and judge it.',
        },
      },
      {
        note: {
          prompt: 'What is one thing you might be tempted to exaggerate in a test of your own idea? Write how you would describe it honestly.',
          example: 'I might say “limited spots.” Honest: “I can only fix five bikes a week.”',
        },
      },
    ],
    recap: [
      'An experiment brief states the hypothesis, the metric, the sample and the decision before anything runs.',
      'Split people at random, change one thing, and do not stop early.',
      'A modest lift on small groups is promising, not proven; repeat or enlarge the test.',
      'Never use fake reviews or scarcity; collect only what you need and keep it private.',
    ],
    words: [
      { term: 'A/B test', means: 'Showing two versions to similar groups at random and comparing the results.' },
      { term: 'sample size', means: 'The number of people included in a test.' },
      { term: 'lift', means: 'How much better one version did than the other.' },
      { term: 'opt-out', means: 'A clear, easy way for someone to stop receiving your messages.' },
    ],
    homework: {
      deed: 'Write an experiment brief for your own idea',
      how: '1. Take your own idea or the project you will plan in the next unit. 2. Choose one thing to compare, such as two headlines, two prices or two places to ask. 3. Fill in a one-page brief: hypothesis, metric, sample size, how people will be split at random, how long, and what you will do for each result. 4. Add a line on how you will stay honest and keep people’s details private. 5. Keep the page.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ent302-12',
    title: 'The decision memo, the update and the pitch',
    minutes: 14,
    goals: [
      'Write a short update that leads with the number and the decision',
      'Work out runway and what a cost cut does to it',
      'Say in two minutes what you learned and what you will do next',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of this unit. Founders and employees must tell others where a project stands. Today you write the update and say it aloud.',
        board: {
          title: 'ENT 302 · On the job: the update',
          lines: [
            'The decision memo and the monthly update',
            'Runway: how long the money lasts',
            'The two-minute version, said aloud',
          ],
        },
      },
      {
        say: 'The case: you tested the bike-repair idea from lessons 1 and 3. You flyered 40 students, 11 booked, and your bar was 8. Now tell your two advisers.',
        board: {
          title: 'The results',
          lines: [
            'Test: 40 students saw the offer',
            'Bar: 8 book a repair. Result: 11 booked (27.5%)',
            'Cash: $18,000. Expenses $4,500 a month',
            'Revenue so far: $1,500 a month',
          ],
        },
      },
      { say: 'Advisers are busy. They want the news in the first line. Good news or bad, say it plainly, and say it early, because late bad news costs trust.' },
      {
        say: 'A monthly update has five short parts. Many founders send exactly this to mentors and backers, and a manager would accept the same for a project.',
        board: {
          title: 'The monthly update',
          lines: [
            'Headline: the one-line result',
            'Numbers against the plan, with the bar and the result',
            'What we learned, including what surprised us',
            'The decision, and the single ask for help',
          ],
        },
      },
      { say: 'Numbers go against the plan, not alone. “11 booked” means little; “11 booked against a bar of 8” tells the whole story in six words.' },
      {
        say: 'Next, the money. Runway is how long the cash lasts at the current burn. Burn is expenses minus revenue, per month.',
        board: {
          title: 'Runway for the bike business',
          lines: [
            'Net burn = expenses − revenue = 4,500 − 1,500 = $3,000',
            'Runway = cash ÷ net burn',
            '18,000 ÷ 3,000 = 6 months',
            'Cut expenses by $500: burn $2,500, runway 7.2 months',
          ],
        },
      },
      {
        solve: {
          title: 'Runway after a cost cut',
          prompt: 'A business has $18,000 in the bank, expenses of $4,000 a month after a cut, and revenue of $1,500 a month. How many months of runway does it have?',
          answer: 7.2,
          tolerance: 0.05,
          unit: 'months',
          hints: [
            'Net burn is expenses minus revenue.',
            'The burn is $2,500. Divide 18,000 by 2,500.',
          ],
          solution: 'Net burn = 4,000 − 1,500 = $2,500 a month. Runway = 18,000 ÷ 2,500 = 7.2 months.',
          after: '7.2 months. Cutting $500 of expenses bought you more than a month.',
        },
      },
      { say: 'Runway is a clock, not a guess at the future. State it, then say what you will do with it: how many more tests you can afford before you must decide.' },
      { say: 'Why write a memo at all? Memory fades. In three months you will want to know why you decided, and what you knew at the time.' },
      { say: 'Readers also like to see options. Name one you rejected and say why. It shows that the choice was really a choice.' },
      {
        say: 'When a result calls for a decision, write a short memo. It says what you chose, why, what else you considered, and what would change your mind.',
        board: {
          title: 'The decision memo',
          lines: [
            'Decision: persevere, pivot or stop, in one line',
            'Evidence: the bar, the result and the money',
            'Alternatives considered, and why not',
            'A stop rule: the result that would change my mind',
          ],
        },
      },
      {
        check: {
          ask: 'Which headline best opens an update on a test that cleared its bar?',
          replies: [
            'We are learning a lot',
            '11 of 40 students booked a repair, above our bar of 8',
            'Good progress this month',
            'The test is finished',
          ],
          right: 1,
          why: 'It states the result and the bar in one line. “Learning a lot” and “good progress” hide the numbers readers want.',
        },
      },
      { say: 'Keep every update in one folder. After six months it becomes a record of what you tried, what it showed and how your thinking changed.' },
      { say: 'Say bad news just as plainly. “Only 3 of 40 booked, below our bar of 8. We will change the offer.” Hiding it only delays the real conversation.' },
      {
        lab: {
          title: 'The two-minute update on stage',
          at: 2,
          intro: 'Come up to the pitch stage. The mentor, Alderic, has asked for a two-minute update on your test. Let’s get it right.',
          steps: [
            {
              do: 'Choose the opening line',
              ask: 'Which opening line should you say first?',
              replies: [
                'We have great momentum and are learning a ton',
                '11 of 40 booked, above our bar of 8, so we are going ahead',
                'First let me tell you about our logo',
              ],
              right: 1,
              why: 'The first sentence should carry the result, the bar and the decision. Everything after it is detail.',
            },
            {
              do: 'Add the money',
              ask: 'Which fact must follow, so the mentor knows how much time is left?',
              replies: [
                'Our runway: $18,000 at a burn of $3,000, about 6 months',
                'The color of our flyers',
                'How tired the team is',
              ],
              right: 0,
              why: 'Runway tells a listener how many more tests you can afford. It belongs in every update.',
            },
            {
              do: 'Answer the hard question',
              ask: 'Alderic asks, “What would make you stop?” What is the best answer?',
              replies: [
                'I never plan to stop',
                'If fewer than 5 of the next 40 book, I stop spending on flyers',
                'It depends on how I feel',
              ],
              right: 1,
              why: 'A stop rule with a number, set in advance, shows judgment. It is also what lets you keep going without fooling yourself.',
            },
            {
              do: 'Close with one ask',
              see: 'You finish: “My one ask: could you introduce me to the dorm housing office?” Alderic nods. A single clear ask is easy to say yes to.',
            },
          ],
          record: 'In your own words: why is it better to give a stop rule than to say you will keep going?',
          after: 'Result first, then money, then a stop rule, then one ask. That is a two-minute update.',
        },
      },
      {
        check: {
          ask: 'Your update has bad news and one good number. In what order should it come?',
          replies: [
            'Hide the bad news at the end',
            'The headline result first, bad news included, then what you learned and will do',
            'Only the good number',
            'Wait a month and then mention it',
          ],
          right: 1,
          why: 'Put the true headline first. Readers who learn bad news late trust the rest of the update less.',
        },
      },
      { pause: 'Any questions about the update or the decision memo? Next you will write the update itself.' },
      {
        code: {
          title: 'Write the update',
          kind: 'write',
          prompt: 'Write the update to your advisers in 60 to 140 words. Open with the result against the bar (11 of 40, bar of 8), give the runway, and end with your decision and one ask.',
          starter: '',
          tests: [
            { name: 'Gives the result of 11 of 40', uses: '\\b11\\b' },
            { name: 'Gives the bar of 8', uses: '\\b8\\b' },
            { name: 'Mentions runway or months of cash', uses: 'runway|months', flags: 'i' },
            { name: 'States a decision', uses: 'decid|going ahead|continue|persevere|pivot|stop|next', flags: 'i' },
            { name: 'Makes an ask', uses: 'ask|could you|can you|would you|introduc|help', flags: 'i' },
            { name: 'Between 60 and 140 words', words: [60, 140] },
          ],
          hints: [
            'First sentence: the result and the bar, in numbers.',
            'Then runway (about 6 months), the decision, and one clear ask at the end.',
          ],
          solution: 'This month 11 of 40 students booked a repair, above our bar of 8. We have $18,000 in the bank and net burn of $3,000, so about 6 months of runway. We learned that a fixed price and pickup at the door matters most. We decided to continue and test a $45 price on the next 40 students, with a stop rule: if fewer than 5 book, we change the offer. My one ask: could you introduce me to the dorm housing office?',
          review: 'The professor looks for the result against the bar up front, the runway, a decision with a stop rule, and a single ask.',
          after: 'That is the update an adviser reads, understands and can act on. Keep it as a template.',
        },
      },
      {
        note: {
          prompt: 'Who would you send an update on your own idea to every month? Write their name and the one thing you would ask of them.',
          example: 'Ms. Okoye, my business teacher. Ask: to read my numbers and tell me what I missed.',
        },
      },
    ],
    recap: [
      'An update leads with the result against the bar, then runway, what you learned, the decision and one ask.',
      'Runway is cash divided by net burn; a cost cut stretches it.',
      'A decision memo gives the decision, the evidence, the alternatives and a stop rule.',
      'Say bad news early and plainly; give a stop rule with a number before you need it.',
    ],
    words: [
      { term: 'net burn', means: 'Monthly expenses minus monthly revenue: how fast cash falls.' },
      { term: 'runway', means: 'How many months the cash lasts at the current net burn.' },
      { term: 'decision memo', means: 'A short note giving a decision, its evidence and what would change it.' },
      { term: 'stop rule', means: 'A result, set in advance, that would make you quit or change course.' },
    ],
    homework: {
      deed: 'Write a monthly update for a real project of yours',
      how: '1. Pick something you are working on: a small test, a club, a side project or a study plan. 2. Write a 100-word update in five parts: headline result against a goal, numbers, what you learned, your decision, one ask. 3. Include your runway in months or weeks of time, money or energy. 4. Add a stop rule with a number. 5. Read it aloud once in under two minutes. 6. Send it to one person who will answer, or keep it as a template.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ent302-13',
    title: 'Your project: plan a small lean test',
    minutes: 13,
    goals: [
      'Choose an idea small and safe enough to test in a week or two',
      'Write the plan page: canvas, riskiest guess, hypothesis, numbers',
      'List the real people you will ask',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will carry one real idea through a small test on real people, and keep the result as something to show.',
        board: {
          title: 'ENT 302 · Your project: plan it',
          lines: [
            '13 Plan it · 14 Do it · 15 Check it · 16 Show it',
            'One idea, one riskiest guess, one honest test',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'The finished project is a one-page test report: your idea, what you tested, what happened, and what you decided. It will be yours to keep.' },
      {
        say: 'First, choose the idea. It must be something you can really test in one or two weeks, with almost no money, on people who can say yes or no.',
        board: {
          title: 'A good project idea',
          lines: [
            'A service or craft you could deliver in a week',
            'A segment you can reach: 15 to 25 people',
            'Nothing licensed, risky or regulated',
            'Not food, childcare, medical advice or anything dangerous',
          ],
        },
      },
      { say: 'Good examples: poster design for campus clubs, resume proofreading for first-years, a study guide for one course. Check school and housing rules.' },
      {
        check: {
          ask: 'Which idea is the best choice for a one-week lean test?',
          replies: [
            'Selling homemade sandwiches to strangers',
            'Offering resume proofreading to 20 first-year students in your dorm',
            'Babysitting for neighbors’ kids',
            'Starting a national app',
          ],
          right: 1,
          why: 'It is small, safe, unregulated and has a reachable segment. Food sales and childcare have rules to learn first, and a national app is far too big.',
        },
      },
      { say: 'Next, write the plan page. Each part is a skill you have: the canvas, the riskiest guess, the hypothesis, the numbers and the list of people.' },
      {
        say: 'The hypothesis follows the form from lesson 3, with a bar and a date. Write the bar now, before anyone has said a word.',
        board: {
          title: 'The plan page',
          lines: [
            'Canvas: nine lines, facts and assumptions marked',
            'Riskiest guess, as a hypothesis with a bar and a date',
            'Numbers: price, costs, contribution, break-even',
            'Who: 15 to 25 named people or places to ask',
          ],
        },
      },
      {
        say: 'Here is one filled in: “At least 6 of 25 first-year students will book a proofreading slot within 10 days.” See the number, the group and the date.',
        board: {
          title: 'A hypothesis with a bar',
          lines: [
            'Who: 25 first-year students in my dorm',
            'Do what: book a 30-minute slot',
            'Bar: 6 of 25 (24%) within 10 days',
            'Price I will ask for: $10 for a resume',
          ],
        },
      },
      {
        solve: {
          title: 'How many yeses is the bar?',
          prompt: 'Your bar is that 20% of the 25 people you ask will book. How many people is that?',
          answer: 5,
          tolerance: 0,
          unit: 'people',
          hints: [
            'Take 20% of 25.',
            '0.20 × 25.',
          ],
          solution: '20% of 25 = 0.20 × 25 = 5 people. Write the bar as a count so you can check it at a glance.',
          after: 'Five of 25. A bar written as a count is easy to check when the answers come in.',
        },
      },
      { say: 'Then the numbers. Use real prices, not guesses: what you charge, what each unit costs you, and what the test itself costs, including your own hours.' },
      { say: 'A name list matters more than people think. Choose whom you will ask before you begin, so you do not just ask whoever is easiest or kindest.' },
      { say: 'Write your time limit down as well. A test with no end date drifts, and a test that drifts never gets read. Pick the day you will stop asking.' },
      {
        say: 'Friends and family will say yes to be nice. Count them separately. The strongest evidence comes from people in your segment who owe you nothing.',
        board: {
          title: 'Choosing who to ask',
          lines: [
            'People in your segment who do not owe you a favor',
            'Ask them one at a time, face to face or by message',
            'Friends and family: mark them in a separate column',
            'Never pressure anyone. A no is useful data',
          ],
        },
      },
      { say: 'Stay safe and honest. Ask in public places or by message, tell people truthfully what you are testing, and if you are under 18 involve an adult.' },
      {
        check: {
          ask: 'Why mark friends and family in a separate column when you log your test?',
          replies: [
            'They are not allowed to join',
            'Their yes may be politeness, so counting them apart keeps the evidence honest',
            'It saves paper',
            'They always say no',
          ],
          right: 1,
          why: 'People who like you may say yes to be kind. Separate columns show what strangers in your segment actually did.',
        },
      },
      { pause: 'Any questions about choosing the idea or writing the plan? Next you will draft the plan in your own words.' },
      {
        code: {
          title: 'Draft your plan',
          kind: 'write',
          prompt: 'In 70 to 160 words, write the core of your plan: your idea, who you will ask, your hypothesis with a bar as a number, the price in dollars, and the date you will finish.',
          starter: 'Idea:\nWho I will ask:\nHypothesis and bar:\nPrice:\nFinish date:',
          tests: [
            { name: 'Names the idea', uses: 'idea', flags: 'i' },
            { name: 'Gives a bar as a number', uses: '\\b\\d+\\s*(of|out of)\\s*(the\\s*)?\\d+\\b|\\b\\d+%', flags: 'i' },
            { name: 'Gives a price in dollars', uses: '\\$\\s?\\d' },
            { name: 'Gives a finish date or time limit', uses: 'by |within|days|week|date', flags: 'i' },
            { name: 'Between 70 and 160 words', words: [70, 160] },
          ],
          hints: [
            'Name the idea in one line, then the group of people you will ask.',
            'Write the bar as “6 of 25.” Then add the price and the day you will stop.',
          ],
          solution: 'Idea: resume proofreading for first-year students in my dorm. Who I will ask: 25 first-years on floors two and three, one at a time, in the lounge or by message. Hypothesis and bar: at least 6 of the 25 will book a 30-minute slot within 10 days. Price: $10 a resume, which costs me about $1 in printing and 30 minutes of my time. Finish date: I will stop asking on the tenth day, count the bookings and write my decision the same night.',
          review: 'The professor looks for a specific idea and group, a bar written as a count, a real price, and a finish date.',
          after: 'That is your plan in one paragraph. Everything else this unit is doing it well.',
        },
      },
      {
        note: {
          prompt: 'Of your possible project ideas, which one would you honestly enjoy testing for two weeks? Write why.',
          example: 'Resume proofreading. I write well, and my dorm has two hundred first-years.',
        },
      },
    ],
    recap: [
      'Choose a small, safe idea you can test in a week or two on people who can say yes or no.',
      'The plan page holds the canvas, the riskiest guess with a bar and a date, the numbers and a list of people.',
      'Write the bar as a count before the test, and use real prices.',
      'Ask people in your segment who owe you nothing; mark friends and family separately.',
    ],
    words: [
      { term: 'plan page', means: 'The one page that holds a test’s idea, hypothesis, numbers and list of people.' },
      { term: 'bar', means: 'The result, set in advance, that counts as success.' },
      { term: 'segment', means: 'The specific group of people the offer is for.' },
      { term: 'commitment', means: 'A real action a person takes, such as booking a time, as against saying they like an idea.' },
    ],
    homework: {
      deed: 'Write the one-page plan for your own lean test',
      how: '1. Choose an idea that is small, safe, unregulated and testable in one or two weeks. 2. On one page, fill in the nine-box canvas and mark facts and assumptions. 3. Write your riskiest assumption as a hypothesis with a bar written as a count and a finish date. 4. List price, per-unit costs and break-even from real prices. 5. List 15 to 25 people or places you will ask, with friends and family marked. 6. Keep the page; you will use it in the next three lessons.',
      link: 'https://www.sba.gov/business-guide/plan-your-business',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ent302-14',
    title: 'Your project: run the test and log it',
    minutes: 13,
    goals: [
      'Write an honest offer that asks for a real commitment',
      'Ask people one at a time and handle yes, maybe and no',
      'Log every contact so the result can be trusted',
    ],
    steps: [
      {
        say: 'Welcome back. You have a plan page. Today you turn it into an offer, put the offer in front of real people, and write down what happens.',
        board: {
          title: 'ENT 302 · Your project: do it',
          lines: [
            'Write a short, honest offer',
            'Ask for a real commitment, not a compliment',
            'Log every contact, the yeses and the nos alike',
          ],
        },
      },
      {
        say: 'The offer is short. Someone should know in ten seconds who it is for, what they get, when, what it costs, and exactly how to say yes.',
        board: {
          title: 'The offer message',
          lines: [
            'Who it is for, in their words',
            'What you will do, and what it costs',
            'When: two named time slots',
            'How to say yes: “Reply YES and the slot”',
          ],
        },
      },
      { say: 'Ask for a commitment that costs the person something small, like a booked time or a typed “yes, Saturday at two.” A compliment costs nothing.' },
      { say: 'You do not need to take any money for this test. A booked slot, or a written “yes, I would pay $10,” is a real commitment you can count.' },
      { say: 'Tell the truth in the offer. Say it is a test, say what you will do, and claim no rush that is not real. People forgive small, not tricks.' },
      {
        check: {
          ask: 'Which closing line asks for the strongest commitment?',
          replies: [
            'Let me know what you think!',
            'Reply YES with Saturday at 2 or Sunday at 4 and I will hold your slot.',
            'Would you be interested someday?',
            'Please like my post.',
          ],
          right: 1,
          why: 'It names the slots and the exact reply, so a yes is an action and not an opinion. The others invite a vague, free answer.',
        },
      },
      { say: 'Rehearse the message aloud once before you send it. If you stumble over it, it is too long or too vague, so cut it down.' },
      {
        say: 'Now log everything as you go. A simple spreadsheet or paper table works. If you do not log it live, you will remember what you hoped happened.',
        board: {
          title: 'The test log',
          lines: [
            'Date · who (or a code) · friend or stranger · channel',
            'Saw the offer? · answer: yes, maybe, no',
            'The reason they gave, in their own words',
            'Keep names private; use initials if you share it',
          ],
        },
      },
      {
        check: {
          ask: 'A person replies, “Maybe, I’ll see.” How should it go in your test log?',
          replies: [
            'As a yes',
            'As a maybe, with their reason; it is not a booking',
            'As an angry no',
            'Leave it out',
          ],
          right: 1,
          why: 'A maybe is not a commitment, so it is not counted as a booking. Log it with the reason, because it shows what stands in the way.',
        },
      },
      { say: 'Ask in the order of your list, not by who seems friendliest. Otherwise your result measures how kind your friends are, not how good your idea is.' },
      {
        say: 'Then ask people one at a time. A personal message or a short chat works far better than a mass blast, and it is kinder to the people you ask.',
        board: {
          title: 'Asking well',
          lines: [
            'Say who you are and that this is a small test',
            'Ask for the commitment, then stop talking',
            'A maybe: offer a specific slot, once',
            'A no: thank them, ask why in one question',
          ],
        },
      },
      {
        lab: {
          title: 'A stall conversation',
          at: 1,
          intro: 'Come over to the student stalls. Sunniva will show you how she asks at her stall, and you will see how a good ask sounds. Let’s listen.',
          steps: [
            {
              do: 'Hear her opening',
              see: 'A shopper stops. Sunniva smiles and says, “Hi, I’m testing a new warm scarf this week. Can I show you one and ask two quick questions?” The shopper nods.',
            },
            {
              do: 'Watch the ask',
              ask: 'She says, “Would you buy this for $20 today?” The shopper says, “Maybe.” What should she do?',
              replies: [
                'Offer a specific next step once: “Shall I hold one for you until Saturday?”',
                'Keep pushing until she says yes',
                'Walk away and record a yes',
              ],
              right: 0,
              why: 'A specific, low-pressure next step turns a vague maybe into a yes or a clear no. Pushing hard makes people say no, and it is unkind.',
            },
            {
              do: 'Hear the no',
              ask: 'The shopper says no. What is the best thing to say next?',
              replies: [
                '“Thanks! What would have made you buy one?”',
                '“You are making a mistake.”',
                'Nothing; just look away',
              ],
              right: 0,
              why: 'A no with a reason is the most valuable thing you can collect in a test. Thank them and ask one friendly question.',
            },
            {
              do: 'Write it down',
              ask: 'Right after the chat, what should Sunniva log?',
              replies: [
                'Only the sales',
                'The answer and the reason in their words, yes or no',
                'Nothing, she will remember',
              ],
              right: 1,
              why: 'Log the nos and the reasons as carefully as the yeses. Your pattern of reasons shows what to change.',
            },
          ],
          record: 'In your own words: how will you ask for a commitment in your own test, in one sentence?',
          after: 'Ask clearly, accept a no with thanks, log every answer. That is the whole method.',
        },
      },
      { say: 'If someone asks about the offer, answer honestly, even if it lowers your chance of a yes. A test built on a stretched truth teaches nothing.' },
      { say: 'Deliver what you promise. If someone books, show up and do the work well, or tell them honestly if you cannot. A test is a promise to a real person.' },
      { say: 'Spread your asks over several days, not one afternoon. Fifteen to twenty-five people is enough for a first read. Stop when your plan says to stop.' },
      {
        explain: {
          ask: 'In your own words, why ask for a booking and not whether people like your idea?',
          look: ['commitment', 'booking', 'polite', 'free', 'real'],
          model: 'Saying “I like it” costs nothing, and people are polite, so it tells you very little. A booking costs a little time or money, so it shows real interest. A test is only useful if it shows what people do.',
        },
      },
      { pause: 'Any questions about the offer, the log or how to ask? Next you will write your own offer message.' },
      {
        code: {
          title: 'Write your offer',
          kind: 'write',
          prompt: 'Write the message you will send, 40 to 90 words. Say who it is for, what you will do, the price in dollars, two named time slots and exactly how to say yes. Be honest that it is a test.',
          starter: '',
          tests: [
            { name: 'Gives a price in dollars', uses: '\\$\\s?\\d' },
            { name: 'Names two time slots', uses: '(mon|tues|wednes|thurs|fri|satur|sun)day.*(mon|tues|wednes|thurs|fri|satur|sun)day|\\d\\s?(am|pm).*\\d\\s?(am|pm)', flags: 'i' },
            { name: 'Says how to say yes', uses: 'reply|text|message|reply yes|say yes|sign up', flags: 'i' },
            { name: 'Says it is a test', uses: 'test|trying|trial|pilot|new', flags: 'i' },
            { name: 'No false rush', lacks: 'only \\d+ (spots|left)|limited time|act now|hurry', flags: 'i' },
            { name: 'Between 40 and 90 words', words: [40, 90] },
          ],
          hints: [
            'Start with who it is for and what you do for them.',
            'Then the price, two time slots, and the exact reply that says yes.',
          ],
          solution: 'Hi Jo, I am testing a new service this week: I proofread first-years’ resumes in 30 minutes for $10. I have two slots open, Saturday at 2 pm and Sunday at 4 pm in the dorm lounge. If one works, reply YES with the day and I will hold it for you. If neither works, tell me and I will try another time. No pressure at all, I am just learning what students need.',
          review: 'The professor looks for a clear audience and offer, a real price, two slots, an exact way to say yes, honesty that it is a test, and no false urgency.',
          after: 'Short, honest, specific. A message like that is easy to say yes or no to.',
        },
      },
    ],
    recap: [
      'An offer says who it is for, what you will do, the price, two time slots and exactly how to say yes.',
      'Ask for a small real commitment, such as a booked slot, not a compliment.',
      'Ask one person at a time, accept a no with thanks and ask why.',
      'Log every answer and reason as it happens, and deliver what you promise.',
    ],
    words: [
      { term: 'offer', means: 'A clear proposal to a person: what you will do, for how much and when.' },
      { term: 'test log', means: 'The running record of who you asked, what they answered and why.' },
      { term: 'call to action', means: 'The exact thing you ask someone to do, such as replying YES.' },
      { term: 'objection', means: 'A reason a person gives for saying no or not yet.' },
    ],
    homework: {
      deed: 'Ask at least 10 real people and log every answer',
      how: '1. Open your plan page and your list of people. 2. Write your offer message in 40 to 90 words with a price, two slots and how to say yes. 3. Ask at least 10 people one at a time, in person or by personal message, over several days; do not send mass messages. 4. Log each answer, friend or stranger, and the reason in their words. 5. If anyone books, do what you promised. 6. Keep the log; it is the heart of your report.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ent302-15',
    title: 'Your project: read the results and improve',
    minutes: 13,
    goals: [
      'Tally the log and compare the result with your bar',
      'Sort the reasons people gave and choose one change',
      'Write the decision: persevere, pivot or stop',
    ],
    steps: [
      {
        say: 'Welcome back. Your log is full of real answers. Today you turn it into a result, compare it with the bar you set, and decide what to do next.',
        board: {
          title: 'ENT 302 · Your project: check and improve',
          lines: [
            'Tally and compare with the bar',
            'Sort the reasons; choose one change',
            'Decide: persevere, pivot or stop',
          ],
        },
      },
      {
        say: 'Start with the count. Add up yes, maybe and no. Then work out the conversion: commitments divided by the people who really saw your offer.',
        board: {
          title: 'A sample tally',
          lines: [
            'Asked: 20 people. Strangers 14, friends 6',
            'Booked: 5 (3 strangers, 2 friends)',
            'Conversion: 5 ÷ 20 = 25%. Strangers: 3 ÷ 14 = 21%',
            'Bar was 20%, written before the test',
          ],
        },
      },
      {
        solve: {
          title: 'Your conversion',
          prompt: 'You asked 18 people and 5 booked a slot. What is the conversion rate, as a percent, to one decimal place?',
          answer: 27.8,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the people who booked by the people you asked.',
            '5 ÷ 18 = 0.2777…',
          ],
          solution: 'Conversion = 5 ÷ 18 ≈ 0.278 = 27.8%.',
          after: '27.8%. Now set it beside your bar, and beside the strangers-only rate.',
        },
      },
      { say: 'Always compare with the bar you wrote first, not one that feels right now. Then look at strangers on their own. That is the number to trust most.' },
      { say: 'Remember how noisy small tests are. Twenty people is a first read, not a proof. A result near the bar calls for another round, not a victory lap.' },
      {
        check: {
          ask: 'Your bar was 5 of 20. Result: 5 booked, but 3 of them were close friends. What is the honest reading?',
          replies: [
            'Cleared the bar easily',
            'On the bar, but the stranger result is only 2 of 14, so run a second round',
            'The test failed completely',
            'Friends should be counted double',
          ],
          right: 1,
          why: 'Friends may say yes to be kind. Only 2 strangers booked, so the result is weaker than it looks. Another round will tell you more.',
        },
      },
      { say: 'Write the result as one plain sentence first, like a headline: “Five of twenty booked, and three of them were friends.” The percent comes after.' },
      { say: 'Check the arithmetic twice. The commonest mistake is the denominator: divide by the people who saw your offer, never by the people who booked.' },
      {
        say: 'Next, read the reasons. Sort what people said into a few piles. Count each pile. The biggest pile shows what to change first.',
        board: {
          title: 'Sorting the reasons',
          lines: [
            'Price: “too much for a student”',
            'Time: “not free that weekend”',
            'Need: “I already have a resume”',
            'Trust: “I do not know you yet”',
          ],
        },
      },
      { say: 'Do not throw the maybes away. Count them on their own. A maybe who books after a second, specific ask tells you something about your offer.' },
      { say: 'Choose one change, only one, so round two teaches you something. If “time” was the biggest pile, offer more slots. If “price,” test a lower one.' },
      {
        say: 'Now the money, with your real numbers. Add what the test cost in dollars and in your own hours, divided by the commitments you won.',
        board: {
          title: 'What did a booking cost you?',
          lines: [
            'Printing and supplies: $10',
            'Your time: 4 hours at $15 = $60',
            'Total spent: $70',
            'Bookings: 5. Cost per booking: 70 ÷ 5 = $14',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per booking',
          prompt: 'You spent $20 on flyers and 5 hours of your time, which you value at $12 an hour. You won 8 bookings. What did each booking cost you, in dollars?',
          answer: 10,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add the money and the value of your time: 20 plus 5 × 12.',
            'The total is $80. Divide by 8 bookings.',
          ],
          solution: 'Time = 5 × 12 = $60. Total = 20 + 60 = $80. Cost per booking = 80 ÷ 8 = $10.',
          after: '$10 a booking. If a booking pays you $10, winning it took all of that, and the work itself still costs more.',
        },
      },
      { say: 'Be kind to yourself about a miss. It is information, and founders usually learn more from a test that misses than from a lucky one that clears.' },
      { say: 'Then decide with your decision table. Persevere if the evidence beats the bar, pivot if you found a better target, stop if it clearly is not working.' },
      {
        check: {
          ask: 'Your test missed the bar badly, and the most common reason was “I do not need this.” What is the best next step?',
          replies: [
            'Spend more on flyers',
            'Consider pivoting to a different problem or segment',
            'Hide the result',
            'Keep running the same test for a month',
          ],
          right: 1,
          why: 'If people do not need it, a better price will not help. The evidence points to a different problem or customer.',
        },
      },
      { pause: 'Any questions about reading your results? Next you will write the decision memo for your own project.' },
      {
        code: {
          title: 'Write your decision memo',
          kind: 'write',
          prompt: 'In 60 to 140 words, write your decision. Give the result against the bar, the biggest reason people gave, the change you will make, and a stop rule as a number.',
          starter: 'Result:\nBiggest reason:\nDecision:\nStop rule:',
          tests: [
            { name: 'Gives the result as numbers', uses: '\\b\\d+\\s*(of|out of)\\s*\\d+\\b|\\b\\d+%', flags: 'i' },
            { name: 'Compares it with the bar', uses: 'bar|goal|target|expected', flags: 'i' },
            { name: 'Names a reason people gave', uses: 'reason|said|price|time|need|trust', flags: 'i' },
            { name: 'States a decision', uses: 'persevere|pivot|stop|continue|decid', flags: 'i' },
            { name: 'Gives a stop rule with a number', uses: 'if (fewer|less|under|below|more|at least)[^.]*\\d|\\bstop\\b[^.]*\\d', flags: 'i' },
            { name: 'Between 60 and 140 words', words: [60, 140] },
          ],
          hints: [
            'Open with the result against the bar, as a count.',
            'Then the biggest reason, the one change, and a stop rule such as “if fewer than 4 of the next 15 book, I stop.”',
          ],
          solution: 'Result: 5 of 20 booked (25%), against a bar of 4 of 20; only 3 of the 14 strangers booked. Biggest reason: 6 of the nos said they were busy that weekend. Decision: persevere with one change. I will offer weekday evening slots and ask 15 new people. Stop rule: if fewer than 4 of the next 15 book, I stop and try a different idea.',
          review: 'The professor looks for the result against the bar, the strongest reason, a single change and a stop rule with a number.',
          after: 'That memo is honest and specific. It would be easy for anyone to follow and challenge.',
        },
      },
      {
        note: {
          prompt: 'What surprised you most in your results, or what do you expect to surprise you? Write one line about it.',
          example: 'I expected price to be the problem, but most people just said they were busy.',
        },
      },
    ],
    recap: [
      'Count yes, maybe and no; compute conversion against the bar you set first.',
      'Look at strangers separately, and treat small tests as a first read.',
      'Sort the reasons; change one thing at a time; work out what a booking really cost you.',
      'Write a decision memo: result, biggest reason, decision and a stop rule with a number.',
    ],
    words: [
      { term: 'tally', means: 'A count of each kind of answer in a log.' },
      { term: 'cost per booking', means: 'Everything spent on the test, including your time, divided by commitments won.' },
      { term: 'persevere', means: 'To keep going on the plan because the evidence supports it.' },
      { term: 'pivot', means: 'To change one big thing, such as the customer or the offer, based on what you learned.' },
    ],
    homework: {
      deed: 'Tally your log, write your decision memo, plan round two',
      how: '1. Count your log: asked, yes, maybe, no, strangers and friends separately. 2. Work out the conversion and compare it with your bar. 3. Sort the reasons into piles and count them. 4. Work out what each booking cost you, with your time at an hourly rate you choose. 5. Write a decision memo: result, biggest reason, persevere, pivot or stop, and a stop rule with a number. 6. If you persevere, change one thing and ask five to ten more people.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ent302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Assemble a one-page test report others can read in two minutes',
      'Describe the project honestly on a résumé and in a portfolio',
      'Tell it as a short story in an interview and name what to learn next',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of the project. You tested a real idea on real people. Today you turn that work into something you can show and talk about.',
        board: {
          title: 'ENT 302 · Your project: show it',
          lines: [
            'A one-page test report',
            'A résumé line and a portfolio piece, told honestly',
            'A short story for interviews, and what to learn next',
          ],
        },
      },
      {
        say: 'The report is one page. A reader should know the whole story in two minutes. Keep the same order every time, so anyone can find what they want.',
        board: {
          title: 'The one-page test report',
          lines: [
            'The idea and who it is for, in two lines',
            'The test: what you did, with how many people, how long',
            'The result against the bar, and the numbers behind it',
            'What you learned, your decision and your next step',
          ],
        },
      },
      { say: 'Attach the canvas and the unit-economics sheet behind the page. A one-page report is the front door. The sheet and the log are the proof behind it.' },
      { say: 'Be honest about what you did. Say “tested.” Do not say “launched” or “grew” unless it is true. Small and real impresses more than large and invented.' },
      {
        say: 'On a résumé, one line is enough. It starts with a verb, says what you did, and gives the numbers. Numbers make it believable.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + how many + result',
            'Tested a resume-proofreading idea with 25 first-year students',
            '7 booked slots (28%) against a goal of 6; set a $10 price',
            'Wrote a decision memo with a stop rule for the next round',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line for a small test is both honest and strong?',
          replies: [
            'Launched a profitable company serving hundreds',
            'Tested a proofreading service with 25 students; 7 booked (28%) against a goal of 6',
            'Entrepreneur and business expert',
            'Proved that students always pay for help',
          ],
          right: 1,
          why: 'It says what was done, with real numbers. The others overclaim or say nothing a reader can check.',
        },
      },
      { say: 'For a portfolio, put the report and the canvas in one short PDF. Take out private names and anything a person did not agree to share.' },
      {
        say: 'In an interview, tell it as a short story in five steps. Practice it aloud until it takes about sixty seconds.',
        board: {
          title: 'The project as a story',
          lines: [
            'Situation: I wanted to know if students would pay for help',
            'Task: test it cheaply with real people in a week',
            'Action: wrote an offer, asked 25 people, logged every answer',
            'Result: 7 booked; Lesson: time slots mattered more than price',
          ],
        },
      },
      { say: 'Include the lesson, even a modest one. Interviewers remember how you think, not whether the idea won. “I changed one thing” sounds like a worker.' },
      {
        check: {
          ask: 'Your project result was a clear miss, and you stopped. How should you describe it in an interview?',
          replies: [
            'Hide it, because failures look bad',
            'Describe the test, the number, what you learned and why you stopped',
            'Say it was a success anyway',
            'Say you could not run it',
          ],
          right: 1,
          why: 'A clear stop, backed by numbers, shows judgment. Many employers value knowing when to quit as much as knowing when to push.',
        },
      },
      { say: 'Before you call it done, show the page to someone who will be honest and ask one question: what was unclear? Fix that, and the report is finished.' },
      { say: 'Where next? ENT 303 covers funding a venture, and ENT 304 covers launching and running one. ENT 301 helps you find and test the next idea.' },
      { say: 'Two books worth reading: The Lean Startup by Eric Ries, and Business Model Generation by Osterwalder and Pigneur. Your library may have both.' },
      { say: 'In the U.S., a local Small Business Development Center gives free advice to people starting a business. Ask a librarian or search the SBA site.' },
      {
        note: {
          prompt: 'What is the one thing you learned from your test that you would tell a friend starting their own? Write it in one or two sentences.',
          example: 'Ask for a booking, not an opinion. The nos taught me more than the yeses.',
        },
      },
      { pause: 'Any questions about showing your project or what to do next? Last, you will write your résumé line and your sixty-second story.' },
      {
        code: {
          title: 'Résumé line and story',
          kind: 'write',
          prompt: 'In 40 to 110 words, write a résumé line for your project, starting with a verb and giving numbers. Then write two sentences of your sixty-second story: the situation and the result.',
          starter: '',
          tests: [
            { name: 'Starts with a verb such as tested, ran, built or wrote', uses: '^\\s*[-•]?\\s*(tested|ran|built|wrote|designed|surveyed|interviewed|piloted|planned)', flags: 'i' },
            { name: 'Gives numbers', uses: '\\b\\d+\\b[^.]*\\b\\d+\\b' },
            { name: 'Mentions the result against a goal or bar', uses: 'goal|bar|target|against|booked|signed', flags: 'i' },
            { name: 'Does not overclaim', lacks: 'million|guaranteed|proven|best in|expert', flags: 'i' },
            { name: 'Includes a situation and a result', uses: 'situation|wanted|result|learned|decided', flags: 'i' },
            { name: 'Between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Start the line with “Tested” or “Ran,” then say what, how many people and what happened.',
            'Then add: “Situation: I wanted to know … Result: …” in two plain sentences.',
          ],
          solution: 'Tested a resume-proofreading service with 25 first-year students; 7 booked a slot (28%) against a goal of 6, and set a $10 price from a break-even sheet. Situation: I wanted to know whether students in my dorm would pay for resume help. Result: 7 of 25 booked, mostly for weekday evenings, so I decided to offer more evening slots and run a second round with a stop rule.',
          review: 'The professor looks for a verb-first line with real numbers, an honest comparison with the goal, and a short story that has a situation and a result.',
          after: 'A line you can put on a résumé tomorrow and a story you can tell in a minute. Both are true, which is the point.',
        },
      },
    ],
    recap: [
      'The one-page report gives the idea, the test, the result against the bar, what you learned and your decision.',
      'Describe the work honestly: say tested, give real numbers and never claim more than happened.',
      'A résumé line is verb, what, how many and the result; a portfolio piece removes private names.',
      'Tell the project as a sixty-second story with a lesson; ENT 303 and ENT 304 are the next steps.',
    ],
    words: [
      { term: 'test report', means: 'A short document giving a test’s idea, method, result and decision.' },
      { term: 'portfolio', means: 'A collection of your work you can show to others, such as employers.' },
      { term: 'overclaim', means: 'To say you did or achieved more than is true.' },
      { term: 'STAR story', means: 'Telling work as situation, task, action and result.' },
    ],
    homework: {
      deed: 'Finish your test report, résumé line and 60-second story',
      how: '1. Write your one-page test report: the idea, the test, the result against your bar, what you learned, your decision and next step. 2. Attach your canvas and your sheet. 3. Write one résumé line starting with a verb and giving real numbers. 4. Remove names or details people did not agree to share. 5. Record a 60-second spoken version on your phone (situation, task, action, result, lesson). 6. Show the page to one person and ask what was unclear. 7. Put it in a folder you will keep.',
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
  {
    ask: 'A canvas names 40 families on one street as the segment and a highway billboard as the channel. What is the mismatch?',
    replies: [
      'The segment is too small to ever pay',
      'Billboards are never allowed',
      'The channel reaches far more people than the segment; flyers would fit better',
      'The price is missing',
    ],
    right: 2,
    why: 'A billboard is bought for thousands of drivers. Forty families are reached better by flyers or a knock on the door, at a tiny cost.',
  },
  {
    ask: 'A $50 item costs $20 in materials. The card fee is 3% of the price plus $0.30. What is the contribution on one sale?',
    replies: ['$28.20', '$30.00', '$28.50', '$27.00'],
    right: 0,
    why: 'The fee is 1.50 + 0.30 = $1.80. Contribution = 50 − 20 − 1.80 = $28.20. Leaving out the fee gives the wrong $30.',
  },
  {
    ask: 'CAC is $60 and each customer gives $15 a month of gross profit. How many months does a customer take to pay back the CAC?',
    replies: ['15 months', '45 months', '0.25 months', '4 months'],
    right: 3,
    why: 'Payback = CAC ÷ monthly gross profit = 60 ÷ 15 = 4 months.',
  },
  {
    ask: 'Your bar was 20% and 7 of 50 people said yes (14%). Which reading is most honest?',
    replies: [
      'The idea failed, so stop at once',
      'Below the bar, but 50 people is few; change one thing or ask more before deciding',
      'You cleared the bar',
      'The result means nothing and should be hidden',
    ],
    right: 1,
    why: 'It missed, but with 50 people the number is noisy. Another round, with one change, tells you more than a verdict from one small count.',
  },
  {
    ask: 'Which is the strongest sign that people want your product?',
    replies: [
      'Thirty friends say “great idea”',
      'Fifty likes on a post',
      'Eight strangers in your segment book a time slot',
      'A survey where people say they might buy',
    ],
    right: 2,
    why: 'Bookings from strangers cost the person something and come from your real segment. Compliments, likes and “might” cost nothing.',
  },
  {
    ask: 'A spreadsheet’s break-even cell holds =2400/10.8 typed in as numbers. What is the problem?',
    replies: [
      'It will not update when an input changes',
      'It divides in the wrong order',
      'Break-even should be a product, not a division',
      'Nothing; this is the best practice',
    ],
    right: 0,
    why: 'Typed-in numbers do not follow the inputs. The formula should refer to the fixed-cost and contribution cells so it moves with them.',
  },
  {
    ask: 'An A/B test is planned to run for a week. After two days one version leads. What should the team do?',
    replies: [
      'Stop now and keep the leader',
      'Add a third version',
      'Change both pages',
      'Finish the planned sample, then decide',
    ],
    right: 3,
    why: 'Early leads often shrink. Stopping when you like the number is a way to fool yourself, so run the sample you promised.',
  },
  {
    ask: 'A business has $30,000 in the bank, expenses of $6,000 a month and revenue of $2,000 a month. How many months of runway?',
    replies: ['5 months', '7.5 months', '15 months', '30 months'],
    right: 1,
    why: 'Net burn = 6,000 − 2,000 = $4,000 a month. Runway = 30,000 ÷ 4,000 = 7.5 months.',
  },
  {
    ask: 'For the first test of your own idea, who gives you the most useful evidence?',
    replies: [
      'Your closest friends, who will be kind',
      'Anyone who walks by, whatever they need',
      'Only your family',
      'People in your segment who owe you no favor',
    ],
    right: 3,
    why: 'People in your segment who owe you nothing answer honestly with what they do. Friends and family are polite, and passers-by may not have the problem.',
  },
  {
    ask: 'Which résumé line is honest and strong for a small test of an idea?',
    replies: [
      'Tested a repair service with 40 students; 11 booked (27.5%) against a goal of 8',
      'Launched a profitable company with thousands of customers',
      'Ran a successful business',
      'Proved that students always pay for repair',
    ],
    right: 0,
    why: 'It says what was done and gives numbers a reader can check. The others overclaim or say nothing specific.',
  },
];
