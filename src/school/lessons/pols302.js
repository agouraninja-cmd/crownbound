// POLS 302 — Public Policy & Administration. Professor Ilhan Barutcu, the
// Council Chamber (the Agora, Highstrand Commons). Defining a problem and
// setting an agenda; writing and passing a policy; budgets and running a public
// agency; measuring whether a policy worked — as an introductory public policy
// course teaches them. Its stations: 0 the demonstration table (case cards and
// tokens), 1 the lectern (Odalys, the debate student), 2 the ballot table.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pols302-1',
    title: 'Defining a problem and setting an agenda',
    minutes: 13,
    goals: [
      'Tell a condition from a public problem',
      'Define a problem with a clear measure and a clear cause',
      'Explain how an issue reaches the agenda, using the three streams',
    ],
    steps: [
      {
        say: 'Welcome to Public Policy. Every park, bus line and food inspection you rely on began with someone noticing a problem. First job: define one well.',
        board: {
          title: 'POLS 302 · Lesson 1: Problems and agendas',
          lines: [
            'A condition is not yet a public problem',
            'Defining a problem with numbers and causes',
            'Why some issues get attention and others wait',
            'The three streams and the policy window',
          ],
        },
      },
      { say: 'Start with a distinction. A condition is just how things are. It becomes a problem when many think it is wrong and that government could act.' },
      { say: 'Winter is cold. That is a condition. People freezing because their landlord will not heat the building is a problem, since a rule could change it.' },
      {
        say: 'How a problem is defined shapes what gets tried. Copy the parts of a good definition. A weak one is “crime is bad.” A strong one points at a measure.',
        board: {
          title: 'A good problem definition',
          lines: [
            'Who is affected, and where?',
            'How big is it, with a number and a comparison?',
            'What is the likely cause, and what is the evidence?',
            'What would count as better?',
          ],
        },
      },
      { say: 'Numbers need care. A raw count can mislead, since big cities have more of everything. Analysts use rates: the count over the population.' },
      {
        say: 'Copy the rate formula. You will use it for the rest of your career, in any field that counts people.',
        board: {
          title: 'Counts and rates',
          lines: [
            'Rate = count ÷ population × a round number',
            'Per 10,000 for fires or crashes; per 100,000 for rare events',
            'Compare rates, not counts, between places of different size',
            'Also compare the same place over time',
          ],
        },
      },
      {
        solve: {
          title: 'Counts and rates',
          prompt: 'Town A has 60,000 residents and 30 house fires a year. Town B has 150,000 residents and 45 house fires. How many fires per 10,000 residents does Town A have?',
          answer: 5,
          unit: 'fires per 10,000',
          hints: [
            'Divide the fires by the population, then scale to 10,000. Or find how many 10,000s are in 60,000.',
            '60,000 is 6 tens of thousands, so 30 ÷ 6.',
          ],
          solution: 'Town A: 30 fires ÷ 6 groups of 10,000 = 5 per 10,000. Town B: 45 ÷ 15 = 3 per 10,000. Town B has more fires, but Town A has the higher rate.',
          after: 'Five against three. Town B has more fires. Town A has the bigger problem for its size. That is why rates matter.',
        },
      },
      {
        check: {
          ask: 'A mayor says, “Our city had 200 burglaries, the most in the county!” Why is that weak evidence of a bigger problem?',
          replies: ['Burglaries cannot be counted', 'It is a count; a larger city has more of everything, so compare rates per resident', 'The mayor may be lying about size', 'Counts are always better than rates'],
          right: 1,
          why: 'A raw count ignores population. A city of a million will have more burglaries than a town of five thousand, even if each resident is safer.',
        },
      },
      { say: 'Numbers also need context. A rate of five fires per 10,000 means little alone. Compare it with a similar town, or with the same town last year.' },
      { say: 'Next, causes. Blame the wrong one and the policy misses. Slow buses might come from traffic, long stops or too few buses. Each has its own fix.' },
      {
        say: 'Now the agenda. Thousands of problems exist, and only a few get attention. John Kingdon, in 1984, described three streams that must come together.',
        board: {
          title: 'Kingdon’s three streams (1984)',
          lines: [
            'Problem stream: a condition is seen as a problem',
            'Policy stream: workable solutions are ready',
            'Politics stream: public mood and officeholders are receptive',
            'Policy window: when all three meet, change is possible',
          ],
        },
      },
      { say: 'Windows open on events. A disaster, a scandal or an election can open one. Advocates who already have a solution ready are the ones who walk through.' },
      { say: 'Let us practice. I have three cards, each from a different city. Your job is to say whether a window is open, and what is missing if not.' },
      {
        lab: {
          title: 'Spotting the window',
          at: 0,
          intro: 'Come to the demonstration table. Three cards each describe a city and a stalled issue. Decide whether a window is open.',
          steps: [
            {
              do: 'Read card one',
              see: 'A bridge collapse kills no one but closes a main road for months. Newspapers run the story daily, engineers publish a repair plan, and the council is under pressure to act.',
            },
            {
              do: 'Judge card one',
              ask: 'Is a policy window open?',
              replies: ['Yes: the problem is seen, a plan exists and officials are pressed', 'No: a bridge is not a policy issue', 'Cannot be told'],
              right: 0,
              why: 'A visible problem, a ready solution and an attentive political mood all meet. This is the moment a window opens.',
            },
            {
              do: 'Read card two',
              see: 'Many people dislike a city’s slow permit process. But no one has a concrete proposal, the council has no interest, and the story is not in the news.',
            },
            {
              do: 'Judge card two',
              ask: 'What is missing?',
              replies: ['Nothing; it will pass soon', 'A ready solution and political attention', 'A condition'],
              right: 1,
              why: 'The condition exists, but the policy and politics streams are missing. An advocate’s best move is to draft a concrete proposal and wait for a window.',
            },
            {
              do: 'Read card three',
              see: 'After a flood, an advocate brings a drawn-up plan for a flood-warning system that she has pushed for five years. The council adopts it within weeks.',
            },
            {
              do: 'Name why it worked',
              ask: 'Why did the plan pass so quickly?',
              replies: ['Luck alone', 'The solution was ready when the window opened', 'Floods always cause new laws'],
              right: 1,
              why: 'Kingdon’s point: policy entrepreneurs prepare solutions in advance. When an event opens a window, the ready proposal is the one that moves.',
            },
          ],
          record: 'In your own words: pick a problem you care about and say which stream is the weakest right now.',
          after: 'Good problems wait for windows, and prepared people use them. That is much of what policy work is.',
        },
      },
      { say: 'One caution. A window is not a promise. Opponents have solutions ready too, and a window can close fast, so preparation matters on both sides.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'An advocate has a detailed plan, but the issue is out of the news and leaders ignore it. Which stream is weak?',
          replies: ['The policy stream', 'The politics stream and the problem stream', 'No stream is weak', 'The budget stream'],
          right: 1,
          why: 'The plan exists, so the policy stream is ready. Attention and political interest are missing, so the problem and politics streams are weak.',
        },
      },
      {
        check: {
          ask: 'Which sentence is the better problem definition?',
          replies: ['“Our transit system is broken.”', '“Line 12 is late on 30% of trips, mostly at rush hour, due to two intersections.”', '“People hate waiting.”', '“The mayor has failed.”'],
          right: 1,
          why: 'It gives a measure, a time, a place and a likely cause. Each of the others is a judgment with nothing to test and nothing to fix.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how does a condition become a policy problem that gets on the agenda?',
          look: ['condition', 'problem', 'solution', 'attention', 'window'],
          model: 'A condition becomes a problem when people see it as wrong and fixable by government. It reaches the agenda when the problem is noticed, a workable solution is ready and political leaders are receptive, which is the policy window.',
        },
      },
    ],
    recap: [
      'A condition becomes a public problem when many see it as wrong and fixable by government.',
      'A good definition says who is affected, how big it is (use rates), the likely cause and what better would look like.',
      'Kingdon: problem, policy and politics streams meet in a policy window, often opened by an event.',
      'Advocates who prepare solutions in advance are the ones who use a window when it opens.',
    ],
    words: [
      { term: 'condition', means: 'a state of affairs not yet seen as a public problem' },
      { term: 'public problem', means: 'a condition many see as wrong and as something government could fix' },
      { term: 'rate', means: 'a count divided by a population, such as fires per 10,000 residents' },
      { term: 'agenda', means: 'the list of issues officials are actually paying attention to' },
      { term: 'policy window', means: 'a short chance for change when problem, solution and politics line up' },
      { term: 'policy entrepreneur', means: 'a person who pushes a solution and waits for a window' },
    ],
    homework: {
      deed: 'Define one local problem with a number and a cause',
      how: 'Pick a problem in your town or campus. Write a four-sentence definition: who is affected, how big (as a rate if you can), the likely cause and what better looks like. Twenty minutes.',
      link: 'https://www.usa.gov/local-governments',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pols302-2',
    title: 'Writing and passing a policy',
    minutes: 13,
    goals: [
      'Name the main tools a government can use',
      'Compare options with criteria and a weighted scorecard',
      'Write a short recommendation and trace how a policy is adopted',
    ],
    steps: [
      {
        say: 'You have defined a problem. Now you pick a response. Today: the tools, the memo that compares them, and how a choice becomes the law.',
        board: {
          title: 'POLS 302 · Lesson 2: Writing and passing policy',
          lines: [
            'The toolbox of government',
            'Options, criteria and a scorecard',
            'The one-page memo',
            'How a policy is adopted',
          ],
        },
      },
      {
        say: 'Government has more tools than laws and fines. Copy the main ones. Most real policies mix several.',
        board: {
          title: 'The toolbox',
          lines: [
            'Rules: regulation or a mandate (seat belts, food safety)',
            'Money: taxes, fines, subsidies, grants',
            'Direct service: government does the job (schools, roads)',
            'Information and nudges: labels, reminders, defaults',
            'Contracts: pay a private firm or nonprofit to deliver',
          ],
        },
      },
      { say: 'Example. To cut littering you could fine it, tax bags, hire crews, add signs or hire a firm. Each tool costs something and shifts who pays.' },
      { say: 'A nudge changes how a choice is presented. In automatic enrollment, more people save when they must opt out than when they must opt in.' },
      { say: 'Notice a tool is not a goal. “Reduce littering” is a goal. A fine is a tool. Keep them apart, and you can compare tools fairly.' },
      {
        say: 'How do you choose? Set criteria before you look at options, or you will just pick your favorite. These four come up in nearly every memo.',
        board: {
          title: 'Common criteria',
          lines: [
            'Effectiveness: will it solve the problem?',
            'Cost: what will it take, and who pays?',
            'Equity: who gains and who loses?',
            'Feasibility: can it pass and be carried out?',
          ],
        },
      },
      {
        check: {
          ask: 'A plan would work very well but needs a tax increase the legislature will never pass. Which criterion does it fail?',
          replies: ['Effectiveness', 'Equity', 'Feasibility', 'None'],
          right: 2,
          why: 'It may be effective, but a policy that cannot pass cannot help anyone. Feasibility, both political and practical, is a real criterion.',
        },
      },
      { say: 'Analysts often score each option on each criterion and weight the criteria by importance. It does not decide for you, but it shows your reasoning.' },
      {
        solve: {
          title: 'A weighted scorecard',
          prompt: 'Criteria weights: effectiveness 0.4, cost 0.3, equity 0.3. Option A scores 8 on effectiveness, 4 on cost and 6 on equity (10 is best). What is its weighted score?',
          answer: 6.2,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Multiply each score by its weight, then add the three.',
            '8 × 0.4 = 3.2; 4 × 0.3 = 1.2; 6 × 0.3 = 1.8.',
          ],
          solution: '8 × 0.4 = 3.2. 4 × 0.3 = 1.2. 6 × 0.3 = 1.8. The sum is 6.2. If Option B scored 6, 8 and 5, it would get 2.4 + 2.4 + 1.5 = 6.3, a near tie.',
          after: '6.2. A near tie shows why the memo must explain the scores, since small changes in weights can flip the winner.',
        },
      },
      { say: 'The scorecard also protects you from yourself. If you give your favorite option a high score on every line, a reader can see exactly where you leaned.' },
      {
        say: 'Now the memo. Decision-makers are busy, so the memo is short. Put the answer first and keep each section brief.',
        board: {
          title: 'A one-page policy memo',
          lines: [
            'To / From / Date / Subject',
            'Problem: what, how big, why now',
            'Options: two or three, with pros and cons',
            'Recommendation: the one you choose, and why',
            'Risks and next steps',
          ],
        },
      },
      {
        code: {
          title: 'Write the recommendation',
          kind: 'write',
          prompt: 'A city’s buses run late. Write a recommendation paragraph for the mayor in four to seven sentences. Name your choice, give two reasons and one risk.',
          starter: 'I recommend that the city',
          tests: [
            { name: 'Between 55 and 170 words', words: [55, 170] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'States a recommendation', uses: '\\b(recommend|should|propose|choose|suggest|urge|advise)\\b', flags: 'i' },
            { name: 'Gives reasons', uses: '\\b(because|since|so that|therefore|reason|reasons|due to|given that)\\b', flags: 'i' },
            { name: 'Names a cost, equity or feasibility point', uses: '\\b(cost|costs|budget|equity|riders|fair|feasible|pay|afford)\\b', flags: 'i' },
            { name: 'Names a risk', uses: '\\b(risk|risks|drawback|downside|concern|danger|however|but|could fail|may fail)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the choice: “I recommend that the city…”. The answer goes first.',
            'Add “because…” twice, then one sentence starting “The main risk is…”.',
          ],
          solution: 'I recommend that the city give buses priority lanes and signal timing on the two busiest streets. The first reason is that delays are concentrated at a few intersections, so a targeted fix costs far less than buying more buses. Second, riders who depend on the bus are the ones who lose most from delay, so this helps those who need it. The cost is mostly paint, signs and signal equipment, which fits the current budget. The main risk is that drivers object to losing a lane, so the city should start with a trial and publish the results.',
          review: 'Look for the recommendation first, two real reasons tied to criteria such as cost, effectiveness or equity, and an honest named risk.',
          after: 'The answer first, then the reasons, then the risk. Busy officials will read that.',
        },
      },
      {
        say: 'Now adoption. A policy becomes binding in several ways: a bill, an executive order, a city ordinance, or a rule written by an agency.',
        board: {
          title: 'Ways a policy becomes binding',
          lines: [
            'Statute: a law passed by a legislature',
            'Executive action: an order from a president or governor',
            'Ordinance: a local law passed by a council',
            'Agency rule: detailed regulations under a statute',
          ],
        },
      },
      { say: 'Agency rules follow a set path. Under the 1946 Administrative Procedure Act, a federal agency proposes a rule, takes public comment, then issues it.' },
      { say: 'Local policy often moves faster. A city council can pass an ordinance in a few meetings, which is why many ideas are tried first in cities and states.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A federal agency wants to write a detailed rule under a statute. What must it generally do first?',
          replies: ['Skip the public', 'Publish a proposed rule and take public comment', 'Ask the Supreme Court', 'Hold a national vote'],
          right: 1,
          why: 'The Administrative Procedure Act’s notice-and-comment process lets the public weigh in before a rule is final. There are exceptions, but this is the usual path.',
        },
      },
      {
        note: {
          prompt: 'In your own words: choose a problem and name two tools that could address it, with one drawback of each.',
          example: 'For littering I could use fines, but they are hard to enforce…',
        },
      },
    ],
    recap: [
      'The toolbox: rules, money, direct service, information and nudges, and contracts. Most policies mix them.',
      'Set criteria first (effectiveness, cost, equity, feasibility) and score the options. A scorecard makes reasoning visible.',
      'A memo puts the recommendation first, then the problem, options, reasons and risks, on about one page.',
      'Policies become binding as statutes, executive actions, ordinances or agency rules, which follow notice and comment.',
    ],
    words: [
      { term: 'policy tool', means: 'a method government uses to act, such as a rule, a tax or a service' },
      { term: 'nudge', means: 'a change in how a choice is presented that steers people without forbidding anything' },
      { term: 'criteria', means: 'the standards used to compare policy options' },
      { term: 'policy memo', means: 'a short document that tells a decision-maker what to do and why' },
      { term: 'statute', means: 'a law passed by a legislature' },
      { term: 'notice and comment', means: 'the process in which an agency proposes a rule and takes public comment before it is final' },
    ],
    homework: {
      deed: 'Write a one-page memo on a campus or town problem',
      how: 'Pick a problem. Write a page with a problem statement, two options, a recommendation first, and one risk. Share it with a friend and ask what is unclear. Thirty minutes.',
      link: 'https://www.regulations.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pols302-3',
    title: 'Budgets and running a public agency',
    minutes: 13,
    goals: [
      'Explain how a public budget is made and why shutdowns happen',
      'Tell discretionary spending from mandatory spending',
      'Describe why agencies can fall short of what a law intended',
    ],
    steps: [
      {
        say: 'A policy without money is a wish. And an agency without good management is a policy on paper. Today we follow the money, then the people.',
        board: {
          title: 'POLS 302 · Lesson 3: Budgets and agencies',
          lines: [
            'How a budget is made',
            'Discretionary and mandatory spending',
            'Taxes and how to compute them',
            'Running an agency, and the implementation gap',
          ],
        },
      },
      {
        say: 'A budget is a plan for money coming in and going out, and it is also a statement of priorities. Copy the federal calendar.',
        board: {
          title: 'The U.S. federal budget cycle',
          lines: [
            'Fiscal year: October 1 to September 30',
            'The President sends a budget request to Congress',
            'Congress passes appropriations bills to fund agencies',
            'No funding by Oct. 1: a continuing resolution or a shutdown',
          ],
        },
      },
      { say: 'The President’s budget is a request. Congress holds the power of the purse, so money moves only when Congress appropriates it and the President signs.' },
      { say: 'If funding is late, Congress usually passes a continuing resolution, holding agencies to last year’s funding. With neither, a shutdown follows.' },
      { say: 'Agencies send requests first, and the White House’s Office of Management and Budget (OMB) reviews them. So the process starts inside agencies.' },
      {
        say: 'Not all spending is decided each year. Copy the split. It explains why budgets feel hard to change.',
        board: {
          title: 'Two kinds of spending',
          lines: [
            'Discretionary: set each year in appropriations (defense, parks)',
            'Mandatory: runs on existing law (Social Security, Medicare)',
            'Interest on the debt is also a fixed cost',
            'Deficit: one year’s gap. Debt: all the gaps added up.',
          ],
        },
      },
      {
        check: {
          ask: 'Congress does nothing, and spending on Social Security benefits continues anyway. Why?',
          replies: ['It is discretionary spending, set every year', 'It is mandatory spending, which runs on existing law', 'It is illegal', 'The President pays from his own funds'],
          right: 1,
          why: 'Social Security benefits are set by law, so payments continue without a new yearly vote. Changing them takes a change in the law.',
        },
      },
      { say: 'States and cities work differently. Nearly every state must balance its operating budget each year, and cities rely heavily on property taxes.' },
      {
        say: 'Property tax is a good one to compute. The rate is often in mills. One mill is one dollar of tax for every $1,000 of assessed value.',
        board: {
          title: 'Property tax in mills',
          lines: [
            '1 mill = $1 per $1,000 of assessed value',
            'Tax = (assessed value ÷ 1,000) × mills',
            'Example: $200,000 home at 10 mills',
            '  (200,000 ÷ 1,000) × 10 = $2,000 a year',
          ],
        },
      },
      {
        solve: {
          title: 'A town’s property tax',
          prompt: 'A town’s total assessed property value is $400,000,000. It sets a tax rate of 12 mills. How many dollars does the tax raise?',
          answer: 4800000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['4.8 million', '$4,800,000'],
          hints: [
            'Divide the assessed value by 1,000, then multiply by the mills.',
            '400,000,000 ÷ 1,000 = 400,000. Then × 12.',
          ],
          solution: '400,000,000 ÷ 1,000 = 400,000 thousands. Times 12 mills = $4,800,000. If the council needed $5.2 million, it would have to raise the rate to 13 mills or cut spending.',
          after: 'Four point eight million. Each extra mill raises about $400,000, which is how a council sizes its choices.',
        },
      },
      { say: 'Let us build a budget small enough to see. The numbers will be tiny, but the tension between fixed costs and new wants is exactly the real one.' },
      {
        lab: {
          title: 'Build a small budget',
          at: 0,
          intro: 'Come to the demonstration table. A small town has ten tokens of revenue. Fund the town and see where the choices get tight.',
          steps: [
            {
              do: 'Read the town’s revenue and bills',
              see: 'Revenue: 10 tokens. Fixed costs already promised by earlier laws and contracts: pensions and debt payments take 4. The rest, 6, is open for choice.',
            },
            {
              do: 'Fund the required services',
              ask: 'Police and fire cost 3. Roads cost 2. What is left to spend on other services?',
              replies: ['1 token', '3 tokens', '6 tokens'],
              right: 0,
              why: '10 minus the 4 fixed costs leaves 6. Police and fire take 3 and roads 2, so 1 token remains. Fixed costs squeeze the choices.',
            },
            {
              do: 'A resident asks for a new library branch costing 2',
              ask: 'What can the council do?',
              replies: ['Spend 2 anyway; the money will appear', 'Raise revenue, cut something else or borrow, since the budget is already full', 'Ignore the numbers'],
              right: 1,
              why: 'A balanced budget means every new cost needs a source. Cutting, raising taxes and borrowing each have a price.',
            },
            {
              do: 'Raise the property tax by 1 mill',
              see: 'In this town one mill raises 0.5 token, only half of the 1 token still missing. The council now hears from taxpayers as well as library supporters.',
            },
            {
              do: 'Judge the trade-off',
              ask: 'What does this show about budgets?',
              replies: ['Budgets are only arithmetic', 'Every budget is a choice among competing values', 'Spending has no limit'],
              right: 1,
              why: 'The arithmetic is simple. The hard part is deciding what matters more. A budget is a statement of priorities.',
            },
          ],
          record: 'In your own words: one thing you would cut and one you would protect in a tight town budget, and why.',
          after: 'Same ten tokens, many answers. Public budgets are arguments with numbers.',
        },
      },
      {
        say: 'Now people. Once a law passes, agencies carry it out. Max Weber described bureaucracy as rules, written records, command chains and hiring by skill.',
        board: {
          title: 'Public agencies',
          lines: [
            'Bureaucracy: rules, records, chain of command, merit hiring',
            'Pendleton Act, 1883: federal hiring by merit, not favors',
            'Street-level bureaucrats (Lipsky): police, teachers, caseworkers',
            'They use judgment, so policy is made at the front desk too',
          ],
        },
      },
      { say: 'Pressman and Wildavsky studied a 1960s federal program in Oakland. Each step needed many agreements, and it fell short: the implementation gap.' },
      { say: 'Managers cannot watch every desk. So agencies use training, written rules, audits and data to guide workers, and still rely on judgment at the front.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A caseworker has discretion over thousands of cases and sets her own rules of thumb for who gets help first. Lipsky would call her',
          replies: ['A street-level bureaucrat, whose choices shape how policy works', 'A legislator', 'A lobbyist', 'An auditor'],
          right: 0,
          why: 'Front-line workers deal with citizens directly and must use judgment, so their daily choices effectively make policy.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a law can be passed and still not work as intended.',
          look: ['implementation', 'agency', 'funding', 'discretion', 'steps'],
          model: 'After a law passes, many agencies and workers must carry it out. Each step needs money, agreement and judgment, so results can fall short. That is the implementation gap.',
        },
      },
    ],
    recap: [
      'The federal fiscal year runs Oct. 1 to Sept. 30. The President requests, Congress appropriates, and a lapse can mean a shutdown.',
      'Discretionary spending is set yearly. Mandatory spending, like Social Security, runs on existing law. A deficit is a year’s gap, debt the total.',
      'Property tax = assessed value ÷ 1,000 × mills. A balanced budget means every new cost needs a source.',
      'Agencies carry out the law through rules and judgment. The implementation gap is the distance between a law and its results.',
    ],
    words: [
      { term: 'appropriation', means: 'a law that gives an agency money to spend' },
      { term: 'discretionary spending', means: 'spending set each year through appropriations' },
      { term: 'mandatory spending', means: 'spending that runs on existing law without a yearly vote' },
      { term: 'deficit', means: 'the gap in one year when spending exceeds revenue' },
      { term: 'mill', means: 'a property tax unit: one dollar per $1,000 of assessed value' },
      { term: 'implementation gap', means: 'the distance between what a law intended and what happens' },
    ],
    homework: {
      deed: 'Read your town’s or state’s budget summary',
      how: 'Find your city’s or state’s budget summary online. Write down its three largest spending areas and its largest source of revenue. Fifteen minutes.',
      link: 'https://www.usaspending.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pols302-4',
    title: 'Measuring whether a policy worked',
    minutes: 13,
    goals: [
      'Tell outputs from outcomes',
      'Explain why a comparison group is needed to claim a policy worked',
      'Compute a simple difference-in-differences and weigh costs and benefits',
    ],
    steps: [
      {
        say: 'A program can feel like a success and still do nothing. Evaluation is how we find out, and it protects us from wishful thinking.',
        board: {
          title: 'POLS 302 · Lesson 4: Did it work?',
          lines: [
            'Outputs and outcomes',
            'The counterfactual and comparison groups',
            'Experiments and difference-in-differences',
            'Costs, benefits and surprises',
          ],
        },
      },
      {
        say: 'First, what to count. Outputs are what the program did. Outcomes are what changed for people. Mixing them up is the most common evaluation mistake.',
        board: {
          title: 'Outputs and outcomes',
          lines: [
            'Output: 500 people attended job-training classes',
            'Outcome: how many of them got and kept better jobs',
            'Outputs show effort. Outcomes show results.',
            'Judge a program by outcomes',
          ],
        },
      },
      {
        check: {
          ask: 'A program reports that it handed out 10,000 free bike helmets. Is that an output or an outcome?',
          replies: ['An outcome, since it shows safety improved', 'An output, since it counts what was done, not what changed', 'Neither', 'Both equally'],
          right: 1,
          why: 'Helmets handed out is an output. The outcome would be fewer head injuries among riders, which needs separate measurement.',
        },
      },
      { say: 'Good evaluation starts before the program. Ask: what outcome do we want, how will we measure it, and what will we compare it with?' },
      { say: 'Now the big question. Unemployment fell after a job program started. Did the program cause it? Maybe the whole economy was improving anyway.' },
      {
        say: 'To judge, you need the counterfactual: what would have happened without the program. We cannot see it directly, so we build a comparison.',
        board: {
          title: 'The counterfactual',
          lines: [
            'Before and after alone can mislead (the economy may change)',
            'We need a comparison: similar people or places without it',
            'Best: random assignment, so groups differ only by chance',
            'Else: a well-chosen comparison group',
          ],
        },
      },
      { say: 'A famous case: in 2008 Oregon had room for some people on Medicaid and picked names by lottery. Researchers compared winners and losers.' },
      { say: 'Winners used more care, felt less depressed and had less financial strain. Over two years, measured blood pressure and cholesterol changed little.' },
      { say: 'Look at the lesson. A fair test showed real benefits and also real limits. A good evaluation tells you what a program did not do as well.' },
      { say: 'Random assignment is the gold standard because, on average, it makes the groups alike in everything, even things you did not think to measure.' },
      {
        say: 'Often a lottery is not possible. An alternative compares the change in a treated place with the change in a similar place: difference-in-differences.',
        board: {
          title: 'Difference-in-differences',
          lines: [
            'Change in treated group: after minus before',
            'Change in comparison group: after minus before',
            'Effect = treated change minus comparison change',
            'This removes trends that hit both groups',
          ],
        },
      },
      {
        solve: {
          title: 'Difference-in-differences',
          prompt: 'City T starts a job program. Its unemployment rate goes from 9% to 7%. Comparison city C, with no program, goes from 9% to 8%. What is the program’s estimated effect, in percentage points?',
          answer: -1,
          unit: 'percentage points',
          accept: ['-1', 'minus 1', '−1'],
          hints: [
            'Find each city’s change. T: 7 − 9. C: 8 − 9.',
            'T changed by −2, C by −1. Subtract: −2 − (−1).',
          ],
          solution: 'T changed by 7 − 9 = −2 points. C changed by 8 − 9 = −1 point. The effect is −2 − (−1) = −1 point. Half the drop in T would have happened anyway.',
          after: 'Minus one. T fell by two, but the economy accounts for one of those. The program’s share is one point.',
        },
      },
      {
        lab: {
          title: 'Judge a program with Odalys',
          at: 1,
          intro: 'Come to the lectern. Odalys has a claim to test: “Our after-school program raised test scores.” Help her check it.',
          steps: [
            {
              do: 'Read the claim',
              see: 'Odalys reads: “Students in the program improved their math scores by 8 points over the year.” She asks what she would still need to know.',
            },
            {
              do: 'Pick the missing piece',
              ask: 'What is the most useful thing to add?',
              replies: ['How loudly students cheered', 'How similar students who did not join the program changed', 'The program’s logo'],
              right: 1,
              why: 'Without a comparison group, you do not know whether scores would have risen anyway, since students usually learn over a year.',
            },
            {
              do: 'Learn the comparison',
              see: 'Students who did not join gained 5 points. Odalys notes that the program students also asked to join, so they may be more motivated than the others.',
            },
            {
              do: 'Compute the program’s gain',
              ask: 'Treated gained 8, others 5. What is the estimated effect?',
              replies: ['3 points', '8 points', '13 points'],
              right: 0,
              why: 'Subtract the comparison’s gain from the program’s gain: 8 − 5 = 3 points. The rest was ordinary growth.',
            },
            {
              do: 'Name the remaining worry',
              ask: 'What problem remains in Odalys’s comparison?',
              replies: ['Selection: motivated students chose to join', 'Too many points', 'The test was too long'],
              right: 0,
              why: 'If more motivated students joined on their own, some of the gain may be motivation, not the program. Random assignment would remove that worry.',
            },
          ],
          record: 'In your own words: what would a fair test of a program you care about look like?',
          after: 'Three points, with an honest caveat. That is a far better claim than eight.',
        },
      },
      { say: 'Last, costs. Cost-benefit analysis puts dollar values on what a program costs and what it gives back. Also check for unintended effects.' },
      { say: 'A program costing $3 million with $3.6 million in benefits has a ratio of 1.2 to 1. Ask who gets the benefits, and watch for unplanned harm.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A program costs $5 million. Its measured benefits are worth $4 million. What does cost-benefit analysis say?',
          replies: ['It is a strong success', 'Benefits are below costs, so on these numbers it does not pay for itself', 'Costs do not matter', 'The program should expand'],
          right: 1,
          why: 'A ratio below 1 means benefits are less than costs. Other values, such as fairness, can still matter, but the numbers should be stated.',
        },
      },
      {
        note: {
          prompt: 'In your own words: choose a program you know and write one output, one outcome and one comparison you would want.',
          example: 'Output: … Outcome: … Comparison: …',
        },
      },
    ],
    recap: [
      'Outputs count what a program did. Outcomes count what changed for people. Judge by outcomes.',
      'The counterfactual is what would have happened without the program. Build it with random assignment or a careful comparison group.',
      'Difference-in-differences subtracts the comparison group’s change from the treated group’s change.',
      'Cost-benefit analysis compares dollars of benefit to dollars of cost, and good evaluation looks for surprises.',
    ],
    words: [
      { term: 'output', means: 'what a program does, such as classes held or helmets given out' },
      { term: 'outcome', means: 'what changes for people because of a program' },
      { term: 'counterfactual', means: 'what would have happened without the program' },
      { term: 'randomized experiment', means: 'assigning people to a program by chance so groups differ only by luck' },
      { term: 'difference-in-differences', means: 'comparing the change in a treated group with the change in a comparison group' },
      { term: 'cost-benefit analysis', means: 'comparing the dollar value of a program’s benefits with its costs' },
    ],
    homework: {
      deed: 'Check one claim that a policy worked',
      how: 'Find a news claim that a policy worked. Write what outcome it measured, whether it had a comparison group and what you would need to be more sure. Twenty minutes.',
      link: 'https://www.povertyactionlab.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pols302-5',
    title: 'Sharpening the numbers',
    minutes: 12,
    goals: [
      'Compute a percent change and tell it from a change in percentage points',
      'Compare places fairly with rates and the right denominator',
      'Run a quick check on a statistic before you repeat it',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know the ideas from Unit 1. Now you use them on messier material, starting with the numbers every policy argument leans on.',
        board: {
          title: 'POLS 302 · Lesson 5: Sharpening the numbers',
          lines: [
            'Percent change and percentage points',
            'Rates and the right denominator',
            'Where a statistic goes wrong',
            'A quick check before you repeat a number',
          ],
        },
      },
      {
        say: 'Percent change comes first. You will use it on budgets, caseloads and prices. Copy the formula and the trap that comes with it.',
        board: {
          title: 'Percent change',
          lines: [
            'Change = (new − old) ÷ old × 100',
            'Always divide by the OLD number',
            'Rent from 1,000 to 1,100 is +10%',
            'Dividing by the new number gives 9.1%, which is wrong',
            'Down 50% then up 50% does not get you back',
          ],
        },
      },
      { say: 'Worked case. A pantry served 400 families in January and 520 in March. The change is 120. Divide by the old 400: 0.30, a 30% rise.' },
      {
        solve: {
          title: 'Percent change on your own',
          prompt: 'A city’s eviction rate rose from 4.0 to 5.0 per 1,000 renters. By what percent did the rate rise?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Find the change first, then divide by the old number.',
            'The change is 1.0. Divide by 4.0.',
          ],
          solution: 'Change = 5.0 − 4.0 = 1.0. Divide by the old number: 1.0 ÷ 4.0 = 0.25, so the rate rose 25%.',
          after: 'Twenty-five percent. Notice the rate went up by one per 1,000, which sounds small. Both ways of saying it are true.',
        },
      },
      {
        say: 'Rates that are already percentages need extra care. Unemployment going from 5% to 6% is one percentage point, and also a 20% increase.',
        board: {
          title: 'Percent vs percentage points',
          lines: [
            'Unemployment goes from 5% to 6%',
            'Percentage points: 6 − 5 = 1 point',
            'Percent change: (6 − 5) ÷ 5 = 20%',
            'Both are true; they sound very different',
            'Say which one you mean',
          ],
        },
      },
      {
        check: {
          ask: 'A poverty rate falls from 20% to 15%. Which statement is exactly right?',
          replies: ['It fell 5 percent', 'It fell 5 percentage points, or 25 percent', 'It fell 25 percentage points', 'It fell 15 percentage points'],
          right: 1,
          why: 'The drop is 5 points. Divided by the old rate, 5 ÷ 20 is 25 percent. Writers who mix the two can make a small change sound huge or tiny.',
        },
      },
      { say: 'Next, fair comparisons. Places differ in size, so counts differ for that reason alone. A rate divides by something. Pick what to divide by.' },
      { say: 'A per-capita figure is a rate with people on the bottom. Per household, per mile or per student is the same idea with a different base.' },
      {
        say: 'Match the denominator to what the number could grow with. Copy these four pairings and ask the same question of every figure you meet.',
        board: {
          title: 'Choosing a denominator',
          lines: [
            'Crashes: per 100,000 miles driven, or per 10,000 people',
            'School spending: per student, not per resident',
            'Library visits: per resident',
            'Ask: what would make this number bigger by itself?',
          ],
        },
      },
      { say: 'Worked case. Ward 1: 8,000 people, 36 noise complaints. Ward 2: 12,000 people, 48. That is 4.5 per 1,000 against 4.0. The small ward’s rate is higher.' },
      {
        solve: {
          title: 'The right denominator',
          prompt: 'A county spent $9,000,000 repairing 600 miles of county road. A neighboring county spent $12,000,000 on 1,000 miles. How many dollars per mile did the first county spend?',
          answer: 15000,
          unit: 'dollars per mile',
          accept: ['$15,000', '15000 dollars'],
          hints: [
            'Divide the money by the miles, not by the population.',
            '9,000,000 ÷ 600.',
          ],
          solution: '$9,000,000 ÷ 600 miles = $15,000 a mile. The neighbor spent $12,000,000 ÷ 1,000 = $12,000 a mile. The larger total is the lower rate.',
          after: 'Fifteen thousand a mile against twelve. The first county spends more per mile, even though it spends less overall.',
        },
      },
      {
        say: 'Now where statistics go wrong. Nearly every bad number you meet is one of these five. Copy them, because you will check for them in your own work too.',
        board: {
          title: 'Where a statistic goes wrong',
          lines: [
            'A start year chosen at a peak or a valley',
            'A count with no base, no rate',
            'An average hiding a spread: ask for the median',
            'A link between two things sold as a cause',
            'A small sample behind a big claim',
          ],
        },
      },
      { say: 'The median is the middle value when you line the numbers up. A few extreme values drag an average far more than they move the median.' },
      {
        lab: {
          title: 'Audit three claims',
          at: 0,
          intro: 'Come to the demonstration table. Three claim cards are laid out, each like a real press release. Find the flaw in each.',
          steps: [
            {
              do: 'Read card one',
              see: 'A mayor says, “Burglaries are down 40% since I took office.” A footnote shows burglaries peaked the year before, and the ten-year average is flat.',
            },
            {
              do: 'Name the flaw',
              ask: 'What is wrong with the claim?',
              replies: ['Nothing, 40% is large', 'The start year was a peak, so the drop looks bigger than it is', 'Burglaries cannot be counted'],
              right: 1,
              why: 'Starting at a peak makes almost any later year look like a big improvement. Compare against a longer run of years.',
            },
            {
              do: 'Read card two',
              see: 'A report says, “The average rent in the district is $2,400.” Ten luxury towers sit among hundreds of older buildings, and most renters pay far less.',
            },
            {
              do: 'Pick a better figure',
              ask: 'Which number describes a typical renter better?',
              replies: ['The median rent', 'The highest rent', 'The total rent'],
              right: 0,
              why: 'The median is the middle renter. A few very high rents pull the average up far more than they move the median.',
            },
            {
              do: 'Read card three',
              see: 'A flyer says, “Towns with more libraries have higher graduation rates, so build libraries!” No study tested whether libraries change anything.',
            },
            {
              do: 'Judge the claim',
              ask: 'What is the best response?',
              replies: ['Build libraries at once', 'Ask whether something else, like income, explains both before calling it a cause', 'Libraries do nothing'],
              right: 1,
              why: 'Richer towns may have both more libraries and better graduation rates. A link is a reason to look further, not proof of cause.',
            },
          ],
          record: 'In your own words: write the three questions you will ask before you repeat any statistic.',
          after: 'Start year, typical value, cause. Those three questions catch most bad numbers.',
        },
      },
      { say: 'One more habit. Ask who made the number, whether they gain if you believe it, and whether you can find the original. A press release is no source.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A report says spending per student rose from $10,000 to $10,800. What is the percent change?',
          replies: ['8%', '0.8%', '80%', '7.4%'],
          right: 0,
          why: 'The change is $800. Divide by the old $10,000 to get 0.08, which is 8%. The answer 7.4% comes from dividing by the new number.',
        },
      },
      {
        check: {
          ask: 'You must compare crash risk in two towns of very different size. Which figure is fairest?',
          replies: ['Total crashes in each town', 'Crashes in the busiest month', 'Crashes per 10,000 residents, or per million miles driven', 'Crashes per police officer'],
          right: 2,
          why: 'A rate scales the count by the town’s size or by how much driving happens. Totals mostly show which town is bigger.',
        },
      },
      {
        explain: {
          ask: 'In your own words, how would you check a statistic before putting it in a memo?',
          look: ['source', 'rate', 'compare', 'start', 'median'],
          model: 'I would find the original source, check whether it is a count or a rate, and compare it with other places and years. I would ask whether the start year or an average hides something, and whether a cause is only assumed.',
        },
      },
      { say: 'Last habit. Write the source and date beside every number in your memo, so a reader can check you in one minute. Careful people do that.' },
    ],
    recap: [
      'Percent change is (new − old) ÷ old. A change in a percentage is percentage points, so say which you mean.',
      'Compare places with rates, and pick the denominator the number could grow with.',
      'Check the start year, the typical value and the cause before you repeat a statistic.',
      'Write the source and date beside every number so others can check you.',
    ],
    words: [
      { term: 'percent change', means: 'the change divided by the old value, times 100' },
      { term: 'percentage point', means: 'the plain difference between two percentages' },
      { term: 'denominator', means: 'the number you divide by to make a rate' },
      { term: 'median', means: 'the middle value when the numbers are lined up in order' },
      { term: 'cherry-picking', means: 'choosing only the start year or cases that support your claim' },
    ],
    homework: {
      deed: 'Audit one statistic from the news',
      how: '1. Find a news story with a statistic about a public issue. 2. Find where it came from. 3. Work out one percent change or rate from the original numbers. 4. Write three sentences: what the number says, what it leaves out, and your verdict.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pols302-6',
    title: 'Comparing options with evidence',
    minutes: 13,
    goals: [
      'Compute cost per outcome to compare two options',
      'Test whether a scorecard’s winner survives different weights',
      'Rewrite a weak recommendation so it is specific and honest',
    ],
    steps: [
      {
        say: 'You can score options. Now you test them. Today: cost per outcome, a baseline, and a check that your scorecard can survive a skeptic.',
        board: {
          title: 'POLS 302 · Lesson 6: Comparing options',
          lines: [
            'Cost per outcome',
            'The do-nothing baseline',
            'Testing a scorecard',
            'Repairing a weak recommendation',
          ],
        },
      },
      {
        say: 'Cost-effectiveness is the plainest way to compare options that aim at the same result. Copy it, with its limits.',
        board: {
          title: 'Cost-effectiveness',
          lines: [
            'Cost per outcome = total cost ÷ outcomes',
            'Use one outcome both options share',
            'Same time frame and same kind of cost',
            'Lower is better, but only for what you counted',
          ],
        },
      },
      { say: 'Worked case. Tutoring costs $90,000 and lifts 150 students to grade level. That is $90,000 ÷ 150, or $600 per student.' },
      { say: 'Tutoring is cheap per student, but only if you can find the tutors. An option that cannot be carried out has no useful cost per outcome.' },
      {
        solve: {
          title: 'Cost per student',
          prompt: 'A summer program costs $144,000 and lifts 180 students to grade level. What is its cost per student lifted?',
          answer: 800,
          unit: 'dollars per student',
          accept: ['$800'],
          hints: [
            'Divide the total cost by the number of students lifted.',
            '144,000 ÷ 180.',
          ],
          solution: '$144,000 ÷ 180 students = $800 per student. Tutoring at $600 is cheaper per student, but check how many students each can reach.',
          after: 'Eight hundred against six hundred. Tutoring is cheaper per student. Whether it can reach enough students is a separate question.',
        },
      },
      {
        check: {
          ask: 'Option C costs $50,000 and helps 50 people. Option D costs $120,000 and helps 150. Which costs less per person helped?',
          replies: ['C, because its total cost is lower', 'D, at $800 a person against $1,000', 'They are equal', 'It cannot be told'],
          right: 1,
          why: 'C is $50,000 ÷ 50 = $1,000. D is $120,000 ÷ 150 = $800. The lower total is not the lower cost per person.',
        },
      },
      {
        say: 'Always include a baseline: doing nothing, or keeping the current policy. The benefit of a policy is the change from what would have happened anyway.',
        board: {
          title: 'The baseline',
          lines: [
            'Option 0: do nothing, or keep the current policy',
            'Costs and benefits are changes from it',
            'Sometimes doing nothing means things get worse',
            'Name the baseline in the memo',
          ],
        },
      },
      { say: 'Say the baseline for a leaking pipe is “do nothing.” Doing nothing is not free, since the leak gets worse. Your memo should price it.' },
      { say: 'Do the same for a bus line. Doing nothing means riders wait longer each year as traffic grows. That is the baseline your option has to beat.' },
      {
        say: 'Now the stress test. Change the weights on your scorecard and see whether the winner changes. If it does not, your choice is robust.',
        board: {
          title: 'Stress-testing a scorecard',
          lines: [
            'Score every option, weight the criteria, total them',
            'Change the weights; does the winner change?',
            'A winner that flips is a judgment call',
            'Say so, and show which weights favor which option',
          ],
        },
      },
      { say: 'Worked case. A scores 9, 5 and 4 on effectiveness, cost and equity. B scores 6, 7 and 8. With weights 0.5, 0.25 and 0.25 they tie at 6.75.' },
      { say: 'The tie matters. If two options tie, the memo should say so and let the decision turn on something else, like risk or what can start first.' },
      {
        solve: {
          title: 'Change the weights',
          prompt: 'Same scores: A is 9, 5, 4 and B is 6, 7, 8 on effectiveness, cost and equity. Now the weights are 0.2, 0.3 and 0.5. What is B’s weighted score?',
          answer: 7.3,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Multiply each of B’s scores by its weight and add them.',
            '6 × 0.2 = 1.2, then 7 × 0.3 = 2.1, then 8 × 0.5 = 4.0.',
          ],
          solution: 'B: 1.2 + 2.1 + 4.0 = 7.3. A: 9 × 0.2 + 5 × 0.3 + 4 × 0.5 = 1.8 + 1.5 + 2.0 = 5.3. With equity weighted most, B wins clearly.',
          after: 'Seven point three against five point three. A tie became a clear win just by valuing equity more. That is why you show the weights.',
        },
      },
      {
        check: {
          ask: 'Your scorecard’s winner flips when the equity weight rises from 0.2 to 0.4. What should your memo do?',
          replies: ['Leave it out so the memo looks certain', 'Say the ranking depends on how much equity is valued, and show both results', 'Delete the equity criterion', 'Choose whichever weights favor your preferred option'],
          right: 1,
          why: 'A reader should see where the choice depends on a value judgment. Hiding a flip makes you look careless, or worse, biased.',
        },
      },
      { say: 'Now repair a memo. Weak recommendations say “it is good and people will like it.” Strong ones name the option, a number, the baseline and a risk.' },
      { say: 'Notice what you leave out. Praise like “good” and “popular” proves nothing. A number, a comparison and a risk each cost a few words and do real work.' },
      {
        code: {
          title: 'Repair a weak recommendation',
          kind: 'write',
          prompt: 'Rewrite this for a city manager in four to six sentences: name the option, give a cost-per-person figure, compare it with doing nothing, and name one risk.',
          starter: 'We should do the bus thing because it is good and people will like it.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Mentions cost', uses: '\\b(cost|costs|\\$|dollars)\\b', flags: 'i' },
            { name: 'Compares with the baseline', uses: '\\b(baseline|do nothing|current|without|status quo|as it is)\\b', flags: 'i' },
            { name: 'Names a risk', uses: '\\b(risk|risks|drawback|downside|concern|could fail|may fail|however)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the choice and a figure: “I recommend… at about $… per rider.”',
            'Then compare with doing nothing, and finish with “The main risk is…”.',
          ],
          solution: 'I recommend adding bus-priority lanes on the two busiest streets for about $160,000. That is about $4 for each of the 40,000 weekly trips on those streets, so the cost is small beside the benefit. Without the change, delays stay at current levels, and riders keep losing about ten minutes a day. The cost fits in this year’s budget, so no new tax is needed. The main risk is that drivers object to losing a lane. I suggest a six-month trial with published results.',
          review: 'Look for a named choice, a real cost figure, a comparison with doing nothing and one honest risk, with no vague praise.',
          after: 'That one a manager can act on. It has a choice, a number, a baseline and a risk.',
        },
      },
      { pause: PAUSE },
      {
        check: {
          ask: 'Why compare an option with a “do nothing” baseline instead of with zero?',
          replies: ['Doing nothing is always free', 'The benefit is the change from what would have happened anyway, perhaps worse than today', 'It makes the option look better', 'Baselines are required by law'],
          right: 1,
          why: 'If things would get worse without action, doing nothing has a cost. The honest benefit is the difference between the option and that baseline.',
        },
      },
      {
        note: {
          prompt: 'In your own words: explain why a memo should show how the result changes when the weights change.',
          example: 'Because the weights are my values, and a reader may weigh them differently…',
        },
      },
    ],
    recap: [
      'Cost per outcome is total cost ÷ outcomes. Compare it for options with the same goal.',
      'Always include a baseline, since benefits are changes from what would have happened anyway.',
      'Stress-test a scorecard by changing the weights, and tell the reader if the winner flips.',
      'A strong recommendation names the option, a number, the baseline and a risk.',
    ],
    words: [
      { term: 'cost-effectiveness', means: 'cost per unit of a shared outcome, used to compare options' },
      { term: 'baseline', means: 'what happens if nothing changes, the yardstick for every option' },
      { term: 'robust', means: 'a result that still holds when the assumptions are changed' },
      { term: 'trade-off', means: 'giving up some of one thing to gain some of another' },
    ],
    homework: {
      deed: 'Score two options for a real local fix',
      how: '1. Pick a small local problem, such as a missing crosswalk or long library lines. 2. Name two options plus “do nothing.” 3. Pick three criteria and weights, and score each option 1 to 10. 4. Change the weights once and see if the winner changes. 5. Write five sentences stating your recommendation.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pols302-7',
    title: 'Reading and balancing a budget',
    minutes: 13,
    goals: [
      'Read a budget table and find shares, changes and the gap',
      'Compute a property tax levy and a household’s bill',
      'Balance a small budget and explain the trade-offs',
    ],
    steps: [
      {
        say: 'Budget skill is mostly arithmetic you already know, used patiently. Today you will read a town budget, price a tax change and close a gap.',
        board: {
          title: 'POLS 302 · Lesson 7: Reading a budget',
          lines: [
            'Revenues, expenditures and funds',
            'Shares and balances',
            'Property tax and your bill',
            'Closing a gap: one-time vs recurring money',
          ],
        },
      },
      {
        say: 'A town budget has revenues coming in and expenditures going out. Funds keep money apart by purpose. Copy the basics.',
        board: {
          title: 'Reading a budget table',
          lines: [
            'Revenues in, expenditures out',
            'General fund: the flexible money for core services',
            'Restricted funds: only for set purposes, like roads',
            'Enterprise funds, such as water, run on user fees',
            'Balance = revenues − expenditures',
          ],
        },
      },
      { say: 'Worked case. A town’s general fund spends $10,000,000. Police take $3,500,000. Divide: 3.5 ÷ 10 is 0.35, so police are 35% of spending.' },
      { say: 'The same table shows change over time. If police spending was $3,150,000 last year and $3,500,000 now, that is a rise of 350 ÷ 3,150, about 11%.' },
      {
        solve: {
          title: 'A share of the budget',
          prompt: 'In the same town, parks and recreation get $800,000 of the $10,000,000 general fund. What percent of spending is that?',
          answer: 8,
          unit: 'percent',
          hints: [
            'Divide the part by the whole, then multiply by 100.',
            '800,000 ÷ 10,000,000 = 0.08.',
          ],
          solution: '$800,000 ÷ $10,000,000 = 0.08, which is 8% of spending.',
          after: 'Eight percent. Shares tell you what a budget values, in a way big dollar figures do not.',
        },
      },
      { say: 'Now the balance. Revenues of $9.6 million against spending of $10.0 million leave minus $400,000, a deficit. Most local governments must balance.' },
      { say: 'Keep one question in mind. Will this money come again next year? A grant feels like free money, but a salary it pays does not end when the grant does.' },
      {
        check: {
          ask: 'A town has revenues of $12.2 million and spending of $11.9 million. What is the result?',
          replies: ['A deficit of $300,000', 'A surplus of $300,000', 'A surplus of $24.1 million', 'The budget is exactly balanced'],
          right: 1,
          why: 'Revenues minus spending is 12.2 − 11.9 = +0.3 million. Positive is a surplus, negative is a deficit.',
        },
      },
      {
        say: 'Where the money comes from matters as much as how much. One-time money cannot safely pay for something that repeats every year.',
        board: {
          title: 'One-time vs recurring',
          lines: [
            'One-time: a grant, an asset sale, a lump-sum payment',
            'Recurring: taxes and fees that come every year',
            'Do not fund permanent staff with one-time money',
            'Ask: what happens in year two?',
          ],
        },
      },
      { say: 'Property tax is the main local revenue in much of the U.S. Assessed value is what the county says a property is worth for tax. Check how yours is set.' },
      { say: 'Rates differ, and so do the assessments. Two towns with the same rate can collect very different sums if one has far more valuable property.' },
      {
        say: 'One mill is $1 of tax for each $1,000 of assessed value. Copy the steps. The same arithmetic prices a household bill and a whole town’s levy.',
        board: {
          title: 'Property tax in mills',
          lines: [
            'Tax = assessed value ÷ 1,000 × mills',
            'Home assessed at $200,000 at 12 mills',
            '200,000 ÷ 1,000 = 200; 200 × 12 = $2,400',
            'Town levy: total assessed value ÷ 1,000 × mills',
          ],
        },
      },
      {
        solve: {
          title: 'A household’s bill',
          prompt: 'A home is assessed at $150,000. The tax rate is 14 mills. What is the annual property tax?',
          answer: 2100,
          unit: 'dollars',
          accept: ['$2,100'],
          hints: [
            'Divide the assessed value by 1,000 first.',
            '150 × 14.',
          ],
          solution: '$150,000 ÷ 1,000 = 150. Multiply by 14 mills: 150 × 14 = $2,100 a year.',
          after: 'Twenty-one hundred dollars. Raising the rate by one mill would add $150 to that bill.',
        },
      },
      {
        lab: {
          title: 'Close the gap',
          at: 1,
          intro: 'Come to the lectern. The council has a gap to close, and Odalys is rehearsing the arguments for each way. You choose the fix.',
          steps: [
            {
              do: 'Read the shortfall',
              see: 'Spending is $10.0 million and revenue is $9.6 million. The council must close a $400,000 gap. The town’s assessed value is $200 million.',
            },
            {
              do: 'Price the tax option',
              ask: 'How much would one extra mill raise?',
              replies: ['$20,000', '$200,000', '$2,000,000'],
              right: 1,
              why: '$200,000,000 ÷ 1,000 = $200,000 for each mill.',
            },
            {
              do: 'Count the fix',
              ask: 'How many mills would close the gap with taxes alone?',
              replies: ['1 mill', '4 mills', '2 mills'],
              right: 2,
              why: 'The gap is $400,000 and each mill brings $200,000, so two mills close it.',
            },
            {
              do: 'Weigh using savings',
              see: 'The clerk says the rainy-day fund holds $1.5 million, a bit under two months of spending. Using $400,000 would work this year, but the gap comes back next year.',
            },
            {
              do: 'Judge it',
              ask: 'What is the main trouble with covering a recurring gap from savings?',
              replies: ['Savings cannot be spent', 'It only delays the gap and thins the cushion for a real emergency', 'It is illegal everywhere'],
              right: 1,
              why: 'The gap repeats, so savings buy one year and leave less for a real emergency. A mix, such as a small rate rise and one-time savings, is common.',
            },
          ],
          record: 'In your own words: which mix would you choose, and who would object?',
          after: 'Every budget fix costs someone something. Writing down who pays is the honest part of the job.',
        },
      },
      { say: 'Budgets are also public documents. Most cities post a budget in brief with a hearing before a vote. Anyone can read it, and anyone can speak.' },
      { say: 'Reading a budget is a skill, and few residents do it. A person who has read the budget in brief is often the best-informed voice in the room.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A town gets a one-time $500,000 grant. Which is the sounder use?',
          replies: ['Hire three permanent staff', 'Cut property taxes permanently', 'Fix a roof or buy equipment, a one-time cost', 'Spend it all on this year’s salaries'],
          right: 2,
          why: 'One-time money fits one-time costs. Staff and tax cuts repeat every year, and the grant will not.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should a budget be sound this year and next year, not only this year?',
          look: ['recurring', 'one-time', 'revenue', 'reserve', 'next year'],
          model: 'Many costs, like salaries, repeat every year, so they need revenue that repeats too. Using one-time money for them makes a gap that comes back, and spending the reserve leaves less for real emergencies.',
        },
      },
    ],
    recap: [
      'A budget table shows revenues, expenditures and funds; balance is revenues minus expenditures.',
      'Shares of the budget show what is valued; divide a part by the whole.',
      'Property tax = assessed value ÷ 1,000 × mills; each mill raises total assessed value ÷ 1,000.',
      'Fund recurring costs with recurring money, and save one-time money for one-time costs.',
    ],
    words: [
      { term: 'general fund', means: 'the flexible account that pays for core services' },
      { term: 'deficit', means: 'spending greater than revenue in a period' },
      { term: 'surplus', means: 'revenue greater than spending in a period' },
      { term: 'assessed value', means: 'the value a county assigns to property for tax' },
      { term: 'mill', means: 'a tax rate of $1 per $1,000 of assessed value' },
      { term: 'reserve', means: 'savings kept for emergencies or a bad year' },
    ],
    homework: {
      deed: 'Read your town’s budget in brief',
      how: '1. Search your city or county name plus “budget” and find a summary or “budget in brief.” 2. List the three biggest spending areas and work out each as a percent of the total. 3. Find the property tax rate. 4. Note one item that looks one-time and one that repeats. 5. Write down one question you would ask at the hearing.',
      link: 'https://www.usa.gov/local-governments',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pols302-8',
    title: 'Evaluating a program in practice',
    minutes: 13,
    goals: [
      'Choose a fair comparison for an evaluation question',
      'Compute a difference-in-differences and a cost per additional result',
      'Name the threats to a claim that a program worked',
    ],
    steps: [
      {
        say: 'Evaluation is where your skills meet a real claim. Today you pick a comparison, compute an effect, and hunt for the reasons it might be wrong.',
        board: {
          title: 'POLS 302 · Lesson 8: Evaluating in practice',
          lines: [
            'Choosing a comparison',
            'Computing an effect and its cost',
            'Threats to a claim',
            'Saying it honestly',
          ],
        },
      },
      {
        say: 'There is a ladder of comparisons. Higher rungs are harder to do and harder to argue with. Copy it, with the weakness of each.',
        board: {
          title: 'Choosing a comparison',
          lines: [
            'Before and after: time changes things on its own',
            'Treated vs untreated now: groups may differ already',
            'Both together: difference-in-differences',
            'Chance assignment (a randomized trial): strongest',
          ],
        },
      },
      { say: 'Before and after is the weakest rung. A job program that enrolls people after a layoff will see many find work anyway, program or not.' },
      { say: 'Notice the pattern. The weaker the comparison, the more the result depends on luck and timing instead of the program.' },
      {
        check: {
          ask: 'A town says, “Since our new bike lanes opened, injuries fell 10%.” What is the missing comparison?',
          replies: ['The cost of paint', 'What happened to injuries in similar places without new lanes', 'The number of bikes sold', 'The mayor’s opinion'],
          right: 1,
          why: 'Injuries may have fallen everywhere, perhaps from weather or fewer riders. A similar place with no new lanes shows what would have happened anyway.',
        },
      },
      { say: 'Worked case. A treated site went from 30% employed to 42%, up 12. A comparison site went from 31% to 37%, up 6. The effect is 12 − 6, so 6 points.' },
      { say: 'Read it slowly. Both sites improved. Only the extra improvement at the treated site can be credited to the program.' },
      { say: 'Costs matter too. An effect is only useful beside what it cost. Divide the cost by the additional results, not by everyone the program served.' },
      {
        solve: {
          title: 'Your difference-in-differences',
          prompt: 'In a treated neighborhood, reported thefts fell from 18 to 12 per 1,000 residents. In a comparison neighborhood they fell from 17 to 14. By how many thefts per 1,000 did the program cut thefts beyond the comparison?',
          answer: 3,
          unit: 'thefts per 1,000',
          hints: [
            'Find each neighborhood’s drop first: treated, then comparison.',
            'The treated drop is 6 and the comparison drop is 3. Subtract.',
          ],
          solution: 'Treated drop: 18 − 12 = 6. Comparison drop: 17 − 14 = 3. Extra effect: 6 − 3 = 3 thefts per 1,000. Half the drop would have happened anyway.',
          after: 'Three per 1,000. The raw drop of six overstated the program by half.',
        },
      },
      {
        say: 'Even a good comparison can mislead. Copy these four threats. When you read an evaluation, look for each one.',
        board: {
          title: 'Threats to a claim',
          lines: [
            'Selection: who joined may differ from who did not',
            'Regression to the mean: extremes drift back by themselves',
            'Other changes at the same time',
            'Small numbers: a few cases swing the result',
          ],
        },
      },
      { say: 'Regression to the mean catches many programs. A city starts one in its worst blocks just after a spike. Next year they improve, partly as spikes fade.' },
      { say: 'A fair report also names what it could not check. Say so in one sentence. It costs you nothing, and it protects you when someone asks.' },
      { say: 'Selection works the other way too. People who sign up for a program are often the most motivated, so they might have improved without it.' },
      {
        say: 'When you report, say it plainly and say how sure you are. Copy the four parts of an honest finding. Readers trust a careful claim more than a big one.',
        board: {
          title: 'Saying it honestly',
          lines: [
            'The estimate, with its units',
            'The comparison it rests on',
            'The main threat, and how big it could be',
            'How sure you are, and what would settle it',
          ],
        },
      },
      {
        check: {
          ask: 'A school tutors its lowest scorers, and next year their average rises. Why be cautious about crediting the tutoring?',
          replies: ['Tutoring never works', 'Scores cannot be compared across years', 'Very low scores tend to rise partly by chance, so a comparison group is needed', 'The tutoring was too short'],
          right: 2,
          why: 'A group picked for extreme scores usually moves toward average, even with no help. A similar low-scoring group without tutoring shows how much was chance.',
        },
      },
      {
        solve: {
          title: 'Cost per additional result',
          prompt: 'A job program cost $240,000. A careful comparison estimates it led to 80 more people employed than would have been otherwise. What was the cost per additional job?',
          answer: 3000,
          unit: 'dollars per job',
          accept: ['$3,000'],
          hints: [
            'Divide the cost by the additional jobs, not by everyone enrolled.',
            '240,000 ÷ 80.',
          ],
          solution: '$240,000 ÷ 80 additional jobs = $3,000 per additional job. Using everyone who found work would flatter the program.',
          after: 'Three thousand a job. Counting only the extra jobs the program caused is what keeps the number honest.',
        },
      },
      {
        lab: {
          title: 'Question a claim with Odalys',
          at: 1,
          intro: 'Walk over to the lectern. Odalys has four minutes to argue that a program worked. Your job is to ask the questions that test it.',
          steps: [
            {
              do: 'Hear her claim',
              see: 'Odalys says, “After our tenant-help program began, evictions in our district fell from 90 to 70 cases a year. The program worked!”',
            },
            {
              do: 'Ask what is missing',
              ask: 'What do you need to know first?',
              replies: ['What happened in districts without the program', 'The names of the tenants', 'How long she spoke'],
              right: 0,
              why: 'You need a comparison. Without one, you cannot tell what would have happened with no program.',
            },
            {
              do: 'See the comparison',
              see: 'A similar district with no program fell from 88 to 78 cases over the same year.',
            },
            {
              do: 'Estimate the effect',
              ask: 'About how many fewer cases than expected did the program bring?',
              replies: ['20', '2', '10'],
              right: 2,
              why: 'The treated district fell by 20. The comparison fell by 10 with no program. The difference is 10 fewer cases.',
            },
            {
              do: 'Check the size',
              see: 'Each district has about 20,000 rental homes, and counts of 70 to 90 cases can move by chance from one year to the next.',
            },
            {
              do: 'Say it honestly',
              ask: 'Which is the fairest statement?',
              replies: ['The program cut evictions by 22%', 'The program did nothing', 'About 10 fewer cases than a similar district: promising, but small numbers and one year'],
              right: 2,
              why: 'The estimate is useful, and the numbers are small and one year long. Honest reports give the estimate and say how sure they are.',
            },
          ],
          record: 'In your own words: how would you improve this evaluation if you had another year of data?',
          after: 'Judges score the argument, as Odalys says. Claiming only what the data show is what holds up. Saying how sure you are is not weakness. It is trust.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, how would you evaluate a program that has no comparison group yet?',
          look: ['comparison', 'before', 'baseline', 'similar', 'collect'],
          model: 'I would find a similar group that did not get the program, or collect data now on both groups before and after. I would compute the change in each and subtract, then name threats like selection and chance.',
        },
      },
      {
        check: {
          ask: 'Which report is the most honest?',
          replies: ['“Our program cut thefts in half.”', '“Thefts fell 6 per 1,000, 3 more than in a comparison area; one year, so we watch on.”', '“Thefts fell, so it worked.”', '“Nothing else could explain it.”'],
          right: 1,
          why: 'It gives the comparison, the size of the effect and an honest limit. The others claim more than their data can show.',
        },
      },
    ],
    recap: [
      'Pick the strongest comparison you can: before-after is weakest, a comparison group is better, chance assignment is strongest.',
      'Difference-in-differences subtracts the comparison’s change from the treated group’s change.',
      'Watch for selection, regression to the mean, other changes and small numbers.',
      'Divide cost by the additional results the program caused, and say how sure you are.',
    ],
    words: [
      { term: 'comparison group', means: 'a similar group that did not get the program' },
      { term: 'selection', means: 'a difference between who joined a program and who did not' },
      { term: 'regression to the mean', means: 'the way unusually high or low values drift back toward average' },
      { term: 'effect size', means: 'how big the change caused by a program is' },
    ],
    homework: {
      deed: 'Test one claim that a program worked',
      how: '1. Find a claim that a local program or policy worked, on a government or news page. 2. Write down the outcome measured, and whether there was a comparison group. 3. Work out the change in numbers if given. 4. List two threats to the claim. 5. Write what extra evidence would make you more sure.',
      link: 'https://www.povertyactionlab.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pols302-9',
    title: 'The council member’s request',
    minutes: 13,
    goals: [
      'Turn a request into a question the data can answer',
      'Count and compare in a spreadsheet, as an analyst does daily',
      'Write a short staff email with the answer first and the caveats honest',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Here is a real kind of Monday. A council member emails the city manager, who forwards it to you, the analyst, with one line.',
        board: {
          title: 'POLS 302 · Lesson 9: The request',
          lines: [
            '“Can we put a stop sign on Maple Street?”',
            'Turn the request into a question',
            'Count it in a spreadsheet',
            'Answer in a short staff email',
          ],
        },
      },
      { say: 'Your first move is not to look up stop signs. Ask what problem the council member is trying to solve. Residents may fear speeding cars.' },
      {
        say: 'Copy the move from request to question. It is the habit that separates analysts from clerks, and it uses Unit 1: define the problem first.',
        board: {
          title: 'From request to question',
          lines: [
            'Request: put a stop sign on Maple Street',
            'Problem: what is happening on Maple, and to whom?',
            'Measures: speeds, crashes, complaints, near misses',
            'Options: more than the one asked about',
          ],
        },
      },
      { say: 'Your tools are ordinary: Excel or Google Sheets, the 311 complaint log as a file, crash reports, and a traffic count from the engineer.' },
      {
        say: 'Spreadsheet data should be tidy: one row per event, one column per fact. Analysts also never edit the raw file. They work on a copy.',
        board: {
          title: 'A tidy spreadsheet',
          lines: [
            'One row per event, one column per fact',
            'Date, street, type of complaint, status',
            'Count with COUNTIF or a pivot table',
            'Keep the raw file untouched; work on a copy',
          ],
        },
      },
      { say: 'In a sheet, COUNTIF counts the rows that match, such as every row where the street is Maple. A pivot table counts them by group all at once.' },
      {
        say: 'Write your steps down as you go. A short log lets your manager, or you next month, repeat exactly what you did.',
        board: {
          title: 'Keep an analyst’s log',
          lines: [
            'Date and source of every file',
            'What you removed or filtered, and why',
            'The formulas you used',
            'Anything you could not check',
          ],
        },
      },
      {
        solve: {
          title: 'A traffic count',
          prompt: 'A week-long traffic count on Maple Street, a 25 mph street, logged 1,250 cars. Of those, 300 drove faster than 30 mph. What percent of cars drove faster than 30 mph?',
          answer: 24,
          unit: 'percent',
          hints: [
            'Divide the fast cars by all cars and multiply by 100.',
            '300 ÷ 1,250 = 0.24.',
          ],
          solution: '300 ÷ 1,250 = 0.24, so 24% of the cars drove more than 5 mph over the limit. That is a figure a council member can picture.',
          after: 'Twenty-four percent. A number like that is more useful in an email than the word “speeding.”',
        },
      },
      { say: 'Engineers often quote the 85th percentile speed: the speed 85 percent of cars stay at or below. Ask the engineer for it.' },
      { say: 'A good analyst also asks the neighbors. A short visit to the street can show what the numbers miss, like a school bus stop or a blind driveway.' },
      {
        check: {
          ask: 'The log shows 24 complaints: 18 about Maple speeding, 4 about Oak parking, 2 about Elm speeding. How many are speeding complaints?',
          replies: ['18', '20', '24', '2'],
          right: 1,
          why: 'Speeding complaints are 18 on Maple plus 2 on Elm, which is 20. The 4 parking complaints are a different problem.',
        },
      },
      { say: 'The federal Manual on Uniform Traffic Control Devices warns that stop signs are not meant to control speed. Check before promising one.' },
      {
        lab: {
          title: 'Sort the complaint log',
          at: 0,
          intro: 'Come to the demonstration table. A printout of the 311 log lies here with a clipboard. Count it as you would in a spreadsheet.',
          steps: [
            {
              do: 'Read the log',
              see: 'Twenty-four rows. Maple Street: 18 speeding complaints. Oak Street: 4 parking complaints. Elm Street: 2 speeding complaints. The Maple complaints are from nine different addresses.',
            },
            {
              do: 'Find the share',
              ask: 'What share of the speeding complaints are about Maple?',
              replies: ['75%', '90%', '18%'],
              right: 1,
              why: '18 of the 20 speeding complaints are on Maple, and 18 ÷ 20 is 90%.',
            },
            {
              do: 'Check the spread',
              ask: 'Why do the nine different addresses matter?',
              replies: ['They do not', 'One angry neighbor could not account for them', 'Nine is a lucky number'],
              right: 1,
              why: 'Eighteen complaints from one household might be one problem person. Nine households suggest a street-wide concern.',
            },
            {
              do: 'Read the engineer’s count',
              see: 'The engineer’s week-long count: median speed on Maple 27 mph in a 25 zone, and 24% of cars over 30. Elm’s median is 31 in its own 25 mph zone.',
            },
            {
              do: 'Compare the streets',
              ask: 'Which street has the bigger measured speeding problem?',
              replies: ['Maple, because it has more complaints', 'Elm, because its median speed is higher', 'They cannot be compared'],
              right: 1,
              why: 'Complaints measure who calls, and speeds measure what happens. Elm’s median is higher, so complaints alone would send you to the wrong street.',
            },
          ],
          record: 'In your own words: what would you tell the council member about complaints versus measured speeds?',
          after: 'Complaints tell you where people feel it. Counts tell you what is happening. A good analyst needs both.',
        },
      },
      { say: 'Now, ethics. You work for all residents, not for the person who asked. If your data go against the request, say so plainly and kindly.' },
      { say: 'Emails to and from city staff are often public records. In many states anyone can ask to read them, so write as if reading aloud.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the staff email',
          kind: 'write',
          prompt: 'Write the staff reply to Councilmember Reyes in five to eight sentences. Put the answer first, give two numbers, suggest options, and say what happens next.',
          starter: 'Councilmember Reyes,',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Offers options or a recommendation', uses: '\\b(recommend|suggest|propose|options?|alternatives?)\\b', flags: 'i' },
            { name: 'Says what happens next', uses: '\\b(next|will|follow up|by Friday|by next|schedule)\\b', flags: 'i' },
            { name: 'Makes no guarantee', lacks: '\\b(guarantee|promise|definitely|for sure)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the answer: “A stop sign is probably not the best fix for Maple.”',
            'Add the 24% and 27 mph figures, name two options, and end with the next step.',
          ],
          solution: 'Councilmember Reyes, a stop sign alone is probably not the best fix for Maple Street, though your residents’ concern is real. The engineer’s week-long count found a median speed of 27 mph in a 25 zone, and 24 percent of cars went over 30. Stop signs are not designed to control speed, and drivers often speed up between them. I suggest we study two options: speed humps, and a flashing speed display. Staff will meet with the engineer next week to price both. We will send you the costs and the expected effects by the end of the month, along with a plan to count speeds again after any change.',
          review: 'Look for the answer in the first sentence, real numbers, more than one option, honesty about the request and a clear next step, with no promises.',
          after: 'That email answers first, shows its numbers and promises nothing it cannot deliver. That is the job.',
        },
      },
      {
        check: {
          ask: 'The data show Maple’s speeds are normal but Oak has a crash problem. What should the staff email do?',
          replies: ['Say yes to Maple to keep the peace', 'Hide the Oak data', 'Say what the data show, including the Oak finding, and offer next steps', 'Ignore the request'],
          right: 2,
          why: 'You work for all residents. Honest findings, even against the request, are the reason a council can trust its staff.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do you turn a request into a question before looking at solutions?',
          look: ['problem', 'question', 'data', 'options', 'measure'],
          model: 'The request names one solution, but the council member really cares about a problem. If I define the problem and measure it, I can compare several options and give an honest answer, not just yes or no.',
        },
      },
    ],
    recap: [
      'Turn a request into a question: what is the problem, how is it measured, and what are the options?',
      'Keep spreadsheet data tidy, work on a copy, and use COUNTIF or a pivot table to count.',
      'Complaints show where people feel a problem; counts show what is happening. Use both.',
      'A staff email gives the answer first, real numbers, options and a next step, and promises nothing.',
    ],
    words: [
      { term: 'analyst', means: 'a staff member who gathers and studies data to inform decisions' },
      { term: '311', means: 'a city line and log for resident requests and complaints' },
      { term: 'pivot table', means: 'a spreadsheet tool that counts and totals rows by group' },
      { term: '85th percentile', means: 'the speed that 85% of cars stay at or below' },
      { term: 'public record', means: 'a document of government business that the public may request' },
    ],
    homework: {
      deed: 'Answer a small request with a count and an email',
      how: '1. Pick a small request you could imagine at a school, club or city: for example, “add more benches.” 2. Turn it into a problem and a measure. 3. Collect or count a real number yourself, such as counting people using a spot for 20 minutes on two days. 4. Write a five-sentence email with the answer first and one number.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pols302-10',
    title: 'Grants, contracts and a logic model',
    minutes: 13,
    goals: [
      'Describe a program with a logic model',
      'Work out a grant budget with a required match and a cost per person',
      'Write a clear statement of need for a funder',
    ],
    steps: [
      {
        say: 'Much public work is paid by grants and carried out by contractors. Case: a neighborhood nonprofit wants an after-school program.',
        board: {
          title: 'POLS 302 · Lesson 10: Grants and contracts',
          lines: [
            'A funder, a program and a rulebook',
            'The logic model',
            'The budget and the match',
            'Contracts and ethics',
          ],
        },
      },
      { say: 'Governments give money to others through grants. Federal opportunities are posted on Grants.gov. States and cities post their own.' },
      { say: 'Each posting, often called a notice of funding opportunity, says who may apply, what it pays for, how it is scored, and when it is due.' },
      { say: 'Read the posting twice before you write a word. Many applications fail on a rule nobody noticed, like a page limit or a missing form.' },
      {
        say: 'The first tool a funder expects is a logic model. It lays out how your program is supposed to produce change. Copy the five boxes.',
        board: {
          title: 'The logic model',
          lines: [
            'Inputs: money, staff, space',
            'Activities: tutoring, snacks, mentors',
            'Outputs: 40 students served, 3 afternoons a week',
            'Outcomes: better grades, better attendance',
            'Impact: more graduates in the neighborhood, over time',
          ],
        },
      },
      { say: 'This is Unit 1 again. Outputs are what you do, outcomes are what change. A funder reading “we served 40 students” will ask what changed.' },
      {
        check: {
          ask: 'In a logic model, which is an OUTCOME of an after-school program?',
          replies: ['Serving 40 students', 'Hiring two tutors', 'Students’ reading scores rising', 'Buying snacks'],
          right: 2,
          why: 'An outcome is a change for people. Serving students, hiring tutors and buying snacks are inputs, activities and outputs.',
        },
      },
      {
        say: 'Next is the budget. Many grants pay only part of the cost and ask the applicant to cover the rest, called a match. Copy how to check one.',
        board: {
          title: 'Grant budget basics',
          lines: [
            'Total cost = what the program really costs',
            'Funder share = a percent of the total, up to a cap',
            'Match = total cost − funder share',
            'Cost per person = total cost ÷ people served',
            'Costs must be allowed under the rules',
          ],
        },
      },
      {
        solve: {
          title: 'The match',
          prompt: 'The after-school program costs $80,000 a year. The funder pays up to 75% of the total cost. How many dollars of match must the nonprofit raise?',
          answer: 20000,
          unit: 'dollars',
          accept: ['$20,000'],
          hints: [
            'The match is the part the funder does not pay.',
            '25% of $80,000.',
          ],
          solution: 'The funder pays 75% of $80,000, which is $60,000. The match is 25%, or $20,000. It may be cash or, if the rules allow, donated goods and time.',
          after: 'Twenty thousand. Funders like a match because it shows the community has a stake in the program.',
        },
      },
      {
        solve: {
          title: 'Cost per child',
          prompt: 'The same program costs $80,000 and serves 160 children for the year. What is the total cost per child?',
          answer: 500,
          unit: 'dollars per child',
          accept: ['$500'],
          hints: [
            'Use the total cost, not just the funder’s share.',
            '80,000 ÷ 160.',
          ],
          solution: '$80,000 ÷ 160 children = $500 per child for the year. Funders compare this figure across applications, so make sure it is honest.',
          after: 'Five hundred a child. Notice you used the total, since the funder cares about the whole cost, not only its share.',
        },
      },
      {
        say: 'Federal grants follow a rulebook called the Uniform Guidance. It says which costs are allowed and how to keep records. Auditors check.',
        board: {
          title: 'Spending public money',
          lines: [
            'Spend only on allowed costs, as the award says',
            'Keep receipts and time records',
            'Report on schedule, honestly',
            'No gifts, no favors, no personal use',
            'Disclose any conflict of interest',
          ],
        },
      },
      { say: 'Contracts are the other route. A city may buy services by advertising a request for proposals and choosing the best bid under fair, written rules.' },
      { say: 'A fair process matters most. Bids are scored on written criteria like price, experience and plan, and the scores are kept on file so anyone can check.' },
      { say: 'A conflict of interest is when an official’s own gain could affect a public choice. Disclose it and step out of the decision.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'A city staffer scoring bids learns her brother owns one bidding company. What should she do?',
          replies: ['Score it fairly and say nothing', 'Score it low to look fair', 'Disclose it and step out of scoring that bid', 'Quietly tell her brother to bid'],
          right: 2,
          why: 'Even if she could be fair, the appearance of bias harms trust. Disclosing and stepping aside is the standard, and it protects her too.',
        },
      },
      { say: 'Now the writing. Most grant applications open with a statement of need. It uses your skills: a clear problem, a number and a comparison.' },
      {
        code: {
          title: 'Write a statement of need',
          kind: 'write',
          prompt: 'Write a statement of need for the after-school program in four to seven sentences. Use at least one number, name who is affected, and say why the need exists.',
          starter: 'In our neighborhood,',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Names who is affected', uses: '\\b(children|students|families|youth|kids|residents)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|since|due to|as a result|which means)\\b', flags: 'i' },
            { name: 'States what the program would do', uses: '\\b(will|would|program|provide|offer)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who and how many: “In our neighborhood, 320 children…”.',
            'Add one reason with “because”, then one sentence about what the program will do.',
          ],
          solution: 'In our neighborhood, 320 children attend the two elementary schools, and 58 percent of them qualify for free lunch. Their school day ends at 3 PM, but because most parents work until 6 PM, many children go home to an empty house. Reading scores at both schools are below the district average, and the nearest public library is two miles away. Our program will give 160 of these children a safe place, homework help and tutoring three afternoons a week. We will track attendance and reading scores to show what changes for them.',
          review: 'Look for a clear who and how many, a reason the need exists, a plain statement of what the program does, and no invented authority.',
          after: 'Who, how many, why, and what you will do. That is the whole job of a statement of need.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do funders ask for outcomes and not only outputs?',
          example: 'Because serving 40 students does not show whether they were helped…',
        },
      },
    ],
    recap: [
      'A logic model links inputs, activities, outputs, outcomes and impact; outcomes are changes for people.',
      'A grant budget has a total cost, a funder share and a match; cost per person uses the total.',
      'Spend only on allowed costs, keep records, report honestly and disclose any conflict of interest.',
      'A statement of need names who is affected, how many, why, and what the program will do.',
    ],
    words: [
      { term: 'grant', means: 'public money given for a purpose, often to a nonprofit or a government' },
      { term: 'logic model', means: 'a diagram of how a program’s resources lead to results' },
      { term: 'match', means: 'the share of a program’s cost the applicant must cover itself' },
      { term: 'request for proposals', means: 'a public call for bids to do a job, scored by written rules' },
      { term: 'conflict of interest', means: 'a situation where personal gain could affect a public choice' },
      { term: 'statement of need', means: 'the part of a grant application that shows the problem' },
    ],
    homework: {
      deed: 'Draw a logic model for a program you know',
      how: '1. Pick a real program you know, such as a school club, a food pantry or a library class. 2. Draw the five boxes on paper: inputs, activities, outputs, outcomes, impact. 3. Make sure outcomes are changes for people. 4. Write one sentence on how you would measure one outcome. 5. Take a photo to keep.',
      link: 'https://www.grants.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pols302-11',
    title: 'Public comment, hearings and records',
    minutes: 13,
    goals: [
      'Use the public’s tools: open meetings, comments and records requests',
      'Write a comment that an official can use',
      'Plan a statement to fit a speaking limit',
    ],
    steps: [
      {
        say: 'People paid to do this work spend much time on the public side of the process. Case: a city proposes new downtown parking rules.',
        board: {
          title: 'POLS 302 · Lesson 11: The public process',
          lines: [
            'A proposed change and a hearing',
            'Open meetings and public records',
            'A comment an official can use',
            'A statement that fits the time limit',
          ],
        },
      },
      { say: 'Government decisions are supposed to be made in public view. Three tools let anyone see and join in. Copy them.' },
      {
        say: 'Each state has its own versions, so check yours. The federal rulemaking process works the same way: a proposal, public comment, then a final rule.',
        board: {
          title: 'The public’s tools',
          lines: [
            'Open meetings: notice and public access to votes',
            'Public comment: speak or write before the vote',
            'Public records: ask for documents in writing',
            'Federal rules: Regulations.gov lists proposals and comments',
            'Every state has its own open meetings and records laws',
          ],
        },
      },
      { say: 'Records laws usually have exemptions, such as personal privacy or ongoing investigations. A request can be narrowed to speed it up and cut the cost.' },
      { say: 'Be specific in a request. “All emails about Main Street parking, January 1 to March 1” is easier to fill than “everything about downtown.”' },
      {
        check: {
          ask: 'You want to read a city’s emails about a downtown project. What is the usual first step?',
          replies: ['Call the mayor at home', 'Submit a written public records request to the city clerk', 'Wait for a lawsuit', 'Ask a reporter to steal them'],
          right: 1,
          why: 'Most places have a written records request process, often handled by the clerk. Check your state’s law for the form and deadlines.',
        },
      },
      {
        say: 'A comment is not a vote. Staff read for substance: facts, harms, and changes you want. Ten useful comments can matter more than a hundred slogans.',
        board: {
          title: 'A comment an official can use',
          lines: [
            'Say who you are and what you are commenting on',
            'State your position in the first sentence',
            'Give one or two specific facts or experiences',
            'Ask for a clear change',
            'Be civil and keep it short',
          ],
        },
      },
      {
        lab: {
          title: 'Read the hearing notice',
          at: 2,
          intro: 'Come to the ballot table. A hearing notice and three sample comments sit beside the locked box. Judge which comment is the most useful.',
          steps: [
            {
              do: 'Read the notice',
              see: 'The council will hold a public hearing on Tuesday at 7 PM on cutting downtown parking requirements for new buildings. Comments may be given in person, or in writing by 5 PM on Monday.',
            },
            {
              do: 'Find the deadline',
              ask: 'If you cannot attend, when must a written comment arrive?',
              replies: ['Tuesday at 7 PM', 'Monday at 5 PM', 'Any time before the vote'],
              right: 1,
              why: 'The notice sets the deadline for written comments. Missing it can mean your comment is not in the record.',
            },
            {
              do: 'Read three comments',
              see: 'One says, “This is a disgrace!” Another: “I own a bakery on Main. Without parking, customers from the east side will stop coming. Please keep 1 space per 1,000 sq ft.” A third: “Everyone hates it.”',
            },
            {
              do: 'Pick the useful one',
              ask: 'Which comment will staff be able to use?',
              replies: ['The bakery owner’s', '“This is a disgrace!”', '“Everyone hates it.”'],
              right: 0,
              why: 'It gives who he is, a specific effect and a specific change. The others express feeling but give staff nothing to act on.',
            },
            {
              do: 'Check the claim',
              ask: 'The baker says customers “will stop coming.” What would make the comment stronger?',
              replies: ['Louder language', 'Evidence, such as how many customers come by car', 'Signing it twice'],
              right: 1,
              why: 'A real figure or a plain observation turns a worry into evidence. Even one counted afternoon is better than a guess.',
            },
          ],
          record: 'In your own words: what makes one comment more useful than another?',
          after: 'Who you are, one fact, one request. Officials remember comments like that.',
        },
      },
      { say: 'Be honest about who you are. If you speak for a group, say so. If you could gain from the outcome, say that too. Disclosure builds trust.' },
      { say: 'Stay civil. Staff and officials still have to work with you tomorrow, and people remember how you said it long after the numbers.' },
      { say: 'Be fair to the other side. Name the best argument against you and answer it in a sentence. Officials trust speakers who do not pretend there is none.' },
      {
        say: 'Structure helps when you are nervous. Copy this plan for a spoken statement, since you will have only a few minutes.',
        board: {
          title: 'Plan a spoken statement',
          lines: [
            'Open: who you are, in one sentence',
            'Position: for or against, and the change you want',
            'Evidence: one or two facts',
            'Close: thank them and repeat the request',
          ],
        },
      },
      { say: 'Practice out loud with a timer. Reading silently hides how long a statement takes, and you will rush if you have never tried it.' },
      { say: 'If you cannot attend, a written comment counts as much. It also makes a record that cannot be misquoted.' },
      {
        solve: {
          title: 'The three-minute limit',
          prompt: 'You may speak for 3 minutes, and you speak at about 130 words a minute. What is the most words your written statement should have?',
          answer: 390,
          unit: 'words',
          hints: [
            'Multiply the minutes by the words per minute.',
            '3 × 130.',
          ],
          solution: '3 minutes × 130 words a minute = 390 words. Aim lower, around 300, because you will pause and might be interrupted.',
          after: 'Three hundred ninety at the very most. Most good speakers aim for about three quarters of that.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a public comment',
          kind: 'write',
          prompt: 'Write a comment for the parking hearing in four to seven sentences. Say who you are, state your position, give one fact or experience and ask for one specific change.',
          starter: 'My name is',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says who the speaker is', uses: '\\b(I am|I own|I live|I work|my name is|I ride|resident|owner)\\b', flags: 'i' },
            { name: 'States a position', uses: '\\b(support|oppose|urge|ask|request|against|in favor)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Asks for a specific change', uses: '\\b(please|amend|change|keep|require|add|reduce|include)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who you are, then your position: “I support…” or “I oppose…”.',
            'Add one number from your own experience, then “Please…” and a specific change.',
          ],
          solution: 'My name is Dana Lee, and I have lived near Main Street for nine years. I support reducing downtown parking requirements, but I ask the council to keep a small minimum for businesses. On Saturdays, I counted 14 customers who arrived by car at the bakery in one hour. Cutting parking to zero could hurt shops that depend on drivers. Please amend the proposal to require one space per 1,000 square feet for ground-floor shops. Thank you for considering this.',
          review: 'Look for who the speaker is, a clear position, one specific fact, one specific request and a civil tone, with no insults.',
          after: 'That comment gives staff something to put in a report. It is short, specific and polite.',
        },
      },
      {
        check: {
          ask: 'A speaker says nothing about who she is, though she owns land that the change would make more valuable. What should she have done?',
          replies: ['Kept it hidden, to seem neutral', 'Disclosed her interest, then made her case', 'Spoken twice to be sure', 'Stayed silent'],
          right: 1,
          why: 'Honest disclosure lets officials weigh her argument fairly. Hidden interests, when found out, damage her cause.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is a public comment not a vote, and how should that change how you write one?',
          look: ['substance', 'facts', 'specific', 'request', 'vote'],
          model: 'Officials weigh the reasons in comments, not just the count. So I should give specific facts or experiences and ask for a clear change, instead of only saying I like or dislike something.',
        },
      },
    ],
    recap: [
      'Open meetings, public comment and public records requests let anyone watch and join; check your state’s rules.',
      'A comment is read for substance: who you are, one fact, one clear request, said civilly.',
      'Disclose who you speak for and any gain you could have.',
      'Fit your statement to the speaking limit, and aim below it.',
    ],
    words: [
      { term: 'open meetings law', means: 'a law requiring notice and public access to government meetings' },
      { term: 'public hearing', means: 'a meeting where officials listen to public views before deciding' },
      { term: 'public comment', means: 'a spoken or written view given to officials before a decision' },
      { term: 'records request', means: 'a written request to see government documents' },
      { term: 'rulemaking', means: 'an agency’s process of writing a detailed rule, with public comment' },
    ],
    homework: {
      deed: 'Write a real public comment, and keep a copy',
      how: '1. Find a proposal that is open for comment, on Regulations.gov or your city or school board’s agenda. 2. Read the notice and note the deadline. 3. Write a short comment: who you are, your position, one fact, one request. 4. Submit it in your own name only if you wish, or keep it as a practice draft.',
      link: 'https://www.regulations.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pols302-12',
    title: 'Performance reports and the handoff',
    minutes: 13,
    goals: [
      'Choose useful performance measures and compare them with a target',
      'Draw an honest chart and protect people’s privacy',
      'Hand a result to a busy director in a short note',
    ],
    steps: [
      {
        say: 'Last case of the unit. A parks director asks you for a quarterly report, one page, on how well the department fixes broken equipment.',
        board: {
          title: 'POLS 302 · Lesson 12: Performance reports',
          lines: [
            'Measures that tell the truth',
            'Targets and the gap',
            'Honest charts and privacy',
            'The handoff note',
          ],
        },
      },
      { say: 'Performance measures show whether a program delivers. Pick a few residents care about and track them the same way every time.' },
      {
        say: 'A good set mixes kinds of measures. Copy the four. Count too few kinds and the report will flatter or mislead.',
        board: {
          title: 'Kinds of performance measure',
          lines: [
            'Output: work orders closed',
            'Outcome: share of parks with working equipment',
            'Efficiency: cost or time per job',
            'Equity: results compared across neighborhoods',
          ],
        },
      },
      { say: 'Set a target before you measure. Say, 90 percent of work orders closed within five days. Without a target, you can only describe, not judge.' },
      { say: 'Choose measures you can count the same way every time. A measure whose definition changes each quarter cannot show a trend.' },
      {
        solve: {
          title: 'Against the target',
          prompt: 'The target is to close 90% of work orders within 5 days. This quarter, 205 of 250 work orders were closed within 5 days. What percent is that?',
          answer: 82,
          unit: 'percent',
          hints: [
            'Divide the jobs closed in time by all jobs, then multiply by 100.',
            '205 ÷ 250 = 0.82.',
          ],
          solution: '205 ÷ 250 = 0.82, so 82% were closed in time. That is 8 percentage points under the 90% target.',
          after: 'Eighty-two percent, eight points short. Notice that you can report that plainly and still say what you will do.',
        },
      },
      {
        solve: {
          title: 'What it would take',
          prompt: 'To reach 90% of those 250 work orders, how many would have had to be closed within 5 days?',
          answer: 225,
          unit: 'work orders',
          hints: [
            'Find 90% of 250.',
            '0.90 × 250.',
          ],
          solution: '0.90 × 250 = 225 work orders. They closed 205, so they were 20 work orders short of the target.',
          after: 'Twenty short. A gap in whole jobs is easier for a director to picture than a gap in points.',
        },
      },
      {
        say: 'Charts persuade, so draw them honestly. Copy the rules. A chart that starts the bars above zero can make a small change look huge.',
        board: {
          title: 'Honest charts',
          lines: [
            'Bar charts start at zero',
            'Label axes, units and the date range',
            'Show the target as a line',
            'Do not pick the start year that flatters you',
            'Keep colors few and the title a plain sentence',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart’s axis starts at 80% to 85% so a rise from 82% to 84% looks enormous. What is wrong?',
          replies: ['Nothing, the data are right', 'Bars should start at zero, or the difference is exaggerated', 'The colors are wrong', 'It uses too many numbers'],
          right: 1,
          why: 'Bar length should match the size of the number. Cutting the axis makes a tiny gap look big, which misleads readers, even if every number is true.',
        },
      },
      { say: 'Privacy matters too. Reports should never show names, addresses or tiny counts that point to one person. Many agencies hide small counts.' },
      { say: 'Where allowed, agencies share data online as open data, so residents and reporters can check the work. Clean, labeled data is a gift.' },
      { say: 'Say where the numbers came from. A note like “city work-order system, exported April 3” lets anyone check you.' },
      { say: 'If data are missing for one park, say so in one line. Hiding gaps in the data is how reports lose trust.' },
      {
        say: 'Copy the shape of a handoff note. Directors read dozens of messages a day, so the point has to come first.',
        board: {
          title: 'Anatomy of a handoff',
          lines: [
            'Line 1: the result, in plain words',
            'Line 2: the target, or last quarter',
            'Line 3: who or where is behind',
            'Line 4: one next step, with a date',
          ],
        },
      },
      { say: 'Close the loop. A report that ends in a number and no next step leaves the director to guess what you think should happen.' },
      {
        lab: {
          title: 'Build the one-page report',
          at: 0,
          intro: 'Come to the demonstration table. Cards for the director’s report are laid out. Decide what goes on the page, and what stays off.',
          steps: [
            {
              do: 'Read the data card',
              see: 'This quarter: 250 work orders, 205 closed within 5 days (82%). Last quarter: 78%. The target is 90%. East side parks: 74%. West side parks: 90%.',
            },
            {
              do: 'Pick the headline',
              ask: 'Which headline is the most honest?',
              replies: ['“Parks beat the target!”', '“Repairs improved to 82% on time, still short of the 90% target; east side lags at 74%”', '“Nothing changed”'],
              right: 1,
              why: 'It reports the improvement, the gap to the target and the unequal result by neighborhood. The others hide something.',
            },
            {
              do: 'Choose a chart',
              ask: 'What should the one chart show?',
              replies: ['Only the best quarter', 'On-time share by area, with the 90% target as a line', 'A pie chart of work orders'],
              right: 1,
              why: 'Showing both areas against the target lets the director see the east–west gap and the distance still to go.',
            },
            {
              do: 'Check privacy',
              see: 'One work order came from a named resident at a private address, and a note says “complained twice.”',
            },
            {
              do: 'Decide what to leave out',
              ask: 'What should the report do with the resident’s name and address?',
              replies: ['Include them for credibility', 'Leave them out; the report needs counts, not individuals', 'Round the address'],
              right: 1,
              why: 'Performance reports use totals. Naming a resident adds risk to a person and adds nothing to the analysis.',
            },
          ],
          record: 'In your own words: what one change would you recommend to close the east side’s gap?',
          after: 'A headline with the gap, a chart with the target, and no names. That page can go straight to the director.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a note to the parks director in four to six sentences. Report the 82% result against the 90% target, name the east–west gap, and recommend one next step.',
          starter: 'Director,',
          tests: [
            { name: 'Between 55 and 150 words', words: [55, 150] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Reports the 82% result', uses: '82' },
            { name: 'Compares with the target', uses: '\\b(target|goal|90)\\b', flags: 'i' },
            { name: 'Names the east or west gap', uses: '\\b(east|west)\\b', flags: 'i' },
            { name: 'Recommends a next step', uses: '\\b(recommend|suggest|next|propose|should)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the result: “Repairs closed on time rose to 82%, short of the 90% target.”',
            'Name the east side’s 74%, then end with “I recommend…”.',
          ],
          solution: 'Director, repairs closed within five days rose to 82 percent this quarter, up from 78, but still short of our 90 percent target. The gap is uneven: the west side meets the target, while the east side is at 74 percent. I recommend sending a second repair crew to the east side parks for the next quarter. I will report the on-time share by area again in 90 days so we can see whether it works.',
          review: 'Look for the result first, a plain comparison with the target, the east–west gap and one concrete next step, with no names of residents.',
          after: 'Result, gap, next step. A busy director can act on that in thirty seconds.',
        },
      },
      {
        check: {
          ask: 'A report says “78% to 82%: a big improvement!” and nothing about the 90% target. What is missing?',
          replies: ['The comparison with the target', 'More adjectives', 'A longer title', 'Last year’s weather'],
          right: 0,
          why: 'A target is what tells readers whether 82% is good. Without it, the report cannot judge the result, only describe it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what will you always include in a report for a decision-maker?',
          example: 'The result, the target, who is behind, and one next step…',
        },
      },
    ],
    recap: [
      'Use a mix of measures: output, outcome, efficiency and equity, and set the target before measuring.',
      'Compare the result with the target as a percent and in whole jobs.',
      'Draw honest charts: bars start at zero, labels are clear, and no names or tiny counts appear.',
      'A handoff note gives the result, the gap, who is behind and one next step.',
    ],
    words: [
      { term: 'performance measure', means: 'a number tracked over time to show how well a program works' },
      { term: 'target', means: 'the level a program aims to reach, set before measuring' },
      { term: 'dashboard', means: 'a page of key measures shown together' },
      { term: 'open data', means: 'government data shared online for anyone to use' },
      { term: 'equity measure', means: 'a result compared across neighborhoods or groups' },
    ],
    homework: {
      deed: 'Build a one-page report from your own data',
      how: '1. Pick something you can count yourself for a week, such as on-time bus arrivals, study hours or workouts. 2. Set a target first. 3. Put the daily numbers in a spreadsheet and work out the percent that met the target. 4. Make one bar chart that starts at zero, with the target as a line. 5. Write a four-sentence note: result, target, gap and next step.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pols302-13',
    title: 'Plan your policy brief',
    minutes: 13,
    goals: [
      'Choose a local problem narrow enough to finish and name who can act on it',
      'Turn it into a question you can answer with evidence',
      'Write a plan with sources, dates and a finish line',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. Over four lessons you will write a real one-page policy brief about a problem in your own community, and keep it.',
        board: {
          title: 'POLS 302 · Lesson 13: Plan your brief',
          lines: [
            'The project in four sittings',
            'Choosing a problem you can finish',
            'Who can act on it',
            'Your question, sources and finish line',
          ],
        },
      },
      {
        say: 'Each lesson is one sitting, and each homework is that step of the project, done in real life. Copy the four steps so you can see where you are.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: pick the problem and the audience',
            '14 Do: gather evidence and draft',
            '15 Check: test the numbers and the argument',
            '16 Finish: polish it, show it, use it',
          ],
        },
      },
      { say: 'A policy brief is the page that goes before a decision-maker: the problem, the evidence, the options and your recommendation. You practiced each part.' },
      { say: 'Choose small. “Poverty” cannot be solved on one page. “Missing bus shelters at stops near my school” can be, and you can see it from the sidewalk.' },
      {
        say: 'Copy five tests for a good topic. A topic that fails two of them will drag you down by the third sitting.',
        board: {
          title: 'A problem you can finish',
          lines: [
            'Local: you can see it or find its numbers',
            'Narrow: one street, one program, one rule',
            'Fixable: a public body could act on it',
            'Safe: no private people named, nothing risky to study',
            'Interesting enough to hold you for four sittings',
          ],
        },
      },
      {
        check: {
          ask: 'Which topic is best for a one-page brief you can finish in four sittings?',
          replies: ['Crime in America', 'Whether the bus stops near my school need shelters', 'Why politicians are bad', 'The meaning of justice'],
          right: 1,
          why: 'It is local, narrow, measurable and fixable by a public body. The others are too large, or are opinions with nothing to count.',
        },
      },
      { say: 'Next, who decides. A pothole on a county road goes to the county. A school lunch rule goes to the school board. Wrong body, no action.' },
      {
        say: 'Copy who usually handles what. Practice differs by place, so check your own town and state.',
        board: {
          title: 'Who can act?',
          lines: [
            'City or town council: streets, parks, zoning, local rules',
            'County: county roads, health, courts, many social services',
            'School board: schools, lunches, schedules',
            'State: licenses, state roads, most school and tax law',
            'Find yours at usa.gov/local-governments',
          ],
        },
      },
      {
        check: {
          ask: 'A pothole is on a county road. Which body can fix it?',
          replies: ['The county road department', 'The school board', 'The U.S. Senate', 'The state licensing board'],
          right: 0,
          why: 'County roads are the county’s responsibility. Naming the right body is half of getting a response.',
        },
      },
      { say: 'Turn the topic into a question evidence can answer: “How many of the 12 stops near my school have no shelter, and what would five cost?”' },
      {
        say: 'Now the plan. Copy the five lines. Writing them down is what turns a hope into a project you can finish.',
        board: {
          title: 'Your plan',
          lines: [
            'The problem in one sentence',
            'The audience: the body, and the person who can act',
            'The question you will answer',
            'Three sources, and the sitting you will use each',
            'Finish line: a one-page brief by sitting 16',
          ],
        },
      },
      { say: 'Name three kinds of source before you look: an official document, a count you make yourself, and one talk with someone who knows.' },
      { say: 'Keep it safe and fair. Use public documents and your own observations. Do not name or photograph private people, or trespass.' },
      { say: 'The usual failure is a project that grows. When you want to add a second problem, write it on a “later” list and keep going on the first.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in four to six sentences: the problem, the audience, your question and the sources you will use. Use the bus-shelter example or your own topic.',
          starter: 'My problem is',
          tests: [
            { name: 'Between 55 and 150 words', words: [55, 150] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names a body or official who can act', uses: '\\b(council|board|county|department|mayor|city|school|commission|agency|legislat\\w*)\\b', flags: 'i' },
            { name: 'Asks a question to answer', uses: '\\b(how many|how much|whether|what would|why)\\b', flags: 'i' },
            { name: 'Names a kind of source', uses: '\\b(source|budget|census|agenda|count|data|interview|report|list)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
          ],
          hints: [
            'Start with the problem in one sentence, then name who can act on it.',
            'Add your question with “how many” or “whether”, and list three sources.',
          ],
          solution: 'My problem is that several bus stops near Lincoln High have no shelter, so students wait in the rain. The city’s transportation department can add shelters, so my audience is our district’s council member. My question is how many of the 12 stops near the school lack shelter, and what five shelters would cost. I will use the transit agency’s stop list, a count I make on two mornings, and a call with a planner. My finish line is a one-page brief by my fourth sitting.',
          review: 'Look for a narrow problem, a body that can really act, a question that can be answered with evidence, named sources and a finish line.',
          after: 'Problem, audience, question, sources, finish line. Keep this plan beside you, because the next three sittings follow it.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what makes a project problem narrow enough to finish in four sittings?',
          look: ['local', 'narrow', 'measure', 'fixable', 'one'],
          model: 'It is local and small, such as one street or one program, so I can find or count the numbers myself. A public body could act on it, and it does not grow into several problems.',
        },
      },
      {
        check: {
          ask: 'Which is the best research question for the project?',
          replies: ['Is the city bad at buses?', 'Why do people hate rain?', 'What is public transit?', 'How many of the 12 stops near Lincoln High lack shelter, and what would five cost?'],
          right: 3,
          why: 'It has a number to count, a cost to find and a clear boundary. The others cannot be answered with evidence, or are far too broad.',
        },
      },
    ],
    recap: [
      'Your project is a one-page policy brief on one real local problem, done in four sittings.',
      'Choose a problem that is local, narrow, fixable, safe and interesting.',
      'Name the body that can act, and write a question you can answer with evidence.',
      'Write a plan with three kinds of source and a finish line, and keep a “later” list.',
    ],
    words: [
      { term: 'policy brief', means: 'a short page that gives a decision-maker the problem, evidence and options' },
      { term: 'audience', means: 'the person or body you write for and want to act' },
      { term: 'research question', means: 'a question you can answer with evidence you can gather' },
      { term: 'scope', means: 'how much a project covers; narrow scope is easier to finish' },
    ],
    homework: {
      deed: 'Pick your project problem and write your plan',
      how: '1. List three problems you see in your school or town. 2. Pick one narrow one that a public body could act on. 3. Find who can act, at the link. 4. Write: the problem in a sentence, your audience, your question, three sources and a finish line. 5. Save it as “Brief – Plan.”',
      link: 'https://www.usa.gov/local-governments',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pols302-14',
    title: 'Gather evidence and draft',
    minutes: 13,
    goals: [
      'Collect numbers with their sources and dates',
      'Turn raw counts into a rate or percent',
      'Draft the problem section and a scorecard of options',
    ],
    steps: [
      {
        say: 'This is the sitting where the project becomes real. Today you gather evidence and draft. You will not polish anything yet.',
        board: {
          title: 'POLS 302 · Lesson 14: Gather and draft',
          lines: [
            'Where evidence lives',
            'An evidence table',
            'One rate or percent',
            'A draft with options and a scorecard',
          ],
        },
      },
      {
        say: 'Evidence has to come from somewhere. Copy these five places. Start with documents anyone can read, and add what you count yourself.',
        board: {
          title: 'Where evidence lives',
          lines: [
            'Agendas and minutes of the council or board',
            'The budget in brief and the capital plan',
            'Census QuickFacts and data.census.gov',
            'City, county or state open data portals',
            'Your own count, with dates and times',
          ],
        },
      },
      { say: 'Write every number in a table the moment you find it. Number, what it measures, the source, the date. This is the analyst’s log from Lesson 9.' },
      {
        say: 'Copy one row so you can follow the pattern. A reader, or you in a month, should be able to find the number again in a minute.',
        board: {
          title: 'Your evidence table',
          lines: [
            'Fact | number | source | date',
            'Stops with no shelter | 7 of 12 | transit stop list | Apr 3',
            'Mark each: official, your count, or someone’s word',
            'Never delete a number because it hurts your case',
          ],
        },
      },
      {
        solve: {
          title: 'From a count to a percent',
          prompt: 'Your transit list shows 7 of the 12 stops near the school have no shelter. What percent of those stops lack a shelter? Round to one decimal place.',
          answer: 58.3,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the stops without shelter by all stops, then multiply by 100.',
            '7 ÷ 12 is about 0.583.',
          ],
          solution: '7 ÷ 12 = 0.5833, so about 58.3% of the stops have no shelter. In your brief you can say “7 of 12 stops, or 58%.”',
          after: 'About fifty-eight percent. “Seven of twelve” and “58%” together are easy to picture.',
        },
      },
      { say: 'If you count something yourself, count on at least two different days and times, and write down when and how. One quiet Tuesday is not a pattern.' },
      {
        check: {
          ask: 'You counted 10 students waiting at a stop on one rainy Monday. What is the strongest next step?',
          replies: ['Report it as the typical day', 'Count again on two other days and times', 'Delete it', 'Guess an average'],
          right: 1,
          why: 'One day may be unusual. Counting at different times shows whether it is typical, and you can say how many days you counted.',
        },
      },
      { say: 'Now the draft. Start with the problem, using Lesson 1: who is affected, how big (a rate or percent), the likely cause, and what better looks like.' },
      { say: 'Then pick two or three options from Lesson 2’s toolbox: a rule, money, direct service, information or a contract. Add “do nothing” as the baseline.' },
      {
        say: 'Copy the shape of the draft. It is the same shape every analyst uses, whether for a city or a company.',
        board: {
          title: 'Draft the brief',
          lines: [
            'Problem: who, how big, why',
            'Baseline: what happens if nothing changes',
            'Options: two or three, each with a cost',
            'Scorecard: three criteria and your weights',
            'Recommendation, risk and next step',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the evidence',
          at: 0,
          intro: 'Come to the demonstration table. Five evidence cards are laid out for the bus-shelter project. Sort what is strong from what is only a lead.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Five cards: the transit agency’s stop list; a neighbor’s remark that “buses are always late”; a news story quoting an agency report; your own two-day count; an online post with no source.',
            },
            {
              do: 'Pick the strongest',
              ask: 'Which card is the strongest evidence for how many stops lack shelters?',
              replies: ['The agency’s stop list', 'The online post', 'The neighbor’s remark'],
              right: 0,
              why: 'An official list from the agency that runs the stops is a source you can cite, with a date. The others cannot be checked.',
            },
            {
              do: 'Treat the remark',
              ask: 'How should you treat the neighbor’s remark?',
              replies: ['As a number to chart', 'As a lead to check, not as evidence', 'As a lie'],
              right: 1,
              why: 'A remark is a reason to look, such as for on-time data. It is not itself evidence, and it does not mean the neighbor lied.',
            },
            {
              do: 'Check the news story',
              see: 'The news story gives a figure but names an agency report as the source, with its date.',
            },
            {
              do: 'Decide what to cite',
              ask: 'What should you do with the story’s figure?',
              replies: ['Quote the story only', 'Ignore it', 'Find the agency report itself and cite that'],
              right: 2,
              why: 'Go to the original. Stories can misquote or leave out limits, and citing the source lets your reader check it.',
            },
          ],
          record: 'In your own words: which three facts will your brief rest on, and where did each come from?',
          after: 'Official sources first, your own counts second, remarks as leads. That order keeps a brief honest.',
        },
      },
      { say: 'For costs, ask the agency or look for a similar recent purchase. Call it an estimate and show the arithmetic, so a reader can change your assumption.' },
      {
        solve: {
          title: 'An option’s cost',
          prompt: 'Suppose your source says one bus shelter costs about $8,000 to install. What would five shelters cost?',
          answer: 40000,
          unit: 'dollars',
          accept: ['$40,000'],
          hints: [
            'Multiply the cost of one by the number you want.',
            '5 × 8,000.',
          ],
          solution: '5 shelters × $8,000 each = $40,000. In the brief, write “about $40,000, at $8,000 a shelter (source and date).”',
          after: 'Forty thousand dollars. Showing the per-shelter figure lets the reader check your arithmetic.',
        },
      },
      { say: 'Do not polish yet. Lesson 15 is for checking and Lesson 16 for finishing. Today, get the numbers and the structure onto the page.' },
      { say: 'Keep your evidence table open beside the draft. Every claim in the draft should have a row in the table to point to.' },
      { say: 'A draft with gaps is fine if you mark them, such as “FIND THIS.” Marked gaps remind you where the work is. Hidden gaps become errors later.' },
      { pause: PAUSE },
      {
        check: {
          ask: 'You find a number that weakens your case. What do you do?',
          replies: ['Include it and say how it affects the case', 'Leave it out', 'Round it away', 'Wait until after the vote'],
          right: 0,
          why: 'An honest brief shows the evidence against it too. Officials trust the writer who reports the awkward number, and they check.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three numbers your brief will rest on, with the source and date of each.',
          example: '7 of 12 stops have no shelter, from the transit agency’s stop list, April 3…',
        },
      },
    ],
    recap: [
      'Find evidence in agendas, budgets, census tables, open data and your own counts.',
      'Log every number with what it measures, its source and its date.',
      'Turn counts into a percent or rate, and count your own data on more than one day.',
      'Draft the problem, the baseline, two or three options with costs, and a scorecard, and show the numbers that hurt your case.',
    ],
    words: [
      { term: 'evidence table', means: 'a list of each fact with its number, source and date' },
      { term: 'source', means: 'where a number or fact came from, so a reader can check it' },
      { term: 'estimate', means: 'a careful figure that shows its assumptions' },
      { term: 'lead', means: 'a hint worth checking that is not yet evidence' },
    ],
    homework: {
      deed: 'Gather your evidence and draft your brief',
      how: '1. Make an evidence table with at least five numbers, each with a source and date. 2. Work out one rate or percent. 3. Draft the problem section in four sentences. 4. List two options plus “do nothing,” with rough costs. 5. Fill in a three-criteria scorecard and note which option wins.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pols302-15',
    title: 'Check and improve your brief',
    minutes: 13,
    goals: [
      'Recheck every number, unit and date in a draft',
      'Answer the strongest objection to your recommendation fairly',
      'Use a real reader’s trouble to improve the page',
    ],
    steps: [
      {
        say: 'Careful work is checked twice. Today you are your own skeptic, and then you borrow a second pair of eyes.',
        board: {
          title: 'POLS 302 · Lesson 15: Check and improve',
          lines: [
            'Recompute every number',
            'Answer the strongest objection',
            'Let a real reader try the page',
            'Revise and save Draft 2',
          ],
        },
      },
      {
        say: 'Start with numbers, because one wrong figure can sink a whole brief. Copy the checklist and apply it to every number on the page.',
        board: {
          title: 'The number checklist',
          lines: [
            'Recompute each figure from its source',
            'Units and dates match the source',
            'Percent change divides by the old number',
            'Compare rates, not raw counts, between places',
            'Every number has a source and a date',
          ],
        },
      },
      {
        solve: {
          title: 'Catch the slip',
          prompt: 'A draft says, “City spending rose from $2.0 million to $2.3 million, a 30% rise.” What is the correct percent change?',
          answer: 15,
          unit: 'percent',
          hints: [
            'The change is $0.3 million. Divide it by the old figure.',
            '0.3 ÷ 2.0.',
          ],
          solution: 'Change = 2.3 − 2.0 = 0.3 million. Divide by the old 2.0: 0.3 ÷ 2.0 = 0.15, so it rose 15%, not 30%.',
          after: 'Fifteen percent. The draft’s 30 came from turning the 0.3 change into a percent without dividing by the old number, a very common slip.',
        },
      },
      { say: 'Slips like that happen to experts, which is why experts recheck. When you fix a number, fix it everywhere it appears, including the title.' },
      { say: 'Check the words, too. Read each sentence and ask whether the number really says that. “Doubled” and “rose 50%” are not the same claim.' },
      {
        check: {
          ask: 'A draft says, “Complaints doubled, from 20 to 30.” What is the accurate wording?',
          replies: ['Complaints rose 50%', 'Complaints doubled', 'Complaints rose 10%', 'Complaints rose 30%'],
          right: 0,
          why: 'The change is 10, and 10 ÷ 20 is 50%. Doubling would take the count to 40.',
        },
      },
      { say: 'Now the argument. Write the strongest objection a smart person could raise against your recommendation, stated in its best form, not a weak one.' },
      {
        say: 'Copy how to answer an objection. It is the move that makes a brief persuasive, because a reader will think of the objection anyway.',
        board: {
          title: 'Answer the objection',
          lines: [
            'State it fairly, in one sentence',
            'Say what is true in it',
            'Say why you still recommend your option',
            'Or change your recommendation if it wins',
            'Never answer a weaker version',
          ],
        },
      },
      {
        check: {
          ask: 'An objection to your plan is, “Shelters cost too much.” What is the best response?',
          replies: ['Say the objector is wrong', 'Ignore the objection', 'Show the cost per student, compare with doing nothing, and offer a cheaper first phase', 'Say cost does not matter'],
          right: 2,
          why: 'It takes the concern seriously and answers it with numbers. Waving the objection away loses the reader’s trust.',
        },
      },
      { say: 'Next, a real reader. Hand your draft to a friend or relative for three minutes. Do not explain it. Watch where they get confused.' },
      { say: 'Pick someone who does not know the topic. A friend who already agrees will read what you meant, and miss what you wrote.' },
      {
        say: 'Copy the three-minute test. It is cheap, it is fast, and it finds problems you cannot see because you already know what you meant.',
        board: {
          title: 'The three-minute test',
          lines: [
            'Hand over the page and a timer, then stay quiet',
            'Ask: what is the problem?',
            'Ask: what do I recommend?',
            'Ask: what did you not understand?',
            'Fix whatever they could not say back',
          ],
        },
      },
      { say: 'If a reader cannot say your recommendation back in a sentence, the page is the problem, not the reader. Do not argue. Thank them and revise.' },
      { say: 'Save each version: Draft 1, Draft 2. Note what changed. A record of what you fixed is proof that you did the work.' },
      { say: 'Last, check the page cold. Read it aloud the next day. Your ear catches long sentences and missing words that your eye slides past.' },
      {
        code: {
          title: 'Answer an objection',
          kind: 'write',
          prompt: 'For the bus-shelter example (five shelters, about $40,000, 200 students waiting), write three to five sentences that state the objection “too costly” fairly and answer it.',
          starter: 'The strongest objection is',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Admits what is fair in the objection', uses: '\\b(fair|true|valid|reasonable|real)\\b', flags: 'i' },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Answers with a reason', uses: '\\b(but|still|however|because|yet)\\b', flags: 'i' },
            { name: 'Mentions cost', uses: '\\b(cost|costs|\\$|money|budget)\\b', flags: 'i' },
          ],
          hints: [
            'State the objection in its best form, then admit what is fair in it.',
            'Divide $40,000 by 200 students, then add “but” and your answer.',
          ],
          solution: 'The strongest objection is that shelters cost too much when the city’s budget is tight. That concern is fair, since five shelters would cost about $40,000. But that works out to $200 for each of the 200 students who wait at those stops, and waiting in the rain keeps some students from riding. If the city cannot pay for all five at once, it could install two this year and the rest next year.',
          review: 'Look for a fair statement of the objection, an honest admission of what is true in it, a number, and a reasoned answer or a change of plan.',
          after: 'That answer takes the objection seriously and meets it with a number. Readers trust writers who do that.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, why is it better to state the strongest objection to your own recommendation?',
          look: ['objection', 'fair', 'trust', 'reader', 'answer'],
          model: 'A smart reader will think of the objection anyway. If I state it fairly and answer it, the reader trusts me, and I may find my plan has a weak spot to fix before anyone else sees it.',
        },
      },
      {
        check: {
          ask: 'A friend reads your draft for three minutes and cannot say what you recommend. What does that tell you?',
          replies: ['The friend is not smart enough', 'A longer page is needed', 'Nothing useful', 'The recommendation is unclear and the page needs revising'],
          right: 3,
          why: 'If a fresh reader cannot say it back, other readers will struggle too. Move the recommendation up and make it plainer.',
        },
      },
    ],
    recap: [
      'Recompute every number from its source, check units and dates, and fix a changed number everywhere.',
      'State the strongest objection fairly, say what is true in it, and answer it or change your plan.',
      'Give a friend three minutes with the page and say nothing; fix what they cannot say back.',
      'Save each draft and note what changed.',
    ],
    words: [
      { term: 'objection', means: 'a reason someone could give against your recommendation' },
      { term: 'revision', means: 'a changed version of a draft after checking and feedback' },
      { term: 'peer review', means: 'having another person check your work before it is final' },
      { term: 'skeptic', means: 'someone who asks for proof before agreeing' },
    ],
    homework: {
      deed: 'Check your brief and test it on a real reader',
      how: '1. Recompute every number and check units and dates against your sources. 2. Write the strongest objection and your answer in three sentences. 3. Give the draft to one person for three minutes without explaining it. 4. Write down what they could not say back. 5. Revise and save it as “Draft 2.”',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pols302-16',
    title: 'Finish, show and use your brief',
    minutes: 13,
    goals: [
      'Finish a clear one-page brief and share it safely',
      'Describe the project honestly on a résumé',
      'Tell it as a short interview story and name what to learn next',
    ],
    steps: [
      {
        say: 'Finishing is a skill. A brief is done when a stranger could act on it, not when you run out of ideas. Today you finish it and put it to use.',
        board: {
          title: 'POLS 302 · Lesson 16: Finish and show it',
          lines: [
            'The finished page',
            'Sharing it safely',
            'Résumé, portfolio and interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Copy what a finished page holds. Anything not on this list is probably a reason the page is too long.',
        board: {
          title: 'The finished page',
          lines: [
            'A title that states the finding',
            'Problem and evidence in one short block',
            'Two or three options and your scorecard',
            'Recommendation, risk and next step',
            'Sources and dates in small print',
          ],
        },
      },
      { say: 'Keep it to one page, in a plain font of 11 points or more, with white space and at most one chart or table. If it is not needed to decide, cut it.' },
      { say: 'Save a PDF so it looks the same on every screen. Take out personal details, such as your home address, before it goes anywhere.' },
      {
        check: {
          ask: 'Your brief runs two pages. What should you do?',
          replies: ['Shrink the font to 7 points', 'Cut what is not needed to decide', 'Add a third page', 'Leave it as it is'],
          right: 1,
          why: 'Busy decision-makers read one page. Cutting forces you to keep only what the decision needs, and tiny fonts only hide the problem.',
        },
      },
      { say: 'Now use it. You can bring it to a public comment, share it with a teacher or friend, or send it to the official who can act. Speak only for yourself.' },
      { say: 'Writing to a public official is ordinary and welcome. Keep it short, polite and signed with your name. Sending is optional; you may keep it private.' },
      {
        say: 'If you send it, a short cover note does the work. Copy the five parts.',
        board: {
          title: 'A cover note',
          lines: [
            'One sentence: who you are and why you wrote',
            'One sentence: your main finding',
            'Attach the page',
            'Offer to answer questions',
            'Thank them',
          ],
        },
      },
      { say: 'Now your own use of it. A project like this belongs on a résumé, in a portfolio folder and in interview answers. Describe it honestly.' },
      {
        say: 'Résumé bullets follow a pattern: a strong verb, what you did, and a number or scope. Never claim a result you did not get.',
        board: {
          title: 'The résumé bullet pattern',
          lines: [
            'Verb + what you did + number or scope',
            'Wrote a one-page policy brief on 12 bus stops',
            'Compared 3 options on cost and equity',
            'Do not say it “changed policy” unless it did',
            'Keep each bullet to one line',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is honest and specific?',
          replies: ['Changed city transit policy', 'Expert in transportation planning', 'Wrote a one-page brief on 12 bus stops from agency data; scored 3 options on cost, equity', 'Helped many people'],
          right: 2,
          why: 'It says what he did, with numbers, and claims nothing he did not do. The others claim results or expertise nobody can check.',
        },
      },
      { say: 'In an interview, tell it as a short story: the problem, what you did, what you found and what you would do next. About sixty seconds is right.' },
      { say: 'Include what you learned, and a mistake you caught. Interviewers trust people who can say what went wrong and how they fixed it.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Your sixty-second story',
          kind: 'write',
          prompt: 'Write your interview answer in five to seven sentences, in the first person: the problem, what you did, what you found, a mistake you caught, and what you would do next.',
          starter: 'For a project, I looked at',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'Five to seven sentences', sentences: [5, 7] },
            { name: 'States the problem', uses: '\\b(problem|issue|concern)\\b', flags: 'i' },
            { name: 'Says what he did', uses: '\\bI (gathered|counted|compared|wrote|checked|used|asked|collected|drafted|analyzed)\\b', flags: 'i' },
            { name: 'Says what he found', uses: '\\b(found|learned|showed|discovered)\\b', flags: 'i' },
            { name: 'Looks ahead', uses: '\\b(next|would|plan to|if I had)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the problem, then “I gathered…” or “I counted…” for what you did.',
            'Add “I found…”, a mistake you fixed, and end with “Next, I would…”.',
          ],
          solution: 'For a project, I looked at a problem near my school: several bus stops had no shelter, so students waited in the rain. I gathered the transit agency’s stop list and counted waiting students on two mornings. I found that 7 of the 12 stops had no shelter, about 58 percent. I compared three options on cost and fairness, and wrote a one-page brief that recommends a phased plan. I also caught a percent error in my first draft and fixed it before sharing. Next, I would like to ask the agency whether my counts match theirs.',
          review: 'Look for the problem, specific actions in the first person, a finding with a number, an honest mistake caught and a next step, within about a minute of speech.',
          after: 'Problem, what you did, what you found, what you fixed, what is next. That is a story an interviewer remembers.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what makes a finished brief different from a draft?',
          look: ['one page', 'decide', 'sources', 'recommendation', 'checked'],
          model: 'A finished brief fits on one page, gives the recommendation first, has checked numbers with sources and dates, and has an answer to the strongest objection. A stranger could decide from it.',
        },
      },
      { say: 'What next? POLS 303 goes further into evidence. Your city’s budget hearings and agendas are free practice every month, and many councils take interns.' },
    ],
    recap: [
      'A finished brief is one page, leads with the finding, shows options and a recommendation, and lists sources and dates.',
      'Share it safely: save a PDF, remove personal details and speak only for yourself.',
      'Describe it honestly with a verb, what you did and a number; never claim a result you did not get.',
      'Tell it as a sixty-second story: problem, what you did, what you found, a mistake fixed, what next.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of finished work you can show others' },
      { term: 'cover note', means: 'a short message sent with a document to say who you are and why' },
      { term: 'résumé bullet', means: 'a one-line description of work, built on a verb and a number' },
      { term: 'follow-up', means: 'a later check on whether a recommendation was used or worked' },
    ],
    homework: {
      deed: 'Finish your brief and write your résumé bullet',
      how: '1. Cut the brief to one page with a title, sources and dates. 2. Save it as a PDF with no personal details. 3. Write one résumé bullet and a sixty-second spoken answer. 4. Share it with one person, or send it with a short cover note in your own name to the official who can act. 5. Add the PDF to a portfolio folder you keep.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
];

// ─────────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'Which turns a condition into a public problem?',
    replies: ['It has existed a long time', 'Many people see it as wrong and as something government could fix', 'A newspaper mentions it once', 'It costs money'],
    right: 1,
    why: 'A condition becomes a problem when it is seen as wrong and as fixable by public action.',
  },
  {
    ask: 'A city of 20,000 has 10 car thefts. A city of 200,000 has 60. Which has the higher rate per 10,000 residents?',
    replies: ['The larger city, because it has more thefts', 'They are equal', 'Rates cannot be computed', 'The smaller city: 5 per 10,000 against 3'],
    right: 3,
    why: '10 ÷ 2 = 5 per 10,000 in the small city. 60 ÷ 20 = 3 per 10,000 in the large one. The count alone is misleading.',
  },
  {
    ask: 'After a train derailment, a rail safety bill moves quickly because a drafted plan was ready. In Kingdon’s terms, what opened?',
    replies: ['A policy window', 'A shutdown', 'A veto', 'A rule'],
    right: 0,
    why: 'A focusing event raised attention, the solution was ready and officials were receptive. That meeting of streams is a policy window.',
  },
  {
    ask: 'A city wants more people to sign up for a free program, so it enrolls everyone by default and lets them opt out. Which tool is this?',
    replies: ['A tax', 'Direct service', 'A nudge', 'A mandate'],
    right: 2,
    why: 'Changing the default steers choices without forbidding anything. That is a nudge.',
  },
  {
    ask: 'Option A scores 7, 5 and 9 on three criteria weighted 0.5, 0.25 and 0.25. What is its weighted score?',
    replies: ['6.5', '7.0', '7.5', '8.0'],
    right: 1,
    why: '7 × 0.5 = 3.5, 5 × 0.25 = 1.25, 9 × 0.25 = 2.25. The sum is 7.0.',
  },
  {
    ask: 'Congress has not passed funding by October 1, but it passes a bill to keep agencies on last year’s funding for a while. What is that?',
    replies: ['An appropriation', 'A veto', 'A continuing resolution', 'A rule'],
    right: 2,
    why: 'A continuing resolution keeps agencies funded at their previous levels while Congress finishes the budget. Without one, a shutdown follows.',
  },
  {
    ask: 'A town has $250,000,000 of assessed property and sets a rate of 8 mills. How much does the tax raise?',
    replies: ['$20,000,000', '$200,000', '$2,000,000', '$31,250'],
    right: 2,
    why: '250,000,000 ÷ 1,000 = 250,000. Times 8 mills is $2,000,000.',
  },
  {
    ask: 'A law passes, but the program it created is badly delivered because many agencies had to cooperate. What is this called?',
    replies: ['The implementation gap', 'The veil of ignorance', 'A policy window', 'A counterfactual'],
    right: 0,
    why: 'The gap between what a law intended and what happens grows with the number of steps and actors, as Pressman and Wildavsky found.',
  },
  {
    ask: 'A program trained 800 workers. A year later 480 of them held better jobs. A similar group that was not trained saw 360 of 800 do so. What is the estimated effect?',
    replies: ['120 more workers in better jobs', '480 more workers in better jobs', '360 more workers in better jobs', '800 more workers in better jobs'],
    right: 0,
    why: 'Compare against the group that was not trained. 480 − 360 = 120 additional workers, if the groups were otherwise similar.',
  },
  {
    ask: 'A study compares treated and comparison towns before and after a program. The treated town’s rate falls by 5 points and the comparison’s by 3. What does it estimate?',
    replies: ['A 5-point effect', 'A 3-point effect', 'An 8-point effect', 'A 2-point effect'],
    right: 3,
    why: 'Difference-in-differences: −5 minus −3 is −2. Two points is the program’s estimated effect, since three would have happened anyway.',
  },
  {
    ask: 'Wait times at a treated clinic fell from 50 to 35 minutes. At a comparison clinic they fell from 48 to 42. What is the estimated effect of the program?',
    replies: ['15 minutes', '6 minutes', '9 minutes', '2 minutes'],
    right: 2,
    why: 'The treated clinic fell by 15 and the comparison by 6. The program’s estimated extra effect is 15 − 6 = 9 minutes.',
  },
  {
    ask: 'Applications to a city housing program rose from 250 to 300. What is the percent change?',
    replies: ['20%', '16.7%', '50%', '5%'],
    right: 0,
    why: 'The change is 50. Divide by the old number: 50 ÷ 250 = 0.20, or 20%. The 16.7% comes from dividing by the new number.',
  },
  {
    ask: 'Support for a ballot measure rises from 40% to 46%. Which statement is exactly right?',
    replies: ['It rose 46 percentage points', 'It rose 6 percent only', 'It rose 15 percentage points', 'It rose 6 percentage points, a 15 percent increase'],
    right: 3,
    why: 'The plain difference is 6 percentage points. Divided by the old 40, that is 15 percent. Both are true, so say which one you mean.',
  },
  {
    ask: 'Option X costs $60,000 and helps 120 people. Option Y costs $90,000 and helps 150. Which has the lower cost per person?',
    replies: ['Y, at $600 a person', 'X, at $500 a person', 'They are equal', 'Y, because it helps more people'],
    right: 1,
    why: 'X is $60,000 ÷ 120 = $500. Y is $90,000 ÷ 150 = $600. More people helped is not the same as a lower cost per person.',
  },
  {
    ask: 'A town has $80,000,000 of assessed property. About how much does one mill of tax raise?',
    replies: ['$800,000', '$8,000', '$80,000', '$800'],
    right: 2,
    why: 'One mill is $1 per $1,000 of assessed value. $80,000,000 ÷ 1,000 = $80,000.',
  },
  {
    ask: 'A city receives a one-time grant of $300,000. Which use is the soundest?',
    replies: ['Create a permanent new position', 'Make a permanent property tax cut', 'Sign a recurring service contract', 'Replace old equipment once'],
    right: 3,
    why: 'One-time money fits a one-time cost. Positions, tax cuts and ongoing contracts repeat each year, long after the grant is gone.',
  },
  {
    ask: 'A council member asks for a stop sign. Which opening line fits a good staff reply?',
    replies: ['The answer first: a stop sign alone may not fix the speeding; counts and options follow', 'A history of traffic signs, starting with the earliest ones', 'Thanks! Stop signs are coming soon', 'I cannot discuss this request'],
    right: 0,
    why: 'Staff replies lead with the answer, then give the numbers and options. Promising the sign skips the evidence, and refusing to discuss it helps no one.',
  },
  {
    ask: 'Which public comment on a parking proposal is the most useful to staff?',
    replies: ['“I hate this plan.”', '“I own a shop on Main and counted 14 drivers an hour; please keep one space per 1,000 sq ft.”', '“Everyone is against it.”', '“Do the right thing.”'],
    right: 1,
    why: 'It says who is speaking, gives a count and asks for a specific change. Staff can put it in a report. The others only express feeling.',
  },
  {
    ask: 'A bar chart’s axis starts at 80 instead of 0, so a rise from 82 to 84 looks huge. What is wrong with it?',
    replies: ['The bars use too much ink', 'The colors clash', 'It exaggerates a small difference', 'The title is too long'],
    right: 2,
    why: 'Bar length should match the size of the number. Starting above zero makes a small change look large, even if every number is true.',
  },
  {
    ask: 'A friend reads your draft brief for three minutes and cannot say what you recommend. What does that tell you?',
    replies: ['The friend is not clever enough', 'The page needs revising so the recommendation is clear', 'A longer page is needed', 'Nothing useful'],
    right: 1,
    why: 'If a fresh reader cannot say it back, other readers will struggle too. Move the recommendation up and say it plainly, then test it again.',
  },
];
