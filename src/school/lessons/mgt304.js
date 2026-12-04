// MGT 304 — Strategic Management. Professor Gunnar Stavnsbo, the Boardroom, in
// the Guild Hall. Four lessons and the final test; the shape is written at the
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
];
