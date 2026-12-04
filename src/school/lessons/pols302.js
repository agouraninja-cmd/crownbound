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
];
