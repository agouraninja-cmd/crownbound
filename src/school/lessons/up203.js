// UP 203 — Housing & Community Development. Professor Linus Hoekstra, the Model City
// (the Sawtooth Studios). Affordability (AMI and cost burden), supply and zoning (the
// missing middle), how tax credits and vouchers pay for affordable homes, and the history
// that drew today's map. Its stations: 0 the demonstration table (a building's money),
// 1 the model city (the blocks, rearranged), 2 the map table (layers of maps; Marco).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'up203-1',
    title: 'Affordability: AMI, cost burden and who is priced out',
    minutes: 12,
    goals: [
      'Find the rent a household at a given share of AMI can afford',
      'Compute a household’s cost burden and say whether it is burdened',
      'Explain why a high rent and an unaffordable rent are not the same thing',
    ],
    steps: [
      {
        say: 'Welcome back to the Model City. Today is housing. I spent years answering one question at city hall: what does affordable actually mean?',
        board: {
          title: 'UP 203 · Lesson 1: Affordability',
          lines: [
            'Affordable is about income, not just price',
            'AMI: area median income',
            'Cost burden: share of income spent on housing',
            'Today: measure it, then map it',
          ],
        },
      },
      { say: 'People say affordable housing and mean cheap housing. The two are different. A $1,000 rent is cheap for one family and impossible for another.' },
      { say: 'Half of U.S. renter households spend more than 30 percent of their income on rent and utilities. That is the problem we are learning to measure.' },
      {
        say: 'So planners measure against income. The yardstick is AMI, area median income: the middle household income of a metro area or county.',
        board: {
          title: 'AMI: area median income',
          lines: [
            'Median: half of households earn more, half earn less',
            'HUD (the federal housing agency) publishes it every year',
            'Set for each metro area or county, and by household size',
            'Programs name their limits as a percent of AMI',
          ],
        },
      },
      { say: 'Housing programs use bands of AMI. Very low income is up to 50 percent of AMI. Low income is up to 80 percent. Extremely low is up to 30 percent.' },
      {
        say: 'The second tool is cost burden. A household is cost burdened when it spends more than 30 percent of its gross income on housing.',
        board: {
          title: 'Cost burden',
          lines: [
            'cost burden = housing cost ÷ gross income',
            'Over 30%: cost burdened',
            'Over 50%: severely cost burdened',
            'Renter: rent + utilities',
            'Owner: mortgage, taxes, insurance, utilities',
          ],
        },
      },
      { say: 'Gross income means before taxes. Housing cost for a renter is rent plus utilities. For an owner it adds mortgage, taxes and insurance.' },
      { say: 'The 30 percent line is a rule of thumb. It is not a law of nature, but it is the line almost every housing program uses, so you need to know it.' },
      {
        say: 'Here is the rule of thumb run backward. If 30 percent of income is the limit, you can find the highest affordable rent for any income.',
        board: {
          title: 'Affordable rent: worked example',
          lines: [
            'AMI = $90,000. Household at 80% of AMI:',
            '0.80 × 90,000 = $72,000 a year',
            '30% of that = 0.30 × 72,000 = $21,600 a year',
            '÷ 12 months = $1,800 a month, rent plus utilities',
          ],
        },
      },
      {
        check: {
          ask: 'A household earns $3,000 a month and pays $1,200 a month for rent and utilities. What is its situation?',
          replies: ['Not burdened: rent is under half of income', 'Burdened: housing takes 40% of income', 'Severely burdened: over 50%'],
          right: 1,
          why: '1,200 ÷ 3,000 = 0.40, or 40 percent. That is over 30 percent, so it is burdened, but under 50 percent, so not severely. The limit is 30, not 50.',
        },
      },
      { say: 'Your turn to run it. Same steps: find the income from the AMI band, take 30 percent, divide by twelve. Do not skip the division. Rent is monthly.' },
      {
        solve: {
          title: 'What rent can a 50%-of-AMI household afford?',
          prompt: 'In a metro area, AMI is $80,000. A household earns 50% of AMI. Using the 30% rule, what is the most it can pay each month for rent and utilities?',
          answer: 1000,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$1,000', '1000 dollars'],
          hints: [
            'First find the household’s income: 50% of $80,000.',
            'Income is $40,000 a year. 30% of that is $12,000 a year. Now divide by 12 months.',
          ],
          solution: '0.50 × 80,000 = $40,000 a year. 0.30 × 40,000 = $12,000 a year. $12,000 ÷ 12 = $1,000 a month.',
          after: 'That is the number a developer uses to set the rent on a unit for households at 50 percent of AMI.',
        },
      },
      {
        lab: {
          title: 'Rent is not the same as burden',
          at: 2,
          intro: 'Come to the map table. Marco has the city’s census tracts up as a glowing map. We are going to stack two layers.',
          steps: [
            {
              do: 'Switch on the median rent layer',
              see: 'The tracts glow brown. The darkest ones, the highest rents, are downtown and on the west side by the river.',
            },
            {
              do: 'Add the median renter income layer',
              see: 'Now the west side is bright: renter incomes are high there. The east tracts are dim. Their rents are middling, but their incomes are the lowest in the city.',
            },
            {
              do: 'Switch to share of renters paying over 30%',
              see: 'The east tracts glow red: about six in ten renters are cost burdened. The expensive west side is pale, with fewer than three in ten.',
            },
            {
              do: 'Read one east-side tract',
              ask: 'Marco points to a tract: median rent $1,000, median renter income $28,800 a year. Is the typical renter burdened?',
              replies: ['No, $1,000 is a modest rent', 'Yes, rent is about 42% of income', 'Yes, but only 30%'],
              right: 1,
              why: '$1,000 × 12 = $12,000 a year. 12,000 ÷ 28,800 = 0.417, about 42 percent. A low rent against a low income still burdens a household.',
            },
          ],
          record: 'In your own words: why does the rent map alone point at the wrong neighborhoods?',
          after: 'Rent tells you what homes cost. Rent against income tells you who is squeezed. Always map both.',
        },
      },
      { say: 'Delphine would say it plainer. Her neighbors do not ask whether the rent is high. They ask whether they can still pay it next year.' },
      {
        check: {
          ask: 'A city wants to help the households most in need. Which limit should it write into a program?',
          replies: ['Rents at or below the city’s median rent', 'Households earning at most 50% of AMI, rent set at 30% of that income', 'Any household that rents'],
          right: 1,
          why: 'Income bands tie help to need, and the rent cap tied to that income keeps the unit affordable to the family it was meant for. A median-rent cap ignores incomes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is cost burden, and why is it a better test of affordability than the rent alone?',
          look: ['income', '30', 'share', 'burden'],
          model: 'Cost burden is the share of a household’s income that goes to housing. Over 30 percent is burdened. It beats rent alone because the same rent is easy for a high earner and crushing for a low earner.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: why the supply of homes is so short, and what the zoning map has to do with it.' },
    ],
    recap: [
      'AMI is the area’s median household income. Programs set their limits as a percent of it.',
      'A household is cost burdened when housing takes more than 30 percent of its income, and severely burdened over 50.',
      'Affordable rent = 30% of income ÷ 12. Rent against income, not rent alone, shows who is priced out.',
    ],
    words: [
      { term: 'AMI', means: 'area median income: the middle household income of a metro area or county' },
      { term: 'cost burdened', means: 'spending more than 30 percent of gross income on housing' },
      { term: 'severely burdened', means: 'spending more than 50 percent of gross income on housing' },
      { term: 'extremely low income', means: 'a household earning up to 30 percent of AMI' },
      { term: 'affordable', means: 'costing no more than 30 percent of the income of the household it is meant for' },
    ],
    homework: {
      deed: 'Work out affordable rent for your own area',
      how: 'Look up the current HUD income limits for your county (search "HUD income limits" and your county). Find the 80 percent and 50 percent limits for a household of one. Then compute 30 percent of each, divided by 12, and compare it to a real rent on a listing site near you. Write down which households could afford it.',
      link: 'https://www.huduser.gov/portal/datasets/il.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'up203-2',
    title: 'Supply, zoning and the missing middle',
    minutes: 13,
    goals: [
      'Explain how limits on building push rents and prices up',
      'Name the rules that restrict supply and the housing types they block',
      'Count how many homes a block holds under different zoning',
    ],
    steps: [
      {
        say: 'Today: why there are not enough homes, and why the rules on the zoning map are part of the reason.',
        board: {
          title: 'UP 203 · Lesson 2: Supply and zoning',
          lines: [
            'Rent is a price: supply meets demand',
            'Zoning can cap how many homes get built',
            'The missing middle: homes between house and tower',
            'Today: count homes on a block',
          ],
        },
      },
      {
        say: 'Start with the plainest idea in economics. When more people want homes than there are homes, people bid against each other, and rents rise.',
        board: {
          title: 'Supply and rent',
          lines: [
            'Demand: people who want a home here',
            'Supply: homes that exist here',
            'Demand up, supply flat: rents rise',
            'More supply: pressure eases, over time',
          ],
        },
      },
      { say: 'Cities are not like other markets, because most of the supply is fixed on a map. You cannot build up a lot where the code allows a single house.' },
      {
        say: 'In many U.S. cities most of the residential land is zoned for detached single-family homes only. Look at what else the code controls.',
        board: {
          title: 'Rules that limit supply',
          lines: [
            'Single-family-only zoning: one home per lot, no more',
            'Minimum lot size: a big lot for each home',
            'Height limits and setbacks: how tall, how far from the lot line',
            'Parking minimums: spaces required for each home',
            'Slow, uncertain review: time costs money',
          ],
        },
      },
      { say: 'Each rule is defended on its own, usually by people who like their street as it is. Together they decide how many homes a city may add.' },
      { say: 'Parking minimums show it well. Two required spaces a unit eat land, and a garage space can cost tens of thousands of dollars. Fewer projects pay.' },
      {
        say: 'Most studies of new market-rate buildings find they slow rent growth nearby. Movers fill the new homes and leave older ones for others.',
        board: {
          title: 'The moving chain',
          lines: [
            'A new building opens; a household moves in',
            'Their old home is now empty for someone else',
            'That someone leaves another empty home behind',
            'Each move eases demand on the older, cheaper homes',
          ],
        },
      },
      {
        check: {
          ask: 'A city requires two parking spaces for every new apartment, on lots too small to hold them. What is the likely result?',
          replies: ['More apartments, since parking attracts renters', 'Fewer apartments built, at higher rents', 'No change, because builders ignore the rule'],
          right: 1,
          why: 'Required parking takes space and money from every project. Some buildings shrink and others are never built, so supply tightens and rents rise.',
        },
      },
      {
        say: 'Now the part I love. Between the detached house and the big apartment tower there is a family of homes that used to be everywhere.',
        board: {
          title: 'The missing middle',
          lines: [
            'Duplex, triplex, fourplex',
            'Townhouses and rowhouses',
            'Courtyard apartments',
            'Accessory dwelling unit (ADU): a small home on a lot',
            'Many were built before the 1940s; zoning made them illegal',
          ],
        },
      },
      { say: 'The architect Daniel Parolek coined the name missing middle. They are missing because most zoning no longer allows them.' },
      { say: 'They look like their neighbors. A fourplex can pass for a large house, and four families live there, not one.' },
      {
        lab: {
          title: 'Rearranging one block',
          at: 1,
          intro: 'Come over to the model city. This block has eight wooden lots, each with one house. Let’s see what the rules do.',
          steps: [
            {
              do: 'Count the homes on the block',
              see: 'Eight lots, eight small wooden houses, one family each: eight homes. Under the current zoning, that is the most this block can ever hold.',
            },
            {
              do: 'Change the rule to allow a fourplex on any lot',
              see: 'Nothing moves yet. A rule change builds nothing by itself. A builder has to see a profit, and the old house has to come down.',
            },
            {
              do: 'Rebuild four lots as fourplexes',
              ask: 'Four lots now hold a fourplex and four keep their house. How many homes are on the block?',
              replies: ['12', '20', '32'],
              right: 1,
              why: 'Four fourplexes make 4 × 4 = 16 homes. The four untouched houses add 4 more. 16 + 4 = 20 homes, from the same eight lots.',
            },
            {
              do: 'Step back and look at the street',
              see: 'The fourplexes are about as tall as the old houses, with a front porch each. From the sidewalk it still looks like a street of houses.',
            },
            {
              do: 'Listen to Delphine’s worry',
              ask: 'Delphine fears more cars on her street. Which response is fair and honest?',
              replies: ['It will not change at all', 'Some more cars, so plan for parking and transit with her', 'Her street is not our concern'],
              right: 1,
              why: 'More homes mean more people and some more cars. Pretending otherwise loses trust. Planning with the neighbors for parking and transit keeps it.',
            },
          ],
          record: 'In your own words: why does changing a zoning rule not, by itself, create a single home?',
          after: 'Zoning sets what is allowed. It is the first step. Money, builders and time still have to follow.',
        },
      },
      {
        solve: {
          title: 'Homes on a block',
          prompt: 'A block has 12 lots, each holding one single-family house. The city allows a fourplex on any lot. Three lots are rebuilt as fourplexes and the rest stay. How many homes are on the block?',
          answer: 21,
          hints: [
            'Three lots become fourplexes: that is 3 × 4 homes. How many lots stay as they are?',
            'Nine lots stay with one home each. Add 9 to the 12 homes in the fourplexes.',
          ],
          solution: '3 fourplexes × 4 homes = 12 homes. The other 12 − 3 = 9 lots keep one home each = 9 homes. 12 + 9 = 21 homes.',
          after: 'Twelve homes became twenty-one with three rebuilt lots. That is the missing middle at work.',
        },
      },
      { say: 'Some places have acted. Minneapolis ended single-family-only zoning citywide. Oregon now requires its larger cities to allow duplexes.' },
      {
        check: {
          ask: 'Which of these is a missing-middle home?',
          replies: ['A 40-story apartment tower', 'A detached house on a large lot', 'A townhouse row or fourplex on a city lot', 'A farmhouse'],
          right: 2,
          why: 'Missing middle means house-scale buildings with several homes: duplexes, fourplexes, townhouses, courtyard apartments. A tower is too big, a single house too small.',
        },
      },
      {
        note: {
          prompt: 'Name one zoning rule on a street you know. What does it allow, and what does it keep out?',
          example: 'Example: minimum lot size of 7,500 sq ft on my street, which keeps out duplexes.',
        },
      },
      { pause: PAUSE },
      { say: 'More supply helps most households. For the poorest it is not enough. For them, someone has to pay. That is next.' },
    ],
    recap: [
      'When homes are scarce, people bid up rents. Rules that cap building keep them scarce.',
      'Single-family-only zoning, lot size, height, parking and slow review all limit supply.',
      'The missing middle is house-scale housing, like duplexes and fourplexes, that zoning made rare.',
      'A rule change allows homes; builders still have to build them.',
    ],
    words: [
      { term: 'supply', means: 'the number of homes available' },
      { term: 'parking minimum', means: 'a rule requiring a set number of parking spaces for each new home' },
      { term: 'missing middle', means: 'house-scale housing between detached houses and big apartment buildings' },
      { term: 'ADU', means: 'accessory dwelling unit: a small separate home on a lot, such as a backyard cottage' },
      { term: 'upzoning', means: 'changing zoning to allow more homes or taller buildings' },
    ],
    homework: {
      deed: 'Find the zoning of your own street',
      how: 'Search for your city’s zoning map online and find your address. Write down the zoning district. Then find the district’s rules: the minimum lot size, the height limit and whether it allows a duplex or an accessory dwelling unit. Note one thing the rules block.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'up203-3',
    title: 'Paying for affordable homes: tax credits and vouchers',
    minutes: 13,
    goals: [
      'Explain how the housing tax credit lets a building charge lower rents',
      'Say how a housing voucher pays a landlord and what the tenant pays',
      'Add up a building’s sources and find its funding gap',
    ],
    steps: [
      {
        say: 'Supply helps most households. For the lowest incomes the market will not build at a rent they can pay. So the public steps in. Today: how.',
        board: {
          title: 'UP 203 · Lesson 3: Paying for it',
          lines: [
            'The gap: cost to build vs. rent a family can pay',
            'Subsidy for buildings: the tax credit',
            'Subsidy for people: the voucher',
            'Today: build a funding stack',
          ],
        },
      },
      { say: 'Do the arithmetic. A new apartment costs, say, $300,000 to build. A family at 40 percent of AMI can pay perhaps $900 a month. Rent cannot carry that.' },
      { say: 'A rule of thumb from my years at city hall: the number the project has to hit is never rent alone. It is rent plus every public dollar behind it.' },
      { say: 'The gap is real money, and someone has to cover it. Governments cover it two ways: they pay for the building, or they pay part of the rent.' },
      {
        say: 'The biggest tool for buildings is the Low-Income Housing Tax Credit, from 1986. It makes up most affordable rental housing built today.',
        board: {
          title: 'The tax credit (LIHTC)',
          lines: [
            'States award credits; developers compete for them',
            'Investors buy the credits for cash: that is equity',
            'Equity means a smaller loan, so lower rents work',
            'Credits are taken over 10 years',
            'Homes must stay income-limited for 15 years at least',
          ],
        },
      },
      { say: 'A tax credit cuts what someone owes the IRS dollar for dollar. Developers do not owe much tax, so they sell the credits to investors, often banks.' },
      { say: 'The investor pays cash up front for the credits and the developer builds with it. The investor gets the tax savings and the building stays affordable.' },
      { say: 'There are two sizes. The 9 percent credit is competitive and covers about 70 percent of the eligible cost. The 4 percent credit covers about 30.' },
      {
        say: 'The rule: 20 percent of units at 50 percent of AMI or less, or 40 percent at 60 percent or less. Rent is capped at 30 percent of that income.',
        board: {
          title: 'LIHTC rent limit: worked example',
          lines: [
            'AMI = $90,000. Unit set aside for 60% of AMI:',
            '0.60 × 90,000 = $54,000 a year',
            '30% of that = $16,200 a year',
            '÷ 12 = $1,350 a month: the highest rent allowed',
          ],
        },
      },
      {
        check: {
          ask: 'A developer sells tax credits to an investor for $7 million and uses the cash to build. Why does that let the building charge lower rents?',
          replies: ['The investor pays the tenants’ rent', 'Less must be borrowed, so there is less debt to repay from rent', 'The credits raise the building’s property value'],
          right: 1,
          why: 'The equity replaces borrowed money. Less debt means smaller payments, so the rent no longer has to cover them. The investor’s return comes from taxes, not from tenants.',
        },
      },
      {
        say: 'Now the tool for people: the Housing Choice Voucher. It helps a family rent on the regular market. HUD pays; a local housing agency runs it.',
        board: {
          title: 'The housing voucher',
          lines: [
            'Family finds a home from a willing landlord',
            'Family pays about 30% of its adjusted income',
            'The agency pays the landlord the rest, up to a limit',
            'The limit is the payment standard for the area',
            'Only about 1 in 4 eligible families get any help',
          ],
        },
      },
      { say: 'A voucher can help a family move to better schools or jobs if a landlord accepts it. Some states require that; check yours.' },
      { say: 'The last line matters. Housing aid is not an entitlement. Congress funds a set number of vouchers, so waiting lists are long and often closed.' },
      {
        solve: {
          title: 'What the voucher pays',
          prompt: 'A family’s income is $24,000 a year. It rents an apartment for $1,300 a month, within the area’s payment standard. It pays 30% of its income toward rent. How much does the voucher pay the landlord each month?',
          answer: 700,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$700'],
          hints: [
            'The family’s share: 30% of $24,000 a year, divided by 12 months.',
            'The family pays $600 a month. The voucher covers the rest of the $1,300.',
          ],
          solution: '0.30 × 24,000 = $7,200 a year, so $7,200 ÷ 12 = $600 a month from the family. The voucher pays $1,300 − $600 = $700 a month.',
          after: 'The landlord gets full rent. The family pays what it can. The government covers the difference.',
        },
      },
      {
        lab: {
          title: 'Stacking the money for a building',
          at: 0,
          intro: 'Come to the demonstration table. We have a 40-unit building to fund. Real projects are built from a stack of sources like this.',
          steps: [
            {
              do: 'Set out the total cost',
              see: 'A card on the table reads: total development cost $12,000,000, for 40 homes at 30 to 60 percent of AMI.',
            },
            {
              do: 'Add the tax credit equity and the bank loan',
              see: 'Investors will pay $7,000,000 for the 9 percent credits. A bank will lend $2,500,000 against the rents. Two blocks go on the stack.',
            },
            {
              do: 'Add the city’s loan',
              see: 'The city housing trust fund offers $1,500,000. A third block goes on. The stack is still shorter than the $12,000,000 card.',
            },
            {
              do: 'Measure the gap',
              ask: 'What is the funding gap that still has to be found?',
              replies: ['$500,000', '$1,000,000', '$2,500,000', '$7,000,000'],
              right: 1,
              why: '7,000,000 + 2,500,000 + 1,500,000 = 11,000,000. Subtract that from 12,000,000 and $1,000,000 is left. Developers apply to a county or state for gap funds.',
            },
          ],
          record: 'In your own words: why does an affordable building usually have four or five sources of money, not one?',
          after: 'Packaging all these sources takes years. That is why affordable homes cost so much time as well as money.',
        },
      },
      {
        check: {
          ask: 'A family needs help paying rent in the building it already lives in, today. Which tool fits?',
          replies: ['A tax credit for a new building', 'A housing voucher, if one is available', 'A rezoning'],
          right: 1,
          why: 'A voucher follows the person and pays toward rent where they live now. Tax credits and rezoning make new homes, which takes years.',
        },
      },
      {
        note: {
          prompt: 'Which would you fund first with a fixed budget: new buildings or more vouchers? Give one reason.',
        },
      },
      { pause: PAUSE },
      { say: 'Tools for buildings, tools for people. Real cities use both.' },
      { say: 'Next, the history behind who needs the help, and where they live.' },
    ],
    recap: [
      'The market will not build at rents the lowest incomes can pay, so public money covers the gap.',
      'The tax credit sells to investors for equity, so less debt and lower rents. Units stay income-limited for at least 15 years.',
      'A voucher pays the landlord the rent minus about 30 percent of the tenant’s income, within the area’s limit.',
      'A building is funded by a stack of sources. Add them up and find the gap.',
    ],
    words: [
      { term: 'LIHTC', means: 'Low-Income Housing Tax Credit: the federal credit that finances most affordable rental buildings' },
      { term: 'equity', means: 'money put into a project that is not borrowed and not repaid by rents' },
      { term: 'voucher', means: 'a subsidy that pays a landlord the part of the rent a tenant’s income cannot cover' },
      { term: 'payment standard', means: 'the most a voucher will count as rent in an area' },
      { term: 'funding gap', means: 'the part of a project’s cost not yet covered by sources' },
    ],
    homework: {
      deed: 'Look up one affordable building and its funding',
      how: 'Find an affordable apartment building in your area, perhaps through your city or county housing department’s website. Read what it says about its funding: tax credits, a city loan, a state program. List its sources. If your housing agency has a voucher waiting list, find out how long it is.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'up203-4',
    title: 'Redlining, renewal and community development today',
    minutes: 13,
    goals: [
      'Describe how redlining and urban renewal shaped American neighborhoods',
      'Read a historic map against today’s data',
      'Name three tools communities use to build housing and keep it affordable',
    ],
    steps: [
      {
        say: 'The housing map did not draw itself. Today: the decisions of the past century that shaped who lives where, and what communities do about it.',
        board: {
          title: 'UP 203 · Lesson 4: History and today',
          lines: [
            'Redlining: lending drawn on a map',
            'Urban renewal: neighborhoods cleared',
            'The legacy: still visible in today’s data',
            'Community tools that respond',
          ],
        },
      },
      { say: 'Look at the redlining map on the wall. In the 1930s a federal agency, the Home Owners’ Loan Corporation, graded neighborhoods for lending risk.' },
      {
        say: 'Four grades, four colors. The lowest, grade D, was colored red. Those were often the neighborhoods where Black or immigrant families lived.',
        board: {
          title: 'The 1930s grades',
          lines: [
            'A (green): "best"',
            'B (blue): "still desirable"',
            'C (yellow): "declining"',
            'D (red): "hazardous", often because of who lived there',
            'Loans dried up inside the red lines',
          ],
        },
      },
      { say: 'Federal insurance of mortgages followed similar logic. Banks and insurers treated whole neighborhoods as bad risks and refused to lend there.' },
      { say: 'Private rules did their part too. Deeds carried racial covenants, bans on selling to certain buyers. In 1948 the Supreme Court barred enforcing them.' },
      { say: 'The Fair Housing Act of 1968 outlawed discrimination in selling and renting homes. But by then the lines had set into the map.' },
      {
        say: 'Then came urban renewal. After the 1949 Housing Act, cities used federal money to clear blighted areas, and highways were cut through many.',
        board: {
          title: 'Urban renewal and the highways',
          lines: [
            'Housing Act of 1949: money to clear "slums"',
            'Federal highway law of 1956: urban freeways',
            'Many cleared areas were Black neighborhoods',
            'Residents lost homes; often too little was built back',
          ],
        },
      },
      {
        check: {
          ask: 'A bank in 1940 refuses a loan to a family in a grade-D neighborhood, whatever the family’s own income. What is this practice called?',
          replies: ['Zoning', 'Urban renewal', 'Redlining', 'Inclusionary housing'],
          right: 2,
          why: 'Redlining is withholding loans from whole neighborhoods based on a map, not on the borrower. Zoning governs land use, and urban renewal is about clearing land.',
        },
      },
      {
        lab: {
          title: 'The old map under today’s map',
          at: 2,
          intro: 'Back to Marco’s map table. We are going to lay the 1930s grades under a map of today, tract by tract.',
          steps: [
            {
              do: 'Switch on the 1930s grades',
              see: 'The old map shows as colored patches. The red patches sit near the old factories and the river, around the downtown core.',
            },
            {
              do: 'Add today’s median household income',
              see: 'Incomes are lowest in most of the old red patches and highest in the old green ones. The line between them is still visible on the screen.',
            },
            {
              do: 'Add tree canopy and summer temperature',
              see: 'The old red patches have the fewest trees and run several degrees hotter on a summer afternoon. Researchers have found this pattern in many cities.',
            },
            {
              do: 'Think about cause',
              ask: 'What does the match between the old map and today’s data show?',
              replies: ['It proves the old maps were correct', 'Past decisions shaped investment, and the effects persist', 'It is a coincidence'],
              right: 1,
              why: 'Where lending and investment were cut off, homes and streets got less money for decades. That is a cause. The old grades did not describe the future; they helped make it.',
            },
          ],
          record: 'In your own words: how can a map drawn in the 1930s still show up in today’s data?',
          after: 'Marco’s rule: when a pattern lines up too neatly, ask what decision drew the line.',
        },
      },
      { say: 'That is why housing and community development go together. It is not only about buildings. It is about reinvesting where investment was withheld.' },
      {
        say: 'The tools, then. A community land trust owns the land and sells the home on it, so the price stays affordable for the next buyer too.',
        board: {
          title: 'Community tools',
          lines: [
            'Community land trust: owns land, caps resale price',
            'Community development corporation (CDC): local builder',
            'Inclusionary housing: affordable units in new buildings',
            'Tenant protections: notice, limits on sudden hikes',
          ],
        },
      },
      { say: 'Community development corporations are local nonprofits that build and run affordable homes, shops and services, led by neighborhood people.' },
      { say: 'Cities can also require affordable units in new buildings, called inclusionary housing. Or protect tenants from sudden eviction and fast rent hikes.' },
      {
        solve: {
          title: 'Measuring a squeeze',
          prompt: 'In a neighborhood near a new transit stop, the median rent rose from $900 to $1,350 in five years. By what percent did it rise?',
          answer: 50,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['50%'],
          hints: [
            'Percent change is the change divided by the starting rent, times 100.',
            'The change is $450. Divide 450 by 900.',
          ],
          solution: '1,350 − 900 = $450 increase. 450 ÷ 900 = 0.50, which is 50 percent.',
          after: 'Fifty percent in five years. When rents move like that, families who built the neighborhood can be priced out of it.',
        },
      },
      {
        check: {
          ask: 'A neighborhood fears new investment will push its families out. Which tool keeps homes affordable for the long run?',
          replies: ['A community land trust', 'Letting rents rise freely', 'Lifting every height limit'],
          right: 0,
          why: 'A land trust owns the land permanently and caps what a home resells for, so the price stays low for each later buyer. The others do nothing to hold prices down.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did redlining and urban renewal help shape the neighborhoods we have now?',
          look: ['loans', 'investment', 'neighborhood', 'map'],
          model: 'Redlining cut off loans to neighborhoods marked as risky, so they got less investment for decades. Urban renewal and highways cleared many of the same neighborhoods. The effects still show in income, trees and housing quality.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the series so far. Who can afford a home, why too few exist, how public money fills the gap, and why the map looks as it does. Go and see it.' },
    ],
    recap: [
      'In the 1930s a federal agency graded neighborhoods, and loans stopped in the red ones. Redlining was outlawed in 1968.',
      'Urban renewal and highways cleared many Black neighborhoods, often without rebuilding the homes lost.',
      'Old lines still show in income, trees and heat. Past decisions explain today’s map.',
      'Community land trusts, community development corporations and inclusionary housing are tools to rebuild and keep homes affordable.',
    ],
    words: [
      { term: 'redlining', means: 'denying loans and insurance to whole neighborhoods because of a map, often by race' },
      { term: 'urban renewal', means: 'federal programs that cleared neighborhoods called blighted and rebuilt them' },
      { term: 'racial covenant', means: 'a clause in a deed banning sale to buyers of a given race' },
      { term: 'community land trust', means: 'a nonprofit that owns land and sells the homes on it at capped prices' },
      { term: 'inclusionary housing', means: 'a rule requiring some affordable units in new buildings' },
      { term: 'displacement', means: 'being forced out of a home or neighborhood, often by rising costs' },
    ],
    homework: {
      deed: 'Look up the redlining map of a city you know',
      how: 'Open the Mapping Inequality project from the University of Richmond, find a city you know, and look at its 1930s grades. Pick one grade-D area. Look up its median income and tree cover today, using your city’s open data or the Census site. Write three sentences on what you see.',
      link: 'https://dsl.richmond.edu/panorama/redlining/',
    },
  },
];

export const EXAM = [
  {
    ask: 'In a metro area with AMI of $70,000, what is the highest affordable monthly rent for a household at 60% of AMI, by the 30% rule?',
    replies: ['$1,050', '$1,400', '$1,750', '$2,100'],
    right: 0,
    why: '0.60 × 70,000 = $42,000 a year. 30% of that is $12,600 a year, divided by 12 is $1,050 a month, rent plus utilities.',
  },
  {
    ask: 'A household earns $2,000 a month and pays $1,100 for rent and utilities. What is its cost burden?',
    replies: ['30 percent, so not burdened', '45 percent, burdened but not severely', '55 percent, severely burdened', '110 percent'],
    right: 2,
    why: '1,100 ÷ 2,000 = 0.55, or 55 percent. That is over 50 percent, so the household is severely burdened.',
  },
  {
    ask: 'Why is a map of median rents a poor way to find where affordability is the biggest problem?',
    replies: ['Rents are never collected', 'It ignores what households earn', 'Rents do not vary by neighborhood', 'It leaves out landlords'],
    right: 1,
    why: 'Affordability compares cost with income. A high rent in a rich tract may burden no one, while a modest rent in a poor tract may burden most renters.',
  },
  {
    ask: 'Which pair of rules most clearly cuts the number of homes a lot can hold?',
    replies: ['Sidewalk widths and street trees', 'Single-family-only zoning and parking minimums', 'Building permit fees paid online', 'Historic plaques'],
    right: 1,
    why: 'Single-family-only zoning allows one home per lot, and parking minimums take land and money from each project. Both directly reduce how many homes get built.',
  },
  {
    ask: 'Eight lots hold one house each. Allowed a fourplex on any lot, builders rebuild five. How many homes now stand?',
    replies: ['13', '20', '23', '40'],
    right: 2,
    why: 'Five fourplexes make 20 homes. The other three lots keep one house each, 3 more. 20 + 3 = 23 homes.',
  },
  {
    ask: 'Which is a missing-middle building?',
    replies: ['A 30-story tower', 'A courtyard apartment of eight homes in house-sized buildings', 'A large detached house', 'A shopping mall'],
    right: 1,
    why: 'Missing middle means house-scale buildings that hold several homes, such as duplexes, fourplexes, townhouses and courtyard apartments.',
  },
  {
    ask: 'How does the tax credit help an affordable building charge lower rents?',
    replies: ['It lets the landlord skip paying taxes forever', 'Investors pay cash for the credits, replacing debt that rents would have to repay', 'It makes tenants pay less than their share', 'It pays tenants directly'],
    right: 1,
    why: 'The credit is sold for equity, which means a smaller loan and lower debt payments. Rents then do not need to cover as much.',
  },
  {
    ask: 'A voucher family earns $18,000 a year and pays 30% toward a $1,100 rent that is within the payment standard. What does the voucher pay each month?',
    replies: ['$350', '$450', '$650', '$1,100'],
    right: 2,
    why: '0.30 × 18,000 = $5,400 a year, or $450 a month from the family. The voucher pays $1,100 − $450 = $650 a month.',
  },
  {
    ask: 'What did the Fair Housing Act of 1968 do?',
    replies: ['It outlawed discrimination in the sale and rental of homes', 'It created the tax credit', 'It cleared neighborhoods for highways', 'It set rents in every city'],
    right: 0,
    why: 'The Fair Housing Act made it illegal to discriminate in selling or renting housing. The tax credit came in 1986, and urban renewal and highways came before and during the same era.',
  },
  {
    ask: 'A neighborhood wants homes to stay affordable to every later buyer, not just the first. Which tool fits?',
    replies: ['A parking minimum', 'A community land trust', 'A bigger minimum lot size', 'Removing tenant protections'],
    right: 1,
    why: 'A community land trust keeps the land and caps the resale price of the home on it, so each later buyer also gets an affordable price.',
  },
];
