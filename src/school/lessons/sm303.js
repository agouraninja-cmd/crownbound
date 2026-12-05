// SM 303 — Sport Finance & Economics. Professor Rosalind Vanderkellen, the Front
// Office in the Clubhouse (stations: the demonstration table, the planning
// board; the salary cap chart and the stadium model; Priscilla the marketing
// intern). Four lessons: a team's revenue and costs and how salary caps, floors,
// luxury taxes and revenue sharing work; reading a college athletic department
// budget; stadium financing and the economics of public money; and valuing a
// franchise or a sponsorship. U.S. practice; the leagues' rules change with
// every labor agreement and the lessons say so. Every dollar figure in a worked
// example is made up and says so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sm303-1',
    title: 'Revenue, costs and the salary cap',
    minutes: 13,
    goals: [
      'Work out a team’s operating income from its revenue and costs',
      'Tell a hard cap, a soft cap and a luxury tax apart',
      'Calculate a cap from a revenue share and a luxury tax bill',
    ],
    steps: [
      {
        say: 'Welcome to SM 303. By now you know where a team’s money comes from. Today we ask where it goes, and why leagues put a fence around it.',
        board: {
          title: 'SM 303 · Lesson 1: Revenue, Costs, the Cap',
          lines: [
            'A team’s revenue and its costs',
            'Why leagues limit player pay',
            'Hard cap, soft cap, luxury tax',
            'Revenue sharing between rich and small markets',
          ],
        },
      },
      { say: 'A pro team is a business with one odd feature: its biggest customer, the fan, also decides whether the product is any good.' },
      {
        say: 'Start with money in. These are the usual streams. Your SM 101 notes have them; here they are with the names finance people use.',
        board: {
          title: 'Revenue: money in',
          lines: [
            'Gate: tickets, suites, club seats',
            'Media: national and local TV and streaming rights',
            'Sponsorship: jersey, stadium, signage',
            'Merchandise, concessions, parking',
            'Some leagues pool part of it and split it',
          ],
        },
      },
      { say: 'For many big leagues, media rights are the largest single source. That money is often shared among the teams, which matters in a minute.' },
      {
        say: 'Now money out. The big line is the one fans argue about, player pay. But it is not the only one.',
        board: {
          title: 'Costs: money out',
          lines: [
            'Player salaries and benefits',
            'Coaches, scouts, trainers, player development',
            'Stadium: rent or loan payments, upkeep, game-day staff',
            'Marketing, travel, front-office salaries',
          ],
        },
      },
      {
        say: 'Revenue minus costs is operating income. Here is a made-up club. Copy it down; we will reuse the pattern all term.',
        board: {
          title: 'Operating income (made-up club, $ millions)',
          lines: [
            'Revenue            320',
            'Player pay        −190',
            'Everything else    −105',
            'Operating income    25',
            'Margin = 25 ÷ 320 = about 7.8%',
          ],
        },
      },
      { say: 'Notice the margin. Real teams often show small profits, or none, even when the team is worth a fortune. We will see why in Lesson 4.' },
      {
        check: {
          ask: 'A club takes in $210 million. It pays players $120 million and spends $80 million on everything else. What is its operating income?',
          replies: ['$10 million', '$90 million', '$130 million', '$200 million'],
          right: 0,
          why: 'Add the costs: 120 + 80 = 200. Revenue 210 minus costs 200 leaves $10 million. Subtract every cost line, not just salaries.',
        },
      },
      { say: 'Now the problem. A big city team might earn three times what a small town team does. Left alone, the rich teams could buy every star.' },
      { say: 'Fans in the small market stop believing their team can win. Attendance drops, and a league full of one-sided teams is a worse product for everyone.' },
      {
        say: 'So many leagues limit player pay by agreement. These are the three common tools. The exact rules differ by league and change with each labor deal.',
        board: {
          title: 'Three ways to limit payroll',
          lines: [
            'Hard cap: payroll may never pass the line (NFL, NHL)',
            'Soft cap: may pass it using listed exceptions (NBA)',
            'Luxury tax: no cap; pay a tax above a line (MLB)',
            'A floor is the minimum payroll a team must reach',
            'Check the league’s current agreement for details',
          ],
        },
      },
      { say: 'Who writes the rules? Not the owners alone. A collective bargaining agreement, or CBA, is negotiated between the league and the players’ union.' },
      { say: 'In several leagues, the CBA gives players roughly half of a defined measure of league revenue, and the cap is set from it each season.' },
      {
        lab: {
          title: 'Test three payroll rules on one signing',
          at: 0,
          intro: 'Come to the demonstration table and the salary cap chart. We will put the same offer to a club under each rule. All dollars are made up.',
          steps: [
            {
              do: 'Read the chart’s three rows',
              see: 'Row one: a hard cap, payroll may never pass the line. Row two: a soft cap with exceptions. Row three: no cap, but a tax on payroll above a threshold.',
            },
            {
              do: 'Offer a $15M player under a $140M hard cap',
              ask: 'The club’s payroll is $128M. Can it sign him as it stands?',
              replies: ['Yes; $143M is close enough', 'No; it must first shed at least $3M of payroll', 'Yes, if it pays a tax'],
              right: 1,
              why: '128 + 15 = 143, which is $3M over a hard $140M line. A hard cap has no “close enough”; the club must clear $3M first.',
            },
            {
              do: 'Move the club to a tax-only league',
              see: 'Same $143M payroll, a $140M tax threshold, and a rate of $1.50 for every dollar over. The signing is allowed; the bill is figured at season’s end.',
            },
            {
              do: 'Work out the tax',
              ask: 'The payroll is $3M over the threshold. What is the tax at $1.50 per dollar over?',
              replies: ['$3.0M', '$4.5M', '$15M'],
              right: 1,
              why: 'The tax applies only to the amount over the line: 3 × 1.50 = $4.5M. It is not charged on the whole payroll.',
            },
          ],
          record: 'In your own words: why a hard cap says no where a luxury tax says “pay for it.”',
          after: 'Same signing, two rules. A cap limits what a team can do; a tax only makes it cost more.',
        },
      },
      {
        solve: {
          title: 'How big is the cap?',
          prompt: 'League revenue this year is $6.4 billion. Under the labor deal players receive 50% of it, and the cap is that pool split evenly among 32 teams. What is each team’s cap, in millions of dollars?',
          answer: 100,
          unit: 'million dollars',
          accept: ['$100M', '100 million'],
          hints: [
            'First find the players’ pool: 50% of $6.4 billion.',
            '$3.2 billion is $3,200 million. Divide by 32 teams.',
          ],
          solution: 'Pool = 0.50 × $6,400 million = $3,200 million. Per team: 3,200 ÷ 32 = $100 million. A bigger season for the league means a bigger cap next year.',
          after: 'Yes. That link between league revenue and the cap is why a media deal makes front pages in a cap league.',
        },
      },
      {
        say: 'Luxury tax, worked through once so you can copy the pattern.',
        board: {
          title: 'Luxury tax, step by step',
          lines: [
            'Tax = (payroll − threshold) × rate, only if over',
            'Payroll $170M, threshold $150M, rate $1.50',
            'Over the line: 170 − 150 = $20M',
            'Tax: 20 × 1.50 = $30M',
            'Total cost of payroll: 170 + 30 = $200M',
          ],
        },
      },
      {
        solve: {
          title: 'The luxury tax bill',
          prompt: 'A club’s payroll is $164 million. The tax threshold is $150 million and the tax is $2 for every $1 over it. How much tax does the club owe, in millions?',
          answer: 28,
          unit: 'million dollars',
          accept: ['$28M', '28 million'],
          hints: [
            'How far over the threshold is the payroll?',
            '164 − 150 = 14. Multiply that overage, not the whole payroll, by the rate of 2.',
          ],
          solution: 'Overage = 164 − 150 = $14M. Tax = 14 × 2 = $28M. The club’s true cost for the season is 164 + 28 = $192M.',
          after: 'Right. A team has to decide whether a star is worth that second bill, not just the first.',
        },
      },
      { say: 'Last piece: revenue sharing. The NFL, for one, splits its national TV money equally. MLB teams pool part of their local revenue and redistribute it.' },
      {
        check: {
          ask: 'A league adds a luxury tax and sends the tax money to its lowest-payroll teams. What is this mainly doing?',
          replies: ['Cutting the cost of tickets', 'Slowing the richest spenders and helping the small markets', 'Raising the cap', 'Paying the players directly'],
          right: 1,
          why: 'The tax makes heavy spending cost more, and sharing the money helps teams that cannot spend. Both aim at competitive balance.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how a hard cap, a soft cap and a luxury tax each limit payroll differently.',
          example: 'A hard cap is a wall. A soft cap is a wall with doors. A luxury tax has no wall, only a toll on the spending above a line.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the first layer: revenue in, costs out, and the rules that fence payroll. Next time we read a budget that has no profit goal at all.' },
    ],
    recap: [
      'Operating income is revenue minus every cost; margins in pro sport are often small even for valuable teams.',
      'A hard cap is a firm ceiling, a soft cap allows listed exceptions, and a luxury tax charges for payroll over a line.',
      'A tax applies only to the dollars over the threshold, and a cap is often set from a share of league revenue.',
      'Revenue sharing and luxury tax money move some money from big markets to small ones to keep the league balanced.',
    ],
    words: [
      { term: 'operating income', means: 'revenue minus the costs of running the business' },
      { term: 'salary cap', means: 'a league rule limiting what a team may pay its players in total' },
      { term: 'hard cap', means: 'a payroll ceiling a team may not pass' },
      { term: 'soft cap', means: 'a ceiling with exceptions that let a team go over it' },
      { term: 'luxury tax', means: 'a charge on payroll above a threshold' },
      { term: 'payroll floor', means: 'the minimum a team must spend on players' },
      { term: 'revenue sharing', means: 'splitting some league or team revenue among the teams' },
      { term: 'collective bargaining agreement (CBA)', means: 'the labor contract between a league and its players’ union' },
    ],
    homework: {
      deed: 'Look up one league’s payroll rules and a team’s payroll',
      how: 'Pick a pro league you follow. Find its current cap or tax rules in a news explainer or the league’s own pages, and write three sentences: the type of limit, the number, and one exception. Then find one team’s payroll and say how far it is from the line. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sm303-2',
    title: 'Reading an athletic department budget',
    minutes: 13,
    goals: [
      'Sort a department’s budget into earned revenue, subsidy and expenses',
      'Say what each major line is and which are fixed',
      'Work out a share and a budget variance',
    ],
    steps: [
      {
        say: 'Last time was pro sport. Now the world you are standing in: a college athletic department. It has a budget, but its goal is not profit.',
        board: {
          title: 'SM 303 · Lesson 2: The Athletic Budget',
          lines: [
            'A department inside a university',
            'Where the money comes from',
            'Where it goes',
            'Budget versus actual',
          ],
        },
      },
      { say: 'A department is part of a school, usually a nonprofit. Money left over is not the aim. Covering its costs while serving students is.' },
      {
        say: 'Here are the usual revenue lines in a U.S. college department. Not every school has all of them.',
        board: {
          title: 'Revenue lines',
          lines: [
            'Tickets and game-day sales',
            'Conference and media money (your share of the pool)',
            'Donations from boosters and alumni',
            'Sponsorship, licensing and merchandise',
            'Student fees and institutional support from the school',
          ],
        },
      },
      { say: 'Conference money is each school’s share of what the conference earns from media rights and tournaments. Some conferences pay far more.' },
      { say: 'The last line is money the school itself sends: student fees or a transfer from the general budget. That is not earned from sport; it is a subsidy.' },
      {
        check: {
          ask: 'A budget has a line, “Transfer from the university, $2M.” How should you classify it?',
          replies: ['Ticket revenue', 'A sponsorship', 'Institutional support, a subsidy rather than earned revenue', 'A scholarship expense'],
          right: 2,
          why: 'It is money the school gives the department, not money the department earned from fans or partners. Reading it as earned hides how much the school pays.',
        },
      },
      {
        say: 'Now the money out. Expect these lines.',
        board: {
          title: 'Expense lines',
          lines: [
            'Coaches and staff: salaries and benefits',
            'Athletic scholarships (grants-in-aid)',
            'Team travel, meals and lodging',
            'Facilities, game operations, maintenance',
            'Medical, equipment, and administration',
          ],
        },
      },
      { say: 'Scholarships are a real cost: tuition, housing, food. Division III schools give no athletic scholarships; Division I and II do, within NCAA limits.' },
      { say: 'Here is a made-up department. Total revenue $25.0 million, total expense $25.0 million. Look first at who is paying.' },
      {
        say: 'Copy the revenue side. Every figure is in millions of dollars and invented.',
        board: {
          title: 'Revenue (made-up, $ millions)',
          lines: [
            'Tickets 3.5   Conference and media 5.5',
            'Donations 4.5   Sponsorship 2.0',
            'Student fees and institutional support 8.5',
            'Other 1.0',
            'Total 25.0',
          ],
        },
      },
      {
        say: 'And the expense side.',
        board: {
          title: 'Expenses (made-up, $ millions)',
          lines: [
            'Coaches and staff 8.5   Scholarships 6.0',
            'Travel 2.5   Facilities and game ops 4.5',
            'Administration 2.0   Medical and equipment 1.5',
            'Total 25.0',
            'Net: 25.0 − 25.0 = 0',
          ],
        },
      },
      { say: 'It breaks even, but look underneath. Without the school’s $8.5 million, earned revenue is $16.5 million against $25.0 million of costs.' },
      { say: 'That gap is typical. Only a minority of Division I departments earn more than they spend. Read the subsidy line first.' },
      {
        lab: {
          title: 'Balance the department’s budget',
          at: 1,
          intro: 'Come to the planning board. Revenue came in $1.0 million short of plan and the budget must still balance. Let’s see what we can move.',
          steps: [
            {
              do: 'Sort the expense lines',
              see: 'Fixed in the short run: coaches’ contracts, scholarships already promised, debt on facilities. Flexible: travel, equipment replacement, some marketing and game-day staffing.',
            },
            {
              do: 'Look for what can be cut',
              ask: 'Which line is the hardest to cut this year?',
              replies: ['Travel to non-conference games', 'Scholarships already offered to students', 'Equipment replacement'],
              right: 1,
              why: 'Scholarships are promises to students, often for years, and there are rules about reducing them. Travel and equipment can be trimmed far more easily.',
            },
            {
              do: 'Cut travel and equipment by $0.6M',
              see: 'The board now shows a $0.4M gap. That is still a deficit the department must cover.',
            },
            {
              do: 'Close the last $0.4M',
              ask: 'Which is the most honest way to close it?',
              replies: ['Count next year’s donations as this year’s', 'Ask for a transfer from the school, or raise a real new sponsor', 'Leave it out of the report'],
              right: 1,
              why: 'Real money is either a subsidy or a new earned source. Moving revenue between years or hiding the gap fails an audit and the trust of the people who read it.',
            },
          ],
          record: 'In your own words: which budget lines are fixed in the short run and which are flexible?',
          after: 'That is a budget meeting. You separate promises from choices, then decide where the shortfall goes.',
        },
      },
      {
        solve: {
          title: 'How much comes from the school?',
          prompt: 'Using the department above: student fees and institutional support were $8.5 million of $25.0 million total revenue. What percent of revenue is that?',
          answer: 34,
          unit: 'percent',
          hints: [
            'Share = part ÷ total.',
            '8.5 ÷ 25.0 = 0.34. Convert to a percent.',
          ],
          solution: '8.5 ÷ 25.0 = 0.34, so 34% of revenue is school-provided. The remaining 66% is earned from tickets, conference money, donors and sponsors.',
          after: 'A third of the budget is the school’s money. Anyone reading a department’s budget should ask that first.',
        },
      },
      {
        say: 'Last idea: budgets are plans. At year’s end you compare plan to actual. The difference is the variance.',
        board: {
          title: 'Budget variance',
          lines: [
            'Variance = actual − budget',
            'Revenue: a negative variance is bad news',
            'Expense: a positive variance is bad news',
            'Percent variance = variance ÷ budget',
            'Explain the big ones in words, not just numbers',
          ],
        },
      },
      {
        solve: {
          title: 'The ticket shortfall',
          prompt: 'Tickets were budgeted at $3.5 million. They came in 12% below budget. By how many dollars did revenue fall short?',
          answer: 420000,
          unit: 'dollars',
          accept: ['$420,000', '0.42 million'],
          hints: [
            '12% of the budgeted amount.',
            '0.12 × 3,500,000 = 420,000.',
          ],
          solution: 'Shortfall = 12% × $3,500,000 = $420,000. Actual tickets = $3,080,000. Variance is −$420,000, or −12%.',
          after: 'And the next question for the report: why? A losing season, weather, a price change. Numbers raise questions; you answer them.',
        },
      },
      {
        check: {
          ask: 'Travel was budgeted at $2.5M and ended at $2.7M. What is the variance, and is it good or bad?',
          replies: ['+$0.2M; bad, spending over budget', '−$0.2M; good, saved money', '+$0.2M; good, more travel', '+$0.2M; neutral'],
          right: 0,
          why: 'Variance = actual − budget = 2.7 − 2.5 = +$0.2M. On an expense line, a positive variance means spending beyond plan.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why an athletic department that “breaks even” might still depend on the school’s money.',
          look: ['subsidy', 'student fees', 'earned', 'revenue', 'school'],
          model: 'A budget can balance because the school or students fill the gap. If you subtract the student fees and institutional support, the earned revenue from tickets, conference money, donors and sponsors is smaller than the costs. Breaking even is not the same as paying its own way.',
        },
      },
      { pause: PAUSE },
      { say: 'The habits: find the subsidy, sort fixed from flexible, explain the variance. Next, the biggest check a team ever asks for: a stadium.' },
    ],
    recap: [
      'Revenue is tickets, conference money, donations, sponsors and school support; costs are mainly coaches, scholarships, travel and facilities.',
      'Student fees and institutional support are a subsidy, not earned revenue; look at them first.',
      'Some costs are fixed in the short run, such as scholarships already promised; others, like travel, can be trimmed.',
      'Variance is actual minus budget; on revenue negative is bad, on expense positive is bad.',
    ],
    words: [
      { term: 'earned revenue', means: 'money a department takes in from fans, partners and donors, not from the school' },
      { term: 'institutional support', means: 'money the school itself gives its athletic department' },
      { term: 'conference distribution', means: 'a school’s share of the conference’s media and tournament money' },
      { term: 'grant-in-aid', means: 'an athletic scholarship' },
      { term: 'fixed cost', means: 'a cost that does not change with the short-run level of activity' },
      { term: 'budget variance', means: 'the difference between actual and budgeted amounts' },
    ],
    homework: {
      deed: 'Read a real athletic department’s financial report',
      how: 'Go to the Equity in Athletics Data Analysis site, pick your school or a nearby one, and open its revenue and expense report. Write down total revenue, total expense, and the line you think is subsidy. Say in two sentences whether it earns what it spends. About 25 minutes.',
      link: 'https://ope.ed.gov/athletics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sm303-3',
    title: 'Stadium financing and public money',
    minutes: 14,
    goals: [
      'Describe how a stadium is paid for and who bears the cost',
      'Work out a bond’s interest and a stadium’s net new tax revenue',
      'Explain why economists doubt big local gains',
    ],
    steps: [
      {
        say: 'A new stadium costs hundreds of millions of dollars and lasts decades. Cities argue about it for years. Today we learn to read that argument.',
        board: {
          title: 'SM 303 · Lesson 3: Stadium Money',
          lines: [
            'The funding stack: who pays',
            'What public bonds really cost',
            'What a stadium brings in, and what it only moves',
            'A fair deal',
          ],
        },
      },
      { say: 'Be fair to both sides. A stadium can be a real civic asset. It can also be a poor use of tax money. The question is always: how much, for whom?' },
      {
        say: 'Few stadiums are paid for from one pocket. This is the funding stack, from the team’s side to the public’s.',
        board: {
          title: 'The funding stack',
          lines: [
            'Team and owner: cash, loans, league loans',
            'Fans: personal seat licenses, premium seat deposits',
            'Sponsors: naming rights and founding partners',
            'Public: bonds, taxes, land, roads, tax breaks',
          ],
        },
      },
      { say: 'A personal seat license, or PSL, is a one-time fee for the right to buy season tickets in a seat. Naming rights put a company’s name on the building.' },
      { say: 'The public share usually comes through bonds. A city or county borrows money from investors and promises to pay it back with interest.' },
      {
        say: 'The simplest bond pays interest every year and the whole loan at the end. Here it is on paper. The numbers are made up.',
        board: {
          title: 'Bond cost (interest-only)',
          lines: [
            'Borrow $200M at 5% for 30 years',
            'Interest per year: 0.05 × 200 = $10M',
            'Interest over 30 years: 30 × 10 = $300M',
            'Plus the $200M itself: $500M in all',
            'Most real bonds repay a little principal each year',
          ],
        },
      },
      {
        check: {
          ask: 'A city borrows $100 million at 4%, interest-only, for 25 years. How much interest does it pay in total?',
          replies: ['$4 million', '$25 million', '$100 million', '$200 million'],
          right: 2,
          why: 'Interest per year is 0.04 × 100 = $4M. Over 25 years that is 25 × 4 = $100M. The $200M is interest plus the loan; the question asked for interest only.',
        },
      },
      { say: 'Bonds are often repaid from a dedicated tax, such as on hotel rooms or rental cars, so visitors pay part of it. Details vary by place.' },
      { say: 'Why do cities say yes? Jobs, visitors, pride, and fear. A team can threaten to move, and there are only so many teams to go around.' },
      { say: 'Now the economics. Economists have studied many stadiums. Most studies find little or no net gain in local income from a new one.' },
      {
        say: 'Three reasons come up again and again.',
        board: {
          title: 'Why gains are smaller than promised',
          lines: [
            'Substitution: the money would have been spent locally anyway',
            'Leakage: pay and profits leave town with players and owners',
            'Crowding out: the public money could have funded other things',
            'Multiplier claims: often counted too generously',
          ],
        },
      },
      { say: 'Substitution is the big one. A family that spends $100 on a game night probably spent less at the restaurant, the movies or the bowling alley.' },
      {
        check: {
          ask: 'A study counts all $60M spent at games as new money. A critic says 60% would have been spent elsewhere in town. What is the critic describing?',
          replies: ['Leakage', 'Substitution', 'A multiplier', 'A luxury tax'],
          right: 1,
          why: 'Spending that only moves from one local business to another is substitution. Leakage is money that leaves the area altogether.',
        },
      },
      {
        lab: {
          title: 'Build a funding stack',
          at: 1,
          intro: 'Come to the planning board. A mid-sized city wants a $600 million stadium. Let’s stack the money and see what the public owes. Invented numbers.',
          steps: [
            {
              do: 'Lay in the private pieces',
              see: 'Team and owner $200M. Naming rights, 20 years, $60M. Personal seat licenses, $40M. The board totals $300M, so $300M is still open.',
            },
            {
              do: 'Add the public bonds',
              ask: 'The city covers the rest with bonds. What share of the cost is public?',
              replies: ['25%', '50%', '75%'],
              right: 1,
              why: '300 ÷ 600 = 0.50, so half. Add land, roads or tax breaks and the real public share is higher than the bond alone.',
            },
            {
              do: 'Count the hidden public costs',
              see: 'The city also gives the land and builds $30M of roads. The board adds a line, “public, not in the headline.” The public share is now about $330M.',
            },
            {
              do: 'Check the interest',
              ask: 'Those bonds are $300M. Why does the true cost exceed $300M?',
              replies: ['Because bonds are free money', 'Because interest is paid on top of the principal', 'Because stadiums are taxed twice'],
              right: 1,
              why: 'A borrower repays the principal and also interest. The longer the bond, the larger the extra, as the 30-year example showed.',
            },
          ],
          record: 'In your own words: three ways a stadium’s true public cost can be bigger than the headline number.',
          after: 'The headline price is only the start. Always ask who owns the land, who pays the interest, and who gets the revenue.',
        },
      },
      {
        say: 'Here is a simple cost-benefit sketch. The numbers are invented, but the steps are the ones analysts use.',
        board: {
          title: 'Net new tax revenue (made-up)',
          lines: [
            'Fans spend $60M a year in and around the stadium',
            'Substitution: 60% would have been spent in town anyway',
            'Net new spending: 40% × 60 = $24M',
            'Local sales tax 8%: 0.08 × 24 = $1.92M a year',
            'Compare it with the yearly cost of the bonds',
          ],
        },
      },
      {
        solve: {
          title: 'Net new tax revenue',
          prompt: 'Fans spend $50 million a year at a stadium and nearby. Of that, 70% would have been spent elsewhere in town anyway. The local sales tax is 8%. How many dollars of NEW tax revenue does the city gain a year?',
          answer: 1200000,
          unit: 'dollars',
          accept: ['$1,200,000', '1.2 million'],
          hints: [
            'Only the new spending counts: 30% of $50 million.',
            '0.30 × 50,000,000 = 15,000,000. Then tax it at 8%.',
          ],
          solution: 'New spending = 30% × $50,000,000 = $15,000,000. Tax = 8% × $15,000,000 = $1,200,000 a year.',
          after: 'Now put it beside the bond payment. If the city pays $13 million a year on its loan, it is far from breaking even on taxes alone.',
        },
      },
      {
        solve: {
          title: 'The bond’s total interest',
          prompt: 'A county sells a $150 million interest-only bond at 4% for 20 years. What is the total interest it pays, in millions of dollars?',
          answer: 120,
          unit: 'million dollars',
          accept: ['$120M', '120 million'],
          hints: [
            'Interest each year is 4% of $150 million.',
            '0.04 × 150 = 6 million a year. Multiply by 20 years.',
          ],
          solution: 'Yearly interest = 0.04 × $150M = $6M. Over 20 years = 20 × 6 = $120M, on top of repaying the $150M.',
          after: 'Interest alone is most of the loan again. That is the cost the ribbon-cutting speech skips.',
        },
      },
      { say: 'Taxes are not the whole benefit. Fans feel real pride in a team. Economists call that a consumption benefit. It counts; it is just not a tax receipt.' },
      {
        say: 'So what makes a fairer deal? Here is a checklist a city can ask for.',
        board: {
          title: 'A fairer stadium deal',
          lines: [
            'Team puts up a real share of the money',
            'Public gets a share of naming and other revenue',
            'A long lease with penalties if the team leaves',
            'Community use of the building and a say for voters',
            'An outside review of the numbers before the vote',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: why “the stadium brings $60 million in spending” is not the same as “the city gains $60 million.”',
          example: 'Some of that money was already being spent in town, some leaves with the players and owners, and the city pays interest for years. Only the new spending counts.',
        },
      },
      { pause: PAUSE },
      { say: 'Stadiums are a good case for a habit I want you to keep: when someone gives you one big number, ask what it replaces and who pays for it.' },
    ],
    recap: [
      'A stadium is paid for by a funding stack: team, fans through seat licenses, sponsors through naming rights, and the public.',
      'Bond interest is a real extra cost: interest-only borrowing of $200M at 5% for 30 years pays $300M in interest.',
      'Substitution, leakage and crowding out mean most studies find small net local gains.',
      'A fair deal gives the public a real share of revenue and protection if the team leaves.',
    ],
    words: [
      { term: 'funding stack', means: 'the layers of money, private and public, that pay for a project' },
      { term: 'municipal bond', means: 'a loan a city or county takes from investors, repaid with interest' },
      { term: 'personal seat license (PSL)', means: 'a one-time fee for the right to buy season tickets in a seat' },
      { term: 'naming rights', means: 'a contract letting a company put its name on a venue' },
      { term: 'substitution', means: 'spending that only moves from one local business to another' },
      { term: 'leakage', means: 'money that leaves the local area, such as profits paid to outside owners' },
      { term: 'cost-benefit analysis', means: 'adding up what a project costs and what it brings, and comparing' },
    ],
    homework: {
      deed: 'Find and critique one real stadium deal in your area',
      how: 'Search a news site for a stadium, arena or field project near you or in a city you know. Write the cost, who pays what share, and one claim of benefit. Ask which of substitution, leakage or crowding out might shrink that claim. Write five sentences. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sm303-4',
    title: 'Valuing a franchise or a sponsorship',
    minutes: 14,
    goals: [
      'Estimate a franchise’s value with a revenue multiple, then its owner’s equity',
      'Work out a sponsor’s cost per thousand impressions and return on investment',
      'Explain why a team can be valuable even with a small profit',
    ],
    steps: [
      {
        say: 'Two questions to finish. What is a team worth? And what is it worth to a company to put its name on one? Both come down to what someone will pay.',
        board: {
          title: 'SM 303 · Lesson 4: What Is It Worth?',
          lines: [
            'Franchise value by comparison',
            'Enterprise value and owner’s equity',
            'Sponsorship: cost per thousand, return on investment',
            'Why estimates need honest doubt',
          ],
        },
      },
      { say: 'Value is not a fact like a score. It is an estimate of what a willing buyer would pay a willing seller. You get there by comparing.' },
      { say: 'Real estate agents price your house by recent sales of similar houses. Sports finance does the same: it looks at what comparable teams sold for.' },
      {
        say: 'Teams are usually compared by a revenue multiple. Take the club’s yearly revenue and multiply it by what similar clubs have sold for.',
        board: {
          title: 'Revenue multiple (made-up numbers)',
          lines: [
            'Value = revenue × multiple',
            'Comparable sales: 4.5 to 5.5 times revenue',
            'Our club: revenue $300M',
            '300 × 5 = $1,500M, or $1.5 billion',
            'The multiple differs by league and changes over time',
          ],
        },
      },
      { say: 'But you saw the margin in Lesson 1. A team earning a thin profit can sell for billions. Why would anyone pay that?' },
      {
        say: 'A few reasons. They are why the price is high even when the profit is small.',
        board: {
          title: 'Why franchises are valuable',
          lines: [
            'Scarcity: a league has only so many teams',
            'Media rights: league deals push revenue up',
            'Appreciation: the price has tended to rise over time',
            'Market size, a strong brand and control of the stadium',
            'Related businesses: media, real estate, events',
          ],
        },
      },
      {
        check: {
          ask: 'Two clubs each earn $250M. Club A sells for $1.1B and club B for $1.5B. Which reason best explains a higher price for B?',
          replies: ['B has more losses', 'B’s league has a bigger media deal and a scarcer franchise', 'B pays more in luxury tax', 'B has a smaller stadium'],
          right: 1,
          why: 'Equal revenue, different multiples: a richer league media deal, a strong brand or a bigger market lifts the multiple. Losses and extra tax would lower value.',
        },
      },
      { say: 'Be careful with one word. A purchase price covers the whole business, with its debts. The owner’s own stake is what is left after the debts.' },
      {
        say: 'The name for the whole business is enterprise value. What belongs to the owner is equity value.',
        board: {
          title: 'Enterprise value versus equity value',
          lines: [
            'Enterprise value = revenue × multiple',
            'Equity value = enterprise value − debt',
            'Revenue $300M, multiple 5: EV = $1,500M',
            'Debt $220M',
            'Equity: 1,500 − 220 = $1,280M',
          ],
        },
      },
      {
        solve: {
          title: 'What is the owner’s stake worth?',
          prompt: 'A club has revenue of $240 million. Comparable teams sold for 4.5 times revenue. The club owes $180 million in debt. What is its equity value, in millions of dollars?',
          answer: 900,
          unit: 'million dollars',
          accept: ['$900M', '900 million'],
          hints: [
            'First the enterprise value: revenue times the multiple.',
            '240 × 4.5 = 1,080. Then subtract the $180 million of debt.',
          ],
          solution: 'EV = 240 × 4.5 = $1,080M. Equity = 1,080 − 180 = $900M. The owner’s stake is what remains after the lenders are paid.',
          after: 'Right. And if two comparable sales disagree, you show a range, not one number.',
        },
      },
      { say: 'Now sponsorship. A brand pays to be seen with a team. SM 201 covers what a brand buys; here we put a price on whether it was worth it.' },
      {
        say: 'The first yardstick is exposure. Count how many times fans see or hear the brand, called impressions. Then price them.',
        board: {
          title: 'Cost per thousand (CPM)',
          lines: [
            'Impressions: one view or hearing of the brand',
            'CPM = cost ÷ (impressions ÷ 1,000)',
            '$1.2M deal, 40,000,000 impressions',
            '40,000,000 ÷ 1,000 = 40,000 thousands',
            'CPM = 1,200,000 ÷ 40,000 = $30',
          ],
        },
      },
      { say: 'Is $30 a good price? You compare it with what the same brand would pay for other advertising. A lower CPM is cheaper exposure.' },
      {
        solve: {
          title: 'The sponsor’s CPM',
          prompt: 'A company pays $900,000 for a season-long sponsorship that delivers an estimated 20 million impressions. What is the cost per thousand impressions, in dollars?',
          answer: 45,
          unit: 'dollars',
          accept: ['$45'],
          hints: [
            'How many thousands of impressions are 20 million?',
            '20,000,000 ÷ 1,000 = 20,000. Divide $900,000 by that.',
          ],
          solution: '20,000,000 impressions = 20,000 thousands. CPM = 900,000 ÷ 20,000 = $45.',
          after: 'Forty-five dollars per thousand. Whether that is cheap depends on what other media would cost the same company.',
        },
      },
      { say: 'Exposure is only part of it. Smart brands want customers. So the second yardstick is return on investment: what it earned compared with what it cost.' },
      {
        lab: {
          title: 'Check a sponsor pitch',
          at: 1,
          intro: 'Come to the planning board — Priscilla has her sponsor pitch drafted. She wants us to test its numbers. Everything here is invented.',
          steps: [
            {
              do: 'Read the pitch',
              see: 'A $1.2M year. Priscilla promises 40 million impressions and a game-day sign-up offer. The board lists the estimates and who counted them.',
            },
            {
              do: 'Check the source of the count',
              ask: 'Which estimate should the sponsor trust most?',
              replies: ['The team’s own guess of fan attention', 'An independent audit of broadcast and attendance counts', 'A friend’s opinion'],
              right: 1,
              why: 'An independent audit has no reason to inflate the number. The party selling the deal always has a reason to estimate on the high side.',
            },
            {
              do: 'Estimate the sign-ups',
              see: 'Priscilla expects 30,000 fans to sign up for the sponsor’s service. The sponsor earns about $50 profit on each, a guess based on its earlier campaigns.',
            },
            {
              do: 'Work out the return',
              ask: 'Return is 30,000 × $50 = $1.5M. On a $1.2M cost, what is the ROI?',
              replies: ['25%', '125%', '$300,000'],
              right: 0,
              why: 'ROI = (return − cost) ÷ cost = (1.5 − 1.2) ÷ 1.2 = 0.25, or 25%. The $300,000 is the profit, not the percentage.',
            },
            {
              do: 'Test a worse case',
              see: 'Cut sign-ups to 20,000 and the return is $1.0M, below the $1.2M cost. The ROI is negative. A good pitch shows the range, not only the best case.',
            },
          ],
          record: 'In your own words: how you would decide whether a sponsorship was worth its price.',
          after: 'Priscilla learned what every sponsor learns. Ask what they get, who counted it, and what happens if it goes worse.',
        },
      },
      {
        say: 'ROI is easy to compute and easy to fool. Copy the formula and the three warnings.',
        board: {
          title: 'Return on investment',
          lines: [
            'ROI = (return − cost) ÷ cost',
            '$1.5M return on $1.2M cost: 25%',
            'Count only what the sponsorship caused',
            'Use profit per customer, not sales',
            'Show a low, middle and high case',
          ],
        },
      },
      {
        check: {
          ask: 'A sponsor’s deal costs $500,000 and brings in $600,000 of new profit. What is the ROI?',
          replies: ['120%', '20%', '$100,000', '1.2%'],
          right: 1,
          why: 'ROI = (600,000 − 500,000) ÷ 500,000 = 0.20, so 20%. A return of 120% would mean it earned 1.2 times its cost in profit, which is a different thing.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend how you would estimate what a sports team is worth, and why profit alone is not the answer.',
          look: ['multiple', 'revenue', 'comparable', 'scarcity', 'debt'],
          model: 'I would take the team’s revenue and multiply it by what comparable teams sold for to get enterprise value, then subtract debt to get what the owner’s stake is worth. Profit alone misses the scarcity, the media rights and the way prices have risen.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the front office’s job in one line. Know where the money comes from, know where it goes, and put an honest price on what it buys.' },
    ],
    recap: [
      'A franchise is valued by comparison: revenue times a multiple that comparable teams sold for; the multiple varies by league and time.',
      'Enterprise value covers the whole business; equity value is what remains for the owner after debt is subtracted.',
      'Teams are valuable because of scarcity, media rights and rising prices, even when yearly profit is small.',
      'A sponsorship is judged by CPM (cost per thousand impressions) and ROI, with independent counts and a low, middle and high case.',
    ],
    words: [
      { term: 'revenue multiple', means: 'the price paid divided by revenue, used to compare team values' },
      { term: 'enterprise value', means: 'the value of the whole business, before subtracting its debt' },
      { term: 'equity value', means: 'enterprise value minus debt: what belongs to the owner' },
      { term: 'impression', means: 'one time a person sees or hears a brand' },
      { term: 'CPM', means: 'cost per thousand impressions' },
      { term: 'return on investment (ROI)', means: 'what an investment earned beyond its cost, as a share of the cost' },
      { term: 'appreciation', means: 'a rise in an asset’s price over time' },
    ],
    homework: {
      deed: 'Value one sponsorship deal with CPM and ROI',
      how: 'Choose a sponsorship you could really sell, for example a local team, club or event. Make honest estimates: cost, impressions and customers gained, with profit each. Work out CPM and ROI for a low, middle and high case. Write one sentence on how you would make the numbers more credible. About 25 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A club’s revenue is $180M. Player pay is $100M and all other costs are $70M. What is its operating income?',
    replies: ['$10 million', '$80 million', '$110 million', '$170 million'],
    right: 0,
    why: 'Costs total 100 + 70 = $170M. Revenue 180 minus costs 170 leaves $10M. Every cost line must come off, not only salaries.',
  },
  {
    ask: 'A league lets teams go past the payroll line only through listed exceptions, with a tax line beyond that. Which tool is that?',
    replies: ['A hard cap', 'A payroll floor', 'A soft cap', 'Revenue sharing'],
    right: 2,
    why: 'A soft cap has exceptions that let payroll rise above the line. A hard cap does not, and a floor is a minimum, not a ceiling.',
  },
  {
    ask: 'A luxury tax is $1.50 for every dollar of payroll over a $150M threshold. A club’s payroll is $160M. What does it owe in tax?',
    replies: ['$10 million', '$15 million', '$240 million', '$150 million'],
    right: 1,
    why: 'Only the $10M over the line is taxed: 10 × 1.50 = $15M. The tax is not charged on the whole payroll.',
  },
  {
    ask: 'Under a labor deal players get 50% of $4.8 billion in league revenue, split evenly among 30 teams. What is each team’s cap?',
    replies: ['$80 million', '$160 million', '$40 million', '$120 million'],
    right: 0,
    why: 'Pool = 0.50 × 4,800 = $2,400M. Per team: 2,400 ÷ 30 = $80M. Be sure to take the player share before dividing.',
  },
  {
    ask: 'A budget line reads “Student fees and institutional support, $6M” in a department with $20M of revenue. What is its share, and what is it?',
    replies: ['6%, a ticket line', '30%, a subsidy from the school', '30%, earned revenue', '14%, a donation'],
    right: 1,
    why: '6 ÷ 20 = 0.30, or 30%. It is money the school or students supply, not earned from fans or sponsors, so it is a subsidy.',
  },
  {
    ask: 'Concession revenue was budgeted at $800,000 and came in at $740,000. What is the variance, and is it good or bad?',
    replies: ['+$60,000; good', '+$60,000; bad', '−$60,000; bad, a revenue shortfall', '−$60,000; good, a savings'],
    right: 2,
    why: 'Variance = actual − budget = 740,000 − 800,000 = −$60,000. On a revenue line, a negative variance is a shortfall.',
  },
  {
    ask: 'A city borrows $80 million at 5%, interest-only, for 20 years. How much interest does it pay over the life of the bond?',
    replies: ['$4 million', '$20 million', '$160 million', '$80 million'],
    right: 3,
    why: 'Yearly interest = 0.05 × 80 = $4M. Over 20 years that is 20 × 4 = $80M. The $4M is one year only; the $160M adds the loan back in.',
  },
  {
    ask: 'Fans spend $40M a year at a stadium. Half would have been spent elsewhere in town. The sales tax is 10%. What is the NEW tax revenue?',
    replies: ['$4 million', '$20 million', '$40 million', '$2 million'],
    right: 3,
    why: 'Net new spending is half of 40 = $20M. Tax at 10% is $2M. Counting all $40M ignores substitution.',
  },
  {
    ask: 'A team sells for 5 times its $200M revenue. It owes $150M in debt. What is the owner’s equity value?',
    replies: ['$1,000 million', '$850 million', '$150 million', '$1,150 million'],
    right: 1,
    why: 'Enterprise value = 5 × 200 = $1,000M. Equity value = EV − debt = 1,000 − 150 = $850M.',
  },
  {
    ask: 'A sponsor pays $400,000 and earns $520,000 of profit from new customers it can trace to the deal. What is its ROI?',
    replies: ['30%', '130%', '$120,000', '23%'],
    right: 0,
    why: 'ROI = (520,000 − 400,000) ÷ 400,000 = 0.30, or 30%. The $120,000 is the profit in dollars, not the percentage.',
  },
];
