// ACCT 202 — Intermediate Accounting II. Professor Imelda Strzelecki, the Balance
// Room, in the Counting House. Four lessons and the final test; the shape is written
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
];
