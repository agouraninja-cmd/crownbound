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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'econ101-5',
    title: 'Pricing your own choices',
    minutes: 12,
    goals: [
      'Price a real choice with a five-step method and leave out costs that do not change',
      'Spot the sunk-cost trap in a fresh case',
      'Use marginal benefit and marginal cost to decide how many to take',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you met opportunity cost. Today it goes to work on real decisions: commutes, classes, and how many of something to buy.',
        board: {
          title: 'ECON 101 · Lesson 5: Choosing Under Pressure',
          lines: [
            'A method for pricing any choice',
            'Costs that change vs. costs that do not',
            'Sunk costs, again, in a new coat',
            'Marginal thinking: how many?',
          ],
        },
      },
      { say: 'Most people know the ideas and still slip when a real decision arrives. So we will use a short method, the same one every time.' },
      {
        say: 'Here are the five steps. Write them down. They fit a job offer, a purchase, or a Friday night.',
        board: {
          title: 'Price a choice in five steps',
          lines: [
            '1. List the real options, including "do nothing"',
            '2. For each, list only what CHANGES with the choice',
            '3. Put time in dollars, using your best other use',
            '4. Cross out sunk costs',
            '5. Compare totals, then sanity-check',
          ],
        },
      },
      { say: 'Step three needs care. Your time is worth what you would otherwise do with it. If the hour would be spent resting, say so, and give it a lower value.' },
      {
        say: 'A worked case. Priya drives to campus, or takes the bus. Driving: $12 for gas and parking, 30 minutes each way. Bus: $4, 45 minutes each way.',
        board: {
          title: 'Drive or bus? Time at $16 an hour',
          lines: [
            'Drive: $12 + 60 min × ($16 ÷ 60) = $12 + $16 = $28',
            'Bus:    $4 + 90 min × ($16 ÷ 60) = $4 + $24 = $28',
            'A tie on dollars! So other things decide:',
            'Can you read on the bus? Is parking certain?',
          ],
        },
      },
      { say: 'Notice what the method did. It did not hand over an answer. It showed that the choice is close, so comfort and habit are fair tie-breakers.' },
      {
        solve: {
          title: 'The cheaper commute',
          prompt: 'Driving costs $11 and takes 25 minutes each way. The bus costs $3 and takes 40 minutes each way. Count your time at $18 an hour. What is the daily opportunity cost of the cheaper way?',
          answer: 26,
          unit: 'dollars',
          hints: [
            'Round trip: driving is 50 minutes, the bus is 80. Time is $18 ÷ 60 = $0.30 a minute.',
            'Drive: 11 + 50 × 0.30 = 26. Bus: 3 + 80 × 0.30 = 27.',
          ],
          solution: 'Drive: $11 + 50 min × $0.30 = $11 + $15 = $26. Bus: $3 + 80 × $0.30 = $3 + $24 = $27. Driving is cheaper by $1, at $26 a day.',
          after: 'Twenty-six dollars. A close call again, which tells you not to fuss over it.',
        },
      },
      { say: 'Step two causes the next common mistake. People count costs that are the same either way, and the comparison gets muddy.' },
      {
        check: {
          ask: 'Home: $0 rent, long commute. A room near campus: $700 a month. Your $50 phone plan is the same either way. What do you leave out?',
          replies: ['The $700 rent for the room', 'The extra commute time from home', 'The $50 phone plan', 'Wages from extra hours you could work near campus'],
          right: 2,
          why: 'The phone plan is paid under both plans, so it cannot help you choose. Rent, commute time and extra wages all differ between the plans, so they stay in.',
        },
      },
      {
        say: 'Now the sunk-cost trap, in new clothes. It sounds like "I already paid, so I should finish." It feels like loyalty, and it costs people real money.',
        board: {
          title: 'The sunk-cost test',
          lines: [
            'Ask: if I had NOT paid yet, would I choose this?',
            'If no, the money already spent is no reason to go on.',
            'Compare only the future: its gains and its costs.',
            'Past money still matters for lessons, not for choices.',
          ],
        },
      },
      {
        check: {
          ask: 'A $300 class fee is non-refundable. The class is useless now, and dropping it frees 5 hours a week for a $15 job. What should the $300 do?',
          replies: ['Be a reason to finish, since you paid it', 'Be subtracted from the job’s pay', 'Count twice, once for each week', 'Nothing: compare finishing with the job from now on'],
          right: 3,
          why: 'The $300 is gone whether you stay or drop. Compare what each plan gives from now on: a class you do not need, or about $75 a week of work.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Last tool: how many? The marginal rule. Keep taking one more while the extra benefit is above the extra cost, and stop when it is not.',
        board: {
          title: 'Slices of pizza at $3 each',
          lines: [
            'Slice  Extra benefit to you',
            '  1        $9',
            '  2        $6',
            '  3        $4',
            '  4        $1',
          ],
        },
      },
      { say: 'Slice one: $9 against $3, take it. Slice two: $6 against $3, take it. Slice three: $4 against $3, still worth it. Slice four: $1 against $3, stop.' },
      {
        solve: {
          title: 'The best slice count',
          prompt: 'Slices bring you extra benefits of $9, $6, $4 and $1, and each costs $3. At the best number of slices, what is your total net benefit: all the benefits minus all the costs?',
          answer: 10,
          unit: 'dollars',
          hints: [
            'Take slices while the extra benefit is above $3. That is slices 1, 2 and 3.',
            'Benefits: 9 + 6 + 4 = 19. Costs: 3 × 3 = 9.',
          ],
          solution: 'Take slices 1 to 3, since 9, 6 and 4 all beat $3. Benefits 9 + 6 + 4 = $19. Cost 3 × $3 = $9. Net benefit $19 − $9 = $10. A fourth slice would lose $2.',
          after: 'Ten dollars of net benefit. The same logic sets how many hours to study or how many shifts to work.',
        },
      },
      { say: 'Checking your own work is part of the skill. Ask three things. Did I include only costs that change? Did I count time? Did I stop at the margin?' },
      {
        explain: {
          ask: 'Explain to a friend why a non-refundable ticket you have already bought should not decide whether you go.',
          look: ['sunk', 'gone', 'either way', 'future', 'compare'],
          model: 'The money is already spent and is gone whether I go or not, so it is a sunk cost. I should compare only what each choice gives me from now on.',
        },
      },
      { say: 'You will use this method again in the project at the end of unit four. For now, practice it on small choices until it feels like habit.' },
    ],
    recap: [
      'To price a choice: list the options, keep only what changes, put time in dollars, cross out sunk costs, then compare.',
      'Costs paid under every option cannot help you choose between them.',
      'The sunk-cost test: would I choose this if I had not paid yet?',
      'To decide how many, take one more while its extra benefit beats its extra cost.',
    ],
    words: [
      { term: 'opportunity cost', means: 'the value of the best alternative you give up when you choose' },
      { term: 'sunk cost', means: 'money already spent that cannot be recovered; it should not steer a choice' },
      { term: 'marginal benefit', means: 'the extra benefit from one more unit' },
      { term: 'marginal cost', means: 'the extra cost of one more unit' },
      { term: 'net benefit', means: 'total benefits minus total costs' },
    ],
    homework: {
      deed: 'Price a real choice with the five steps and write it down',
      how: '1. Pick a decision you face in the next week (a trip, a purchase, a schedule change).\n2. Write at least two options, including doing nothing.\n3. For each, list only what changes, with time priced in dollars at your best other use of it.\n4. Cross out any sunk cost.\n5. Write the totals and your pick in two sentences. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'econ101-6',
    title: 'Solving markets, shifts and price limits',
    minutes: 13,
    goals: [
      'Solve for equilibrium and read a shift in the news',
      'Work out the shortage under a price ceiling',
      'Work out the surplus under a price floor',
    ],
    steps: [
      {
        say: 'In unit one you saw the coffee market settle. Today you work harder markets: with algebra, with headlines, and with a rule that fixes the price.',
        board: {
          title: 'ECON 101 · Lesson 6: Markets at Work',
          lines: [
            'Equilibrium by algebra, step by step',
            'A headline method for shifts',
            'Price ceilings: shortage',
            'Price floors: surplus',
          ],
        },
      },
      {
        say: 'First, the algebra, slowly. Demand: Qd = 200 − 10P. Supply: Qs = 20P − 40. At equilibrium, quantity demanded equals quantity supplied.',
        board: {
          title: 'Solving a market',
          lines: [
            'Qd = 200 − 10P     Qs = 20P − 40',
            '200 − 10P = 20P − 40',
            '240 = 30P,  so  P = $8',
            'Q = 20(8) − 40 = 120.  Check: 200 − 80 = 120  ✓',
          ],
        },
      },
      { say: 'Two habits keep you safe. Always put the answer back into BOTH equations. And ask whether the price and quantity are sensible, not negative.' },
      { say: 'Why does solving it this way work? The market is only a pair of equations, and equilibrium is the one price where both are true at once.' },
      {
        say: 'Now headlines. Every news story about prices is a shift in disguise. Use the same short method every time.',
        board: {
          title: 'The headline method',
          lines: [
            '1. Which market is it?',
            '2. Did buyers or sellers change?',
            '3. Which direction: more or less at every price?',
            '4. Read the new price and quantity from the shifted curve',
            '5. If both shifted, say what is unclear',
          ],
        },
      },
      {
        check: {
          ask: 'A town lets homeowners add backyard apartments, and many are built. What happens in the market for rentals there?',
          replies: ['Demand rises, so rents rise', 'Supply rises, so rents fall', 'Supply falls, so rents rise', 'Demand falls, so rents fall'],
          right: 1,
          why: 'More apartments mean sellers offer more at every price. That is a supply increase, which lowers the price and raises the quantity rented.',
        },
      },
      {
        check: {
          ask: 'In a heat wave, buyers want more fans, and the factory’s motor costs rise. What is certain for the price of fans?',
          replies: ['It falls', 'It rises', 'It stays the same', 'It cannot be known'],
          right: 1,
          why: 'Rising demand pushes price up. Rising costs shift supply left, which also pushes price up. Both agree on price. The quantity could go either way.',
        },
      },
      { say: 'Practice it the lazy way, too. Try a price, see if there is a shortage or a surplus, and nudge it. The market itself works just like that.' },
      { pause: PAUSE },
      {
        say: 'Now a government rule. A price ceiling is a legal maximum. Below the equilibrium, it binds. Back to our market, where price settles at $8.',
        board: {
          title: 'A ceiling of $6',
          lines: [
            'At $6:  Qd = 200 − 60 = 140',
            '        Qs = 120 − 40 = 80',
            'Shortage = 140 − 80 = 60 units',
            'Only 80 are sold: the short side rules.',
          ],
        },
      },
      {
        lab: {
          title: 'A ceiling and a floor',
          at: 1,
          intro: 'Come to the supply and demand board. Lena has the market with equilibrium at $8 and 120 units. Pin a limit on it and see.',
          steps: [
            { do: 'Pin a ceiling at $10', see: 'Nothing happens. Ten is above the $8 equilibrium, so the market settles below the ceiling. A limit only bites if it is on the wrong side.' },
            { do: 'Lower the ceiling to $6', see: 'Buyers want 140 and sellers offer 80. Sixty buyers are left empty-handed, and people begin to queue, or to pay under the table.' },
            {
              do: 'Count what is sold',
              ask: 'With the $6 ceiling, how many units actually change hands?',
              replies: ['140', '80', '120'],
              right: 1,
              why: 'No one can force sellers to offer more than 80 at $6. Trade stops at the smaller of the two quantities. Buyers who want the other 60 go without.',
            },
            { do: 'Swap in a floor at $11', see: 'Buyers want 90, and sellers would gladly offer 180. Ninety units sit unsold. A floor above equilibrium creates a surplus.' },
            {
              do: 'Who gains from the floor?',
              ask: 'At the $11 floor, which group is better off?',
              replies: ['Sellers who still sell, at a higher price', 'Every buyer', 'Sellers who cannot sell the surplus'],
              right: 0,
              why: 'The 90 sellers who find a buyer get $11 instead of $8. The rest are stuck with unsold goods, and buyers pay more for less.',
            },
          ],
          record: 'In your own words: why does a ceiling only matter below the equilibrium price, and a floor only above it?',
          after: 'Good. Limits help some people and cost others. Describe both before you take a side.',
        },
      },
      { say: 'Notice the pattern in both rules. The person who set the limit did not change what buyers want or what sellers offer. Only the price was held.' },
      { say: 'Economists find shortages and surpluses where a rule binds: apartments, wages, farm goods. They disagree about how big the effects are.' },
      {
        solve: {
          title: 'A floor on the same market',
          prompt: 'Demand is Qd = 200 − 10P, supply is Qs = 20P − 40, and the law sets a minimum price of $11. How many units are left unsold?',
          answer: 90,
          unit: 'units',
          hints: [
            'At $11: Qd = 200 − 110 and Qs = 220 − 40.',
            'Qd = 90, Qs = 180. The surplus is the difference.',
          ],
          solution: 'At $11, Qd = 200 − 110 = 90. Qs = 20(11) − 40 = 180. Surplus = 180 − 90 = 90 units. Only 90 sell, since buyers set the pace.',
          after: 'Ninety unsold. A surplus is what a floor above equilibrium leaves on the shelf.',
        },
      },
      {
        solve: {
          title: 'A craze arrives',
          prompt: 'Start again: Qd = 200 − 10P and Qs = 20P − 40. A craze adds 30 units of demand at every price, so Qd = 230 − 10P. What is the new equilibrium price?',
          answer: 9,
          unit: 'dollars',
          hints: [
            'Set 230 − 10P = 20P − 40.',
            '270 = 30P.',
          ],
          solution: '230 − 10P = 20P − 40. So 270 = 30P and P = $9. Quantity: 20(9) − 40 = 140. Check demand: 230 − 90 = 140. Price and quantity both rose.',
          after: 'Nine dollars and 140 units: a demand increase, just as the rule says.',
        },
      },
      { say: 'One habit for any shortage or surplus: compare the two quantities at the SAME price, never at two different prices.' },
      { say: 'Common mistakes: moving the wrong curve, forgetting to check both equations, and calling a ceiling that sits above the equilibrium a shortage.' },
      {
        note: {
          prompt: 'Pick a recent price story in the news and write which market, which curve shifted, and what you predict for price and quantity.',
          example: 'Eggs: bird flu cut hens, so supply shifted left. I predict a higher price and less quantity.',
        },
      },
      { say: 'In unit three you will do this for a manager who needs an answer, not a lecture. Practice the headline method until you can run it quickly.' },
    ],
    recap: [
      'Equilibrium: set Qd = Qs, solve for P, then find Q and check it in both equations.',
      'Read a headline: which market, whose curve moved, which way, then price and quantity.',
      'A ceiling below equilibrium makes a shortage, and trade falls to the quantity sellers offer.',
      'A floor above equilibrium makes a surplus, and trade falls to the quantity buyers want.',
    ],
    words: [
      { term: 'price ceiling', means: 'a legal maximum price; it binds only below the equilibrium price' },
      { term: 'price floor', means: 'a legal minimum price; it binds only above the equilibrium price' },
      { term: 'binding', means: 'a rule that actually changes what happens' },
      { term: 'shortage', means: 'quantity demanded above quantity supplied' },
      { term: 'surplus', means: 'quantity supplied above quantity demanded' },
    ],
    homework: {
      deed: 'Explain one real price story with a shift diagram',
      how: '1. Choose a price change from the news this week: rent, gas, food, tickets.\n2. Draw the market on paper: price up the side, quantity along the bottom.\n3. Draw the curve that shifted and mark the old and new equilibrium.\n4. Write two sentences: who changed, and what happened to price and quantity.\n5. Write one thing that could make your story wrong.',
      link: 'https://fred.stlouisfed.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'econ101-7',
    title: 'Elasticity, revenue and taxes on real numbers',
    minutes: 13,
    goals: [
      'Compute midpoint elasticity and avoid the usual slips',
      'Use elasticity to forecast the change in quantity and revenue',
      'Work out a tax’s price effect and the revenue it raises',
    ],
    steps: [
      {
        say: 'Elasticity is where careful people still make small mistakes. Today we practice until the slips disappear, then use it to forecast revenue and tax.',
        board: {
          title: 'ECON 101 · Lesson 7: Elasticity Drills',
          lines: [
            'The midpoint method, done right',
            'Three common slips',
            'Same line, different elasticity',
            'Forecasting and tax revenue',
          ],
        },
      },
      {
        say: 'Quick refresher on the steps. We always use the average of the old and new values as the base. Then divide the quantity change by the price change.',
        board: {
          title: 'Midpoint, in four lines',
          lines: [
            '% ΔQ = (Q2 − Q1) ÷ average of Q1 and Q2',
            '% ΔP = (P2 − P1) ÷ average of P1 and P2',
            'E = % ΔQ ÷ % ΔP, size only',
            'E > 1 elastic · E < 1 inelastic · E = 1 unit',
          ],
        },
      },
      {
        say: 'Three slips to watch. One: using the old value as the base, which gives a different answer each way. Two: leaving a raw change, not a percent.',
      },
      { say: 'Three: calling inelastic "no response." Inelastic means a SMALL response. A good with elasticity 0.4 still sells less when the price goes up.' },
      {
        say: 'Now a case. A bakery lowers a loaf from $5 to $4 and sells 250 instead of 200. Work it in front of me.',
        board: {
          title: 'Loaf: $5 → $4, 200 → 250',
          lines: [
            'Q: change 50, average 225, so 22.2%',
            'P: change 1, average 4.50, so 22.2%',
            'E = 22.2 ÷ 22.2 = 1.0, unit elastic',
            'Revenue: $5 × 200 = $1,000;  $4 × 250 = $1,000',
          ],
        },
      },
      {
        solve: {
          title: 'Unit elastic',
          prompt: 'A bakery cuts a loaf from $5 to $4, and weekly sales rise from 200 to 250. Using the midpoint method, what is the price elasticity of demand?',
          answer: 1,
          tolerance: 0.02,
          hints: [
            'Quantity: change 50, average 225. Price: change 1, average 4.50.',
            'Both come out to about 22.2 percent.',
          ],
          solution: '% change in Q = 50 ÷ 225 = 22.2%. % change in P = 1 ÷ 4.50 = 22.2%. E = 22.2 ÷ 22.2 = 1. Unit elastic, so revenue stays at $1,000.',
          after: 'Exactly one. A price change at unit elasticity leaves revenue where it was.',
        },
      },
      {
        say: 'A surprise: a straight-line demand curve has one slope, yet its elasticity changes along it. Look at demand Q = 100 − 10P.',
        board: {
          title: 'One line, two elasticities',
          lines: [
            'P $2 → $3:  Q 80 → 70.  10 ÷ 75 = 13.3%;  1 ÷ 2.5 = 40%',
            '            E = 13.3 ÷ 40 = 0.33  (inelastic)',
            'P $7 → $8:  Q 30 → 20.  10 ÷ 25 = 40%;  1 ÷ 7.5 = 13.3%',
            '            E = 40 ÷ 13.3 = 3.0  (elastic)',
          ],
        },
      },
      { say: 'At a low price a dollar is a big share of price, but Q barely moves. At a high price, the reverse. Never call a whole curve elastic. Name the stretch.' },
      {
        check: {
          ask: 'A store’s demand has elasticity 2. It cuts its price by 5 percent. About what happens to quantity and revenue?',
          replies: ['Quantity up 2.5%, revenue falls', 'Quantity up 10%, revenue falls', 'Quantity up 10%, revenue rises', 'Quantity up 5%, revenue stays the same'],
          right: 2,
          why: 'Elasticity 2 means quantity moves twice as much as price, so quantity rises about 10 percent. A 10 percent gain in units beats a 5 percent drop in price, so revenue rises.',
        },
      },
      { say: 'Why does a manager care? Because a price change is a bet on elasticity. Get it wrong and a promotion loses money, or a rise empties the shop.' },
      { pause: PAUSE },
      {
        say: 'Now taxes. A city puts a tax of $3 on sellers in a market with Qd = 120 − 10P and Qs = 20P. Without the tax, price is $4 and 80 units sell.',
        board: {
          title: 'A $3 tax on sellers',
          lines: [
            'Sellers keep P − 3:  Qs = 20(P − 3) = 20P − 60',
            '120 − 10P = 20P − 60  →  180 = 30P  →  P = $6',
            'Buyers pay $6 (up $2). Sellers net $3 (down $1).',
            'Q = 120 − 60 = 60 units',
          ],
        },
      },
      { say: 'Buyers paid $2 more and sellers took $1 less. The $3 is split two to one, and the split follows who has fewer ways out.' },
      { say: 'Revenue is the tax per unit times the units that still sell: $3 times 60. Notice it is less than $3 times the old 80. The tax shrinks the base.' },
      {
        solve: {
          title: 'The tax bill',
          prompt: 'Demand is Qd = 120 − 10P, supply is Qs = 20(P − 3) after a $3 tax on sellers. The new price is $6. How much tax revenue does the government collect on the units that sell?',
          answer: 180,
          unit: 'dollars',
          hints: [
            'Units sold at $6: Qd = 120 − 60.',
            'Tax revenue = tax per unit × units sold = 3 × 60.',
          ],
          solution: 'At P = $6, Qd = 120 − 60 = 60 units (and Qs = 20 × 3 = 60). Revenue = $3 × 60 = $180. Buyers bear $2 of each $3, sellers $1.',
          after: 'One hundred eighty. Buyers carry two-thirds of it here, because their demand is the less flexible side.',
        },
      },
      {
        check: {
          ask: 'A price rise from $20 to $22 cuts sales from 105 to 95. What is the midpoint elasticity, about?',
          replies: ['0.5', '1.05', '2.0', '0.95'],
          right: 1,
          why: 'Q: 10 ÷ 100 = 10%. P: 2 ÷ 21 = 9.5%. E = 10 ÷ 9.5, about 1.05. The 0.95 comes from dividing price by quantity, the wrong way round.',
        },
      },
      {
        explain: {
          ask: 'Explain why a straight-line demand curve can be elastic at high prices and inelastic at low ones.',
          look: ['percent', 'price', 'quantity', 'average', 'slope'],
          model: 'Elasticity uses percent changes, not slope. At a high price, one dollar is a small percent of price but quantity is small, so its percent change is large. At a low price it is the reverse.',
        },
      },
      { say: 'Next, unit three. A manager will ask you for a price decision, and these same drills become a spreadsheet you can hand over.' },
    ],
    recap: [
      'Use the midpoint base, convert to percents, divide quantity by price and report the size.',
      'Inelastic means a small response, not no response; elasticity can differ along one straight line.',
      'Elastic demand: a price cut raises revenue. Unit elastic: no change. Inelastic: a price cut lowers it.',
      'Tax revenue is the tax per unit times the units still sold; the less flexible side bears more.',
    ],
    words: [
      { term: 'midpoint method', means: 'percent changes measured against the average of old and new values' },
      { term: 'unit elastic', means: 'elasticity of exactly 1; revenue does not change when price does' },
      { term: 'tax revenue', means: 'the tax per unit times the number of units sold' },
      { term: 'forecast', means: 'a reasoned estimate of what will happen next' },
    ],
    homework: {
      deed: 'Estimate an elasticity from two real prices and sales figures',
      how: '1. Find or invent two real data points for something you know: a price and a count at two times (a club selling items, a store’s sale week, a ticket price).\n2. Compute the midpoint elasticity on paper.\n3. Say whether demand there is elastic, inelastic or unit elastic.\n4. Forecast what a 10 percent price rise would do to quantity and revenue.\n5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'econ101-8',
    title: 'Costs, profit and market power on real numbers',
    minutes: 14,
    goals: [
      'Find a firm’s best output and profit from a cost table',
      'Decide whether to shut down in the short run',
      'Find a monopoly’s output and price from its marginal revenue',
    ],
    steps: [
      {
        say: 'Time to turn cost ideas into decisions a manager makes: how much to produce, whether to stay open, and how a firm with power sets its price.',
        board: {
          title: 'ECON 101 · Lesson 8: Firm Decisions',
          lines: [
            'Reading a cost table',
            'The best output at a given price',
            'Shut down or stay open?',
            'A monopolist’s price',
          ],
        },
      },
      {
        say: 'Here is a candle maker. She pays $60 a day for her stall, whatever she makes. The table shows total cost for each daily output.',
        board: {
          title: 'Candles: fixed cost $60',
          lines: [
            'Q  Total cost  Marginal cost',
            '1      90          30',
            '2     110          20',
            '3     140          30',
            '4     180          40',
          ],
        },
      },
      { say: 'Candle making is a fair example. The wax and wicks change with output, the stall does not, and she is small next to the whole market.' },
      { say: 'Two more rows: five candles cost $230, marginal $50, and six cost $290, marginal $60. Marginal cost is the change in total cost from the row above.' },
      { say: 'The rule for a price taker: make one more unit while its marginal cost is below the price, and stop when it is not. That is the best output.' },
      {
        say: 'Try a price of $55 a candle. Walk down the marginal costs: 30, 20, 30, 40, 50, then 60. The sixth is the first that costs more than the price.',
        board: {
          title: 'Price $55',
          lines: [
            'Make units 1 to 5 (MC up to 50, under $55)',
            'Unit 6 costs $60 and brings $55: skip it',
            'Revenue: 5 × $55 = $275',
            'Cost for 5 candles: $230.  Profit = $45',
          ],
        },
      },
      {
        solve: {
          title: 'Best profit at $55',
          prompt: 'The candle maker’s total costs are $90, $110, $140, $180, $230 and $290 for 1 to 6 candles a day. At a price of $55, what is her profit at the best output?',
          answer: 45,
          unit: 'dollars',
          hints: [
            'Marginal costs are 30, 20, 30, 40, 50 and 60. Make units while MC is under 55.',
            'Q = 5. Revenue 5 × 55 = 275. Subtract the total cost of 5 candles.',
          ],
          solution: 'Units 1–5 have marginal cost 30, 20, 30, 40, 50, all under $55. Unit 6 costs 60, so stop at 5. Revenue = 5 × $55 = $275. Total cost for 5 = $230. Profit = $45.',
          after: 'Forty-five dollars a day. Not bad for a stall with $60 of fixed cost.',
        },
      },
      {
        say: 'What if the price falls? Say $35. At the best output of 3 candles she makes $105 but pays $140, a loss of $35. Should she close the stall?',
        board: {
          title: 'The shutdown rule',
          lines: [
            'Shut down: lose only the fixed cost ($60)',
            'Stay open: lose revenue minus total cost',
            'Variable cost at Q = 3:  $140 − $60 = $80',
            'Revenue $105 > variable cost $80: stay open',
          ],
        },
      },
      {
        check: {
          ask: 'A firm’s revenue is $90, its variable cost is $100 and its fixed cost is $50. What should it do in the short run?',
          replies: ['Keep operating, since revenue beats fixed cost', 'Shut down, and lose only the $50 fixed cost', 'Raise output until revenue doubles', 'Shut down, and lose $140'],
          right: 1,
          why: 'Operating loses 100 + 50 − 90 = $60, while shutting down loses only the $50 fixed cost. When revenue cannot even cover variable cost, stopping costs less.',
        },
      },
      { say: 'The stall is a fixed cost she cannot escape in the short run. That is why the question is always: does revenue at least cover the variable cost?' },
      { say: 'Before we leave the competitive firm: in the long run, a firm earning less than zero economic profit leaves, and profit calls new firms in.' },
      { pause: PAUSE },
      {
        say: 'Now a firm with power. A monopolist knows that to sell more it must cut the price on every unit. Here is its demand and marginal revenue.',
        board: {
          title: 'Monopoly: price = 14 − Q',
          lines: [
            'Q  Price  Total rev  Marginal rev',
            '1   $13      13          13',
            '2   $12      24          11',
            '3   $11      33           9',
            '4   $10      40           7',
          ],
        },
      },
      {
        say: 'Marginal revenue is the change in total revenue. It falls faster than price, because each cut also hits the units you would have sold anyway.',
      },
      {
        lab: {
          title: 'A monopoly sets its price',
          at: 1,
          intro: 'Come to the board. Lena has the monopoly’s demand and marginal revenue plotted. We will add a marginal cost of $6 a unit.',
          steps: [
            { do: 'Add marginal cost of $6', see: 'A flat line at $6 across the board. Each unit costs the monopolist $6 to make, no matter how many.' },
            {
              do: 'Find the output',
              ask: 'Units 1 to 4 have marginal revenue 13, 11, 9, 7. The fifth has 5. How many units does the monopolist make?',
              replies: ['3 units', '4 units', '5 units'],
              right: 1,
              why: 'Make a unit while marginal revenue is at least marginal cost. The fourth brings $7 for $6 of cost. The fifth brings $5 for $6, so it stops at 4.',
            },
            { do: 'Read the price off demand', see: 'At 4 units, the demand line says $10 a unit. Not the marginal revenue: buyers pay the demand price.' },
            { do: 'Compute the profit', see: 'Revenue $40, cost 4 × $6 = $24. Profit is $16, with price $10 against a cost of $6.' },
            {
              do: 'Compare with competition',
              ask: 'A competitive market sells until price meets the $6 cost. What would price and quantity be?',
              replies: ['$6 and 8 units', '$10 and 4 units', '$8 and 6 units'],
              right: 0,
              why: 'Competition prices at marginal cost. On the demand line, 14 − Q = 6 gives Q = 8. The monopolist sells half as much and charges $4 more.',
            },
          ],
          record: 'In your own words: where does a monopolist’s output come from, and where does its price come from?',
          after: 'Output from marginal revenue meeting cost; price from the demand line above it. Two different curves.',
        },
      },
      {
        check: {
          ask: 'Same market, but the monopolist’s marginal cost rises to $8 a unit. What price does it charge?',
          replies: ['$9', '$10', '$11', '$13'],
          right: 2,
          why: 'Marginal revenue is 13, 11, 9, 7, so units 1 to 3 beat $8 and the fourth does not. At 3 units, demand says $11. The price comes off the demand line, not from MR.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when would you shut down in the short run, and when would you stay open at a loss?',
          example: 'If revenue covers variable costs, stay open at a loss because it is smaller than losing all the fixed cost. If not, shut down.',
        },
      },
      { say: 'Best output, profit, shutdown and market power: unit three puts these in a manager’s hands. Practice with a made-up shop of your own.' },
    ],
    recap: [
      'A price taker makes units while marginal cost is under the price; profit is revenue minus total cost.',
      'In the short run, stay open if revenue covers variable cost, even at a loss; otherwise shut down.',
      'A monopolist makes units while marginal revenue is at least marginal cost.',
      'Its price is read off the demand line at that output, so it charges more and sells less than competition.',
    ],
    words: [
      { term: 'variable cost', means: 'a cost that changes with how much you produce' },
      { term: 'shutdown rule', means: 'stay open in the short run only if revenue covers variable cost' },
      { term: 'marginal revenue', means: 'the change in total revenue from selling one more unit' },
      { term: 'break-even', means: 'the output where revenue just covers total cost, so profit is zero' },
      { term: 'price taker', means: 'a firm too small to change the market price' },
    ],
    homework: {
      deed: 'Build a cost table for a tiny business idea and find its best output',
      how: '1. Pick a small business idea (baking, tutoring, resale, printing) and write its fixed cost and the cost of one more unit.\n2. Make a table for 1 to 6 units with total cost and marginal cost, on paper or in a spreadsheet.\n3. Choose a realistic price and find the best output by the marginal rule.\n4. Compute profit, and say what price would make you shut down.\n5. Keep the table.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'econ101-9',
    title: 'The pricing analyst: a café’s price test',
    minutes: 14,
    goals: [
      'Run a fair price test and compute its elasticity in a spreadsheet',
      'Judge a price change by profit, not by revenue alone',
      'Write the result as a short email a business owner can act on',
    ],
    steps: [
      {
        say: 'Welcome to unit three. Now you do the work for someone else. Today you are a pricing analyst, and a café owner named Dana has a question for you.',
        board: {
          title: 'ECON 101 · Lesson 9: The Pricing Analyst',
          lines: [
            'The client’s question',
            'A fair test',
            'The spreadsheet',
            'Profit, not just revenue',
            'The email that closes the job',
          ],
        },
      },
      { say: 'Dana sells about 400 lattes a week at $4.00. She asks: "Should I raise the price to $4.50?" Easy to ask, so the method must be careful.' },
      {
        say: 'A price test is only as good as its design. Analysts follow a few rules so that the price, and nothing else, explains the change in sales.',
        board: {
          title: 'A fair price test',
          lines: [
            'Change ONE thing: the price',
            'Same weeks of the year; no festival or holiday',
            'At least two weeks at each price',
            'Count every day, not just a guess at the end',
            'Write down anything odd (rain, road work)',
          ],
        },
      },
      { say: 'Dana ran it properly. Two ordinary weeks at $4.00 sold 400 lattes a week. The next two ordinary weeks at $4.50 sold 360 a week.' },
      {
        say: 'Now the spreadsheet, Excel or Google Sheets. Put the inputs in labeled cells, then let formulas do the arithmetic where everyone can see it.',
        board: {
          title: 'The sheet (columns A to E)',
          lines: [
            'A2: 4.00   B2: 400      (price, weekly lattes)',
            'A3: 4.50   B3: 360',
            'C3: =(B3-B2)/AVERAGE(B2:B3)     % change in Q',
            'D3: =(A3-A2)/AVERAGE(A2:A3)     % change in P',
            'E3: =ABS(C3/D3)                 elasticity',
          ],
        },
      },
      { say: 'Never bury a number inside a formula. If Dana wants to try a different price, she should be able to change one labeled cell and watch the answer move.' },
      {
        solve: {
          title: 'Dana’s elasticity',
          prompt: 'At $4.00 Dana sells 400 lattes a week. At $4.50 she sells 360. Using the midpoint method, what is the price elasticity of demand, to two decimals?',
          answer: 0.89,
          tolerance: 0.01,
          hints: [
            'Quantity: change 40, average 380, so about 10.5%. Price: change 0.50, average 4.25, so about 11.8%.',
            'Divide 10.5 by 11.8.',
          ],
          solution: '% change in Q = 40 ÷ 380 = 10.53%. % change in P = 0.50 ÷ 4.25 = 11.76%. E = 10.53 ÷ 11.76 = 0.895, about 0.89. That is under 1, so demand is inelastic here.',
          after: 'About 0.89: inelastic. Revenue should rise, but a café lives on profit.',
        },
      },
      { say: 'Revenue went from $4.00 times 400, or $1,600, to $4.50 times 360, or $1,620. A small gain. Revenue ignores what each latte costs to make.' },
      {
        say: 'Each latte costs Dana $1.20 in milk, beans and a cup: the variable cost. Weekly profit is the margin per latte times the lattes sold.',
        board: {
          title: 'Profit, before and after',
          lines: [
            '$4.00 price:  ($4.00 − $1.20) × 400 = $1,120',
            '$4.50 price:  ($4.50 − $1.20) × 360 = $1,188',
            'Revenue gain: $20.  Profit gain: $68.',
            'Fewer cups also means less milk and less work.',
          ],
        },
      },
      {
        solve: {
          title: 'The weekly profit change',
          prompt: 'Each latte costs Dana $1.20 to make. At $4.00 she sells 400 a week. At $4.50 she sells 360. By how many dollars does her weekly profit change?',
          answer: 68,
          unit: 'dollars',
          hints: [
            'Profit = (price − 1.20) × lattes. Work out each price on its own.',
            'At $4.00: 2.80 × 400 = 1,120. At $4.50: 3.30 × 360 = 1,188.',
          ],
          solution: 'At $4.00: (4.00 − 1.20) × 400 = $1,120. At $4.50: (4.50 − 1.20) × 360 = $1,188. The change is 1,188 − 1,120 = +$68 a week.',
          after: 'Plus $68 a week. That is the number Dana will care about.',
        },
      },
      {
        check: {
          ask: 'Dana’s $4.50 weeks were also the town’s street-festival weeks, and sales held up. What is the problem with her test?',
          replies: ['None: higher prices always lower sales', 'The festival may have lifted demand, so price is not the only change', 'Two weeks is too long for a test', 'The price was changed by too little'],
          right: 1,
          why: 'A festival brings extra customers. If it shifted demand, you cannot tell how much of the result is the price. A fair test changes only the price.',
        },
      },
      { say: 'Good analysts also say what they do not know. Two weeks is short, and lattes are one product. The email should say so plainly.' },
      { pause: PAUSE },
      {
        say: 'Now the part of the job nobody puts in a textbook: staying legal and honest. Dana’s friend runs the café across the street and has an idea.',
      },
      {
        check: {
          ask: 'Her friend proposes: "Let’s both charge $4.50 and keep it that way." What should Dana do?',
          replies: ['Agree, since both are small', 'Agree, but keep it secret', 'Decline: rivals agreeing on prices is illegal price fixing', 'Agree only for a year'],
          right: 2,
          why: 'In the U.S., competitors agreeing on prices is price fixing, a serious antitrust offense, however small they are. Each shop must set its price on its own.',
        },
      },
      {
        say: 'Last piece: the email. Owners are busy. Put the answer first, then the evidence, then the limits, then what to do next. Four short parts.',
        board: {
          title: 'The analyst’s email',
          lines: [
            '1. Bottom line: "I recommend $4.50."',
            '2. The numbers: elasticity, profit change',
            '3. One honest limit: short test, one product',
            '4. Next step, and how to undo it',
          ],
        },
      },
      {
        code: {
          title: 'The email to Dana',
          kind: 'write',
          prompt: 'Write Dana a short email, four to eight sentences. Lead with your recommendation of $4.50, give the elasticity (about 0.89) and the weekly profit gain ($68), and name one limit of the test.',
          starter: 'Hi Dana, the price thing worked I think.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Gives a recommendation', uses: 'recommend' },
            { name: 'Names the new price, $4.50', uses: '4\\.50' },
            { name: 'Gives the profit gain', uses: '\\$?68' },
            { name: 'Names a limit of the test', uses: 'limit|only two weeks|short|however|caveat|but' },
            { name: 'Does not overpromise', lacks: 'guarantee|definitely|for sure|certain to', flags: 'i' },
          ],
          hints: [
            'Open with "I recommend …" so Dana sees the answer first.',
            'Give two numbers: the elasticity, about 0.89, and the $68 weekly profit gain. Then one honest limit, such as the short test.',
          ],
          solution: 'Hi Dana, I recommend raising the latte price to $4.50. In the two-week test, sales fell only from 400 to 360 a week, so demand is inelastic, about 0.89. Your weekly profit rose by $68, from $1,120 to $1,188, counting $1.20 of cost per latte. One limit: it was only two weeks, so I would check again in a month. If sales slip, you can go back to $4.00 in a day. Let me know what you decide.',
          review: 'Look for the recommendation first, the two numbers, one honest limit and a next step. It should be plain and short, with no promises.',
          after: 'That is an email an owner can act on. Answer first, evidence next, honesty last.',
        },
      },
      {
        explain: {
          ask: 'Explain to Dana why you judged her price change by profit and not only by revenue.',
          look: ['profit', 'cost', 'revenue', 'margin', 'fewer'],
          model: 'Revenue ignores what each latte costs to make. Profit is the margin on each latte times the number sold, so it shows whether the owner is really better off. Selling fewer cups also saves ingredients.',
        },
      },
      { say: 'You just did a real analyst’s task from start to finish. Next lesson you will work for someone deciding whether to start something new at all.' },
    ],
    recap: [
      'A fair price test changes only the price, covers at least two ordinary weeks at each price, and records oddities.',
      'In a spreadsheet, keep inputs in labeled cells and use formulas for the midpoint elasticity.',
      'Judge a change by profit: margin per unit times units sold. Revenue ignores costs.',
      'Report the bottom line first, name one honest limit, and never agree prices with a competitor.',
    ],
    words: [
      { term: 'price test', means: 'changing a price on purpose, carefully, to see how sales respond' },
      { term: 'margin', means: 'the price of one unit minus the cost of making it' },
      { term: 'confounder', means: 'another change that happened at the same time and muddies a test' },
      { term: 'price fixing', means: 'illegal agreement among competitors to set prices' },
      { term: 'antitrust', means: 'laws that protect competition, such as the ban on price fixing' },
    ],
    homework: {
      deed: 'Build a price-test sheet and write the email',
      how: '1. In Google Sheets or Excel, rebuild the café sheet: price and quantity in A2:B3, then the three midpoint formulas.\n2. Add a column for cost per unit and a column for weekly profit.\n3. Change the numbers to a small case from your own life (a club sale, an item you sold, a shop’s price you know), or invent one.\n4. Write the four-part email (bottom line, numbers, one limit, next step).\n5. Send it to a friend or save it, and keep the sheet.',
      link: 'https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'econ101-10',
    title: 'The business analyst: break-even and a go or no-go',
    minutes: 14,
    goals: [
      'Compute a break-even point, counting your own time as a cost',
      'Test a plan against best, likely and worst cases in a spreadsheet',
      'Write a go or no-go recommendation that states its assumptions',
    ],
    steps: [
      {
        say: 'Today a client wants to start something. Your job is to find out, before he spends a dollar, how much he must sell just to come out even.',
        board: {
          title: 'ECON 101 · Lesson 10: The Business Analyst',
          lines: [
            'The question: is this worth starting?',
            'Break-even: units to cover costs',
            'Your own time is a cost',
            'Best, likely and worst cases',
            'The go or no-go memo',
          ],
        },
      },
      { say: 'The first thing to ask any client is what he is trying to learn. Marcus wants one answer: is this stall worth my weekend?' },
      { say: 'Marcus screen-prints tote bags. He wants a weekend stall at a craft market. The stall costs $120 for the weekend. He will stand there eight hours.' },
      { say: 'Each bag costs him $6 in blank bag and ink, and he plans to sell at $14. The question he asks you: how many bags must he sell to break even?' },
      {
        say: 'Break-even is where revenue exactly covers cost. Costs that do not change with units are fixed. Costs per bag are variable.',
        board: {
          title: 'Break-even',
          lines: [
            'Margin per bag = $14 − $6 = $8',
            'Fixed costs = stall fee = $120',
            'Break-even units = fixed ÷ margin',
            '120 ÷ 8 = 15 bags',
          ],
        },
      },
      { say: 'Fifteen bags looks easy. But one cost is not on the receipt: Marcus’s own eight hours. If he could earn $15 an hour elsewhere, they are not free.' },
      {
        say: 'Add his time as an implicit cost. Eight hours at $15 is $120 more. Now the fixed cost is $240, and the break-even moves.',
        board: {
          title: 'Counting his time',
          lines: [
            'Fixed cost = $120 stall + 8 h × $15 = $240',
            'Break-even = 240 ÷ 8 = 30 bags',
            'At 15 bags he covers the stall but works for free.',
            'Name which break-even you are quoting.',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even with his time',
          prompt: 'Bags sell for $14 and cost $6 each to make. Marcus pays $120 for the stall and values his eight hours at $15 an hour. How many bags must he sell to break even, counting his time?',
          answer: 30,
          unit: 'bags',
          hints: [
            'Fixed costs: $120 stall plus 8 × $15 = $120 for his time.',
            'Margin per bag is $8. Divide the fixed total by $8.',
          ],
          solution: 'Fixed cost = $120 + 8 × $15 = $240. Margin per bag = $14 − $6 = $8. Break-even = 240 ÷ 8 = 30 bags.',
          after: 'Thirty bags. Quote that one to Marcus, and tell him about the 15 too.',
        },
      },
      {
        lab: {
          title: 'The three-case table',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a table of cases for Marcus’s stall, the way an analyst lays them in a spreadsheet.',
          steps: [
            { do: 'Read the worst case', see: 'He sells 20 bags. Revenue is $280, bag costs $120, fixed costs $240. Profit is −$80, a loss, counting his time.' },
            { do: 'Read the likely case', see: 'He sells 35 bags: revenue $490, bag costs $210, fixed $240. Profit is +$40, counting his time.' },
            {
              do: 'Compute the best case',
              ask: 'He sells 50 bags. What is his profit, counting his time?',
              replies: ['$160', '$280', '$400'],
              right: 0,
              why: 'Margin $8 × 50 = $400, less fixed costs of $240, leaves $160. The $280 forgets his time, and $400 forgets all fixed costs.',
            },
            { do: 'Compare the three', see: 'A loss of $80, a profit of $40 and a profit of $160. The worst case is a small loss and the best a decent day. That is useful to know.' },
          ],
          record: 'In your own words: why show three cases instead of one number?',
          after: 'One number sounds sure. Three cases tell the owner how wrong you might be.',
        },
      },
      {
        check: {
          ask: 'Marcus lowers the price to $12 to sell more. His bag still costs $6 and fixed cost is $240. What is the new break-even?',
          replies: ['30 bags', '34 bags', '40 bags', '20 bags'],
          right: 2,
          why: 'Margin is now $12 − $6 = $6. Break-even is 240 ÷ 6 = 40 bags. The $2 cut lifts the bar from 30 bags to 40, a third more, so only a big jump in sales makes it worth it.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the standards. Put every assumption in a labeled cell at the top: price, cost, hours, hourly value. Anyone should be able to check them.',
      },
      {
        say: 'One honesty rule: do not nudge the numbers until the plan looks good. If the likely case is a small loss, say so, whatever the client hopes.',
        board: {
          title: 'Rules for a plan sheet',
          lines: [
            'Assumptions in labeled cells at the top',
            'Show worst, likely and best, not one number',
            'Do not bend inputs to reach a wanted answer',
            'State what you could not know',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus’s likely case is a $40 profit on a weekend. Which sentence in your memo is the most honest?',
          replies: ['The stall will make money', 'He should skip it, since the best case is small', 'Likely about $40 for the weekend, with a possible $80 loss', 'Profit is guaranteed after 30 bags'],
          right: 2,
          why: 'It gives the likely number and admits the downside. The others overpromise or ignore the numbers. A real chance of loss belongs in the memo.',
        },
      },
      {
        say: 'A practical note: selling at a market may need a vendor permit, and sales tax may apply. Rules differ by city and state, so tell him to check.',
      },
      {
        say: 'Last, the memo. A go or no-go memo is three sentences: the call, the number behind it, and the main risk. Attach the sheet for anyone who wants it.',
        board: {
          title: 'A go or no-go memo',
          lines: [
            'Call: "Go, as a trial" or "No-go"',
            'Number: break-even and likely profit',
            'Risk: what would make this fail',
            'Attach the sheet; list your assumptions',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: why count your own time as a cost when judging a plan?',
          example: 'My hours could earn money elsewhere, so a plan that breaks even before my time is really paying me nothing.',
        },
      },
      { say: 'You can now say go or no-go with numbers behind it. Next lesson you leave the shop and advise a city council, where the stakes are everyone’s.' },
    ],
    recap: [
      'Break-even units equal fixed costs divided by margin, where margin is price minus variable cost.',
      'Count your own time as a cost, and say which break-even you are quoting.',
      'Show worst, likely and best cases, with assumptions in labeled cells.',
      'A go or no-go memo states the call, the number behind it and the main risk.',
    ],
    words: [
      { term: 'break-even point', means: 'the number of units where revenue just covers total cost' },
      { term: 'fixed cost', means: 'a cost that does not change with how many units you make' },
      { term: 'variable cost', means: 'a cost that rises with each unit you make' },
      { term: 'contribution margin', means: 'the price of a unit minus its variable cost' },
      { term: 'scenario', means: 'one set of assumptions, such as a best or worst case' },
      { term: 'assumption', means: 'something you take as true to do the math, which you should state' },
    ],
    homework: {
      deed: 'Build a break-even sheet for a small idea of your own',
      how: '1. Pick a small business or event idea you could actually run (tutoring, baking, a resale table, a club fundraiser).\n2. In a spreadsheet, put price, cost per unit, fixed costs and the hours you would work in labeled cells.\n3. Add your time at an honest hourly value and compute break-even both ways.\n4. Make a worst, likely and best case table.\n5. Write the three-sentence memo and show it to one friend. Ask what they would change. Check your city or state’s rules if you ever mean to sell.',
      link: 'https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'econ101-11',
    title: 'The policy analyst: a tax brief for a council',
    minutes: 14,
    goals: [
      'Estimate who bears a per-unit tax and how much it raises',
      'Separate facts from value judgments in a policy brief',
      'Write a bottom-line paragraph a council member can read in a minute',
    ],
    steps: [
      {
        say: 'Today you work for a city council, not a shop. A member wants a one-page brief on a proposed tax. Your job: tell the truth, clearly and fairly.',
        board: {
          title: 'ECON 101 · Lesson 11: The Policy Analyst',
          lines: [
            'The request: a one-page brief',
            'The numbers: price, quantity, revenue',
            'Who bears it',
            'Facts and value judgments',
            'The bottom line',
          ],
        },
      },
      { say: 'In this job you may be asked for the answer someone hopes for. Your duty is to the facts and to being understood.' },
      { say: 'Policy work is slow and public. Your brief may be read by people who disagree with each other, so it has to hold up for both.' },
      { say: 'The proposal: a tax of 60 cents on each disposable takeout cup the shops sell, to pay for litter cleanup. The member wants to know what it would do.' },
      {
        say: 'Your tools: a spreadsheet, the city’s budget documents, and public data from the Census Bureau and the BLS. Here is the market you estimated.',
        board: {
          title: 'The cup market (made-up numbers)',
          lines: [
            'Demand: Qd = 1,200 − 200P   (cups a week)',
            'Supply:  Qs = 400P',
            'No tax: 1,200 − 200P = 400P, so P = $2, Q = 800',
            'Tax of $0.60 on sellers:  Qs = 400(P − 0.60)',
          ],
        },
      },
      {
        say: 'Set the new quantities equal. 1,200 − 200P equals 400P minus 240. That gives 1,440 equals 600P, so the price buyers pay becomes $2.40.',
        board: {
          title: 'After the tax',
          lines: [
            '1,200 − 200P = 400P − 240',
            '1,440 = 600P, so P = $2.40',
            'Q = 1,200 − 200(2.40) = 720 cups',
            'Buyers: +$0.40.  Sellers net $1.80: −$0.20',
          ],
        },
      },
      {
        solve: {
          title: 'The council’s revenue',
          prompt: 'The market sells 720 cups a week after a $0.60 tax. How many dollars a week does the tax raise?',
          answer: 432,
          unit: 'dollars',
          hints: [
            'Tax revenue is the tax per cup times cups still sold.',
            '0.60 × 720.',
          ],
          solution: 'Tax revenue = $0.60 × 720 cups = $432 a week. Buyers pay $0.40 of each $0.60, and sellers $0.20.',
          after: 'Four hundred thirty-two dollars a week. Fewer cups sell than before, so the tax raises less than $0.60 times 800, which would be $480.',
        },
      },
      { say: 'Buyers carry two-thirds of the tax here, since demand is less responsive than supply in your estimate. A different estimate changes the split. Say so.' },
      {
        check: {
          ask: 'Which side bears more of a per-unit tax?',
          replies: ['The side that legally sends the money', 'The side with fewer ways to walk away', 'Always the buyers', 'Always the sellers'],
          right: 1,
          why: 'Incidence follows elasticity. The less flexible side, with fewer substitutes or other uses, bears more. The law’s wording does not decide it.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now a skill that sets good analysts apart. A positive statement says what is or will be. A normative statement says what ought to be. Keep them apart.',
        board: {
          title: 'Facts and value judgments',
          lines: [
            'Positive: "The tax raises about $432 a week."',
            'Normative: "The tax is a good idea."',
            'The analyst gives the positive part with care.',
            'The council weighs the normative part.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is positive, not normative?',
          replies: ['The city should tax cups', 'Cleaner streets are worth the price', 'The tax is unfair to small shops', 'Cup sales would fall about 10 percent'],
          right: 3,
          why: 'It states something checkable. "Should," "worth" and "unfair" are value judgments that people can weigh differently, even with the same numbers.',
        },
      },
      {
        say: 'A fair brief shows who loses. Taxes on everyday buys often take a bigger share of a low-income budget. State that, with a number if you can.',
      },
      {
        say: 'An honest brief shows its work. List the assumptions, say how the answer changes if they are wrong, and say if you gain from either outcome.',
      },
      {
        say: 'Here is the shape of the one-page brief. The first paragraph is the bottom line. The rest is for anyone who wants to check it.',
        board: {
          title: 'A one-page brief',
          lines: [
            'Bottom line: the numbers and who bears them',
            'Trade-offs: who gains, who loses',
            'Assumptions and what could change them',
            'Options: a smaller tax, an exemption, a trial',
          ],
        },
      },
      {
        code: {
          title: 'The bottom line paragraph',
          kind: 'write',
          prompt: 'Write the bottom-line paragraph for the council, three to seven sentences. Give the revenue ($432 a week), who bears the tax, one effect on low-income households and one limit of your estimate.',
          starter: 'The cup tax is a good idea.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'States the revenue, $432', uses: '432' },
            { name: 'Says who bears the tax', uses: 'buyers' },
            { name: 'Mentions low-income households', uses: 'low-income|lower-income|households' },
            { name: 'Admits an assumption or limit', uses: 'assum|estimate|could differ|limit' },
            { name: 'Leaves the verdict to the council', lacks: 'obviously|clearly good|must pass|should pass', flags: 'i' },
          ],
          hints: [
            'Start with the number: the tax raises about $432 a week, and sales fall from 800 to 720 cups.',
            'Say that buyers pay about two-thirds, then add one sentence on low-income households and one on what your estimate assumes.',
          ],
          solution: 'A 60-cent tax on takeout cups would raise about $432 a week. Buyers would pay about 40 cents of each 60, and sellers about 20, because buyers have fewer ways out. Weekly sales would fall from 800 to 720 cups. Low-income households often spend a larger share of their income on everyday purchases like this, so the council may want to offset it. These figures assume the demand and supply we estimated, and the real response could differ. Whether the trade-off is worth it is for the council to decide.',
          review: 'Look for the number first, who bears the tax, the effect on low-income households, an honest limit, and no verdict pushed on the council.',
          after: 'That paragraph informs a decision without making it. That is the job.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between a positive and a normative statement, with one example of each from the news.',
          example: 'Positive: gas prices rose 8 percent last year. Normative: the city should lower the gas tax.',
        },
      },
      { say: 'You can now brief a decision-maker honestly. Next you will do what many analysts do all week: read a price chart and explain it to a manager.' },
    ],
    recap: [
      'A per-unit tax shrinks the market; revenue is the tax times the units still sold.',
      'The side with fewer ways out bears more of the tax, whoever sends the money.',
      'Keep positive statements (what is) apart from normative ones (what should be).',
      'A good brief leads with the bottom line, shows trade-offs and who loses, and lists its assumptions.',
    ],
    words: [
      { term: 'tax incidence', means: 'who actually bears a tax, whoever sends the money' },
      { term: 'positive statement', means: 'a claim about what is or will be, which can be checked' },
      { term: 'normative statement', means: 'a claim about what ought to be, a value judgment' },
      { term: 'regressive', means: 'taking a larger share of income from lower-income people' },
      { term: 'brief', means: 'a short document that gives a decision-maker the facts and options' },
    ],
    homework: {
      deed: 'Write a half-page brief on one real tax or fee',
      how: '1. Choose a real tax or fee near you: a sales tax, a bag fee, parking, tuition fees, a gas tax.\n2. Find one number about it from an official page (the tax rate, what it raised, a budget line).\n3. Say who sends the money and who you think bears it, and why (who has fewer ways out).\n4. Write a half-page brief with a bottom line, one trade-off and one assumption. Keep positive and normative statements apart.\n5. Save it or share it with someone.',
      link: 'https://www.taxpolicycenter.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'econ101-12',
    title: 'The market watcher: reading price data for a manager',
    minutes: 13,
    goals: [
      'Pull a price series, compute percent changes and adjust for inflation',
      'Diagnose a price move as a demand shift or a supply shift',
      'Report a finding to a manager with one chart and a stated source',
    ],
    steps: [
      {
        say: 'Managers ask the same question all the time: why did this price move? Today you answer it with real public data and a short email.',
        board: {
          title: 'ECON 101 · Lesson 12: The Market Watcher',
          lines: [
            'The question: why did the price move?',
            'Getting the data: FRED, a free data site',
            'Percent change and real prices',
            'Demand shift or supply shift?',
            'The email with one chart',
          ],
        },
      },
      { say: 'A good market watcher is a translator: from rows of numbers into a sentence a busy person can use.' },
      { say: 'A hardware store manager, Luis, asks: "Why did what we pay for lumber jump this year?" He wants an answer before Friday’s ordering meeting.' },
      { say: 'Start with data. FRED, from the St. Louis Fed, is a free site of price series, including the consumer price index. Each one downloads as a CSV file.' },
      {
        say: 'Open the file in Excel or Sheets. Put the date in one column and the price in the next. Percent change is the new value divided by the old, minus one.',
        board: {
          title: 'Percent change in a sheet',
          lines: [
            'A2: Jan, B2: 4.00     A3: Jan next year, B3: 4.60',
            'C3: =B3/B2-1   → 0.15   (format as %)  = 15%',
            'Always write both dates next to the number.',
            'Cite the source and the day you downloaded it.',
          ],
        },
      },
      {
        solve: {
          title: 'A percent change',
          prompt: 'A price index for a good went from 4.00 to 4.60 over a year. By what percent did it change?',
          answer: 15,
          unit: 'percent',
          hints: [
            'New divided by old, minus one: 4.60 ÷ 4.00 − 1.',
            '4.60 ÷ 4.00 = 1.15.',
          ],
          solution: '4.60 ÷ 4.00 = 1.15, and 1.15 − 1 = 0.15, which is 15%.',
          after: 'Fifteen percent. A year-over-year number like that is the one managers ask for.',
        },
      },
      { say: 'One more trap. If prices in general rose too, part of that 15 percent is inflation. The honest measure is the real price.' },
      {
        say: 'Say the consumer price index rose 5 percent that year. Real change is one plus the price change, over one plus inflation, minus one.',
        board: {
          title: 'Real price change',
          lines: [
            'Nominal change: +15%     Inflation: +5%',
            'Real change = 1.15 ÷ 1.05 − 1',
            '= 1.0952 − 1 = about 9.5%',
            'Not 10%: dividing is the exact way.',
          ],
        },
      },
      {
        solve: {
          title: 'The real price',
          prompt: 'A good’s price rose 15 percent in a year while consumer prices overall rose 5 percent. What was the real price change, to one decimal, in percent?',
          answer: 9.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide 1.15 by 1.05.',
            'That is about 1.0952. Subtract 1 and write it as a percent.',
          ],
          solution: '1.15 ÷ 1.05 = 1.0952. Subtracting 1 gives 0.0952, so the real price rose about 9.5 percent.',
          after: 'About 9.5 percent. The good got dearer even compared with everything else.',
        },
      },
      {
        say: 'A price rose. Did buyers want more, or sellers offer less? Quantity is the clue, so get a second series: sales or shipments. The rule fits one shift.',
        board: {
          title: 'Read price AND quantity',
          lines: [
            'Price up, quantity up: demand shifted right',
            'Price up, quantity down: supply shifted left',
            'Price down, quantity up: supply shifted right',
            'Price down, quantity down: demand shifted left',
          ],
        },
      },
      {
        lab: {
          title: 'The lumber diagnosis',
          at: 1,
          intro: 'Come to the board. Lena has charted the lumber price and the amount shipped to stores, both as indexes starting at 100. Let us read them.',
          steps: [
            { do: 'Read the price index', see: 'The price index climbs from 100 to 130 over the year. A rise of 30 percent in what Luis pays.' },
            { do: 'Read the quantity index', see: 'Shipments to stores slide from 100 to 85. Less lumber is moving even as the price rises.' },
            {
              do: 'Make the diagnosis',
              ask: 'Price up and quantity down. Which curve most likely shifted?',
              replies: ['Demand shifted right', 'Supply shifted left', 'Both demand and supply shifted right'],
              right: 1,
              why: 'If buyers had simply wanted more, quantity would have risen with price. Quantity fell, so less lumber was offered: a supply decrease, such as mill slowdowns or higher costs.',
            },
            { do: 'Look for a reason', see: 'Lena adds a news clipping: a mill’s slow season and a rise in trucking costs. That fits a supply story, but it does not prove it.' },
            {
              do: 'Check the claim you can make',
              ask: 'Which sentence should the email use?',
              replies: ['Supply fell, which proves mills are to blame', 'The pattern fits a supply drop; I cannot prove the cause', 'Demand collapsed'],
              right: 1,
              why: 'Data can show a pattern. It rarely proves a cause. Saying "fits" and naming what you could not check keeps the email honest.',
            },
          ],
          record: 'In your own words: how does a second series, the quantity, change what a price chart can tell you?',
          after: 'Price alone is half a picture. Add quantity and you can tell a demand story from a supply story.',
        },
      },
      {
        check: {
          ask: 'A chart starts on the lowest price of the year, so the line climbs steeply. What is wrong with that?',
          replies: ['Nothing: all charts start somewhere', 'It cherry-picks the start date and can exaggerate the rise', 'It understates the rise', 'It is illegal'],
          right: 1,
          why: 'Starting at an unusual low makes any change look big. Show a fair window, or several, and say the dates plainly so the manager is not misled.',
        },
      },
      { say: 'Always check the units first. Is the series dollars, an index, or a percent? Mixing them is the most common error in a first report.' },
      { pause: PAUSE },
      {
        say: 'The email. Luis reads on his phone between customers. Lead with the answer, add one chart, two or three bullets, and the source and date.',
        board: {
          title: 'The manager’s email',
          lines: [
            'Line 1: the answer, with the percent change',
            'One chart, dates labeled on the axis',
            '2 or 3 bullets: the diagnosis and what is unknown',
            'Source and date downloaded, at the bottom',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best opening line for Luis’s email?',
          replies: ['Attached is some data', 'Lumber rose about 30 percent this year, and the pattern points to supply', 'Economists disagree on prices', 'Prices are complicated'],
          right: 1,
          why: 'It answers the question, gives the number and names the likely cause. A manager can act on it. The others hand the work back to him.',
        },
      },
      {
        explain: {
          ask: 'Explain why you need both a price series and a quantity series to say if demand or supply moved.',
          look: ['price', 'quantity', 'demand', 'supply', 'direction'],
          model: 'Price alone fits both stories. If price and quantity move the same way, demand most likely shifted. If they move in opposite directions, supply most likely shifted. So the quantity is needed to tell them apart.',
        },
      },
      { say: 'Before you send any chart, read it as a stranger would. Are the axes labeled, the dates clear, and the source named?' },
      { say: 'You have now played four roles: pricing, business, policy and market analyst. In unit four you pick one project and carry it all the way through.' },
    ],
    recap: [
      'Download a series, compute percent change as new ÷ old − 1, and write both dates beside it.',
      'Real change equals (1 + nominal) ÷ (1 + inflation) − 1, so inflation is taken out.',
      'Price and quantity together show the shift: same direction means demand, opposite means supply.',
      'Report the answer first, one chart, a fair date window, your source and what you could not prove.',
    ],
    words: [
      { term: 'time series', means: 'numbers recorded at regular times, such as a monthly price' },
      { term: 'year-over-year', means: 'a change measured against the same month one year earlier' },
      { term: 'real price', means: 'a price adjusted for inflation' },
      { term: 'nominal', means: 'in plain dollars, not adjusted for inflation' },
      { term: 'index', means: 'a series scaled so a base date equals 100' },
      { term: 'cherry-picking', means: 'choosing only the data that makes a point look strong' },
    ],
    homework: {
      deed: 'Download a price series and write a three-line manager email',
      how: '1. Go to FRED and search for a price you care about (gasoline, eggs, a rent index). Download the CSV.\n2. In a spreadsheet, compute the percent change over the last 12 months. Look up the consumer price index series (CPIAUCSL) and compute the real change.\n3. Make a simple line chart with labeled dates.\n4. Write a three-line email: the answer, the likely reason (a guess, labeled as one), and the source and date.\n5. Send it to a friend or save it with the file.',
      link: 'https://fred.stlouisfed.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'econ101-13',
    title: 'Project: plan your local price brief',
    minutes: 13,
    goals: [
      'Choose a product and write a question your data can answer',
      'Plan a fair price survey of sellers and a short survey of buyers',
      'Budget your time and name the risks before you begin',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one project through, and keep it: a one-page brief on the price of something in your own town.',
        board: {
          title: 'ECON 101 · Lesson 13: Plan the Brief',
          lines: [
            'The project in one sentence',
            'Choosing a product that works',
            'Two kinds of data: sellers and buyers',
            'Time budget and risks',
          ],
        },
      },
      { say: 'The project: pick one everyday product, collect eight seller prices, ask ten people two price questions, and estimate how buyers react.' },
      {
        say: 'Then you draw the market, give a seller a pricing recommendation, and write it on one page. Real data, your own work, something you can show.',
        board: {
          title: 'The four steps',
          lines: [
            '13  Plan: product, question, data plan',
            '14  Do: collect, organize, estimate, draw',
            '15  Check: find weak spots, improve',
            '16  Finish: one page, résumé line, what is next',
          ],
        },
      },
      {
        say: 'Choosing the product is half the project. It should pass four tests, or the data will be a headache.',
        board: {
          title: 'A good product to study',
          lines: [
            'You or your friends buy it often',
            'At least eight sellers or listings near you',
            'Prices are public (a menu, a shelf, a website)',
            'Sellers offer nearly the same thing',
          ],
        },
      },
      { say: 'Try a medium coffee, a haircut, a pizza slice, a used textbook, a car wash or a movie ticket. Avoid anything where each item differs, like a used car.' },
      {
        check: {
          ask: 'Which product is the best choice for this project?',
          replies: ['A used car', 'A medium plain coffee', 'A custom wedding dress', 'A house'],
          right: 1,
          why: 'Coffee is bought often, sold in many places, priced in public and much the same everywhere. A used car, a dress or a house are each one of a kind.',
        },
      },
      { say: 'Next, the question. A good one is narrow and can be answered by numbers you can really get. "How do prices work?" is too big. This one fits.' },
      {
        say: 'Try: "What do eight sellers near me charge for a medium plain coffee, and how would my neighbors react to a price rise of a dollar?"',
      },
      {
        say: 'Now the data. For seller prices, compare like with like. Same size, same kind, and write down the date and where you found each price.',
        board: {
          title: 'Seller prices: the rules',
          lines: [
            'Same item, same size (all medium, all plain)',
            'Eight different sellers',
            'Record the place, the price and the date',
            'Public prices only: shelves, menus, websites',
          ],
        },
      },
      {
        check: {
          ask: 'You record one café’s price for a small cup and another’s for a large. What is wrong with comparing them?',
          replies: ['Nothing, a cup is a cup', 'They are not the same item, so the gap mixes size with price', 'Large cups are never sold', 'Prices cannot be compared'],
          right: 1,
          why: 'You want the price gap between sellers to reflect price alone. Comparing different sizes mixes two things. Match the size, or record the size next to each price.',
        },
      },
      {
        say: 'For buyers, a short survey of ten people. Two questions: "Would you buy at $4?" and "At $5?" Pick two prices near what sellers charge.',
        board: {
          title: 'The buyer survey',
          lines: [
            'Ask 10 people you know, one at a time',
            'Same wording for everyone, no hints',
            '"Would you buy a medium coffee at $4? At $5?"',
            'No names, nothing personal. Tell them why you ask.',
          ],
        },
      },
      { say: 'Two honest cautions. People you know are not the whole town, and saying "yes" costs nothing. We will deal with both in lesson fifteen.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'Plan the summary',
          prompt: 'A planner has eight seller prices: 3.50, 3.75, 4.00, 4.00, 4.25, 4.50, 4.75 and 6.50. What is their mean (average), to two decimals?',
          answer: 4.41,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Add all eight prices, then divide by eight.',
            'The sum is 35.25.',
          ],
          solution: '3.50 + 3.75 + 4.00 + 4.00 + 4.25 + 4.50 + 4.75 + 6.50 = 35.25. Divided by 8, the mean is 4.40625, about $4.41. The 6.50 pulls it up, which is why you will also look at the median.',
          after: 'About $4.41. Hold on to that 6.50; it will matter next lesson.',
        },
      },
      {
        say: 'Last, a time budget and a risk list. A plan that fits in four short sittings gets finished. A plan that needs a free weekend does not.',
        board: {
          title: 'Time and risks',
          lines: [
            'Seller prices: about 45 minutes',
            'Buyer survey: about 30 minutes',
            'Sheet and diagram: about 40 minutes',
            'Risk: biased sample, odd prices, thin data',
          ],
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan in three to seven sentences: the product, the town, the question, and what you will collect (how many sellers and how many people).',
          starter: 'I will look at prices.',
          tests: [
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Mentions price', uses: 'price' },
            { name: 'Names a survey or asking people', uses: 'survey|ask' },
            { name: 'Gives at least one number', uses: '\\d|eight|ten' },
          ],
          hints: [
            'Name the product, the place, and one clear question.',
            'Say how many seller prices you will collect and how many people you will ask. Use numbers.',
          ],
          solution: 'I will study the price of a medium plain coffee in my town. My question is what eight different cafés charge for it, and how ten people I know would react if the price rose by a dollar. I will record each seller’s price and the date from menus and websites. I will also ask each person whether they would buy at $4 and at $5. I will keep it to about two hours over four sittings.',
          review: 'Look for a narrow question, a named product, numbers for both kinds of data and a plan small enough to finish.',
          after: 'That is a plan someone else could follow. Keep it; you will build on it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one reason your survey of ten people might mislead you, and how you will tell your reader.',
          example: 'My friends are all students, so they are more price-sensitive than the whole town. I will say so in the brief.',
        },
      },
      { say: 'Do your homework in good order. Choose the product, write the plan, and make the empty sheet. Next lesson you fill it.' },
    ],
    recap: [
      'Choose a product that is bought often, sold in many places, priced in public and much the same everywhere.',
      'Seller prices must compare like with like: same item and size, with place and date.',
      'A buyer survey asks everyone the same neutral question, collects no names and says why it is asked.',
      'Budget your time so the project fits four short sittings, and name the risks up front.',
    ],
    words: [
      { term: 'sample', means: 'the few people or sellers you actually look at, standing for a bigger group' },
      { term: 'mean', means: 'the average: add the values and divide by how many there are' },
      { term: 'median', means: 'the middle value when numbers are sorted' },
      { term: 'outlier', means: 'a value far from the rest' },
      { term: 'bias', means: 'a built-in tilt that makes a sample unrepresentative' },
    ],
    homework: {
      deed: 'Choose your product, write your plan and set up the empty sheet',
      how: '1. Choose one everyday product that passes the four tests.\n2. Write your plan in 3 to 7 sentences: product, town, question, how many sellers and people.\n3. In a spreadsheet, make two tabs: Sellers (place, price, size, date) and Survey (person number, yes at $4, yes at $5).\n4. Pick your two survey prices after glancing at a few real prices.\n5. Keep the plan and the sheet; they are your project so far.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'econ101-14',
    title: 'Project: collect, organize and estimate',
    minutes: 14,
    goals: [
      'Record seller prices and survey answers cleanly',
      'Summarize prices with the median, mean and range',
      'Estimate an elasticity from your survey and sketch the market',
    ],
    steps: [
      {
        say: 'This is the doing lesson. Your plan from last time becomes real numbers, in a sheet you can hand to anyone and they will understand.',
        board: {
          title: 'ECON 101 · Lesson 14: Collect and Estimate',
          lines: [
            'Collecting without bothering anyone',
            'A clean sheet',
            'Median, mean and range',
            'Elasticity from the survey',
            'Sketching the market',
          ],
        },
      },
      { say: 'First, collecting. For stores, read the posted prices and write them down. You do not need to talk to staff, and you should not take photos of people.' },
      { say: 'A reminder from lesson thirteen: ten people is a small sample. Collect it carefully, and later we will be honest about what it can say.' },
      { say: 'For websites, note the page and the date. Prices change, so a number without a date is half a fact. Keep the date in its own column.' },
      {
        say: 'For the survey, ask each person alone, in the same words. Do not hint. Write only yes or no for each price. Never write names, and thank them.',
        board: {
          title: 'Survey etiquette',
          lines: [
            'Ask one person at a time, in the same words',
            'Voluntary: it is fine to say no',
            'Record only yes or no, never a name',
            'No pressure, no leading words',
          ],
        },
      },
      {
        say: 'Now organize. One row for each observation, one column for each fact. Never type a note into a number cell. Put the notes in their own column.',
        board: {
          title: 'The Sellers tab',
          lines: [
            'A: Place    B: Price    C: Size    D: Date    E: Note',
            'Beans & Co   4.00   medium   3/2   (on the menu board)',
            'Corner Café  4.50   medium   3/2',
            'Prices are numbers only: 4.00, not "$4 ish".',
          ],
        },
      },
      { say: 'Do not round early. Keep full numbers in the sheet and round only for the page, or small errors pile up before the end.' },
      { say: 'Now summarize. Spreadsheets do it in one cell: MEDIAN for the middle price, AVERAGE for the mean, and MIN and MAX for the two ends of the range.' },
      {
        solve: {
          title: 'The median price',
          prompt: 'Eight seller prices: 3.50, 3.75, 4.00, 4.00, 4.25, 4.50, 4.75 and 6.50. What is the median price, to the cent?',
          answer: 4.13,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Sorted, the middle falls between the fourth and fifth prices.',
            'Average 4.00 and 4.25.',
          ],
          solution: 'With eight values, the median is the average of the 4th and 5th: (4.00 + 4.25) ÷ 2 = 4.125, about $4.13. The mean was about $4.41. The $6.50 outlier drags the mean up but barely moves the median.',
          after: 'About $4.13. Report the median when one price is far from the rest, and say why.',
        },
      },
      {
        check: {
          ask: 'One café charges $9 for the same coffee, while the rest charge $4 to $5. Which summary should you rely on?',
          replies: ['Delete the $9 without saying so', 'The mean alone', 'The median, and mention the $9 as an outlier', 'The highest price'],
          right: 2,
          why: 'The median resists one odd price. Deleting data quietly is not honest. Keep the $9 in the sheet, report the median, and note the outlier.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the survey. Say seven of ten would buy at $4, and only four of ten at $5. Treat the counts as the quantity demanded at each price.',
        board: {
          title: 'From survey to elasticity',
          lines: [
            '$4: 7 would buy.   $5: 4 would buy.',
            'Q: change 3, average 5.5 → 54.5%',
            'P: change 1, average 4.5 → 22.2%',
            'E = 54.5 ÷ 22.2 = about 2.45',
          ],
        },
      },
      {
        solve: {
          title: 'Your survey’s elasticity',
          prompt: 'In a ten-person survey, 7 would buy at $4 and 4 would buy at $5. Using the midpoint method, what is the elasticity of demand, to two decimals?',
          answer: 2.45,
          tolerance: 0.02,
          hints: [
            'Quantity: change 3, average 5.5. Price: change 1, average 4.5.',
            '3 ÷ 5.5 = 0.545 and 1 ÷ 4.5 = 0.222.',
          ],
          solution: '% change in Q = 3 ÷ 5.5 = 54.5%. % change in P = 1 ÷ 4.5 = 22.2%. E = 54.5 ÷ 22.2 = 2.45. Elastic: in this small survey, a one-dollar rise loses more than it gains.',
          after: 'About 2.45: elastic. Do not trust it yet; lesson fifteen will test it.',
        },
      },
      {
        lab: {
          title: 'From data to a diagram',
          at: 1,
          intro: 'Come to the supply and demand board. Lena will plot the survey counts as a demand line and the seller prices beside it.',
          steps: [
            { do: 'Plot the two demand points', see: 'Lena marks 7 buyers at $4 and 4 buyers at $5, and joins them. The line slopes down, as the law of demand says.' },
            {
              do: 'Read the line',
              ask: 'About how many of the ten would buy if the price were $6?',
              replies: ['1', '4', '7'],
              right: 0,
              why: 'The line falls 3 buyers per dollar. From 4 at $5 it reaches 1 at $6. A line fitted through two points is a guide, not a promise.',
            },
            { do: 'Add the seller prices', see: 'Lena dots the eight prices along the price axis. Most clump between $3.75 and $4.75, with one lonely point at $6.50.' },
            { do: 'Mark the market price', see: 'She draws a horizontal band at the median, $4.13. The demand line crosses it near 6 or 7 buyers. That is where this town’s coffee lives.' },
          ],
          record: 'In your own words: what does the clump of seller prices tell you about how much room a single café has to charge more?',
          after: 'A diagram makes the argument visible in a second. Put one in your brief.',
        },
      },
      {
        check: {
          ask: 'Which of these belongs in your sheet’s "Note" column, not in a number cell?',
          replies: ['4.25', '"on special, 4.25"', '12', '3.75'],
          right: 1,
          why: 'Cells used for math should hold only numbers. Words like "on special" go in a note column, or the formulas break and nobody can sort the prices.',
        },
      },
      { say: 'Now finish the sheet. A summary block at the top: the median, the mean, the range, both survey counts and the elasticity. Every figure by a formula.' },
      { say: 'Label your diagram too. Axes named, units shown, the date and your name in a corner. A chart with no labels is a puzzle, not a report.' },
      { say: 'Save the file with a clear name and date. If something later looks wrong, you can trace it. That habit is what makes analysts trusted.' },
      {
        note: {
          prompt: 'In your own words: why the median can describe prices better than the mean, and when you would report both.',
          example: 'One odd price drags the mean up but barely moves the median. I would give both and mention the odd one.',
        },
      },
    ],
    recap: [
      'Collect public prices for the same item and size, with place and date, and ask each person the same neutral question.',
      'Keep numbers alone in number cells and notes in a notes column, so formulas work.',
      'Report the median when an outlier pulls the mean; show the range and keep the odd price in the sheet.',
      'Treat survey counts as quantity at each price, compute the midpoint elasticity and draw the market.',
    ],
    words: [
      { term: 'range', means: 'the span from the lowest to the highest value' },
      { term: 'data cleaning', means: 'fixing and organizing raw data so it can be analyzed' },
      { term: 'observation', means: 'one recorded case, such as one seller’s price' },
      { term: 'summary statistic', means: 'a single number, like the median, that describes many values' },
      { term: 'demand points', means: 'quantities demanded at known prices, here from the survey' },
    ],
    homework: {
      deed: 'Collect the data and compute your median, mean and elasticity',
      how: '1. Record eight seller prices (same item and size) with place and date in your Sellers tab.\n2. Ask ten people your two survey questions, one at a time, and record yes or no. No names.\n3. Add formulas for MEDIAN, AVERAGE, MIN and MAX.\n4. Count the yes answers at each price and compute the midpoint elasticity.\n5. Sketch the market on paper: the demand points, the price band and a note. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'econ101-15',
    title: 'Project: test and improve your brief',
    minutes: 13,
    goals: [
      'Test how much one answer moves your elasticity estimate',
      'Find and name bias, outliers and weak data honestly',
      'Improve the project with one fix and state what it cannot show',
    ],
    steps: [
      {
        say: 'You have numbers. Now you act like your own skeptic, which is what makes an analyst worth trusting. Today you try to break your own estimate.',
        board: {
          title: 'ECON 101 · Lesson 15: Test and Improve',
          lines: [
            'How shaky is a ten-person survey?',
            'The usual sources of bias',
            'Do the sums again, differently',
            'One fix and a plain limit',
          ],
        },
      },
      { say: 'Start with a test anyone can do. Change one survey answer and see how far the elasticity moves. If it jumps, the sample is thin. Say so.' },
      {
        say: 'Last time: 7 yes at $4 and 4 yes at $5 gave an elasticity of 2.45. What if one more person had said yes at $5? Five, not four.',
        board: {
          title: 'One answer changes',
          lines: [
            '$4: 7 yes.   $5: 5 yes (was 4)',
            'Q: change 2, average 6 → 33.3%',
            'P: change 1, average 4.5 → 22.2%',
            'E = 33.3 ÷ 22.2 = 1.5   (was 2.45)',
          ],
        },
      },
      {
        solve: {
          title: 'The other way',
          prompt: 'Now suppose only 3 said yes at $5, not 4, and 7 said yes at $4. What is the midpoint elasticity, to one decimal?',
          answer: 3.6,
          tolerance: 0.05,
          hints: [
            'Quantity: change 4, average 5. Price: change 1, average 4.5.',
            'Quantity is 80 percent. Price is 22.2 percent.',
          ],
          solution: '% change in Q = 4 ÷ 5 = 80%. % change in P = 1 ÷ 4.5 = 22.2%. E = 80 ÷ 22.2 = 3.6. One person’s answer moves the estimate from 1.5 to 3.6.',
          after: 'So one person swings it between 1.5 and 3.6. Honest brief: "elastic, somewhere from about 1.5 to 3.6."',
        },
      },
      { say: 'This is not a failure. Every real study has weak spots. What matters is that you found them before your reader did.' },
      { say: 'That is the finding about your own survey: it says elastic, but not how elastic. Report a range, and say that ten people cannot settle the size.' },
      {
        check: {
          ask: 'Your survey gives an elasticity of 2.45, but one answer could move it to 1.5 or 3.6. How should the brief report it?',
          replies: ['Exactly 2.45', 'Elastic, from about 1.5 to 3.6, from only ten people', 'It cannot be reported at all', 'Between 0 and 10'],
          right: 1,
          why: 'A range with the sample size is honest and still useful, since every value in it says elastic. Reporting exactly 2.45 claims precision ten people cannot give.',
        },
      },
      {
        say: 'Now bias. Your ten friends are not the town. People who say yes to a hypothetical may not buy for real. Name these, so no one can say you hid them.',
        board: {
          title: 'Common weak spots',
          lines: [
            'Sample bias: your friends are alike',
            'Say-do gap: "yes" costs nothing to say',
            'Outliers: one odd price or one odd person',
            'Timing: prices on one day, maybe on sale',
            'Wording: a leading question changes answers',
          ],
        },
      },
      {
        check: {
          ask: 'All ten people you surveyed are students in your club. What is the right statement in the brief?',
          replies: ['They represent the whole town', 'Results may differ for people who are not students', 'Students never buy coffee', 'Bias cannot happen with ten people'],
          right: 1,
          why: 'A sample drawn from one group can only speak for that group. Name the limit instead of pretending to cover everyone.',
        },
      },
      { say: 'Another honest habit: write down your prediction before you look at a result, so you cannot pretend later that you expected it.' },
      { pause: PAUSE },
      {
        say: 'Now do the sums again a different way. A second method catches mistakes. For revenue per ten people: $4 times 7 is $28, and $5 times 4 is $20.',
        board: {
          title: 'The revenue cross-check',
          lines: [
            'Elastic demand: a rise should LOWER revenue',
            '$4 × 7 = $28    $5 × 4 = $20',
            'Revenue fell, which agrees with E above 1.',
            'If the two methods disagree, find the error.',
          ],
        },
      },
      { say: 'They agree here. A cross-check is cheap and catches the usual slips: a swapped number, a wrong average, a formula pointing at the wrong cell.' },
      {
        say: 'Other checks. Look at each seller price against the median. Are any odd? Re-add by hand a couple of cells. Ask a friend to read the sheet cold.',
        board: {
          title: 'Review checklist',
          lines: [
            'Same item, size and date for every price?',
            'Formulas point at the right cells?',
            'Cross-check by a second method',
            'Weak points named in words',
            'A friend read it and understood',
          ],
        },
      },
      {
        check: {
          ask: 'You find that one café’s price was for a large cup. What is the best fix?',
          replies: ['Leave it in and say nothing', 'Delete it quietly', 'Re-check the price for a medium, or mark the row clearly and leave it out of the summary', 'Change it to look right'],
          right: 2,
          why: 'Fix the data honestly: get the right item, or label the row and exclude it, saying so in the notes. Never alter numbers to look right, and never hide an exclusion.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why your brief should give a range for elasticity, not one number.',
          look: ['sample', 'ten', 'range', 'one answer', 'estimate'],
          model: 'With only ten people, a single answer can swing the estimate a lot. A range shows that the true number is uncertain but still tells the reader which way demand leans, elastic here.',
        },
      },
      { say: 'A checker is not a cynic. The goal is not to doubt everything, but to know how far each number can be trusted.' },
      { say: 'Pick ONE fix to do this week: more seller prices, more people, a different group, or a second survey day. Say plainly what the brief cannot show.' },
    ],
    recap: [
      'Test your estimate: change one answer and see how far it moves; if it jumps, the sample is thin.',
      'Name the weak spots: sample bias, the say-do gap, outliers, timing and wording.',
      'Cross-check by a second method, such as revenue, and have someone read your sheet cold.',
      'Fix data honestly, never quietly, and state plainly what the brief cannot show.',
    ],
    words: [
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
      { term: 'sample bias', means: 'a tilt from surveying a group that is not like the whole' },
      { term: 'say-do gap', means: 'the difference between what people say they would do and what they do' },
      { term: 'cross-check', means: 'confirming a result by a second, different method' },
      { term: 'limitation', means: 'something your work cannot show, stated openly' },
    ],
    homework: {
      deed: 'Stress-test your estimate, fix one weakness and write down your limits',
      how: '1. Re-compute your elasticity after changing one survey answer each way, and note the range.\n2. Check revenue at your two survey prices as a cross-check.\n3. Re-read your Sellers tab for any item or size that does not match; fix or label it.\n4. Do ONE improvement: add two more seller prices, or ask five more people from a different group.\n5. Write 3 sentences of limits (sample, say-do gap, timing). Ask a friend to read your sheet and tell you what is unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'econ101-16',
    title: 'Project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Write the one-page brief with a recommendation and its limits',
      'Describe the project on a résumé in one strong line',
      'Tell the project as a short story in an interview, and plan what to study next',
    ],
    steps: [
      {
        say: 'You have data, an estimate and an honest list of limits. Today you finish: a one-page brief, a line for your résumé, and the story you tell out loud.',
        board: {
          title: 'ECON 101 · Lesson 16: Finish and Show',
          lines: [
            'The one-page brief',
            'A résumé line',
            'The interview story',
            'Where to keep it, and what next',
          ],
        },
      },
      { say: 'The last piece of any project is the part many skip: telling someone. Work no one sees cannot help you, or them.' },
      { say: 'The brief goes on one page. Busy people read the top and maybe the bottom. So the top has the answer, and the bottom has the limits.' },
      {
        say: 'Here is the order. Write it for a real reader: say, a café owner who asked what to charge. Someone else will judge it by whether it helps them act.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Title and one-sentence question',
            'Bottom line and recommendation',
            'Key numbers: median price, range, elasticity range',
            'One diagram: prices and demand',
            'Limits: sample, say-do gap, timing, and your sources',
          ],
        },
      },
      { say: 'The recommendation follows from the numbers. Elastic demand and a tight price band mean a seller has little room to charge more than the median.' },
      {
        check: {
          ask: 'Your range says demand is elastic, and the median price is $4.13. Which recommendation fits?',
          replies: ['Raise the price to $6, since buyers will pay', 'Hold near the median; a rise would likely lose more than it gains', 'Close the café', 'Triple the number of cups'],
          right: 1,
          why: 'Elastic demand: a rise cuts sales by more than it adds in price, so revenue falls, and profit usually does too. With sellers clustered near the median, stay close to it.',
        },
      },
      { say: 'Put the project where others can find it. A PDF of the page, a Google Doc with a view link, a folder on your computer. It is yours, so keep a copy.' },
      {
        say: 'Now the résumé. One line, starting with a strong verb, with a number or two and what came out of it. No "I" and no "my".',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Surveyed, Analyzed, Estimated',
            'Include real numbers: 8 sellers, 10 people',
            'Say the result: a pricing recommendation',
            'One or two sentences, never a paragraph',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: ['Interested in economics and good with numbers', 'Did a school project about prices', 'Surveyed 8 sellers and 10 people on coffee prices; wrote a pricing brief', 'Responsible for coffee research'],
          right: 2,
          why: 'It begins with verbs, gives numbers and says what was produced. The others are vague about what you did and how much.',
        },
      },
      { pause: PAUSE },
      {
        say: 'In an interview, people ask "Tell me about a project." Use four beats. Situation, task, action, result. Keep it under a minute and a half.',
        board: {
          title: 'The 90-second story',
          lines: [
            'Situation: a town full of cafés, no clear price norm',
            'Task: find what sellers charge and how buyers react',
            'Action: 8 prices, a 10-person survey, a sheet, a diagram',
            'Result: median $4.13, elastic demand, honest limits',
          ],
        },
      },
      {
        say: 'Add one thing that shows judgment: what you would do next time. For instance: "With more time I would ask more people, and from more than one group."',
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project, one or two sentences, starting with a strong verb. Include at least two numbers and what you produced. Do not use I or my.',
          starter: 'I did a project about prices and it was good.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Analyzed|Surveyed|Compared|Collected|Estimated|Researched|Built|Priced|Studied)' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says what you produced', uses: 'brief|report|recommendation|diagram|sheet' },
            { name: 'Leaves out I and my', lacks: '\\b(I|my|me)\\b', flags: 'i' },
          ],
          hints: [
            'Start with "Surveyed", "Analyzed" or "Estimated", then say how many sellers and people.',
            'Finish with what you made: a one-page brief with a pricing recommendation.',
          ],
          solution: 'Surveyed 8 local sellers and 10 people on the price of a medium coffee, estimated demand elasticity, and wrote a one-page brief with a diagram and a pricing recommendation.',
          review: 'Look for a strong verb, real numbers, what was produced, and no first-person words.',
          after: 'That line tells an employer what you did, how much, and what came out.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the 90-second story of your project, in four beats, and one thing you would do next time.',
          example: 'Situation, task, action, result: I priced coffee in my town. Next time I would ask more people.',
        },
      },
      {
        say: 'What to learn next: ECON 102 takes you from one market to the whole economy, ECON 201 sharpens choice and costs, ECON 301 adds real statistics.',
      },
      { say: 'If a project like this feels small, good. Employers value small finished projects far more than grand ones that were never done.' },
      { say: 'Whatever you study next, you now have a real thing to point to. A question, data, an estimate, an honest limit, and a page that someone can use.' },
    ],
    recap: [
      'A one-page brief puts the answer first, the key numbers and one diagram in the middle, and the limits and sources last.',
      'Recommendations follow from the numbers: elastic demand and tight prices mean staying near the median.',
      'A résumé line starts with a verb, gives numbers and says what you produced, with no I or my.',
      'Tell the project in four beats, situation, task, action and result, and add what you would do next time.',
    ],
    words: [
      { term: 'brief', means: 'a short document with the answer first and the evidence after' },
      { term: 'recommendation', means: 'advice that follows from your findings' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé', means: 'a short summary of your work, education and projects' },
      { term: 'STAR', means: 'a way to tell a story: situation, task, action, result' },
    ],
    homework: {
      deed: 'Finish the one-page brief, write your résumé line and tell the story aloud',
      how: '1. Write the one-page brief: question, bottom line and recommendation, key numbers, one diagram, limits and sources. Save it as a PDF.\n2. Write your résumé line and add it to your résumé or a notes file.\n3. Tell the 90-second story aloud once to a friend or record yourself on your phone.\n4. Put the PDF where you can find it later (a folder or a Google Drive link).\n5. Write down one next class or skill you want to learn from here.',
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
  {
    ask: 'Route X costs $8 and takes 30 minutes in all. Route Y costs $2 and takes 60 minutes. Your time is worth $10 an hour. Which route has the lower opportunity cost, and by how much?',
    replies: ['Route X, by $1', 'Route Y, by $1', 'Route X, by $6', 'Route Y, by $6'],
    right: 1,
    why: 'X: $8 + half an hour at $10 = $13. Y: $2 + one hour at $10 = $12. Y is cheaper by $1, even though X is quicker.',
  },
  {
    ask: 'A snack gives extra benefits of $8, $5 and $2 for the first three. Each costs $3. How many should you buy?',
    replies: ['0', '1', '3', '2'],
    right: 3,
    why: 'Buy while the extra benefit beats the extra cost. The first two ($8, $5) beat $3. The third ($2) does not, so stop at 2.',
  },
  {
    ask: 'Demand is Qd = 100 − 5P and supply is Qs = 5P. A law caps the price at $6. How large is the shortage?',
    replies: ['40 units', '20 units', '70 units', '30 units'],
    right: 0,
    why: 'Equilibrium is $10, so the cap binds. At $6, Qd = 70 and Qs = 30. The shortage is 70 − 30 = 40 units.',
  },
  {
    ask: 'Demand has an elasticity of 0.5 and a seller raises the price by 10 percent. What is the best forecast?',
    replies: ['Quantity falls about 20%, revenue rises', 'Quantity falls about 5%, revenue falls', 'Quantity falls about 5%, revenue rises', 'Quantity falls about 10%, revenue is unchanged'],
    right: 2,
    why: 'Elasticity 0.5 means quantity moves half as much as price: about 5 percent. A 10 percent price gain beats a 5 percent loss of sales, so revenue rises.',
  },
  {
    ask: 'A firm’s revenue is $90, its variable cost is $100 and its fixed cost is $50. What should it do in the short run?',
    replies: ['Keep operating, since revenue beats fixed cost', 'Raise output until revenue doubles', 'Shut down: it would lose $140 that way', 'Shut down: operating loses $60, shutting down loses only $50'],
    right: 3,
    why: 'Operating loses 100 + 50 − 90 = $60. Shutting down loses just the $50 fixed cost. Revenue that cannot cover variable cost is a reason to stop.',
  },
  {
    ask: 'A café raises a drink from $5 to $6. Sales fall from 200 to 150 a week. Each drink costs $2 to make. What happens to weekly profit?',
    replies: ['It rises by $50', 'It stays at $600', 'It falls by $100', 'It rises by $200'],
    right: 1,
    why: 'Before: $3 × 200 = $600. After: $4 × 150 = $600. Revenue fell from $1,000 to $900, yet profit is unchanged, because fewer drinks also cost less to make.',
  },
  {
    ask: 'A stall costs $300 a weekend, counting your own time. Bags sell for $20 and cost $5 each to make. How many must you sell to break even?',
    replies: ['15', '12', '20', '60'],
    right: 2,
    why: 'Margin per bag is $20 − $5 = $15. Break-even is fixed cost divided by margin: 300 ÷ 15 = 20 bags.',
  },
  {
    ask: 'Which sentence belongs in the bottom line of a policy brief on a proposed tax?',
    replies: ['The tax would raise about $400 a week, mostly paid by buyers', 'The council must pass this tax', 'Anyone against this tax is wrong', 'The tax is a bold, great idea'],
    right: 0,
    why: 'It states a checkable result and who bears it. The others are value judgments or pressure, which the council weighs for itself.',
  },
  {
    ask: 'A good’s price rose 8 percent in a year, while prices overall rose 3 percent. About how much did its real price rise?',
    replies: ['11 percent', '8 percent', '3 percent', 'About 4.9 percent'],
    right: 3,
    why: 'Real change = 1.08 ÷ 1.03 − 1, about 4.9 percent. Adding or ignoring inflation gives 11 or 8 percent, and neither is the real change.',
  },
  {
    ask: 'In a ten-person survey, one person changing an answer moves your elasticity estimate a lot. What should you do?',
    replies: ['Hide the sample size', 'Report a range and say the sample is small', 'Throw the survey away', 'Report the highest number you can get'],
    right: 1,
    why: 'An honest range with the sample size still tells the reader which way demand leans. Hiding or cherry-picking misleads, and tossing it wastes real information.',
  },
];
