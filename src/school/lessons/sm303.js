// SM 303 — Sport Finance & Economics. Professor Rosalind Vanderkellen, the Front
// Office in the Clubhouse (stations: the demonstration table, the planning
// board; the salary cap chart and the stadium model; Priscilla the marketing
// intern). Unit 1 (lessons 1–4): a team's revenue and costs and how salary caps, floors,
// luxury taxes and revenue sharing work; reading a college athletic department
// budget; stadium financing and the economics of public money; and valuing a
// franchise or a sponsorship. Units 2–4 (lessons 5–16): practice on cap hits,
// break-even, bond payments and present value; four on-the-job cases (cap
// analyst, athletic business office, city budget analyst, partnership manager);
// and a project, a finance brief on a real department from public EADA data. U.S. practice; the leagues' rules change with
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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sm303-5',
    title: 'Cap math on a real roster: bonuses and dead money',
    minutes: 13,
    goals: [
      'Work out a player’s cap hit from base salary and a prorated signing bonus',
      'Find the dead money and the cap savings when a player is released',
      'Catch the common cap mistakes before a number reaches the general manager',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you caps, taxes and floors. Now we practice on real contract shapes until the math is automatic.',
        board: {
          title: 'SM 303 · Lesson 5: Cap Math on a Roster',
          lines: [
            'Cap hit: what a contract counts this year',
            'Signing bonuses spread over the years',
            'Dead money when a player is cut',
            'Checking your own cap sheet',
          ],
        },
      },
      { say: 'We will use NFL rules today, because its hard cap makes every dollar count. Other leagues count pay differently, so always read their current CBA.' },
      { say: 'Here is the key idea. What a player is paid this year and what counts against the cap this year are often two different numbers.' },
      {
        say: 'The amount that counts is the cap hit. Its biggest pieces are these.',
        board: {
          title: 'Cap hit for one season (NFL)',
          lines: [
            'Base salary for the season',
            '+ the signing bonus spread over the contract',
            '+ roster bonuses and bonuses rated “likely to be earned”',
            'A signing bonus is spread over at most five years',
            'Cap space = the cap − every cap hit on the books',
          ],
        },
      },
      { say: 'Spreading the bonus is called proration. A player gets the bonus cash now, but the cap feels it a little at a time, one equal slice a year.' },
      {
        say: 'A worked example. All numbers are made up. Copy the pattern.',
        board: {
          title: 'Worked example (made-up)',
          lines: [
            'Four-year deal, $20M signing bonus',
            'Proration: 20 ÷ 4 = $5M a year',
            'Base salary this year: $3M',
            'Cap hit this year: 3 + 5 = $8M',
            'Cash paid this year: 20 + 3 = $23M',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a five-year cap hit',
          prompt: 'A five-year contract has a $30 million signing bonus and a first-year base salary of $2 million. There are no other bonuses. What is the first-year cap hit, in millions of dollars?',
          answer: 8,
          unit: 'million dollars',
          accept: ['$8M', '8 million'],
          hints: [
            'Spread the bonus evenly: $30 million over five years.',
            '30 ÷ 5 = 6. Add the $2 million base salary.',
          ],
          solution: 'Proration = 30 ÷ 5 = $6M a year. Cap hit = base 2 + proration 6 = $8M. The player still receives $32M in cash this year.',
          after: 'Right. Cash and cap are different ledgers, and a cap analyst keeps both.',
        },
      },
      {
        check: {
          ask: 'A seven-year NFL deal has a $35M signing bonus. How much bonus counts against the cap each year?',
          replies: ['$5M a year for seven years', '$7M a year for five years', '$35M in year one', '$3.5M a year for ten years'],
          right: 1,
          why: 'The NFL spreads a signing bonus over at most five years, even on a longer deal. So it is 35 ÷ 5 = $7M a year for five years.',
        },
      },
      { say: 'Now the cost of proration. If a player is released, the bonus slices not yet counted do not vanish. They hit the cap at once. That is dead money.' },
      {
        say: 'Here is how a release works on paper.',
        board: {
          title: 'Releasing a player (NFL, before June 1)',
          lines: [
            'Dead money = every bonus slice not yet counted',
            'Cut before June 1: all of it lands on this year',
            'Cap savings = his cap hit − the dead money',
            'Base salary not guaranteed stops when he is cut',
            'A June 1 cut can split the dead money over two years',
          ],
        },
      },
      {
        solve: {
          title: 'What does cutting him save?',
          prompt: 'A player has a $15 million signing bonus on a five-year deal, so $3 million a year. His base salary this year is $9 million, not guaranteed. Three bonus slices remain, including this year’s. If he is cut before June 1, how much cap space does the team save this year, in millions?',
          answer: 3,
          unit: 'million dollars',
          accept: ['$3M', '3 million'],
          hints: [
            'His cap hit if kept is base plus this year’s slice: 9 + 3.',
            'Dead money is the three remaining slices: 3 × 3 = 9. Savings = 12 − 9.',
          ],
          solution: 'Cap hit if kept = 9 + 3 = $12M. Dead money = 3 slices × $3M = $9M, all this year. Savings = 12 − 9 = $3M. The team saves cap space, but pays $9M against the cap for a player not on the roster.',
          after: 'Exactly. Releases are rarely as cheap as the headline suggests.',
        },
      },
      { say: 'Now the mistakes I see from new analysts. They are small, and each one can cost a team a signing.' },
      {
        say: 'Keep this list beside your cap sheet.',
        board: {
          title: 'Common cap mistakes',
          lines: [
            'Using cash paid instead of the cap hit',
            'Spreading a bonus over more than five years',
            'Forgetting dead money from players already gone',
            'Mixing up this year’s cap with next year’s projection',
            'Check: cap space = cap − every hit, dead money included',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet shows $14M of cap space. You forgot $6M of dead money from a player released in March. What is the real space?',
          replies: ['$20M', '$14M; dead money does not count', '$8M', '$6M'],
          right: 2,
          why: 'Dead money counts against the cap like any other hit. 14 − 6 = $8M. Leaving it out makes the team think it can afford a player it cannot.',
        },
      },
      { say: 'One self-check catches most errors. Add every line on your sheet, dead money included, and see that cap minus the total equals your space.' },
      {
        note: {
          prompt: 'In your own words: why a big signing bonus makes a player cheaper on the cap now but expensive to release later.',
          example: 'The bonus is spread over up to five years, so each year carries only a slice. If he is cut, all the slices not yet counted land at once as dead money.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice the college side: cost per athlete and how many fans a game needs to pay for itself.' },
    ],
    recap: [
      'Cap hit is base salary plus the prorated signing bonus and likely bonuses; it is often far from the cash paid that year.',
      'In the NFL a signing bonus is spread over at most five years, in equal slices.',
      'Releasing a player turns the remaining slices into dead money; savings are his cap hit minus that dead money.',
      'Check the sheet: cap minus every hit, dead money included, must equal your cap space.',
    ],
    words: [
      { term: 'cap hit', means: 'the amount of a contract that counts against the salary cap in one season' },
      { term: 'signing bonus', means: 'money paid to a player for signing, often spread over the contract for cap purposes' },
      { term: 'proration', means: 'spreading an amount evenly over several years' },
      { term: 'dead money', means: 'cap charges for players no longer on the roster' },
      { term: 'cap space', means: 'the room left under the cap after every cap hit is counted' },
    ],
    homework: {
      deed: 'Build a cap sheet for five real players on one team',
      how: '1. Pick a team in a capped league. 2. On a free cap site such as Over The Cap or Spotrac, find five players’ base salary, signing bonus and contract length. 3. In a spreadsheet, work out each cap hit yourself, then compare with the site’s number. 4. Pick one player and work out the dead money and savings if he were cut this year. Save the file. About 30 minutes.',
      link: 'https://overthecap.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sm303-6',
    title: 'Budget practice: cost per athlete and break-even',
    minutes: 13,
    goals: [
      'Compare sports fairly by working out cost per athlete',
      'Find how many fans a game needs to cover its own costs',
      'Spot the budget-reading mistakes that make a sport look better or worse',
    ],
    steps: [
      {
        say: 'Lesson 2 taught you to read a department budget. Today you use it to answer the questions an athletic director actually asks.',
        board: {
          title: 'SM 303 · Lesson 6: Budget Practice',
          lines: [
            'Cost per athlete, to compare sports fairly',
            'Break-even attendance for one game',
            'The mistakes that mislead a reader',
          ],
        },
      },
      { say: 'Question one is always some form of this: which sports cost the most?' },
      { say: 'A raw total can mislead you, because a football roster can be ten times the size of a golf roster.' },
      {
        say: 'So you divide. Cost per athlete puts sports of different sizes on one scale.',
        board: {
          title: 'Cost per athlete',
          lines: [
            'Cost per athlete = sport’s expenses ÷ its athletes',
            'Rowing: $1.2M ÷ 60 athletes = $20,000',
            'Golf: $0.5M ÷ 10 athletes = $50,000',
            'Golf is smaller in total but costs more per athlete',
            'Use the same year and the same expense lines for both',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per athlete, men’s soccer',
          prompt: 'A men’s soccer team spends $900,000 a year, scholarships included. It has 30 athletes. What does it cost per athlete, in dollars?',
          answer: 30000,
          unit: 'dollars',
          accept: ['$30,000'],
          hints: [
            'Divide the sport’s expenses by its number of athletes.',
            '900,000 ÷ 30.',
          ],
          solution: 'Cost per athlete = 900,000 ÷ 30 = $30,000.',
          after: 'Good. Now you can set soccer beside any other sport, whatever its size.',
        },
      },
      { say: 'Question two: does a game pay for itself? To answer it you split costs into two kinds.' },
      {
        say: 'Fixed costs are paid whether ten fans come or ten thousand. Variable costs grow with each fan who walks in.',
        board: {
          title: 'Break-even attendance',
          lines: [
            'Fixed game costs: officials, lights, security base crew',
            'Variable cost per fan: ticket fees, extra staff, cleanup',
            'Each fan adds: ticket price − variable cost',
            'Break-even fans = fixed costs ÷ (price − variable cost)',
            'Round up: you cannot sell part of a ticket',
          ],
        },
      },
      { say: 'A worked example, made up. Fixed costs are $60,000. Tickets sell at $15, and each fan adds $3 of cost.' },
      { say: 'So each fan contributes 15 − 3 = $12. Then 60,000 ÷ 12 = 5,000 fans to break even.' },
      {
        solve: {
          title: 'Break-even attendance',
          prompt: 'A basketball game has $45,000 of fixed costs. Tickets sell for $12, and each fan adds $2.50 of variable cost. How many fans must attend for ticket money to cover the game’s costs? Round up to a whole fan.',
          answer: 4737,
          tolerance: 0,
          unit: 'fans',
          accept: ['4,737'],
          hints: [
            'Each fan adds $12 − $2.50 = $9.50 toward the fixed costs.',
            '45,000 ÷ 9.50 = 4,736.8. Round up.',
          ],
          solution: 'Contribution per fan = 12 − 2.50 = $9.50. Break-even = 45,000 ÷ 9.50 = 4,736.8, rounded up to 4,737 fans.',
          after: 'Now ask the real question: does this team usually draw that many? If not, the game is subsidized.',
        },
      },
      {
        check: {
          ask: 'A colleague works out break-even by dividing fixed costs by the full ticket price. What happens to her answer?',
          replies: ['It is too high', 'It is too low, because she ignores the cost each fan adds', 'It is exactly right', 'It cannot be worked out'],
          right: 1,
          why: 'Each fan brings the ticket price but also adds variable cost. Dividing by the full price overstates what each fan contributes, so she needs fewer fans than the truth.',
        },
      },
      { say: 'Now the mistakes. Each one makes a sport look cheaper or costlier than it is, and every one of them has ended up in a real board report.' },
      {
        say: 'Before any number leaves your desk, check these.',
        board: {
          title: 'Budget-reading mistakes',
          lines: [
            'Comparing totals, not cost per athlete',
            'Mixing years, or one sport with overhead and one without',
            'Calling institutional support earned revenue',
            'Treating a scholarship as cash when part is a tuition discount',
            'Check: do the sport lines add up to the total?',
          ],
        },
      },
      { say: 'The scholarship point is subtle. Much of a scholarship is tuition the school charges itself.' },
      { say: 'It is a real cost, because that seat could have been sold. But not all of it is cash going out the door.' },
      {
        check: {
          ask: 'Golf spends $500,000 on 10 athletes; track spends $1.5M on 75. Which costs more per athlete?',
          replies: ['Track, because its total is bigger', 'Golf: $50,000 against $20,000', 'They cost the same', 'You cannot compare sports'],
          right: 1,
          why: 'Golf: 500,000 ÷ 10 = $50,000. Track: 1,500,000 ÷ 75 = $20,000. The bigger total belongs to the cheaper sport per athlete.',
        },
      },
      {
        explain: {
          ask: 'Explain to an athletic director why cost per athlete is a fairer comparison than total spending, and one way it can still mislead.',
          look: ['divide', 'size', 'roster', 'same lines'],
          model: 'Totals grow with roster size, so a big team always looks expensive. Dividing by athletes puts every sport on one scale. It can still mislead if one sport’s numbers include overhead or a different year and another’s do not.',
        },
      },
      { pause: PAUSE },
      { say: 'Two tools, cost per athlete and break-even. Next time we practice the stadium side with the payment a real bond requires.' },
    ],
    recap: [
      'Cost per athlete = a sport’s expenses ÷ its athletes; it compares sports of different sizes fairly.',
      'Break-even fans = fixed costs ÷ (ticket price − variable cost per fan), rounded up.',
      'Compare like with like: the same year, the same expense lines, and subsidy kept apart from earned revenue.',
    ],
    words: [
      { term: 'cost per athlete', means: 'a sport’s total expenses divided by the number of its athletes' },
      { term: 'fixed cost', means: 'a cost that stays the same however many fans come' },
      { term: 'variable cost', means: 'a cost that grows with each extra fan or unit' },
      { term: 'contribution', means: 'what each sale adds after its own variable cost' },
      { term: 'break-even point', means: 'the level of sales at which revenue just covers costs' },
    ],
    homework: {
      deed: 'Compute cost per athlete for four sports at a real school',
      how: '1. Open the Equity in Athletics site and choose a school. 2. Find four sports’ expenses and their number of participants. 3. In a spreadsheet, work out cost per athlete for each and sort them. 4. Write two sentences: which surprised you, and one reason the comparison could still mislead. About 25 minutes.',
      link: 'https://ope.ed.gov/athletics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sm303-7',
    title: 'Stadium bonds in practice: the yearly payment',
    minutes: 14,
    goals: [
      'Work out the level yearly payment on a stadium bond',
      'Compare new tax revenue with that payment as a coverage share',
      'List the public costs that never appear in the bond figure',
    ],
    steps: [
      {
        say: 'In Lesson 3 we used interest-only bonds to keep the math simple. Most real bonds pay some of the loan back every year. Today we do it the real way.',
        board: {
          title: 'SM 303 · Lesson 7: The Yearly Payment',
          lines: [
            'A level payment: principal and interest together',
            'Doing it in a spreadsheet',
            'Coverage: do new taxes pay the bill?',
            'The costs outside the bond',
          ],
        },
      },
      { say: 'A level payment is the same every year. Early on it is mostly interest. Later it is mostly principal. Car loans and mortgages work the same way.' },
      {
        say: 'The formula looks heavy, but a spreadsheet does it for you. Know what goes in.',
        board: {
          title: 'Level yearly payment',
          lines: [
            'Payment = P × r ÷ (1 − (1 + r)^−n)',
            'P: amount borrowed · r: yearly rate · n: years',
            'Spreadsheet: =PMT(rate, years, −amount)',
            'Example: $100M at 5% for 30 years ≈ $6.51M a year',
            'Total paid: 30 × 6.51 ≈ $195M',
          ],
        },
      },
      { say: 'In Excel or Google Sheets, PMT gives a negative number if you enter the loan as positive, because money goes out.' },
      { say: 'So put a minus sign in front of the amount, and the payment comes out positive.' },
      { say: 'Compare with Lesson 3’s interest-only bond. At 5% for 30 years, $100M interest-only costs $150M in interest.' },
      { say: 'Level payments pay principal down as they go, so total interest on the same loan falls to about $95M.' },
      {
        solve: {
          title: 'The county’s yearly payment',
          prompt: 'A county borrows $200 million at 4% a year for 25 years, repaid in level yearly payments. What is the yearly payment, in millions of dollars? Use a spreadsheet’s PMT or the formula, and give one decimal place.',
          answer: 12.8,
          tolerance: 0.05,
          unit: 'million dollars',
          accept: ['$12.8M', '12.8 million'],
          hints: [
            'P = 200, r = 0.04, n = 25. In a spreadsheet: =PMT(0.04, 25, -200).',
            '(1.04)^25 is about 2.666, so 1 − 1/2.666 ≈ 0.625. Then 200 × 0.04 ÷ 0.625.',
          ],
          solution: 'Payment = 200 × 0.04 ÷ (1 − 1.04^−25) = 8 ÷ 0.6249 ≈ $12.80M a year. Over 25 years the county pays about $320M, of which about $120M is interest.',
          after: 'Good. That $12.8 million is the number to put beside every benefit claim.',
        },
      },
      { say: 'Now the test a city should run. Take the new tax revenue, the net figure from Lesson 3, and divide it by the yearly payment. That is coverage.' },
      {
        say: 'Coverage tells you what share of the bill the stadium’s own new taxes pay.',
        board: {
          title: 'Coverage',
          lines: [
            'Coverage = net new tax revenue ÷ yearly payment',
            '100% or more: new taxes pay the whole bill',
            'Under 100%: the rest comes from other taxpayers',
            'Use NET new spending, after substitution',
          ],
        },
      },
      {
        solve: {
          title: 'How much of the bill do new taxes cover?',
          prompt: 'The county above pays $12.8 million a year on its stadium bond. After substitution, the stadium brings $3.2 million a year in new tax revenue. What percent of the payment does that cover?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Coverage = new tax revenue ÷ yearly payment.',
            '3.2 ÷ 12.8 = 0.25.',
          ],
          solution: 'Coverage = 3.2 ÷ 12.8 = 0.25, or 25%. The other 75%, $9.6 million a year, comes from taxpayers who would have paid it anyway or from cuts elsewhere.',
          after: 'That gap is the honest public price, and it is the number a council should vote on.',
        },
      },
      {
        check: {
          ask: 'A study divides ALL fan spending’s taxes by the yearly payment and reports 90% coverage. What is wrong?',
          replies: ['Nothing, that is the method', 'It ignores substitution, so coverage is overstated', 'It should multiply instead of divide', 'Coverage cannot be above 50%'],
          right: 1,
          why: 'Much fan spending would have happened in town anyway. Only net new spending creates new tax revenue, so counting all of it inflates coverage.',
        },
      },
      { say: 'The bond is still not the whole cost. Some costs never show in the borrowing figure. You must go and find them.' },
      {
        say: 'Look for these in the deal documents.',
        board: {
          title: 'Public costs outside the bond',
          lines: [
            'Land given to the team, and roads and transit built',
            'Property tax not collected on a publicly owned stadium',
            'Repairs and upgrades the public promised to fund',
            'Game-day police and services not billed to the team',
            'Many U.S. stadium bonds are tax-exempt: federal cost too',
          ],
        },
      },
      { say: 'That last line matters. Interest on many municipal bonds is free of federal income tax, so people across the country help pay for a local stadium.' },
      {
        check: {
          ask: 'You check your payment and get $26M a year on a $200M, 25-year loan at 4%. What quick check tells you it is wrong?',
          replies: ['It is more than interest-only would be', 'Over 25 years that is $650M, over three times the loan at only 4%', 'Payments are always under $10M', 'It is a round number'],
          right: 1,
          why: 'At 4% the interest-only payment is $8M and the loan back is $200M, so total cost cannot be anywhere near $650M. Sanity-check totals against simple bounds.',
        },
      },
      {
        explain: {
          ask: 'Explain to a city council member what “coverage” means and why a stadium deal with 25% coverage still costs taxpayers money.',
          look: ['new tax', 'payment', 'share', 'substitution'],
          model: 'Coverage is the share of the yearly bond payment paid by new tax revenue the stadium really creates. At 25%, new taxes pay a quarter of the bill, and the other three quarters come from taxes residents would pay anyway, which could have funded something else.',
        },
      },
      { pause: PAUSE },
      { say: 'Payment, coverage and hidden costs: with those three, you can read any stadium deal.' },
      { say: 'Next time we practice valuation with comparable sales and multi-year deals.' },
    ],
    recap: [
      'A level bond payment repays principal and interest together; in a spreadsheet, =PMT(rate, years, −amount).',
      'Coverage = net new tax revenue ÷ yearly payment; under 100% means other taxpayers fill the gap.',
      'Look past the bond for land, roads, lost property tax, repairs, services, and the federal cost of tax-exempt bonds.',
    ],
    words: [
      { term: 'level payment', means: 'the same payment every period, covering interest and some principal' },
      { term: 'principal', means: 'the amount borrowed, not counting interest' },
      { term: 'amortization', means: 'paying a loan down over time with regular payments' },
      { term: 'coverage', means: 'the share of a payment that a given source of money pays' },
      { term: 'tax-exempt bond', means: 'a government bond whose interest is free of federal income tax' },
    ],
    homework: {
      deed: 'Run the payment and coverage on a real stadium deal',
      how: '1. Find a real stadium or arena deal with a public bond amount, rate and term in a news story or city document. 2. In a spreadsheet, use PMT to find the yearly payment. 3. Find or estimate the new tax revenue claimed, cut it for substitution, and work out coverage. 4. Write three sentences on what the public really pays. Save the file. About 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sm303-8',
    title: 'Valuation practice: comparables and multi-year deals',
    minutes: 14,
    goals: [
      'Value a club from a set of comparable sales as a median and a range',
      'Put a multi-year sponsorship into today’s dollars with present value',
      'Catch the valuation mistakes that make a number look surer than it is',
    ],
    steps: [
      {
        say: 'Lesson 4 used one multiple. In real work you have several comparable sales, and they disagree. Today you learn to handle that honestly.',
        board: {
          title: 'SM 303 · Lesson 8: Valuation Practice',
          lines: [
            'Many comparables: median and range',
            'Money later is worth less than money now',
            'Present value of a sponsorship',
            'Mistakes that fake certainty',
          ],
        },
      },
      { say: 'Say you find five recent sales of clubs in the same league. Each sold at its own multiple of revenue. You need one central figure and a range.' },
      { say: 'Stay in one league and recent years. A hockey sale says little about a football club, and a sale from fifteen years ago says less.' },
      {
        say: 'Use the median, the middle value once they are sorted. One strange sale pulls an average around; it barely moves a median.',
        board: {
          title: 'Comparables (made-up)',
          lines: [
            'Multiples: 4.2, 4.8, 5.0, 5.6, 6.1',
            'Median: 5.0 · Low: 4.2 · High: 6.1',
            'Club revenue $260M',
            'Central: 260 × 5.0 = $1,300M',
            'Range: $1,092M to $1,586M',
          ],
        },
      },
      {
        solve: {
          title: 'Value from the median comparable',
          prompt: 'Five comparable clubs sold at 5.2, 4.4, 6.0, 4.8 and 5.0 times revenue. Your club’s revenue is $310 million. Using the median multiple, what is its enterprise value, in millions of dollars?',
          answer: 1550,
          unit: 'million dollars',
          accept: ['$1,550M', '1550 million', '1.55 billion'],
          hints: [
            'Sort them first: 4.4, 4.8, 5.0, 5.2, 6.0. The median is the middle one.',
            'The median is 5.0. Multiply by $310 million.',
          ],
          solution: 'Sorted: 4.4, 4.8, 5.0, 5.2, 6.0. Median = 5.0. EV = 310 × 5.0 = $1,550M. The range runs from 310 × 4.4 = $1,364M to 310 × 6.0 = $1,860M.',
          after: 'Report it as $1.55 billion, with a range of about $1.36 to $1.86 billion. The range is part of the answer.',
        },
      },
      {
        check: {
          ask: 'Four comparables sold at 4.5, 4.8, 5.0 and 12.0 times revenue; the last was a famous club in a bidding war. Which should anchor your estimate?',
          replies: ['The average, 6.6', 'The median, 4.9', 'The highest, 12.0', 'Zero, since they disagree'],
          right: 1,
          why: 'The average is dragged up by one unusual sale. The median of 4.8 and 5.0 is 4.9, which reflects the typical deal. Note the outlier in your report rather than hiding it.',
        },
      },
      { say: 'Now sponsorships. A three-year deal at $1 million a year is reported as a “$3 million deal.”' },
      { say: 'But money paid to you in year three is worth less than money paid to you today.' },
      { say: 'Why? Money you have now can be invested or used to pay down debt. So finance discounts future payments back to today. The result is present value.' },
      {
        say: 'Here is how to discount. The discount rate is the return the business could earn elsewhere, often 8 to 10% in examples like these.',
        board: {
          title: 'Present value (PV)',
          lines: [
            'PV of one payment = amount ÷ (1 + r)^year',
            '$1M a year for 3 years at 8%:',
            '1 ÷ 1.08 + 1 ÷ 1.08² + 1 ÷ 1.08³',
            '0.926 + 0.857 + 0.794 = $2.58M',
            'Spreadsheet: =NPV(rate, payments)',
          ],
        },
      },
      {
        solve: {
          title: 'Present value of a sponsorship',
          prompt: 'A sponsor will pay a team $500,000 at the end of each year for three years. The team uses a 10% discount rate. What is the present value of the deal, in dollars?',
          answer: 1243426,
          unit: 'dollars',
          accept: ['$1,243,426', '1.24 million'],
          hints: [
            'Discount each payment: 500,000 ÷ 1.1, then ÷ 1.21, then ÷ 1.331.',
            '454,545 + 413,223 + 375,657.',
          ],
          solution: 'Year 1: 500,000 ÷ 1.10 = 454,545. Year 2: 500,000 ÷ 1.21 = 413,223. Year 3: 500,000 ÷ 1.331 = 375,657. PV = $1,243,426, against $1.5M in face value.',
          after: 'So a “$1.5 million deal” is worth about $1.24 million today. A good negotiator knows both numbers.',
        },
      },
      { say: 'Try one more in your head. If the team got the same $1.5 million in one payment today, would that be worth more or less?' },
      { say: 'More. Nothing is discounted when you are paid now. That is why teams like money up front, and sponsors like to pay later.' },
      {
        say: 'Before a valuation leaves your desk, run this list.',
        board: {
          title: 'Valuation mistakes',
          lines: [
            'One comparable reported as the answer',
            'Comparables from a different league or decade',
            'A “total deal value” read as yearly money',
            'Future money added up with no discounting',
            'No range, and no sources named',
          ],
        },
      },
      {
        check: {
          ask: 'A news story says a stadium naming deal is “worth $200 million over 20 years.” What can you say about its yearly cash?',
          replies: ['About $10M a year on average; its present value is less than $200M', '$200M a year', '$200M today', 'About $20M a year'],
          right: 0,
          why: '200 ÷ 20 = $10M a year on average. Paid over 20 years, the deal is worth much less than $200M today, and real deals often rise year by year.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why a valuation should be a range with its comparables named, not a single number.',
          example: 'Comparables disagree, and the future is uncertain. A range with the sales I used lets the reader see how sure I am and check my work.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. You can do the four calculations of this class. In unit three you do them for a boss, with a deadline and a real document.' },
    ],
    recap: [
      'With several comparables, use the median multiple for a central value and the low and high for a range.',
      'Present value discounts later payments: amount ÷ (1 + r)^year; a multi-year deal is worth less today than its face total.',
      'Never report one comparable, mismatched comparables or undiscounted totals as certain; show a range and your sources.',
    ],
    words: [
      { term: 'comparable (comp)', means: 'a recent sale of a similar business used to estimate value' },
      { term: 'median', means: 'the middle value of a sorted list' },
      { term: 'outlier', means: 'a value far from the others that can distort an average' },
      { term: 'present value', means: 'what future money is worth today after discounting' },
      { term: 'discount rate', means: 'the yearly rate used to shrink future money to today’s value' },
    ],
    homework: {
      deed: 'Value a real team from three comparable sales, with a range',
      how: '1. Find three recent reported sales or valuations of teams in one league in news stories, with their revenue if given. 2. Work out each multiple, the median, and a low and high range for a fourth team in that league. 3. Then take one multi-year naming or jersey deal reported in the news and find its present value at 8%. Write down every source. About 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sm303-9',
    title: 'On the job: the cap analyst’s free-agent memo',
    minutes: 14,
    goals: [
      'Project next season’s cap room from a team’s cap sheet',
      'Fit a free agent’s offer into that room, year by year',
      'Write a short memo with a number, a risk and a recommendation',
    ],
    steps: [
      {
        say: 'Welcome to unit three. For four lessons you are on the payroll. Today you are a salary cap analyst for a pro football team.',
        board: {
          title: 'SM 303 · Lesson 9: The Free-Agent Memo',
          lines: [
            'The request from the general manager',
            'The tools: cap sheet, CBA, league filings',
            'Projecting next year’s room',
            'The memo, and the rules you work under',
          ],
        },
      },
      { say: 'It is Monday. The general manager emails you: “Can we sign this receiver for four years and still keep our core next season? By Wednesday.”' },
      {
        say: 'You do not answer from memory. You open the tools every front office uses.',
        board: {
          title: 'The cap analyst’s tools',
          lines: [
            'The team’s cap sheet: a spreadsheet of every contract',
            'The league’s CBA: the rules for every kind of pay',
            'League memos: this year’s cap and next year’s projection',
            'Public trackers such as Over The Cap, for other teams',
            'Notes from the GM and the coaches on who is core',
          ],
        },
      },
      { say: 'The cap sheet is the heart of it. One row per player, one column per season: base salary, bonus proration, guarantees, and dead money below.' },
      { say: 'Next year’s cap is not known yet. Leagues give teams a projected range. A careful analyst plans on the low end, so a surprise only helps.' },
      {
        say: 'Here is the room projection. All numbers made up.',
        board: {
          title: 'Next season’s room (made-up, $ millions)',
          lines: [
            'Projected cap (low end)                280',
            'Contracts already signed for next year −236',
            'Dead money already owed                 −8',
            'Draft picks and in-season cushion      −17',
            'Room for new signings                   19',
          ],
        },
      },
      {
        solve: {
          title: 'Does the receiver fit next year?',
          prompt: 'The receiver’s offer: four years, a $20 million signing bonus, and base salaries of $5M, $9M, $11M and $15M. Using the $19 million of room above, how much room is LEFT next season after his first-year cap hit, in millions?',
          answer: 9,
          unit: 'million dollars',
          accept: ['$9M', '9 million'],
          hints: [
            'His first-year cap hit is base salary plus one slice of the bonus: 20 ÷ 4 = 5.',
            'Cap hit = 5 + 5 = 10. Room left = 19 − 10.',
          ],
          solution: 'Proration = 20 ÷ 4 = $5M a year. Year-one cap hit = 5 + 5 = $10M. Room left = 19 − 10 = $9M.',
          after: 'He fits next year. But a GM also asks about the years after, when his base salary climbs.',
        },
      },
      {
        check: {
          ask: 'In his fourth year his cap hit is 15 + 5 = $20M. What should the memo say about that year?',
          replies: ['Nothing; only next year matters', 'That his cost doubles by year four, and which core players are due raises then', 'That the cap will surely cover it', 'That he should be cut in year two'],
          right: 1,
          why: 'Back-loaded deals are cheap now and dear later. The GM needs to see the year his cost peaks next to the years other core players need new deals.',
        },
      },
      { say: 'Now the rules you work under. A cap analyst sees secrets, and the league polices this work closely.' },
      {
        say: 'Remember these.',
        board: {
          title: 'Standards and ethics of cap work',
          lines: [
            'Internal numbers stay inside: never to agents or reporters',
            'No talks with another team’s player: that is tampering',
            'Every term goes in the filed contract: no side deals',
            'Show the GM the real numbers, good news or bad',
            'You advise; the general manager decides',
          ],
        },
      },
      { say: 'Side deals matter. Leagues punish hidden promises made to get around the cap with fines, lost draft picks and voided contracts.' },
      {
        check: {
          ask: 'An agent tells you, “Promise my client a job with the team after he retires and he will take less now.” What do you do?',
          replies: ['Agree quietly; it saves cap space', 'Decline and tell the GM: an unfiled promise to dodge the cap breaks league rules', 'Put it in an email to the agent only', 'Ask the reporter what other teams do'],
          right: 1,
          why: 'A promise made to lower the cap number and kept off the filed contract is cap circumvention. It can cost the team picks and money. Decline and report it up.',
        },
      },
      { say: 'Last, the memo. Busy managers read the first two lines and decide whether to read on. So the answer goes first, then the numbers, then the risk.' },
      {
        say: 'The memo’s shape.',
        board: {
          title: 'The cap memo',
          lines: [
            'Line 1: the answer and your recommendation',
            'The numbers: room, his cap hit, room left',
            'The risk: the year his hit peaks, and who else is due',
            'One option: restructure, shorter deal, or pass',
          ],
        },
      },
      {
        code: {
          title: 'Write the memo to the general manager',
          kind: 'write',
          prompt: 'In 60 to 150 words, write your memo to the GM about the receiver. Give the answer first, the dollar numbers, one risk, and your recommendation.',
          starter: 'Hi, I looked at the numbers and I think it is probably fine, he seems good.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Gives dollar figures', count: '\\$\\d', min: 2 },
            { name: 'Mentions the cap room or space', uses: 'room|space', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
          ],
          hints: [
            'Start with the bottom line: “Yes, we can fit him next season, and I recommend…”.',
            'Then the numbers: $19M of room, his $10M year-one cap hit, $9M left.',
            'Name the risk: his hit rises to $20M in year four, when our core players need new deals.',
          ],
          solution: 'Yes, we can fit the receiver next season, and I recommend we offer the deal with one change. On the low cap projection we have $19M of room. His year-one cap hit is $10M ($5M base plus $5M of bonus proration), leaving $9M. The risk is year four: his hit climbs to $20M, the same year two core starters are due new contracts. I recommend asking for a flatter salary schedule or a three-year term. The numbers in the attached cap sheet are internal only.',
          review: 'The answer comes first, the dollar figures are right and consistent, the risk is a specific year and cost, and there is a clear recommendation the GM can act on.',
          after: 'That is a memo a GM reads all the way through. Short, numbered, honest.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why a cap analyst plans on the low end of the projected cap.',
          example: 'If the cap comes in lower than planned, the team may have to cut players to get under it. Planning low means a surprise can only give us more room.',
        },
      },
      { say: 'Next time you move to a college athletics business office, where the boss asks for next year’s whole budget.' },
    ],
    recap: [
      'A cap analyst works from the cap sheet, the CBA and the league’s projections, and plans on the low end of next year’s cap.',
      'Fit an offer year by year: room minus his cap hit now, and where his hit peaks against other players’ raises.',
      'Keep internal numbers private, never tamper or make side deals, and give the GM the real picture.',
      'A memo puts the answer and recommendation first, then the numbers, then the risk.',
    ],
    words: [
      { term: 'cap sheet', means: 'a spreadsheet of every contract and its cap hit by season' },
      { term: 'cap projection', means: 'the league’s estimate of next season’s salary cap' },
      { term: 'back-loaded contract', means: 'a deal whose pay rises in its later years' },
      { term: 'tampering', means: 'contacting a player or coach under contract to another team, against league rules' },
      { term: 'cap circumvention', means: 'hidden deals made to get around the salary cap' },
      { term: 'restructure', means: 'changing a contract’s terms, often turning salary into bonus to lower this year’s cap hit' },
    ],
    homework: {
      deed: 'Write a one-page cap memo on a real free agent for a real team',
      how: '1. Pick a team and a free agent or trade target in a capped league. 2. On Over The Cap or Spotrac, find the team’s projected cap room and the player’s reported or likely contract. 3. Work out his first-year and peak cap hits. 4. Write a memo of under 200 words: answer first, the numbers, one risk, a recommendation. Save it. About 35 minutes.',
      link: 'https://www.spotrac.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sm303-10',
    title: 'On the job: building next year’s department budget',
    minutes: 14,
    goals: [
      'Build next year’s budget from this year’s actuals and known changes',
      'Close a gap with real choices and show the director the trade-offs',
      'Name the reports a college department files and the rules it must keep',
    ],
    steps: [
      {
        say: 'Today you work in the business office of a Division I athletic department. The athletic director wants a draft budget for next year by Friday.',
        board: {
          title: 'SM 303 · Lesson 10: Next Year’s Budget',
          lines: [
            'Start from actuals, not last year’s plan',
            'Add the known changes',
            'Close the gap with real choices',
            'The reports and the rules',
          ],
        },
      },
      { say: 'People in this office hold titles like business manager or chief financial officer for athletics.' },
      { say: 'They live in spreadsheets and in meetings with coaches, and every coach thinks their sport deserves more.' },
      {
        say: 'The method is the same at any school.',
        board: {
          title: 'Building a budget, step by step',
          lines: [
            '1. Start from this year’s actual results',
            '2. Add the known changes: contracts, raises, new costs',
            '3. Estimate revenue cautiously, line by line',
            '4. Find the gap, then show the choices to close it',
            '5. Write down every assumption next to its number',
          ],
        },
      },
      { say: 'The big known change today is paying athletes. In 2025 a federal court approved the House v. NCAA settlement.' },
      { say: 'Since then, schools that opted in may share revenue directly with their athletes, on top of scholarships.' },
      { say: 'The first year’s cap on that sharing was about $20.5 million a school, set to rise over time.' },
      { say: 'Courts, states and Congress keep reshaping these rules, so always check the current terms before you budget.' },
      {
        say: 'Here is our made-up department.',
        board: {
          title: 'The case (made-up, $ millions)',
          lines: [
            'This year: revenue 90, expenses 88',
            'Next year: share 12 with athletes',
            'New premium seating and a new sponsor: +4 revenue',
            'Everything else held flat',
          ],
        },
      },
      {
        solve: {
          title: 'How big is the gap?',
          prompt: 'Revenue is $90M and expenses $88M this year. Next year the department adds $12M of revenue sharing to expenses and $4M of new revenue. Everything else is flat. How much must it cut, in millions, to balance?',
          answer: 6,
          unit: 'million dollars',
          accept: ['$6M', '6 million'],
          hints: [
            'New expenses: 88 + 12. New revenue: 90 + 4.',
            '100 − 94 = the gap to close.',
          ],
          solution: 'Expenses = 88 + 12 = $100M. Revenue = 90 + 4 = $94M. Gap = 100 − 94 = $6M to cut or to raise in new money.',
          after: 'Six million. Now the director’s real question: from where?',
        },
      },
      {
        lab: {
          title: 'Close the $6 million gap',
          at: 1,
          intro: 'Come to the planning board. The director wants three ways to close $6 million, each with its cost to the department. Invented numbers.',
          steps: [
            {
              do: 'List the choices',
              see: 'Option A: trim travel, equipment and staff vacancies, $2.5M. Option B: raise ticket prices 5%, about $1M. Option C: ask the university for $2.5M more support.',
            },
            {
              do: 'Add them up',
              ask: 'A + B + C close how much of the $6M?',
              replies: ['All of it: $6M', '$5M, leaving $1M', '$3.5M'],
              right: 0,
              why: '2.5 + 1 + 2.5 = $6M. On paper the gap is closed, but each line has a cost the director must weigh.',
            },
            {
              do: 'Weigh option C',
              ask: 'What is the main drawback of option C?',
              replies: ['It costs nothing', 'It raises the subsidy, which faculty and students may question', 'It is against NCAA rules'],
              right: 1,
              why: 'More institutional support is allowed, but it is money the university cannot spend elsewhere, often student fees. Expect hard questions at budget hearings.',
            },
            {
              do: 'Check fairness rules',
              see: 'Before cutting sports, the office checks Title IX: participation and scholarships must stay fair between men and women. How it applies to revenue sharing is still argued; schools take legal advice.',
            },
          ],
          record: 'In your own words: why give the director three options instead of one answer?',
          after: 'The director decides. Your job is to make every option’s cost plain, so the choice is made with open eyes.',
        },
      },
      { say: 'Now the paperwork this office files. These are real, and the numbers in them must match each other.' },
      {
        say: 'Every year, at most schools.',
        board: {
          title: 'Reports a department files (U.S.)',
          lines: [
            'EADA report to the U.S. Department of Education',
            'NCAA financial report, reviewed by an outside accountant',
            'The university’s own audited financial statements',
            'Reports to the conference and, often, the state',
          ],
        },
      },
      { say: 'Public universities’ athletic budgets are often open records. Reporters read them. Write every line as if it will be quoted, because it may be.' },
      {
        check: {
          ask: 'A coach asks you to move part of his recruiting travel into the “facilities” line so his budget looks smaller. What do you do?',
          replies: ['Do it; it is the same total', 'Decline: costs go in the line they belong to, or the reports mislead', 'Do it, but only this year', 'Delete the travel line'],
          right: 1,
          why: 'Misclassifying costs makes the department’s filed reports wrong, even if the total is the same. Honest lines are what make the reports useful and trusted.',
        },
      },
      {
        check: {
          ask: 'Why start next year’s budget from this year’s actual results rather than this year’s plan?',
          replies: ['Plans are always too low', 'Actuals show what really happened; a plan may have been wrong', 'The NCAA requires it', 'It makes the budget bigger'],
          right: 1,
          why: 'A plan is a guess made a year ago. Actuals include the surprises. Building on them keeps old mistakes from carrying forward.',
        },
      },
      {
        solve: {
          title: 'How deep is the cut?',
          prompt: 'If the department closed the whole $6 million gap by cutting its $88 million of current expenses, what percent cut would that be? Give one decimal place.',
          answer: 6.8,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Percent cut = the cut ÷ the expenses it comes from.',
            '6 ÷ 88 = 0.068.',
          ],
          solution: '6 ÷ 88 = 0.0682, or about 6.8%. Spread evenly, every team and office would lose almost 7% of its budget.',
          after: 'That is why the director wants options. A flat 6.8% cut hurts every program at once.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new coach how the business office builds next year’s budget and why it lists every assumption.',
          look: ['actuals', 'changes', 'gap', 'assumption'],
          model: 'We start from this year’s actual results, add the changes we know about, estimate revenue cautiously, then find the gap and show the director options. Every number has its assumption beside it, so when something changes we know which line to fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you work for a city, not a team, and you check someone else’s numbers about a stadium.' },
    ],
    recap: [
      'Build a budget from actuals, add known changes, estimate revenue cautiously, then find and close the gap.',
      'Give the director options with their costs: cuts, new revenue and more subsidy each have a price.',
      'Departments file EADA and NCAA reports; costs go in their true lines, and fairness rules like Title IX apply.',
      'Revenue sharing with athletes began in 2025 under the House settlement; its terms keep changing, so check them.',
    ],
    words: [
      { term: 'actuals', means: 'the real results for a period, as opposed to the plan' },
      { term: 'assumption', means: 'a stated guess a budget number depends on' },
      { term: 'revenue sharing (college)', means: 'direct payments from a school to its athletes, allowed since 2025 within a cap' },
      { term: 'EADA report', means: 'the yearly athletics finance and participation report U.S. colleges file with the Education Department' },
      { term: 'open records', means: 'public documents a citizen may request from a public body' },
    ],
    homework: {
      deed: 'Draft next year’s budget for a real team or club you belong to',
      how: '1. Choose a club, team or event you belong to, and ask its treasurer or organizer for last year’s real income and costs, or use your own records. 2. In a spreadsheet, start from the actuals, add known changes, and estimate revenue cautiously. 3. Find the gap and list two ways to close it, with the cost of each. 4. Write each assumption beside its number. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sm303-11',
    title: 'On the job: reviewing an economic impact study',
    minutes: 14,
    goals: [
      'Review a consultant’s impact study with a standard checklist',
      'Rework a gross impact claim into a net one',
      'Write a short, fair brief for elected officials',
    ],
    steps: [
      {
        say: 'Today you are a budget analyst for a city council. A team’s consultant has sent an impact study for a new arena. The council wants your review.',
        board: {
          title: 'SM 303 · Lesson 11: Review the Impact Study',
          lines: [
            'What an impact study claims',
            'The reviewer’s checklist',
            'Gross to net: reworking the number',
            'A fair brief for the council',
          ],
        },
      },
      { say: 'An economic impact study estimates how much spending and how many jobs a project brings to a region.' },
      { say: 'Consultants usually build one with an input-output model. IMPLAN is a widely used one.' },
      { say: 'Those models are real tools. They are only as good as what is fed into them. Your job is to check the inputs, not to argue with the software.' },
      {
        say: 'The study’s headline is the kind you will see often.',
        board: {
          title: 'The consultant’s claim (made-up)',
          lines: [
            'Arena visitors spend $80M a year',
            'Multiplier: 2.5',
            'Economic impact: 80 × 2.5 = $200M a year',
            'Study paid for by the team',
          ],
        },
      },
      { say: 'A multiplier counts the rounds of spending that follow. The usher spends her pay at a grocery, the grocer pays a supplier, and so on.' },
      {
        say: 'Here is the reviewer’s checklist. Use it on every study.',
        board: {
          title: 'The reviewer’s checklist',
          lines: [
            'Who paid for it, and who did the work?',
            'Gross or net: is substitution taken out?',
            'How much spending comes from outside the area?',
            'Is the multiplier in line with the area’s size?',
            'Jobs: full-time, year-round, or game-night?',
          ],
        },
      },
      { say: 'A smaller region keeps less of each dollar, because more of it is spent outside. So its multiplier should be smaller.' },
      { say: 'For a single city or county, a multiplier well above 2 deserves a hard look.' },
      {
        check: {
          ask: 'The study counts every ticket bought by people who live in the city. Why does a reviewer question that?',
          replies: ['Residents do not buy tickets', 'Residents’ money would mostly have been spent in town anyway', 'Residents pay no tax', 'It is too small to matter'],
          right: 1,
          why: 'That is substitution from Lesson 3. Locals who go to the arena spend less elsewhere in town. New money mostly comes from visitors outside the area.',
        },
      },
      {
        solve: {
          title: 'From gross to net impact',
          prompt: 'Of the $80M of arena spending, only 25% comes from visitors outside the county. A reviewer uses a county multiplier of 1.4 instead of 2.5. What is the reworked yearly impact, in millions of dollars?',
          answer: 28,
          unit: 'million dollars',
          accept: ['$28M', '28 million'],
          hints: [
            'New money first: 25% of $80M.',
            '0.25 × 80 = 20. Then multiply by 1.4.',
          ],
          solution: 'New spending = 0.25 × 80 = $20M. Impact = 20 × 1.4 = $28M a year, against the study’s $200M. That is one seventh of the headline.',
          after: 'Still positive, but a very different number to set beside a public bond payment.',
        },
      },
      { say: 'Be fair. Your number is an estimate too. Show both, explain the difference, and say which assumptions drive it. The council decides; you inform.' },
      {
        say: 'The ethics of this job.',
        board: {
          title: 'Standards for a public analyst',
          lines: [
            'Independence: say who paid for each study',
            'Show your work and sources so others can check',
            'No numbers bent to please the mayor, the team or critics',
            'Name what you cannot measure, like civic pride',
          ],
        },
      },
      {
        check: {
          ask: 'A council member asks you to “just make the arena look bad” in your brief. What do you do?',
          replies: ['Agree; she is your boss', 'Explain that your brief must be balanced, with every assumption shown', 'Refuse to write anything', 'Leave out the study’s numbers'],
          right: 1,
          why: 'A public analyst serves the whole council and the public. A brief bent either way loses its value and your credibility. Report fairly and show the work.',
        },
      },
      { say: 'Last, the brief. Officials have little time and many reports. One page, the bottom line first, and both numbers side by side.' },
      {
        code: {
          title: 'Write the brief to the council',
          kind: 'write',
          prompt: 'In 70 to 160 words, write your brief to the council on the arena study. State the study’s claim, your reworked number, the two main reasons they differ, and one benefit the numbers do not capture.',
          starter: 'The study is wrong and the arena is a bad idea.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Gives both numbers', count: '\\$\\d', min: 2 },
            { name: 'Names substitution or local spending', uses: 'substitut|local|resident', flags: 'i' },
            { name: 'Mentions the multiplier', uses: 'multiplier', flags: 'i' },
            { name: 'Says who paid for the study', uses: 'paid|commissioned|funded', flags: 'i' },
            { name: 'Stays balanced (no “bad idea”)', lacks: 'bad idea|terrible|scam', flags: 'i' },
          ],
          hints: [
            'Open with both numbers: the study claims $200M a year; a net estimate is about $28M.',
            'Give two reasons: most spending is by residents who would spend in town anyway, and the multiplier is high for a county.',
            'Add who paid for the study and one benefit not in the numbers, such as civic pride.',
          ],
          solution: 'The team-commissioned study estimates the arena’s yearly impact at $200M. Our review puts the net impact near $28M a year. Two assumptions explain most of the difference. First, the study counts all $80M of spending, but about 75% comes from county residents who would likely spend that money locally anyway. Second, it uses a multiplier of 2.5; a county-level multiplier closer to 1.4 is more typical. Neither estimate measures the civic pride and enjoyment residents may get from the team, which is a real benefit. We recommend comparing the $28M figure with the yearly public cost before the vote.',
          review: 'Both numbers appear, the two main differences are explained clearly and fairly, the study’s sponsor is named, and a real unmeasured benefit is acknowledged.',
          after: 'Fair, short and checkable. That is the brief that gets read and trusted.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the three questions you would ask first about any economic impact number.',
          example: 'Who paid for the study? Is it gross or net of spending that would have happened anyway? Is the multiplier sensible for an area this size?',
        },
      },
      { say: 'Next time you return to the team side, as the person who sells and renews a sponsorship.' },
    ],
    recap: [
      'Impact studies use input-output models; check their inputs: who paid, gross or net, outside visitors, multiplier size, and kinds of jobs.',
      'Net impact counts only new outside money times a multiplier that fits the area; it is often a fraction of the headline.',
      'A public analyst is independent and balanced, shows the work, and names benefits the numbers miss.',
    ],
    words: [
      { term: 'economic impact study', means: 'an estimate of the spending, income and jobs a project brings to a region' },
      { term: 'input-output model', means: 'a model of how spending in one industry flows to others in a region' },
      { term: 'multiplier', means: 'how many dollars of total activity each new dollar of spending is said to create' },
      { term: 'gross impact', means: 'all spending counted, with nothing taken out for substitution' },
      { term: 'net impact', means: 'only the new spending a project brings, after substitution' },
    ],
    homework: {
      deed: 'Review a real economic impact claim with the checklist',
      how: '1. Find a real economic impact claim for a stadium, arena or big event, in a news story or the study itself. 2. Run the five-question checklist and write one line for each. 3. Rework the number if the study gives enough data, or say what data you would need. 4. Write a balanced brief of under 200 words. Save it. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sm303-12',
    title: 'On the job: pricing and renewing a sponsorship',
    minutes: 14,
    goals: [
      'Price a sponsorship package from its assets, one by one',
      'Read a recap report and work out a make-good for what was missed',
      'Put renewal terms to a sponsor honestly and clearly',
    ],
    steps: [
      {
        say: 'Last case of the unit. You run partnerships for a minor-league baseball team. A local credit union’s deal ends this season. You want to renew it.',
        board: {
          title: 'SM 303 · Lesson 12: Renewing a Sponsor',
          lines: [
            'The tools: inventory, rate card, CRM, recap',
            'Price the package asset by asset',
            'Make-goods for what was missed',
            'The renewal conversation',
          ],
        },
      },
      { say: 'Teams sell from an inventory: every sign, radio read, social post, ticket night and suite they can offer. A rate card prices each one.' },
      {
        say: 'These are the tools of the job.',
        board: {
          title: 'A partnership manager’s tools',
          lines: [
            'Inventory list: every asset and how many exist',
            'Rate card: the price of each asset',
            'CRM: the record of every call, email and deal',
            'Recap report: what was delivered, with proof',
            'The contract: what was promised, in writing',
          ],
        },
      },
      { say: 'A CRM is customer relationship management software. Salesforce is one well-known name.' },
      { say: 'It keeps the whole history of a sponsor, so the relationship does not walk out the door when you change jobs.' },
      {
        say: 'Price the package from its parts. Made-up rates.',
        board: {
          title: 'The credit union’s package (made-up)',
          lines: [
            'Outfield sign: 1,500,000 impressions at $8 CPM',
            'Radio reads: 200 at $40 each',
            'Hospitality: 4 suite nights at $1,500 each',
            'Value = sum of the parts',
          ],
        },
      },
      {
        solve: {
          title: 'What is the package worth?',
          prompt: 'Price the package on the board: the sign’s 1,500,000 impressions at an $8 CPM, 200 radio reads at $40 each, and 4 suite nights at $1,500 each. What is its total value, in dollars?',
          answer: 26000,
          unit: 'dollars',
          accept: ['$26,000'],
          hints: [
            'Sign: 1,500,000 ÷ 1,000 = 1,500 thousands, times $8.',
            '12,000 + 200 × 40 + 4 × 1,500.',
          ],
          solution: 'Sign: 1,500 × $8 = $12,000. Radio: 200 × $40 = $8,000. Suites: 4 × $1,500 = $6,000. Total = $26,000.',
          after: 'That is your rate-card value. The price you agree may be lower, but now you know what you are discounting.',
        },
      },
      { say: 'Before you ask for a renewal, you prove last season. That is the recap report.' },
      { say: 'It lists what was promised and what was delivered, with photos, screenshots and broadcast logs as proof.' },
      {
        lab: {
          title: 'Check the recap before it goes out',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla has drafted the credit union’s recap report. Let’s check it against the contract before it goes out.',
          steps: [
            {
              do: 'Compare promised with delivered',
              see: 'The contract promised 200 radio reads; the station log shows 176. The sign, the suites and the social posts were all delivered in full, with photos.',
            },
            {
              do: 'Decide what to do about the reads',
              ask: 'What should the recap say about the 24 missing reads?',
              replies: ['Leave them out; the sponsor will not notice', 'Show the shortfall and offer a make-good', 'Round 176 up to 200'],
              right: 1,
              why: 'Sponsors audit their own deals. An honest shortfall with a fix keeps trust; a hidden one, once found, can end the partnership.',
            },
            {
              do: 'Price the make-good',
              ask: 'At $40 a read, what is the shortfall worth?',
              replies: ['$960', '$7,040', '$240'],
              right: 0,
              why: '24 × $40 = $960. A make-good is often extra reads next season, or another asset of equal value, as the sponsor prefers.',
            },
            {
              do: 'Add the results',
              see: 'Priscilla adds the credit union’s own figure: 140 new accounts opened with the ballpark promo code. Results the sponsor counted are worth more than any impressions estimate.',
            },
          ],
          record: 'In your own words: why should a recap report show a shortfall openly?',
          after: 'A recap that tells the truth is the best sales document you will ever write.',
        },
      },
      {
        check: {
          ask: 'The credit union is the team’s exclusive bank partner. Another bank offers to buy a big sign. What do you do?',
          replies: ['Sell it; more money', 'Decline or check with the credit union first: the contract gives it category exclusivity', 'Sell it and hide the sign', 'Ask the umpires'],
          right: 1,
          why: 'Category exclusivity means only one partner in that category. Selling to a rival breaks the contract and the trust behind it.',
        },
      },
      {
        say: 'Now the renewal. Put the terms simply.',
        board: {
          title: 'The renewal proposal',
          lines: [
            'Last season: what was delivered and what it achieved',
            'Next season: the package and its rate-card value',
            'The price, and any multi-year discount',
            'Escalator: a set yearly rise, such as 3%',
          ],
        },
      },
      {
        solve: {
          title: 'A three-year deal with an escalator',
          prompt: 'You propose $22,000 for next season, rising 3% each year for three seasons. What is the total contract value over the three seasons, in dollars? Round to the nearest dollar.',
          answer: 68000,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$68,000', '67,999.80'],
          hints: [
            'Year 2 = 22,000 × 1.03. Year 3 = year 2 × 1.03.',
            '22,000 + 22,660 + 23,339.80.',
          ],
          solution: 'Year 1: $22,000. Year 2: 22,000 × 1.03 = $22,660. Year 3: 22,660 × 1.03 = $23,339.80. Total = $67,999.80, or about $68,000.',
          after: 'Say both in the proposal: the yearly price and the total. Sponsors budget by the year.',
        },
      },
      { say: 'Be careful with gifts. Many companies limit what their staff may accept from vendors.' },
      { say: 'Hospitality goes to the company under the contract, never as a private favor to the one person who signs.' },
      {
        check: {
          ask: 'The credit union’s marketing manager asks for four free playoff tickets for his family, outside the contract. What is the best reply?',
          replies: ['Send them quietly to keep him happy', 'Point to the contract’s hospitality and check his company’s gift policy first', 'Refuse to speak to him again', 'Charge him double'],
          right: 1,
          why: 'Extra gifts to one person can break his employer’s rules and look like a bribe for the renewal. Keep hospitality inside the contract, and in the open.',
        },
      },
      {
        explain: {
          ask: 'Explain to Priscilla how you decide a sponsorship’s price and why the recap report matters for the renewal.',
          look: ['rate card', 'assets', 'recap', 'proof', 'make-good'],
          model: 'I price each asset from the rate card, by impressions or by unit, and add them up. The recap shows the sponsor what was really delivered, with proof, and offers a make-good for anything missed. A sponsor who trusts the recap renews.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit three. Next unit, you carry one real project of your own from plan to finish.' },
    ],
    recap: [
      'Partnership sales run on an inventory, a rate card, a CRM, the contract and a recap report.',
      'Price a package asset by asset: impressions at a CPM, units at a rate, then add them up.',
      'Report shortfalls honestly with a make-good; respect category exclusivity and gift rules.',
      'A renewal shows what was delivered, the package value, the price and any escalator.',
    ],
    words: [
      { term: 'inventory', means: 'every sponsorship asset a team has to sell' },
      { term: 'rate card', means: 'a list of prices for each asset' },
      { term: 'CRM', means: 'customer relationship management software that records every contact and deal' },
      { term: 'recap report', means: 'a report to a sponsor proving what was delivered' },
      { term: 'make-good', means: 'extra value given to make up for something promised and not delivered' },
      { term: 'category exclusivity', means: 'a promise that a sponsor is the only partner in its kind of business' },
      { term: 'escalator', means: 'a set yearly rise in a contract’s price' },
    ],
    homework: {
      deed: 'Draft a sponsorship inventory and recap for a real local team or event',
      how: '1. Visit a local team, school or community event in person or online. 2. List eight sponsor assets you can see, such as signs, posts or named nights. 3. Make an honest rate card with your reasons for each price. 4. Draft a one-page recap for one sponsor you saw, marking which proof you would need. Do not contact the sponsor. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sm303-13',
    title: 'Your project, step one: choose the department and plan',
    minutes: 13,
    goals: [
      'Choose a real athletic department and find its public financial data',
      'Set three questions your analysis will answer',
      'Write a project brief with four deliverables and a schedule',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one real thing: a finance brief on a real college athletic department, from public data. You keep it.',
        board: {
          title: 'SM 303 · Lesson 13: Plan the Project',
          lines: [
            'Choose a department and find its data',
            'Three questions to answer',
            'Four deliverables',
            'A schedule you will keep',
          ],
        },
      },
      { say: 'Why this project? It uses every skill of the class on real numbers, it needs no one’s permission, and it ends in a document you can show an employer.' },
      {
        say: 'Your data sources. Both are free and public.',
        board: {
          title: 'Where the numbers are (U.S.)',
          lines: [
            'EADA: every coed college with sports that gets federal aid',
            'It gives revenue, expenses and athletes, by sport',
            'Knight-Newhouse database: public Division I schools',
            'It splits out subsidy: student fees and school support',
            'The school’s own budget pages and news stories',
          ],
        },
      },
      { say: 'One trap to know now. In EADA, many schools report revenue equal to expenses, because school support is counted as revenue.' },
      { say: 'So do not read equal totals as “it pays its own way.” Look for the subsidy split before you say that.' },
      { say: 'Choose a school you care about: your own, one near you, or one you would like to work for. Check first that it has at least five years of data.' },
      {
        say: 'Next, your questions. An analysis without questions is a pile of numbers.',
        board: {
          title: 'Three questions for your brief',
          lines: [
            '1. Does the department pay its own way, or how much is subsidy?',
            '2. Which sports cost the most per athlete?',
            '3. How fast are costs growing, and is revenue keeping up?',
            'Plus one what-if: a revenue drop or a new cost',
          ],
        },
      },
      {
        check: {
          ask: 'A friend picks a private school for the project and finds no subsidy line in EADA. What should he do?',
          replies: ['Make up a subsidy number', 'Use EADA for what it shows, and say plainly that the subsidy split is not public', 'Quit the project', 'Call the school’s donors'],
          right: 1,
          why: 'Private schools need not publish everything. An honest analysis says what the data can and cannot show. That limit belongs in the brief.',
        },
      },
      { say: 'A first look at scale helps you plan. Take the department’s total expenses and divide by its athletes.' },
      { say: 'That one number tells you what kind of program it is, and what to compare it with.' },
      {
        solve: {
          title: 'A first look at scale',
          prompt: 'A department reports $36 million in total expenses and 450 athletes. What does it spend per athlete, in dollars?',
          answer: 80000,
          unit: 'dollars',
          accept: ['$80,000'],
          hints: [
            'Total expenses ÷ number of athletes.',
            '36,000,000 ÷ 450.',
          ],
          solution: '36,000,000 ÷ 450 = $80,000 per athlete. A Division III school might spend a small fraction of that; a big Division I program far more.',
          after: 'Write your school’s figure in your plan. It is the first line of your brief.',
        },
      },
      {
        say: 'Now the four deliverables. Each is something you can show someone.',
        board: {
          title: 'The four deliverables',
          lines: [
            '1. A spreadsheet: five years of revenue and expenses',
            '2. Two charts: the trend and cost per athlete by sport',
            '3. One what-if scenario, with its numbers',
            '4. A one-page finance brief with your sources',
          ],
        },
      },
      { say: 'Book four sittings of about forty minutes now: plan, build, check, finish. A project without dates tends to become a wish.' },
      {
        check: {
          ask: 'Which question is best for your brief?',
          replies: ['Is this department good?', 'How much did expenses grow in five years, and did revenue keep up?', 'Who is the best coach?', 'Will they win next year?'],
          right: 1,
          why: 'A good analysis question can be answered from the numbers. “Good” and “best” cannot, and next year’s scores are not finance.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'In 50 to 130 words, write your project brief: name the school and your data sources, state your three questions, and list the four deliverables.',
          starter: 'I will look at a school’s money.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Names a data source', uses: 'EADA|Equity in Athletics|Knight', flags: 'i' },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Lists the spreadsheet', uses: 'spreadsheet', flags: 'i' },
            { name: 'Lists the scenario', uses: 'scenario|what-if|what if', flags: 'i' },
            { name: 'Lists the brief', uses: 'brief', flags: 'i' },
          ],
          hints: [
            'Open with the school and the sources: “I will study … using EADA data for …”.',
            'Write your questions as real questions, each ending in a question mark.',
            'End with the deliverables: a spreadsheet, two charts, a what-if scenario and a one-page brief.',
          ],
          solution: 'I will study the athletic department at State University using five years of EADA data and the Knight-Newhouse database. My questions: How much of the department’s revenue is subsidy from students and the school? Which sports cost the most per athlete? Are expenses growing faster than earned revenue? I will deliver a spreadsheet of five years of revenue and expenses, two charts, one what-if scenario on a 20% drop in media money, and a one-page finance brief with sources. I will work in four sittings of about 40 minutes.',
          review: 'A good brief names a real school and real public sources, asks answerable questions, and lists the four deliverables clearly.',
          after: 'That is your plan in one paragraph. Keep it beside you while you work.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: one thing EADA data can tell you and one thing it cannot.',
          example: 'It tells me each sport’s expenses and number of athletes. It does not clearly show how much of the revenue is subsidy, because school support is counted as revenue.',
        },
      },
      { say: 'Next sitting: you build the spreadsheet and the charts.' },
    ],
    recap: [
      'The project: a finance brief on a real athletic department, built from public data you can cite.',
      'EADA covers revenue, expenses and athletes by sport; Knight-Newhouse splits out subsidy for public Division I schools.',
      'Three answerable questions, four deliverables, and four sittings booked now.',
    ],
    words: [
      { term: 'public data', means: 'information anyone may read and use, such as government reports' },
      { term: 'data source', means: 'where a number comes from, named so others can check it' },
      { term: 'deliverable', means: 'a finished thing a project promises to produce' },
      { term: 'project brief', means: 'a short paragraph saying what a project is and what it will deliver' },
    ],
    homework: {
      deed: 'Choose your school, find its data and write your project brief',
      how: '1. Choose a school and open its EADA pages, and the Knight-Newhouse database if it is a public Division I school. 2. Check you can get five years of totals and sport-by-sport figures. 3. Work out its expenses per athlete for the latest year. 4. Write your brief of 50 to 130 words and book four 40-minute sittings. About 35 minutes.',
      link: 'https://ope.ed.gov/athletics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sm303-14',
    title: 'Your project, step two: build the spreadsheet',
    minutes: 14,
    goals: [
      'Lay out five years of a department’s numbers in a clean spreadsheet',
      'Add formulas for shares, cost per athlete and yearly growth',
      'Make two clear charts from the data',
    ],
    steps: [
      {
        say: 'Today you build. By the end of this sitting your spreadsheet should hold every number your brief will need, with formulas, not typed answers.',
        board: {
          title: 'SM 303 · Lesson 14: Build It',
          lines: [
            'One clean layout',
            'Formulas for shares and cost per athlete',
            'Growth over five years',
            'Two charts',
          ],
        },
      },
      { say: 'Use Excel or Google Sheets; both are fine and Sheets is free. Make one tab for raw data as you found it, and one tab for your work.' },
      { say: 'Never type over the raw data. If you make a mistake later, you can always go back to what the source said.' },
      { say: 'Write the source and the date you downloaded it at the top of the raw tab. Public data gets revised, and you want to know which version you used.' },
      {
        say: 'Here is a layout that works.',
        board: {
          title: 'The work tab',
          lines: [
            'Columns: the five years, oldest on the left',
            'Rows: each revenue line, then total revenue',
            'Then each expense line, then total expenses',
            'Then athletes, cost per athlete, subsidy share',
            'A notes column: the source of every row',
          ],
        },
      },
      {
        say: 'Now the formulas. Each one you already know from this class.',
        board: {
          title: 'Formulas to use',
          lines: [
            'Share: =B5/B$10 (a line ÷ total, row fixed)',
            'Cost per athlete: =B20/B21',
            'Growth for one year: =C10/B10-1',
            'Growth a year, years B to F: =(F10/B10)^(1/4)-1',
            'Totals: =SUM(B2:B9), never added by hand',
          ],
        },
      },
      { say: 'The last growth formula is the compound annual growth rate, or CAGR. It is the steady yearly rate that gets you from the first year to the last.' },
      { say: 'Five years of data means four steps of growth, so the power is one over four. Using five is the most common slip in this formula.' },
      {
        solve: {
          title: 'Compound annual growth rate',
          prompt: 'A department’s expenses grew from $40 million in the first year of your data to $52 million in the fifth year. What is the compound annual growth rate, in percent? Give one decimal place.',
          answer: 6.8,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Five years of data is four years of growth: CAGR = (52 ÷ 40)^(1/4) − 1.',
            '52 ÷ 40 = 1.3. The fourth root of 1.3 is about 1.068.',
          ],
          solution: '52 ÷ 40 = 1.30. 1.30^(1/4) ≈ 1.0678. CAGR ≈ 6.8% a year. The simple total growth is 30%, but per year it is about 6.8%.',
          after: 'Now do the same for revenue. If revenue grows more slowly, that is the headline of your brief.',
        },
      },
      {
        check: {
          ask: 'Expenses rose 30% over four years of growth. A teammate writes “7.5% a year” by dividing 30 by 4. Why is that a little off?',
          replies: ['It is exactly right', 'Growth compounds, so the true yearly rate is a bit lower, about 6.8%', 'It should be 30% a year', 'You should multiply by 4'],
          right: 1,
          why: 'Each year grows on top of the last. Dividing the total by the years ignores that, so it overstates the yearly rate. CAGR fixes it.',
        },
      },
      {
        lab: {
          title: 'Check the sheet’s formulas',
          at: 1,
          intro: 'Come to the planning board. Priscilla built her sheet last night and something looks odd. Let’s find it before it reaches a chart.',
          steps: [
            {
              do: 'Look at the share row',
              see: 'Ticket revenue shows 12% of the total. The lines below it show 400%, 380% and a #DIV/0! error. The formula was copied down without fixing anything.',
            },
            {
              do: 'Find the cause',
              ask: 'Her formula is =B5/B10, copied down the column. What went wrong?',
              replies: ['Nothing; those lines grew fast', 'The total’s cell moved down too; it needs the row fixed, =B5/B$10', 'She should add instead of divide'],
              right: 1,
              why: 'Copied down, B10 becomes B11, B12 and so on. B$10 keeps the row fixed but lets the column move, so copied across, each year still uses its own total.',
            },
            {
              do: 'Fix it and recheck',
              see: 'Every share is now between 0% and 100%, and each year’s revenue shares add to 100%. That sum is a check she keeps in a row at the bottom.',
            },
          ],
          record: 'In your own words: one quick check that would catch a broken formula.',
          after: 'Shares that add to 100% and totals that match the source catch most spreadsheet errors.',
        },
      },
      {
        say: 'Last, two charts. Keep them plain.',
        board: {
          title: 'Two charts',
          lines: [
            'Chart 1: a line chart, revenue and expenses by year',
            'Chart 2: a bar chart, cost per athlete by sport, sorted',
            'A title that states the finding, not just the topic',
            'Label the units: $ millions, dollars per athlete',
          ],
        },
      },
      { say: 'A finding title says what to see. “Expenses grew faster than earned revenue” beats “Revenue and expenses.” Write it after you look at the data.' },
      { say: 'And keep the axis honest. A bar chart starts at zero, or a small difference looks huge.' },
      {
        check: {
          ask: 'Which is the best title for the line chart?',
          replies: ['Chart 1', 'Revenue and Expenses', 'Expenses grew 30% in four years; earned revenue grew 12%', 'Wow, look at this'],
          right: 2,
          why: 'A finding title tells the reader what the chart shows, with numbers. A label alone leaves them to work it out.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why keep a raw data tab you never type over?',
          example: 'So I can always check my work against what the source said, and fix a mistake without searching for the original again.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting you check every number, test a what-if, and get one person to review your work.' },
    ],
    recap: [
      'Keep a raw data tab untouched and a work tab with formulas, never typed answers.',
      'Use shares with a fixed total row, cost per athlete, and CAGR = (last ÷ first)^(1 ÷ years of growth) − 1.',
      'Two plain charts with finding titles and labeled units.',
    ],
    words: [
      { term: 'compound annual growth rate (CAGR)', means: 'the steady yearly rate that grows a first value into a last one' },
      { term: 'absolute reference', means: 'a cell reference fixed with $ so it does not move when copied' },
      { term: 'raw data', means: 'numbers as they came from the source, before any work' },
      { term: 'finding title', means: 'a chart title that states what the chart shows' },
    ],
    homework: {
      deed: 'Build your five-year spreadsheet and two charts',
      how: '1. In Excel or Google Sheets, make a raw data tab with five years of your school’s EADA figures, and a work tab. 2. Add totals, shares, cost per athlete and CAGR with formulas. 3. Make the line chart and the sorted bar chart, each with a finding title. 4. Save the file with today’s date in its name. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sm303-15',
    title: 'Your project, step three: check it and test a what-if',
    minutes: 14,
    goals: [
      'Tie every total back to the source and run sanity checks',
      'Build one what-if scenario and measure its effect',
      'Get one honest review and improve the work from it',
    ],
    steps: [
      {
        say: 'Today you check, test and improve. A finance brief is only as good as its worst number, so we hunt for that number before anyone else does.',
        board: {
          title: 'SM 303 · Lesson 15: Check and Improve',
          lines: [
            'Tie out to the source',
            'Sanity checks',
            'One what-if scenario',
            'A reviewer and a fix list',
          ],
        },
      },
      { say: 'First, tie out. Every total on your work tab should match the total in the source, to the dollar. If it does not, find out why before you go on.' },
      {
        say: 'Then the sanity checks. Each one takes a minute.',
        board: {
          title: 'Sanity checks',
          lines: [
            'Sport lines add up to the reported total',
            'Shares are between 0% and 100% and sum to 100%',
            'No year jumps more than about 25% without a reason',
            'Cost per athlete is plausible for the division',
            'A second source agrees: Knight-Newhouse, news, the school',
          ],
        },
      },
      { say: 'A big jump is not always an error. A new conference, a new stadium or the start of revenue sharing can move a line.' },
      { say: 'When you find a jump, find its reason too, and write it in your notes column. It may become a finding.' },
      {
        check: {
          ask: 'Your sheet’s total expenses for one year are $2.1M higher than EADA reports. What do you do first?',
          replies: ['Change the EADA number to match', 'Recheck your sport lines and formulas against the raw tab', 'Ignore it; it is small', 'Delete that year'],
          right: 1,
          why: 'The source is the reference. Usually a line was typed twice or a formula covers the wrong range. Fix your work, never the source.',
        },
      },
      { say: 'Now the what-if. A good brief does not only describe the past. It shows what would happen if one big thing changed.' },
      { say: 'Put the scenario on its own tab, linked to the work tab, so your real numbers stay untouched.' },
      {
        say: 'Here is a common one. Numbers made up; use your own school’s.',
        board: {
          title: 'What-if: media money falls 20%',
          lines: [
            'Revenue $60M, of which conference and media $15M',
            'Expenses $60M: balanced today',
            'Media falls 20%: 0.20 × 15 = $3M less',
            'New gap: 60 − 57 = $3M',
          ],
        },
      },
      {
        solve: {
          title: 'Your what-if gap',
          prompt: 'A department has $48 million of revenue, including $12 million of conference and media money, and $48 million of expenses. If media money falls 25% and nothing else changes, what is the new yearly gap, in millions of dollars?',
          answer: 3,
          unit: 'million dollars',
          accept: ['$3M', '3 million'],
          hints: [
            'Media falls by 25% of $12 million.',
            '0.25 × 12 = 3. Revenue becomes 45 against expenses of 48.',
          ],
          solution: 'Drop = 0.25 × 12 = $3M. Revenue = 48 − 3 = $45M. Gap = 48 − 45 = $3M a year.',
          after: 'Now put the gap in words: what would have to be cut, or who would have to pay, to cover it?',
        },
      },
      {
        solve: {
          title: 'The gap as a share of spending',
          prompt: 'That $3 million gap, as a percent of the department’s $48 million of expenses, is how big? Give one decimal place.',
          answer: 6.3,
          tolerance: 0.06,
          unit: 'percent',
          hints: [
            'Gap ÷ expenses.',
            '3 ÷ 48 = 0.0625.',
          ],
          solution: '3 ÷ 48 = 0.0625, about 6.3% of spending. That is close to the 6.8% cut from Lesson 10, a large share for one year.',
          after: 'A share lets your reader feel the size of a number. Use one beside every big dollar figure.',
        },
      },
      { say: 'Last, a reviewer. Ask one person to read your sheet and a draft: a classmate, a teacher, or someone who works with budgets.' },
      { say: 'Do not ask “Is it good?” You will get a polite yes. Give them three specific questions instead.' },
      {
        say: 'Ask your reviewer these.',
        board: {
          title: 'Three questions for your reviewer',
          lines: [
            'Which number do you trust least, and why?',
            'Is anything unclear in the charts or the draft?',
            'What would you want to know that is not here?',
            'Then write a fix list and work through it',
          ],
        },
      },
      {
        check: {
          ask: 'Your reviewer says, “I don’t believe the football cost per athlete.” What is the best response?',
          replies: ['Defend it without looking', 'Show the source and the formula, and recheck it together', 'Delete football', 'Change it to a rounder number'],
          right: 1,
          why: 'Doubt is a gift. Show where the number came from and how it was figured. If it holds, you can explain it; if not, you found an error in time.',
        },
      },
      {
        explain: {
          ask: 'Explain to a classmate what “tying out” a spreadsheet means and why you do it before anything else.',
          look: ['source', 'total', 'match', 'error'],
          model: 'Tying out means checking that my totals match the source’s totals exactly. If they do not, there is an error in my sheet, and every chart and sentence built on it would be wrong. So I fix that first.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting is the last. You finish the brief, show it, and learn how to talk about it in a job interview.' },
    ],
    recap: [
      'Tie every total to the source, then run sanity checks: sums, shares, jumps, plausibility and a second source.',
      'A what-if changes one big line and measures the gap in dollars and as a share of spending.',
      'Ask one reviewer three questions, write a fix list, and fix your work, never the source.',
    ],
    words: [
      { term: 'tie out', means: 'check that your totals match the source’s totals exactly' },
      { term: 'sanity check', means: 'a quick test of whether a number is plausible' },
      { term: 'scenario', means: 'a what-if version of the numbers with one big change' },
      { term: 'fix list', means: 'the list of problems found in review, worked through one by one' },
    ],
    homework: {
      deed: 'Tie out your sheet, run one what-if and get one review',
      how: '1. Tie every total in your sheet to the EADA source and run the five sanity checks. 2. Add a scenario tab: one big change, such as media money falling 20%, with the gap in dollars and percent. 3. Send your sheet and a draft paragraph to one reviewer with the three questions. 4. Write a fix list and work through it. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sm303-16',
    title: 'Your project, step four: finish the brief and show it',
    minutes: 14,
    goals: [
      'Write a one-page finance brief with findings, a what-if and sources',
      'Share it and describe it on a résumé and in an interview',
      'Choose your next step in sport finance',
    ],
    steps: [
      {
        say: 'The last sitting. Today the work becomes a document someone else can read in five minutes and trust. Then we talk about how to use it.',
        board: {
          title: 'SM 303 · Lesson 16: Finish and Show',
          lines: [
            'The one-page brief',
            'Sharing it honestly',
            'Your résumé line and your interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'This is the shape of the brief.',
        board: {
          title: 'The one-page finance brief',
          lines: [
            'Bottom line: two sentences a busy reader can stop after',
            'Three findings, each with a number, charted where it helps',
            'The what-if and what it would mean',
            'Limits of the data, said plainly',
            'Sources, with links and years',
          ],
        },
      },
      { say: 'The bottom line goes first, as in the cap memo. Write it last, after the findings, so it says what you actually found.' },
      { say: 'Each finding pairs a dollar figure with a share or a rate. “$12 million, up 30% in four years” is easier to grasp than either number alone.' },
      {
        solve: {
          title: 'A headline number for the brief',
          prompt: 'Your school’s earned revenue rose from $25 million to $28 million over the same four years in which expenses rose from $40 million to $52 million. By how many percentage points did expense growth beat earned revenue growth?',
          answer: 18,
          unit: 'percentage points',
          hints: [
            'Expense growth: 52 ÷ 40 − 1. Revenue growth: 28 ÷ 25 − 1.',
            '30% − 12%.',
          ],
          solution: 'Expenses: 52 ÷ 40 − 1 = 30%. Earned revenue: 28 ÷ 25 − 1 = 12%. Difference = 30 − 12 = 18 percentage points.',
          after: 'There is your headline: costs grew 30% while earned revenue grew 12%. The gap is filled by subsidy.',
        },
      },
      { say: 'A word on tone. Your brief describes; it does not accuse. A department that relies on subsidy may be doing exactly what its school wants.' },
      {
        check: {
          ask: 'Which sentence belongs in your brief’s limits section?',
          replies: ['This school wastes money', 'EADA counts school support as revenue, so the subsidy split is from Knight-Newhouse', 'My numbers are perfect', 'Nobody should read this'],
          right: 1,
          why: 'A limits section says what the data can and cannot show and how you handled it. Opinions about waste do not belong there.',
        },
      },
      {
        say: 'Now share it. A finished brief no one sees helps no one.',
        board: {
          title: 'Sharing it',
          lines: [
            'Send it to a professor or adviser for comments',
            'Put it in your portfolio as a PDF, with sources',
            'Say clearly it is your own student analysis',
            'Never present it as the school’s official report',
          ],
        },
      },
      { say: 'Your résumé line should say what you did, with what, and what it showed. Lead with a strong verb, and put a real number in it.' },
      {
        say: 'For an interview, tell it as a short story.',
        board: {
          title: 'Telling it in an interview',
          lines: [
            'Situation: the question you set out to answer',
            'Task: what you had to build',
            'Action: data, spreadsheet, checks, what-if',
            'Result: the finding, and what you would do next',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: ['Worked on a sports project', 'Analyzed five years of public athletics data; found costs grew 30% vs. 12% for revenue', 'Good with Excel and sports', 'Responsible for finance stuff'],
          right: 1,
          why: 'It names what you did, with what data, and a real result in numbers. The others could describe almost anything.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet and summary',
          kind: 'write',
          prompt: 'In 40 to 110 words, write one résumé bullet for this project, then a two- or three-sentence summary you could say in an interview.',
          starter: 'Did a project about money in sports.',
          tests: [
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Analyzed|Built|Modeled|Evaluated|Assessed|Created|Produced)', flags: 'i' },
            { name: 'Has a number in it', uses: '\\d' },
            { name: 'Names the data or the tool', uses: 'EADA|public data|spreadsheet|Excel|Sheets', flags: 'i' },
            { name: 'Gives a finding', uses: 'found|showed|grew|rose', flags: 'i' },
          ],
          hints: [
            'Start the bullet with a verb: “Analyzed five years of …”.',
            'Add the data source, the tool and one result with numbers.',
            'Then the summary: the question, what you built, and what you found.',
          ],
          solution: 'Analyzed five years of public EADA data for State University athletics in a spreadsheet model; found expenses grew 30% while earned revenue grew 12%, and modeled a 20% media-revenue drop.\n\nIn interview: I wanted to know whether my school’s athletic department pays its own way. I built a five-year spreadsheet from public data, checked every total against the source, and tested a what-if. I found costs growing more than twice as fast as earned revenue, with the gap filled by student fees and school support.',
          review: 'A strong verb, real numbers, the data and tool named, and a clear finding; the summary tells the question, the work and the result.',
          after: 'That bullet and that story are yours. Use them in every application for a sport business role.',
        },
      },
      { say: 'What next? If you liked this, learn financial modeling in a spreadsheet, take corporate finance and accounting, and read the Sports Business Journal.' },
      { say: 'For jobs, look at athletic business offices, ticket operations and team finance departments.' },
      { say: 'Groups like the Collegiate Athletic Business Management Association connect people in this work. Many of them started as interns.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the one finding from your project you would tell an employer, and the next skill you want to learn.',
          example: 'My school’s costs grew 30% in four years while earned revenue grew 12%. Next I want to learn financial modeling so I can project the next five years.',
        },
      },
      { say: 'That is SM 303. You can read a budget, fit a contract under a cap, price a bond and value a team or a deal. Use it well.' },
    ],
    recap: [
      'A finance brief: bottom line first, three findings with numbers and charts, a what-if, limits and sources.',
      'Share it as your own student analysis, never as an official report, and describe it with a strong verb and a real number.',
      'Tell it in interviews as situation, task, action and result; next, learn financial modeling, accounting and corporate finance.',
    ],
    words: [
      { term: 'bottom line', means: 'the main conclusion, stated first' },
      { term: 'percentage point', means: 'the plain difference between two percentages' },
      { term: 'portfolio', means: 'a collection of your finished work to show employers' },
      { term: 'financial modeling', means: 'building a spreadsheet that projects a business’s future numbers' },
    ],
    homework: {
      deed: 'Finish your finance brief, share it and write your résumé line',
      how: '1. Write the one-page brief: bottom line, three findings with numbers and charts, the what-if, limits and sources. 2. Save it as a PDF and send it to one professor, adviser or mentor for comments. 3. Add the résumé bullet to your résumé and practice the interview summary aloud twice. 4. Write down the next skill you will learn. About 45 minutes.',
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
  {
    ask: 'An NFL player signs a four-year deal with a $16M signing bonus. His base salary this year is $4M. What is his cap hit this year?',
    replies: ['$20 million', '$4 million', '$16 million', '$8 million'],
    right: 3,
    why: 'The bonus is spread evenly: 16 ÷ 4 = $4M a year. Cap hit = base 4 + proration 4 = $8M. The $20M is the cash paid this year, not the cap hit.',
  },
  {
    ask: 'A player with $6M of bonus slices still uncounted is released before June 1. His cap hit if kept would have been $10M. How much cap space does cutting him save this year?',
    replies: ['$4 million', '$10 million', '$6 million', '$16 million'],
    right: 0,
    why: 'All $6M of remaining slices become dead money this year. Savings = cap hit 10 − dead money 6 = $4M.',
  },
  {
    ask: 'A game has $30,000 of fixed costs. Tickets are $10 and each fan adds $2 of variable cost. How many fans are needed to break even?',
    replies: ['3,000', '3,750', '15,000', '2,500'],
    right: 1,
    why: 'Each fan contributes 10 − 2 = $8. Break-even = 30,000 ÷ 8 = 3,750 fans. Dividing by the full $10 price ignores the cost each fan adds.',
  },
  {
    ask: 'A city’s stadium bond costs $10M a year in level payments. The stadium brings $2.5M a year in NET new tax revenue. What is the coverage?',
    replies: ['400%', '75%', '25%', '2.5%'],
    right: 2,
    why: 'Coverage = new tax revenue ÷ payment = 2.5 ÷ 10 = 25%. The other 75% of the payment comes from taxes residents would pay anyway.',
  },
  {
    ask: 'Five comparable clubs sold at 3.9, 4.6, 4.8, 5.1 and 9.0 times revenue. Which multiple best anchors a value for a typical club?',
    replies: ['9.0, the highest sale', '5.48, the average', '3.9, the lowest sale', '4.8, the median'],
    right: 3,
    why: 'The median is the middle of the sorted list, 4.8. The one 9.0 sale drags the average up; note it as an outlier rather than letting it set the value.',
  },
  {
    ask: 'A sponsor will pay $100,000 at the end of each of the next two years. At a 10% discount rate, what is the deal worth today?',
    replies: ['About $173,554', '$200,000', '$220,000', '$180,000'],
    right: 0,
    why: '100,000 ÷ 1.10 = 90,909 and 100,000 ÷ 1.21 = 82,645. Together about $173,554. Money paid later is worth less today.',
  },
  {
    ask: 'An agent offers to take less salary if the team privately promises his client a paid job after retirement, kept out of the contract. What is this?',
    replies: ['A normal restructure', 'Cap circumvention: a hidden side deal that breaks league rules', 'A signing bonus', 'A make-good'],
    right: 1,
    why: 'Every term must be in the filed contract. Hidden promises to lower the cap number are circumvention, punished with fines, lost picks and voided deals.',
  },
  {
    ask: 'An impact study counts $60M of arena spending with a multiplier of 2.5. Only 20% comes from outside the county, and a fair county multiplier is 1.5. What is the net impact?',
    replies: ['$150 million', '$90 million', '$18 million', '$30 million'],
    right: 2,
    why: 'New outside spending = 0.20 × 60 = $12M. Times 1.5 = $18M. The $150M counts residents’ spending that would have stayed in town anyway.',
  },
  {
    ask: 'A sponsor was promised 150 radio reads at $50 each, and the station log shows 130 were aired. What should the recap report do?',
    replies: ['Report 150 to keep the sponsor happy', 'Leave radio out of the recap', 'Show the 20-read shortfall and offer a $1,000 make-good', 'Charge the sponsor for the extra time'],
    right: 2,
    why: 'Report the truth: 20 reads short, worth 20 × $50 = $1,000, and offer a make-good. Sponsors check, and honest recaps win renewals.',
  },
  {
    ask: 'A department’s expenses grew from $50M to $60.5M over two years. What is the compound annual growth rate?',
    replies: ['10.5%', '21%', '10%', '5%'],
    right: 2,
    why: '60.5 ÷ 50 = 1.21, and the square root of 1.21 is 1.10, so 10% a year. Simply halving the 21% total gives 10.5%, which ignores compounding.',
  },
];
