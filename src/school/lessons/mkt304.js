// MKT 304 — Brand Strategy & Sales. Professor Seraphina Okpabi, the Brand Studio
// (the Launch Yard). What a brand is and how it is built; positioning and brand
// architecture; selling from first call to close; managing a campaign from brief
// to launch. Its stations: 0 the demonstration table (a discovery call, a launch
// checklist), 1 the mock-up wall (Imogen: a brand promise on a package),
// 2 the focus-group table (Kofi: a perceptual map from what people say and do).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mkt304-1',
    title: 'What a brand is and how it is built',
    minutes: 13,
    goals: [
      'Say what a brand is, and tell identity from image',
      'Write a brand promise in one sentence',
      'Test a promise against five questions',
    ],
    steps: [
      {
        say: "Welcome to the last stretch of marketing. People say 'brand' constantly. Today we say exactly what it is, and how to build one that lasts.",
        board: {
          title: 'MKT 304 · Lesson 1: What a brand is',
          lines: [
            'A brand is a promise people expect you to keep',
            'Identity: what you show',
            'Image: what they believe',
            'Today: write a promise, and test it',
          ],
        },
      },
      { say: 'Look at the logo wall. In 1971 a design student, Carolyn Davidson, was paid $35 for the Nike swoosh. The shoes made it famous, not the reverse.' },
      {
        say: 'Here is a working definition. A brand is everything a person thinks and feels when they hear your name, built from what they have seen you do.',
        board: {
          title: 'Identity and image',
          lines: [
            'Identity: name, logo, colors, voice, packaging',
            'Image: what customers really believe about you',
            'You control identity. You earn image.',
            'The gap between them is the brand’s problem',
          ],
        },
      },
      { say: 'Imogen puts it this way: a brand is a promise kept. A fancy logo on a poor product only advertises the disappointment faster.' },
      { say: 'Think of a brand you trust, and ask why. I bet you can name a time it kept its word. That memory is the brand, not the logo.' },
      { say: 'That is why a brand is built mostly by the product, the service and the little moments, and only partly by the design.' },
      {
        check: {
          ask: 'A company has a beautiful logo, but customers say deliveries are always late. What does that tell you?',
          replies: [
            'Its identity is strong, but its image is weak',
            'Its image and identity are the same',
            'Its logo needs a new color',
          ],
          right: 0,
          why: 'What the company shows is polished; what customers believe comes from experience. The late deliveries shape the image, and no logo fixes that.',
        },
      },
      { say: 'Consistency is how a promise becomes a brand. The same voice, the same quality and the same behavior, again and again, in every place.' },
      { say: 'Why bother? Because a trusted brand lets you charge more and be picked first. That extra pull is called brand equity.' },
      {
        say: 'To build one, start with a promise. A brand promise is what a customer can count on every time. Write it as one sentence, in this shape.',
        board: {
          title: 'The brand promise',
          lines: [
            'For [who], [brand] gives [what]',
            'because [proof it can deliver].',
            'Example: For busy parents who want a real dinner,',
            'QuickPan gives a bake-ready meal in 25 minutes because',
            'every recipe is tested on a weeknight.',
          ],
        },
      },
      {
        say: 'A promise is only good if it passes tests. Run any promise through these five questions before you spend a dollar on design.',
        board: {
          title: 'Five tests of a promise',
          lines: [
            'Specific: could a stranger picture it?',
            'True: do we do this today?',
            'Valued: does the customer care?',
            'Different: could a rival say the same?',
            'Deliverable: can we keep it every time?',
          ],
        },
      },
      {
        lab: {
          title: 'Which promise passes?',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen hung three coffee bag mock-ups for a pretend brand. Each carries a different promise. Test them.',
          steps: [
            {
              do: 'Read bag A',
              see: 'Bag A says: "Premium quality artisan gourmet coffee." The type is elegant. The back of the bag says nothing else.',
            },
            {
              do: 'Run bag A through the tests',
              ask: 'Which test does bag A fail most clearly?',
              replies: ['Specific: it could describe any coffee', 'True: coffee is never premium', 'Deliverable: nobody can brew it'],
              right: 0,
              why: 'Every roaster says "premium" and "gourmet". The words picture nothing, so a rival could print the same bag. It fails Specific and Different.',
            },
            {
              do: 'Read bag B',
              see: 'Bag B says: "Roasted Tuesday. The roast date is printed on every bag, and we give your money back if it tastes stale."',
            },
            {
              do: 'Run bag B through the tests',
              ask: 'Why is bag B’s promise stronger?',
              replies: [
                'It is specific and checkable on every bag',
                'It uses fewer words',
                'It says nothing about coffee',
              ],
              right: 0,
              why: 'A roast date is something a customer can see and check, and the refund backs it up. A promise a person can verify is one they can trust.',
            },
            {
              do: 'Read bag C',
              see: 'Bag C says: "The freshest coffee on Earth." A tiny note says it is roasted in a different city from where it is sold, and sits in warehouses for weeks.',
            },
            {
              do: 'Judge bag C',
              ask: 'What is wrong with the promise on bag C?',
              replies: ['It is not true, and so it cannot be delivered', 'It is too specific', 'It is too short'],
              right: 0,
              why: 'A promise the company cannot keep fails the True and Deliverable tests. A bold claim that customers catch out is worse than a modest claim kept.',
            },
          ],
          record: 'In your own words: what makes a promise something a customer can check?',
          after: 'Fresh roast dates, refunds, tested recipes: proof turns a slogan into a promise.',
        },
      },
      {
        check: {
          ask: 'Which brand promise is the most specific and checkable?',
          replies: [
            'We care about your smile',
            'Dentists you can trust',
            'Same-day crowns, or the first visit is free',
            'Excellence in dental care',
          ],
          right: 2,
          why: 'It names an outcome and a price of failure, so a customer could check it. The others are friendly words that could belong to any dentist.',
        },
      },
      {
        code: {
          title: 'Write a brand promise',
          kind: 'write',
          prompt: 'Write one or two sentences as a brand promise for a made-up business. Say who it is for, what it gives them, and the proof, using the word "because".',
          starter: 'We are a leading provider of premium quality solutions.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 60 words', words: [15, 60] },
            { name: 'Says who it is for', uses: '\\bfor\\b', flags: 'i' },
            { name: 'Gives a reason with "because"', uses: 'because', flags: 'i' },
            { name: 'No empty claims', lacks: 'leading provider|premium|world-class|best in class|innovative solutions|quality service|excellence', flags: 'i' },
          ],
          hints: [
            'Start with "For" and the person: not "everyone", but a particular kind of person with a particular need.',
            'Say what the brand gives them in plain words, then finish with "because" and a fact the customer could check.',
          ],
          solution: 'For busy parents who want a real dinner, QuickPan delivers a ready-to-bake meal in 25 minutes because every recipe is tested on a weeknight.',
          review: 'Is the audience a real, narrow group? Is the benefit concrete? Could a customer verify the proof? Is there empty praise a rival could copy?',
          after: 'Now say it aloud to someone. If they can repeat it back, it is working.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a beautiful logo not save a brand with a poor product?',
          look: ['promise', 'experience', 'trust', 'image'],
          model: 'A brand is a promise people judge by experience. A good logo only advertises the promise, and if the product does not keep it, customers learn quickly. The logo then reminds them of the disappointment.',
        },
      },
      { pause: PAUSE },
      { say: 'Say your promise out loud to a stranger. If they cannot repeat it back, it is too long or too vague, so cut it down.' },
      { say: 'Next time: where your brand sits among its rivals, and how a company with many brands keeps them straight.' },
    ],
    recap: [
      'A brand is what people think and feel when they hear your name. Identity is what you show; image is what customers believe. You earn image.',
      'A brand promise has the shape: for [who], [brand] gives [what] because [proof]. It should be one sentence.',
      'Test a promise: specific, true, valued, different and deliverable.',
      'Proof a customer can check turns a slogan into a promise, and the product is where a brand is really built.',
    ],
    words: [
      { term: 'brand', means: 'everything people think and feel when they hear your name' },
      { term: 'brand identity', means: 'what a company shows: name, logo, colors, voice, packaging' },
      { term: 'brand image', means: 'what customers really believe about a brand' },
      { term: 'brand promise', means: 'what a customer can count on every time they deal with you' },
      { term: 'brand equity', means: 'the extra value a trusted brand has, such as being chosen or charging more' },
      { term: 'proof point', means: 'a checkable fact that makes a promise believable' },
    ],
    homework: {
      deed: 'Write and test a promise for a brand you know',
      how: 'Pick a brand you use. Write its promise in one sentence using the shape: for [who], it gives [what] because [proof]. Score it from 0 to 5 against the five tests. Then ask one friend what they think the brand stands for, and compare it with yours.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mkt304-2',
    title: 'Positioning and brand architecture',
    minutes: 13,
    goals: [
      'Place brands on a perceptual map and read the gaps',
      'Tell points of parity from points of difference',
      'Choose among branded house, house of brands and endorsed brands',
    ],
    steps: [
      {
        say: "You learned positioning in MKT 201. Now we go further: against whom, on what, and how a company with many products arranges its brands.",
        board: {
          title: 'MKT 304 · Lesson 2: Positioning & architecture',
          lines: [
            'Frame of reference: who is the real competition?',
            'Parity and difference: what you share, what you own',
            'Architecture: how many brands, and how they relate',
            'Today: map it, then choose',
          ],
        },
      },
      { say: 'Start with the frame of reference. Customers compare you with something. Your competitors include whatever they would do otherwise.' },
      { say: 'A meal-kit company competes with other kits, with grocery stores, with takeout and with a pot of pasta. Pick the frame on purpose.' },
      {
        say: 'Next, parity and difference. You must match the basics your customers expect. Then you need one thing that is yours.',
        board: {
          title: 'Parity and difference',
          lines: [
            'Point of parity: what you must match to be considered',
            'Point of difference: what you are better at, and own',
            'A coffee shop: coffee is parity; speed or a story, difference',
            'No parity: they never consider you',
            'No difference: they have no reason to pick you',
          ],
        },
      },
      {
        check: {
          ask: 'A new airline has seats, safety and a route. Its one difference: it lets you bring a free bag. Which is the point of difference?',
          replies: ['Safety', 'Having a route', 'The free bag', 'Having seats'],
          right: 2,
          why: 'Safety, seats and routes are table stakes: parity. The free bag is the one thing a rival may not offer, so it is the difference.',
        },
      },
      {
        say: 'A perceptual map shows how customers see a market. Pick two things they care about, one per axis, and place each brand where customers put it.',
        board: {
          title: 'A perceptual map',
          lines: [
            'Two axes the customer cares about',
            'Example: price (low to high) and everyday to special',
            'Place each brand where customers put it, not where you wish',
            'Crowded corners: hard. Empty space: look closer.',
          ],
        },
      },
      {
        lab: {
          title: 'Mapping five coffee brands',
          at: 2,
          intro: 'Come to the focus-group table. Kofi had his group place five pretend coffee brands on a map by price and by occasion. Read it with him.',
          steps: [
            {
              do: 'Read the placements',
              see: 'Price runs left (cheap) to right (costly). The vertical axis runs from "everyday" at the bottom to "special occasion" at the top. Three brands crowd the cheap-everyday corner.',
            },
            {
              do: 'See the empty corner',
              see: 'The top-left corner is empty: cheap, yet special. Nobody on the map sits there. The group had never thought about it.',
            },
            {
              do: 'Read what that gap means',
              ask: 'Is the empty corner clearly an opportunity?',
              replies: [
                'Not yet: it may be empty because nobody wants it',
                'Yes, empty space always means a gap in demand',
                'No, since it is too far from the crowd',
              ],
              right: 0,
              why: 'A gap on a map is a question, not an answer. Some corners are empty because they cannot be served at a profit, or customers do not want them. Test it.',
            },
            {
              do: 'Ask the group what they did',
              see: 'Kofi asks what each person last bought. They name the crowded corner brands. He says: what they say on the map and what they bought do not always match.',
            },
            {
              do: 'Choose the next step',
              ask: 'What should the team do before entering the empty corner?',
              replies: [
                'Check whether enough people want it, at a price that pays',
                'Launch at once to be first',
                'Move all brands to that corner',
              ],
              right: 0,
              why: 'The map showed where to look. Past behavior and a small test show whether it pays. Entering an empty corner with no proof is a gamble.',
            },
          ],
          record: 'In your own words: what are two things a perceptual map cannot tell you by itself?',
          after: 'A map shows where brands sit. It does not tell you where customers will pay. You still have to ask them.',
        },
      },
      { say: 'Now the second half: architecture. When a company has more than one product, it must decide how the names relate. There are three common patterns.' },
      {
        say: 'Each pattern trades risk for reach. Knowing the trade is the whole skill.',
        board: {
          title: 'Brand architecture',
          lines: [
            'Branded house: one master brand on everything (FedEx)',
            'House of brands: separate names (P&G: Tide, Pampers)',
            'Endorsed: own name, parent vouches (Courtyard by Marriott)',
            'Branded house: one failure hurts all',
            'House of brands: each costs more to build',
          ],
        },
      },
      { say: 'A branded house borrows trust: if you trust one product, you will try the next. A house of brands keeps each name free of the others.' },
      {
        check: {
          ask: 'A maker of baby diapers wants to sell a luxury cigar line. Which approach protects its family brand?',
          replies: [
            'A branded house: put the diaper name on the cigars',
            'A separate brand with no link to the diaper name',
            'An endorsement saying "from the makers of baby diapers"',
          ],
          right: 1,
          why: 'The two audiences and images clash. A separate brand keeps the diaper brand’s trust from being muddied. Sharing the name would confuse both.',
        },
      },
      { say: 'An endorsed brand sits between the two: it has its own name, and the parent adds its trust, as Marriott does for Courtyard.' },
      { say: 'Be careful with extensions. A name stretched too far gets thin, and people stop knowing what it stands for. That is brand dilution.' },
      {
        note: {
          prompt: 'Pick a company with several products. Is it a branded house, a house of brands or something in between? Write why.',
          example: 'A grocery chain puts its own name on all its store-brand goods, so that is a branded house for those items.',
        },
      },
      { pause: PAUSE },
      { say: 'Whatever pattern you pick, write it down, so every new product knows how to be named, and who can say yes.' },
      { say: 'Next, how a brand meets a real person across a table. The way brands sell is a conversation, and it can be learned.' },
    ],
    recap: [
      'Choose a frame of reference on purpose: customers compare you with every alternative, including doing nothing.',
      'You need points of parity to be considered and a point of difference to be chosen.',
      'A perceptual map shows how customers see a market, but a gap on it is a question to test, not proof of demand.',
      'Architecture patterns: branded house, house of brands and endorsed brands. Each trades reach against risk and cost.',
    ],
    words: [
      { term: 'frame of reference', means: 'the set of alternatives a customer compares you with' },
      { term: 'point of parity', means: 'something you must match to be considered at all' },
      { term: 'point of difference', means: 'something you do better and own, a reason to choose you' },
      { term: 'perceptual map', means: 'a chart placing brands by how customers see them on two qualities' },
      { term: 'branded house', means: 'one master brand across all products' },
      { term: 'house of brands', means: 'a company with separate brand names, with the parent kept in the background' },
      { term: 'brand dilution', means: 'a brand losing meaning when stretched over too many things' },
    ],
    homework: {
      deed: 'Draw a perceptual map of a market you know',
      how: 'Pick a market, such as sneakers, coffee shops or phone plans. Choose two qualities customers care about. Place at least six brands where you think customers would. Ask one friend to place them too, and compare. Write down one gap and one reason it might be empty.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mkt304-3',
    title: 'Selling: from first call to close',
    minutes: 14,
    goals: [
      'Run a discovery call that finds the real problem',
      'Handle the common objections without pressure',
      'Ask for the next step, and count what a pipeline needs',
    ],
    steps: [
      {
        say: "A brand makes people willing to listen. Selling is the conversation that follows. Done well, it feels like help.",
        board: {
          title: 'MKT 304 · Lesson 3: Selling',
          lines: [
            'Prepare, open, discover, propose, close',
            'Discovery: questions before answers',
            'Objections: a concern to understand',
            'Today: one call, one pipeline',
          ],
        },
      },
      { say: 'Many people hear sales and think pushy. The best sellers do the opposite: they ask, listen, and only then offer something that fits.' },
      {
        say: 'Here is the shape of a good call. Most of the value happens in the second step.',
        board: {
          title: 'A sales call, step by step',
          lines: [
            '1. Prepare: learn about them first',
            '2. Open: say why, ask permission, set the time',
            '3. Discover: questions, then listening',
            '4. Propose: tie your offer to what they said',
            '5. Close: ask clearly for the next step',
          ],
        },
      },
      { say: 'Discovery is where you learn the situation, the problem and what it costs the person. There is a classic order to these questions.' },
      {
        say: 'Neil Rackham studied thousands of sales calls and wrote it up in a 1988 book, SPIN Selling. The four question types are still widely taught.',
        board: {
          title: 'SPIN questions',
          lines: [
            'Situation: how do things work today?',
            'Problem: what is hard or not working?',
            'Implication: what does that cost you?',
            'Need-payoff: what would fixing it be worth?',
          ],
        },
      },
      { say: 'Ask situation questions sparingly: the buyer is not there to teach you the basics. Do your homework, then spend time on problems and costs.' },
      {
        check: {
          ask: 'A landscaper says, "Our schedule is a mess." Which is the best next question?',
          replies: [
            'What would it cost you if the schedule stays this way?',
            'Let me tell you about our scheduling software',
            'How big is your company?',
            'Do you want to buy today?',
          ],
          right: 0,
          why: 'An implication question makes the buyer say the cost out loud, so the problem is real to them. Pitching now or asking for the order is too early.',
        },
      },
      {
        lab: {
          title: 'A discovery call',
          at: 0,
          intro: 'Come to the demonstration table. I am the owner of a small landscaping crew. You are calling to sell scheduling software. Say what you would ask.',
          steps: [
            {
              do: 'Open the call',
              ask: 'Which opening is best?',
              replies: [
                'I’d love ten minutes to learn how you schedule crews. Is now OK?',
                'I have a product you absolutely need',
                'Can I just tell you about our features?',
              ],
              right: 0,
              why: 'It says why you called, asks permission and sets a short time. That respects the owner’s time and invites a real answer.',
            },
            {
              do: 'Listen to her answer',
              see: 'She says: "We use a whiteboard. Last month two crews showed up at the same house, and we missed another. I spend my evenings on the phone."',
            },
            {
              do: 'Choose the next question',
              ask: 'What do you ask now?',
              replies: [
                'What did that missed job cost you?',
                'Don’t you think a whiteboard is old-fashioned?',
                'Can I sign you up today?',
              ],
              right: 0,
              why: 'She gave you a problem. Asking what it cost helps her put a number on it. Mocking her whiteboard or jumping to the sale shuts the conversation.',
            },
            {
              do: 'Hear the objection',
              see: 'She says: "It cost me about $900 and a good customer. But software sounds expensive, and I do not have time to learn it."',
            },
            {
              do: 'Respond to the objection',
              ask: 'What is a good first response?',
              replies: [
                'Acknowledge it, then ask what price and setup time would feel fair',
                'Insist the price is a bargain',
                'Offer a huge discount at once',
              ],
              right: 0,
              why: 'Listen first and find the real concern. Arguing makes people defend their view, and a quick discount tells her the price had no reason behind it.',
            },
            {
              do: 'Close with a next step',
              ask: 'The call is going well. What do you say to end it?',
              replies: [
                'Let me send a one-page plan today. Can we talk Thursday at ten?',
                'Think it over and call me sometime',
                'This offer disappears in an hour',
              ],
              right: 0,
              why: 'A clear, small next step with a time moves things forward. "Call me sometime" stalls, and a fake deadline is pressure that damages trust.',
            },
          ],
          record: 'In your own words: what did you learn from a question that you would have missed if you had pitched first?',
          after: 'You asked, listened and offered a small next step. That is the whole craft in six minutes.',
        },
      },
      {
        say: 'Objections are normal. Price, timing, trust and "I need to ask someone" come up almost every time. Treat each as information.',
        board: {
          title: 'Handling an objection',
          lines: [
            'Listen to the whole thing',
            'Acknowledge it: "That makes sense."',
            'Ask a question to find the real concern',
            'Answer with a fact or an example, not pressure',
            'Check: "Does that help?"',
          ],
        },
      },
      { say: 'Honesty is the line. Never promise what you cannot deliver or invent a deadline. A sale built on a lie comes back as a refund and a bad review.' },
      {
        check: {
          ask: 'A buyer says, "I need to think about it." What is most likely true, and the best reply?',
          replies: [
            'There is an unspoken concern; ask what part she wants to think over',
            'She is saying no; hang up',
            'She wants a discount; offer one',
          ],
          right: 0,
          why: '"Let me think" often covers a worry she has not said. A gentle question brings it out so you can answer it, or learn that it is a true no.',
        },
      },
      {
        solve: {
          title: 'How many leads for the quota?',
          prompt: 'You must close 12 new customers this quarter. 40% of leads book a call. 25% of calls end in a sale. How many leads do you need?',
          answer: 120,
          unit: 'leads',
          hints: [
            'Combine the two rates: the share of leads that become a sale is 0.40 × 0.25.',
            'That is 10%, or one lead in ten. To close 12, divide 12 by 0.10.',
          ],
          solution: 'The share of leads that become sales = 0.40 × 0.25 = 0.10. Leads needed = 12 ÷ 0.10 = 120.',
          after: 'Add a safety margin. And notice that raising either rate cuts the leads you need.',
        },
      },
      { say: 'Prepare before every call. Read their site, find one fact about their business, and write three questions. Ten minutes of prep shows.' },
      { say: 'Listening is a skill you can practice. Let the buyer finish, pause a beat, and then ask about the last thing they said.' },
      { say: 'That is a pipeline: leads, calls, sales. Count each stage, find the weakest rate, and work on that one first.' },
      { say: 'After the sale, follow up. Many sales are lost or won in the week after, by whether you did what you said.' },
      {
        explain: {
          ask: 'In your own words: why ask about the cost of a problem before you describe your product?',
          look: ['cost', 'problem', 'value', 'listen'],
          model: 'When the buyer says what the problem costs, it becomes real to them and shows what a fix is worth. A pitch before that sounds like noise, and you may solve a problem they do not have.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A sales call has five steps: prepare, open, discover, propose and close. Most of the value is in discovery.',
      'SPIN questions: situation, problem, implication, need-payoff. Ask few situation questions and spend time on problems and costs.',
      'Treat an objection as a concern to understand: listen, acknowledge, ask, answer with a fact, check. Never lie or invent a deadline.',
      'Ask for a clear next step. Multiply the stage rates to find how many leads a goal needs.',
    ],
    words: [
      { term: 'discovery call', means: 'a sales conversation meant to learn the buyer’s situation and problem' },
      { term: 'SPIN', means: 'situation, problem, implication, need-payoff: a pattern of sales questions' },
      { term: 'objection', means: 'a concern a buyer raises, such as price or timing' },
      { term: 'close', means: 'asking for a decision or a clear next step' },
      { term: 'pipeline', means: 'the people moving through stages from lead to customer' },
      { term: 'lead', means: 'a person or company who might become a customer' },
    ],
    homework: {
      deed: 'Hold a ten-minute discovery chat with a real person',
      how: 'Ask a friend or relative who runs something (a team, a shop, a club) for ten minutes. Ask about their situation, a problem, what it costs them, and what fixing it would be worth. Do not pitch anything. Write the four answers down, and note the question that taught you the most.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mkt304-4',
    title: 'Managing a campaign from brief to launch',
    minutes: 13,
    goals: [
      'Write a one-page campaign brief with a goal, audience, budget and timeline',
      'Work a budget back from a goal',
      'Check a launch for the gaps that make results unreadable',
    ],
    steps: [
      {
        say: "Everything comes together here. A campaign is a plan with a goal, a budget and a date. Today you plan one, from the brief to the launch.",
        board: {
          title: 'MKT 304 · Lesson 4: From brief to launch',
          lines: [
            'The brief: one page everyone can follow',
            'The budget: worked back from the goal',
            'The launch: a checklist, then measure',
            'Today: plan a small campaign',
          ],
        },
      },
      { say: 'At the shoe company I saw a campaign fail because three people had three different ideas of the goal. A written brief would have saved it.' },
      {
        say: 'The brief is one page that answers eight questions. If you cannot fill a line, you are not ready to spend.',
        board: {
          title: 'The campaign brief',
          lines: [
            'Goal: one number and a date',
            'Audience: who, specifically',
            'Message: one thing to remember',
            'Channels, budget, timeline',
            'Owner and measure: who is in charge, what counts',
          ],
        },
      },
      { say: 'The goal is the hard one. "More awareness" is a wish. "Sixty new customers by June 30" is a goal. Make it a number with a date.' },
      {
        check: {
          ask: 'Which is the best campaign goal?',
          replies: [
            'Get people talking about us',
            'Win 80 new subscribers by the end of March',
            'Be seen as a leader',
            'Grow the brand a lot',
          ],
          right: 1,
          why: 'It has a number, a unit and a date, so anyone can tell if it was met. The others sound good but cannot be checked.',
        },
      },
      {
        check: {
          ask: 'A campaign needs 40 sales. 2% of visitors buy. How many visitors does it need?',
          replies: ['800', '4,000', '20,000', '2,000'],
          right: 3,
          why: 'Visitors = sales ÷ conversion rate = 40 ÷ 0.02 = 2,000. Each visitor has a 2% chance, so it takes 50 visitors per sale. Multiplying 40 by 0.02 gives 0.8, which cannot be right.',
        },
      },
      { say: 'The message is one single thing you want the audience to remember. If you list five things, they will remember none.' },
      {
        say: 'Now the budget. Do not start from what you have to spend. Start from the goal and work back through the funnel.',
        board: {
          title: 'Budget from the goal',
          lines: [
            'Goal: 100 new customers',
            'Conversion: 2% of visitors buy → 5,000 visitors',
            'Cost per click: $1.25',
            'Ad budget = 5,000 × $1.25 = $6,250',
            'Add a reserve, such as 10% for surprises',
          ],
        },
      },
      {
        solve: {
          title: 'Work back to a budget',
          prompt: 'You want 60 sales. 3% of visitors buy. Each visit costs you $0.80 in ads. How many dollars of ad budget do you need?',
          answer: 1600,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,600'],
          hints: [
            'First find the visitors you need: 60 sales ÷ 0.03.',
            '60 ÷ 0.03 = 2,000 visitors. Now multiply by $0.80 per visit.',
          ],
          solution: 'Visitors needed = 60 ÷ 0.03 = 2,000. Ad budget = 2,000 × $0.80 = $1,600.',
          after: 'If that is more than you have, change the goal, raise the conversion rate or find cheaper clicks. Do not hope.',
        },
      },
      { say: 'Next, the timeline. Work backward from the launch date. List each task, who does it and when, and leave slack for things that run late.' },
      {
        say: 'A launch is easy to get wrong in boring ways. This is the checklist I use before anything goes live.',
        board: {
          title: 'Before launch',
          lines: [
            'Tracking works: links tagged, sales counted',
            'The landing page loads fast on a phone',
            'Ads match the page and the promise',
            'Emails have an address and unsubscribe',
            'Every task has one named owner',
          ],
        },
      },
      {
        lab: {
          title: 'The launch check',
          at: 0,
          intro: 'Come to the demonstration table. A small bakery is launching a spring campaign tomorrow. I have its plan. Find what is missing.',
          steps: [
            {
              do: 'Read the goal and budget',
              see: 'Goal: 80 new customers by the end of April. Budget: $2,000 on social ads and one email. Message: "Fresh bread by 7 a.m., every day."',
            },
            {
              do: 'Check the tracking',
              see: 'The ad links point to the home page. None are tagged. The shop’s website tool counts visits, but nobody can tell which came from the ad.',
            },
            {
              do: 'Name the biggest gap',
              ask: 'What is the most serious problem so far?',
              replies: [
                'Results cannot be traced to the campaign',
                'The message is too short',
                'The budget is too big',
              ],
              right: 0,
              why: 'Without tagged links, the bakery cannot tell whether the ads worked, or which one did. You cannot measure CAC or learn anything. Fix tracking first.',
            },
            {
              do: 'Check the email',
              see: 'The email has the message and a photo. It has no unsubscribe link and no shop address at the bottom.',
            },
            {
              do: 'Judge the email',
              ask: 'What must be added before it is sent in the U.S.?',
              replies: [
                'A working unsubscribe link and the shop’s postal address',
                'A longer subject line',
                'A second photograph',
              ],
              right: 0,
              why: 'CAN-SPAM requires a clear way to opt out and a valid postal address. It also protects your list: people who cannot leave tend to mark you as spam.',
            },
          ],
          record: 'In your own words: which item on a launch checklist would hurt you most if you skipped it?',
          after: 'A launch is mostly small checks done well. The glamorous part is the idea. The result depends on these.',
        },
      },
      { say: 'Give the campaign a name and one folder. When everything about it lives in one place, nobody has to ask where the latest version is.' },
      { say: 'Once live, watch it, but do not tinker every hour. Check at planned times and change one thing at a time, as in any test.' },
      { say: 'When it ends, review it. Compare the result with the goal, the real spend with the budget, and write down one thing to change next time.' },
      {
        note: {
          prompt: 'Draft a one-line goal, audience and message for a small campaign you could run for a club, a shop or yourself.',
          example: 'Goal: 40 signups by May 1. Audience: first-year students. Message: free tutoring on Tuesdays.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the craft: a promise, a place among rivals, a conversation and a plan. Go build something people can trust.' },
    ],
    recap: [
      'A campaign brief is one page: goal (a number and a date), audience, one message, channels, budget, timeline, an owner and the measure.',
      'Work the budget back from the goal: sales ÷ conversion rate = visitors; visitors × cost per visit = ad budget. Add a small reserve.',
      'Before launch, check tracking, the landing page on a phone, matching ads, email rules and a named owner for each task.',
      'After the run, compare results with the goal and spend with the budget, and write down one change.',
    ],
    words: [
      { term: 'campaign brief', means: 'a one-page plan: goal, audience, message, channels, budget, timeline, owner' },
      { term: 'goal', means: 'a result stated as a number with a date, so it can be checked' },
      { term: 'single-minded message', means: 'the one thing the audience should remember' },
      { term: 'reserve', means: 'a small part of the budget held back for surprises' },
      { term: 'tracking', means: 'tags and tools that show which campaign brought which result' },
      { term: 'post-campaign review', means: 'comparing results with the goal and noting what to change next time' },
    ],
    homework: {
      deed: 'Write a one-page campaign brief for a small real goal',
      how: 'Pick something real: a club event, a side business, or a fundraiser. Fill in the eight lines of the brief. Work the budget back from the goal using a conversion rate you can defend. Then list each launch-check item and mark which you would have missed.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mkt304-5',
    title: 'Practice: positioning statements that hold up',
    minutes: 13,
    goals: [
      'Turn a brand promise into a full positioning statement',
      'Find and fix the four most common positioning mistakes',
      'Check a statement against what real customers say',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the ideas. Now you use them on messy, real material until you are sure of them.',
        board: {
          title: 'MKT 304 · Lesson 5: Positioning practice',
          lines: [
            'One worked example, then one with me',
            'Then one on your own',
            'The four common mistakes, and how to catch them',
            'Check it against what customers really say',
          ],
        },
      },
      { say: 'Your brand promise from lesson one says what you give. A positioning statement adds who you beat, and why you win. It is an inside document.' },
      {
        say: 'This template comes from Geoffrey Moore’s book Crossing the Chasm. Many companies still use a version of it.',
        board: {
          title: 'The positioning statement',
          lines: [
            'For [target customer] who [need],',
            '[brand] is a [category] that [key benefit].',
            'Unlike [main alternative],',
            'we [the point of difference, with proof].',
          ],
        },
      },
      { say: 'Customers never see it. The team uses it to decide ads, packaging, features and prices.' },
      { say: 'If a choice does not fit the statement, it is probably the wrong choice. That is what makes it worth the hour it takes to write.' },
      {
        say: 'Here is a worked example for a small bike repair shop near a college campus. Notice how narrow every slot is.',
        board: {
          title: 'Worked example: a bike shop',
          lines: [
            'For students who ride to class every day,',
            'SpokeFix is a repair shop that fixes flats in 30 minutes.',
            'Unlike the big sports store, which takes three days,',
            'we keep common parts on hand and work while you wait.',
          ],
        },
      },
      { say: 'Each slot is something you could check. You could time a repair, count the parts on the shelf and ask a student how long the big store took.' },
      {
        say: 'Now the mistakes. I see these four in almost every first draft, including the ones professionals write.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Target is "everyone": nobody feels it is for them',
            'Difference is a point of parity: "great service"',
            'Wrong alternative: you name a rival nobody compares',
            'No proof: a claim with nothing to back it',
          ],
        },
      },
      {
        check: {
          ask: 'A statement says: "Unlike other coffee shops, we serve great coffee with friendly staff." Which mistake is it?',
          replies: [
            'The difference is really a point of parity',
            'The target is too narrow',
            'It names too many competitors',
          ],
          right: 0,
          why: 'Every coffee shop claims good coffee and friendly staff. Those are the basics a customer expects, so they cannot be the reason to pick you.',
        },
      },
      { say: 'Your turn, with me. The next draft is for a dog-walking service. Find what is wrong, then rewrite it so a stranger could check every part.' },
      {
        code: {
          title: 'Fix a positioning statement',
          kind: 'write',
          prompt: 'Rewrite this dog-walking positioning statement in the template. Name a narrow target, a real alternative after "Unlike", and a checkable proof.',
          starter: 'For everyone who loves dogs, PawPal is the best pet service that offers quality care. Unlike others, we are passionate.',
          tests: [
            { name: 'Starts with "For"', uses: '^\\s*For\\b' },
            { name: 'Names the alternative with "Unlike"', uses: '\\bUnlike\\b' },
            { name: 'A narrow target, not "everyone"', lacks: '\\beveryone\\b|\\banyone\\b|\\ball dog', flags: 'i' },
            { name: 'No empty praise', lacks: '\\bbest\\b|quality care|passionate|world-class|premium', flags: 'i' },
            { name: 'Has a number a customer could check', uses: '\\d' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Who really needs a dog walker? Think of people out of the house all day, such as nurses on 12-hour shifts.',
            'What do they do now instead? Perhaps a neighbor who cancels. Then give a fact you can check, like a GPS map of each walk sent within 5 minutes.',
          ],
          solution: 'For nurses who work 12-hour shifts and leave a dog at home, PawPal is a dog-walking service that walks your dog twice a shift. Unlike asking a neighbor, who may cancel, we send a GPS map and a photo of every walk within 5 minutes of the end.',
          review: 'Is the target a real, narrow group with a reason to buy? Is the alternative what they truly do today? Is the proof something a customer could check?',
          after: 'Good. Now nobody on the team has to guess who PawPal is for.',
        },
      },
      { say: 'Now check your draft against reality. A statement written at a desk is a guess until customers say it back in their own words.' },
      {
        lab: {
          title: 'Does the statement match what they say?',
          at: 2,
          intro: 'Come to the focus-group table. Kofi recorded five SpokeFix customers saying why they came. Compare their words with our statement.',
          steps: [
            {
              do: 'Read the five answers',
              see: 'Three say "I could not wait days without a bike." One says "it was close to my dorm." One says "it was cheap." Nobody mentions the parts on the shelf.',
            },
            {
              do: 'Compare with the statement',
              ask: 'Does the main benefit in the statement match what customers said?',
              replies: [
                'Yes: speed is the reason most of them gave',
                'No: they all came for the price',
                'No: none of them mentioned the shop at all',
              ],
              right: 0,
              why: 'Three of five named speed in their own words. That is the benefit in the statement, so the core of it holds.',
            },
            {
              do: 'Look at the proof',
              ask: 'Nobody mentioned the parts on hand. What does that mean?',
              replies: [
                'The proof is for the team; customers care about the result',
                'The statement is false and must be thrown away',
                'The parts should be removed from the shop',
              ],
              right: 0,
              why: 'Proof explains how you keep the promise. Customers notice the 30 minutes, not the shelf. Keep the proof, and lead ads with the result.',
            },
            {
              do: 'Note the surprise',
              see: 'Kofi underlines "close to my dorm." He says location may be a second difference worth testing with more customers before you add it.',
            },
          ],
          record: 'In your own words: why check a positioning statement with real customer words?',
          after: 'Five answers are not proof, but they warn you early. When customers use your words without being told, you are on the right track.',
        },
      },
      {
        check: {
          ask: 'You run the same check, and most customers name a benefit that is not in your statement. What is the best next step?',
          replies: [
            'Ignore them, since the team wrote the statement',
            'Ask more customers, and if it holds, revise the statement',
            'Add every benefit anyone mentions',
          ],
          right: 1,
          why: 'Customers decide what you stand for. Confirm with more of them, then change the statement. Listing every benefit makes it say nothing.',
        },
      },
      {
        note: {
          prompt: 'Write a positioning statement for a business you use often, in the four-line template. Mark the slot you were least sure of.',
          example: 'For commuters who buy lunch near the station, the deli is a sandwich shop that has you out in 3 minutes. Unlike the café, it takes orders by text.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep your statement where you see it. Read it before any big choice. That one habit stops a brand from drifting.' },
      { say: 'Next time: what the brand looks and sounds like, and how to keep it the same everywhere it shows up.' },
    ],
    recap: [
      'A positioning statement: for [target] who [need], [brand] is a [category] that [benefit]. Unlike [alternative], we [difference with proof].',
      'It is an inside tool. The team uses it to make choices; customers never read it.',
      'Four common mistakes: "everyone" as the target, parity as a difference, the wrong rival, and no proof.',
      'Check a draft against customers’ own words, and revise it when enough of them say something else.',
    ],
    words: [
      { term: 'positioning statement', means: 'an inside one-paragraph statement of target, need, category, benefit, alternative and proof' },
      { term: 'target customer', means: 'the narrow group a brand is built for first' },
      { term: 'main alternative', means: 'what the customer would really do or buy if you did not exist' },
      { term: 'reason to believe', means: 'the proof that the brand can deliver its benefit' },
      { term: 'customer language', means: 'the words customers use for their need, collected and reused in marketing' },
    ],
    homework: {
      deed: 'Write and test a positioning statement with three people',
      how: '1. Pick a small business you know well, or your own side project.\n2. Write its positioning statement in the four-line template.\n3. Ask three customers or friends: "Why would you pick this over the alternatives?" Write down their exact words.\n4. Underline where their words match your statement, and circle where they differ.\n5. Rewrite the statement once and keep both versions on one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mkt304-6',
    title: 'Practice: brand voice and a consistency audit',
    minutes: 13,
    goals: [
      'Describe a brand voice with a "this, not that" chart',
      'Rewrite off-brand copy so it sounds like the brand',
      'Audit a brand’s touchpoints and rank what to fix first',
    ],
    steps: [
      {
        say: 'Last time you wrote what a brand stands for. Today we practice how it looks and sounds, and how to catch the places where it slips.',
        board: {
          title: 'MKT 304 · Lesson 6: Voice and consistency',
          lines: [
            'Voice: how the brand sounds, every time',
            'The "this, not that" chart',
            'Touchpoints: every place a customer meets you',
            'The audit: find, rank and fix the gaps',
          ],
        },
      },
      { say: 'Voice is the personality in the words. Tone changes with the moment. You speak differently at a party and at a funeral, but you are the same person.' },
      {
        say: 'Words like "friendly" mean different things to different writers. A "this, not that" chart pins them down, so anyone can write in the voice.',
        board: {
          title: 'A voice chart: SpokeFix',
          lines: [
            'Friendly, not silly',
            'Quick, not curt',
            'Expert, not full of jargon',
            'Example: "Flat tire? Bring it in. Back in 30."',
          ],
        },
      },
      { say: 'The "not" half matters most. It names the mistake a new writer is most likely to make while trying to hit the "this".' },
      { say: 'Three or four pairs are enough. Add one sample line in the voice, so a new writer can hear it, not just read about it.' },
      {
        check: {
          ask: 'SpokeFix’s voice is "expert, not full of jargon". Which line fits it?',
          replies: [
            'Your derailleur hanger requires realignment per spec',
            'Your gears are slipping because a small part is bent. We can fix it today.',
            'OMG your bike is totally broken lol',
          ],
          right: 1,
          why: 'It shows expertise by naming the cause, in words any rider understands. The first is jargon, and the third is silly, not friendly.',
        },
      },
      {
        say: 'Tone is where most slips happen. The voice stays the same; the tone moves with how the customer feels right now.',
        board: {
          title: 'One voice, several tones',
          lines: [
            'A sale: light and quick',
            'A how-to: clear and patient',
            'A complaint: calm, sorry, specific',
            'Never: jokes when someone is upset',
          ],
        },
      },
      { say: 'Your turn. Below is a reply a new employee sent to an angry customer. The facts are fine. The voice is not SpokeFix at all.' },
      {
        code: {
          title: 'Rewrite it in the brand voice',
          kind: 'write',
          prompt: 'Rewrite this reply in the SpokeFix voice: friendly, not silly; quick, not curt; expert, not full of jargon. Apologize, say what happened and say what you will do.',
          starter: 'Per our policy, repair turnaround times are not guaranteed. Your ticket has been escalated. Please await further correspondence.',
          tests: [
            { name: 'Apologizes', uses: 'sorry|apolog', flags: 'i' },
            { name: 'Says what you will do', uses: '\\bwe will\\b|\\bwe’ll\\b|\\bwe\'ll\\b|\\bI will\\b|\\bI’ll\\b|\\bI\'ll\\b', flags: 'i' },
            { name: 'No stiff office words', lacks: 'per our policy|escalated|await|correspondence|hereby|pursuant', flags: 'i' },
            { name: 'Short: 25 to 80 words', words: [25, 80] },
            { name: 'Two to six sentences', sentences: [2, 6] },
          ],
          hints: [
            'Start the way a person would: say you are sorry, and name the problem plainly.',
            'Then one sentence on why it was late, and one on what you will do and when, such as fixing it free by 5 p.m. today.',
          ],
          solution: 'Sorry, your bike took far longer than the 30 minutes we promised. A part we needed was out of stock, and we should have called you. We will have it ready by 5 p.m. today, and this repair is on us.',
          review: 'Does it sound like a real person? Does it own the mistake? Is there one clear action and a time? Is the jargon gone?',
          after: 'Same facts, a different brand. Voice is how customers feel the promise in every message.',
        },
      },
      {
        say: 'Now the audit. A touchpoint is any place a customer meets the brand. List them in the order a customer meets them, then check each one.',
        board: {
          title: 'The consistency audit',
          lines: [
            'List touchpoints: sign, site, social, receipt, email',
            'Check each: promise, look, voice, facts',
            'Mark each one: OK, minor slip or broken',
            'Rank by how many people see it, and how bad it is',
            'Fix the top three first',
          ],
        },
      },
      {
        lab: {
          title: 'Audit five touchpoints',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen pinned up five SpokeFix touchpoints. Find the slips, and decide which one to fix first.',
          steps: [
            {
              do: 'Read the shop sign and website',
              see: 'Both use the same green and the line "Back in 30." The site lists hours of 8 a.m. to 6 p.m.',
            },
            {
              do: 'Read the social profile',
              see: 'The profile picture is an old blue logo. The bio says "Open 9–5." The last post is from last year.',
            },
            {
              do: 'Read the receipt and the voicemail script',
              see: 'The receipt is fine. The voicemail says: "Your call is important to us. Please hold for the next available associate."',
            },
            {
              do: 'Rank the slips',
              ask: 'Which problem should be fixed first?',
              replies: [
                'The wrong hours on the social profile',
                'The voicemail’s stiff wording',
                'The old blue logo',
              ],
              right: 0,
              why: 'Wrong facts cost real customers a trip to a closed shop. That breaks trust. Old colors and stiff words are slips, but they hurt less.',
            },
            {
              do: 'Plan the fix',
              ask: 'What stops the hours from drifting apart again?',
              replies: [
                'One owner and one master list of facts, checked monthly',
                'Deleting the social profile',
                'A brighter logo',
              ],
              right: 0,
              why: 'Facts drift when nobody owns them. One list, one owner and a regular check keep every touchpoint the same.',
            },
          ],
          record: 'In your own words: why do wrong facts outrank wrong colors in an audit?',
          after: 'Most brand problems are not design problems. They are a wrong phone number or a stale page nobody owns.',
        },
      },
      { say: 'Big companies keep all of this in brand guidelines: logo rules, colors, type, voice and examples. A small business can do it on one page.' },
      { say: 'Check your own work the same way. Before you post anything, read it against the voice chart and the master list of facts.' },
      {
        check: {
          ask: 'A brand’s website says "Free returns" and the receipt says "Returns: store credit only." What kind of slip is this?',
          replies: [
            'A broken fact that can mislead customers',
            'A small difference in tone',
            'A design choice with no effect',
          ],
          right: 0,
          why: 'Two touchpoints promise different things. A customer who trusted the site feels misled. Fix the policy, then fix both places.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between brand voice and tone?',
          look: ['voice', 'tone', 'same', 'moment'],
          model: 'Voice is the brand’s personality, and it stays the same everywhere. Tone adjusts to the moment: lighter in a promotion, calmer and more serious when a customer is upset.',
        },
      },
      { pause: PAUSE },
      { say: 'Run an audit every few months. Touchpoints multiply, and each new one is a place for the promise to slip.' },
      { say: 'Next time we practice the sales conversation out loud: discovery questions and objections, with the mistakes people really make.' },
    ],
    recap: [
      'Voice is the brand’s steady personality; tone shifts with the moment.',
      'A "this, not that" chart makes a voice usable by anyone who writes for the brand.',
      'A consistency audit lists every touchpoint and checks promise, look, voice and facts.',
      'Fix wrong facts first, and give each fact one owner and one master list.',
    ],
    words: [
      { term: 'brand voice', means: 'the steady personality in a brand’s words' },
      { term: 'tone', means: 'how the voice adjusts to the moment and the reader’s mood' },
      { term: 'touchpoint', means: 'any place a customer meets the brand' },
      { term: 'brand guidelines', means: 'a document of a brand’s logo, colors, type, voice and examples' },
      { term: 'consistency audit', means: 'a check of every touchpoint for promise, look, voice and facts' },
    ],
    homework: {
      deed: 'Audit five touchpoints of a local brand and rank the fixes',
      how: '1. Pick a local business or club you can see online and in person.\n2. List five touchpoints, such as its sign, website, map listing, social page and a receipt.\n3. For each, note the promise, look, voice and facts (hours, prices, address).\n4. Mark each OK, minor slip or broken.\n5. Write the top three fixes in order on one page. If you know the owner, you may offer it to them as a friendly note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mkt304-7',
    title: 'Practice: discovery and objections, out loud',
    minutes: 14,
    goals: [
      'Turn closed and leading questions into open discovery questions',
      'Handle a price objection without cutting the price',
      'Show with numbers what a discount really costs',
    ],
    steps: [
      {
        say: 'In lesson three you learned the shape of a call and SPIN questions. Today you practice them, because selling is learned by doing, not by reading.',
        board: {
          title: 'MKT 304 · Lesson 7: Calls, out loud',
          lines: [
            'Fix weak questions',
            'Practice a call at the table',
            'Price objections, and the cost of a discount',
            'Catch your own mistakes with a call review',
          ],
        },
      },
      {
        say: 'Here are the mistakes I hear most from new sellers. Every one of them makes the buyer talk less, and you learn less.',
        board: {
          title: 'Common call mistakes',
          lines: [
            'Closed questions: "Do you have problems with X?"',
            'Leading questions: "Wouldn’t you agree that…"',
            'Pitching in the first two minutes',
            'Answering your own question before they do',
            'Talking more than the buyer',
          ],
        },
      },
      { say: 'A closed question gets yes or no. An open one starts with what, how or tell me about. Open questions let the buyer teach you.' },
      { say: 'A leading question tells the buyer what to think. They may agree to be polite, and you walk away with a yes that means nothing.' },
      {
        say: 'Here is how to fix weak questions. Keep the topic, change the shape, and point it at something that already happened.',
        board: {
          title: 'Fixing weak questions',
          lines: [
            'Closed: "Is scheduling hard?"',
            'Open: "How do you build next week’s schedule?"',
            'Leading: "Wouldn’t faster be better?"',
            'Open: "What happens when a shift goes unfilled?"',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best open discovery question for a gym owner?',
          replies: [
            'Do you have trouble keeping members?',
            'Wouldn’t you agree our app would keep more members?',
            'Tell me what happened the last time a member quit.',
          ],
          right: 2,
          why: 'It is open and asks about a real past event, so you hear the real story. The first is closed, and the second is leading and a pitch.',
        },
      },
      {
        lab: {
          title: 'A practice call with a café owner',
          at: 0,
          intro: 'Come to the demonstration table. I will play a café owner. You sell a simple online ordering tool. Choose each move.',
          steps: [
            {
              do: 'Open the call',
              ask: 'Which opening is best?',
              replies: [
                'Thanks for 15 minutes. May I ask about how orders work today?',
                'Our tool is the best on the market. Let me show you.',
                'Are you ready to buy today?',
              ],
              right: 0,
              why: 'It thanks her, sets the time and asks permission to ask. That makes the call about her, not your product.',
            },
            {
              do: 'Listen to her',
              see: 'She says: "At lunch the phone rings nonstop. My staff miss calls, and some orders come out wrong."',
            },
            {
              do: 'Ask an implication question',
              ask: 'What should you ask next?',
              replies: [
                'Roughly how many lunch orders do you think you lose each week?',
                'Would you like to see a demo?',
                'Do you use a phone?',
              ],
              right: 0,
              why: 'It asks what the problem costs her. She now says about 20 orders at $12, or $240 a week. The cost is real to her, in her own numbers.',
            },
            {
              do: 'Hear the objection',
              see: 'You propose the tool at $79 a month. She frowns: "That is a lot for a small café."',
            },
            {
              do: 'Answer it',
              ask: 'What is the best answer?',
              replies: [
                'Fair. Earlier you said about $240 a week is lost. How does $79 a month compare?',
                'Fine, I can do it for $39.',
                'The price goes up tomorrow.',
              ],
              right: 0,
              why: 'You acknowledge her and use her own numbers. No discount and no fake deadline: the value speaks, and the choice is hers.',
            },
          ],
          record: 'In your own words: why did her own number answer the price objection better than a discount?',
          after: 'You never argued. You asked, listened and gave her own words back. That is the whole method.',
        },
      },
      { say: 'Why not just discount? Because a discount comes straight out of your margin, and you must sell far more to earn the same money.' },
      {
        say: 'Here is the rule. To keep the same gross profit after a discount, the units you need grow like this.',
        board: {
          title: 'What a discount really costs',
          lines: [
            'Margin: share of the price left after costs',
            'New units ÷ old units = margin ÷ (margin − discount)',
            'Example: 50% margin, 10% off',
            '0.50 ÷ 0.40 = 1.25, so 25% more units to break even',
          ],
        },
      },
      {
        solve: {
          title: 'How many more sales after a discount?',
          prompt: 'A product sells for $100 and costs $60 to make, so the margin is 40%. You offer 20% off. By what percent must the number of units sold rise just to earn the same gross profit?',
          answer: 100,
          unit: '%',
          hints: [
            'Before: each unit earns $100 − $60 = $40. After 20% off it sells for $80, so it earns $80 − $60 = $20.',
            'Each unit now earns half as much, so you need twice the units. Twice is 100% more.',
          ],
          solution: 'Profit per unit falls from $40 to $20. To earn the same total, you need $40 ÷ $20 = 2 times the units, which is a 100% increase. By the rule: 0.40 ÷ (0.40 − 0.20) = 2.',
          after: 'Twice the sales for the same money. That is why good sellers defend the value before they touch the price.',
        },
      },
      { say: 'When you do give something, trade it. "I can take 10% off if you sign for a year" gets something back. A free discount just teaches them to ask.' },
      { say: 'After each practice call, review it. A recording helps, but record only with the other person’s permission.' },
      { say: 'In the U.S., some states require everyone on a call to agree before it is recorded. Ask first, every time, and check your state.' },
      {
        check: {
          ask: 'After a practice call, which review question helps you improve most?',
          replies: [
            'Did I talk less than the buyer, and did I learn what the problem costs?',
            'Did I say the product’s name enough times?',
            'Did I finish my whole script?',
          ],
          right: 0,
          why: 'Listening time and the cost of the problem are the two things that make discovery work. A script finished at speed usually means you talked too much.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is trading a discount for something better than simply giving one?',
          look: ['margin', 'value', 'trade', 'price'],
          model: 'A discount cuts the margin, so you must sell much more to earn the same. Trading it, for a longer contract or a quicker decision, gets value back and shows the price is not arbitrary.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice with a friend this week. Ten minutes of out-loud practice beats an hour of reading about selling.' },
      { say: 'Next time: the numbers behind a sales team, a pipeline and a forecast, and how to check that the forecast is honest.' },
    ],
    recap: [
      'Open questions (what, how, tell me about) beat closed and leading ones. Ask about real past events.',
      'Let the buyer name the cost of the problem in their own numbers, and use those numbers when they object.',
      'To keep the same profit after a discount: new units ÷ old units = margin ÷ (margin − discount).',
      'If you give a concession, trade it for something. Review every practice call, and record only with consent.',
    ],
    words: [
      { term: 'open question', means: 'a question that cannot be answered yes or no, such as "tell me about…"' },
      { term: 'leading question', means: 'a question that pushes the buyer toward the answer you want' },
      { term: 'gross margin', means: 'the share of the price left after the direct cost of the product' },
      { term: 'concession', means: 'something given up in a negotiation, such as a discount' },
      { term: 'call review', means: 'going back over a sales call to find what to do better' },
    ],
    homework: {
      deed: 'Run a 10-minute practice sales call and write a review',
      how: '1. Ask a friend or family member to play a buyer with a real problem, such as a club that needs more members.\n2. Write five open discovery questions first, including one about what the problem costs.\n3. Run a 10-minute call. Ask them to raise one price objection.\n4. Afterward, write a short review: who talked more, what cost they named, and how you answered the objection.\n5. Write one thing to do differently next time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mkt304-8',
    title: 'Practice: reading a pipeline and a forecast',
    minutes: 13,
    goals: [
      'Work out win rate, average deal size and a weighted pipeline',
      'Spot a stale or padded pipeline',
      'Write an honest forecast note to a manager',
    ],
    steps: [
      {
        say: 'In lesson three you counted leads, calls and sales. Real teams track every open deal in a pipeline, and each week someone asks: what will close?',
        board: {
          title: 'MKT 304 · Lesson 8: Pipeline practice',
          lines: [
            'Pipeline: every open deal, with a stage',
            'Win rate and average deal size',
            'Weighted pipeline: value × chance to close',
            'Checking it: stale deals and wishful stages',
          ],
        },
      },
      {
        say: 'Three numbers describe a seller’s results. Learn to work them out quickly, and they will tell you where to spend your time.',
        board: {
          title: 'Three sales numbers',
          lines: [
            'Win rate = deals won ÷ deals closed (won + lost)',
            'Average deal size = revenue won ÷ deals won',
            'Sales cycle = average days from first call to close',
          ],
        },
      },
      {
        solve: {
          title: 'Win rate',
          prompt: 'Last quarter you closed 40 deals: 10 won and 30 lost. Another 15 are still open. What is your win rate, in percent?',
          answer: 25,
          unit: '%',
          hints: [
            'Win rate uses only deals that are finished, won or lost. Leave the open ones out.',
            '10 ÷ 40 = 0.25.',
          ],
          solution: 'Win rate = won ÷ (won + lost) = 10 ÷ 40 = 0.25, or 25%. The 15 open deals are not counted until they finish.',
          after: 'Counting open deals as losses is a common mistake. It makes you look worse than you are.',
        },
      },
      {
        say: 'A weighted pipeline multiplies each deal’s value by the chance that its stage usually closes. Add them up, and you have a forecast.',
        board: {
          title: 'A weighted pipeline',
          lines: [
            'Proposal sent: $10,000 × 50% = $5,000',
            'Demo done: $8,000 × 25% = $2,000',
            'First call: $20,000 × 10% = $2,000',
            'Weighted total: $9,000',
          ],
        },
      },
      { say: 'The percentages should come from your team’s own history: of deals that reached this stage before, how many closed? Not from hope.' },
      { say: 'A new business has no history yet. Then start with cautious guesses, write them down, and replace them with real rates after a few months.' },
      {
        check: {
          ask: 'A deal worth $30,000 sits at a stage that closes 20% of the time. What does it add to the weighted pipeline?',
          replies: ['$30,000', '$6,000', '$3,000', '$20,000'],
          right: 1,
          why: '$30,000 × 0.20 = $6,000. Counting the full $30,000 is the mistake that makes forecasts too rosy.',
        },
      },
      {
        solve: {
          title: 'Weight a small pipeline',
          prompt: 'Your open deals: $12,000 at "negotiation" (closes 60% of the time), $5,000 at "proposal" (40%) and $25,000 at "first call" (10%). What is the weighted pipeline in dollars?',
          answer: 11700,
          unit: 'dollars',
          hints: [
            'Multiply each deal by its chance: 12,000 × 0.60, 5,000 × 0.40 and 25,000 × 0.10.',
            'That is 7,200 + 2,000 + 2,500.',
          ],
          solution: '12,000 × 0.60 = 7,200. 5,000 × 0.40 = 2,000. 25,000 × 0.10 = 2,500. Total = $11,700.',
          after: 'Notice that the biggest deal adds the least. Early-stage deals are mostly hope.',
        },
      },
      {
        say: 'Now check the pipeline the way a good manager does. These are the signs that it is padded or stale.',
        board: {
          title: 'Checking a pipeline',
          lines: [
            'No contact with the buyer in 30+ days',
            'Close date pushed back again and again',
            'Stage moved up without a real buyer action',
            'Deal far older than your usual sales cycle',
          ],
        },
      },
      { say: 'A stage should move only when the buyer does something: books a demo, asks for a price, brings in the boss. Not when the seller feels good.' },
      { say: 'Most teams keep the pipeline in a CRM, a customer relationship management system. A spreadsheet works fine while it is small.' },
      {
        check: {
          ask: 'A deal has had its close date pushed back four times, and the buyer has not replied in six weeks. What should you do?',
          replies: [
            'Keep it at its stage, since it might still close',
            'Ask the buyer directly if it is still a priority, and mark it at risk or lost',
            'Move it to a later stage to keep the forecast high',
          ],
          right: 1,
          why: 'An honest pipeline is worth more than a big one. Ask plainly, and if there is no real sign, mark it so the forecast is true.',
        },
      },
      { say: 'Forecasts go to managers, and they plan hiring and inventory on them. A forecast that is always rosy is soon ignored, and so is its author.' },
      { say: 'A good forecast note is short: the weighted number first, then the deal most at risk, then what you will do and by when.' },
      {
        code: {
          title: 'An honest forecast note',
          kind: 'write',
          prompt: 'Write a short note to your sales manager giving your forecast for the month. Use the weighted total of $11,700, name one deal at risk and say what you will do about it.',
          starter: 'Hi! Everything is looking great this month, we should crush it!!',
          tests: [
            { name: 'Gives the weighted number', uses: '11,?700' },
            { name: 'Names a risk', uses: '\\brisk|stalled|no reply|not replied|pushed', flags: 'i' },
            { name: 'Says what you will do', uses: '\\bI will\\b|\\bI’ll\\b|\\bI\'ll\\b|\\bnext step', flags: 'i' },
            { name: 'No hype', lacks: 'crush|great|amazing|guarantee|!!', flags: 'i' },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Lead with the number and how you got it: the weighted pipeline, not the total of every deal.',
            'Then one sentence on the riskiest deal and why, and one on your next step with a date.',
          ],
          solution: 'Hi Dana, my forecast for this month is $11,700, weighted by stage. The $12,000 deal in negotiation is the one most likely to land; I will send the final terms on Tuesday. The $25,000 first-call deal is at risk: the buyer has not replied in three weeks. I will call once more on Thursday and mark it lost if there is no answer.',
          review: 'Is the number weighted and stated first? Is the risk named honestly? Is there a concrete next step with a day?',
          after: 'Managers trust the seller who flags risk early. That trust is worth more than one big month.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write the formulas for win rate, average deal size and a weighted pipeline, each with a small example.',
          example: 'Win rate = won ÷ (won + lost). 6 won, 14 lost: 6 ÷ 20 = 30%.',
        },
      },
      { pause: PAUSE },
      { say: 'Check your own pipeline every Friday. Ten minutes: update stages, fix close dates, and mark anything with no buyer action as at risk.' },
      { say: 'That ends practice. Next unit you go on the job: real cases, real tools and the rules that people paid to do this work must follow.' },
    ],
    recap: [
      'Win rate = won ÷ (won + lost); average deal size = revenue won ÷ deals won; the sales cycle is days from first call to close.',
      'A weighted pipeline multiplies each deal’s value by its stage’s chance to close, using your team’s own history.',
      'Check for padding: no contact in 30+ days, close dates pushed again and again, stages moved without a buyer action.',
      'Give a manager the weighted number, the main risk and your next step. Honest forecasts earn trust.',
    ],
    words: [
      { term: 'pipeline', means: 'all of a seller’s open deals, each at a stage' },
      { term: 'win rate', means: 'deals won divided by deals closed, won plus lost' },
      { term: 'average deal size', means: 'revenue won divided by the number of deals won' },
      { term: 'sales cycle', means: 'the usual time from first contact to a closed deal' },
      { term: 'weighted pipeline', means: 'the sum of each deal’s value times its chance to close' },
      { term: 'forecast', means: 'an estimate of the sales that will close in a period' },
    ],
    homework: {
      deed: 'Build a 6-deal pipeline sheet with a weighted forecast',
      how: '1. Open a free spreadsheet, such as Google Sheets.\n2. Make columns: deal, value, stage, chance to close, last contact date, weighted value.\n3. Invent six deals for a made-up business, or use a real club fundraiser’s sponsors.\n4. Write a formula for weighted value (value × chance) and a total at the bottom.\n5. Mark any deal with no contact in 30 days as at risk, and write a three-sentence forecast note under the table.',
      link: 'https://support.google.com/docs/answer/46977',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mkt304-9',
    title: 'On the job: a brand health check for a client',
    minutes: 14,
    goals: [
      'Run a brand health check with the measures agencies use',
      'Work out a Net Promoter Score from survey answers',
      'Tell a client what the data says, even when they want something else',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the work as people are paid to do it. Each lesson is a real kind of case, with the tools and rules of the trade.',
        board: {
          title: 'MKT 304 · Lesson 9: A brand health check',
          lines: [
            'The client: a bakery with four shops',
            'The request: "We need a new logo."',
            'The job: find out what is really wrong',
            'The result: a one-page findings memo',
          ],
        },
      },
      { say: 'Here is the case. A family bakery with four shops calls an agency. Sales have been flat for a year. The owner says: "Our logo looks old. Fix it."' },
      { say: 'A good agency does not start drawing. It runs a brand health check first, because a new logo only helps if the logo is the problem.' },
      {
        say: 'A brand health check follows people down a funnel, from knowing the name to recommending it. Each step is a survey question.',
        board: {
          title: 'The brand funnel',
          lines: [
            'Unaided awareness: "Name bakeries in this town."',
            'Aided awareness: "Have you heard of Rise & Co.?"',
            'Consideration: "Would you think of buying there?"',
            'Purchase: "Have you bought there in 3 months?"',
            'Loyalty: "How likely are you to recommend it?"',
          ],
        },
      },
      { say: 'Unaided means they name you with no help. Aided means they recognize you when shown. The gap between them says how top-of-mind you are.' },
      { say: 'Ask only people in the market: here, adults who live near the shops and buy bread or pastry. Asking anyone at all blurs the numbers.' },
      {
        say: 'The last question is the Net Promoter Score, created by Fred Reichheld at Bain in 2003. It is simple and very widely used.',
        board: {
          title: 'Net Promoter Score (NPS)',
          lines: [
            '"How likely are you to recommend us?" 0–10',
            'Promoters: 9–10 · Passives: 7–8 · Detractors: 0–6',
            'NPS = % promoters − % detractors',
            'It runs from −100 to +100',
          ],
        },
      },
      {
        solve: {
          title: 'The bakery’s NPS',
          prompt: '200 recent customers answered the recommend question. 90 gave 9 or 10, 70 gave 7 or 8, and 40 gave 0 to 6. What is the Net Promoter Score?',
          answer: 25,
          hints: [
            'Promoters are 90 of 200, which is 45%. Detractors are 40 of 200.',
            '40 of 200 is 20%. Subtract: 45 − 20.',
          ],
          solution: 'Promoters = 90 ÷ 200 = 45%. Detractors = 40 ÷ 200 = 20%. NPS = 45 − 20 = +25. Passives count in the total but not in the score.',
          after: 'A score of +25 says people who buy there mostly like it. So why are sales flat? The funnel will tell us.',
        },
      },
      {
        lab: {
          title: 'Read the bakery’s survey',
          at: 2,
          intro: 'Come to the focus-group table. Kofi surveyed 400 adults who live near the shops. Read the funnel with him and find the leak.',
          steps: [
            {
              do: 'Read the awareness numbers',
              see: 'Unaided awareness is 12%. Aided awareness is 70%. Most people know the name when shown it, but few think of it on their own.',
            },
            {
              do: 'Read the rest of the funnel',
              see: 'Of those aware, 60% would consider it. Of those, 55% bought in the last three months. Loyalty is strong: NPS +25.',
            },
            {
              do: 'Find the leak',
              ask: 'Where is the biggest problem?',
              replies: [
                'Few people think of the bakery unprompted',
                'Customers dislike the bread',
                'People who consider it rarely buy',
              ],
              right: 0,
              why: 'Aided awareness and loyalty are healthy. The weak point is that the name does not come to mind when people decide where to buy.',
            },
            {
              do: 'Read the open answers',
              see: 'Several people wrote: "I forget it is there." "The shops are tucked behind the bank." Nobody mentioned the logo.',
            },
            {
              do: 'Choose the advice',
              ask: 'What should the agency recommend first?',
              replies: [
                'Raise everyday visibility: signs, map listings, local posts',
                'A full new logo and packaging',
                'Cut prices by 20%',
              ],
              right: 0,
              why: 'The data says people like it but forget it. Visibility fixes that more cheaply than a redesign. The logo can wait until the data points to it.',
            },
          ],
          record: 'In your own words: how did the funnel show the logo was not the main problem?',
          after: 'The owner asked for a logo. The data asked for visibility. Your job is to bring the data, politely and clearly.',
        },
      },
      {
        check: {
          ask: 'The owner still wants a new logo. What is the professional response?',
          replies: [
            'Do the logo quietly and say nothing about the data',
            'Show the findings, recommend visibility first, and let the owner decide',
            'Refuse to work with the owner',
          ],
          right: 1,
          why: 'You owe the client your honest advice and the evidence. It is their money and their choice, so present the data, recommend, and respect the decision.',
        },
      },
      { say: 'The tools are common ones. Surveys run on Google Forms, SurveyMonkey or Qualtrics. Reviews come from Google and Yelp. Sales come from the register.' },
      { say: 'Survey ethics matter. Tell people what the survey is for, keep answers anonymous where you promised, and never pay only for positive answers.' },
      {
        say: 'Then you write it up. A findings memo leads with the answer. A busy owner reads the first lines and maybe nothing else.',
        board: {
          title: 'The findings memo',
          lines: [
            'The answer first: what is wrong, in one sentence',
            'Three key numbers, each with what it means',
            'One recommendation, its cost and its first step',
            'How we will know it worked, and when we check',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the bakery memo?',
          replies: [
            'This memo describes our survey method in detail.',
            'People like your bakery but forget it exists; fix visibility before the logo.',
            'We surveyed 400 adults on 12 questions over two weeks.',
          ],
          right: 1,
          why: 'It gives the finding and the advice at once. Method matters, but it goes lower down, for anyone who wants to check it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why run a brand health check before redesigning a logo?',
          look: ['awareness', 'problem', 'data', 'funnel'],
          model: 'A redesign is expensive and only helps if looks are the problem. The funnel shows where people drop off, such as low awareness or poor loyalty, so you spend money on the real cause.',
        },
      },
      { pause: PAUSE },
      { say: 'Run the same survey again in six months, with the same questions. Tracking is only useful if you compare like with like.' },
      { say: 'Small samples wobble. With a few hundred answers, a change of two or three points may be noise, so look for steady trends.' },
      { say: 'Next time we leave the agency and sit at a sales desk: a day in the CRM, qualifying leads and following up.' },
    ],
    recap: [
      'A brand health check follows the funnel: unaided and aided awareness, consideration, purchase and loyalty.',
      'NPS = % promoters (9–10) − % detractors (0–6). It runs from −100 to +100.',
      'Find the biggest leak in the funnel before choosing a fix. The client’s request is not always the client’s problem.',
      'Write a findings memo that leads with the answer, three numbers, one recommendation and how success will be measured.',
    ],
    words: [
      { term: 'brand health check', means: 'a survey and review of how well a brand is known, considered, bought and liked' },
      { term: 'unaided awareness', means: 'the share of people who name a brand with no prompting' },
      { term: 'aided awareness', means: 'the share who recognize a brand when shown or told its name' },
      { term: 'Net Promoter Score', means: 'percent of promoters (9–10) minus percent of detractors (0–6)' },
      { term: 'brand tracking', means: 'repeating the same brand survey over time to see change' },
      { term: 'findings memo', means: 'a short report that leads with the answer, the key numbers and one recommendation' },
    ],
    homework: {
      deed: 'Run a five-question brand survey and write a findings memo',
      how: '1. Pick a local brand, your club or your own side project.\n2. Build a free five-question survey in Google Forms: unaided awareness, aided awareness, consideration, recent purchase and the 0–10 recommend question.\n3. Send it to at least 10 people who would welcome it. Say what it is for and keep it anonymous.\n4. Work out the NPS and find the biggest drop in the funnel.\n5. Write a half-page findings memo that leads with the answer.',
      link: 'https://support.google.com/docs/answer/6281888',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mkt304-10',
    title: 'On the job: a day at a sales desk',
    minutes: 14,
    goals: [
      'Qualify leads with BANT and keep the CRM up to date',
      'Write a follow-up email that recaps a call and sets a next step',
      'Follow the U.S. rules for sales email and calls',
    ],
    steps: [
      {
        say: 'Today you start a new job as a sales rep at a company that sells scheduling software to small clinics and salons. Let me show you the desk.',
        board: {
          title: 'MKT 304 · Lesson 10: A day at a sales desk',
          lines: [
            'Morning: work the CRM, qualify new leads',
            'Midday: calls and demos',
            'Afternoon: follow-ups and notes',
            'Always: the rules for email and calls',
          ],
        },
      },
      {
        say: 'Most B2B sales teams split the work. One person finds and qualifies leads; another runs demos and closes; another keeps customers happy.',
        board: {
          title: 'Common sales roles',
          lines: [
            'SDR or BDR: finds and qualifies leads, books meetings',
            'Account executive (AE): runs demos, closes deals',
            'Account manager or CSM: keeps and grows customers',
            'All of them live in the CRM',
          ],
        },
      },
      { say: 'The CRM, such as Salesforce or HubSpot, holds every contact, deal, call and email. If it is not in the CRM, as sales managers say, it did not happen.' },
      { say: 'Your first job each morning is qualifying: deciding which leads are worth an account executive’s time. A classic checklist, from IBM, is BANT.' },
      {
        say: 'Teams use other lists too, such as MEDDIC for big deals. They all ask the same thing: is there a real buyer with a real reason to act?',
        board: {
          title: 'Qualifying with BANT',
          lines: [
            'Budget: can they pay for it?',
            'Authority: who decides, and are we talking to them?',
            'Need: is the problem real and important?',
            'Timeline: when do they need it solved?',
          ],
        },
      },
      {
        lab: {
          title: 'Qualify three leads',
          at: 0,
          intro: 'Come to the demonstration table. Three new leads came in overnight. Read each record and decide what to do.',
          steps: [
            {
              do: 'Read lead 1',
              see: 'A salon owner with six chairs filled out the demo form. She wrote: "Double bookings every week. Need something before our busy season in May."',
            },
            {
              do: 'Judge lead 1',
              ask: 'What should you do with lead 1?',
              replies: [
                'Call today: she is the owner, with a clear need and a timeline',
                'Send a newsletter and wait',
                'Mark it lost',
              ],
              right: 0,
              why: 'Authority, need and timeline are all clear. Budget is the only unknown, and a short call can settle it. This is a hot lead.',
            },
            {
              do: 'Read lead 2',
              see: 'A student downloaded a guide for a class project. No business, no budget, no plan to buy.',
            },
            {
              do: 'Judge lead 2',
              ask: 'What is the right status for lead 2?',
              replies: [
                'Not a sales lead: thank them, and do not chase',
                'Call five times this week',
                'Pass it to an account executive',
              ],
              right: 0,
              why: 'There is no need or budget. Chasing wastes your time and annoys them. Mark it honestly in the CRM so nobody else chases it.',
            },
            {
              do: 'Read lead 3',
              see: 'A front-desk worker at a large clinic asks for pricing. She says the office manager makes all software decisions.',
            },
            {
              do: 'Judge lead 3',
              ask: 'What is the best next step for lead 3?',
              replies: [
                'Ask her to help set up a short call that includes the office manager',
                'Close the deal with her today',
                'Ignore it, since she cannot decide',
              ],
              right: 0,
              why: 'She has the need but not the authority. She can be your guide inside. Ask kindly to bring in the person who decides.',
            },
          ],
          record: 'In your own words: which BANT letter was missing for each lead, and what did that change?',
          after: 'Qualifying is respect: you spend time where you can help, and you leave alone the people you cannot.',
        },
      },
      { say: 'After every call, write a short note in the CRM: what you learned, the next step and its date. Your future self and your team will thank you.' },
      { say: 'Write facts, not feelings. "She seemed keen" helps nobody. "Four double bookings a week, decides by April" helps everyone.' },
      {
        check: {
          ask: 'Which CRM note is most useful?',
          replies: [
            'Good call, she seemed interested.',
            'Owner, 6 chairs. ~4 double bookings a week. Busy season May. Demo booked Tue 10am.',
            'Talked for a while about her salon.',
          ],
          right: 1,
          why: 'It records facts, the cost of the problem, the timeline and a dated next step. Anyone on the team could pick it up from there.',
        },
      },
      {
        say: 'Now the rules. In the U.S., commercial email falls under the CAN-SPAM Act, and it applies to business-to-business email too.',
        board: {
          title: 'U.S. rules for sales email and calls',
          lines: [
            'CAN-SPAM: honest From line and subject line',
            'Include a real postal address and a way to opt out',
            'Honor opt-outs within 10 business days',
            'Calls to consumers: check the Do Not Call Registry',
            'Other countries differ: the EU has GDPR',
          ],
        },
      },
      { say: 'Calls and texts to consumers have their own rules, from the TCPA and the National Do Not Call Registry. Your employer should train you on them.' },
      {
        check: {
          ask: 'A prospect replies "Please stop emailing me." What must you do?',
          replies: [
            'Wait a month and try a new subject line',
            'Stop, and mark them as opted out so nobody else emails them',
            'Ask a colleague to email them instead',
          ],
          right: 1,
          why: 'Under CAN-SPAM you must honor opt-outs, within 10 business days at most. Marking it in the CRM stops your whole team, which is what the law and decency require.',
        },
      },
      { say: 'Keep the data safe too. Customer details in a CRM are private. Share them only with people who need them for the work.' },
      { say: 'The most important email of the day is the follow-up after a call. Send it the same day. It shows you listened, and it sets the next step.' },
      {
        code: {
          title: 'A follow-up after a discovery call',
          kind: 'write',
          prompt: 'Write the follow-up email to the salon owner after your call. Recap her problem in her words, say what you will show, and confirm the demo time.',
          starter: 'Hi, just checking in to touch base and see if you had any questions about our product. Let me know!',
          tests: [
            { name: 'Recaps her problem', uses: 'double.?book', flags: 'i' },
            { name: 'Mentions her deadline', uses: '\\bMay\\b' },
            { name: 'Confirms a day and time', uses: '(Mon|Tue|Wed|Thu|Fri)[a-z]*.{0,20}\\d', flags: 'i' },
            { name: 'No empty filler', lacks: 'touch base|just checking in|circle back|synergy', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Start by thanking her, then repeat the problem in her words: double bookings every week, before the May rush.',
            'Then say what the demo will show, confirm the day and time, and ask if anyone else should join.',
          ],
          solution: 'Hi Maria,\n\nThank you for the time today. You said double bookings happen about four times a week, and you want them gone before the busy season in May.\n\nOn Tuesday at 10 a.m. I will show you how online booking blocks a chair once it is taken, and how reminders cut no-shows. It takes 20 minutes.\n\nShould anyone else who books appointments join us?\n\nBest,\nSam',
          review: 'Does it use the buyer’s own words and numbers? Is the next step clear with a day and time? Is it short and free of filler?',
          after: 'A recap like that often gets forwarded to the boss. Write it so it can be.',
        },
      },
      {
        note: {
          prompt: 'Write the four BANT questions in your own words, as you would really ask them on a call.',
          example: 'Need: "What happens today when two clients book the same chair?"',
        },
      },
      { pause: PAUSE },
      { say: 'Selling well is mostly honest, organized follow-through. The CRM, the notes and the same-day email are where deals are really won.' },
      { say: 'Next time: what you may and may not claim. Ads, reviews, influencers and trademarks, and the rules behind them.' },
    ],
    recap: [
      'SDRs qualify leads and book meetings; account executives run demos and close; account managers keep customers.',
      'BANT asks about budget, authority, need and timeline. Qualifying means spending time where you can really help.',
      'Write a factual CRM note after every call, with a dated next step, and send a recap email the same day.',
      'In the U.S., CAN-SPAM covers sales email: honest headers, a postal address, opt-outs honored. Check the Do Not Call Registry for consumer calls.',
    ],
    words: [
      { term: 'CRM', means: 'customer relationship management software that records contacts, deals and activity' },
      { term: 'SDR', means: 'sales development representative: finds and qualifies leads and books meetings' },
      { term: 'account executive', means: 'the seller who runs demos and closes deals' },
      { term: 'BANT', means: 'a qualifying checklist: budget, authority, need, timeline' },
      { term: 'qualified lead', means: 'a lead with a real need, a buyer who can decide and a reason to act' },
      { term: 'CAN-SPAM Act', means: 'the U.S. law setting rules for commercial email' },
    ],
    homework: {
      deed: 'Set up a free CRM sheet and log three real conversations',
      how: '1. Make a free spreadsheet, or sign up for a free CRM tier, such as HubSpot’s.\n2. Add columns: name, organization, need, timeline, who decides, next step, next step date.\n3. Log three real conversations from this week about anything you are working on: a club, a project, a job search.\n4. Write one follow-up email to one of them that recaps what they said and sets a next step, and send it if it helps.\n5. Read the FTC’s CAN-SPAM guide and note three rules.',
      link: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mkt304-11',
    title: 'On the job: claims, reviews and trademarks',
    minutes: 14,
    goals: [
      'Tell puffery from a claim that needs proof',
      'Disclose endorsements and handle reviews within FTC rules',
      'Check a brand name before you fall in love with it',
    ],
    steps: [
      {
        say: 'A brand is a promise, and in the U.S. some promises are also legal statements. Today you review a launch for problems before a lawyer has to.',
        board: {
          title: 'MKT 304 · Lesson 11: Claims and the rules',
          lines: [
            'Claims: truthful, and backed before you make them',
            'Endorsements: disclose any paid connection',
            'Reviews: never fake, buy or bury them',
            'Names: search trademarks first',
          ],
        },
      },
      { say: 'The case: a small skincare brand is about to launch a face cream with ads, influencer posts and a new name. The founder asks you to look it over.' },
      {
        say: 'The Federal Trade Commission, the FTC, says ads must be truthful and not misleading. Objective claims need proof before they run.',
        board: {
          title: 'Puffery or a claim?',
          lines: [
            'Puffery: vague praise nobody can measure',
            '"The loveliest cream you will ever try"',
            'Claim: something that can be proved true or false',
            '"Reduces wrinkles in 14 days": needs real evidence',
          ],
        },
      },
      { say: 'Puffery is usually allowed because no reasonable person treats it as fact. A measurable claim is different: you need evidence first, not after.' },
      {
        check: {
          ask: 'Which line needs evidence before it runs?',
          replies: [
            'A cream that feels like a treat',
            'Clinically proven to cut dryness by 40%',
            'Our favorite thing we make',
          ],
          right: 1,
          why: '"Clinically proven" and "40%" are claims of fact. The FTC expects real studies behind them before the ad runs. The others are opinion or puffery.',
        },
      },
      {
        say: 'Influencers next. The FTC’s Endorsement Guides, updated in 2023, say a material connection to a brand must be disclosed clearly.',
        board: {
          title: 'Endorsements and reviews',
          lines: [
            'Paid, gifted or a relative? Disclose it plainly',
            'Put "Ad" or "Paid partnership" where people see it',
            'Not buried in a pile of hashtags',
            'FTC rule, 2024: no fake or bought reviews',
            'Never hide bad reviews or pay only for good ones',
          ],
        },
      },
      { say: 'The 2024 FTC rule on reviews bans fake reviews, buying reviews that must be positive, and suppressing honest negative ones. Fines can be large.' },
      { say: 'You may ask every customer for an honest review. You may not ask only the happy ones, or reward a review on condition that it is good.' },
      { say: 'Staff and family reviews count too. If an employee or relative posts a review, the connection must be disclosed.' },
      {
        lab: {
          title: 'Review the launch kit',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen pinned up the face cream’s jar, an influencer post and a review email. Find what must change.',
          steps: [
            {
              do: 'Read the jar',
              see: 'The jar says "Glow Jar" and "Dermatologist recommended." The founder admits no dermatologist has ever been asked.',
            },
            {
              do: 'Judge the jar',
              ask: 'What should happen to "Dermatologist recommended"?',
              replies: [
                'Remove it unless real dermatologists really recommend it',
                'Keep it, since it is just puffery',
                'Make the words smaller',
              ],
              right: 0,
              why: 'It is a claim of fact about experts. With no evidence it is deceptive, however small the type. Take it off until it is true and documented.',
            },
            {
              do: 'Read the influencer post',
              see: 'A creator who got $500 and free jars writes: "Obsessed with my new glow!" The tag #ad is the 23rd hashtag, at the very end.',
            },
            {
              do: 'Fix the post',
              ask: 'What is the right fix?',
              replies: [
                'Put a clear disclosure at the start, or use the platform’s paid-partnership label',
                'Remove #ad, since the post is honest',
                'Pay her more so it counts as her own opinion',
              ],
              right: 0,
              why: 'A disclosure must be easy to notice. One tag hidden at the end of many is not. The brand is responsible for making sure creators disclose.',
            },
            {
              do: 'Read the review email',
              see: 'It says: "Leave us a 5-star review and get 20% off your next order!"',
            },
            {
              do: 'Fix the email',
              ask: 'How should the review request read?',
              replies: [
                'Ask for an honest review, with no reward tied to it being positive',
                'Keep it, since discounts are normal',
                'Send it only to customers who never complained',
              ],
              right: 0,
              why: 'A reward conditioned on a 5-star review buys a positive review, which the FTC rule bans. Sending only to happy customers skews reviews too.',
            },
          ],
          record: 'In your own words: what is the difference between asking for a review and buying one?',
          after: 'Three fixes before launch, none of them expensive. Afterward, any one could have cost far more than the launch.',
        },
      },
      {
        say: 'Last, the name. A trademark protects a brand name or logo. Before you print anything, search the free USPTO trademark database.',
        board: {
          title: 'Checking a name in the U.S.',
          lines: [
            'Search the USPTO trademark database, free',
            'Look for similar names in similar goods',
            '™: anyone may use it to claim a mark',
            '®: only after federal registration',
            'For a real launch, hire a trademark lawyer',
          ],
        },
      },
      {
        check: {
          ask: 'The founder has not registered "Glow Jar" with the USPTO. Which symbol may she use on the jar?',
          replies: [
            '® only',
            '™, but not ®',
            'Both ™ and ®',
          ],
          right: 1,
          why: '™ claims a mark without registration. ® may be used only after federal registration; using it before is a misuse that can hurt her rights.',
        },
      },
      { say: 'A search is a first screen, not legal advice. If a similar name shows up in the same kind of product, pick another name, or ask a trademark lawyer.' },
      { say: 'Also check that the web address and social handles are free. A name you cannot own online is hard to build a brand on.' },
      {
        explain: {
          ask: 'In your own words: why must a disclosure on an influencer post be easy to see?',
          look: ['paid', 'connection', 'trust', 'disclose'],
          model: 'Followers weigh a post differently if the creator was paid or given products. If the disclosure is hidden, the post misleads them about why it was made, and the FTC holds the brand responsible.',
        },
      },
      { pause: PAUSE },
      { say: 'These rules are not an obstacle to a brand. They are the brand promise, written into law. Keep them and customers can trust what you say.' },
      { say: 'Next time: a manager hands you a budget and a launch date. You build the plan, brief the team and report the results.' },
    ],
    recap: [
      'Puffery is vague praise; a claim can be proved true or false and needs evidence before it runs.',
      'Disclose any material connection with an endorser clearly, near the start, not buried in hashtags.',
      'The FTC’s 2024 rule bans fake reviews, buying positive reviews and hiding negative ones. Ask everyone for honest reviews.',
      'Search the USPTO database before choosing a name. Use ™ freely, ® only after registration, and see a lawyer for a real launch.',
    ],
    words: [
      { term: 'FTC', means: 'the Federal Trade Commission, the U.S. agency that polices unfair and deceptive ads' },
      { term: 'puffery', means: 'vague, unmeasurable praise that no reasonable person takes as fact' },
      { term: 'substantiation', means: 'the evidence needed to back an objective ad claim before it runs' },
      { term: 'material connection', means: 'a payment, gift or relationship between an endorser and a brand' },
      { term: 'trademark', means: 'a name, logo or sign that identifies whose goods or services they are' },
      { term: 'USPTO', means: 'the U.S. Patent and Trademark Office, which registers trademarks' },
    ],
    homework: {
      deed: 'Audit three real ads for claims and disclosures',
      how: '1. Find three real ads or sponsored posts in your feeds or mail.\n2. For each, list every claim and mark it puffery or a factual claim that needs proof.\n3. Note whether any paid connection is disclosed, and how easy it is to see.\n4. Search one brand name in the free USPTO trademark search and note what you find.\n5. Write half a page on which ad is the most careful and which needs fixing, and why.',
      link: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mkt304-12',
    title: 'On the job: a launch plan for your manager',
    minutes: 14,
    goals: [
      'Turn a manager’s request into a budget split and a timeline',
      'Write a creative brief a designer can work from',
      'Report weekly status in a short, honest email',
    ],
    steps: [
      {
        say: 'Last case of the unit. Your manager sends one line: "We launch the new oat-milk line in eight weeks. You have $24,000. Send me a plan by Friday."',
        board: {
          title: 'MKT 304 · Lesson 12: A launch plan',
          lines: [
            'The request: a launch in 8 weeks, $24,000',
            'Split the budget: brand and activation',
            'Brief the designer',
            'Report status every week',
          ],
        },
      },
      { say: 'Start with the campaign brief from lesson four: the goal, audience, message, channels, budget, timeline, owner and measure. Fill it in first.' },
      { say: 'Then ask your manager one or two questions before Friday. "What does success look like?" saves more time than any plan.' },
      {
        say: 'Next, split the budget. Research by Les Binet and Peter Field found many brands do best with roughly 60% on brand and 40% on activation.',
        board: {
          title: 'Brand and activation',
          lines: [
            'Brand building: broad reach, memorable, slow to pay',
            'Activation: targeted, a call to act now, fast to pay',
            'A common starting point: about 60/40',
            'A short launch may lean more on activation',
            'It is a guide, not a law: test your own',
          ],
        },
      },
      {
        solve: {
          title: 'Split the launch budget',
          prompt: 'You hold back a 10% reserve from the $24,000 budget. You split the rest 60% to brand building and 40% to activation. How many dollars go to activation?',
          answer: 8640,
          unit: 'dollars',
          hints: [
            'First take out the reserve: 10% of $24,000 is $2,400, leaving $21,600.',
            'Activation is 40% of $21,600.',
          ],
          solution: 'Reserve = 0.10 × 24,000 = $2,400. Remaining = $21,600. Activation = 0.40 × 21,600 = $8,640. Brand = $12,960.',
          after: 'Write the split as a table with each line’s owner. Managers approve numbers they can see.',
        },
      },
      {
        say: 'Activation is easy to measure. Return on ad spend, ROAS, is revenue from the ads divided by what the ads cost.',
        board: {
          title: 'Return on ad spend (ROAS)',
          lines: [
            'ROAS = revenue from ads ÷ ad spend',
            '$8,640 of ads bring $25,920 of sales: ROAS 3',
            'Check it against margin: is ROAS 3 profitable?',
            'Brand work pays later; judge it by tracking',
          ],
        },
      },
      {
        check: {
          ask: 'Your activation ads cost $8,640 and brought $25,920 in sales. What is the ROAS?',
          replies: ['0.33', '2', '3', '17,280'],
          right: 2,
          why: 'ROAS = 25,920 ÷ 8,640 = 3, or $3 of sales for each $1 of ads. Whether that is good depends on the product’s margin.',
        },
      },
      { say: 'Now the creative brief. It is the page a designer or agency works from. A weak brief gets weak work, and then you blame the designer.' },
      {
        lab: {
          title: 'Brief the designer',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen will design the launch poster. She reads two briefs and shows you what each would get you.',
          steps: [
            {
              do: 'Read brief A',
              see: 'Brief A: "Make it pop. Young and fresh. Everyone should love it. Due ASAP."',
            },
            {
              do: 'Read brief B',
              see: 'Brief B: "For coffee drinkers 25–40 who want a dairy-free latte that foams. One message: foams like milk. Proof: barista-tested. Poster, 18×24, due May 3."',
            },
            {
              do: 'Compare them',
              ask: 'Why will brief B get better work?',
              replies: [
                'It names the audience, one message, proof, format and date',
                'It is longer',
                'It lets the designer guess',
              ],
              right: 0,
              why: 'A designer can only hit a target they can see. Brief A leaves every choice to guesswork, so the first draft will miss.',
            },
            {
              do: 'Ask Imogen what she needs',
              see: 'She says: "Tell me what NOT to do, too, and send the brand guidelines and logo files with the brief. And one person who signs off, not five."',
            },
          ],
          record: 'In your own words: what are three things a creative brief must give a designer?',
          after: 'One page, one message, one approver. That is how good work ships on time.',
        },
      },
      {
        say: 'Here is the shape of a creative brief. Keep it to one page, and send the brand guidelines and logo files with it.',
        board: {
          title: 'The creative brief',
          lines: [
            'Audience: who, in one line',
            'One message, and the proof behind it',
            'Format, size and where it will run',
            'Must-haves and must-nots',
            'Due date and the one approver',
          ],
        },
      },
      { say: 'Who decides matters as much as what. Name one approver for the creative. Work reviewed by a committee drifts toward saying nothing.' },
      {
        check: {
          ask: 'Five managers each want to approve the launch poster. What should you suggest?',
          replies: [
            'Let all five edit the file directly',
            'One approver signs off, and the others give comments by a set date',
            'Skip approval to save time',
          ],
          right: 1,
          why: 'Everyone can be heard, but one person decides. That keeps the message single-minded and the deadline safe.',
        },
      },
      { say: 'Then build a timeline backward from the launch date, with each task, its owner and a week of slack before the end.' },
      { say: 'Once the work starts, report every week. A good status email is short and shows problems early, when they are still cheap to fix.' },
      {
        code: {
          title: 'A weekly status email',
          kind: 'write',
          prompt: 'Write your week-3 status email to your manager. Say what is done, what is next and one risk with your plan for it. Keep it short.',
          starter: 'Hi! Lots going on, all good, will update soon.',
          tests: [
            { name: 'Says what is done', uses: '\\bdone\\b|\\bfinished\\b|\\bcompleted?\\b', flags: 'i' },
            { name: 'Says what is next', uses: '\\bnext\\b', flags: 'i' },
            { name: 'Names a risk', uses: '\\brisk\\b|\\blate\\b|\\bdelay', flags: 'i' },
            { name: 'Has at least one date or day', uses: '\\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*\\b|\\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\s+\\d', flags: 'i' },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Use three short headings or lines: Done, Next, Risk.',
            'For the risk, say what could go wrong, how likely it is, and what you will do by which day.',
          ],
          solution: 'Hi Priya,\n\nWeek 3 of 8. On budget: $6,100 of $24,000 spent.\n\nDone: the creative brief is approved, and Imogen delivered the first poster draft.\n\nNext: final poster by Thursday; social ads go live next Monday.\n\nRisk: the store displays may arrive a week late. I will confirm with the printer on Wednesday, and if they slip, we shift the in-store launch to May 10.\n\nThanks,\nSam',
          review: 'Can the manager see in ten seconds whether the launch is on track? Is the risk honest, with a plan and a date?',
          after: 'Managers rarely mind a risk raised early. They mind finding it late.',
        },
      },
      {
        note: {
          prompt: 'Write the six lines of a creative brief: audience, one message, proof, format, mandatories and due date, for any product you like.',
          example: 'Audience: runners 30–50. Message: dries in an hour. Proof: lab-tested fabric. Format: Instagram post. Must use the logo. Due June 2.',
        },
      },
      { pause: PAUSE },
      { say: 'After the launch, write the review you learned in lesson four: goal against result, spend against budget, one change for next time.' },
      { say: 'That ends unit three. Next unit, you run one real project of your own, from plan to a finished piece you can show anyone.' },
    ],
    recap: [
      'Start from the campaign brief, and ask the manager what success looks like before you plan.',
      'Split the budget between brand building and activation; about 60/40 is a common starting point. Keep a reserve.',
      'ROAS = revenue from ads ÷ ad spend. Judge it against margin; judge brand work by tracking over time.',
      'A creative brief names audience, one message, proof, format and date, with one approver. Report status weekly: done, next, risk.',
    ],
    words: [
      { term: 'brand building', means: 'broad, memorable work that makes a brand come to mind over time' },
      { term: 'activation', means: 'targeted work that asks people to act now, such as a sale ad' },
      { term: 'ROAS', means: 'return on ad spend: revenue from ads divided by their cost' },
      { term: 'creative brief', means: 'a one-page guide for designers: audience, message, proof, format and due date' },
      { term: 'approver', means: 'the one person who signs off on the work' },
      { term: 'status report', means: 'a short regular update on what is done, what is next and the risks' },
    ],
    homework: {
      deed: 'Write a launch budget table and a creative brief',
      how: '1. Pick a real product or event you care about, or invent a small one.\n2. Give it a budget, such as $2,000. Take out a 10% reserve and split the rest between brand and activation, with a sentence on why.\n3. Make a table: line item, cost, owner, week.\n4. Write a one-page creative brief: audience, one message, proof, format, must-haves, due date, approver.\n5. Ask one friend to read the brief and say back what the poster should say. Fix anything they got wrong.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mkt304-13',
    title: 'Project: plan a brand kit and a pitch',
    minutes: 14,
    goals: [
      'Choose a real offer to brand, with permission if it is not yours',
      'Learn from three real people before writing a word of brand',
      'Write the project plan: deliverables, measures and dates',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one real thing: a brand kit and a sales pitch for a real, small offer. It is yours to keep.',
        board: {
          title: 'MKT 304 · Lesson 13: Plan the project',
          lines: [
            'The project: a brand kit and a pitch',
            'For a real offer: yours, a club’s or a friend’s',
            'Free to make, and tested on real people',
            'This lesson: choose, listen and plan',
          ],
        },
      },
      {
        say: 'Here is what you will have at the end. Each piece uses something from this class, so the project is the whole course in one folder.',
        board: {
          title: 'What you will deliver',
          lines: [
            'A brand promise and a positioning statement',
            'A one-page brand guide: voice, colors, type, logo use',
            'One finished asset: a flyer, a post or a page',
            'A discovery-call script, used on real people',
            'A one-page case study of what you learned',
          ],
        },
      },
      { say: 'Pick an offer you can really reach: your tutoring, a club’s event, a friend’s Etsy shop, a neighbor’s lawn service. Small is good.' },
      { say: 'If it is someone else’s, ask first, and agree on what you may show afterward. Real work for a real person makes the best portfolio piece.' },
      { say: 'Stay out of anything that needs a license, such as health, legal or money advice, and anything you could not promise to deliver.' },
      {
        lab: {
          title: 'Choose a project that will work',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has three students’ project ideas. Help him pick the one that will teach the most.',
          steps: [
            {
              do: 'Read idea A',
              see: 'Idea A: "A new global sneaker brand." No product, no customers to talk to, and a market of giant rivals.',
            },
            {
              do: 'Read idea B',
              see: 'Idea B: "My aunt’s weekend dog-grooming service. She has 15 regular clients and wants more on weekdays. She said yes."',
            },
            {
              do: 'Read idea C',
              see: 'Idea C: "A crypto trading tips channel." It would mean giving people investment advice.',
            },
            {
              do: 'Choose',
              ask: 'Which project is the best choice?',
              replies: [
                'Idea B: real customers, a clear goal and permission',
                'Idea A: it is the most exciting',
                'Idea C: it could make the most money',
              ],
              right: 0,
              why: 'Idea B has real people to talk to and a goal you can check. A is too vague to test, and C would mean giving investment advice, which is not yours to give.',
            },
          ],
          record: 'In your own words: what makes a project small enough to finish and real enough to learn from?',
          after: 'A small, real project beats a grand imaginary one. You learn from customers, and there are none in an idea.',
        },
      },
      { say: 'Before you write a promise, listen. Talk to three people who buy, or might buy, this kind of thing. Use the discovery skills from lesson seven.' },
      {
        say: 'Ask about the past, never "would you". Write down their exact words. Those words will become your positioning and your ads.',
        board: {
          title: 'Three listening conversations',
          lines: [
            '"Tell me about the last time you needed this."',
            '"What did you use, and what was annoying?"',
            '"How did you choose?"',
            '"What almost stopped you?"',
            'Write their exact words',
          ],
        },
      },
      {
        check: {
          ask: 'Which question will teach you the most about a dog groomer’s customers?',
          replies: [
            'Would you use a weekday grooming service?',
            'Tell me about the last time your dog needed grooming. How did it go?',
            'Do you love your dog?',
          ],
          right: 1,
          why: 'It asks about a real past event, so you hear what really happened. "Would you" invites a polite yes that predicts little.',
        },
      },
      {
        say: 'Then write the plan on one page. A project without dates becomes a project without an end.',
        board: {
          title: 'The one-page project plan',
          lines: [
            'Offer, owner and permission',
            'Goal: e.g. 4 of 5 testers repeat the promise',
            'Deliverables and their dates',
            'Who you will test with, and how many',
          ],
        },
      },
      { say: 'Make the measures checkable. "People like it" is a wish. "Four of five testers can say the promise back after five seconds" is a measure.' },
      { say: 'Give each deliverable a date in the next three weeks. Lesson fourteen is the build, fifteen the tests, sixteen the finished kit and case study.' },
      {
        check: {
          ask: 'Which is the best measure for your project?',
          replies: [
            'The brand looks professional',
            'Everyone loves the logo',
            'Three discovery calls held, and four of five testers repeat the promise',
          ],
          right: 2,
          why: 'It has numbers you can count when you are done. The others are opinions nobody can check.',
        },
      },
      {
        code: {
          title: 'Draft the first promise',
          kind: 'write',
          prompt: 'Using what one of your listeners said, write a first brand promise for your project: who it is for, what it gives and the proof, with "because". Add one sentence quoting the customer words you used.',
          starter: 'We offer high-quality services for all your needs.',
          tests: [
            { name: 'Says who it is for', uses: '\\bfor\\b', flags: 'i' },
            { name: 'Gives proof with "because"', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'Quotes a customer', uses: '["“][^"”]{6,}["”]' },
            { name: 'No empty claims', lacks: 'high-quality|all your needs|best|premium|world-class', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Start with the narrow group your listeners belong to, such as dog owners who work weekends.',
            'Then add a sentence like: One owner told me, "Saturdays are impossible, and my dog hates waiting."',
          ],
          solution: 'For dog owners who work weekends, Suds & Pups grooms your dog on a weekday in under two hours because we book only three dogs a day. One owner told me, "Saturdays are impossible, and my dog hates waiting in a crowded shop."',
          review: 'Does the promise come from what a real customer said? Is the audience narrow? Is the proof something a customer could check?',
          after: 'It is a draft. Next lesson you build around it, and in lesson fifteen real people will tell you if it holds.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why talk to customers before you write the brand promise?',
          look: ['words', 'need', 'guess', 'real'],
          model: 'A promise written alone is a guess about what people need. Their own stories show the real need and the words they use for it, so the promise sounds right to them and is about something they care about.',
        },
      },
      { pause: PAUSE },
      { say: 'Make one folder for the project now, on your computer or in a free cloud drive. Everything goes in it, so the case study writes itself later.' },
      { say: 'Next time you build the kit: the positioning statement, the brand guide and one real asset.' },
    ],
    recap: [
      'The project: a brand kit and a sales pitch for a real small offer, made with permission and tested on real people.',
      'Avoid anything that needs a license or that you could not deliver. Small and real beats grand and imaginary.',
      'Listen to three people first: ask about the last time, and write their exact words.',
      'Write a one-page plan with deliverables, dates and measures you can count, and keep everything in one folder.',
    ],
    words: [
      { term: 'deliverable', means: 'a finished piece of work you promised to hand over' },
      { term: 'brand kit', means: 'the set of brand materials: promise, positioning, guide and assets' },
      { term: 'project plan', means: 'a page listing goal, deliverables, dates and measures' },
      { term: 'measure of success', means: 'a number you can check at the end to say whether it worked' },
      { term: 'listening conversation', means: 'a short talk to learn a customer’s past experience before you design anything' },
    ],
    homework: {
      deed: 'Pick your project, talk to three people and write the plan',
      how: '1. Choose a real, small offer: yours, a club’s or a friend’s. Get the owner’s yes if it is not yours.\n2. Have three short listening conversations. Ask about the last time they needed this, and write their exact words.\n3. Write a one-page plan: offer, owner, goal, deliverables with dates, measures and who you will test with.\n4. Write a first brand promise that uses their words.\n5. Make one project folder and save it all there.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mkt304-14',
    title: 'Project: build the brand kit',
    minutes: 14,
    goals: [
      'Write the positioning statement and voice chart for your offer',
      'Make a one-page brand guide with colors that pass a contrast check',
      'Produce one finished asset that keeps the promise',
    ],
    steps: [
      {
        say: 'Today you build. You have the promise and the customers’ words. Now you turn them into a kit someone else could use without you.',
        board: {
          title: 'MKT 304 · Lesson 14: Build the kit',
          lines: [
            'Positioning statement (lesson 5)',
            'Voice chart (lesson 6)',
            'Colors, type and logo use',
            'One finished asset',
          ],
        },
      },
      { say: 'Start with the positioning statement. Use the four-line template, and use your listeners’ words for the need and the alternative.' },
      { say: 'Then the voice chart: three "this, not that" pairs and one sample line. Read the sample aloud. Does it sound like the owner on a good day?' },
      {
        say: 'Now the look. Keep it small. A small business needs two or three colors, one or two typefaces and a few clear rules.',
        board: {
          title: 'The one-page brand guide',
          lines: [
            'Promise and positioning, at the top',
            'Voice: three "this, not that" pairs',
            'Colors: 2–3, written as hex codes, e.g. #1F6F5C',
            'Type: one for headings, one for text',
            'Logo: where it goes, and what never to do with it',
          ],
        },
      },
      { say: 'You do not need to be a designer. Free tools such as Canva or Google Slides are enough for a clean wordmark: the name, set well in one typeface.' },
      { say: 'Colors must be readable by everyone. The web accessibility guidelines, WCAG, ask for a contrast ratio of at least 4.5 to 1 for normal text.' },
      {
        say: 'Large text, about 24 pixels and up, or bold text from about 19 pixels, needs at least 3 to 1. A free contrast checker gives the ratio.',
        board: {
          title: 'Contrast, by the WCAG rules',
          lines: [
            'Normal text: at least 4.5 : 1',
            'Large or bold text: at least 3 : 1',
            'Black on white is 21 : 1, the most there is',
            'Check every text color against its background',
          ],
        },
      },
      {
        lab: {
          title: 'Check the flyer’s colors',
          at: 1,
          intro: 'Come to the mock-up wall. Imogen made a flyer in two color schemes. Check each with the contrast checker on her slate.',
          steps: [
            {
              do: 'Check scheme A',
              see: 'Scheme A: light gray text on a white background. The checker reads 2.3 : 1.',
            },
            {
              do: 'Judge scheme A',
              ask: 'Does scheme A pass for the flyer’s body text?',
              replies: [
                'No: body text needs at least 4.5 : 1',
                'Yes: any ratio above 2 passes',
                'Yes, if the font is pretty',
              ],
              right: 0,
              why: 'Normal text needs 4.5 : 1. At 2.3 : 1 many readers, including people with low vision, will struggle, and on a phone in sunlight almost everyone will.',
            },
            {
              do: 'Check scheme B',
              see: 'Scheme B: white text on the brand’s dark green, #1F6F5C. The checker reads about 6.0 : 1.',
            },
            {
              do: 'Judge scheme B',
              ask: 'What does 6.0 : 1 mean for the flyer?',
              replies: [
                'It passes for normal and large text',
                'It passes for large text only',
                'It fails',
              ],
              right: 0,
              why: '6.0 : 1 is above both 4.5 : 1 and 3 : 1, so it passes for all text sizes. Write the pair into the brand guide so it is reused.',
            },
          ],
          record: 'In your own words: why should a contrast check be a rule in the brand guide, not a matter of taste?',
          after: 'Accessible color is part of keeping a promise to every customer, not just the ones with perfect eyesight.',
        },
      },
      {
        check: {
          ask: 'Your brand’s orange text on white measures 3.2 : 1. Where may you use it?',
          replies: [
            'For body text on the website',
            'For large headings only',
            'Nowhere at all',
          ],
          right: 1,
          why: '3.2 : 1 meets the 3 : 1 minimum for large text but not the 4.5 : 1 for normal text. Use it for big headings, and use a darker color for body text.',
        },
      },
      {
        say: 'Last, one finished asset. Pick the one your listeners would really see: a flyer at the vet, a post where neighbors look, a simple web page.',
        board: {
          title: 'Checklist for your asset',
          lines: [
            'One message: the promise, in customer words',
            'One action: book, call, visit, with how',
            'True facts: price, hours, contact, checked twice',
            'Passes contrast; follows your guide',
          ],
        },
      },
      { say: 'Use only images you have the right to use: your own photos, or free-license ones. Ask before showing anyone’s face or a client’s pet.' },
      { say: 'Before you call it done, check the asset against your own guide, line by line. If the guide and the asset disagree, fix one of them.' },
      {
        check: {
          ask: 'You found a perfect dog photo on a random website. May you use it on the flyer?',
          replies: [
            'Yes, anything online is free to use',
            'Only if you have permission or the license allows it',
            'Yes, if you crop it',
          ],
          right: 1,
          why: 'Photos are protected by copyright from the moment they are taken. Use your own, ask the owner, or use a source whose license allows it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why build a brand guide for a business this small?',
          look: ['consistent', 'others', 'promise', 'same'],
          model: 'Even a small business is seen in many places and by helpers who are not you. A one-page guide keeps the promise, voice and look the same everywhere, without the owner checking every post.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep version one, even if you change it later. Showing how the work improved is the best part of a case study.' },
      { say: 'Next time you test the kit on real people, run real discovery calls, and change what does not work.' },
    ],
    recap: [
      'Write the positioning statement and voice chart from your listeners’ words.',
      'A one-page brand guide: promise and positioning, voice pairs, 2–3 hex colors, 1–2 typefaces and logo rules.',
      'WCAG contrast: at least 4.5 : 1 for normal text and 3 : 1 for large text. Check every text color.',
      'Make one finished asset with one message, one action and true facts, using only images you have the right to use.',
    ],
    words: [
      { term: 'wordmark', means: 'a logo made of the brand name set in a chosen typeface' },
      { term: 'hex code', means: 'a six-character code for an exact screen color, such as #1F6F5C' },
      { term: 'contrast ratio', means: 'how different a text color is from its background, from 1 : 1 to 21 : 1' },
      { term: 'WCAG', means: 'the Web Content Accessibility Guidelines, the common standard for accessible design' },
      { term: 'asset', means: 'a finished piece of brand material, such as a flyer, post or page' },
      { term: 'copyright', means: 'the legal right of a creator to control copies of their work, such as a photo' },
    ],
    homework: {
      deed: 'Make the one-page brand guide and one finished asset',
      how: '1. Write the positioning statement and three voice pairs with one sample line.\n2. Pick 2–3 colors and write their hex codes. Check each text color with a free contrast checker and note the ratios.\n3. Choose one or two free typefaces and make a simple wordmark in Canva or Google Slides.\n4. Put it all on one page as your brand guide.\n5. Make one asset your customers would see, check every fact twice, and save it with the guide in your folder.',
      link: 'https://webaim.org/resources/contrastchecker/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mkt304-15',
    title: 'Project: test it, sell it, improve it',
    minutes: 14,
    goals: [
      'Run a five-second test of your asset with five people',
      'Hold real discovery conversations with your script',
      'Change one thing based on evidence and record why',
    ],
    steps: [
      {
        say: 'You built the kit. Today it meets real people. Nothing you made counts until someone outside your head has seen it.',
        board: {
          title: 'MKT 304 · Lesson 15: Test and improve',
          lines: [
            'Test 1: the five-second test',
            'Test 2: real discovery conversations',
            'Log what happened, as it happened',
            'Change one thing, and say why',
          ],
        },
      },
      {
        say: 'The five-second test comes from usability research. Show your asset for five seconds, hide it, and ask what they remember.',
        board: {
          title: 'The five-second test',
          lines: [
            'Show the asset for 5 seconds, then hide it',
            '"What is this for? Who is it for?"',
            '"What were you asked to do?"',
            'Write their words; do not explain or argue',
            'Five people find most of the big problems',
          ],
        },
      },
      { say: 'Test with people like your customers, not only friends who love you. And never defend the design during the test; just write.' },
      { say: 'Decide before you test what counts as a pass. Your plan said four of five should repeat the promise. Hold yourself to that number.' },
      {
        lab: {
          title: 'Run a five-second test',
          at: 2,
          intro: 'Come to the focus-group table. Kofi has five people ready. Show them the dog-grooming flyer, five seconds each, and log what they say.',
          steps: [
            {
              do: 'Show the flyer five times',
              see: 'Four of five say "dog grooming on weekdays." Only one of five remembers how to book. Two say "I think there was a phone number?"',
            },
            {
              do: 'Read the log',
              ask: 'What is working, and what is not?',
              replies: [
                'The promise lands; the call to action is missed',
                'Nothing is working; start over',
                'The flyer is perfect',
              ],
              right: 0,
              why: 'Four of five got the promise, which meets the goal. But only one knew how to act, so the booking step is the weak point.',
            },
            {
              do: 'Look at the flyer again',
              see: 'The phone number is small, gray and at the very bottom, under a large photo.',
            },
            {
              do: 'Choose one change',
              ask: 'What one change should you test next?',
              replies: [
                'Make the booking line large and high-contrast, near the promise',
                'Change the brand name',
                'Add three more photos',
              ],
              right: 0,
              why: 'Fix the weak point the test found, and change only that, so the next test shows whether it worked.',
            },
          ],
          record: 'In your own words: why change one thing at a time between tests?',
          after: 'Test, change one thing, test again. That loop is how good brands are built, at any size.',
        },
      },
      {
        solve: {
          title: 'Did the change work?',
          prompt: 'Before the change, 1 of 5 testers remembered how to book. After it, a new group of 5 is tested and 4 remember. By how many percentage points did the share rise?',
          answer: 60,
          unit: 'points',
          hints: [
            '1 of 5 is 20%. 4 of 5 is 80%.',
            'Subtract: 80 − 20.',
          ],
          solution: 'Before: 1 ÷ 5 = 20%. After: 4 ÷ 5 = 80%. The rise is 80 − 20 = 60 percentage points.',
          after: 'With five people this is a strong sign, not proof. It is enough to keep the change and move on.',
        },
      },
      { say: 'Use a new group of testers after a change. People who saw version one remember it, and their answers will not be fair to version two.' },
      {
        check: {
          ask: 'You changed the flyer. Who should see version two in the next five-second test?',
          replies: [
            'The same five people as before',
            'Five new people like your customers',
            'Only the owner',
          ],
          right: 1,
          why: 'People who saw version one already know what it says, so they would remember more no matter what. New testers give a fair result.',
        },
      },
      { say: 'Test two is selling. Hold two or three real discovery conversations with possible customers, using your SPIN questions and your promise.' },
      {
        say: 'These are real people, so keep it honest and light. You are learning, not pushing. A "no" with a reason is a great result.',
        board: {
          title: 'Rules for real conversations',
          lines: [
            'Say who you are and why you are asking',
            'Ask permission before any notes or recording',
            'Promise only what the owner has agreed to',
            'Accept "no" politely, and ask why',
          ],
        },
      },
      {
        check: {
          ask: 'A possible customer asks for a discount the owner never agreed to. What do you do?',
          replies: [
            'Agree, to win the sale',
            'Say you will ask the owner, and come back with an answer',
            'Tell them discounts are illegal',
          ],
          right: 1,
          why: 'You may promise only what the owner agreed. Checking first keeps your word and the owner’s trust. A made-up discount breaks both.',
        },
      },
      {
        say: 'Log every test and conversation in one sheet, as it happens. A log is proof the work was real, and the source of your case study.',
        board: {
          title: 'The test log',
          lines: [
            'Date and who (first name or "tester 3")',
            'What you showed or asked',
            'What they said, in their words',
            'What you changed afterward, and why',
          ],
        },
      },
      { say: 'Keep personal details to a minimum. A first name or a number is enough, and delete contact details you no longer need.' },
      {
        code: {
          title: 'The change log entry',
          kind: 'write',
          prompt: 'Write the change log entry for one change you made: what the test showed, with numbers, what you changed and what happened when you tested again.',
          starter: 'I changed some things because it seemed better.',
          tests: [
            { name: 'Gives numbers from a test', count: '\\d', min: 2 },
            { name: 'Says what you changed', uses: '\\bchanged?\\b|\\bmoved\\b|\\bmade\\b|\\breplaced\\b', flags: 'i' },
            { name: 'Says what happened next', uses: '\\bafter\\b|\\bretest|\\bagain\\b|\\bnext test\\b', flags: 'i' },
            { name: 'No vague reasons', lacks: 'seemed better|felt right|just because', flags: 'i' },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Start with the finding: "In the five-second test, only 1 of 5 people remembered how to book."',
            'Then say exactly what you changed, and the result with a new group: "After the change, 4 of 5 did."',
          ],
          solution: 'In the five-second test, only 1 of 5 people remembered how to book. I moved the phone number up next to the promise and made it large, white on dark green. After the change, a new group of 5 was tested, and 4 of 5 remembered how to book.',
          review: 'Does it report what the test found with numbers? Is the change specific? Is the result from a new test, not a guess?',
          after: 'That paragraph is the heart of your case study. It shows you can improve work with evidence.',
        },
      },
      {
        note: {
          prompt: 'What surprised you most in your tests or conversations? Write it down before you forget it.',
          example: 'Two people thought the price was per hour, not per dog. I never thought to say it.',
        },
      },
      { pause: PAUSE },
      { say: 'Give the owner the results too, good and bad. That honesty is the same promise-keeping you have practiced all term.' },
      { say: 'If a test shows the promise itself is wrong, that is a win, not a failure. Better to learn it from five people than from a failed launch.' },
      { say: 'Next time: finish the kit, write the case study and learn to talk about it in an interview.' },
    ],
    recap: [
      'Five-second test: show the asset for five seconds, then ask what it was, who it was for and what to do. Write their words.',
      'Five people find most big problems. Test people like your customers, and use a new group after each change.',
      'Hold real discovery conversations honestly: say why you ask, get consent for notes, promise only what the owner agreed.',
      'Change one thing at a time, log the numbers before and after, and share the results with the owner.',
    ],
    words: [
      { term: 'five-second test', means: 'showing a design briefly, then asking what people remember' },
      { term: 'usability testing', means: 'watching real people use a design to find where it fails' },
      { term: 'change log', means: 'a dated record of what was changed, why and with what result' },
      { term: 'percentage point', means: 'the plain difference between two percentages, such as 20% to 80% is 60 points' },
      { term: 'iteration', means: 'one round of test, change and test again' },
    ],
    homework: {
      deed: 'Test your asset on five people, hold a sales talk, log one change',
      how: '1. Run a five-second test of your asset with five people like your customers. Write what each remembers.\n2. Hold one or two short discovery conversations with possible customers, honestly and with consent for notes.\n3. Log every test and talk in one sheet: date, who, what they said.\n4. Change the one weakest thing, then test it with a new group of five.\n5. Write the change log entry with numbers before and after, and send a short summary to the owner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mkt304-16',
    title: 'Project: finish, show it and name it',
    minutes: 14,
    goals: [
      'Assemble the final brand kit and a one-page case study',
      'Write a résumé line and an interview story about the project',
      'Choose what to learn next in brand and sales',
    ],
    steps: [
      {
        say: 'Last lesson. You have a kit, tests and a log. Today you finish it and learn to show it, so it opens doors long after this class ends.',
        board: {
          title: 'MKT 304 · Lesson 16: Finish and show',
          lines: [
            'Finish: the final kit, cleaned up',
            'Show: a one-page case study',
            'Name it: a résumé line and an interview story',
            'Next: what to learn after this class',
          ],
        },
      },
      { say: 'First, finish. Put the final brand guide, the asset, the script and the change log in one folder. Name files so a stranger knows what each is.' },
      { say: 'Hand the owner the final kit and a short note on how to use it. A kit nobody can find is a kit nobody uses.' },
      { say: 'Ask the owner before you show the work publicly, as you agreed in lesson thirteen. Leave out any private customer details.' },
      {
        say: 'Hiring managers rarely read a whole portfolio. They skim one page. So the case study tells the story in a shape they can read in a minute.',
        board: {
          title: 'The one-page case study',
          lines: [
            'The problem: the offer, and what was not working',
            'What you did: listened, built, tested',
            'The result: numbers from your tests',
            'What you learned, and what you would do next',
            'One image: before and after',
          ],
        },
      },
      { say: 'Be exact and honest about results. "4 of 5 testers could repeat the promise" is impressive because it is true and checkable.' },
      { say: 'Do not claim sales or growth you did not measure. Interviewers ask follow-up questions, and an inflated number falls apart in seconds.' },
      {
        check: {
          ask: 'Your project brought two new bookings that you know of. Which result line is right for the case study?',
          replies: [
            'Grew the business dramatically',
            'Led to 2 new weekday bookings in the first two weeks, per the owner',
            'Increased revenue by 200%',
          ],
          right: 1,
          why: 'It is specific, true and says where the number came from. "Dramatically" is vague, and a percentage you cannot back up will be found out.',
        },
      },
      {
        say: 'Now the résumé line. A strong one starts with a verb, says what you did, and ends with a result you can back up.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + result',
            'Weak: "Helped with branding for a small business"',
            'Strong: "Built a brand kit for a dog groomer;',
            'tested with 10 people, raising recall of',
            'the booking step from 1 in 5 to 4 in 5"',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé lines for your project. Start with a strong verb, say what you built and for whom, and end with a result that has a number.',
          starter: 'Responsible for helping with marketing stuff.',
          tests: [
            { name: 'Starts with a verb', uses: '^\\s*(Built|Created|Designed|Wrote|Led|Ran|Developed|Planned|Tested|Launched|Produced)\\b' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'No "responsible for" or "helped with"', lacks: 'responsible for|helped with|various|stuff', flags: 'i' },
            { name: '15 to 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
          ],
          hints: [
            'Pick the verb for the biggest thing you did: Built, Designed or Tested.',
            'End with your best checked number, such as "4 of 5 testers repeated the promise" or "3 discovery calls held".',
          ],
          solution: 'Built a brand kit and sales script for a local dog-grooming service; tested it with 10 people and 3 discovery calls, raising recall of the booking step from 1 in 5 to 4 in 5.',
          review: 'Does it start with a verb? Is the result specific and true? Would an interviewer want to ask about it?',
          after: 'That line gives an interviewer something real to ask about. Be ready to tell the story behind it.',
        },
      },
      {
        say: 'In interviews, tell it as a STAR story: situation, task, action, result. Two minutes, with the result and what you learned at the end.',
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: the business and its problem',
            'Task: what you set out to do',
            'Action: what you did, step by step',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      {
        lab: {
          title: 'Practice the interview answer',
          at: 0,
          intro: 'Come to the demonstration table. I will play a hiring manager. Answer, and I will tell you what lands.',
          steps: [
            {
              do: 'Hear the question',
              see: 'I ask: "Tell me about a time you used customer feedback to improve something."',
            },
            {
              do: 'Choose the opening',
              ask: 'Which opening is best?',
              replies: [
                'A dog groomer wanted weekday clients, so I built and tested her brand kit.',
                'I have always been a people person.',
                'Feedback is very important in business.',
              ],
              right: 0,
              why: 'It starts the STAR story at once with a real situation and task. The other two are general claims with no evidence.',
            },
            {
              do: 'Tell the action and result',
              see: 'You describe the five-second test, the missed booking line, the change, and 4 of 5 remembering it after. I lean forward and ask what you would do next.',
            },
            {
              do: 'Answer the follow-up',
              ask: 'What is the strongest answer to "What would you do next?"',
              replies: [
                'Track real bookings by source for a month to see if the flyer drives them',
                'Nothing; the project was perfect',
                'Redesign the logo',
              ],
              right: 0,
              why: 'It shows you know the test measured memory, not sales, and that the next step is to measure the real goal. That is a professional answer.',
            },
          ],
          record: 'Write your own STAR story for the project in four short lines.',
          after: 'Real work, real numbers and an honest next step. That answer beats a polished speech every time.',
        },
      },
      { say: 'What next? HubSpot Academy and Google Skillshop have free courses in sales, inbound marketing and ads, with certificates you can list.' },
      { say: 'For sales, read SPIN Selling by Neil Rackham. For brands, How Brands Grow by Byron Sharp is short, data-driven and much debated.' },
      {
        check: {
          ask: 'Where does the project belong for a job search?',
          replies: [
            'Only in your notebook',
            'On your résumé, in a portfolio as a case study, and as a story ready for interviews',
            'Nowhere, since it was for a class',
          ],
          right: 1,
          why: 'Real work for a real client is exactly what employers want to see. A line, a page and a story let you show it three ways.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the one idea that links brand building and selling?',
          look: ['promise', 'trust', 'listen', 'keep'],
          model: 'Both are about trust. A brand is a promise kept again and again, and good selling is listening first and promising only what you can deliver. Either way, people come back because you kept your word.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You can build a brand, sell it honestly and show the proof. I am proud of what you made. Go keep your promises.' },
    ],
    recap: [
      'Finish the kit in one clearly named folder, and hand it to the owner with a short how-to note.',
      'A one-page case study: problem, what you did, results with numbers, what you learned, and a before-and-after image.',
      'A résumé line: verb, what you did, a true result with a number. Tell it in interviews as a STAR story.',
      'Keep learning: free HubSpot Academy and Google Skillshop courses, SPIN Selling and How Brands Grow.',
    ],
    words: [
      { term: 'case study', means: 'a short story of a project: problem, actions, results and lessons' },
      { term: 'portfolio', means: 'a collection of your work you can show to employers or clients' },
      { term: 'STAR story', means: 'an interview answer in four parts: situation, task, action, result' },
      { term: 'résumé line', means: 'a one-line description of an achievement, starting with a verb and ending with a result' },
      { term: 'handoff', means: 'giving finished work to its owner with what they need to use it' },
    ],
    homework: {
      deed: 'Write the case study, the résumé line and hand over the kit',
      how: '1. Put the final brand guide, asset, script and change log in one folder with clear file names.\n2. Write a one-page case study: problem, what you did, results with numbers, what you learned, one before-and-after image.\n3. Write one or two résumé lines and add them to your résumé.\n4. Write your STAR story and say it aloud once in under two minutes.\n5. Send the owner the kit with a short note on how to use it, and pick one free course to start next.',
      link: 'https://academy.hubspot.com/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A company prints a beautiful logo on its trucks, but customers often say drivers are rude. What does this show?',
    replies: [
      'Its image is shaped by experience more than by its logo',
      'Its brand equity is high',
      'Its identity needs a new font',
      'Its logo is the brand',
    ],
    right: 0,
    why: 'Image is what customers believe, and it comes from experience. A good logo is identity only. The rude drivers shape the image no matter what the trucks look like.',
  },
  {
    ask: 'Which brand promise passes the "specific and checkable" test?',
    replies: [
      'We deliver excellence',
      'Delivered in two days, or your shipping is refunded',
      'The finest service anywhere',
      'Quality you can trust',
    ],
    right: 1,
    why: 'A customer can check two days and a refund. The others are generic words any rival could print, so they fail the Specific and Different tests.',
  },
  {
    ask: 'A promise says "the freshest bread in the world," but the bakery sells day-old loaves. Which test does it fail most directly?',
    replies: [
      'Different',
      'Valued',
      'True',
      'Specific'
    ],
    right: 2,
    why: 'The claim does not match what the bakery does today. A promise that is not true cannot be delivered, and customers soon catch it.',
  },
  {
    ask: 'A new phone maker offers a screen, a battery and a camera, as every rival does. Which of these is a point of difference?',
    replies: [
      'A battery that lasts a full day, like the rivals’',
      'Having a screen',
      'A seven-year repair guarantee no rival offers',
      'Having a camera'
    ],
    right: 2,
    why: 'Screens, batteries and cameras are parity: the price of entry. A guarantee no rival offers gives a reason to choose it over the others.',
  },
  {
    ask: 'A perceptual map shows an empty corner (cheap and luxurious). What is the best conclusion?',
    replies: [
      'Launch there now, since no one is there',
      'Test whether enough people want it at a price that pays',
      'Avoid it, since no one has tried it',
      'Move all brands to that corner'
    ],
    right: 1,
    why: 'An empty space is a question. It may be empty because customers do not want it or it cannot make a profit. A small test gives the answer.',
  },
  {
    ask: 'A car maker sells the same trusted brand name across sedans, trucks and vans. What is this architecture?',
    replies: [
      'A branded house',
      'A house of brands',
      'An endorsed brand',
      'A parity brand'
    ],
    right: 0,
    why: 'One master brand across all products is a branded house. It lends trust to every product, but a failure in one can hurt all.',
  },
  {
    ask: 'In a discovery call, a buyer says "Our reports take two days every week." What is the best next question?',
    replies: [
      'Would you like to buy our reporting software?',
      'How big is your company?',
      'Do you know our software is the best?',
      'What do those two days cost you each month?'
    ],
    right: 3,
    why: 'An implication question makes the cost clear in the buyer’s own words. Pitching or asking for the sale before the problem is real to them is too early.',
  },
  {
    ask: 'A buyer says "It is too expensive." What is the best first move?',
    replies: [
      'Cut the price at once',
      'Argue that the price is fair',
      'Acknowledge it and ask what is making it feel expensive',
      'Say the offer ends in an hour'
    ],
    right: 2,
    why: 'Find out whether it is the price itself, the budget, or the doubt about value. A discount without a reason or a fake deadline damages trust.',
  },
  {
    ask: 'To close 15 customers, 30% of leads book a call and 50% of calls buy. How many leads do you need?',
    replies: [
      '45',
      '150',
      '15',
      '100'
    ],
    right: 3,
    why: 'Leads that become sales = 0.30 × 0.50 = 0.15. 15 ÷ 0.15 = 100 leads. Multiply the rates for each stage.',
  },
  {
    ask: 'You want 50 sales. 2% of visitors buy. A visit costs $1.50 in ads. What ad budget do you need?',
    replies: [
      '$3,750',
      '$1,500',
      '$75',
      '$37.50'
    ],
    right: 0,
    why: 'Visitors needed = 50 ÷ 0.02 = 2,500. Budget = 2,500 × $1.50 = $3,750. Working back from the goal shows what the goal really costs.',
  },
  {
    ask: "A positioning statement says: \"For everyone who eats, we are the best restaurant.\" What is its biggest problem?",
    replies: [
      "It names a competitor",
      "Its target is everyone and its difference is empty praise",
      "It is too specific",
      "It has proof a customer could check",
    ],
    right: 1,
    why: "A target of \"everyone\" speaks to nobody, and \"the best\" is a claim any rival could make. A statement needs a narrow target and a checkable difference.",
  },
  {
    ask: "A brand audit finds the website lists the wrong opening hours. Its social page uses an old logo. Which should be fixed first?",
    replies: [
      "The old logo",
      "Neither, since both are minor",
      "Both at once with a full redesign",
      "The wrong hours",
    ],
    right: 3,
    why: "Wrong facts send real customers to a closed door and break trust. An old logo is a slip, but it costs far less. Fix facts first.",
  },
  {
    ask: "Your product has a 40% margin. You offer 20% off. To earn the same gross profit, how much must unit sales rise?",
    replies: [
      "100%",
      "20%",
      "50%",
      "40%",
    ],
    right: 0,
    why: "Units needed = margin ÷ (margin − discount) = 0.40 ÷ 0.20 = 2, so twice the units: a 100% rise. That is why sellers defend value before price.",
  },
  {
    ask: "Your open deals: $10,000 at a stage that closes 50% of the time and $20,000 at a stage that closes 10%. What is the weighted pipeline?",
    replies: [
      "$30,000",
      "$15,000",
      "$7,000",
      "$3,000",
    ],
    right: 2,
    why: "10,000 × 0.50 = 5,000 and 20,000 × 0.10 = 2,000. The total is $7,000. Counting full values makes forecasts far too rosy.",
  },
  {
    ask: "Of 100 customers surveyed, 50 give 9–10, 30 give 7–8 and 20 give 0–6. What is the Net Promoter Score?",
    replies: [
      "+50",
      "+80",
      "+20",
      "+30",
    ],
    right: 3,
    why: "NPS = % promoters − % detractors = 50 − 20 = +30. Passives (7–8) count in the total but not in the score.",
  },
  {
    ask: "Under the U.S. CAN-SPAM Act, what must a sales email include?",
    replies: [
      "A discount code",
      "A real postal address and a working way to opt out",
      "The buyer’s phone number",
      "A deadline to reply",
    ],
    right: 1,
    why: "CAN-SPAM requires honest headers and subject lines, a valid postal address and a clear opt-out, honored within 10 business days. It covers B2B email too.",
  },
  {
    ask: "An influencer is paid to post about a skin cream. What do the FTC’s Endorsement Guides require?",
    replies: [
      "Nothing, if she likes the cream",
      "A disclosure only in her profile bio",
      "A clear, easy-to-notice disclosure of the paid connection",
      "That she post only once",
    ],
    right: 2,
    why: "A material connection, such as payment or free products, must be disclosed clearly where people will see it, not hidden among hashtags or in a bio.",
  },
  {
    ask: "A brand name has not been federally registered with the USPTO. Which symbol may the owner use with it?",
    replies: [
      "™",
      "®",
      "©",
      "No symbol may ever be used",
    ],
    right: 0,
    why: "™ claims a mark whether or not it is registered. ® may be used only after federal registration. © is for copyright, not trademarks.",
  },
  {
    ask: "Activation ads cost $5,000 and bring in $20,000 in sales. What is the return on ad spend (ROAS)?",
    replies: [
      "0.25",
      "15,000",
      "25",
      "4",
    ],
    right: 3,
    why: "ROAS = revenue from ads ÷ ad spend = 20,000 ÷ 5,000 = 4. Whether 4 is profitable depends on the product’s margin.",
  },
  {
    ask: "Which résumé line about a class project is strongest?",
    replies: [
      "Responsible for various branding tasks",
      "Built a brand kit for a local groomer; testing raised booking recall from 1 in 5 to 4 in 5",
      "Passionate about marketing and brands",
      "Helped a small business grow dramatically",
    ],
    right: 1,
    why: "It starts with a verb, says what was built and for whom, and ends with a true, checkable number. The others are vague or cannot be backed up.",
  },
];
