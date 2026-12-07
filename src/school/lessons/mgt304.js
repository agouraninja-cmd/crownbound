// MGT 304 — Strategic Management. Professor Gunnar Stavnsbo, the Boardroom, in
// the Guild Hall. Sixteen lessons in four units and the final test; the shape is written at the
// top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mgt304-1',
    title: 'What strategy is: advantage and competition',
    minutes: 13,
    goals: [
      'Say what strategy is, and how it differs from working hard',
      'Define competitive advantage, and why it must last',
      'Tell cost leadership, differentiation and focus apart',
    ],
    steps: [
      {
        say: 'Welcome to Strategic Management, the last class of your management degree. Today the biggest question: what is a strategy, really?',
        board: {
          title: 'What Strategy Is',
          lines: [
            'Strategy is a choice, not a wish',
            'Competitive advantage: beating rivals, and lasting',
            'Three generic strategies',
            'Trade-offs: choosing what not to do',
          ],
        },
      },
      { say: 'Most companies say their strategy is to be the best, grow, and serve customers. Every company says that. A strategy that fits everyone says nothing.' },
      { say: 'A real strategy picks a particular way to compete. It decides who you serve, what you offer, and what you will refuse to do.' },
      {
        say: 'Michael Porter, a Harvard professor, drew a line that people still use. Copy it. Being better at the same things is not a strategy.',
        board: {
          title: 'Effectiveness is not strategy',
          lines: [
            'Operational effectiveness: doing the same things better',
            'Strategy: doing different things, or the same things differently',
            'Rivals can copy effectiveness quickly',
            'A strategy is harder to copy: it is a whole fit',
          ],
        },
      },
      {
        check: {
          ask: 'Two pizza shops both cut delivery time and buy better ovens. Neither changes who it serves or what it offers. What has each done?',
          replies: [
            'Chosen a strategy',
            'Improved operational effectiveness',
            'Found a competitive advantage that will last',
            'Entered a new market',
          ],
          right: 1,
          why: 'Faster delivery and better ovens help, but a rival can buy the same oven. That is effectiveness. A strategy makes the shop different, not only better.',
        },
      },
      {
        say: 'The goal is competitive advantage: earning more than the average firm in your industry. Notice the word that matters most is “sustained.”',
        board: {
          title: 'Competitive advantage',
          lines: [
            'Earning above-average returns in your industry',
            'Sustained: rivals cannot easily copy it',
            'Temporary advantage fades; competitors catch up',
            'It comes from something customers value and rivals lack',
          ],
        },
      },
      {
        say: 'Porter described three basic ways to get an advantage. Cost leadership, differentiation, and focus. Copy the three.',
        board: {
          title: 'Three generic strategies',
          lines: [
            'Cost leadership: the lowest cost, so lowest price or best margin',
            'Differentiation: something special that earns a higher price',
            'Focus: serve one narrow group, by cost or by difference',
            'A firm stuck in the middle has no clear edge',
          ],
        },
      },
      { say: 'Customers decide whether an edge is real. If they do not notice it or do not value it, it is not an advantage, however proud the firm is.' },
      { say: 'Picture a discount airline that flies one kind of plane, serves few extras and packs flights full. That is cost leadership. Every choice lowers cost.' },
      { say: 'Now a small hotel with a famous restaurant. Guests pay extra because nowhere else has it. That is differentiation.' },
      {
        check: {
          ask: 'A bakery sells only gluten-free bread, to customers who cannot eat wheat, and charges a premium. Which generic strategy is it?',
          replies: [
            'Cost leadership across the whole market',
            'Focus, on a narrow group',
            'Stuck in the middle',
            'None of them; bread is a commodity',
          ],
          right: 1,
          why: 'It serves one narrow group with a specific need. That is focus, here a differentiation focus. Cost leadership would mean being the cheapest for everyone.',
        },
      },
      {
        lab: {
          title: 'Classify the firms',
          at: 0,
          intro: 'Come to the demonstration table. I have three one-line profiles of real kinds of firms. Name the strategy behind each.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'Firm A sells plain basics at the lowest price in town. It runs a small number of items, buys in huge volume and spends little on décor. Its strategy?',
              replies: ['Cost leadership', 'Differentiation', 'Focus'],
              right: 0,
              why: 'Every choice drives cost down: few items, big volume, plain stores. The edge is price or margin, so this is cost leadership.',
            },
            {
              do: 'Read the second card',
              ask: 'Firm B designs a phone people love, builds its own software and charges more than its rivals. Its strategy?',
              replies: ['Cost leadership', 'Differentiation', 'Stuck in the middle'],
              right: 1,
              why: 'Customers pay more for design and software they cannot get elsewhere. That is differentiation.',
            },
            {
              do: 'Read the third card',
              see: 'Firm C repairs only vintage bicycles and serves collectors. It is not the cheapest and does not try to be. Its prices are high and its customers are loyal.',
            },
            {
              do: 'Name Firm C',
              ask: 'What strategy does Firm C follow?',
              replies: ['Cost leadership', 'Differentiation across the market', 'Focus on a narrow group'],
              right: 2,
              why: 'One narrow group with special needs: collectors. Firm C does not try to repair everyone’s bike. That is focus.',
            },
          ],
          record: 'In your own words: pick a business you use. What does it do, and what does it choose not to do?',
          after: 'Every one of them had something it refused to do. That refusal is what makes a strategy a strategy.',
        },
      },
      {
        say: 'Now numbers. Cost leaders earn less per sale but sell more. Differentiators earn more per sale and sell fewer. Both can work.',
        board: {
          title: 'Two ways to the same profit',
          lines: [
            'Cost leader: price $50, cost $44, profit $6 a unit',
            'Sells 10,000 units: profit = 6 × 10,000 = $60,000',
            'Differentiator: price $70, cost $58, profit $12 a unit',
            'Units needed for $60,000 = 60,000 ÷ 12 = 5,000',
          ],
        },
      },
      {
        solve: {
          title: 'Matching the profit',
          prompt: 'A cost leader sells 8,000 units at $5 profit each. A differentiator earns $16 profit a unit. How many units must the differentiator sell to earn the same total profit?',
          answer: 2500,
          unit: 'units',
          accept: ['2,500'],
          hints: [
            'First find the total profit of the cost leader: 8,000 × $5.',
            'That is $40,000. Divide by $16 per unit.',
          ],
          solution: 'Cost leader: 8,000 × $5 = $40,000. Differentiator: $40,000 ÷ $16 = 2,500 units. Fewer sales at a higher margin can match the total.',
          after: 'Two thousand five hundred. Neither road is better. Each has to be followed all the way.',
        },
      },
      { say: 'Why can’t one firm be everything: cheapest and most special? Because the choices fight. A cheap airline cannot also serve a seven-course meal.' },
      {
        say: 'These are trade-offs. They are why a strategy is hard to copy. A rival would have to give something up to match you.',
        board: {
          title: 'Trade-offs',
          lines: [
            'Doing one thing well means not doing another',
            'The choices fit together and support each other',
            'Copying one choice without the rest fails',
            'Strategy is choosing what not to do',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between operational effectiveness and strategy?',
          example: 'Effectiveness is doing the same things better, and rivals can copy it. Strategy is choosing different activities and trade-offs that are hard to copy.',
        },
      },
      { pause: 'Any questions so far? It is easy to nod at this and still not see it in a real firm. Ask me to apply it to one you know.' },
    ],
    recap: [
      'Strategy is a choice about who you serve, what you offer and what you refuse to do. Working harder is not strategy.',
      'Competitive advantage means above-average returns that last, because rivals cannot easily copy it.',
      'Porter’s generic strategies are cost leadership, differentiation and focus. A firm stuck in the middle has no clear edge.',
      'Trade-offs make a strategy hard to copy, because a rival would have to give something up.',
    ],
    words: [
      { term: 'strategy', means: 'a firm’s choice of how to compete and what not to do' },
      { term: 'competitive advantage', means: 'a lasting ability to earn above-average returns' },
      { term: 'cost leadership', means: 'winning by having the lowest cost in the industry' },
      { term: 'differentiation', means: 'winning by offering something customers value and rivals lack' },
      { term: 'focus', means: 'winning by serving one narrow group very well' },
      { term: 'trade-off', means: 'a choice that gives up one thing to gain another' },
    ],
    homework: {
      deed: 'Name the strategy of one real business you use, in a half page',
      how: 'Pick a store, app or restaurant you use often. Write who it serves, what it offers, three things it does not do, and which generic strategy it follows: cost leadership, differentiation or focus. Then say whether a rival could copy it easily.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mgt304-2',
    title: 'Analyzing industries and firms',
    minutes: 14,
    goals: [
      'Use the five forces to judge how attractive an industry is',
      'Find a firm’s strengths and weaknesses, and test whether a resource gives lasting advantage',
      'Compute a simple concentration ratio',
    ],
    steps: [
      {
        say: 'Before you choose a strategy, you need to see the field. Two views: the industry outside, and the firm inside.',
        board: {
          title: 'Analyzing the Industry and the Firm',
          lines: [
            'Five forces: how hard is this industry?',
            'Concentration: how many rivals matter',
            'SWOT: inside and outside, side by side',
            'Resources: which ones give lasting advantage',
          ],
        },
      },
      { say: 'Some industries are hard for everyone, even good firms. Others are kind to nearly everyone. Industry structure explains a lot of profit.' },
      {
        say: 'Porter’s five forces are a checklist for that. Copy all five. Each pushes profit down when it is strong.',
        board: {
          title: 'The five forces',
          lines: [
            '1 Threat of new entrants: how easy to start up',
            '2 Bargaining power of suppliers',
            '3 Bargaining power of buyers',
            '4 Threat of substitutes: other ways to meet the need',
            '5 Rivalry among existing competitors',
          ],
        },
      },
      { say: 'A strong force means a weak profit. Easy entry brings in rivals. Powerful buyers push prices down. Powerful suppliers push costs up.' },
      {
        say: 'What makes a force strong? A few rules of thumb. Copy these. They are judgment, not exact math.',
        board: {
          title: 'Rules of thumb',
          lines: [
            'Entrants: low cost to start, no loyalty = strong force',
            'Buyers: few, large, or can switch easily = strong',
            'Suppliers: few, and hard to replace = strong',
            'Substitutes: cheap, good alternatives = strong',
            'Rivalry: many equals, slow growth = strong',
          ],
        },
      },
      {
        check: {
          ask: 'Your main supplier is the only company that makes a part you cannot do without, and you have no other source. Which force is strong?',
          replies: [
            'Threat of substitutes',
            'Bargaining power of buyers',
            'Bargaining power of suppliers',
            'Rivalry among competitors',
          ],
          right: 2,
          why: 'One source and no alternative gives the supplier power over price and terms. That force squeezes your profit.',
        },
      },
      {
        lab: {
          title: 'Rate the forces',
          at: 1,
          intro: 'Come to the boardroom table. Rashid wants to sell phone charging cables online. Let’s run the five forces on that industry.',
          steps: [
            {
              do: 'Study the entry',
              see: 'Anyone can start with a few hundred dollars and a web page. Cables come from many factories. Shoppers compare prices on one screen in seconds. Hundreds of sellers fill the same page.',
            },
            {
              do: 'Rate new entrants',
              ask: 'Is the threat of new entrants weak or strong here?',
              replies: ['Weak', 'Strong'],
              right: 1,
              why: 'Starting up costs little and needs no special skill. New sellers keep arriving, and each one pulls prices down.',
            },
            {
              do: 'Rate the buyers',
              ask: 'Shoppers switch with one click. How much power do buyers have?',
              replies: ['Little power', 'A lot of power'],
              right: 1,
              why: 'Switching costs nothing, so buyers go to the cheapest seller. That pushes every price toward cost.',
            },
            {
              do: 'Rate the suppliers',
              ask: 'Many factories make the same cable. How much power do suppliers have?',
              replies: ['A lot of power', 'Little power'],
              right: 1,
              why: 'With many factories to choose from, no one can charge much more than the rest. That force is weak, which is one good thing about this industry.',
            },
            {
              do: 'Draw a conclusion',
              ask: 'Entrants, buyers and rivalry are strong; suppliers are weak. What does Rashid conclude?',
              replies: [
                'Profit will be thin for an undifferentiated seller',
                'Profit will be high for everyone',
                'Prices will rise soon',
              ],
              right: 0,
              why: 'Three strong forces squeeze profit. A seller needs a way to stand out, such as a specialized niche, to escape them.',
            },
          ],
          record: 'In your own words: pick an industry you know and name its strongest force.',
          after: 'That is a five-forces read. It does not tell you what to do, only how hard the field is. Now you can choose with open eyes.',
        },
      },
      { say: 'Not all five forces matter equally. In some industries one force dominates. Find the one that does the most damage and plan around it first.' },
      {
        say: 'One more outside number. The concentration ratio adds the market shares of the largest four firms. A high number means a few firms dominate.',
        board: {
          title: 'Four-firm concentration ratio',
          lines: [
            'CR4 = share of the 4 biggest firms, added',
            'Shares: 40, 25, 15, 10, 5, 5 (percent)',
            'CR4 = 40 + 25 + 15 + 10 = 90',
            'High CR4: a few dominate; low CR4: many small firms',
          ],
        },
      },
      {
        solve: {
          title: 'Concentration',
          prompt: 'Eight firms hold these market shares, in percent: 28, 22, 14, 11, 9, 6, 5 and 5. What is the four-firm concentration ratio, in percent?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Pick the four largest shares. They are already in order.',
            '28 + 22 + 14 + 11.',
          ],
          solution: 'The four largest shares are 28, 22, 14 and 11. CR4 = 28 + 22 + 14 + 11 = 75 percent. The shares sum to 100, as they should.',
          after: 'Seventy-five percent. A few firms hold most of the market. Rivalry among them will be watched closely.',
        },
      },
      { say: 'The five forces are a snapshot. Industries change, so a new substitute or a new law can shift the forces. Redo the read at least once a year.' },
      {
        say: 'Now look inside. SWOT is four boxes. Strengths and weaknesses belong to the firm. Opportunities and threats come from outside.',
        board: {
          title: 'SWOT',
          lines: [
            'Strengths: what the firm does well (inside)',
            'Weaknesses: where it falls short (inside)',
            'Opportunities: outside changes that could help',
            'Threats: outside changes that could hurt',
          ],
        },
      },
      {
        check: {
          ask: 'A bakery lists “a new office park opened next door.” Which SWOT box does that belong in?',
          replies: ['Strength', 'Weakness', 'Opportunity', 'Threat'],
          right: 2,
          why: 'It comes from outside the firm and could bring customers. That is an opportunity. A strength would be something the bakery itself does well.',
        },
      },
      { say: 'SWOT is only a list. The value comes from matching: use a strength to take an opportunity, or fix a weakness before a threat finds it.' },
      {
        say: 'To see which strengths last, ask four questions about a resource. Jay Barney’s test: valuable, rare, costly to imitate, organized to capture value.',
        board: {
          title: 'Is this resource an edge? (VRIO)',
          lines: [
            'Valuable: does it help win customers or cut cost?',
            'Rare: do rivals lack it?',
            'Costly to imitate: is it hard to copy?',
            'Organized: is the firm set up to use it?',
            'Yes to all four: a lasting advantage',
          ],
        },
      },
      { say: 'A friendly team that serves lunches quickly is valuable. But if every rival can hire the same people, it is not rare, so it is only parity.' },
      {
        explain: {
          ask: 'Explain how the five forces and a SWOT differ: what does each look at, and what does each help you decide?',
          look: ['industry', 'outside', 'inside', 'firm', 'profit', 'strength'],
          model: 'The five forces look at the industry and show how hard it is to earn profit. A SWOT looks at the firm’s own strengths and weaknesses beside outside opportunities and threats, to help match plans to position.',
        },
      },
      { pause: 'Any questions so far? Ask about applying the five forces to an industry you work in.' },
    ],
    recap: [
      'The five forces are entrants, suppliers, buyers, substitutes and rivalry. The stronger they are, the thinner the profit.',
      'A concentration ratio adds the market shares of the largest firms. A high one means a few dominate.',
      'SWOT sorts what is inside the firm (strengths, weaknesses) from what is outside (opportunities, threats).',
      'A resource gives lasting advantage when it is valuable, rare, costly to imitate and used well.',
    ],
    words: [
      { term: 'five forces', means: 'entrants, suppliers, buyers, substitutes and rivalry; they shape industry profit' },
      { term: 'substitute', means: 'a different product that meets the same need' },
      { term: 'concentration ratio', means: 'the combined market share of the largest few firms' },
      { term: 'SWOT', means: 'strengths, weaknesses, opportunities and threats' },
      { term: 'VRIO', means: 'valuable, rare, costly to imitate, organized: a test for lasting advantage' },
    ],
    homework: {
      deed: 'Run the five forces and a SWOT on an industry you know',
      how: 'Choose an industry you have worked in or buy from often: pizza, ride apps, streaming. Rate each of the five forces weak, medium or strong with one reason each. Then write a four-box SWOT for one firm in it and mark which strength passes the VRIO test.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mgt304-3',
    title: 'Choosing where to compete',
    minutes: 14,
    goals: [
      'Use the Ansoff matrix to compare four directions for growth',
      'Place a business on the growth-share matrix',
      'Pick a target segment and defend what you leave out',
    ],
    steps: [
      {
        say: 'You know the field and your own strengths. Now the hardest part: where will you play? Which customers, which products, which markets.',
        board: {
          title: 'Choosing Where to Compete',
          lines: [
            'Segments: who exactly you will serve',
            'Growth directions: the Ansoff matrix',
            'A portfolio: the growth-share matrix',
            'Saying no on purpose',
          ],
        },
      },
      { say: 'Trying to serve everybody sounds safe. It is the most expensive path, because you will be second best for every group.' },
      {
        say: 'So start with segments. Split customers into groups with similar needs, pick the group you can serve better than anyone, and build for them.',
        board: {
          title: 'Segment, target, position',
          lines: [
            'Segment: split the market into groups with like needs',
            'Target: choose the group or groups you will serve',
            'Position: the place you want in their minds',
            'Say no to the rest, on purpose',
          ],
        },
      },
      {
        check: {
          ask: 'A gym chain chooses to serve only people over 60, with gentle classes and quiet hours. What is the most important thing this choice implies?',
          replies: [
            'It will also try to attract young athletes',
            'It must accept that some customers will not be served',
            'It should copy the biggest gym’s prices',
            'It no longer needs a strategy',
          ],
          right: 1,
          why: 'Choosing a target means leaving others out. Quiet hours would not suit young athletes. Accepting that is the point of a focused choice.',
        },
      },
      { say: 'Good segments are measurable, big enough to pay, and reachable. A group you cannot find or cannot afford to serve is not a target.' },
      {
        say: 'Once you have a business, how do you grow it? Igor Ansoff made a two-by-two. Existing or new products, existing or new markets. Copy it.',
        board: {
          title: 'The Ansoff matrix',
          lines: [
            'Existing product, existing market: market penetration',
            'Existing product, new market: market development',
            'New product, existing market: product development',
            'New product, new market: diversification (riskiest)',
          ],
        },
      },
      { say: 'Why choose at all? Because money, people and attention are limited. Every segment you add takes from the others.' },
      { say: 'Risk climbs as you move away from what you know. Penetration builds on both. Diversification must build both from scratch, so it is the riskiest.' },
      {
        check: {
          ask: 'A coffee shop adds a line of pastries for its current customers. Which Ansoff move is that?',
          replies: [
            'Market penetration',
            'Market development',
            'Product development',
            'Diversification',
          ],
          right: 2,
          why: 'It is a new product sold to its existing market. A new product in an existing market is product development. Diversification would be a new product in a new market.',
        },
      },
      {
        say: 'Big firms run many businesses at once. The growth-share matrix, from the Boston Consulting Group, sorts them by market growth and relative share.',
        board: {
          title: 'The growth-share matrix',
          lines: [
            'High growth, high share: star',
            'Low growth, high share: cash cow',
            'High growth, low share: question mark',
            'Low growth, low share: dog',
          ],
        },
      },
      { say: 'Relative share is your share divided by your biggest rival’s. Above 1 means you lead.' },
      { say: 'The growth line is often drawn near ten percent a year. That line is a judgment, so draw it where it makes sense for the industry.' },
      {
        say: 'Cash cows earn more than they need. That cash can fund question marks that might become stars. Dogs are candidates to fix, sell or close.',
        board: {
          title: 'Using the matrix',
          lines: [
            'Cash cow: harvest the cash; do not overspend',
            'Star: invest to keep the lead as the market grows',
            'Question mark: back the best, drop the rest',
            'Dog: fix it, sell it or close it',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting the portfolio',
          at: 2,
          intro: 'Come to the project wall. Delphine has pinned cards for four of a company’s businesses. Let’s sort each onto the grid.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Soap: market growing 2% a year, relative share 2.0. Sensors: market growing 25% a year, relative share 1.5. Cables: market growing 3%, relative share 0.3. Drones: market growing 30%, relative share 0.2.',
            },
            {
              do: 'Place Soap',
              ask: 'Where does Soap go?',
              replies: ['Star', 'Cash cow', 'Dog'],
              right: 1,
              why: 'Slow growth and a leading share make a cash cow. It earns steady cash and needs little new investment.',
            },
            {
              do: 'Place Sensors',
              ask: 'Where do Sensors go?',
              replies: ['Star', 'Question mark', 'Cash cow'],
              right: 0,
              why: 'Fast growth and a leading share make a star. It deserves investment to keep its lead as the market grows.',
            },
            {
              do: 'Place Cables',
              ask: 'Where do Cables go?',
              replies: ['Dog', 'Question mark', 'Star'],
              right: 0,
              why: 'Slow growth and a small share. It is a dog. Fix it, sell it or close it, unless it serves a purpose for the rest.',
            },
            {
              do: 'Decide on Drones',
              ask: 'Drones: fast growth, small share. Soap throws off extra cash. What is a reasonable plan?',
              replies: [
                'Use Soap’s cash to back Drones if it has a real chance to lead',
                'Sell Sensors to fund Drones',
                'Close Drones at once',
              ],
              right: 0,
              why: 'A question mark is a bet. If the team sees a way to win share in a growing market, cash from the cow can fund it. If not, drop it.',
            },
          ],
          record: 'In your own words: why is it a mistake to treat all of a firm’s businesses the same way?',
          after: 'That is portfolio thinking: a few feeding the others, and a few bets. Not every business needs the same treatment.',
        },
      },
      {
        solve: {
          title: 'Relative share',
          prompt: 'Your firm holds 12% of a market. The largest rival holds 24%. What is your relative market share (your share divided by the largest rival’s)?',
          answer: 0.5,
          accept: ['.5', '1/2'],
          hints: [
            'Divide your share by the largest rival’s share.',
            '12 ÷ 24.',
          ],
          solution: 'Relative market share = 12% ÷ 24% = 0.5. Below 1 means the largest rival is bigger than you. Above 1 would mean you lead.',
          after: 'Half. In a fast-growing market that places you as a question mark, not a star.',
        },
      },
      { say: 'The grid has one more lesson. A firm with only cash cows will age. A firm with only question marks will run out of cash. It needs a mix.' },
      { say: 'The matrix is a conversation starter, not an answer. Market definitions change the picture. Always ask who you are really competing with.' },
      {
        note: {
          prompt: 'In your own words: what are you choosing not to do in your life right now, and what does that choice make possible?',
          example: 'I am not taking a second job this semester. That leaves time to study for the classes that matter most.',
        },
      },
      { pause: 'Any questions so far? Ask about picking a segment for a business idea of your own.' },
    ],
    recap: [
      'Segment the market, target the groups you can serve best, and say no to the rest on purpose.',
      'Ansoff’s four directions are penetration, market development, product development and diversification. Risk rises with newness.',
      'The growth-share matrix sorts businesses into stars, cash cows, question marks and dogs.',
      'Relative share is your share divided by the biggest rival’s. Above 1 means you lead.',
    ],
    words: [
      { term: 'segment', means: 'a group of customers with similar needs' },
      { term: 'Ansoff matrix', means: 'four growth directions by product and market, new or existing' },
      { term: 'diversification', means: 'a new product in a new market' },
      { term: 'growth-share matrix', means: 'a grid sorting businesses by market growth and relative share' },
      { term: 'relative market share', means: 'your share divided by the largest rival’s share' },
    ],
    homework: {
      deed: 'Choose a target segment for a business idea and list what you leave out',
      how: 'Pick a real or imagined small business. Write three possible customer segments, choose one, and explain why you can serve it better than anyone. List three customers or products you will say no to. Then name which Ansoff direction your first growth step would be.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mgt304-4',
    title: 'Executing strategy and measuring results',
    minutes: 14,
    goals: [
      'Turn a strategy into goals with owners and measures',
      'Use a balanced scorecard to cover four views of the firm',
      'Tell leading from lagging measures, and compute a simple rate',
    ],
    steps: [
      {
        say: 'A strategy on paper changes nothing. Many good plans die in the hall, between the idea and the work. Today: how to carry one out.',
        board: {
          title: 'Executing and Measuring',
          lines: [
            'From choice to goals, owners and dates',
            'The balanced scorecard: four views',
            'Leading and lagging measures',
            'Reviewing results and adjusting',
          ],
        },
      },
      { say: 'Rashid and Delphine have seen it often. Leaders announce a strategy, then nothing in the daily work changes. Staff cannot say what it asks of them.' },
      {
        say: 'Execution starts with translating. Turn the choice into a few goals, give each one an owner, a date and a measure. Copy this chain.',
        board: {
          title: 'From strategy to action',
          lines: [
            'Strategy: win on freshness',
            'Goal: bread reaches shelves within 4 hours of baking',
            'Owner: head baker; date: end of Q2',
            'Measure: percent of loaves shelved within 4 hours',
          ],
        },
      },
      {
        check: {
          ask: 'A strategy says “be our customers’ first choice.” Which is the best next step to make it executable?',
          replies: [
            'Print the slogan on the break room wall',
            'Set a goal with an owner, a date and a measure',
            'Wait for staff to work it out',
            'Add more slides to the strategy deck',
          ],
          right: 1,
          why: 'A slogan has no owner or number. A goal with an owner, a date and a measure tells people what to do and shows whether it worked.',
        },
      },
      {
        say: 'One number never tells the whole story. Kaplan and Norton proposed four views, each with its own KPIs, the key numbers you track.',
        board: {
          title: 'The balanced scorecard',
          lines: [
            'Financial: how do we look to owners? (profit, growth)',
            'Customer: how do customers see us? (loyalty)',
            'Internal processes: what must we do best? (speed, quality)',
            'Learning and growth: can we keep improving? (skills)',
          ],
        },
      },
      { say: 'Resources follow strategy. If freshness is the goal, the budget must pay for it, and the work that does not serve it should lose money or time.' },
      { say: 'The four views link as a story. Skilled staff run better processes. Better processes please customers. Pleased customers bring profit.' },
      {
        say: 'There are two kinds of measures. Lagging ones show results after the fact. Leading ones move first and warn you early.',
        board: {
          title: 'Lagging and leading',
          lines: [
            'Lagging: profit, customers lost last year (the result)',
            'Leading: late deliveries this week, training hours',
            'Lagging measures only report what already happened',
            'Leading measures can be acted on while it counts',
          ],
        },
      },
      {
        check: {
          ask: 'A delivery firm wants to keep customers. Which is the better leading measure?',
          replies: [
            'Number of customers lost last year',
            'Percent of deliveries on time this week',
            'Annual profit',
            'Total miles driven last quarter',
          ],
          right: 1,
          why: 'Weekly on-time deliveries can be acted on now, and they predict whether customers stay. Customers lost last year and annual profit are lagging.',
        },
      },
      {
        lab: {
          title: 'Choosing the measures',
          at: 1,
          intro: 'Come to the boardroom table. A bakery chain has chosen to win on freshness. Help Delphine pick one measure for each view of the scorecard.',
          steps: [
            {
              do: 'Read the strategy',
              see: 'The bakery will sell bread that is always the freshest in town, and charge a little more for it. Delphine has four boxes on the table: financial, customer, internal process, and learning and growth.',
            },
            {
              do: 'Pick the customer measure',
              ask: 'Which is the best customer measure for this strategy?',
              replies: [
                'Percent of customers who return within two weeks',
                'Number of ovens owned',
                'Hours of staff training',
              ],
              right: 0,
              why: 'Return visits show customers value the freshness. Ovens owned is an input, and training hours belong to learning and growth.',
            },
            {
              do: 'Pick the process measure',
              ask: 'Which is the best internal process measure?',
              replies: [
                'Total yearly sales',
                'Percent of loaves shelved within 4 hours of baking',
                'Customer satisfaction score',
              ],
              right: 1,
              why: 'The process that creates freshness is how quickly bread gets from oven to shelf. That is the one to watch and manage.',
            },
            {
              do: 'Pick the learning measure',
              ask: 'Which is the best learning and growth measure?',
              replies: [
                'Percent of bakers trained in the new timing routine',
                'Profit per store',
                'Number of complaint calls',
              ],
              right: 0,
              why: 'The strategy depends on bakers following a new routine. Training completion shows whether the skill is in place.',
            },
            {
              do: 'Check the financial view',
              see: 'Delphine writes “profit per loaf, with a small price premium” in the financial box. If customers return and the premium holds, the chain from skills to profit is complete.',
            },
          ],
          record: 'In your own words: how would you know if a strategy you chose was not working, before the year ended?',
          after: 'Four boxes, one chain. If any measure fails, you know where to look. That is what a scorecard is for.',
        },
      },
      {
        say: 'A simpler tool many firms use is OKRs: objectives and key results. An objective says where to go, and a few key results are numbers that show it.',
        board: {
          title: 'OKRs',
          lines: [
            'Objective: a clear, inspiring goal in words',
            'Key results: 2 to 4 numbers that prove progress',
            'Objective: be the freshest bakery in town',
            'KR: 90% of loaves shelved in 4 hours',
            'KR: 60% of customers return within 2 weeks',
          ],
        },
      },
      {
        solve: {
          title: 'A retention rate',
          prompt: 'A subscription firm starts the year with 2,000 customers. During the year 260 of them cancel. What is its customer retention rate, in percent?',
          answer: 87,
          unit: 'percent',
          hints: [
            'Retention = customers kept ÷ customers at the start.',
            '2,000 − 260 = 1,740 kept. Divide by 2,000.',
          ],
          solution: 'Kept = 2,000 − 260 = 1,740. Retention = 1,740 ÷ 2,000 = 0.87 = 87 percent. New customers who joined during the year are not counted here.',
          after: 'Eighty-seven percent. Now set a target for next year and review it every quarter.',
        },
      },
      { say: 'People do what they are rewarded for. If the strategy says quality but the bonus pays for speed, the speed will win every time.' },
      { say: 'A good test: can any employee say the strategy in one sentence and say how their own work serves it? If not, communication is not done.' },
      { say: 'Measuring is only half. The other half is a review rhythm. Check the measures monthly, talk about them in the open, and act on what they say.' },
      { say: 'Strategy is not fixed. If a measure shows a choice is wrong, change it. Staying the course is a strategy only when the evidence agrees.' },
      {
        explain: {
          ask: 'Explain why a strategy needs measures with owners and dates, and why some measures should be leading ones.',
          look: ['owner', 'date', 'leading', 'result', 'act', 'early'],
          model: 'Without owners, dates and measures, nobody knows who must do what or whether it worked. Leading measures show trouble early, while there is still time to act, unlike lagging ones that only report results.',
        },
      },
      { pause: 'Any questions? This is the end of your management degree. Ask about taking all of this into a real job.' },
    ],
    recap: [
      'Turn a strategy into a few goals, each with an owner, a date and a measure.',
      'A balanced scorecard covers four views: financial, customer, internal process, and learning and growth.',
      'Lagging measures report results. Leading measures move first so you can act. Use both.',
      'Review the numbers on a rhythm and change course if the evidence says a choice is wrong.',
    ],
    words: [
      { term: 'execution', means: 'turning a chosen strategy into daily work and results' },
      { term: 'balanced scorecard', means: 'a set of measures across financial, customer, process and learning views' },
      { term: 'KPI', means: 'a key performance indicator: a number that tracks a goal' },
      { term: 'leading measure', means: 'a measure that moves early and can be acted on' },
      { term: 'lagging measure', means: 'a measure that reports a result after the fact' },
      { term: 'OKR', means: 'an objective and its key results, set for a period' },
    ],
    homework: {
      deed: 'Write a one-page scorecard for a goal of your own year',
      how: 'Pick a real goal: a degree plan, a business, fitness, savings. Write the strategy in a sentence. Then give one measure for each of four views: results, the people you serve or rely on, your habits or process, and your skills. Mark each as leading or lagging and set a review date.',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mgt304-5',
    title: 'Practice: the five forces, start to finish',
    minutes: 14,
    goals: [
      'Run a full five forces analysis on a real industry, with evidence',
      'Catch the mistakes people make most in an industry analysis',
      'Measure how concentrated a market is with the HHI',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In lesson 2 you met the five forces. Today you run them on real industries from start to finish, and check your own work.',
        board: {
          title: 'MGT 304 · Unit 2 · Practice',
          lines: [
            'Lesson 5: the five forces, start to finish',
            'Lesson 6: finding the real advantage',
            'Lesson 7: choosing and defending a strategy',
            'Lesson 8: measures, and checking your own work',
          ],
        },
      },
      { say: 'First, define the industry tightly. “Food” is too wide to rate. “Independent coffee shops in one mid-sized city” is about right.' },
      {
        say: 'Here is the method to use every time. Five steps, written down, with a fact behind every rating.',
        board: {
          title: 'The method',
          lines: [
            '1. Define the industry: product, buyers, place',
            '2. For each force, list the facts that drive it',
            '3. Rate each force: low, medium or high',
            '4. Say which forces hold profit down most',
            '5. Say what a firm could do about it',
          ],
        },
      },
      { say: 'A worked example: coffee shops in a city. To enter you need a lease, an espresso machine and permits. That is easy, so the threat of entry is high.' },
      { say: 'Buyers: each one buys little, but switching costs nothing and there is a café on every corner. Buyer power is medium to high.' },
      { say: 'Suppliers: coffee beans and milk come from many sellers. The strong supplier is the landlord of a busy corner. Supplier power is medium.' },
      { say: 'Substitutes: coffee at home, the office pot, a gas station cup. Cheap and close by, so high. Rivalry: many similar shops, so high too.' },
      {
        check: {
          ask: 'In the coffee shop example, which supplier has the most power over the shop?',
          replies: [
            'The milk distributor',
            'The landlord of a busy corner',
            'The paper cup maker',
          ],
          right: 1,
          why: 'Milk and cups can be bought from many sellers. A busy corner is one of a kind, so its landlord can raise the rent at renewal.',
        },
      },
      {
        say: 'Then the verdict. An average café earns thin margins. The way out is to weaken a force: loyal regulars, a spot no rival can get, a niche.',
        board: {
          title: 'Coffee shops: the verdict',
          lines: [
            'Entry high · Buyers medium-high · Suppliers medium',
            'Substitutes high · Rivalry high',
            'Profit for an average shop: thin',
            'The way out: loyalty, a great spot, a clear niche',
          ],
        },
      },
      {
        lab: {
          title: 'Rate the forces for ride-hailing',
          at: 1,
          intro: 'Come to the boardroom table. Your turn: Rashid has the facts on ride-hailing apps in U.S. cities. Rate the forces with him.',
          steps: [
            {
              do: 'Read the facts',
              see: 'Two big apps carry most U.S. rides. Riders compare fares on both apps in seconds. Many drivers drive for both. Taxis, transit and owning a car are the alternatives.',
            },
            {
              do: 'Rate the threat of new entrants',
              ask: 'How strong is the threat of a new app entering?',
              replies: [
                'Low: a newcomer needs many riders and drivers at once, city by city',
                'High: anyone can build an app',
                'There is no threat at all',
              ],
              right: 0,
              why: 'Riders want many drivers and drivers want many riders. That network effect makes it very costly for a newcomer to build both sides at once.',
            },
            {
              do: 'Rate buyer power',
              ask: 'How strong are the riders?',
              replies: [
                'Weak: riders are loyal to one app',
                'Strong: riders check both apps and take the cheaper fare',
                'Weak: riders cannot compare fares',
              ],
              right: 1,
              why: 'Switching costs a rider nothing and comparing takes seconds. That pushes fares down.',
            },
            {
              do: 'Rate supplier power',
              ask: 'Drivers are the suppliers. How strong are they?',
              replies: [
                'Medium: each driver is small, but many drive for both apps and can quit any day',
                'None: drivers must take any pay offered',
                'Total: drivers set the fares',
              ],
              right: 0,
              why: 'One driver has little power, but drivers who use both apps make the apps compete for them with bonuses. Some cities also set minimum driver pay.',
            },
            {
              do: 'Write the verdict',
              see: 'Rashid writes: rivalry high between two players, buyers strong, drivers medium, entry low, substitutes medium. Profit is hard to earn. Both big apps lost money for many years.',
            },
          ],
          record: 'In your own words: which force makes ride-hailing hardest to profit from, and what is the fact behind it?',
          after: 'Facts, a rating for each force, then a verdict. That is a real analysis, not a list.',
        },
      },
      {
        say: 'Now the mistakes. These show up in student papers and paid reports alike. Check your own work against each one before you hand it in.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Industry defined too wide (“retail”) or too narrow',
            'A force listed with no rating and no fact',
            'Mixing up a rival and a substitute',
            'Rating one firm instead of the whole industry',
            'No “so what”: no verdict on profit',
          ],
        },
      },
      {
        check: {
          ask: 'Rashid defined his industry as coffee shops, then listed tea shops as rivals. What is the better fix?',
          replies: [
            'Tea shops are new entrants',
            'Tea shops are a substitute: a different product that meets the same need',
            'Tea shops are suppliers',
          ],
          right: 1,
          why: 'Rivals sell the same product. A tea shop meets the same need for a warm drink and a seat in a different way, so it is a substitute.',
        },
      },
      {
        say: 'Concentration adds a number. U.S. antitrust agencies use the HHI: square each firm’s market share in percent, then add them up.',
        board: {
          title: 'The HHI',
          lines: [
            'Square each market share (in percent), then add',
            'Four firms of 25%: 4 × 625 = 2,500',
            'Over 1,800: highly concentrated (2023 U.S. guidelines)',
            'Higher HHI: fewer, bigger rivals, often less price war',
          ],
        },
      },
      {
        solve: {
          title: 'An HHI',
          prompt: 'A market has four firms with shares of 40, 30, 20 and 10 percent. What is its HHI?',
          answer: 3000,
          hints: [
            'Square each share: 40 × 40, 30 × 30, and so on.',
            '1,600 + 900 + 400 + 100.',
          ],
          solution: '40² = 1,600. 30² = 900. 20² = 400. 10² = 100. HHI = 1,600 + 900 + 400 + 100 = 3,000. That is well above 1,800, so the market is highly concentrated.',
          after: 'Three thousand. In a market that concentrated, a merger of any two of these firms would get a close look from regulators.',
        },
      },
      { say: 'Use free sources for your facts: company websites, news stories, trade group reports and Census Bureau counts of businesses by industry.' },
      { say: 'Last, the so what. Every analysis ends with one sentence on how profitable the industry is, and one on what a firm should do about it.' },
      {
        note: {
          prompt: 'Pick an industry you buy from often. Define it in one line, then rate the threat of substitutes, with one fact.',
          example: 'Gyms in my town. Substitutes are high: home workouts, running and free video classes cost little or nothing.',
        },
      },
      { pause: 'Any questions so far? Ask me to rate a force in an industry you know.' },
    ],
    recap: [
      'Define the industry tightly: a product, its buyers and a place.',
      'Give every force a rating and the fact behind it, then a verdict on profit.',
      'Watch for the usual mistakes: no evidence, rival mixed up with substitute, no “so what.”',
      'The HHI sums squared market shares; over 1,800 is highly concentrated in U.S. guidelines.',
    ],
    words: [
      { term: 'industry definition', means: 'the product, buyers and place an analysis covers' },
      { term: 'network effect', means: 'when a service gets more valuable as more people use it' },
      { term: 'HHI', means: 'Herfindahl-Hirschman Index: the sum of squared market shares, a measure of concentration' },
      { term: 'verdict', means: 'the conclusion of an analysis: how profitable the industry is, and why' },
    ],
    homework: {
      deed: 'Write a one-page five forces analysis of a real industry near you',
      how: '1. Pick an industry you know: gyms, phone carriers, grocery stores, hair salons in your town.\n2. Define it in one line: product, buyers, place.\n3. Spend 20 minutes finding facts: company websites, local news, a trade group page.\n4. Rate each force low, medium or high, with one fact each.\n5. Write a two-sentence verdict: how profitable is it, and what could a firm do? Save the page.',
      link: 'https://www.census.gov/programs-surveys/cbp.html',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mgt304-6',
    title: 'Practice: finding the real advantage',
    minutes: 13,
    goals: [
      'Map a firm’s activities on a value chain',
      'Test a claimed strength with VRIO and real evidence',
      'See how activities that fit together are hard to copy',
    ],
    steps: [
      {
        say: 'Last lesson looked at the industry. Today we look inside one firm and ask a hard question: what does it do that rivals cannot easily copy?',
        board: {
          title: 'Finding the Real Advantage',
          lines: [
            'The value chain: where a firm does its work',
            'VRIO with evidence, not hope',
            'Fit: activities that support each other',
            'The claims that sound good and mean little',
          ],
        },
      },
      {
        say: 'Michael Porter’s value chain splits a firm into activities. Each one adds cost, and each can add value or lower cost.',
        board: {
          title: 'The value chain',
          lines: [
            'Primary: inbound logistics, operations, outbound logistics',
            'Primary: marketing and sales, service',
            'Support: infrastructure, HR, technology, purchasing',
            'Ask of each: does it lower cost or add value?',
          ],
        },
      },
      { say: 'A worked example: a warehouse club. Few items, sold in bulk. Plain warehouses. Members pay a yearly fee to shop there at all.' },
      { say: 'Few items means huge orders of each, so suppliers give the best prices. Bulk packs and plain shelves cut labor. Each choice lowers cost.' },
      { say: 'The fee matters most. Members pay before they buy anything, so the club can price goods close to cost, and the fee becomes much of its profit.' },
      {
        solve: {
          title: 'How much profit comes from fees?',
          prompt: 'A warehouse club has 2 million members who each pay $65 a year. Its operating income is $180 million. What percent of operating income do the fees equal? Round to one decimal.',
          answer: 72.2,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Fees = members × fee per member.',
            '2,000,000 × $65 = $130 million. Divide by $180 million.',
          ],
          solution: 'Fees = 2,000,000 × $65 = $130,000,000. Share = 130 ÷ 180 = 0.722, so about 72.2 percent. The club earns most of its profit from fees, so it can sell goods at thin margins.',
          after: 'Most of the profit comes from the fee. That is why the low prices are possible, and why they are hard to match.',
        },
      },
      {
        say: 'Now test claims with VRIO, from lesson 2. The rule for practice: each answer needs a fact. “We think so” is not a fact.',
        board: {
          title: 'VRIO with evidence',
          lines: [
            'Valuable: do customers pay for it, or does it cut cost?',
            'Rare: how many rivals have it today?',
            'Costly to imitate: could a rich rival copy it in 2 years?',
            'Organized: does the firm actually use it well?',
          ],
        },
      },
      {
        check: {
          ask: 'A bike shop says its edge is “great customer service.” What should you ask first?',
          replies: [
            'What evidence shows it, and do rivals offer the same?',
            'How many bikes it sells',
            'Nothing: good service is always an advantage',
          ],
          right: 0,
          why: 'Nearly every firm claims great service. Ask for proof, such as reviews or repeat buyers, and check whether rivals match it. If they do, it is not rare.',
        },
      },
      { say: 'Here are the claims I distrust most: “our people,” “our quality,” “our service.” They may be true. Ask for proof, and ask if rivals say the same.' },
      { say: 'Another mistake: naming an outcome as a cause. A big market share is a result. The advantage is whatever produced it.' },
      {
        say: 'The strongest advantage is often not one thing but a set of activities that fit together. Porter called this fit. A rival must copy all of it.',
        board: {
          title: 'Fit: IKEA',
          lines: [
            'Flat-pack furniture, assembled by the customer',
            'Big stores outside town, with self-service',
            'Designs made to ship flat and cost little',
            'Each choice supports the others: low price',
          ],
        },
      },
      { say: 'A rival could copy flat packs in a year. Copying the designs, the stores, the supply chain and the habit of self-service all at once is much harder.' },
      {
        check: {
          ask: 'Why is a system of activities that fit together harder to copy than one activity?',
          replies: [
            'It is protected by a patent',
            'A rival must copy many linked choices at once, and copying only some may hurt it',
            'It costs nothing to run',
          ],
          right: 1,
          why: 'Each part depends on the others. A rival that copies one part without the rest often gets the cost without the benefit.',
        },
      },
      {
        code: {
          title: 'A VRIO verdict on one strength',
          kind: 'write',
          prompt: 'Pick one strength of a real firm you know. In 3 to 6 sentences, test it on all four VRIO questions, give one fact, and end with a verdict: parity, temporary or sustained advantage.',
          starter: 'Their strength is that they are really good.',
          tests: [
            { name: 'Asks if it is valuable', uses: '\\bvaluable\\b|\\bvalue\\b', flags: 'i' },
            { name: 'Asks if it is rare', uses: '\\brare\\b|\\bfew rivals\\b|\\bno rival', flags: 'i' },
            { name: 'Asks if it is hard to copy', uses: '\\b(copy|imitate|imitation)\\b', flags: 'i' },
            { name: 'Asks if the firm is organized to use it', uses: '\\borgani[sz]', flags: 'i' },
            { name: 'Gives a verdict', uses: '\\b(parity|temporary|sustained|lasting)\\b', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
          ],
          hints: [
            'Name the firm and the strength first: “My local grocer’s strength is its butcher counter.”',
            'Then one sentence each: valuable (a fact), rare, hard to copy, organized. End: “Verdict: a temporary advantage.”',
          ],
          solution: 'My local grocer’s strength is its in-store butcher counter. It is valuable, because shoppers pay more for cuts made to order, and the counter is always busy on weekends. It is rare, since only one of the four other grocers in town has one. It is not very hard to copy, because a rival could hire a butcher and build a counter in a year. The store is organized to use it, with two trained butchers and long hours. Verdict: a temporary advantage.',
          review: 'The professor looks for all four VRIO questions answered with at least one real fact, and a verdict that follows from them.',
          after: 'Honest, and backed by a fact. Most strengths turn out to be temporary. Knowing that is useful.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a firm’s advantage and the results it produces, using market share as the example.',
          look: ['result', 'cause', 'share', 'copy', 'activity'],
          model: 'Market share is a result. The advantage is what caused it, such as lower costs from a set of activities that fit together. To judge an advantage, look at the cause and ask whether rivals could copy it.',
        },
      },
      { pause: 'Any questions so far? Bring me a firm you admire and we will find what really makes it win.' },
      { say: 'Fit can also break. When a firm changes one activity to save money, check what else that activity was holding up.' },
      { say: 'Next lesson: you have the industry and the firm. Now you choose what to do, and you defend the choice.' },
    ],
    recap: [
      'The value chain splits a firm into activities that each add cost, and may add value.',
      'Test each claimed strength with VRIO, and back every answer with a fact.',
      'Be wary of “our people, quality, service” claims and of outcomes named as causes.',
      'Activities that fit together are much harder to copy than any one of them.',
    ],
    words: [
      { term: 'value chain', means: 'the activities a firm does to make, sell and support what it offers' },
      { term: 'primary activities', means: 'value chain steps that make, move, sell and service the product' },
      { term: 'support activities', means: 'value chain steps that help the rest: HR, technology, purchasing, infrastructure' },
      { term: 'fit', means: 'when a firm’s activities support each other, making the whole hard to copy' },
      { term: 'competitive parity', means: 'having what rivals have: needed to compete, but no edge' },
    ],
    homework: {
      deed: 'Map a real firm’s value chain and test its edge with VRIO',
      how: '1. Pick a firm you can see up close: a store you shop at, a place you have worked.\n2. Draw a value chain on one page: write one real activity under each of the five primary steps.\n3. Circle the activity you think gives it an edge.\n4. Test it on the four VRIO questions, each with one fact (a review, a price, a visit).\n5. Write your verdict: parity, temporary or sustained. Save or photograph the page.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mgt304-7',
    title: 'Practice: choosing and defending a strategy',
    minutes: 14,
    goals: [
      'Tell a real strategy from a goal or a slogan',
      'Compare options fairly with a weighted scoring matrix',
      'Defend a choice by naming its trade-off and its biggest risk',
    ],
    steps: [
      {
        say: 'You know the industry and the firm. Now the hard part: choosing. Today you compare real options and defend the one you pick.',
        board: {
          title: 'Choosing and Defending',
          lines: [
            'A goal is not a strategy',
            'Three options, always, including “keep going”',
            'Score them fairly',
            'Defend the choice: trade-off and risk',
          ],
        },
      },
      { say: '“Grow sales 20 percent” is a goal. It says nothing about how. A strategy says where you will compete and how you will win there.' },
      {
        say: 'Richard Rumelt, in Good Strategy Bad Strategy, gives a test. A real strategy has three parts. Copy them.',
        board: {
          title: 'The kernel of a strategy (Rumelt)',
          lines: [
            'Diagnosis: what is really going on? the key problem',
            'Guiding policy: the overall approach to that problem',
            'Coherent actions: steps that support each other',
            'Missing a part? It is a wish, not a strategy',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a strategy, not just a goal?',
          replies: [
            'Be the number one gym in town by 2027',
            'Win busy parents with 30-minute classes and childcare, and drop late-night hours',
            'Grow members 15 percent next year',
          ],
          right: 1,
          why: 'It names who to serve, how to win them and what to give up. The other two are targets that say nothing about how.',
        },
      },
      { say: 'Next, write at least three real options. Always include “keep doing what we do now.” It is a real choice, and it has risks too.' },
      { say: 'A worked case: a small gym is losing members to a cheap chain. Option A: cut prices. Option B: serve busy parents. Option C: keep going.' },
      {
        say: 'To compare options fairly, use a weighted scoring matrix. Agree the criteria and weights first, before anyone scores.',
        board: {
          title: 'Weighted scoring',
          lines: [
            '1. Pick 3 to 5 criteria: profit, fit, risk, cost',
            '2. Weight them so the weights add to 1',
            '3. Score each option 1 to 5 on each criterion',
            '4. Multiply and add: highest total wins the debate',
            '5. Then ask: does the winner feel wrong? Why?',
          ],
        },
      },
      {
        lab: {
          title: 'Score the gym’s three options',
          at: 2,
          intro: 'Come to the project wall. Delphine has the gym’s three options on cards and three criteria. Score them with me.',
          steps: [
            {
              do: 'Read the weights',
              see: 'Profit 0.5, fit with the gym’s strengths 0.3, low risk 0.2. The owner agreed them yesterday, before seeing any option.',
            },
            {
              do: 'Score option A, cut prices',
              ask: 'The chain has much lower costs. How well does a price cut fit the small gym?',
              replies: [
                'Poorly: it fights the chain on the chain’s strength',
                'Very well: low price always wins',
                'It makes no difference',
              ],
              right: 0,
              why: 'A price war against a lower-cost rival usually ends badly. Fit scores 1 and profit scores 2.',
            },
            {
              do: 'Score option B, busy parents',
              see: 'Profit 4, fit 5 (the gym has small rooms and friendly trainers), risk 2 (childcare brings state rules and insurance). Delphine writes the numbers on the card.',
            },
            {
              do: 'Add up option B',
              ask: 'What is option B’s weighted total?',
              replies: ['3.9', '3.7', '11.0'],
              right: 0,
              why: '4 × 0.5 + 5 × 0.3 + 2 × 0.2 = 2.0 + 1.5 + 0.4 = 3.9. Eleven is the unweighted sum.',
            },
            {
              do: 'Compare',
              see: 'Option A totals 1.7 and option C totals 2.8. B wins at 3.9. Delphine writes the biggest risk beside it: childcare must meet state rules and be run well.',
            },
          ],
          record: 'Write down one criterion and weight you would add for a business you know, and why it matters.',
          after: 'The matrix does not decide for you. It makes the reasons visible, so people argue about the right things.',
        },
      },
      {
        solve: {
          title: 'A weighted score',
          prompt: 'A bookshop weighs its options: profit 0.4, fit 0.4, low risk 0.2. Its “keep going” option scores profit 3, fit 3, low risk 1. What is its weighted total?',
          answer: 2.6,
          hints: [
            'Multiply each score by its weight.',
            '3 × 0.4 + 3 × 0.4 + 1 × 0.2.',
          ],
          solution: '3 × 0.4 = 1.2. 3 × 0.4 = 1.2. 1 × 0.2 = 0.2. Total = 1.2 + 1.2 + 0.2 = 2.6.',
          after: 'Two point six. Doing nothing is rarely free, and the score shows it.',
        },
      },
      { say: 'Notice what the scores hide. A total like 3.9 looks exact, but it rests on judgments. Write the reason beside every score.' },
      { say: 'The mistakes. Weights set after the scores, to make a favorite win. Scores with no reasons. And options that are not real, put up to lose.' },
      {
        say: 'Roger Martin offers another check: for each option, ask what would have to be true for it to be the right choice. Then test the weakest one.',
        board: {
          title: 'What would have to be true?',
          lines: [
            'Option B wins only if…',
            'enough busy parents live nearby',
            'they will pay more for childcare and short classes',
            'the gym can run childcare safely and legally',
            'Test the one you are least sure of first',
          ],
        },
      },
      { say: 'Defending a choice is not winning an argument. Say what you chose, what you gave up, and the strongest reason against it.' },
      {
        check: {
          ask: 'A manager challenges your pick. What is the strongest defense?',
          replies: [
            'Repeat the total score louder',
            'Name the trade-off, admit the biggest risk, and say how you will test it early',
            'Say the decision is final',
          ],
          right: 1,
          why: 'Owning the trade-off and the risk shows you thought it through, and a cheap early test turns doubt into evidence.',
        },
      },
      { say: 'Keep the trade-off on the page. If option B wins, the gym stops chasing every customer. Saying no to late-night lifters is part of the plan.' },
      {
        explain: {
          ask: 'Explain why “grow sales 20 percent” is not a strategy, and what you would add to make it one.',
          look: ['goal', 'how', 'diagnosis', 'policy', 'actions', 'trade-off'],
          model: 'It is a goal: it says what we want but not how. A strategy adds a diagnosis of the problem, a guiding policy for where and how to win, coherent actions, and what we will stop doing.',
        },
      },
      { pause: 'Any questions so far? Ask me about choosing weights when people disagree.' },
      { say: 'Next lesson: you will set measures for your choice, and learn to check your own work before anyone else does.' },
    ],
    recap: [
      'A goal says what you want; a strategy says where to compete and how to win, with a trade-off.',
      'Rumelt’s kernel: diagnosis, guiding policy, coherent actions.',
      'Score at least three real options, with criteria and weights agreed before scoring.',
      'Defend a choice by naming what you gave up, the biggest risk and how you will test it.',
    ],
    words: [
      { term: 'kernel of strategy', means: 'Rumelt’s three parts: a diagnosis, a guiding policy and coherent actions' },
      { term: 'guiding policy', means: 'the overall approach chosen to deal with the problem the diagnosis found' },
      { term: 'weighted scoring matrix', means: 'a table that scores options on criteria, each multiplied by an agreed weight' },
      { term: 'status quo', means: 'the way things are now; keeping it is an option too' },
      { term: 'what would have to be true', means: 'the conditions an option needs to succeed, listed so they can be tested' },
    ],
    homework: {
      deed: 'Score three options for a real choice with a weighted matrix',
      how: '1. Pick a real choice: a business idea, a club’s plan, or your own next step (a job, a course, a move).\n2. Write three real options, one of them “keep going as I am.”\n3. Choose three or four criteria and weights that add to 1. Write them down before scoring.\n4. Score each option 1 to 5, with a reason for each score, and add up the totals in a spreadsheet or on paper.\n5. Under the winner, write its trade-off, its biggest risk and one cheap way to test it. Save the sheet.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mgt304-8',
    title: 'Practice: measures, and checking your own work',
    minutes: 13,
    goals: [
      'Define a measure fully: formula, baseline, target, owner',
      'Spot vanity metrics and the trap of Goodhart’s law',
      'Check a strategy page with a short list before sharing it',
    ],
    steps: [
      {
        say: 'In lesson 4 you met the scorecard. Today you build measures that hold up, and learn to check your own strategy before others do.',
        board: {
          title: 'Measures, and Checking Your Work',
          lines: [
            'A measure fully defined',
            'Vanity metrics and Goodhart’s law',
            'Growth over several years: CAGR',
            'Your self-check list',
          ],
        },
      },
      {
        say: 'A measure is not just a name. “Customer loyalty” could mean five things. Write down every part, so everyone counts it the same way.',
        board: {
          title: 'A measure, fully defined',
          lines: [
            'Formula: exactly what is counted, and divided by what',
            'Source: where the number comes from',
            'Baseline: where it stands today',
            'Target and date: where it should be, by when',
            'Owner and rhythm: who reports it, how often',
          ],
        },
      },
      { say: 'Worked example. Measure: repeat rate. Formula: customers who buy again within 60 days, divided by first-time buyers that month.' },
      { say: 'Source: the sales system. Baseline: 22 percent. Target: 30 percent by December. Owner: the store manager, reported monthly.' },
      {
        say: 'Beware vanity metrics. They grow and look good but do not tell you what to do. Prefer measures tied to a decision.',
        board: {
          title: 'Vanity or useful?',
          lines: [
            'Vanity: app downloads, page views, total followers',
            'Useful: active users this week, repeat rate',
            'Useful: profit per customer, on-time deliveries',
            'Test: if it moved, would we act differently?',
          ],
        },
      },
      {
        check: {
          ask: 'An app maker’s strategy is to keep users coming back. Which is the most useful measure?',
          replies: [
            'Total downloads since launch',
            'Share of new users still active after 30 days',
            'Number of social media followers',
          ],
          right: 1,
          why: 'Thirty-day retention tracks the strategy itself and shows whether a change helped. Total downloads only ever go up.',
        },
      },
      { say: 'Goodhart’s law, in its common form: when a measure becomes a target, it stops being a good measure. People learn to hit the number.' },
      { say: 'A call center paid for short calls got short calls, and angry customers who had to call back. Pair a speed measure with a quality one.' },
      {
        say: 'Strategy plays out over years, so we measure growth over years. Compound annual growth rate, CAGR, is the steady yearly rate that gets you there.',
        board: {
          title: 'CAGR',
          lines: [
            'CAGR = (end ÷ start)^(1 ÷ years) − 1',
            'Sales $2.0M to $2.42M in 2 years',
            '(2.42 ÷ 2.0)^(1/2) − 1 = 1.1 − 1 = 10%',
            'Not the same as total growth (21%) ÷ 2',
          ],
        },
      },
      {
        solve: {
          title: 'Compound annual growth',
          prompt: 'A firm’s members grew from 5,000 to 7,290 over 3 years. What is the compound annual growth rate, in percent?',
          answer: 13.4,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide end by start: 7,290 ÷ 5,000 = 1.458.',
            'Take the cube root of 1.458 (raise it to the power 1/3), then subtract 1.',
          ],
          solution: '7,290 ÷ 5,000 = 1.458. 1.458^(1/3) ≈ 1.134. 1.134 − 1 = 0.134, so about 13.4 percent a year.',
          after: 'Right. Total growth was almost 46 percent, but the yearly rate is 13.4. Report the one that fits the question.',
        },
      },
      { say: 'When you report CAGR, name the start and end years. Picking a flattering start year is an old trick. Do not use it, and watch for it.' },
      {
        code: {
          title: 'Turn a vague goal into an OKR',
          kind: 'write',
          prompt: 'Rewrite the vague goal as one objective and two or three key results. Each key result needs a number and a date. Write it as plain sentences.',
          starter: 'We want happier customers.',
          tests: [
            { name: 'Has an objective', uses: '\\bobjective\\b', flags: 'i' },
            { name: 'Has key results', uses: '\\bkey results?\\b|\\bKR\\b', flags: 'i' },
            { name: 'At least two numbers', count: '\\b\\d+(\\.\\d+)?\\b', min: 2 },
            { name: 'Gives a date or period', uses: '\\b(by|before|within|end of)\\b.*\\b(January|February|March|April|May|June|July|August|September|October|November|December|Q[1-4]|quarter|year|month|days|weeks|\\d{4})\\b', flags: 'i' },
            { name: 'Between 30 and 110 words', words: [30, 110] },
          ],
          hints: [
            'Start: “Objective: make our regulars feel known and come back more often.”',
            'Then: “Key result 1: raise the 60-day repeat rate from 22% to 30% by December.” Add one more with a number.',
          ],
          solution: 'Objective: make our regulars feel known and come back more often. Key result 1: raise the 60-day repeat rate from 22% to 30% by December. Key result 2: lift our average review score from 4.1 to 4.5 by the end of Q4. Key result 3: answer every complaint within 2 days, every month.',
          review: 'The professor looks for an objective in words and key results that are numbers with dates, measured the same way each time.',
          after: 'Now anyone can tell in December whether it worked. That is the whole point.',
        },
      },
      { say: 'Now checking your own work. Every strategy analyst I trust runs a short list before sending anything. Here is mine.' },
      {
        say: 'Run this list on every strategy page you write. It takes ten minutes and catches most of what a boss would catch.',
        board: {
          title: 'The self-check',
          lines: [
            'Is the diagnosis backed by facts with sources?',
            'Does every action serve the guiding policy?',
            'Is the trade-off stated: what we will not do?',
            'Does each measure have a baseline, target and owner?',
            'Did I redo every number from scratch?',
          ],
        },
      },
      {
        check: {
          ask: 'You find that one action in your plan does not serve the guiding policy. What should you do?',
          replies: [
            'Keep it, since more actions look better',
            'Cut it or change it, so all the actions pull the same way',
            'Hide it at the end of the page',
          ],
          right: 1,
          why: 'Actions that do not fit spread money and attention thin. Coherent actions are one of the three parts of Rumelt’s kernel.',
        },
      },
      { say: 'One more habit: give the page to someone outside the work and ask them to say it back to you. If they cannot, it is not yet clear.' },
      {
        note: {
          prompt: 'Name one measure from your work or your life that people chase in a way that hurts the real goal. What would you pair it with?',
          example: 'Number of practice problems done. People rush easy ones. Pair it with the score on a weekly quiz.',
        },
      },
      { pause: 'Any questions? That ends the practice unit. Next we see how strategy is done on the job.' },
    ],
    recap: [
      'Define every measure: formula, source, baseline, target and date, owner and rhythm.',
      'Prefer measures that would change a decision; drop vanity metrics.',
      'When a measure becomes a target people game it, so pair speed with quality.',
      'Before sharing, run the self-check: facts, coherence, trade-off, measures, numbers redone.',
    ],
    words: [
      { term: 'baseline', means: 'where a measure stands now, before the change' },
      { term: 'vanity metric', means: 'a number that looks good but does not guide any decision' },
      { term: 'Goodhart’s law', means: 'when a measure becomes a target, it stops being a good measure' },
      { term: 'CAGR', means: 'compound annual growth rate: the steady yearly rate from a start value to an end value' },
      { term: 'coherence', means: 'when all the actions of a plan support the same guiding policy' },
    ],
    homework: {
      deed: 'Define three measures fully for a real goal and run the self-check',
      how: '1. Take the scorecard from lesson 4’s homework, or a goal from work or your life.\n2. Pick three measures. For each, write the formula, source, baseline (measure it today if you can), target and date, owner and how often.\n3. Mark any that are vanity metrics and replace them.\n4. Pair any speed or count measure with a quality one.\n5. Run the five-line self-check on the page, fix what fails, and save it.',
      link: 'https://www.whatmatters.com',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mgt304-9',
    title: 'On the job: sizing a market for an owner',
    minutes: 14,
    goals: [
      'Size a market two ways, top-down and bottom-up',
      'Find free U.S. data on households, spending and businesses',
      'Keep an assumptions log and say how sure you are',
    ],
    steps: [
      {
        say: 'Unit 3 is on the job: how strategy work is done by people paid to do it. Each lesson is a real kind of request, with real tools.',
        board: {
          title: 'MGT 304 · Unit 3 · On the Job',
          lines: [
            'Lesson 9: sizing a market for an owner',
            'Lesson 10: reading a rival’s annual report',
            'Lesson 11: the planning meeting, and its rules',
            'Lesson 12: the recommendation memo and pitch',
          ],
        },
      },
      { say: 'Here is the request. Marisol owns three pet supply stores. She emails: “Should we add dog grooming? How big is the market here?”' },
      { say: 'Analysts call this sizing a market. Investors, banks and owners ask for it before almost any new venture. It is one of the most common strategy tasks.' },
      {
        say: 'There are three sizes. Use the words carefully, because owners hear the biggest number and stop listening.',
        board: {
          title: 'TAM, SAM, SOM',
          lines: [
            'TAM: total market, all spending on the service',
            'SAM: the part you can serve: your area, your type',
            'SOM: the share you can really win in a few years',
            'Plan on SOM. Mention TAM only for context.',
          ],
        },
      },
      {
        say: 'Size it two ways. Top-down starts from a big published number and narrows. Bottom-up counts customers, visits and prices.',
        board: {
          title: 'Two ways to size',
          lines: [
            'Top-down: national spending × your area’s share',
            'Bottom-up: households × share with dogs',
            '   × grooms a year × price',
            'If the two land far apart, find out why',
          ],
        },
      },
      {
        solve: {
          title: 'A bottom-up market size',
          prompt: 'Marisol’s area has 40,000 households. Suppose 40% have a dog, a groomed dog is groomed 4 times a year, half of dog owners use paid grooming, and a groom costs $60. What is the yearly grooming market, in dollars?',
          answer: 1920000,
          unit: 'dollars',
          hints: [
            'Households with a dog: 40,000 × 0.40. Then half of those use paid grooming.',
            '40,000 × 0.40 × 0.5 = 8,000 dog households. × 4 grooms × $60.',
          ],
          solution: 'Dog households = 40,000 × 0.40 = 16,000. Paying for grooming = 16,000 × 0.5 = 8,000. Grooms = 8,000 × 4 = 32,000 a year. Market = 32,000 × $60 = $1,920,000. This is her SAM; her SOM is the share she could win.',
          after: 'About $1.9 million a year. Now we check where each of those numbers came from.',
        },
      },
      {
        lab: {
          title: 'Finding the numbers',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has a laptop open. Each number in the estimate needs a source. Help him pick one.',
          steps: [
            {
              do: 'Find the number of households',
              ask: 'Where is the best free source for households in her county?',
              replies: [
                'The U.S. Census Bureau’s American Community Survey',
                'A post on a pet forum',
                'A guess from a friend',
              ],
              right: 0,
              why: 'The American Community Survey gives households for every county and many towns, free at data.census.gov.',
            },
            {
              do: 'Find spending on pet services',
              ask: 'Where can he find what households spend on pets?',
              replies: [
                'The Bureau of Labor Statistics Consumer Expenditure Survey',
                'Marisol’s own sales only',
                'A rival’s ad',
              ],
              right: 0,
              why: 'The BLS Consumer Expenditure Survey reports average household spending by category, including pets. It is a sound top-down start.',
            },
            {
              do: 'Count the rivals',
              see: 'Rashid looks up NAICS code 812910, pet care except veterinary, in the Census Bureau’s County Business Patterns. Her county has 14 such businesses. He adds a map search to check.',
            },
            {
              do: 'Ask real customers',
              see: 'Marisol puts a short, three-question card at her registers for two weeks: do you have a dog, do you pay for grooming, how often? 212 shoppers answer.',
            },
          ],
          record: 'Which number in the estimate would you trust least, and how could you check it?',
          after: 'Public data for the big numbers, your own customers for the local ones. Real analysts mix both.',
        },
      },
      { say: 'Notice a catch in the card survey. Her shoppers already spend on pets, so they may groom more than most. Say that in the report.' },
      {
        check: {
          ask: 'The top-down estimate is $1.1 million and the bottom-up one is $1.9 million. What should you do?',
          replies: [
            'Report the bigger one, since it looks better',
            'Find which assumption drives the gap and test it',
            'Average them and say nothing',
          ],
          right: 1,
          why: 'A gap means an assumption is off. Here the share using paid grooming is the usual suspect. Find it, test it and say so in the report.',
        },
      },
      { say: 'Every number you assumed goes in an assumptions log: the number, its source, the date and how sure you are. A spreadsheet tab is fine.' },
      {
        say: 'Here is how a working log looks. Your manager will read this tab before the answer, so keep it honest.',
        board: {
          title: 'The assumptions log',
          lines: [
            'Households 40,000 · ACS 5-year · high confidence',
            'Share with a dog 40% · survey · medium',
            'Paid grooming 50% · our card survey · low to medium',
            'Price $60 · 5 local price lists · high',
          ],
        },
      },
      { say: 'Then test the weak spots. If paid grooming is 30 percent, not 50, the market drops to about $1.15 million. Show that range.' },
      { say: 'Then her SOM. If she could win a quarter of local grooming within three years, that is about $290,000 to $480,000 a year.' },
      { say: 'Ethics matter here. An estimate is not a fact. Label it as an estimate, give the range, and never stretch numbers to please the person paying.' },
      {
        check: {
          ask: 'Marisol hopes for a big number to show her bank. The honest estimate is modest. What do you do?',
          replies: [
            'Raise the assumptions until the number looks good',
            'Give the honest range with sources, and show what would make it bigger',
            'Refuse to give any number',
          ],
          right: 1,
          why: 'A bank will test the numbers too. An honest range with sources protects her and you, and shows what she could do to grow it.',
        },
      },
      { say: 'Last, the reply. Answer first: “The grooming market here is about $1.2 to $1.9 million a year. Here is how we got it, and what we are unsure of.”' },
      {
        note: {
          prompt: 'Write the three numbers you would need to size the market for a service you use. Where would you find each one?',
          example: 'Car washes in my city: number of cars (state DMV data), washes a year (a quick survey), price (posted prices).',
        },
      },
      { pause: 'Any questions so far? Ask me how to find data for a market you care about.' },
    ],
    recap: [
      'TAM is everything, SAM is what you can serve, SOM is what you can really win.',
      'Size a market top-down and bottom-up, and explain any gap.',
      'Free U.S. sources: the Census Bureau’s ACS and County Business Patterns, and the BLS spending survey.',
      'Keep an assumptions log, show a range, and never stretch numbers to please anyone.',
    ],
    words: [
      { term: 'market sizing', means: 'estimating how much is spent each year on a product or service in a market' },
      { term: 'TAM', means: 'total addressable market: all spending on the offer' },
      { term: 'SAM', means: 'serviceable available market: the part of TAM your firm can reach' },
      { term: 'SOM', means: 'serviceable obtainable market: the share you can realistically win' },
      { term: 'NAICS code', means: 'the U.S. industry code used to classify businesses in government data' },
      { term: 'assumptions log', means: 'a list of each assumed number, its source and how sure you are' },
    ],
    homework: {
      deed: 'Size a local market both ways with a sourced assumptions log',
      how: '1. Pick a service in your area: dog grooming, tutoring, car washes, coffee.\n2. Bottom-up: find households or people at data.census.gov, then estimate the share who buy, how often and the price (check real price lists).\n3. Top-down: start from a published national or state figure and scale it to your area.\n4. Put both in a spreadsheet with a tab listing every assumption, its source and your confidence.\n5. Write two sentences: the range, and the assumption you trust least.',
      link: 'https://data.census.gov',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mgt304-10',
    title: 'On the job: reading a rival’s annual report',
    minutes: 14,
    goals: [
      'Find a public company’s 10-K on SEC EDGAR and know its main parts',
      'Pull a rival’s strategy, risks and margins from it',
      'Gather competitor facts legally and ethically',
    ],
    steps: [
      {
        say: 'A new request. Your manager writes: “Our biggest rival just posted its annual report. Give me one page on its strategy by Friday.”',
        board: {
          title: 'Reading a Rival’s Annual Report',
          lines: [
            'The 10-K: where to find it, what is in it',
            'Strategy, risks and margins, from the source',
            'Competitive intelligence: legal and ethical',
            'The one-page competitor brief',
          ],
        },
      },
      { say: 'U.S. public companies must file a yearly report with the Securities and Exchange Commission. It is called the 10-K, and it is free to read.' },
      { say: 'Find it on SEC EDGAR: search the company name and filter for 10-K. Most companies also post it on their investor relations page.' },
      {
        say: 'A 10-K is long. Strategy analysts go straight to four parts. Copy where to look.',
        board: {
          title: 'Where to look in a 10-K',
          lines: [
            'Item 1, Business: what it sells, to whom, how',
            'Item 1A, Risk Factors: what it fears',
            'Item 7, MD&A: management explains the year',
            'Item 8, Financials, with segment results in the notes',
          ],
        },
      },
      {
        check: {
          ask: 'You want to know what threats the rival itself worries about. Which part do you read first?',
          replies: [
            'Item 1A, Risk Factors',
            'The cover page',
            'The list of exhibits',
          ],
          right: 0,
          why: 'Risk Factors is where the company must describe the main risks it faces. Lawyers write it broadly, so look for risks that are new or specific.',
        },
      },
      { say: 'Read Item 1 with the five forces in mind. Who are the customers? Which suppliers matter? Whom does it name as competitors?' },
      { say: 'Read MD&A for what changed. Did prices rise? Did it open or close stores? Management’s own words show what it thinks its strategy is.' },
      {
        say: 'Then the numbers. Margins show how a strategy pays off. A cost leader has thin margins on high volume. A differentiator has fatter ones.',
        board: {
          title: 'Margins tell the story',
          lines: [
            'Gross margin = (revenue − cost of goods) ÷ revenue',
            'Operating margin = operating income ÷ revenue',
            'Compare to last year and to your own firm',
            'Segment notes show which businesses earn the most',
          ],
        },
      },
      {
        solve: {
          title: 'A rival’s operating margin',
          prompt: 'The rival’s 10-K shows revenue of $8.4 billion and operating income of $1.05 billion. What is its operating margin, in percent?',
          answer: 12.5,
          unit: 'percent',
          hints: [
            'Operating margin = operating income ÷ revenue.',
            '1.05 ÷ 8.4, then times 100.',
          ],
          solution: 'Operating margin = 1.05 ÷ 8.4 = 0.125 = 12.5 percent. If your own firm earns 7 percent, ask what the rival does differently: price, cost, or mix.',
          after: 'Twelve and a half. Now the question that matters: why is it higher than yours?',
        },
      },
      { say: 'Read the segment note too. A firm may earn most of its profit in one business while the headlines talk about another.' },
      { say: 'Other public sources help too: earnings call transcripts, investor presentations, job postings, product pages and customer reviews.' },
      {
        say: 'Gathering facts about rivals is called competitive intelligence. It is normal and legal, within clear limits.',
        board: {
          title: 'Competitive intelligence: the limits',
          lines: [
            'Yes: filings, news, ads, prices, reviews, trade shows',
            'Yes: talking with customers, openly, as yourself',
            'No: lying about who you are to get information',
            'No: asking a rival’s ex-employee for its secrets',
            'Stealing trade secrets is a crime under U.S. law',
          ],
        },
      },
      {
        check: {
          ask: 'A new hire offers you her old employer’s pricing file, from the rival. What do you do?',
          replies: [
            'Read it quickly and delete it',
            'Refuse it, and tell your manager or the legal team',
            'Use only the summary page',
          ],
          right: 1,
          why: 'That file is likely a trade secret. Using it can expose you and your firm to lawsuits and even criminal charges. Refuse it and report it.',
        },
      },
      { say: 'Private companies do not file 10-Ks. For them, use news, their websites, reviews, job ads and state business filings, and say your facts are thinner.' },
      {
        code: {
          title: 'A one-paragraph competitor brief',
          kind: 'write',
          prompt: 'Write a short brief to your manager on a rival: start with the main point, then give its strategy, one number from its filings, one risk it names, and what it means for your firm.',
          starter: 'Hi, I read the report. It was long. There is a lot in there about many things.',
          tests: [
            { name: 'Names the strategy (cost, differentiation, focus, growth)', uses: '\\b(cost|differentiat\\w*|focus|premium|low[- ]price|growth|expand\\w*)\\b', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Names a risk', uses: '\\brisk', flags: 'i' },
            { name: 'Says what it means for us', uses: '\\b(we|our|us)\\b', flags: 'i' },
            { name: 'Cites the source (10-K or annual report)', uses: '10-K|annual report|filing', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Between 60 and 150 words', words: [60, 150] },
          ],
          hints: [
            'Open with the point: “Bright Paws is chasing growth by opening grooming salons inside its stores.”',
            'Then one number from the 10-K, one named risk, and a closing line on what we should do.',
          ],
          solution: 'Bright Paws is chasing growth by adding grooming salons inside its stores. Its latest 10-K says services revenue grew 18% last year and now makes up 12% of sales. Its operating margin was 12.5%, well above our 7%. In its risk factors it names hiring and keeping trained groomers as a top risk. For us, that means groomers are the scarce resource: if we add grooming, we should plan pay and training first.',
          review: 'The professor looks for the main point first, a fact from the filing with a number, a named risk and a clear “so what” for our firm.',
          after: 'Point first, source named, a clear so what. That is a brief a busy manager will actually read.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would gather facts about a private rival, and where the line is between fair research and wrong conduct.',
          look: ['public', 'website', 'reviews', 'lie', 'secret', 'honest'],
          model: 'Use public sources: its website, news, reviews, job ads and state filings, and talk openly with customers as yourself. Never lie about who you are, and never take its secrets from a former employee.',
        },
      },
      { say: 'Keep a file on each main rival and update it every quarter. Strategy teams call this a competitor profile.' },
      { pause: 'Any questions so far? Ask me which part of a 10-K confuses you.' },
    ],
    recap: [
      'U.S. public companies file a 10-K each year; read it free on SEC EDGAR.',
      'Read Item 1, 1A, 7 and 8: the business, its risks, management’s view and the numbers.',
      'Margins show how a strategy pays off; compare them over time and with your own firm.',
      'Competitive intelligence uses public, honest sources. Never lie or take trade secrets.',
    ],
    words: [
      { term: '10-K', means: 'the yearly report a U.S. public company files with the SEC' },
      { term: 'EDGAR', means: 'the SEC’s free online database of company filings' },
      { term: 'MD&A', means: 'management’s discussion and analysis: the part of a 10-K where leaders explain the year' },
      { term: 'operating margin', means: 'operating income divided by revenue' },
      { term: 'competitive intelligence', means: 'gathering and analyzing legal, public facts about rivals' },
      { term: 'trade secret', means: 'business information kept secret because it gives value, protected by law' },
    ],
    homework: {
      deed: 'Read a real 10-K and write a one-page competitor brief',
      how: '1. Pick a public company in an industry you know.\n2. Find its latest 10-K on SEC EDGAR (search the name, filter for 10-K).\n3. Skim Item 1, Item 1A and Item 7 for 20 minutes. Note its strategy in one line, three risks, and one change from last year.\n4. Compute its operating margin from the income statement.\n5. Write a one-page brief: main point first, the facts with page or item numbers, and what a rival should do about it. Save it.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mgt304-11',
    title: 'On the job: the planning meeting, and its rules',
    minutes: 14,
    goals: [
      'Describe how firms run a yearly strategic planning cycle',
      'Use simple scenarios and expected value to weigh an uncertain choice',
      'Know the antitrust and ethics rules that bind strategy talk',
    ],
    steps: [
      {
        say: 'Today’s case: Delphine runs strategy for a regional chain of 40 hardware stores. The leaders meet off site for two days to set next year’s plan.',
        board: {
          title: 'The Planning Meeting, and Its Rules',
          lines: [
            'The yearly planning cycle',
            'Scenarios: planning for more than one future',
            'Stakeholders and the board',
            'The rules: antitrust and ethics',
          ],
        },
      },
      {
        say: 'Most mid-size and large firms plan strategy on a yearly rhythm, with the budget following. A common cycle looks like this.',
        board: {
          title: 'A yearly planning cycle',
          lines: [
            '1. Scan: industry, rivals, customers, own results',
            '2. Offsite: leaders debate and choose priorities',
            '3. Plans and budgets: each unit turns them into numbers',
            '4. Board review and approval',
            '5. Quarterly reviews against the scorecard',
          ],
        },
      },
      { say: 'Delphine’s job before the offsite is the pre-read: a short pack of facts and options, sent days ahead so the meeting is spent deciding.' },
      {
        check: {
          ask: 'Why send a pre-read before a strategy offsite?',
          replies: [
            'So people can skip the meeting',
            'So the meeting is spent deciding, not reading slides aloud',
            'Because the law requires it',
          ],
          right: 1,
          why: 'Leaders who arrive having read the facts can spend their scarce time debating options and making choices.',
        },
      },
      { say: 'The future is uncertain, so good teams plan for more than one. Shell made scenario planning famous in the 1970s, when it was ready for an oil shock.' },
      {
        say: 'A simple method: pick the two biggest uncertainties, give each two outcomes, and you get four scenarios. Test each option against all four.',
        board: {
          title: 'Two uncertainties, four scenarios',
          lines: [
            'Uncertainty 1: housing market up or down',
            'Uncertainty 2: online rival grows fast or slow',
            'Four futures: up/fast, up/slow, down/fast, down/slow',
            'A robust option does acceptably in all four',
          ],
        },
      },
      { say: 'If you can put rough odds on outcomes, expected value helps: multiply each outcome by its chance and add. It is a guide, not a verdict.' },
      {
        solve: {
          title: 'Expected value of a new store',
          prompt: 'Opening a new store earns $1,200 thousand in a good year (chance 50%), $400 thousand in a fair year (30%), and loses $600 thousand in a bad year (20%). What is its expected value, in thousands of dollars?',
          answer: 600,
          unit: 'thousand dollars',
          hints: [
            'Multiply each result by its chance. A loss is negative.',
            '0.5 × 1,200 + 0.3 × 400 + 0.2 × (−600).',
          ],
          solution: '0.5 × 1,200 = 600. 0.3 × 400 = 120. 0.2 × (−600) = −120. Expected value = 600 + 120 − 120 = 600 thousand dollars. Still ask: can the firm survive the bad year?',
          after: 'Six hundred thousand on average. A careful leader also asks whether one bad year could sink the firm.',
        },
      },
      { say: 'A strategy touches many people: owners, workers, customers, suppliers and towns. These are its stakeholders, and good plans name the effect on each.' },
      { say: 'The board of directors oversees strategy for the owners. Management proposes, the board questions and approves, and then holds leaders to it.' },
      {
        say: 'Now the rules. U.S. antitrust law, starting with the Sherman Act of 1890, bans agreements between competitors that limit competition.',
        board: {
          title: 'Never agree with a competitor on…',
          lines: [
            'Prices, discounts or price increases',
            'Which customers or areas each will serve',
            'Wages, or not hiring each other’s workers',
            'Bids: who will win a contract',
            'Price fixing can be a felony for the people involved',
          ],
        },
      },
      {
        lab: {
          title: 'A hard moment at the offsite',
          at: 1,
          intro: 'Come to the boardroom table. Play the second day of Delphine’s offsite with me. Some choices here are about strategy, and one is about the law.',
          steps: [
            {
              do: 'Read the agenda',
              see: 'Day two: 9:00 scenarios, 10:30 three options for growth, 1:00 decision, 2:30 owners and measures. Each item has an owner and an end time.',
            },
            {
              do: 'Hear the sales chief',
              ask: 'The sales chief says: “I met their pricing manager at the trade show. They’ll hold prices if we do.” What now?',
              replies: [
                'Stop the talk, tell him not to act on it, and call the company’s lawyer',
                'Agree, since it raises profit for both',
                'Write it in the plan, but keep it quiet',
              ],
              right: 0,
              why: 'An agreement with a rival to hold prices is price fixing, illegal under the Sherman Act. Even discussing it is dangerous. Stop it and get legal advice.',
            },
            {
              do: 'Test the options in each scenario',
              see: 'Rashid scores three options against the four scenarios. Opening big new stores does well only if housing rises. Adding a contractor delivery service does acceptably in all four.',
            },
            {
              do: 'Choose',
              ask: 'Which option is the more robust choice?',
              replies: [
                'Big new stores, since the best case is the biggest',
                'The contractor delivery service, since it holds up in every scenario',
              ],
              right: 1,
              why: 'A robust option is one that does acceptably in every future you can foresee. The big stores bet everything on one scenario.',
            },
          ],
          record: 'In your own words: what should you do if a talk with a competitor turns to prices?',
          after: 'Strategy is a hard contest, but a fair one. Win with better choices, never with a deal behind the customer’s back.',
        },
      },
      { say: 'At trade groups and conferences, talk about the industry in general, never your own future prices. If talk turns to prices, leave and say why.' },
      { say: 'Ethics goes beyond the law. A plan that hits its numbers by misleading customers or cutting safety corners is a bad plan, even if it is legal.' },
      {
        check: {
          ask: 'Two rival hardware chains agree not to hire each other’s store managers. Under U.S. antitrust law this is:',
          replies: [
            'Fine, since no prices are involved',
            'Likely illegal: an agreement between competitors that limits workers’ options',
            'Required by labor law',
          ],
          right: 1,
          why: 'U.S. antitrust agencies treat no-poach and wage-fixing agreements between competing employers as illegal. Workers lose bargaining power.',
        },
      },
      { say: 'Delphine ends day two the way every meeting should end: each decision written down, with one owner and a date.' },
      {
        note: {
          prompt: 'Write two big uncertainties that could change the future of a business or career you care about, and the two outcomes of each.',
          example: 'Nursing: (1) hospital pay rises or stays flat; (2) remote care grows fast or slowly.',
        },
      },
      { pause: 'Any questions so far? Ask me about a gray area you have seen at work.' },
    ],
    recap: [
      'Firms plan on a yearly cycle: scan, offsite, plans and budgets, board approval, quarterly review.',
      'Scenarios test options against several futures; prefer options that hold up in all of them.',
      'Expected value weighs outcomes by their chances, but ask whether you could survive the worst.',
      'Never agree with competitors on prices, customers, wages or hiring. Ethics goes beyond the law.',
    ],
    words: [
      { term: 'offsite', means: 'a meeting away from the office where leaders plan and decide' },
      { term: 'pre-read', means: 'facts and options sent before a meeting so time is spent deciding' },
      { term: 'scenario planning', means: 'testing plans against several possible futures' },
      { term: 'expected value', means: 'the sum of each outcome times its chance' },
      { term: 'stakeholder', means: 'anyone affected by a firm’s choices: owners, workers, customers, suppliers, community' },
      { term: 'antitrust law', means: 'laws that protect competition, such as the Sherman Act in the U.S.' },
    ],
    homework: {
      deed: 'Build a four-scenario grid and test two options against it',
      how: '1. Pick a real decision: one for a business you know, or your own (a job offer, a move, a degree).\n2. Name the two biggest uncertainties, each with two outcomes, and draw a 2 × 2 grid of four scenarios.\n3. Write one line on how each of two options would do in each scenario.\n4. Mark which option is more robust and why.\n5. Save the grid. Read the FTC’s plain-language page on dealings with competitors.',
      link: 'https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mgt304-12',
    title: 'On the job: the recommendation memo and pitch',
    minutes: 13,
    goals: [
      'Write a recommendation with the answer first',
      'Build a short deck whose slide titles tell the story',
      'Ask for a clear decision and handle hard questions',
    ],
    steps: [
      {
        say: 'All that analysis is wasted if the decision-maker does not read it. Today: telling a strategy to a busy leader, in a memo and a short pitch.',
        board: {
          title: 'The Memo and the Pitch',
          lines: [
            'Answer first: the pyramid',
            'Situation, complication, resolution',
            'Slide titles that are sentences',
            'The ask, the questions, the follow-up',
          ],
        },
      },
      { say: 'Back to Marisol and her grooming question. Your work is done. She has ten minutes between store visits. What does she read first?' },
      {
        say: 'Barbara Minto’s pyramid principle, taught at McKinsey and since used widely: start with the answer, then the few reasons, then the evidence.',
        board: {
          title: 'The pyramid',
          lines: [
            'Top: the answer, in one sentence',
            'Middle: 2 to 4 reasons that support it',
            'Bottom: the facts behind each reason',
            'A reader who stops after line one still has the answer',
          ],
        },
      },
      { say: 'Open with a short story in three beats. Situation: what all agree on. Complication: what changed. Resolution: what we should do.' },
      { say: 'For Marisol: our stores sell pet food well. But customers now ask for grooming, and two rivals added it. So we should pilot it at one store.' },
      {
        check: {
          ask: 'Which is the best first line of a recommendation memo to Marisol?',
          replies: [
            'This memo describes the methods we used over three weeks.',
            'Pilot grooming at our largest store: the local market is $1.2–1.9 million a year.',
            'Pets are popular in the U.S.',
          ],
          right: 1,
          why: 'It gives the answer and the main reason at once. Methods and background belong lower down or in an appendix.',
        },
      },
      {
        say: 'A memo for a decision often fits on one page. Here is a structure that works in most firms.',
        board: {
          title: 'The one-page memo',
          lines: [
            'Recommendation, in one or two sentences',
            'Why: three reasons, each with its key fact',
            'Risks and how we will handle them',
            'Cost, timing, and the decision we need, by when',
            'Appendix: the analysis, for anyone who wants it',
          ],
        },
      },
      {
        say: 'For a pitch, keep it short. Each slide makes one point, and its title says the point as a full sentence. These are called action titles.',
        board: {
          title: 'Topic title or action title?',
          lines: [
            'Topic: “Market size”',
            'Action: “Local grooming is a $1.2–1.9M market”',
            'Topic: “Competitors”',
            'Action: “Only 3 of 14 rivals offer weekend slots”',
            'Read the titles alone: they should tell the story',
          ],
        },
      },
      { say: 'Five to eight slides is plenty for a decision. Put the detail in an appendix and bring it out only when asked.' },
      {
        check: {
          ask: 'Your deck has a slide titled “Survey results.” How would you improve it?',
          replies: [
            'Add more charts to it',
            'Retitle it with its point, like “Half of our dog owners already pay for grooming”',
            'Use a bigger font',
          ],
          right: 1,
          why: 'An action title tells the reader what the chart proves, so the story holds even for someone skimming.',
        },
      },
      { say: 'End with the ask. Say exactly what decision you need, by when, and what happens next if she says yes. Vague endings get vague answers.' },
      { say: 'Expect hard questions, and welcome them. List the five toughest before the meeting and prepare a short answer for each.' },
      { say: 'If you do not know an answer, say so, and promise a date. Never make up a number in the room. It costs trust you will need later.' },
      {
        code: {
          title: 'The recommendation email',
          kind: 'write',
          prompt: 'Write a short email to a decision-maker that starts with your recommendation, gives two or three reasons with facts, names one risk, and ends with a clear ask and a date.',
          starter: 'Hi, I wanted to share some thoughts. We looked at a lot of data and there are many things to consider. Let me know what you think.',
          tests: [
            { name: 'Recommends in the opening', uses: '^\\s*(Hi|Hello|Dear)?[^\\n]*\\n*[^.]*\\b(recommend|suggest|propose|should)\\b', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\d', min: 2 },
            { name: 'Names a risk', uses: '\\b(risk|downside|concern)\\b', flags: 'i' },
            { name: 'Asks for a decision', uses: '\\b(decision|approve|approval|go-ahead|sign off|decide)\\b', flags: 'i' },
            { name: 'Gives a date or day', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|tomorrow|next week)\\b', flags: 'i' },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'Open with the answer: “Hi Marisol, I recommend adding grooming at the Elm Street store first.”',
            'Then two reasons with numbers, one risk and how to handle it, and end: “Could you approve the pilot by Friday?”',
          ],
          solution: 'Hi Marisol,\n\nI recommend adding grooming at the Elm Street store first, as a six-month pilot. The local grooming market is about $1.2 to $1.9 million a year, and only 3 of the 14 nearby groomers offer weekend slots. Half of the dog owners in our card survey already pay for grooming. The main risk is hiring skilled groomers, so we would hire and train two before opening. Could you approve the pilot by Friday, so we can start hiring next week?\n\nThanks,\nAlex',
          review: 'The professor looks for the answer in the first line, reasons backed by numbers, an honest risk, and a specific ask with a date.',
          after: 'She can say yes from her phone between two store visits. That is the job.',
        },
      },
      {
        explain: {
          ask: 'Explain why a strategy memo should start with the recommendation instead of the background and methods.',
          look: ['answer', 'busy', 'reasons', 'decision', 'first'],
          model: 'Leaders are busy and may read only the first lines. Putting the answer first means they get the point at once, then the reasons and facts, and can decide quickly or ask about the part they doubt.',
        },
      },
      { pause: 'Any questions? That ends the on-the-job unit. Next, your own project.' },
      { say: 'After the meeting, send a short follow-up the same day: what was decided, who owns each next step, and by when.' },
    ],
    recap: [
      'Put the answer first, then two to four reasons, then the facts: the pyramid.',
      'Frame it as situation, complication, resolution.',
      'Use action titles: each slide’s title is the point it proves.',
      'End with a clear ask and a date; follow up in writing the same day.',
    ],
    words: [
      { term: 'pyramid principle', means: 'Minto’s rule: start with the answer, then the reasons, then the facts' },
      { term: 'SCR', means: 'situation, complication, resolution: a short story that sets up a recommendation' },
      { term: 'action title', means: 'a slide title that states the slide’s point as a full sentence' },
      { term: 'appendix', means: 'the detail kept at the back, for readers who want it' },
      { term: 'the ask', means: 'the specific decision you need, and by when' },
    ],
    homework: {
      deed: 'Write a one-page recommendation memo and a five-slide outline',
      how: '1. Take one analysis you did this class: the market size, the competitor brief or the scored options.\n2. Write a one-page memo: recommendation first, three reasons with facts, risks, cost and timing, and the decision you need by when.\n3. Write the titles of five slides as full sentences. Read them alone: do they tell the story?\n4. List the three hardest questions and a short answer to each.\n5. Send the memo to a friend or mentor and ask: what is my recommendation? Keep their reply.',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mgt304-13',
    title: 'Your project: plan a strategy brief',
    minutes: 14,
    goals: [
      'Choose a real organization and frame one strategic question about it',
      'Plan your sources, and ask permission where you need it',
      'Set four dated sittings to finish the brief',
    ],
    steps: [
      {
        say: 'Now it is your turn. For four lessons you will write one real strategy brief: a short, sourced answer to a real question about a real organization.',
        board: {
          title: 'MGT 304 · Your project: a Strategy Brief',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: do it: facts, analysis, options',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'It uses the whole class: the five forces, VRIO, scored options, measures and a memo. When you are done, it is a work sample you can show.' },
      {
        say: 'First, pick the organization. Choose one you can learn about honestly, from public facts or from people who agree to talk to you.',
        board: {
          title: 'Good choices',
          lines: [
            'A small business you work at or know well',
            'A family business, with the owner’s blessing',
            'A club, a church group or a nonprofit you belong to',
            'A public company, studied from its filings',
            'Or your own side business or career plan',
          ],
        },
      },
      { say: 'If you pick a public company, ask a question its leaders really face, such as entering a new market, and use its 10-K for facts.' },
      { say: 'If you pick your own career, treat yourself as the firm: your industry, your edge, your rivals for the same jobs, your options.' },
      { say: 'If you will use inside facts, ask the owner or leader first. Say what you are doing, what you will ask, and that private numbers stay private.' },
      {
        check: {
          ask: 'The café where you work lets you see its sales numbers. You want to put them in your portfolio. What is right?',
          replies: [
            'Post them, since you saw them at work',
            'Ask the owner first, and share only what she allows, or round and disguise them',
            'Change a few numbers and post the rest',
          ],
          right: 1,
          why: 'Sales numbers belong to the owner. Get permission, and when in doubt, round them, leave out the name, or show only percentages.',
        },
      },
      { say: 'Next, the question. A brief answers one strategic question. A topic like “the café” is not a question. “Should it add catering?” is.' },
      {
        say: 'A good question is specific, has a decision behind it, and can be answered with facts you can get in a few weeks.',
        board: {
          title: 'Topic or question?',
          lines: [
            'Topic: “the bookstore”',
            'Question: “Should it add a café corner, or events?”',
            'Topic: “my club’s future”',
            'Question: “How can we grow members 25% by spring?”',
            'Test: who would decide, and when?',
          ],
        },
      },
      { say: 'Then list your sources. Plan for at least five: some public, some first-hand. Write each next to the part of the brief it feeds.' },
      {
        say: 'Here is the outline you will fill. Two pages, plus one page of measures. Copy it into a document now.',
        board: {
          title: 'The brief, in five parts',
          lines: [
            '1. The question and the answer, in two sentences',
            '2. Diagnosis: five forces and the firm’s edge (VRIO)',
            '3. Three options, scored with a weighted matrix',
            '4. Recommendation, trade-off, risks',
            '5. A scorecard: four measures with owners and dates',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best project question?',
          replies: [
            'Is the pet store a good business?',
            'Should the pet store add grooming at its main store this year, and how would we know?',
            'What is strategy at the pet store?',
          ],
          right: 1,
          why: 'It names a decision, a place and a time, and asks how to measure success. The others are too broad to answer in a few weeks.',
        },
      },
      { say: 'Keep the scope small. One question, one organization, two pages. A small brief done well beats a big one left unfinished.' },
      {
        code: {
          title: 'Your project charter',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences: the organization, your strategic question, who would make the decision, at least three sources you will use, and the date you will finish.',
          starter: 'I will study a business.',
          tests: [
            { name: 'Asks a question', uses: '\\?|\\b(whether|should)\\b', flags: 'i' },
            { name: 'Names who decides', uses: '\\b(owner|manager|leader|board|president|director|decide|decision)\\b', flags: 'i' },
            { name: 'Names sources', uses: '\\b(source|sources|10-K|census|interview|survey|website|reviews|data)\\b', flags: 'i' },
            { name: 'Gives a finish date', uses: '\\b(by|on)\\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
          ],
          hints: [
            'Start with the organization and the question: “I will study Elm Street Books. My question is whether it should add a café corner or monthly events.”',
            'Then who decides (the owner), three sources (census data, reviews, a talk with the owner) and “I will finish by March 14.”',
          ],
          solution: 'I will study Elm Street Books, a small bookstore where I work on weekends. My question is whether it should add a café corner or a monthly events program to bring in more weekday customers. The owner, Ms. Hale, would make the decision, and she has agreed to a 20-minute interview. My sources will be census data on local households, online reviews of the store and its rivals, and the store’s own sales by weekday, which I will report only as percentages. I will finish by March 14.',
          review: 'The professor looks for a real organization, a decision-shaped question, a named decision-maker, varied sources and a firm date.',
          after: 'That is a charter. Pin it where you will see it. You will check the finished brief against it.',
        },
      },
      {
        note: {
          prompt: 'Which organization did you pick, and whose permission do you need? Write the first sentence you will say or send to them.',
          example: 'My cousin’s landscaping business. “I’m writing a strategy brief for a class. Could I ask you five questions, and keep any numbers private?”',
        },
      },
      { pause: 'Any questions so far? Ask me if your question is too big or too small.' },
      { say: 'Before you leave, put four sittings on your calendar: plan today, do it, check it, finish and show it. A plan with no dates is a wish.' },
    ],
    recap: [
      'Pick a real organization you can learn about honestly, and ask permission for inside facts.',
      'Frame one strategic question with a decision, a place and a time behind it.',
      'Plan five or more sources, public and first-hand, and the five-part outline.',
      'Keep the scope small and put four dated sittings on the calendar.',
    ],
    words: [
      { term: 'strategy brief', means: 'a short, sourced document that answers one strategic question' },
      { term: 'project charter', means: 'a short statement of a project’s question, scope, sources and deadline' },
      { term: 'scope', means: 'what a project covers, and what it leaves out' },
      { term: 'first-hand source', means: 'facts you gather yourself: an interview, a visit, a survey' },
      { term: 'confidential', means: 'information the owner has not agreed to share' },
    ],
    homework: {
      deed: 'Plan your strategy brief: pick, ask permission, write the charter',
      how: '1. Choose the organization. If you need inside facts, ask the owner or leader and agree what stays private.\n2. Write your strategic question so it names a decision, a place and a time.\n3. Write your charter: organization, question, decision-maker, five sources, finish date.\n4. Open a document with the five-part outline as headings.\n5. Put three more sittings on your calendar with dates. Save the charter.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mgt304-14',
    title: 'Your project: gather, analyze, choose',
    minutes: 14,
    goals: [
      'Gather facts from public and first-hand sources and log them',
      'Run the diagnosis: five forces and VRIO for your organization',
      'Score three options and pick a recommendation with its numbers',
    ],
    steps: [
      {
        say: 'You have a charter. Today you do the work: gather the facts, run the diagnosis, write the options and choose.',
        board: {
          title: 'MGT 304 · Project: do it',
          lines: [
            '1. Gather: public facts and one interview',
            '2. Diagnose: five forces, then VRIO',
            '3. Options: three, including “keep going”',
            '4. Choose: score them, check the numbers',
          ],
        },
      },
      { say: 'Start with public facts. Use what you learned in unit 3: census data, business counts, a rival’s 10-K if there is one, reviews and price lists.' },
      {
        say: 'Then one short interview, if you have permission. Twenty minutes, five open questions, notes taken. These work well.',
        board: {
          title: 'Five interview questions',
          lines: [
            'Why do your best customers choose you?',
            'Who do you lose customers to, and why?',
            'What has changed most in the last two years?',
            'What would you never do, even for more sales?',
            'If you had one extra hour a week, where would it go?',
          ],
        },
      },
      { say: 'Listen more than you talk. Do not give advice in the interview. Your job today is to learn, and the recommendation comes later, in writing.' },
      {
        check: {
          ask: 'In the interview the owner says “our quality is the best in town.” What do you do with it?',
          replies: [
            'Write it in the brief as a fact',
            'Note it as her view, then look for evidence: reviews, return customers, prices',
            'Ignore it',
          ],
          right: 1,
          why: 'It is a claim, and every owner makes it. It becomes a strength in your brief only if facts back it, as in lesson 6.',
        },
      },
      { say: 'Log every fact as you go: what it is, where it came from, the date. That log is what makes your brief believable.' },
      {
        say: 'Now the diagnosis. Rate each force with a fact. Then test the one or two real strengths with VRIO. End with the key problem in one sentence.',
        board: {
          title: 'Diagnosis, on one page',
          lines: [
            'Five forces: rating + one fact each',
            'Verdict: how profitable is this industry here?',
            'The edge: one or two strengths, tested with VRIO',
            'The key problem, in one sentence',
          ],
        },
      },
      { say: 'Example: “Elm Street Books has loyal weekend buyers, but weekdays are empty, and online sellers win on price.” That sentence drives everything after.' },
      { say: 'Now write three options aimed at that problem. Include “keep going.” Each option gets a line on what would have to be true for it to work.' },
      {
        say: 'Put some numbers on your best option. A simple break-even tells you how much it must sell to pay for itself.',
        board: {
          title: 'Break-even',
          lines: [
            'Break-even units = fixed costs ÷ margin per unit',
            'Margin per unit = price − variable cost',
            'Café corner: $12,000 set-up, $5 coffee, $2 cost',
            'Then ask: is that many sales realistic?',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even for the café corner',
          prompt: 'The café corner costs $12,000 to set up. A coffee sells for $5 and costs $2 to make. How many coffees must it sell to cover the set-up cost?',
          answer: 4000,
          unit: 'coffees',
          hints: [
            'Margin per coffee = $5 − $2.',
            '$12,000 ÷ $3.',
          ],
          solution: 'Margin per coffee = $5 − $2 = $3. Break-even = $12,000 ÷ $3 = 4,000 coffees. At 20 a day that takes 200 days of business, so the owner should ask whether 20 a day is realistic.',
          after: 'Four thousand coffees. Now turn it into days: that is the number an owner understands.',
        },
      },
      { say: 'Write where each input came from. A break-even built on a guessed price is only a guess, so check real prices before you trust it.' },
      { say: 'Then score the three options with the weighted matrix from lesson 7. Weights first, then scores, then a reason beside each score.' },
      {
        check: {
          ask: 'Your favorite option comes second in the matrix. What is the honest next step?',
          replies: [
            'Change the weights until it wins',
            'See why it lost: fix a score only with a stated reason, or accept the result',
            'Drop the matrix from the brief',
          ],
          right: 1,
          why: 'The matrix is there to test your judgment, not to dress it up. Fix a score only with a stated reason, and never change weights after scoring.',
        },
      },
      {
        explain: {
          ask: 'Explain how the one-sentence key problem in your diagnosis should shape the options you write.',
          look: ['problem', 'options', 'diagnosis', 'aim', 'solve'],
          model: 'The key problem is what the strategy must solve. Every option should aim at it. An option that does not address it, however exciting, belongs out of the brief.',
        },
      },
      { pause: 'Any questions so far? Tell me your key problem in one sentence and I will tell you if it is sharp enough.' },
      { say: 'By the end of this sitting you should have a fact log, a one-page diagnosis, three scored options and a first choice.' },
    ],
    recap: [
      'Gather public facts and, with permission, one short interview; log every fact and its source.',
      'Treat claims as claims until evidence backs them.',
      'Diagnose with the five forces and VRIO, and end with the key problem in one sentence.',
      'Write three options at that problem, put numbers on the best, and score them honestly.',
    ],
    words: [
      { term: 'fact log', means: 'a list of each fact you found, its source and the date' },
      { term: 'key problem', means: 'the one central challenge your strategy must solve' },
      { term: 'break-even', means: 'the sales needed for income to cover the costs' },
      { term: 'margin per unit', means: 'price minus the variable cost of one unit' },
      { term: 'open question', means: 'a question that cannot be answered with yes or no' },
    ],
    homework: {
      deed: 'Draft your brief: fact log, diagnosis, three scored options',
      how: '1. Spend 15 minutes on public facts and log each one with its source.\n2. If you have permission, hold a 20-minute interview with the five questions and take notes.\n3. Write a one-page diagnosis: five forces with facts, VRIO on one or two strengths, and the key problem in a sentence.\n4. Write three options, one being “keep going,” and score them in a weighted matrix.\n5. Put one number on your best option (a break-even, a market size or a cost). Save the draft.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mgt304-15',
    title: 'Your project: test the brief and make it better',
    minutes: 14,
    goals: [
      'Red-team your own brief and run a pre-mortem on the recommendation',
      'Recheck every number and source',
      'Get feedback from a real reader and revise',
    ],
    steps: [
      {
        say: 'You have a full draft. Today you attack it before anyone else does, then make it better. Good analysts are their own hardest critics.',
        board: {
          title: 'MGT 304 · Project: check and improve',
          lines: [
            '1. Red team: argue against your own answer',
            '2. Pre-mortem: imagine it failed, and ask why',
            '3. Recheck every number and source',
            '4. A real reader, then revise',
          ],
        },
      },
      { say: 'A red team is a person or group whose job is to find the holes in a plan. Armies and companies use them, since authors miss their own blind spots.' },
      {
        lab: {
          title: 'Red-team a strategy brief',
          at: 2,
          intro: 'Come to the project wall. Delphine has pinned up a student’s brief on a bookstore. We will red-team it together before you do yours.',
          steps: [
            {
              do: 'Read the recommendation',
              see: 'The card says: “Elm Street Books should open a café corner. Coffee is a $1 million market in our town, so this will be very profitable.”',
            },
            {
              do: 'Check the logic',
              ask: 'What is the biggest hole in that reasoning?',
              replies: [
                'A big market does not mean this store will win a share of it, or profit',
                'The sentence is too short',
                'Coffee is not a real market',
              ],
              right: 0,
              why: 'That is the whole town’s market, not this store’s SOM. The brief must show why people would choose this café over the others, and what share is realistic.',
            },
            {
              do: 'Check the forces',
              ask: 'The brief rates rivalry in coffee as low. Is that right for a town with many cafés?',
              replies: [
                'Yes, coffee shops never compete',
                'No: with many similar cafés, rivalry is high, which weakens the case',
              ],
              right: 1,
              why: 'Lesson 5: many similar shops and easy switching mean high rivalry. A wrong rating can flip the whole recommendation.',
            },
            {
              do: 'Look for the missing option',
              see: 'Delphine points to the options: café corner, events program. “Keep going” is missing, and so is a cheaper test, such as a coffee cart on Saturdays.',
            },
            {
              do: 'Write the fixes',
              see: 'The card now reads: show a realistic share, re-rate rivalry, add “keep going” and a cheap pilot, and give the break-even in days.',
            },
          ],
          record: 'Write the hardest question a skeptical owner could ask about your own brief.',
          after: 'That brief will be far better for it. Now do the same to yours, and be just as tough.',
        },
      },
      { say: 'Red-team your options too. Is any option there only to lose? Replace it with a real one, or the matrix proves nothing.' },
      {
        say: 'Then a pre-mortem, a method from the psychologist Gary Klein. Imagine it is a year later and your plan has failed. Write down why.',
        board: {
          title: 'The pre-mortem',
          lines: [
            'It is one year later. The plan failed.',
            'Write every reason it might have failed',
            'Pick the two most likely',
            'Add a fix or an early warning measure for each',
          ],
        },
      },
      { say: 'Imagining failure as already happened frees people to say what they really fear. It finds risks a normal review misses.' },
      {
        check: {
          ask: 'Your pre-mortem says the café might fail because no one comes on weekdays. What is the best fix to add?',
          replies: [
            'Hope for the best',
            'A cheap four-week pilot, with weekday sales as an early warning measure',
            'Remove that risk from the brief',
          ],
          right: 1,
          why: 'A small pilot tests the riskiest assumption cheaply, and a leading measure tells you early if it is failing.',
        },
      },
      {
        say: 'Next, redo every number from scratch, in a fresh sheet, without looking at the first one. Most errors in real reports are simple ones.',
        board: {
          title: 'The number check',
          lines: [
            'Redo each calculation in a new sheet',
            'Check units: per day, per month or per year?',
            'Check percent change vs percentage points',
            'Every number has a source in the fact log',
            'Round sensibly: $1.2 million, not $1,213,457.81',
          ],
        },
      },
      {
        solve: {
          title: 'Catch the growth error',
          prompt: 'A draft says: “Local coffee sales rose from $800,000 to $1,000,000 over two years, growth of 25% a year.” What was the real compound annual growth rate, in percent? Round to one decimal.',
          answer: 11.8,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            '25% is the total growth over two years, not a yearly rate.',
            'CAGR = (1,000,000 ÷ 800,000)^(1/2) − 1 = 1.25^0.5 − 1.',
          ],
          solution: '1,000,000 ÷ 800,000 = 1.25. The square root of 1.25 is about 1.118. 1.118 − 1 = 0.118, so about 11.8 percent a year. The draft confused total growth with yearly growth.',
          after: 'Eleven point eight, not twenty-five. One line, and the brief would have overstated growth by more than double.',
        },
      },
      { say: 'Watch percent and percentage points. A share going from 10 to 12 percent rose 2 points, which is a 20 percent increase. Say which you mean.' },
      { say: 'Now a real reader. Give the brief to someone who did not write it: the owner, a mentor, a classmate. Ask three questions.' },
      {
        say: 'Ask your reader these three things, and write down the answers word for word. Do not argue; just ask what made them think so.',
        board: {
          title: 'Three questions for your reader',
          lines: [
            'What is my recommendation, in your words?',
            'What part did you find least convincing?',
            'What would you need to see to decide?',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader cannot say your recommendation back to you. What does that tell you?',
          replies: [
            'The reader was not paying attention',
            'The answer is not yet clear or not first; rewrite the opening',
            'The brief is too short',
          ],
          right: 1,
          why: 'If a careful reader misses the point, the writing is at fault. Put the answer in the first two sentences, plainly.',
        },
      },
      { say: 'If you worked with an owner, show them the facts section too. They may correct a number you could never have found yourself.' },
      { say: 'Then revise. Fix the holes in order of size: logic first, then facts and numbers, then wording. Keep the old draft so you can show the change.' },
      {
        note: {
          prompt: 'List the three biggest changes you will make to your brief after the red team, the pre-mortem and your reader.',
          example: '1. Re-rate rivalry as high. 2. Add a four-week pilot as option 3. 3. Move the recommendation to the first line.',
        },
      },
      { pause: 'Any questions so far? Ask me how to take criticism of your work without taking it personally.' },
      { say: 'Next lesson is the last. You will finish the brief, present it, and learn how to show it to an employer.' },
    ],
    recap: [
      'Red-team your own brief: find the holes in logic, ratings and missing options.',
      'A pre-mortem imagines failure to find the real risks; add a fix or early warning for each.',
      'Redo every number from scratch; watch units, percent vs points, and total vs yearly growth.',
      'Ask a real reader to say back your recommendation, then revise, biggest problems first.',
    ],
    words: [
      { term: 'red team', means: 'a person or group whose job is to find the weak spots in a plan' },
      { term: 'pre-mortem', means: 'imagining a plan has failed and listing why, before it starts' },
      { term: 'percentage point', means: 'the plain difference between two percentages: 10% to 12% is 2 points' },
      { term: 'pilot', means: 'a small, short trial of a plan to test it before full rollout' },
      { term: 'early warning measure', means: 'a leading measure that shows trouble soon enough to act' },
    ],
    homework: {
      deed: 'Red-team your brief, run a pre-mortem, get a reader’s feedback, revise',
      how: '1. Read your brief as a skeptic. List every hole in logic, every rating without a fact, any missing option.\n2. Run a pre-mortem: write five reasons the plan might fail; add a fix or warning measure for the top two.\n3. Redo every number in a fresh sheet.\n4. Give it to one reader (owner, mentor or friend) and ask the three questions. Write their answers down.\n5. Revise, and save both drafts with a short list of what changed.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mgt304-16',
    title: 'Your project: finish, present and show it',
    minutes: 14,
    goals: [
      'Finish the brief and present it to its decision-maker',
      'Prepare a version you can show employers, with private facts removed',
      'Describe the project on a résumé and in an interview, and plan what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson. Today you finish your brief, present it, and turn it into something that helps you get the next job.',
        board: {
          title: 'MGT 304 · Project: finish and show',
          lines: [
            '1. Final polish and the one-page summary',
            '2. Present it and ask for a decision',
            '3. A portfolio version, safe to share',
            '4. Your résumé line and interview story',
          ],
        },
      },
      {
        say: 'Polish first. Read it once only for the answer, once for numbers, and once aloud for clear, short sentences.',
        board: {
          title: 'The final check',
          lines: [
            'The answer is in the first two sentences',
            'Every number matches the fact log',
            'Trade-off and risks are stated plainly',
            'The scorecard has owners, targets and dates',
            'Two pages, plus the scorecard and an appendix',
          ],
        },
      },
      { say: 'Then present it. If you studied a real organization with its leader’s help, offer ten minutes to walk through it. Many will say yes.' },
      { say: 'Use what you learned in lesson 12: answer first, three reasons, the risks, then the ask. Bring the scored options and the pre-mortem in reserve.' },
      { say: 'Remember: this is a student’s brief, offered for the owner to consider. The decision is theirs. Say so, and thank them for their time.' },
      {
        check: {
          ask: 'The owner disagrees with your recommendation in the meeting. What is the best response?',
          replies: [
            'Argue until she agrees',
            'Ask what she sees that you missed, note it, and offer to update the brief',
            'Say nothing and leave',
          ],
          right: 1,
          why: 'She knows things your facts may not show. Her objection is more evidence. Ask, listen and update; that is how strategy work really goes.',
        },
      },
      {
        say: 'Now make a version you can show employers. Protect what is not yours to share.',
        board: {
          title: 'A portfolio version',
          lines: [
            'Ask the owner what you may share',
            'Remove or disguise private numbers (use % or ranges)',
            'Change the name if asked: “a local bookstore”',
            'Keep your method, your options and your reasoning',
            'Save it as a PDF with a one-paragraph summary',
          ],
        },
      },
      {
        say: 'On a résumé, one line in the projects section. Start with a strong verb, name what you did, and give a result or a number.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Weak: “Did a strategy project for a class”',
            'Strong: “Wrote a strategy brief for a local bookstore:',
            '  sized a $1.2M market, scored 3 options, and',
            '  recommended a 4-week pilot the owner adopted”',
            'Only claim results that really happened',
          ],
        },
      },
      {
        check: {
          ask: 'The owner liked your brief but has not decided yet. What can your résumé honestly say?',
          replies: [
            '“Increased sales by 20%”',
            '“Presented a recommendation to the owner, now under review”',
            '“Led the bookstore’s growth strategy”',
          ],
          right: 1,
          why: 'Claim only what happened. Overstated results get found out in interviews and reference checks, and cost you the job.',
        },
      },
      { say: 'In an interview, use the STAR form: Situation, Task, Action, Result. Two minutes. Interviewers for analyst and consulting roles love this story.' },
      {
        code: {
          title: 'Your project in a STAR answer',
          kind: 'write',
          prompt: 'Write a short interview answer about your strategy brief in the STAR form: the situation, your task, the actions you took (name at least two tools from this class), and the result.',
          starter: 'I did a project. It went well.',
          tests: [
            { name: 'Sets the situation', uses: '\\b(situation|owner|business|store|company|club|organization|nonprofit)\\b', flags: 'i' },
            { name: 'Says your task', uses: '\\b(task|asked|my job|my goal|question)\\b', flags: 'i' },
            { name: 'Names at least two tools from the class', count: '\\b(five forces|VRIO|SWOT|scorecard|matrix|market size|break-even|pre-mortem|scenario|OKR)', min: 2, flags: 'i' },
            { name: 'Gives a result', uses: '\\b(result|as a result|decided|adopted|agreed|outcome|learned)\\b', flags: 'i' },
            { name: 'Uses “I” for your own actions', uses: '\\bI\\b' },
            { name: 'Between 80 and 170 words', words: [80, 170] },
          ],
          hints: [
            'Situation and task: “A local bookstore had busy weekends and empty weekdays. My task was to recommend how to fill the weekdays.”',
            'Actions: “I ran a five forces analysis, sized the market, and scored three options in a weighted matrix.” Then the result, honestly.',
          ],
          solution: 'A local bookstore where I worked had busy weekends but almost no customers on weekdays, and online sellers were winning on price. My task, for my strategy class, was to recommend what the owner should do. I ran a five forces analysis and a VRIO test of the store’s strengths, sized the local market from census data, and scored three options in a weighted matrix. I then ran a pre-mortem and had the owner review my draft. I recommended a four-week events pilot instead of a costly café. As a result, the owner agreed to run the pilot in the spring, and I learned to put the answer first and back every claim with a fact.',
          review: 'The professor looks for a clear situation and task, actions in the first person that name real tools, and an honest result.',
          after: 'That is two minutes an interviewer will remember. Practice saying it aloud until it sounds like you.',
        },
      },
      { say: 'What next? Read Richard Rumelt’s Good Strategy Bad Strategy, and Playing to Win by A.G. Lafley and Roger Martin. Both are clear and practical.' },
      { say: 'Read Michael Porter’s 1996 article “What Is Strategy?” too. Many business schools still assign it, and it is the root of much of this class.' },
      { say: 'Jobs that use this work: strategy analyst, business analyst, corporate development, management consulting, and running a business of your own.' },
      {
        explain: {
          ask: 'Explain what you learned about strategy from doing a real brief that you did not see when you only read about the tools.',
          look: ['facts', 'choice', 'trade-off', 'evidence', 'owner', 'clear'],
          model: 'The tools are easy; the judgment is hard. Real facts are messy, the owner knows things the data does not, and the hardest part is choosing what not to do and saying it clearly with evidence.',
        },
      },
      { pause: 'Any last questions? Ask me anything about strategy, or about where to take it next.' },
      { say: 'Strategy is choosing what not to do, and saying why. You have done it properly now. Thank you for this class. It has been a pleasure.' },
    ],
    recap: [
      'Finish with a final check: answer first, numbers match, trade-off and scorecard in place.',
      'Present to the decision-maker, ask for a decision, and treat objections as new evidence.',
      'Share only a portfolio version with private facts removed and the owner’s consent.',
      'Describe it with a strong résumé line and a STAR story, claiming only real results.',
    ],
    words: [
      { term: 'portfolio version', means: 'a copy of your work made safe to share, with private details removed' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'executive summary', means: 'a short opening that gives the answer and main reasons' },
      { term: 'corporate development', means: 'the team in a company that plans growth, partnerships and acquisitions' },
    ],
    homework: {
      deed: 'Finish your strategy brief, present it, and write your résumé line',
      how: '1. Run the final check and fix what fails. Save the finished brief as a PDF.\n2. Offer the decision-maker ten minutes to hear it (or present it to a friend or mentor). Note their questions and decision.\n3. Make a portfolio version with private numbers removed, and ask the owner if you may share it.\n4. Write one résumé line and a two-minute STAR answer. Say it aloud once and record it on your phone.\n5. Save the brief, the portfolio version, the résumé line and the recording in one folder.',
      link: 'https://hbr.org/1996/11/what-is-strategy',
    },
  },
];

export const EXAM = [
  {
    ask: 'Two rival delivery firms both buy faster vans and the same routing software. Neither changes who it serves. This is mostly:',
    replies: ['Operational effectiveness that rivals can copy', 'A new strategy for each', 'A lasting competitive advantage', 'A diversification move'],
    right: 0,
    why: 'Faster vans and common software are easy to copy. Without a different choice about customers or offer, the gain fades.',
  },
  {
    ask: 'A firm earns above-average profit for two years, then rivals copy everything it does and its edge disappears. It had:',
    replies: ['A sustained competitive advantage', 'A temporary advantage', 'A focus strategy', 'A cost leadership strategy'],
    right: 1,
    why: 'Advantage that rivals can copy quickly is temporary. Competitive advantage matters most when it lasts.',
  },
  {
    ask: 'A discount grocer keeps few items, buys in huge volume and uses plain stores to hold prices low. Its generic strategy is:',
    replies: ['Differentiation', 'Focus on a narrow group', 'Cost leadership', 'Diversification'],
    right: 2,
    why: 'Every choice lowers cost so it can charge less or earn a higher margin. That is cost leadership.',
  },
  {
    ask: 'A cost leader earns $4 profit a unit and sells 15,000 units. A differentiator earns $12 a unit. How many units must it sell to match?',
    replies: ['1,250', '3,750', '7,500', '5,000'],
    right: 3,
    why: 'Cost leader: 15,000 × 4 = $60,000. Differentiator: 60,000 ÷ 12 = 5,000 units.',
  },
  {
    ask: 'In an industry anyone can enter cheaply, buyers switch easily and many rivals sell the same thing. What do the five forces predict for profit?',
    replies: ['Thin profit for undifferentiated sellers', 'High profit for everyone', 'Profit set by suppliers', 'No effect either way'],
    right: 0,
    why: 'Strong entry, buyer power and rivalry all push prices down. Only firms that stand out can earn more.',
  },
  {
    ask: 'Firms in a market hold shares of 35, 25, 20, 10, 6 and 4 percent. What is the four-firm concentration ratio?',
    replies: ['60', '90', '80', '95'],
    right: 1,
    why: 'The four largest are 35, 25, 20 and 10. Their sum is 90 percent.',
  },
  {
    ask: 'A restaurant’s SWOT lists “a rival is opening across the street.” In which box does it belong?',
    replies: ['Opportunity', 'Weakness', 'Threat', 'Strength'],
    right: 2,
    why: 'It is an outside event that could hurt. Outside and harmful: threat.',
  },
  {
    ask: 'A resource is valuable and rare, but any rival could copy it within a month. By the VRIO test it gives:',
    replies: ['A lasting advantage', 'A weakness', 'No value at all', 'Only a temporary advantage'],
    right: 3,
    why: 'It passes valuable and rare but fails costly to imitate, so the edge fades once rivals copy it.',
  },
  {
    ask: 'A software company starts selling its existing product in a new country. Which Ansoff direction is this?',
    replies: ['Market development', 'Product development', 'Diversification', 'Market penetration'],
    right: 0,
    why: 'The product is the same, the market is new. That is market development. Diversification needs both new.',
  },
  {
    ask: 'A business has slow market growth, and 3.0 times the share of its nearest rival. In the growth-share matrix it is a:',
    replies: ['Star', 'Question mark', 'Cash cow', 'Dog'],
    right: 2,
    why: 'Low growth with a high relative share is a cash cow: it earns steady cash and needs little investment.',
  },
  {
    ask: 'A five forces analysis of gyms lists each force by name but gives no rating, no facts and no conclusion. What is its main flaw?',
    replies: ['It is a list, not an analysis: each force needs a rating, a fact and a verdict', 'It should cover six forces', 'It should rate one gym, not the industry', 'It needs a SWOT first'],
    right: 0,
    why: 'An analysis rates each force with evidence and ends with a verdict on profit. A list of names tells a reader nothing.',
  },
  {
    ask: 'Three firms hold 50, 30 and 20 percent of a market. What is the HHI?',
    replies: ['100', '3,800', '2,500', '1,800'],
    right: 1,
    why: '50² + 30² + 20² = 2,500 + 900 + 400 = 3,800, well above the 1,800 line for highly concentrated.',
  },
  {
    ask: 'A team scores three options, sees its favorite lose, and then raises the weight of the one criterion its favorite wins. What is wrong?',
    replies: ['Nothing, weights can change any time', 'They used too few criteria', 'Weights must be set before scoring; changing them after hides a biased choice', 'They should have used a SWOT'],
    right: 2,
    why: 'Criteria and weights are agreed before anyone scores. Moving them afterward makes the matrix dress up a choice already made.',
  },
  {
    ask: 'Sales grew from $4.0 million to $4.84 million over two years. What is the compound annual growth rate?',
    replies: ['21 percent', '10.5 percent', '8 percent', '10 percent'],
    right: 3,
    why: '4.84 ÷ 4.0 = 1.21. The square root of 1.21 is 1.10, so CAGR = 10 percent. Twenty-one percent is the total over two years.',
  },
  {
    ask: 'A call center rewards agents only for short calls. Calls get shorter, but customers call back more. This is an example of:',
    replies: ['Goodhart’s law: a measure made a target stops measuring well', 'A network effect', 'Market development', 'A lasting competitive advantage'],
    right: 0,
    why: 'People learned to hit the number instead of serving the goal. Pair the speed measure with a quality one, such as problems solved on the first call.',
  },
  {
    ask: 'An area has 20,000 households. 30% buy a service 5 times a year at $40 each. What is the yearly market, bottom-up?',
    replies: ['$240,000', '$1,200,000', '$4,000,000', '$600,000'],
    right: 1,
    why: '20,000 × 0.30 = 6,000 buyers. 6,000 × 5 = 30,000 purchases. 30,000 × $40 = $1,200,000.',
  },
  {
    ask: 'You want to read what threats a U.S. public rival says it faces. Where do you look?',
    replies: ['Its press releases only', 'Item 8 of its 10-K', 'Item 1A, Risk Factors, of its 10-K on SEC EDGAR', 'Its job ads'],
    right: 2,
    why: 'Item 1A of the 10-K lists the main risks the company says it faces. Filings are free on SEC EDGAR.',
  },
  {
    ask: 'At a trade show, a rival’s manager suggests both firms hold prices next quarter. What is the right response?',
    replies: ['Agree quietly, since both would profit', 'Agree only for one quarter', 'Ask for it in writing', 'Refuse, end the talk, and report it to your company’s lawyer'],
    right: 3,
    why: 'An agreement between competitors on prices is price fixing, illegal under the Sherman Act. End the talk at once and get legal advice.',
  },
  {
    ask: 'Which slide title follows the advice for a strategy pitch?',
    replies: ['“Competitors”', '“Market data, part 2”', '“Only 3 of 14 local rivals offer weekend appointments”', '“Questions?”'],
    right: 2,
    why: 'An action title states the slide’s point as a sentence, so the titles alone tell the story.',
  },
  {
    ask: 'Before launching a plan, a team imagines it is a year later and the plan has failed, then lists why. This method is called:',
    replies: ['A pre-mortem', 'A balanced scorecard', 'Market penetration', 'A growth-share matrix'],
    right: 0,
    why: 'A pre-mortem, from Gary Klein, treats failure as already happened so people name real risks, then adds a fix or warning for each.',
  },
];
