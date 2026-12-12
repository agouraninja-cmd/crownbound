// ACCT 202 — Intermediate Accounting II. Professor Imelda Strzelecki, the Balance
// Room, in the Counting House. Sixteen lessons in four units and the final test; the shape is written
// at the top of ./index.js. The running case is Harbor Light Brewing, a small brewery.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acct202-1',
    title: 'Bonds, notes and long-term debt',
    minutes: 14,
    goals: [
      'Explain why a bond sells at a discount or a premium',
      'Price a bond and record its issue',
      'Compute interest expense with the effective interest method',
    ],
    steps: [
      {
        say: 'Welcome back. Last course measured what a company owns. This one measures how it is financed, starting with debt sold to the public: bonds.',
        board: {
          title: 'ACCT 202 · Bonds and Long-Term Debt',
          lines: [
            'A bond: a promise to pay face value plus interest',
            'Stated rate vs. market rate',
            'Discount, premium, effective interest',
          ],
        },
      },
      { say: 'Harbor Light Brewing needs money for new tanks. It sells $100,000 of five-year bonds. Each buyer lends cash and gets a stream of promises back.' },
      {
        say: 'The bond pays two things: a fixed interest payment every six months, and the face value at maturity. The contract fixes both for the life of the bond.',
        board: {
          title: 'Harbor Light’s bonds',
          lines: [
            'Face value $100,000, due in 5 years',
            'Stated rate 6% a year, paid twice a year',
            'Cash interest = 100,000 × 6% × ½ = $3,000 per period',
            '10 payments of $3,000, then $100,000',
          ],
        },
      },
      { say: 'Here is the catch. The stated rate is printed before the bonds are sold. By sale day, the market may demand a different rate. The price adjusts.' },
      {
        say: 'Suppose the market rate is 8% for similar risk. A buyer will not pay $100,000 for a 6% bond. So the price is the present value of the promises at 8%.',
        board: {
          title: 'Price = PV at the market rate',
          lines: [
            'Market 8% a year = 4% per half year; 10 periods',
            'PV of interest: 3,000 × 8.110896 = $24,332.69',
            'PV of face: 100,000 × 0.675564 = $67,556.40',
            'Price = $91,889  (a discount of $8,111)',
          ],
        },
      },
      { say: 'Same promises, lower price: the buyer earns 8% on what they paid. If the market rate were lower than 6%, the price would be above face.' },
      {
        check: {
          ask: 'A bond’s stated rate is 5%, but similar bonds now pay 7%. Will it sell at a discount, a premium or face value?',
          replies: ['At a premium', 'At face value', 'At a discount', 'It cannot be sold'],
          right: 2,
          why: 'Buyers can get 7% elsewhere, so they pay less than face for a 5% bond until their return reaches 7%. Stated below market means a discount.',
        },
      },
      {
        say: 'Now the issuer’s entry. It gets $91,889 but owes $100,000 at the end. The $8,111 difference is the discount, an extra cost of borrowing.',
        board: {
          title: 'Issue date entry',
          lines: [
            'Dr Cash                          91,889',
            'Dr Discount on Bonds Payable      8,111',
            '   Cr Bonds Payable                    100,000',
            'Debt on the balance sheet = 91,889 (net of discount)',
          ],
        },
      },
      { say: 'Interest expense is not the cash paid. It is the effective rate times what the company really owes, the carrying value, which starts at $91,889.' },
      {
        say: 'Period one: 4% of 91,889 is $3,675.56 of expense. Cash is only $3,000. The $675.56 not paid in cash eats into the discount.',
        board: {
          title: 'Effective interest, period 1',
          lines: [
            'Interest expense = 91,889 × 4% = $3,675.56',
            'Cash interest paid = $3,000.00',
            'Discount amortized = $675.56',
            'New carrying value = 91,889 + 675.56 = $92,564.56',
          ],
        },
      },
      { say: 'Each period the carrying value creeps up toward $100,000. Interest expense creeps up with it. On the last day the debt equals the face value exactly.' },
      {
        check: {
          ask: 'For a bond issued at a discount, how does interest expense compare with the cash interest paid?',
          replies: ['Equal in every period', 'Expense is higher, by the discount amortized', 'Expense is lower, by the discount amortized', 'Expense is zero until maturity'],
          right: 1,
          why: 'The discount is extra cost, spread over the life. Each period expense is cash interest plus a slice of the discount: $3,000 + $675.56 here.',
        },
      },
      { say: 'Companies may use straight-line amortization if it is close to the effective method. For this course, effective interest is the standard to know.' },
      { say: 'Notes payable work the same way. A $50,000, five-year, 6% loan repaid yearly has payments of $11,869.82; year one’s interest is $3,000.' },
      {
        lab: {
          title: 'Moving the market rate',
          at: 0,
          intro: 'Come over to the demonstration table. I have a brass dial here for the market rate. Let’s see how Harbor Light’s bond price moves with it.',
          steps: [
            { do: 'Set the dial to 6%, the stated rate', see: 'The price lands exactly on $100,000. Stated rate equals market rate, so no discount and no premium.' },
            { do: 'Turn the dial up to 8%', see: 'The price falls to $91,889. Professor Strzelecki: “Buyers want more yield, so they pay less for the same promises.”' },
            {
              do: 'Turn the dial down to 4%',
              ask: 'Before it settles, guess where the price goes.',
              replies: ['Below $100,000, about $91,889', 'Above $100,000, about $108,983', 'Exactly $100,000'],
              right: 1,
              why: 'A 6% bond is a prize when the market pays 4%. Buyers pay a premium, here about $8,983 above face.',
            },
            {
              do: 'Read the premium bond’s carrying value',
              ask: 'Over the five years, what happens to the carrying value of the premium bond?',
              replies: ['It rises to $100,000', 'It falls to $100,000', 'It stays at $108,983'],
              right: 1,
              why: 'The premium is amortized away: expense is below the cash interest each period, so carrying value declines to $100,000 at maturity.',
            },
          ],
          record: 'Say why a bond’s price falls when market interest rates rise.',
          after: 'Price is just present value at the market rate. That is why bond funds drop when rates jump.',
        },
      },
      {
        solve: {
          title: 'Pricing the bond',
          prompt: 'Face $100,000, 6% stated, paid semiannually, 5 years, market rate 8%. Use factors 8.110896 (annuity) and 0.675564 (single sum). What is the issue price?',
          answer: 91889,
          tolerance: 3,
          unit: 'dollars',
          accept: ['$91,889'],
          hints: [
            'Interest per period is 100,000 × 6% × ½ = $3,000.',
            'Price = 3,000 × 8.110896 + 100,000 × 0.675564.',
          ],
          solution: 'Interest PV = 3,000 × 8.110896 = $24,332.69. Face PV = 100,000 × 0.675564 = $67,556.40. Price = about $91,889. Discount = 100,000 − 91,889 = $8,111.',
          after: '$91,889, a discount of $8,111.',
        },
      },
      {
        solve: {
          title: 'First-period interest expense',
          prompt: 'The bond sold for $91,889 and the market rate is 4% per half year. What is interest expense for the first six months?',
          answer: 3675.56,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$3,675.56', '3676'],
          hints: [
            'Interest expense is the effective rate times the carrying value.',
            '0.04 × 91,889.',
          ],
          solution: 'Expense = 0.04 × 91,889 = $3,675.56. Cash paid is $3,000, so $675.56 of discount is amortized and the carrying value rises to $92,564.56.',
          after: '$3,675.56, not $3,000. Expense follows the market rate, not the printed one.',
        },
      },
      { pause: 'Any questions so far? Premium versus discount is the idea to have settled before we go on.' },
      {
        explain: {
          ask: 'Explain why a bond’s issue price can differ from its face value, and what the difference means.',
          look: ['market rate', 'stated rate', 'present value', 'discount', 'premium'],
          model: 'The price is the present value of the bond’s promised payments at the market rate. If the stated rate is below the market, the bond sells at a discount; above, at a premium.',
        },
      },
      { say: 'Next, two other ways a company uses long-term resources it does not own: leases, and income taxes that do not match the books.' },
    ],
    recap: [
      'A bond’s price is the present value of its interest and face value at the market rate.',
      'Stated rate below market: discount. Above market: premium. Equal: face value.',
      'Interest expense = carrying value × market rate per period; cash interest = face × stated rate.',
      'Discount or premium is amortized, so carrying value moves to face value by maturity.',
    ],
    words: [
      { term: 'face value', means: 'the amount a bond promises to pay at maturity' },
      { term: 'stated rate', means: 'the interest rate printed on the bond, used to compute the cash interest' },
      { term: 'market rate', means: 'the rate buyers require today for similar risk' },
      { term: 'discount', means: 'the amount by which a bond’s price is below face value' },
      { term: 'premium', means: 'the amount by which a bond’s price is above face value' },
      { term: 'carrying value', means: 'face value plus unamortized premium or minus unamortized discount' },
    ],
    homework: {
      deed: 'Price a bond at two market rates and see what changes',
      how: 'Choose a made-up bond: face $10,000, 5% stated, interest paid yearly, 4 years. Use a spreadsheet’s PV function to price it at a 4% market rate and at a 6% market rate. Note which is above face and which below, and the first year’s interest expense for each.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acct202-2',
    title: 'Leases and income taxes',
    minutes: 14,
    goals: [
      'Record a lease as a right-of-use asset and a lease liability',
      'Explain the difference between finance and operating leases',
      'Explain deferred taxes as the gap between book income and taxable income',
    ],
    steps: [
      {
        say: 'Two topics where the books and the real world diverge: leasing instead of owning, and paying taxes by tax rules that differ from accounting rules.',
        board: {
          title: 'ACCT 202 · Leases and Income Taxes',
          lines: [
            'Leases: ASC 842, on the balance sheet',
            'Taxes: book income vs. taxable income',
            'Deferred tax liabilities and assets',
          ],
        },
      },
      { say: 'Harbor Light leases a delivery van instead of buying it. For years, many leases never showed up on the balance sheet. That changed with ASC 842.' },
      {
        say: 'A lessee records a right-of-use asset and a lease liability for any lease longer than 12 months. Both start at the present value of the payments.',
        board: {
          title: 'The van lease',
          lines: [
            '3 years, $10,000 at the end of each year, rate 6%',
            'PV = 10,000 × 2.673012 = $26,730',
            'Dr Right-of-Use Asset 26,730',
            '   Cr Lease Liability        26,730',
          ],
        },
      },
      { say: 'Why that number? It is what the three payments are worth today. The company gained the right to use the van and took on a debt of the same amount.' },
      {
        say: 'The liability behaves like any loan: interest on the balance, the payment, and the rest reduces the debt.',
        board: {
          title: 'Lease liability, year 1',
          lines: [
            'Interest = 26,730 × 6% = $1,604',
            'Payment = $10,000',
            'Principal reduction = 10,000 − 1,604 = $8,396',
            'Liability at year end = $18,334',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these leases would NOT need to go on the balance sheet under ASC 842?',
          replies: ['A five-year lease of a delivery truck', 'A ten-year lease of a warehouse', 'A lease of a copier for three years', 'A 6-month lease of a booth'],
          right: 3,
          why: 'Leases of 12 months or less can be treated as short-term and kept off the balance sheet by election. The other three run longer than a year.',
        },
      },
      { say: 'Two kinds of lease follow. A finance lease is a purchase in disguise. An operating lease is a rental. Both go on the balance sheet.' },
      {
        say: 'A finance lease meets any one test: ownership passes, purchase likely, term most of the life, payments near full value, or a custom asset.',
        board: {
          title: 'Finance or operating?',
          lines: [
            'Finance lease: expense = interest + amortization of asset',
            '→ 1,604 + 26,730 ÷ 3 = 1,604 + 8,910 = $10,514 in year 1',
            'Operating lease: one straight-line lease cost',
            '→ 30,000 ÷ 3 = $10,000 a year',
          ],
        },
      },
      { say: 'The finance lease costs more up front, since interest is highest in the early years. Total cost over the lease is the same, $30,000, either way.' },
      {
        say: 'Now taxes. The income statement follows accounting rules; the tax return follows tax law. They often differ on timing, and tax expense must show it.',
        board: {
          title: 'Book income vs. taxable income',
          lines: [
            'Income before tax (books)        $100,000',
            'Extra tax depreciation            − 20,000',
            'Taxable income (tax return)       $80,000',
            'Rate 21%: tax owed now 16,800; total expense 21,000',
          ],
        },
      },
      { say: 'The company deducted more depreciation on its tax return than on its books. So it owes less tax this year, but the difference will come back later.' },
      {
        say: 'The expense that matches the books is 21% of $100,000, $21,000. The cash owed now is $16,800. The $4,200 gap is a deferred tax liability.',
        board: {
          title: 'The entry',
          lines: [
            'Dr Income Tax Expense          21,000',
            '   Cr Income Tax Payable             16,800',
            '   Cr Deferred Tax Liability          4,200',
            '4,200 = 20,000 × 21%: tax pushed to later years',
          ],
        },
      },
      {
        check: {
          ask: 'Book depreciation is $30,000, tax depreciation $50,000, rate 21%, pre-tax book income $200,000. What deferred tax is created?',
          replies: ['A $4,200 deferred tax liability', 'A $4,200 deferred tax asset', 'A $10,500 deferred tax liability', 'None, it is permanent'],
          right: 0,
          why: 'Tax depreciation exceeds book by 20,000, so tax is deferred: 20,000 × 21% = $4,200 liability. It reverses when book depreciation catches up.',
        },
      },
      { say: 'Not every gap reverses. Most municipal bond interest is never taxed; fines are never deductible. Those are permanent differences: no deferred tax.' },
      { say: 'A deferred tax asset is the opposite: a deduction that arrives later. A $10,000 warranty accrued now but deductible when paid creates a $2,100 asset.' },
      {
        lab: {
          title: 'From book income to tax owed',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has Harbor Light’s tax workpaper open. Let’s walk from book income to the tax bill.',
          steps: [
            { do: 'Start with income before tax', see: 'Books say $100,000. Tomas: “That is the number the investors see. The tax return starts from the same place and then adjusts.”' },
            { do: 'Subtract the extra tax depreciation', see: 'The tax return allows $20,000 more depreciation. Taxable income falls to $80,000, and the tax bill at 21% is $16,800.' },
            {
              do: 'Compare book tax and tax paid',
              ask: 'Income tax expense on the income statement is 21% of $100,000. How is the $4,200 difference classified?',
              replies: ['A deferred tax liability', 'A deferred tax asset', 'A permanent difference'],
              right: 0,
              why: 'The company paid less now but will pay it later when the depreciation difference reverses. Tax owed later is a liability.',
            },
            {
              do: 'Check a second item',
              ask: 'The company also earned $5,000 of tax-exempt municipal interest, included in book income. Does it create a deferred tax?',
              replies: ['Yes, a liability', 'Yes, an asset', 'No, it is a permanent difference'],
              right: 2,
              why: 'It is never taxed, so the gap never reverses. Permanent differences change the tax rate reported, not deferred taxes.',
            },
          ],
          record: 'Explain in your own words why a company can owe less tax now and still record the full tax expense.',
          after: 'Tax law and accounting rules move at different speeds. Deferred taxes keep the books honest about it.',
        },
      },
      {
        solve: {
          title: 'The lease liability',
          prompt: 'A company leases equipment for 3 years, $10,000 paid at the end of each year, discount rate 6%. Use the factor 2.673012. What is the initial lease liability?',
          answer: 26730.12,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$26,730', '26730'],
          hints: [
            'The liability is the present value of the payments.',
            '10,000 × 2.673012.',
          ],
          solution: 'PV = 10,000 × 2.673012 = $26,730.12. The right-of-use asset starts at the same amount, since there are no other costs.',
          after: '$26,730, not $30,000. The difference is interest the company will pay over the years.',
        },
      },
      {
        solve: {
          title: 'Deferred tax liability',
          prompt: 'Tax depreciation exceeds book depreciation by $20,000 this year. The tax rate is 21%. What deferred tax liability is added?',
          answer: 4200,
          unit: 'dollars',
          accept: ['$4,200'],
          hints: [
            'Multiply the temporary difference by the tax rate.',
            '20,000 × 0.21.',
          ],
          solution: 'The temporary difference of $20,000 will reverse, making future taxable income higher. Deferred tax liability = 20,000 × 21% = $4,200.',
          after: '$4,200 owed in the future, shown as a liability now.',
        },
      },
      { pause: 'Any questions so far? Deferred taxes puzzle almost everyone at first, so please ask about them now.' },
      {
        note: {
          prompt: 'In your own words: why does a lease go on the balance sheet, and what does a deferred tax liability mean?',
          example: 'A lease is a right to use plus a debt, both at present value. A deferred tax liability means tax was postponed by timing differences and will be paid in later years.',
        },
      },
      { say: 'Next we turn to the owners’ side of the balance sheet: stock, dividends and earnings per share.' },
    ],
    recap: [
      'Under ASC 842 a lessee records a right-of-use asset and a lease liability at the payments’ present value, except leases of 12 months or less.',
      'Finance leases show interest plus amortization; operating leases show a single straight-line lease cost.',
      'Temporary differences between book and tax create deferred tax liabilities or assets; permanent differences do not.',
      'Deferred tax = temporary difference × tax rate.',
    ],
    words: [
      { term: 'right-of-use asset', means: 'a lessee’s asset for the right to use a leased item' },
      { term: 'lease liability', means: 'the present value of a lessee’s remaining lease payments' },
      { term: 'finance lease', means: 'a lease that is in substance a purchase, with interest and amortization expenses' },
      { term: 'operating lease', means: 'a lease treated as a rental, with a single straight-line cost' },
      { term: 'deferred tax liability', means: 'tax owed in the future because of temporary differences today' },
      { term: 'temporary difference', means: 'a gap between book and tax that will reverse in later years' },
    ],
    homework: {
      deed: 'Value a lease or a deferred tax in a real example',
      how: 'Find a real lease, such as an apartment, a car or a phone plan with a device. Compute the present value of its payments with a spreadsheet’s PV function at a rate you pick. Then write two sentences on how a business would show that on its balance sheet.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acct202-3',
    title: 'Stockholders’ equity and earnings per share',
    minutes: 14,
    goals: [
      'Record the issue of stock, treasury stock purchases and dividends',
      'Explain what a stock dividend and a stock split change',
      'Calculate basic earnings per share with a weighted-average share count',
    ],
    steps: [
      {
        say: 'The owners’ side of the balance sheet: what shareholders put in, what the company has earned and kept, and what it earned for each share.',
        board: {
          title: 'ACCT 202 · Equity and EPS',
          lines: [
            'Paid-in capital and retained earnings',
            'Treasury stock, dividends, splits',
            'Earnings per share = profit for each share',
          ],
        },
      },
      { say: 'Harbor Light is a corporation. It sells shares, 10,000 of them, with a par value of $1 each, for $12 a share. Par is a legal label, not a price.' },
      {
        say: 'Cash received is $120,000. Par value goes to common stock. Everything above par is additional paid-in capital, APIC.',
        board: {
          title: 'Issuing stock',
          lines: [
            '10,000 shares × $12 = $120,000 cash',
            'Dr Cash 120,000',
            '   Cr Common Stock (10,000 × $1 par)     10,000',
            '   Cr Additional Paid-In Capital        110,000',
          ],
        },
      },
      { say: 'Equity has two parts. Paid-in capital is what owners contributed. Retained earnings is profit the company has kept, rather than paid out.' },
      {
        say: 'Retained earnings changes by profit and dividends only. Begin $300,000, net income $120,000, dividends $40,000.',
        board: {
          title: 'Retained earnings roll-forward',
          lines: [
            'Beginning balance        $300,000',
            '+ Net income              120,000',
            '− Dividends declared       40,000',
            'Ending balance           $380,000',
          ],
        },
      },
      {
        check: {
          ask: 'A company issues 5,000 shares of $2 par stock for $9 a share. How much goes to Additional Paid-In Capital?',
          replies: ['$45,000', '$10,000', '$35,000', '$5,000'],
          right: 2,
          why: 'Cash is 5,000 × 9 = $45,000. Par is 5,000 × 2 = $10,000. APIC is the remaining $35,000, which is $7 a share.',
        },
      },
      { say: 'A dividend takes three dates. Declaration creates a liability. The record date decides who gets it. Payment settles it with cash.' },
      { say: 'On the declaration date, debit Retained Earnings and credit Dividends Payable. A $0.50 dividend on 100,000 shares is $50,000.' },
      {
        say: 'Companies also buy back their own shares. Treasury stock is a contra-equity account at cost. It is not an asset, since a company cannot own itself.',
        board: {
          title: 'Treasury stock (cost method)',
          lines: [
            'Buy 1,000 at $15: Dr Treasury Stock 15,000, Cr Cash 15,000',
            'Reissue 400 at $18:  Dr Cash 7,200',
            '   Cr Treasury Stock 6,000 (400 × $15 cost)',
            '   Cr APIC–Treasury Stock 1,200',
          ],
        },
      },
      {
        say: 'Two events add shares, not total equity. A small stock dividend is booked at market value and moves value between accounts. A split just divides.',
        board: {
          title: 'Stock dividend and split',
          lines: [
            '10% stock dividend on 100,000 shares, market $20, par $1:',
            'Dr Retained Earnings 200,000 · Cr Common Stock 10,000',
            '   · Cr APIC 190,000',
            '2-for-1 split: shares double, par halves, no entry',
          ],
        },
      },
      {
        check: {
          ask: 'A company declares a 2-for-1 stock split. What happens to total stockholders’ equity?',
          replies: ['It doubles', 'It halves', 'It is unchanged', 'It falls by the par value'],
          right: 2,
          why: 'A split divides the same ownership into more pieces. Total equity does not change; there are twice as many shares, each with half the par value.',
        },
      },
      {
        say: 'Earnings per share is the figure investors watch. Basic EPS is profit for common holders divided by the weighted-average common shares.',
        board: {
          title: 'Basic EPS',
          lines: [
            'EPS = (net income − preferred dividends) ÷ weighted shares',
            'NI 500,000; preferred dividends 50,000',
            '200,000 shares all year + 60,000 issued Apr 1 (9/12)',
            'Weighted = 200,000 + 45,000 = 245,000',
            'EPS = 450,000 ÷ 245,000 = $1.84',
          ],
        },
      },
      { say: 'Why weighted? Shares issued in April only had nine months to help earn the profit. Counting them fully would understate EPS.' },
      { say: 'Preferred dividends come off first: they belong to preferred holders. Cumulative ones count even if not declared. Diluted EPS adds possible shares.' },
      {
        lab: {
          title: 'Reading the stock register',
          at: 2,
          intro: 'Come over to the vault door. Harbor Light’s stock register is kept in the vault. Let’s read it like an analyst.',
          steps: [
            { do: 'Open the share count on January 1', see: 'Issued 200,000 shares. The register shows 200,000 outstanding. Beatrix: “That is our starting point.”' },
            { do: 'Find the April 1 entry', see: 'Sixty thousand new shares issued at the market price. From April 1 there are 260,000 shares, for the last nine months of the year.' },
            {
              do: 'Compute the weighted average',
              ask: 'What is the weighted-average share count for the year?',
              replies: ['260,000', '230,000', '245,000'],
              right: 2,
              why: 'The new 60,000 shares were outstanding 9 of 12 months: 60,000 × 9/12 = 45,000. 200,000 + 45,000 = 245,000.',
            },
            {
              do: 'Now apply a later 2-for-1 split',
              ask: 'A 2-for-1 split happens after year end. For comparison, EPS is restated. What is the effect?',
              replies: ['EPS is halved and shares doubled', 'EPS doubles', 'EPS is unchanged'],
              right: 0,
              why: 'Splits are applied to all periods shown, so the weighted shares double and EPS halves. Nobody is richer or poorer.',
            },
          ],
          record: 'Say why the weighted-average share count, not the year-end count, is used for earnings per share.',
          after: 'EPS compares companies of different sizes. That is why it sits in every financial news headline.',
        },
      },
      {
        solve: {
          title: 'Earnings per share',
          prompt: 'Net income is $500,000 and preferred dividends are $50,000. Weighted-average common shares are 245,000. What is basic EPS, to the nearest cent?',
          answer: 1.84,
          tolerance: 0.01,
          unit: 'dollars per share',
          accept: ['$1.84', '1.84'],
          hints: [
            'Subtract the preferred dividends from net income first.',
            '450,000 ÷ 245,000.',
          ],
          solution: 'Income for common holders = 500,000 − 50,000 = $450,000. EPS = 450,000 ÷ 245,000 = $1.8367, which rounds to $1.84.',
          after: '$1.84. Without the preferred adjustment you would get $2.04, which is wrong.',
        },
      },
      {
        solve: {
          title: 'Additional paid-in capital',
          prompt: 'A company sells 20,000 shares of $1 par common stock at $8 a share. How much is credited to Additional Paid-In Capital?',
          answer: 140000,
          unit: 'dollars',
          accept: ['$140,000'],
          hints: [
            'Total cash is 20,000 × 8.',
            'Par goes to common stock: 20,000 × 1. APIC is the rest.',
          ],
          solution: 'Cash = 20,000 × $8 = $160,000. Common stock at par = 20,000 × $1 = $20,000. APIC = 160,000 − 20,000 = $140,000.',
          after: '$140,000 of APIC, $7 for each share.',
        },
      },
      { pause: 'Any questions so far? Treasury stock and splits cause the most mix-ups, so ask about whichever is fuzzy.' },
      {
        explain: {
          ask: 'Explain the difference between a stock dividend and a cash dividend for the shareholder and the company.',
          look: ['cash', 'shares', 'retained earnings', 'ownership', 'value'],
          model: 'A cash dividend pays out money and reduces retained earnings and cash. A stock dividend gives more shares, moves part of retained earnings into paid-in capital, and uses no cash; ownership percent is unchanged.',
        },
      },
      { say: 'Last topic: how all of this shows up as cash. The statement of cash flows ties it together.' },
    ],
    recap: [
      'Stock issued is split into par value (common stock) and the rest (additional paid-in capital).',
      'Retained earnings = beginning + net income − dividends declared; treasury stock is a contra-equity account at cost.',
      'A stock dividend moves value between equity accounts; a split changes only the number of shares and par value.',
      'Basic EPS = (net income − preferred dividends) ÷ weighted-average common shares.',
    ],
    words: [
      { term: 'par value', means: 'a nominal per-share amount set in the corporate charter' },
      { term: 'additional paid-in capital', means: 'amounts paid by shareholders above par value' },
      { term: 'retained earnings', means: 'cumulative profit kept in the company rather than paid as dividends' },
      { term: 'treasury stock', means: 'a company’s own shares that it bought back; a contra-equity account' },
      { term: 'stock split', means: 'dividing shares into more shares, with no change in total equity' },
      { term: 'earnings per share (EPS)', means: 'profit available to common shareholders per weighted-average share' },
    ],
    homework: {
      deed: 'Find a public company’s EPS and rebuild it from its numbers',
      how: 'Open a free annual report or the investor page of a public company you know. Find net income, preferred dividends if any and the weighted-average shares, and divide. Compare your result with the EPS the company reports, and write down why they may differ slightly.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acct202-4',
    title: 'The statement of cash flows',
    minutes: 14,
    goals: [
      'Describe the three sections of the statement of cash flows',
      'Build operating cash flow with the indirect method',
      'Combine the sections to explain the change in cash',
    ],
    steps: [
      {
        say: 'Profit and cash are not the same thing. A company can show a profit and run out of cash. The statement of cash flows shows where the cash really went.',
        board: {
          title: 'ACCT 202 · Statement of Cash Flows',
          lines: [
            'Operating: the core business',
            'Investing: buying and selling long-term assets',
            'Financing: debt, stock and dividends',
          ],
        },
      },
      { say: 'Why can profit and cash differ? Sales on credit are revenue before they are cash. Depreciation is an expense that never leaves the bank.' },
      {
        say: 'Every cash movement belongs to one of three sections. The three added together equal the change in cash on the balance sheet.',
        board: {
          title: 'Three sections',
          lines: [
            'Operating: customers, suppliers, wages, interest, taxes',
            'Investing: equipment, buildings, investments',
            'Financing: borrowing, repaying, stock, dividends paid',
            'Sum = change in cash',
          ],
        },
      },
      { say: 'Two ways to build the operating section. The direct method lists cash received and paid. The indirect method starts with net income and adjusts it.' },
      { say: 'Almost every company uses the indirect method, because the information is already in the books. It is also the one you need to master.' },
      {
        say: 'Harbor Light’s year: net income $60,000. Adjust it: add back depreciation, since no cash left. Then follow the changes in working capital.',
        board: {
          title: 'Operating cash flow, indirect',
          lines: [
            'Net income                         $60,000',
            '+ Depreciation 12,000; + loss on sale of equipment 2,000',
            '− Increase in receivables (8,000)',
            '+ Decrease in inventory 5,000; + Increase in payables 3,000',
            'Net cash from operating activities  $74,000',
          ],
        },
      },
      { say: 'The rule for working capital: an increase in a current asset uses cash; an increase in a current liability provides cash. Picture the bank balance.' },
      {
        check: {
          ask: 'Accounts payable increased by $3,000 this year. In the indirect method, what is done?',
          replies: ['Add $3,000', 'Subtract $3,000', 'Ignore it', 'Add it in the financing section'],
          right: 0,
          why: 'Payables rising means the company bought on credit and kept the cash. Add $3,000. A rise in receivables would be subtracted instead.',
        },
      },
      { say: 'The loss on the sale of equipment is added back because it is non-cash. The real cash from the sale, $6,000, appears in the investing section.' },
      {
        say: 'Investing and financing list cash flows: equipment bought $40,000, sold $6,000; bonds $30,000 in; dividends $15,000 and a $10,000 loan out.',
        board: {
          title: 'Investing and financing',
          lines: [
            'Investing: equipment (40,000) + sale 6,000 = (34,000)',
            'Financing: bonds issued +30,000, dividends paid (15,000),',
            '   loan repaid (10,000) = +5,000',
          ],
        },
      },
      {
        say: 'Add the sections: 74,000 − 34,000 + 5,000 is a $45,000 increase. Starting cash was $20,000, so ending cash is $65,000.',
        board: {
          title: 'The result',
          lines: [
            'Operating                  + 74,000',
            'Investing                  − 34,000',
            'Financing                  +  5,000',
            'Net increase in cash       + 45,000; ending cash $65,000',
          ],
        },
      },
      {
        check: {
          ask: 'A company reports net income of $90,000 but its operating cash flow is only $20,000. Which is the most likely cause?',
          replies: ['A big sale of equipment', 'Receivables and inventory grew a lot', 'Large dividends were paid', 'It issued new stock'],
          right: 1,
          why: 'Profit that turned into receivables and unsold stock is not cash yet. Equipment sales, dividends and stock are not operating items.',
        },
      },
      { say: 'One more figure: free cash flow, operating cash flow minus equipment spending. Here, 74,000 − 40,000 leaves $34,000.' },
      { say: 'Some deals use no cash at all, such as buying equipment by signing a note. They are listed separately as non-cash investing and financing activities.' },
      {
        lab: {
          title: 'Tying out the cash',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has the balance sheet’s cash line next to our draft statement. Let’s see whether they agree.',
          steps: [
            { do: 'Read the balance sheet’s cash line', see: 'Cash last year $20,000. Cash this year $65,000. Tomas: “So cash rose $45,000. The statement had better say the same.”' },
            { do: 'Add the draft statement’s three sections', see: 'Operating $74,000, investing −$34,000, financing +$5,000. Total +$45,000. They tie out.' },
            {
              do: 'Test a mistake',
              ask: 'Tomas added back the $2,000 loss but forgot depreciation. What changes?',
              replies: ['Operating cash is $12,000 too low and the statement will not tie', 'Nothing, depreciation is cash', 'Investing falls'],
              right: 0,
              why: 'Depreciation is an expense that used no cash, so it must be added back. Without it operating cash is $62,000 and the total misses by $12,000.',
            },
            {
              do: 'Classify a new item',
              ask: 'Harbor Light paid $15,000 in dividends. Which section?',
              replies: ['Operating', 'Investing', 'Financing'],
              right: 2,
              why: 'Dividends are a payment to owners, so they are financing. Under U.S. rules, interest paid is operating, but dividends are financing.',
            },
          ],
          record: 'Say why a statement that does not tie to the balance sheet’s cash line must have an error.',
          after: 'If the three sections do not add to the change in cash, something is misclassified or missing.',
        },
      },
      {
        solve: {
          title: 'Operating cash flow',
          prompt: 'Net income $30,000; depreciation $8,000; gain on sale of equipment $1,000; receivables up $6,000; inventory up $4,000; payables up $5,000. What is net cash from operating activities?',
          answer: 32000,
          unit: 'dollars',
          accept: ['$32,000'],
          hints: [
            'Add depreciation. Subtract the gain, since it is non-cash and belongs in investing.',
            '30 + 8 − 1 − 6 − 4 + 5, all in thousands.',
          ],
          solution: '30,000 + 8,000 depreciation − 1,000 gain − 6,000 receivables − 4,000 inventory + 5,000 payables = $32,000.',
          after: '$32,000 from operations. Profit was $30,000, so cash did slightly better.',
        },
      },
      {
        solve: {
          title: 'Ending cash',
          prompt: 'Operating cash flow was $32,000, investing was −$25,000 and financing was +$9,000. Beginning cash was $10,000. What is ending cash?',
          answer: 26000,
          unit: 'dollars',
          accept: ['$26,000'],
          hints: [
            'Net change in cash is the sum of the three sections.',
            '32,000 − 25,000 + 9,000 = 16,000. Add beginning cash.',
          ],
          solution: 'Net change = 32,000 − 25,000 + 9,000 = +$16,000. Ending cash = 10,000 + 16,000 = $26,000.',
          after: '$26,000. That should match the cash on the balance sheet exactly.',
        },
      },
      { pause: 'Any questions so far? The sign of each adjustment is the usual stumbling block, so ask about any that feels arbitrary.' },
      {
        note: {
          prompt: 'In your own words: why can a company be profitable and still run short of cash? Use at least one example from this lesson.',
          example: 'Profit counts sales made on credit, but cash only arrives when customers pay. If receivables and inventory grow, profit can rise while cash falls.',
        },
      },
      { say: 'That completes the second year of the core. You can now follow a company’s money from its sources through to its uses. Read a real annual report soon.' },
    ],
    recap: [
      'The statement of cash flows has operating, investing and financing sections; together they equal the change in cash.',
      'Indirect method: start with net income, add back non-cash items such as depreciation, then adjust for working capital changes.',
      'An increase in a current asset uses cash; an increase in a current liability provides cash.',
      'Free cash flow = operating cash flow − capital expenditures.',
    ],
    words: [
      { term: 'operating activities', means: 'cash flows from the main business of selling goods and services' },
      { term: 'investing activities', means: 'cash flows from buying and selling long-term assets and investments' },
      { term: 'financing activities', means: 'cash flows from borrowing, repaying, issuing stock and paying dividends' },
      { term: 'indirect method', means: 'building operating cash flow by adjusting net income' },
      { term: 'free cash flow', means: 'operating cash flow minus capital spending' },
      { term: 'non-cash item', means: 'an expense or gain that did not involve cash, like depreciation' },
    ],
    homework: {
      deed: 'Read one real company’s cash flow statement and summarize it',
      how: 'Open a public company’s latest annual report or its investor-relations page. Find the statement of cash flows. Write three sentences: how much cash came from operations, what the company spent on investing, and where financing money came from or went. Compare operating cash flow with net income.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ═════════════════════════ UNIT 2 · PRACTICE ═════════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acct202-5',
    title: 'Practice: bond schedules and early retirement',
    minutes: 14,
    goals: [
      'Build the first rows of an amortization schedule for a premium and a discount bond',
      'Catch the common mistakes in a bond schedule',
      'Record a bond retired early and its gain or loss',
    ],
    steps: [
      {
        say: 'Welcome to practice. You know how a bond is priced. Now you build the schedule a controller keeps for it, row by row, and retire one early.',
        board: {
          title: 'ACCT 202 · Practice: Bond Schedules',
          lines: [
            'A premium bond, worked together',
            'The discount bond, your turn',
            'Retiring a bond before maturity',
          ],
        },
      },
      { say: 'Same Harbor Light bond as lesson one: $100,000 face, 6% stated, paid twice a year for five years. This time the market rate is 4%.' },
      {
        say: 'Market 4% a year is 2% a period, over ten periods. Price both streams at 2%, and the bond sells above face.',
        board: {
          title: 'A premium bond',
          lines: [
            'Cash interest = 100,000 × 3% = $3,000 a period',
            'PV of interest: 3,000 × 8.982585 = $26,947.76',
            'PV of face: 100,000 × 0.820348 = $82,034.83',
            'Price = $108,982.59; premium $8,982.59',
          ],
        },
      },
      { say: 'The premium is money the issuer collected for promising above-market interest. It gives it back slowly, as lower interest expense each period.' },
      {
        say: 'Row one of the schedule. Expense is still carrying value times the market rate per period. The difference from cash reduces the premium.',
        board: {
          title: 'Premium schedule, period 1',
          lines: [
            'Interest expense = 108,982.59 × 2% = $2,179.65',
            'Cash paid = $3,000.00',
            'Premium amortized = 3,000 − 2,179.65 = $820.35',
            'New carrying value = $108,162.24',
          ],
        },
      },
      { say: 'Notice the direction. For a premium, expense is below cash and carrying value falls toward face. For a discount, both go the other way.' },
      {
        check: {
          ask: 'In period 2 of the premium bond, how will interest expense compare with period 1’s $2,179.65?',
          replies: ['It will be higher', 'It will be lower', 'It will be the same', 'It will equal the $3,000 cash'],
          right: 1,
          why: 'Expense is 2% of carrying value, and carrying value fell to $108,162.24. So period 2 expense is lower: $2,163.24.',
        },
      },
      { say: 'Now your turn, on lesson one’s discount bond. After period 1 its carrying value was $92,564.56 and the market rate is 4% a period.' },
      {
        solve: {
          title: 'Discount bond, period 2',
          prompt: 'The discount bond’s carrying value after period 1 is $92,564.56. The market rate is 4% per period and cash interest is $3,000. What is interest expense for period 2?',
          answer: 3702.58,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$3,702.58', '3703'],
          hints: [
            'Expense uses the new carrying value, not the issue price.',
            '0.04 × 92,564.56.',
          ],
          solution: 'Expense = 0.04 × 92,564.56 = $3,702.58. Discount amortized = 3,702.58 − 3,000 = $702.58. New carrying value = 92,564.56 + 702.58 = $93,267.14.',
          after: '$3,702.58. Each row’s expense grows a little, because the debt does.',
        },
      },
      {
        say: 'These are the slips that turn up in real schedules. Check for each one before you trust a row.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Expense at the stated rate instead of the market rate',
            'An annual rate used with semiannual periods',
            'Expense figured on face value, not carrying value',
            'Premium added instead of subtracted',
            'A last row that does not land on face',
          ],
        },
      },
      { say: 'A schedule checks itself. The final carrying value must equal face exactly. A cent or two of rounding is fixed in the last period, and noted.' },
      { say: 'Now retire a bond early. After three years, rates have fallen. Harbor Light calls its discount bonds at 102, which means 102% of face.' },
      {
        say: 'Carrying value after six periods is the present value of what is left: four payments of $3,000 and the face, at 4%. That is $96,370.',
        board: {
          title: 'Retiring the bond early',
          lines: [
            'Carrying value after 6 periods = $96,370',
            'Call price 102% × 100,000 = $102,000',
            'Loss = 102,000 − 96,370 = $5,630',
            'Dr Bonds Payable 100,000 · Dr Loss 5,630',
            'Cr Discount on Bonds 3,630 · Cr Cash 102,000',
          ],
        },
      },
      { say: 'Paying more than carrying value is a loss; paying less is a gain. Either one goes on the income statement, usually in other income and expense.' },
      {
        check: {
          ask: 'A premium bond has a carrying value of $104,000. The issuer calls it at 101 on $100,000 face. What is the result?',
          replies: ['A $3,000 gain', 'A $1,000 loss', 'A $4,000 loss', 'No gain or loss'],
          right: 0,
          why: 'It pays $101,000 to settle a debt carried at $104,000. Paying less than carrying value is a gain: $3,000.',
        },
      },
      {
        lab: {
          title: 'Proving a bond schedule',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has typed up the full ten-row schedule for the discount bond. Let’s prove it before it goes in the file.',
          steps: [
            { do: 'Read the last row', see: 'Period 10 ends with a carrying value of $100,000.00, after a two-cent rounding fix noted in the margin. Tomas: “It lands on face. Good sign.”' },
            {
              do: 'Add the cash interest column',
              ask: 'Ten payments of $3,000. Total interest expense should be cash interest plus what?',
              replies: ['Plus the whole discount, $8,111', 'Minus the discount', 'Plus the face value'],
              right: 0,
              why: 'The discount is extra borrowing cost spread over the life. Total expense = 30,000 + 8,111 = $38,111.',
            },
            { do: 'Add the expense column', see: 'It sums to $38,111. The schedule proves both ways: it lands on face, and expense equals cash plus discount.' },
            {
              do: 'Spot the planted error',
              ask: 'Row 4 shows expense of $3,000, the same as cash. What went wrong?',
              replies: ['Nothing, that is normal', 'The stated rate was used instead of the market rate', 'The period count is wrong'],
              right: 1,
              why: 'Face × stated rate gives the cash, not the expense. Expense must be carrying value × 4%.',
            },
          ],
          record: 'Write the two proofs a bond schedule must pass, in your own words.',
          after: 'It lands on face, and total expense equals cash plus discount. Two checks, every schedule.',
        },
      },
      {
        solve: {
          title: 'Loss on a called bond',
          prompt: 'On your own: bonds with $200,000 face have a carrying value of $194,500. The company calls them at 99. What is the loss on retirement?',
          answer: 3500,
          unit: 'dollars',
          accept: ['$3,500'],
          hints: [
            'The call price is 99% of face.',
            'It pays $198,000 to settle a debt carried at $194,500.',
          ],
          solution: 'Cash paid = 0.99 × 200,000 = $198,000. Loss = 198,000 − 194,500 = $3,500. The remaining discount of $5,500 is removed with the bonds.',
          after: '$3,500. A call below face can still be a loss when the discount is large.',
        },
      },
      { pause: 'Any questions so far? Premium versus discount direction is the place most people slip, so ask if it still feels backward.' },
      {
        note: {
          prompt: 'In your own words: why does interest expense change every period, even though the cash interest never does?',
          example: 'Expense is the market rate times what is really owed, the carrying value. As the discount or premium is amortized, carrying value moves, so expense moves with it.',
        },
      },
      { say: 'Next practice: leases and deferred taxes, with full schedules and a deferred tax asset of your own to record.' },
    ],
    recap: [
      'Each row: expense = carrying value × market rate per period; the gap from cash amortizes the discount or premium.',
      'A premium bond’s expense falls each period; a discount bond’s rises.',
      'Prove a schedule: it lands on face, and total expense = cash interest plus discount, or minus premium.',
      'Retiring early: price paid above carrying value is a loss; below is a gain.',
    ],
    words: [
      { term: 'amortization schedule', means: 'a table showing each period’s interest, cash, amortization and carrying value' },
      { term: 'premium amortization', means: 'the part of each payment that reduces a bond premium' },
      { term: 'call provision', means: 'a term that lets the issuer repay a bond early at a set price' },
      { term: 'call price', means: 'the price, as a percent of face, paid to retire a callable bond' },
      { term: 'extinguishment of debt', means: 'paying off or retiring a debt, with any gain or loss recognized' },
    ],
    homework: {
      deed: 'Build a full ten-row bond schedule in a spreadsheet and prove it',
      how: '1. In Excel or Google Sheets, make columns: period, cash interest, interest expense, amortization, carrying value. 2. Enter the premium bond: price $108,982.59, cash $3,000, market rate 2% a period. 3. Fill ten rows with formulas. 4. Prove it: the last carrying value is $100,000 (fix any cent of rounding in row 10), and total expense equals 30,000 minus the premium. 5. Save the file with a one-line note of what you proved.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acct202-6',
    title: 'Practice: lease schedules and deferred tax assets',
    minutes: 14,
    goals: [
      'Build a lease liability schedule to zero and compare finance and operating cost',
      'Record a deferred tax asset from a warranty accrual',
      'Work a tax entry with temporary and permanent differences together',
    ],
    steps: [
      {
        say: 'Practice again. Two schedules from lesson two, carried all the way through: the van lease to zero, and a tax year with every kind of difference.',
        board: {
          title: 'ACCT 202 · Practice: Leases and Taxes',
          lines: [
            'The van lease, all three years',
            'Finance vs. operating, year by year',
            'Deferred tax assets, and a full tax entry',
          ],
        },
      },
      { say: 'The van lease: $10,000 at the end of each of three years, 6%, a starting liability of $26,730. Year one left a balance of $18,334.' },
      {
        say: 'Here is the whole liability schedule. Each year, interest on the balance, then the payment. Watch it land on zero.',
        board: {
          title: 'Lease liability schedule',
          lines: [
            'Year 1: interest 1,604; principal 8,396; balance 18,334',
            'Year 2: interest 1,100; principal 8,900; balance 9,434',
            'Year 3: interest 566; principal 9,434; balance 0',
            'Total interest 3,270 = 30,000 − 26,730',
          ],
        },
      },
      {
        solve: {
          title: 'Year 2 lease interest',
          prompt: 'The van’s lease liability is $18,334 at the start of year 2. The rate is 6%. What is interest for year 2, to the nearest dollar?',
          answer: 1100,
          unit: 'dollars',
          accept: ['$1,100'],
          hints: [
            'Interest is the rate times the balance owed at the start of the year.',
            '0.06 × 18,334.',
          ],
          solution: 'Interest = 0.06 × 18,334 = $1,100.04, about $1,100. Principal = 10,000 − 1,100 = $8,900. Balance = 18,334 − 8,900 = $9,434.',
          after: '$1,100. The interest shrinks because the debt does.',
        },
      },
      {
        say: 'Now the expense each year. A finance lease shows interest plus straight-line amortization. An operating lease shows one even cost.',
        board: {
          title: 'Expense by year',
          lines: [
            'Finance: 1,604 + 8,910 = 10,514 (year 1)',
            'Finance: 1,100 + 8,910 = 10,010 (year 2)',
            'Finance: 566 + 8,910 = 9,476 (year 3)',
            'Operating: 10,000 every year',
            'Both total $30,000 over the lease',
          ],
        },
      },
      { say: 'For an operating lease, the asset’s amortization is a plug: the even cost less the liability’s interest. Year one: 10,000 − 1,604 = $8,396.' },
      {
        check: {
          ask: 'For the same lease, which shows more expense in year 1: a finance lease or an operating lease?',
          replies: ['The operating lease', 'The finance lease', 'They are equal every year', 'Neither shows expense in year 1'],
          right: 1,
          why: 'The finance lease front-loads cost because interest is highest early: $10,514 against $10,000. By year 3 it is lower, and the totals match.',
        },
      },
      { say: 'Real leases are usually paid monthly, often at the start of each month. The schedule then has 36 rows, but each row works exactly the same way.' },
      { say: 'Now taxes. Lesson two had a deferred tax liability. A deferred tax asset is the mirror image: a deduction the tax law lets you take later.' },
      {
        say: 'Harbor Light accrues $10,000 of warranty expense on its books but pays only $4,000 of claims. The tax law deducts only what is paid.',
        board: {
          title: 'A deferred tax asset',
          lines: [
            'Book income $100,000; warranty accrued 10,000, paid 4,000',
            'Taxable income = 100,000 + 10,000 − 4,000 = $106,000',
            'Tax payable at 21% = $22,260; expense = $21,000',
            'Dr Tax Expense 21,000 · Dr Deferred Tax Asset 1,260',
            '   Cr Income Tax Payable 22,260',
          ],
        },
      },
      { say: 'The $6,000 of warranty not yet deducted will be deducted when claims are paid. That future saving, 21% of $6,000, is the $1,260 asset.' },
      { say: 'One test applies to assets only. If it is more likely than not that some of a deferred tax asset will never be used, a valuation allowance reduces it.' },
      {
        say: 'Now all the kinds at once. A worked year with a liability, an asset and a permanent difference, the way real years arrive.',
        board: {
          title: 'Everything together',
          lines: [
            'Book income 200,000; muni interest 5,000 (permanent)',
            'Tax depreciation exceeds book by 30,000 → DTL 6,300',
            'Warranty accrued over paid 10,000 → DTA 2,100',
            'Taxable = 200,000 − 5,000 − 30,000 + 10,000 = 175,000',
            'Tax payable = 175,000 × 21% = 36,750',
          ],
        },
      },
      {
        check: {
          ask: 'In that worked year, why is the $5,000 of municipal bond interest left out of any deferred tax?',
          replies: ['It is too small to matter', 'It will be taxed next year', 'It is never taxed, so the gap never reverses', 'It is a deferred tax asset'],
          right: 2,
          why: 'A permanent difference never turns around, so nothing is deferred. It simply makes total tax expense lower than 21% of book income.',
        },
      },
      {
        lab: {
          title: 'The tax workpaper',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has the year’s tax workpaper half done. Let’s finish the deferred column with him.',
          steps: [
            { do: 'Read the depreciation line', see: 'Tax depreciation $80,000, book $50,000. Tomas: “Thirty thousand more on the return. Tax we owe later.” He writes DTL 6,300.' },
            {
              do: 'Read the warranty line',
              ask: 'Warranty accrued $14,000, paid $4,000. What goes in the deferred column?',
              replies: ['DTL of $2,100', 'DTA of $2,100', 'DTA of $2,940'],
              right: 1,
              why: 'The $10,000 not yet paid is deductible later, a future saving: 10,000 × 21% = $2,100 deferred tax asset.',
            },
            {
              do: 'Net the deferred column',
              ask: 'DTL 6,300 and DTA 2,100. What is the deferred tax expense for the year?',
              replies: ['$4,200', '$8,400', '$2,100'],
              right: 0,
              why: 'Deferred expense is the net increase in deferred tax liabilities less assets: 6,300 − 2,100 = $4,200.',
            },
            { do: 'Add current and deferred', see: 'Current $36,750 plus deferred $4,200 is $40,950. Tomas checks it: 21% of (200,000 − 5,000) is also $40,950. It proves.' },
          ],
          record: 'Write the proof Tomas used: what total tax expense should equal when the only permanent item is tax-free income.',
          after: 'Total expense = rate × (book income adjusted for permanent items). That one check catches most tax entry errors.',
        },
      },
      {
        solve: {
          title: 'Total tax expense',
          prompt: 'Book income $300,000. Tax depreciation exceeds book by $20,000. Warranty accrued exceeds claims paid by $8,000. Fines of $4,000 are not deductible. Rate 21%. What is total income tax expense?',
          answer: 63840,
          unit: 'dollars',
          accept: ['$63,840'],
          hints: [
            'Temporary differences change the timing, not the total. Only the permanent item changes total expense.',
            'Total = 21% × (300,000 + 4,000).',
          ],
          solution: 'Taxable = 300,000 + 4,000 − 20,000 + 8,000 = 292,000; payable 61,320. Deferred = 4,200 DTL − 1,680 DTA = 2,520. Total = 63,840 = 21% × 304,000.',
          after: '$63,840. You can build it the long way and prove it the short way.',
        },
      },
      { pause: 'Any questions so far? Liability versus asset is the usual knot. Ask if you cannot yet say which way a difference goes.' },
      {
        explain: {
          ask: 'Explain how a warranty accrual creates a deferred tax asset, as if to a business owner.',
          look: ['accrued', 'paid', 'deduct', 'later', 'asset'],
          model: 'The books record warranty cost when the sale is made, but the tax law lets you deduct it only when claims are paid. You pay more tax now and get it back later, so that future saving is an asset.',
        },
      },
      { say: 'Next practice: equity and earnings per share, with a stock split mid-year and the diluted figure investors read first.' },
    ],
    recap: [
      'A lease liability schedule runs to zero; total interest equals total payments less the starting liability.',
      'A finance lease front-loads expense; an operating lease shows one even cost; both total the same.',
      'Deductions allowed later create a deferred tax asset; a valuation allowance cuts it if it may never be used.',
      'Total tax expense = rate × (book income adjusted for permanent items).',
    ],
    words: [
      { term: 'lease liability schedule', means: 'a table of each year’s interest, payment and remaining lease balance' },
      { term: 'straight-line lease cost', means: 'the single even expense an operating lease shows each year' },
      { term: 'deferred tax asset', means: 'tax saved in the future from deductions the law allows later' },
      { term: 'valuation allowance', means: 'a reduction of a deferred tax asset that may never be used' },
      { term: 'deferred tax expense', means: 'the change in deferred tax liabilities less deferred tax assets for the year' },
    ],
    homework: {
      deed: 'Build a lease schedule and a tax workpaper in one spreadsheet',
      how: '1. Make a lease of your own: four yearly payments of $5,000 at 5% (present value $17,730). 2. In a spreadsheet, build its liability schedule to zero. 3. On a second tab, set up a tax year: book income $150,000, extra tax depreciation $12,000, warranty accrued over paid $5,000, rate 21%. 4. Work tax payable, the deferred column and total expense, and prove total expense = 21% × 150,000. Save both tabs.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acct202-7',
    title: 'Practice: weighted shares and diluted EPS',
    minutes: 14,
    goals: [
      'Weight a share count through issues, buybacks and a stock split',
      'Find incremental shares from options with the treasury stock method',
      'Compute diluted EPS with convertible preferred stock',
    ],
    steps: [
      {
        say: 'Practice on the number investors read first. Basic EPS you know. Today the share count gets messy, and then we dilute it.',
        board: {
          title: 'ACCT 202 · Practice: EPS',
          lines: [
            'Weighting through issues, buybacks and a split',
            'Options: the treasury stock method',
            'Convertibles: the if-converted method',
          ],
        },
      },
      { say: 'Rule one: shares count for the part of the year they were out. Rule two: a split or stock dividend is applied to every share, as if from the start.' },
      {
        say: 'Harbor Light’s year. Watch each event. The split is not weighted by date; it restates the whole year.',
        board: {
          title: 'Weighting the share count',
          lines: [
            'Jan 1: 100,000 out → 100,000 × 12/12 = 100,000',
            'Apr 1: issued 20,000 → × 9/12 = 15,000',
            'Oct 1: bought back 12,000 → × 3/12 = (3,000)',
            'Before split 112,000; Dec 1 split 2-for-1 → 224,000',
            'Net income 560,000 ÷ 224,000 = basic EPS $2.50',
          ],
        },
      },
      { say: 'Why restate for the split? Nobody’s share of the company changed. Without it, this year’s EPS would not compare with last year’s.' },
      {
        check: {
          ask: 'A company had 50,000 shares all year and did a 3-for-1 split on December 31. What weighted share count is used for this year’s EPS?',
          replies: ['50,000', '150,000', '100,000', '12,500'],
          right: 1,
          why: 'A split is applied retroactively to the whole year, even on the last day: 50,000 × 3 = 150,000. Prior years shown are restated too.',
        },
      },
      { say: 'Now dilution. Diluted EPS asks: what if everyone who could get shares did? Options and convertible securities could all become shares.' },
      {
        say: 'Options use the treasury stock method. Pretend they are exercised, and the cash buys back shares at the average market price.',
        board: {
          title: 'Treasury stock method',
          lines: [
            'Options for 10,000 shares at $20; average price $25',
            'Cash if exercised = 10,000 × 20 = $200,000',
            'Shares bought back = 200,000 ÷ 25 = 8,000',
            'Incremental shares = 10,000 − 8,000 = 2,000',
          ],
        },
      },
      { say: 'If the market price is below the exercise price, nobody would exercise. Those options are antidilutive and are left out.' },
      {
        solve: {
          title: 'Incremental shares from options',
          prompt: 'Your turn. Options for 12,000 shares at an exercise price of $30. The average market price for the year was $40. How many incremental shares go into diluted EPS?',
          answer: 3000,
          unit: 'shares',
          accept: ['3,000'],
          hints: [
            'Cash from exercise = 12,000 × $30. It buys back shares at $40.',
            '360,000 ÷ 40 = 9,000 bought back. Subtract from 12,000.',
          ],
          solution: 'Proceeds = 12,000 × 30 = $360,000. Buyback = 360,000 ÷ 40 = 9,000 shares. Incremental = 12,000 − 9,000 = 3,000 shares.',
          after: '3,000 shares. Only the shares not covered by the cash count.',
        },
      },
      {
        say: 'Convertible preferred uses the if-converted method. Pretend it converted at the start: add back its dividends and add the shares it becomes.',
        board: {
          title: 'Diluted EPS, worked',
          lines: [
            'NI 500,000; convertible preferred dividends 40,000',
            'Weighted shares 200,000; basic = 460,000 ÷ 200,000 = $2.30',
            'Options add 2,000; preferred converts into 20,000',
            'Diluted = 500,000 ÷ 222,000 = $2.25',
          ],
        },
      },
      { say: 'Test each one. Converting adds $40,000 for 20,000 shares, $2.00 a share, which is below the $2.30 basic. So it dilutes, and it stays in.' },
      { say: 'Convertible bonds work the same way, but you add back the interest after tax, since the interest saved would have been taxed.' },
      {
        check: {
          ask: 'Convertible bonds paid $50,000 of interest. The tax rate is 21%. How much is added back to the numerator for diluted EPS?',
          replies: ['$50,000', '$10,500', '$39,500', '$60,500'],
          right: 2,
          why: 'If converted, the interest would not be paid, but profit would be taxed more: 50,000 × (1 − 0.21) = $39,500.',
        },
      },
      {
        say: 'Mistakes people really make with EPS. Check yours against this list.',
        board: {
          title: 'EPS mistakes to catch',
          lines: [
            'Forgetting to subtract preferred dividends for basic',
            'Weighting a split by date instead of restating',
            'Adding back bond interest before tax',
            'Keeping an antidilutive security in',
            'Diluted EPS above basic: something is wrong',
          ],
        },
      },
      {
        lab: {
          title: 'The stock register and the EPS note',
          at: 2,
          intro: 'Come to the vault door. The stock register is kept here, under lock. Let’s check the share count the EPS note relies on.',
          steps: [
            { do: 'Open the stock register', see: 'Each line shows a date, shares issued or bought back, and the holder’s account. Tomas has marked April 1, October 1 and the December split.' },
            {
              do: 'Check the buyback’s weight',
              ask: 'The 12,000 shares bought back on October 1 were out for nine months. How are they weighted?',
              replies: ['Subtracted for 3/12 of the year', 'Subtracted for the whole year', 'Not counted at all'],
              right: 0,
              why: 'They were outstanding Jan–Sep and gone Oct–Dec. Starting from 100,000 all year, you subtract them for the three months they were gone.',
            },
            {
              do: 'Read the draft note',
              ask: 'The draft shows diluted EPS of $2.41 and basic of $2.30. What do you do?',
              replies: ['Approve it', 'Send it back: diluted cannot be higher than basic', 'Round both to $2'],
              right: 1,
              why: 'Dilution can only lower EPS. A diluted figure above basic means an antidilutive item was included, or a sum is wrong.',
            },
          ],
          record: 'Write one sentence on why a stock split restates the whole year’s share count.',
          after: 'The register is the source; the note must agree with it. That is how an auditor will test it too.',
        },
      },
      {
        solve: {
          title: 'Diluted EPS on your own',
          prompt: 'Net income $330,000, no preferred stock, 100,000 weighted-average shares. Options for 10,000 shares at $15; average market price $25. What is diluted EPS? Round to cents.',
          answer: 3.17,
          tolerance: 0.006,
          unit: 'dollars',
          accept: ['$3.17'],
          hints: [
            'Treasury stock method: 10,000 × 15 = 150,000 buys back 6,000 shares at $25.',
            'Incremental 4,000. Divide 330,000 by 104,000.',
          ],
          solution: 'Buyback = 150,000 ÷ 25 = 6,000; incremental = 4,000. Diluted EPS = 330,000 ÷ 104,000 = $3.17. Basic was 330,000 ÷ 100,000 = $3.30.',
          after: '$3.17, below the $3.30 basic, as it should be.',
        },
      },
      { pause: 'Any questions so far? The treasury stock method is strange the first time, so ask about it now.' },
      {
        note: {
          prompt: 'Write the two EPS rules for share counts in your own words: one for new or bought-back shares, one for splits.',
          example: 'New or bought-back shares count only for the months they were out. A split or stock dividend restates every share as if it had always happened.',
        },
      },
      { say: 'Next practice: harder statements of cash flows, where the numbers you need must be dug out of the accounts.' },
    ],
    recap: [
      'Weight issues and buybacks by the months outstanding; restate the whole year for splits and stock dividends.',
      'Options: treasury stock method; incremental shares = shares under option − shares the cash would buy back.',
      'Convertibles: if-converted; add back preferred dividends or after-tax bond interest, and add the new shares.',
      'Leave out antidilutive items; diluted EPS is never higher than basic.',
    ],
    words: [
      { term: 'diluted EPS', means: 'EPS as if options and convertible securities had become shares' },
      { term: 'treasury stock method', means: 'the way to count option shares: exercise cash assumed to buy back shares' },
      { term: 'if-converted method', means: 'the way to count convertibles: as if converted at the start of the year' },
      { term: 'antidilutive', means: 'a security that would raise EPS if counted, so it is left out' },
      { term: 'incremental shares', means: 'the extra shares added to the denominator for diluted EPS' },
      { term: 'retroactive restatement', means: 'applying a split to all periods shown, as if it always existed' },
    ],
    homework: {
      deed: 'Recompute a real company’s basic EPS from its own numbers',
      how: '1. On SEC EDGAR or a company’s investor page, open the latest 10-K of a company you know. 2. Find net income, any preferred dividends, and the weighted-average shares, basic and diluted (often in the EPS note). 3. Divide and compare with the EPS it reports. 4. Write down the gap between basic and diluted shares and what the note says causes it (options, units, convertibles). Save one page of notes.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acct202-8',
    title: 'Practice: digging out cash flow numbers',
    minutes: 14,
    goals: [
      'Find equipment purchases and sale proceeds from account balances',
      'Find dividends paid from retained earnings and dividends payable',
      'Convert sales to cash collected for the direct method',
    ],
    steps: [
      {
        say: 'Last practice of the unit. Real cash flow statements are built from balance sheet changes, and the number you need is rarely handed to you.',
        board: {
          title: 'ACCT 202 · Practice: Cash Flow Detective Work',
          lines: [
            'Equipment bought and sold',
            'Dividends declared vs. dividends paid',
            'Cash collected from customers',
          ],
        },
      },
      { say: 'The tool is the account roll-forward: beginning balance, plus what came in, minus what went out, equals ending. Solve for the missing piece.' },
      {
        say: 'Harbor Light’s equipment account at cost rose from $150,000 to $180,000. It sold equipment that cost $25,000. What did it buy?',
        board: {
          title: 'Equipment roll-forward',
          lines: [
            'Beginning cost              150,000',
            '+ Purchased                       ?',
            '− Cost of equipment sold   (25,000)',
            'Ending cost                 180,000',
            'Purchased = 180,000 − 150,000 + 25,000 = 55,000',
          ],
        },
      },
      { say: 'Now accumulated depreciation: from $60,000 to $68,000, with $18,000 of depreciation expense. The rest left with the equipment sold.' },
      {
        say: 'That gives the book value sold, and with the cash received, the gain or loss you already saw added back in operating.',
        board: {
          title: 'The equipment sold',
          lines: [
            'Accumulated depr. removed = 60,000 + 18,000 − 68,000',
            '   = 10,000',
            'Book value sold = 25,000 − 10,000 = 15,000',
            'Sold for 12,000 cash → loss of 3,000',
            'Investing: purchases (55,000), proceeds +12,000',
          ],
        },
      },
      {
        check: {
          ask: 'In that sale, $12,000 cash was received and a $3,000 loss was booked. Where does each appear on the statement?',
          replies: ['Both in investing', 'Loss added back in operating; $12,000 in investing', 'Both in operating', 'Loss in financing; $12,000 in operating'],
          right: 1,
          why: 'The loss is non-cash, so it is added back to net income. The real cash from the sale, $12,000, is an investing inflow.',
        },
      },
      { say: 'Next, dividends. The statement shows dividends PAID. Retained earnings tells you what was declared; the payable tells you how much is still owed.' },
      {
        solve: {
          title: 'Dividends paid',
          prompt: 'Retained earnings went from $200,000 to $245,000. Net income was $70,000. Dividends payable rose from $5,000 to $8,000. How much cash was paid in dividends?',
          answer: 22000,
          unit: 'dollars',
          accept: ['$22,000'],
          hints: [
            'Declared = 200,000 + 70,000 − 245,000.',
            'Declared 25,000; but 3,000 more is still owed at year end.',
          ],
          solution: 'Declared = 200,000 + 70,000 − 245,000 = $25,000. Paid = 5,000 + 25,000 − 8,000 = $22,000, a financing outflow.',
          after: '$22,000. Declared is an equity number; paid is a cash number.',
        },
      },
      {
        say: 'Two more non-cash items from earlier lessons. Both are added back, because both raised expense without cash leaving.',
        board: {
          title: 'More add-backs',
          lines: [
            'Bond discount amortized: +1,200',
            '   (expense above the cash interest paid)',
            'Increase in deferred tax liability: +2,000',
            '   (tax expense not yet paid)',
            'Premium amortized: subtract it',
          ],
        },
      },
      { say: 'A bond premium is the reverse: cash interest paid was more than expense, so the amortization is subtracted. Think about the bank balance each time.' },
      { say: 'Some companies show the direct method, and the indirect reconciliation must still be disclosed. The direct method’s key line is cash from customers.' },
      {
        check: {
          ask: 'Sales were $400,000. Accounts receivable rose from $50,000 to $65,000. How much cash was collected from customers?',
          replies: ['$415,000', '$400,000', '$385,000', '$350,000'],
          right: 2,
          why: 'Receivables rose $15,000, so that much of the sales was not yet collected: 400,000 − 15,000 = $385,000.',
        },
      },
      {
        say: 'And the mistakes to catch. Most come from mixing up a balance change with a cash flow, or counting a gain twice.',
        board: {
          title: 'Cash flow mistakes to catch',
          lines: [
            'Dividends declared shown instead of dividends paid',
            'A gain left in operating and its cash in investing too',
            'Net change in equipment shown as purchases',
            'Non-cash deals put inside a section',
            'Sections that do not add to the change in cash',
          ],
        },
      },
      { say: 'Your best check is the last line. If the three sections do not add to the change in cash on the balance sheet, one of these is hiding.' },
      {
        lab: {
          title: 'Finding the missing purchase',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has the equipment T-account with one line rubbed out. Let’s rebuild it.',
          steps: [
            { do: 'Read the account', see: 'Beginning $80,000. Ending $96,000. A sale removed equipment that cost $14,000. The purchases line is blank.' },
            {
              do: 'Solve for the purchases',
              ask: 'What did Harbor Light pay for new equipment?',
              replies: ['$16,000', '$30,000', '$2,000'],
              right: 1,
              why: 'Ending = beginning + purchases − cost sold, so purchases = 96,000 − 80,000 + 14,000 = $30,000.',
            },
            { do: 'Check the invoices folder', see: 'Two invoices: a filler for $18,000 and a chiller for $12,000. Together $30,000. Tomas: “The roll-forward and the papers agree.”' },
            {
              do: 'Place the item',
              ask: 'A third invoice: a $9,000 truck, booked in the Vehicles account, bought by signing a note. No cash paid. Where does it go?',
              replies: ['Investing outflow of $9,000', 'Financing inflow of $9,000', 'A non-cash disclosure, not in the sections'],
              right: 2,
              why: 'No cash moved, so it is not in any section. It is disclosed separately as a non-cash investing and financing activity.',
            },
          ],
          record: 'Write the roll-forward formula in your own words and how you used it to find a missing number.',
          after: 'Beginning plus in minus out equals ending. With that, no number can hide.',
        },
      },
      {
        solve: {
          title: 'Equipment purchases',
          prompt: 'On your own: equipment at cost went from $240,000 to $275,000. Equipment that cost $30,000 was sold during the year. No equipment was bought with a note. How much cash was spent on equipment?',
          answer: 65000,
          unit: 'dollars',
          accept: ['$65,000'],
          hints: [
            'Purchases = ending − beginning + cost of what was sold.',
            '275,000 − 240,000 + 30,000.',
          ],
          solution: 'Purchases = 275,000 − 240,000 + 30,000 = $65,000, an investing outflow.',
          after: '$65,000. The account grew $35,000 only because $30,000 left it.',
        },
      },
      { pause: 'Any questions so far? Ask about any add-back whose sign you cannot yet explain from the bank balance.' },
      {
        explain: {
          ask: 'Explain why a company’s dividends paid can differ from the dividends it declared in the same year.',
          look: ['declared', 'payable', 'paid', 'cash', 'retained earnings'],
          model: 'Declaring a dividend lowers retained earnings and creates a payable. Cash leaves only when it is paid, so if the payable grew, less was paid than declared; if it shrank, more.',
        },
      },
      { say: 'That ends practice. Next unit, on the job: the same skills for real clients, with real deadlines, documents and people.' },
    ],
    recap: [
      'Roll-forward: beginning + in − out = ending; solve for the missing cash item.',
      'Equipment sold: cash proceeds in investing; the gain or loss adjusted in operating.',
      'Dividends paid = beginning payable + declared − ending payable.',
      'Cash from customers = sales − increase in receivables; non-cash deals are disclosed separately.',
    ],
    words: [
      { term: 'roll-forward', means: 'beginning balance plus additions minus reductions equals ending balance' },
      { term: 'proceeds', means: 'the cash received from selling an asset' },
      { term: 'dividends payable', means: 'dividends declared but not yet paid, a liability' },
      { term: 'direct method', means: 'showing operating cash as cash received and cash paid by type' },
      { term: 'non-cash transaction', means: 'an investing or financing deal with no cash, disclosed separately' },
    ],
    homework: {
      deed: 'Rebuild one real company’s equipment purchases from its 10-K',
      how: '1. Open a public company’s 10-K on SEC EDGAR. 2. In the notes, find property, plant and equipment at cost for both years and any disposals. 3. Roll it forward to estimate purchases. 4. Compare with “purchases of property and equipment” (capital expenditures) in the investing section. 5. Write two sentences on why they may differ (acquisitions, leases, currency, items not yet paid). Save the page.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ═════════════════════════ UNIT 3 · ON THE JOB ═════════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acct202-9',
    title: 'On the job: the loan covenant check',
    minutes: 14,
    goals: [
      'Compute debt-to-EBITDA and interest coverage from a loan agreement’s definitions',
      'Split debt into its current and long-term parts and know what a breach does',
      'Tell an owner the result, and the headroom left, in a short email',
    ],
    steps: [
      {
        say: 'Welcome to the job. You are a staff accountant at a small firm. Harbor Light’s bank wants its quarterly covenant check by Friday.',
        board: {
          title: 'ACCT 202 · On the Job: Covenants',
          lines: [
            'The client: Harbor Light Brewing, and its bank',
            'Your job: the quarterly compliance check',
            'Tools: the loan agreement, a spreadsheet, the bank’s form',
          ],
        },
      },
      { say: 'A covenant is a promise in a loan agreement. Break one and the bank may raise the rate or demand its money back. Owners care a great deal.' },
      { say: 'Most banks send a compliance certificate, a form the owner or CFO signs. You prepare the numbers behind it, with a schedule to back each one.' },
      {
        say: 'Harbor Light’s loan has two tests. Read their definitions in the agreement itself; banks often define EBITDA their own way.',
        board: {
          title: 'The two covenants',
          lines: [
            'Total debt ÷ EBITDA must be 3.0 or less',
            'EBITDA ÷ interest expense must be 4.0 or more',
            'EBITDA = net income + interest + taxes',
            '   + depreciation and amortization',
          ],
        },
      },
      {
        say: 'The trailing twelve months, from the books you closed. Add the pieces back to net income.',
        board: {
          title: 'Harbor Light’s numbers',
          lines: [
            'Net income 90,000 + interest 40,000 + taxes 24,000',
            '   + depreciation and amortization 56,000',
            'EBITDA = 210,000',
            'Total debt: term loan 400,000 + bonds 200,000 = 600,000',
            'Coverage = 210,000 ÷ 40,000 = 5.25 (needs 4.0)',
          ],
        },
      },
      {
        solve: {
          title: 'Debt to EBITDA',
          prompt: 'Harbor Light’s total debt is $600,000 and its EBITDA is $210,000. What is debt to EBITDA, to two decimals? The covenant allows 3.0 at most.',
          answer: 2.86,
          tolerance: 0.006,
          unit: 'times',
          accept: ['2.86x'],
          hints: [
            'Divide total debt by EBITDA.',
            '600,000 ÷ 210,000.',
          ],
          solution: '600,000 ÷ 210,000 = 2.857, about 2.86. It passes, but with little room: the limit is 3.0.',
          after: '2.86. A pass, but close to the line.',
        },
      },
      { say: 'Passing is not the whole answer. The owner wants to know the headroom: how much more could go wrong before a test fails.' },
      {
        check: {
          ask: 'Harbor Light wants to borrow $60,000 more for a canning line, with EBITDA unchanged. What happens to the debt test?',
          replies: ['Still passes at 2.86', 'Fails: 660,000 ÷ 210,000 is about 3.14', 'Passes at 2.57', 'The test ignores new debt'],
          right: 1,
          why: 'Debt rises to $660,000 while EBITDA stays $210,000: 3.14 is over 3.0. They would need more EBITDA, less debt, or the bank’s consent first.',
        },
      },
      {
        say: 'The balance sheet also needs the debt split. The part due within twelve months is a current liability; the rest is long-term.',
        board: {
          title: 'Current vs. long-term debt',
          lines: [
            'Term loan 400,000; principal due next 12 months 80,000',
            'Current portion of long-term debt: 80,000',
            'Long-term debt: 320,000 + bonds 200,000 = 520,000',
            'Breach at year end + bank can demand payment',
            '   → usually all current, unless waived',
          ],
        },
      },
      { say: 'Under U.S. rules, if a breach lets the bank call the loan, the debt is usually current unless the bank waives it for more than a year.' },
      { say: 'Then the owner calls. “Book the $20,000 roof repair as equipment, not expense. EBITDA goes up and we have room for the canning line.”' },
      {
        check: {
          ask: 'The repair restored the roof to its old condition; it added no life or capacity. What do you tell the owner?',
          replies: ['Fine, it helps the covenant', 'It is an expense under our policy; I can’t move it to equipment', 'Split it half and half', 'Book it next year instead'],
          right: 1,
          why: 'A repair that only maintains is an expense. Moving it to raise EBITDA misleads the bank, and a certificate built on it can be fraud.',
        },
      },
      { say: 'Interest coverage, by contrast, has plenty of room: EBITDA could fall to $160,000 before 4.0 is reached. Report both tests, never just one.' },
      { say: 'Say it kindly, then offer what is honest: ask the bank before borrowing, or show them a plan. Banks deal with honest borrowers every day.' },
      {
        lab: {
          title: 'Reading the loan agreement',
          at: 2,
          intro: 'Come to the vault door. The signed loan agreement is kept here. Let’s read the covenants as the bank wrote them, not as we remember them.',
          steps: [
            { do: 'Open the agreement to Definitions', see: 'Section 1.1 defines EBITDA. It adds back non-cash stock pay and one-time costs “not to exceed $15,000”. Tomas underlines the cap.' },
            {
              do: 'Read the add-back rule',
              ask: 'This year had $22,000 of one-time moving costs. How much may be added back under the agreement?',
              replies: ['$22,000', '$15,000, the cap', 'None of it'],
              right: 1,
              why: 'The agreement allows one-time costs only up to $15,000. Its definition rules, even if a different number looks fairer.',
            },
            { do: 'Find the reporting section', see: 'Section 6.2: the certificate is due within 45 days of each quarter end, signed by an officer. Late filing is itself a default.' },
            {
              do: 'Check the dividend clause',
              ask: 'Section 7.4 forbids dividends while debt to EBITDA is above 2.75. Can Harbor Light pay one now, at 2.86?',
              replies: ['Yes', 'No, not without the bank’s consent', 'Only a stock dividend'],
              right: 1,
              why: 'At 2.86 it is over the 2.75 limit for dividends. Many loans restrict payouts this way; the bank can consent in writing.',
            },
          ],
          record: 'Write which two numbers you would put first in the email to the owner, and why.',
          after: 'Always work from the agreement’s own words. That is what the bank will check against.',
        },
      },
      {
        solve: {
          title: 'Borrowing headroom',
          prompt: 'EBITDA is $210,000 and debt is $600,000. The covenant allows debt up to 3.0 times EBITDA. How much more could Harbor Light borrow and still pass?',
          answer: 30000,
          unit: 'dollars',
          accept: ['$30,000'],
          hints: [
            'The most debt allowed is 3.0 × EBITDA.',
            '3.0 × 210,000 = 630,000. Subtract what is owed now.',
          ],
          solution: 'Maximum debt = 3.0 × 210,000 = $630,000. Headroom = 630,000 − 600,000 = $30,000, half of what the canning line needs.',
          after: '$30,000. The owner needs to hear that number before he signs anything.',
        },
      },
      { pause: 'Any questions so far? Covenants feel like law more than accounting. Ask about any part of the agreement that seems strange.' },
      {
        explain: {
          ask: 'Write the email’s first lines to the owner: did Harbor Light pass, and what does it mean for the canning line?',
          look: ['passed', '2.86', 'headroom', '30,000', 'bank'],
          model: 'You passed both covenants: debt to EBITDA is 2.86 against a 3.0 limit, and coverage is 5.25. But there is only $30,000 of headroom, so the canning line loan needs the bank’s consent first.',
        },
      },
      { say: 'Next case: a café chain’s lease contracts, and the schedule you build so they all sit on the balance sheet correctly.' },
    ],
    recap: [
      'Covenants are tested by the loan agreement’s own definitions; read them before you compute.',
      'Debt to EBITDA and interest coverage are the common tests; always report the headroom too.',
      'Debt due within twelve months is current; a breach can make the whole loan current unless waived.',
      'Never reclassify a cost to pass a covenant: that misleads the bank.',
    ],
    words: [
      { term: 'covenant', means: 'a promise in a loan agreement, such as a ratio the borrower must keep' },
      { term: 'EBITDA', means: 'earnings before interest, taxes, depreciation and amortization' },
      { term: 'compliance certificate', means: 'a signed form telling the lender the covenants were met' },
      { term: 'headroom', means: 'how far a ratio can move before a covenant is broken' },
      { term: 'current portion of long-term debt', means: 'principal due within the next twelve months' },
      { term: 'waiver', means: 'a lender’s written agreement not to act on a broken covenant' },
    ],
    homework: {
      deed: 'Find and test a real company’s debt covenant from its 10-K',
      how: '1. On SEC EDGAR, open a 10-K of a company with bank debt (search its debt note for “covenant”). 2. Write down each covenant it names and the limit. 3. From the statements, compute your own estimate of each ratio. 4. Write a three-line email to an imaginary owner: pass or fail, the headroom, and one risk. Note that the company’s own definitions may differ from yours. Save the page.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acct202-10',
    title: 'On the job: a lease review for a café chain',
    minutes: 14,
    goals: [
      'Find every lease in a client’s contracts, including the hidden ones',
      'Choose the term and discount rate and measure the lease liability',
      'Prepare the maturity table and a handoff note for the controller',
    ],
    steps: [
      {
        say: 'A new client. Juniper Café has three shops and a growing pile of contracts. The controller asks you to put every lease on the books correctly.',
        board: {
          title: 'ACCT 202 · On the Job: The Lease Review',
          lines: [
            'The client: Juniper Café, three locations',
            'Your job: a lease log and the balance sheet entries',
            'The standard: ASC 842',
          ],
        },
      },
      { say: 'Small firms keep this in a spreadsheet called a lease log; larger ones buy lease software. Either way, the work starts with reading contracts.' },
      {
        say: 'Here is the review checklist. Do it in order for every contract that gives Juniper the use of something it does not own.',
        board: {
          title: 'The lease review checklist',
          lines: [
            '1. Is there an identified asset Juniper controls?',
            '2. Is the term over 12 months? If not, short-term',
            '3. What is the lease term, with likely renewals?',
            '4. What discount rate applies?',
            '5. Finance or operating? Measure and record',
          ],
        },
      },
      { say: 'Leases hide. A coffee supplier puts two espresso machines in each shop, for Juniper’s use alone, paid for through the bean price.' },
      { say: 'If Juniper controls specific machines for a period, that is a lease inside a supply contract: an embedded lease. It belongs in the log.' },
      {
        check: {
          ask: 'Juniper rents a pop-up kiosk at a summer fair for nine months, with no renewal. Under ASC 842, how may it be treated?',
          replies: ['As a finance lease', 'As short-term: expensed, kept off the balance sheet', 'As an embedded lease', 'As a purchase'],
          right: 1,
          why: 'A lease of 12 months or less with no likely purchase can be kept off the balance sheet by the short-term election. The rent is simply expensed.',
        },
      },
      { say: 'The lease term is the fixed term plus any renewal Juniper is reasonably certain to take. Big improvements to a shop make renewal more likely.' },
      {
        say: 'The rate: use the rate in the lease if it can be found. Usually it cannot, so use Juniper’s incremental borrowing rate, what a similar loan costs.',
        board: {
          title: 'Choosing the discount rate',
          lines: [
            'First: the rate implicit in the lease, if known',
            'Usually: the incremental borrowing rate (IBR)',
            'Private companies may elect a risk-free rate',
            'Document where the rate came from',
          ],
        },
      },
      { say: 'The Main Street shop: five years, $24,000 a year paid at each year end, renewal not reasonably certain, IBR 7%. Price the payments.' },
      {
        solve: {
          title: 'The shop’s lease liability',
          prompt: 'Five yearly payments of $24,000 at year end, discounted at 7%. The annuity factor is 4.100197. What is the lease liability at the start?',
          answer: 98405,
          tolerance: 3,
          unit: 'dollars',
          accept: ['$98,405'],
          hints: [
            'The liability is the present value of the payments.',
            '24,000 × 4.100197.',
          ],
          solution: 'Liability = 24,000 × 4.100197 = $98,404.73, about $98,405. The right-of-use asset starts at the same amount. Year 1 interest = 7% × 98,405 = $6,888.',
          after: '$98,405 on the balance sheet, for a lease that used to be invisible.',
        },
      },
      {
        say: 'The notes to the statements need a maturity table: the payments still owed, undiscounted, then the interest taken out to reach the liability.',
        board: {
          title: 'Maturity table (Main Street)',
          lines: [
            'Years 1–5: 24,000 each       total 120,000',
            'Less imputed interest          (21,595)',
            'Lease liability                 98,405',
            'Also disclose: weighted-average term and rate',
          ],
        },
      },
      {
        check: {
          ask: 'Juniper just spent $150,000 fitting out its Elm Street shop, whose five-year lease has a five-year renewal option. What is likely?',
          replies: ['The renewal is ignored by rule', 'The renewal may be reasonably certain, making the term ten years', 'The lease becomes short-term', 'The fit-out is a lease payment'],
          right: 1,
          why: 'Large improvements it would lose by leaving give Juniper a strong reason to renew. If renewal is reasonably certain, the term includes it.',
        },
      },
      { say: 'Finally, the entry. Debit Right-of-Use Asset and credit Lease Liability, $98,405, one for each lease in the log, each with its schedule behind it.' },
      { say: 'Ethics here is quiet but real. Choosing a shorter term or a higher rate shrinks the liability. Pick what the facts support, and write down why.' },
      {
        lab: {
          title: 'Working the lease log',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has started Juniper’s lease log. Let’s go through his rows before the controller sees them.',
          steps: [
            { do: 'Read the log’s columns', see: 'Contract, asset, start, term, payment, rate, rate source, finance or operating, liability. Tomas: “Every row needs a source for its rate.”' },
            {
              do: 'Check row 3, the delivery van',
              ask: 'The van lease runs 4 years; the van’s useful life is 5 years, and ownership passes at the end. Which kind?',
              replies: ['Operating', 'Finance, because ownership transfers', 'Short-term'],
              right: 1,
              why: 'Transfer of ownership is one of the five tests. Meeting any one makes it a finance lease.',
            },
            { do: 'Check row 5, the espresso machines', see: 'Blank. Tomas left them out as “just a supply deal”. You add a row: two identified machines per shop, under Juniper’s control. An embedded lease.' },
            {
              do: 'Total the liabilities',
              ask: 'The log’s total liability ties to the general ledger’s lease liability account, except by $2,000. What next?',
              replies: ['Plug the $2,000', 'Find the row or entry that differs before anything is final', 'Ignore it, it is small'],
              right: 1,
              why: 'The log and the ledger must agree. A gap means a missed entry or a wrong row; find it, never plug it.',
            },
          ],
          record: 'List the columns you would put in a lease log and why the rate needs a source.',
          after: 'A log with a source for every number is what an auditor will ask for first.',
        },
      },
      {
        solve: {
          title: 'Imputed interest',
          prompt: 'The Main Street lease has $120,000 of payments left, undiscounted, and a lease liability of $98,405. How much imputed interest does the maturity table show?',
          answer: 21595,
          unit: 'dollars',
          accept: ['$21,595'],
          hints: [
            'Imputed interest is the gap between the undiscounted payments and the liability.',
            '120,000 − 98,405.',
          ],
          solution: 'Imputed interest = 120,000 − 98,405 = $21,595. It is the interest that will be recognized over the five years.',
          after: '$21,595. The table must foot to the liability on the balance sheet.',
        },
      },
      { pause: 'Any questions so far? Embedded leases and the lease term are where judgment comes in, so ask about either.' },
      {
        note: {
          prompt: 'Write the three-line handoff note to Juniper’s controller: what you found, what you added, and what needs her decision.',
          example: 'All 7 leases are logged; total liability $214,300. I added the espresso machines as an embedded lease. Please confirm whether Elm Street’s renewal is reasonably certain.',
        },
      },
      { say: 'Next case: the year-end tax provision, where the controller and the auditors both want a number that proves.' },
    ],
    recap: [
      'Review every contract that gives the use of an asset; leases hide inside supply and service deals.',
      'Short-term leases of 12 months or less can stay off the balance sheet by election.',
      'The term includes renewals reasonably certain to be taken; the rate is the implicit rate or the IBR, with its source.',
      'The maturity table shows undiscounted payments less imputed interest, footing to the liability.',
    ],
    words: [
      { term: 'lease log', means: 'a schedule of every lease with its terms, rate and liability' },
      { term: 'embedded lease', means: 'a lease hidden inside a contract for goods or services' },
      { term: 'incremental borrowing rate', means: 'the rate the lessee would pay to borrow on similar terms' },
      { term: 'lease term', means: 'the fixed term plus renewals reasonably certain to be exercised' },
      { term: 'maturity table', means: 'a note listing future lease payments, undiscounted, by year' },
      { term: 'imputed interest', means: 'the difference between undiscounted payments and their present value' },
    ],
    homework: {
      deed: 'Make a lease log for three real contracts in your own life',
      how: '1. List three things you rent or pay for over time: an apartment, a phone plan with a device, a car, a storage unit, a streaming service. 2. In a spreadsheet, make a lease log with columns: asset, term, payment, identified asset?, over 12 months?, lease or not. 3. Decide for each whether it would be a lease under ASC 842, in one sentence. 4. For one real lease, price the remaining payments at 7%. Keep account numbers out. Save it.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acct202-11',
    title: 'On the job: the year-end tax provision',
    minutes: 14,
    goals: [
      'Prepare a tax provision: current tax, deferred tax and total expense',
      'Build an effective tax rate reconciliation that proves',
      'Know when a valuation allowance or an uncertain position needs a senior or a tax specialist',
    ],
    steps: [
      {
        say: 'Year end at Harbor Light. The controller needs the income tax provision for the statements, and the auditors will test every line of it.',
        board: {
          title: 'ACCT 202 · On the Job: The Tax Provision',
          lines: [
            'The provision: current + deferred = total tax expense',
            'The rate reconciliation: why it is not exactly 21%',
            'Your deliverable: a workpaper that proves',
          ],
        },
      },
      { say: 'Firms build the provision in a spreadsheet workpaper, or in provision software at larger companies. The method is the one you practiced.' },
      { say: 'We use the federal rate of 21% and assume no state tax. In real life most states tax income too, and their rates are added in.' },
      {
        say: 'Start from book income and list every difference, sorted into permanent and temporary. Here is Harbor Light’s list.',
        board: {
          title: 'Harbor Light’s differences',
          lines: [
            'Book income before tax: 500,000',
            'Permanent: meals 8,000 (half not deductible) → +4,000',
            'Permanent: fines +6,000; municipal interest −15,000',
            'Temporary: extra tax depreciation −40,000 (DTL)',
            'Temporary: warranty accrued over paid +12,000 (DTA)',
          ],
        },
      },
      { say: 'Business meals are generally only 50% deductible under federal law, and fines paid to a government are not deductible at all.' },
      {
        solve: {
          title: 'Current tax payable',
          prompt: 'Book income $500,000. Add $4,000 nondeductible meals and $6,000 fines; subtract $15,000 municipal interest and $40,000 extra tax depreciation; add $12,000 warranty accrued over paid. At 21%, what tax is currently payable?',
          answer: 98070,
          unit: 'dollars',
          accept: ['$98,070'],
          hints: [
            'Taxable income = 500,000 + 4,000 + 6,000 − 15,000 − 40,000 + 12,000.',
            'Taxable income is 467,000. Multiply by 21%.',
          ],
          solution: 'Taxable income = 467,000. Current tax = 467,000 × 21% = $98,070. Credit Income Tax Payable for this amount.',
          after: '$98,070 is what the return will show is owed.',
        },
      },
      {
        say: 'Now deferred. The depreciation gap adds a liability; the warranty adds an asset. Their net is deferred tax expense.',
        board: {
          title: 'The provision',
          lines: [
            'DTL 40,000 × 21% = 8,400; DTA 12,000 × 21% = 2,520',
            'Deferred tax expense = 8,400 − 2,520 = 5,880',
            'Current 98,070 + deferred 5,880 = 103,950 total',
            'Proof: 21% × (500,000 + 4,000 + 6,000 − 15,000)',
            '   = 21% × 495,000 = 103,950',
          ],
        },
      },
      {
        check: {
          ask: 'Why did the $40,000 of extra tax depreciation not change total tax expense, only its split?',
          replies: ['It is a permanent difference', 'It is a temporary difference: less tax now, more later', 'Depreciation is never taxed', 'It was left out by mistake'],
          right: 1,
          why: 'A temporary difference moves tax between years. Current tax falls by $8,400 and deferred tax rises by $8,400, so the total stays the same.',
        },
      },
      {
        say: 'The entry: debit Tax Expense 103,950 and Deferred Tax Asset 2,520; credit Income Tax Payable 98,070 and Deferred Tax Liability 8,400.',
      },
      {
        say: 'The auditors will ask why the rate is not 21%. The rate reconciliation answers, line by line, from the permanent differences.',
        board: {
          title: 'Rate reconciliation',
          lines: [
            'Statutory: 500,000 × 21% = 105,000 (21.00%)',
            'Meals +840; fines +1,260; municipal interest −3,150',
            'Total tax expense 103,950',
            'Effective rate = 103,950 ÷ 500,000 = 20.79%',
          ],
        },
      },
      { say: 'Public companies now owe a more detailed reconciliation under a newer standard, ASU 2023-09. The idea is the same: explain every gap from 21%.' },
      {
        solve: {
          title: 'Effective tax rate',
          prompt: 'Total tax expense is $103,950 on book income before tax of $500,000. What is the effective tax rate, as a percent to two decimals?',
          answer: 20.79,
          tolerance: 0.006,
          unit: '%',
          accept: ['20.79%'],
          hints: [
            'Effective rate = total tax expense ÷ income before tax.',
            '103,950 ÷ 500,000, then times 100.',
          ],
          solution: '103,950 ÷ 500,000 = 0.2079, or 20.79%. It is below 21% because tax-free municipal interest outweighs the meals and fines.',
          after: '20.79%. Every hundredth of a point is explained in the reconciliation.',
        },
      },
      { say: 'Two places need care and a senior’s eye. A deferred tax asset may need a valuation allowance if profits to use it are not likely.' },
      { say: 'And a tax position that might not survive an IRS review is recognized only if it is more likely than not to hold. A tax specialist weighs in there.' },
      {
        check: {
          ask: 'The CEO asks you to release the valuation allowance this year to lift earnings, though losses are expected. What is right?',
          replies: ['Release it; it is an estimate anyway', 'Keep it: the evidence does not support release, and tell your senior', 'Release half', 'Move it to next year'],
          right: 1,
          why: 'A valuation allowance follows the evidence about future profits, not the earnings target. Releasing it without support misstates the statements.',
        },
      },
      {
        lab: {
          title: 'The provision binder',
          at: 2,
          intro: 'Come to the vault door. Last year’s tax return and provision binder are kept here. The auditors start with them, so we will too.',
          steps: [
            { do: 'Open last year’s return', see: 'Tax depreciation on the return matches the fixed-asset tax schedule. Tomas: “Good. This year’s deferred tax builds on last year’s ending balances.”' },
            {
              do: 'Roll forward the DTL',
              ask: 'Last year’s DTL was $12,600. This year adds $8,400. What is the ending DTL?',
              replies: ['$8,400', '$21,000', '$4,200'],
              right: 1,
              why: 'Deferred balances accumulate: 12,600 + 8,400 = $21,000. Deferred expense is the change, the ending balance is the total.',
            },
            {
              do: 'Compare with the ledger',
              ask: 'The ledger shows DTL of $20,500. What do you do?',
              replies: ['Use the ledger number', 'Find the $500 difference before the provision is final', 'Use the average'],
              right: 1,
              why: 'The workpaper and the ledger must agree. A $500 gap may be a prior-year true-up not booked; find it and record it.',
            },
            { do: 'Sign off the workpaper', see: 'Preparer: you. Reviewer: the senior. Each number has a tick and a source: the return, the fixed-asset schedule, the warranty ledger.' },
          ],
          record: 'Write the two proofs your provision must pass before it goes to the controller.',
          after: 'Total expense proves to the rate times adjusted income, and the deferred balances roll forward to the ledger.',
        },
      },
      { pause: 'Any questions so far? The rate reconciliation is where most junior workpapers come back marked up, so ask now.' },
      {
        explain: {
          ask: 'Explain to the controller in two sentences why Harbor Light’s effective tax rate is 20.79% and not 21%.',
          look: ['municipal', 'meals', 'fines', 'permanent', 'reconciliation'],
          model: 'Tax-free municipal bond interest lowered the rate by 0.63 points, while nondeductible meals and fines raised it by 0.42. Those permanent differences net to 20.79%; the timing differences only change current versus deferred.',
        },
      },
      { say: 'Last case of the unit: a board deciding between a dividend and a buyback, and the memo that shows them what each would do.' },
    ],
    recap: [
      'Provision: current tax from taxable income, deferred tax from the change in temporary differences, and their total.',
      'Prove it: total expense = rate × income adjusted for permanent differences.',
      'The rate reconciliation explains every gap between 21% and the effective rate.',
      'Valuation allowances and uncertain positions follow evidence, and get a senior’s or specialist’s review.',
    ],
    words: [
      { term: 'tax provision', means: 'the calculation of income tax expense for the financial statements' },
      { term: 'current tax expense', means: 'tax owed on this year’s tax return' },
      { term: 'effective tax rate', means: 'total tax expense divided by income before tax' },
      { term: 'rate reconciliation', means: 'a table explaining the gap between the statutory and effective rate' },
      { term: 'uncertain tax position', means: 'a tax treatment that might not survive review by the tax authority' },
      { term: 'statutory rate', means: 'the rate set by law, 21% for U.S. corporations federally' },
    ],
    homework: {
      deed: 'Read a real company’s tax note and rebuild its rate reconciliation',
      how: '1. Open a public company’s 10-K on SEC EDGAR and find the Income Taxes note. 2. Write down income before tax, total tax expense and the effective rate it reports. 3. Check the rate yourself: expense ÷ income before tax. 4. List the three biggest lines in its rate reconciliation and say in a phrase what each means. Save one page.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acct202-12',
    title: 'On the job: a board memo on dividends and buybacks',
    minutes: 14,
    goals: [
      'Show how a dividend and a buyback each change equity, cash and EPS',
      'Spot the limits on paying owners: covenants, law and tax',
      'Write a neutral memo that lets a board decide',
    ],
    steps: [
      {
        say: 'Harbor Light had a strong year. The board asks the controller what to do with $300,000 of spare cash, and she asks you to draft the memo.',
        board: {
          title: 'ACCT 202 · On the Job: The Board Memo',
          lines: [
            'The client: Harbor Light’s board of directors',
            'Option A: a cash dividend of $300,000',
            'Option B: buy back $300,000 of stock',
            'Your job: the effects, side by side',
          ],
        },
      },
      { say: 'An accountant’s memo does not choose for the board. It lays out what each option does, honestly, so the directors can decide.' },
      { say: 'The facts: 100,000 shares outstanding, worth about $50 each. Next year’s net income is forecast at $500,000. Cash earns 4% in the bank.' },
      {
        say: 'Option A, the dividend. $3 a share. Retained earnings falls $300,000 and so does cash. The share count does not move.',
        board: {
          title: 'Option A: dividend',
          lines: [
            '300,000 ÷ 100,000 shares = $3.00 a share',
            'Dr Retained Earnings 300,000 · Cr Dividends Payable',
            'Paid: Dr Dividends Payable · Cr Cash 300,000',
            'EPS next year = 500,000 ÷ 100,000 = $5.00',
          ],
        },
      },
      { say: 'Remember the three dates: declared, the record date, then paid. The liability exists from the day the board declares it.' },
      {
        solve: {
          title: 'Shares bought back',
          prompt: 'Option B: Harbor Light spends $300,000 buying back its own shares at $50 each. How many shares does it buy?',
          answer: 6000,
          unit: 'shares',
          accept: ['6,000'],
          hints: [
            'Divide the cash by the price per share.',
            '300,000 ÷ 50.',
          ],
          solution: '300,000 ÷ 50 = 6,000 shares, held as treasury stock. Shares outstanding fall to 94,000.',
          after: '6,000 shares. Fewer shares will share next year’s profit.',
        },
      },
      {
        say: 'Option B in the books: treasury stock at cost, a contra-equity account. Equity falls $300,000, just as with the dividend.',
        board: {
          title: 'Option B: buyback',
          lines: [
            'Dr Treasury Stock 300,000 · Cr Cash 300,000',
            'Shares outstanding 100,000 → 94,000',
            'But the cash no longer earns 4%: 12,000 lost',
            'After 21% tax: 12,000 × 0.79 = 9,480 less income',
            'EPS = (500,000 − 9,480) ÷ 94,000 = $5.22',
          ],
        },
      },
      { say: 'Watch the trap. EPS rises from $5.00 to $5.22, but the company is not worth more. It has $300,000 less cash and fewer owners.' },
      {
        check: {
          ask: 'On the statement of cash flows, where do the dividend paid and the share buyback each appear?',
          replies: ['Both in operating', 'Dividend in operating, buyback in investing', 'Both in financing', 'Neither; they are equity'],
          right: 2,
          why: 'Both are payments to owners, so both are financing outflows. They differ in equity, not in where the cash is shown.',
        },
      },
      {
        say: 'Then the limits. Some are in the loan, some in the law, some in the tax code.',
        board: {
          title: 'Limits to check first',
          lines: [
            'Loan covenants: no dividends while debt/EBITDA > 2.75',
            'State law: no payout that leaves the company insolvent',
            'Tax: dividends are taxed to the owners',
            'Public companies: a 1% excise tax on net buybacks',
          ],
        },
      },
      { say: 'Lesson nine’s loan bars dividends while debt to EBITDA is above 2.75, and it stands at 2.86. Option A needs the bank’s written consent first.' },
      { say: 'Check whether the same clause limits buybacks. Many loan agreements call both “restricted payments”. Read the section, do not guess.' },
      {
        check: {
          ask: 'A director says the buyback is better because EPS goes up. What is the honest reply in the memo?',
          replies: ['Agree; higher EPS means a more valuable company', 'EPS rises because shares fall, not because the business earns more', 'EPS falls after a buyback', 'Buybacks do not affect EPS'],
          right: 1,
          why: 'Fewer shares divide a slightly smaller profit. Whether a buyback adds value depends on the price paid, not on the EPS arithmetic.',
        },
      },
      { say: 'Lead the memo with the question and a one-line answer, then the table, then the limits. Board members read the first paragraph closely.' },
      {
        lab: {
          title: 'Checking the draft memo',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out your draft memo with the controller’s red pen. Let’s go through her notes.',
          steps: [
            { do: 'Read her first note', see: 'Beside the opening: “Lead with what the board must decide and by when.” The draft began with the history of the brewery.' },
            {
              do: 'Read the table',
              ask: 'The table shows equity after the buyback as unchanged. What should it show?',
              replies: ['Unchanged is right', 'Down $300,000, through treasury stock', 'Up $300,000'],
              right: 1,
              why: 'Treasury stock is subtracted from equity. Both options reduce equity by $300,000; only the accounts differ.',
            },
            {
              do: 'Read the last section',
              ask: 'The draft ends “We recommend the buyback.” The controller crossed it out. Why?',
              replies: ['The board asked for the effects, not a pick; legal and value judgments are theirs', 'Recommendations are illegal', 'Buybacks are always wrong'],
              right: 0,
              why: 'The memo’s job is a fair comparison. The decision rests on value, strategy and law, which belong to the board and its advisers.',
            },
            { do: 'Fix and initial', see: 'You move the decision to the top, correct equity, and replace the last line with the bank-consent step both options may need.' },
          ],
          record: 'Write the first two sentences of the memo: the decision, and the key fact each option turns on.',
          after: 'Clear, fair and checked. That is a memo a board can act on.',
        },
      },
      { pause: 'Any questions so far? Ask about the EPS effect or the limits, whichever still feels slippery.' },
      {
        note: {
          prompt: 'In your own words: what does a buyback do to equity, cash, shares and EPS, and why doesn’t a higher EPS prove the company is better off?',
          example: 'Equity and cash fall by the price paid and shares fall too. EPS rises because profit is split among fewer shares, not because the business earns more.',
        },
      },
      { say: 'That ends the job unit. Next, your own project: a real company’s financing, read from its own annual report, start to finish.' },
    ],
    recap: [
      'A dividend lowers retained earnings and cash; a buyback adds treasury stock and lowers cash; both cut equity equally.',
      'A buyback raises EPS by cutting shares, not by making the business better; count the lost interest too.',
      'Check loan covenants, state law and taxes before any payment to owners.',
      'A board memo lays out effects fairly and leads with the decision to be made.',
    ],
    words: [
      { term: 'share buyback', means: 'a company buying its own shares back from owners' },
      { term: 'restricted payments', means: 'a loan term limiting dividends, buybacks and other payouts' },
      { term: 'board memo', means: 'a short paper setting out facts and options for directors to decide' },
      { term: 'payout', means: 'cash returned to owners through dividends or buybacks' },
      { term: 'excise tax on buybacks', means: 'a 1% U.S. tax on a public company’s net share repurchases' },
    ],
    homework: {
      deed: 'Write a one-page memo comparing a real company’s dividends and buybacks',
      how: '1. In a public company’s 10-K, find dividends paid and shares repurchased in the financing section of the cash flow statement. 2. Find the share count at the start and end of the year. 3. Write a one-page memo to an imaginary board: what was paid each way, what happened to shares and EPS, and one question the board should ask. Do not recommend buying or selling the stock. Save it.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ═════════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acct202-13',
    title: 'Your project: plan a financing review of a real company',
    minutes: 13,
    goals: [
      'Choose a real public company and get its latest 10-K',
      'Find the statements and notes this class has taught you to read',
      'Set up a sourced workbook and the questions your review will answer',
    ],
    steps: [
      {
        say: 'Four lessons, one project. You will review how one real company is financed, from its own annual report, and finish with a memo you can show.',
        board: {
          title: 'ACCT 202 · Your Project: Plan It',
          lines: [
            'The project: a financing review of one real company',
            'Step 1, today: plan it',
            'Step 2 do it · 3 check it · 4 finish and show it',
          ],
        },
      },
      { say: 'It uses every unit of this class: debt, leases, income taxes, equity and EPS, and the statement of cash flows, all read from real filings.' },
      { say: 'Choose a U.S. public company you know: a store you shop at, a maker of something you use. It must file a 10-K, the annual report, with the SEC.' },
      { say: 'Skip banks and insurers for this one. Their statements are built differently, and debt is their product, not how they are financed.' },
      { say: 'One rule of safety. This is analysis for learning. It is not advice to buy or sell the stock, so don’t trade on it or present it that way.' },
      {
        check: {
          ask: 'Which company is the best choice for this project?',
          replies: ['A regional bank', 'A national clothing retailer that files a 10-K', 'A private family business', 'An insurance company'],
          right: 1,
          why: 'A retailer has the ordinary debt, leases, taxes and buybacks this class covers, and its 10-K is public. A private firm files nothing.',
        },
      },
      {
        say: 'Get the latest 10-K from SEC EDGAR or the company’s investor relations page. Then find these places in it; the search box will help.',
        board: {
          title: 'Where things are in a 10-K',
          lines: [
            'Item 7: management’s discussion (MD&A), liquidity',
            'Item 8: the statements and their notes',
            'Notes: Debt · Leases · Income Taxes',
            'Notes: Stockholders’ Equity · Earnings per Share',
            'Statement of cash flows, in Item 8',
          ],
        },
      },
      {
        say: 'Scope it so it gets finished: one company, the latest year against the year before, six measures, and five questions.',
        board: {
          title: 'Scope',
          lines: [
            'One company, latest year vs. prior year',
            'Debt · leases · taxes · equity and EPS · cash flow',
            'Six measures, each with its source page',
            'Five questions the review will answer',
          ],
        },
      },
      { say: 'Write your five questions now. For example: how much does it owe and when is it due? Does it make the cash to pay owners what it pays them?' },
      {
        say: 'Then set up the workbook. One tab a topic, and every number with where it came from, so anyone can check you.',
        board: {
          title: 'The workbook',
          lines: [
            'Tabs: Sources · Debt · Leases · Taxes · Equity & EPS',
            '   · Cash · Findings',
            'Each number: value, units, page or note number',
            'Units first: “in millions, except per share”',
          ],
        },
      },
      { say: 'Most 10-Ks report in millions or thousands. Write the units at the top of every tab; mixing them is the classic beginner’s error.' },
      { say: 'Read the auditor’s report too, just before the statements. A clean opinion means an independent CPA firm tested these numbers.' },
      {
        check: {
          ask: 'You want the company’s lease payments by year. Where in the 10-K do you look?',
          replies: ['The cover page', 'The Leases note, its maturity table', 'The auditor’s report', 'The list of directors'],
          right: 1,
          why: 'The Leases note gives the maturity table you built for Juniper: payments by year, less imputed interest, equal to the lease liability.',
        },
      },
      {
        lab: {
          title: 'Mapping a 10-K',
          at: 0,
          intro: 'Come to the demonstration table. I have a printed 10-K here, flagged with tabs. Let’s map it before you open yours.',
          steps: [
            { do: 'Open to Item 8', see: 'The balance sheet, income statement, comprehensive income, equity and cash flows, then about twenty notes. The notes are most of the pages.' },
            {
              do: 'Find the debt maturities',
              ask: 'The Debt note lists what is due in each of the next five years. Which project question does it answer?',
              replies: ['How much the company owes and when it is due', 'What its tax rate is', 'How many shares it has'],
              right: 0,
              why: 'Maturities say when cash must go out to lenders. Large amounts due soon mean refinancing risk.',
            },
            { do: 'Find the units', see: 'Under each statement’s title: “(in millions, except per share data)”. You write it at the top of the Sources tab.' },
            { do: 'Flag the six notes', see: 'Debt, Leases, Income Taxes, Stockholders’ Equity, Earnings per Share, and the cash flow statement. Six flags, six tabs.' },
          ],
          record: 'Write the name of your company and the note numbers of its Debt, Leases and Income Taxes notes.',
          after: 'Once you know where things live, a 10-K is a reference book, not a wall of text.',
        },
      },
      {
        solve: {
          title: 'A first measure',
          prompt: 'Practice on a sample 10-K: total debt (short- and long-term) is $4,200 million and total stockholders’ equity is $6,000 million. What is debt to equity?',
          answer: 0.7,
          tolerance: 0.004,
          unit: 'times',
          accept: ['0.70'],
          hints: [
            'Debt to equity = total debt ÷ total equity.',
            '4,200 ÷ 6,000.',
          ],
          solution: '4,200 ÷ 6,000 = 0.70. The company has 70 cents of debt for each dollar of equity. Leases can be shown alongside, as a second figure.',
          after: '0.70. You will find this for your own company next time.',
        },
      },
      { pause: 'Any questions so far? Ask about choosing a company or finding things in the 10-K.' },
      {
        note: {
          prompt: 'Write your project’s scope in two sentences: the company, the years, and your five questions.',
          example: 'I will review Northgate Outfitters’ latest 10-K against the year before. My questions: what it owes and when, its leases, its tax rate, its EPS, and whether cash covers its payouts.',
        },
      },
      { say: 'Your homework is this step, done in real life. Next lesson you fill the workbook and compute your six measures.' },
    ],
    recap: [
      'The project: a financing review of one real U.S. public company from its 10-K.',
      'Item 8 holds the statements and the notes: Debt, Leases, Income Taxes, Equity, EPS.',
      'Scope it: two years, six measures, five questions, every number with its source.',
      'This is learning, not investment advice: don’t trade on it or present it that way.',
    ],
    words: [
      { term: '10-K', means: 'the annual report a U.S. public company files with the SEC' },
      { term: 'EDGAR', means: 'the SEC’s free online system of company filings' },
      { term: 'MD&A', means: 'management’s discussion and analysis, Item 7 of a 10-K' },
      { term: 'notes to the financial statements', means: 'the detail behind the statements, such as debt and lease terms' },
      { term: 'debt to equity', means: 'total debt divided by total stockholders’ equity' },
    ],
    homework: {
      deed: 'Project step 1: choose a company, get its 10-K, set up the workbook',
      how: '1. Choose a U.S. public company you know (not a bank or insurer). 2. Download its latest 10-K from SEC EDGAR. 3. Write a two-sentence scope note and five questions. 4. In a spreadsheet, make tabs: Sources, Debt, Leases, Taxes, Equity & EPS, Cash, Findings. 5. On Sources, list the note number and page of each of the six places. Save the workbook.',
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acct202-14',
    title: 'Your project: measure the company’s financing',
    minutes: 14,
    goals: [
      'Fill the workbook with sourced numbers from the 10-K',
      'Compute six measures: leverage, coverage, leases, tax rate, EPS and cash',
      'Write a first finding for each measure in plain words',
    ],
    steps: [
      {
        say: 'Step two: do it. Today you pull the numbers and compute six measures. I will work each on a sample company, Northgate Outfitters, then you do yours.',
        board: {
          title: 'ACCT 202 · Your Project: Do It',
          lines: [
            'Pull the numbers, with sources',
            'Compute six measures, two years each',
            'One plain finding per measure',
          ],
        },
      },
      {
        say: 'Here are the six. Each one uses a lesson from this class. Compute each for both years, so you can say which way it moved.',
        board: {
          title: 'The six measures',
          lines: [
            '1 Debt to equity · 2 Interest coverage (EBIT ÷ interest)',
            '3 Lease liabilities, current + long-term',
            '4 Effective tax rate = tax expense ÷ income before tax',
            '5 Basic EPS, recomputed; the dilution to diluted EPS',
            '6 Free cash flow, and payouts ÷ free cash flow',
          ],
        },
      },
      { say: 'Debt first. Add short-term borrowings, the current portion of long-term debt and long-term debt. Leases go on a line of their own.' },
      { say: 'Coverage uses operating income, close to EBIT, over interest expense. Interest is often in the income statement or the Debt note.' },
      { say: 'Leases: add the operating and finance lease liabilities, current and long-term, from the Leases note. Then set the total beside debt.' },
      { say: 'Northgate shows lease liabilities of $1,250 million against debt of $4,200 million. For a retailer, the stores are the leases.' },
      {
        check: {
          ask: 'Northgate’s operating income is $1,200 million and interest expense is $100 million. What is interest coverage?',
          replies: ['1.2 times', '12.0 times', '120 times', '0.08 times'],
          right: 1,
          why: 'Coverage = 1,200 ÷ 100 = 12.0. Operating profit covers interest twelve times, which lenders would call comfortable.',
        },
      },
      {
        say: 'Now taxes and cash, from Northgate’s 10-K, in millions.',
        board: {
          title: 'Northgate Outfitters (in millions)',
          lines: [
            'Income before tax 1,000; tax expense 230; net income 770',
            'Cash from operations 1,500; capital spending 600',
            'Dividends paid 300; shares repurchased 500',
            'Weighted shares: basic 308, diluted 312',
          ],
        },
      },
      {
        solve: {
          title: 'Northgate’s effective tax rate',
          prompt: 'Northgate reports income before tax of $1,000 million and income tax expense of $230 million. What is its effective tax rate, in percent?',
          answer: 23,
          unit: '%',
          accept: ['23%', '23.0'],
          hints: [
            'Divide tax expense by income before tax, not by net income.',
            '230 ÷ 1,000.',
          ],
          solution: '230 ÷ 1,000 = 0.23, or 23%. Above 21% suggests state taxes or other items; its rate reconciliation in the tax note will say which.',
          after: '23%. Now find the top line of its rate reconciliation to explain the gap.',
        },
      },
      { say: 'Free cash flow is cash from operations less capital spending: 1,500 − 600 = 900. Then compare what was paid to owners with it.' },
      {
        solve: {
          title: 'Payouts against free cash flow',
          prompt: 'Northgate’s free cash flow is $900 million. It paid $300 million in dividends and $500 million in buybacks. What share of free cash flow went to owners, in percent?',
          answer: 88.9,
          tolerance: 0.1,
          unit: '%',
          accept: ['88.9%', '89%'],
          hints: [
            'Add dividends and buybacks, then divide by free cash flow.',
            '800 ÷ 900.',
          ],
          solution: '(300 + 500) ÷ 900 = 0.889, or 88.9%. Most of the year’s free cash went back to owners; little was left to pay down debt.',
          after: '88.9%. Over 100% would mean payouts funded by borrowing or by cash on hand.',
        },
      },
      { say: 'Payouts above 100% for one year can be fine if cash had piled up. Several years in a row deserves a question in your memo.' },
      {
        check: {
          ask: 'Northgate’s cash from operations, $1,500 million, is nearly twice its net income of $770 million. What is the most likely reason?',
          replies: ['It sold a building', 'Large non-cash expenses such as depreciation were added back', 'It issued new stock', 'Its tax rate rose'],
          right: 1,
          why: 'A retailer has big depreciation and lease amortization, which are added back. Building sales and stock issues are not operating cash.',
        },
      },
      { say: 'EPS: 770 ÷ 308 = $2.50 basic. Diluted shares of 312 give about $2.47. Check both against what the company reports.' },
      {
        say: 'Then write one plain finding per measure. A number with no sentence is not a finding; a sentence with no number is not one either.',
        board: {
          title: 'A finding, written well',
          lines: [
            'Measure + number + direction + why it matters',
            '“Payouts took 89% of free cash flow, up from 70%,',
            '   so little cash is left to repay the debt due in 2027.”',
            'Source in brackets: [Cash flow statement, p. 52]',
          ],
        },
      },
      {
        lab: {
          title: 'Entering the numbers',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas is filling Northgate’s workbook. Let’s watch for the slips that creep in while copying numbers.',
          steps: [
            { do: 'Read the Debt tab', see: 'Long-term debt 3,800; current portion 400; short-term borrowings 0. Total 4,200. Each cell has a note number beside it.' },
            {
              do: 'Read the Cash tab',
              ask: 'Tomas typed capital spending as +600, but the statement shows (600). Does the sign matter for free cash flow?',
              replies: ['Yes: subtract it, whatever the sign in your cell', 'No, signs never matter', 'Add it to cash from operations'],
              right: 0,
              why: 'Parentheses mean an outflow. Free cash flow is cash from operations minus capital spending, so keep your signs consistent in the workbook.',
            },
            {
              do: 'Read the Taxes tab',
              ask: 'He divided tax expense by net income: 230 ÷ 770. What is wrong?',
              replies: ['Nothing', 'The rate uses income before tax: 230 ÷ 1,000', 'He should use revenue'],
              right: 1,
              why: 'Net income is already after tax. 230 ÷ 770 gives 29.9%, far too high; the right rate is 23%.',
            },
            { do: 'Add sources to every cell', see: 'Tomas adds the page number to the last three cells. Now any number can be traced to the 10-K in under a minute.' },
          ],
          record: 'Write the two copying slips you most need to guard against in your own workbook.',
          after: 'Signs and denominators. Most errors in real analyst work are exactly these.',
        },
      },
      { pause: 'Any questions so far? Ask about any number you could not find in your company’s 10-K.' },
      {
        explain: {
          ask: 'Explain what free cash flow is and why comparing payouts with it tells you something about a company.',
          look: ['operating', 'capital', 'dividends', 'buybacks', 'borrow'],
          model: 'Free cash flow is cash from operations minus capital spending: the cash left after keeping the business going. If dividends and buybacks exceed it, the company is paying owners with borrowed money or its savings.',
        },
      },
      { say: 'Your homework is step two, done in real life. Next lesson we check your numbers, tie them out and make your findings sharper.' },
    ],
    recap: [
      'Six measures: debt to equity, interest coverage, lease liabilities, effective tax rate, EPS and dilution, payouts to free cash flow.',
      'Effective tax rate divides by income before tax; free cash flow subtracts capital spending.',
      'Keep units and signs consistent, and give every number its source.',
      'A finding has a measure, a number, a direction and why it matters.',
    ],
    words: [
      { term: 'interest coverage', means: 'operating income divided by interest expense' },
      { term: 'capital spending', means: 'cash spent on property and equipment, also called capital expenditures' },
      { term: 'payout ratio', means: 'dividends, and here buybacks too, as a share of earnings or free cash flow' },
      { term: 'finding', means: 'a measured result, its direction and why it matters, in one sentence' },
      { term: 'leverage', means: 'how much of a company is financed with debt' },
    ],
    homework: {
      deed: 'Project step 2: fill the workbook and compute your six measures',
      how: '1. From your company’s 10-K, enter the numbers for both years on each tab, each with its page or note. 2. Compute the six measures for both years. 3. On the Findings tab, write one sentence per measure: the number, its direction and why it matters. 4. List any number you could not find. Save the workbook.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acct202-15',
    title: 'Your project: tie out, test and improve the review',
    minutes: 14,
    goals: [
      'Tie your workbook back to the 10-K with the checks a reviewer uses',
      'Explain the gaps that are not errors, such as restricted cash and non-GAAP figures',
      'Make your findings clearer after a fresh reader tries them',
    ],
    steps: [
      {
        say: 'Step three: check it and improve it. A review nobody can verify is only an opinion. Today you prove your numbers and sharpen your words.',
        board: {
          title: 'ACCT 202 · Your Project: Check It',
          lines: [
            'Tie out every measure to the 10-K',
            'Explain the gaps that are not errors',
            'Test the findings on a fresh reader',
          ],
        },
      },
      {
        say: 'Run these tie-outs on your workbook, the way a reviewer would. Tick each one, or write down what you found.',
        board: {
          title: 'Tie-outs',
          lines: [
            'Total assets = total liabilities + equity, both years',
            'Your basic EPS = reported EPS, within a cent',
            'Cash flow’s ending cash = its reconciliation of cash',
            'Same units on every tab; same fiscal years',
            'Every number has a page or note',
          ],
        },
      },
      { say: 'Trace three numbers at random back to their 10-K pages. If all three match, your copying is probably sound; if one misses, check that whole tab.' },
      { say: 'Recompute EPS first. It tests your net income, your share count and your units at once. Northgate: 770 million ÷ 308 million shares.' },
      {
        solve: {
          title: 'Recomputing EPS',
          prompt: 'Northgate’s net income is $770 million and its weighted-average basic shares are 308 million. No preferred stock. What basic EPS do you get, in dollars?',
          answer: 2.5,
          tolerance: 0.006,
          unit: 'dollars',
          accept: ['$2.50', '2.50'],
          hints: [
            'Divide net income by weighted-average basic shares, in the same units.',
            '770 ÷ 308.',
          ],
          solution: '770 ÷ 308 = $2.50. It matches the $2.50 Northgate reports, so the net income and share count in your workbook are right.',
          after: '$2.50. A match to the cent is a strong sign your inputs are right.',
        },
      },
      { say: 'Some gaps are not errors. The cash flow statement totals cash, equivalents and restricted cash, so it may not match the balance sheet’s cash line.' },
      {
        solve: {
          title: 'The cash that ties',
          prompt: 'Northgate’s balance sheet shows cash and cash equivalents of $410 million. Its notes show $35 million of restricted cash. What ending total should its cash flow statement show?',
          answer: 445,
          unit: 'million dollars',
          accept: ['445 million', '$445'],
          hints: [
            'The cash flow statement includes restricted cash in its total.',
            '410 + 35.',
          ],
          solution: '410 + 35 = $445 million. The 10-K has a small reconciliation table showing exactly this. Your tie-out note: “Difference is restricted cash.”',
          after: '$445 million. A gap explained is as good as a gap that never was.',
        },
      },
      { say: 'And the balance sheet in your workbook must balance too. If assets do not equal liabilities plus equity, a line was missed in copying.' },
      { say: 'Another: the company may report its own “free cash flow”. That is a non-GAAP measure, defined by the company, so it may differ from yours.' },
      {
        check: {
          ask: 'Your free cash flow is $900 million; the company’s press release says $1,020 million. What is the right next step?',
          replies: ['Change yours to match', 'Find the company’s definition and reconciliation, then note the difference', 'Average the two', 'Drop the measure'],
          right: 1,
          why: 'Public companies must reconcile non-GAAP measures to GAAP. Read how they built it, keep your own consistent definition, and say why the two differ.',
        },
      },
      {
        say: 'Then the common mistakes. Each one shows up in student and junior analyst work all the time.',
        board: {
          title: 'Mistakes to hunt',
          lines: [
            'Thousands mixed with millions',
            'Tax rate divided by net income',
            'Lease liabilities counted twice, in debt and leases',
            'Last year’s number in this year’s column',
            'A finding with no number, or a number with no finding',
          ],
        },
      },
      {
        check: {
          ask: 'Your debt-to-equity jumped from 0.7 to 7.0 in one year, but the 10-K mentions no new borrowing. What is the most likely cause?',
          replies: ['A real tenfold increase in debt', 'A units slip, thousands entered as millions or the reverse', 'A stock split', 'A change in the tax rate'],
          right: 1,
          why: 'A jump of exactly ten times with no story behind it is almost always units. Check the heading of each statement you copied from.',
        },
      },
      { say: 'Now improve the words. Give your Findings tab to a friend or family member. Ask them to answer your five questions from it in five minutes.' },
      { say: 'Where they stall, your writing is unclear. Fix the sentence, not the reader. Short words, the number first, and what it means for the company.' },
      {
        say: 'Keep a short change log, the way working accountants track edits to a file. A reviewer wants to see what changed and why.',
        board: {
          title: 'Change log',
          lines: [
            'Date · what changed · why · effect',
            '“Fixed units in Leases tab; liabilities 1,250 not 1.25”',
            '“Rewrote finding 6 after reader test; payout first”',
          ],
        },
      },
      {
        lab: {
          title: 'Tomas reviews your workbook',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has agreed to review a workbook like yours, the way a senior reviews a junior’s file.',
          steps: [
            { do: 'Hand over the workbook', see: 'Tomas opens the Sources tab first. “Good. I can find every note.” Then he picks three numbers at random and traces each to the 10-K.' },
            {
              do: 'Answer his first query',
              ask: 'He asks why your lease liabilities are 1.25 when the 10-K says 1,250. What is it?',
              replies: ['A units slip: that tab was typed in billions', 'Rounding', 'The 10-K is wrong'],
              right: 0,
              why: 'The rest of the workbook is in millions. One tab in billions makes every ratio that uses it wrong by a thousand.',
            },
            { do: 'Fix and log it', see: 'You correct the tab, recompute measure 3, and add a line to the change log. The lease share of total obligations now makes sense.' },
            {
              do: 'Answer his last query',
              ask: 'He asks if your memo should say the stock is a good buy. What do you say?',
              replies: ['Yes, the numbers look good', 'No: the review describes financing; it is not investment advice', 'Only if the EPS rose'],
              right: 1,
              why: 'The project analyzes how the company is financed. Telling people to buy or sell is advice, which is not what this is.',
            },
          ],
          record: 'Write the change-log line for the biggest fix you made today.',
          after: 'Three random traces, one units fix, one scope question. That is what a real review looks like.',
        },
      },
      { pause: 'Any questions so far? Ask about any tie-out that will not tie in your own workbook.' },
      {
        note: {
          prompt: 'List the tie-outs you ran on your workbook, which passed, and what you changed after the fresh reader’s test.',
          example: 'Balance sheet balances both years; EPS matched to the cent; cash tied after adding restricted cash. My reader stalled on finding 6, so I put the payout percent first.',
        },
      },
      { say: 'Your homework is step three, done in real life. Next lesson you finish the memo, show it to someone and learn to name it on a résumé.' },
    ],
    recap: [
      'Tie out: the balance sheet balances, EPS matches, cash ties to the cash reconciliation, units and years agree.',
      'Restricted cash and non-GAAP measures explain gaps that are not errors; note the reason.',
      'Hunt the common slips: units, wrong denominators, double counting, wrong year.',
      'Test findings on a fresh reader, fix the words, and keep a change log.',
    ],
    words: [
      { term: 'tie-out', means: 'checking that a number agrees with its source or another report' },
      { term: 'restricted cash', means: 'cash set aside for a purpose and not free to spend' },
      { term: 'non-GAAP measure', means: 'a figure a company defines itself, outside the accounting standards' },
      { term: 'change log', means: 'a dated list of what was changed in a piece of work and why' },
      { term: 'trace', means: 'following a number back to the document it came from' },
    ],
    homework: {
      deed: 'Project step 3: tie out the workbook, test the findings, log changes',
      how: '1. Run the five tie-outs on your workbook and tick or explain each. 2. Recompute basic EPS and match it to the cent. 3. Look for restricted cash and any non-GAAP measure and note the differences. 4. Give your Findings tab to one person and ask them to answer your five questions; fix what slowed them. 5. Keep a change log. Save the workbook.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acct202-16',
    title: 'Your project: finish the memo and show it',
    minutes: 14,
    goals: [
      'Finish a two-page financing review memo with one clear chart',
      'Present it to one person in five minutes',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Step four: finish and show it. You have measured numbers and tested findings. Now they become something another person can read in five minutes.',
        board: {
          title: 'ACCT 202 · Your Project: Finish and Show It',
          lines: [
            'A two-page memo and one chart',
            'Shown to one real person',
            'A résumé line, an interview story, a next step',
          ],
        },
      },
      {
        say: 'Here is the memo’s shape. It is the board memo from lesson twelve, grown up: the answer first, then the support.',
        board: {
          title: 'The memo',
          lines: [
            '1. Headline: the company’s financing in one sentence',
            '2. Six measures, two years, in a small table',
            '3. Three findings that matter most',
            '4. One risk to watch, and one open question',
            '5. Sources and method, at the end',
          ],
        },
      },
      { say: 'The headline might read: “Northgate funds itself mostly with debt and leases, and returned 89% of its free cash to owners last year.”' },
      { say: 'One chart, not five. Two years of free cash flow beside dividends plus buybacks tells a payout story at a glance. Label the axes and the units.' },
      {
        check: {
          ask: 'What belongs at the very top of the memo?',
          replies: ['How you found the 10-K', 'The headline finding in one sentence', 'A list of every number you collected', 'Your opinion on the stock price'],
          right: 1,
          why: 'Readers decide in the first line whether to read on. Method goes last; the stock price is not this memo’s subject.',
        },
      },
      { say: 'Add one line near the end: this review is for learning and is not investment advice. It is honest, and it protects you and the reader.' },
      { say: 'Then show it. Pick one person: a classmate, a family member, a mentor, someone who works with numbers. Five minutes, then their questions.' },
      {
        say: 'Walk them through it in this order. Stop to ask what they would want to know next; that is your best feedback.',
        board: {
          title: 'The five-minute walk-through',
          lines: [
            'One minute: the company and why you chose it',
            'Two minutes: the headline and the chart',
            'One minute: the risk you would watch',
            'One minute: their questions',
          ],
        },
      },
      {
        say: 'On a résumé, name it as work: the action, the source, the tools, the result. Keep it to one or two lines.',
        board: {
          title: 'On a résumé',
          lines: [
            'Analyzed a public company’s 10-K: debt, leases, taxes,',
            '   EPS and cash flow, in a sourced Excel workbook',
            'Found payouts used 89% of free cash flow;',
            '   presented a two-page memo with one chart',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the question you set, what you did, one error you caught and fixed, and what you found. Errors caught impress.' },
      {
        code: {
          title: 'Your résumé lines',
          kind: 'write',
          prompt: 'Rewrite the weak line below as two sentences for your résumé: start with a strong verb, name the 10-K, the topics and the tools, and give one finding with a number.',
          starter: 'I did a school project about a company and it was interesting.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Analyzed|Reviewed|Built|Prepared|Measured|Assessed)\\b' },
            { name: 'Names the 10-K', uses: '10-K' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'No advice to buy or sell', lacks: '\\b(buy|sell) (the|its|this) (stock|shares)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with “Analyzed” or “Reviewed”, then the company and “10-K”.',
            'Second sentence: “Built a sourced workbook of six measures and found that …” with a percent or dollar figure.',
          ],
          solution: 'Analyzed the financing of Northgate Outfitters from its 10-K: debt, leases, income taxes, EPS and cash flow. Built a sourced Excel workbook of six measures and found that dividends and buybacks used 89% of free cash flow.',
          review: 'Look for a strong verb, the 10-K named, the topics and tools, one specific number, and nothing that reads as investment advice.',
          after: 'That is a line a hiring manager can ask you about, and you can answer.',
        },
      },
      { say: 'Where next? ACCT 301 Taxation takes the tax provision much further. ACCT 302 Auditing teaches you to test numbers like Tomas did.' },
      { say: 'If you aim for the CPA license in the U.S., this class is core to its FAR section, Financial Accounting and Reporting. Check your state’s rules.' },
      {
        check: {
          ask: 'An interviewer asks, “What went wrong in your project?” What is the strongest answer?',
          replies: ['Nothing went wrong', 'A units slip in my lease tab, caught by a tie-out, fixed and logged', 'The 10-K was confusing', 'I ran out of time'],
          right: 1,
          why: 'A real error, the check that caught it and the fix shows exactly the care an employer wants in an accountant.',
        },
      },
      {
        lab: {
          title: 'The practice walk-through',
          at: 0,
          intro: 'Come to the demonstration table. Tomas will play your first reader. Show him the memo the way you will show a real person.',
          steps: [
            { do: 'Give the headline', see: 'Tomas nods: “So most of their spare cash goes back to owners. Is that a problem?” A good question; it is the risk you chose.' },
            {
              do: 'Show the chart',
              ask: 'Tomas squints at the chart: “Is that thousands or millions?” What do you fix?',
              replies: ['Nothing; he should know', 'Label the units on the axis', 'Remove the chart'],
              right: 1,
              why: 'A chart must stand alone. Units on the axis answer the question before anyone has to ask.',
            },
            { do: 'Take his questions', see: 'He asks when the big debt falls due. You point to the Debt note’s maturity table: 2027. You add it to the memo’s risk line.' },
          ],
          record: 'Write the one question your real reader asked that you had not expected, and how you answered.',
          after: 'Every question a reader asks is a line your memo could make clearer. Now go show the real one.',
        },
      },
      { pause: 'Any questions so far? Ask about the memo, the résumé line, or which class to take next.' },
      {
        note: {
          prompt: 'Write your résumé line and the three sentences of your interview story: the question, the error you caught, and the finding.',
          example: 'I asked whether Northgate could afford its payouts. A tie-out caught a units slip in my lease tab. I found payouts used 89% of free cash flow, leaving little for its 2027 debt.',
        },
      },
      { say: 'That completes Intermediate Accounting II. You can read how any company is financed, from its own filings. Keep reading them; it only gets easier.' },
    ],
    recap: [
      'The memo leads with a one-sentence headline, then six measures, three findings, one risk, and sources.',
      'One clear chart with labeled units; a line saying it is not investment advice.',
      'Show it to one real person in five minutes and use their questions to improve it.',
      'Name it on a résumé as action, source, tools and result; tell the error you caught in interviews.',
    ],
    words: [
      { term: 'headline finding', means: 'the single most important result, said in one sentence first' },
      { term: 'walk-through', means: 'a short guided presentation of your work to another person' },
      { term: 'FAR', means: 'Financial Accounting and Reporting, a section of the U.S. CPA exam' },
      { term: 'CPA', means: 'Certified Public Accountant, a license granted by each U.S. state' },
      { term: 'résumé line', means: 'one or two lines naming a piece of work by action, tools and result' },
    ],
    homework: {
      deed: 'Project step 4: finish the memo, add the chart and show it to one person',
      how: '1. Write the two-page memo in the five-part shape, with the headline first. 2. Add one chart with labeled axes and units. 3. Add the line: for learning, not investment advice. 4. Show it to one person in five minutes and write down their questions. 5. Write your résumé line and interview story. Save the memo, the workbook and the notes together.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bond with a stated rate of 4% is issued when the market rate for similar bonds is 6%. How does it sell?',
    replies: ['At a premium', 'At face value', 'At a discount', 'It is not sold'],
    right: 2,
    why: 'Buyers require 6%, so they pay less than face for a bond that pays only 4%. Stated below market means a discount.',
  },
  {
    ask: '$200,000 face, 5% stated, paid semiannually. What is each cash interest payment?',
    replies: ['$10,000', '$5,000', '$2,500', '$20,000'],
    right: 1,
    why: 'Cash interest = face × stated rate × time = 200,000 × 5% × ½ = $5,000 per six months. Market rate plays no part.',
  },
  {
    ask: 'A bond sold at a discount has carrying value $95,000 and a market rate of 4% per period. What is interest expense for the period?',
    replies: ['$3,800', '$4,000', '$5,000', '$3,000'],
    right: 0,
    why: 'Interest expense = carrying value × market rate = 95,000 × 4% = $3,800. Cash interest uses face value and the stated rate instead.',
  },
  {
    ask: 'A company signs a 3-year lease with yearly payments of $10,000 at 6%. The payments’ present value is $26,730. What does the lessee record at the start?',
    replies: ['Rent expense of $30,000', 'A right-of-use asset and a lease liability of $26,730', 'Nothing until the first payment', 'An asset of $30,000 and a liability of $26,730'],
    right: 1,
    why: 'Under ASC 842 both start at the present value of the payments. The $3,270 of interest is recognized over the lease term.',
  },
  {
    ask: 'Book income is $100,000. Tax depreciation exceeds book depreciation by $20,000. At 21%, how much tax is currently payable?',
    replies: ['$21,000', '$20,800', '$4,200', '$16,800'],
    right: 3,
    why: 'Taxable income is 100,000 − 20,000 = $80,000. Tax at 21% is $16,800 now. The remaining $4,200 of expense is deferred.',
  },
  {
    ask: 'Which item creates a permanent difference between book income and taxable income?',
    replies: ['Faster depreciation on the tax return', 'Warranty expense deductible only when paid', 'Interest earned on tax-exempt municipal bonds', 'Prepaid rent deducted on a different schedule'],
    right: 2,
    why: 'Municipal bond interest is never taxed, so the gap never reverses and no deferred tax arises. The other items only change timing.',
  },
  {
    ask: 'A firm sells 8,000 shares of $5 par common stock for $12 each. How much is credited to Additional Paid-In Capital?',
    replies: ['$56,000', '$96,000', '$40,000', '$16,000'],
    right: 0,
    why: 'Cash is 8,000 × 12 = $96,000. Par is 8,000 × 5 = $40,000. The rest, $56,000, is APIC.',
  },
  {
    ask: 'Beginning retained earnings $150,000; net income $60,000; dividends declared $25,000. What is the ending balance?',
    replies: ['$235,000', '$215,000', '$185,000', '$210,000'],
    right: 2,
    why: 'Ending = beginning + net income − dividends declared = 150,000 + 60,000 − 25,000 = $185,000. Dividends reduce retained earnings; they are not an expense.',
  },
  {
    ask: 'Net income is $240,000, preferred dividends are $40,000 and weighted-average common shares are 100,000. What is basic EPS?',
    replies: ['$2.40', '$2.00', '$1.60', '$2.80'],
    right: 1,
    why: 'Earnings for common holders = 240,000 − 40,000 = $200,000. EPS = 200,000 ÷ 100,000 = $2.00. Subtracting preferred dividends first is the key step.',
  },
  {
    ask: 'In the indirect method, how is an increase in inventory of $7,000 treated when finding operating cash flow?',
    replies: ['It is added to net income', 'It is ignored', 'It is reported in the investing section', 'It is subtracted from net income'],
    right: 3,
    why: 'More cash tied up in unsold stock means less cash. Subtract $7,000 from net income. A decrease in inventory would be added.',
  },
  // ── units 2–4 ──
  {
    ask: 'A bond was issued at a premium. What happens to its carrying value over its life?',
    replies: ['It falls toward face value', 'It rises toward face value', 'It stays at the issue price', 'It falls to zero'],
    right: 0,
    why: 'Each period expense is below the cash interest, and the difference reduces the premium. Carrying value declines to face value at maturity.',
  },
  {
    ask: 'A bond with $100,000 face has a carrying value of $96,370. The issuer calls it at 102. What is recorded?',
    replies: ['A gain of $5,630', 'A loss of $5,630', 'A loss of $2,000', 'No gain or loss'],
    right: 1,
    why: 'It pays $102,000 to settle a debt carried at $96,370. Paying more than carrying value is a loss: $5,630.',
  },
  {
    ask: 'For the same lease, how does total expense over its whole life compare under finance and operating treatment?',
    replies: ['Finance is always higher', 'Operating is always higher', 'Equal in total; finance is higher in the early years', 'They cannot be compared'],
    right: 2,
    why: 'Both total the lease payments. A finance lease front-loads cost because interest is highest early; an operating lease shows one even cost.',
  },
  {
    ask: 'Options for 10,000 shares have an exercise price of $20. The average market price was $25. How many incremental shares go into diluted EPS?',
    replies: ['10,000', '8,000', 'None', '2,000'],
    right: 3,
    why: 'Exercise cash of $200,000 buys back 8,000 shares at $25 (treasury stock method). Incremental shares = 10,000 − 8,000 = 2,000.',
  },
  {
    ask: 'Retained earnings went from $200,000 to $245,000 with net income of $70,000. Dividends payable rose from $5,000 to $8,000. How much was paid in dividends?',
    replies: ['$25,000', '$22,000', '$28,000', '$70,000'],
    right: 1,
    why: 'Declared = 200,000 + 70,000 − 245,000 = $25,000. Paid = 5,000 + 25,000 − 8,000 = $22,000, a financing outflow.',
  },
  {
    ask: 'A loan requires debt to EBITDA of 3.0 or less. Debt is $600,000 and EBITDA is $210,000. How much more could the company borrow and still pass?',
    replies: ['None, it already fails', '$210,000', '$60,000', '$30,000'],
    right: 3,
    why: 'The most debt allowed is 3.0 × 210,000 = $630,000. Headroom = 630,000 − 600,000 = $30,000.',
  },
  {
    ask: 'A café rents a fair kiosk for nine months with no renewal or purchase option. How may it treat the lease under ASC 842?',
    replies: ['Keep it off the balance sheet as a short-term lease', 'Record it as a finance lease', 'Treat it as an embedded lease', 'Record it as a purchase of the kiosk'],
    right: 0,
    why: 'A lease of 12 months or less can be kept off the balance sheet by election; the rent is simply expensed.',
  },
  {
    ask: 'A company’s total income tax expense is $103,950 on income before tax of $500,000. What is its effective tax rate?',
    replies: ['21.00%', '19.61%', '20.79%', '23.00%'],
    right: 2,
    why: 'Effective rate = tax expense ÷ income before tax = 103,950 ÷ 500,000 = 20.79%. The rate reconciliation explains the gap from 21%.',
  },
  {
    ask: 'After a share buyback, a company’s EPS rises though its business is unchanged. What is the main reason?',
    replies: ['It earned more from operations', 'The buyback is recorded as revenue', 'Treasury stock is counted as an asset', 'The profit is divided among fewer shares'],
    right: 3,
    why: 'A buyback cuts the share count, so the same or slightly lower profit is split fewer ways. It does not by itself make the company more valuable.',
  },
  {
    ask: 'In a 10-K, where would you find a company’s debt maturities by year and its lease maturity table?',
    replies: ['In the notes to the financial statements', 'On the cover page', 'In the auditor’s signature block', 'In the list of risk factors only'],
    right: 0,
    why: 'Item 8’s notes hold the detail: the Debt note lists principal due by year, and the Leases note gives payments by year less imputed interest.',
  },
];
