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
];
