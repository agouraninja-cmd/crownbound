// FIN 201 — Principles of Finance. Professor Kwabena Asamoah, the Trading Floor, in
// the Goldmark Exchange. Four lessons and the final test; the shape is written at
// the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'fin201-1',
    title: 'The time value of money',
    minutes: 13,
    goals: [
      'Move a sum forward and back in time with compound interest',
      'Compare rates that compound at different speeds',
      'Value a stream of equal payments, such as a loan',
    ],
    steps: [
      {
        say: "Welcome to Principles of Finance. I traded bonds for years, and everything I did came from one idea. A dollar today is worth more than a dollar later.",
        board: {
          title: 'The Time Value of Money',
          lines: [
            'A dollar today beats a dollar next year',
            'Why: you can invest it, prices rise, the future is uncertain',
            'Finance prices that gap with an interest rate',
            'Two moves: forward in time, and back',
          ],
        },
      },
      { say: "Offer me $1,000 today or $1,000 in five years and I take today's, every time. I can put it in a savings account and let it earn." },
      { say: 'Interest on interest is the engine. Year one you earn on your $1,000. Year two you earn on the $1,000 and on year one\'s interest. That is compounding.' },
      {
        say: 'Here is the forward move. Future value is what money today grows into. Copy the formula and the example.',
        board: {
          title: 'Future value',
          lines: [
            'FV = PV × (1 + r)^n',
            'PV $1,000, r = 5% a year, n = 10 years',
            'Year 1: 1,050.00    Year 2: 1,102.50    Year 3: 1,157.63',
            'FV = 1,000 × 1.05^10 = $1,628.89',
          ],
        },
      },
      { say: 'Check the idea against simple interest. Simple interest would add $50 a year, so $1,500 after ten. Compounding gave $128.89 more.' },
      {
        check: {
          ask: 'You put $5,000 in an account paying 4% a year, compounded yearly. What is it worth after 2 years?',
          replies: ['$5,400.00', '$5,408.00', '$5,200.00', '$5,416.00'],
          right: 1,
          why: '5,000 × 1.04 = 5,200 after year one. 5,200 × 1.04 = 5,408 after year two. The $5,400 answer forgets that year two\'s interest also earns interest.',
        },
      },
      {
        say: 'Now backward. Present value is what a future sum is worth today. You divide by the growth factor instead of multiplying.',
        board: {
          title: 'Present value',
          lines: [
            'PV = FV ÷ (1 + r)^n',
            'FV $10,000 in 5 years, discount rate r = 8%',
            'PV = 10,000 ÷ 1.08^5 = 10,000 ÷ 1.4693',
            'PV = $6,805.83',
          ],
        },
      },
      { say: 'The rate here is called the discount rate. Higher rate, smaller present value. A far-off dollar is worth little when money can earn a lot.' },
      {
        say: 'A shortcut for doubling time: the rule of 72. Divide 72 by the rate in percent. At 8%, money doubles in about 9 years. Exactly, 1.08^9 is 1.999.',
      },
      { say: 'It is a rough check, not exact, and works best for rates between 6% and 10%. At 6% it says 12 years.' },
      {
        lab: {
          title: 'The compounding ladder',
          at: 0,
          intro: 'Come over to the demonstration table. I have two ladders of brass coin stacks. Each starts at $1,000. Let us climb thirty years.',
          steps: [
            { do: 'Climb the 5% ladder to year 30', see: 'The stack for 5% reaches $4,321.94. About half of its growth comes in the last ten years.' },
            { do: 'Climb the 10% ladder to year 30', see: 'The stack for 10% reaches $17,449.40, more than four times the first one. Odalys glances over: "That is why I watch every point."' },
            {
              do: 'Predict the 6% ladder\'s doubling time',
              ask: 'Using the rule of 72, about how long for $1,000 at 6% to double?',
              replies: ['6 years', '12 years', '18 years'],
              right: 1,
              why: '72 ÷ 6 = 12. Check: 1.06^12 is about 2.01, so the stack has just doubled.',
            },
            {
              do: 'Compare the two ladders',
              ask: 'The 10% rate is twice the 5% rate. Is the final stack twice as high?',
              replies: ['Yes, double', 'Less than double', 'Far more than double'],
              right: 2,
              why: 'Rate works through an exponent. 17,449 is about four times 4,322. Small differences in return become large differences over decades.',
            },
          ],
          record: 'In your own words: why does a small difference in rate matter so much over thirty years?',
          after: 'That is the case for starting early and for watching fees. Both change the rate you keep.',
        },
      },
      {
        say: 'Rates are quoted per year but may compound faster. A 12% rate compounded monthly pays 1% a month. The effective annual rate is what you really earn.',
        board: {
          title: 'Effective annual rate (EAR)',
          lines: [
            'EAR = (1 + r/m)^m − 1,  m = periods a year',
            '12% compounded monthly:',
            'EAR = 1.01^12 − 1 = 0.1268 = 12.68%',
            'Same nominal rate, more frequent compounding, more earned',
          ],
        },
      },
      {
        check: {
          ask: 'A card charges 18% a year, compounded monthly. Which is closest to the rate you really pay in a year?',
          replies: ['18.00%', '19.56%', '21.00%'],
          right: 1,
          why: 'Monthly rate 1.5%. 1.015^12 = 1.1956, so the EAR is 19.56%. It always beats the quoted rate when compounding is more often than yearly.',
        },
      },
      {
        say: 'A stream of equal payments is an annuity. Loans, leases and pensions are annuities. Each payment is discounted, and the sum has a short formula.',
        board: {
          title: 'Present value of an annuity',
          lines: [
            'PV = PMT × [1 − (1 + r)^−n] ÷ r',
            '$1,000 a year for 5 years, r = 6%, paid at each year end',
            'Factor = (1 − 1.06^−5) ÷ 0.06 = 4.2124',
            'PV = $4,212.36',
          ],
        },
      },
      { say: 'Why not $5,000? Because each payment is discounted by how long you wait. The first is worth $943, the last only $747.' },
      {
        say: 'A loan is an annuity run backward. The bank hands over the present value, and your payments are the annuity. Solve the same formula for PMT.',
        board: {
          title: 'The loan payment',
          lines: [
            'PMT = PV × r ÷ [1 − (1 + r)^−n]',
            'Loan $10,000, 6% a year, monthly, 36 months',
            'Monthly rate r = 0.06 ÷ 12 = 0.005',
            'PMT = 10,000 × 0.005 ÷ (1 − 1.005^−36) = $304.22',
          ],
        },
      },
      {
        check: {
          ask: 'You borrow $10,000 and repay it in 36 equal monthly payments of $304.22. Which is closest to the total you pay back?',
          replies: ['$10,000', '$10,600', '$10,950', '$11,800'],
          right: 2,
          why: '36 × 304.22 = $10,951.92. You repay the $10,000 plus about $952 of interest, because the balance you owe shrinks with every payment.',
        },
      },
      { pause: 'Any questions so far? Compounding and discounting are the base of everything next, so ask now.' },
      {
        solve: {
          title: 'Saving for a laptop',
          prompt: 'You deposit $2,000 today at 6% a year, compounded yearly. How much will you have in 8 years? Use `FV = PV × (1 + r)^n`.',
          answer: 3187.7,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['3187.70', '3,187.70'],
          hints: [
            'The growth factor is 1.06. You multiply by it once for each year.',
            'Compute 1.06^8, about 1.5938, then multiply by 2,000.',
          ],
          solution: 'FV = 2,000 × 1.06^8. 1.06^8 = 1.59385. 2,000 × 1.59385 = $3,187.70.',
          after: 'Right. $1,187.70 of that is interest, and most of it came from interest on interest.',
        },
      },
      {
        solve: {
          title: 'A promise in three years',
          prompt: 'A friend promises you $5,000 in 3 years. If you could earn 10% a year elsewhere, what is that promise worth today?',
          answer: 3756.57,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['3756.57', '3,756.57'],
          hints: [
            'Discount, do not compound: divide by 1.10, once for each year.',
            'PV = 5,000 ÷ 1.10^3. And 1.10^3 = 1.331.',
          ],
          solution: 'PV = 5,000 ÷ 1.10^3 = 5,000 ÷ 1.331 = $3,756.57.',
          after: 'So you would trade the promise for about $3,757 today and break even.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between future value and present value, and and how does the rate work in each?',
          example: 'Future value grows money forward with (1 + r)^n. Present value shrinks a future sum back by dividing. The same rate does both jobs.',
        },
      },
      { say: 'Everything in this class, bonds, stocks, projects, is a present value. Next time we price a bond and a share of stock that way.' },
    ],
    recap: [
      'Future value is PV × (1 + r)^n, and present value is FV ÷ (1 + r)^n. They undo each other.',
      'Compounding more often than yearly raises the effective annual rate above the quoted one.',
      'An annuity is a stream of equal payments, and loans are annuities. PV = PMT × [1 − (1 + r)^−n] ÷ r.',
      'A small difference in rate becomes a large difference over many years.',
    ],
    words: [
      { term: 'present value (PV)', means: 'What a future sum is worth today' },
      { term: 'future value (FV)', means: 'What a sum today grows into after compounding' },
      { term: 'discount rate', means: 'The rate used to bring future money back to today' },
      { term: 'compounding', means: 'Earning interest on interest' },
      { term: 'effective annual rate (EAR)', means: 'The true yearly return after compounding is counted' },
      { term: 'annuity', means: 'A stream of equal payments at regular intervals' },
    ],
    homework: {
      deed: 'Find the true yearly cost or yield of one real account or loan',
      how: 'Pick one real thing: a savings account, a credit card, or a loan. Find its quoted annual rate and how often it compounds. Compute the effective annual rate with (1 + r/m)^m − 1. Then compute what $1,000 would be after 10 years at that rate.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'fin201-2',
    title: 'Valuing bonds and stocks',
    minutes: 13,
    goals: [
      'Price a bond as the present value of its coupons and face value',
      'Explain why bond prices fall when interest rates rise',
      'Value a growing-dividend stock with the constant-growth formula',
    ],
    steps: [
      {
        say: "Last time we moved money through time. Today we price two real things with it: a bond and a share of stock. Same tool, different cash flows.",
        board: {
          title: 'Valuing bonds and stocks',
          lines: [
            'Value = present value of the cash it will pay you',
            'A bond: coupons plus the face value, all known',
            'A stock: dividends, forever, and uncertain',
            'Discount each at the rate the market demands',
          ],
        },
      },
      { say: 'A bond is a loan you buy. The company or government borrows. You get paid interest, called coupons, and your money back at the end.' },
      { say: 'So a bond is just a list of known payments. We already know how to value a list of payments: discount each one.' },
      {
        say: 'Three terms. Face value, or par, is repaid at maturity, usually $1,000. The coupon is the yearly interest. The yield is what the market requires.',
        board: {
          title: 'Bond terms',
          lines: [
            'Face value (par): $1,000, repaid at maturity',
            'Coupon rate 5%  →  coupon $50 a year',
            'Yield: what investors demand today',
            'Price = PV of coupons + PV of face value',
          ],
        },
      },
      {
        say: 'Example. A 3-year bond, 5% coupon, face value $1,000. The market yield is 6%. Discount each payment by 6%. Copy the steps.',
        board: {
          title: 'Pricing a bond',
          lines: [
            'Year 1: 50 ÷ 1.06 = 47.17',
            'Year 2: 50 ÷ 1.06^2 = 44.50',
            'Year 3: 1,050 ÷ 1.06^3 = 881.60   (coupon + face value)',
            'Price = $973.27, a discount to $1,000',
          ],
        },
      },
      { say: 'The bond pays 5% when the market wants 6%, so buyers will only pay less than par. The price adjusts until the bond yields 6% to its new owner.' },
      { say: 'Coupon equal to yield means price equals par. Coupon below yield, a discount. Coupon above yield, a premium. That one sentence prices most bonds.' },
      {
        check: {
          ask: 'A bond pays a 4% coupon. Market yields for similar bonds are now 6%. How does the bond trade?',
          replies: ['At a premium, above par', 'At par', 'At a discount, below par'],
          right: 2,
          why: 'It pays less than the market wants, so its price must fall below par until its return to a new buyer reaches 6%. Coupon above yield: premium. Coupon equals yield: par.',
        },
      },
      {
        lab: {
          title: 'Rates up, price down',
          at: 1,
          intro: 'Come over to the price board. Odalys has posted a 3-year 5% bond and a 10-year 5% bond. Watch what a rate move does to each.',
          steps: [
            { do: 'Read both quotes at a 5% market yield', see: 'Both sit at 100.00, par, because the coupon matches the yield. Odalys: "A bond is quoted as a percent of par. 100 means $1,000."' },
            { do: 'Move the market yield up to 6%', see: 'The 3-year bond drops to about 97.3, or $973. The 10-year bond drops to about 92.6, or $926. Both fall.' },
            {
              do: 'Compare the drops',
              ask: 'Both bonds have the same coupon. Why did the 10-year fall more?',
              replies: ['Its coupon is smaller', 'Its payments are farther away, so the higher rate bites longer', 'It has a higher risk of default'],
              right: 1,
              why: 'Discounting at a higher rate hits distant payments hardest. Longer maturity means more sensitivity to rates, called interest-rate risk.',
            },
            {
              do: 'Move the market yield down to 4%',
              ask: 'What happens to the 3-year bond\'s price?',
              replies: ['It rises above par', 'It stays at par', 'It falls below par'],
              right: 0,
              why: 'Yield below the coupon puts the price above par. At 4% the 3-year bond is worth $1,027.75.',
            },
          ],
          record: 'In your own words: why do prices and yields move in opposite directions?',
          after: 'Prices and yields are two ways of saying one thing. That see-saw is the core of the bond market.',
        },
      },
      {
        say: 'Now a stock. A share has no maturity. Its value is the present value of all its future dividends, forever. That has a neat formula.',
        board: {
          title: 'Constant-growth stock value',
          lines: [
            'P0 = D1 ÷ (r − g)',
            'D1 = next year\'s dividend, r = required return, g = growth',
            'Needs r > g, forever',
            'D0 = $2.00, g = 4%, r = 9%:  D1 = 2.00 × 1.04 = $2.08',
          ],
        },
      },
      {
        say: 'Finish the example. P0 = 2.08 divided by 0.09 minus 0.04, which is 0.05. That gives $41.60. That is what the dividends are worth today.',
        board: {
          title: 'Result',
          lines: [
            'P0 = 2.08 ÷ 0.05 = $41.60',
            'Dividend yield = D1 ÷ P0 = 5%',
            'Plus growth 4% = required return 9%',
            'Return = dividend yield + growth',
          ],
        },
      },
      { say: 'The model is a back-of-envelope tool. It is very sensitive to g and r. A one-point change in the gap moves the price a lot, so treat it as a range.' },
      { say: 'Notice the dividend yield, D1 over price, is 5%. Add the 4% growth and you get the 9% return the owner requires. A stock pays you in two ways.' },
      {
        check: {
          ask: 'A stock will pay $1.50 next year. Dividends grow 3% a year forever. You require 9%. What is the value?',
          replies: ['$16.67', '$25.00', '$50.00', '$12.50'],
          right: 1,
          why: 'P = D1 ÷ (r − g) = 1.50 ÷ (0.09 − 0.03) = 1.50 ÷ 0.06 = $25.00. The $16.67 answer divides by r alone and ignores growth.',
        },
      },
      {
        check: {
          ask: 'Investors suddenly demand a higher return on a stock. Dividends and growth stay the same. What happens to its price?',
          replies: ['It rises', 'It falls', 'It stays the same'],
          right: 1,
          why: 'A bigger r makes the denominator r − g larger, and cash flows are discounted harder. Price falls. That is the stock version of the bond see-saw.',
        },
      },
      { pause: 'Questions? Odalys says the formula looks easy until you try to guess g. That is the real work.' },
      {
        solve: {
          title: 'Price a 2-year bond',
          prompt: 'A bond has a face value of $1,000, pays a 4% annual coupon, and matures in 2 years. The market yield is 5%. What is its price?',
          answer: 981.41,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['981.41', '$981.41'],
          hints: [
            'The coupon is 4% of 1,000, which is $40 a year. The last payment is 40 + 1,000.',
            'PV = 40 ÷ 1.05 + 1,040 ÷ 1.05^2. That is 38.10 plus 943.31.',
          ],
          solution: 'Year 1: 40 ÷ 1.05 = 38.10. Year 2: 1,040 ÷ 1.05^2 = 1,040 ÷ 1.1025 = 943.31. Price = $981.41, below par because the coupon is below the yield.',
          after: 'Correct. A discount, as the coupon was under the yield.',
        },
      },
      {
        solve: {
          title: 'Price a growing stock',
          prompt: 'A company just paid a dividend `D0` of $3.00. Dividends are expected to grow 5% a year forever. Investors require 10%. What is the stock worth?',
          answer: 63,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Careful: the formula uses next year\'s dividend D1, not D0.',
            'D1 = 3.00 × 1.05 = 3.15. Then divide by (0.10 − 0.05).',
          ],
          solution: 'D1 = 3.00 × 1.05 = $3.15. P0 = 3.15 ÷ (0.10 − 0.05) = 3.15 ÷ 0.05 = $63.00.',
          after: 'Yes, $63. Forgetting to grow D0 once is the classic slip.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a bond\'s price falls when market interest rates rise.',
          look: ['discount', 'present value', 'yield', 'coupon', 'fixed'],
          model: 'A bond\'s coupons and face value are fixed. When market rates rise, new bonds pay more, so buyers discount the old bond\'s fixed payments at a higher rate. The present value, and so the price, falls.',
        },
      },
      { say: 'Next, risk. I have been quietly assuming these cash flows come in. Many do not, and the market charges for that.' },
      { say: 'Winston at the order desk puts it well: the price you see is just what the crowd thinks those payments are worth today.' },
    ],
    recap: [
      'A bond\'s price is the present value of its coupons plus its face value, discounted at the market yield.',
      'Price and yield move in opposite directions, and longer bonds move more.',
      'A constant-growth stock is worth D1 ÷ (r − g), where D1 is next year\'s dividend and r must exceed g.',
      'These values are very sensitive to the rate and growth you assume.',
    ],
    words: [
      { term: 'coupon', means: 'The fixed interest a bond pays each year' },
      { term: 'face value (par)', means: 'The amount a bond repays at maturity' },
      { term: 'yield', means: 'The return the market requires on a bond' },
      { term: 'discount / premium', means: 'Trading below / above par' },
      { term: 'interest-rate risk', means: 'The risk that rising rates lower a bond\'s price' },
      { term: 'dividend growth model', means: 'Value = next dividend ÷ (required return − growth)' },
    ],
    homework: {
      deed: 'Look up a real bond or bond fund and explain its price move',
      how: 'Find one Treasury bond or a bond fund page (TreasuryDirect, or a fund company\'s site). Write down its coupon or yield, maturity or duration, and price. Then write two sentences on what should happen to its price if market rates rise one point. Check it against the fund\'s stated duration.',
      link: 'https://www.treasurydirect.gov',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'fin201-3',
    title: 'Risk, return and diversification',
    minutes: 13,
    goals: [
      'Compute an expected return and a standard deviation from scenarios',
      'Explain how diversification removes some risk but not all',
      'Use beta and the CAPM to find a required return',
    ],
    steps: [
      {
        say: "Return is only half of a deal. The other half is how much it can hurt. A good investor never looks at one without the other.",
        board: {
          title: 'Risk and Return',
          lines: [
            'Return: what you earn',
            'Risk: how much the outcome can differ from what you expect',
            'Expected return = probability-weighted average',
            'Standard deviation measures the spread',
          ],
        },
      },
      { say: 'A holding-period return is the gain plus any dividend, over what you paid. Buy at $50, collect $1 in dividends, sell at $54: (54 − 50 + 1) ÷ 50 = 10%.' },
      {
        say: 'The future is uncertain, so we list scenarios with probabilities. Expected return is the probability-weighted average. Copy the example.',
        board: {
          title: 'Expected return',
          lines: [
            'Boom, prob 30%: return +20%',
            'Normal, prob 50%: return +8%',
            'Bust, prob 20%: return −10%',
            'E(R) = 0.30×20 + 0.50×8 + 0.20×(−10) = 8%',
          ],
        },
      },
      {
        say: 'Now the spread. Take each outcome\'s distance from 8%, square it, weight it, add. That is the variance. The square root is the standard deviation.',
        board: {
          title: 'Standard deviation',
          lines: [
            'Boom: (20 − 8)^2 = 144,  × 0.30 = 43.2',
            'Normal: (8 − 8)^2 = 0,   × 0.50 = 0',
            'Bust: (−10 − 8)^2 = 324, × 0.20 = 64.8',
            'Variance = 108, so SD = √108 ≈ 10.4%',
          ],
        },
      },
      { say: 'Roughly: in a typical year the outcome lands about ten points away from the 8% average. A bigger SD means a wider range.' },
      { say: 'Standard deviation is not the only way to see risk. Losing money is what people fear. But it is the usual yardstick, and it is easy to compute.' },
      {
        check: {
          ask: 'Stock A: expected 8%, SD 10%. Stock B: expected 8%, SD 20%. Which does a risk-averse investor prefer?',
          replies: ['Stock B, higher spread means higher gain', 'Stock A, same expected return with less risk', 'Both are the same'],
          right: 1,
          why: 'Equal expected return, so the one with less spread is better. A risk-averse investor only takes extra risk if paid extra expected return.',
        },
      },
      {
        say: 'Now the free lunch of finance. Two firms: an umbrella maker and a sunscreen maker. Rain helps one, sun helps the other.',
        board: {
          title: 'The umbrella and the sunscreen',
          lines: [
            'Rainy year (50%):  umbrella +30%,  sunscreen −10%',
            'Sunny year (50%):  umbrella −10%,  sunscreen +30%',
            'Each alone: expected 10%, SD 20%',
            'Half in each: 10% every year, SD 0',
          ],
        },
      },
      {
        lab: {
          title: 'Mixing two stocks',
          at: 1,
          intro: 'Come over to the price board. Odalys has two ticker lines on it, the umbrella maker and the sunscreen maker, over ten years.',
          steps: [
            { do: 'Watch the umbrella maker alone', see: 'The line swings: up 30% in rainy years, down 10% in sunny ones. A bumpy ride.' },
            { do: 'Watch the sunscreen maker alone', see: 'It swings the opposite way. Odalys: "When one is down, the other is up. That is the whole trick."' },
            { do: 'Hold half your money in each', see: 'Your line climbs a steady 10% a year with no bumps. The risk has cancelled.' },
            {
              do: 'Test a real-world version',
              ask: 'Two stocks that both rise and fall with the economy. Does mixing them cancel risk as fully?',
              replies: ['Yes, mixing always cancels', 'No, they move together, so less risk is removed', 'No, mixing adds risk'],
              right: 1,
              why: 'The benefit depends on how differently the two move. Real stocks mostly move together, so mixing helps, but not to zero.',
            },
          ],
          record: 'Give an example of two businesses whose fortunes might move in opposite directions.',
          after: 'Real stocks are rarely perfect opposites. Still, mixing many of them cuts risk a lot.',
        },
      },
      {
        say: 'Two kinds of risk. Firm-specific risk, a strike or a failed product, washes out across many stocks. Market risk hits everything and does not.',
        board: {
          title: 'Two kinds of risk',
          lines: [
            'Firm-specific (unsystematic): diversifiable',
            'Market (systematic): recessions, rates, wars. Not diversifiable',
            'Holding 20 to 30 stocks removes much of the first kind',
            'The market pays you only for the second kind',
          ],
        },
      },
      { say: 'Why is that? If you can remove a risk for free by owning more stocks, nobody will pay you to hold it. Only the risk you cannot avoid earns a reward.' },
      { say: 'This is one of the most useful ideas in finance. Do not hold one stock for its story. The story is firm-specific risk, and nobody pays you for it.' },
      {
        say: 'We measure market risk with beta. Beta 1 moves with the market. Beta 1.5 swings half again as much. The CAPM turns beta into a required return.',
        board: {
          title: 'Beta and the CAPM',
          lines: [
            'Required return = rf + β × (market return − rf)',
            'rf = risk-free rate, e.g. a Treasury bill',
            'Market risk premium = market return − rf',
            'rf 4%, β 1.2, premium 5%:  4 + 1.2 × 5 = 10%',
          ],
        },
      },
      {
        check: {
          ask: 'A stock has beta 1.5. If the market falls 10%, about how much would you expect this stock to fall, on average?',
          replies: ['6.7%', '10%', '15%', '1.5%'],
          right: 2,
          why: 'Beta scales the market\'s move: 1.5 × 10% = 15%. A beta above 1 amplifies the market. Below 1 dampens it.',
        },
      },
      { pause: 'Any questions? Diversification and beta come back in every class in this sequence.' },
      {
        solve: {
          title: 'Expected return',
          prompt: 'A stock has a 40% chance of returning 15%, a 40% chance of returning 5%, and a 20% chance of returning −10%. What is its expected return, in percent?',
          answer: 6,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Multiply each return by its probability: 0.40 × 15, 0.40 × 5, 0.20 × (−10).',
            'That is 6 + 2 + (−2).',
          ],
          solution: 'E(R) = 0.40 × 15 + 0.40 × 5 + 0.20 × (−10) = 6 + 2 − 2 = 6%.',
          after: 'Six percent. A low-risk-looking number can hide one bad scenario.',
        },
      },
      {
        solve: {
          title: 'The required return',
          prompt: 'The risk-free rate is 3%. The market risk premium is 6%. A stock has a beta of 0.8. What return does the CAPM say investors require, in percent?',
          answer: 7.8,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'CAPM: required return = rf + β × market risk premium.',
            '3 + 0.8 × 6 = 3 + 4.8.',
          ],
          solution: 'Required return = 3% + 0.8 × 6% = 3% + 4.8% = 7.8%.',
          after: 'A low-beta stock earns less than the market, because it carries less market risk.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does the market pay you for market risk but not for firm-specific risk?',
          example: 'You can remove firm-specific risk for free by owning many stocks, so nobody pays for it. Market risk cannot be diversified away, so investors demand extra return for it.',
        },
      },
      { say: 'Hold that idea. Next, we use a required return to decide whether a company should build the factory at all.' },
    ],
    recap: [
      'Expected return is the probability-weighted average. Standard deviation measures the spread around it.',
      'Diversification cuts firm-specific risk, but not market risk. Mixing assets that do not move together helps most.',
      'Beta measures market risk. The CAPM says required return = rf + β × (market return − rf).',
      'The market pays for market risk, not for risk you could diversify away.',
    ],
    words: [
      { term: 'expected return', means: 'The probability-weighted average of possible returns' },
      { term: 'standard deviation', means: 'A measure of how spread out returns are' },
      { term: 'diversification', means: 'Spreading money over assets that do not move together' },
      { term: 'systematic risk', means: 'Market-wide risk that diversification cannot remove' },
      { term: 'beta', means: 'How strongly a stock moves with the market' },
      { term: 'CAPM', means: 'Required return = risk-free rate + beta × market premium' },
    ],
    homework: {
      deed: 'Look up the beta of three stocks and compute each required return',
      how: 'On a free site such as Yahoo Finance, find the beta of three stocks you know. Use a 4% risk-free rate and a 5% market premium, and compute each one\'s CAPM required return. Write one sentence on which stock is riskiest and why its required return is highest.',
      link: 'https://finance.yahoo.com',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'fin201-4',
    title: 'Capital budgeting: NPV and IRR',
    minutes: 14,
    goals: [
      'Compute a project\'s net present value from its cash flows',
      'Find and read a project\'s internal rate of return',
      'Choose between projects and see why NPV is the safest rule',
    ],
    steps: [
      {
        say: "Here is the question every company asks. We have money. Do we build the factory? Capital budgeting is how we answer it. The answer is a present value.",
        board: {
          title: 'Capital Budgeting',
          lines: [
            'Which projects should a company fund?',
            'Fund a project if it adds value for owners',
            'Value added = what the cash is worth today minus the cost',
            'That is net present value',
          ],
        },
      },
      { say: 'First, which cash flows count. Only the changes the project causes. Money already spent, a sunk cost, does not count.' },
      { say: 'But what the project uses up counts. If the factory sits on land you could rent out, that lost rent is a cost: an opportunity cost.' },
      {
        say: 'List the cash flows by year. Year zero is the cost. Discount the rest at the required return, such as the CAPM rate from last time.',
        board: {
          title: 'Net present value',
          lines: [
            'NPV = −Cost + CF1/(1+r) + CF2/(1+r)^2 + … + CFn/(1+r)^n',
            'NPV > 0: accept.  NPV < 0: reject.',
            'Cost $90,000; inflows 35,000, 40,000, 45,000; r = 10%',
            'PV: 31,818.18 + 33,057.85 + 33,809.17 = 98,685.20',
          ],
        },
      },
      { say: 'NPV is 98,685.20 minus 90,000, which is $8,685.20. Taking this project makes the owners richer by that much in today\'s dollars.' },
      {
        lab: {
          title: 'Building an NPV table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out the cash flows of that $90,000 project. We will test it against different required returns.',
          steps: [
            { do: 'Discount each inflow at 10%', see: 'Year 1: 31,818. Year 2: 33,058. Year 3: 33,809. They add to $98,685, more than the $90,000 cost.' },
            { do: 'Find the NPV at 10%', see: 'NPV = +$8,685. The project beats a 10% alternative by that much.' },
            { do: 'Raise the required return to 15%', see: 'The present values shrink to 30,435, 30,246 and 29,588. Total $90,269. NPV = +$269, almost zero.' },
            {
              do: 'Raise it to 20%',
              ask: 'At 20% the PVs total $82,986 against a $90,000 cost. What is the verdict?',
              replies: ['Accept: inflows are positive', 'Reject: NPV is about −$7,014', 'Not enough information'],
              right: 1,
              why: '82,986 − 90,000 = −7,014. At a 20% required return the project destroys value. The same project is good or bad depending on the rate.',
            },
          ],
          record: 'In your own words: what happened to the NPV as the required return rose, and why?',
          after: 'The rate where NPV hits zero is the project\'s own return. We call it the IRR.',
        },
      },
      {
        say: 'The internal rate of return is the rate that makes NPV exactly zero. Here it is about 15.2%. Accept if the IRR beats your required return.',
        board: {
          title: 'Internal rate of return',
          lines: [
            'IRR: the rate that makes NPV = 0',
            'Our project: NPV +269 at 15%, −43 at 15.2%, so IRR ≈ 15.17%',
            'Accept if IRR > required return (10%)',
            'Simple case: invest 1,000, get 1,210 in 2 years: IRR = 10%',
          ],
        },
      },
      { say: 'You rarely solve IRR by hand. A spreadsheet has an IRR function, and so does a financial calculator. Or try rates, as we just did.' },
      {
        check: {
          ask: 'A project costs $5,000 and pays $5,500 in one year. The required return is 8%. What do the IRR and NPV say?',
          replies: ['IRR 10% is above 8%, NPV positive: accept', 'IRR 10% is above 8%, NPV negative: reject', 'IRR 8%, NPV zero: reject'],
          right: 0,
          why: 'IRR = 5,500/5,000 − 1 = 10%. NPV = 5,500/1.08 − 5,000 = $92.59. Beating the required return means a positive NPV. The two agree here.',
        },
      },
      {
        say: 'A third rule people love is payback: how long until you get your money back. Here, 75,000 comes back in two years and 15,000 more in year three.',
        board: {
          title: 'Payback, and its flaws',
          lines: [
            'Payback: years until the cost is recovered',
            'Here: 35,000 + 40,000 = 75,000, then 15,000 of 45,000',
            'Payback ≈ 2.33 years',
            'Ignores the time value and any cash after payback',
          ],
        },
      },
      { say: 'Payback is easy and shows how fast you are exposed. But it cannot tell good from bad. Use it as a side note, never as the decision.' },
      {
        say: 'When NPV and IRR disagree, trust NPV. It happens when you must pick one of two projects of different size, or when cash flows change sign twice.',
        board: {
          title: 'Choosing between projects',
          lines: [
            'Mutually exclusive: pick the one with the higher NPV',
            'A: invest 100, get 130 in a year: IRR 30%, NPV +18 at 10%',
            'B: invest 1,000, get 1,150: IRR 15%, NPV +45 at 10%',
            'IRR picks A. NPV picks B, which makes owners richer',
            'NPV is in dollars of value created',
          ],
        },
      },
      {
        check: {
          ask: 'Mutually exclusive projects: X has NPV $40,000 and IRR 12%. Y has NPV $55,000 and IRR 10%. Required return 8%. Which one?',
          replies: ['X, higher IRR', 'Y, higher NPV', 'Neither'],
          right: 1,
          why: 'Both clear 8%. When you can only pick one, take the one that adds the most value in dollars: Y, at $55,000. Higher IRR on a smaller project is not more wealth.',
        },
      },
      { pause: 'Any questions? This is the tool you will use again in corporate finance, so ask.' },
      {
        solve: {
          title: 'A new oven line',
          prompt: 'A bakery spends $60,000 on equipment. It brings in $25,000, $30,000 and $35,000 over the next three years. The required return is 10%. What is the NPV, in dollars?',
          answer: 13816.68,
          tolerance: 20,
          unit: 'dollars',
          accept: ['13816.68', '13,816.68'],
          hints: [
            'Discount each inflow: 25,000 ÷ 1.10, 30,000 ÷ 1.10^2, 35,000 ÷ 1.10^3.',
            'About 22,727 + 24,793 + 26,296 = 73,817. Then subtract the $60,000 cost.',
          ],
          solution: 'PVs: 25,000/1.10 = 22,727.27; 30,000/1.21 = 24,793.39; 35,000/1.331 = 26,296.02. Sum = 73,816.68. NPV = 73,816.68 − 60,000 = $13,816.68. Positive, so accept.',
          after: 'About $13,800 of value created. The bakery should buy it.',
        },
      },
      {
        solve: {
          title: 'The return on a deal',
          prompt: 'You invest $5,000 today and receive one payment of $5,832 in exactly 2 years. What is the IRR, in percent per year?',
          answer: 8,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'One payment, so solve 5,000 × (1 + IRR)^2 = 5,832.',
            '5,832 ÷ 5,000 = 1.1664. Take the square root.',
          ],
          solution: '5,832 ÷ 5,000 = 1.1664. The square root of 1.1664 is 1.08. So IRR = 8% a year.',
          after: 'Eight percent. Compare it with your required return and you have a decision.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether to fund a project, and why is NPV safer than payback?',
          look: ['NPV', 'present value', 'discount', 'positive', 'time value'],
          model: 'Discount the project\'s incremental cash flows at the required return and subtract the cost. Fund it if NPV is positive. NPV counts all cash and the time value of money, but payback ignores both.',
        },
      },
      { say: 'Odalys likes to say a project is a bond you write for yourself: pay a cost now, collect cash later. NPV simply prices that bond.' },
      { say: 'That closes the foundations. In Investments you price assets in the market. In Corporate Finance you use this same NPV to run a firm.' },
    ],
    recap: [
      'NPV = the present value of a project\'s incremental cash flows minus its cost. Accept when it is positive.',
      'IRR is the rate that makes NPV zero. Accept when it beats the required return.',
      'Payback is easy but ignores the time value of money and later cash flows.',
      'When projects are mutually exclusive and NPV and IRR disagree, choose the higher NPV.',
    ],
    words: [
      { term: 'net present value (NPV)', means: 'The present value of inflows minus the cost' },
      { term: 'internal rate of return (IRR)', means: 'The discount rate that makes a project\'s NPV zero' },
      { term: 'incremental cash flow', means: 'Cash that changes because of the project' },
      { term: 'sunk cost', means: 'Money already spent that cannot be recovered; ignore it' },
      { term: 'payback period', means: 'How long until a project\'s cost is recovered' },
      { term: 'mutually exclusive', means: 'Projects where choosing one rules out the other' },
    ],
    homework: {
      deed: 'Run an NPV on a real decision from your own life',
      how: 'Pick a real choice with a cost now and benefits later: a course, a certification, a bike you would commute on, a used car. Estimate the cost and the yearly benefit for 3 to 5 years. Pick a discount rate, compute the NPV in a spreadsheet, and write whether you would do it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You invest $1,000 at 10% a year, compounded yearly. About how much do you have after 3 years?',
    replies: ['$1,331.00', '$1,300.00', '$1,100.00', '$1,210.00'],
    right: 0,
    why: '1,000 × 1.10^3 = 1,331. The $1,300 answer is simple interest and misses interest on interest.',
  },
  {
    ask: 'A bank advertises 6% a year, compounded monthly. Compared with the quoted 6%, the effective annual rate is...',
    replies: ['lower than 6%', 'a little higher than 6%', 'exactly 6%', 'twice 6%'],
    right: 1,
    why: 'Monthly compounding pays interest on interest within the year: 1.005^12 − 1 = 6.17%. More frequent compounding always raises the effective rate.',
  },
  {
    ask: 'A bond with a 3% coupon is trading at par. Market yields for similar bonds then rise to 5%. What happens to its price?',
    replies: ['It rises above par', 'It stays at par', 'It falls below par', 'It becomes zero'],
    right: 2,
    why: 'Its fixed payments are now less attractive. Buyers discount them at 5%, so the price drops below par. Price and yield move in opposite directions.',
  },
  {
    ask: 'Which bond is most sensitive to a rise in interest rates?',
    replies: ['A 2-year bond with a 6% coupon', 'A 2-year bond with a 1% coupon', 'They are all equally sensitive', 'A 20-year bond with a 6% coupon'],
    right: 3,
    why: 'Payments farther in the future are hit hardest by a higher discount rate, so longer maturity means more interest-rate risk.',
  },
  {
    ask: 'A stock will pay $2.40 next year. Dividends should grow 4% a year forever, and the required return is 10%. What is the stock worth?',
    replies: ['$24.00', '$40.00', '$60.00', '$16.00'],
    right: 1,
    why: 'P = D1 ÷ (r − g) = 2.40 ÷ (0.10 − 0.04) = 2.40 ÷ 0.06 = $40. The $24 answer divides by r and ignores growth.',
  },
  {
    ask: 'Which statement about diversification is true?',
    replies: ['It removes all risk if you own enough stocks', 'It raises expected return', 'It only works for bonds', 'It reduces firm-specific risk but not market risk'],
    right: 3,
    why: 'Owning many assets cancels risks that are specific to single firms. Recessions and rate moves hit everything, so market risk remains.',
  },
  {
    ask: 'The risk-free rate is 4%, the market premium is 5%, and a stock has a beta of 1.4. The CAPM required return is...',
    replies: ['11.0%', '9.0%', '10.0%', '7.0%'],
    right: 0,
    why: '4% + 1.4 × 5% = 4% + 7% = 11%. A beta above 1 earns more than the market, because it carries more market risk.',
  },
  {
    ask: 'A project costs $10,000 and returns $6,000 in each of the next two years. The required return is 10%. Its NPV is closest to...',
    replies: ['$0', '$2,000', '$413', '$1,000'],
    right: 2,
    why: '6,000/1.10 + 6,000/1.21 = 5,454.55 + 4,958.68 = 10,413.23. Minus 10,000 gives about $413. The $2,000 answer ignores discounting.',
  },
  {
    ask: 'You must choose one of two projects. A has a higher IRR but a smaller NPV than B. All clear the required return. Which do you pick?',
    replies: ['A, because IRR is a percent', 'Whichever pays back first', 'Neither', 'B, because it adds the most value in dollars'],
    right: 3,
    why: 'NPV measures the dollars of value created. When projects are mutually exclusive, take the larger NPV.',
  },
  {
    ask: 'Why is payback period a weak rule for deciding whether to fund a project?',
    replies: ['It ignores the time value of money and cash after payback', 'It is too hard to compute', 'It uses discount rates that are too high', 'It always rejects good projects'],
    right: 0,
    why: 'Payback treats a dollar in year 3 like a dollar today and ignores everything after the cost is recovered, so it can reject good long projects and accept poor quick ones.',
  },
];
