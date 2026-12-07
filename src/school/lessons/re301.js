// RE 301 — Real Estate Investment Analysis. Professor Bayo Oyelaran, the Model
// Apartment, in the Land Office. Sixteen lessons and the final test; the shape is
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

  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 're301-5',
    title: 'From a messy rent roll to an honest NOI',
    minutes: 13,
    goals: [
      'Build a full pro forma for a 12-unit building, line by line',
      'Check a rent roll against the leases and catch what it hides',
      'Fix a seller’s NOI that leaves out real expenses',
    ],
    steps: [
      {
        say: 'In lesson 2 you met NOI. Today you build one for a real-sized building, from a rent roll that is not as clean as it looks.',
        board: {
          title: 'RE 301 · Lesson 5: An Honest NOI',
          lines: [
            'A worked pro forma: 12 units',
            'The rent roll against the leases',
            'The seller’s NOI, corrected',
            'Checking your own work',
          ],
        },
      },
      { say: 'Here is the building. Twelve apartments: eight rent for $1,200 a month and four for $1,400. There is a coin laundry in the basement.' },
      {
        say: 'Start at the top: gross potential rent, every unit full at its rent for a year. Then take out vacancy and add other income.',
        board: {
          title: 'Worked case: the top half',
          lines: [
            'GPR: (8 × $1,200 + 4 × $1,400) × 12 = $182,400',
            'Less vacancy and credit loss, 5%: −$9,120',
            'Plus laundry income: +$3,600',
            'Effective gross income (EGI): $176,880',
          ],
        },
      },
      {
        say: 'Now the expenses an owner really pays. Six lines, and every one belongs, even when the seller manages it himself.',
        board: {
          title: 'Worked case: the bottom half',
          lines: [
            'Taxes $21,000 · Insurance $9,500',
            'Water, sewer, common power $14,400',
            'Repairs $12,000 · Management 5% of EGI $8,844',
            'Reserves $300 × 12 units = $3,600',
            'Expenses $69,344 → NOI $107,536',
          ],
        },
      },
      {
        check: {
          ask: 'The seller manages the building himself and shows no management fee. What should your pro forma do?',
          replies: ['Leave it out, since he pays none', 'Include a market fee, since a buyer would pay someone', 'Add it only if rents rise', 'Subtract it from the price instead'],
          right: 1,
          why: 'NOI measures the building, not the owner’s free labor. Your time has a cost, and a lender will add a market fee whether you do or not.',
        },
      },
      { say: 'Reserves are money set aside each year for big replacements: roofs, water heaters, flooring. Lenders often underwrite $250 to $350 a unit a year.' },
      { say: 'Vacancy and credit loss covers empty months and rent that is never collected. Use the local market’s rate, and never zero, even in a full building.' },
      { say: 'Who pays the utilities matters too. Here the owner pays water, sewer and the hall lights. The tenants pay their own electricity and heat.' },
      {
        lab: {
          title: 'Checking the rent roll against the leases',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has the seller’s rent roll and the actual lease files. A buyer’s analyst always reads both.',
          steps: [
            {
              do: 'Compare unit 4 with its lease',
              see: 'The roll says $1,250 a month. The lease says $1,250, but with the first month free on a 12-month term. That free month is a concession.',
            },
            {
              do: 'Work out unit 4’s real rent',
              ask: 'Over the 12-month lease, what does unit 4 really pay per month on average?',
              replies: ['$1,250', 'About $1,146', 'About $1,042'],
              right: 1,
              why: '11 paid months × $1,250 = $13,750 a year, divided by 12 = about $1,146. The roll overstated it by about $104 a month.',
            },
            {
              do: 'Check unit 7’s file',
              see: 'The roll marks unit 7 occupied. The file holds a move-out notice dated last month. The unit is empty, and the roll is out of date.',
            },
            {
              do: 'Count the security deposits',
              see: 'The roll lists $14,400 of deposits. The deposits belong to the tenants. They pass to the buyer at closing, usually as a credit, so they are checked too.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right next step with these gaps?',
              replies: ['Ignore them, rent rolls are always a bit off', 'Underwrite the real rents and ask the seller to explain', 'Walk away at once'],
              right: 1,
              why: 'Use the rents the leases prove, and ask. Small gaps are common, but they change NOI, and NOI sets the price.',
            },
          ],
          record: 'In your own words: name two things a rent roll can hide that the leases show.',
          after: 'Good. A rent roll is the seller’s summary. The leases are the proof.',
        },
      },
      { say: 'Now a mistake that costs buyers real money. A seller’s statement shows a beautiful NOI because a few honest lines are simply missing.' },
      {
        solve: {
          title: 'Correct the seller’s NOI',
          prompt: 'A seller shows a 12-unit building with EGI of $200,000, expenses of $50,000 and NOI of $150,000. He self-manages and shows no reserves. You add management at 5% of EGI and reserves of $300 a unit. What NOI do you underwrite?',
          answer: 136400,
          tolerance: 10,
          unit: 'dollars a year',
          accept: ['$136,400'],
          hints: [
            'Management = 5% of $200,000. Reserves = 12 × $300.',
            'Expenses become 50,000 + 10,000 + 3,600 = $63,600. Subtract from EGI.',
          ],
          solution: 'Management = 0.05 × 200,000 = $10,000. Reserves = 12 × 300 = $3,600. Expenses = 50,000 + 10,000 + 3,600 = $63,600. NOI = 200,000 − 63,600 = $136,400.',
          after: 'That is $13,600 less NOI. At a 7% cap rate, it is almost $200,000 of price.',
        },
      },
      {
        say: 'Then check yourself with the expense ratio: expenses divided by EGI. Older apartment buildings often run about 35% to 50%.',
        board: {
          title: 'Check your own pro forma',
          lines: [
            'Expense ratio = expenses ÷ EGI',
            'Seller: 50,000 ÷ 200,000 = 25%. Too good?',
            'Yours: 63,600 ÷ 200,000 = 32%',
            'Vacancy zero? Management missing? Reserves missing?',
            'Taxes reset at sale? Check your county.',
          ],
        },
      },
      { say: 'A low ratio is not proof of a mistake, but it is a flag. Ask what is missing, or who pays the utilities, before you believe it.' },
      { say: 'Watch the taxes too. In many places a sale triggers a new assessment, so the seller’s tax bill may be far below the one you will pay.' },
      {
        check: {
          ask: 'Your expense ratio for an older 20-unit building comes out at 18%. What is the best reading?',
          replies: ['A great deal, buy it fast', 'A flag: something is probably missing or the tenants pay more than usual', 'Normal for every building', 'Proof the seller lied'],
          right: 1,
          why: 'It is far below the usual range, so look for the reason: missing lines, tenants paying utilities, or old taxes. It is a question, not yet an accusation.',
        },
      },
      { say: 'Last, work your NOI backward. EGI minus every expense line should match. If the parts do not add to the whole, find the slip now, not at closing.' },
      { pause: 'Questions on the pro forma, the lab or the seller’s missing lines?' },
      {
        note: {
          prompt: 'In your own words: list the expense lines a seller most often leaves out, and why a buyer must add them back.',
          example: 'Management, reserves and the new property tax after a sale. A buyer will pay all three, and a lender will count them.',
        },
      },
    ],
    recap: [
      'Pro forma: GPR, less vacancy and credit loss, plus other income, is EGI. Subtract every operating expense to reach NOI.',
      'Read the leases, not just the roll: concessions, empty units and deposits change the real income.',
      'Add back what sellers leave out: a market management fee, reserves and the taxes after a sale.',
      'Check yourself with the expense ratio. Far below the usual range is a flag to ask about.',
    ],
    words: [
      { term: 'gross potential rent (GPR)', means: 'the rent if every unit were rented all year at its scheduled rent' },
      { term: 'effective gross income (EGI)', means: 'gross potential rent less vacancy and credit loss, plus other income' },
      { term: 'concession', means: 'a discount to win a tenant, such as a free month of rent' },
      { term: 'replacement reserve', means: 'money set aside each year for big future replacements' },
      { term: 'expense ratio', means: 'operating expenses divided by effective gross income' },
      { term: 'credit loss', means: 'rent that is owed but never collected' },
    ],
    homework: {
      deed: 'Rebuild a listed building’s NOI with every expense line',
      how: '1. On a listing site such as LoopNet, Crexi or Zillow, find a small apartment building (5 to 20 units) for sale that shows its rents or income. 2. In a spreadsheet, build its pro forma: GPR, 5% vacancy, other income, EGI. 3. Add every expense line: taxes (from the county site), insurance, utilities, repairs, management at 5% to 8% and reserves at $300 a unit. 4. Compare your NOI with the listing’s and write two sentences on the gap. Save the file.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 're301-6',
    title: 'Cap rates from real sales, and how much they move',
    minutes: 13,
    goals: [
      'Pull a market cap rate from a set of comparable sales',
      'Value a building and test how much a small cap rate change moves it',
      'Catch the common mismatches between NOI and cap rate',
    ],
    steps: [
      {
        say: 'In lesson 2 a cap rate was handed to you. At work you find it yourself, from recent sales of similar buildings. Today you practice that.',
        board: {
          title: 'RE 301 · Lesson 6: Cap Rates from Sales',
          lines: [
            'Cap rate = NOI ÷ sale price, for each comp',
            'Pick a range, then a rate for your building',
            'Value = NOI ÷ cap rate',
            'Test it: what if the rate moves?',
          ],
        },
      },
      { say: 'A comp is a comparable sale: a similar building, nearby, sold recently. The NOI behind each sale usually comes from a broker or a data service.' },
      { say: 'Analysts pull comps from data services such as CoStar, brokers’ market reports and county sale records. Each has gaps, so cross-check.' },
      {
        say: 'Three apartment sales in the same part of town, all in the last year. Work out each cap rate with me.',
        board: {
          title: 'Three comps',
          lines: [
            'Comp 1: $1,500,000, NOI $105,000 → 7.0%',
            'Comp 2: $2,000,000, NOI $130,000 → 6.5%',
            'Comp 3: $1,200,000, NOI $81,600 → 6.8%',
            'Range: 6.5% to 7.0%. Middle: about 6.75%',
          ],
        },
      },
      { say: 'Then think, do not just average. Is your building newer or older than the comps? Better or worse street? Longer leases? Risk moves the rate.' },
      { say: 'Older sales need care too. If rates have moved since a comp sold, its cap rate may be stale. Lean on the most recent sales.' },
      {
        check: {
          ask: 'Your building is older than all three comps and needs a new roof soon. Where in the 6.5% to 7.0% range do you lean?',
          replies: ['Toward 6.5%, a lower rate', 'Toward 7.0% or a bit above, a higher rate', 'Exactly the average, always', 'Below 6.5%'],
          right: 1,
          why: 'More risk or more work means buyers pay less for each dollar of NOI, so a higher cap rate. Some buyers instead take the roof cost off the price.',
        },
      },
      {
        solve: {
          title: 'Value the building',
          prompt: 'Your building’s NOI, with every expense line, is $108,000. You choose a 6.75% cap rate from the comps. What is it worth?',
          answer: 1600000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$1,600,000', '1.6 million'],
          hints: [
            'Value = NOI ÷ cap rate. Write 6.75% as 0.0675.',
            '108,000 ÷ 0.0675.',
          ],
          solution: 'Value = 108,000 ÷ 0.0675 = $1,600,000.',
          after: 'Now check it against the comps per unit. Twelve units at $1.6 million is about $133,000 a unit.',
        },
      },
      {
        say: 'A second test: price per unit. Divide each comp’s price by its units. If your value per unit is far from theirs, find out why.',
        board: {
          title: 'Two checks on a value',
          lines: [
            'Cap rate: NOI ÷ price',
            'Price per unit (or per square foot)',
            'Both should tell a similar story',
            'If they disagree, look at rents and condition',
          ],
        },
      },
      { say: 'Now the hard truth of cap rates: small changes move value a lot. Half a point sounds like nothing. Watch what it does.' },
      {
        solve: {
          title: 'Half a point of cap rate',
          prompt: 'The same building, NOI $108,000. If buyers want 7.25% instead of 6.75%, how many dollars of value does it lose? Round to the nearest dollar.',
          answer: 110345,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$110,345'],
          hints: [
            'Value at 7.25% = 108,000 ÷ 0.0725.',
            'That is about $1,489,655. Subtract it from $1,600,000.',
          ],
          solution: 'At 6.75%: $1,600,000. At 7.25%: 108,000 ÷ 0.0725 = $1,489,655. The loss is about $110,345, almost 7% of the value.',
          after: 'Half a point took off over $110,000 with no change at all in the building. Rates matter.',
        },
      },
      { say: 'Cap rates move with interest rates and with buyers’ mood. When borrowing got much more expensive in 2022 and 2023, cap rates rose in many markets.' },
      {
        say: 'And the mismatch mistakes. A cap rate only means something with the right NOI beside it.',
        board: {
          title: 'Cap rate mismatches',
          lines: [
            'Trailing NOI (last 12 months) vs forward NOI (next 12)',
            'Broker’s “pro forma” NOI with a market cap rate',
            'NOI missing management or reserves',
            'Comps from a different kind of building',
          ],
        },
      },
      { say: 'A listing that says “7% cap on pro forma” often means future rents the building does not yet earn. Ask for the cap rate on today’s actual NOI.' },
      { say: 'Check yourself the same way each time: recompute every comp’s cap rate from its own price and NOI, and make sure your NOI has every expense line.' },
      {
        check: {
          ask: 'A broker calls a building “a 7% cap on pro forma.” On its actual last-12-month NOI it is 5.8%. Which tells you what you are buying today?',
          replies: ['The 7%, since it is higher', 'The 5.8%, the cap rate on actual income', 'Neither number means anything', 'Their average, 6.4%'],
          right: 1,
          why: 'You pay for the income the building earns now. Future rent growth is a hope you must earn with work and risk, so do not pay for it all up front.',
        },
      },
      { pause: 'Questions on comps, choosing a rate or the mismatches?' },
      {
        explain: {
          ask: 'In your own words: why should you never put a broker’s pro forma NOI over a cap rate taken from actual sales?',
          look: ['actual', 'future', 'comps', 'overpay', 'NOI'],
          model: 'Comp cap rates come from what buildings actually earned when they sold. A pro forma NOI is a hope about the future. Mixing them makes the value too high, so you overpay.',
        },
      },
    ],
    recap: [
      'Find a market cap rate from recent comparable sales: each comp’s NOI ÷ price. Then adjust for your building’s risk.',
      'Value = NOI ÷ cap rate. Check it against price per unit or per square foot.',
      'Small cap rate changes move value a lot. Half a point on $108,000 of NOI is about $110,000.',
      'Match like with like: actual NOI with actual-sale cap rates, never a broker’s pro forma NOI.',
    ],
    words: [
      { term: 'comparable sale (comp)', means: 'a recent sale of a similar property nearby, used to judge value' },
      { term: 'trailing NOI', means: 'the NOI the property actually earned over the last twelve months' },
      { term: 'forward NOI', means: 'the NOI expected over the next twelve months' },
      { term: 'price per unit', means: 'a sale price divided by the number of apartments' },
      { term: 'pro forma NOI', means: 'a projected NOI, often using hoped-for rents' },
    ],
    homework: {
      deed: 'Find three local apartment sales and pull a cap rate range',
      how: '1. Search recent sales of small apartment buildings in your area on a listing site, a broker’s market report or the county’s sale records. 2. Find three where both the price and the NOI or cap rate are stated. 3. In a spreadsheet, work out each cap rate and price per unit. 4. Write down the range and the rate you would use for a typical older building there, with one sentence on why. Save it.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 're301-7',
    title: 'How big a loan? LTV, DSCR and debt yield together',
    minutes: 13,
    goals: [
      'Size a loan by loan-to-value, by DSCR and by debt yield',
      'Know that the smallest of the three is the loan you get',
      'Work out the cash a buyer must bring to closing',
    ],
    steps: [
      {
        say: 'In lesson 3 you tested a loan with DSCR. A lender goes further: it sizes the loan three ways and gives you the smallest. Today you practice that.',
        board: {
          title: 'RE 301 · Lesson 7: Sizing the Loan',
          lines: [
            'Loan-to-value (LTV): a share of the price',
            'DSCR: income must cover the payment',
            'Debt yield: NOI as a share of the loan',
            'The smallest answer is your loan',
          ],
        },
      },
      { say: 'The mortgage constant is the yearly payment per dollar of loan. A 30-year loan at about 6.4% has a constant of about 7.5%.' },
      {
        say: 'Worked case: our 12-unit building at $1,600,000 with NOI of $108,000. The lender’s rules: 75% LTV, 1.25 DSCR, 9% debt yield.',
        board: {
          title: 'Worked case: three limits',
          lines: [
            'LTV: 75% × $1,600,000 = $1,200,000',
            'DSCR: $108,000 ÷ 1.25 = $86,400 a year of payment',
            '  $86,400 ÷ 0.075 constant = $1,152,000',
            'Debt yield: $108,000 ÷ 0.09 = $1,200,000',
            'Smallest: $1,152,000. DSCR rules this one.',
          ],
        },
      },
      { say: 'Debt yield ignores the interest rate. It asks: if the lender took the building, what return would it earn on its loan? Many lenders want 8% to 10%.' },
      {
        say: 'Learn the three formulas side by side. Each one turns a lender’s rule into a loan amount.',
        board: {
          title: 'Three formulas for a loan amount',
          lines: [
            'LTV limit = price (or appraisal) × LTV',
            'DSCR limit = NOI ÷ DSCR ÷ mortgage constant',
            'Debt yield limit = NOI ÷ required debt yield',
            'Loan = the smallest of the three',
          ],
        },
      },
      { say: 'One detail: the lender uses its own appraisal for LTV, and the lower of price or appraisal. A low appraisal shrinks the loan.' },
      {
        check: {
          ask: 'A lender’s LTV allows $900,000, its DSCR test allows $820,000 and its debt yield test allows $860,000. How big is the loan?',
          replies: ['$900,000', '$860,000', '$820,000', '$2,580,000, all three added'],
          right: 2,
          why: 'Each test is a ceiling, and the loan must pass all of them. So the smallest ceiling, $820,000, is the loan.',
        },
      },
      {
        say: 'Now the cash you bring. The price, less the loan, plus closing costs: lender fees, title, legal and reports. Plan on about 2% to 3% of the price.',
        board: {
          title: 'Cash to close',
          lines: [
            'Price $1,600,000 − loan $1,152,000 = $448,000',
            'Closing costs, about 2%: + $32,000',
            'Cash to close: about $480,000',
            'Then keep a cash cushion for surprises',
          ],
        },
      },
      {
        solve: {
          title: 'Size the loan',
          prompt: 'A building costs $1,250,000 and has NOI of $90,000. The lender allows 75% LTV and requires a 1.25 DSCR. The mortgage constant is 7.2%. How big is the loan?',
          answer: 937500,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$937,500'],
          hints: [
            'LTV: 0.75 × 1,250,000. DSCR: 90,000 ÷ 1.25 is the most payment, then ÷ 0.072.',
            'LTV gives $937,500. DSCR gives 72,000 ÷ 0.072 = $1,000,000. Take the smaller.',
          ],
          solution: 'LTV: 0.75 × 1,250,000 = $937,500. DSCR: 90,000 ÷ 1.25 = $72,000 of payment; 72,000 ÷ 0.072 = $1,000,000. The loan is the smaller: $937,500.',
          after: 'This time LTV ruled, not DSCR. That is why you always run every test.',
        },
      },
      {
        solve: {
          title: 'Debt yield on that loan',
          prompt: 'Same building: NOI $90,000 and a loan of $937,500. What is the debt yield, in percent?',
          answer: 9.6,
          tolerance: 0.05,
          unit: '%',
          accept: ['9.6%'],
          hints: [
            'Debt yield = NOI ÷ loan amount.',
            '90,000 ÷ 937,500, then times 100.',
          ],
          solution: 'Debt yield = 90,000 ÷ 937,500 = 0.096, or 9.6%.',
          after: 'Above a 9% minimum, so it passes that test too.',
        },
      },
      { say: 'Watch how rates squeeze loans. When the rate climbs, the constant climbs, the DSCR test lets you borrow less, and you must bring more cash.' },
      {
        check: {
          ask: 'Rates rise and the mortgage constant goes from 7.2% to 8.0%. NOI stays $90,000 with a 1.25 DSCR. What happens to the DSCR loan limit?',
          replies: ['It rises to about $1,100,000', 'It stays at $1,000,000', 'It falls to $900,000', 'It falls to zero'],
          right: 2,
          why: 'The most payment is still $72,000. Divided by 0.080, that is $900,000. A higher constant means less loan for the same income.',
        },
      },
      { say: 'Common mistakes: using the interest rate instead of the constant, forgetting that DSCR uses NOI after reserves, and forgetting closing costs.' },
      { say: 'The lender also underwrites its own NOI, often more cautious than yours. If its NOI is lower, every limit tied to income shrinks.' },
      { say: 'Check yourself: take the loan you sized, multiply by the constant, and divide NOI by that payment. You should get the lender’s DSCR or better.' },
      { say: 'For small buildings of one to four units, loans usually follow home-mortgage rules or a lender’s own “DSCR loan” rules. Ask each lender for its terms.' },
      { pause: 'Questions on the three limits or the cash to close?' },
      {
        explain: {
          ask: 'In your own words: why does a lender test a loan three ways and then lend the smallest amount?',
          look: ['value', 'income', 'payment', 'smallest', 'risk'],
          model: 'LTV protects the lender if values fall, DSCR makes sure the income covers the payment, and debt yield checks the income against the loan. The loan must pass all of them, so it is the smallest.',
        },
      },
    ],
    recap: [
      'Lenders size a loan by LTV, DSCR and debt yield, and lend the smallest of the three.',
      'DSCR limit: NOI ÷ required DSCR is the most payment; divide by the mortgage constant for the loan.',
      'Debt yield = NOI ÷ loan. Many lenders want 8% to 10%.',
      'Cash to close = price − loan + closing costs. Higher rates mean smaller loans and more cash.',
    ],
    words: [
      { term: 'loan-to-value (LTV)', means: 'the loan amount as a share of the property’s price or appraised value' },
      { term: 'mortgage constant', means: 'the yearly loan payment divided by the loan amount' },
      { term: 'debt yield', means: 'NOI divided by the loan amount' },
      { term: 'cash to close', means: 'the cash a buyer must bring: price less loan, plus closing costs' },
      { term: 'closing costs', means: 'the fees paid to complete a purchase: lender, title, legal and reports' },
    ],
    homework: {
      deed: 'Size a loan three ways for a listed building in a spreadsheet',
      how: '1. Use the building from lesson 5’s homework, or any listed small apartment building. 2. In a spreadsheet, enter its price and your NOI. 3. Find today’s typical rate for apartment loans in a lender’s published rates or a market report, and work out the 30-year constant with =PMT(rate/12, 360, -1)*12. 4. Size the loan at 75% LTV, 1.25 DSCR and 9% debt yield, and circle the smallest. 5. Work out the cash to close with 2% closing costs. Save it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 're301-8',
    title: 'A five-year model, built and checked',
    minutes: 14,
    goals: [
      'Lay out five years of cash flow, a sale and the loan payoff',
      'Measure the deal by cash-on-cash, equity multiple and IRR',
      'Audit a model for the mistakes that make deals look better',
    ],
    steps: [
      {
        say: 'Now we put it all together: income, loan, sale. Lesson 4 gave you NPV and IRR. Today you build the five-year model they run on.',
        board: {
          title: 'RE 301 · Lesson 8: The Five-Year Model',
          lines: [
            'Year by year: NOI, debt service, cash flow',
            'The sale: forward NOI over an exit cap rate',
            'Less selling costs and the loan payoff',
            'Measures: cash-on-cash, equity multiple, IRR',
          ],
        },
      },
      {
        say: 'Our 12-unit building again. Equity $480,000. Loan $1,152,000 with $86,400 of yearly payments. NOI $108,000, growing 3% a year.',
        board: {
          title: 'The yearly cash flow',
          lines: [
            'Year 1: NOI $108,000 − $86,400 = $21,600',
            'Year 2: $111,240 − $86,400 = $24,840',
            'Year 5: $121,555 − $86,400 = $35,155',
            'Five years of cash flow: about $141,400',
          ],
        },
      },
      {
        check: {
          ask: 'What is the year 1 cash-on-cash return? Cash flow $21,600, equity $480,000.',
          replies: ['4.5%', '6.75%', '21.6%', '2.2%'],
          right: 0,
          why: '21,600 ÷ 480,000 = 0.045, or 4.5%. Lower than the 6.75% cap rate, because the loan costs 7.5% a year: negative leverage, as in lesson 3.',
        },
      },
      {
        say: 'The sale. A buyer in year 5 pays for the income ahead, so use year 6 NOI. Pick an exit cap rate a little above today’s, to be safe.',
        board: {
          title: 'The sale at the end of year 5',
          lines: [
            'Year 6 NOI: about $125,200',
            'Exit cap 7.0% (entry was 6.75%)',
            'Price: $125,200 ÷ 0.07 = about $1,788,600',
            'Less 3% selling costs and the loan balance',
          ],
        },
      },
      { say: 'The loan balance comes from the amortization schedule. After five years on a 30-year loan, most of it is still owed: about $1,077,000 here.' },
      { say: 'In a spreadsheet, =FV or an amortization table gives that balance. Early payments are mostly interest, so the balance falls slowly.' },
      {
        solve: {
          title: 'Net proceeds from the sale',
          prompt: 'Year 6 NOI is $125,200. The exit cap rate is 7.0%. Selling costs are 3% of the price, and the loan balance at sale is $1,077,000. What cash does the owner keep from the sale? Round to the nearest dollar.',
          answer: 657914,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$657,914'],
          hints: [
            'Price = 125,200 ÷ 0.07. Then keep 97% of it.',
            'About 1,788,571 × 0.97 = 1,734,914. Subtract the $1,077,000 loan payoff.',
          ],
          solution: 'Price = 125,200 ÷ 0.07 = $1,788,571. After 3% selling costs: 1,788,571 × 0.97 = $1,734,914. Less the loan: 1,734,914 − 1,077,000 = $657,914.',
          after: 'That is the cash that comes back to you. Forget the loan payoff and you would think it was $1.7 million.',
        },
      },
      {
        solve: {
          title: 'The equity multiple',
          prompt: 'The owner put in $480,000. Over five years he got about $141,400 of cash flow, then about $657,900 from the sale. What is the equity multiple? Round to two decimals.',
          answer: 1.67,
          tolerance: 0.01,
          accept: ['1.67x'],
          hints: [
            'Equity multiple = all the cash back ÷ the cash put in.',
            '(141,400 + 657,900) ÷ 480,000.',
          ],
          solution: 'Cash back = 141,400 + 657,900 = $799,300. Multiple = 799,300 ÷ 480,000 = 1.67.',
          after: 'Every dollar came back as $1.67. The spreadsheet’s IRR on these cash flows is about 11.6%.',
        },
      },
      { say: 'Each measure answers a different question. Cash-on-cash: how much do I get each year? Equity multiple: how much in all? IRR: how fast?' },
      {
        say: 'Put the three side by side for our building. No single number tells the whole story.',
        board: {
          title: 'The 12-unit deal, measured',
          lines: [
            'Cash-on-cash, year 1: 4.5%',
            'Equity multiple: 1.67 over five years',
            'IRR: about 11.6%',
            'Most of the return arrives at the sale',
          ],
        },
      },
      { say: 'Notice where the money comes from: most of it at the sale. That makes the exit cap rate the riskiest guess in the model.' },
      { say: 'So test it. Move the exit cap up half a point and watch the IRR fall. If the deal only works at one exit cap, it is a fragile deal.' },
      {
        lab: {
          title: 'Auditing a five-year model',
          at: 0,
          intro: 'Come to the demonstration table. A junior analyst’s model is printed out. Let’s audit it the way a manager would.',
          steps: [
            {
              do: 'Check the sale price',
              ask: 'The model sells at year 5 NOI over a 6.0% exit cap, though the building was bought at 6.75%. What is wrong?',
              replies: ['Nothing, that is cautious', 'It assumes buyers will pay more per dollar of income later. That is optimism, not caution.', 'The cap should be zero'],
              right: 1,
              why: 'A lower exit cap raises the sale price. Safe models use forward NOI and an exit cap at or above the entry cap, since the building will be older.',
            },
            {
              do: 'Check the expense growth',
              see: 'Rents grow 3% a year, but expenses are flat for all five years. NOI races ahead. Taxes and insurance rarely stand still, so this is a mistake.',
            },
            {
              do: 'Check the sale proceeds',
              see: 'The model counts the full sale price as cash to the owner. No selling costs, and no loan payoff. The equity multiple shown is far too high.',
            },
            {
              do: 'Check the IRR row',
              ask: 'The IRR cell shows an error. Year 0 holds +$480,000. What is the likely fix?',
              replies: ['Make year 0 negative, since it is cash paid out', 'Delete year 0', 'Add 1 to every year'],
              right: 0,
              why: 'IRR needs at least one negative and one positive cash flow. Money you put in is negative, money back is positive.',
            },
          ],
          record: 'In your own words: which audit finding would have fooled you, and how will you check for it next time?',
          after: 'Good. Most models fail on the same few lines. Check them every time, even your own.',
        },
      },
      { say: 'Make a habit of a check column. Does cash flow equal NOI minus debt service in every year? Does the sale use next year’s NOI?' },
      { say: 'And ask someone else to check your model. A fresh pair of eyes finds in ten minutes what you missed in two hours.' },
      {
        check: {
          ask: 'A model shows a 25% IRR on a plain, stable apartment building. What is the wise first reaction?',
          replies: ['Buy it now before someone else does', 'Look for a mistake: exit cap, expense growth, sale costs, loan payoff', 'Report it to the lender', 'Lower the rent growth to zero and stop'],
          right: 1,
          why: 'A result far better than the market usually means a slip in the model. Audit the usual lines before you believe it.',
        },
      },
      { say: 'In practice you build this in Excel or Google Sheets, and large firms use software such as ARGUS Enterprise. The logic is exactly what you did today.' },
      { pause: 'Questions on the model, the sale or the audit?' },
      {
        note: {
          prompt: 'In your own words: write the four lines you will check first in any five-year model you build or receive.',
          example: 'Exit cap at or above entry, expenses growing too, selling costs taken out, loan balance paid off at sale.',
        },
      },
    ],
    recap: [
      'A five-year model: NOI less debt service each year, then a sale on forward NOI at an exit cap rate.',
      'Net sale proceeds = price − selling costs − loan balance. Forgetting the loan payoff is the biggest error.',
      'Cash-on-cash says how much a year, equity multiple how much in all, IRR how fast.',
      'Audit every model: exit cap, expense growth, selling costs, loan payoff and the sign of year 0.',
    ],
    words: [
      { term: 'exit cap rate', means: 'the cap rate assumed for selling the property at the end of the hold' },
      { term: 'equity multiple', means: 'all the cash returned divided by the cash invested' },
      { term: 'net sale proceeds', means: 'the cash left from a sale after selling costs and the loan payoff' },
      { term: 'amortization schedule', means: 'a table of each loan payment split into interest and principal, with the balance left' },
      { term: 'hold period', means: 'how long an investor plans to own a property before selling' },
    ],
    homework: {
      deed: 'Build a five-year model with a sale and audit it',
      how: '1. In a spreadsheet, take a building you have worked on: NOI, loan and equity. 2. Make five columns of years: NOI growing 3%, expenses included, debt service, cash flow and cash-on-cash. 3. Add a sale at year 6 NOI over an exit cap 0.25 points above your entry cap, less 3% costs and the loan balance (use =FV or an online amortization calculator). 4. Work out the equity multiple and =IRR. 5. Audit it against the four lines from class. Save it.',
    },
  },
  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 're301-9',
    title: 'The offering memo in your inbox: screening a deal',
    minutes: 14,
    goals: [
      'Read an offering memorandum, a T-12 and a rent roll the way an analyst does',
      'Re-underwrite a broker’s pro forma into your own NOI and value',
      'Send your manager a short, clear screening email',
    ],
    steps: [
      {
        say: 'Now the job itself. You are an analyst at a small investment firm. Monday morning, a broker emails a deal. Your manager wants an answer by Wednesday.',
        board: {
          title: 'RE 301 · Lesson 9: The Deal in Your Inbox',
          lines: [
            'The offering memorandum (OM)',
            'The T-12 and the rent roll',
            'The broker’s numbers vs your numbers',
            'A screening email your manager can act on',
          ],
        },
      },
      { say: 'The deal: Maple Court, 16 apartments, asking $2,400,000. The broker’s email says “6.5% cap on pro forma NOI of $156,000.”' },
      { say: 'To see the full package you usually sign a confidentiality agreement first. Keep that promise: the OM and the seller’s numbers stay inside your firm.' },
      { say: 'Your tools are ordinary ones: a spreadsheet, the county assessor’s website, a listing site for rent comps, and your firm’s screening template.' },
      {
        say: 'An offering memorandum is a sales brochure with numbers. Read it for facts, and treat its projections as the seller’s hopes.',
        board: {
          title: 'What is in the package',
          lines: [
            'OM: photos, location, the broker’s pro forma',
            'T-12: the last twelve months of income and expense',
            'Rent roll: every unit, its rent and lease dates',
            'Your job: rebuild NOI from the T-12 and roll',
          ],
        },
      },
      {
        say: 'Here is the gap. The broker uses market rents and 3% vacancy. The T-12 shows what really happened, and it lacks a management fee and reserves.',
        board: {
          title: 'Broker’s pro forma vs your underwriting',
          lines: [
            'Broker: market rents, 3% vacancy, NOI $156,000',
            'T-12: EGI $228,000, expenses $84,000',
            'You add: management 5% of EGI, reserves $300/unit',
            'Your NOI is the one you would lend against',
          ],
        },
      },
      {
        solve: {
          title: 'Your NOI for Maple Court',
          prompt: 'Maple Court’s T-12 shows EGI of $228,000 and expenses of $84,000, with no management fee and no reserves. You add management at 5% of EGI and reserves of $300 for each of its 16 units. What NOI do you underwrite?',
          answer: 127800,
          tolerance: 10,
          unit: 'dollars a year',
          accept: ['$127,800'],
          hints: [
            'Management = 0.05 × 228,000. Reserves = 16 × 300.',
            'Expenses = 84,000 + 11,400 + 4,800 = $100,200. Subtract from EGI.',
          ],
          solution: 'Management = 0.05 × 228,000 = $11,400. Reserves = 16 × 300 = $4,800. Expenses = 84,000 + 11,400 + 4,800 = $100,200. NOI = 228,000 − 100,200 = $127,800.',
          after: 'Not $156,000. The broker’s number is about 22% higher than what the building really earns.',
        },
      },
      {
        check: {
          ask: 'At the $2,400,000 asking price, what cap rate does your NOI of $127,800 give?',
          replies: ['About 5.3%', 'About 6.5%', 'About 7.8%', 'About 4.0%'],
          right: 0,
          why: '127,800 ÷ 2,400,000 = 0.053. Local sales trade near 6.5%, so the asking price is far above what today’s income supports.',
        },
      },
      { say: 'At a 6.5% market cap rate, your NOI supports about $1,966,000. That is about $434,000 below the ask. That gap is the whole story.' },
      { say: 'Asking prices are often high on purpose. A broker’s job is to get the seller the best price. Your job is to know what the building is worth to you.' },
      { say: 'Check the rent roll against the T-12 too. Sixteen units at the roll’s rents, less vacancy, should land near the T-12’s income. Here, it does.' },
      {
        say: 'An analyst uses a short screening sheet so every deal is judged the same way. Your firm’s may differ, but most look like this.',
        board: {
          title: 'The one-page screen',
          lines: [
            'Price, units, price per unit',
            'Broker NOI vs underwritten NOI',
            'Cap rate at ask, and value at market cap rate',
            'DSCR at a typical loan; cash-on-cash',
            'Three questions for the broker',
          ],
        },
      },
      { say: 'Good questions for the broker are specific: “Why is there no management fee?” “Is unit 7 really occupied?” “What did the tax bill do last year?”' },
      { say: 'Your manager reads dozens of these. Lead with the answer, give the two or three numbers that prove it, and say what you need next.' },
      {
        code: {
          title: 'The screening email',
          kind: 'write',
          prompt: 'Write the email to your manager about Maple Court: the asking price, the broker’s NOI and yours, the cap rate at the ask, and your recommendation. Four to seven sentences.',
          starter: 'Hi Dana, Maple Court looks pretty good. Let me know.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names NOI', uses: 'NOI' },
            { name: 'Gives at least three dollar figures', count: '\\$[0-9]', min: 3 },
            { name: 'Gives the cap rate', uses: 'cap rate', flags: 'i' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|suggest|pass|offer)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the deal and the ask, then the two NOIs side by side.',
            'Then the cap rate at the ask against the market, the value at the market rate, and one clear next step.',
          ],
          solution: 'Hi Dana, I screened Maple Court, the 16-unit building listed at $2,400,000. The broker shows a pro forma NOI of $156,000, but on the actual T-12 with management and reserves added I get $127,800. That is a cap rate of about 5.3% at the asking price, against about 6.5% for recent local sales. At 6.5% the building is worth about $1,966,000 on today’s income. I recommend we pass at the ask, or offer near $1,950,000 if the seller will talk. My screening sheet and three questions for the broker are attached.',
          review: 'The answer first, the broker’s NOI against the underwritten NOI, the cap rate against the market, and one clear recommendation.',
          after: 'Clear and short. Your manager can decide in one minute and check your numbers in five.',
        },
      },
      {
        check: {
          ask: 'Your manager loves the neighborhood and asks you to “make the numbers work” at the asking price. What is the professional answer?',
          replies: ['Raise the rents in the model until it works', 'Show the honest numbers, and what would have to be true to justify the price', 'Delete the reserves line', 'Use the broker’s NOI and say nothing'],
          right: 1,
          why: 'Your value to the firm is honest numbers. Showing what must be true, such as rents 20% higher, lets your manager judge the risk instead of hiding it.',
        },
      },
      { pause: 'Questions on the package, the screen or the email?' },
      {
        note: {
          prompt: 'In your own words: write three specific questions you would send the broker about Maple Court.',
          example: 'Why is there no management fee on the T-12? What were the last three leases signed at? How much did taxes and insurance rise last year?',
        },
      },
    ],
    recap: [
      'A deal arrives as an OM, a T-12 and a rent roll. Read the OM for facts and treat its pro forma as the seller’s hopes.',
      'Rebuild NOI from the T-12, adding a management fee and reserves. Value it at the market cap rate.',
      'Use the same one-page screen for every deal, and ask the broker specific questions.',
      'Lead your email with the answer and the numbers that prove it. Never bend the numbers to please anyone.',
    ],
    words: [
      { term: 'offering memorandum (OM)', means: 'the broker’s marketing package for a property for sale, with photos, facts and a pro forma' },
      { term: 'T-12', means: 'the property’s income and expense statement for the trailing twelve months' },
      { term: 'underwriting', means: 'rebuilding a deal’s numbers yourself to decide what it is worth and how much to lend' },
      { term: 'confidentiality agreement', means: 'a signed promise to keep a seller’s information private, often needed to see the full package' },
      { term: 'screening', means: 'a quick first test of a deal to decide whether to spend more time on it' },
    ],
    homework: {
      deed: 'Screen one listed apartment building and write the email',
      how: '1. Find a listed apartment building of 5 to 30 units on LoopNet or Crexi that shows a price and an NOI or cap rate. 2. Fill in a one-page screen: price per unit, the listing’s NOI, your NOI with management and reserves, the cap rate at the ask and the value at a market cap rate. 3. Write a five-sentence screening email to an imaginary manager with your recommendation and three questions for the broker. Save both. Do not send it to the broker.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 're301-10',
    title: 'Due diligence: proving the income and the building',
    minutes: 14,
    goals: [
      'Work through a due diligence checklist for an apartment purchase',
      'Test the seller’s income against bank deposits and leases',
      'Spot condition problems and know which professional must confirm them',
    ],
    steps: [
      {
        say: 'The seller came down, and your firm signed a contract for Maple Court at $2,050,000. Now the due diligence period starts. The clock is running.',
        board: {
          title: 'RE 301 · Lesson 10: Due Diligence',
          lines: [
            'The inspection period and the earnest money',
            'Proving the income',
            'Proving the building',
            'What it means for the price',
          ],
        },
      },
      { say: 'Many contracts give the buyer 30 to 60 days to inspect. Within it, the buyer can often walk away and get the earnest money back. Read your contract.' },
      {
        say: 'Professionals work from a checklist, so nothing is forgotten. Here is a typical one for an apartment building.',
        board: {
          title: 'Due diligence checklist',
          lines: [
            'Leases, rent roll, deposits; T-12 vs bank statements',
            'Property condition report: roof, systems, units',
            'Phase I environmental report (lenders often require)',
            'Title, survey, zoning and permit history',
            'Insurance quote and the new property tax bill',
          ],
        },
      },
      { say: 'Start with the income. The T-12 is the seller’s report. Bank statements show what was really deposited. The two should roughly match.' },
      {
        say: 'Here is how the income test works, step by step. You need the seller’s permission to see the statements, and the contract usually requires it.',
        board: {
          title: 'Proving the income',
          lines: [
            'Read every lease against the rent roll',
            'Match the T-12 to twelve months of bank deposits',
            'Check deposits held against the leases',
            'Ask about any gap, and get proof in writing',
          ],
        },
      },
      {
        solve: {
          title: 'The income that is not there',
          prompt: 'The T-12 shows $228,000 of rent collected. The seller’s bank statements for the same twelve months show $216,000 of rent deposits. If the gap is real and lowers NOI by the same amount, what is it worth at a 6.5% cap rate? Round to the nearest dollar.',
          answer: 184615,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$184,615'],
          hints: [
            'The gap is 228,000 − 216,000. A dollar of NOI is worth 1 ÷ 0.065 dollars of value.',
            '12,000 ÷ 0.065.',
          ],
          solution: 'Gap = 228,000 − 216,000 = $12,000 of NOI. Value = 12,000 ÷ 0.065 = $184,615.',
          after: 'Twelve thousand a year is worth about $185,000 of price. That is why you check the bank statements.',
        },
      },
      { say: 'There may be an honest reason, such as rent paid in cash or banked elsewhere. Ask for proof. If none comes, price the building on the deposits.' },
      { say: 'In commercial buildings, each tenant also signs an estoppel certificate confirming its rent, deposit and lease dates. Surprises come out early.' },
      {
        check: {
          ask: 'Why does a buyer compare the T-12 with bank statements instead of trusting the T-12?',
          replies: ['Bank statements are prettier', 'The T-12 is the seller’s report, while deposits show the cash that actually came in', 'Lenders forbid T-12s', 'The law requires buyers to audit sellers'],
          right: 1,
          why: 'Anyone can type a T-12. Deposits are harder to invent. Matching the two is one of the simplest and most useful tests in the whole process.',
        },
      },
      { say: 'Then the building. A property condition report is written by an engineer or inspector who walks the roof, the systems and a sample of the units.' },
      { say: 'The analyst walks the building too. You will not judge a roof or a panel, but you can see what needs a closer look, and ask the right person.' },
      {
        lab: {
          title: 'A condition walk with Hector',
          at: 2,
          intro: 'Come to the model unit. Hector walks units for buyers every week. Bring your notebook and look the way he does.',
          steps: [
            {
              do: 'Read the water heater’s label',
              see: 'The serial number’s date code says 2013. Hector says nine of Maple Court’s sixteen heaters are that old. A tank heater lasts about ten years.',
            },
            {
              do: 'Decide how to treat the old heaters',
              ask: 'Nine heaters at about $1,800 each, installed, will soon need replacing. What does the analyst do?',
              replies: ['Ignore them, they still work', 'Budget about $16,200 in the first years, or ask the seller for a credit', 'Raise every rent to pay for them'],
              right: 1,
              why: '9 × $1,800 = $16,200. A known near-term cost belongs in the plan, and it is a fair reason to ask for a price credit.',
            },
            {
              do: 'Look at the breaker panel door',
              see: 'Without opening it, Hector reads the brand on the label: an older type some insurers will not cover. Only a licensed electrician should open and judge it.',
            },
            {
              do: 'Check under the kitchen sink',
              see: 'A dark stain and a soft cabinet floor. A slow leak has been running for months. It goes on the list for the inspector and the plumber.',
            },
            {
              do: 'Decide who confirms the panel',
              ask: 'Who should confirm whether the panel must be replaced?',
              replies: ['You, by taking the cover off', 'A licensed electrician or the building inspector', 'The seller, by email'],
              right: 1,
              why: 'Opening a live panel is dangerous and is a licensed trade’s job. An analyst notes what he sees and hires the right professional to confirm it.',
            },
          ],
          record: 'In your own words: list what you saw in the unit, and the professional who should confirm each one.',
          after: 'Good eyes. You found problems, priced them and handed each to the right expert. That is the job.',
        },
      },
      {
        say: 'Now turn findings into money. Each item gets a cost, then you choose: ask for a price cut, a credit at closing, a seller repair, or walk away.',
        board: {
          title: 'From findings to the deal',
          lines: [
            'Income gap $12,000/yr → about $185,000 of value',
            'Nine water heaters → about $16,200',
            'Panels, leak → electrician’s and plumber’s quotes',
            'Ask: price cut, closing credit, repair, or walk',
          ],
        },
      },
      { say: 'Two lines buyers forget: insurance and taxes. Get a real insurance quote, since premiums have risen fast in many places. Estimate the new tax bill.' },
      { say: 'Stay professional with the seller. Send findings in writing, with the reports attached, and make one clear request. Drama costs deals.' },
      {
        check: {
          ask: 'The Phase I environmental report finds a dry cleaner once operated next door. What usually comes next?',
          replies: ['Close anyway, it was next door', 'Ask the environmental consultant whether a Phase II test is needed, and tell the lender', 'Dig test holes yourself', 'Keep it quiet so the price holds'],
          right: 1,
          why: 'Old dry cleaners can leave solvents in the ground. The consultant advises on testing, and the lender must know. Never hide a finding.',
        },
      },
      { pause: 'Questions on the checklist, the income test or the condition walk?' },
      {
        explain: {
          ask: 'In your own words: why is due diligence worth its cost, even when the deal looks good?',
          look: ['income', 'condition', 'price', 'walk away', 'proof'],
          model: 'It proves the income and the building before you own them. Problems found now can lower the price, earn a credit or let you walk away. Found later, they are all yours.',
        },
      },
    ],
    recap: [
      'The inspection period is your chance to prove everything, and often to walk away. Read the contract’s deadlines.',
      'Test the income: leases against the rent roll, the T-12 against bank deposits. Price any real gap at the cap rate.',
      'Test the building with a condition report, a Phase I, title, survey and permits. Licensed pros confirm what you see.',
      'Turn each finding into a cost, then ask for a price cut, a credit or a repair, in writing.',
    ],
    words: [
      { term: 'due diligence', means: 'the buyer’s investigation of a property’s income, condition and legal status before closing' },
      { term: 'inspection period', means: 'the time in a contract when the buyer investigates and may often cancel' },
      { term: 'earnest money', means: 'a deposit the buyer puts down to show good faith when signing a contract' },
      { term: 'estoppel certificate', means: 'a tenant’s signed statement of its lease terms, rent and deposit' },
      { term: 'property condition report', means: 'a professional’s report on a building’s condition and coming repair costs' },
      { term: 'Phase I environmental site assessment', means: 'a records and site review for signs of contamination, without testing soil' },
    ],
    homework: {
      deed: 'Write a due diligence checklist for one real listing',
      how: '1. Take a listed apartment building you have screened. 2. From public sources, fill in what you can: the county’s tax record, its flood zone on FEMA’s Flood Map Service Center, and its permit history if your city posts it online. 3. Write a checklist of every item still to prove, and next to each the person or professional who would provide it. 4. Mark the three items most likely to change the price. Save it.',
      link: 'https://msc.fema.gov/portal/home',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 're301-11',
    title: 'Talking to the lender: the loan request and term sheet',
    minutes: 14,
    goals: [
      'Put together a loan request package a lender can act on',
      'Read a term sheet: rate, amortization, term, recourse and prepayment',
      'Resize a loan when the lender’s DSCR test binds',
    ],
    steps: [
      {
        say: 'While due diligence runs, the loan must come together. Today you are the one who talks to lenders for Maple Court.',
        board: {
          title: 'RE 301 · Lesson 11: The Lender',
          lines: [
            'The loan request package',
            'Reading a term sheet',
            'When the DSCR test binds',
            'Fees and cash to close',
          ],
        },
      },
      { say: 'Lenders want the same facts you used, plus facts about the buyer. Send it complete and tidy, and you get a faster, better answer.' },
      { say: 'Talk to two or three lenders, not one. Terms differ more than people expect, and a second offer is your best tool in a negotiation.' },
      {
        say: 'A loan request package for an apartment building usually holds these items.',
        board: {
          title: 'The loan request package',
          lines: [
            'One-page summary: price, loan asked, use of funds',
            'Rent roll, T-12 and your pro forma',
            'The purchase contract and photos',
            'Sponsor: résumé, experience, financial statement',
          ],
        },
      },
      { say: 'For five or more apartments, many buyers use agency loans, made by lenders approved by Fannie Mae or Freddie Mac. Banks and credit unions lend too.' },
      {
        say: 'A lender answers with a term sheet. It is not yet a promise to lend, but it shows the deal. Learn to read every line.',
        board: {
          title: 'Reading a term sheet',
          lines: [
            'Rate: fixed or floating; amortization: often 25–30 yrs',
            'Term: often 5–10 yrs, then a balloon is due',
            'Max LTV and min DSCR, on the lender’s numbers',
            'Recourse or non-recourse (with carve-outs)',
            'Prepayment: yield maintenance, defeasance, step-down',
          ],
        },
      },
      { say: 'Recourse means you personally guarantee the loan. Non-recourse means the lender can take only the building, except for “bad boy” acts such as fraud.' },
      {
        check: {
          ask: 'A loan has a 10-year term and a 30-year amortization. What happens at the end of year 10?',
          replies: ['The loan is fully paid off', 'The remaining balance comes due, so you refinance, sell or pay it', 'The rate resets for another 20 years automatically', 'The lender forgives the rest'],
          right: 1,
          why: 'Payments are figured as if over 30 years, but the loan ends at 10. The large balance still owed is the balloon payment.',
        },
      },
      { say: 'Prepayment penalties matter if you might sell early. A step-down might charge 5% of the balance in year 1, then 4%, 3%, 2% and 1%.' },
      { say: 'Yield maintenance and defeasance can cost far more when rates have fallen, since they repay the lender the interest it gives up. Read them carefully.' },
      { say: 'Here is the term sheet: 75% LTV, 1.25 minimum DSCR, a 7.4% constant. You asked for 75% of $2,050,000, which is $1,537,500.' },
      {
        solve: {
          title: 'Resize the loan',
          prompt: 'The lender underwrites Maple Court’s NOI at $127,800. It requires a 1.25 DSCR, and the mortgage constant is 7.4%. What is the largest loan the DSCR test allows? Round to the nearest dollar.',
          answer: 1381622,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$1,381,622'],
          hints: [
            'Most payment = NOI ÷ 1.25. Loan = that payment ÷ 0.074.',
            '127,800 ÷ 1.25 = 102,240. Then 102,240 ÷ 0.074.',
          ],
          solution: 'Most payment = 127,800 ÷ 1.25 = $102,240 a year. Loan = 102,240 ÷ 0.074 = $1,381,622. That is about $156,000 less than the $1,537,500 asked.',
          after: 'So DSCR rules again. Your firm must bring about $156,000 more equity, or find a lower rate, or pay less.',
        },
      },
      {
        say: 'Now the fees. A lender often charges an origination fee in points, where one point is 1% of the loan, plus third-party reports.',
        board: {
          title: 'Lender fees for Maple Court',
          lines: [
            'Loan: $1,380,000 (rounded down)',
            'Origination: 1 point = 1% of the loan',
            'Reports: appraisal, condition report, Phase I',
            'Plus title, legal and escrow',
          ],
        },
      },
      {
        solve: {
          title: 'Points and reports',
          prompt: 'The loan is $1,380,000. The lender charges 1 point, and the appraisal, condition report and Phase I cost $9,500 together. What do the points and reports cost in all?',
          answer: 23300,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$23,300'],
          hints: [
            'One point is 1% of the loan.',
            '0.01 × 1,380,000 = 13,800. Add the $9,500.',
          ],
          solution: 'Points = 0.01 × 1,380,000 = $13,800. Plus reports $9,500 = $23,300.',
          after: 'That is cash to close too. Put it in the model, not in a surprise email the week of closing.',
        },
      },
      {
        check: {
          ask: 'Two term sheets: Bank A at 6.0% with recourse and a 5-year term. Agency B at 6.2%, non-recourse, 10-year term, yield maintenance. Which is better?',
          replies: ['Always Bank A, the rate is lower', 'It depends on the plan: how long you will hold, and how much personal risk you will take', 'Always B, agency loans are best', 'Neither, never borrow'],
          right: 1,
          why: 'A lower rate can cost more if you must refinance in five years, or if a guarantee puts your own assets at risk. Match the loan to the plan.',
        },
      },
      { say: 'Be honest with lenders, always. Misstating income or facts on a loan application is a serious federal crime in the U.S., not a negotiating trick.' },
      { pause: 'Questions on the package, the term sheet or the resizing?' },
      {
        note: {
          prompt: 'In your own words: what would you ask a lender before choosing between two term sheets?',
          example: 'How long is the term, is it recourse, what is the prepayment penalty, and what fees and reserves will you require at closing?',
        },
      },
    ],
    recap: [
      'A loan request package: a summary, rent roll, T-12, pro forma, the contract, and the sponsor’s experience and finances.',
      'Read every line of a term sheet: rate, amortization, term and balloon, LTV, DSCR, recourse and prepayment.',
      'The lender sizes the loan on its own NOI. When DSCR binds, the loan shrinks and the equity grows.',
      'Points and reports are cash to close. Be honest with lenders, always.',
    ],
    words: [
      { term: 'term sheet', means: 'a lender’s written outline of the loan it is willing to make' },
      { term: 'balloon payment', means: 'the large loan balance due at the end of a term shorter than the amortization' },
      { term: 'recourse', means: 'a loan the borrower personally guarantees, so the lender can pursue his other assets' },
      { term: 'prepayment penalty', means: 'a charge for paying a loan off early, such as yield maintenance or a step-down' },
      { term: 'point', means: 'a lender’s fee equal to 1% of the loan amount' },
      { term: 'agency loan', means: 'an apartment loan made under Fannie Mae or Freddie Mac programs' },
    ],
    homework: {
      deed: 'Compare two published apartment loan programs and draft a loan request',
      how: '1. Find two lenders or programs that publish terms for apartment loans: a bank or credit union, and a Fannie Mae or Freddie Mac small-loan lender. 2. Note for each: rate range, amortization, term, LTV, DSCR, recourse and prepayment. 3. In a spreadsheet, size the loan for a building you have screened under each, using =PMT(rate/12, 360, -1)*12 for the constant. 4. Write a one-page loan request summary. Do not apply for a loan or let anyone pull your credit.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 're301-12',
    title: 'The investment memo: making the case honestly',
    minutes: 14,
    goals: [
      'Lay out an investment memo the way a committee expects it',
      'Find a deal’s break-even occupancy and show the downside',
      'Write a recommendation that states the risks and the ethics plainly',
    ],
    steps: [
      {
        say: 'Last step before your firm buys: the investment committee. Partners read your memo, ask hard questions, and vote. Today you write the memo.',
        board: {
          title: 'RE 301 · Lesson 12: The Investment Memo',
          lines: [
            'What the committee wants to know',
            'The numbers that matter',
            'Break-even occupancy and the downside',
            'An honest recommendation',
          ],
        },
      },
      { say: 'A memo is short. Three to six pages, with the recommendation on page one. Partners read the first page closely and skim the rest for proof.' },
      { say: 'Write it so a partner who missed every meeting could decide from it. No jargon he would have to ask about, and every number traceable to the model.' },
      {
        say: 'Most memos follow this order. Your firm’s may differ, but the questions are always the same.',
        board: {
          title: 'The memo, in order',
          lines: [
            'The ask: buy at what price, with what loan and equity',
            'The property and the market',
            'Underwriting: NOI, cap rate, DSCR, cash-on-cash, IRR',
            'Risks and how we handle them',
            'Recommendation',
          ],
        },
      },
      { say: 'Maple Court’s numbers: price $2,050,000, NOI $127,800, a 6.2% cap rate. Loan $1,380,000 at a 7.4% constant, so $102,120 of payments a year.' },
      {
        say: 'Committees love one more test: break-even occupancy. How full must the building be just to pay the expenses and the loan?',
        board: {
          title: 'Break-even occupancy',
          lines: [
            '(Operating expenses + debt service) ÷ GPR',
            'Below it, the owner adds cash every month',
            'Compare it with the market’s real occupancy',
            'The lower it is, the safer the deal',
          ],
        },
      },
      {
        solve: {
          title: 'Maple Court’s break-even',
          prompt: 'Maple Court’s gross potential rent is $240,000. Operating expenses are $100,200 and debt service is $102,120 a year. What is its break-even occupancy, in percent, to one decimal?',
          answer: 84.3,
          tolerance: 0.1,
          unit: '%',
          accept: ['84.3%'],
          hints: [
            'Add expenses and debt service, then divide by GPR.',
            '(100,200 + 102,120) ÷ 240,000.',
          ],
          solution: '100,200 + 102,120 = $202,320. 202,320 ÷ 240,000 = 0.843, or 84.3%.',
          after: 'If the area runs about 95% full, there is a cushion of about ten points. That is a fact a committee can weigh.',
        },
      },
      {
        check: {
          ask: 'Year 1 cash flow is $25,680 on $711,000 of equity. What is the cash-on-cash return?',
          replies: ['About 2.6%', 'About 3.6%', 'About 6.2%', 'About 11%'],
          right: 1,
          why: '25,680 ÷ 711,000 = 0.036. A low first-year return means the deal depends on raising rents, which the memo must say plainly.',
        },
      },
      { say: 'Every memo has a downside case: lower rents, higher vacancy, a higher exit cap. Show it next to the base case. Never only the good news.' },
      {
        say: 'Here is the memo’s summary table for Maple Court. Partners should be able to read the deal from this alone.',
        board: {
          title: 'Maple Court: base and downside',
          lines: [
            'Base: NOI $127,800 · DSCR 1.25 · cash-on-cash 3.6%',
            'Downside: rents −5%, vacancy 8%, exit cap 7.25%',
            'Downside NOI about $110,500 · DSCR about 1.08',
            'Break-even occupancy: 84%',
          ],
        },
      },
      { say: 'For each risk, name how you handle it: a cash reserve, a fixed-rate loan, a price credit or a walk-away point. A risk with no answer means pass.' },
      { say: 'Ethics belong in the memo too. Disclose any personal tie to the seller or broker. If you have one, the committee must know before it votes.' },
      { say: 'Fair housing still applies after you buy. The memo’s plan to fill units must follow the Fair Housing Act and any state and local rules.' },
      { say: 'If the firm raises money from outside investors, that is usually a securities offering under U.S. law. It needs a securities lawyer, not a handshake.' },
      {
        code: {
          title: 'The recommendation',
          kind: 'write',
          prompt: 'Write the recommendation section of the Maple Court memo: the price, at least two key numbers, the biggest risk and how you would handle it, and a clear yes or no. Five to eight sentences.',
          starter: 'We think this building is good and we should buy it.',
          tests: [
            { name: 'Between 80 and 200 words', words: [80, 200] },
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Gives the price in dollars', uses: '\\$[0-9]' },
            { name: 'Names the DSCR', uses: 'DSCR' },
            { name: 'Names a risk', uses: '\\brisks?\\b', flags: 'i' },
            { name: 'A clear yes or no', uses: '\\b(recommend|approve|decline)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the decision and the price. Then the NOI or cap rate, and the DSCR or break-even.',
            'Then name the biggest risk, how you would handle it, and the condition under which you would walk away.',
          ],
          solution: 'We recommend buying Maple Court at $2,050,000, with the loan sized to our own NOI. On our underwriting the NOI is $127,800, a 6.2% cap rate on the price. With a $1,380,000 loan the DSCR is 1.25, and the building breaks even at about 84% occupancy. Year 1 cash-on-cash is low, about 3.6%, so most of the return depends on raising rents as leases renew. The biggest risk is that rents stay flat while taxes and insurance rise. We handle it by budgeting the new tax bill now, keeping a six-month cash reserve and testing a 7.25% exit cap. If the seller will not credit us for the old water heaters, we would decline.',
          review: 'A clear decision, the key numbers, an honest risk with a real answer, and the condition for walking away.',
          after: 'That is a recommendation a partner can vote on. It says yes, and it says exactly when it would say no.',
        },
      },
      {
        check: {
          ask: 'Your downside case shows the DSCR falling to 1.08. What belongs in the memo?',
          replies: ['Leave the downside case out, it looks bad', 'Show it, explain what causes it and how the plan protects the deal', 'Change the vacancy back to 3%', 'Show only the IRR'],
          right: 1,
          why: 'The committee needs the bad case to decide. Hiding it is dishonest and, if investors rely on the memo, can be a legal problem too.',
        },
      },
      { pause: 'Questions on the memo, the break-even or the ethics?' },
      {
        explain: {
          ask: 'In your own words: why should an investment memo show the downside case as clearly as the base case?',
          look: ['risk', 'decide', 'honest', 'downside', 'trust'],
          model: 'The committee is deciding with real money, so it needs to see what happens if things go wrong. Showing the downside honestly builds trust and leads to better decisions.',
        },
      },
    ],
    recap: [
      'An investment memo leads with the ask and the recommendation, then the property, the underwriting, the risks and the answer.',
      'Break-even occupancy = (operating expenses + debt service) ÷ GPR. Compare it with the market’s real occupancy.',
      'Show a downside case beside the base case, and name how each risk is handled.',
      'Disclose conflicts. Raising money from outside investors is usually a securities offering: get a securities lawyer.',
    ],
    words: [
      { term: 'investment committee', means: 'the group at a firm that reviews and votes on each investment' },
      { term: 'investment memo', means: 'a short report that makes the case for or against a deal' },
      { term: 'break-even occupancy', means: 'the occupancy at which income just covers operating expenses and debt service' },
      { term: 'downside case', means: 'a version of the model with worse but plausible assumptions' },
      { term: 'conflict of interest', means: 'a personal tie or gain that could bias a professional’s advice' },
    ],
    homework: {
      deed: 'Write a one-page investment memo for a deal you have screened',
      how: '1. Take a listed building you have already screened and modeled. 2. On one page, write: the ask (price, loan, equity), the property in three lines, a small table of NOI, cap rate, DSCR, cash-on-cash and break-even occupancy, a base and a downside case, three risks with how you would handle each, and a clear recommendation. 3. Read it aloud once and cut every sentence that does not help a reader decide. Save it.',
    },
  },
  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 're301-13',
    title: 'Your project, step 1: choose a listing and the question',
    minutes: 13,
    goals: [
      'Choose one real small rental property listed for sale to underwrite',
      'Write the one question your analysis will answer',
      'List what to gather and plan four sittings',
    ],
    steps: [
      {
        say: 'For the next four lessons you do one real piece of work of your own: you underwrite a real rental property that is for sale today. No money at risk.',
        board: {
          title: 'RE 301 · Lesson 13: Plan Your Project',
          lines: [
            'One real listing, studied on paper',
            'One clear question',
            'What to gather',
            'Four sittings, four steps',
          ],
        },
      },
      {
        say: 'Here is what you will finish with. It is the same package an analyst hands a buyer, and it is yours to keep and show.',
        board: {
          title: 'Your project: an underwriting package',
          lines: [
            'A spreadsheet model: rent roll to IRR',
            'A base case, a downside case and a stress test',
            'Your maximum price, and why',
            'A two-page memo with a clear answer',
          ],
        },
      },
      { say: 'This is a study, not a purchase. Do not make an offer, and do not tell the agent you are buying. You may read anything the listing makes public.' },
      { say: 'Pick small. A duplex, triplex or fourplex is ideal, or an apartment building of up to about twenty units. Small means you can finish in four sittings.' },
      { say: 'Why a paper study? Real deals start exactly this way. The first days of any purchase are a listing, a spreadsheet and questions, long before an offer.' },
      {
        say: 'A good practice listing has a few things in common. Check each one before you commit.',
        board: {
          title: 'A good practice listing',
          lines: [
            'Two to twenty units, listed for sale now',
            'The rents or the income are shown',
            'In a town whose rents you can look up',
            'County tax records available online',
          ],
        },
      },
      {
        check: {
          ask: 'Which listing is the best choice for this project?',
          replies: ['A 300-unit tower with no numbers shown', 'A fourplex in your town, listed with its four rents', 'A single vacation cabin with no rent history', 'A building that sold five years ago'],
          right: 1,
          why: 'Small, for sale now, with rents shown and local rents you can check. The others are too big, have no income to test, or are not on the market.',
        },
      },
      { say: 'Here is the example we will carry through the unit, so you can follow along: a fourplex listed at $900,000. Each unit rents for $1,650 a month.' },
      {
        solve: {
          title: 'The first screen: gross rent multiplier',
          prompt: 'The fourplex is listed at $900,000. Its four units each rent for $1,650 a month. What is its gross rent multiplier, the price divided by a year of gross rent? Round to two decimals.',
          answer: 11.36,
          tolerance: 0.01,
          accept: ['11.36x'],
          hints: [
            'A year of gross rent = 4 × $1,650 × 12.',
            '$79,200 of rent a year. Then 900,000 ÷ 79,200.',
          ],
          solution: 'Gross rent = 4 × 1,650 × 12 = $79,200. GRM = 900,000 ÷ 79,200 = 11.36.',
          after: 'A quick screen only. It ignores expenses, so it can only tell you whether to look closer.',
        },
      },
      {
        lab: {
          title: 'Checking the listing’s rents',
          at: 1,
          intro: 'Come to the leasing desk. Rosa leases apartments every day. Before you trust a listing’s rents, check them against the market.',
          steps: [
            {
              do: 'Pull five rent comps',
              see: 'On a rental site, Rosa finds five two-bedroom units within a mile, similar in age: $1,550, $1,595, $1,650, $1,700 and $1,725 a month.',
            },
            {
              do: 'Find the middle',
              ask: 'What is the median of the five rents?',
              replies: ['$1,595', '$1,650', '$1,700'],
              right: 1,
              why: 'Put them in order: 1,550, 1,595, 1,650, 1,700, 1,725. The middle one is $1,650. The median is not pulled around by one odd listing.',
            },
            {
              do: 'Compare with the listing',
              see: 'The fourplex rents at $1,650, right at the market. There is little room to raise rents quickly, and no sign the listed rents are inflated.',
            },
            {
              do: 'Save the evidence',
              see: 'Rosa screenshots each comp with its address and date, and lists them in a tab of the spreadsheet. Anyone can check where the number came from.',
            },
          ],
          record: 'In your own words: why check a listing’s rents against comps before you build anything?',
          after: 'Good. Every number in your model should have a source you could show someone.',
        },
      },
      { say: 'Now the question. A good question names the property, the test and the answer you want: a price, a yes or a no.' },
      { say: 'Here is ours: “What is the most I could pay for this fourplex and still reach a 1.25 DSCR at today’s loan rates?” The numbers will answer it.' },
      { say: 'A vague question, such as “Is this a good deal?”, has no finish line. A price, a yes or a no does. That is how you will know you are done.' },
      {
        say: 'Make a list of what you will gather before you build. Every item is public or an estimate you will label.',
        board: {
          title: 'What to gather',
          lines: [
            'The listing: price, units, rents, photos (save a PDF)',
            'Rent comps for each unit type',
            'Property tax rate and record from the county',
            'An insurance estimate; today’s loan rates',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot find the building’s insurance cost. What is the honest way to handle it?',
          replies: ['Leave insurance out', 'Use a labeled estimate, say where it came from, and test it higher', 'Copy the lowest number you can find', 'Ask the seller to lie about it'],
          right: 1,
          why: 'Label every estimate and its source, then test how much it matters. Leaving a cost out only makes the deal look better than it is.',
        },
      },
      {
        say: 'Here is the plan for the four sittings. Each lesson’s homework is that step done in real life.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: listing, question, list to gather',
            '14 Do: rent roll, pro forma, loan and returns',
            '15 Check: stress tests, a second pair of eyes, max price',
            '16 Finish: the memo, a summary, show it',
          ],
        },
      },
      { pause: 'Questions on choosing a listing, the question or the plan?' },
      {
        note: {
          prompt: 'In your own words: write the one-sentence question your project will answer.',
          example: 'What is the most I could pay for the fourplex at 12 Elm Street and still reach a 1.25 DSCR at today’s loan rates?',
        },
      },
    ],
    recap: [
      'Your project is a paper underwriting of one real small rental listing: a model, a stress test, a maximum price and a memo.',
      'Choose a listing of two to twenty units that shows its rents. Study it only from public information, and make no offer.',
      'Write a question the numbers can answer, such as the most you could pay at a 1.25 DSCR.',
      'Check the rents against comps, label every estimate with its source, and plan four sittings.',
    ],
    words: [
      { term: 'gross rent multiplier (GRM)', means: 'a property’s price divided by its yearly gross rent; a quick screen' },
      { term: 'rent comps', means: 'similar units nearby that are renting now, used to judge market rent' },
      { term: 'median', means: 'the middle value of a sorted list' },
      { term: 'maximum price', means: 'the most you could pay and still meet your own tests' },
    ],
    homework: {
      deed: 'Choose your project listing and write your one-sentence question',
      how: '1. Choose a rental property of 2 to 20 units for sale now on a listing site that shows its rents. Save the listing page as a PDF. 2. Pull five rent comps for its main unit type and note the median. 3. Find its record on the county assessor’s site: the tax bill and the parcel number. 4. Write your one-sentence question. 5. Put four sittings on your calendar and save it all in one project folder. Do not contact the agent or make an offer.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 're301-14',
    title: 'Your project, step 2: build the model',
    minutes: 14,
    goals: [
      'Build your listing’s rent roll and pro forma down to NOI',
      'Size a realistic loan and test DSCR and cash-on-cash',
      'Lay out a five-year model with a sale, every input labeled',
    ],
    steps: [
      {
        say: 'Today you do the work. Open your spreadsheet and build it in the order an analyst would. Inputs first, then each block feeds the next.',
        board: {
          title: 'RE 301 · Lesson 14: Build the Model',
          lines: [
            'An inputs tab, every number labeled',
            'Rent roll and pro forma to NOI',
            'The loan: DSCR and cash-on-cash',
            'Five years and a sale',
          ],
        },
      },
      {
        say: 'Lay the sheet out in blocks. Put every assumption in one place, so changing a rent or a rate changes the whole model.',
        board: {
          title: 'The order of the sheet',
          lines: [
            'Inputs: price, rents, vacancy, costs, rate, growth',
            'Rent roll: each unit, its rent, its comp',
            'Pro forma: GPR to EGI to NOI',
            'Loan, then returns: DSCR, cash-on-cash, IRR',
          ],
        },
      },
      { say: 'One rule saves hours: type each number once, in the inputs. Everywhere else, point to it with a formula. Never type the same number twice.' },
      { say: 'Color helps. Many analysts make inputs blue and formulas black, so anyone can see at a glance what was typed and what was calculated.' },
      {
        say: 'Here is the fourplex pro forma. Note the taxes: we use a new bill at the purchase price, not the seller’s old one.',
        board: {
          title: 'The fourplex pro forma',
          lines: [
            'GPR $79,200 · vacancy 5% · EGI $75,240',
            'Taxes $10,800 (1.2% × price) · insurance $4,800',
            'Water and sewer $3,600 · repairs 5% of EGI',
            'Management 8% of EGI · reserves $300/unit',
          ],
        },
      },
      { say: 'Management on small buildings often costs more, as a share, than on big ones. Eight to ten percent of collected rent is common for a fourplex.' },
      {
        solve: {
          title: 'The fourplex NOI',
          prompt: 'EGI is $75,240. Expenses: taxes $10,800, insurance $4,800, water and sewer $3,600, repairs 5% of EGI, management 8% of EGI, and reserves of $300 for each of 4 units. What is the NOI? Round to the nearest dollar.',
          answer: 45059,
          tolerance: 5,
          unit: 'dollars a year',
          accept: ['$45,059'],
          hints: [
            'Repairs = 0.05 × 75,240. Management = 0.08 × 75,240. Reserves = 4 × 300.',
            'Repairs $3,762, management $6,019, reserves $1,200. Total expenses about $30,181.',
          ],
          solution: 'Repairs = $3,762. Management = $6,019.20. Reserves = $1,200. Expenses = 10,800 + 4,800 + 3,600 + 3,762 + 6,019.20 + 1,200 = $30,181.20. NOI = 75,240 − 30,181.20 = $45,058.80, about $45,059.',
          after: 'At the $900,000 asking price that is a 5.0% cap rate. Keep that number in mind.',
        },
      },
      {
        check: {
          ask: 'Your NOI is $45,059 and the price is $900,000. What is the cap rate at the asking price?',
          replies: ['About 5.0%', 'About 8.8%', 'About 11.4%', 'About 3.5%'],
          right: 0,
          why: '45,059 ÷ 900,000 = 0.050. Compare it with the mortgage constant: if the loan costs more than 5% a year, leverage is negative.',
        },
      },
      {
        say: 'Now the loan. Use a rate you can find today, turn it into a constant with the PMT function, and test 75% of the price.',
        board: {
          title: 'The loan block',
          lines: [
            'Constant: =PMT(rate/12, 360, -1)*12',
            'Loan: 75% × $900,000 = $675,000',
            'Debt service: $675,000 × 7.5% = $50,625',
            'DSCR = NOI ÷ debt service',
          ],
        },
      },
      {
        solve: {
          title: 'The DSCR at the asking price',
          prompt: 'NOI is $45,059. The loan is $675,000 with a 7.5% mortgage constant. What is the DSCR? Round to two decimals.',
          answer: 0.89,
          tolerance: 0.01,
          accept: ['0.89x'],
          hints: [
            'Debt service = 675,000 × 0.075.',
            '$50,625 a year. Then 45,059 ÷ 50,625.',
          ],
          solution: 'Debt service = 675,000 × 0.075 = $50,625. DSCR = 45,059 ÷ 50,625 = 0.89.',
          after: 'Below 1.0. At this price, with this loan, the building does not even cover its payment. That is a real finding.',
        },
      },
      { say: 'Do not be surprised. At today’s loan rates, many small buildings priced at low cap rates cannot carry a 75% loan. Your model shows it in numbers.' },
      { say: 'As lesson 7 said, one to four units usually means home-mortgage rules. If you would live in one unit, FHA and similar programs have their own limits.' },
      {
        check: {
          ask: 'The DSCR is 0.89. What does that mean for the owner each year?',
          replies: ['He earns 89% cash-on-cash', 'The income falls short of the loan payment, so he adds cash every year', 'The loan is paid off early', 'Nothing, DSCR is only for lenders'],
          right: 1,
          why: 'Below 1.0, NOI does not cover debt service. Here the shortfall is about $5,600 a year from the owner’s pocket, before any repair.',
        },
      },
      { say: 'Finish with five years: grow rents and expenses about 3%, take a sale at year 6 NOI over an exit cap a little above entry, and pay off the loan.' },
      { say: 'Label every input with its source in the next column: “listing,” “county site,” “comp tab,” “estimate.” A reader should never wonder.' },
      { say: 'Save a dated copy at the end of each sitting. If a change breaks the model next week, you can always go back to the version that worked.' },
      { pause: 'Questions on the layout, the pro forma or the loan block?' },
      {
        explain: {
          ask: 'In your own words: why do you use the new tax bill at the purchase price instead of the seller’s current bill?',
          look: ['sale', 'assessment', 'new owner', 'taxes', 'price'],
          model: 'In many places a sale resets the assessed value to near the price paid. The buyer will pay the new bill, so the seller’s old bill would make the NOI too high.',
        },
      },
    ],
    recap: [
      'Build in blocks: inputs, rent roll, pro forma, loan, returns. Type each number once and point to it.',
      'Use the new tax bill at the purchase price, a market management fee and reserves.',
      'Size the loan and test DSCR and cash-on-cash. A DSCR below 1.0 means the owner pays in every year.',
      'Run five years with a sale and the loan payoff, and label every input with its source.',
    ],
    words: [
      { term: 'inputs tab', means: 'the part of a model where every assumption is typed once' },
      { term: 'PMT function', means: 'a spreadsheet function that gives a loan’s payment from its rate, term and amount' },
      { term: 'negative leverage', means: 'when a loan costs more per year than the property earns, lowering the owner’s return' },
      { term: 'owner-occupant loan', means: 'a home loan for a buyer who will live in one of the units, with its own rules' },
    ],
    homework: {
      deed: 'Build your listing’s full model in a spreadsheet',
      how: '1. Open your project spreadsheet. 2. Make an inputs tab with every number and its source. 3. Build the rent roll and pro forma to NOI, using the county tax rate on the asking price, a management fee and reserves. 4. Add a loan at 75% of price with today’s rate, and work out DSCR and cash-on-cash. 5. Add five years and a sale, then =IRR. Save it with today’s date in the file name.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 're301-15',
    title: 'Your project, step 3: stress it, check it, find your price',
    minutes: 14,
    goals: [
      'Stress-test your model with worse rents, vacancy, rates and exit cap',
      'Audit the model and get a second pair of eyes on it',
      'Work backward to the most you could pay',
    ],
    steps: [
      {
        say: 'Your model runs. Now try to break it. A model that only works when everything goes right is not an answer, it is a wish.',
        board: {
          title: 'RE 301 · Lesson 15: Check and Improve',
          lines: [
            'Stress tests: one bad thing at a time',
            'An audit, and a second pair of eyes',
            'Capital costs you can see',
            'Work back to your maximum price',
          ],
        },
      },
      {
        say: 'Run each of these alone, then all together. Write down what each one does to DSCR and IRR.',
        board: {
          title: 'Four stress tests',
          lines: [
            'Rents 5% lower',
            'Vacancy 8% instead of 5%',
            'Loan rate 1 point higher',
            'Exit cap 0.5 point higher',
          ],
        },
      },
      { say: 'The test that hurts most tells you where the risk lives. For most small rentals today it is the loan rate, the exit cap or the taxes.' },
      { say: 'Keep the stress results in a small table beside the base case. One row a test, with NOI, DSCR and IRR. It goes straight into your memo.' },
      {
        say: 'Here is the fourplex’s table, at the asking price. Read across: even the base case fails, and every test makes it worse.',
        board: {
          title: 'The fourplex under stress',
          lines: [
            'Base: NOI $45,059 · DSCR 0.89',
            'Rents −5%: NOI about $41,800 · DSCR about 0.83',
            'Rate +1 point: constant about 8.3% · DSCR about 0.80',
            'All four together: deeply negative cash flow',
          ],
        },
      },
      {
        check: {
          ask: 'Raising the exit cap by half a point cuts your IRR from 9% to 4%. What does that tell you?',
          replies: ['The model is broken', 'Most of the return depends on the sale, so the deal hangs on the market at exit', 'Exit caps never change', 'You should lower the exit cap'],
          right: 1,
          why: 'When a small change at the sale swings the IRR, most of the return comes from selling, not from cash flow. That is a risk to state, not to hide.',
        },
      },
      {
        lab: {
          title: 'Pricing what the photos show',
          at: 2,
          intro: 'Come to the model unit. Hector has the fourplex listing photos on a tablet. Let’s find capital costs a buyer would face soon.',
          steps: [
            {
              do: 'Look at the roof photo',
              see: 'Curling shingles and patched spots. Hector guesses the roof is near the end of its life. A roofer’s quote would confirm it. You only note it.',
            },
            {
              do: 'Count the water heaters',
              see: 'Four tank heaters, one per unit, in the basement photo. The listing says “original mechanicals” for a building last updated in 2012.',
            },
            {
              do: 'Estimate the near-term costs',
              ask: 'Hector suggests $14,000 for the roof and $1,800 each for four heaters. What is the total?',
              replies: ['$15,800', '$21,200', '$28,400'],
              right: 1,
              why: '14,000 + 4 × 1,800 = 14,000 + 7,200 = $21,200. A buyer would budget it in years 1 and 2, or take it off the price.',
            },
            {
              do: 'Decide where it goes in the model',
              ask: 'Where does the $21,200 belong?',
              replies: ['In NOI, as a repair', 'As a capital cost below NOI, in the early years’ cash flow', 'Nowhere, the next owner will pay it'],
              right: 1,
              why: 'Big replacements are capital costs. They do not change NOI, but they reduce the owner’s cash flow and returns, so they go in the cash flow.',
            },
          ],
          record: 'In your own words: what capital costs can you see in your own listing, and how will you show them in the model?',
          after: 'Good. Photos sell buildings, but they also tell the truth if you look closely. Put what you see in the model.',
        },
      },
      {
        say: 'Now the audit. Run your own model through this list, then hand it to someone else.',
        board: {
          title: 'The model audit',
          lines: [
            'Every input typed once, with a source',
            'Taxes at the new price; management; reserves',
            'Expenses grow, not just rents',
            'Sale on next year’s NOI, less costs and loan',
            'Year 0 negative; IRR and NPV cells checked',
          ],
        },
      },
      { say: 'A second pair of eyes is how professionals catch mistakes. Ask a classmate, a friend good with spreadsheets or a mentor to try to break your model.' },
      { say: 'Do not argue with what they find. Write each point down, fix what is wrong, and note what you chose to keep and why.' },
      { say: 'Now the payoff: your maximum price. Work backward from your test. If the lender needs 1.25 DSCR, how much loan does your NOI support?' },
      {
        solve: {
          title: 'Your maximum price',
          prompt: 'The fourplex NOI is $45,059. The lender requires a 1.25 DSCR and the constant is 7.5%. If the loan is 75% of the price, what is the highest price at which the loan still passes? Round to the nearest dollar.',
          answer: 640836,
          tolerance: 20,
          unit: 'dollars',
          accept: ['$640,836'],
          hints: [
            'Most payment = 45,059 ÷ 1.25. Loan = that ÷ 0.075.',
            'Loan ≈ $480,627. It is 75% of the price, so divide by 0.75.',
          ],
          solution: 'Most payment = 45,059 ÷ 1.25 = $36,047. Loan = 36,047 ÷ 0.075 = $480,627. Price = 480,627 ÷ 0.75 = $640,836.',
          after: 'About $641,000, far below the $900,000 ask. Your model has given you a clear answer.',
        },
      },
      { say: 'One more pass. At a lower price, the tax bill falls too, so NOI rises a little. Re-run the taxes at your new price and check the answer again.' },
      { say: 'Then subtract what you found on the walk. A buyer who must spend $21,200 soon would take most of it off the price as well.' },
      { say: 'Your maximum price is your answer, not a target to offer. A real buyer would also weigh time, risk and other uses for the money.' },
      {
        check: {
          ask: 'Your maximum price is about $641,000 and the asking price is $900,000. What is the honest conclusion?',
          replies: ['Raise the rents in the model until it works', 'The ask fails your test at today’s rates; it works only far lower or with more cash down', 'The listing is a scam', 'Buy it, prices always rise'],
          right: 1,
          why: 'Your test gives a clear price. Saying “not at this price” is a real result, and often the most useful one an analysis can give.',
        },
      },
      { pause: 'Questions on the stress tests, the audit or the maximum price?' },
      {
        note: {
          prompt: 'In your own words: write your project’s maximum price, the test it rests on, and the stress test that hurt the most.',
          example: 'About $641,000, at a 1.25 DSCR with a 7.5% constant. A one-point higher rate hurt most, cutting the DSCR below 1.0.',
        },
      },
    ],
    recap: [
      'Stress-test one thing at a time, then all together: rents, vacancy, loan rate and exit cap.',
      'Audit your own model against a list, then ask someone else to try to break it.',
      'Capital costs you can see go below NOI in the early cash flow, or come off the price.',
      'Work backward from your DSCR test to a maximum price, and re-run the taxes at that price.',
    ],
    words: [
      { term: 'stress test', means: 'running a model with worse assumptions to see how much the result changes' },
      { term: 'capital expenditure', means: 'spending on a big replacement or improvement, kept below NOI' },
      { term: 'model audit', means: 'a check of a model’s inputs, formulas and logic for mistakes' },
      { term: 'sensitivity', means: 'how much a result changes when one assumption changes' },
    ],
    homework: {
      deed: 'Stress-test your model, get it checked, and find your maximum price',
      how: '1. Run the four stress tests one at a time, then together, and record DSCR and IRR in a small table. 2. Add the capital costs you can see in the listing photos below NOI. 3. Audit your model against the list from class. 4. Ask one person to check it and note what they found. 5. Work backward to your maximum price at a 1.25 DSCR, re-running the taxes at that price. Save the new version.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 're301-16',
    title: 'Your project, step 4: the memo, and showing your work',
    minutes: 13,
    goals: [
      'Finish a two-page underwriting memo with a clear answer',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Last sitting. Today you turn your model into a memo someone else can read, and learn how to talk about it at work.',
        board: {
          title: 'RE 301 · Lesson 16: Finish and Show',
          lines: [
            'The two-page memo',
            'A one-paragraph summary',
            'Your project on a résumé and in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Use the memo shape from lesson 12. Page one gives the answer. Page two gives the proof.',
        board: {
          title: 'The two-page memo',
          lines: [
            'Page 1: the question, the answer, the max price',
            'Key numbers: NOI, cap rate, DSCR, cash-on-cash',
            'Page 2: assumptions and sources, the stress table',
            'Risks, capital costs, and what you would check next',
          ],
        },
      },
      { say: 'Keep it plain. A reader who has never seen the listing should understand the building, the numbers and your answer in five minutes.' },
      { say: 'Put the stress table and the sources at the back, where a careful reader can check them. Put the answer where a busy reader will see it.' },
      {
        solve: {
          title: 'How far apart are you?',
          prompt: 'The asking price is $900,000 and your maximum price is $640,836. By what percent of the asking price would the price have to fall to meet your test? Round to one decimal.',
          answer: 28.8,
          tolerance: 0.1,
          unit: '%',
          accept: ['28.8%'],
          hints: [
            'The gap is 900,000 − 640,836. Divide it by the asking price.',
            '259,164 ÷ 900,000, then times 100.',
          ],
          solution: 'Gap = 900,000 − 640,836 = $259,164. 259,164 ÷ 900,000 = 0.288, or 28.8%.',
          after: 'A gap that big says the market is pricing in things your test does not, such as falling rates or rising rents. Say so in the memo.',
        },
      },
      { say: 'That is worth one sentence on page one: what would have to be true for the asking price to work. Lower rates? Higher rents? Name it.' },
      {
        check: {
          ask: 'Which is the honest way to put the project on a résumé?',
          replies: ['“Bought a fourplex for $640,000”', '“Underwrote a listed fourplex: five-year model, stress tests, a maximum price”', '“Licensed investment advisor”', '“Managed a $900,000 portfolio”'],
          right: 1,
          why: 'Say exactly what you did. It was a real analysis of a real listing, which is worth showing. Claiming a purchase, a license or a portfolio would be false.',
        },
      },
      {
        say: 'Here is how it reads on a résumé. Lead with a verb, name the tools, give a number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Underwrote a listed 4-unit rental from public data',
            'Built a 5-year Excel model: NOI, DSCR, IRR, sale',
            'Stress-tested 4 risks; set a max price 29% below ask',
            'Wrote a 2-page investment memo',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the question, what you did, what you found, and what you would do differently. Two minutes is plenty.' },
      { say: 'Expect the follow-up: “What would you change?” Have an answer ready, such as getting a real insurance quote or more rent comps.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write the summary paragraph for your portfolio or memo: the property, what you built, what you found, and one thing you learned. Four to seven sentences.',
          starter: 'I looked at a building. It was interesting.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names a measure: NOI, DSCR, IRR or cap rate', uses: '\\b(NOI|DSCR|IRR|cap rate)\\b' },
            { name: 'Gives a dollar figure', uses: '\\$[0-9]' },
            { name: 'Says what you learned', uses: '\\blearn(ed|t)?\\b', flags: 'i' },
          ],
          hints: [
            'Start with the property and the question. Then the model you built.',
            'Then your maximum price against the ask, the stress test that mattered most, and one lesson.',
          ],
          solution: 'I underwrote a fourplex listed for sale at $900,000, using only public information. I built a five-year spreadsheet model from the rent roll to NOI, the loan, the sale and the IRR. At the asking price the NOI of about $45,000 gave a 5.0% cap rate and a DSCR of only 0.89. Working backward from a 1.25 DSCR, my maximum price was about $641,000. The loan rate was the assumption that mattered most in the stress tests. I learned that the most useful answer an analysis gives is often a clear price, even when the answer is not this one.',
          review: 'The property and the question, what was built, the key result with numbers, and an honest lesson.',
          after: 'That paragraph is ready for a portfolio. It shows a skill, with proof, and it is true.',
        },
      },
      { say: 'Before you share it, take out anything private. Use the listing’s public facts only, and never present the memo as advice for someone else to buy.' },
      {
        say: 'What next? Pick the path that fits you.',
        board: {
          title: 'What to learn next',
          lines: [
            'RE 302: real estate development',
            'Spreadsheet modeling courses; ARGUS Enterprise',
            'The CCIM designation for commercial investment',
            'A state license, if you want to broker deals',
          ],
        },
      },
      { say: 'Analysts at investment firms, lenders, appraisers and asset managers all do what you did this term. You now have one finished example to show them.' },
      { say: 'And if you ever buy in real life, this same model is where you start, with a licensed agent, a lender, an inspector and a CPA beside you.' },
      {
        check: {
          ask: 'You want to be paid for helping other people buy rental properties. What do you need first in most U.S. states?',
          replies: ['Nothing at all', 'A real estate license from the state', 'Only this class’s certificate', 'A business card'],
          right: 1,
          why: 'In most states, helping others buy or sell real estate for pay requires a license. Check your state’s real estate commission for its rules.',
        },
      },
      { pause: 'Any last questions on the memo, the résumé or what comes next?' },
      {
        note: {
          prompt: 'In your own words: write the résumé line for your project, and the next thing you will learn.',
          example: 'Underwrote a listed fourplex: built a five-year model, stress-tested it and set a max price 29% below ask. Next: RE 302.',
        },
      },
    ],
    recap: [
      'Finish with a two-page memo: the answer and key numbers on page one, the assumptions and stress tests on page two.',
      'Say what would have to be true for the asking price to work.',
      'Describe the project exactly as it was: a real analysis of a real listing, with numbers. Never claim a purchase.',
      'Next steps: RE 302, modeling practice, the CCIM path, or a state license to broker deals.',
    ],
    words: [
      { term: 'portfolio piece', means: 'a finished piece of work you can show an employer as proof of a skill' },
      { term: 'executive summary', means: 'the short opening of a memo that gives the answer and the key numbers' },
      { term: 'CCIM', means: 'Certified Commercial Investment Member, a designation in commercial real estate investment' },
      { term: 'asset manager', means: 'a professional who runs a property’s business plan for its owners' },
    ],
    homework: {
      deed: 'Finish your underwriting memo and show it to one person',
      how: '1. Write the two-page memo from your model: the question, the answer and maximum price, the key numbers, the assumptions with sources, the stress table and the risks. 2. Write the one-paragraph summary and your résumé line. 3. Save the memo and the model as PDFs in your project folder. 4. Show the memo to one person, such as a teacher, a mentor or a friend in the field, and ask one question about it. Write down their answer.',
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
  // ── units 2–4 ──
  {
    ask: 'A seller manages his own building and shows no management fee. EGI is $300,000. Adding a 5% market management fee lowers NOI by:',
    replies: ['$5,000', '$15,000', '$30,000', 'Nothing, since he pays no one'],
    right: 1,
    why: '0.05 × 300,000 = $15,000. A buyer or lender counts a market fee, because someone must be paid to run the building.',
  },
  {
    ask: 'A comparable apartment building sold for $1,800,000. Its NOI at the sale was $117,000. What cap rate did it sell at?',
    replies: ['5.5%', '6.0%', '6.5%', '7.0%'],
    right: 2,
    why: 'Cap rate = NOI ÷ price = 117,000 ÷ 1,800,000 = 0.065, or 6.5%.',
  },
  {
    ask: 'A lender’s LTV test allows $1,000,000, its DSCR test allows $940,000 and its debt yield test allows $980,000. How big is the loan?',
    replies: ['$1,000,000', '$980,000', '$973,333', '$940,000'],
    right: 3,
    why: 'The loan must pass every test, so it is the smallest of the three limits: $940,000.',
  },
  {
    ask: 'A building sells for $2,000,000. Selling costs are 3% of the price and the loan balance is $1,200,000. What cash does the owner keep?',
    replies: ['$740,000', '$800,000', '$1,940,000', '$2,000,000'],
    right: 0,
    why: '2,000,000 × 0.97 = 1,940,000 after costs. Less the $1,200,000 loan payoff leaves $740,000.',
  },
  {
    ask: 'An investor puts in $500,000 and over the whole hold gets back $850,000 in cash flow and sale proceeds. What is the equity multiple?',
    replies: ['0.59', '1.35', '1.70', '3.50'],
    right: 2,
    why: 'Equity multiple = cash back ÷ cash in = 850,000 ÷ 500,000 = 1.70.',
  },
  {
    ask: 'During due diligence, why does a buyer compare the seller’s T-12 with the seller’s bank deposits?',
    replies: ['To find the seller’s other accounts', 'The T-12 is the seller’s own report; the deposits show the cash that really came in', 'Lenders do not accept T-12s', 'To check the property tax bill'],
    right: 1,
    why: 'Anyone can type a T-12. Deposits are much harder to invent, so matching the two tests whether the income is real.',
  },
  {
    ask: 'A loan has a 7-year term and a 30-year amortization. What happens at the end of year 7?',
    replies: ['The loan is fully paid', 'The rate resets for 23 more years on its own', 'The lender forgives the balance', 'The large remaining balance comes due as a balloon payment'],
    right: 3,
    why: 'Payments are figured over 30 years, but the loan ends at 7. The owner must refinance, sell or pay off the balance then.',
  },
  {
    ask: 'Operating expenses are $90,000, debt service is $110,000 and gross potential rent is $250,000. What is the break-even occupancy?',
    replies: ['72%', '80%', '36%', '44%'],
    right: 1,
    why: '(90,000 + 110,000) ÷ 250,000 = 0.80. Below 80% full, the owner must add cash to pay the bills and the loan.',
  },
  {
    ask: 'A Phase I environmental report finds that a gas station once stood next door. What is the right next step?',
    replies: ['Ask the consultant whether a Phase II test is needed, and tell the lender', 'Ignore it, it was next door', 'Dig test holes yourself', 'Keep it from the lender so the loan closes'],
    right: 0,
    why: 'Old fuel tanks can leak into nearby ground. The environmental consultant advises on testing, and a finding must never be hidden from the lender.',
  },
  {
    ask: 'NOI is $60,000. The lender requires a 1.25 DSCR, the mortgage constant is 8% and the loan is 75% of the price. What is the highest price that passes?',
    replies: ['$600,000', '$750,000', '$800,000', '$960,000'],
    right: 2,
    why: 'Most payment = 60,000 ÷ 1.25 = 48,000. Loan = 48,000 ÷ 0.08 = 600,000. Price = 600,000 ÷ 0.75 = $800,000.',
  },
];
