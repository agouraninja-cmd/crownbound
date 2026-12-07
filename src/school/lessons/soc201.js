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
  {
    id: 'soc201-5',
    title: 'Poverty numbers: rates, counts and gaps',
    minutes: 12,
    goals: [
      'Tell a count from a rate, and compare places by rate',
      'Say a change in percentage points and in percent',
      'Read a median and a margin of error before trusting a number',
    ],
    steps: [
      {
        say: 'Unit one gave you the ideas. Now we use them on real numbers, the kind a county report or a news story hands you.',
        board: {
          title: 'Lesson 5: Poverty numbers',
          lines: [
            'Counts and rates',
            'Percentage points and percent change',
            'Median, mean and margin of error',
          ],
        },
      },
      { say: 'Poverty data come as counts, rates and gaps. A count is how many people. A rate is that count divided by the people it could apply to.' },
      {
        say: 'Say County A has 3,000 people below the poverty line and County B has 6,000. B looks worse. But A has 25,000 people and B has 100,000.',
        board: {
          title: 'Counts and rates',
          lines: [
            'County A: 3,000 ÷ 25,000 = 12%',
            'County B: 6,000 ÷ 100,000 = 6%',
            'A count tells you scale. A rate tells you how common.',
            'Compare places by rate, not by count',
          ],
        },
      },
      {
        check: {
          ask: 'Town X has 900 people in poverty out of 4,500. City Y has 9,000 out of 150,000. Which has the higher poverty rate?',
          replies: [
            'City Y, because 9,000 is bigger than 900',
            'They are equal',
            'Town X: 20 percent against 6 percent',
            'No one can tell without their incomes',
          ],
          right: 2,
          why: '900 ÷ 4,500 = 20 percent. 9,000 ÷ 150,000 = 6 percent. The city has more poor people but a lower rate. Always divide.',
        },
      },
      { say: 'Now change over time. Say a rate goes from 10 percent to 12 percent. Two different sentences are both true, and they sound very different.' },
      {
        say: 'Mixing them up is the most common mistake in news about poverty. Say which one you mean.',
        board: {
          title: 'Two ways to say a change',
          lines: [
            'Percentage points: 12 − 10 = 2 points',
            'Percent change: 2 ÷ 10 = 20 percent',
            'Both are true. They answer different questions.',
            '“Up 20 percent” sounds big. “Up 2 points” is the same news.',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change in a rate',
          prompt: 'A county’s poverty rate rose from 10% to 12%. By what percent did the rate itself rise? Type the number only.',
          answer: 20,
          unit: 'percent',
          hints: [
            'Percent change is the change divided by where you started.',
            'The change is 2 points. You started at 10.',
          ],
          solution: 'Change = 12 − 10 = 2 points. Percent change = 2 ÷ 10 = 0.20, so 20 percent. In plain words: up 2 percentage points, or 20 percent higher than before.',
          after: 'Right. Now you can tell when a headline is using the bigger-sounding version.',
        },
      },
      { say: 'Next, averages. The mean is the total divided by the number of households. The median is the middle household when you line them all up.' },
      {
        say: 'Look at five households on one street.',
        board: {
          title: 'Median or mean?',
          lines: [
            'Incomes: $20k, $25k, $30k, $40k, $185k',
            'Mean = $300,000 ÷ 5 = $60,000',
            'Median = the middle one = $30,000',
            'A few very high incomes pull the mean up',
            'Income reports usually give the median',
          ],
        },
      },
      {
        check: {
          ask: 'Four homes on a street earn $30,000 each and one earns $430,000. Which figure better describes a typical household?',
          replies: [
            'The mean, $110,000',
            'The median, $30,000',
            'Both are equally typical',
            'Neither tells you anything',
          ],
          right: 1,
          why: 'One very high income drags the mean up to $110,000, though four of five households earn $30,000. The median stays at the middle.',
        },
      },
      { say: 'One more trap. Survey-based data, such as the Census Bureau’s American Community Survey, are estimates. Each estimate has a margin of error.' },
      { say: 'If a small town’s poverty rate is 15 percent, plus or minus 6, the true rate could be anywhere from 9 to 21. From 15 to 17 there is no clear change.' },
      {
        solve: {
          title: 'The low end of a range',
          prompt: 'A small town’s poverty rate is estimated at 15% with a margin of error of ±6 points. What is the lowest rate the data allow, in percent?',
          answer: 9,
          unit: 'percent',
          hints: [
            'The range runs from the estimate minus the margin to the estimate plus the margin.',
            '15 minus 6.',
          ],
          solution: 'Low end = 15 − 6 = 9 percent. High end = 15 + 6 = 21 percent. The honest statement is “between about 9 and 21 percent.”',
        },
      },
      {
        check: {
          ask: 'A town’s poverty rate goes from 15% to 17%, and each figure has a margin of ±6. What can you fairly say?',
          replies: [
            'Poverty clearly rose',
            'Poverty clearly fell',
            'The change is far smaller than the margins, so we cannot say it changed',
            'The data are worthless',
          ],
          right: 2,
          why: 'A 2-point difference sits well inside margins of ±6. The data are still useful for the level, but not for claiming a change.',
        },
      },
      {
        say: 'Before you quote any figure, run a short checklist. It takes thirty seconds and saves you from most errors.',
        board: {
          title: 'Before you quote a number',
          lines: [
            'Count or rate? Rate, if you are comparing places.',
            'Points or percent? Say which.',
            'Median or mean? Which one is it?',
            'Which year, which measure, which margin?',
          ],
        },
      },
      { note: { prompt: 'Find one poverty or income figure in a news story. Is it a count or a rate, a median or a mean, and what is missing from the story?', example: 'A count of 4,000 renters evicted, with no rate and no year.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Notice what these habits share. You never take a number at face value. You ask what it counts, out of whom, and how sure it is.' },
      { say: 'Next time we do the same for housing: the cost burden, the income a rent requires and the wage that pays it.' },
    ],
    recap: [
      'Compare places by rate, not count. A bigger place has more poor people just by being bigger.',
      'A change in a rate can be said in percentage points or in percent. Both are true, so say which one you mean.',
      'The median resists very high incomes. Margins of error mean small differences may be noise.',
    ],
    words: [
      { term: 'rate', means: 'a count divided by the group it could apply to, often shown as a percent' },
      { term: 'percentage point', means: 'the plain difference between two percents, such as 12% − 10%' },
      { term: 'percent change', means: 'the change divided by the starting value' },
      { term: 'median', means: 'the middle value when everything is lined up in order' },
      { term: 'mean', means: 'the total divided by the number of items, also called the average' },
      { term: 'margin of error', means: 'how far a survey estimate could be from the true value, up or down' },
    ],
    homework: {
      deed: 'Check one poverty figure with the five-question list',
      how: '1. Find one poverty or income figure in a recent news story or report.\n2. Write: count or rate, median or mean, which year, which source.\n3. Find the original source and check whether a margin of error is given.\n4. Write two sentences saying what the figure shows and what it cannot show.',
      link: 'https://www.census.gov/topics/income-poverty/poverty.html',
    },
  },
  {
    id: 'soc201-6',
    title: 'Housing math: burden, income needed, wage to rent',
    minutes: 12,
    goals: [
      'Compute a cost burden from gross income',
      'Find the income a given rent requires',
      'Turn that income into an hourly wage',
    ],
    steps: [
      {
        say: 'Housing is where most families feel poverty first. Today you compute three numbers that housing reports use every day.',
        board: {
          title: 'Lesson 6: Housing math',
          lines: [
            'Cost burden: housing cost ÷ gross income',
            'Income needed for a given rent',
            'The “housing wage”',
          ],
        },
      },
      { say: 'Recall the rule of thumb from unit one. Housing is affordable at 30 percent of income or less, and severely burdened above 50 percent.' },
      { say: 'The government’s measure, from HUD, uses gross income, which is income before taxes. People often mix this up with take-home pay.' },
      {
        say: 'Here is one worked case. A household earns $3,000 a month gross and pays $1,350 in rent and utilities.',
        board: {
          title: 'Worked case: cost burden',
          lines: [
            'Housing cost: $1,350 a month',
            'Gross income: $3,000 a month',
            '$1,350 ÷ $3,000 = 0.45 = 45%',
            'Over 30% and under 50%: cost-burdened',
          ],
        },
      },
      {
        check: {
          ask: 'A household earns $4,000 gross and takes home $3,300. Its rent is $1,400. What is its cost burden by HUD’s method?',
          replies: ['42 percent', '35 percent', '28 percent', '30 percent'],
          right: 1,
          why: 'Use gross income: $1,400 ÷ $4,000 = 35 percent. Using take-home pay would give 42 percent, which is a different measure.',
        },
      },
      {
        solve: {
          title: 'A squeezed household',
          prompt: 'A household’s gross income is $2,200 a month. Rent is $1,300 and utilities are $150. What percent of income goes to housing? One decimal place is fine.',
          answer: 65.9,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Housing cost means rent plus utilities.',
            '$1,450 ÷ $2,200.',
          ],
          solution: 'Housing cost = $1,300 + $150 = $1,450. $1,450 ÷ $2,200 = 0.659, so 65.9 percent. That is severely burdened, over 50 percent.',
          after: 'Two thirds of income to housing. Little is left for food, transport or care.',
        },
      },
      { say: 'Now run it backward. A housing report asks what income a rent requires. If rent should be 30 percent of income, the income must be rent ÷ 0.30.' },
      {
        say: 'Rents are monthly and incomes are usually yearly, so multiply by twelve first.',
        board: {
          title: 'Income needed for a rent',
          lines: [
            'Rent × 12 = yearly rent',
            'Yearly rent ÷ 0.30 = income needed',
            'Example: $1,200 × 12 = $14,400',
            '$14,400 ÷ 0.30 = $48,000 a year',
          ],
        },
      },
      {
        solve: {
          title: 'Income a rent requires',
          prompt: 'A one-bedroom rents for $1,500 a month. How much yearly income does a renter need to keep it at 30 percent of income?',
          answer: 60000,
          unit: 'dollars',
          hints: [
            'Rent for the year first: $1,500 × 12.',
            '$18,000 ÷ 0.30.',
          ],
          solution: 'Yearly rent = $1,500 × 12 = $18,000. Income needed = $18,000 ÷ 0.30 = $60,000 a year.',
        },
      },
      { say: 'Advocates also express that income as an hourly wage. They assume full-time work, 40 hours for 52 weeks, which is 2,080 hours a year.' },
      {
        solve: {
          title: 'The housing wage',
          prompt: 'A renter needs $60,000 a year. At 2,080 paid hours a year, what hourly wage is that? Round to cents.',
          answer: 28.85,
          tolerance: 0.05,
          unit: 'dollars an hour',
          hints: [
            'Divide the yearly income by 2,080 hours.',
            '$60,000 ÷ 2,080.',
          ],
          solution: '$60,000 ÷ 2,080 hours = $28.846…, which rounds to $28.85 an hour. Compare that with the minimum wage you met in lesson two.',
          after: 'That gap is why “housing wage” reports make news. The method matters as much as the number.',
        },
      },
      {
        say: 'Where do those rents come from? HUD publishes a Fair Market Rent each year for every area. Reports often use it for a typical modest apartment.',
        board: {
          title: 'Where to check',
          lines: [
            'HUD Fair Market Rents: rent for a modest unit, by area',
            'Census ACS: what renters pay and earn, by place',
            'Check the year and the number of bedrooms',
          ],
        },
      },
      {
        check: {
          ask: 'A report says rents are “affordable” because the median rent is $1,000. What is the report missing?',
          replies: [
            'Nothing, since a median is reliable',
            'It never compared rent with what local renters earn',
            'It should have used the mean',
            'It should have counted only new apartments',
          ],
          right: 1,
          why: 'Affordability is rent compared with income. A $1,000 rent is fine at $50,000 a year and crushing at $25,000, so ask who is paying it.',
        },
      },
      { note: { prompt: 'In your own words, why does the same rent feel different to two households? Name the number that shows the difference.', example: 'The cost burden. Same rent, different income, different share.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Why does this matter outside class? City budgets, grants and zoning votes all lean on these three numbers.' },
      { say: 'If you can compute them yourself, you can check a report instead of trusting it.' },
      { say: 'Keep one habit: write the units next to every number. Dollars a month, dollars a year and percent are easy to mix up.' },
      { say: 'Next, we take the thinking part: how to test a claim someone makes about a problem.' },
    ],
    recap: [
      'Cost burden is housing cost divided by gross income. Over 30 percent is burdened and over 50 percent is severe.',
      'Income needed = rent × 12 ÷ 0.30. Divide by 2,080 hours to get the hourly “housing wage.”',
      'A rent is only “affordable” compared with what local renters earn. Always ask who pays it.',
    ],
    words: [
      { term: 'gross income', means: 'income before taxes and deductions, the base HUD uses for burden' },
      { term: 'cost burden', means: 'housing cost as a share of income, with over 30 percent counted as burdened' },
      { term: 'severe burden', means: 'spending more than half of income on housing' },
      { term: 'Fair Market Rent', means: 'HUD’s yearly estimate of what a modest rental costs in an area' },
      { term: 'housing wage', means: 'the hourly wage a full-time worker needs to afford a given rent at 30 percent' },
    ],
    homework: {
      deed: 'Compute the housing wage for your own area',
      how: '1. Find the HUD Fair Market Rent for a one-bedroom in your county.\n2. Compute the yearly income needed (rent × 12 ÷ 0.30).\n3. Divide by 2,080 to get an hourly wage.\n4. Compare it with your state’s minimum wage and write two sentences about the gap.',
      link: 'https://www.huduser.gov/portal/datasets/fmr.html',
    },
  },
  {
    id: 'soc201-7',
    title: 'Testing a claim: cause, comparison and bias',
    minutes: 13,
    goals: [
      'Spot a missing comparison group or a hidden third factor',
      'Ask for the denominator behind a success rate',
      'Compare a program group with a comparison group in points',
    ],
    steps: [
      {
        say: 'Every program and policy comes with a claim. Today you practice the questions that test one.',
        board: {
          title: 'Lesson 7: Testing a claim',
          lines: [
            'Correlation and a hidden third factor',
            'The denominator behind a success rate',
            'Comparing program and comparison groups',
          ],
        },
      },
      { say: 'Start with a trap. Neighborhoods with more libraries have higher test scores. Does that mean libraries cause the scores?' },
      {
        say: 'Maybe, but check for a confounder: a third thing that drives both. Richer neighborhoods tend to get more libraries and also have higher scores.',
        board: {
          title: 'Correlation is not cause',
          lines: [
            'A and B move together',
            'Maybe A causes B',
            'Maybe B causes A',
            'Maybe a third thing, C, causes both',
          ],
        },
      },
      {
        check: {
          ask: 'Cities with more ice cream sales have more drownings. What is the best explanation?',
          replies: [
            'Ice cream causes drowning',
            'Drowning causes ice cream sales',
            'Hot weather raises both ice cream sales and swimming',
            'Chance only, never anything real',
          ],
          right: 2,
          why: 'Hot weather is the third factor. More people swim and more buy ice cream. Always ask what else could drive both numbers.',
        },
      },
      { say: 'The second trap is the denominator. A job program says 90 percent of its graduates got jobs. That sounds great. Ask: 90 percent of whom?' },
      {
        say: 'A program counts only those who finish, and many drop out. Work through the numbers.',
        board: {
          title: 'The missing denominator',
          lines: [
            '200 people enrolled',
            '120 finished the program',
            '108 of the finishers found jobs: 108 ÷ 120 = 90%',
            'Of all who enrolled: 108 ÷ 200 = ?',
          ],
        },
      },
      {
        solve: {
          title: 'Success among all who enrolled',
          prompt: 'A job program enrolled 200 people. 120 finished, and 108 of those found jobs. What percent of everyone who enrolled found a job?',
          answer: 54,
          unit: 'percent',
          hints: [
            'Use everyone who enrolled as the base, not just the finishers.',
            '108 ÷ 200.',
          ],
          solution: '108 ÷ 200 = 0.54, or 54 percent. The program’s “90 percent” is true for finishers, but it leaves out the 80 people who left.',
          after: 'Neither number is a lie. They answer different questions, so ask which one you are being given.',
        },
      },
      { say: 'The third question is the strongest. Compared with what? You need a comparison group, people like those in the program who did not get it.' },
      {
        say: 'Without one, you cannot tell what would have happened anyway. Compare the groups in percentage points.',
        board: {
          title: 'Program vs comparison group',
          lines: [
            'Program group: 30 of 100 arrested again',
            'Comparison group: 40 of 100 arrested again',
            'Difference: 40% − 30% = 10 percentage points',
            'Random assignment makes the groups alike',
          ],
        },
      },
      {
        solve: {
          title: 'Difference between groups',
          prompt: 'In a study, 30 of 100 people in a program were arrested again, against 40 of 100 in a comparison group. By how many percentage points did the program lower re-arrest? Type the number.',
          answer: 10,
          unit: 'percentage points',
          hints: [
            'Turn each group into a percent, then subtract.',
            '40 percent minus 30 percent.',
          ],
          solution: 'Program: 30 ÷ 100 = 30 percent. Comparison: 40 ÷ 100 = 40 percent. Difference = 10 percentage points. A fair report also gives the cost and who was in each group.',
        },
      },
      {
        lab: {
          title: 'The claim cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has left four claim cards on it. For each, decide which question exposes the weak spot.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Teens in our mentoring program graduated at a 95% rate.” The program accepts only teens who applied on their own. What is the weak spot?',
              replies: [
                'The graduation rate is too low',
                'Selection: motivated teens may have graduated anyway',
                'Mentoring cannot help teens',
              ],
              right: 1,
              why: 'People who apply themselves differ from those who do not. Without a comparison group, selection can fake a success.',
            },
            {
              do: 'Read card two',
              ask: '“After the new bus line opened, local crime fell 10%.” Crime was falling across the whole city that year. What is missing?',
              replies: [
                'A comparison with places that got no bus line',
                'A new bus line',
                'A bigger police budget',
              ],
              right: 0,
              why: 'If crime fell everywhere, the bus line may have done nothing. Compare treated places with similar untreated places.',
            },
            {
              do: 'Read card three',
              ask: '“Our shelter helped 500 families last year.” Which question comes first?',
              replies: [
                'How many staff do you have?',
                'What happened to those families afterward, and compared with whom?',
                'What is the shelter’s address?',
              ],
              right: 1,
              why: '“Helped” counts services, not results. Ask about outcomes, and about what would have happened without the help.',
            },
            {
              do: 'Read card four',
              ask: '“Reading scores rose after we changed the schedule.” Only schools whose scores were already falling got the change. Why does that matter?',
              replies: [
                'Scores often drift back up on their own after a dip',
                'Schedules never matter',
                'It proves the change failed',
              ],
              right: 0,
              why: 'Extreme results tend to move back toward normal on their own. A comparison group of similar schools would show how much was the schedule.',
            },
          ],
          record: 'In your own words: which of the three questions, third factor, denominator or comparison, do you forget most often?',
          after: 'Run these three questions on any claim you read and you will already read like an analyst.',
        },
      },
      {
        check: {
          ask: 'A city says a new tutoring program works because its students’ grades rose. What is the best question to ask?',
          replies: [
            'How big is the tutoring room?',
            'Did similar students without tutoring improve too?',
            'Who paid for the tutoring?',
            'Is tutoring popular with parents?',
          ],
          right: 1,
          why: 'Grades often rise over a school year anyway. Only a comparison with similar students who did not get tutoring shows what the program added.',
        },
      },
      { say: 'Bad news also needs a comparison. A program that “failed to lift everyone” may still have done better than the alternative.' },
      { say: 'The best comparison is random assignment, like a lottery. Short of that, careful matching and before-and-after data with a comparison place help.' },
      { note: { prompt: 'Write a claim about a social program that you have heard. Which of the three questions would you ask about it first?', example: '“This summer jobs program works.” Compared with whom?' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You now have two kinds of skill: reading data and testing claims. Both only matter if the person you write for can follow you.' },
      { say: 'Short sentences help. So does putting the main point first and the evidence after it.' },
      { say: 'Next, you put numbers into sentences. Writing fairly about a hard problem is a skill of its own.' },
    ],
    recap: [
      'Two things moving together may be driven by a third factor, so ask what else could drive both.',
      'A success rate needs its denominator: ask “of whom?” and compare finishers with everyone who started.',
      'Only a comparison group shows what would have happened anyway. Selection can fake success.',
    ],
    words: [
      { term: 'confounder', means: 'a third factor that drives both things you are comparing' },
      { term: 'denominator', means: 'the group a percentage is taken of, the bottom of the fraction' },
      { term: 'selection', means: 'when the people in a program differ from those who are not, faking an effect' },
      { term: 'comparison group', means: 'similar people who did not get the program, showing what would have happened anyway' },
      { term: 'regression to the mean', means: 'extreme results tending to move back toward normal on their own' },
    ],
    homework: {
      deed: 'Run the three questions on a real claim',
      how: '1. Find a claim about a program in a news story, an annual report or a nonprofit’s website.\n2. Write: what could be a third factor, what is the denominator, and is there a comparison group?\n3. Rate the claim: strong, weak or cannot tell.\n4. Write one question you would ask the people who made the claim.',
      link: 'https://www.povertyactionlab.org/',
    },
  },
  {
    id: 'soc201-8',
    title: 'Writing fairly about a hard problem',
    minutes: 12,
    goals: [
      'Put a number in context by giving a rate',
      'Use words that match what the evidence shows',
      'State both sides of a question so each would accept it',
    ],
    steps: [
      {
        say: 'You can get every number right and still write unfairly. Today is about the sentences that carry the numbers.',
        board: {
          title: 'Lesson 8: Writing fairly',
          lines: [
            'Numbers in context',
            'Words that match the evidence',
            'Both sides, in their own terms',
          ],
        },
      },
      { say: 'First, context. “There were 120 evictions last year” tells you little. Is that a lot for the place? A rate answers that.' },
      {
        say: 'Rates per 1,000 are common because they make small and big places comparable.',
        board: {
          title: 'A rate per 1,000',
          lines: [
            '120 evictions ÷ 8,000 renter households',
            '= 0.015',
            '0.015 × 1,000 = 15 per 1,000 renter households',
            'Say the base: per 1,000 of whom?',
          ],
        },
      },
      {
        solve: {
          title: 'Evictions per 1,000',
          prompt: 'A county reports 120 evictions among 8,000 renter households. What is the rate per 1,000 renter households?',
          answer: 15,
          unit: 'per 1,000',
          hints: [
            'Divide, then multiply by 1,000.',
            '120 ÷ 8,000 = 0.015.',
          ],
          solution: '120 ÷ 8,000 = 0.015. Multiply by 1,000 to get 15 evictions per 1,000 renter households.',
          after: 'Now a reader can compare it with a county ten times its size.',
        },
      },
      { say: 'Second, match your words to your evidence. Studies that compare groups at one moment can show a link but rarely prove a cause.' },
      {
        say: 'Careful writers choose verbs that say how strong the evidence is.',
        board: {
          title: 'Verbs and evidence',
          lines: [
            'Weak: “is associated with,” “is linked to”',
            'Medium: “is likely to,” “suggests,” “tends to”',
            'Strong: “causes,” “reduced,” after a good trial',
            'Never turn “linked to” into “causes”',
          ],
        },
      },
      {
        check: {
          ask: 'A survey finds that renters who moved often had lower test scores. Which sentence matches that evidence?',
          replies: [
            'Frequent moves cause lower test scores',
            'Moving ruins children’s education',
            'Frequent moves are associated with lower test scores',
            'Children who move are worse students',
          ],
          right: 2,
          why: 'One survey of a group at one time shows a link. Other things, such as stress or income, could drive both, so “associated with” is honest.',
        },
      },
      { say: 'Third, loaded words. “Handouts,” “slums,” “crisis” and “scam” all carry a verdict before the evidence has been shown.' },
      { say: 'Try neutral terms: “cash assistance,” “low-rent housing,” “a sharp rise.” Let the numbers carry the force.' },
      {
        check: {
          ask: 'Which sentence is the fairest way to report a rent increase?',
          replies: [
            'Landlords are gouging tenants',
            'Median rent rose from $1,000 to $1,150, up 15 percent over three years',
            'Rents are skyrocketing everywhere',
            'Tenants have nothing to complain about',
          ],
          right: 1,
          why: 'It gives both numbers, the change and the period, and leaves the judgment to the reader. The others carry a verdict or a sweeping claim.',
        },
      },
      { say: 'Fourth, give each side its best case. Describe what supporters and critics believe in words they would accept, then let evidence weigh in.' },
      {
        say: 'A good test: could a thoughtful supporter read your paragraph about their view and say “yes, that is what I think”?',
        board: {
          title: 'The fair paragraph',
          lines: [
            'One sentence on what supporters say, and why',
            'One sentence on what critics worry about',
            'The best evidence, with its limits',
            'Say what remains unknown',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite it fairly',
          kind: 'write',
          prompt: 'Rewrite this loaded paragraph about rent limits in 4 to 7 sentences. Give a rate or number, state what supporters and critics each think, and use no loaded words.',
          starter: 'Landlords are gouging families and rent caps are obviously the answer. Anyone who disagrees is a greedy fool.',
          tests: [
            { name: 'Includes a number or figure', uses: '\\d', flags: 'i' },
            { name: 'Gives the supporters’ view', uses: 'supporters|advocates|proponents|those who favor', flags: 'i' },
            { name: 'Gives the critics’ view', uses: 'critics|opponents|those who oppose|worry|worried', flags: 'i' },
            { name: 'Uses a hedge matching the evidence', uses: 'associated|suggest|tends|may|might|could', flags: 'i' },
            { name: 'No loaded words', lacks: 'gouging|obviously|fool|greedy|scam|slum', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '50 to 150 words', words: [50, 150] },
          ],
          hints: [
            'Start with a figure, such as rents rising 15 percent in three years, and name the period.',
            'Then supporters (limits protect tenants from sudden jumps), critics (limits may discourage building), and what evidence would help.',
          ],
          solution: 'Median rent in the county rose 15 percent over three years, from $1,000 to $1,150. Supporters of a limit on yearly increases argue it protects tenants from sudden jumps and the cost of moving. Critics worry that limits may discourage new building and upkeep, which could make homes harder to find over time. Studies of rent limits in several cities suggest they help current tenants while their effect on future supply is debated. Better evidence would compare similar cities with and without limits over many years. Reasonable people can weigh these tradeoffs differently.',
          review: 'A good answer gives a number with its period, states each side in terms its holders would accept, uses hedges that match the evidence and avoids loaded words.',
          after: 'Notice how much calmer it reads, and how much more convincing. Fairness is persuasive.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a careful writer say “associated with” instead of “causes” after one survey?',
          look: ['third', 'factor', 'cause', 'link', 'evidence'],
          model: 'A survey at one moment shows two things go together, but another factor could drive both, such as income. “Associated with” says only what the data show.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Before you send any writing, read it once as a skeptic. Would a stranger find a number unexplained or a word unfair?' },
      { say: 'One small fix usually helps: add the source and year in parentheses, so a reader can check you.' },
      { say: 'That closes the practice unit. Next you step into the jobs where this work is done, starting with a caseworker’s desk.' },
    ],
    recap: [
      'Put a number in context with a rate, such as per 1,000 renter households, and name its base.',
      'Match your verbs to your evidence: “associated with” for a link and “reduced” only after a good test.',
      'State each side in words its holders would accept, avoid loaded words, and say what is unknown.',
    ],
    words: [
      { term: 'rate per 1,000', means: 'how many cases there are for every 1,000 people or households' },
      { term: 'hedge', means: 'a word, such as “may” or “associated,” that shows how sure the evidence makes you' },
      { term: 'loaded word', means: 'a word that carries a verdict before any evidence is given' },
      { term: 'tradeoff', means: 'a gain in one thing that comes at a cost in another' },
    ],
    homework: {
      deed: 'Rewrite a loaded paragraph so both sides would accept it',
      how: '1. Find a paragraph on a social issue in an opinion piece, a post or a speech that you think is one-sided.\n2. Underline every loaded word and every claim of cause.\n3. Rewrite it in 4 to 7 sentences: one number with its base, each side’s best case, and what is unknown.\n4. Read it aloud and ask whether someone on each side would say “fair.”',
    },
  },
  {
    id: 'soc201-9',
    title: 'A caseworker’s day: intake, screening and the case note',
    minutes: 13,
    goals: [
      'Walk a client through intake and a benefits screening',
      'Compute a yearly income from pay stubs for an eligibility check',
      'Write a case note that states facts, not judgments',
    ],
    steps: [
      {
        say: 'Welcome to unit three: how the work is done by people paid to do it. Today, a caseworker at a county human services office or a nonprofit.',
        board: {
          title: 'Lesson 9: A caseworker’s day',
          lines: [
            'Intake and what to ask',
            'Screening for programs',
            'Confidentiality and the case note',
          ],
        },
      },
      { say: 'Meet a made-up client. Ms. Rivera is a single parent with two children. Her hours at work were cut, and she is two weeks behind on rent.' },
      { say: 'She comes to your desk. Your first job is not to fix anything. It is to listen, and to learn what she needs and what she already has.' },
      {
        say: 'That first meeting is called intake. It follows a short, steady pattern.',
        board: {
          title: 'Intake in four steps',
          lines: [
            'Explain who you are and what you can and cannot do',
            'Ask what brought her in, in her words',
            'Collect facts: household, income, rent, deadlines',
            'Agree on next steps, and who does what',
          ],
        },
      },
      { say: 'Explain confidentiality at the start. What she tells you stays private, with limits: for example, if someone is in danger, you may have to report it.' },
      {
        check: {
          ask: 'Ms. Rivera asks, “Can you promise this stays between us?” What is the best answer?',
          replies: [
            'Yes, always, no matter what',
            'It stays private, except in a few cases like danger to someone, which I will explain',
            'I cannot say anything about privacy',
            'It goes to everyone in the office',
          ],
          right: 1,
          why: 'Never promise absolute secrecy. Tell clients plainly what is private and what the limits are, so they can choose what to share.',
        },
      },
      { say: 'Next comes screening. Many families miss help they qualify for. You compare her case with each program’s rules, which change often.' },
      {
        say: 'Programs a caseworker commonly checks, in the U.S.',
        board: {
          title: 'Common supports',
          lines: [
            'SNAP: help buying food',
            'Medicaid or CHIP: health coverage',
            'LIHEAP: help with heating and cooling bills',
            'Local rent and utility help, through community agencies',
            'The 211 service: a phone and web list of local help',
          ],
        },
      },
      { say: 'Eligibility usually turns on household size and gross income against a limit tied to the poverty guidelines. Rules differ by state.' },
      {
        say: 'You also need documents. Gather them early, because a missing paper is the most common reason an application stalls.',
        board: {
          title: 'The usual documents',
          lines: [
            'Photo ID for the adult',
            'Proof of income: recent pay stubs',
            'The lease, and any notice from the landlord',
            'A recent utility bill',
          ],
        },
      },
      {
        solve: {
          title: 'Yearly income from pay stubs',
          prompt: 'Ms. Rivera is paid every two weeks, and her stub shows $1,100 gross. Assume 26 pay periods a year. What is her gross yearly income?',
          answer: 28600,
          unit: 'dollars',
          hints: [
            'Every two weeks means 26 paychecks a year.',
            '$1,100 × 26.',
          ],
          solution: '$1,100 × 26 pay periods = $28,600 a year in gross income. Eligibility tests use gross income, the amount before taxes.',
        },
      },
      {
        solve: {
          title: 'Is she under the limit?',
          prompt: 'In this practice example only, a program serves households under 150% of a $24,000 guideline for a family of three. What is the income limit in dollars? Compare it with $28,600.',
          answer: 36000,
          unit: 'dollars',
          hints: [
            '150% is 1.5 times the guideline.',
            '$24,000 × 1.5.',
          ],
          solution: '$24,000 × 1.5 = $36,000. Her $28,600 is under it, so she appears eligible. The numbers here are invented. Check the real, current limit before telling a client anything.',
          after: 'Say “appears eligible,” never “you qualify.” The agency decides.',
        },
      },
      {
        check: {
          ask: 'The screening says Ms. Rivera appears eligible for a program. What should you tell her?',
          replies: [
            'You will definitely be approved',
            'You appear to meet the income rule. Here is how to apply. The agency decides',
            'Do not bother, approvals are rare',
            'You must have lied on your form',
          ],
          right: 1,
          why: 'A caseworker screens and helps with applications. The agency decides, so promising approval can mislead a family that is counting on it.',
        },
      },
      { say: 'Finally, the case note. It is the record of what happened. Another worker could pick up her file tomorrow and know exactly where things stand.' },
      {
        say: 'A good note states what was said and done. It leaves out guesses about character.',
        board: {
          title: 'A good case note',
          lines: [
            'Facts: what the client said, what you saw, what you did',
            'Numbers: dates, amounts, deadlines',
            'Next steps with names and dates',
            'No labels or guesses: not “lazy” or “lying”',
          ],
        },
      },
      {
        code: {
          title: 'Write the case note',
          kind: 'write',
          prompt: 'Rewrite this note in 4 to 7 sentences. State the facts you were given, the amounts, the referral and the next step. Use no judgments of her character.',
          starter: 'Client seems lazy and is probably lying about her hours.',
          tests: [
            { name: 'Names the client', uses: 'Ms\\. Rivera|Rivera|client', flags: 'i' },
            { name: 'Gives a figure from the case', uses: '1,100|28,600|two weeks|26', flags: 'i' },
            { name: 'Records a referral or application', uses: 'referr|appl|211|SNAP|rent', flags: 'i' },
            { name: 'Gives a next step', uses: 'next|will|follow|by ', flags: 'i' },
            { name: 'No judgments of character', lacks: 'lazy|lying|liar|seems|probably|obviously', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Write what she reported: hours cut, two weeks behind on rent, a $1,100 gross stub every two weeks.',
            'Then what you did (screened for help, referred her) and the next step with a date.',
          ],
          solution: 'Ms. Rivera reported that her hours were cut and that she is two weeks behind on rent. Her pay stub shows $1,100 gross every two weeks, about $28,600 a year for a household of three. Screening showed she appears to meet the income rule for a rent assistance program. I helped her start the application and referred her to 211 for other local help. She will bring her lease and a utility bill by Friday. I will follow up with her next Tuesday.',
          review: 'A good note states only reported facts and actions, uses the figures from the case, records the referral and names the next step and who does it. It never labels the client.',
          after: 'Whoever opens that file next will know exactly what happened, and the client was treated with respect.',
        },
      },
      { note: { prompt: 'Why might a note full of guesses about a client’s character cause harm later? Think about who might read it.', example: 'A later worker may trust the label and not the facts, and the client may be denied help.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a different desk: the analyst who turns a city’s raw tables into one page a manager can use.' },
    ],
    recap: [
      'Intake: explain your role and privacy limits, listen to her words, collect facts and agree on next steps.',
      'Screening compares household size and gross income with each program’s current rules. Say “appears eligible,” and let the agency decide.',
      'A case note records facts, numbers and next steps, with no labels or guesses about character.',
    ],
    words: [
      { term: 'intake', means: 'the first meeting where a worker learns a client’s needs and situation' },
      { term: 'screening', means: 'checking a client’s situation against the rules of programs they might use' },
      { term: 'confidentiality', means: 'keeping a client’s information private, within stated limits' },
      { term: 'referral', means: 'connecting a client to another agency or service that can help' },
      { term: 'case note', means: 'a written record of facts, actions and next steps in a client’s file' },
      { term: '211', means: 'a free phone and web service that lists local help, in most of the U.S.' },
    ],
    homework: {
      deed: 'Build a one-page resource sheet for your own area',
      how: '1. Open the 211 site and search your ZIP code.\n2. Choose three services in different areas: food, housing, and health or utilities.\n3. For each, record what it does, who it serves, its hours, and how to apply.\n4. Put it on one page that a person in a hurry could use. You may keep it or give it to someone who might need it.',
      link: 'https://www.211.org/',
    },
  },
  {
    id: 'soc201-10',
    title: 'The city analyst: from a raw table to a one-page memo',
    minutes: 13,
    goals: [
      'Pull renter burden counts from a Census table and total them in a sheet',
      'Report a share and a severe share from the same table',
      'Write a one-page memo with the bottom line first',
    ],
    steps: [
      {
        say: 'Another job. You are a junior analyst in a city office. Your manager asks, “How many renters in our city are cost-burdened? I need it Thursday.”',
        board: {
          title: 'Lesson 10: The city analyst',
          lines: [
            'Find the table, in the Census data',
            'Do the sums in a spreadsheet',
            'Write the memo: bottom line first',
          ],
        },
      },
      { say: 'You already know the measure from lesson six: gross rent as a share of income. Now you find where the city’s real numbers live.' },
      {
        say: 'The Census Bureau’s American Community Survey, the ACS, has the table. Look at data.census.gov, table B25070.',
        board: {
          title: 'The data source',
          lines: [
            'Site: data.census.gov',
            'Survey: American Community Survey (ACS)',
            'Table B25070: gross rent as a percent of household income',
            'Choose your place, then choose the 5-year estimates',
          ],
        },
      },
      { say: 'Why the 5-year estimates? They pool five years of surveys, so they are steadier for small places. One-year data cover only larger ones.' },
      { say: 'Always note the year, the place and the margin of error. Your manager will be asked where the number came from, and so will you.' },
      {
        say: 'The table lists renter households in income bands. Suppose your city shows this. Copy it into a spreadsheet, Excel or Google Sheets.',
        board: {
          title: 'Renter households, by rent burden',
          lines: [
            '30.0% to 34.9%: 1,800',
            '35.0% to 39.9%: 1,500',
            '40.0% to 49.9%: 2,100',
            '50.0% or more: 4,200',
            'All renter households: 20,000 (the rest are under 30%)',
          ],
        },
      },
      {
        check: {
          ask: 'Which bands count as “cost-burdened” (30 percent or more)?',
          replies: [
            'Only the 50 percent or more band',
            'Every band from 30.0% up',
            'Only bands under 30 percent',
            'Only the 40 to 49.9 percent band',
          ],
          right: 1,
          why: 'Cost-burdened means 30 percent or more of income. That is every band that starts at 30.0 percent or above. The 50-percent band alone is the severe group.',
        },
      },
      {
        solve: {
          title: 'The burdened share',
          prompt: 'Using the bands above, what percent of the 20,000 renter households are cost-burdened (30% or more)? Add the four bands first.',
          answer: 48,
          unit: 'percent',
          hints: [
            'Add 1,800 + 1,500 + 2,100 + 4,200.',
            '9,600 ÷ 20,000.',
          ],
          solution: '1,800 + 1,500 + 2,100 + 4,200 = 9,600. 9,600 ÷ 20,000 = 0.48, or 48 percent. In a sheet, =SUM(B2:B5)/B7 does it.',
        },
      },
      {
        solve: {
          title: 'The severely burdened share',
          prompt: 'Using the same table, what percent of the 20,000 renter households spend 50% or more of income on rent?',
          answer: 21,
          unit: 'percent',
          hints: [
            'Only the 50.0% or more band counts.',
            '4,200 ÷ 20,000.',
          ],
          solution: '4,200 ÷ 20,000 = 0.21, or 21 percent. Nearly half of renters are burdened, and about one in five is severely burdened.',
          after: 'Two numbers, one table. That is your whole finding.',
        },
      },
      { say: 'Before you write, check the arithmetic a second way. The rest are 20,000 minus 9,600, which leaves 10,400 households under 30 percent.' },
      { say: 'That is 52 percent, and 48 plus 52 makes 100. Real tables also have a “not computed” row, so divide by the households computed.' },
      { say: 'Also name what it leaves out. It covers renters, with basic utilities counted in rent. It misses owners with mortgages and people with no home.' },
      { say: 'Now the writing. A manager will give you ninety seconds. Put the answer first, then the evidence, then what to do. It is a memo, not a mystery.' },
      {
        say: 'A one-page memo has a familiar skeleton.',
        board: {
          title: 'The one-page memo',
          lines: [
            'To, from, date, subject',
            'Bottom line: one sentence with the answer',
            'Evidence: two or three numbers, with source and year',
            'Limits: the margin of error and what is not covered',
            'Next step: what you suggest',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening sentence best fits a memo to your manager?',
          replies: [
            'I spent two days looking through Census tables.',
            'Here are some numbers I found that might be useful.',
            'About 48 percent of our renter households are cost-burdened, and 21 percent severely',
            'Housing is a complicated problem with many causes.',
          ],
          right: 2,
          why: 'The bottom line goes first, with the numbers a manager would ask for. Your process and background can follow, if needed.',
        },
      },
      {
        code: {
          title: 'Write the memo',
          kind: 'write',
          prompt: 'Write the body of the memo in 5 to 8 sentences. Put the bottom line first, cite the ACS, give the 48% and 21% figures, mention a limit, and suggest a next step.',
          starter: 'Here are some numbers I found.',
          tests: [
            { name: 'States the 48 percent figure', uses: '48', flags: 'i' },
            { name: 'States the 21 percent figure', uses: '21', flags: 'i' },
            { name: 'Cites the source', uses: 'ACS|American Community Survey|Census', flags: 'i' },
            { name: 'Mentions a limit (estimate or margin)', uses: 'margin|estimate|sample|survey', flags: 'i' },
            { name: 'Suggests a next step', uses: 'recommend|suggest|next step|propose', flags: 'i' },
            { name: '5 to 8 sentences', sentences: [5, 8] },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Open with one sentence: about 48 percent of renter households are cost-burdened, and 21 percent severely.',
            'Add the source and year, one limit such as a margin of error, and a suggestion for what to do with the figures.',
          ],
          solution: 'About 48 percent of our city’s renter households are cost-burdened, and 21 percent are severely burdened. This comes from the Census Bureau’s American Community Survey 5-year estimates, table B25070. Of 20,000 renter households, 9,600 pay 30 percent or more of income for rent, and 4,200 pay half or more. These are survey estimates, so each carries a margin of error, which I will add before Thursday. The table covers renters only, so it says nothing about owners with mortgages. I recommend we cite both figures in the housing plan and review the neighborhood tables for the next step.',
          review: 'A good memo opens with the answer, cites the source and table, gives both figures with their base, names a limit and suggests a next step.',
          after: 'Your manager can read that in ninety seconds and use it in a meeting. That is the job.',
        },
      },
      { note: { prompt: 'What did you leave out of the memo on purpose? Say why a manager does not need it on page one.', example: 'My steps in the spreadsheet. The manager wants the answer, not the process.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a nonprofit. People there must show that a program works, not just that it exists.' },
    ],
    recap: [
      'The ACS table B25070 counts renter households by share of income spent on rent. Use the 5-year estimates for a city or county.',
      'Add the bands at 30 percent or more for the burdened share, and the 50 percent band alone for the severe share.',
      'A memo gives the bottom line first, then evidence with source and year, a limit and a next step.',
    ],
    words: [
      { term: 'American Community Survey', means: 'the Census Bureau’s yearly survey of households, used for local data' },
      { term: '5-year estimate', means: 'ACS figures pooled over five years, steadier for small places' },
      { term: 'spreadsheet', means: 'a grid program, such as Excel or Google Sheets, for sums and tables' },
      { term: 'memo', means: 'a short note that gives a busy reader the answer and its support' },
      { term: 'bottom line', means: 'the main finding, said first' },
    ],
    homework: {
      deed: 'Pull five numbers about your own place into a sheet',
      how: '1. Open Census QuickFacts and pick your city or county.\n2. Record in a spreadsheet: population, median household income, persons in poverty (percent), owner-occupied housing rate and median gross rent.\n3. Next to each, note the year of the estimate.\n4. Write a three-sentence summary with the most surprising number first.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },
  {
    id: 'soc201-11',
    title: 'The nonprofit’s report: logic model and outcomes',
    minutes: 13,
    goals: [
      'Sort a program’s measures into outputs and outcomes',
      'Compute cost per participant and cost per result',
      'Describe a program in a logic model a funder can read',
    ],
    steps: [
      {
        say: 'Third job: program staff at a nonprofit. Funders and boards ask one question over and over. How do we know your program works?',
        board: {
          title: 'Lesson 11: The nonprofit’s report',
          lines: [
            'A logic model for a program',
            'Outputs and outcomes',
            'Cost per result, and an honest report',
          ],
        },
      },
      { say: 'Our made-up program is called Work First. It trains adults who have been out of work for more than a year, and helps them find jobs.' },
      { say: 'The first tool is a logic model, one page connecting what you put in to what you hope changes. Funders like it because it shows your thinking.' },
      {
        say: 'Here is the chain, with Work First’s answers.',
        board: {
          title: 'Logic model: Work First',
          lines: [
            'Inputs: staff, a classroom, $90,000 a year',
            'Activities: 8 weeks of training and job coaching',
            'Outputs: 150 adults trained',
            'Outcomes: 60 hired and still working after 6 months',
            'Impact: more than those would have found alone',
          ],
        },
      },
      {
        say: 'Outputs are what the program did. Outcomes are what changed for people. Funders care most about outcomes.',
        board: {
          title: 'Outputs and outcomes',
          lines: [
            'Output: people served, hours taught, sessions held',
            'Outcome: jobs held, rent paid, health improved',
            'Outputs show effort. Outcomes show results.',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the measures',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned up measures from Work First’s report. Sort each one: output or outcome.',
          steps: [
            {
              do: 'Read measure one',
              ask: '“150 adults completed training.” Output or outcome?',
              replies: ['Output: it counts what the program did', 'Outcome: it shows people’s lives changed'],
              right: 0,
              why: 'Completions count the program’s work. They do not yet show that anyone got a job or kept one.',
            },
            {
              do: 'Read measure two',
              ask: '“60 participants were still employed six months later.” Output or outcome?',
              replies: ['Output', 'Outcome: it shows a change in people’s lives'],
              right: 1,
              why: 'Holding a job six months later is a change that happened in participants’ lives. That is an outcome.',
            },
            {
              do: 'Read measure three',
              ask: '“We held 40 coaching sessions.” Output or outcome?',
              replies: ['Output: it counts activity', 'Outcome: it proves success'],
              right: 0,
              why: 'Sessions held are effort. Many sessions could have produced nothing, so they are an output.',
            },
            {
              do: 'Read measure four',
              ask: '“Participants’ median hourly pay rose from $0 to $17.” Which concern should a careful reader raise?',
              replies: [
                'Outcome, but no comparison group shows what would have happened anyway',
                'None, since it proves the program worked',
                'It is an output, since it is a number',
              ],
              right: 0,
              why: 'It is an outcome, but jobs may come with time. Without a comparison group, a reader cannot tell how much was the program.',
            },
          ],
          record: 'In your own words: why do funders ask for outcomes and not just outputs?',
          after: 'Outputs show effort. Outcomes show results. A good report gives both, labeled honestly.',
        },
      },
      {
        check: {
          ask: 'A program reports that “300 meals were served.” Is that an output or an outcome?',
          replies: [
            'An outcome, because meals matter',
            'An output, because it counts what the program did',
            'Neither, since it is a number',
            'An impact, since it is large',
          ],
          right: 1,
          why: 'Meals served is the program’s activity. An outcome would be a change for people, such as fewer households reporting that they skipped meals.',
        },
      },
      {
        say: 'Now money. Cost per participant is the budget divided by people served. Cost per result is the budget divided by outcomes.',
        board: {
          title: 'Cost per result',
          lines: [
            'Cost per participant = $90,000 ÷ 150',
            'Cost per hire = $90,000 ÷ 60',
            'Outcome rate = 60 ÷ 150',
            'Compare programs by cost per result',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per participant',
          prompt: 'Work First spent $90,000 and trained 150 adults. What did it spend per participant, in dollars?',
          answer: 600,
          unit: 'dollars',
          hints: [
            'Divide the budget by the number served.',
            '$90,000 ÷ 150.',
          ],
          solution: '$90,000 ÷ 150 = $600 per participant. Cost per participant tells you scale, but it does not tell you what the money bought.',
        },
      },
      {
        solve: {
          title: 'Cost per hire',
          prompt: 'Of the 150 adults, 60 were hired and still working after six months. What did Work First spend per person who kept a job, in dollars?',
          answer: 1500,
          unit: 'dollars',
          hints: [
            'Divide the budget by the results, not by everyone served.',
            '$90,000 ÷ 60.',
          ],
          solution: '$90,000 ÷ 60 = $1,500 per lasting job. The outcome rate was 60 ÷ 150 = 40 percent.',
          after: 'Cost per result is the figure a funder can compare with another program.',
        },
      },
      { say: 'Now be honest about what you do not know. Some of those 60 would have found jobs without Work First. A comparison group would show how many.' },
      {
        check: {
          ask: 'Work First’s director writes, “Our program put 60 people into jobs.” What is the most accurate fix?',
          replies: [
            'Say 150 people got jobs',
            'Delete the sentence entirely',
            'Say 60 participants were employed at six months, and note that we have no comparison group',
            'Say the program is proven',
          ],
          right: 2,
          why: 'The count is real, but “put into jobs” claims a cause. Report the outcome plainly and name the limit.',
        },
      },
      { say: 'A logic model also shows the weak links. Does training lead to jobs only if employers are hiring? Write that assumption on the page.' },
      { say: 'Then pick one or two outcome measures that you can really count, and say when and how you will count them.' },
      { say: 'Cost per result is only a fair comparison between programs that serve similar people. A harder-to-help group costs more per job.' },
      { say: 'Funders also appreciate honest stories about what did not work. A report that shows a lesson learned is more believable than one that is all success.' },
      {
        explain: {
          ask: 'In your own words, what is the difference between an output and an outcome? Use a Work First example.',
          look: ['output', 'outcome', 'did', 'changed', 'job'],
          model: 'An output counts what the program did, like 150 adults trained. An outcome is a change in people’s lives, like 60 still employed after six months.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a job that depends on listening to the public: surveys, public comment, and the ethics of asking people about their lives.' },
    ],
    recap: [
      'A logic model links inputs, activities, outputs, outcomes and impact on one page.',
      'Outputs count what a program did. Outcomes show what changed in people’s lives.',
      'Cost per result is the budget divided by outcomes, and an honest report names its limits, such as no comparison group.',
    ],
    words: [
      { term: 'logic model', means: 'a one-page chain from a program’s inputs to its hoped-for changes' },
      { term: 'output', means: 'what a program did, such as people served or classes held' },
      { term: 'outcome', means: 'a change in people’s lives that the program aims for' },
      { term: 'impact', means: 'the part of an outcome caused by the program, beyond what would have happened anyway' },
      { term: 'cost per result', means: 'the budget divided by the number of outcomes achieved' },
    ],
    homework: {
      deed: 'Draw a logic model for a real local program',
      how: '1. Choose a real program from a local nonprofit or agency, such as a food bank, tutoring group or job center.\n2. Read its website or annual report.\n3. Draw five boxes in a row: inputs, activities, outputs, outcomes, impact. Fill each from what you read.\n4. Mark each number as an output or an outcome, and write one question you would ask the director.',
    },
  },
  {
    id: 'soc201-12',
    title: 'Listening to the public: surveys, testimony, ethics',
    minutes: 13,
    goals: [
      'Rewrite a leading survey question into neutral ones',
      'Estimate a survey’s margin of error from its sample size',
      'Prepare a two-minute public comment and handle people’s data ethically',
    ],
    steps: [
      {
        say: 'Last job in this unit. A city housing office wants to hear from residents. You help run a short survey and prepare for a public meeting.',
        board: {
          title: 'Lesson 12: Listening to the public',
          lines: [
            'Writing fair survey questions',
            'Sample size and margin of error',
            'Public comment, and handling data about people',
          ],
        },
      },
      { say: 'A survey is only as good as its questions. Wording can push people toward one answer without their noticing.' },
      {
        say: 'Three habits of a fair question.',
        board: {
          title: 'Fair survey questions',
          lines: [
            'Neutral: no loaded words or hints of the right answer',
            'One idea per question: no “and” asking for two things',
            'Balanced answers: give each side a fair choice',
            'Plain words: no jargon or abbreviations',
          ],
        },
      },
      {
        check: {
          ask: 'Which survey question is the most neutral?',
          replies: [
            'Don’t you agree that rents are far too high?',
            'How would you describe the cost of housing in your neighborhood?',
            'Do you support the mayor’s failed housing plan?',
            'Wouldn’t you say the city should do more?',
          ],
          right: 1,
          why: 'It names a topic and invites any answer. The others signal a favored answer with “don’t you agree,” “failed” or “wouldn’t you say.”',
        },
      },
      { say: 'Watch for double-barreled questions. “Do you support more housing and lower rents?” asks two things. Someone could say yes to one and no to the other.' },
      { say: 'Answer choices need care too. A balanced scale runs from very affordable to very unaffordable, with a middle option when it fits.' },
      { say: 'Next, how many people to ask. A random sample of n people gives a margin of error of about one divided by the square root of n.' },
      {
        say: 'That is a rough rule, but a good one for answers near half.',
        board: {
          title: 'Margin of error, rule of thumb',
          lines: [
            'Margin ≈ 1 ÷ √n',
            'n = 100: 1 ÷ 10 = 0.10, or 10 points',
            'n = 400: 1 ÷ 20 = 0.05, or 5 points',
            'Four times the people halves the margin',
          ],
        },
      },
      {
        solve: {
          title: 'Margin for 400 responses',
          prompt: 'A random survey gets 400 responses. Using margin ≈ 1 ÷ √n, what is the margin of error, in percentage points?',
          answer: 5,
          unit: 'points',
          hints: [
            'The square root of 400 is 20.',
            '1 ÷ 20 = 0.05.',
          ],
          solution: '√400 = 20. 1 ÷ 20 = 0.05, which is 5 percentage points. A result of 52 percent then means about 47 to 57 percent.',
        },
      },
      {
        solve: {
          title: 'How many to get a smaller margin?',
          prompt: 'The housing office wants a margin of about 2.5 points. Using the same rule, how many random responses does it need?',
          answer: 1600,
          unit: 'responses',
          hints: [
            'Margin 0.025 = 1 ÷ √n, so √n = 1 ÷ 0.025.',
            '√n = 40, so n = 40 × 40.',
          ],
          solution: '√n = 1 ÷ 0.025 = 40. So n = 40 × 40 = 1,600. Halving the margin from 5 to 2.5 points needed four times the responses, from 400 to 1,600.',
          after: 'That is why most polls stop near a thousand. A lot more people buys only a little more precision.',
        },
      },
      { say: 'The rule assumes a random sample. A survey only the most upset residents answer can be huge and still wrong, because who answers is biased.' },
      {
        check: {
          ask: 'A website poll gets 5,000 votes, mostly from people angry about a policy. What is wrong with treating it as the public’s view?',
          replies: [
            'Nothing, since 5,000 is a big sample',
            'It was not random, so those who chose to vote may differ from everyone else',
            'Online polls are always wrong',
            'It would be fine if it had 10,000 votes',
          ],
          right: 1,
          why: 'Self-selected samples reflect who felt strongly enough to answer. The size does not fix that, since a margin of error only covers random sampling.',
        },
      },
      { say: 'The other half of the job is public comment: two or three minutes at a council or school board meeting. People remember it when it is organized.' },
      {
        say: 'A simple structure for two minutes.',
        board: {
          title: 'Two-minute public comment',
          lines: [
            'Who you are, and that you are speaking on item X',
            'Your one ask, in a sentence',
            'One fact with its source',
            'One short story or example',
            'Thank them, and repeat the ask',
          ],
        },
      },
      { say: 'Last, ethics. Tell people why you ask, say it is voluntary, keep answers private and never report anything that could single someone out.' },
      {
        code: {
          title: 'Fix the survey question',
          kind: 'write',
          prompt: 'Rewrite this leading, double-barreled item as two neutral questions with a question mark each. Use plain words and no loaded language.',
          starter: 'Don’t you agree that the city’s terrible housing costs are hurting families, and that rents should be capped?',
          tests: [
            { name: 'Two questions', count: '\\?', min: 2 },
            { name: 'Asks about housing cost or rent', uses: 'rent|housing|afford', flags: 'i' },
            { name: 'Offers balanced answers or asks for a view', uses: 'support|oppose|affordable|unaffordable|agree|how', flags: 'i' },
            { name: 'No leading words', lacks: 'terrible|hurting|don.t you|isn.t it|obviously|wouldn.t you', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: '20 to 80 words', words: [20, 80] },
          ],
          hints: [
            'Split it. One question about the cost of housing, one about the rent cap.',
            'Give each a balanced scale, such as “very affordable” to “very unaffordable” and support or oppose.',
          ],
          solution: 'How would you describe the cost of housing in your neighborhood: very affordable, somewhat affordable, somewhat unaffordable, or very unaffordable? Do you support, oppose, or neither support nor oppose limiting yearly rent increases?',
          review: 'Each question holds one idea, uses neutral wording, and offers balanced answer choices. No question hints at the favored answer.',
          after: 'Now each question can be answered honestly by someone on either side.',
        },
      },
      { note: { prompt: 'Name one thing you would promise people who answer a survey, and one thing you would never promise.', example: 'Promise: answers stay anonymous. Never promise: that the city will act.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That ends On the Job. In unit four you carry one project from start to finish and keep it.' },
    ],
    recap: [
      'Fair questions are neutral, hold one idea each and offer balanced answers in plain words.',
      'Margin of error is about one over the square root of n, so four times the sample halves it. Only a random sample earns it.',
      'Public comment works with one ask, one sourced fact and one story. Survey people only with consent, privacy and no identifying detail.',
    ],
    words: [
      { term: 'leading question', means: 'a question worded to push the answer toward one side' },
      { term: 'double-barreled', means: 'a question that asks two things at once' },
      { term: 'random sample', means: 'people chosen by chance so each has an equal shot at being asked' },
      { term: 'self-selected', means: 'a sample made of people who chose to respond, which can be biased' },
      { term: 'public comment', means: 'a short time at a public meeting when residents may speak' },
      { term: 'consent', means: 'a person’s informed, voluntary agreement to take part' },
    ],
    homework: {
      deed: 'Write a five-question neutral survey and a two-minute comment',
      how: '1. Pick a local issue, such as bus service, park hours or housing.\n2. Write five neutral, one-idea questions with balanced answers.\n3. If you wish, ask three adults who agree to answer. Do not record names.\n4. Write a two-minute public comment on the issue using the five-part structure. You need not deliver it.',
      link: 'https://www.pewresearch.org/',
    },
  },
  {
    id: 'soc201-13',
    title: 'Your project, step one: plan a neighborhood fact sheet',
    minutes: 12,
    goals: [
      'Turn a broad worry into a narrow question you can answer with data',
      'Choose a place, a reader and the numbers you will need',
      'Plan four sittings that end with a fact sheet sent to a real person',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one project from start to finish. It is yours to keep, and it is real.',
        board: {
          title: 'Lesson 13: Plan the project',
          lines: [
            'The project: a two-page fact sheet on rent burden',
            'A narrow, answerable question',
            'A place, a reader and your numbers',
          ],
        },
      },
      { say: 'The project: a two-page fact sheet on housing costs in your own county, with data, a chart and one evidence-backed option, sent to a real person.' },
      {
        say: 'Four sittings, one step each. Each lesson ends with homework that is that step, done in real life.',
        board: {
          title: 'The four steps',
          lines: [
            '13: Plan it, with a question, a reader and a source list',
            '14: Do it: gather numbers and build a chart',
            '15: Check and improve it',
            '16: Finish it and send it, and put it on a résumé',
          ],
        },
      },
      { say: 'Start with the question. “Housing is expensive” is a worry, not a question. A worry cannot be answered. A question can.' },
      {
        say: 'A good project question has four traits.',
        board: {
          title: 'A good question',
          lines: [
            'Narrow: one place, one group, one measure',
            'Answerable: public data exist for it',
            'Fair: it does not assume the answer',
            'Useful: someone could act on the result',
          ],
        },
      },
      {
        lab: {
          title: 'Narrow the question',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has left cards on it with project questions. Pick the better version each time.',
          steps: [
            {
              do: 'Read pair one',
              ask: 'Which is the stronger question?',
              replies: [
                'Why is housing so unfair in America?',
                'What share of renters in Example County spend 30 percent or more of income on rent?',
              ],
              right: 1,
              why: 'The second names a place, a group and a measure, and public data answer it. The first is too wide and assumes the answer.',
            },
            {
              do: 'Read pair two',
              ask: 'Which is more answerable with free public data?',
              replies: [
                'How has the median rent in our county changed in the last five years?',
                'Do landlords care about tenants?',
              ],
              right: 0,
              why: 'Median rent is published by place and year. “Care” cannot be measured with a table, so it needs a different project.',
            },
            {
              do: 'Read pair three',
              ask: 'Which is fairer?',
              replies: [
                'Why are greedy landlords pushing families out?',
                'What do studies find about the effects of rent limits on tenants and on new building?',
              ],
              right: 1,
              why: 'The first assumes a villain and a cause. The second leaves room for evidence on both sides.',
            },
          ],
          record: 'In your own words: write your own project question using the four traits.',
          after: 'Keep that question handy. It decides every choice from here on.',
        },
      },
      { say: 'Next, your place. A county is a good size because the Census publishes a lot about it. A small town works too, with bigger margins of error.' },
      { say: 'Your reader decides what goes on the page. A council member wants a number and an option. A teacher wants evidence. A neighbor wants plain words.' },
      {
        say: 'List the numbers you will need before you start, so you do not wander.',
        board: {
          title: 'Numbers to find',
          lines: [
            'Renter households, and the share cost-burdened',
            'Median gross rent and median household income',
            'The same measures for your state, to compare',
            'The year and margin of error of every figure',
          ],
        },
      },
      {
        check: {
          ask: 'You want to know whether your county is unusually burdened. Which comparison do you need?',
          replies: [
            'Only your county’s number',
            'Your county’s share next to the state’s and the nation’s',
            'Your county’s count of renters',
            'The rent of your own apartment',
          ],
          right: 1,
          why: 'A number means little alone. Setting it beside the state and the nation shows whether the county is typical. Use rates, not counts.',
        },
      },
      { say: 'A project this size is not a thesis. It is a small, solid piece of work you can finish in four sittings of homework.' },
      { say: 'Choose where your evidence will come from. Census data for numbers, HUD data for rents, and research summaries for what has worked elsewhere.' },
      { say: 'Write each source down as you go, with its address, the year and the date you looked. You will thank yourself in step three.' },
      {
        check: {
          ask: 'Which source is best for a program’s effects, such as what rent vouchers did?',
          replies: [
            'A slogan on a campaign flyer',
            'A viral social media post',
            'A research summary that describes the study design and its comparison group',
            'A single story from one family',
          ],
          right: 2,
          why: 'A research summary shows how the effect was measured. A single story can move you but cannot show an effect on average.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your project brief in 4 to 8 sentences: your question, your place, your reader, three numbers you will find, and one source you will use and when you will finish.',
          starter: 'I will look at social problems.',
          tests: [
            { name: 'Asks a question', uses: '\\?', flags: 'i' },
            { name: 'Names a place', uses: 'county|city|town|neighborhood', flags: 'i' },
            { name: 'Names a reader', uses: 'reader|audience|council|teacher|neighbor|member|office', flags: 'i' },
            { name: 'Names a data source', uses: 'Census|HUD|ACS|QuickFacts', flags: 'i' },
            { name: 'Sets a time', uses: 'week|Friday|Sunday|by |deadline|sitting', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Open with the question, such as what share of renter households in your county are cost-burdened.',
            'Then your reader, three numbers (burden share, median rent, median income), a source such as Census QuickFacts or the ACS, and a finish date.',
          ],
          solution: 'My question is this: what share of renter households in Example County spend 30 percent or more of income on rent, and how does that compare with the state? My reader is my county council member, who votes on the housing plan. I will find the burdened share, the median gross rent and the median household income for the county and the state. My source will be the Census Bureau’s American Community Survey through QuickFacts and data.census.gov. I will record the year and margin of every figure. I will finish the data by next Sunday and send the sheet by the end of the month.',
          review: 'A good brief asks one narrow question, names a place and a reader, lists specific numbers and sources, and sets a time to finish.',
          after: 'That brief is your compass. When you get lost in step two, come back to it.',
        },
      },
      { note: { prompt: 'Who is your reader, and what could they do with your sheet? Write one sentence for each.', example: 'My council member could mention it at the housing vote.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you do the work: gather the numbers, put them in a sheet and build one honest chart.' },
    ],
    recap: [
      'A good project question is narrow, answerable with public data, fair and useful to someone.',
      'Choose a place and a reader, and list the numbers, the comparison and the sources before you start.',
      'The project runs in four steps: plan, do, check and improve, finish and send.',
    ],
    words: [
      { term: 'project question', means: 'one narrow, answerable, fair question that guides a piece of work' },
      { term: 'audience', means: 'the person you write for, who decides what belongs on the page' },
      { term: 'comparison', means: 'setting your number beside a state or national figure to give it meaning' },
      { term: 'source list', means: 'a record of where each fact came from, with year and address' },
    ],
    homework: {
      deed: 'Write your project brief and pick your county',
      how: '1. Choose your place: a county is best. Find it on Census QuickFacts.\n2. Write your project question using the four traits.\n3. Name your reader and what they could do with the sheet.\n4. List the numbers you will find and the sources. Write the finish date for each of the next three steps.\n5. Pick one policy option to cover, such as rent vouchers, a limit on rent increases or zoning for more homes.\nSave it on one page.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },
  {
    id: 'soc201-14',
    title: 'Your project, step two: gather the numbers and build a chart',
    minutes: 13,
    goals: [
      'Record each number with its year, source and margin',
      'Compute a change and a gap from your own table',
      'Write a chart headline and source line that state the finding fairly',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You open the data and build the heart of the sheet. Keep your brief next to you.',
        board: {
          title: 'Lesson 14: Gather and build',
          lines: [
            'A tidy data table with sources',
            'A change and a gap, computed',
            'One honest chart, headline and source',
          ],
        },
      },
      { say: 'Build your table in a spreadsheet. One row per measure. Columns tell the story of each number.' },
      {
        say: 'Here is a layout that works. Copy it exactly.',
        board: {
          title: 'Your data table, columns',
          lines: [
            'Measure | County | State | Year | Margin',
            'Source name and web address',
            'Date you looked it up',
            'A note: count or rate? median or mean?',
          ],
        },
      },
      { say: 'Fill it from Census QuickFacts and data.census.gov for the figures, and HUD for rents. Copy numbers exactly, then check each against the page.' },
      { say: 'If a figure has a margin of error, write it down now. If it has none, say so. You do not want to hunt for it later.' },
      {
        check: {
          ask: 'Your table has the county’s burdened share but no year. What is the problem?',
          replies: [
            'None, since the latest data are obvious',
            'A reader cannot tell how old the figure is, and a later reader cannot check it',
            'The year only matters for incomes',
            'Years belong in the title only',
          ],
          right: 1,
          why: 'Every figure needs its year and source so it can be checked and compared fairly. A number without a date goes stale quickly.',
        },
      },
      {
        say: 'Now compute two things from your own table: a change over time and a gap.',
        board: {
          title: 'Two calculations',
          lines: [
            'Change: (new − old) ÷ old, as a percent',
            'Gap: one percent change minus another, in points',
            'Always say the period: “over five years”',
          ],
        },
      },
      {
        solve: {
          title: 'A change over time',
          prompt: 'Your county’s median rent was $1,000 five years ago and is $1,150 now. By what percent did it rise?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Change divided by where you started.',
            '$150 ÷ $1,000.',
          ],
          solution: 'Change = $1,150 − $1,000 = $150. $150 ÷ $1,000 = 0.15, so 15 percent. Say the period too: “over five years.”',
        },
      },
      {
        solve: {
          title: 'A gap that matters',
          prompt: 'Over the same five years, the county’s median renter income rose 6 percent. By how many percentage points did rent outpace income?',
          answer: 9,
          unit: 'percentage points',
          hints: [
            'Compare the two percent changes by subtracting.',
            '15 minus 6.',
          ],
          solution: '15 percent minus 6 percent = 9 percentage points. Rent grew faster than income, which helps explain a rising burden. Say “outpaced,” not “caused.”',
          after: 'That gap is your fair headline. It says what the numbers show and no more.',
        },
      },
      { say: 'Now the chart. A good chart is simple: bars, one message, labeled in plain words.' },
      {
        say: 'Four rules keep a chart honest.',
        board: {
          title: 'An honest chart',
          lines: [
            'Bars start at zero, never cut off',
            'Title says the finding, not just the topic',
            'Label the bars and the units',
            'Add a source line and year under it',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart’s axis starts at 40 percent, so a 45 and 50 look like a huge gap. What is wrong?',
          replies: [
            'Nothing, it shows detail',
            'The bars are the wrong color',
            'A cut-off axis exaggerates a small difference and misleads readers',
            'Bar charts cannot show percentages',
          ],
          right: 2,
          why: 'Bars show size by length, so a cut-off axis tricks the eye. Start at zero, or use a different kind of chart for small differences.',
        },
      },
      { say: 'Keep the chart small. One message per chart. If you have a second message, make a second chart.' },
      { say: 'Choose your chart: three bars would do, your county, the state and the nation, for the share of renters who are cost-burdened.' },
      { say: 'You can draw it on paper, build it in a spreadsheet, or use a free tool. What matters is the title, labels and source.' },
      {
        code: {
          title: 'Headline and caption',
          kind: 'write',
          prompt: 'Write a chart headline and a caption in 2 to 4 sentences. State the finding with a number, say the comparison, and end with a source line that includes the year.',
          starter: 'Rents are skyrocketing!!',
          tests: [
            { name: 'Gives a number', uses: '\\d', flags: 'i' },
            { name: 'Makes a comparison', uses: 'than|compared|state|nation|average|versus|vs', flags: 'i' },
            { name: 'Has a source line with a year', uses: 'Source.*(19|20)\\d\\d', flags: 'i' },
            { name: 'No loaded words', lacks: 'skyrocket|crisis|!|huge|insane|outrageous', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: '15 to 70 words', words: [15, 70] },
          ],
          hints: [
            'Lead with the number and the place, such as 48 percent of renter households in Example County are cost-burdened.',
            'Add the comparison with the state, then a last line starting with Source and including the year.',
          ],
          solution: 'In Example County, 48 percent of renter households are cost-burdened, compared with 44 percent statewide. Burdened means spending 30 percent or more of income on rent. Source: U.S. Census Bureau, American Community Survey 5-year estimates, 2022.',
          review: 'A good caption states the finding with a figure and a comparison, defines the term, uses neutral words and ends with a source line that includes the year. The county and numbers here are invented for practice. Use your own county and the real year.',
          after: 'Readers will trust that more than any shout. Plain numbers earn belief.',
        },
      },
      { note: { prompt: 'Which number in your table surprised you most, and what would you want to double-check about it?', example: 'The county’s severe burden. I would verify the band I added.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the step many people skip: checking and improving before anyone else sees it.' },
    ],
    recap: [
      'Record every figure with its year, source, margin and kind: count or rate, median or mean.',
      'Compute a change as a percent and a gap in percentage points, and say the period.',
      'An honest chart has bars starting at zero, a finding as its title, clear labels and a source line.',
    ],
    words: [
      { term: 'data table', means: 'a tidy grid with one row per measure and columns for sources and years' },
      { term: 'source line', means: 'the short credit under a chart or table naming where the data came from' },
      { term: 'axis', means: 'the scale along the side of a chart, which must start at zero for bars' },
      { term: 'headline finding', means: 'a title that states what the data show, not just the topic' },
    ],
    homework: {
      deed: 'Build your data table and one chart for your county',
      how: '1. Make a spreadsheet using the column layout from class.\n2. Fill in at least six measures for your county and your state, with year, source and web address.\n3. Compute one change over time and one gap.\n4. Make one bar chart, on paper or in a spreadsheet, with a finding as its title, labels and a source line.\n5. Find one research summary on your chosen option (for example at povertyactionlab.org). Write three sentences: what it did, what the evidence found and how it was measured, and its cost or limits.\nSave or photograph the table, chart and notes.',
      link: 'https://data.census.gov/',
    },
  },
  {
    id: 'soc201-15',
    title: 'Your project, step three: check and improve it',
    minutes: 12,
    goals: [
      'Audit every number on your sheet against its source',
      'Fix the errors that analysts most often make',
      'Get one reader’s reaction and revise',
    ],
    steps: [
      {
        say: 'You have a draft. Now you act as your own toughest critic. The best analysts find their errors before anyone else does.',
        board: {
          title: 'Lesson 15: Check and improve',
          lines: [
            'An audit of every number',
            'The common errors',
            'A reader, and a revision',
          ],
        },
      },
      { say: 'Start with an audit. Go through your sheet one number at a time. For each, open the source again and confirm the figure, the year and the place.' },
      {
        say: 'Mark each number with a tick when it checks out. A number with no tick does not go out.',
        board: {
          title: 'The audit, for each number',
          lines: [
            'Does it match the source exactly?',
            'Right place, right year, right group?',
            'Count or rate, points or percent, stated?',
            'Does it have a margin of error, noted?',
          ],
        },
      },
      { say: 'Next, redo your own arithmetic. Compute each figure a second way, or on a different day. A tired mind repeats the same slip.' },
      {
        solve: {
          title: 'Catch the slip',
          prompt: 'A draft says: “5,400 of 12,000 renter households are cost-burdened, or 54 percent.” What is the correct percent?',
          answer: 45,
          unit: 'percent',
          hints: [
            'Divide 5,400 by 12,000.',
            '54 is what you get by dividing by 10,000.',
          ],
          solution: '5,400 ÷ 12,000 = 0.45, so 45 percent. The draft divided by the wrong number. This kind of slip is common, and it changes the finding.',
        },
      },
      { say: 'Then look at uncertainty. If your estimate has a margin of error, show it, and be careful about claiming differences smaller than the margins.' },
      {
        solve: {
          title: 'The low end of the range',
          prompt: 'Your county’s burdened share is 45 percent, with a margin of error of ±4 points. What is the lowest value the data allow, in percent?',
          answer: 41,
          unit: 'percent',
          hints: [
            'Subtract the margin from the estimate.',
            '45 minus 4.',
          ],
          solution: '45 − 4 = 41 percent. The high end is 49. If the state’s figure were 47, you could not say your county is clearly different.',
        },
      },
      {
        lab: {
          title: 'Spot the error',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned four sentences from draft fact sheets. Each has a flaw. Find it.',
          steps: [
            {
              do: 'Read sentence one',
              ask: '“Our county has 5,000 burdened renters, while the next county has 3,000, so we are worse off.” What is wrong?',
              replies: [
                'It compares counts, but the counties differ in size, so rates are needed',
                'Nothing is wrong',
                'It should name the county',
              ],
              right: 0,
              why: 'A larger county has more of nearly everything. Compare shares of renter households, not raw counts.',
            },
            {
              do: 'Read sentence two',
              ask: '“Rent rose 15 percent, so landlords caused the burden.” What is wrong?',
              replies: [
                'Nothing, since rent is up',
                'It claims a cause the numbers alone cannot show',
                'It should say 15 points',
              ],
              right: 1,
              why: 'Rising rent is part of the picture, but incomes, supply and other factors matter too. Say “rent outpaced income,” not “landlords caused it.”',
            },
            {
              do: 'Read sentence three',
              ask: '“The burden rose from 44 to 46 percent (each ±3).” What is wrong?',
              replies: [
                'The percentages are too small',
                'It should use counts',
                'A 2-point change inside ±3 margins cannot be called a rise',
              ],
              right: 2,
              why: 'The ranges overlap heavily, so the change could be noise. Say “about the same” or “no clear change.”',
            },
            {
              do: 'Read sentence four',
              ask: '“Median rent here is $1,150.” What is missing?',
              replies: [
                'A reason',
                'The year and the source',
                'A larger number',
              ],
              right: 1,
              why: 'Without a year and a source, the figure cannot be checked and may be out of date. Every number needs both.',
            },
          ],
          record: 'In your own words: which of these four errors could be hiding in your own draft?',
          after: 'Those four catch most problems: counts for rates, cause claims, noise as change and missing sources.',
        },
      },
      {
        say: 'Now check fairness. Read your sheet as someone who disagrees with you. Would they say you treated their view fairly?',
        board: {
          title: 'The fairness check',
          lines: [
            'Are loaded words gone?',
            'Is the strongest objection stated?',
            'Are cost and downsides shown?',
            'Is “causes” used only where evidence supports it?',
          ],
        },
      },
      { say: 'If you recommend an option, state its cost and its downsides and the quality of the evidence. A fair sheet shows its limits.' },
      {
        check: {
          ask: 'Your sheet backs one housing option and mentions no downside. What is the best fix?',
          replies: [
            'Leave it, since a clear message persuades',
            'Add the best argument against it and what is still unknown about its effects',
            'Remove all evidence',
            'Add stronger words',
          ],
          right: 1,
          why: 'A fair sheet gives the strongest objection and admits uncertainty. Readers trust a document that shows both.',
        },
      },
      {
        check: {
          ask: 'You change one figure after your audit. What should you do next?',
          replies: [
            'Nothing, the rest must be fine',
            'Redo every calculation and every sentence that used that figure',
            'Delete the chart',
            'Send it at once',
          ],
          right: 1,
          why: 'A changed number can ripple through percentages, comparisons and headlines. Recheck everything that depended on it.',
        },
      },
      { say: 'Cut what does not help your reader. A third number that adds nothing, or a long caveat, only hides your finding.' },
      { say: 'Reread the title one last time. Does it say what you found, with the place and year?' },
      { say: 'Finally, ask one real reader to look at it. Pick someone who is not in your class. Ask them what is unclear, not whether they like it.' },
      {
        say: 'Use three plain questions for your reader.',
        board: {
          title: 'Ask your reader',
          lines: [
            'What is the main point, in your own words?',
            'What did you not understand?',
            'What would you want to know that is missing?',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words, why is it better to ask a reader what is unclear than whether they like the sheet?',
          look: ['unclear', 'honest', 'fix', 'point', 'feedback'],
          model: 'Asking what is unclear gets specific, usable answers. “Do you like it” invites politeness, so you learn nothing you can fix.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next and last, you finish the sheet, send it to a real person and learn to say what you did.' },
    ],
    recap: [
      'Audit every number against its source for place, year, group and kind, and tick it only when it checks out.',
      'Common slips: counts instead of rates, causes claimed from comparisons, noise called change, and numbers with no source.',
      'Show limits, give the best objection and ask one real reader what is unclear.',
    ],
    words: [
      { term: 'audit', means: 'checking each number on a page against its original source' },
      { term: 'uncertainty', means: 'how far a number could be from the truth, shown by a margin of error' },
      { term: 'noise', means: 'random variation that can look like a real change' },
      { term: 'revision', means: 'a changed version made after checking and feedback' },
    ],
    homework: {
      deed: 'Audit your draft and get one reader’s reaction',
      how: '1. Go through your draft number by number, reopen each source and mark it checked.\n2. Redo each calculation a second way. Correct any slip.\n3. Add the margin of error where one exists. Add the strongest objection to any option you recommend.\n4. Ask one real person the three questions and write down their answers.\n5. Revise your draft once.',
    },
  },
  {
    id: 'soc201-16',
    title: 'Your project, step four: finish it, send it, say it',
    minutes: 12,
    goals: [
      'Assemble a clean two-page fact sheet from your pieces',
      'Send it with a short, clear message to a real person',
      'Describe the project on a résumé and in an interview, honestly',
    ],
    steps: [
      {
        say: 'Last step. You finish the sheet, you send it to someone who matters, and you learn to talk about what you did.',
        board: {
          title: 'Lesson 16: Finish and show',
          lines: [
            'Assemble the two pages',
            'Send it with a short message',
            'Résumé line and interview answer',
          ],
        },
      },
      { say: 'First, the layout. Two pages is plenty. Readers rarely finish more. Put the answer on top and the proof beneath it.' },
      {
        say: 'Here is a layout that works.',
        board: {
          title: 'The two-page sheet',
          lines: [
            'Title that states the finding, with place and year',
            'Three key numbers, large, with the comparison',
            'Your chart, with a source line',
            'One option, its evidence, cost and its limits',
            'Sources and the date, in small type',
          ],
        },
      },
      { say: 'Keep sentences short and put numbers in front. A busy reader should get the point in thirty seconds from the top third of page one.' },
      { say: 'Include what you do not know. “This sheet does not cover home owners” or “the margin of error is ±4” makes you more credible.' },
      {
        check: {
          ask: 'Where should the main finding go on a one-or-two-page fact sheet?',
          replies: [
            'At the end, after the method',
            'At the top, in the title or first lines',
            'In a footnote',
            'Hidden in the chart only',
          ],
          right: 1,
          why: 'Readers decide in seconds whether to continue. Lead with the finding and let the rest support it.',
        },
      },
      { say: 'Then choose a real reader: a council member’s office, a school board, a local nonprofit or your teacher.' },
      { say: 'Send it with a short message. Say who you are, what the sheet is, the single most useful finding and a small ask, such as feedback.' },
      {
        say: 'Keep the message under 100 words, and attach the sheet.',
        board: {
          title: 'The covering message',
          lines: [
            'Who you are, in one line',
            'What you made and why',
            'One finding, with a number',
            'A small ask: “Is this useful? Anything missing?”',
          ],
        },
      },
      {
        check: {
          ask: 'Which closing line is the best small ask in a message to a council office?',
          replies: [
            'Please pass a law about this by next month.',
            'You should be ashamed that this has gone on so long.',
            'I would welcome any correction, or a note on what would make this more useful.',
            'Reply within one hour or I will post this online.',
          ],
          right: 2,
          why: 'A small, polite ask invites a reply. Demands or scolding close doors, and a reader who feels respected is far more likely to answer.',
        },
      },
      { say: 'Now name it for a résumé. A line states what you did, with a tool and a result. “Responsible for research” says nothing. Specifics do.' },
      {
        say: 'Compare two versions.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: “Helped with research on housing.”',
            'Strong: “Wrote a two-page fact sheet on rent burden in',
            'Example County using Census ACS data, a chart and',
            'a sourced policy option, and sent it to the county council.”',
          ],
        },
      },
      {
        code: {
          title: 'Bullet and message',
          kind: 'write',
          prompt: 'In 3 to 6 sentences, write a one-line résumé bullet for your project, then a short note to your reader. Name the data you used, include a real number, and make a small ask.',
          starter: 'Helped with research on housing.',
          tests: [
            { name: 'Names the data used', uses: 'Census|ACS|HUD|American Community Survey', flags: 'i' },
            { name: 'Includes a figure', uses: '\\d', flags: 'i' },
            { name: 'Says what was made', uses: 'fact sheet|two-page|chart|memo|brief', flags: 'i' },
            { name: 'Makes a small ask', uses: 'feedback|correction|useful|welcome|would appreciate|missing', flags: 'i' },
            { name: 'No vague résumé phrases', lacks: 'responsible for|helped with|worked on|various', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with a strong verb, such as wrote or built, then the fact sheet, the place and the data source.',
            'Then a note with who you are, one finding with a number, and a request for feedback or corrections.',
          ],
          solution: 'Wrote a two-page fact sheet on rent burden in Example County using Census American Community Survey data, a chart and a sourced policy option. Hello, I am a student who studied housing costs in our county. I found that 45 percent of renter households spend 30 percent or more of income on rent. The sheet is attached. I would welcome any corrections, or a note on what would make it more useful.',
          review: 'A good answer has a concrete résumé bullet with a verb, the data and the product, and a short note with one finding, a number and a polite ask. Use only your own real county and numbers, never the example’s.',
          after: 'That bullet is honest, specific and checkable, which is what an employer wants to see.',
        },
      },
      { say: 'In an interview, tell it as a short story: the question, what you did, what you found, what you would change. Keep it under two minutes.' },
      {
        say: 'Four beats, and an honest limit at the end.',
        board: {
          title: 'The two-minute story',
          lines: [
            'Question: what I wanted to know and why',
            'Method: data and how I checked them',
            'Finding: one number and what it means',
            'Next time: what I would do differently',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What would you do differently?” Which answer is best?',
          replies: [
            'Nothing. It was perfect.',
            'I would check the margin of error earlier and ask a reader sooner',
            'I would blame the data',
            'I would skip the sources',
          ],
          right: 1,
          why: 'A specific, honest improvement shows judgment. Employers trust people who know their own limits and can learn from them.',
        },
      },
      { say: 'Where next? SOC 203, Social Research Methods, teaches surveys and interviews. Statistics and public policy classes build on this too.' },
      { note: { prompt: 'Write your two-minute story in four short lines: question, method, finding, next time.', example: 'Question: how burdened are renters here? Finding: 45 percent. Next time: check margins sooner.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You have a real piece of work now, one that is yours to keep and show. Well done. Take it into the world.' },
    ],
    recap: [
      'A two-page fact sheet leads with the finding, shows three key numbers and a chart, and ends with its sources and limits.',
      'Send it with a short message that says who you are, one finding with a number, and a polite small ask.',
      'On a résumé, name what you made, the data and the result, and in an interview tell it as question, method, finding and what you would change.',
    ],
    words: [
      { term: 'fact sheet', means: 'a short page or two that gives the key numbers and sources on one topic' },
      { term: 'résumé bullet', means: 'one line naming what you did, with tools and a result' },
      { term: 'small ask', means: 'a modest, polite request, such as feedback, that invites a reply' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show' },
    ],
    homework: {
      deed: 'Finish your fact sheet and send it to a real person',
      how: '1. Assemble the two pages: finding as the title, three key numbers, your chart, one option with its limits, and sources with the date.\n2. Check it one last time against your audit.\n3. Write a short covering message under 100 words with a small ask.\n4. Send it to a real reader: a public contact at your council or school board, a local nonprofit or a teacher.\n5. Write your résumé bullet and keep a copy of the sheet in a folder.',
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
  {
    ask: 'County P has 2,400 people in poverty out of 30,000. County Q has 5,000 out of 100,000. Which statement is correct?',
    replies: [
      'Q is poorer, because it has more people in poverty',
      'P has the higher poverty rate: 8 percent against 5 percent',
      'The two have the same rate',
      'No one can compare counties of different size',
    ],
    right: 1,
    why: '2,400 ÷ 30,000 = 8 percent and 5,000 ÷ 100,000 = 5 percent. Compare places by rate, because a bigger place has more poor people just by being bigger.',
  },
  {
    ask: 'A poverty rate rises from 8% to 10%. Which statement is accurate?',
    replies: [
      'It rose 2 percent, which is 20 points',
      'It rose 8 points',
      'It rose 25 points',
      'It rose 2 percentage points, which is a 25 percent increase',
    ],
    right: 3,
    why: '10 − 8 = 2 percentage points. The percent change is 2 ÷ 8 = 25 percent. Both are true, so say which one you mean.',
  },
  {
    ask: 'A one-bedroom rents for $1,000 a month. What yearly income keeps that rent at 30 percent of income?',
    replies: ['$30,000', '$36,000', '$40,000', '$48,000'],
    right: 2,
    why: 'Yearly rent is $12,000. Divide by 0.30 to get $40,000. Multiplying 1,000 by 12 first matters, because incomes are quoted a year at a time.',
  },
  {
    ask: 'A program says 80% of graduates found work. 50 enrolled, 25 graduated and 20 of those graduates found work. What share of enrollees had a job?',
    replies: ['40 percent', '80 percent', '50 percent', '20 percent'],
    right: 0,
    why: '20 ÷ 50 = 40 percent of everyone who enrolled. The 80 percent is true for graduates, but it leaves out the people who left.',
  },
  {
    ask: 'Which design best shows whether a tutoring program improves grades?',
    replies: [
      'Count how many tutored students improved',
      'Ask tutored students whether they liked it',
      'Compare this year’s grades with last year’s',
      'Compare tutored students with a similar group, chosen by lottery, who were not tutored',
    ],
    right: 3,
    why: 'A comparison group shows what would have happened anyway, and a lottery makes the groups alike on average. The other options cannot separate the program from other changes.',
  },
  {
    ask: 'Screening shows a client appears eligible for a program. What should the caseworker say?',
    replies: [
      'You will definitely be approved',
      'Do not worry, it will be paid next week',
      'You appear to meet the income rule. Here is how to apply, and the agency decides',
      'It is best to wait until you are sure',
    ],
    right: 2,
    why: 'A caseworker screens and helps apply, but the agency makes the decision. Promising approval can mislead a family that is counting on it.',
  },
  {
    ask: 'Which line belongs in a good case note?',
    replies: [
      'Client reported that her hours were cut in March and her rent is two weeks late.',
      'Client seems lazy.',
      'Client is probably lying about her income.',
      'Client will likely not follow through.',
    ],
    right: 0,
    why: 'A case note records what was said and done, with dates and amounts. Labels and guesses about character can harm the client when someone else reads the file.',
  },
  {
    ask: 'A manager asks for a one-page memo on renter burden in the city. Where does the main finding go?',
    replies: [
      'Last, after the method',
      'In the first sentence, with the key numbers',
      'In a footnote',
      'Only in the title',
    ],
    right: 1,
    why: 'A manager has little time. Put the bottom line first, then the evidence with source and year, then the limits and a next step.',
  },
  {
    ask: 'A random survey of 100 people is replaced by one of 400 people. By the rule of thumb, how does the margin of error change?',
    replies: [
      'It gets four times larger',
      'It stays the same',
      'It shrinks to a quarter',
      'It roughly halves, from about 10 points to about 5',
    ],
    right: 3,
    why: 'Margin is about 1 ÷ √n. For 100 that is 10 points and for 400 it is 5. Four times the people halves the margin.',
  },
  {
    ask: 'A draft fact sheet says: “5,400 of 12,000 renter households are burdened, or 54 percent.” What is the correct fix?',
    replies: [
      'Change 12,000 to 10,000',
      'Leave it, because it is close enough',
      'Change it to 45 percent, since 5,400 ÷ 12,000 = 0.45',
      'Change it to 5.4 percent',
    ],
    right: 2,
    why: 'Divide by the right base: 5,400 ÷ 12,000 = 0.45. An audit that redoes each calculation catches slips like this one before a reader does.',
  },
];
