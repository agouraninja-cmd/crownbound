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
          replies: ['Not burdened: rent is under half of income', 'Severely burdened: over 50%', 'Burdened: housing takes 40% of income'],
          right: 2,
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
              replies: ['Yes, rent is about 42% of income', 'No, $1,000 is a modest rent', 'Yes, but only 30%'],
              right: 0,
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
        say: 'Many careful studies of new market-rate buildings find they slow rent growth nearby. Movers fill new homes and leave older ones for others.',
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
          replies: ['Fewer apartments built, at higher rents', 'More apartments, since parking attracts renters', 'No change, because builders ignore the rule'],
          right: 0,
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
            'Many were built before the 1940s; zoning made most illegal',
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
              replies: ['Some more cars, so plan for parking and transit with her', 'It will not change at all', 'Her street is not our concern'],
              right: 0,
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
      { say: 'Some places have upzoned. Minneapolis ended single-family-only zoning citywide. Oregon requires its larger cities to allow duplexes.' },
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
        say: 'The biggest tool for buildings is the Low-Income Housing Tax Credit, from 1986. It helps pay for most new affordable rental housing.',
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
      { say: 'A tax credit cuts what someone owes the IRS dollar for dollar. Developers owe little tax, so they sell the credits to investors, often banks.' },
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
          replies: ['The investor pays the tenants’ rent', 'The credits raise the building’s property value', 'Less must be borrowed, so there is less debt to repay from rent'],
          right: 2,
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
            'Only about 1 in 4 eligible families get federal help',
          ],
        },
      },
      { say: 'A voucher can help a family move to better schools or jobs if a landlord accepts it. Some states and cities require that; check yours.' },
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
              replies: ['$500,000', '$2,500,000', '$7,000,000', '$1,000,000'],
              right: 3,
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
      { say: 'Deeds carried racial covenants too, bans on selling to certain buyers. In 1948 the Supreme Court barred courts from enforcing them.' },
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
              why: 'Lenders, insurers and governments withheld money from these areas for decades, and the maps recorded it. The gaps persisted. The practices behind the grades helped make today.',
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

  // ═════════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'up203-5',
    title: 'Affordability, worked: household size and the housing wage',
    minutes: 13,
    goals: [
      'Adjust an income limit for household size and find the rent a unit may charge',
      'Compute the housing wage for a real rent',
      'Catch the four common mistakes in an affordability worksheet',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know AMI and cost burden from lesson one. Today you run them on harder, realistic cases until the numbers come easy.',
        board: {
          title: 'UP 203 · Lesson 5: Affordability, worked',
          lines: [
            'Income limits change with household size',
            'Rent limits include utilities',
            'The housing wage: rent turned into an hourly wage',
            'Today: one worked, one with me, one on your own',
          ],
        },
      },
      { say: 'First, household size. A family of five needs more than a single person, so HUD’s income limits rise with the number of people.' },
      {
        say: 'HUD starts from a four-person limit and scales it. These are the usual shares. The official table is the final word, so always check it.',
        board: {
          title: 'Household size adjustments (HUD)',
          lines: [
            '1 person: 70% of the four-person limit',
            '2 people: 80%    3 people: 90%',
            '4 people: 100% (the base)',
            '5 people: 108%    6 people: 116%',
          ],
        },
      },
      { say: 'Count everyone who lives in the home: the baby, the grandmother, the roommate on the lease. Size is people, not bedrooms.' },
      { say: 'Second, utilities. A program caps gross rent: rent plus a utility allowance. If the tenant pays the power bill, the rent itself must be lower.' },
      {
        say: 'Here is a full case, worked. Read it line by line. Each line is one step you will do yourself in a minute.',
        board: {
          title: 'Worked: a 3-person household at 60% of AMI',
          lines: [
            'Four-person AMI $100,000 × 90% = $90,000 for 3 people',
            '× 60% = $54,000 a year',
            '× 30% ÷ 12 = $1,350 gross rent a month',
            'Tenant pays utilities, allowance $150',
            'Most the landlord may charge: $1,350 − $150 = $1,200',
          ],
        },
      },
      {
        check: {
          ask: 'A one-person household is being placed in a unit. The four-person limit at 50% of AMI is $50,000. What is the one-person limit?',
          replies: ['$50,000', '$35,000', '$40,000', '$70,000'],
          right: 1,
          why: 'One person is 70% of the four-person limit: 0.70 × 50,000 = $35,000. Using the four-person number for one person overstates what that household can pay.',
        },
      },
      { say: 'Programs use the exact figures in HUD’s table, rounded its own way. We use the shares here to practice the logic.' },
      { say: 'Now you do one. Same steps, in the same order: size, then AMI share, then 30 percent, then twelve months, then take off the utilities.' },
      {
        solve: {
          title: 'The rent on a unit for a two-person household',
          prompt: 'Four-person AMI is $80,000. A unit is set aside for a two-person household at 50% of AMI. The tenant pays utilities, with an allowance of $100 a month. Using the 30% rule, what is the most the landlord may charge in rent each month?',
          answer: 700,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$700'],
          hints: [
            'Two people: 80% of $80,000 is $64,000. Then take 50% of that.',
            'Income $32,000. 30% is $9,600 a year, or $800 a month gross. Take off the $100 utility allowance.',
          ],
          solution: '0.80 × 80,000 = $64,000. 0.50 × 64,000 = $32,000. 0.30 × 32,000 = $9,600 a year, ÷ 12 = $800 gross rent. $800 − $100 utilities = $700 rent.',
          after: 'Right. Forget the utility allowance and you overcharge the tenant by a hundred dollars every month.',
        },
      },
      {
        say: 'Third, the housing wage. It turns a rent into the hourly pay a full-time worker needs to afford it. A full-time year is 2,080 hours.',
        board: {
          title: 'The housing wage',
          lines: [
            'Rent × 12 = yearly rent',
            '÷ 0.30 = yearly income needed',
            '÷ 2,080 hours (40 a week × 52 weeks)',
            'Compare with real wages: a cashier, an aide, a cook',
          ],
        },
      },
      { say: 'The National Low Income Housing Coalition publishes this every year in a report called Out of Reach. It is a number that makes people listen.' },
      {
        solve: {
          title: 'The housing wage on your own',
          prompt: 'A modest two-bedroom apartment rents for $1,560 a month, utilities included. What hourly wage must a full-time worker earn to afford it at 30% of income?',
          answer: 30,
          tolerance: 0.1,
          unit: 'dollars an hour',
          accept: ['$30', '$30.00', '30.00'],
          hints: [
            'Yearly rent: 1,560 × 12. Then divide by 0.30 for the income needed.',
            'Income needed is $62,400 a year. Divide by 2,080 hours.',
          ],
          solution: '1,560 × 12 = $18,720 a year. 18,720 ÷ 0.30 = $62,400 a year needed. 62,400 ÷ 2,080 = $30.00 an hour.',
          after: 'Thirty dollars an hour. The federal minimum wage is $7.25. Many states set a higher one; check yours.',
        },
      },
      { say: 'Now the mistakes. In my years reviewing applications, the same four turned up again and again.' },
      {
        lab: {
          title: 'Three worksheets, three mistakes',
          at: 0,
          intro: 'Come to the demonstration table. Three interns each worked out an affordable rent. Each made one mistake. Let’s find them.',
          steps: [
            {
              do: 'Read worksheet A',
              ask: 'A used the family’s take-home pay after taxes. What went wrong?',
              replies: ['Programs use gross income, before taxes', 'Nothing; take-home pay is right', 'A should have used the city’s median rent'],
              right: 0,
              why: 'The 30% rule and HUD limits are set on gross income. Using take-home pay makes the rent too low and the numbers will not match any program.',
            },
            {
              do: 'Read worksheet B',
              see: 'B found 30% of $48,000 and wrote "affordable rent: $14,400." That is a year of rent, written as if it were a month. Nobody pays $14,400 a month.',
            },
            {
              do: 'Read worksheet C',
              ask: 'C used the four-person limit for a single mother with one child. What is the fix?',
              replies: ['Use 80% of the four-person limit', 'Use 70%, since only one adult', 'It is fine as it is'],
              right: 0,
              why: 'Household size counts everyone who lives there, children too. A mother and child are two people: 80% of the four-person limit.',
            },
            {
              do: 'Make a sanity check',
              see: 'You write one line for every worksheet: monthly rent should be about 2.5% of yearly income. $48,000 × 2.5% = $1,200. B’s $14,400 fails at a glance.',
            },
          ],
          record: 'In your own words: what quick check would have caught worksheet B?',
          after: 'Gross income, the right household size, monthly not yearly, utilities included. Four checks, every time.',
        },
      },
      {
        check: {
          ask: 'You compute an affordable rent of $5,400 a month for a family earning $36,000 a year. What should you suspect?',
          replies: ['The family is wealthy', 'You forgot to divide the yearly figure by 12', 'The rule should be 50%, not 30%'],
          right: 1,
          why: '30% of $36,000 is $10,800 a year, or $900 a month. A monthly rent over the family’s monthly income is a sure sign a step was skipped.',
        },
      },
      { say: 'Make the checks a habit. A wrong rent written into a lease is hard to undo, and it is the tenant who pays for the error.' },
      {
        note: {
          prompt: 'Write your own four-line checklist for any affordability number before you hand it to anyone.',
          example: '1. Gross income? 2. Right household size? 3. Monthly? 4. Utilities in?',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Next time we practice the supply side: how many homes a real lot can hold under a real code.' },
    ],
    recap: [
      'Income limits scale with household size: 70% for one person up to 116% for six, from the four-person base.',
      'A program caps gross rent. Take off the utility allowance to find the rent the landlord may charge.',
      'Housing wage = rent × 12 ÷ 0.30 ÷ 2,080 hours.',
      'Check every number: gross income, the right size, monthly, utilities in.',
    ],
    words: [
      { term: 'household size', means: 'everyone who lives in the home, children included' },
      { term: 'gross rent', means: 'rent plus the cost of utilities the tenant pays' },
      { term: 'utility allowance', means: 'the amount a program assumes a tenant pays for utilities each month' },
      { term: 'housing wage', means: 'the hourly pay a full-time worker needs to afford a given rent at 30% of income' },
      { term: 'income limit', means: 'the most a household may earn and still qualify for a program' },
    ],
    homework: {
      deed: 'Compute the housing wage for your county and compare it with real wages',
      how: '1. Open the Out of Reach report from the National Low Income Housing Coalition and find your county’s fair market rent for a two-bedroom.\n2. Work out the housing wage yourself: rent × 12 ÷ 0.30 ÷ 2,080, and see if you match the report.\n3. Find the real hourly pay of two local jobs on a job listing site (for example a home health aide and a line cook).\n4. Write three lines in a document: the housing wage, the two wages, and the gap.',
      link: 'https://nlihc.org/oor',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'up203-6',
    title: 'How many homes fit? Zoning capacity, worked',
    minutes: 13,
    goals: [
      'Find the homes a lot can hold under a floor area limit and a density limit',
      'Pick out the binding rule: the one that allows the fewest homes',
      'Avoid the common mistakes: acres, efficiency and rounding',
    ],
    steps: [
      {
        say: 'In lesson two you counted homes on a block. Now we do it the way a planner or developer does for a real lot, rule by rule.',
        board: {
          title: 'UP 203 · Lesson 6: Zoning capacity',
          lines: [
            'Each rule allows some number of homes',
            'Floor area ratio (FAR): how much floor space',
            'Density: homes per acre',
            'Parking: spaces you must fit',
            'The fewest wins: the binding rule',
          ],
        },
      },
      { say: 'You met floor area ratio in UP 101. FAR times lot area gives the most floor space allowed. FAR 2 on a 10,000 square foot lot is 20,000.' },
      {
        say: 'But floor space is not homes. Halls, stairs, walls and lobbies take room. Only about 80 to 85 percent of a building is space you can rent.',
        board: {
          title: 'Floor area to homes',
          lines: [
            'Allowed floor area = lot area × FAR',
            'Rentable area = floor area × 80–85%',
            'Homes = rentable area ÷ average home size',
            'Average size: mix of studios and family homes',
          ],
        },
      },
      {
        say: 'Density limits work by the acre. An acre is 43,560 square feet. Mixing up acres and square feet is the most common slip in this work.',
        board: {
          title: 'Density limits',
          lines: [
            'Written as dwelling units per acre (du/ac)',
            '1 acre = 43,560 square feet',
            'Homes allowed = lot acres × du/ac',
            'Round DOWN unless your code says otherwise',
          ],
        },
      },
      {
        say: 'Here is a lot worked from both rules. Notice that the two rules give very different answers. Only the lower one can be built.',
        board: {
          title: 'Worked: a 20,000 sq ft lot',
          lines: [
            'FAR 2.0: 40,000 sq ft × 85% = 34,000 rentable',
            '÷ 850 sq ft a home = 40 homes',
            'Density 60 du/ac: 20,000 ÷ 43,560 = 0.459 ac',
            '0.459 × 60 = 27.5, so 27 homes',
            'Binding rule: density. The lot holds 27.',
          ],
        },
      },
      {
        check: {
          ask: 'A lot allows 40 homes by its floor area limit and 27 by its density limit. How many can be built without a variance?',
          replies: ['40', '27', '67', '33'],
          right: 1,
          why: 'A project must meet every rule at once, so the lowest number binds. Here density allows 27. Building 40 would need a variance or a rezoning.',
        },
      },
      { say: 'Now one with me. Same order: floor space, rentable share, homes by size. Then acres, homes by density. Then take the lower.' },
      {
        solve: {
          title: 'The binding rule on a 15,000 sq ft lot',
          prompt: 'A lot is 15,000 square feet. The code allows FAR 1.5 and a density of 40 dwelling units per acre. The building would be 80% rentable space, with homes of 900 square feet. How many homes can be built?',
          answer: 13,
          unit: 'homes',
          hints: [
            'By FAR: 15,000 × 1.5 = 22,500 sq ft, × 80% = 18,000 rentable, ÷ 900 = 20 homes. Now try density.',
            'By density: 15,000 ÷ 43,560 = 0.344 acres, × 40 = 13.8. Round down, then take the lower of the two.',
          ],
          solution: 'FAR: 15,000 × 1.5 = 22,500 sq ft × 0.80 = 18,000 ÷ 900 = 20 homes. Density: 15,000 ÷ 43,560 = 0.344 acres × 40 = 13.8, rounded down to 13. The lower number binds: 13 homes.',
          after: 'Thirteen. The floor area allowed would hold twenty, but the density cap stops it at thirteen.',
        },
      },
      { say: 'Notice what that means for a city council. Raising the FAR on this lot alone would add no homes. The density cap would still stop it.' },
      { say: 'Parking can bind too. On a small lot the required spaces may not fit, and then the parking rule, not the building, decides the count.' },
      {
        lab: {
          title: 'When the parking binds',
          at: 1,
          intro: 'Come to the model city. This corner lot is zoned for 18 homes. Let’s see whether the parking rule lets them be built.',
          steps: [
            {
              do: 'Place the building block',
              see: 'The wooden building fits with room to spare. Three stories, six homes a floor: 18 homes, as the code allows.',
            },
            {
              do: 'Lay out the required parking',
              see: 'The code wants one space per home. A space with its share of the driveway takes about 300 square feet. Only 12 spaces fit behind the building.',
            },
            {
              do: 'Count what can be built',
              ask: 'Each home needs one space and 12 spaces fit. How many homes can be built?',
              replies: ['18', '12', '6', '30'],
              right: 1,
              why: 'Twelve spaces support only twelve homes at one space each. The parking rule binds, and six homes the code allows are lost.',
            },
            {
              do: 'Remove the parking minimum',
              see: 'With parking left to the builder, the full 18 homes go back on the lot, and the builder adds 8 spaces for the tenants who want them.',
            },
          ],
          record: 'In your own words: how can a parking rule decide how many homes a lot holds?',
          after: 'Always test every rule. The one you forget is usually the one that binds.',
        },
      },
      { say: 'Now one on your own, from the parking side. Keep the same habit: work every rule out, then the smallest number wins.' },
      {
        solve: {
          title: 'Parking spaces and homes',
          prompt: 'A lot has room for 30 parking spaces. The code requires 1.5 spaces for each home. Zoning would otherwise allow 24 homes. How many homes can be built?',
          answer: 20,
          unit: 'homes',
          hints: [
            'Divide the spaces that fit by the spaces each home needs.',
            '30 ÷ 1.5 = 20. Compare that with the 24 that zoning allows.',
          ],
          solution: '30 spaces ÷ 1.5 spaces a home = 20 homes. Zoning allows 24, so parking binds: 20 homes.',
        },
      },
      { say: 'Codes change. Many cities have cut parking minimums near transit or dropped them citywide. Check your city’s current code, not an old summary.' },
      {
        check: {
          ask: 'An intern divides a lot’s 0.4 acres by 30 homes per acre and gets 0.013. What went wrong?',
          replies: ['Nothing; the lot holds no homes', 'They divided when they should multiply: 0.4 × 30 = 12', 'They should have used square feet'],
          right: 1,
          why: 'Homes allowed = acres × homes per acre. 0.4 × 30 = 12. A result under one home for a real lot is a sign the step is upside down.',
        },
      },
      { say: 'Most capacity mistakes are small: a missed rule, square feet treated as acres, a home rounded up. Check each one before you report.' },
      {
        explain: {
          ask: 'In your own words: what is the binding rule on a lot, and why must you check every rule to find it?',
          look: ['lowest', 'rule', 'density', 'parking'],
          model: 'Each rule allows some number of homes, and a project must meet them all. So the rule allowing the fewest homes binds. If you skip one, like parking, you may count homes that can never be built.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the tax credit, worked through from a building’s costs to the cash it raises.' },
    ],
    recap: [
      'Homes by FAR = lot area × FAR × rentable share ÷ home size.',
      'Homes by density = lot square feet ÷ 43,560 × units per acre, rounded down.',
      'Parking can bind: spaces that fit ÷ spaces per home.',
      'Work out every rule. The lowest number is what can be built.',
    ],
    words: [
      { term: 'floor area ratio', means: 'the building’s total floor area divided by the lot’s area' },
      { term: 'density limit', means: 'the most homes allowed per acre of land' },
      { term: 'binding rule', means: 'the rule that allows the fewest homes, and so decides the count' },
      { term: 'efficiency', means: 'the share of a building’s floor area that is rentable homes, not halls and stairs' },
      { term: 'zoning capacity', means: 'the number of homes the rules allow on a lot or in an area' },
    ],
    homework: {
      deed: 'Work out the zoning capacity of one real lot near you',
      how: '1. Pick a real lot: a parking lot, a vacant lot or a house near you. Find its area on your county’s property map or parcel viewer (most are free online).\n2. Look up its zoning district and the district’s FAR, density limit and parking rule in your city’s code.\n3. Work out the homes each rule allows and circle the binding one.\n4. Write it up on one page or in a spreadsheet, with your sources.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'up203-7',
    title: 'Tax credit math: from basis to equity',
    minutes: 14,
    goals: [
      'Work out a building’s annual tax credit from its eligible basis',
      'Turn ten years of credits into the equity an investor will pay',
      'Set a tax credit unit’s rent using the bedroom rule and the utility allowance',
    ],
    steps: [
      {
        say: 'In lesson three you saw that investors buy tax credits for cash. Today you work out how much cash, the way a developer’s analyst does.',
        board: {
          title: 'UP 203 · Lesson 7: Tax credit math',
          lines: [
            'Eligible basis: the costs that count',
            'Applicable fraction: the affordable share',
            'Credit rate: 9% or 4% a year, for 10 years',
            'Price: what investors pay for each credit dollar',
          ],
        },
      },
      { say: 'Start with eligible basis. It is the building’s depreciable cost: construction, design, fees. Land is never in it, because land does not wear out.' },
      { say: 'Next, the applicable fraction: the share of units that are income-limited, or the share of floor space, whichever is lower.' },
      { say: 'Then the rate. The law sets the 9 percent credit at no less than 9 percent a year. The 4 percent credit is now fixed at 4 percent.' },
      {
        say: 'Then four lines of arithmetic. Watch the order, because each line feeds the next one.',
        board: {
          title: 'From basis to equity',
          lines: [
            'Qualified basis = eligible basis × applicable fraction',
            'Annual credit = qualified basis × credit rate',
            'Total credits = annual credit × 10 years',
            'Equity = total credits × price per credit dollar',
          ],
        },
      },
      { say: 'In some poorer census tracts and high-cost areas, the eligible basis can be boosted up to 130 percent. That means more credits for the same building.' },
      {
        say: 'Here it is worked. Investors pay less than a dollar for each credit dollar. In recent years, often between 80 and 95 cents. It moves with the market.',
        board: {
          title: 'Worked: a 9% deal',
          lines: [
            'Eligible basis $10,000,000; all units affordable',
            'Qualified basis = $10,000,000 × 100%',
            'Annual credit = × 9% = $900,000',
            'Ten years = $9,000,000 of credits',
            'At $0.88 each: $7,920,000 of equity',
          ],
        },
      },
      {
        check: {
          ask: 'A developer includes $2 million for the land in the eligible basis. What is wrong?',
          replies: ['Nothing; land is a real cost', 'Land is not depreciable, so it is never in eligible basis', 'Land counts only in the 4% credit'],
          right: 1,
          why: 'Eligible basis is depreciable cost, and land does not depreciate. Putting land in would claim credits the law does not give, and the state would catch it.',
        },
      },
      {
        solve: {
          title: 'Equity from a mixed-income building',
          prompt: 'A building’s eligible basis is $8,000,000. 80% of its units are income-limited (and 80% of its floor space). It gets the 9% credit, and investors pay $0.90 per credit dollar. How much equity does it raise?',
          answer: 5184000,
          tolerance: 1000,
          unit: 'dollars',
          accept: ['$5,184,000', '5.184 million'],
          hints: [
            'Qualified basis: $8,000,000 × 80% = $6,400,000. The annual credit is 9% of that.',
            'Annual credit $576,000. Times 10 years is $5,760,000. Times $0.90.',
          ],
          solution: '8,000,000 × 0.80 = $6,400,000 qualified basis. × 0.09 = $576,000 a year. × 10 = $5,760,000 of credits. × 0.90 = $5,184,000 of equity.',
          after: 'Five point two million dollars that no tenant’s rent has to repay. That is the point of the credit.',
        },
      },
      { say: 'Look at the gap: $5.76 million of credits raised $5.18 million. The investor earns its return from that discount and the tax savings.' },
      { say: 'In 2025 Congress raised how many 9 percent credits states may award, starting in 2026, and made the 4 percent credit easier to reach.' },
      {
        say: 'Now the rents. A tax credit rent limit does not depend on who moves in. It assumes 1.5 people for each bedroom, and counts the utilities.',
        board: {
          title: 'Tax credit rent limits',
          lines: [
            'Assumed household: 1.5 people per bedroom',
            'Studio: 1 person · 1 bedroom: 1.5 · 2 bedrooms: 3',
            'Max gross rent = 30% of that size’s limit ÷ 12',
            'Tenant rent = max gross rent − utility allowance',
          ],
        },
      },
      {
        solve: {
          title: 'The rent on a two-bedroom tax credit unit',
          prompt: 'A two-bedroom unit is set aside at 60% of AMI. The 60% income limit for a three-person household is $54,000. The tenant pays utilities, with an allowance of $120 a month. What is the most the tenant can be charged in rent?',
          answer: 1230,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$1,230'],
          hints: [
            'Two bedrooms × 1.5 = 3 people, so use the $54,000 limit. 30% of it, divided by 12.',
            'Max gross rent is $1,350. Take off the $120 allowance.',
          ],
          solution: '2 bedrooms × 1.5 = 3 people. 0.30 × 54,000 = $16,200 a year ÷ 12 = $1,350 gross. $1,350 − $120 = $1,230 a month.',
        },
      },
      { say: 'The rent limit goes with the unit, not the tenant. A single person who qualifies pays the same capped rent in that two-bedroom.' },
      {
        lab: {
          title: 'What moves the equity?',
          at: 0,
          intro: 'Come to the demonstration table. Here is a credit worksheet in wooden blocks, one per line. Let’s change one input at a time and watch.',
          steps: [
            {
              do: 'Raise the credit price from $0.88 to $0.92',
              see: 'On $9,000,000 of credits the equity block grows from $7,920,000 to $8,280,000. Four cents a credit dollar is $360,000 more cash.',
            },
            {
              do: 'Lower the affordable share to 50%',
              ask: 'Half the units are now market rate. What happens to the credits?',
              replies: ['They halve, since qualified basis halves', 'They stay the same', 'They double'],
              right: 0,
              why: 'Qualified basis = eligible basis × applicable fraction. At 50% the qualified basis, the annual credit and the equity are all half as large.',
            },
            {
              do: 'Move the site to a qualifying census tract',
              see: 'The basis boost multiplies eligible basis by 1.3. The credits and the equity grow by 30 percent, with no change to the building.',
            },
          ],
          record: 'In your own words: which input would you fight hardest for if you were the developer, and why?',
          after: 'Price, affordable share, basis boost. Each one moves millions. That is why the details matter so much.',
        },
      },
      {
        check: {
          ask: 'A worksheet shows a 9% credit of $900,000 and an equity of $792,000. What mistake was made?',
          replies: ['The price was too low', 'The ten years were forgotten', 'The land was left out'],
          right: 1,
          why: 'The credit is taken every year for ten years. $900,000 × 10 = $9,000,000, × $0.88 = $7,920,000. The worksheet priced one year of credits only.',
        },
      },
      { say: 'Each state writes its own rules for awarding credits, in a document called the Qualified Allocation Plan. You will read one next unit.' },
      {
        note: {
          prompt: 'Write the four lines from basis to equity in your own words, so you can work one without looking.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last practice lesson: reading a neighborhood’s numbers honestly, with their margins of error.' },
    ],
    recap: [
      'Eligible basis is depreciable cost, never land. Times the applicable fraction gives qualified basis.',
      'Annual credit = qualified basis × 9% or 4%, taken for ten years.',
      'Equity = total credits × the price investors pay per credit dollar.',
      'Rent limits assume 1.5 people a bedroom; take off the utility allowance.',
    ],
    words: [
      { term: 'eligible basis', means: 'a building’s depreciable development cost, which does not include land' },
      { term: 'applicable fraction', means: 'the lower of the affordable share of units and of floor space' },
      { term: 'qualified basis', means: 'eligible basis times the applicable fraction: the base the credit is figured on' },
      { term: 'credit price', means: 'what an investor pays for each dollar of tax credit' },
      { term: 'basis boost', means: 'an increase of up to 30% in eligible basis in certain poorer or high-cost areas' },
    ],
    homework: {
      deed: 'Find one real tax credit award and work out its equity',
      how: '1. Search your state housing finance agency’s website for its latest list of tax credit awards (often called an award list or allocation list).\n2. Pick one project and note its annual credit amount and number of units.\n3. Work out ten years of credits and the equity at $0.85 and at $0.92 a credit dollar.\n4. Write it up in a short spreadsheet or page, with the link to the award list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'up203-8',
    title: 'Reading a neighborhood’s numbers honestly',
    minutes: 13,
    goals: [
      'Use American Community Survey estimates with their margins of error',
      'Compare rents across years in real, inflation-adjusted dollars',
      'Read signs of displacement risk without overclaiming',
    ],
    steps: [
      {
        say: 'Last practice lesson. Every lesson so far used numbers about places. Today: where those numbers come from, and how not to fool yourself with them.',
        board: {
          title: 'UP 203 · Lesson 8: Honest numbers',
          lines: [
            'The source: the American Community Survey (ACS)',
            'Every estimate has a margin of error',
            'Old dollars are not today’s dollars',
            'Data show risk, not proof',
          ],
        },
      },
      { say: 'The Census Bureau’s American Community Survey asks a sample of households about rent, income and more. You can get it free at data.census.gov.' },
      {
        say: 'For small places like a census tract, use the 5-year estimates. They pool five years of answers, so they are steadier.',
        board: {
          title: 'Using ACS estimates',
          lines: [
            'Tracts and small towns: use 5-year estimates',
            'Each estimate comes with a margin of error (MOE)',
            'The Bureau publishes MOEs at 90% confidence',
            'Compare 5-year periods that do not overlap',
          ],
        },
      },
      { say: 'A margin of error is the honest width of the guess. A median rent of $1,200 plus or minus $150 could truly be anything from $1,050 to $1,350.' },
      { say: 'Yearly 1-year estimates exist only for places of 65,000 people or more. A tract only ever gets the 5-year ones.' },
      { say: 'So when two ranges overlap, you cannot say one tract is higher. You can say they are about the same. That one habit will save you embarrassment.' },
      {
        check: {
          ask: 'Tract A’s median rent is $1,210 ± $140. Tract B’s is $1,150 ± $120. What can you honestly say?',
          replies: ['A is clearly higher', 'The two are not clearly different', 'B is clearly higher'],
          right: 1,
          why: 'A could be as low as $1,070 and B as high as $1,270. The ranges overlap a lot, so the data cannot tell them apart. (A formal test agrees here.)',
        },
      },
      {
        say: 'Next, inflation. A dollar in 2013 bought more than a dollar does now. To compare rents across years, first put them in the same year’s dollars.',
        board: {
          title: 'Real change, worked',
          lines: [
            'Rent: $900 (2013) → $1,350 (2023): +50% nominal',
            'Prices (CPI) rose about 30% over those years',
            '$1,350 ÷ 1.30 = $1,038 in 2013 dollars',
            'Real rise: 1,038 ÷ 900 − 1 = about 15%',
          ],
        },
      },
      { say: 'The Bureau of Labor Statistics publishes the Consumer Price Index, the CPI, and has a free inflation calculator. Use it, and say you did.' },
      {
        solve: {
          title: 'Did rents outrun incomes?',
          prompt: 'In one tract, median renter income rose from $30,000 to $36,000 over ten years, and median gross rent rose from $800 to $1,040. By how many percentage points did rent growth beat income growth?',
          answer: 10,
          tolerance: 0.1,
          unit: 'percentage points',
          accept: ['10 points', '10 percentage points'],
          hints: [
            'Income growth: (36,000 − 30,000) ÷ 30,000. Rent growth: (1,040 − 800) ÷ 800.',
            'Income grew 20%. Rent grew 30%. Subtract.',
          ],
          solution: 'Income: 6,000 ÷ 30,000 = 20%. Rent: 240 ÷ 800 = 30%. 30 − 20 = 10 percentage points. Rent outran income, so the typical renter’s burden rose.',
          after: 'When rents beat incomes year after year, cost burden climbs. That is the trend to watch.',
        },
      },
      { say: 'Percentage points, not percent. Thirty percent minus twenty percent is ten points. Mixing the two up is a classic error in reports.' },
      {
        say: 'Researchers who study displacement watch a handful of signals together. No single one is enough on its own.',
        board: {
          title: 'Displacement signals to watch',
          lines: [
            'Many renters, few owners',
            'Rents rising faster than incomes',
            'High and rising cost burden',
            'New investment nearby: a station, a park, big projects',
            'Signals, not proof: confirm with people',
          ],
        },
      },
      {
        lab: {
          title: 'Signs of displacement risk',
          at: 2,
          intro: 'Come to the map table. Marco has stacked four layers that researchers often use to flag displacement risk. Let’s read them carefully.',
          steps: [
            {
              do: 'Switch on the share of renters',
              see: 'Most east-side tracts are over 60% renters. Renters, not owners, are the ones a rising market can push out.',
            },
            {
              do: 'Add rent growth minus income growth',
              see: 'Three east tracts near the new rail station glow orange: rents there rose 15 to 20 points faster than renter incomes over ten years.',
            },
            {
              do: 'Check the margins of error',
              see: 'One of the three has a margin of error almost as large as its change. Marco dims it: the signal there is too weak to claim.',
            },
            {
              do: 'Decide what to say',
              ask: 'What is the honest finding?',
              replies: ['Two tracts show strong signs of risk; go talk to residents', 'Gentrification is proven in all three', 'The data show nothing'],
              right: 0,
              why: 'Indicators flag risk; they do not prove who moved or why. Name the strong signals, set aside the weak one, and confirm on the ground with the people who live there.',
            },
          ],
          record: 'In your own words: why should a map of risk send you to talk to residents rather than end the study?',
          after: 'Numbers tell you where to look. People tell you what is happening.',
        },
      },
      { say: 'Mind your words too. Gentrification and displacement differ. A place can gain new money without pushing anyone out, if homes are protected.' },
      {
        check: {
          ask: 'You compare the ACS 5-year estimates for 2017–2021 and 2019–2023 to show change. What is the problem?',
          replies: ['They share three years, so the change is muddied', 'Nothing; any two periods work', 'The ACS does not report rent'],
          right: 0,
          why: 'Overlapping periods share 2019 to 2021, so much of the data is the same. The Census Bureau advises comparing 5-year periods that do not overlap.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name two ways an honest analyst keeps neighborhood data from misleading people.',
          look: ['margin', 'error', 'inflation', 'overlap'],
          model: 'Report each estimate with its margin of error and do not claim a difference when the ranges overlap. Adjust old dollars for inflation, and compare 5-year periods that do not overlap.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. You can do the math. Next unit, you watch how it is used on the job, case by case, by people paid to do it.' },
    ],
    recap: [
      'Use ACS 5-year estimates for small places, and always carry the margin of error.',
      'When ranges overlap, you cannot claim a difference.',
      'Adjust for inflation before comparing dollars across years, and compare periods that do not overlap.',
      'Indicators flag displacement risk; residents confirm what is happening.',
    ],
    words: [
      { term: 'ACS', means: 'American Community Survey: the Census Bureau’s yearly survey of housing, income and more' },
      { term: 'margin of error', means: 'how far the true value may be from an estimate, at a stated confidence' },
      { term: 'nominal', means: 'in the dollars of the time, not adjusted for inflation' },
      { term: 'real dollars', means: 'dollars adjusted for inflation so different years can be compared' },
      { term: 'CPI', means: 'Consumer Price Index: the government’s measure of changing prices' },
      { term: 'percentage point', means: 'the plain difference between two percents, such as 30% minus 20%' },
    ],
    homework: {
      deed: 'Pull a tract’s median rent with its margin of error and adjust for inflation',
      how: '1. Go to data.census.gov and search "B25064" (median gross rent) for your census tract or town.\n2. Write down the latest 5-year estimate and its margin of error, and the estimate from a 5-year period that does not overlap it.\n3. Put the older rent into today’s dollars with the BLS CPI Inflation Calculator.\n4. Write two honest sentences: the change, and whether the margins let you claim it.',
      link: 'https://data.census.gov/',
    },
  },

  // ═════════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'up203-9',
    title: 'On the job: a housing needs memo for the council',
    minutes: 14,
    goals: [
      'Use HUD’s CHAS data and the ACS to size a city’s housing shortage for its lowest incomes',
      'Count affordable and available homes per 100 households',
      'Write a memo that puts the answer first and names its sources',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are a planner at city hall. On Monday the planning director drops a request on your desk.',
        board: {
          title: 'UP 203 · Lesson 9: The needs memo',
          lines: [
            'The request: "How short are we, and for whom?"',
            'The data: HUD’s CHAS tables and the ACS',
            'The tool: a spreadsheet',
            'The result: a one-page memo by Friday',
          ],
        },
      },
      { say: 'The email reads: "Council wants to know how many homes we are short for our lowest-income renters. One page, by Friday, with sources."' },
      {
        say: 'Your main source is CHAS, special Census tables HUD publishes for free. They sort households by income band, by owner or renter, and by burden.',
        board: {
          title: 'CHAS: what it gives you',
          lines: [
            'Comprehensive Housing Affordability Strategy data',
            'Built by HUD from the ACS, free on huduser.gov',
            'Households by income band: ≤30%, 30–50%, 50–80% of AMI',
            'Homes by the income band they are affordable to',
            'For cities, counties and census tracts',
          ],
        },
      },
      { say: 'Pick your city on the CHAS page and download the tables as a spreadsheet. Keep the file. Someone will ask where a number came from.' },
      { say: 'Here is the key idea. A home affordable to the poorest renters may be rented by someone who earns more. Then it is affordable, but not available.' },
      {
        say: 'So analysts count homes both affordable and available: cheap enough, and either empty or rented by a household in that band.',
        board: {
          title: 'Affordable and available, per 100',
          lines: [
            'Households at or below 30% of AMI: the need',
            'Homes they can afford that are empty or theirs',
            'Per 100 = available homes ÷ households × 100',
            'Shortage = households − available homes',
          ],
        },
      },
      { say: 'Nationally, the National Low Income Housing Coalition finds fewer than 40 such homes for every 100 extremely low-income renter households.' },
      {
        check: {
          ask: 'A $700 apartment is affordable to extremely low-income renters, but a household at 120% of AMI lives there. How is it counted?',
          replies: ['Affordable and available', 'Affordable, but not available to them', 'Not affordable'],
          right: 1,
          why: 'The rent fits their budget, but the home is taken by a higher earner. It cannot house a poor family now, so it is not counted as available.',
        },
      },
      { say: 'That is why a city can have plenty of cheap units on paper and a long waiting list. Higher earners rent many of them.' },
      {
        solve: {
          title: 'How short is the city?',
          prompt: 'Your city has 4,200 renter households at or below 30% of AMI. The CHAS tables show 1,500 homes that are both affordable and available to them. How many more homes does the city need for this group?',
          answer: 2700,
          tolerance: 1,
          unit: 'homes',
          accept: ['2,700'],
          hints: [
            'The shortage is the households minus the homes available to them.',
            '4,200 − 1,500.',
          ],
          solution: '4,200 households − 1,500 affordable and available homes = 2,700 homes short. Per 100: 1,500 ÷ 4,200 × 100 = about 36 homes for every 100 households.',
          after: 'Two thousand seven hundred. Now put it in a sentence a council member will remember.',
        },
      },
      { say: 'A council member reads your memo in the five minutes before the meeting. So the answer comes first, the reasons second, the method last.' },
      {
        say: 'Here is the shape I used for twenty years. One page. Plain words. Every number traceable to a table someone else can open.',
        board: {
          title: 'A one-page memo',
          lines: [
            'To, from, date, subject',
            'Bottom line: the answer in two sentences',
            'What the data show: three short points',
            'What we recommend, and what it would cost',
            'Sources and method, with the table names',
          ],
        },
      },
      { say: 'Say what the numbers cannot tell you, too. CHAS lags a few years behind, and a tract estimate has a margin of error. Say so in one line.' },
      {
        code: {
          title: 'The bottom line of your memo',
          kind: 'write',
          prompt: 'Write the bottom line and the source line of your memo: the shortage for renters at or below 30% of AMI, the per-100 figure, one recommendation, and where the numbers come from.',
          starter: 'We need more housing.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives the shortage as a number', uses: '2,?700' },
            { name: 'Gives the per-100 figure', uses: '\\b3[56]\\b.{0,40}100|per 100|every 100', flags: 'i' },
            { name: 'Names who is short of homes', uses: '30\\s?%|30 percent|extremely low', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|propose|suggest', flags: 'i' },
            { name: 'Names the source', uses: 'CHAS|HUD|Census|ACS', flags: 'i' },
          ],
          hints: [
            'Lead with the number: how many homes the city is short, and for whom.',
            'Add the per-100 figure, then one thing the council could do, then a line naming CHAS or the ACS and its years.',
          ],
          solution: 'Bottom line: Our city is short about 2,700 homes for renters earning at or below 30% of area median income. For every 100 of these households, only about 36 homes are both affordable and available to them. We recommend the council direct staff to bring back options for the housing trust fund, aimed at this income group, by spring. Source: HUD CHAS data, latest release, built from five years of the ACS; method attached.',
          review: 'The professor looks for the answer first, numbers that match the analysis, a clear group, one action, and a named source.',
          after: 'That is a bottom line a council member can repeat out loud. That is the test.',
        },
      },
      {
        check: {
          ask: 'Your director asks you to leave out the margin of error because it "confuses people." What is the professional thing to do?',
          replies: ['Leave it out; the director decides', 'Keep a short plain line about it, and explain why to the director', 'Make the number larger so the point lands'],
          right: 1,
          why: 'Planners owe the public accurate information; the AICP Code of Ethics says so. One plain sentence keeps the memo honest without cluttering it. Changing numbers is never acceptable.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence explaining "affordable and available" to a council member who has never heard it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you move across town to the housing authority, where the numbers are about one family at a time.' },
    ],
    recap: [
      'HUD’s free CHAS data sort households and homes by income band, for cities, counties and tracts.',
      'Count homes both affordable and available: cheap enough, and empty or rented by someone in the band.',
      'Shortage = households − available homes. Per 100 = available ÷ households × 100.',
      'A memo puts the answer first, then the facts, the recommendation and the sources.',
    ],
    words: [
      { term: 'CHAS', means: 'Comprehensive Housing Affordability Strategy data: HUD’s special Census tables on housing need' },
      { term: 'affordable and available', means: 'a home cheap enough for a group that is empty or rented by someone in that group' },
      { term: 'housing needs assessment', means: 'a study of how many and what kinds of homes a place lacks, and for whom' },
      { term: 'bottom line', means: 'the answer, put first in a memo' },
      { term: 'housing trust fund', means: 'a pot of public money set aside to build or keep affordable homes' },
    ],
    homework: {
      deed: 'Write a one-page housing needs memo for your city or county',
      how: '1. Open HUD’s CHAS data page on huduser.gov and pull your city or county.\n2. Find renter households at or below 30% of AMI and how many are severely cost burdened.\n3. Write a one-page memo: the bottom line first, three points, one recommendation, and the source tables by name.\n4. Save it as a document. If you can find your city’s own housing plan, add one line on whether it matches your numbers.',
      link: 'https://www.huduser.gov/portal/datasets/cp.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'up203-10',
    title: 'On the job: the housing authority and one family',
    minutes: 14,
    goals: [
      'Work out a voucher family’s share and the agency’s payment when rent is above the payment standard',
      'Apply the 40% rule at a new lease',
      'Name the federal fair housing protections and act on them',
    ],
    steps: [
      {
        say: 'Today you are a housing specialist at a public housing agency. A mother of two has a voucher and has found an apartment. Your job: can she take it?',
        board: {
          title: 'UP 203 · Lesson 10: One family',
          lines: [
            'The family: a mother and two children, a voucher',
            'The unit: $1,500 a month, utilities included',
            'Your checks: the money, the inspection, the rent',
            'Your result: a clear letter to the family',
          ],
        },
      },
      { say: 'Lesson three gave you the simple version: the family pays about 30 percent, the voucher pays the rest. On the job there are a few more rules.' },
      {
        say: 'First, the payment standard. Each agency sets it between 90 and 110 percent of HUD’s Fair Market Rent for the area and unit size.',
        board: {
          title: 'When rent is above the standard',
          lines: [
            'Family pays 30% of adjusted monthly income',
            '+ every dollar of rent above the payment standard',
            'Agency pays the rest to the landlord',
            'At a new lease: family share ≤ 40% of adjusted income',
          ],
        },
      },
      { say: 'Adjusted income is gross income minus set deductions: a set amount for each child, child care, and medical costs for elderly or disabled families.' },
      { say: 'Here is her file. Adjusted income is $30,000 a year. The payment standard for a two-bedroom is $1,400. The rent is $1,500.' },
      {
        solve: {
          title: 'What does the voucher pay?',
          prompt: 'Adjusted income is $30,000 a year. The payment standard is $1,400 a month. The rent, utilities included, is $1,500. The family pays 30% of adjusted monthly income plus any rent above the payment standard. How much does the agency pay the landlord each month?',
          answer: 650,
          tolerance: 1,
          unit: 'dollars a month',
          accept: ['$650'],
          hints: [
            '30% of $30,000 is $9,000 a year, or $750 a month. The rent is $100 over the standard.',
            'The family pays $750 + $100 = $850. The agency pays the rest of the $1,500.',
          ],
          solution: '0.30 × 30,000 ÷ 12 = $750. Rent over the standard: 1,500 − 1,400 = $100. Family share: $850. Agency pays 1,500 − 850 = $650.',
          after: 'Now check the 40 percent rule before you approve.',
        },
      },
      {
        check: {
          ask: 'Her adjusted monthly income is $2,500 and her share would be $850. Does the 40% rule allow this new lease?',
          replies: ['No; 40% of $2,500 is $1,000, and $850 is over it', 'Yes; $850 is under $1,000, 40% of her income', 'The rule does not apply to new leases'],
          right: 1,
          why: '0.40 × 2,500 = $1,000. Her $850 share is under that, so the lease may go ahead. Above $1,000 you could not approve it as it stands.',
        },
      },
      {
        say: 'Two more checks before money moves. The unit must pass a health and safety inspection, and the rent must be reasonable next to similar units nearby.',
        board: {
          title: 'Before money moves',
          lines: [
            'Health and safety inspection of the unit',
            'Rent reasonableness: compare similar units nearby',
            'The lease, and the agency’s contract with the landlord',
            'Then the agency pays the landlord each month',
          ],
        },
      },
      {
        lab: {
          title: 'Where can a voucher reach?',
          at: 2,
          intro: 'Come to the map table. Marco is showing rents by ZIP code against the agency’s payment standards. Let’s see where this family can look.',
          steps: [
            {
              do: 'Show one payment standard for the whole metro',
              see: 'Rents in the high-opportunity ZIP codes to the north sit far above the single standard. Almost every affordable match is in the east, where poverty is highest.',
            },
            {
              do: 'Switch to Small Area Fair Market Rents',
              see: 'Now each ZIP code has its own standard. The northern ZIP codes get higher limits, the cheapest areas lower ones. New matches light up near good schools.',
            },
            {
              do: 'Find a landlord who refuses vouchers',
              ask: 'A northern landlord says, "No Section 8." What should you check?',
              replies: ['Whether state or local law bans source-of-income discrimination', 'Nothing; landlords may always refuse', 'Whether the family can pay cash instead'],
              right: 0,
              why: 'Federal law does not bar refusing vouchers, but many states and cities do. Check your state and city. Where it is banned, the family can file a complaint.',
            },
          ],
          record: 'In your own words: how can the way a payment standard is set decide which neighborhoods a family can live in?',
          after: 'A voucher is only as good as the places it can reach. That is a policy choice.',
        },
      },
      {
        say: 'Now the ethics. The federal Fair Housing Act protects seven classes. You may never treat a family differently for any of them.',
        board: {
          title: 'Fair Housing Act: protected classes',
          lines: [
            'Race · color · national origin',
            'Religion · sex',
            'Familial status: families with children under 18',
            'Disability, with reasonable accommodations',
            'Many states and cities add more; check yours',
          ],
        },
      },
      { say: 'Treat every family and every landlord the same way, by the written rules. Keep notes. If something looks like discrimination, report it.' },
      { say: 'A reasonable accommodation is a change in a rule for a person with a disability, such as a larger unit for a live-in aide. You must consider it.' },
      {
        check: {
          ask: 'A landlord tells you he prefers "no kids, it’s a quiet building." The building is not senior housing. What is this?',
          replies: ['A reasonable preference', 'Familial status discrimination, illegal under the Fair Housing Act', 'Allowed if the rent is high'],
          right: 1,
          why: 'Families with children are protected. Only qualifying senior housing may exclude them. Document it and refer it to your agency’s fair housing staff.',
        },
      },
      { say: 'Last, the letter. The family needs plain words: what she pays, from what date, what the agency pays, and whom to call. No jargon.' },
      { say: 'Write it so she could read it to her landlord: her share is $850 from the first of the month, the agency pays $650, and here is my number.' },
      {
        explain: {
          ask: 'In your own words: why does a family pay more than 30% when the rent is above the payment standard, and what limits it at a new lease?',
          look: ['standard', 'difference', '40', 'income'],
          model: 'The agency only pays up to the payment standard, so the family pays 30% of adjusted income plus the rent above the standard. At a new lease, that share may not exceed 40% of adjusted monthly income.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you cross to the other side of the table: a nonprofit developer making a building pencil out.' },
    ],
    recap: [
      'Payment standards are set at 90–110% of the Fair Market Rent; Small Area FMRs set them by ZIP code.',
      'Family share = 30% of adjusted monthly income + any rent above the standard. At a new lease, at most 40%.',
      'Before money moves: a health and safety inspection and a rent reasonableness check.',
      'The Fair Housing Act protects seven classes; many states and cities add more, such as source of income.',
    ],
    words: [
      { term: 'public housing agency', means: 'the local agency that runs vouchers and public housing with HUD money' },
      { term: 'Fair Market Rent', means: 'HUD’s yearly estimate of a modest rent for an area and unit size' },
      { term: 'adjusted income', means: 'gross income minus set deductions, used to figure a tenant’s share' },
      { term: 'rent reasonableness', means: 'a check that a unit’s rent is in line with similar units nearby' },
      { term: 'source-of-income protection', means: 'a state or local law barring landlords from refusing tenants for using a voucher' },
      { term: 'reasonable accommodation', means: 'a change to a rule or policy so a person with a disability has equal use of a home' },
    ],
    homework: {
      deed: 'Look up your area’s Fair Market Rents and voucher protections',
      how: '1. Open HUD’s Fair Market Rent page and find your county’s two-bedroom FMR. If your area uses Small Area FMRs, look up two ZIP codes.\n2. Find whether your state or city bans source-of-income discrimination (your state’s civil rights or fair housing agency site will say).\n3. Work one example: a family with $24,000 adjusted income renting at the FMR. What is its share?\n4. Write it up on one page with your sources.',
      link: 'https://www.huduser.gov/portal/datasets/fmr.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'up203-11',
    title: 'On the job: making an affordable building pencil out',
    minutes: 14,
    goals: [
      'Work out a building’s net operating income from its rents and costs',
      'Size the debt a lender will allow with a debt coverage ratio',
      'Balance sources and uses, and present the deal to a board',
    ],
    steps: [
      {
        say: 'Today you are a project manager at a community development corporation. Your board meets Thursday to decide whether to apply for 9 percent credits.',
        board: {
          title: 'UP 203 · Lesson 11: The pro forma',
          lines: [
            'The building: 40 homes at 30–60% of AMI',
            'The tool: a pro forma spreadsheet',
            'Income − expenses = net operating income',
            'Debt the rents can carry, then the gap',
          ],
        },
      },
      { say: 'A pro forma is a spreadsheet that shows a building’s money: what it costs to build, where the money comes from, and how it runs each year.' },
      {
        say: 'Start with the yearly operations. Rents are capped, as you learned, so the income side is fixed by the rules, not the market.',
        board: {
          title: 'Net operating income (NOI)',
          lines: [
            'Gross rent: every unit’s rent × 12',
            '− vacancy and bad debt (often 5–7%)',
            '= effective gross income',
            '− operating expenses and replacement reserves',
            '= net operating income',
          ],
        },
      },
      { say: 'Operating expenses are staff, repairs, insurance, utilities the owner pays, and services. Reserves set money aside for a new roof one day.' },
      {
        solve: {
          title: 'The building’s NOI',
          prompt: 'The building has 40 homes with an average rent of $1,100 a month. Allow 5% for vacancy. Operating expenses, reserves included, are $8,000 per home per year. What is the net operating income for the year?',
          answer: 181600,
          tolerance: 10,
          unit: 'dollars a year',
          accept: ['$181,600'],
          hints: [
            'Gross rent: 40 × $1,100 × 12 = $528,000. Take off 5%.',
            'Effective gross income is $501,600. Expenses: 40 × $8,000 = $320,000.',
          ],
          solution: '40 × 1,100 × 12 = $528,000. × 0.95 = $501,600. Expenses 40 × 8,000 = $320,000. NOI = 501,600 − 320,000 = $181,600.',
        },
      },
      { say: 'Notice how thin that is: $181,600 a year on a $13.5 million building. Affordable deals run close, so small mistakes matter.' },
      {
        say: 'A lender will not let every dollar of NOI go to loan payments. It wants a cushion, the debt coverage ratio, often 1.15 to 1.25 on these deals.',
        board: {
          title: 'Sizing the loan',
          lines: [
            'Debt coverage ratio (DCR) = NOI ÷ yearly loan payments',
            'Most the payments can be = NOI ÷ required DCR',
            'Lender turns that payment into a loan amount',
            'Lower NOI or higher DCR: a smaller loan, a bigger gap',
          ],
        },
      },
      {
        check: {
          ask: 'NOI is $181,600 and the lender requires a 1.20 debt coverage ratio. About how much can the yearly loan payments be?',
          replies: ['$217,920', '$151,333', '$181,600'],
          right: 1,
          why: '181,600 ÷ 1.20 = $151,333. Multiplying by 1.2 goes the wrong way: the payments must be smaller than NOI so there is a cushion.',
        },
      },
      { say: 'The lender turns that payment into a loan amount, using the interest rate and the term. Your spreadsheet does it with one formula, called PV.' },
      {
        lab: {
          title: 'Sources must equal uses',
          at: 0,
          intro: 'Come to the demonstration table. Two columns of blocks: what the building costs, and where the money comes from. They have to match.',
          steps: [
            {
              do: 'Stack the uses',
              see: 'Land $1,200,000. Construction $9,000,000. Soft costs, such as design, permits and financing, $1,800,000. Developer fee and reserves $1,500,000. Total uses: $13,500,000.',
            },
            {
              do: 'Stack the sources',
              see: 'Credit equity $8,100,000. The permanent loan the rents can carry $2,200,000. A city loan $1,500,000. A deferred share of the developer fee $500,000.',
            },
            {
              do: 'Compare the columns',
              ask: 'What gap is left to find?',
              replies: ['$700,000', '$1,200,000', '$1,700,000', '$0'],
              right: 1,
              why: 'Sources: 8,100,000 + 2,200,000 + 1,500,000 + 500,000 = 12,300,000. Uses are 13,500,000. The gap is $1,200,000, to seek from the state or county.',
            },
            {
              do: 'Try to close it by raising the rents',
              see: 'You cannot. The rents are already at the tax credit limits. The gap must close with more sources or lower costs, never by charging tenants above the cap.',
            },
          ],
          record: 'In your own words: why can an affordable building not simply raise rents to close its gap?',
          after: 'Every affordable building you walk past closed a gap like that one. Usually with four or five sources and two years of work.',
        },
      },
      {
        say: 'To win credits you compete under your state’s Qualified Allocation Plan. It scores projects on what the state values most.',
        board: {
          title: 'What a QAP often scores',
          lines: [
            'Deeper affordability: more homes at 30% of AMI',
            'Location: near transit, jobs, good schools',
            'Cost per home kept reasonable',
            'Services for residents; a ready site',
            'Every state’s plan differs: read yours',
          ],
        },
      },
      { say: 'The affordability lasts. Tax credit homes carry at least a 30-year commitment in total: 15 years of compliance plus an extended use period.' },
      { say: 'And the ethics are plain. Numbers in an application are sworn to. Padding costs or hiding a problem can lose the credits and break the law.' },
      {
        check: {
          ask: 'Your board chair asks you to show 2% vacancy instead of 5% so the loan looks bigger. What do you do?',
          replies: ['Use 2%; it is only a guess', 'Keep a realistic, supportable rate and explain what the lender will require', 'Drop vacancy from the pro forma'],
          right: 1,
          why: 'Lenders and the state use standard vacancy rates and will catch an unsupported number. Show the real figure and the reason. Your credibility is your next deal.',
        },
      },
      { say: 'Your board memo is like the council memo: the answer first. Should we apply? What does it cost? What is the gap, and how do we close it?' },
      {
        note: {
          prompt: 'Write the two-sentence bottom line you would give the board about this building.',
          example: 'Example: We recommend applying. The deal works if we win a $1.2 million state gap loan; without it we would cut 4 homes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: community development money and a neighborhood that wants help on its own terms.' },
    ],
    recap: [
      'NOI = gross rent − vacancy − operating expenses and reserves.',
      'Most the loan payments can be = NOI ÷ the required debt coverage ratio.',
      'Sources must equal uses. A capped rent means the gap closes with sources or savings, never higher rents.',
      'States award credits by their Qualified Allocation Plan; homes stay affordable for at least 30 years.',
    ],
    words: [
      { term: 'pro forma', means: 'a spreadsheet projecting a building’s costs, sources and yearly operations' },
      { term: 'NOI', means: 'net operating income: income left after vacancy and operating costs, before loan payments' },
      { term: 'debt coverage ratio', means: 'NOI divided by yearly loan payments; lenders require a cushion above 1' },
      { term: 'sources and uses', means: 'where a project’s money comes from, and what it pays for; the two must match' },
      { term: 'QAP', means: 'Qualified Allocation Plan: a state’s rules for scoring and awarding tax credits' },
      { term: 'replacement reserve', means: 'money set aside each year for big future repairs' },
    ],
    homework: {
      deed: 'Build a one-page pro forma in a spreadsheet for a small affordable building',
      how: '1. Open a free spreadsheet (Google Sheets or LibreOffice Calc).\n2. Set up 24 homes at rents you work out for 60% of your county’s AMI, 5% vacancy and $8,000 a home in expenses. Compute NOI.\n3. Divide NOI by 1.20 for the most the loan payments can be. Use the PV function at a rate you look up for a 30-year loan.\n4. Save the file and write two lines on what surprised you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'up203-12',
    title: 'On the job: CDBG dollars and a neighborhood’s request',
    minutes: 13,
    goals: [
      'Explain how Community Development Block Grants work and whom they must benefit',
      'Test whether an area qualifies for an area-benefit activity',
      'Answer a neighborhood’s request in a clear, honest email',
    ],
    steps: [
      {
        say: 'Last case. You work in the city’s community development office. A neighborhood association has written in, and your manager wants a reply.',
        board: {
          title: 'UP 203 · Lesson 12: A neighborhood asks',
          lines: [
            'The request: help older owners repair their homes',
            'The money: Community Development Block Grants',
            'The rules: who must benefit',
            'The result: an honest reply',
          ],
        },
      },
      { say: 'The letter says many neighbors are in their seventies, own their homes, and cannot afford new roofs or ramps. They fear losing their homes.' },
      {
        say: 'The main tool is the Community Development Block Grant, from 1974. HUD sends it each year to larger cities, urban counties and the states.',
        board: {
          title: 'CDBG in brief',
          lines: [
            'Yearly HUD grant, by formula',
            'Cities of 50,000+ and big counties get it directly',
            'States pass it to smaller places',
            'Pays for housing repair, public works, services',
            'At least 70% must benefit low- and moderate-income people',
          ],
        },
      },
      { say: 'Low and moderate income here means households at or below 80 percent of AMI, the same bands you learned in lesson one.' },
      {
        say: 'Every activity must meet a national objective. Most cities use the first: benefit to low- and moderate-income people.',
        board: {
          title: 'Three national objectives',
          lines: [
            'Benefit low- and moderate-income (LMI) people',
            'Prevent or remove slums or blight',
            'Meet an urgent need, such as after a disaster',
            'LMI area benefit: at least 51% of residents LMI',
          ],
        },
      },
      { say: 'A home repair program qualifies house by house: each owner must be income-eligible. A park or sidewalk qualifies by its area.' },
      {
        check: {
          ask: 'An older owner earning 70% of AMI asks for a roof repair through a CDBG program. Does she meet the income test?',
          replies: ['Yes; 70% is at or below 80% of AMI', 'No; CDBG is only for 30% of AMI and below', 'Only if her whole street is low-income'],
          right: 0,
          why: 'For CDBG, low and moderate income means at or below 80% of AMI. A house-by-house repair checks the household, not the street.',
        },
      },
      { say: 'The association also asks for new sidewalks. That is an area benefit, so you check the service area with HUD’s low- and moderate-income data.' },
      {
        solve: {
          title: 'Does the area qualify?',
          prompt: 'The sidewalk project serves an area of 6,400 residents. HUD’s data show 3,520 of them are low- and moderate-income. What percent are LMI?',
          answer: 55,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['55%'],
          hints: [
            'Divide the LMI residents by all the residents, then multiply by 100.',
            '3,520 ÷ 6,400 = 0.55.',
          ],
          solution: '3,520 ÷ 6,400 = 0.55, or 55%. That is at least 51%, so the area qualifies for an area-benefit activity.',
          after: 'Fifty-five percent clears fifty-one. The sidewalks can qualify. Some cities with few such areas get a lower threshold from HUD.',
        },
      },
      {
        lab: {
          title: 'Choosing what to fund',
          at: 1,
          intro: 'Come to the model city. Three requests sit on these blocks, and this year’s CDBG money cannot cover them all.',
          steps: [
            {
              do: 'Lift the home repair block',
              see: 'Roof, ramp and furnace repairs for 25 older owners at or below 80% of AMI. It keeps people safely in homes they already own.',
            },
            {
              do: 'Lift the park block',
              ask: 'The park’s service area is 45% low- and moderate-income. Can it use the LMI area-benefit objective?',
              replies: ['Yes, any park qualifies', 'Not as is; it is below 51% unless the city has HUD’s lower threshold', 'Yes, if it is a big park'],
              right: 1,
              why: 'The area test is at least 51% LMI residents, or a lower threshold for some cities HUD allows. At 45% it fails the usual test.',
            },
            {
              do: 'Lift the sidewalk block',
              see: 'The 55% area qualifies. Marco notes that rebuilt sidewalks also help the older owners reach the bus.',
            },
            {
              do: 'Check the plan',
              see: 'All three must appear in the city’s Consolidated Plan and this year’s Action Plan, adopted after public hearings. The home repair is already in it.',
            },
          ],
          record: 'In your own words: which request would you fund first, and what rule makes the choice for you or against you?',
          after: 'The rules narrow the choice. The neighborhood’s voice and the plan settle it.',
        },
      },
      { say: 'The home repair choice is also anti-displacement work. Keeping older owners safely housed holds a neighborhood together.' },
      { say: 'Watch for one more rule. If federal money forces anyone out of a home, a federal law, the Uniform Relocation Act, requires help and payments.' },
      {
        say: 'Now the reply. Thank them, say what the city can do and when, say what it cannot and why, and invite them to the next Action Plan hearing.',
        board: {
          title: 'Your reply',
          lines: [
            'Thank them and name their request',
            'What the city can do now, and how to apply',
            'What it cannot, and the honest reason',
            'When and where they can be heard',
          ],
        },
      },
      { say: 'Never promise money you do not control. Say "I will recommend" and "the council decides." A broken promise costs more than a plain no.' },
      {
        check: {
          ask: 'Which line belongs in your reply to the association?',
          replies: ['"We will definitely fund all three projects."', '"Your area does not qualify for anything."', '"The repair program is open now; here is how to apply, and the plan hearing is March 4."'],
          right: 2,
          why: 'It gives them something real to do now and a date to be heard. The first promises what you cannot; the second is untrue, since the repairs and sidewalks qualify.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a city decide whether a CDBG project meets the low- and moderate-income test?',
          look: ['80', '51', 'household', 'area'],
          model: 'Low and moderate income means at or below 80% of AMI. A home repair checks each household’s income. A sidewalk or park checks its service area, which must usually be at least 51% LMI.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the job unit. Next, your own project: a housing profile of a real place you care about.' },
    ],
    recap: [
      'CDBG is HUD’s yearly flexible grant; at least 70% must benefit people at or below 80% of AMI.',
      'Each activity meets a national objective. Area benefit usually needs at least 51% LMI residents.',
      'Projects must be in the Consolidated Plan and Action Plan, adopted after public hearings.',
      'Reply honestly: what you can do, what you cannot, and how they can be heard.',
    ],
    words: [
      { term: 'CDBG', means: 'Community Development Block Grant: HUD’s yearly flexible grant to cities, counties and states' },
      { term: 'LMI', means: 'low and moderate income: at or below 80% of AMI' },
      { term: 'national objective', means: 'one of three purposes every CDBG activity must meet' },
      { term: 'area benefit', means: 'an activity serving an area where most residents are LMI' },
      { term: 'Consolidated Plan', means: 'a city’s 3- to 5-year plan for using HUD money, with a yearly Action Plan' },
    ],
    homework: {
      deed: 'Read your city’s CDBG Action Plan and write a short summary of it',
      how: '1. Search for your city or county’s "Annual Action Plan" or "Consolidated Plan" (often on the community development or housing page). If your town is small, look at your state’s.\n2. Find how much CDBG money it gets this year and list three activities it funds.\n3. Find the date of the next public hearing or comment period.\n4. Write a half-page summary in a document, with the link.',
      link: 'https://www.hudexchange.info/programs/cdbg/',
    },
  },

  // ═════════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // One project: a two-page housing profile of a real place he knows, sent to someone who can use it.

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'up203-13',
    title: 'Your project: plan a housing profile of a real place',
    minutes: 13,
    goals: [
      'Choose a real place and four questions, one from each part of the course',
      'List the free public sources and the exact tables you will use',
      'Plan the time, the finished product and who will receive it',
    ],
    steps: [
      {
        say: 'Unit four is your own project, done in real life and yours to keep. Over four lessons you will write a housing profile of a place you know.',
        board: {
          title: 'UP 203 · Lesson 13: Plan your project',
          lines: [
            'One real place: your neighborhood or town',
            'Four questions, one from each part of the course',
            'Free public data, every number cited',
            'A two-page profile you can show',
          ],
        },
      },
      { say: 'A housing profile is a real document. Cities, nonprofits and consultants write them all the time, and now you will have one with your name on it.' },
      {
        say: 'Your four questions follow the four parts of this class. Each one gets a short section and one key number.',
        board: {
          title: 'The four questions',
          lines: [
            'Who is cost burdened here, and how many?',
            'What does zoning allow, and how much could it add?',
            'What affordable homes and programs are here?',
            'What history drew the map here?',
          ],
        },
      },
      { say: 'Choose the place with care. Small enough to know, big enough to have data: one census tract, a neighborhood of a few tracts, or a small town.' },
      { say: 'Census tracts usually hold between 1,200 and 8,000 people. Your neighborhood may be one tract or three. Either is fine.' },
      {
        say: 'Every source you need is free. Write the list down now, so you are not hunting for it later.',
        board: {
          title: 'Your sources (all free)',
          lines: [
            'data.census.gov: ACS 5-year tables',
            'HUD: income limits, CHAS, Fair Market Rents',
            'HUD’s LIHTC database: tax credit buildings',
            'Your city’s zoning map and code',
            'Mapping Inequality: the 1930s grades',
          ],
        },
      },
      { say: 'Name the exact tables too. B25003 counts owners and renters. B25064 is median gross rent. B25070 is rent as a share of income.' },
      {
        check: {
          ask: 'Which is the best question for your first section?',
          replies: ['Is housing bad here?', 'What share of my tract’s renters are cost burdened, versus the county?', 'Why are landlords greedy?'],
          right: 1,
          why: 'It can be answered with real data, it is specific to a place, and it compares with something. The others are vague or blame someone without evidence.',
        },
      },
      {
        lab: {
          title: 'Find your place on the map',
          at: 2,
          intro: 'Come to the map table. Marco will show you how to find the exact tract for a real address, and what the map can and cannot tell you.',
          steps: [
            {
              do: 'Type an address into the Census geocoder',
              see: 'The free Census Bureau geocoder returns the state, county and tract numbers for the address. Marco writes them on a card: county 031, tract 2104.',
            },
            {
              do: 'Turn on the tract boundaries',
              see: 'The tract’s edge follows a main road and a rail line, not the neighborhood name people use. Two blocks everyone calls part of it fall in the next tract.',
            },
            {
              do: 'Look for the 1930s grades',
              ask: 'Your town is not on the redlining maps. What do you do for the history question?',
              replies: ['Skip the history section', 'Look for local history: deed covenants, urban renewal, highway routes, library archives', 'Copy a nearby city’s map'],
              right: 1,
              why: 'Many towns were never graded, but covenants, renewal and road building happened widely. The local library, a historical society or old newspapers often hold the story.',
            },
          ],
          record: 'Write down your place, its tract numbers, and one thing about its borders that surprised you.',
          after: 'Know your exact geography before you pull a single number. It saves you from mixing places.',
        },
      },
      {
        say: 'Now the finished product. Two pages, no more. Decide its shape today, so your work fits into it.',
        board: {
          title: 'The finished profile (two pages)',
          lines: [
            'A bottom line: three sentences',
            'Four short sections, one per question',
            'One map or chart, honestly labeled',
            'One recommendation and its reasons',
            'Sources, with table names and years',
          ],
        },
      },
      { say: 'Plan the time too. Pulling and checking data always takes longer than people think. Give each question about an hour.' },
      {
        solve: {
          title: 'Budget your evenings',
          prompt: 'You plan 4 sections at 60 minutes each, 45 minutes for the bottom line and recommendation, and 30 minutes for the chart. Spread evenly over 3 evenings, how many minutes is each evening?',
          answer: 105,
          unit: 'minutes',
          hints: [
            'Add it all up first: 4 × 60, plus 45, plus 30.',
            'The total is 315 minutes. Divide by 3.',
          ],
          solution: '4 × 60 = 240. 240 + 45 + 30 = 315 minutes. 315 ÷ 3 = 105 minutes, under two hours an evening.',
          after: 'Under two hours a night for three nights. Put them on your calendar now.',
        },
      },
      { say: 'Decide who will receive it: a neighborhood association, a council member’s office, a housing nonprofit, or your own portfolio at the least.' },
      { say: 'If you talk to anyone along the way, be honest that you are a student doing a class project, not the city, and ask before you quote them.' },
      {
        check: {
          ask: 'Your place is one census tract. Which ACS estimates should you use?',
          replies: ['The 5-year estimates', 'The 1-year estimates', 'Whichever number is larger'],
          right: 0,
          why: '1-year estimates exist only for places of 65,000 people or more. Tracts get the 5-year estimates, as you learned in lesson eight.',
        },
      },
      {
        note: {
          prompt: 'Write your place, your four questions, and who will receive your finished profile.',
          example: 'Example: Tract 2104, Eastside. Recipient: the Eastside Neighbors association.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you gather the numbers. Bring your list of tables and your tract numbers.' },
    ],
    recap: [
      'Pick one real place you know: a tract, a few tracts or a small town, found with the Census geocoder.',
      'Ask four questions: burden, zoning, affordable homes and programs, history.',
      'List free sources and exact tables now: ACS, HUD data, the LIHTC database, the zoning map.',
      'Plan two pages, three evenings and a real recipient.',
    ],
    words: [
      { term: 'housing profile', means: 'a short report on the homes, costs and needs of one place' },
      { term: 'census tract', means: 'a small, stable area the Census Bureau uses, usually 1,200 to 8,000 people' },
      { term: 'geocoder', means: 'a tool that turns an address into map coordinates and census areas' },
      { term: 'tenure', means: 'whether a household owns or rents its home' },
    ],
    homework: {
      deed: 'Write a one-page plan for your housing profile',
      how: '1. Choose your place. Use the free Census geocoder to find its county and tract numbers.\n2. Write your four questions, one from each part of the course.\n3. List the sources and table numbers you will use for each.\n4. Name your recipient and put three work evenings on your calendar.\n5. Save the plan as a one-page document.',
      link: 'https://geocoding.geo.census.gov/geocoder/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'up203-14',
    title: 'Your project: gather the numbers and compute',
    minutes: 14,
    goals: [
      'Pull the ACS tables for your place and save them with their sources',
      'Compute the share of renters who are cost burdened from table B25070',
      'Fill in your zoning, program and history findings',
    ],
    steps: [
      {
        say: 'Today you do the work. By the end you will have one spreadsheet with every number in your profile, and where each came from.',
        board: {
          title: 'UP 203 · Lesson 14: Gather and compute',
          lines: [
            'Pull each table and save it',
            'One spreadsheet, one tab per question',
            'Compute: burden, rent against income, capacity',
            'Note every source as you go',
          ],
        },
      },
      { say: 'Save every download in one folder, with a clear name: place, table, years. Your future self will thank you.' },
      {
        say: 'Start with the hardest table, B25070. It sorts renter households by the share of income they spend on rent.',
        board: {
          title: 'Cost burden from table B25070',
          lines: [
            'Renter households, in bands of rent as % of income',
            'Burdened: add the 30–34.9, 35–39.9, 40–49.9, 50+ rows',
            'Drop "not computed": no cash rent or no income',
            'Share = burdened ÷ (total − not computed)',
          ],
        },
      },
      { say: 'The not computed row holds renters with no cash rent or no reported income. Leave them out of the base, or your share comes out too low.' },
      {
        say: 'Here is a real-looking tract. Work it with me, then do your own tonight.',
        board: {
          title: 'Tract 2104, table B25070',
          lines: [
            'Total renter households: 1,200',
            'Not computed: 50',
            '30–34.9%: 110 · 35–39.9%: 90',
            '40–49.9%: 120 · 50% or more: 260',
          ],
        },
      },
      {
        solve: {
          title: 'The share of renters cost burdened',
          prompt: 'Using the board: 1,200 renter households, 50 not computed. Households paying 30–34.9%: 110; 35–39.9%: 90; 40–49.9%: 120; 50% or more: 260. What percent of renter households are cost burdened? Give one decimal place.',
          answer: 50.4,
          tolerance: 0.2,
          unit: 'percent',
          accept: ['50.4%'],
          hints: [
            'Burdened households: 110 + 90 + 120 + 260. The base: 1,200 − 50.',
            '580 burdened over a base of 1,150.',
          ],
          solution: '110 + 90 + 120 + 260 = 580 burdened. Base 1,200 − 50 = 1,150. 580 ÷ 1,150 = 0.504, or 50.4%. Severely burdened: 260 ÷ 1,150 = 22.6%.',
          after: 'Half the renters in this tract are cost burdened. That is a bottom line.',
        },
      },
      { say: 'Severely burdened is the 50 percent or more row alone, over the same base. Report both. They tell different stories.' },
      {
        check: {
          ask: 'An intern divides 580 burdened households by all 1,200 renters. What is wrong?',
          replies: ['Nothing; 1,200 is the total', 'The 50 not computed belong in neither count, so the base is 1,150', 'The base should be the owners'],
          right: 1,
          why: 'Not computed households have no measurable burden, so they cannot be in the base. 580 ÷ 1,200 = 48.3% understates it; 580 ÷ 1,150 = 50.4% is right.',
        },
      },
      {
        say: 'Next, rent against income for the typical renter, from two more tables. Then compare with your county as a whole.',
        board: {
          title: 'Rent against income',
          lines: [
            'B25064: median gross rent',
            'B25119: median household income, renters',
            'Rent × 12 ÷ renter income = typical burden',
            'Same years and same place for both',
          ],
        },
      },
      { say: 'For question two, use lesson six. Pick one typical lot, work out its capacity, and note what else the zoning allows besides single houses.' },
      { say: 'For question three, search HUD’s LIHTC database by city or ZIP code. It lists tax credit buildings, their homes and the year they opened.' },
      { say: 'For question four, open Mapping Inequality or your local history sources, and write two or three sentences on what you find.' },
      {
        lab: {
          title: 'Put the layers together',
          at: 2,
          intro: 'Come to the map table. Marco will load the tract you just worked out, and we will stack your findings on it.',
          steps: [
            {
              do: 'Load the burden share',
              see: 'Tract 2104 glows red at 50.4%. The county as a whole sits at 46%, so the tract is above the county, though not by much.',
            },
            {
              do: 'Add tax credit buildings as dots',
              see: 'Two dots in the county’s south, none within a mile of the tract. One building in the tract was built with tax credits in 1994 and has since left the program.',
            },
            {
              do: 'Add the 1930s grades',
              see: 'Most of the tract was graded C, yellow. One corner by the rail yard was graded D, red.',
            },
            {
              do: 'Decide what to write',
              ask: 'Half the renters are burdened and no subsidized homes are nearby. What is the honest finding?',
              replies: ['There is clearly no need', 'A high burden and few subsidized homes nearby: a gap worth naming', 'The data are useless'],
              right: 1,
              why: 'Both facts come from solid sources, and together they point at a real gap. Name it plainly, with the numbers, and do not claim more than they show.',
            },
          ],
          record: 'Write your own tract’s burden share and one thing the map layers showed you together.',
          after: 'Each number alone is a fact. Together on one map, they become a finding.',
        },
      },
      { say: 'Write your source in the cell next to every number: the table, the years, the place. Ten seconds now saves an hour later.' },
      {
        check: {
          ask: 'You took median rent from the 2019–2023 ACS and renter income from the 2018–2022 ACS. What should you do?',
          replies: ['Nothing; they are close enough', 'Average the two', 'Pull both from the same 5-year period'],
          right: 2,
          why: 'Rent and income must describe the same households over the same years, or the burden you compute mixes two different samples.',
        },
      },
      {
        note: {
          prompt: 'Write the one number from your own place that surprised you most, and why.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we check every number and improve the draft. Bring your spreadsheet.' },
    ],
    recap: [
      'Save each table with its place and years. One spreadsheet, one tab per question.',
      'Burdened share from B25070 = the 30%-and-over rows ÷ (total − not computed).',
      'Rent against income: B25064 and B25119, from the same years and place.',
      'Use the zoning code, HUD’s LIHTC database and the historic maps for the other questions.',
    ],
    words: [
      { term: 'B25070', means: 'the ACS table of renter households by rent as a share of income' },
      { term: 'not computed', means: 'households whose burden cannot be measured: no cash rent or no income' },
      { term: 'LIHTC database', means: 'HUD’s free list of buildings financed with housing tax credits' },
      { term: 'base', means: 'the number a share is divided by; the bottom of the fraction' },
    ],
    homework: {
      deed: 'Pull your place’s data into a spreadsheet and compute the burden share',
      how: '1. On data.census.gov, pull B25003, B25064, B25070 and B25119 for your tract and your county, 5-year estimates, same years.\n2. Compute the share of renters burdened and severely burdened, and the typical renter’s rent against income.\n3. Look up your zoning district and any tax credit buildings nearby in HUD’s LIHTC database.\n4. Put it all in one spreadsheet with a source next to every number.',
      link: 'https://lihtc.huduser.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'up203-15',
    title: 'Your project: check every number and improve the draft',
    minutes: 13,
    goals: [
      'Fact-check every number against its source and its margin of error',
      'Use a second source and explain why two rents differ',
      'Rewrite claims so they are accurate, plain and still strong',
    ],
    steps: [
      {
        say: 'Today you check and improve. A profile with one wrong number loses the reader’s trust in all the others. Find yours before anyone else does.',
        board: {
          title: 'UP 203 · Lesson 15: Check and improve',
          lines: [
            'Trace every number to its source',
            'Carry the margins of error',
            'A second source for the key number',
            'A fresh reader for the words',
          ],
        },
      },
      {
        say: 'Go number by number and tick each one against the source. Good offices do this on every report. It is called a fact check.',
        board: {
          title: 'The number check',
          lines: [
            'Open the source table again for each number',
            'Same years and same place everywhere?',
            'Margins: is any difference you claim real?',
            'Rounded the same way throughout?',
          ],
        },
      },
      { say: 'Most errors are copying errors: a number from the wrong row, the county where you meant the tract. Only a second look catches them.' },
      {
        say: 'Next, a second source for your key number. Rent is the classic case, because two honest sources can differ a lot.',
        board: {
          title: 'Two rents, two meanings',
          lines: [
            'ACS median gross rent: what all renters pay',
            'It includes long-time tenants on older leases',
            'Listing rents: asking rents for empty homes now',
            'Report both, and say which is which',
          ],
        },
      },
      { say: 'Neither number is wrong. They measure different things. The gap between them is often a finding in its own right.' },
      {
        solve: {
          title: 'How far apart are the two rents?',
          prompt: 'In your tract, the ACS median gross rent is $1,180. The median asking rent on a listing site today is $1,550. By what percent is the asking rent higher than the ACS rent?',
          answer: 31.4,
          tolerance: 0.3,
          unit: 'percent',
          accept: ['31.4%', '31%'],
          hints: [
            'The difference is 1,550 − 1,180. Divide it by the ACS rent.',
            '370 ÷ 1,180.',
          ],
          solution: '1,550 − 1,180 = $370. 370 ÷ 1,180 = 0.314, or 31.4% higher. Anyone moving in now pays far more than the typical neighbor.',
          after: 'That gap tells you newcomers pay much more. If tenants must move, they face that rent, not the median.',
        },
      },
      { say: 'Inflation matters too. When you compare rents across years, say whether the dollars are adjusted, as in lesson eight.' },
      { say: 'Now the words. Strong feelings make weak sentences. A claim you cannot prove hands the reader a reason to ignore everything else.' },
      {
        code: {
          title: 'Rewrite a claim honestly',
          kind: 'write',
          prompt: 'Rewrite the starter so it is accurate and plain. Median gross rent rose from $900 (ACS 2014–2018) to $1,180 (ACS 2019–2023, margin of error ± $95). Give the numbers, the source and the margin.',
          starter: 'Gentrification has destroyed this neighborhood and rents doubled.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'No overclaiming words', lacks: 'destroy|doubled|ruined', flags: 'i' },
            { name: 'Gives the older rent', uses: '\\$?900' },
            { name: 'Gives the newer rent', uses: '\\$?1,?180' },
            { name: 'Names the source', uses: 'ACS|American Community Survey|Census', flags: 'i' },
            { name: 'Gives the margin of error', uses: 'margin|±|plus or minus', flags: 'i' },
          ],
          hints: [
            'Say what rose, from what to what, and in which ACS periods.',
            'Add the margin of error, and say whether the change is larger than it. Leave out "destroyed" and "doubled": a rise from $900 to $1,180 is about 31 percent.',
          ],
          solution: 'Median gross rent in the tract rose from about $900 in the 2014–2018 ACS to $1,180 (± $95) in the 2019–2023 ACS, about 31 percent before inflation. The change is far larger than the margin of error, so it is very likely a real rise.',
          review: 'The professor looks for both numbers, both periods, the margin of error, an honest size of change, and no loaded words.',
          after: 'Notice that the honest sentence is still strong. Accuracy does not weaken a finding. It makes people believe it.',
        },
      },
      {
        check: {
          ask: 'Your bar chart of rents starts its axis at $1,000, so a $1,180 bar looks three times as long as a $1,060 bar. What do you fix?',
          replies: ['Start the bars at zero', 'Use brighter colors', 'Remove the axis labels'],
          right: 0,
          why: 'Bar length should match value. Cutting the axis makes small differences look huge. Start at zero, label the axis and units, and put the source under the chart.',
        },
      },
      {
        say: 'Then a reader. Give the draft to someone outside the class. Ask them to circle any word they had to read twice, and fix every circle.',
        board: {
          title: 'A fresh reader',
          lines: [
            'Someone outside the class',
            'Circle any word read twice',
            'Ask: what is the main point?',
            'Fix every circle',
          ],
        },
      },
      { say: 'Last, improve the recommendation. Tie it to a finding, name who could act, and make it something they could really do this year.' },
      {
        check: {
          ask: 'Which recommendation is strongest?',
          replies: ['"The city should fix housing."', '"Half of renters are burdened, so the council could allow ADUs, as the county did."', '"Someone should do something."'],
          right: 1,
          why: 'It ties the action to a finding, names who can act, and points to a step a council can actually take. The others name no action and no one to take it.',
        },
      },
      { say: 'Fix what you find, then read the whole profile aloud once. Your ear catches what your eye skips.' },
      { say: 'Save this as a new version and keep the old one. If a number is questioned later, you can show what changed and why.' },
      {
        explain: {
          ask: 'In your own words: why can the ACS median rent and a listing site’s median rent both be right, and how do you report them?',
          look: ['all renters', 'asking', 'empty', 'both'],
          model: 'The ACS median is what all renters pay, including long-time tenants on older leases. Listing rents are asking rents for empty homes now. Both are right; report both and say which is which.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you finish it, send it, and learn to talk about it. Bring your clean draft.' },
    ],
    recap: [
      'Fact-check every number against its source table, years and place.',
      'Carry margins of error, and claim only differences larger than them.',
      'ACS rent is what all renters pay; listing rent is what newcomers pay now. Report both.',
      'Plain, accurate words and an honest chart make a finding more believable, not less.',
    ],
    words: [
      { term: 'fact check', means: 'checking every number and claim against its source before publishing' },
      { term: 'asking rent', means: 'the rent a landlord advertises for an empty home' },
      { term: 'overclaiming', means: 'saying more than the evidence shows' },
      { term: 'truncated axis', means: 'a chart axis that does not start at zero, which exaggerates differences' },
    ],
    homework: {
      deed: 'Fact-check your profile, add a second rent source and get one reader',
      how: '1. Tick every number in your draft against its source table, years and place. Fix any mismatch.\n2. Find today’s median asking rent for your area on a listing site or a free rent report, and add a line comparing it with the ACS rent.\n3. Ask one person outside the class to read the draft and circle anything unclear. Fix each circle.\n4. Save the improved draft as a new version.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'up203-16',
    title: 'Your project: finish, send and show your profile',
    minutes: 13,
    goals: [
      'Finish a two-page profile and send it to someone who can use it',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in housing and community development',
    ],
    steps: [
      {
        say: 'Last lesson. Today the profile leaves your desk and goes to someone real. A report no one reads changes nothing.',
        board: {
          title: 'UP 203 · Lesson 16: Finish and show',
          lines: [
            'Final layout: two pages',
            'Send it to someone who can use it',
            'Name it on a résumé and in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Check the final layout against the plan from lesson thirteen. If it runs past two pages, cut. Shorter gets read.',
        board: {
          title: 'The final two pages',
          lines: [
            'Title, place, date, your name',
            'Bottom line: three sentences',
            'Four sections, each with one key number',
            'One map or chart; one recommendation',
            'Sources and method',
          ],
        },
      },
      { say: 'Save it as a PDF, so it looks the same on every screen. Name the file plainly: place, housing profile, year.' },
      { say: 'Send it with a short email: who you are, what you made, the one finding that matters most, and one clear ask, such as a reply or a meeting.' },
      { say: 'Good recipients: your neighborhood association, a council member’s office, a local housing nonprofit, or a community land trust.' },
      {
        code: {
          title: 'The email that sends your profile',
          kind: 'write',
          prompt: 'Write the email that sends your profile to a real recipient: who you are, what is attached, your key finding with a number, and one clear ask.',
          starter: 'Hi, here is my report.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Says you are a student', uses: 'student|class|course', flags: 'i' },
            { name: 'Mentions the attachment', uses: 'attach', flags: 'i' },
            { name: 'Gives a finding with a number', uses: '\\d+(\\.\\d+)?\\s?(%|percent)', flags: 'i' },
            { name: 'Makes one clear ask', uses: 'would you|could we|could you|may I|meet|reply|call', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Open with your name and that this is a class project on housing in their area.',
            'Give your one strongest finding with its number, say the profile is attached, and end with one ask and a thank-you.',
          ],
          solution: 'Dear Ms. Alvarez,\n\nI am a student in a housing and community development course, and I wrote a two-page housing profile of the Eastside for a class project. It is attached. The key finding: 50.4 percent of renter households in tract 2104 spend 30 percent or more of their income on rent, above the county’s 46 percent, and no subsidized buildings are within a mile. Would you be willing to meet for twenty minutes, or reply with what I may have missed? Thank you for your time and your work for the neighborhood.\n\nBest regards,\nJordan Lee',
          review: 'The professor looks for honesty about who is writing, one strong finding with its number, the attachment named, a single clear ask and courtesy.',
          after: 'Short, honest and specific. That is an email people answer.',
        },
      },
      {
        check: {
          ask: 'Which subject line is best for that email?',
          replies: ['"Report"', '"Eastside housing profile: half of renters cost burdened (student project)"', '"PLEASE READ URGENT"'],
          right: 1,
          why: 'It names the place, the finding and who is sending it, so the reader knows what to expect before opening. The others give no reason to open it.',
        },
      },
      {
        say: 'Now name it for an employer. A project with real data and a real recipient is experience. Write it as you would a job.',
        board: {
          title: 'On a résumé',
          lines: [
            'Housing Needs Profile, [your place], 2026',
            'A verb, what you did, the tools, the result',
            '"Analyzed Census and HUD data in a spreadsheet;"',
            '"found 50% of renters cost burdened; sent to council"',
            'Link the PDF in your portfolio',
          ],
        },
      },
      { say: 'Use real numbers. "Analyzed data" says little. "Found half of renters cost burdened" says you can find what matters.' },
      { say: 'In an interview, tell it as a story: the question, what you did, what you found, and what happened when you sent it. Keep it under two minutes.' },
      {
        lab: {
          title: 'A two-minute interview story',
          at: 1,
          intro: 'Come to the model city. Delphine, our neighborhood advocate, has hired staff for her group. She plays the hiring manager. Tell her about your project.',
          steps: [
            {
              do: 'Open with the question',
              see: 'You say: "I wanted to know how many renters in my neighborhood are cost burdened, and why." Delphine nods and leans in.',
            },
            {
              do: 'She asks what was hardest',
              ask: 'Which answer serves you best?',
              replies: ['"Nothing was hard."', '"Getting the base right in the burden table; I caught my own error in the fact check."', '"The data were wrong."'],
              right: 1,
              why: 'It is honest, specific and shows you check your own work. Every employer wants someone who catches mistakes before they reach the public.',
            },
            {
              do: 'She asks what happened next',
              see: 'You tell her the association replied and invited you to speak for five minutes at its next meeting. If no one replied yet, say so, and say what you would try next.',
            },
          ],
          record: 'Write your own two-minute story in four lines: question, work, finding, result.',
          after: 'Clear, honest and specific. That story will outlast this class.',
        },
      },
      {
        say: 'And what to learn next. Housing work runs through city halls, housing authorities, nonprofits and developers. Here are paths in.',
        board: {
          title: 'What to learn next',
          lines: [
            'UP 201: GIS, to map your findings',
            'UP 301: running public engagement',
            'Free courses: HUD Exchange, NeighborWorks America',
            'Entry jobs: housing authority, CDC, city housing office',
            'Later: AICP, the planners’ professional credential',
          ],
        },
      },
      { say: 'AICP, from the American Planning Association, takes an exam and years of planning work, fewer with a planning degree. Start counting now.' },
      { say: 'Keep the profile alive. New ACS 5-year estimates come out each December. Next year, pull the new numbers and see what changed.' },
      {
        check: {
          ask: 'A year from now you want to update your profile. What is the right move?',
          replies: ['Change the old numbers by guesswork', 'Pull the newest 5-year estimates that do not overlap, and compare honestly', 'Leave it as it is forever'],
          right: 1,
          why: 'New releases let you track change, but compare periods that do not overlap and carry the margins, as you practiced in lesson eight.',
        },
      },
      {
        note: {
          prompt: 'Write your own résumé line for this project, starting with a verb.',
          example: 'Example: Analyzed Census and HUD data to profile housing need in Eastside; sent findings to the neighborhood association.',
        },
      },
      { pause: PAUSE },
      { say: 'You can measure affordability, count homes, make a building pencil out and read a map’s history. That is the job. Go and do it well.' },
    ],
    recap: [
      'Finish at two pages, save a PDF, and send it with a short email that has one finding and one ask.',
      'On a résumé: a verb, what you did, the tools and the result. In an interview: a two-minute story.',
      'Next steps: GIS, engagement, free HUD Exchange and NeighborWorks courses, entry jobs, and later AICP.',
      'Update the profile when new ACS estimates come out, comparing periods that do not overlap.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work you can show an employer' },
      { term: 'AICP', means: 'American Institute of Certified Planners: the professional credential for U.S. planners' },
      { term: 'CDC', means: 'community development corporation: a neighborhood-based nonprofit that builds and runs homes and services' },
      { term: 'the ask', means: 'the one clear thing you request of the reader' },
    ],
    homework: {
      deed: 'Send your finished housing profile to a real recipient',
      how: '1. Finish the profile at two pages and save it as a PDF.\n2. Send it with a short email to a neighborhood association, a council member’s office or a local housing nonprofit, with one finding and one ask.\n3. Add a résumé line and put the PDF in a portfolio folder or page.\n4. Write your four-line interview story and keep it with the project. Note any reply you get.',
    },
  },
];

export const EXAM = [
  {
    ask: 'In a metro area with AMI of $70,000, what is the highest affordable monthly rent for a household at 60% of AMI, by the 30% rule?',
    replies: ['$1,400', '$1,750', '$2,100', '$1,050'],
    right: 3,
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
    replies: ['Single-family-only zoning and parking minimums', 'Sidewalk widths and street trees', 'Building permit fees paid online', 'Historic plaques'],
    right: 0,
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
    replies: ['A 30-story tower', 'A large detached house', 'A shopping mall', 'A courtyard apartment of eight homes in house-sized buildings'],
    right: 3,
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
    replies: ['$650', '$350', '$450', '$1,100'],
    right: 0,
    why: '0.30 × 18,000 = $5,400 a year, or $450 a month from the family. The voucher pays $1,100 − $450 = $650 a month.',
  },
  {
    ask: 'What did the Fair Housing Act of 1968 do?',
    replies: ['It created the tax credit', 'It cleared neighborhoods for highways', 'It set rents in every city', 'It outlawed discrimination in the sale and rental of homes'],
    right: 3,
    why: 'The Fair Housing Act made it illegal to discriminate in selling or renting housing. The tax credit came in 1986, and urban renewal and highways came before and during the same era.',
  },
  {
    ask: 'A neighborhood wants homes to stay affordable to every later buyer, not just the first. Which tool fits?',
    replies: ['A parking minimum', 'A community land trust', 'A bigger minimum lot size', 'Removing tenant protections'],
    right: 1,
    why: 'A community land trust keeps the land and caps the resale price of the home on it, so each later buyer also gets an affordable price.',
  },
  // ── Units 2–4
  {
    ask: 'A three-person household is at 60% of AMI; the four-person AMI is $100,000. The tenant pays utilities, with a $150 allowance. By the 30% rule, what is the most the rent can be?',
    replies: ['$1,200 a month', '$1,350 a month', '$1,500 a month', '$1,050 a month'],
    right: 0,
    why: 'Three people: 90% × $100,000 = $90,000; × 60% = $54,000. 30% ÷ 12 = $1,350 gross rent. Take off the $150 utility allowance: $1,200.',
  },
  {
    ask: 'A modest apartment rents for $1,300 a month. What hourly wage must a full-time worker (2,080 hours a year) earn to afford it at 30% of income?',
    replies: ['$7.50 an hour', '$25.00 an hour', '$15.00 an hour', '$52.00 an hour'],
    right: 1,
    why: '$1,300 × 12 = $15,600 a year. ÷ 0.30 = $52,000 needed. ÷ 2,080 hours = $25.00 an hour.',
  },
  {
    ask: 'On one lot, the floor area limit allows 30 homes, the density limit 22 and the parking rule 25. How many homes can be built without a variance?',
    replies: ['30', '25', '22', '77'],
    right: 2,
    why: 'A project must meet every rule at once, so the rule allowing the fewest homes binds. Here it is the density limit: 22 homes.',
  },
  {
    ask: 'A building has $5,000,000 of eligible basis, all units affordable, and the 9% credit. Investors pay $0.90 per credit dollar. How much equity does it raise?',
    replies: ['$450,000', '$4,500,000', '$5,000,000', '$4,050,000'],
    right: 3,
    why: '$5,000,000 × 100% × 9% = $450,000 a year. × 10 years = $4,500,000 of credits. × $0.90 = $4,050,000 of equity.',
  },
  {
    ask: 'Tract A’s ACS median rent is $1,250 ± $160 and tract B’s is $1,180 ± $130. What can an honest analyst say?',
    replies: ['A is clearly higher than B', 'B is clearly higher than A', 'The two are not clearly different', 'Both are wrong and should be dropped'],
    right: 2,
    why: 'A could be as low as $1,090 and B as high as $1,310. The ranges overlap a lot, so the data cannot tell the two apart.',
  },
  {
    ask: 'In housing need studies, what makes a home "affordable and available" to extremely low-income renters?',
    replies: ['It rents for less than the city median', 'Its rent fits their budget and it is empty or rented by someone in that income band', 'It was built with tax credits', 'It is owned by the city'],
    right: 1,
    why: 'A cheap home rented by a higher earner cannot house a poor family now. Only homes cheap enough and either vacant or held by the group itself count as available.',
  },
  {
    ask: 'A voucher family’s 30% share is $600 a month. The payment standard is $1,200 and the rent is $1,300. How much does the agency pay the landlord?',
    replies: ['$600', '$700', '$500', '$1,300'],
    right: 0,
    why: 'The family pays $600 plus the $100 above the standard: $700. The agency pays the rest: $1,300 − $700 = $600.',
  },
  {
    ask: 'An affordable building’s net operating income is $120,000 a year, and the lender requires a debt coverage ratio of 1.20. What is the most its yearly loan payments can be?',
    replies: ['$144,000', '$120,000', '$20,000', '$100,000'],
    right: 3,
    why: 'Most the payments can be = NOI ÷ required ratio. $120,000 ÷ 1.20 = $100,000, which leaves a $20,000 cushion.',
  },
  {
    ask: 'A city wants to use CDBG money for a park whose service area is 48% low- and moderate-income, and the city has no lower threshold from HUD. Does it meet the area-benefit test?',
    replies: ['Yes; any park qualifies', 'Yes; 48% is close enough', 'No; area benefit usually needs at least 51% LMI residents', 'No; CDBG never pays for parks'],
    right: 2,
    why: 'An area-benefit activity usually needs at least 51% of its residents at or below 80% of AMI. Parks can qualify, but this area falls short of the usual test.',
  },
  {
    ask: 'A tract’s ACS median gross rent is $1,180, but the median rent on today’s listings is $1,550. What best explains the gap?',
    replies: ['The ACS is always wrong', 'Listings show what newcomers pay for empty homes; the ACS includes long-time tenants', 'Listing sites leave out utilities', 'Rents fell during the survey'],
    right: 1,
    why: 'The ACS measures what all renters pay, many on older leases. Asking rents are for homes empty right now. Both are right; report both and say which is which.',
  },
];
