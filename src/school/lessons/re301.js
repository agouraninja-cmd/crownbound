// RE 301 — Real Estate Investment Analysis. Professor Bayo Oyelaran, the Model
// Apartment, in the Land Office. Four lessons and the final test; the shape is
// written at the top of ./index.js. Stations: 0 the demonstration table, 1 the
// leasing desk (Rosa), 2 the model unit (Hector).

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 're301-1',
    title: 'Leases and the rent roll: gross, net and triple-net',
    minutes: 13,
    goals: [
      'Tell a gross, a modified gross and a net lease apart by who pays what',
      'Read a rent roll: occupancy, scheduled rent and lease expirations',
      'Compare what a landlord keeps under a gross lease and a net lease',
    ],
    steps: [
      {
        say: 'Welcome to investment analysis. I bought my first building with a spreadsheet and a lot of hope. This class replaces the hope with arithmetic.',
        board: {
          title: 'RE 301 · Lesson 1: Leases and the Rent Roll',
          lines: [
            'The lease decides who pays the expenses',
            'Gross, modified gross and net leases',
            'The rent roll: a building on one page',
            'Comparing two leases on the owner’s real income',
          ],
        },
      },
      { say: 'I once saw a buyer pay for a building as if every tenant paid gross. They were all net, and his income figure was badly wrong.' },
      { say: 'An investment property is a bundle of leases. Before you value it, you have to know what each lease actually promises the owner.' },
      {
        say: 'The big question in any lease: who pays the building’s operating costs? Taxes, insurance, repairs and so on. Three families answer it differently.',
        board: {
          title: 'Who pays the expenses?',
          lines: [
            'Gross: tenant pays one rent; landlord pays the expenses',
            'Modified gross: shared, as written in the lease',
            'Net (N, NN, NNN): tenant pays some or all expenses',
            'Apartments are usually gross. Shops and offices, often net.',
          ],
        },
      },
      { say: 'Net leases come in steps. A single net, N, makes the tenant pay property taxes. A double net, NN, adds insurance. A triple net, NNN, adds maintenance.' },
      { say: 'Definitions drift by market and by lawyer. “NNN” in one city is not quite “NNN” in another. Read the lease. Who pays the roof is the usual surprise.' },
      {
        check: {
          ask: 'A tenant signs a standard triple-net lease. The property tax bill rises $6,000 a year. Who bears the increase?',
          replies: ['The landlord, always', 'The tenant, as part of the NNN charges', 'The city', 'Both split it evenly by law'],
          right: 1,
          why: 'In a net lease the tenant reimburses the landlord for taxes, insurance and maintenance. Under a gross lease, that same increase would cost the owner.',
        },
      },
      { say: 'Now the document an investor reads first: the rent roll. Each tenant’s size, rent, lease dates and status, on one page.' },
      {
        say: 'Here is a small shopping center’s rent roll. Copy it. Rent for commercial space is quoted per square foot per year.',
        board: {
          title: 'A small center’s rent roll',
          lines: [
            'Suite · Tenant · Sq ft · Rent per sf · Years left',
            'A · Dentist · 2,000 · $24 NNN · 5',
            'B · Salon · 1,500 · $26 NNN · 1',
            'C · Grocer · 5,500 · $20 NNN · 8',
            'D · Vacant · 1,000',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a rent roll',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has that center’s rent roll open. We will read it the way a buyer’s analyst does, before any visit.',
          steps: [
            {
              do: 'Add up the square feet',
              see: 'Suites A, B and C are leased: 2,000 + 1,500 + 5,500 = 9,000 square feet. With vacant Suite D at 1,000, the center has 10,000 square feet in all.',
            },
            {
              do: 'Compute occupancy by square feet',
              ask: 'What is the center’s occupancy, by square feet?',
              replies: ['75%', '90%', '100%'],
              right: 1,
              why: 'Leased space divided by total space: 9,000 ÷ 10,000 = 90%. Occupancy is measured by area here, not by counting suites.',
            },
            {
              do: 'Compute each tenant’s yearly base rent',
              see: 'Rent per sf × square feet. A: $24 × 2,000 = $48,000. B: $26 × 1,500 = $39,000. C: $20 × 5,500 = $110,000. Together, $197,000 a year.',
            },
            {
              do: 'Check the lease types',
              see: 'All three are NNN. Each tenant also pays its share of taxes, insurance and maintenance. Those reimbursements are not in the base rent, and the owner nets the base rent.',
            },
            {
              do: 'Look at the expiration dates',
              ask: 'Which lease needs attention first?',
              replies: ['Suite C, the grocer, with 8 years left', 'Suite A, the dentist, with 5 years left', 'Suite B, the salon, with 1 year left'],
              right: 2,
              why: 'The salon’s lease ends soonest. If it leaves, the owner loses $39,000 a year of rent while the space is re-leased. Rollover risk shows on the rent roll.',
            },
          ],
          record: 'In your own words: what three things does a rent roll tell a buyer before ever visiting the building?',
          after: 'Good. Read the roll before the brochure. The roll is facts, and the brochure is a mood.',
        },
      },
      {
        say: 'Next, compare leases fairly. A $30 gross rent is not better than a $24 net rent. Take the expenses out and see what the owner really keeps.',
        board: {
          title: 'What the landlord keeps',
          lines: [
            'Gross at $30/sf, owner pays $8/sf of expenses',
            'Owner keeps $30 − $8 = $22/sf',
            'NNN at $24/sf, tenant pays the expenses',
            'Owner keeps $24/sf',
          ],
        },
      },
      {
        solve: {
          title: 'Gross lease or NNN lease?',
          prompt: 'Two offers for a 2,000 sq ft suite. A: NNN at $24 per sq ft per year. B: gross at $30 per sq ft per year, where the landlord pays $8 per sq ft of taxes, insurance and maintenance. How many more dollars a year does the landlord keep with A?',
          answer: 4000,
          tolerance: 1,
          unit: 'dollars a year',
          accept: ['$4,000'],
          hints: [
            'Under B, the landlord keeps the rent minus the expenses, per square foot.',
            'A keeps $24 a foot. B keeps $30 − $8 = $22 a foot. The gap is $2 a foot over 2,000 feet.',
          ],
          solution: 'A: 24 × 2,000 = $48,000. B: (30 − 8) × 2,000 = $44,000. A keeps $4,000 more. The higher headline rent was the smaller income.',
          after: 'The lower rent won. Always compare what the owner keeps, not what the sign says.',
        },
      },
      {
        check: {
          ask: 'A tenant’s lease ends in 6 months, and the space has been hard to rent. What does an investor do with that fact?',
          replies: ['Ignore it until the lease ends', 'Count the rent as safe for ten years', 'Treat that suite’s rent as at risk and budget for vacancy', 'Raise the rent immediately'],
          right: 2,
          why: 'A short remaining term on a hard-to-rent space is real risk. A prudent analysis allows for downtime and re-leasing costs, not a smooth ten years.',
        },
      },
      { say: 'Two more terms. In-place rent is what tenants pay now. Market rent is what a new tenant would pay today. Any gap is a story to understand.' },
      { say: 'Rent rolls come from the seller, so check them. A good buyer asks for the leases and bank statements to prove the rents are real.' },
      { say: 'Rent below market means room to grow as leases roll over. Rent above market is a risk, since a good tenant can walk away or demand a cut.' },
      {
        check: {
          ask: 'The rent roll shows in-place rents 15% below what similar suites now rent for. What does this suggest?',
          replies: ['A chance to raise rents as leases come up for renewal', 'The leases are void', 'The building is worthless', 'Rents can never rise'],
          right: 0,
          why: 'Below-market rent is upside, but only if the tenants stay and the market supports the higher rent. It is an opportunity, not a guarantee.',
        },
      },
      { pause: 'Questions about lease types or the rent roll before we go on?' },
      {
        explain: {
          ask: 'In your own words: why can a $30 gross lease be worth less to the owner than a $24 triple-net lease?',
          look: ['expenses', 'pays', 'keeps', 'net', 'landlord'],
          model: 'In a gross lease the landlord pays the building’s expenses out of the rent. In a triple-net lease the tenant pays them. So after expenses the owner may keep more from the lower net rent.',
        },
      },
    ],
    recap: [
      'The lease decides who pays expenses: gross (landlord), modified gross (shared), net (tenant pays some or all).',
      'Single, double and triple net add taxes, insurance and maintenance to the tenant’s bill. Read each lease, since the labels vary.',
      'A rent roll lists each tenant’s size, rent, lease type and years left. Read occupancy, scheduled rent and expirations first.',
      'Compare leases by what the owner keeps after expenses, not by the headline rent.',
    ],
    words: [
      { term: 'gross lease', means: 'a lease where the tenant pays one rent and the landlord pays the operating expenses' },
      { term: 'triple-net (NNN) lease', means: 'a lease where the tenant also pays taxes, insurance and maintenance' },
      { term: 'rent roll', means: 'a list of each tenant or unit with size, rent, lease dates and status' },
      { term: 'occupancy', means: 'the share of a building that is leased, by area or by units' },
      { term: 'rollover risk', means: 'the risk that leases ending soon will not be renewed at the same rent' },
      { term: 'in-place rent', means: 'the rent tenants are paying now, as opposed to market rent' },
      { term: 'market rent', means: 'the rent a new tenant would pay today for similar space' },
    ],
    homework: {
      deed: 'Find a commercial listing and decode its lease type',
      how: 'Search a commercial listing site for a small retail or office space for lease. Note the asking rent, whether it says NNN, gross or modified gross, and the square feet. Work out the yearly base rent. If it says NNN, find the estimated tax, insurance and maintenance charge per square foot and add it to find the tenant’s full yearly cost.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 're301-2',
    title: 'NOI and cap rates: what a building is worth',
    minutes: 14,
    goals: [
      'Build a pro forma down to net operating income',
      'Say what is in NOI and what is left out',
      'Value a property with a cap rate, and find a cap rate from a sale',
    ],
    steps: [
      {
        say: 'Investors buy income. A building is worth what its income is worth, so today we turn a rent roll into one number and then into a price.',
        board: {
          title: 'RE 301 · Lesson 2: NOI and Cap Rates',
          lines: [
            'The pro forma, from rent to NOI',
            'What counts as an operating expense',
            'Cap rate: the market’s price of income',
            'Value = NOI ÷ cap rate',
          ],
        },
      },
      { say: 'The word “forecast” matters. A seller’s pro forma is often rosy. A buyer builds his own from the leases and real bills.' },
      { say: 'A pro forma is a forecast of income and expenses for a year. Buyers build one for the year ahead, using the rent roll and real costs.' },
      {
        say: 'Here is a pro forma for a ten-unit building. Every investor builds one of these. Copy it down.',
        board: {
          title: 'A ten-unit pro forma (per year)',
          lines: [
            'Potential rent 10 × $1,500 × 12 = $180,000',
            'Vacancy 5% = −$9,000 · other income +$3,000 → EGI $174,000',
            'Taxes 20,000 · insurance 6,000 · utilities 11,000',
            'Repairs 12,000 · mgmt 8,700 · admin 3,000 · contracts 9,300',
            'Expenses $70,000 → NOI $104,000',
          ],
        },
      },
      { say: 'NOI is net operating income: income after the costs of running the building, and before anything about how the owner paid for it.' },
      {
        say: 'That is why some things stay out. Think: what would be true no matter who owned it and how they borrowed?',
        board: {
          title: 'In NOI, and not in NOI',
          lines: [
            'IN: taxes, insurance, utilities, repairs, payroll, a mgmt fee',
            'OUT: the mortgage payment (debt service)',
            'OUT: depreciation and the owner’s income taxes',
            'OUT: big replacements (capital), often shown below NOI',
          ],
        },
      },
      {
        lab: {
          title: 'In NOI or out?',
          at: 0,
          intro: 'Come to the demonstration table. Hector has laid out cards, one for each bill the building might send. Sort them into NOI or not.',
          steps: [
            {
              do: 'Turn over the property tax card',
              see: 'The county bill. Whoever owns the building owes it. It is an operating expense, so it comes out of income on the way to NOI.',
            },
            {
              do: 'Turn over the mortgage card',
              ask: 'The monthly mortgage payment. Is it subtracted to get NOI?',
              replies: ['Yes, it is a cost of the building', 'No, it depends on how the owner financed it'],
              right: 1,
              why: 'A buyer who paid cash has no mortgage, but the building is the same. NOI measures the property, so debt service stays out and is handled separately.',
            },
            {
              do: 'Turn over the new roof card',
              ask: 'A $60,000 roof replacement. Where does it go?',
              replies: ['In operating expenses, in the month paid', 'Below NOI, as a capital cost or a reserve'],
              right: 1,
              why: 'A roof lasts decades. Charging it all to one year would distort NOI. Investors count it as capital, or budget a yearly reserve for it.',
            },
            {
              do: 'Turn over the management fee card',
              ask: 'The owner manages the building herself and pays no fee. Should NOI include one?',
              replies: ['No, since no cash is paid', 'Yes, a buyer should charge a normal fee, since a new owner may not self-manage'],
              right: 1,
              why: 'Underwriters include a market-rate management fee, so the value reflects what any owner would face, not one owner’s free labor.',
            },
          ],
          record: 'In your own words: why is the loan payment left out of NOI?',
          after: 'That is the logic: NOI describes the building. Everything about the owner comes later.',
        },
      },
      {
        say: 'Now to price. Buyers compare buildings by the income they get per dollar paid. That ratio is the capitalization rate, the cap rate.',
        board: {
          title: 'The cap rate',
          lines: [
            'Cap rate = NOI ÷ price (or value)',
            'Value = NOI ÷ cap rate',
            'NOI $104,000 at 6.5% → $1,600,000',
            'It ignores the loan and the future: a snapshot',
          ],
        },
      },
      {
        check: {
          ask: 'A building produces NOI of $60,000 and sells for $1,000,000. What is its cap rate?',
          replies: ['0.6%', '6%', '16.7%', '60%'],
          right: 1,
          why: 'Cap rate is NOI ÷ price: 60,000 ÷ 1,000,000 = 0.06, or 6%. If you divided the other way, you found the price as a multiple of income.',
        },
      },
      { say: 'Where does a cap rate come from? The market. Take recent sales of similar buildings, find each NOI and price, and see what rate buyers accepted.' },
      {
        say: 'The cap rate is the price of risk. A safe, well-leased building in a strong city sells at a low cap rate. A riskier one must offer a higher rate.',
        board: {
          title: 'Same NOI, different cap rates',
          lines: [
            'NOI $104,000',
            'At 8.0%: $1,300,000 (riskier, cheaper)',
            'At 6.5%: $1,600,000',
            'At 5.2%: $2,000,000 (safer, pricier)',
          ],
        },
      },
      {
        check: {
          ask: 'Interest rates rise and buyers demand a higher cap rate for the same building and the same NOI. What happens to its value?',
          replies: ['It rises', 'It falls', 'It stays the same', 'It depends on the rent only'],
          right: 1,
          why: 'Value = NOI ÷ cap rate. A bigger divisor gives a smaller value. Cap rates and prices move in opposite directions.',
        },
      },
      {
        solve: {
          title: 'Value from NOI and a cap rate',
          prompt: 'A comparable building has NOI of $84,000. Similar buildings in the area have recently sold at a 7% cap rate. What is the value?',
          answer: 1200000,
          tolerance: 1000,
          unit: 'dollars',
          accept: ['$1,200,000', '1.2 million'],
          hints: [
            'Value = NOI ÷ cap rate. Write the 7% as a decimal.',
            '$84,000 ÷ 0.07.',
          ],
          solution: 'Value = 84,000 ÷ 0.07 = $1,200,000.',
          after: 'A million two. And if the seller asks more, you know the cap rate they are asking you to accept.',
        },
      },
      {
        solve: {
          title: 'The cap rate on a sale',
          prompt: 'A building sold for $2,400,000. Its NOI was $156,000. What cap rate did the buyer get? Give the percent.',
          answer: 6.5,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['6.5%'],
          hints: [
            'Cap rate = NOI ÷ price.',
            '156,000 ÷ 2,400,000 = 0.065. Write it as a percent.',
          ],
          solution: 'Cap rate = 156,000 ÷ 2,400,000 = 0.065, so 6.5%.',
          after: 'Now you can compare that sale with the one you are looking at.',
        },
      },
      { say: 'Reserves for replacements are a judgment. Many underwriters deduct a few hundred dollars per unit a year; lenders often insist on it.' },
      { say: 'A word of caution. A cap rate is a snapshot of one year’s income. It ignores growth, financing, taxes and the cost of fixing the building later.' },
      { say: 'Be consistent. If sales comps used NOI before reserves, use NOI before reserves for yours. Apples to apples, or the number lies.' },
      { pause: 'Questions on NOI or cap rates before we go on?' },
      {
        note: {
          prompt: 'In your own words: what does a lower cap rate say about a property, and what happens to its value?',
          example: 'A lower cap rate usually means buyers see it as safer, so they pay more per dollar of income. For the same NOI the value is higher.',
        },
      },
    ],
    recap: [
      'NOI is effective gross income minus operating expenses. It leaves out the loan, depreciation, income tax and big replacements.',
      'Underwrite a normal management fee even if the owner works for free.',
      'Cap rate = NOI ÷ price, and value = NOI ÷ cap rate. Get cap rates from recent sales of similar buildings.',
      'A lower cap rate means a higher price for the same income. Cap rate is a snapshot, not a full analysis.',
    ],
    words: [
      { term: 'pro forma', means: 'a forecast of a property’s income and expenses for a year' },
      { term: 'net operating income (NOI)', means: 'income after operating expenses, before debt service, depreciation and taxes' },
      { term: 'effective gross income', means: 'potential income minus vacancy and credit loss, plus other income' },
      { term: 'debt service', means: 'the loan payments, principal plus interest' },
      { term: 'capitalization rate', means: 'NOI divided by price; the yearly income return on the purchase price' },
      { term: 'capital expenditure', means: 'a large, rare cost that replaces or improves a major component' },
    ],
    homework: {
      deed: 'Find the cap rate on a listed property',
      how: 'Find a small multifamily or retail listing that states its NOI and asking price (a listing site or broker brochure). Divide NOI by price. Then ask: what expenses did they include? Is there a management fee? Is there a reserve? Rework the NOI with a 5% fee and a reserve of $300 per unit, and see how the cap rate changes.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 're301-3',
    title: 'Leverage: debt service, DSCR and cash-on-cash',
    minutes: 14,
    goals: [
      'Work out annual debt service and a debt service coverage ratio',
      'Find the cash flow after debt and the cash-on-cash return',
      'Explain when borrowing helps the return and when it hurts',
    ],
    steps: [
      {
        say: 'Few buyers pay all cash for an apartment building. Leverage means borrowing to buy. Today you see how it magnifies a return, in both directions.',
        board: {
          title: 'RE 301 · Lesson 3: Leverage',
          lines: [
            'Debt service: what the loan costs each year',
            'DSCR: can the building carry the loan?',
            'Cash-on-cash: the return on the cash you put in',
            'Leverage that helps and leverage that hurts',
          ],
        },
      },
      {
        say: 'Here is our deal. A building priced at $1,200,000, with NOI of $96,000. The buyer borrows 75% at 6.5% on a 30-year loan and puts down the rest.',
        board: {
          title: 'The deal',
          lines: [
            'Price $1,200,000 · NOI $96,000 (cap rate 8%)',
            'Loan 75% = $900,000 at 6.5%, 30 years',
            'Down payment (equity) = $300,000',
            'Closing costs ignored today, to keep it clean',
          ],
        },
      },
      { say: 'A lender asks two questions. Can the income pay the loan? And if the value falls, is the loan still safe? DSCR answers the first, LTV the second.' },
      { say: 'In RE 201 you learned the payment formula. Here it is: about $5,689 a month on $900,000. Times twelve gives the annual debt service.' },
      {
        say: 'Annual debt service is $68,263: twelve payments of principal and interest. The lender looks at it against the building’s income.',
        board: {
          title: 'Debt service coverage ratio',
          lines: [
            'DSCR = NOI ÷ annual debt service',
            '96,000 ÷ 68,263 = 1.41',
            '1.00 means NOI exactly covers the loan payment',
            'Lenders often ask for about 1.20–1.35 or more',
          ],
        },
      },
      {
        check: {
          ask: 'A property has NOI of $90,000 and annual debt service of $72,000. What is the DSCR?',
          replies: ['0.80', '1.25', '1.80', '18,000'],
          right: 1,
          why: '90,000 ÷ 72,000 = 1.25. The building earns $1.25 for every $1.00 of loan payment. The inverse, 0.80, would mean it falls short.',
        },
      },
      {
        lab: {
          title: 'Reading the lender’s term sheet',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has a lender’s term sheet for our pretend deal. Lenders decide on the numbers, so read it with me.',
          steps: [
            {
              do: 'Find the loan terms',
              see: 'Loan amount $900,000. Rate 6.5%, fixed. Amortized over 30 years. The lender wants a minimum DSCR of 1.25 on the first year’s NOI.',
            },
            {
              do: 'Compute the DSCR',
              ask: 'NOI is $96,000 and annual debt service is $68,263. Does it pass 1.25?',
              replies: ['Yes, it is about 1.41', 'No, it is about 1.10', 'It cannot be told from this'],
              right: 0,
              why: '96,000 ÷ 68,263 = 1.41, above the 1.25 minimum. The loan passes with a cushion if NOI slips a little.',
            },
            {
              do: 'Find the cash left after the loan',
              see: 'Cash flow before tax = NOI minus debt service = $96,000 − $68,263 = $27,737 a year. That is what the owner has left, before income taxes.',
            },
            {
              do: 'Compute cash-on-cash',
              ask: 'Cash flow is $27,737 on a $300,000 down payment. What is the cash-on-cash return?',
              replies: ['About 9.2%', 'About 2.3%', 'About 23%'],
              right: 0,
              why: 'Cash-on-cash = yearly cash flow ÷ cash invested: 27,737 ÷ 300,000 = 9.2%. It measures the return on the owner’s own cash, not on the whole price.',
            },
            {
              do: 'Compare with an all-cash purchase',
              see: 'All cash, the owner earns NOI ÷ price = 96,000 ÷ 1,200,000 = 8.0%. Borrowing lifted the return on his own cash from 8.0% to 9.2%.',
            },
          ],
          record: 'In your own words: why did borrowing raise the return in this deal?',
          after: 'The loan cost less per dollar than the building earned. That is positive leverage.',
        },
      },
      {
        say: 'The loan costs 68,263 ÷ 900,000 = 7.58% of the loan a year, counting principal. Call that the loan constant. The building earns 8%.',
        board: {
          title: 'When leverage helps',
          lines: [
            'Loan constant = annual debt service ÷ loan = 7.58%',
            'Cap rate 8.0% > loan constant 7.58%: helps',
            'Rate rises to 8.5%: debt service $83,043',
            'DSCR 1.16 · cash-on-cash 4.3%: it hurts',
          ],
        },
      },
      {
        check: {
          ask: 'The loan constant is higher than the property’s cap rate. What does borrowing do to the owner’s cash-on-cash return?',
          replies: ['Raises it', 'Lowers it compared with all cash', 'Leaves it exactly the same', 'Makes the DSCR above 2'],
          right: 1,
          why: 'If the debt costs more each year than the property earns on that money, the extra borrowing drags down the return on the owner’s cash. That is negative leverage.',
        },
      },
      { say: 'Part of each payment is principal, which builds the owner’s equity but is not profit. Cash-on-cash counts only the cash left in his pocket.' },
      { say: 'Real analysis adds closing costs to the cash invested. That lowers the return a little, so never leave them out of your own deals.' },
      { say: 'Leverage also adds risk. If NOI falls 20%, the loan payment does not. With a thin DSCR, one empty month or one big repair can take the owner to zero.' },
      {
        solve: {
          title: 'The biggest loan the NOI supports',
          prompt: 'A property has NOI of $150,000. The lender requires a DSCR of at least 1.25, and the loan costs 8% a year of the loan amount in debt service (the loan constant). What is the largest loan?',
          answer: 1500000,
          tolerance: 1000,
          unit: 'dollars',
          accept: ['$1,500,000'],
          hints: [
            'First find the most debt service the NOI can carry: NOI ÷ DSCR.',
            '150,000 ÷ 1.25 = $120,000 a year. Divide that by the loan constant, 0.08.',
          ],
          solution: 'Maximum debt service = 150,000 ÷ 1.25 = $120,000. Maximum loan = 120,000 ÷ 0.08 = $1,500,000.',
          after: 'That is how lenders size a loan. The building’s income sets the limit, not the buyer’s hopes.',
        },
      },
      {
        solve: {
          title: 'Cash-on-cash return',
          prompt: 'A buyer puts $240,000 into a property. After debt service the property produces $18,000 of cash a year. What is the cash-on-cash return? Give the percent.',
          answer: 7.5,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['7.5%'],
          hints: [
            'Cash-on-cash = yearly cash flow ÷ cash invested.',
            '18,000 ÷ 240,000 = 0.075.',
          ],
          solution: 'Cash-on-cash = 18,000 ÷ 240,000 = 0.075, or 7.5%.',
          after: 'Seven and a half. Now you can compare that with a savings account or a stock fund, fairly.',
        },
      },
      { say: 'Rate type matters. A fixed rate locks the payment. A floating rate can rise, and a rise can drop a deal below its DSCR.' },
      { say: 'Always stress-test. Cut NOI 10% and raise the rate a point. If the deal still pays its loan, the owner can sleep at night.' },
      { say: 'Cash-on-cash has a weakness. It looks at one year, ignores the loan paydown and any sale, and ignores taxes. The next lesson fixes the time part.' },
      { pause: 'Questions on debt service, DSCR or cash-on-cash?' },
      {
        explain: {
          ask: 'In your own words: how can borrowing raise a deal’s return, and what is the risk that comes with it?',
          look: ['loan', 'cost', 'return', 'risk', 'payment', 'cash'],
          model: 'If the property earns more on each borrowed dollar than the loan costs, the owner’s return on his own cash goes up. But the loan payment is fixed, so a drop in income can leave too little cash to pay it.',
        },
      },
    ],
    recap: [
      'Annual debt service is twelve loan payments. DSCR = NOI ÷ annual debt service, and lenders want a cushion above 1.00.',
      'Cash flow before tax = NOI − debt service. Cash-on-cash = that cash flow ÷ cash invested.',
      'Leverage helps when the cap rate is above the loan constant, and hurts when it is below.',
      'A loan is sized from NOI: the most debt service is NOI ÷ DSCR, then divide by the loan constant.',
    ],
    words: [
      { term: 'leverage', means: 'using borrowed money to buy a property' },
      { term: 'debt service', means: 'the yearly loan payments, principal plus interest' },
      { term: 'DSCR', means: 'debt service coverage ratio: NOI divided by annual debt service' },
      { term: 'loan constant', means: 'annual debt service divided by the loan amount' },
      { term: 'cash-on-cash return', means: 'yearly cash flow after debt, divided by the cash the owner invested' },
      { term: 'equity', means: 'the owner’s own cash in the deal: price minus the loan' },
      { term: 'negative leverage', means: 'when the loan costs more than the property earns, lowering the owner’s return' },
    ],
    homework: {
      deed: 'Run one deal at two interest rates',
      how: 'Take a deal: price, NOI, a loan of about 70% of price. Use a free online mortgage calculator for the monthly payment at 6% and again at 8%. For each, compute annual debt service, DSCR, cash flow and cash-on-cash. Write one sentence on which rate still passes a 1.25 DSCR, and what that says about rate risk.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 're301-4',
    title: 'Cash flows over time: NPV, IRR and taxes',
    minutes: 14,
    goals: [
      'Discount a future dollar to today and compute a net present value',
      'Explain IRR and compare it to a required return',
      'Describe how depreciation and the sale affect the owner’s taxes',
    ],
    steps: [
      {
        say: 'A rental does not pay once. It pays for years, then sells. To judge it, you must compare dollars that arrive at different times.',
        board: {
          title: 'RE 301 · Lesson 4: Cash Flows Over Time',
          lines: [
            'Present value: a future dollar, in today’s dollars',
            'NPV: the whole deal in one number',
            'IRR: the deal’s own rate of return',
            'Taxes: depreciation and the sale',
          ],
        },
      },
      { say: 'A dollar today beats a dollar next year, since today’s dollar can earn something. How much less is next year’s? It depends on your required return.' },
      {
        say: 'Your required return is called the discount rate. If you could earn 10% elsewhere, $110 in a year is worth $100 today.',
        board: {
          title: 'Present value',
          lines: [
            'PV = future amount ÷ (1 + r)^years',
            '$110 in 1 year at 10%: 110 ÷ 1.10 = $100',
            '$1,210 in 2 years at 10%: 1,210 ÷ 1.21 = $1,000',
            'Farther away or a higher rate: smaller PV',
          ],
        },
      },
      {
        check: {
          ask: 'At a 10% discount rate, what is $1,331 received in 3 years worth today?',
          replies: ['$1,000', '$1,100', '$1,331', '$1,001'],
          right: 0,
          why: '1.10³ = 1.331. So 1,331 ÷ 1.331 = $1,000. Each year divides by another 1.10.',
        },
      },
      {
        lab: {
          title: 'A deal on a timeline',
          at: 0,
          intro: 'Come to the demonstration table. A timeline is laid out with coins for each year. We will bring every coin back to today.',
          steps: [
            {
              do: 'Place the cash you pay today',
              see: 'At year 0 the buyer pays $200,000. Money out is negative, so the timeline starts with −200,000.',
            },
            {
              do: 'Place the rents and the sale',
              see: 'Years 1 and 2: $20,000 of cash flow each. Year 3: $20,000 plus $230,000 from selling, so $250,000. The timeline reads −200,000, 20,000, 20,000, 250,000.',
            },
            {
              do: 'Discount year 3',
              ask: 'At 10%, what is the $250,000 of year 3 worth today?',
              replies: ['About $187,800', 'About $227,300', 'About $250,000'],
              right: 0,
              why: '250,000 ÷ 1.331 = about $187,800. A big sum three years out is worth a lot less today.',
            },
            {
              do: 'Add the discounted coins',
              see: 'Year 1: 20,000 ÷ 1.10 = 18,182. Year 2: 20,000 ÷ 1.21 = 16,529. Year 3: 187,829. Together, $222,540 in today’s dollars.',
            },
            {
              do: 'Compare it with the price paid',
              ask: 'The buyer pays $200,000 today for $222,540 of present value. What is the deal worth to him?',
              replies: ['A loss of $22,540', 'A gain of $22,540 in today’s dollars', 'It is exactly break-even'],
              right: 1,
              why: '222,540 − 200,000 = +22,540. That is the net present value, NPV. It is positive, so the deal beats his 10% requirement.',
            },
          ],
          record: 'In your own words: what does a positive NPV tell an investor?',
          after: 'That is the whole method. Bring every dollar to the same date, then add.',
        },
      },
      {
        say: 'Net present value adds the discounted cash flows, with the price as a negative. Above zero, the deal earns more than your required return.',
        board: {
          title: 'NPV and IRR',
          lines: [
            'NPV = sum of discounted cash flows, price negative',
            'NPV > 0: beats your required return. Do it.',
            'IRR: the discount rate that makes NPV equal zero',
            'Above the hurdle rate: accept. Below: pass.',
          ],
        },
      },
      {
        say: 'IRR is the internal rate of return: the deal’s own yearly rate. For that last deal, IRR is about 14.3%. Our 10% hurdle is lower, so it passes.',
      },
      {
        check: {
          ask: 'A deal’s IRR is 8%, and you require 10%. What does that mean for its NPV at 10%?',
          replies: ['NPV is positive', 'NPV is negative', 'NPV is zero', 'It cannot be told'],
          right: 1,
          why: 'NPV is zero at the IRR. At a higher discount rate, 10%, it is lower, so negative. IRR below your hurdle means the deal falls short.',
        },
      },
      {
        solve: {
          title: 'Net present value',
          prompt: 'A buyer pays $200,000. The property gives $20,000 at the end of years 1 and 2, and $250,000 at the end of year 3 (rent plus sale). At a 10% discount rate, what is the NPV? Use 0.9091, 0.8264 and 0.7513 as the factors.',
          answer: 22540,
          tolerance: 60,
          unit: 'dollars',
          accept: ['$22,540'],
          hints: [
            'Multiply each year’s cash by its factor: 20,000 × 0.9091, 20,000 × 0.8264, 250,000 × 0.7513.',
            'About 18,182 + 16,528 + 187,825 = 222,535. Then subtract the $200,000 paid today.',
          ],
          solution: '20,000 × 0.9091 = 18,182. 20,000 × 0.8264 = 16,528. 250,000 × 0.7513 = 187,825. Sum 222,535. NPV = 222,535 − 200,000 = $22,535 (unrounded factors give $22,540).',
          after: 'Positive, so it beats 10%. A spreadsheet does this in one line with an NPV or IRR function.',
        },
      },
      { say: 'Two cautions. IRR can mislead on odd cash flows, and says nothing about size. A 30% IRR on $5,000 may matter less than 12% on $500,000.' },
      { say: 'In practice, nobody discounts by hand. A spreadsheet has NPV and IRR functions, and you will use them in the homework.' },
      { say: 'The sale price is the biggest guess in any model. Test it. What if the buyer’s cap rate at sale is a point higher? Good analysts show that case.' },
      {
        say: 'Now taxes, in general terms for the U.S.; a CPA tailors them. Rental profit is taxed, but one big deduction needs no cash: depreciation.',
        board: {
          title: 'Depreciation (U.S. overview)',
          lines: [
            'Buildings wear out on paper: a deduction, not cash spent',
            'Residential rental: straight-line over 27.5 years',
            'Commercial (nonresidential): 39 years',
            'Land is never depreciated',
          ],
        },
      },
      {
        solve: {
          title: 'Yearly depreciation',
          prompt: 'A rental apartment building is bought for $1,200,000. The land is worth $210,000. Using 27.5 years straight-line, what is the yearly depreciation on the building?',
          answer: 36000,
          tolerance: 10,
          unit: 'dollars a year',
          accept: ['$36,000'],
          hints: [
            'Take out the land first. Only the building is depreciated.',
            'Building = 1,200,000 − 210,000 = $990,000. Divide by 27.5.',
          ],
          solution: 'Building cost = 1,200,000 − 210,000 = $990,000. Depreciation = 990,000 ÷ 27.5 = $36,000 a year.',
          after: 'That $36,000 lowers taxable income, though no cash leaves. It is why rentals can pay little tax in early years.',
        },
      },
      { say: 'On a sale, tax comes back. Gain on property held over a year is generally taxed at long-term rates; past depreciation is “recaptured” at up to 25%.' },
      { say: 'A 1031 exchange can defer that tax by trading into other real property on strict deadlines. Rules change, so see a CPA before you buy or sell.' },
      { say: 'So the full picture: income, loan, timing and tax. A deal that survives all four, and a sale that comes in low, is a deal worth doing.' },
      { pause: 'Questions on NPV, IRR or taxes before we finish?' },
      {
        note: {
          prompt: 'In your own words: why is a deal with a positive NPV at 10% worth doing if you require 10%?',
          example: 'A positive NPV means the deal returns more than my required 10%, after bringing every dollar to today’s value.',
        },
      },
    ],
    recap: [
      'Present value = future amount ÷ (1 + r)^years. Farther cash, or a higher rate, is worth less today.',
      'NPV adds discounted cash flows with the price negative. Above zero beats your required return. IRR is the rate where NPV equals zero.',
      'Test the sale price. Cash flows after the sale are the biggest guess in any model.',
      'U.S. overview: building cost, not land, is depreciated (27.5 years residential, 39 commercial). Recapture and capital gains apply on sale; see a CPA.',
    ],
    words: [
      { term: 'discount rate', means: 'the return you require, used to bring future cash back to today' },
      { term: 'present value', means: 'what a future amount of money is worth today at a given discount rate' },
      { term: 'net present value (NPV)', means: 'the sum of discounted cash flows, with the price paid as a negative' },
      { term: 'internal rate of return (IRR)', means: 'the discount rate at which NPV is zero; the deal’s own rate of return' },
      { term: 'hurdle rate', means: 'the minimum return an investor requires to accept a deal' },
      { term: 'depreciation', means: 'a tax deduction that spreads a building’s cost over its tax life, with no cash outlay' },
      { term: '1031 exchange', means: 'a U.S. tax rule allowing deferral of gain by trading into like-kind real property' },
    ],
    homework: {
      deed: 'Build an NPV and IRR in a free spreadsheet',
      how: 'In Google Sheets or Excel, type a deal in one row: year 0 as a negative price, then five years of cash flow, with the last year including a sale. Use =NPV(rate, years 1–5) plus the year 0 amount, and =IRR(range) on the whole row. Change the sale price by 10% each way and write down how NPV and IRR move.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A tenant on a triple-net lease owes its share of property taxes, insurance and maintenance. Compared with a gross lease at the same headline rent, the landlord:',
    replies: ['Keeps more, since the tenant pays the expenses', 'Keeps less', 'Keeps the same', 'Pays the tenant’s taxes'],
    right: 0,
    why: 'Under a gross lease the landlord pays the expenses out of the rent. Under NNN the tenant pays them, so the base rent is mostly the owner’s.',
  },
  {
    ask: 'A rent roll shows 12,000 sq ft in a building with 15,000 sq ft of rentable space. What is occupancy by area?',
    replies: ['75%', '80%', '125%', '12%'],
    right: 1,
    why: 'Leased ÷ total = 12,000 ÷ 15,000 = 0.80, or 80%.',
  },
  {
    ask: 'Which of these is NOT subtracted to get NOI?',
    replies: ['Property taxes', 'The management fee', 'The mortgage payment', 'Insurance'],
    right: 2,
    why: 'NOI measures the property regardless of how it is financed, so debt service stays out. Taxes, insurance and a management fee are operating expenses.',
  },
  {
    ask: 'A building has NOI of $120,000. Buyers in the area accept an 8% cap rate. What is its value?',
    replies: ['$960,000', '$1,200,000', '$1,500,000', '$1,920,000'],
    right: 2,
    why: 'Value = NOI ÷ cap rate = 120,000 ÷ 0.08 = $1,500,000.',
  },
  {
    ask: 'Two buildings have equal NOI. One is new, in a strong market, with long leases. The other is old, with short leases. Which most likely sells at the lower cap rate?',
    replies: ['The old one', 'They must have the same rate', 'Neither can be priced', 'The new one, since buyers see it as safer'],
    right: 3,
    why: 'Cap rate is the price of risk. A safer property gets a lower cap rate, so a higher price for the same income.',
  },
  {
    ask: 'A property has NOI of $200,000 and annual debt service of $160,000. What is the DSCR?',
    replies: ['0.80', '1.25', '1.60', '40,000'],
    right: 1,
    why: '200,000 ÷ 160,000 = 1.25. Dividing the other way gives 0.80, which would mean the income falls short of the loan payment.',
  },
  {
    ask: 'An owner invests $400,000 of his own cash. After debt service the property gives $30,000 a year. What is cash-on-cash?',
    replies: ['5%', '13.3%', '30%', '7.5%'],
    right: 3,
    why: 'Cash flow ÷ cash invested = 30,000 ÷ 400,000 = 0.075, or 7.5%.',
  },
  {
    ask: 'A property’s cap rate is 6%. The loan’s constant is 7.5%. What does the loan do to the owner’s cash-on-cash compared with all cash?',
    replies: ['Lowers it', 'Raises it', 'No effect', 'Doubles it'],
    right: 0,
    why: 'The debt costs 7.5% a year, which is more than the 6% the property earns. That is negative leverage, so it lowers the return on the owner’s cash.',
  },
  {
    ask: 'At a 10% discount rate, what is $2,420 received in 2 years worth today?',
    replies: ['$2,000', '$2,200', '$2,400', '$2,420'],
    right: 0,
    why: '1.10² = 1.21. So 2,420 ÷ 1.21 = $2,000.',
  },
  {
    ask: 'An investor requires 12%. A deal has an IRR of 9% and a negative NPV at 12%. What is the right call?',
    replies: ['Accept it', 'Pass, since it falls short of the required return', 'Borrow more and accept it', 'Ignore the NPV and use cap rate'],
    right: 1,
    why: 'IRR under the hurdle rate and a negative NPV both say the deal returns less than required. Borrowing more would not change that.',
  },
];
