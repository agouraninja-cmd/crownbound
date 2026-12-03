// ECON 101 — Microeconomics. Professor Priya Selvaratnam, the Curve Room, in the
// Goldmark Exchange (stations: the demonstration table, the supply and demand
// board; Lena the graduate assistant stands at the board). Four lessons and the
// final test; the shape is written at the top of ./index.js.
// Scarcity and opportunity cost; supply, demand and the price that settles;
// elasticity and who really pays a tax; costs, competition and monopoly.
// Numbers are a made-up economy, worked by hand; no real statistic is claimed.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'econ101-1',
    title: 'Scarcity, trade-offs and opportunity cost',
    minutes: 12,
    goals: [
      'Explain scarcity, and say why every choice has a cost',
      'Calculate the opportunity cost of a choice, leaving out sunk costs',
      'Read a production possibilities frontier and its trade-offs',
    ],
    steps: [
      {
        say: "Welcome to the Curve Room. I'm Professor Selvaratnam. Economics sounds like money. It is really the science of choosing.",
        board: {
          title: 'ECON 101 · Lesson 1: Choosing',
          lines: [
            'Scarcity: wants are bigger than what we have',
            'Opportunity cost: what a choice really costs',
            'Sunk costs: money gone for good',
            'The production possibilities frontier',
          ],
        },
      },
      { say: 'Picture your Friday night. You have four free hours. You could work a shift, study for a test, or see friends. You cannot do all three.' },
      { say: 'That is scarcity. Our wants are bigger than our time, our money and our resources. Even a billionaire runs out of hours.' },
      {
        say: 'Scarcity forces choices, and every choice has a price beyond the one on the tag. Here is the idea economists care most about.',
        board: {
          title: 'Opportunity cost',
          lines: [
            'Every choice gives something up.',
            'Opportunity cost = the value of the NEXT BEST',
            'alternative you gave up.',
            'Not all the alternatives. Just the best one.',
          ],
        },
      },
      {
        say: "Let's price a concert. The ticket is $60, and it takes four hours. Your other choice that night is a shift paying $18 an hour.",
        board: {
          title: 'The concert, priced',
          lines: [
            'Ticket: $60 (money you pay)',
            'Shift given up: 4 hours × $18 = $72 (money you skip)',
            'Opportunity cost = $60 + $72 = $132',
            'The receipt says $60. The real cost is $132.',
          ],
        },
      },
      { say: "Notice what the receipt hides. Time has a price too. That is why a free event still isn't free: you still give up the best use of the hours." },
      {
        check: {
          ask: 'Which should be LEFT OUT when counting the opportunity cost of a year of full-time college?',
          replies: ['Tuition', 'The wages you would have earned', 'Rent you would pay whether or not you enrolled', 'Books and supplies'],
          right: 2,
          why: 'Rent is paid either way, so going to college does not cause it. Opportunity cost counts only what the choice itself costs you: tuition, books and the wages you give up.',
        },
      },
      {
        solve: {
          title: 'The yoga class',
          prompt: 'A yoga class costs $20 and takes 3 hours. Your next best use of those hours is babysitting for $15 an hour. What is the opportunity cost of the class, in dollars?',
          answer: 65,
          unit: 'dollars',
          hints: [
            'There are two parts: the money you pay, and the best thing you give up.',
            'Babysitting: 3 hours × $15 = $45 given up. Add the $20 fee.',
          ],
          solution: 'Fee: $20. Babysitting given up: 3 × $15 = $45. Opportunity cost = $20 + $45 = $65.',
          after: 'Sixty-five dollars. When you compare two plans, compare their opportunity costs, not just their tags.',
        },
      },
      {
        say: "Now a trap. Say you buy a $15 movie ticket that can't be refunded. Halfway in, the movie is awful. Does the $15 tell you whether to stay?",
        board: {
          title: 'Sunk costs',
          lines: [
            'Sunk cost: already spent, cannot be recovered.',
            'It is the same whether you stay or leave.',
            'So it should not change the choice.',
            'Ask only: what happens from here on?',
          ],
        },
      },
      {
        check: {
          ask: 'The $15 ticket is non-refundable. The movie is bad. A friend offers a fun 90 minutes. What should the $15 do to your choice?',
          replies: ['Count it as a reason to stay, since you paid', 'Nothing: it is gone either way, so compare what is left', 'Count it as a reason to leave', 'Split it between the two plans'],
          right: 1,
          why: 'The $15 is sunk. Staying or leaving, it is lost. Compare only what each plan gives from now on: a bad movie or a good evening.',
        },
      },
      { say: 'Economists also think at the margin: one more hour of studying, one more slice of pizza. Is the extra gain worth the extra cost?' },
      { pause: PAUSE },
      {
        say: "A business faces scarcity too. A small bakery's oven can make loaves or pies in a day, and the choice is a trade-off. Let's see it.",
        board: {
          title: 'One oven, one day',
          lines: [
            'All loaves: 100 loaves, 0 pies',
            'All pies: 0 loaves, 40 pies',
            'Making a pie uses up oven time that would make bread.',
            'The line of best-you-can-do is the PPF.',
            'PPF = production possibilities frontier',
          ],
        },
      },
      {
        lab: {
          title: 'The bakery’s frontier',
          at: 0,
          intro: 'Come to the demonstration table. I have set out the oven’s numbers: the most loaves it can bake for each number of pies.',
          steps: [
            { do: 'Start with all loaves', see: 'One hundred loaves and no pies. Every shelf of the oven holds bread. This is the frontier’s left end.' },
            { do: 'Shift to 10 pies', see: 'Loaves fall from 100 to 90. The first 10 pies cost only 10 loaves, because some of the oven suits pies far better.' },
            {
              do: 'Go from 20 pies to 30',
              ask: 'The table says 70 loaves at 20 pies, and 40 loaves at 30 pies. How many loaves does it give up?',
              replies: ['10 loaves', '20 loaves', '30 loaves'],
              right: 2,
              why: 'Seventy minus forty is thirty. Ten more pies cost thirty loaves. That is the opportunity cost of those pies, counted in bread.',
            },
            { do: 'Compare each 10 pies', see: 'Each added 10 pies costs 10, then 20, then 30, then 40 loaves. The more pies you bake, the more each one costs in bread.' },
            {
              do: 'Test a point',
              ask: 'Could the bakery make 80 loaves and 25 pies in one day?',
              replies: ['Yes, it is on the frontier', 'No, it is beyond what the oven can do', 'Yes, but only by wasting oven time'],
              right: 1,
              why: 'Even at 20 pies the most it can bake is 70 loaves. At 25 pies it can bake fewer still, so 80 is out of reach. The frontier marks what is possible.',
            },
          ],
          record: 'In your own words: why does each extra pie cost more bread than the one before?',
          after: 'That curve bows out because resources are not equally good at every job. Cost rises as you push one good.',
        },
      },
      {
        say: 'Points inside the frontier waste resources, like an idle oven. Points beyond it are out of reach. New technology pushes the frontier outward.',
        board: {
          title: 'Reading a PPF',
          lines: [
            'On the curve: efficient, but a trade-off',
            'Inside the curve: waste or unemployment',
            'Outside the curve: not possible yet',
            'Curve bowed out: opportunity cost rises',
          ],
        },
      },
      {
        check: {
          ask: 'A farm can grow 90 bushels of wheat or 60 of corn, with a straight-line trade-off. What does one bushel of corn cost, in wheat?',
          replies: ['0.67 bushels of wheat', '1.5 bushels of wheat', '30 bushels of wheat', '60 bushels of wheat'],
          right: 1,
          why: 'Giving up all 90 wheat gets 60 corn, so one corn costs 90 ÷ 60 = 1.5 wheat. The reverse, 0.67, is what one wheat costs in corn.',
        },
      },
      { say: 'People respond to incentives. Raise the cost of an option and they choose it less. That one habit explains a surprising amount of the economy.' },
      {
        note: {
          prompt: 'In your own words: opportunity cost, using one real choice you made this week.',
          example: 'I went to a $12 movie. It took 3 hours that I could have worked at $15 an hour, so it really cost about $57.',
        },
      },
      { say: 'Every lesson in this class comes back to this: what do you give up? Ask that of any price, and the world makes more sense.' },
    ],
    recap: [
      'Scarcity means wants outrun resources, so every choice gives something up.',
      'Opportunity cost is the value of the next best alternative you give up, time and money both. Sunk costs do not count.',
      'Economists decide at the margin: does one more unit gain more than it costs?',
      'A production possibilities frontier shows trade-offs; a bowed-out curve means each unit costs more than the last.',
    ],
    words: [
      { term: 'scarcity', means: 'wants are unlimited but time, money and resources are not' },
      { term: 'opportunity cost', means: 'the value of the next best alternative you give up when you choose' },
      { term: 'trade-off', means: 'getting more of one thing means getting less of another' },
      { term: 'sunk cost', means: 'money or effort already spent that cannot be recovered; ignore it when choosing' },
      { term: 'marginal', means: 'about one more unit, as in marginal cost or marginal benefit' },
      { term: 'production possibilities frontier', means: 'a curve showing the most of two goods an economy can make with what it has' },
      { term: 'incentive', means: 'anything that makes a choice more or less attractive' },
    ],
    homework: {
      deed: 'Price one real choice by its opportunity cost',
      how: 'Pick a choice you face this week: a trip, a purchase, a night out. Write down what you would pay in money, then the best alternative for the same time and money. Add them into one opportunity cost. Then name one sunk cost in your life that you should stop letting steer you.',
      link: 'https://www.econlib.org/library/Enc/OpportunityCost.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'econ101-2',
    title: 'Supply, demand and how prices settle',
    minutes: 13,
    goals: [
      'Read a demand and a supply schedule and find the equilibrium price',
      'Tell a move along a curve from a shift of the curve',
      'Predict what happens to price and quantity when supply or demand shifts',
    ],
    steps: [
      {
        say: 'Why does a coffee cost three dollars and not thirty cents or thirty dollars? Today you will see that no one picks the price. Buyers and sellers do.',
        board: {
          title: 'ECON 101 · Lesson 2: Prices',
          lines: [
            'The law of demand and the law of supply',
            'Equilibrium: where the two meet',
            'Shifts: what moves a whole curve',
            'Shortage, surplus and price ceilings',
          ],
        },
      },
      { say: 'Start with buyers. When the price of something rises, people buy less of it. When it falls, they buy more. That is the law of demand.' },
      { say: 'Sellers are the opposite. A higher price makes it worth producing and selling more. That is the law of supply. Both laws hold other things equal.' },
      {
        say: 'Here is a market for coffee, one hour in one café. Copy the table. Quantity is cups.',
        board: {
          title: 'Coffee, one hour',
          lines: [
            'Price   Buyers want   Sellers offer',
            '$1          100            20',
            '$2           80            40',
            '$3           60            60',
            '$4           40            80',
          ],
        },
      },
      { say: 'Look at the $3 row. Buyers want 60 cups and sellers offer 60 cups. Both sides get what they planned. That price is the equilibrium.' },
      { say: 'On a graph, price is the vertical axis and quantity the horizontal. Demand slopes down, supply slopes up, and they cross at equilibrium.' },
      {
        say: 'Now see what happens away from it. At $4, sellers offer 80 but buyers want only 40. Forty cups sit unsold. That gap is a surplus.',
        board: {
          title: 'Away from equilibrium',
          lines: [
            'Price too high: quantity supplied > quantity demanded',
            '$4: 80 − 40 = a surplus of 40. Sellers cut the price.',
            'Price too low: quantity demanded > quantity supplied',
            '$2: 80 − 40 = a shortage of 40. Buyers bid it up.',
          ],
        },
      },
      {
        check: {
          ask: 'In the coffee table, a city rule caps the price at $2. What happens?',
          replies: ['A surplus of 40 cups', 'A shortage of 40 cups', 'Nothing: $2 is still equilibrium', 'Sellers offer more cups'],
          right: 1,
          why: 'At $2 buyers want 80 and sellers offer only 40, so 40 buyers go without. A price ceiling below equilibrium creates a shortage.',
        },
      },
      { say: 'A distinction students blur: if the coffee price itself changes, we MOVE ALONG the demand curve. If something else changes, the whole curve SHIFTS.' },
      {
        say: 'Here is what shifts each curve. Memorize the pattern, because every news story about prices is one of these.',
        board: {
          title: 'What shifts a curve',
          lines: [
            'Demand: income, tastes, price of a substitute or',
            'complement, number of buyers, expectations',
            'Supply: cost of inputs, technology, number of sellers,',
            'taxes and subsidies, expectations',
            'The good’s OWN price only moves you along the curve.',
          ],
        },
      },
      { pause: PAUSE },
      {
        say: 'The rule for single shifts. Demand up pushes price and quantity both up. Supply up pushes price down and quantity up. Reverse for decreases.',
        board: {
          title: 'The four single shifts',
          lines: [
            'Demand ↑: price ↑, quantity ↑',
            'Demand ↓: price ↓, quantity ↓',
            'Supply ↑: price ↓, quantity ↑',
            'Supply ↓: price ↑, quantity ↓',
          ],
        },
      },
      {
        lab: {
          title: 'A frost and a craze',
          at: 1,
          intro: 'Come to the supply and demand board. Lena will hold the coffee market on it, and you move the lines.',
          steps: [
            { do: 'Read the starting market', see: 'Demand and supply cross at $3 and 60 cups. Lena writes: demand is 120 minus 20 times price; supply is 20 times price.' },
            {
              do: 'A frost hits the coffee crop',
              ask: 'Frost cuts what sellers offer at every price. Which line moves, and what happens to the price?',
              replies: ['Supply shifts left, price rises', 'Demand shifts left, price falls', 'Supply shifts right, price falls'],
              right: 0,
              why: 'A frost raises growers’ costs and leaves less coffee. That is a supply decrease. The new meeting point is at a higher price and fewer cups.',
            },
            { do: 'Move supply left by 40 cups', see: 'The lines now cross at $4 and 40 cups. Price up one dollar, quantity down 20. Shortages at $3 pulled the price upward.' },
            { do: 'Undo the frost; start a craze', see: 'Shift demand right by 40 cups at every price, and the lines cross at $4 and 80 cups. Both price and quantity rise: a demand increase.' },
            {
              do: 'Run the frost AND the craze',
              ask: 'Both happen together: supply down, demand up. What do you know for sure?',
              replies: ['Quantity rises', 'Price rises', 'Quantity falls'],
              right: 1,
              why: 'Both shifts push price up. They pull quantity in opposite directions, so it depends on which is bigger. Lena’s board lands on $5 and 60 cups.',
            },
          ],
          record: 'In your own words: why is the price certain to rise but the quantity not, when supply falls and demand rises?',
          after: 'That is the skill. Draw the shifts, read what each does to price and quantity, and be honest about what is unclear.',
        },
      },
      {
        say: 'Here is the algebra behind the board. Equilibrium is where quantity demanded equals quantity supplied. Solve for price, then find quantity.',
        board: {
          title: 'Solving for equilibrium',
          lines: [
            'Demand: Qd = 120 − 20P     Supply: Qs = 20P',
            'Set Qd = Qs:   120 − 20P = 20P',
            '120 = 40P, so P = $3',
            'Q = 20(3) = 60 cups.  Check: 120 − 60 = 60  ✓',
          ],
        },
      },
      {
        solve: {
          title: 'A new market',
          prompt: 'Demand is Qd = 90 − 6P and supply is Qs = 4P − 10, with price in dollars. What is the equilibrium price?',
          answer: 10,
          unit: 'dollars',
          hints: [
            'Set the two equal: 90 − 6P = 4P − 10.',
            'Add 6P and 10 to both sides: 100 = 10P.',
          ],
          solution: '90 − 6P = 4P − 10. Add 6P and 10 to both sides: 100 = 10P, so P = $10. Quantity: 4(10) − 10 = 30. Check demand: 90 − 60 = 30  ✓.',
          after: 'Ten dollars and 30 units. Always check the answer in both equations.',
        },
      },
      {
        check: {
          ask: 'A new report says tea is unhealthy, so fewer people want it. What happens in the coffee market? Tea is a substitute.',
          replies: ['Coffee demand falls, price falls', 'Coffee demand rises, price rises', 'Coffee supply rises, price falls', 'Nothing happens to coffee'],
          right: 1,
          why: 'Tea is a substitute, so people who leave tea buy more coffee. Demand for coffee shifts right: price and quantity both rise.',
        },
      },
      {
        explain: {
          ask: 'Explain how a price settles at equilibrium, using the words surplus and shortage.',
          look: ['surplus', 'shortage', 'equilibrium', 'price', 'quantity'],
          model: 'If the price is above equilibrium there is a surplus, so sellers cut the price. If below, there is a shortage and buyers bid it up. It settles where quantity demanded equals quantity supplied.',
        },
      },
      { say: 'No planner set that coffee price. Thousands of choices did. That is what Adam Smith meant by an invisible hand, and it is the core of the class.' },
    ],
    recap: [
      'Law of demand: higher price, less quantity demanded. Law of supply: higher price, more quantity supplied.',
      'Equilibrium is the price where the quantities match. Above it there is a surplus; below it, a shortage.',
      'Only a change in the good’s own price moves you along a curve. Anything else shifts the whole curve.',
      'Draw the shift, then read the new price and quantity. When both curves shift, one of the two answers is unclear.',
    ],
    words: [
      { term: 'demand', means: 'how much buyers want at each price, other things equal' },
      { term: 'supply', means: 'how much sellers offer at each price, other things equal' },
      { term: 'equilibrium', means: 'the price where quantity demanded equals quantity supplied' },
      { term: 'surplus', means: 'quantity supplied above quantity demanded; pushes the price down' },
      { term: 'shortage', means: 'quantity demanded above quantity supplied; pushes the price up' },
      { term: 'substitute', means: 'a good people buy instead of another when its price rises' },
      { term: 'price ceiling', means: 'a legal maximum price; below equilibrium it causes a shortage' },
    ],
    homework: {
      deed: 'Explain a real price change with a supply or demand shift',
      how: 'Find a price that moved in the news or in your own life: gas, rent, concert tickets, eggs. On paper draw the market and decide which curve shifted and in which direction, and why. Write the new price and quantity change in two sentences. Check whether anything else could also explain it.',
      link: 'https://fred.stlouisfed.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'econ101-3',
    title: 'Elasticity and who really pays a tax',
    minutes: 13,
    goals: [
      'Calculate price elasticity of demand with the midpoint method',
      'Say whether a price rise raises or lowers a seller’s revenue',
      'Show that who bears a tax depends on elasticity, not on who sends the check',
    ],
    steps: [
      {
        say: 'Gas rises 10 percent and people grumble but keep filling up. Concert tickets rise 10 percent and the hall empties. Why the difference?',
        board: {
          title: 'ECON 101 · Lesson 3: Elasticity',
          lines: [
            'Elasticity: how much buyers react to price',
            'The midpoint formula',
            'Elastic or inelastic, and what decides it',
            'Tax incidence: who really pays',
          ],
        },
      },
      { say: 'Demand slopes down, but how steeply? Elasticity measures it: the percent change in quantity, divided by the percent change in price.' },
      {
        say: 'Because we compare two points, use the midpoint method. It uses the average of the old and new values, so the answer is the same in both directions.',
        board: {
          title: 'Midpoint elasticity',
          lines: [
            '% change in Q = (Q2 − Q1) ÷ average of Q1 and Q2',
            '% change in P = (P2 − P1) ÷ average of P1 and P2',
            'E = (% change in Q) ÷ (% change in P)',
            'Report the size; ignore the minus sign.',
          ],
        },
      },
      {
        say: 'Gas. The price goes from $3.80 to $4.20, and a station sells 100 gallons before, then 96 after. Work it through.',
        board: {
          title: 'Gas: price $3.80 → $4.20',
          lines: [
            'Q: 100 → 96.  Change 4, average 98: 4.08%',
            'P: 3.80 → 4.20.  Change 0.40, average 4.00: 10%',
            'E = 4.08 ÷ 10 = about 0.41',
            'Less than 1: demand is inelastic.',
          ],
        },
      },
      { say: 'Buyers hardly changed what they bought. Under 1 is inelastic. Over 1 is elastic. Exactly 1 is unit elastic.' },
      { say: 'The two extremes: zero means quantity never moves, a vertical curve. A very large number means buyers vanish at any rise, a nearly flat curve.' },
      {
        say: 'What makes demand more elastic? Mostly how easily people can walk away. Memorize the four causes.',
        board: {
          title: 'What makes demand elastic',
          lines: [
            'Close substitutes available: more elastic',
            'Luxury, not a necessity: more elastic',
            'Large share of your budget: more elastic',
            'More time to adjust: more elastic',
          ],
        },
      },
      {
        check: {
          ask: 'Which demand is most likely to be inelastic?',
          replies: ['A particular brand of cereal', 'A cruise vacation', 'Insulin for a person with diabetes', 'Restaurant meals, over a year'],
          right: 2,
          why: 'Insulin is a necessity with no real substitute, so people buy it at almost any price. The brand, the cruise and the year of meals all have easy ways out.',
        },
      },
      {
        solve: {
          title: 'Concert tickets',
          prompt: 'A band raises its ticket price from $40 to $60. Sales fall from 300 tickets to 180. Using the midpoint method, what is the price elasticity of demand?',
          answer: 1.25,
          tolerance: 0.01,
          hints: [
            'Q: change 120, average 240, so 50%. P: change 20, average 50, so 40%.',
            'Divide: 50 ÷ 40.',
          ],
          solution: '% change in Q = 120 ÷ 240 = 50%. % change in P = 20 ÷ 50 = 40%. E = 50 ÷ 40 = 1.25. That is above 1, so demand is elastic.',
          after: 'About 1.25: elastic. The band lost more in tickets, in percent, than it gained in price.',
        },
      },
      { say: 'Why does a seller care? Revenue is price times quantity. When demand is elastic, a price rise loses more quantity than it gains, so revenue falls.' },
      { say: 'Concert: $40 × 300 = $12,000 before, $60 × 180 = $10,800 after. Gas: $380 before, about $403 after. Inelastic demand lifts revenue.' },
      { pause: PAUSE },
      {
        say: 'Now the tax. Suppose the government taxes sellers $1 for each cup of coffee. Who pays: the café that sends the money, or the customer? Watch.',
        board: {
          title: 'A $1 tax on sellers',
          lines: [
            'Before: Qd = 120 − 20P, Qs = 20P → $3, 60 cups',
            'Sellers keep only P − 1:  Qs = 20(P − 1)',
            '120 − 20P = 20P − 20, so P = $3.50, Q = 50',
            'Buyers pay 3.50; sellers keep 2.50 after the tax',
          ],
        },
      },
      {
        lab: {
          title: 'The dollar on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have set a dollar coin for each cup beside the café’s till. Watch where the dollar ends up.',
          steps: [
            { do: 'Put the $1 tax on the sellers', see: 'The supply curve lifts by $1 at every quantity. Sellers now need $1 more from buyers just to offer the same cups.' },
            {
              do: 'Find the new price',
              ask: 'The market settles at $3.50 and 50 cups. By how much did buyers’ price rise?',
              replies: ['$0.50', '$1.00', '$3.50'],
              right: 0,
              why: 'Buyers went from $3.00 to $3.50: half the tax. Sellers keep $3.50 − $1 = $2.50, down 50 cents. The other half falls on them.',
            },
            { do: 'Collect the tax', see: 'The government gets $1 on each of 50 cups: $50. Fewer cups than before. The tax shrank the market.' },
            {
              do: 'Move the tax to the buyers',
              ask: 'Now buyers send the $1 instead of sellers. What happens to the split?',
              replies: ['Buyers now bear all of it', 'Sellers now bear all of it', 'It is the same split as before'],
              right: 2,
              why: 'Buyers still pay a total of $3.50 and sellers still net $2.50, whichever side sends the dollar. The curves set the split, not who writes the check.',
            },
          ],
          record: 'In your own words: why does the person who mails the check not decide who bears the tax?',
          after: 'Legislators choose who sends the money. Elasticity chooses who pays it.',
        },
      },
      { say: 'So a tax does two things: it raises money, and it shrinks the market. Fewer cups are traded. Lesson 4 of ECON 201 puts a number on that loss.' },
      {
        say: 'The rule: the tax falls more on the side that is less elastic, the one with fewer ways out. Whoever can walk away easily avoids it.',
        board: {
          title: 'Who bears the tax?',
          lines: [
            'Legal incidence: who sends the money to the government',
            'Economic incidence: who is actually worse off',
            'The LESS elastic side bears more of the tax.',
            'Cigarettes, gas: inelastic buyers pay most of it.',
          ],
        },
      },
      {
        solve: {
          title: 'A tax on a necessity',
          prompt: 'Demand is Qd = 100 − 5P. Supply is Qs = 15P. The market settles at $5. Now a $2 tax is put on sellers, so Qs = 15(P − 2). How many dollars of the $2 do buyers bear?',
          answer: 1.5,
          unit: 'dollars',
          hints: [
            'Set 100 − 5P = 15(P − 2) and solve for P.',
            '100 − 5P = 15P − 30 gives 130 = 20P, so P = 6.50. Buyers paid $5 before.',
          ],
          solution: '100 − 5P = 15P − 30, so 130 = 20P and P = $6.50. Buyers paid $5, so they bear $1.50. Sellers keep $6.50 − $2 = $4.50, down 50 cents.',
          after: 'Buyers bear $1.50 of $2. Their demand is the steeper, less elastic one, so they carry more.',
        },
      },
      {
        check: {
          ask: 'A city taxes a good with elastic demand and very inelastic supply (the item cannot be made quickly). Who bears most of it?',
          replies: ['Buyers', 'Sellers', 'The government', 'Neither: the tax disappears'],
          right: 1,
          why: 'Buyers can easily switch away, so sellers cannot pass the tax on. The side with fewer options, here the sellers, bears most of it.',
        },
      },
      {
        explain: {
          ask: 'Explain why a tax on gasoline falls mostly on drivers, not on the oil companies that send it in.',
          look: ['inelastic', 'drivers', 'substitute', 'bear', 'price'],
          model: 'Drivers have few substitutes in the short run, so their demand is inelastic. The side with fewer options bears more of a tax, so most of it shows up in the price they pay.',
        },
      },
      { say: 'Next time you hear that a tax was put on businesses, ask: who is less able to walk away? That is who pays.' },
    ],
    recap: [
      'Elasticity is the percent change in quantity over the percent change in price; use the midpoint method.',
      'Above 1 is elastic, below 1 inelastic. Substitutes, luxuries, budget share and time make demand more elastic.',
      'A price rise cuts revenue when demand is elastic and raises it when inelastic.',
      'A tax falls more on the less elastic side, whichever side sends the check.',
    ],
    words: [
      { term: 'elasticity', means: 'how strongly quantity responds to a change in price' },
      { term: 'midpoint method', means: 'finding percent changes against the average of the old and new values' },
      { term: 'elastic', means: 'elasticity above 1: buyers respond a lot to price' },
      { term: 'inelastic', means: 'elasticity below 1: buyers respond only a little to price' },
      { term: 'total revenue', means: 'price times quantity sold' },
      { term: 'tax incidence', means: 'who actually bears a tax, whoever sends the money' },
    ],
    homework: {
      deed: 'Estimate the elasticity of a good you buy',
      how: 'Pick something you buy often. Imagine its price rose 10 percent next month. Write whether you would cut back a lot, a little or not at all, and why: substitutes, necessity, budget share. Then find one real tax on a good (gas, tobacco, a sales tax) and say who you think bears it, and how you know.',
      link: 'https://www.econlib.org/library/Enc/TaxIncidence.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'econ101-4',
    title: 'Costs, competition and monopoly',
    minutes: 14,
    goals: [
      'Calculate total, marginal and average cost, and find a firm’s best output',
      'Explain why free entry pushes competitive profit toward zero',
      'Show why a monopoly charges more and sells less than competition',
    ],
    steps: [
      {
        say: 'Today we step inside the firm. How does a business decide how much to make, and what changes when it has no rivals? Costs come first.',
        board: {
          title: 'ECON 101 · Lesson 4: Firms',
          lines: [
            'Costs: fixed, variable, marginal, average',
            'Competition: the firm takes the price',
            'Monopoly: the firm sets the price',
            'Why markets sometimes fail',
          ],
        },
      },
      { say: 'A bakery pays $100 a day for its oven and shop whether it bakes or not. That is a fixed cost. Flour and labor change with output: variable costs.' },
      {
        say: 'Marginal cost is what the next unit adds to total cost. Average total cost is total cost divided by the number made. Here are the bakery’s numbers.',
        board: {
          title: 'The bakery’s costs (per day)',
          lines: [
            'Q  Total cost  Marginal  Average',
            '1     130         30       130',
            '2     150         20        75',
            '3     180         30        60',
            '4     220         40        55',
          ],
        },
      },
      { say: 'More rows: five loaves cost $270, so marginal is 50 and average is 54. Six cost $330, marginal 60, average 55. Marginal cost eventually rises.' },
      {
        say: 'Costs bring in a new idea. Economic profit counts the value of what the owner gives up, her own time and her money, not just the bills she pays.',
        board: {
          title: 'Profit, two ways',
          lines: [
            'Explicit costs: bills you pay',
            'Implicit costs: the best use of your own time and money',
            'Accounting profit = revenue − explicit costs',
            'Economic profit = revenue − explicit − implicit',
          ],
        },
      },
      {
        check: {
          ask: 'An owner makes $60,000 in revenue and pays $45,000 in bills. She could earn $30,000 at another job. What is her economic profit?',
          replies: ['$15,000', '$30,000', '−$15,000', '$60,000'],
          right: 2,
          why: 'Revenue 60,000 minus explicit 45,000 minus her next best job, 30,000, is −15,000. She looks profitable on paper, but she would do better working for someone else.',
        },
      },
      {
        say: 'Now competition: many sellers, one product, free entry. The firm is a price taker, so each extra loaf brings in exactly the price P.',
        board: {
          title: 'The rule for a competitive firm',
          lines: [
            'Make a unit if the price it brings is above its marginal cost',
            'Stop when the next unit’s marginal cost passes the price',
            'At P = $55: units 1–5 (MC up to 50) pay; unit 6 (60) loses',
            'Q = 5. Revenue 275, cost 270, profit $5',
          ],
        },
      },
      {
        solve: {
          title: 'A low price',
          prompt: 'The bakery’s costs are in the table: $100 fixed, and marginal costs of 30, 20, 30, 40, 50 for units 1 to 5. The price falls to $35 a loaf. What is its profit, at its best output? A loss is a negative number.',
          answer: -75,
          unit: 'dollars',
          accept: ['−75', 'loss of 75', 'loss of $75'],
          hints: [
            'Make units while marginal cost is below $35: units 1, 2 and 3. Q = 3.',
            'Revenue 3 × 35 = 105. Total cost for 3 loaves was $180.',
          ],
          solution: 'Units 1–3 cost 30, 20, 30, under $35. Unit 4 costs 40, over $35, so Q = 3. Revenue 3 × $35 = $105. Total cost for 3 = $180. Profit = 105 − 180 = −$75. Closing loses the $100 fixed cost, so it stays open.',
          after: 'A loss of $75, but shutting down would lose $100. In the short run, covering variable cost is enough to stay open.',
        },
      },
      { say: 'The long run differs. Losing firms leave, and profits attract new bakeries. Entry and exit are why prices drift toward cost.' },
      {
        check: {
          ask: 'Bakeries in a town earn large economic profits at today’s price. What should happen over the next few years?',
          replies: ['Prices rise further', 'New bakeries open, adding supply and pushing price down', 'Existing bakeries close', 'Nothing: profit is permanent'],
          right: 1,
          why: 'Free entry means high profits attract rivals. Supply grows, the price falls, and profit shrinks toward zero. That is the discipline of competition.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the opposite case. A monopoly is the only seller, protected by barriers to entry: a patent, a key resource, huge scale, or a government license.',
        board: {
          title: 'Monopoly',
          lines: [
            'One seller; barriers keep rivals out',
            'It faces the market’s downward-sloping demand',
            'To sell more it must cut the price on EVERY unit',
            'So marginal revenue is less than the price',
          ],
        },
      },
      {
        say: 'Why is marginal revenue below the price? Selling a fifth unit at $6 brings $6, but it forces earlier units down too. Watch the numbers.',
        board: {
          title: 'Monopoly with MC = $3',
          lines: [
            'Q  Price  Total rev  Marginal rev',
            '1   $10     10          10',
            '2    $9     18           8',
            '3    $8     24           6',
            '4    $7     28           4',
          ],
        },
      },
      {
        lab: {
          title: 'The monopolist’s choice',
          at: 1,
          intro: 'Come to the board. Lena has plotted a monopoly’s demand, marginal revenue and its marginal cost of $3 a unit.',
          steps: [
            { do: 'Read the demand', see: 'Price is $11 minus the quantity: $10 for one, $9 for two, and so on. At $3 buyers would take 8 units.' },
            { do: 'Compute marginal revenue', see: 'Marginal revenue runs 10, 8, 6, 4, then 2 for the fifth. It falls twice as fast as price, because each cut hits every earlier unit.' },
            {
              do: 'Find the monopolist’s output',
              ask: 'It makes each unit whose marginal revenue is at least its $3 marginal cost. How many units?',
              replies: ['4 units', '5 units', '8 units'],
              right: 0,
              why: 'Units 1–4 have marginal revenue of 10, 8, 6 and 4, each above $3. The fifth brings only $2. It stops at 4 and charges the price on the demand line, $7.',
            },
            { do: 'Compare with competition', see: 'A competitive market sells until price equals cost: 8 units at $3. The monopolist sells 4 at $7 and earns (7 − 3) × 4 = $16.' },
            {
              do: 'Count what was lost',
              ask: 'Units 5, 6 and 7 are worth $6, $5 and $4 to buyers and cost $3 each. Together, what gain is lost?',
              replies: ['$6', '$15', '$12'],
              right: 0,
              why: 'The gains are 6−3, 5−3 and 4−3: 3 + 2 + 1 = $6. Nobody gets it. This lost gain is called deadweight loss.',
            },
          ],
          record: 'In your own words: why does a monopolist sell fewer units at a higher price than competition would?',
          after: 'It is not that the monopolist is greedy. Any seller with that power would stop where marginal revenue meets cost.',
        },
      },
      { say: 'The rule is the same for every firm: produce until marginal revenue equals marginal cost. A competitor’s MR is the price. A monopolist’s is less.' },
      {
        solve: {
          title: 'A costlier monopoly',
          prompt: 'The same demand: price $10, $9, $8, $7, $6 for units 1 to 5, with marginal revenue 10, 8, 6, 4, 2. Now marginal cost is $5 a unit. What is the monopolist’s profit?',
          answer: 9,
          unit: 'dollars',
          hints: [
            'Make units while marginal revenue is at least $5: units 1, 2 and 3.',
            'The price at 3 units is $8. Profit = (8 − 5) × 3.',
          ],
          solution: 'MR is 10, 8, 6 for units 1–3, all above $5; unit 4 brings only 4. So Q = 3 and the price is $8. Profit = (8 − 5) × 3 = $9.',
          after: 'Nine dollars. Higher cost cut both its output and its profit.',
        },
      },
      { say: 'Monopoly is one way markets fail. Others: pollution that costs neighbors, public goods no one pays for, and buyers who cannot judge quality.' },
      {
        note: {
          prompt: 'In your own words: how a competitive firm and a monopolist each pick their output.',
          example: 'Both make units while the extra revenue beats the extra cost. A competitor gets the whole price, so it makes more and charges less. A monopolist must cut the price on all units, so it stops sooner.',
        },
      },
      { say: 'You now have the main micro toolkit: choice, prices, elasticity, costs and market power. The next classes sharpen each of them with real tools.' },
    ],
    recap: [
      'Marginal cost is the cost of one more unit; average total cost is total cost divided by output. Count implicit costs for economic profit.',
      'A competitive firm takes the price and makes units until marginal cost reaches it. Free entry pulls profit toward zero.',
      'A monopoly faces the whole demand curve, so marginal revenue is below price. It makes units until MR meets MC.',
      'That leaves a monopoly with a higher price, less output and a deadweight loss.',
    ],
    words: [
      { term: 'fixed cost', means: 'a cost that does not change with how much you produce' },
      { term: 'marginal cost', means: 'the added cost of producing one more unit' },
      { term: 'average total cost', means: 'total cost divided by the number of units produced' },
      { term: 'economic profit', means: 'revenue minus all costs, including the value of the owner’s own time and money' },
      { term: 'price taker', means: 'a firm too small to change the market price' },
      { term: 'monopoly', means: 'the only seller of a product, protected by barriers to entry' },
      { term: 'deadweight loss', means: 'gains from trade that disappear when output is too low' },
    ],
    homework: {
      deed: 'Work out the marginal cost of one small business or hobby',
      how: 'Pick a small business, a side job or a hobby you spend on (baking, a campus club, a sold item). Write its fixed costs and the cost of making one more unit. Compare that to the price. Then find one real product with a monopoly or near-monopoly (a patent drug, a local utility) and explain the barrier to entry.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },
];

export const EXAM = [
  {
    ask: 'You pay $40 for a non-refundable concert ticket, then get a chance to work a $90 shift at the same time. What is the opportunity cost of GOING to the concert?',
    replies: ['$90 from the shift you skip', '$40 for the ticket only', '$130', '$50'],
    right: 0,
    why: 'The $40 is already spent and cannot be refunded, so it is sunk. What going now costs is the best thing given up for the evening: the $90 shift.',
  },
  {
    ask: 'A factory can make 50 chairs or 20 tables a day, in a straight-line trade-off. What does one table cost in chairs?',
    replies: ['0.4 chairs', '2.5 chairs', '30 chairs', '50 chairs'],
    right: 1,
    why: 'Giving up all 50 chairs buys 20 tables, so a table costs 50 ÷ 20 = 2.5 chairs. The 0.4 is the other direction: what one chair costs in tables.',
  },
  {
    ask: 'The price of gasoline rises sharply. For the market for electric cars, which is the best prediction?',
    replies: ['Demand rises, price rises', 'Supply rises, price falls', 'Demand falls, price falls', 'Supply falls, price rises'],
    right: 0,
    why: 'Gasoline and electric cars are substitutes. A dearer substitute makes people want the electric car more: demand shifts right, and price and quantity rise.',
  },
  {
    ask: 'At $6 a pizza, 300 are demanded and 500 are supplied. What will happen to the price?',
    replies: ['Rise, because of a shortage', 'Rise, because of a surplus', 'Fall, because of a surplus', 'Stay at $6'],
    right: 2,
    why: 'Sellers offer 200 more than buyers want, a surplus. Unsold pizza pushes sellers to cut the price until the two quantities meet.',
  },
  {
    ask: 'Demand is Qd = 80 − 4P and supply is Qs = 6P − 20. What is the equilibrium price?',
    replies: ['$6', '$8', '$10', '$12'],
    right: 2,
    why: 'Set 80 − 4P = 6P − 20, so 100 = 10P and P = $10. Quantity is 6(10) − 20 = 40, and 80 − 40 = 40 agrees.',
  },
  {
    ask: 'A seller raises a price from $10 to $12. Quantity falls from 55 to 45. By the midpoint method, the elasticity of demand is about:',
    replies: ['0.5', '0.9', '1.1', '2.0'],
    right: 2,
    why: 'Q: change 10, average 50, so 20%. P: change 2, average 11, so about 18.2%. E = 20 ÷ 18.2, about 1.1. Roughly unit elastic, a little above.',
  },
  {
    ask: 'Demand for a medicine is very inelastic. If its price rises, what happens to the seller’s total revenue?',
    replies: ['It falls a lot', 'It stays the same', 'It cannot be known', 'It rises'],
    right: 3,
    why: 'Inelastic means quantity barely falls, so the higher price outweighs the lost sales and revenue rises. That is why sellers of necessities like pricing power.',
  },
  {
    ask: 'A $1 tax is put on each pack of a good. Buyers have many substitutes; sellers have few other uses for their equipment. Who bears most of it?',
    replies: ['Buyers', 'Sellers', 'The government', 'It is split equally by law'],
    right: 1,
    why: 'The side with fewer options bears more. Buyers can leave easily, so sellers cannot pass much of the tax on and absorb most of it.',
  },
  {
    ask: 'A competitive firm’s marginal cost rises with output. The market price is $20. It should keep producing until:',
    replies: ['Marginal cost reaches $20', 'Average cost is lowest', 'Fixed cost is covered', 'Total revenue stops rising'],
    right: 0,
    why: 'Each unit brings in the $20 price. Producing adds profit while marginal cost is under $20, so stop when marginal cost reaches the price.',
  },
  {
    ask: 'Compared with a competitive market with the same costs, a monopoly usually:',
    replies: ['Charges less and sells more', 'Charges the same and sells less', 'Charges more and sells more', 'Charges more and sells less'],
    right: 3,
    why: 'A monopolist knows selling more means cutting the price on every unit, so marginal revenue is under price. It stops at lower output and charges more, leaving a deadweight loss.',
  },
];
