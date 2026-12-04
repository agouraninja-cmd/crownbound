// ECON 303 — Public Economics. Professor Priya Selvaratnam, the Curve Room, in
// the Goldmark Exchange (stations: the demonstration table, the supply and demand
// board; Lena the graduate assistant stands at the board). Four lessons and the
// final test; the shape is written at the top of ./index.js.
// Public goods and externalities (and what governments do about them); taxation
// (incidence by responsiveness, the square law of deadweight loss, brackets);
// cost-benefit analysis (counting, discounting, the value of a statistical life);
// social insurance and redistribution (phase-outs, ways to help). American
// institutions as they are today. Numbers in the worked examples are made up.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'econ303-1',
    title: 'Why governments act: public goods and externalities',
    minutes: 14,
    goals: [
      'Sort goods by whether they are rival and excludable, and say why public goods are underprovided',
      'Find the efficient quantity of a public good, and of a good with an externality',
      'Compare a tax, a rule, tradable permits and bargaining as fixes',
    ],
    steps: [
      {
        say: 'Welcome to ECON 303. In 201 you saw when markets are efficient. Today: when they are not, and what a government can do about it.',
        board: {
          title: 'ECON 303 · Lesson 1: When Markets Need Help',
          lines: [
            'Public goods and the free rider',
            'Externalities: costs and benefits to bystanders',
            'The efficient quantity in each case',
            'Fixes: taxes, rules, permits, bargaining',
          ],
        },
      },
      { say: 'Think about a streetlight. Everyone on the street gets the light. Nobody can be kept out of it. Would a private firm build it by charging each person?' },
      { say: 'Probably not. Two questions sort goods: is it rival, so my use leaves less for you? Is it excludable, so a seller can keep non-payers out?' },
      {
        say: 'Four boxes come out of two questions.',
        board: {
          title: 'Four kinds of goods',
          lines: [
            'Rival + excludable: private good (a sandwich)',
            'Excludable, not rival: club good (a streaming service)',
            'Rival, not excludable: common resource (ocean fish)',
            'Neither: public good (national defense, a streetlight)',
            'Markets handle the first; the others need rules or taxes',
          ],
        },
      },
      { say: 'A public good’s trouble is the free rider: someone who enjoys it without paying. If everyone waits for others to pay, too little gets made.' },
      {
        check: {
          ask: 'A free city road at rush hour is so crowded that each car slows the others. Which kind of good is it?',
          replies: ['A public good', 'A private good', 'A common resource', 'A club good'],
          right: 2,
          why: 'Anyone can drive on it, so it is not excludable. Crowding means each car uses up something others want, so it is rival. Rival and not excludable: a common resource.',
        },
      },
      { say: 'How much of a public good is right? Everyone benefits from each unit, so we add up everyone’s marginal benefit, not one person’s.' },
      {
        say: 'A two-person example shows it.',
        board: {
          title: 'How much of a public good?',
          lines: [
            'Private good: add demands sideways (quantities)',
            'Public good: add marginal benefits upward (dollars)',
            'Efficient Q: sum of MB equals marginal cost',
            'MB_A = 10 − Q, MB_B = 6 − Q, MC = 8',
            'Sum of MB = 16 − 2Q = 8, so Q = 4',
          ],
        },
      },
      { say: 'Left alone, A would buy 2 units, where 10 − Q = 8, and B would enjoy them free. Both would gain from 4. That gap is the free-rider problem.' },
      {
        solve: {
          title: 'How many streetlights?',
          prompt: 'Two residents value streetlights at `MB_A = 12 − Q` and `MB_B = 8 − Q`. Each light costs $10. The efficient number is where the sum of MB equals MC. What is it?',
          answer: 5,
          unit: 'lights',
          hints: [
            'Add the marginal benefits: (12 − Q) + (8 − Q).',
            '20 − 2Q = 10.',
          ],
          solution: 'Sum of MB = (12 − Q) + (8 − Q) = 20 − 2Q. Set it equal to MC = 10: 2Q = 10, so Q = 5. Check at Q = 5: MB_A = 7, MB_B = 3, total 10. If A bought alone: 12 − Q = 10 gives only 2.',
          after: 'Five. Alone, A would buy two. Collective provision, paid by taxes, can reach the right number.',
        },
      },
      { say: 'Government can pay through taxes. It need not make the good: it can hire a private firm. Cost-benefit analysis, in Lesson 3, helps choose how much.' },
      { say: 'Second case: externalities. Factory smoke costs neighbors what it never pays: a negative one. A vaccinated neighbor protects others: a positive one.' },
      { say: 'With a negative externality the market makes too much, because the price leaves out the harm. Social cost equals private cost plus the external cost.' },
      {
        say: 'Here is a market with smoke.',
        board: {
          title: 'A market with pollution',
          lines: [
            'Demand: P = 20 − Q',
            'Private marginal cost: P = 2 + Q',
            'Damage: $4 per unit, borne by neighbors',
            'Market: Q = 9, P = 11',
            'Social cost: 6 + Q. Efficient: Q = 7, P = 13',
          ],
        },
      },
      {
        lab: {
          title: 'Pollution on the board',
          at: 1,
          intro: 'Come over to the supply and demand board. Lena has drawn the factory’s market twice: what it costs the firm, and what it costs everyone.',
          steps: [
            {
              do: 'Find the market quantity',
              see: 'Demand 20 − Q meets private cost 2 + Q at Q = 9, price $11. This is where the firm and its buyers stop.',
            },
            {
              do: 'Draw the social cost line',
              ask: 'The damage is $4 a unit. At Q = 9, what is the social marginal cost?',
              replies: ['$11', '$15', '$4'],
              right: 1,
              why: 'Private cost at 9 is 2 + 9 = 11. Add 4 of damage: 15. The last unit costs society 15 but buyers value it at only 11.',
            },
            {
              do: 'Find the efficient quantity',
              ask: 'Demand 20 − Q meets social cost 6 + Q where?',
              replies: ['Q = 9', 'Q = 5', 'Q = 7'],
              right: 2,
              why: '20 − Q = 6 + Q gives 2Q = 14, so Q = 7. At 7, buyers’ value of 13 equals the full social cost of 13.',
            },
            {
              do: 'Shade the loss',
              ask: 'Units 8 and 9 cost society more than buyers value them. What is the deadweight loss?',
              replies: ['$2', '$4', '$8'],
              right: 1,
              why: 'A triangle with base 2 (from 7 to 9) and height 4 (the damage): ½ × 2 × 4 = $4.',
            },
            {
              do: 'Add a $4 tax on the firm',
              see: 'The firm’s cost line moves up by 4, to 6 + Q. Now the market itself stops at Q = 7. The tax makes the firm face the harm it causes. Economists call this internalizing the externality.',
            },
          ],
          record: 'In your own words: why does a $4 tax on a $4 harm give the efficient quantity?',
          after: 'A tax equal to the harm is a Pigouvian tax, after Arthur Pigou. It works through prices and lets the firm choose how to cut back.',
        },
      },
      {
        solve: {
          title: 'The efficient quantity',
          prompt: 'Demand is `P = 30 − Q`. The firm’s private marginal cost is `P = 4 + Q`. Each unit also does $6 of damage to neighbors. What is the efficient quantity?',
          answer: 10,
          unit: 'units',
          hints: [
            'Social marginal cost = private cost + damage = 4 + Q + 6.',
            '30 − Q = 10 + Q.',
          ],
          solution: 'Social MC = 4 + Q + 6 = 10 + Q. Set 30 − Q = 10 + Q, so 2Q = 20 and Q = 10. The unregulated market would produce where 30 − Q = 4 + Q, which is Q = 13: too much. A $6 tax fixes it.',
          after: 'Ten, against thirteen without a tax. The right tax is the damage at the efficient point: $6.',
        },
      },
      { say: 'Three standard fixes: a Pigouvian tax equal to the harm, a rule such as an emissions limit, or tradable permits: cap the total and let firms trade.' },
      { say: 'The U.S. acid rain program, from the 1990 Clean Air Act amendments, cut sulfur dioxide with tradable permits. It is often cited as a success.' },
      { say: 'Ronald Coase argued that if bargaining is cheap and rights are clear, neighbors can strike a deal. With thousands of polluters, that fails.' },
      {
        check: {
          ask: 'Which case is best for Coase-style private bargaining?',
          replies: ['A factory and one neighboring farm', 'A city’s drivers and its residents', 'A thousand polluters and a million breathers', 'A river shared by ten countries'],
          right: 0,
          why: 'Bargaining works with few parties, clear rights and low costs. A rancher and a farmer can settle. With thousands of people on each side, nobody can organize the deal.',
        },
      },
      { say: 'With a positive externality the market makes too little: vaccines, basic research, schooling. The fix is a subsidy about equal to the outside benefit.' },
      {
        check: {
          ask: 'Smoke harms neighbors by $4 a unit and the firm is taxed $4 a unit. Why is $4 the right tax, not $2 or $8?',
          replies: ['Because $4 is the tax that raises the most revenue', 'It makes the firm face the full social cost, so output is efficient', 'Because any tax at all will stop the pollution entirely', 'Because the firm gets to choose how large its tax is'],
          right: 1,
          why: 'At $4 the firm’s cost equals the social cost, so the market quantity is the efficient one. $2 leaves too much smoke and $8 cuts output below the efficient level.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a free-market firm makes too much of a product that pollutes, and how a tax fixes it.',
          look: ['social cost', 'private', 'tax', 'external'],
          model: 'The firm counts only its own costs, so the price leaves out the harm to others. Too much is made. A tax equal to the harm raises its cost to the social cost, so it produces the efficient amount.',
        },
      },
      { say: 'Next time: taxes themselves. Who really bears them, and what they cost.' },
    ],
    recap: [
      'Public goods are non-rival and non-excludable, so free riding gives too little. Efficient: summed marginal benefits equal marginal cost.',
      'With a negative externality the market makes too much. Efficiency needs social cost, private cost plus damage, to equal marginal benefit.',
      'A Pigouvian tax equal to the damage, a rule or tradable permits can fix a negative externality. Subsidies fix positive ones.',
      'Coase: with few parties and cheap bargaining, people can settle it themselves. With many, government steps in.',
    ],
    words: [
      { term: 'public good', means: 'a good that is non-rival and non-excludable, such as national defense' },
      { term: 'free rider', means: 'someone who enjoys a good without paying for it' },
      { term: 'rival', means: 'a good is rival if one person’s use leaves less for others' },
      { term: 'excludable', means: 'a good is excludable if non-payers can be kept from using it' },
      { term: 'externality', means: 'a cost or benefit that falls on people who are not part of a transaction' },
      { term: 'Pigouvian tax', means: 'a tax equal to the external damage per unit' },
      { term: 'tradable permits', means: 'rights to emit that firms may buy and sell under a total cap' },
      { term: 'Coase theorem', means: 'with clear rights and cheap bargaining, parties can resolve an externality themselves' },
    ],
    homework: {
      deed: 'Sort five things your town pays for into the four kinds of good',
      how: 'List five things your city or state pays for with taxes: a road, a park, a library, a police force, a stoplight. For each, answer: rival? excludable? Then say which box it fits and whether a private firm could provide it. Five lines on paper.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'econ303-2',
    title: 'Taxation: who bears the burden',
    minutes: 14,
    goals: [
      'Say who bears a tax from how responsive buyers and sellers are, not from who writes the check',
      'Show why deadweight loss grows with the square of the tax rate',
      'Compute tax under brackets and tell marginal from average rates',
    ],
    steps: [
      {
        say: 'On your paycheck, your employer pays half the Social Security tax and you pay half. Does it matter which half the law names? Mostly, no. Here is why.',
        board: {
          title: 'ECON 303 · Lesson 2: Who Bears a Tax',
          lines: [
            'Statutory and economic incidence',
            'Responsiveness decides the split',
            'Deadweight loss and the square law',
            'Brackets: marginal and average rates',
          ],
        },
      },
      { say: 'The law decides who sends the money. The market decides who bears it. Economists call these statutory incidence and economic incidence.' },
      { say: 'Tax the sellers $5. Sellers want to pass it on by raising the price. But buyers pull back as the price rises. The side with fewer options bears more.' },
      {
        say: 'There is a clean rule for it.',
        board: {
          title: 'Incidence',
          lines: [
            'Tax wedge: price buyers pay − price sellers keep = tax',
            'Response = how much quantity moves per $1 of price',
            'Buyers’ share = supply response ÷ (supply + demand response)',
            'Less responsive side bears more of the tax',
            'Same split whether the law taxes buyers or sellers',
          ],
        },
      },
      {
        lab: {
          title: 'Put a tax on the board',
          at: 1,
          intro: 'Come over to the board. Lena has Qd = 100 − 2P and Qs = 3P up. With no tax, price is $20 and quantity 60. We will tax the sellers $5.',
          steps: [
            {
              do: 'Tax the sellers $5',
              see: 'Sellers now keep Pb − 5. Solve 100 − 2Pb = 3(Pb − 5): that gives 5Pb = 115, so Pb = 23. Sellers keep 18. Quantity falls to 54.',
            },
            {
              do: 'Read what buyers pay',
              ask: 'Buyers paid $20 before. What do they pay now?',
              replies: ['$23', '$18', '$25'],
              right: 0,
              why: 'Pb = 23. Check: Qd = 100 − 2(23) = 54, matching Qs = 3(18) = 54.',
            },
            {
              do: 'Read what sellers keep',
              ask: 'Sellers got $20 before. What do they keep after the tax?',
              replies: ['$15', '$18', '$23'],
              right: 1,
              why: 'They collect 23 and send 5 to the government, keeping 18. That is $2 less than before.',
            },
            {
              do: 'Split the burden',
              ask: 'Of the $5 tax, how much do buyers bear?',
              replies: ['$2', '$3', '$5'],
              right: 1,
              why: 'Buyers pay 23 instead of 20: $3. Sellers get 18 instead of 20: $2. Buyers bear 60%, because their demand is less responsive than supply.',
            },
            {
              do: 'Now tax the buyers $5 instead',
              see: 'Same result: buyers pay $23, sellers keep $18, quantity 54. By law it is the buyers’ tax. In the market the burden splits just as before.',
            },
          ],
          record: 'In your own words: why does it not matter who the law says pays the tax?',
          after: 'The law picks who sends the check. The market picks who actually pays.',
        },
      },
      {
        check: {
          ask: 'A tax falls on a good with very inelastic demand and very elastic supply. Who bears most of it?',
          replies: ['Buyers', 'Sellers', 'It splits evenly', 'Nobody'],
          right: 0,
          why: 'Buyers cannot cut back, and sellers can easily leave. So the price buyers pay rises by almost the whole tax. Cigarettes are a classic case.',
        },
      },
      { say: 'Payroll tax is the real-life example. The law splits Social Security evenly: 6.2% from you, 6.2% from your employer, plus 1.45% each for Medicare.' },
      { say: 'Most economists find workers bear most of it. Labor supply is not very responsive, so wages end up lower than they would be without the tax.' },
      { say: 'Now the cost of a tax. It stops trades that would have happened. The lost trades are a deadweight loss, a triangle that grows with the rate squared.' },
      {
        say: 'Double the rate and the triangle grows fourfold.',
        board: {
          title: 'Why a low rate on a wide base',
          lines: [
            'Loss ∝ (tax rate)² × responsiveness × size of market',
            'Doubling the rate quadruples the loss',
            'Tax less responsive things more: fewer trades lost',
            'Broad base and low rate beats narrow base and high rate',
            'But fairness matters too: efficiency is not the only goal',
          ],
        },
      },
      {
        solve: {
          title: 'Doubling the tax',
          prompt: 'Same market: Qd = 100 − 2P, Qs = 3P, no-tax quantity 60. The tax doubles to $10, and quantity falls to 48. Deadweight loss = ½ × tax × (60 − new quantity). What is it?',
          answer: 60,
          unit: 'dollars',
          hints: [
            'Quantity lost = 60 − 48 = 12.',
            '½ × 10 × 12.',
          ],
          solution: 'Deadweight loss = ½ × 10 × 12 = 60. At $5 the loss was ½ × 5 × 6 = 15. Doubling the tax raised the loss from 15 to 60, four times.',
          after: 'Sixty. The loss grew fourfold. That is why economists like low rates on wide bases.',
        },
      },
      {
        check: {
          ask: 'A city has a 5% sales tax and is thinking about 10%. All else equal, how does the deadweight loss compare?',
          replies: ['About the same', 'About double', 'About four times as large', 'About half'],
          right: 2,
          why: 'Deadweight loss grows with the square of the rate, so doubling the rate quadruples the loss, as in our $5 and $10 example.',
        },
      },
      { say: 'Taxes are judged by how they fall across incomes. Progressive: higher earners pay a larger share. Proportional: the same. Regressive: a smaller share.' },
      { say: 'A federal income tax is progressive. A sales tax tends to be regressive, since poorer people spend more of their income on taxed goods.' },
      { say: 'Income taxes use brackets. The marginal rate is the tax on the next dollar; the average rate is total tax over income.' },
      {
        say: 'Here is a made-up schedule to work through.',
        board: {
          title: 'A made-up bracket schedule',
          lines: [
            '10% on income up to $10,000',
            '20% on income from $10,000 to $40,000',
            '30% on income above $40,000',
            'Income $60,000: 1,000 + 6,000 + 6,000 = $13,000',
            'Average rate 21.7%; marginal rate 30%',
          ],
        },
      },
      {
        check: {
          ask: 'A raise pushes her income past the $40,000 line, into the 30% bracket. What happens to her take-home pay?',
          replies: ['All her income is now taxed at 30%, so she loses', 'She takes home less than before the raise', 'Only dollars above $40,000 face 30%, so she still gains', 'Nothing changes, since the extra tax cancels the raise'],
          right: 2,
          why: 'Brackets tax each dollar at its own bracket’s rate. A raise can never lower take-home pay, because the higher rate touches only the extra dollars.',
        },
      },
      {
        solve: {
          title: 'Tax under brackets',
          prompt: 'Using the made-up schedule, a worker earns $39,500 and gets a $1,000 raise, to $40,500. How much extra tax does she owe, in dollars?',
          answer: 250,
          unit: 'dollars',
          hints: [
            '$500 more falls in the 20% bracket (up to $40,000).',
            'The other $500 falls in the 30% bracket.',
          ],
          solution: 'The first $500 of the raise (up to $40,000) is taxed at 20%: $100. The last $500 is taxed at 30%: $150. Extra tax = $250, so take-home rises $750.',
          after: 'Two-fifty. She keeps $750 of her $1,000. A raise never loses money; only the extra dollars face the new rate.',
        },
      },
      { say: 'Last, the Laffer curve. At a 0% rate revenue is zero. At 100% it is near zero too. Somewhere between, it peaks. Where, economists dispute.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why does the person the law taxes not necessarily bear the tax?',
          example: 'Because prices adjust. A seller taxed $5 raises the price, so buyers pay part. The side that cannot easily walk away bears more.',
        },
      },
      { say: 'Next time: how a government decides whether a project is worth doing at all.' },
    ],
    recap: [
      'The law picks who sends the tax; the market picks who bears it. The less responsive side bears more.',
      'In our market a $5 tax raised the buyers’ price by $3 and cut the sellers’ take by $2, whichever side was taxed.',
      'Deadweight loss grows with the square of the rate: doubling the tax in our example took the loss from 15 to 60.',
      'Brackets tax each dollar at its own rate. The marginal rate is the tax on the next dollar; the average rate is total tax over income.',
    ],
    words: [
      { term: 'statutory incidence', means: 'who the law says must pay a tax' },
      { term: 'economic incidence', means: 'who actually bears the burden, after prices adjust' },
      { term: 'tax wedge', means: 'the gap between what buyers pay and what sellers keep' },
      { term: 'progressive tax', means: 'a tax that takes a larger share of income from higher earners' },
      { term: 'regressive tax', means: 'a tax that takes a smaller share of income from higher earners' },
      { term: 'marginal tax rate', means: 'the tax on the next dollar earned' },
      { term: 'average tax rate', means: 'total tax divided by total income' },
      { term: 'Laffer curve', means: 'the idea that revenue rises, then falls, as the tax rate goes toward 100%' },
    ],
    homework: {
      deed: 'Work out your marginal and average rate under the real brackets',
      how: 'Open the IRS’s page on federal income tax rates and brackets for the current year. Take a sample taxable income of $50,000, single. Compute the tax bracket by bracket, then divide by $50,000 for the average rate. Write the marginal rate beside it.',
      link: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'econ303-3',
    title: 'Cost-benefit analysis',
    minutes: 14,
    goals: [
      'Follow the cost-benefit recipe and count only what counts',
      'Discount a stream of benefits to a net present value',
      'Explain the value of a statistical life and why a result needs a sensitivity check',
    ],
    steps: [
      {
        say: 'A town is deciding whether to build a footbridge over a river. It will cost money and save people time. How do you decide whether it is worth it?',
        board: {
          title: 'ECON 303 · Lesson 3: Cost-Benefit Analysis',
          lines: [
            'The five-step recipe',
            'What counts: opportunity cost, no sunk costs',
            'Discounting and net present value',
            'Valuing lives; sensitivity checks',
          ],
        },
      },
      { say: 'Cost-benefit analysis adds up all the costs and benefits to everyone, in dollars, and compares them. If benefits beat costs, the project passes.' },
      {
        say: 'There is a recipe, and analysts at every level of government follow some version of it.',
        board: {
          title: 'The recipe',
          lines: [
            '1. Define the project and what happens without it',
            '2. List who is affected and how, now and later',
            '3. Put dollars on each effect',
            '4. Discount to today and add up: net present value',
            '5. Test the guesses; ask who gains and who pays',
          ],
        },
      },
      { say: 'Count opportunity costs, not bookkeeping. Money already spent, a sunk cost, is gone either way. A transfer nets to zero: one’s gain is another’s loss.' },
      {
        check: {
          ask: 'The town already paid $50,000 for a bridge design. Should that $50,000 count as a cost of going ahead?',
          replies: ['Yes: it is part of the project’s cost', 'No: it is sunk whether or not the bridge is built', 'Yes, but at half its value', 'Only if the bridge is built'],
          right: 1,
          why: 'Sunk costs cannot be recovered, so they cannot change the choice. Only costs and benefits that depend on the decision count.',
        },
      },
      {
        say: 'Here is the footbridge, with made-up numbers.',
        board: {
          title: 'The footbridge (made-up numbers)',
          lines: [
            'Cost to build, today: $700,000',
            'Upkeep: $10,000 a year',
            '400 crossings a day, 250 days: 100,000 a year',
            'Each saves 6 min = 0.1 hr; time worth $10/hr: $1 a crossing',
            'Net benefit: 100,000 − 10,000 = $90,000 a year for 10 years',
          ],
        },
      },
      {
        lab: {
          title: 'Add up the footbridge',
          at: 0,
          intro: 'Come over to the demonstration table. Lena has laid out the footbridge’s ledger. We sort what counts, then add it up.',
          steps: [
            {
              do: 'Value one crossing',
              ask: 'A crossing saves 6 minutes. Time is worth $10 an hour. What is one crossing worth?',
              replies: ['$1', '$0.10', '$6'],
              right: 0,
              why: '6 minutes is 0.1 hour. 0.1 × $10 = $1. That is how time savings become dollars.',
            },
            {
              do: 'Sort the design fee',
              ask: 'The $50,000 design fee is already paid. Count it?',
              replies: ['Yes', 'No: it is sunk'],
              right: 1,
              why: 'It is spent either way, so it does not enter the decision.',
            },
            {
              do: 'Sort the lemonade stand',
              ask: 'A stand by the bridge expects $20,000 more sales, much from customers who used to buy elsewhere. How should it count?',
              replies: ['All $20,000, since it is new revenue', 'As a cost, since it is a payment', 'Only the new value, not sales moved from other sellers'],
              right: 2,
              why: 'Sales taken from other sellers are a transfer. Only new value created counts, or the same benefit would be counted twice.',
            },
            {
              do: 'Add the net benefits',
              ask: 'Ten years of $90,000 is $900,000, against a $700,000 cost. Is that the right test?',
              replies: ['Yes: 900 beats 700, so build the bridge', 'No: later dollars are worth less today, so discount', 'No: the upkeep should be left out of the sum'],
              right: 1,
              why: 'A dollar next year is worth less than a dollar today. Benefits must be discounted before comparing them with a cost paid now.',
            },
          ],
          record: 'In your own words: why is “900 beats 700” not a fair test of the bridge?',
          after: 'Time, sunk costs, transfers and discounting: four ways a careless ledger goes wrong.',
        },
      },
      { say: 'A dollar next year is worth less than a dollar today, because you could invest the dollar now. Discounting turns future dollars into today’s.' },
      {
        say: 'The formulas are short.',
        board: {
          title: 'Present value',
          lines: [
            'PV = FV ÷ (1 + r)^t',
            '$1,000 in 10 years at 5%: 1,000 ÷ 1.63 = $614',
            'Equal yearly amount A for n years at rate r:',
            'PV = A × (1 − (1 + r)^−n) ÷ r',
            '10 years at 5%: factor 7.7217',
          ],
        },
      },
      {
        solve: {
          title: 'The footbridge at 5%',
          prompt: 'Net benefit is $90,000 a year for 10 years, discounted at 5%, with annuity factor 7.7217. By how many dollars do the discounted benefits fall short of the $700,000 cost?',
          answer: 5047,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            'PV of benefits = 90,000 × 7.7217.',
            '90,000 × 7.7217 ≈ 694,953. Subtract from 700,000.',
          ],
          solution: 'PV of benefits = 90,000 × 7.7217 = $694,953. Cost = $700,000. Net present value = −$5,047: the discounted benefits fall short by about $5,000.',
          after: 'About five thousand short. Right at the edge. So the next question matters: what if the discount rate were different?',
        },
      },
      {
        say: 'Change the discount rate and the verdict changes. That is why analysts always check how sensitive a result is.',
        board: {
          title: 'Sensitivity: the discount rate',
          lines: [
            'At 3%: PV $767,718, net present value +$67,718',
            'At 5%: PV $694,953, net present value −$5,047',
            'At 7%: PV $632,124, net present value −$67,876',
            'Good reports show the range, not one number',
            'Also vary: usage, time value, upkeep, lifespan',
          ],
        },
      },
      {
        check: {
          ask: 'A project’s net present value is +$2 million at a 3% discount rate and −$1 million at 7%. What should the report say?',
          replies: ['It passes, because 3% is the lowest rate of the two', 'It fails, because 7% is the highest rate of the two', 'It depends on the rate: report both and defend the one chosen', 'Ignore the discount rate and report the average of the two'],
          right: 2,
          why: 'The sign flips with the rate, so honest analysis shows both and defends its choice. Hiding the sensitivity hides the main uncertainty.',
        },
      },
      { say: 'To price safety, agencies use the value of a statistical life. It is not the price of a life. It is what people pay to cut small risks, scaled up.' },
      { say: 'Say 10,000 people each pay $1,000 to cut their risk of death by 1 in 10,000. Together they pay $10 million and avoid one death on average.' },
      { say: 'Federal agencies use roughly $10 million or more in recent years. Economists estimate it from risk trade-offs, such as extra pay for riskier jobs.' },
      {
        solve: {
          title: 'Value of a statistical life',
          prompt: 'Workers accept $800 more pay a year to take a job with 1 extra death per 10,000 workers a year. What value of a statistical life does that imply, in dollars?',
          answer: 8000000,
          unit: 'dollars',
          accept: ['$8 million', '8 million', '8,000,000'],
          hints: [
            'Each worker bears a 1 in 10,000 extra risk and is paid $800.',
            'Scale up: $800 × 10,000 workers = the price of one statistical life.',
          ],
          solution: 'Among 10,000 workers, one extra death a year is expected. They collectively accept $800 × 10,000 = $8,000,000 for it. That is the implied value of a statistical life: $8 million.',
          after: 'Eight million. It is not “what a life is worth.” It is the price people put on small changes in risk.',
        },
      },
      { say: 'If total benefits beat total costs, winners could pay losers and still gain. It does not say they will. Good reports show who gains and who pays.' },
      {
        check: {
          ask: 'A critic says, “A value of a statistical life puts a price on a life.” What is the best reply?',
          replies: ['Yes: it states what one person’s life is worth', 'No: it adds up what people pay to cut small risks', 'No: it ignores risk and only counts lost wages', 'No: it is a number the president picks each year'],
          right: 1,
          why: 'It is the value of a small change in risk, such as 1 in 10,000, added up across many people. It is not a price on any one person’s life.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five steps of the cost-benefit recipe in your own words, and one thing that does NOT count.',
          example: 'Define the project and the baseline; list who is affected; put dollars on effects; discount to net present value; test the guesses. Sunk costs do not count.',
        },
      },
      { say: 'Next time: insurance against life’s risks, and how governments move income from some people to others.' },
    ],
    recap: [
      'The recipe: define the project and baseline, list who is affected, put dollars on effects, discount to net present value, and test the guesses.',
      'Count opportunity costs. Ignore sunk costs, and do not count transfers or the same benefit twice.',
      'PV = FV ÷ (1 + r)^t. Benefits over time must be discounted before comparing them with a cost paid now.',
      'The value of a statistical life comes from small-risk trade-offs. A good report shows how the answer moves with the discount rate, and who pays.',
    ],
    words: [
      { term: 'cost-benefit analysis', means: 'adding up a project’s costs and benefits to everyone, in dollars' },
      { term: 'sunk cost', means: 'money already spent that cannot be recovered, so it should not affect the choice' },
      { term: 'transfer', means: 'a payment from one person to another that creates no new value' },
      { term: 'discounting', means: 'converting future dollars to their value today' },
      { term: 'net present value', means: 'the discounted benefits minus the discounted costs' },
      { term: 'value of a statistical life', means: 'the total people will pay to cut risk enough to save one life on average' },
      { term: 'sensitivity analysis', means: 'showing how a result changes when key assumptions change' },
    ],
    homework: {
      deed: 'Run a mini cost-benefit analysis of a real choice of your own',
      how: 'Pick a choice: replace a $900 laptop now, or repair the old one for $150 and use it two more years. List costs and benefits in dollars over three years, ignore anything already spent, discount at 5%, and compare. Then try 10% and see if your answer changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'econ303-4',
    title: 'Social insurance and redistribution',
    minutes: 14,
    goals: [
      'Explain why private markets fail to insure some risks, and how social insurance answers it',
      'Read a benefit phase-out as an implicit tax and compute what a worker keeps',
      'Compare cash, in-kind help and a wage subsidy against what a program is for',
    ],
    steps: [
      {
        say: 'You lose your job through no fault of your own. Why can’t you just buy private insurance against that, the way you do for your car?',
        board: {
          title: 'ECON 303 · Lesson 4: Insurance and Redistribution',
          lines: [
            'Why private insurance fails for some risks',
            'Social insurance in the U.S.',
            'Means-tested help and phase-outs',
            'Comparing ways to help people in need',
          ],
        },
      },
      { say: 'Adverse selection: those most likely to claim buy the most, so prices rise and healthy people leave. Moral hazard: insured people may take less care.' },
      {
        say: 'And some risks hit everyone at once. A recession is not something an insurer can spread.',
        board: {
          title: 'Why private insurance fails',
          lines: [
            'Adverse selection: the riskiest buy, so prices climb',
            'Moral hazard: coverage can reduce care or effort',
            'Correlated risk: recessions hit many at once',
            'Social insurance: required, so healthy people pay in too',
            'The trade-off: protection against risk vs. weaker incentives',
          ],
        },
      },
      { say: 'In the U.S., social insurance means programs that people qualify for through work and pay into: Social Security, Medicare and unemployment insurance.' },
      {
        say: 'The main programs, in a line each.',
        board: {
          title: 'The main programs',
          lines: [
            'Social Security (1935): 6.2% each, up to a yearly wage cap',
            'Medicare (1965): 1.45% each, for health care after 65',
            'Unemployment insurance: mostly employer taxes, run by states',
            'Most states pay up to 26 weeks',
            'Not means-tested: you qualify by your work record',
          ],
        },
      },
      { say: 'Social Security is mostly pay-as-you-go: today’s workers’ taxes pay today’s retirees. If workers per retiree fall, benefits or taxes must adjust.' },
      { say: 'Generous unemployment benefits help families keep spending and find a good match. They can also lengthen searches a little. Research finds both.' },
      {
        check: {
          ask: 'Which of these is a moral hazard problem?',
          replies: ['Someone with a known illness buys extra coverage', 'A recession lays off many people at once', 'People under 30 skip insurance', 'A worker on generous benefits searches less hard for a job'],
          right: 3,
          why: 'Moral hazard is behavior that changes because someone is covered. The illness case is adverse selection. The recession is correlated risk.',
        },
      },
      { say: 'Other programs are means-tested: they go only to people under an income line. Medicaid, SNAP and the Earned Income Tax Credit are examples.' },
      { say: 'The EITC, begun in 1975, tops up the pay of low and moderate earners. It grows with earnings, flattens, then phases out. Refundable: paid out in cash.' },
      {
        say: 'Targeting saves money but creates a new problem: the phase-out.',
        board: {
          title: 'A phase-out',
          lines: [
            'Benefit $4,000, full below $10,000 of income',
            'Lose 25¢ for each $1 earned above $10,000',
            'Benefit hits zero at 10,000 + 4,000 ÷ 0.25 = $26,000',
            'Earn an extra $1,000: lose $250 of benefit',
            'The phase-out acts like a 25% tax on earnings',
          ],
        },
      },
      {
        lab: {
          title: 'The phase-out table',
          at: 0,
          intro: 'Come over to the table. Lena has a made-up benefit: $4,000 up to $10,000 of income, then it shrinks. Read each row with me.',
          steps: [
            {
              do: 'Read income $14,000',
              ask: 'That is $4,000 over the threshold. What benefit does he keep?',
              replies: ['$3,000', '$1,000', '$4,000'],
              right: 0,
              why: 'He loses 25¢ per dollar over $10,000: 0.25 × 4,000 = $1,000. He keeps $4,000 − $1,000 = $3,000.',
            },
            {
              do: 'Read income $20,000',
              ask: 'What benefit now?',
              replies: ['$2,500', '$1,500', '$500'],
              right: 1,
              why: '$10,000 over the threshold costs 0.25 × 10,000 = $2,500. $4,000 − $2,500 = $1,500.',
            },
            {
              do: 'Compare two workers',
              see: 'Worker A earns $20,000 and gets $1,500: $21,500 in all. Worker B earns $26,000 and gets nothing. B works $6,000 more and ends up only $4,500 ahead.',
            },
            {
              do: 'Add the other taxes',
              ask: 'On the next dollar, a worker also pays 7.65% payroll tax and 10% income tax, besides the 25% phase-out. What share of that dollar is lost?',
              replies: ['25%', '42.65%', '7.65%'],
              right: 1,
              why: '25 + 7.65 + 10 = 42.65%. A worker in a phase-out can face a higher combined marginal rate than someone with much higher income.',
            },
          ],
          record: 'In your own words: why does a phase-out work like a tax on earnings?',
          after: 'Economists call it an implicit marginal tax rate. It can quietly weaken the reward for working more.',
        },
      },
      {
        solve: {
          title: 'Where does it end?',
          prompt: 'A benefit of $3,000 is full up to $12,000 of income, then shrinks 20 cents for each $1 earned above that. At what income does it reach zero?',
          answer: 27000,
          unit: 'dollars',
          hints: [
            'How much income above $12,000 wipes out $3,000 at 20 cents a dollar?',
            '3,000 ÷ 0.20 = 15,000. Add the $12,000.',
          ],
          solution: '3,000 ÷ 0.20 = $15,000 of income above the threshold. 12,000 + 15,000 = $27,000.',
          after: 'Twenty-seven thousand. Every dollar between $12,000 and $27,000 is taxed at 20% by the phase-out alone.',
        },
      },
      {
        solve: {
          title: 'What does she keep?',
          prompt: 'In that phase-out a worker also pays 7.65% payroll tax and 12% income tax on her next dollar. She earns an extra $1,000. How much of it does she keep, in dollars?',
          answer: 603.5,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Total lost on each dollar: 20 + 7.65 + 12 percent.',
            'Lost share 39.65%, so she keeps 60.35%.',
          ],
          solution: 'Lost: 20% + 7.65% + 12% = 39.65%. She keeps 60.35% of $1,000 = $603.50.',
          after: 'About $603. Not a low-income worker’s idea of a reward. Phase-outs are why designers try to make them gradual.',
        },
      },
      {
        check: {
          ask: 'A benefit shrinks 30¢ for every $1 earned. How should an economist describe it?',
          replies: ['An implicit 30% tax on earnings while it phases out', 'A 30% subsidy on each extra dollar earned', 'No effect on work incentives, since it is not a tax', 'A lump-sum tax that does not depend on earnings'],
          right: 0,
          why: 'Each extra dollar earned costs 30 cents of benefit, which works like a 30% tax on the extra dollar. It may discourage some extra work.',
        },
      },
      { say: 'Cash or in-kind? In-kind help, like food or housing, limits what money buys. Cash lets people choose. Economists often favor cash; voters, in-kind.' },
      { say: 'Arthur Okun called redistribution a leaky bucket: some is lost on the way, to collection costs and changed behavior. The question is how much leaks.' },
      {
        say: 'Here are the main ways to help, side by side.',
        board: {
          title: 'Comparing ways to help',
          lines: [
            'Cash: flexible, cheap to run, may be less popular',
            'In-kind (food, housing): targets the need, less choice',
            'Wage subsidy (EITC): rewards work, but phases out',
            'Minimum wage: costs employers, not the budget; effects debated',
            'Universal payment: no phase-out, but costs far more',
          ],
        },
      },
      {
        check: {
          ask: 'A city wants to help working parents and keep work rewarding. Which design fits best?',
          replies: ['A benefit that ends completely when a parent takes any job', 'A wage subsidy that grows with earnings at first', 'A benefit that falls $1 for every $1 earned', 'A payment only to those with no job'],
          right: 1,
          why: 'A subsidy that rises with earnings rewards work. The other designs tax earnings at very high rates or punish taking a job.',
        },
      },
      {
        code: {
          title: 'A short recommendation',
          kind: 'write',
          prompt: 'A city council has $1 million to help low-income families. In three to five sentences, recommend ONE way (cash, in-kind, or a wage subsidy) and name one cost or weakness of it.',
          starter: 'Give them money.',
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a way to help', uses: 'cash|in-kind|wage subsidy|subsidy|voucher', flags: 'i' },
            { name: 'Names a cost or weakness', uses: 'but|however|cost|weakness|downside|drawback|risk', flags: 'i' },
          ],
          hints: [
            'Pick one tool and say why it fits: flexible, targeted, or rewarding to work.',
            'Then give its weakness: it may be less popular, limit choice, or phase out.',
          ],
          solution: 'I recommend direct cash payments to low-income families. Cash is cheap to run, so most of the million dollars reaches families, and families know their own needs best. The weakness is that some voters want help to go only to food or rent, so it may be hard to defend. I would add a clear report of how the money was spent, to keep public support.',
          review: 'The professor looks for: one clear recommendation, a reason that links to the program’s purpose, and an honest weakness, not a throwaway.',
          after: 'Clear, with an honest cost. A good policy memo does exactly that: recommend, and name the trade-off.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: one problem of private insurance, and how social insurance gets around it.',
          example: 'Adverse selection: only the sickest buy. Social insurance is required, so healthy people pay in too and the risk is spread.',
        },
      },
      { say: 'That completes ECON 303. When a tax or benefit is in the news, ask: what failure does it fix, who bears the cost, and what does it do to incentives?' },
    ],
    recap: [
      'Private insurance fails with adverse selection, moral hazard and risks that hit everyone at once. Social insurance is required, so the risk is pooled.',
      'Social Security and Medicare are funded by payroll taxes. Unemployment insurance is run by the states, mostly up to 26 weeks.',
      'A phase-out acts like a tax on earnings: with payroll and income tax it can leave a worker keeping barely 60 cents of an extra dollar.',
      'Cash, in-kind help and a wage subsidy differ on choice, targeting, cost and work incentives. Every redistribution leaks some.',
    ],
    words: [
      { term: 'adverse selection', means: 'when those most likely to claim are the ones who buy insurance, raising its price' },
      { term: 'moral hazard', means: 'when being covered makes people take less care or effort' },
      { term: 'social insurance', means: 'required programs people earn through work and pay into, like Social Security' },
      { term: 'means-tested', means: 'available only to people under an income line' },
      { term: 'pay-as-you-go', means: 'today’s taxes pay today’s benefits' },
      { term: 'phase-out', means: 'a benefit that shrinks as income rises' },
      { term: 'implicit marginal tax rate', means: 'the share of an extra dollar earned that is lost to lost benefits' },
      { term: 'in-kind benefit', means: 'help given as a good or service, not as cash' },
    ],
    homework: {
      deed: 'Look up your state’s unemployment insurance rules and write them up',
      how: 'Find your state’s unemployment insurance page, or the Labor Department’s. Write down the maximum number of weeks, the maximum weekly benefit, and how benefits are calculated. Then say one way the design protects workers and one way it could weaken the search for work.',
      link: 'https://www.dol.gov/general/topic/unemployment-insurance',
    },
  },
];

