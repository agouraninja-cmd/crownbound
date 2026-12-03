// SOC 201 — Social Problems. Professor Luz Echeverri, the Community Room in the
// Agora (stations: the demonstration table, the survey wall; Priyanka the
// graduate assistant). How a condition becomes a social problem (objective
// condition, subjective concern, claims-making, Blumer’s stages); poverty, work
// and housing; health, education and the family; and solutions: what works and
// what does not, with evidence, cost, and arguing fairly. The U.S. as it is
// today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'soc201-1',
    title: 'How a condition becomes a social problem',
    minutes: 12,
    goals: [
      'Say what makes a condition a social problem, not just a bad thing',
      'Tell a personal trouble from a public issue',
      'Place a case in one of the five stages a problem moves through',
    ],
    steps: [
      {
        say: 'Welcome to the Community Room and SOC 201. I’m Professor Echeverri. Today’s question: why do we worry about some conditions and shrug at others?',
        board: {
          title: 'SOC 201 · Lesson 1: Social Problems',
          lines: [
            'What makes something a social problem',
            'Personal troubles and public issues',
            'Claims-makers, and five stages',
          ],
        },
      },
      { say: 'Cigarettes harmed people for decades before smoking was called a social problem. The harm was there all along. What changed was attention.' },
      { say: 'In 1964 the U.S. Surgeon General reported that smoking causes lung cancer and other diseases. Warnings, ad limits and smoke-free laws followed.' },
      {
        say: 'Sociologists say a social problem has two parts, and it needs both.',
        board: {
          title: 'What is a social problem?',
          lines: [
            'An objective condition: something real and measurable',
            'A subjective concern: enough people see it as harmful',
            'And a belief that society can and should act',
            'A real condition no one has noticed is not yet a problem',
          ],
        },
      },
      { say: 'Some conditions are real but unnoticed. Some worries are loud but rest on little evidence. The social problem lives where condition and concern meet.' },
      {
        say: 'C. Wright Mills drew a line. One person losing a job is a personal trouble. When millions lose jobs, the cause is the economy: a public issue.',
        board: {
          title: 'Mills: trouble or issue?',
          lines: [
            'Personal trouble: one life, one set of choices',
            'Public issue: many people, a cause in social structure',
            'Test: would one person choosing differently end it?',
          ],
        },
      },
      {
        check: {
          ask: 'One worker in a town of 50,000 is laid off. Then a factory closes and 8,000 lose jobs. Which is best called a public issue?',
          replies: [
            'The one layoff, because it is more personal',
            'Both are only personal troubles',
            'Neither, since losing a job is normal',
            'The closing, because its cause and its scale are in the town’s economy',
          ],
          right: 3,
          why: 'Mills’s test: when many people share a trouble, its roots lie in social structure, not in each person’s choices. One layoff may be personal. Eight thousand is an issue.',
        },
      },
      {
        say: 'Problems do not announce themselves. Claims-makers do: activists, scientists, journalists, officials. They name it, give examples, assign blame.',
        board: {
          title: 'What claims-makers do',
          lines: [
            'Name the condition',
            'Give vivid examples and numbers',
            'Say who or what is to blame',
            'Say what should be done',
          ],
        },
      },
      {
        say: 'Herbert Blumer described five stages a problem moves through.',
        board: {
          title: 'Five stages (Herbert Blumer)',
          lines: [
            'Emergence: a condition is noticed and named',
            'Legitimation: officials, media and experts take it seriously',
            'Mobilization: groups push for action',
            'Official plan: laws and programs are drafted',
            'Implementation: the plan is carried out, and revised',
          ],
        },
      },
      { say: 'Take drunk driving. In 1980 Candace Lightner, whose daughter was killed by a drunk driver, founded Mothers Against Drunk Driving (MADD).' },
      { say: 'Over the next decades, states raised the legal drinking age to 21 and set a .08 blood alcohol limit. That is a plan, and then implementation.' },
      {
        lab: {
          title: 'The headline cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has four headline cards. Decide what each one shows about how a problem forms.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Study finds thousands of tenants evicted each year, but no group has raised the issue.” Which part of a social problem is missing?',
              replies: [
                'The objective condition: the evictions are real and counted',
                'Proof that any tenant was harmed',
                'The subjective concern: no one has yet noticed and named it',
              ],
              right: 2,
              why: 'The condition is real and measured. Without anyone calling attention to it, it has not become a social problem yet. Claims-makers are the missing piece.',
            },
            {
              do: 'Read card two',
              ask: '“Parents fill the school board hall over a new app. No student has been hurt, and no data exist yet.” What does this show?',
              replies: [
                'Concern that has run ahead of the evidence, so far',
                'A solved problem',
                'A law at the implementation stage',
              ],
              right: 0,
              why: 'A worry can be loud before anyone has measured the harm. The worry may prove right or wrong. Sociologists ask for both parts, the concern and the evidence.',
            },
            {
              do: 'Read card three',
              ask: '“The council passes a bill describing a new program and its budget.” Which of Blumer’s stages?',
              replies: ['Emergence', 'Formation of an official plan', 'Mobilization'],
              right: 1,
              why: 'Writing the program and budget into law is forming the official plan. Implementation comes when the program actually starts working in the community.',
            },
            {
              do: 'Read card four',
              ask: '“Reporters, doctors and the mayor all call it a crisis.” Which stage?',
              replies: ['Emergence', 'Implementation', 'Legitimation'],
              right: 2,
              why: 'When officials, media and experts take a problem seriously, it gains legitimacy. That opens the door to groups organizing and, later, to laws.',
            },
          ],
          record: 'In your own words: why does a real condition need claims-makers before it becomes a social problem?',
          after: 'Stages overlap in real life, but the sequence helps you see where a problem is stuck.',
        },
      },
      { say: '“Constructed” does not mean fake. A condition can be real and still need claims-makers before society acts.' },
      { say: 'Who gets heard matters. Powerful groups often find it easier to put their worries on the agenda.' },
      {
        check: {
          ask: 'Which statement best fits the idea that social problems are “socially constructed”?',
          replies: [
            'Social problems are imaginary',
            'Real conditions become problems when people define them as harmful and demand action',
            'Only governments decide what counts as a problem',
            'Media create problems out of nothing',
          ],
          right: 1,
          why: 'The condition is real, and its harm can be measured. “Constructed” says that attention, naming and organizing are what turn it into a public problem.',
        },
      },
      { say: 'Intro gave you three lenses. Functionalists ask what keeps the system running, conflict theorists who gains, interactionists who gets labeled.' },
      { note: { prompt: 'Name a problem that is being talked about now. Which of Blumer’s stages is it in, and who are its claims-makers?', example: 'Teen sleep: legitimation. Doctors and some schools are the claims-makers.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'How drunk driving became a problem',
          kind: 'write',
          prompt: 'In 3 to 7 sentences, explain how drunk driving moved from a condition to a social problem. Name the claims-maker and at least one of Blumer’s stages.',
          starter: 'Drunk driving is bad.',
          tests: [
            { name: 'Names the claims-maker (MADD or Candace Lightner)', uses: 'MADD|Mothers Against|Lightner', flags: 'i' },
            { name: 'Names the harm (crashes or deaths)', uses: 'crash|death|killed|died|harm', flags: 'i' },
            { name: 'Names a stage of the process', uses: 'emerg|legitim|mobiliz|official plan|implement|plan', flags: 'i' },
            { name: 'Names an action taken (laws, age 21 or .08)', uses: 'law|drinking age|21|\\.08|limit', flags: 'i' },
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: '35 to 140 words', words: [35, 140] },
          ],
          hints: [
            'Begin with the condition: drunk driving caused deadly crashes long before it was seen as a social problem.',
            'Then the claims-maker (Candace Lightner and MADD, 1980), a stage such as mobilization, and the result: the drinking age of 21 and the .08 limit.',
          ],
          solution: 'Drunk driving caused deadly crashes for decades, but it was often treated as an accident or a private matter. Media attention and experts made it a legitimate concern. In 1980 Candace Lightner founded Mothers Against Drunk Driving after her daughter was killed, which moved the issue into mobilization. Then states acted: they raised the drinking age to 21 and set a .08 limit. Those laws are the official plan and its implementation.',
          review: 'A good answer shows both parts of a social problem, the real harm and the growing concern, names a claims-maker, uses a stage correctly, and ends with the policy response.',
          after: 'That is the whole arc in a paragraph: a condition, a claims-maker, a movement, a law.',
        },
      },
      { say: 'Next time we take this lens to poverty, work and housing, and put numbers to them.' },
    ],
    recap: [
      'A social problem needs an objective condition and a subjective concern, plus a belief that society can act.',
      'Mills: a trouble many share, with roots in social structure, is a public issue, not only a personal trouble.',
      'Claims-makers drive five stages: emergence, legitimation, mobilization, an official plan and implementation.',
    ],
    words: [
      { term: 'social problem', means: 'a condition many see as harmful and think society can and should address' },
      { term: 'objective condition', means: 'the real, measurable side of a problem, such as numbers harmed' },
      { term: 'subjective concern', means: 'the public worry that something is harmful and ought to change' },
      { term: 'claims-maker', means: 'a person or group who names a problem and urges action on it' },
      { term: 'personal trouble', means: 'a difficulty that belongs to one person’s life and choices' },
      { term: 'public issue', means: 'a trouble shared by many, with roots in the social structure' },
    ],
    homework: {
      deed: 'Trace one current social problem through Blumer’s stages',
      how: 'Pick a problem in the news. Find one number that measures it from a trustworthy source, name two claims-makers, and say which of the five stages it is in and why. Half a page, in your own words.',
      link: 'https://ourworldindata.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'soc201-2',
    title: 'Poverty, work and housing',
    minutes: 13,
    goals: [
      'Explain how poverty is measured and why measures differ',
      'Describe individual and structural explanations of poverty',
      'Compute a housing cost burden and a minimum-wage year',
    ],
    steps: [
      {
        say: 'Today we put numbers to the first of the big problems. Keep a pencil handy.',
        board: {
          title: 'Lesson 2: Poverty, Work and Housing',
          lines: [
            'How poverty is measured',
            'Why people are poor: two kinds of explanation',
            'Housing costs and “cost burden”',
          ],
        },
      },
      { say: 'Start with a number. The federal minimum wage is $7.25 an hour, unchanged since 2009 (check the current rate). Many states and cities set higher ones.' },
      {
        say: 'What does it add up to? Work it out with me.',
        board: {
          title: 'A year at the federal minimum',
          lines: [
            '$7.25 × 40 hours = $290 a week',
            '$290 × 52 weeks = $15,080 a year, before taxes',
            'Rent, food, transport and care all come out of that',
          ],
        },
      },
      { say: 'The official U.S. poverty line dates to the 1960s. Economist Mollie Orshansky priced a basic food plan and multiplied it by three.' },
      { say: 'Families then spent about a third of income on food. The line is adjusted for family size and prices each year.' },
      {
        say: 'No one number fits everyone, so there are several measures.',
        board: {
          title: 'Measuring poverty',
          lines: [
            'Official measure: cash income vs. a threshold by family size',
            'It leaves out food stamps and most tax credits',
            'Supplemental measure: adds benefits, taxes and local costs',
            'Different measures give different poverty rates',
            'Always ask: which measure is this?',
          ],
        },
      },
      { say: 'Why are people poor? Individual explanations point to skills, health and choices.' },
      { say: 'Structural ones point to jobs, wages, schools, discrimination and prices. Evidence supports parts of both.' },
      {
        say: 'Here are the causes in layers.',
        board: {
          title: 'Causes, in layers',
          lines: [
            'Individual: skills, health, decisions, luck',
            'Structural: few good jobs, low wages, discrimination',
            'Life events: job loss, illness, disability, divorce',
            'Many adults in poverty work, but pay or hours are low',
          ],
        },
      },
      { say: 'Children, older adults, people with disabilities and working adults are all among the poor. Many spells of poverty end within a year or two.' },
      { say: 'Housing is the biggest bill for most households. HUD’s yardstick: no more than 30% of income. Over that is cost-burdened; over 50%, severely.' },
      {
        say: 'The calculation is simple. Practice it on the board.',
        board: {
          title: 'Housing cost burden',
          lines: [
            'Share = housing cost ÷ income, in the same period',
            'Up to 30%: affordable by HUD’s yardstick',
            'Over 30%: cost-burdened. Over 50%: severely burdened.',
            'Example: $900 rent on $2,400 a month = 37.5%',
          ],
        },
      },
      {
        lab: {
          title: 'Denise’s budget',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has a budget card for a woman named Denise. Work through it.',
          steps: [
            {
              do: 'Read the card',
              see: 'Denise works full time. Her pay is $2,400 a month before taxes. Her rent is $1,080 a month.',
            },
            {
              do: 'Compute her rent share',
              ask: 'What share of her income goes to rent?',
              replies: ['30%', '45%', '55%'],
              right: 1,
              why: '$1,080 ÷ $2,400 = 0.45, or 45%. Her rent alone is almost half of her pay before taxes.',
            },
            {
              do: 'Apply HUD’s yardstick',
              ask: 'By HUD’s yardstick, Denise is…',
              replies: ['cost-burdened, but not severely', 'severely cost-burdened', 'within the affordable range'],
              right: 0,
              why: '45% is over 30% but under 50%. She is cost-burdened. Many renters in the U.S. are in the same position.',
            },
            {
              do: 'Add a shock',
              see: 'Her car breaks down. Without it she can’t reach her job. The $400 repair comes out of food money or next month’s rent. A budget this tight has no cushion, which is why one shock can start a spiral.',
            },
            {
              do: 'Think structurally',
              ask: 'Which is a structural response, not an individual one?',
              replies: [
                'Zoning that allows more homes to be built',
                'A budgeting class for Denise',
                'Denise taking on a second job',
              ],
              right: 0,
              why: 'Structural responses change the conditions many people face, like housing supply. The others ask Denise to adapt alone to a problem many share.',
            },
          ],
          record: 'In your own words: why can a single unexpected bill push a cost-burdened household into crisis?',
          after: 'Notice that Denise did nothing wrong. Her numbers show a squeeze many share.',
        },
      },
      { say: 'Housing trouble runs from cost burden to crowding, eviction and homelessness.' },
      { say: 'HUD counts people sleeping outside or in shelters on one night each January. It misses people staying with friends.' },
      { say: 'Rents rise when homes are scarce. Zoning limits building in many places. People argue over fixes: build more, subsidize rent, protect tenants.' },
      {
        solve: {
          title: 'A full-time minimum-wage year',
          prompt: 'A worker earns the federal minimum wage, $7.25 an hour, and works 40 hours a week for 52 weeks. What is her pay for the year, before taxes?',
          answer: 15080,
          unit: 'dollars',
          accept: ['$15,080', '15,080'],
          hints: [
            'First find one week’s pay: 7.25 × 40.',
            'One week is $290. Multiply by 52 weeks.',
          ],
          solution: '$7.25 × 40 hours = $290 a week. $290 × 52 weeks = $15,080 a year, before taxes. That is the number to compare with rent and the poverty line.',
          after: 'About $15,000 a year. Holding that next to the rent in your city makes the problem concrete.',
        },
      },
      {
        check: {
          ask: 'A household earns $4,000 a month and pays $1,500 in rent. By HUD’s yardstick, it is…',
          replies: [
            'comfortably within the affordable range (under 30%)',
            'cost-burdened: 37.5%, over 30% but under 50%',
            'severely cost-burdened (over 50%)',
            'impossible to tell without its savings',
          ],
          right: 1,
          why: '$1,500 ÷ $4,000 = 0.375, or 37.5%. That is over the 30% line but below 50%. Savings matter for resilience, but the yardstick is just rent over income.',
        },
      },
      {
        check: {
          ask: 'Why can the official and supplemental poverty measures give different rates?',
          replies: [
            'Because one of them is wrong',
            'Because they count different resources and costs, such as benefits, taxes and local prices',
            'Because they survey different countries',
            'Because only one counts working people',
          ],
          right: 1,
          why: 'Each measure makes a different choice about what to count as income and what a basic budget costs. The honest question is always which measure and what it counts.',
        },
      },
      {
        explain: {
          ask: 'Give one individual and one structural explanation for why a full-time worker could still be poor.',
          look: ['wages', 'hours', 'housing', 'illness', 'structural'],
          model: 'Individual: a health problem or lack of a needed skill. Structural: wages that are too low for local rents, or too few hours offered. Both can matter at once, and low pay is a feature of the labor market, not just a choice.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The official line compares cash income with a threshold by family size; the supplemental measure adds benefits, taxes and local costs.',
      'Poverty has individual and structural causes. Many poor adults work, and one shock, such as illness or a car repair, can tip a thin budget.',
      'Cost burden = housing cost ÷ income. Over 30% is cost-burdened, over 50% severely so. Full-time at $7.25 is $15,080 a year before taxes.',
    ],
    words: [
      { term: 'poverty line', means: 'the income threshold, by family size, below which a family is officially poor' },
      { term: 'working poor', means: 'people who work or look for work but still have incomes below the poverty line' },
      { term: 'structural explanation', means: 'an explanation that points to conditions like wages, schools and prices, not just personal choices' },
      { term: 'cost-burdened', means: 'paying more than 30% of income for housing' },
      { term: 'eviction', means: 'a landlord’s legal removal of a tenant from a home' },
      { term: 'zoning', means: 'local rules about what may be built where' },
    ],
    homework: {
      deed: 'Compare one local rent with a local wage',
      how: 'Look up the typical rent for a one-bedroom in your town (HUD’s Fair Market Rent is one source). Divide it by 0.30 to get the monthly income that would keep it affordable, then divide by about 173 hours a month for the hourly wage. Compare it with a local entry-level job’s pay.',
      link: 'https://www.huduser.gov/portal/datasets/fmr.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'soc201-3',
    title: 'Health, education and the family',
    minutes: 13,
    goals: [
      'Explain how income and place shape health and schooling',
      'Describe how work and family policy affect households',
      'Read a poll and a causal claim critically',
    ],
    steps: [
      {
        say: 'Money, work and housing do not stay in their lanes. They shape health, schooling and family life. Today we follow those links.',
        board: {
          title: 'Lesson 3: Health, Education, Family',
          lines: [
            'Health and its social causes',
            'Schools and inequality',
            'Families, work and policy',
            'Reading the numbers: polls and causes',
          ],
        },
      },
      { say: 'Sociologists find that health follows social position. People with lower incomes tend to die younger and have more chronic illness.' },
      { say: 'The gap runs all the way up the income ladder, not just at the bottom.' },
      {
        say: 'Why? Doctors matter, but they are only part of the answer.',
        board: {
          title: 'Social determinants of health',
          lines: [
            'Where people are born, live, learn, work and age',
            'Income and wealth · education · conditions at work',
            'Housing · neighborhood · clean air and water',
            'Access to care: insurance, clinics, transportation',
            'Medical care explains only part of the gap',
          ],
        },
      },
      { say: 'The U.S. has no single health plan for everyone. Most people under 65 get insurance through a job.' },
      { say: 'Medicare covers most people 65 and over, and Medicaid covers many low-income people. Some have no coverage at all.' },
      { say: 'The arrows run both ways. Poverty harms health, and illness can drain savings and cost a job. That loop is called cumulative disadvantage.' },
      { say: 'Schools are meant to open doors. Funding comes from local property taxes plus state money, so richer districts can often spend more.' },
      { say: 'The 1966 Coleman Report, a huge government study, found that family background predicted achievement more than school spending did.' },
      { say: 'It was debated, but it widened the lens beyond schools.' },
      {
        say: 'Education and inequality tie together in several ways.',
        board: {
          title: 'Education and inequality',
          lines: [
            'Funding: local property taxes mean big district gaps',
            'Family: books, time, stability, money for activities',
            'Neighborhood: safety, peers, school quality',
            'More education pays off, on average, in higher income',
            'But the payoff is not the same for everyone',
          ],
        },
      },
      { say: 'Families have changed. People marry later, more children live with one parent, and most mothers work.' },
      { say: 'Care for children and older relatives still falls mostly on families, often on women.' },
      { say: 'The U.S. has no national paid family leave. The Family and Medical Leave Act of 1993 gives eligible workers up to 12 weeks off, job protected.' },
      {
        check: {
          ask: 'A low-income neighborhood has no grocery store, few clinics and a bus that runs twice a day. Which idea best describes this?',
          replies: [
            'Individual choices only',
            'Genetics',
            'Insurance coverage alone',
            'Social determinants of health: conditions of place that shape health',
          ],
          right: 3,
          why: 'Where people live affects what they can buy, how they get to care and how stressful life is. Individual choices operate inside those conditions.',
        },
      },
      {
        say: 'Policy fights run on numbers, so you have to read them. A poll with a margin of error of three points is a range, not a single number.',
        board: {
          title: 'Reading a poll',
          lines: [
            'Random sample of ~1,000 adults: margin about ±3 points',
            '52% “good” means about 49% to 55%',
            'Random selection matters more than a huge sample',
            'Correlation is not causation: look for other causes',
          ],
        },
      },
      {
        lab: {
          title: 'Poll cards at the survey wall',
          at: 1,
          intro: 'Come to the survey wall. Three cards are pinned up. Priyanka wants to know which ones you would trust.',
          steps: [
            {
              do: 'Read the first card',
              see: 'Poll of 1,000 adults chosen at random: 52% say their local schools are good. Margin of error ±3 points.',
            },
            {
              do: 'Interpret it',
              ask: 'Can you say a majority of adults think the schools are good?',
              replies: [
                'Not safely: the true figure could be anywhere from about 49% to 55%',
                'Yes: 52 is more than 50',
                'No: 1,000 people is too few to say anything',
              ],
              right: 0,
              why: 'With a margin of ±3, 52% could be 49% (under half) or 55%. The poll is useful, but it cannot settle a close call.',
            },
            {
              do: 'Read the second card',
              see: 'Online poll, 40,000 clicks: 81% say schools are failing. Priyanka frowns. Nobody chose these people, and those who care most are likeliest to click.',
            },
            {
              do: 'Compare the two',
              ask: 'Why trust the 1,000 over the 40,000?',
              replies: [
                'More people always means more accuracy',
                'Online polls are always wrong',
                'Random selection lets the small sample represent everyone; the clicks are self-selected',
              ],
              right: 2,
              why: 'Who is in the sample matters more than how many. A random sample mirrors the population, while a click-in poll shows only people who chose to answer.',
            },
            {
              do: 'Read the third card',
              ask: '“Richer districts score higher, so money causes better scores.” What is missing?',
              replies: [
                'Nothing: the case is closed',
                'Other differences, like family income and parents’ education, that could explain both',
                'More schools in the sample',
              ],
              right: 1,
              why: 'Rich districts differ in many ways at once. Money may help, but a link alone does not show cause. You need to rule out the other differences.',
            },
          ],
          record: 'In your own words: what two questions should you ask of any statistic in a policy debate?',
          after: 'Who was asked, and what else could explain it? Those two questions catch most bad claims.',
        },
      },
      {
        check: {
          ask: 'Which statement about U.S. family leave is accurate?',
          replies: [
            'The FMLA gives every worker 12 weeks of paid leave',
            'The FMLA gives eligible workers up to 12 weeks of unpaid, job-protected leave',
            'No federal law covers family leave at all',
            'Employers must pay half salary during any leave',
          ],
          right: 1,
          why: 'The 1993 Family and Medical Leave Act protects an eligible worker’s job for up to 12 weeks, unpaid. Paid leave comes from some states and some employers.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how income can shape health, schooling and family life together.',
          look: ['income', 'neighborhood', 'stress', 'resources', 'cumulative'],
          model: 'Lower income often means a stressful neighborhood, less access to care, schools with fewer resources and less time for family. Each disadvantage makes the others worse, which is why sociologists speak of cumulative disadvantage.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Correlation and cause',
          kind: 'write',
          prompt: 'A story says: “Children whose parents read to them do better in school, so reading aloud causes success.” In 3 to 6 sentences, say what the data show and name another factor that could explain both.',
          starter: 'Reading causes success.',
          tests: [
            { name: 'Says the data show a link (correlation or association)', uses: 'correlat|associat|linked|related|connection', flags: 'i' },
            { name: 'Is careful about cause', uses: 'caus', flags: 'i' },
            { name: 'Names another factor (income, education, time, resources)', uses: 'income|wealth|education|free time|resources|stable|other factor|third', flags: 'i' },
            { name: 'Says how you would find out', uses: 'study|experiment|researchers|assign|compare|control', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 140 words', words: [35, 140] },
          ],
          hints: [
            'Begin with what the data show: a link between being read to and school success. Is that proof of cause?',
            'Parents who read often may also have more income, education or free time. Say how a study could test cause, such as assigning reading by chance.',
          ],
          solution: 'The data show a link: children who are read to tend to do better in school. That is a correlation, and by itself it does not show that reading aloud causes the better results. Parents who read often may also have more income, more education or more free time, and those things help children in other ways. A fair claim is that reading aloud is associated with success and may help. To learn whether it causes success, researchers would need a study that assigns it by chance.',
          review: 'A good answer states the link accurately, refuses to jump to cause, names a plausible third factor (income, education, time) and says how a better study could test it.',
          after: 'That is the habit that separates sociology from slogans: ask what else could explain it.',
        },
      },
    ],
    recap: [
      'Health follows income and place: the social determinants of health, from housing and neighborhood to insurance. Poverty and illness feed each other.',
      'U.S. schools are funded partly by local property taxes, and family background matters a great deal. FMLA gives eligible workers 12 weeks unpaid.',
      'Read polls by margin of error and random selection. A link between two things is not proof that one causes the other.',
    ],
    words: [
      { term: 'social determinants of health', means: 'the conditions where people are born, live, learn and work that shape their health' },
      { term: 'cumulative disadvantage', means: 'how disadvantages in income, health and schooling pile up and feed one another' },
      { term: 'Medicaid', means: 'the joint federal-state health insurance program for many low-income people' },
      { term: 'margin of error', means: 'the range around a poll result within which the true figure likely lies' },
      { term: 'correlation', means: 'a link between two things that does not by itself show one causes the other' },
      { term: 'FMLA', means: 'the Family and Medical Leave Act of 1993: up to 12 weeks of unpaid, job-protected leave for eligible workers' },
    ],
    homework: {
      deed: 'Map the health-shaping places within a mile of home',
      how: 'On paper or a map app, mark what is within a mile of where you live: grocery store, clinic, park, bus stop, library, school. Note what is missing. Write three sentences on how that mix could shape someone’s health. Then look up your county’s page on County Health Rankings.',
      link: 'https://www.countyhealthrankings.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'soc201-4',
    title: 'Solutions: what works and what does not',
    minutes: 14,
    goals: [
      'Judge a program’s evidence by comparison group, outcomes and cost',
      'Name programs that worked, failed or gave a mixed picture',
      'Argue about a social problem fairly, separating facts from values',
    ],
    steps: [
      {
        say: 'Every policy starts as a hope. Sociologists ask what slogans skip: compared with what? Did it change things, or would they have changed anyway?',
        board: {
          title: 'Lesson 4: What Works and What Does Not',
          lines: [
            'Evaluating a program',
            'Examples that worked and ones that did not',
            'Cost per result',
            'Arguing fairly about a hard issue',
          ],
        },
      },
      {
        say: 'Here are the questions to put to any program.',
        board: {
          title: 'Evaluating a program',
          lines: [
            'Compared with what? Look for a comparison group',
            'Random assignment is strongest; careful matching is next',
            'Look at outcomes, not only people served',
            'Count the cost: dollars per result',
            'Ask who might be harmed or left out',
          ],
        },
      },
      { say: 'A program can look good because its joiners were the motivated ones. That is selection. Random assignment, a lottery, removes it.' },
      { say: 'Some well-meant programs hurt. Scared Straight took at-risk teens into prisons to frighten them.' },
      { say: 'Randomized trials, pooled in a review, found it made later offending more likely.' },
      { say: 'D.A.R.E., a school anti-drug program, was popular for years. Evaluations found it had little effect on drug use. Popularity is not evidence.' },
      { say: 'Other programs have good evidence. The Earned Income Tax Credit, a tax benefit for low-wage workers, increases work and cuts poverty.' },
      { say: 'Housing First gives homeless people, even those with serious needs, a home first and services after. Studies find most participants stay housed.' },
      {
        say: 'Often the picture is mixed. Judge each program on its own evidence.',
        board: {
          title: 'A mixed picture',
          lines: [
            'Worked: EITC (more work, less poverty); Housing First',
            'Did not: Scared Straight (made things worse); D.A.R.E.',
            'Mixed: Head Start (test gains fade; later benefits debated)',
            'Expanded child credit (2021): child poverty fell, then rose',
          ],
        },
      },
      {
        lab: {
          title: 'Three program cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three program cards. Which gives the strongest evidence?',
          steps: [
            {
              do: 'Read the cards',
              see: 'A: a mentoring program says 90% of its graduates found jobs. B: a lottery picked 500 applicants for training and compared them with 500 who lost it. C: a city says unemployment fell the year after it opened a center.',
            },
            {
              do: 'Choose the strongest',
              ask: 'Which card gives the strongest evidence that a program works?',
              replies: ['A: 90% is impressive', 'B: the lottery makes the groups comparable', 'C: unemployment fell'],
              right: 1,
              why: 'A lottery makes the two groups alike on average, so a difference can be credited to the program. A has no comparison, and C ignores everything else that changed.',
            },
            {
              do: 'Test card A',
              ask: 'What is wrong with card A taken alone?',
              replies: [
                'Nothing is wrong with it',
                'Graduates are a selected group, and there is no comparison',
                '90% is too high to be true',
              ],
              right: 1,
              why: 'Only people who finished are counted, and they may have been the most motivated. Without a comparison, we do not know what would have happened anyway.',
            },
            {
              do: 'Test card C',
              ask: 'What would card C need to be convincing?',
              replies: [
                'A comparison with similar cities that had no center',
                'A bigger building',
                'More news coverage',
              ],
              right: 0,
              why: 'Unemployment may have fallen everywhere that year. A comparison with similar places shows whether the center made a difference.',
            },
            {
              do: 'Read B’s results',
              see: 'B: 62 of 100 trainees had jobs a year later, compared with 50 of 100 lottery losers. A real, modest gain: 12 extra jobs for every 100 trained.',
            },
          ],
          record: 'In your own words: why is a comparison group the key to judging a program?',
          after: 'A modest, honest gain from a good design beats a dramatic number from a weak one.',
        },
      },
      { say: 'Cost per result is how fair comparisons are made. A cheap program with a small effect and a costly one with a large effect can be equally good buys.' },
      {
        solve: {
          title: 'Cost per extra job',
          prompt: 'A job program costs $500,000 and trains 250 people. 70% of them have jobs a year later, compared with 60% of a similar comparison group. What is the cost per extra job created?',
          answer: 20000,
          unit: 'dollars',
          accept: ['$20,000', '20,000'],
          hints: [
            'Extra jobs = people trained × the difference in job rates: 250 × (0.70 − 0.60).',
            'That is 25 extra jobs. Divide the cost, $500,000, by 25.',
          ],
          solution: 'Extra jobs = 250 × (0.70 − 0.60) = 250 × 0.10 = 25. Cost per extra job = $500,000 ÷ 25 = $20,000.',
          after: '$20,000 per extra job. Now you can compare it to other programs fairly, and ask whether it is worth it.',
        },
      },
      {
        check: {
          ask: 'A tutoring program says, “Students who attended all year improved by two grade levels.” What is the main weakness?',
          replies: [
            'Two grade levels is too large to believe',
            'Those who stayed may differ from those who left, and there is no comparison group',
            'Tutoring never works',
            'Grades cannot be measured',
          ],
          right: 1,
          why: 'Those who stay all year are often the most committed, and we do not know how similar students would have done without tutoring. A comparison group fixes both.',
        },
      },
      { say: 'On a hot issue like the minimum wage, there are facts and there are values. You can check the facts.' },
      { say: 'Values, like how to weigh jobs against pay, you can only discuss honestly.' },
      {
        say: 'Here is how to argue about a social problem fairly.',
        board: {
          title: 'Arguing fairly',
          lines: [
            'State the other side so its holders would agree',
            'Separate facts (check them) from values (discuss them)',
            'Name the tradeoffs: every policy costs something',
            'Cite evidence and say how strong it is',
            'Admit what you do not know',
          ],
        },
      },
      { say: 'Some questions are truly contested. Does raising the minimum wage cost jobs? Many studies of modest raises find small effects.' },
      { say: 'Economists still debate large raises, and how effects differ from one local market to another.' },
      {
        check: {
          ask: 'Which of these is a statement of value, not a fact?',
          replies: [
            'The program cost $500,000',
            'Society should spend more on housing than on prisons',
            'Unemployment fell by a point last year',
            '70% of participants had jobs a year later',
          ],
          right: 1,
          why: '“Should” signals a value judgment. The other three can be checked against records. Values call for honest argument, while facts call for evidence.',
        },
      },
      { note: { prompt: 'Name a social problem you care about. What one piece of evidence would change your mind about a favored solution?', example: 'Housing: a study showing rent subsidies raised rents would change my mind.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Argue it fairly',
          kind: 'write',
          prompt: 'Should a city raise its minimum wage? In 4 to 7 sentences, give the case for and the case against fairly, and say what evidence would help settle it.',
          starter: 'Obviously raising it is good.',
          tests: [
            { name: 'States the case for (supporters, proponents)', uses: 'supporters|proponents|advocates|in favor|those who favor', flags: 'i' },
            { name: 'States the case against (critics, opponents)', uses: 'critics|opponents|those who oppose|worry|worried|against', flags: 'i' },
            { name: 'Mentions evidence', uses: 'evidence|studies|data|research', flags: 'i' },
            { name: 'Shows a tradeoff (but, however, while, although)', uses: '\\bbut\\b|however|while|although|on the other hand', flags: 'i' },
            { name: 'No loaded words', lacks: 'obviously|stupid|idiot|everyone knows|clearly wrong', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '50 to 160 words', words: [50, 160] },
          ],
          hints: [
            'Write one sentence for what supporters say, one for what critics worry about, in words each side would accept.',
            'Then say what evidence would settle it: comparing similar places that did and did not raise the wage, over several years.',
          ],
          solution: 'Supporters argue that a higher minimum wage raises pay for low-income workers and may reduce poverty. Critics worry that higher labor costs could lead some employers to cut hours or jobs, or to raise prices. Many studies of modest increases find small effects on jobs, but economists still debate large increases, especially in places with low wages. The strongest evidence would come from comparing similar cities that did and did not raise the wage, and tracking pay, jobs and hours over several years. Reasonable people can weigh the tradeoff differently.',
          review: 'A good answer states each side in terms its holders would accept, separates what the evidence shows from what remains uncertain, names a tradeoff, and avoids loaded words.',
          after: 'That paragraph is the model of a fair argument: both sides, the evidence, and honest limits.',
        },
      },
    ],
    recap: [
      'Judge a program by its comparison group, its outcomes and its cost. Random assignment is the strongest design, and selection can fake success.',
      'Scared Straight and D.A.R.E. failed, EITC and Housing First have good evidence, and Head Start gives a mixed picture. Popularity is not proof.',
      'Argue fairly: state the other side well, separate facts from values, name tradeoffs, cite evidence and admit what you do not know.',
    ],
    words: [
      { term: 'comparison group', means: 'a similar group that does not get the program, used to see what would have happened anyway' },
      { term: 'selection', means: 'when people who join a program differ from those who do not, which can fake a success' },
      { term: 'random assignment', means: 'using a lottery to decide who gets a program, so the groups are alike on average' },
      { term: 'Earned Income Tax Credit', means: 'a tax benefit for low-wage workers that raises incomes and encourages work' },
      { term: 'Housing First', means: 'giving homeless people a home first, with services after' },
      { term: 'tradeoff', means: 'a gain in one thing that comes at a cost in another' },
    ],
    homework: {
      deed: 'Check the evidence behind one program',
      how: 'Pick a program you have heard of, such as Housing First, summer jobs for teens or SNAP. Find a summary of its evidence from a research group. Write down: was there a comparison group, what changed, and what did it cost? Then write one fair sentence for each side.',
      link: 'https://www.povertyactionlab.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which best fits the sociological definition of a social problem?',
    replies: [
      'Any condition that harms someone',
      'Anything the government has a department for',
      'A condition many see as harmful and think society can address',
      'A condition the news covers',
    ],
    right: 2,
    why: 'A social problem has an objective condition and a public concern that it is harmful and that society can and should act. A real harm no one notices is not yet one.',
  },
  {
    ask: 'A single factory worker is laid off, and then the plant closes and 3,000 lose jobs. By C. Wright Mills’s distinction, the second case is…',
    replies: [
      'a public issue, with roots in the local economy',
      'a personal trouble, like the first',
      'a trouble no one can study',
      'a problem for individuals to fix alone',
    ],
    right: 0,
    why: 'When many people share a trouble, its source lies in social structure. That makes it a public issue, not only many personal troubles.',
  },
  {
    ask: 'A group forms to press for action after reporters and experts have called a problem serious. Which of Blumer’s stages is that?',
    replies: ['Emergence', 'Formation of an official plan', 'Implementation', 'Mobilization for action'],
    right: 3,
    why: 'Once a problem has gained legitimacy, groups organize and push for action. That is mobilization. A plan and its implementation come later.',
  },
  {
    ask: 'The official and supplemental poverty measures produce different rates mainly because…',
    replies: [
      'one of them is simply wrong',
      'they count different resources and costs, such as benefits, taxes and local prices',
      'they survey different years',
      'only one counts children',
    ],
    right: 1,
    why: 'Each measure chooses what counts as income and what a basic budget costs. The honest question is which measure and what it counts.',
  },
  {
    ask: 'A household pays $1,350 in rent on a monthly income of $3,000. By HUD’s yardstick it is…',
    replies: [
      'affordably housed (under 30%)',
      'severely cost-burdened (over 50%)',
      'cost-burdened: 45%, over 30% but under 50%',
      'impossible to tell',
    ],
    right: 2,
    why: '$1,350 ÷ $3,000 = 0.45, or 45%. That is over the 30% line but under 50%, so cost-burdened but not severely.',
  },
  {
    ask: 'Which is a structural response to housing stress, rather than an individual one?',
    replies: [
      'Telling each renter to cut spending',
      'A class on shopping for groceries',
      'Asking renters to work extra hours',
      'Zoning changes that allow more homes to be built',
    ],
    right: 3,
    why: 'Structural responses change the conditions many people face, such as housing supply. The others ask each household to adapt alone.',
  },
  {
    ask: 'Which statement about U.S. family leave is accurate?',
    replies: [
      'The FMLA gives eligible workers up to 12 weeks of unpaid, job-protected leave',
      'The FMLA guarantees 12 weeks of full pay',
      'No state has any paid leave',
      'Employers must keep paying benefits for a year',
    ],
    right: 0,
    why: 'The 1993 FMLA protects an eligible worker’s job for up to 12 weeks without pay. Some states and employers add paid leave.',
  },
  {
    ask: 'A random poll of 1,000 adults finds 52% support a policy, with a margin of error of ±3 points. What can you fairly say?',
    replies: [
      'A clear majority supports it',
      'The true support is about 49% to 55%, so a majority is possible but not certain',
      'The poll is useless because it is under 10,000',
      'Support is exactly 52%',
    ],
    right: 1,
    why: 'A margin of ±3 turns 52% into a range of about 49% to 55%. That includes some below half, so “clear majority” overstates it.',
  },
  {
    ask: 'In randomized trials pooled in a review, “Scared Straight” programs, which take teens into prisons, were found to…',
    replies: [
      'greatly reduce later offending',
      'have no effect and no risk',
      'make later offending more likely',
      'work best for first offenders',
    ],
    right: 2,
    why: 'The best evidence found the programs increased later offending. Good intentions and popularity are not evidence of effect.',
  },
  {
    ask: 'A program costs $200,000 and, compared with a similar group, creates 40 extra jobs. What is the cost per extra job?',
    replies: ['$500', '$8,000', '$50,000', '$5,000'],
    right: 3,
    why: '$200,000 ÷ 40 = $5,000 per extra job. Cost per result lets you compare programs of different sizes fairly.',
  },
];
