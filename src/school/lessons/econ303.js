// ECON 303 — Public Economics. Professor Priya Selvaratnam, the Curve Room, in
// the Goldmark Exchange (stations: the demonstration table, the supply and demand
// board; Lena the graduate assistant stands at the board). Sixteen lessons in four units and the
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

  // ═══════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'econ303-5',
    title: 'Practice: setting a tax or a cap on pollution',
    minutes: 13,
    goals: [
      'Find the cheapest way to cut pollution by equalizing marginal abatement costs',
      'Work out the permit price, or the tax, that reaches a cap',
      'Catch the common mistakes in sizing a pollution fix',
    ],
    steps: [
      {
        say: 'In Lesson 1 you set a tax equal to the harm. Today we practice the harder question regulators face: how to hit a pollution target at the lowest cost.',
        board: {
          title: 'ECON 303 · Lesson 5: Practice, Cutting Pollution',
          lines: [
            'Two firms, two costs of cutting',
            'Same cut, different bills',
            'The permit price and the matching tax',
            'Mistakes to catch',
          ],
        },
      },
      { say: 'Cutting pollution is called abatement. The marginal abatement cost, MAC, is what it costs to cut one more ton. It rises as a firm cuts more.' },
      { say: 'Firms differ. A new plant may cut cheaply; an old one may need costly rebuilds. That difference is where the savings hide.' },
      {
        say: 'Here is our worked case, with made-up numbers.',
        board: {
          title: 'Two plants must cut 40 tons in all',
          lines: [
            'Plant A: MAC = 2q   (cheap to cut)',
            'Plant B: MAC = 6q   (costly to cut)',
            'Rule 1: each cuts 20 tons',
            'Total cost of cutting q tons: A = q², B = 3q²',
            'Rule 1 cost: 400 + 1,200 = $1,600',
          ],
        },
      },
      { say: 'Under the equal rule, A’s last ton costs $40 and B’s costs $120. Shift one ton from B to A and you save about $80. Keep shifting.' },
      { say: 'Stop when the last ton costs the same at both plants. That is the rule: the cheapest way to reach a total equalizes marginal abatement costs.' },
      {
        lab: {
          title: 'Equalize the costs on the board',
          at: 1,
          intro: 'Come over to the board. Lena has drawn both plants’ cost lines. We will slide tons from B to A until the last tons cost the same.',
          steps: [
            {
              do: 'Set the two MACs equal',
              see: '2qA = 6qB, so A cuts three times what B cuts. Add the cap: qA + qB = 40.',
            },
            {
              do: 'Solve for each plant’s cut',
              ask: 'If qA = 3qB and qA + qB = 40, how much does each plant cut?',
              replies: ['A 20, B 20', 'A 30, B 10', 'A 10, B 30'],
              right: 1,
              why: '3qB + qB = 40, so qB = 10 and qA = 30. Both last tons now cost 2 × 30 = 6 × 10 = $60.',
            },
            {
              do: 'Add up the new bill',
              ask: 'A’s cost is q², B’s is 3q². What is the total now?',
              replies: ['$1,200', '$1,600', '$900'],
              right: 0,
              why: 'A: 30² = 900. B: 3 × 10² = 300. Total $1,200, against $1,600 under the equal rule.',
            },
            {
              do: 'Hand out 20 permits each and let them trade',
              see: 'B would rather pay A to cut for it. Trades go on until a permit costs $60, the shared MAC. The market finds the cheap answer by itself.',
            },
          ],
          record: 'In your own words: why does trading permits reach the same cut for less money?',
          after: 'Same 40 tons, $400 cheaper. That is the whole case for cap-and-trade, and for a tax set at $60.',
        },
      },
      {
        solve: {
          title: 'The permit price',
          prompt: 'Plant A has `MAC = 4q`, plant B has `MAC = 2q`. Together they must cut 30 tons, and permits trade freely. At what price will a permit settle?',
          answer: 40,
          unit: 'dollars per ton',
          hints: [
            'Set 4qA = 2qB, so qB = 2qA.',
            'qA + 2qA = 30, so qA = 10. The price is A’s MAC at that cut.',
          ],
          solution: '4qA = 2qB gives qB = 2qA. Then 3qA = 30, so qA = 10 and qB = 20. Price = 4 × 10 = 2 × 20 = $40 a ton. A tax of $40 a ton would get the same 30 tons.',
          after: 'Forty. Notice the cheaper plant, B, does twice the cutting.',
        },
      },
      { say: 'A tax and a cap can reach the same place. What differs is what is certain. A tax fixes the price; the tons may surprise you. A cap fixes the tons.' },
      {
        check: {
          ask: 'A regulator must be sure emissions fall below a safe limit, but does not know firms’ costs well. Which tool fits best?',
          replies: ['A tax, because it fixes the price', 'A cap with tradable permits', 'A voluntary pledge', 'A subsidy for every ton emitted'],
          right: 1,
          why: 'A cap fixes the quantity, so the limit is met whatever costs turn out to be. A tax fixes the price instead, so the tons cut could fall short.',
        },
      },
      {
        say: 'Real programs work this way.',
        board: {
          title: 'Real cap-and-trade programs',
          lines: [
            'U.S. acid rain program: sulfur dioxide, since 1995',
            'RGGI: power-plant CO₂ in northeastern states, since 2009',
            'California: a cap on greenhouse gases, since 2013',
            'EU Emissions Trading System, since 2005',
            'Permits are auctioned or given away; the cap tightens yearly',
          ],
        },
      },
      { say: 'Auctioned permits raise revenue, as a tax would. Free permits hand that value to the firms. The pollution result can be the same either way.' },
      {
        say: 'Now the mistakes people really make.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Setting every plant the same cut: it costs more',
            'Tax at average harm, not harm at the efficient level',
            'Forgetting firms that move away (leakage)',
            'Counting the permit payments as a cost to society',
            'Check: is every plant’s last ton the same price?',
          ],
        },
      },
      { say: 'The fourth one trips many people. A permit bought from another firm is a transfer between them. The real cost to society is the cutting itself.' },
      {
        check: {
          ask: 'After trading, plant A’s last ton costs $50 to cut and plant B’s costs $35. What does that tell you?',
          replies: ['The cut is already as cheap as it can be', 'Trading is not finished: B should cut more and sell to A', 'A should cut more and sell to B', 'Permits should be banned'],
          right: 1,
          why: 'When last-ton costs differ, there is money left on the table. B can cut a ton for $35 and sell the permit to A, which saves $50. Trading goes on until they match.',
        },
      },
      {
        solve: {
          title: 'What the equal rule wastes',
          prompt: 'Plant A’s total cost of cutting q tons is `q²`; plant B’s is `2q²`. They must cut 30 tons together. Under an equal rule each cuts 15. The cheapest split is A 20, B 10. How many dollars does the cheapest split save?',
          answer: 75,
          unit: 'dollars',
          hints: [
            'Equal rule: 15² + 2 × 15² = 225 + 450.',
            'Cheapest: 20² + 2 × 10² = 400 + 200. Subtract.',
          ],
          solution: 'Equal rule: 225 + 450 = $675. Cheapest split: 400 + 200 = $600. Saving: $75. Check the split: A’s MAC is 2q = 40, B’s is 4q = 40. Equal, so it is the cheapest.',
          after: 'Seventy-five dollars saved, on the same thirty tons. Always check the MACs match.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the rule for cutting pollution at the lowest cost, and one mistake to watch for.',
          example: 'Make the last ton cost the same at every plant. Watch for counting permit payments as a cost: they are transfers.',
        },
      },
      { say: 'Next time: incidence again, with real responsiveness numbers, on a tax you pay at the pump.' },
    ],
    recap: [
      'The cheapest way to reach a pollution total makes the marginal abatement cost the same at every source.',
      'Tradable permits find that split by themselves; the permit price equals the shared MAC, and a tax at that price gets the same cut.',
      'A cap fixes the tons and lets the price vary; a tax fixes the price and lets the tons vary.',
      'Permit payments between firms are transfers. The cost to society is the cutting itself.',
    ],
    words: [
      { term: 'abatement', means: 'cutting pollution' },
      { term: 'marginal abatement cost', means: 'the cost of cutting one more ton of pollution' },
      { term: 'cap-and-trade', means: 'a fixed total of permits that firms may buy and sell' },
      { term: 'leakage', means: 'pollution that moves to places without the rule instead of falling' },
      { term: 'transfer', means: 'money moving from one party to another, with no resources used up' },
    ],
    homework: {
      deed: 'Look up the latest RGGI auction and work out what it raised',
      how: 'Open the RGGI auction results page. Find the most recent auction. Write down the clearing price and the number of allowances sold, and multiply them to estimate the money raised. Then write two lines: what one allowance permits, and one thing the states could do with the revenue.',
      link: 'https://www.rggi.org/auctions/auction-results',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'econ303-6',
    title: 'Practice: incidence with real elasticities',
    minutes: 13,
    goals: [
      'Split a tax between buyers and sellers using elasticities',
      'Estimate the revenue a tax will really raise once buyers respond',
      'Check an incidence answer for the usual slips',
    ],
    steps: [
      {
        say: 'In Lesson 2 we split a tax with slopes on the board. Analysts usually have elasticities instead. Today you split real-looking taxes with them.',
        board: {
          title: 'ECON 303 · Lesson 6: Practice, Who Pays',
          lines: [
            'The elasticity formula for incidence',
            'A worked case, then yours',
            'Revenue once people respond',
            'Checking your own answer',
          ],
        },
      },
      { say: 'An elasticity says how much quantity moves, in percent, when price moves one percent. Demand elasticity is negative; we use its size.' },
      {
        say: 'Here is the rule, for a small tax.',
        board: {
          title: 'Incidence with elasticities',
          lines: [
            'Buyers’ share = Es ÷ (Es + |Ed|)',
            'Sellers’ share = |Ed| ÷ (Es + |Ed|)',
            'The two shares add to 100%',
            'Note the cross: supply’s elasticity sits on top for buyers',
            'Less elastic side pays more',
          ],
        },
      },
      { say: 'Why the cross? If supply is very elastic, sellers can walk away, so the price buyers pay must rise. So buyers bear more when supply is elastic.' },
      { say: 'Worked case. Gasoline in the short run: demand elasticity about −0.25, since people still drive to work. Say supply elasticity is 1.0.' },
      { say: 'Buyers’ share is 1.0 ÷ (1.0 + 0.25) = 0.8. Of a 10-cent tax, drivers bear about 8 cents and sellers about 2. That matches what studies tend to find.' },
      {
        solve: {
          title: 'A cigarette tax',
          prompt: 'A state adds a $1.00 tax per pack. Demand elasticity is −0.4 and supply elasticity is 1.6. Using buyers’ share = Es ÷ (Es + |Ed|), how many cents of the dollar do smokers bear?',
          answer: 80,
          unit: 'cents',
          hints: [
            'Es + |Ed| = 1.6 + 0.4 = 2.0.',
            'Buyers’ share = 1.6 ÷ 2.0.',
          ],
          solution: 'Buyers’ share = 1.6 ÷ (1.6 + 0.4) = 0.8. So smokers bear 80 cents of the dollar, and sellers 20 cents. Check: 80 + 20 = 100.',
          after: 'Eighty cents. Demand for cigarettes is inelastic, so most of the tax lands on smokers.',
        },
      },
      {
        check: {
          ask: 'A luxury boat tax: buyers can easily spend on other things (|Ed| = 3), but boat builders cannot switch fast (Es = 0.5). Who bears most?',
          replies: ['Buyers of boats', 'Boat builders and their workers', 'It splits evenly', 'Whoever the law names'],
          right: 1,
          why: 'Sellers’ share = 3 ÷ 3.5, about 86%. The side that can walk away, buyers, escapes. The U.S. 1990 luxury tax on boats hit builders’ jobs hard and was repealed.',
        },
      },
      { say: 'Studies of real excise taxes back this up: most of a cigarette or gas tax shows up in the shelf price within months.' },
      { say: 'Next, revenue. A beginner multiplies the tax by today’s quantity. But the tax raises the price, so people buy less. The real take is smaller.' },
      {
        say: 'Two ways to estimate revenue.',
        board: {
          title: 'Revenue: static and behavioral',
          lines: [
            'Static: tax × quantity before the tax',
            'Behavioral: tax × quantity after people respond',
            'Quantity change ≈ Ed × % change in buyers’ price',
            'Deadweight loss ≈ ½ × tax × drop in quantity',
            'Always report the behavioral estimate',
          ],
        },
      },
      {
        solve: {
          title: 'What the tax really raises',
          prompt: 'A city taxes sugary drinks $0.20 a bottle. It sells 1,000,000 bottles a year at $2.00. Buyers bear the whole tax, so their price rises 10%. Demand elasticity is −1.0. How many dollars a year will the tax really raise?',
          answer: 180000,
          unit: 'dollars',
          hints: [
            'A 10% price rise with elasticity −1.0 cuts quantity 10%, to 900,000.',
            'Revenue = $0.20 × 900,000.',
          ],
          solution: 'Price rises 0.20 ÷ 2.00 = 10%. Quantity falls 1.0 × 10% = 10%, to 900,000 bottles. Revenue = 0.20 × 900,000 = $180,000. The static guess, 0.20 × 1,000,000 = $200,000, is 10% too high.',
          after: 'One hundred eighty thousand, not two hundred. A budget built on the static number comes up short.',
        },
      },
      { say: 'One more mistake: elasticities change with time. In a year people buy smaller cars or move closer to work, so demand grows more elastic.' },
      {
        say: 'Check your own work three ways before you hand it in.',
        board: {
          title: 'Check your incidence answer',
          lines: [
            'Do the two shares add to 100%?',
            'Does the less elastic side bear more?',
            'Did revenue fall when quantity fell?',
            'Short run or long run: which elasticities did you use?',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds buyers bear 30% of a tax where |Ed| = 0.2 and Es = 2. What went wrong?',
          replies: ['Nothing, the answer is right', 'The ratio is upside down: buyers should bear about 91%', 'Elasticities cannot be used for taxes', 'The tax is too small to split'],
          right: 1,
          why: 'Buyers’ share = 2 ÷ 2.2 ≈ 91%. Demand is far less elastic than supply, so buyers must bear most. An answer that gives the inelastic side the small share has the ratio flipped.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a tax collected from gas stations is mostly paid by drivers in the short run.',
          look: ['elastic', 'demand', 'drivers', 'price'],
          model: 'Drivers cannot cut back much quickly, so their demand is inelastic. Sellers can supply elsewhere more easily. So the price at the pump rises by most of the tax, and drivers bear most of it.',
        },
      },
      { say: 'Next time: a cost-benefit analysis over several years, and the mistakes that sink real ones.' },
    ],
    recap: [
      'Buyers’ share of a tax = Es ÷ (Es + |Ed|); sellers’ share = |Ed| ÷ (Es + |Ed|). The less elastic side bears more.',
      'Real revenue is the tax times the quantity after people respond, not before; the static guess overstates it.',
      'Check every answer: the shares sum to 100%, the inelastic side pays more, and revenue falls with quantity.',
    ],
    words: [
      { term: 'elasticity', means: 'the percent change in quantity for a one percent change in price' },
      { term: 'inelastic', means: 'quantity responds little to price; elasticity under 1 in size' },
      { term: 'static estimate', means: 'a revenue figure that assumes people do not change what they buy' },
      { term: 'behavioral estimate', means: 'a revenue figure that allows for people’s response to the tax' },
      { term: 'excise tax', means: 'a tax on a particular good, such as gasoline or cigarettes, often per unit' },
    ],
    homework: {
      deed: 'Work out who bears the gas tax you pay',
      how: 'Look up the federal gas tax (18.4 cents a gallon) and your state’s, using the EIA page or your state’s revenue site. Add them. Using demand elasticity −0.25 and supply elasticity 1.0, work out how many cents of the total drivers bear. Write the numbers and one line on why.',
      link: 'https://www.eia.gov/tools/faqs/faq.php?id=10&t=10',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'econ303-7',
    title: 'Practice: a cost-benefit analysis over several years',
    minutes: 14,
    goals: [
      'Discount a stream of benefits over several years and find the net present value',
      'Compute a benefit-cost ratio and say what it does and does not tell you',
      'Spot double counting, transfers and jobs counted as benefits',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you the recipe and one year of discounting. Real projects run for years. Today you do one by hand, then hunt for the mistakes.',
        board: {
          title: 'ECON 303 · Lesson 7: Practice, Several Years',
          lines: [
            'Discount each year, then add',
            'Net present value and the benefit-cost ratio',
            'Mistakes that sink real analyses',
            'Checking your own work',
          ],
        },
      },
      { say: 'Each year’s money is divided by (1 + r) raised to the year. Year 1 by 1.05, year 2 by 1.05², year 3 by 1.05³, at 5%.' },
      {
        say: 'Here is a made-up bike path.',
        board: {
          title: 'A bike path (made-up numbers)',
          lines: [
            'Cost now: $200,000',
            'Benefits: $80,000 at the end of years 1, 2 and 3',
            'Rate 5%: factors 0.952, 0.907, 0.864',
            'PV of benefits ≈ 80,000 × 2.723 ≈ $217,860',
            'NPV ≈ 217,860 − 200,000 ≈ $17,860',
          ],
        },
      },
      { say: 'A spreadsheet does the dividing for you. In Excel or Google Sheets, =NPV(5%, B2:B4) discounts a list of yearly amounts that start a year out.' },
      { say: 'Careful: that function assumes the first amount comes at the end of year 1. Add the cost paid today outside it: =NPV(5%, B2:B4) − 200000.' },
      {
        solve: {
          title: 'Your turn: a storm drain',
          prompt: 'A storm drain costs $100,000 now and prevents $40,000 of flood damage at the end of each of the next three years. At 5%, the factors are 0.952, 0.907 and 0.864. What is the NPV, to the nearest hundred dollars?',
          answer: 8900,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            'Add the factors: 0.952 + 0.907 + 0.864 = 2.723.',
            'PV = 40,000 × 2.723 = 108,920. Subtract the cost.',
          ],
          solution: 'PV of benefits = 40,000 × (0.952 + 0.907 + 0.864) = 40,000 × 2.723 ≈ $108,920. NPV = 108,920 − 100,000 ≈ $8,920, about $8,900. Positive, so it passes at 5%.',
          after: 'About nine thousand. Positive, but not by much: worth testing at a higher rate.',
        },
      },
      {
        say: 'The benefit-cost ratio is another summary.',
        board: {
          title: 'Benefit-cost ratio',
          lines: [
            'BCR = PV of benefits ÷ PV of costs',
            'BCR above 1 means NPV above 0',
            'Bike path: 217,860 ÷ 200,000 ≈ 1.09',
            'Ranks by bang per dollar, not by total gain',
            'With one budget, rank by BCR; to pick one of two, use NPV',
          ],
        },
      },
      {
        check: {
          ask: 'Project X has NPV $10,000 and BCR 3.0. Project Y has NPV $50,000 and BCR 1.5. You may do only one, and money is no constraint. Which?',
          replies: ['X, because its ratio is higher', 'Y, because it adds more value in total', 'Neither, since both ratios exceed 1', 'Whichever is cheaper'],
          right: 1,
          why: 'Choosing between two with no budget limit, pick the larger net gain. Y leaves society $50,000 better off; X only $10,000. A high ratio on a small project is still small.',
        },
      },
      { say: 'Ranks can mislead in another way: a ratio changes if you call a saving a negative cost instead of a benefit. The NPV does not.' },
      { say: 'Now the mistakes. These sink real analyses, and reviewers look for them first.' },
      {
        say: 'The usual suspects.',
        board: {
          title: 'Mistakes in real analyses',
          lines: [
            'Jobs counted as a benefit: wages are a cost',
            'Transfers counted: taxes and fees just move money',
            'Double counting: time saved AND the home values it lifts',
            'Sunk costs counted; optimistic usage forecasts',
            'Real benefits discounted at a nominal rate',
          ],
        },
      },
      { say: 'Double counting is sneaky. A rail line saves riders time, and homes near it rise in value. The rise mostly reflects the time saved. Count one.' },
      {
        check: {
          ask: 'A stadium study counts the construction workers’ $30 million in wages as a benefit. What is the error?',
          replies: ['None: wages are a benefit to the workers', 'Wages are a cost of the project; workers would mostly earn elsewhere', 'Wages should be counted twice', 'Wages are a sunk cost'],
          right: 1,
          why: 'Labor is a resource used up, so its wage is a cost. Unless the workers would otherwise be jobless, they give up other paid work. Studies that count jobs as benefits overstate the case.',
        },
      },
      {
        solve: {
          title: 'Fix the double count',
          prompt: 'A transit study lists benefits in present value: riders’ time saved $5 million, higher nearby home values $4 million, fares paid $1 million. Fares are a transfer from riders to the agency. Home values mostly reflect the time saved. What benefit figure, in millions, should you keep?',
          answer: 5,
          unit: 'million dollars',
          hints: [
            'Drop the transfer: fares just move money.',
            'Drop the home values: they reflect the time saved, already counted.',
          ],
          solution: 'Keep the time saved, $5 million. Fares are a transfer (riders lose what the agency gains). Home values capture the same time savings, so adding them counts it twice. Benefits: $5 million, not $10 million.',
          after: 'Five, not ten. Half the study’s benefits were the same thing counted again, or money moving hands.',
        },
      },
      { say: 'Check your own work before anyone else does. Is every number in present value? Is anything counted twice? Did you test a second discount rate?' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why the jobs a project creates are usually a cost in a cost-benefit analysis, not a benefit.',
          look: ['cost', 'wages', 'elsewhere', 'resource'],
          model: 'Workers’ time is a resource the project uses up. Their wages are what it costs to pull them from other work. Unless they would otherwise be unemployed, society gains nothing extra from their hiring.',
        },
      },
      { say: 'Next time: what a poor worker really keeps of a raise, when taxes and benefits are stacked.' },
    ],
    recap: [
      'Discount each year’s amount by (1 + r) to that year, add them, and subtract costs for the NPV. A spreadsheet’s NPV function starts at year 1.',
      'BCR above 1 means NPV above 0. To choose between projects without a budget limit, take the larger NPV.',
      'Jobs are a cost, transfers cancel, and one benefit must not be counted twice. Reviewers look for these first.',
    ],
    words: [
      { term: 'discount factor', means: '1 ÷ (1 + r) raised to the year: what a future dollar is worth today' },
      { term: 'benefit-cost ratio', means: 'present value of benefits divided by present value of costs' },
      { term: 'double counting', means: 'adding the same benefit twice under two names' },
      { term: 'real rate', means: 'an interest or discount rate with inflation taken out' },
      { term: 'nominal rate', means: 'an interest or discount rate that includes inflation' },
    ],
    homework: {
      deed: 'Build a three-year NPV sheet for a real choice and check it for errors',
      how: 'Pick a real choice with costs now and gains later: a used bike instead of bus fare, a class, a better appliance. In a spreadsheet, list the cost now and the yearly gains for three years. Use =NPV(5%, …) minus the cost. Then check: is anything counted twice? Try 3% and 8%. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'econ303-8',
    title: 'Practice: stacked phase-outs and benefit cliffs',
    minutes: 13,
    goals: [
      'Add up the effective tax rate when several taxes and phase-outs stack',
      'Find what a worker keeps of a raise that crosses a benefit cliff',
      'Explain the trade-offs to a non-economist in plain words',
    ],
    steps: [
      {
        say: 'Lesson 4 showed one phase-out acting like a tax. Real families face several at once. Today you stack them and find what a raise really pays.',
        board: {
          title: 'ECON 303 · Lesson 8: Practice, What a Raise Pays',
          lines: [
            'Stacking taxes and phase-outs',
            'The effective marginal tax rate',
            'Benefit cliffs',
            'Telling a family what it means',
          ],
        },
      },
      { say: 'The effective marginal tax rate is the share of an extra dollar lost to taxes AND to benefits that shrink. Economists call it the EMTR.' },
      {
        say: 'Here is a family, with rates close to real ones.',
        board: {
          title: 'A working parent of two (rates near real)',
          lines: [
            'Payroll tax: 7.65%',
            'Federal income tax: 10%',
            'Earned income credit phasing out: about 21%',
            'Food aid (SNAP) falling: about 24% of each extra dollar',
            'Stacked: 62.65%. She keeps about 37 cents a dollar',
          ],
        },
      },
      { say: 'SNAP counts most earnings after a 20% deduction and cuts benefits 30 cents per counted dollar. So about 24 cents of each extra dollar earned.' },
      {
        solve: {
          title: 'What she keeps of $1,000',
          prompt: 'Using the stacked rates on the board — 7.65% payroll, 10% income tax, 21% credit phase-out, 24% food aid — how many dollars of a $1,000 raise does she keep?',
          answer: 373.5,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Add the rates: 7.65 + 10 + 21 + 24 = 62.65%.',
            'She keeps 100% − 62.65% = 37.35% of $1,000.',
          ],
          solution: 'Total lost: 7.65 + 10 + 21 + 24 = 62.65%. Kept: 37.35% × 1,000 = $373.50. A top earner in the 37% bracket, with Medicare tax, keeps more of each extra dollar than she does.',
          after: '$373.50. Her effective rate is higher than a millionaire’s. That is the puzzle these designs create.',
        },
      },
      { say: 'Compare a top earner: 37% income tax plus 2.35% Medicare tax at the top. She keeps about 61 cents of an extra dollar; our parent keeps 37.' },
      { say: 'Many states also phase out childcare help, health coverage or housing aid. Each one stacks. Some families face effective rates near or above 100%.' },
      {
        say: 'A cliff is worse than a slope.',
        board: {
          title: 'Benefit cliffs',
          lines: [
            'Phase-out: benefit shrinks a little per dollar',
            'Cliff: benefit ends all at once at a line',
            'One dollar over can cost thousands',
            'Fixes: phase it out gently, or add a grace period',
            'Childcare and health aid often have cliffs',
          ],
        },
      },
      {
        lab: {
          title: 'Walk a family across the cliff',
          at: 1,
          intro: 'Come to the board. Lena has a made-up family with a childcare subsidy worth $6,000 that ends at $40,000 of income. Taxes take 20% of a raise.',
          steps: [
            {
              do: 'Start at $39,500',
              see: 'They earn $39,500 and keep the full $6,000 subsidy. Resources: income after tax plus the subsidy.',
            },
            {
              do: 'Give them a $1,000 raise',
              ask: 'The raise takes them to $40,500. What happens to the subsidy?',
              replies: ['It shrinks a little', 'It ends: they lose all $6,000', 'Nothing changes'],
              right: 1,
              why: 'A cliff ends the benefit at the line. Crossing $40,000 by even a dollar costs the full $6,000.',
            },
            {
              do: 'Add it up',
              ask: 'They gain $1,000, pay $200 tax, and lose $6,000. What is the net change?',
              replies: ['+$800', '−$5,200', '−$6,000'],
              right: 1,
              why: '1,000 − 200 − 6,000 = −5,200. The raise leaves them $5,200 worse off.',
            },
            {
              do: 'Replace the cliff with a slope',
              see: 'Lena redraws it: the subsidy now shrinks 30 cents per dollar over $40,000. The raise costs $300 of subsidy, and the family is $500 better off.',
            },
          ],
          record: 'In your own words: why might a parent turn down a raise, and how would you fix the rule?',
          after: 'Turning down a raise there is not laziness. It is arithmetic. Good design removes the cliff.',
        },
      },
      {
        check: {
          ask: 'At what point is a family most likely to turn down extra hours?',
          replies: ['Far below any phase-out', 'Just below a benefit cliff', 'In the middle of a gentle phase-out', 'Far above every benefit line'],
          right: 1,
          why: 'Just below a cliff, a little more pay can cost a whole benefit. The family may be better off staying under the line.',
        },
      },
      {
        solve: {
          title: 'Crossing a cliff',
          prompt: 'A worker earns $29,800. A housing benefit worth $3,000 a year ends at $30,000 of income. She is offered $1,200 more a year. Taxes take 15% of the raise. By how many dollars does her total change? (Use a minus sign for a loss.)',
          answer: -1980,
          tolerance: 1,
          unit: 'dollars',
          accept: ['−1980', '-$1,980', '−$1,980'],
          hints: [
            'She keeps 85% of $1,200 = $1,020.',
            '1,020 − 3,000.',
          ],
          solution: 'After tax the raise is 1,200 × 0.85 = $1,020. Crossing $30,000 ends the $3,000 benefit. Net change: 1,020 − 3,000 = −$1,980. She would need a raise of well over $3,500 just to break even.',
          after: 'Minus $1,980. A raise that loses money. Now you can explain why caseworkers warn people about cliffs.',
        },
      },
      { say: 'Policy offices have tools for this. Several build benefit-cliff calculators so families and caseworkers can see the numbers ahead of a raise.' },
      {
        say: 'How to explain it without jargon.',
        board: {
          title: 'Saying it plainly',
          lines: [
            'Say dollars kept, not rates: “you keep 37 cents”',
            'Name each program that changes',
            'Give the total change in a year',
            'Send them to the agency for their own case',
          ],
        },
      },
      { say: 'When you explain this to a family or a council, skip the jargon. Say: “For every extra dollar you earn, you would keep about 37 cents.”' },
      { say: 'Checking your work: list every program that changes with income. Missing one is the usual mistake, and it always makes the rate look lower.' },
      {
        check: {
          ask: 'An analyst finds a family keeps 70 cents of each extra dollar, but forgot their health coverage phases out too. What is the likely effect of the fix?',
          replies: ['They keep more than 70 cents', 'They keep less than 70 cents', 'No change at all', 'They keep exactly 100 cents'],
          right: 1,
          why: 'Every phase-out takes a share of each extra dollar. Adding the missing one raises the effective rate, so the family keeps less.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Explain it to the family',
          kind: 'write',
          prompt: 'A parent asks whether to take a raise that crosses a benefit cliff. In three to five plain sentences, explain what happens and suggest one thing to check. Give no personal advice.',
          starter: 'The EMTR is above unity due to benefit phase-outs.',
          tests: [
            { name: 'About 45 to 130 words', words: [45, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Mentions the benefit', uses: 'benefit|subsidy|aid', flags: 'i' },
            { name: 'Puts it in dollars or cents', uses: '\\$|cents|dollars', flags: 'i' },
            { name: 'No jargon: no EMTR', lacks: 'EMTR|unity', flags: 'i' },
          ],
          hints: [
            'Say what the raise adds after tax, and what benefit it would end.',
            'Then suggest checking with the agency or a caseworker about grace periods or the exact line.',
          ],
          solution: 'The raise adds about $1,020 a year after tax. But it takes your income just over the line where the $3,000 housing benefit stops, so in total you would have about $1,980 less. Some programs have a grace period, or count income in a way that changes the line. It is worth asking your caseworker or the agency exactly how your income would be counted before you decide.',
          review: 'The professor looks for: plain words, the trade-off in dollars, and a next step that sends the parent to the agency rather than telling them what to do.',
          after: 'Clear and honest, and it sends them to the people who know their case. That is the right line to walk.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between a phase-out and a cliff, and one way to fix a cliff.',
          example: 'A phase-out shrinks a little per dollar; a cliff ends all at once. Fix: phase it out gently above the line.',
        },
      },
      { say: 'That ends Practice. Next unit: the work itself, as budget offices and agencies do it.' },
    ],
    recap: [
      'The effective marginal tax rate adds payroll tax, income tax and every benefit that shrinks with income.',
      'Low earners in phase-outs can face higher effective rates than top earners: near 60% or more.',
      'A cliff ends a benefit all at once; a raise across it can leave a family worse off. A gentle phase-out fixes it.',
      'Explain it in dollars kept, not jargon, and send people to the agency for their own case.',
    ],
    words: [
      { term: 'effective marginal tax rate', means: 'the share of an extra dollar lost to taxes and shrinking benefits together' },
      { term: 'benefit cliff', means: 'a point where a benefit ends all at once, so a small raise can lower total resources' },
      { term: 'SNAP', means: 'the federal food aid program, once called food stamps' },
      { term: 'EITC', means: 'the Earned Income Tax Credit, a refundable credit for low- and moderate-income workers' },
      { term: 'grace period', means: 'a time a benefit continues after income crosses the line' },
    ],
    homework: {
      deed: 'Build a take-home table that finds a benefit cliff',
      how: 'In a spreadsheet, list incomes from $25,000 to $45,000 in $1,000 steps. Add a column for tax at 15%, and a made-up benefit of $4,000 that ends at $35,000. Add a total column: income − tax + benefit. Find where total falls as income rises. Then redo the benefit as a 30% phase-out and compare.',
    },
  },

  // ═══════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'econ303-9',
    title: 'On the job: the fiscal note',
    minutes: 13,
    goals: [
      'Say what a fiscal note or a budget score is, and who writes one',
      'Estimate a tax change’s cost, static and with people’s response',
      'Write a neutral, short estimate for a lawmaker’s office',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as people are paid to do it. Today you are a revenue analyst in a state legislature’s nonpartisan fiscal office.',
        board: {
          title: 'ECON 303 · Lesson 9: The Fiscal Note',
          lines: [
            'Who scores bills, and why',
            'The baseline and the window',
            'Static and behavioral estimates',
            'The case: a sales tax holiday',
          ],
        },
      },
      { say: 'A fiscal note says what a bill would do to the budget. States attach one to most bills. Lawmakers read it before they vote.' },
      {
        say: 'At the federal level two offices do this.',
        board: {
          title: 'Who scores bills',
          lines: [
            'Congressional Budget Office (CBO): spending and the budget',
            'Joint Committee on Taxation (JCT): tax bills',
            'State fiscal or legislative budget offices: state bills',
            'All nonpartisan: they estimate, they do not recommend',
            'Federal scores usually cover a ten-year window',
          ],
        },
      },
      { say: 'Every score starts from a baseline: what would happen under current law. The bill’s cost is the difference from that baseline, year by year.' },
      { say: 'The case. A senator’s aide emails: “What would a three-day sales tax holiday on school supplies and clothes cost the state?”' },
      {
        say: 'You pull the numbers you have.',
        board: {
          title: 'The holiday (made-up figures)',
          lines: [
            'State sales tax: 6%',
            'Normal sales of these goods that weekend: $200 million',
            'Static cost: 6% × 200 million = $12 million',
            'But shoppers move purchases into the holiday',
            'Studies find holidays mostly shift timing',
          ],
        },
      },
      {
        solve: {
          title: 'The behavioral estimate',
          prompt: 'With the holiday, sales of these goods that weekend rise to $260 million. Of the extra $60 million, all was moved from other weeks, where it would have been taxed. The tax is 6%. How many million dollars does the state really lose?',
          answer: 15.6,
          tolerance: 0.05,
          unit: 'million dollars',
          hints: [
            'Every dollar bought in the holiday goes untaxed, including the shifted ones.',
            '6% × 260 million.',
          ],
          solution: 'All $260 million bought that weekend goes untaxed. The $60 million moved from other weeks would have been taxed there. So the loss is 6% × 260 = $15.6 million, more than the $12 million static figure.',
          after: '$15.6 million. Here people’s response makes the cost bigger, not smaller. Never assume which way it goes.',
        },
      },
      {
        check: {
          ask: 'Why does shifting purchases into the holiday raise its cost to the state?',
          replies: ['Shoppers pay more tax in the holiday', 'Purchases that would have been taxed in other weeks now go untaxed', 'Stores raise their prices', 'It lowers the cost instead'],
          right: 1,
          why: 'Those shifted purchases would have paid 6% another week. Moved into the holiday, they pay nothing, so the state loses that tax too.',
        },
      },
      { say: 'Your tools are ordinary: a spreadsheet, the state’s sales data, past holidays, and published studies. Write down every source and every assumption.' },
      {
        say: 'A score sheet keeps your work checkable.',
        board: {
          title: 'What goes with every estimate',
          lines: [
            'The baseline, with its source',
            'The change, year by year',
            'Each assumption, written out',
            'A low, central and high figure',
          ],
        },
      },
      { say: 'Show a range, not just one number. Here you might say $12 to $16 million, with $15.6 million most likely. Say what drives the range.' },
      {
        lab: {
          title: 'Build the score',
          intro: 'Come to the demonstration table. Lena has laid out the score sheet that goes on file with every estimate. We fill it in together.',
          steps: [
            {
              do: 'Write the baseline',
              see: 'Under current law: $200 million of sales that weekend, taxed at 6%, raising $12 million.',
            },
            {
              do: 'Write the change',
              ask: 'Which line belongs on the score sheet as the bill’s cost?',
              replies: ['The holiday’s total sales', 'Revenue under the bill minus the baseline revenue', 'The senator’s estimate'],
              right: 1,
              why: 'A score is always the difference from the baseline. Under the bill the weekend raises $0 and the other weeks lose $3.6 million: $15.6 million below baseline.',
            },
            {
              do: 'Record sources and assumptions',
              see: 'You list the state sales data, two studies of past holidays, and the assumption that all extra sales were shifted, not new.',
            },
            {
              do: 'Name the range',
              see: 'If none of the extra sales were shifted, the cost would be about $12 million. If all were, $15.6 million. You report both ends.',
            },
          ],
          record: 'In your own words: what is a baseline, and why is every score measured from one?',
          after: 'That sheet is what a reviewer checks. A second analyst should be able to rebuild your number from it.',
        },
      },
      { say: 'A second analyst then reviews your sheet. Offices check each other’s numbers before anything leaves the building.' },
      { say: 'Ethics matters here. You do not tilt the number toward what your boss wants. The office’s whole value is that both parties trust it.' },
      {
        check: {
          ask: 'The aide asks you to add a line saying the holiday is a great idea for families. What should you do?',
          replies: ['Add it, since the aide asked', 'Explain that the note gives the cost, not a recommendation, and leave it out', 'Lower the cost estimate to help', 'Refuse to write the note'],
          right: 1,
          why: 'A nonpartisan office estimates; it does not advocate. Saying so politely keeps its numbers trusted by everyone, which is why the office exists.',
        },
      },
      {
        code: {
          title: 'The reply to the aide',
          kind: 'write',
          prompt: 'Write the email reply to the aide. Give the estimate and the range, the main assumption, and say it is not a recommendation. Three to five sentences.',
          starter: 'It costs money.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives a dollar figure', uses: '\\$\\s?\\d', flags: '' },
            { name: 'Gives a range', uses: 'range|between|to \\$', flags: 'i' },
            { name: 'Names an assumption', uses: 'assum', flags: 'i' },
          ],
          hints: [
            'Lead with the number: the cost and the range.',
            'Then the main assumption, and one line that it is an estimate, not a recommendation.',
          ],
          solution: 'We estimate the three-day holiday would reduce state sales tax revenue by about $15.6 million in its first year, within a range of $12 million to $16 million. The estimate assumes most added holiday sales are purchases moved from other weeks, as studies of past holidays find. The low end assumes no purchases are moved. This estimate describes the cost only and is not a recommendation on the bill.',
          review: 'Look for: the number first, a range, the key assumption, and neutral language with no advocacy.',
          after: 'Number first, range, assumption, neutral. That is a reply a lawmaker can use.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the difference between a static and a behavioral estimate, with the holiday as your example.',
          example: 'Static: tax on normal sales, $12 million. Behavioral: counts shoppers moving purchases into the holiday, $15.6 million.',
        },
      },
      { say: 'Next time: you join a regulatory agency and weigh a new rule.' },
    ],
    recap: [
      'A fiscal note or score says what a bill does to the budget, measured from a current-law baseline; CBO and JCT score federal bills over ten years.',
      'Static estimates ignore behavior; behavioral estimates include it, and the response can raise the cost as well as lower it.',
      'Report a range, the sources and the key assumptions, so another analyst can rebuild the number.',
      'Scoring offices are nonpartisan: they estimate and do not recommend.',
    ],
    words: [
      { term: 'fiscal note', means: 'an estimate of a bill’s effect on a government budget' },
      { term: 'score', means: 'an official estimate of a bill’s budget cost, as CBO or JCT make' },
      { term: 'baseline', means: 'what revenue and spending would be under current law' },
      { term: 'budget window', means: 'the years a score covers, usually ten at the federal level' },
      { term: 'nonpartisan', means: 'serving all parties, without taking sides' },
    ],
    homework: {
      deed: 'Read one real CBO cost estimate and summarize it in five lines',
      how: 'Go to cbo.gov and open any recent cost estimate. Write down: the bill, the ten-year cost or savings, the baseline it compares to, one assumption it states, and one thing you would ask the analyst. Five lines on paper or in a document.',
      link: 'https://www.cbo.gov/cost-estimates',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'econ303-10',
    title: 'On the job: weighing a new rule',
    minutes: 14,
    goals: [
      'Lay out a regulatory impact analysis: baseline, options, costs, benefits',
      'Choose among options by net benefits and by the extra gain of each step',
      'Report who gains and who pays, and what could not be counted',
    ],
    steps: [
      {
        say: 'Today you are an economist at an agency. A rule is proposed, and before it goes out, someone must weigh it. That someone is you.',
        board: {
          title: 'ECON 303 · Lesson 10: Weighing a Rule',
          lines: [
            'The regulatory impact analysis',
            'Options, not one plan',
            'The extra gain of each step',
            'Who wins, who pays, what is left out',
          ],
        },
      },
      { say: 'Federal agencies must analyze major rules under Executive Order 12866. The how-to is OMB’s Circular A-4. Many states have their own versions.' },
      {
        say: 'An analysis has a fixed shape.',
        board: {
          title: 'A regulatory impact analysis',
          lines: [
            '1. The problem: which market failure?',
            '2. The baseline: the world without the rule',
            '3. At least three options, including a looser and a stricter one',
            '4. Costs and benefits of each, in present value',
            '5. Who bears them; what could not be counted',
          ],
        },
      },
      { say: 'The case. A city water utility asks how fast to replace its old lead service lines. Lead harms children’s development, so the benefits are real.' },
      { say: 'The market failure: homeowners cannot see their pipes or judge the risk well, and children bear harm they did not choose. That justifies a rule.' },
      {
        say: 'Three options, in present value (made-up figures).',
        board: {
          title: 'Lead lines: three options ($ millions, PV)',
          lines: [
            'A, 20 years:  cost 10,  benefits 25,  net 15',
            'B, 10 years:  cost 30,  benefits 50,  net 20',
            'C, 5 years:   cost 60,  benefits 70,  net 10',
            'Highest net benefit: B',
            'Check each step: is the extra gain worth the extra cost?',
          ],
        },
      },
      {
        lab: {
          title: 'Step from one option to the next',
          at: 1,
          intro: 'Come to the board. Lena has the three options lined up from loosest to strictest. We test each step up, the way reviewers do.',
          steps: [
            {
              do: 'Step from A to B',
              ask: 'Going from A to B adds $20 million of cost. How much benefit does it add?',
              replies: ['$20 million', '$25 million', '$50 million'],
              right: 1,
              why: 'Benefits rise from 25 to 50: $25 million more for $20 million more cost. The step is worth taking.',
            },
            {
              do: 'Step from B to C',
              ask: 'B to C adds $30 million of cost. What does it add in benefits?',
              replies: ['$20 million: not worth it', '$30 million: break-even', '$70 million: well worth it'],
              right: 0,
              why: 'Benefits rise from 50 to 70: $20 million more for $30 million more cost. That step loses $10 million.',
            },
            {
              do: 'Circle the choice',
              see: 'B: every step up to it pays, and the step past it does not. It also has the highest net benefit, $20 million. The two tests agree.',
            },
          ],
          record: 'In your own words: why look at each step, not only each option’s total?',
          after: 'Looking at each step catches a strict option that rides on a good cheap one. Reviewers always ask for it.',
        },
      },
      {
        solve: {
          title: 'The extra gain of a stricter rule',
          prompt: 'A rule has two options in present value. Option 1 costs $40 million and yields $90 million in benefits. Option 2 costs $70 million and yields $110 million. What is the net gain, in millions, of moving from option 1 to option 2? (Use a minus sign for a loss.)',
          answer: -10,
          unit: 'million dollars',
          accept: ['−10'],
          hints: [
            'Extra benefit: 110 − 90.',
            'Extra cost: 70 − 40. Subtract.',
          ],
          solution: 'Extra benefit = 110 − 90 = 20. Extra cost = 70 − 40 = 30. Net gain of the step = 20 − 30 = −$10 million. Option 1 has the higher net benefit too: 50 against 40.',
          after: 'Minus ten. The stricter option sounds better and does worse. That is why we check each step.',
        },
      },
      { say: 'Agencies also report a lower and a higher discount rate. The guidance on which rates to use has changed over the years, so check the current version.' },
      { say: 'Some benefits resist dollars: a child’s learning, a river’s beauty. Do not drop them. List them, describe them, and say which way they point.' },
      {
        say: 'Then the question of who.',
        board: {
          title: 'Distribution and what is left out',
          lines: [
            'Who pays: ratepayers? landlords? the city budget?',
            'Who gains: which neighborhoods, which households?',
            'Older lead lines often sit in poorer areas',
            'Unquantified: listed and described, never dropped',
            'Uncertain: low, central and high estimates',
          ],
        },
      },
      {
        check: {
          ask: 'Option B has the highest net benefit, but its cost falls on renters while the benefits go citywide. What should the analysis do?',
          replies: ['Ignore it: only the net total matters', 'Report the split, and note ways to share the cost, such as a city fund', 'Switch to the option with the lowest cost', 'Drop the renters from the count'],
          right: 1,
          why: 'Net benefits pick the efficient option; who pays is a separate fact lawmakers need. A good analysis reports it and offers ways to share the burden.',
        },
      },
      { say: 'The ethics: run the numbers before the decision, not after. An analysis written to justify a choice already made is advocacy dressed as math.' },
      {
        check: {
          ask: 'Your manager says the agency head prefers option C and asks you to raise its benefits estimate. What do you do?',
          replies: ['Raise the estimate quietly', 'Keep the honest estimate, show it to the manager, and note any real uncertainty', 'Delete option C from the report', 'Resign at once without speaking'],
          right: 1,
          why: 'Show your numbers and your uncertainty honestly; if C has real benefits you missed, add them with evidence. Changing numbers to fit a choice breaks the work’s whole point.',
        },
      },
      { say: 'Public comment follows. Anyone may comment on a proposed federal rule at regulations.gov, and agencies must respond to significant comments.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a regulatory analysis looks at three or more options, and not only the one proposed.',
          look: ['options', 'net benefit', 'compare', 'stricter'],
          model: 'One option alone cannot show it is the best choice. Comparing looser and stricter ones, and the gain of each step, shows where net benefits peak, so the rule is neither too weak nor too costly.',
        },
      },
      { say: 'Next time: after a program runs, how do we know it worked?' },
    ],
    recap: [
      'A regulatory impact analysis names the failure, sets a baseline, compares at least three options and reports costs and benefits in present value.',
      'Choose by net benefit, and check each step up: a stricter option must add more benefit than cost.',
      'Report who pays and who gains, and list benefits that could not be counted in dollars.',
      'Run the analysis honestly before the decision; anyone may comment on proposed federal rules at regulations.gov.',
    ],
    words: [
      { term: 'regulatory impact analysis', means: 'a study of a rule’s costs, benefits and effects before it is adopted' },
      { term: 'Circular A-4', means: 'the White House budget office’s guide to how federal agencies analyze rules' },
      { term: 'incremental analysis', means: 'comparing the extra costs and benefits of each step from one option to the next' },
      { term: 'distributional analysis', means: 'showing which groups bear the costs and which gain the benefits' },
      { term: 'public comment', means: 'the period when anyone may write to an agency about a proposed rule' },
    ],
    homework: {
      deed: 'Find a proposed rule on regulations.gov and summarize its analysis',
      how: 'Search regulations.gov for a proposed rule open for comment. In its notice, find the section on costs and benefits. Write: the problem it addresses, the options it compares, its estimated costs and benefits, and one thing it could not put in dollars. Six lines.',
      link: 'https://www.regulations.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'econ303-11',
    title: 'On the job: did the program work?',
    minutes: 13,
    goals: [
      'Say why a before-and-after comparison can mislead',
      'Estimate a program’s effect with a comparison group (difference-in-differences)',
      'Name the ethical rules for studying real people',
    ],
    steps: [
      {
        say: 'Today you work for a county that ran a job-training program for two years. The county board asks one question: did it work?',
        board: {
          title: 'ECON 303 · Lesson 11: Did It Work?',
          lines: [
            'Before and after is not enough',
            'Comparison groups and lotteries',
            'Difference-in-differences',
            'Cost per result, and the ethics',
          ],
        },
      },
      { say: 'The tempting answer: employment among participants rose from 60% to 66%. Six points! But the whole economy may have been improving too.' },
      { say: 'The question is always: compared with what? We need a group like the participants who did not get the program. That is the counterfactual.' },
      {
        say: 'The best comparison is a lottery.',
        board: {
          title: 'Ways to find the comparison',
          lines: [
            'Randomized trial: a lottery picks who gets in',
            'Waitlist: those who get it later serve as the comparison',
            'A similar place or group without the program',
            'Weakest: the same people before and after',
            'The question each answers: compared with what?',
          ],
        },
      },
      { say: 'Waitlists are common in real programs: people served next year are much like those served this year, so they make a fair comparison.' },
      { say: 'When there are more applicants than seats, a lottery is fair and gives the cleanest answer. Many real programs are studied this way.' },
      {
        say: 'Without a lottery, difference-in-differences is common.',
        board: {
          title: 'Difference-in-differences',
          lines: [
            'Program county: 60% → 66% employed (+6)',
            'Similar county, no program: 58% → 61% (+3)',
            'Effect ≈ 6 − 3 = 3 percentage points',
            'Assumes both would have moved alike without it',
            'Check: did they move alike in earlier years?',
          ],
        },
      },
      {
        solve: {
          title: 'Your difference-in-differences',
          prompt: 'A town starts a free bus pass for job seekers. Its job-finding rate goes from 40% to 52%. A similar town without the pass goes from 41% to 46%. What is the estimated effect, in percentage points?',
          answer: 7,
          unit: 'points',
          hints: [
            'Program town change: 52 − 40.',
            'Comparison change: 46 − 41. Subtract the two changes.',
          ],
          solution: 'Program town: +12 points. Comparison town: +5 points. Effect ≈ 12 − 5 = 7 percentage points, assuming the towns would have moved alike without the pass.',
          after: 'Seven, not twelve. Five of the twelve points would have come anyway.',
        },
      },
      {
        check: {
          ask: 'Volunteers for a program found jobs faster than non-volunteers. Why might this overstate the program’s effect?',
          replies: ['Volunteers may be more motivated to begin with', 'Volunteers always lie on surveys', 'The program was too cheap', 'It cannot overstate it'],
          right: 0,
          why: 'This is selection bias: the people who sign up may differ from those who do not, so part of the gap would exist without the program. A lottery among volunteers fixes it.',
        },
      },
      { say: 'Always check the parallel trends: if the two counties moved together for years before the program, the comparison is more believable.' },
      { say: 'Then cost per result. A board does not only ask “did it work?” It asks “was it worth the money, compared with other uses?”' },
      {
        solve: {
          title: 'Cost per extra job',
          prompt: 'The training program cost $1.2 million and served 2,000 people. Difference-in-differences says it raised employment by 3 percentage points. How many dollars did each extra job cost?',
          answer: 20000,
          unit: 'dollars',
          hints: [
            'Extra jobs = 3% of 2,000 = 60.',
            '1,200,000 ÷ 60.',
          ],
          solution: 'Extra jobs = 0.03 × 2,000 = 60. Cost per extra job = 1,200,000 ÷ 60 = $20,000. Compare that with the extra earnings those jobs bring over several years.',
          after: 'Twenty thousand per job. Whether that is good depends on what those jobs pay, and for how long.',
        },
      },
      { say: 'Your tools: the county’s records, state wage records matched securely, and a spreadsheet or a statistics program such as R or Stata.' },
      {
        say: 'Studying real people has rules.',
        board: {
          title: 'Ethics of evaluation',
          lines: [
            'Informed consent where people are studied directly',
            'Review by an ethics board (IRB) for research',
            'Protect personal data: least access, no names in reports',
            'Report results whether or not they flatter the program',
          ],
        },
      },
      {
        check: {
          ask: 'The program’s director asks you to leave out a year when results were poor. What is the right answer?',
          replies: ['Leave it out to keep funding', 'Report every year, and explain anything unusual about the poor one', 'Average it with a made-up good year', 'Delete the data'],
          right: 1,
          why: 'Dropping inconvenient results is cherry-picking and misleads the board. Report it all, and if that year was unusual, say why with evidence.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a county board member why “employment rose 6 points” does not prove the program worked.',
          look: ['compared', 'economy', 'comparison', 'anyway'],
          model: 'Employment may have risen for everyone because the economy improved. We need to compare with similar people who did not get the program. If they rose 3 points, the program’s effect is about 3.',
        },
      },
      { say: 'Next time: telling all this to a city council, in writing and out loud.' },
    ],
    recap: [
      'Before and after is not enough: the question is always compared with what.',
      'A lottery gives the cleanest comparison; difference-in-differences subtracts a similar group’s change.',
      'Report cost per result, and compare it with the value of the result.',
      'Studying people needs consent, ethics review, protected data and honest reporting of every result.',
    ],
    words: [
      { term: 'counterfactual', means: 'what would have happened without the program' },
      { term: 'randomized trial', means: 'a study where chance decides who gets the program' },
      { term: 'difference-in-differences', means: 'a program group’s change minus a comparison group’s change' },
      { term: 'selection bias', means: 'a false effect from comparing groups that differ in who chose to join' },
      { term: 'IRB', means: 'an institutional review board, which reviews research on people for ethics' },
    ],
    homework: {
      deed: 'Find a real program evaluation and name its comparison group',
      how: 'Search for an evaluation of a real public program (try the U.S. Labor Department’s Clearinghouse for Labor Evaluation and Research). Write: the program, the outcome measured, the comparison group, the effect found, and one reason the comparison might be imperfect.',
      link: 'https://clear.dol.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'econ303-12',
    title: 'On the job: briefing the council',
    minutes: 13,
    goals: [
      'Write a policy memo that leads with the answer',
      'Show who bears a tax across incomes in a simple table',
      'Separate facts from values when you present',
    ],
    steps: [
      {
        say: 'Your analysis is only as good as the decision it informs. Today the city council asks you to brief them on a proposed tax on sugary drinks.',
        board: {
          title: 'ECON 303 · Lesson 12: Briefing the Council',
          lines: [
            'The memo: answer first',
            'Who pays, by income',
            'Facts and values, kept apart',
            'Saying it out loud in three minutes',
          ],
        },
      },
      { say: 'Real cities have done this. Philadelphia taxes sweetened drinks 1.5 cents an ounce; Berkeley taxes 1 cent an ounce. Studies of both exist to read.' },
      {
        say: 'A memo has a standard shape.',
        board: {
          title: 'The policy memo',
          lines: [
            'Bottom line first: the answer in two sentences',
            'Background: the problem and the proposal',
            'Analysis: revenue, who pays, effects on health and sales',
            'Options and trade-offs',
            'One page if you can; numbers in a table',
          ],
        },
      },
      { say: 'Council members read the top and maybe the table. Put what they must know in the first two sentences. People call it BLUF: bottom line up front.' },
      { say: 'Now who pays. Sugary-drink spending does not rise much with income, so the tax takes a bigger share of a poorer family’s income. That is regressive.' },
      {
        say: 'A distribution table shows it.',
        board: {
          title: 'Who pays, by income (made-up figures)',
          lines: [
            'Income $20,000: pays $60 a year → 0.30% of income',
            'Income $60,000: pays $75 → 0.13%',
            'Income $150,000: pays $90 → 0.06%',
            'Share of income falls as income rises: regressive',
            'Note: spending the revenue can change the picture',
          ],
        },
      },
      {
        solve: {
          title: 'Share of income',
          prompt: 'A household earning $40,000 buys 3,200 ounces of taxed drinks a year. The tax is 1.5 cents an ounce, and buyers bear all of it. What percent of its income does the household pay in this tax?',
          answer: 0.12,
          tolerance: 0.002,
          unit: '%',
          hints: [
            'Tax paid = 3,200 × $0.015 = $48.',
            '48 ÷ 40,000, times 100.',
          ],
          solution: 'Tax = 3,200 × 0.015 = $48. Share = 48 ÷ 40,000 = 0.0012, or 0.12% of income.',
          after: '0.12%. Small, but larger than a richer family’s share. Both facts belong in the memo.',
        },
      },
      {
        check: {
          ask: 'The revenue will fund free pre-K, used mostly by lower-income families. How should the memo treat this?',
          replies: ['Ignore it: only the tax matters', 'Show the tax and the spending side by side, since both change who gains', 'Call the tax progressive', 'Leave out the regressivity'],
          right: 1,
          why: 'A tax that is regressive alone can fund spending that helps lower-income families more. The honest picture shows both sides, so the council sees the whole package.',
        },
      },
      { say: 'Keep facts and values apart. “The tax takes 0.3% of a poor family’s income” is a fact. “That burden is acceptable for better health” is a value.' },
      { say: 'Your job is the facts, said clearly, with how sure you are. The council weighs the values. Saying which is which earns trust from all sides.' },
      {
        check: {
          ask: 'Which sentence belongs in a nonpartisan analyst’s memo?',
          replies: ['“This tax is an unfair attack on working families.”', '“The tax takes a larger share of income from lower-income households.”', '“Every good council should pass this tax.”', '“Soda drinkers deserve to pay more.”'],
          right: 1,
          why: 'It states a measurable fact without judging it. The others are opinions: fine for a council member, not for the analyst.',
        },
      },
      {
        say: 'Then you speak. A council gives you three minutes.',
        board: {
          title: 'Three minutes at the podium',
          lines: [
            'One sentence: the bottom line',
            'Three numbers, no more',
            'One trade-off said plainly',
            'What is uncertain',
            'Stop, and take questions',
          ],
        },
      },
      { say: 'Bring the table on paper. Council members ask about their own neighborhoods, and a printed table answers faster than you can.' },
      { say: 'When asked “should we pass it?” you can say: “That is your call. Here is what it would do.” Then give the facts again in one sentence.' },
      {
        code: {
          title: 'The memo’s bottom line',
          kind: 'write',
          prompt: 'Write the first paragraph of the memo: the bottom line on the proposed drinks tax in three or four sentences. Give the revenue, who bears it, and one uncertainty. Take no side.',
          starter: 'This tax is a terrible idea that everyone will hate.',
          tests: [
            { name: 'About 45 to 120 words', words: [45, 120] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives a revenue figure', uses: '\\$\\s?\\d', flags: '' },
            { name: 'Says who bears it', uses: 'regressive|share of income|lower-income|low-income', flags: 'i' },
            { name: 'Names an uncertainty', uses: 'uncertain|may|could|range|estimate', flags: 'i' },
            { name: 'Takes no side', lacks: 'terrible|great idea|should pass|should reject|unfair', flags: 'i' },
          ],
          hints: [
            'Start with the revenue and a range.',
            'Then who bears it, and one thing that is not yet known, such as how much buyers will shop outside the city.',
          ],
          solution: 'A 1.5-cent-per-ounce tax on sweetened drinks would raise an estimated $8 million a year, within a range of $6 million to $9 million. Most of the tax would be paid by buyers, and it would take a larger share of income from lower-income households. How much revenue holds up depends on how many shoppers buy drinks outside the city, which is uncertain. If the revenue funds pre-K, much of the benefit would go to lower-income families.',
          review: 'Look for: the answer first, a number with a range, the regressive finding stated as fact, an uncertainty, and no advocacy.',
          after: 'Answer first, a range, a fact about burden, an honest unknown. A council member can act on that.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: one fact and one value about the drinks tax, and why an analyst keeps them apart.',
          example: 'Fact: it takes a larger share from poorer families. Value: whether that is worth the health gains. The council weighs values; I give facts.',
        },
      },
      { say: 'That ends On the Job. Next unit is yours: one real policy, from your own town, analyzed start to finish.' },
    ],
    recap: [
      'A policy memo leads with the bottom line, then background, analysis, options and trade-offs, ideally on one page.',
      'A distribution table shows the tax as a share of income across incomes; a falling share is regressive.',
      'Show the spending side with the tax side, and state facts apart from values.',
      'At the podium: one bottom line, three numbers, one trade-off, the uncertainty, then questions.',
    ],
    words: [
      { term: 'policy memo', means: 'a short document that gives decision-makers an analysis and options' },
      { term: 'BLUF', means: 'bottom line up front: the answer in the first sentences' },
      { term: 'regressive', means: 'taking a larger share of income from lower-income people' },
      { term: 'progressive', means: 'taking a larger share of income from higher-income people' },
      { term: 'distribution table', means: 'a table showing a tax or benefit’s effect at different income levels' },
    ],
    homework: {
      deed: 'Write a one-page memo on a tax or fee in the news',
      how: 'Pick a tax or fee change in the news, in your city, state or the nation. Write a one-page memo: bottom line first (two sentences), background, who pays, one trade-off, one uncertainty. Take no side. Read it aloud and time it: can you say the bottom line in 20 seconds?',
    },
  },

  // ═══════════════════════════════════════════ Unit 4 · Your Project (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'econ303-13',
    title: 'Project plan: choose one real local policy',
    minutes: 13,
    goals: [
      'Choose one real tax, fee or program where you live',
      'Turn it into five questions this class has taught you to answer',
      'Scope the project to four short sittings and set up its folder',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, carried through four lessons: a policy brief on one real tax, fee or program where you live. Yours to keep and show.',
        board: {
          title: 'Your Project: A Local Policy Brief',
          lines: [
            'One real policy in your city, county or state',
            'Analyzed with the tools of this class',
            'Four sittings: plan, do, check, finish',
            'Today: plan',
          ],
        },
      },
      {
        say: 'A policy brief answers five questions. Each one is a lesson you have already had.',
        board: {
          title: 'The five questions',
          lines: [
            '1. What problem does it address? (market failure, need)',
            '2. Who really pays? (incidence)',
            '3. What does it cost and gain? (a rough cost-benefit)',
            '4. Who gains, and how does it change behavior?',
            '5. Bottom line, and how sure are you?',
          ],
        },
      },
      { say: 'Choose something real and small: a bag fee, a bottle deposit, a local sales tax rate, a transit fare, a hotel tax, a property tax levy on the ballot.' },
      { say: 'Or a program: a summer jobs program, a utility bill discount, a school meals program, a first-time homebuyer grant. One, not a whole budget.' },
      {
        check: {
          ask: 'Which is the best topic for a four-sitting brief?',
          replies: ['The whole federal tax code', 'Your city’s 10-cent fee on paper bags', 'Whether government is too big', 'Every tax in your state'],
          right: 1,
          why: 'A single local fee has one rule, one revenue line and findable numbers. The others are far too broad to finish, or are questions of values that data cannot settle.',
        },
      },
      { say: 'Pick one you can find numbers for. Your city or county posts its budget online; your state revenue department posts tax collections.' },
      { say: 'Ballot measures often come with an official fiscal analysis. Those are gold: someone paid has already estimated the cost.' },
      {
        say: 'Then write one question you most want answered.',
        board: {
          title: 'A good project question',
          lines: [
            'Names the policy and a number to find',
            'Can be answered from public data',
            'Weak: “Is the bag fee good?”',
            'Strong: “Who pays the bag fee, and what does it raise?”',
          ],
        },
      },
      {
        check: {
          ask: 'A plan’s question reads, “Are taxes fair?” What is the main problem?',
          replies: ['Nothing: it is a fine question', 'It names no policy and no number, and fairness is a value, not a fact', 'It is too short to count', 'It uses the word taxes'],
          right: 1,
          why: 'A brief needs a specific policy and something you can measure. You can show who pays; whether that is fair is the reader’s judgment.',
        },
      },
      { say: 'Scope it to four sittings of about thirty-five minutes. A small brief finished beats a large one abandoned. Put extra ideas on a “next time” list.' },
      {
        solve: {
          title: 'Fit the plan to the time',
          prompt: 'You have four sittings of 35 minutes each. Your task list has tasks of about 30 minutes. How many whole tasks fit?',
          answer: 4,
          unit: 'tasks',
          hints: [
            'Total time: 4 × 35 minutes.',
            '140 ÷ 30 is a little over 4. Only whole tasks count.',
          ],
          solution: '4 × 35 = 140 minutes. 140 ÷ 30 ≈ 4.7, so 4 whole tasks fit. Pick the four that answer your question: gather numbers, estimate revenue and incidence, check, write.',
          after: 'Four. One task per sitting, with a little slack. Slack is not waste; something always takes longer.',
        },
      },
      {
        say: 'Set up the folder now. It saves hours later.',
        board: {
          title: 'Your project folder',
          lines: [
            'A document: the brief',
            'A spreadsheet: numbers, revenue, incidence, cost-benefit',
            'A sources page: link, what it says, date you read it',
            'A dated copy saved each sitting',
          ],
        },
      },
      { say: 'Name the file plainly, with the policy and the date, so you and anyone you share it with can find the latest copy.' },
      { say: 'Write down every number’s source the moment you find it. Hunting for a source twice is the most common time sink in real policy work.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan in a short paragraph: the policy and where it applies, your question, where you will find the numbers, and what you will deliver.',
          starter: 'I will study taxes.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names a place', uses: 'city|county|state|town', flags: 'i' },
            { name: 'States a question', uses: 'question', flags: 'i' },
            { name: 'Names a source', uses: 'budget|revenue department|fiscal|report|website|data', flags: 'i' },
            { name: 'Says what you will deliver', uses: 'brief|memo', flags: 'i' },
          ],
          hints: [
            'Begin with the policy and the city, county or state it applies in.',
            'Then your question, the sources you will use, and the two-page brief you will deliver.',
          ],
          solution: 'My policy is my city’s 10-cent fee on paper and plastic bags at stores. My question is who really pays the fee and how much money it raises each year. I will use the city budget, the city’s report on the fee, and news coverage for the numbers. I will deliver a two-page policy brief with a table, in four sittings.',
          review: 'Look for: one specific policy and its place, one measurable question, named public sources, and a deliverable that fits four sittings.',
          after: 'A plan like that can be finished. Put it at the top of your folder.',
        },
      },
      {
        note: {
          prompt: 'In your own words: your policy, your question, and why it is small enough to finish in four sittings.',
          example: 'The bag fee. Who pays and what it raises. One rule, one revenue line, and the city publishes both.',
        },
      },
      { say: 'Next time you do the work: gather the numbers and run them through the tools of this class.' },
    ],
    recap: [
      'The brief answers five questions: the problem, who pays, cost and gain, who gains and how behavior changes, and the bottom line.',
      'Choose one real, small policy you can find numbers for: budgets, revenue reports and ballot fiscal analyses.',
      'Ask a measurable question; leave judgments of fairness to the reader.',
      'Scope to four sittings, and set up a folder with a brief, a spreadsheet, a sources page and dated copies.',
    ],
    words: [
      { term: 'policy brief', means: 'a short document that analyzes one policy for a decision-maker' },
      { term: 'scope', means: 'how much a project covers, and what it leaves out' },
      { term: 'ballot measure', means: 'a law or tax put to voters directly' },
      { term: 'sources page', means: 'a list of where each number came from, with the date it was read' },
    ],
    homework: {
      deed: 'Choose your local policy and write the one-paragraph plan',
      how: '1. Pick one real tax, fee or program where you live. 2. Find one official page about it (city budget, revenue department, ballot analysis) and save the link. 3. Write your question. 4. Make the folder: brief, spreadsheet, sources page. 5. Write the plan paragraph and save it at the top.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'econ303-14',
    title: 'Project work: gather the numbers and run them',
    minutes: 14,
    goals: [
      'Gather the key numbers for your policy from public sources',
      'Estimate its revenue or cost with people’s response included',
      'Work out who bears it and set up a rough cost-benefit',
    ],
    steps: [
      {
        say: 'Today you do the work. By the end your spreadsheet should answer the first four questions, roughly. Rough is fine today; checking is next time.',
        board: {
          title: 'Project, Sitting 2: Do',
          lines: [
            'Gather: the rule, the rate, the base, the revenue',
            'Estimate: revenue or cost, with behavior',
            'Incidence: who really pays',
            'A rough cost-benefit',
          ],
        },
      },
      { say: 'Start with four facts: the exact rule, its rate or amount, what it applies to (the base), and what it raised or cost last year.' },
      { say: 'Use the official number where there is one. A city’s own report beats a news story, and a news story beats a guess.' },
      { say: 'If the official revenue is published, use it, and note the year. If not, build it: rate times base, then adjust for behavior as in Lesson 6.' },
      {
        say: 'Our worked example: a bag fee (made-up figures).',
        board: {
          title: 'The bag fee (made-up figures)',
          lines: [
            'Fee: 10 cents a bag; city keeps all of it',
            'Bags used before the fee: 20 million a year',
            'Studies of bag fees find large drops in use',
            'Assume use falls 60%: 8 million bags',
            'Revenue: 8 million × $0.10 = $800,000',
          ],
        },
      },
      {
        solve: {
          title: 'Revenue with behavior',
          prompt: 'A city with a 5-cent bag fee used 30 million bags a year before it. After the fee, use falls 70%. The city keeps the whole fee. How many dollars a year does it raise?',
          answer: 450000,
          unit: 'dollars',
          hints: [
            'Bags after the fee: 30 million × 0.30 = 9 million.',
            '9,000,000 × $0.05.',
          ],
          solution: 'After a 70% drop, 30% of bags remain: 9 million. Revenue = 9,000,000 × 0.05 = $450,000. The static guess, 30 million × 0.05 = $1.5 million, would be more than three times too high.',
          after: '$450,000. For a fee meant to change behavior, a big drop in use is the policy working, not failing.',
        },
      },
      { say: 'Notice the twist. A bag fee aims to cut use, so the less it raises, the more it worked. Say which goal your policy has before judging its revenue.' },
      {
        check: {
          ask: 'Your city’s bag fee raised far less than its first forecast. What is the first thing to check before calling it a failure?',
          replies: ['Whether the fee’s goal was revenue or fewer bags', 'Whether the mayor likes it', 'Whether revenue rose in other cities', 'Nothing: low revenue means failure'],
          right: 0,
          why: 'A fee meant to change behavior raises less as it succeeds. Judge it by its goal. If the goal was fewer bags, low revenue may be good news.',
        },
      },
      {
        say: 'Next, who pays, using Lesson 6.',
        board: {
          title: 'Incidence for your policy',
          lines: [
            'Who sends the money? (the law)',
            'Who can switch away easily? (elasticity)',
            'Buyers’ share = Es ÷ (Es + |Ed|)',
            'If no elasticities are published, give a range',
            'Then: share of income across incomes (Lesson 12)',
          ],
        },
      },
      {
        lab: {
          title: 'Rough incidence for your own policy',
          at: 1,
          intro: 'Come to the board with your policy. Lena will help you place it on the chart: how easily buyers and sellers can each walk away.',
          steps: [
            {
              do: 'Name the buyers and sellers',
              see: 'For a bag fee: shoppers buy bags; stores sell them. For a hotel tax: travelers and hotels. Write yours on the board.',
            },
            {
              do: 'Judge who can switch',
              ask: 'Shoppers can bring their own bags; stores must charge the fee by law. Who bears the fee?',
              replies: ['Mostly stores', 'Shoppers who still take bags', 'Neither'],
              right: 1,
              why: 'The fee is set by law and passed straight on. Shoppers who keep taking bags pay it; those who bring their own avoid it. That avoidance is the point.',
            },
            {
              do: 'Write a range, not a point',
              see: 'Where no study gives elasticities, write “buyers bear most, likely 70–100%” and cite why. An honest range beats a false decimal.',
            },
          ],
          record: 'For your own policy: who sends the money, who really pays, and why?',
          after: 'That is a defensible incidence finding. Put it in your spreadsheet with its reasoning.',
        },
      },
      { say: 'Then a rough cost-benefit from Lessons 3 and 7. List costs and benefits, mark transfers, count nothing twice, and discount anything over years.' },
      { say: 'Some items will not have dollars: litter cleared, a cleaner creek, time spent at a checkout. List them anyway, with a word on which way they point.' },
      {
        check: {
          ask: 'In your bag-fee cost-benefit, how should the $800,000 the city collects be treated?',
          replies: ['As a benefit to society', 'As a cost to society', 'As a transfer from shoppers to the city; what it funds may be a benefit', 'As a sunk cost'],
          right: 2,
          why: 'The fee moves money from shoppers to the city; that alone is a transfer and cancels out. What the city does with it, and the drop in litter, are where real gains appear.',
        },
      },
      {
        say: 'Lay out the spreadsheet so a stranger can follow it.',
        board: {
          title: 'A sheet anyone can check',
          lines: [
            'Inputs at the top, each with its source',
            'Formulas below, never typed-in results',
            'One row for each assumption you changed',
            'Results in one labeled box',
          ],
        },
      },
      { say: 'Keep inputs apart from formulas. Next time you will change one input and watch every result move, which is the whole point of the check.' },
      { say: 'Save a dated copy at the end. If something breaks next time, you will be glad of it.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'For your project: the revenue or cost you estimated, who you found bears it, and the biggest number you are least sure of.',
          example: 'About $800,000 a year; shoppers who keep taking bags bear it; least sure of the 60% drop in bag use.',
        },
      },
      { say: 'Next time: check it all and make it better, as a reviewer would.' },
    ],
    recap: [
      'Gather four facts first: the rule, the rate, the base, and last year’s revenue or cost, each with its source.',
      'Estimate revenue with people’s response; for a fee meant to change behavior, less revenue can mean success.',
      'Find who pays from who can switch away; give a range when elasticities are not published.',
      'A rough cost-benefit marks transfers, counts nothing twice, and lists the benefits that have no dollar figure.',
    ],
    words: [
      { term: 'tax base', means: 'what a tax applies to, such as bags sold or hotel nights' },
      { term: 'pass-through', means: 'how much of a tax or fee shows up in the price buyers pay' },
      { term: 'corrective tax', means: 'a tax meant mainly to change behavior, not to raise money' },
      { term: 'point estimate', means: 'a single best-guess number, as against a range' },
    ],
    homework: {
      deed: 'Fill your project spreadsheet: revenue, who pays, costs and benefits',
      how: '1. Put the rule, rate, base and last year’s revenue in your sheet, each with its source. 2. Estimate revenue with behavior. 3. Write who pays, with a range and the reason. 4. List costs and benefits, marking transfers and items with no dollar figure. 5. Save a dated copy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'econ303-15',
    title: 'Project check: test it, find the holes, fix them',
    minutes: 13,
    goals: [
      'Test your result with a sensitivity range',
      'Check every key number against a second source',
      'Find the strongest argument against your finding and answer it',
    ],
    steps: [
      {
        say: 'Today you are your own reviewer. In real offices nothing goes out until someone has tried to break it. Today you try to break yours.',
        board: {
          title: 'Project, Sitting 3: Check and Improve',
          lines: [
            'Sensitivity: low, central, high',
            'Sources: a second one for every key number',
            'The strongest objection, and your answer',
            'A reader, and a fix list',
          ],
        },
      },
      { say: 'First, sensitivity. Find the number you were least sure of in the last sitting. Run your result with a low value and a high one.' },
      {
        say: 'For the bag fee, the drop in use is the soft number.',
        board: {
          title: 'Sensitivity: the drop in bag use',
          lines: [
            '20 million bags before; fee 10 cents',
            'Drop 40%: 12 million bags → $1,200,000',
            'Drop 60% (central): 8 million → $800,000',
            'Drop 80%: 4 million → $400,000',
            'Report all three; say which is likeliest and why',
          ],
        },
      },
      {
        solve: {
          title: 'The low end',
          prompt: 'Your city’s bag fee is 10 cents and 25 million bags were used before it. Your central guess is a 60% drop in use. A reviewer asks for the revenue if the drop is 80%. How many dollars?',
          answer: 500000,
          unit: 'dollars',
          hints: [
            'An 80% drop leaves 20% of 25 million bags.',
            '5,000,000 × $0.10.',
          ],
          solution: '25 million × 0.20 = 5 million bags. Revenue = 5,000,000 × 0.10 = $500,000. At the central 60% drop it would be 10 million bags and $1,000,000. Report the range.',
          after: '$500,000. If your bottom line holds across the range, say so. If it flips, that is your most important finding.',
        },
      },
      {
        check: {
          ask: 'Your recommendation holds at the central estimate but reverses at the low end of a reasonable range. What should the brief say?',
          replies: ['Report only the central estimate', 'Say plainly that the result depends on that number, and what would settle it', 'Drop the low end as an outlier', 'Pick the end that supports your view'],
          right: 1,
          why: 'A result that flips within a reasonable range is uncertain, and the reader must know. Saying what data would settle it turns a weakness into a useful next step.',
        },
      },
      { say: 'In a spreadsheet this is quick: change the one input cell and copy each result into a small table of low, central and high.' },
      { say: 'Second, sources. Every key number needs a second source, or a clear reason none exists. News stories often round or misquote; the official page rules.' },
      { say: 'Check the year too. A tax rate changed last spring, or a budget figure from three years ago, is the most common error in a first draft.' },
      {
        say: 'Third, the strongest objection. Write the best case against your finding, as its smartest critic would.',
        board: {
          title: 'Finding the holes',
          lines: [
            'Is anything counted twice, or a transfer counted?',
            'Did I mix up who sends the money with who pays?',
            'Would a critic say my comparison is unfair?',
            'Did I leave out a group that bears a cost?',
            'Could the cause be something else?',
          ],
        },
      },
      {
        check: {
          ask: 'Your brief says litter fell 40% after the bag fee began. A critic says the city also added street sweeping that year. What is the critic pointing to?',
          replies: ['A transfer', 'Another possible cause, so the fee’s effect may be smaller', 'A sunk cost', 'A rounding error'],
          right: 1,
          why: 'If sweeping changed at the same time, the 40% drop mixes both effects. Answer it with a comparison, as in Lesson 11, or say the effect is an upper bound.',
        },
      },
      { say: 'Answer the objection in the brief itself. A critic who finds you already dealt with it has less to say, and readers notice.' },
      { say: 'Fourth, a reader. Give your draft to someone who is not an economist. Ask them to say the bottom line back to you. If they cannot, rewrite the top.' },
      {
        say: 'Then make a fix list.',
        board: {
          title: 'The fix list',
          lines: [
            '1. Anything that changes the answer',
            '2. Anything a reader misunderstood',
            '3. Numbers missing a source or a year',
            '4. Wording and layout, last',
          ],
        },
      },
      { say: 'Then make a fix list, most important first, and work down it. You will not fix everything. Fix what changes the answer or confuses the reader.' },
      {
        code: {
          title: 'What could make me wrong',
          kind: 'write',
          prompt: 'Write a short “What could change this finding” paragraph for your brief: the number you are least sure of, the range you tested, and what would settle it.',
          starter: 'I am definitely right.',
          tests: [
            { name: 'About 45 to 120 words', words: [45, 120] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the uncertain number', uses: 'least sure|uncertain|unsure|depends', flags: 'i' },
            { name: 'Gives the range tested', uses: '\\d+%|\\$\\s?\\d', flags: '' },
            { name: 'Says what would settle it', uses: 'settle|data|study|count|survey', flags: 'i' },
            { name: 'No false certainty', lacks: 'definitely|certainly right|no doubt', flags: 'i' },
          ],
          hints: [
            'Name the one number your result leans on most.',
            'Give the low and high values you tried, what each gives, and what data would pin it down.',
          ],
          solution: 'The number I am least sure of is how much bag use fell after the fee. I tested drops from 40% to 80%, which give revenue between $400,000 and $1.2 million a year. The finding that shoppers who keep taking bags bear the fee holds across that range. A count of bags sold at a sample of stores, which the city could request, would settle the revenue figure.',
          review: 'Look for: the one key uncertain number, a range with figures, whether the finding holds across it, and a concrete way to settle it.',
          after: 'Honest and useful. Readers trust a brief more when it shows where it could be wrong.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why showing a range and the strongest objection makes a policy brief more convincing, not less.',
          look: ['range', 'uncertain', 'trust', 'objection'],
          model: 'Readers know every estimate is uncertain. Showing the range and answering the best objection proves you tested the work, so they can trust the parts that hold and see what still needs data.',
        },
      },
      { say: 'Next time: finish it, show it, and say what it proves you can do.' },
    ],
    recap: [
      'Test the result with low, central and high values of the number you are least sure of; say plainly if the answer flips.',
      'Give every key number a second source and check its year; the official page outranks a news story.',
      'Write the strongest objection yourself and answer it, with a comparison where you can.',
      'Have a non-economist say your bottom line back, then fix what changes the answer or confuses the reader.',
    ],
    words: [
      { term: 'sensitivity analysis', means: 'rerunning a result with different values of an uncertain input' },
      { term: 'upper bound', means: 'the largest an effect could reasonably be' },
      { term: 'confounder', means: 'another cause that changed at the same time and can be mistaken for the effect' },
      { term: 'fix list', means: 'the changes a draft needs, most important first' },
    ],
    homework: {
      deed: 'Test your brief: sensitivity, second sources, one reader',
      how: '1. Run your key number low, central and high in the sheet. 2. Find a second source for each key number, and check its year. 3. Write the strongest objection and your answer. 4. Give the draft to one person and ask them to say the bottom line back. 5. Make and work a fix list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'econ303-16',
    title: 'Project finish: show your brief and name the skill',
    minutes: 13,
    goals: [
      'Finish a two-page policy brief that leads with its answer',
      'Share it with a real reader in a fitting way',
      'Describe the project on a résumé and in an interview, and plan what next',
    ],
    steps: [
      {
        say: 'Last sitting. You finish the brief, show it to someone real, and learn to say in one line what it proves you can do.',
        board: {
          title: 'Project, Sitting 4: Finish and Show',
          lines: [
            'The final shape: two pages, answer first',
            'Share it with a real reader',
            'One line for a résumé',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the final shape.',
        board: {
          title: 'Your brief, two pages',
          lines: [
            'Bottom line: two sentences',
            'The policy and the problem it addresses',
            'Revenue or cost, with its range',
            'Who pays and who gains: a small table',
            'What could change this, and your sources',
          ],
        },
      },
      { say: 'Read the bottom line alone. Does it answer your question from Lesson 13? If not, rewrite it before anything else.' },
      { say: 'One table, not five. A reader remembers one table: who pays and who gains, or the low, central and high estimates.' },
      {
        check: {
          ask: 'Your brief is four pages and the council asked for two. What do you cut first?',
          replies: ['The bottom line', 'Background a reader already knows, and detail that does not change the answer', 'The range and its uncertainty', 'The sources'],
          right: 1,
          why: 'Keep the answer, the range and the sources. Cut what readers know and what does not change the finding. Move the deep detail to an appendix if you must keep it.',
        },
      },
      { say: 'Now show it. Share it with a teacher, a friend who follows local news, or someone who works in local government and might find it useful.' },
      { say: 'If the policy is before your council or on a ballot, you may submit a public comment. That is your right, and your brief can be the basis.' },
      { say: 'If you do, keep the analyst’s habits even when you add your own view: label the facts and your opinion separately, and cite your sources.' },
      {
        say: 'Then name it on a résumé.',
        board: {
          title: 'Saying what you did',
          lines: [
            'Verb + what + with what + result',
            '“Analyzed my city’s bag fee: estimated revenue',
            '  under three scenarios, identified who bears it,',
            '  and wrote a two-page brief for a council member.”',
            'In an interview: situation, task, action, result',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line best shows this project?',
          replies: ['“Interested in economics.”', '“Wrote a two-page brief on my county’s hotel tax: revenue in three cases, who bears it.”', '“Did a project.”', '“Expert in all public policy.”'],
          right: 1,
          why: 'It names the work, the method and the product, and claims nothing it cannot back up. Vague lines say nothing; inflated ones fall apart in an interview.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Have one thing you would do differently ready.' },
      {
        say: 'Where this leads.',
        board: {
          title: 'What to learn next, and where this work is done',
          lines: [
            'Next classes: econometrics, for cause and effect',
            'Spreadsheet skill, then R, Python or Stata',
            'Jobs: budget, policy and program analysts',
            'Places: state fiscal offices, CBO, GAO, city budget offices',
            'Think tanks and nonprofits across the spectrum',
          ],
        },
      },
      { say: 'Public jobs are posted on USAJOBS for the federal government, and on state and city job sites. Many start with exactly this kind of writing sample.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé or portfolio describing this project: the policy, what you estimated, and what you produced.',
          starter: 'Did a project.',
          tests: [
            { name: 'About 20 to 60 words', words: [20, 60] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Begins with a strong verb', uses: '^\\s*(Analyzed|Estimated|Wrote|Built|Evaluated|Researched|Assessed)', flags: 'i' },
            { name: 'Names what you estimated', uses: 'revenue|cost|incidence|who bears|who pays|benefit', flags: 'i' },
            { name: 'Names what you produced', uses: 'brief|memo|report', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Analyzed, Estimated, Wrote.',
            'Name the policy, the estimate (revenue, who pays), and the brief you produced.',
          ],
          solution: 'Analyzed my city’s 10-cent bag fee: estimated its annual revenue under three scenarios and identified who bears it, then wrote a two-page policy brief with sources.',
          review: 'Look for: a strong opening verb, the specific policy, the methods used, and a concrete product, with no inflated claims.',
          after: 'Specific and true. That line can open a conversation in an interview.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what your brief found, who you showed it to, and one thing you would do differently next time.',
          example: 'Shoppers who keep taking bags bear the fee; it raises about $800,000. Showed it to my teacher. Next time: a store count.',
        },
      },
      { say: 'That completes ECON 303. You can now take any tax or program in the news and ask: what fails, who pays, what it costs, who gains. That is the job.' },
    ],
    recap: [
      'A finished brief fits two pages: bottom line first, the problem, the estimate with its range, a who-pays table, what could change it, and sources.',
      'Share it with a real reader; a public comment is your right, with facts and opinion labeled apart.',
      'On a résumé: a strong verb, the policy, the method and the product. In an interview: situation, task, action, result.',
      'Next: econometrics and data tools; the work is done in fiscal offices, CBO, GAO, city budget offices and think tanks.',
    ],
    words: [
      { term: 'appendix', means: 'extra detail placed after the main text, for readers who want it' },
      { term: 'writing sample', means: 'a piece of your own work an employer asks to see' },
      { term: 'GAO', means: 'the Government Accountability Office, which audits and evaluates federal programs for Congress' },
      { term: 'think tank', means: 'an organization that researches and writes about policy' },
    ],
    homework: {
      deed: 'Finish your two-page brief and share it with one real reader',
      how: '1. Cut the brief to two pages, bottom line first, with one table and your sources. 2. Save it as a PDF in your folder. 3. Send it to one real reader and ask for one comment. 4. Write your résumé line and add it to your résumé or portfolio. 5. Note one thing to learn next.',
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
  {
    ask: 'Plant A’s marginal cost of cutting pollution is 2q and plant B’s is 6q. Together they must cut 40 tons. How do they split it at the lowest total cost?',
    replies: ['A cuts 30, B cuts 10', 'Each cuts 20', 'A cuts 10, B cuts 30', 'A cuts all 40'],
    right: 0,
    why: 'Cheapest is where the last tons cost the same: 2qA = 6qB with qA + qB = 40 gives A 30 and B 10, both at $60 a ton. Permits would trade at $60.',
  },
  {
    ask: 'A $1 tax per unit. Demand elasticity is −0.5 and supply elasticity is 1.5. How much of the dollar do buyers bear?',
    replies: ['25 cents', '75 cents', '50 cents', '100 cents'],
    right: 1,
    why: 'Buyers’ share = Es ÷ (Es + |Ed|) = 1.5 ÷ 2.0 = 0.75. Demand is the less elastic side, so buyers bear most of it.',
  },
  {
    ask: 'A $0.10 tax on a $1.00 good, all borne by buyers. Demand elasticity is −2, and 500,000 units sold before the tax. What revenue will it really raise?',
    replies: ['$50,000', '$45,000', '$40,000', '$60,000'],
    right: 2,
    why: 'The price rises 10%, so quantity falls 2 × 10% = 20%, to 400,000. Revenue = 0.10 × 400,000 = $40,000, not the static $50,000.',
  },
  {
    ask: 'A study of a new transit line counts riders’ time saved, the rise in nearby home values, and the fares riders pay as benefits. What is wrong?',
    replies: ['Nothing: all three are benefits', 'Time saved should be left out', 'Benefits should not be discounted', 'Home values double count the time saved, and fares are a transfer'],
    right: 3,
    why: 'Home values largely reflect the time savings already counted, and fares just move money from riders to the agency. Only the time saved is a real benefit here.',
  },
  {
    ask: 'A worker in a benefit phase-out pays 7.65% payroll tax and 10% income tax, and loses 21 cents of one credit and 24 cents of food aid per extra dollar. What is her effective marginal rate?',
    replies: ['17.65%', '62.65%', '45%', '21%'],
    right: 1,
    why: 'Add every rate that takes a share of the next dollar: 7.65 + 10 + 21 + 24 = 62.65%. She keeps about 37 cents.',
  },
  {
    ask: 'A sales tax holiday’s static cost is $12 million. Shoppers move purchases from other weeks into the holiday. How does the real cost compare?',
    replies: ['It is higher, since shifted purchases that would have been taxed now go untaxed', 'It is lower, since people buy less', 'It is exactly $12 million', 'It is zero, since sales rise'],
    right: 0,
    why: 'Purchases moved into the holiday would have paid tax in other weeks. Untaxed now, they add to the state’s loss, so the behavioral cost exceeds the static one.',
  },
  {
    ask: 'Rule options (present value, $ millions): A costs 10 for benefits 25; B costs 30 for 50; C costs 60 for 70. Which should an analysis favor?',
    replies: ['C, since its benefits are largest', 'A, since it is cheapest', 'None, since all cost money', 'B, since it has the highest net benefit and each step up to it pays'],
    right: 3,
    why: 'Net benefits are 15, 20 and 10. B is highest. A to B adds 25 of benefit for 20 of cost; B to C adds only 20 for 30.',
  },
  {
    ask: 'Job-finding in a program town rose from 40% to 52%. In a similar town without it, from 41% to 46%. What is the difference-in-differences estimate?',
    replies: ['12 points', '5 points', '7 points', '11 points'],
    right: 2,
    why: 'Program town +12, comparison town +5. The program’s effect is about 12 − 5 = 7 points, assuming both towns would have moved alike without it.',
  },
  {
    ask: 'Which sentence belongs in a nonpartisan analyst’s policy memo on a drinks tax?',
    replies: ['“The tax takes a larger share of income from lower-income households.”', '“This tax is unfair to working families.”', '“The council should pass it at once.”', '“Soda drinkers deserve to pay more.”'],
    right: 0,
    why: 'It states a measurable fact about who bears the tax. The others are value judgments, which belong to the council, not the analyst.',
  },
  {
    ask: 'Your brief’s answer holds at your central estimate but reverses at the low end of a reasonable range. What should you do?',
    replies: ['Report only the central estimate', 'Drop the low end as an outlier', 'Say plainly the result depends on that number, and what data would settle it', 'Report the end that supports your view'],
    right: 2,
    why: 'A result that flips within a reasonable range is uncertain, and readers must know. Naming the data that would settle it gives them a next step.',
  },
];