export const EXAM = [
  {
    ask: 'Fireworks over a lake can be watched by anyone on the shore, and one watcher does not reduce another’s view. Which kind of good is this?',
    replies: ['Private', 'Club', 'Common resource', 'Public'],
    right: 3,
    why: 'Nobody can be excluded and one person’s viewing leaves as much for others: non-excludable and non-rival, a public good. That is why free riding keeps a private show from being paid for.',
  },
  {
    ask: 'Two neighbors value a public park at MB = 14 − Q and MB = 6 − Q. Each unit costs $10. What is the efficient quantity?',
    replies: ['10', '5', '3', '8'],
    right: 1,
    why: 'Add the marginal benefits: (14 − Q) + (6 − Q) = 20 − 2Q. Set equal to MC = 10: Q = 5. At 5 the benefits are 9 and 1, which sum to 10.',
  },
  {
    ask: 'A firm’s smoke does $5 of damage per unit. Demand is P = 40 − Q and private marginal cost is P = 10 + Q. What quantity is efficient?',
    replies: ['15', '10', '20', '12.5'],
    right: 3,
    why: 'Social MC = 10 + Q + 5 = 15 + Q. Set 40 − Q = 15 + Q: 2Q = 25, Q = 12.5. Without a tax the market would make 15.',
  },
  {
    ask: 'Which situation is best handled by Coase-style bargaining instead of a government rule?',
    replies: ['A rancher’s cattle trampling one neighbor’s crops', 'Smog hanging over a large metropolitan area', 'Acid rain falling across a whole continent', 'Global climate change affecting every country'],
    right: 0,
    why: 'Coase’s idea works with few parties, clear rights and low bargaining costs. With millions of people, nobody can organize a deal.',
  },
  {
    ask: 'A tax is placed on a good with demand that is very elastic and supply that is very inelastic. Who bears most of the tax?',
    replies: ['Buyers', 'The government', 'Sellers', 'Neither'],
    right: 2,
    why: 'The side that cannot easily adjust bears more. Buyers can walk away; sellers cannot, so the price sellers keep falls by most of the tax.',
  },
  {
    ask: 'A tax of $4 is raised to $12 on the same good. All else equal, roughly how does the deadweight loss change?',
    replies: ['It triples', 'It rises nine times', 'It stays the same', 'It falls'],
    right: 1,
    why: 'Deadweight loss grows with the square of the tax rate. Tripling the rate multiplies the loss by 3² = 9.',
  },
  {
    ask: 'Brackets: 10% to $10,000, 20% from $10,000 to $40,000, 30% above. What is the tax on $30,000?',
    replies: ['$9,000', '$3,000', '$5,000', '$6,000'],
    right: 2,
    why: '10% × 10,000 = 1,000. 20% × 20,000 = 4,000. Total $5,000. The 30% rate never applies because income does not reach $40,000.',
  },
  {
    ask: 'A project costs $1,000 now and pays $1,100 in one year. At a 5% discount rate, what is its net present value?',
    replies: ['−$100', '$100', '$48 (about)', '$1,100'],
    right: 2,
    why: 'PV of benefits = 1,100 ÷ 1.05 ≈ 1,047.62. Minus the $1,000 cost: about +$48. At 10% the NPV would be zero.',
  },
  {
    ask: 'An analyst includes the $2 million already spent on a bridge’s foundations as a cost of finishing it. What is wrong?',
    replies: ['It is part of the project’s cost, so counting it is correct', 'It is a sunk cost, so it should not count in the decision', 'It should be counted twice, since it is both spent and owed', 'Past costs are the only costs that ever belong in the analysis'],
    right: 1,
    why: 'The money is gone whether or not the bridge is finished. Only costs and benefits that depend on the choice count.',
  },
  {
    ask: 'A benefit of $5,000 shrinks 25 cents per dollar earned above $8,000. At what income does it reach zero?',
    replies: ['$28,000', '$13,000', '$20,000', '$33,000'],
    right: 0,
    why: '5,000 ÷ 0.25 = $20,000 of income above the threshold. Add the $8,000: $28,000. Each dollar in between faces a 25% implicit tax.',
  },
];
