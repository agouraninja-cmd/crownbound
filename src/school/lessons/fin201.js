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
            { do: 'Hold half your money in each', see: 'Your line climbs a steady 10% a year with no bumps. The risk has canceled.' },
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'fin201-5',
    title: 'Solving for the rate, the time and the deposit',
    minutes: 13,
    goals: [
      'Solve a time-value problem for the missing rate, time or deposit',
      'Match the rate to the period before you calculate',
      'Catch the common setup mistakes before they reach the answer',
    ],
    steps: [
      {
        say: "Welcome to practice. In unit one you solved for one missing number. Real life hides a different piece each time: the rate, the time or the deposit.",
        board: {
          title: 'Practice: the missing piece',
          lines: [
            'Pieces: PV, FV, rate, time (or a deposit)',
            'Know all but one, then solve for it',
            'Step 1: draw the timeline',
            'Step 2: make the rate match the period',
            'Step 3: solve, then sanity-check',
          ],
        },
      },
      { say: "Start with a timeline: today at zero, a tick for each period. Put every dollar on its tick. Money you pay is negative, money you get is positive." },
      {
        say: "Solving for the rate first. You have $2,000 and need $3,000 in 5 years. What yearly return do you need? Rearrange future value and take a root.",
        board: {
          title: 'Solving for the rate',
          lines: [
            'r = (FV ÷ PV)^(1/n) − 1',
            '$2,000 growing to $3,000 in 5 years',
            'r = (3,000 ÷ 2,000)^(1/5) − 1',
            '1.5^0.2 = 1.0845, so r = 8.45% a year',
          ],
        },
      },
      { say: "On a calculator, 1/5 is 0.2 and you use the power key. In a spreadsheet you type =(3000/2000)^(1/5)-1. Same answer." },
      {
        check: {
          ask: 'You need $4,000 to grow into $5,000 in 4 years. Which yearly return is closest?',
          replies: ['5.7%', '6.25%', '25%'],
          right: 0,
          why: '(5,000 ÷ 4,000)^(1/4) = 1.0574. The 6.25% answer splits the 25% gain into four equal parts, which ignores compounding. You need a little less than that each year.',
        },
      },
      {
        say: "Now solving for time. That takes a logarithm. A log answers: how many times must I multiply by 1.06 to reach my target?",
        board: {
          title: 'Solving for the time',
          lines: [
            'n = ln(FV ÷ PV) ÷ ln(1 + r)',
            '$5,000 growing to $8,000 at 6% a year',
            'ln(1.6) = 0.4700 and ln(1.06) = 0.0583',
            'n = 0.4700 ÷ 0.0583 = 8.07 years',
          ],
        },
      },
      { say: "Check it by hand. 1.06 to the 8th is about 1.594, very close to the 1.6 you wanted. So a little over 8 years makes sense." },
      {
        say: "The first mistake I see: a yearly rate with monthly money. Before anything else, put the rate and the number of periods in the same unit.",
        board: {
          title: 'Mistake 1: rate and period mismatch',
          lines: [
            'Monthly deposits need a monthly rate and months',
            'Monthly rate = yearly rate ÷ 12',
            'Periods = years × 12',
            '4% a year for 3 years: 0.333% a month, 36 months',
          ],
        },
      },
      { say: "Dividing a quoted yearly rate by 12 is the convention for loans and most savings quotes. We will use it throughout." },
      {
        lab: {
          title: 'The saver\'s timeline',
          at: 0,
          intro: 'Come to the demonstration table. A saver puts $150 in at the end of every month for 3 years, at 4% a year. Let us lay out her timeline.',
          steps: [
            {
              do: 'Set the rate for each tick',
              ask: 'The ticks are months. Which rate belongs on each tick?',
              replies: ['4%', '0.333%', '0.04%'],
              right: 1,
              why: '4% a year divided by 12 months is 0.333% a month. The deposits come monthly, so the rate must be monthly.',
            },
            { do: 'Place the 36 deposits', see: 'Thirty-six small stacks of $150 line up, one on each month end. The early ones sit longer, so they swell more.' },
            {
              do: 'Read the final stack',
              ask: 'She deposited $150 × 36 = $5,400. Does the final stack read more or less than that?',
              replies: ['More', 'Less', 'Exactly $5,400'],
              right: 0,
              why: 'Every deposit earns interest while it waits. The stack reads $5,727.23, which is $327.23 more than she put in.',
            },
            {
              do: 'Compare the first and last deposits',
              ask: 'By month 36, which single deposit has grown the most?',
              replies: ['The first', 'The last', 'They are equal'],
              right: 0,
              why: 'The first deposit earns for 35 months. The last one is made on the final day and earns nothing.',
            },
          ],
          record: 'In your own words: why does a deposit made early grow more than one made late?',
          after: 'A timeline turns a word problem into a picture. If you can draw it, you can solve it.',
        },
      },
      {
        say: "That stream of deposits is an annuity again, this time looking forward. The formula for its future value solves neatly for the deposit you need.",
        board: {
          title: 'Saving toward a goal',
          lines: [
            'FV = PMT × [(1 + r)^n − 1] ÷ r',
            'PMT = FV × r ÷ [(1 + r)^n − 1]',
            'Goal $6,000, r = 0.04 ÷ 12, n = 36',
            'PMT = 6,000 × 0.003333 ÷ (1.1273 − 1) = $157.14',
          ],
        },
      },
      {
        say: "Mistake two is the sign. In a spreadsheet, money out is negative and money in is positive, so a deposit and the final balance carry opposite signs.",
      },
      {
        check: {
          ask: 'Which setup is right for deposits of $200 a month for 5 years at 6% a year?',
          replies: ['r = 6%, n = 5', 'r = 0.5%, n = 60', 'r = 0.5%, n = 5', 'r = 6%, n = 60'],
          right: 1,
          why: 'Monthly deposits need a monthly rate, 6% ÷ 12 = 0.5%, and 5 × 12 = 60 months. The other three mix a yearly rate with months or a monthly rate with years.',
        },
      },
      { say: "Mistake three is rounding too early. Keep the full number on your calculator and round only the final answer, to the cent." },
      { say: "Notice the pattern. The savings goal and the loan payment are the same machinery with different pieces missing. One tool, many questions." },
      { pause: 'Any questions so far? Setting the problem up is the real skill, so ask about any step that felt shaky.' },
      {
        solve: {
          title: 'The deposit for a used car',
          prompt: 'You want $6,000 for a used car in 3 years. You will deposit the same amount at the end of each month into an account paying 4% a year, compounded monthly. What is the monthly deposit?',
          answer: 157.14,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['157.14', '$157.14'],
          hints: [
            'Monthly rate is 0.04 ÷ 12 = 0.003333, and there are 36 months.',
            'PMT = FV × r ÷ [(1 + r)^n − 1]. Compute 1.003333^36, about 1.1273.',
          ],
          solution: 'r = 0.04 ÷ 12 = 0.0033333, n = 36. (1 + r)^36 = 1.12727. PMT = 6,000 × 0.0033333 ÷ 0.12727 = 20 ÷ 0.12727 = $157.14.',
          after: 'About $157 a month. Notice she deposits $5,657 in all and the interest covers the other $343.',
        },
      },
      {
        solve: {
          title: 'How long to reach the goal',
          prompt: 'You put $3,000 into an account paying 5% a year, compounded yearly, and add nothing more. How many years until it reaches $4,500? Use `n = ln(FV ÷ PV) ÷ ln(1 + r)`.',
          answer: 8.31,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'FV ÷ PV = 4,500 ÷ 3,000 = 1.5. And 1 + r = 1.05.',
            'ln(1.5) is about 0.4055 and ln(1.05) is about 0.0488. Divide the first by the second.',
          ],
          solution: 'FV ÷ PV = 1.5. ln(1.5) = 0.405465 and ln(1.05) = 0.048790. n = 0.405465 ÷ 0.048790 = 8.31 years. Check: 1.05^8.31 is about 1.5.',
          after: 'Just over eight years. A rule-of-72 check agrees: money doubles in about 14 years at 5%, and you want only 1.5 times.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist of the questions you will ask before solving any time-value problem.',
          example: 'What is known and what is missing? Draw the timeline. Do the rate and period match? Which way do the signs go? Does the answer pass a quick check?',
        },
      },
      { say: "Keep that checklist. Next time we practice on bonds and stocks, where the same setup mistakes wait for you in a different costume." },
    ],
    recap: [
      'Solve for the rate with r = (FV ÷ PV)^(1/n) − 1 and for the time with n = ln(FV ÷ PV) ÷ ln(1 + r).',
      'The deposit needed for a goal is PMT = FV × r ÷ [(1 + r)^n − 1].',
      'Always make the rate and the number of periods the same unit: monthly deposits mean a monthly rate and months.',
      'Draw the timeline, watch the signs, round only at the end, and check the answer by hand.',
    ],
    words: [
      { term: 'timeline', means: 'A line of periods with each cash flow written on its tick' },
      { term: 'periodic rate', means: 'The rate for one period, such as the yearly rate ÷ 12 for a month' },
      { term: 'logarithm (ln)', means: 'The power needed to reach a number; used to solve for time' },
      { term: 'sinking fund', means: 'A set of regular deposits saved up toward a future goal' },
      { term: 'sanity check', means: 'A quick rough calculation to see whether an answer is believable' },
    ],
    homework: {
      deed: 'Work out the monthly deposit for one real savings goal of yours',
      how: '1) Pick a real goal with a price and a date, such as a laptop, a trip or a deposit on a place. 2) Look up the rate of a real savings account you could use. 3) Draw the timeline on paper with the months and the goal. 4) Compute the monthly deposit with PMT = FV × r ÷ [(1 + r)^n − 1]. 5) Check by growing that deposit forward month by month in a spreadsheet, and save the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'fin201-6',
    title: 'Bonds and stocks on harder cases',
    minutes: 13,
    goals: [
      'Price a bond that pays interest twice a year',
      'Tell the coupon rate, current yield and yield to maturity apart',
      'Work the dividend growth model backward to find the return or growth it implies',
    ],
    steps: [
      {
        say: "Real bonds and stocks arrive messier than the unit-one examples. Today: coupons twice a year, yields found from a price, and growth already priced in.",
        board: {
          title: 'Practice: messier securities',
          lines: [
            'Most U.S. bonds pay coupons twice a year',
            'Price known? Find the yield it implies',
            'Stock price known? Find the growth it implies',
            'Preferred stock: a fixed dividend forever',
          ],
        },
      },
      {
        say: "Semiannual bonds first. A 5% coupon on $1,000 face is $50 a year, paid as $25 every six months. Count periods in half years and halve the yield.",
        board: {
          title: 'A semiannual bond',
          lines: [
            '10 years, 5% coupon, 6% market yield',
            'Periods 20, coupon $25, rate 3% per period',
            'Coupons: 25 × 14.8775 = $371.94',
            'Face: 1,000 ÷ 1.03^20 = $553.68. Price $925.61',
          ],
        },
      },
      { say: "Notice the same discipline as last time: match the rate to the period. Twenty six-month periods, 3% each, not ten years at 6%." },
      { say: "A habit worth keeping: before you calculate, say which side of par the price should be on. A yield above the coupon means a price below par." },
      {
        check: {
          ask: 'The same 5% coupon bond, 10 years left, but the market yield is 5%. What does it trade at?',
          replies: ['Below $1,000', 'Exactly $1,000', 'Above $1,000'],
          right: 1,
          why: 'When the market yield equals the coupon rate, the payments are exactly what buyers demand, so the price is par, $1,000.',
        },
      },
      {
        say: "Now the reverse. A quote gives you the price and you want the yield. There is no neat formula, so we use a good approximation first.",
        board: {
          title: 'Yield to maturity, approximately',
          lines: [
            'YTM ≈ [C + (F − P) ÷ n] ÷ [(F + P) ÷ 2]',
            'Price $920, face $1,000, coupon $60, 10 years',
            'Top: 60 + 80 ÷ 10 = 68. Bottom: 960',
            'YTM ≈ 7.08%. The exact answer is about 7.15%',
          ],
        },
      },
      { say: "A spreadsheet finds the exact yield for you with a function called RATE. The approximation is for checking its answer and for napkin work." },
      { say: "Current yield is simpler and cruder: the yearly coupon divided by the price. Here 60 ÷ 920 is 6.52%. It ignores the gain as the price returns to par." },
      {
        check: {
          ask: 'A bond trades below par. Which order is right, from lowest to highest?',
          replies: ['Current yield, coupon rate, YTM', 'Coupon rate, current yield, YTM', 'YTM, current yield, coupon rate', 'All three are equal'],
          right: 1,
          why: 'Buying below par means the coupon is a bigger share of what you paid, so current yield beats the coupon rate. YTM is highest because it also counts the gain up to par.',
        },
      },
      {
        lab: {
          title: 'Moving the yield dial',
          at: 1,
          intro: 'Step up to the price board. It quotes our 10-year, 5% coupon bond. There is a dial for the market yield. Watch the price.',
          steps: [
            { do: 'Set the yield dial to 6%', see: 'The board reads 92.56. Bond prices are quoted as a percent of face value, so that is about $925.60 on $1,000.' },
            { do: 'Move the dial to 5%', see: 'The board reads 100.00. Coupon rate and yield match, so the bond trades at par.' },
            {
              do: 'Move the dial down to 4%',
              ask: 'What does the price do?',
              replies: ['Falls below 100', 'Stays at 100', 'Rises above 100, to about 108'],
              right: 2,
              why: 'A lower market yield makes the 5% coupon more valuable. At 4% the price is $1,081.76, quoted as 108.18.',
            },
            {
              do: 'Read a quote on a bigger bond',
              ask: 'A $5,000 face bond is quoted at 98.50. What do you pay?',
              replies: ['$98.50', '$4,925', '$4,985'],
              right: 1,
              why: 'The quote is a percent of face: 0.985 × $5,000 = $4,925. Accrued interest is added in real trades, but the quote works this way.',
            },
          ],
          record: 'In your own words: why did the price rise when the dial went down?',
          after: 'Yield down, price up, every time. That is the see-saw you will meet on every bond screen.',
        },
      },
      {
        say: "Stocks next. In unit one you knew dividend, growth and return, and found the price. Run it backward: the price is public, so what is expected?",
        board: {
          title: 'The growth model, backward',
          lines: [
            'P = D1 ÷ (r − g)',
            'Return implied: r = D1 ÷ P + g',
            'Growth implied: g = r − D1 ÷ P',
            'Price $50, D1 $2, g 5%: r = 4% + 5% = 9%',
          ],
        },
      },
      { say: "Two warnings. The model breaks if g is as high as r. And no firm grows faster than the economy forever, so be modest with g." },
      {
        say: "Preferred stock is the easy case. It pays a fixed dividend, with no growth, forever. That is a perpetuity: price is dividend over required return.",
        board: {
          title: 'Preferred stock',
          lines: [
            'P = D ÷ r',
            'Dividend $4 a year, required return 8%',
            'P = 4 ÷ 0.08 = $50',
            'No growth, so g = 0 in the growth model',
          ],
        },
      },
      { say: "One caution. A high yield is not a bargain by itself. A very high yield usually means the market doubts the bond will be paid in full." },
      { pause: 'Any questions so far? Semiannual periods and implied returns trip people up, so ask now.' },
      {
        solve: {
          title: 'A semiannual bond price',
          prompt: 'A bond has a 4% coupon on $1,000 face, paid every six months, with 5 years to maturity. The market yield is 5% a year. What is its price?',
          answer: 956.24,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['956.24', '$956.24'],
          hints: [
            'Ten periods, a coupon of $20, and 2.5% per period.',
            'Coupons: 20 × [1 − 1.025^−10] ÷ 0.025 is about 20 × 8.7521. Then add 1,000 ÷ 1.025^10.',
          ],
          solution: 'Periods 10, coupon $20, rate 2.5%. Coupons: 20 × 8.7521 = 175.04. Face: 1,000 ÷ 1.28008 = 781.20. Price = 175.04 + 781.20 = $956.24, below par because the yield beats the coupon.',
          after: 'Below par, as it should be. The yield is above the coupon rate.',
        },
      },
      {
        solve: {
          title: 'The return a stock price implies',
          prompt: 'A stock sells for $40 and is expected to pay $1.60 next year. Dividends should grow 6% a year. What yearly return does the market require, in percent?',
          answer: 10,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Use r = D1 ÷ P + g.',
            'D1 ÷ P = 1.60 ÷ 40 = 0.04. Add the growth of 0.06.',
          ],
          solution: 'r = D1 ÷ P + g = 1.60 ÷ 40 + 0.06 = 0.04 + 0.06 = 0.10, or 10% a year.',
          after: 'Ten percent: four from the dividend and six from growth.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the coupon rate, current yield and yield to maturity differ for a bond selling below par?',
          look: ['coupon', 'current yield', 'yield to maturity', 'par', 'price'],
          model: 'The coupon rate is the fixed payment over face value. Current yield is the coupon over the price, so it is higher when the price is below par. Yield to maturity is highest, since it adds the gain as the price rises to par.',
        },
      },
      { say: "Whenever someone quotes you a bond or a stock, ask what the number really is: a rate on face, on price, or on the whole life of the investment." },
    ],
    recap: [
      'A semiannual bond uses twice as many periods and half the yearly yield and coupon in each one.',
      'Below par, the order is coupon rate < current yield < yield to maturity. At par all three match.',
      'The growth model runs backward: r = D1 ÷ P + g, or g = r − D1 ÷ P.',
      'Preferred stock is a perpetuity: price = dividend ÷ required return.',
    ],
    words: [
      { term: 'semiannual', means: 'Happening twice a year, as most U.S. bond coupons do' },
      { term: 'yield to maturity (YTM)', means: 'The yearly return from buying a bond at its price and holding it to the end' },
      { term: 'current yield', means: 'A bond\'s yearly coupon divided by its price' },
      { term: 'perpetuity', means: 'A payment that continues forever' },
      { term: 'preferred stock', means: 'A share with a fixed dividend that is paid before common shareholders' },
    ],
    homework: {
      deed: 'Find one real bond quote and compare its three yields',
      how: '1) Open a free bond quote page on a brokerage or financial news site, or look up a Treasury note\'s coupon and yield on TreasuryDirect. 2) Write down its coupon rate, price, maturity and listed yield. 3) Compute its current yield with coupon ÷ price. 4) Estimate its yield to maturity with the approximation formula and compare it to the listed yield. 5) Write two sentences saying whether it sells at a discount or premium and why.',
      link: 'https://www.treasurydirect.gov',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'fin201-7',
    title: 'Portfolio math: mixing assets and measuring risk',
    minutes: 13,
    goals: [
      'Compute the return and the risk of a two-asset portfolio',
      'Show how correlation changes portfolio risk',
      'Compare portfolios by return per unit of risk',
    ],
    steps: [
      {
        say: "In unit one you learned why diversification works. Today you compute it. You should be able to check any fund mix with a calculator and a clear head.",
        board: {
          title: 'Practice: portfolio numbers',
          lines: [
            'Return of a mix: a weighted average',
            'Risk of a mix: NOT a weighted average',
            'Correlation sets how much risk is cancelled',
            'Sharpe ratio: reward per unit of risk',
          ],
        },
      },
      {
        say: "Our two funds. A stock fund with 9% expected return and 20% standard deviation. A bond fund with 5% and 10%. We put 60% in stocks and 40% in bonds.",
        board: {
          title: 'The return of a mix',
          lines: [
            'E(Rp) = w1 × E(R1) + w2 × E(R2)',
            'Weights: 60% stocks, 40% bonds',
            '0.60 × 9% + 0.40 × 5%',
            '= 5.4% + 2.0% = 7.4%',
          ],
        },
      },
      { say: "A tempting shortcut is to weight the standard deviations the same way: 0.60 × 20 plus 0.40 × 10 is 16%. That is wrong, and I will show you why." },
      {
        say: "The true formula brings in correlation, a number from −1 to +1 that says how closely the two funds move together. Copy it.",
        board: {
          title: 'The risk of a mix',
          lines: [
            'σp² = w1²σ1² + w2²σ2² + 2 w1 w2 ρ σ1 σ2',
            'ρ = 0.25: 0.0144 + 0.0016 + 0.0024 = 0.0184',
            'σp = √0.0184 = 13.56%',
            'Weighted average was 16%. Correlation cut 2.4',
          ],
        },
      },
      {
        check: {
          ask: 'Two funds have standard deviations of 20% and 10%. At what correlation does a 60/40 mix have the 16% you get by weighting them?',
          replies: ['−1', '0', '+0.25', '+1'],
          right: 3,
          why: 'Only when the funds move in perfect lockstep, correlation +1, does nothing cancel and the mix\'s risk equal the weighted average. Any lower correlation gives less risk than 16%.',
        },
      },
      {
        say: "Here is the same mix at four correlations. Diversification is not on or off. It is a dial, and the lower the correlation, the more the dial pays you.",
        board: {
          title: 'Correlation changes the risk',
          lines: [
            'ρ = +1.00: risk 16.00%',
            'ρ = +0.25: risk 13.56%',
            'ρ =  0.00: risk 12.65%',
            'ρ = −0.50: risk 10.58%',
          ],
        },
      },
      { say: "Look at the 60/40 mix: we gave up 1.6 points of return and cut 6.4 points of risk. That trade is diversification at work." },
      { say: "Correlation is estimated from past returns, so it is a guess about the future. Treat 0.25 as a reasonable estimate, not as a fact." },
      { say: "Stocks and high-quality government bonds have often had low or even negative correlation. That is a pattern, not a law, and it can change in a crisis." },
      {
        lab: {
          title: 'Mixing at the order desk',
          at: 2,
          intro: 'Sit at the order desk. The slate has a slider for the share in stocks and a setting for correlation. Let us mix our two funds.',
          steps: [
            { do: 'Put 100% in the stock fund', see: 'The slate reads return 9.0% and risk 20.0%. This is the stock fund on its own.' },
            { do: 'Slide to 60% stocks, correlation 0.25', see: 'Return 7.4%, risk 13.56%. Return fell 1.6 points, but risk fell 6.4 points.' },
            {
              do: 'Push correlation up to +1',
              ask: 'What does the risk read for the 60/40 mix now?',
              replies: ['13.56%', '16.00%', '20.00%'],
              right: 1,
              why: 'At correlation +1 nothing cancels, so risk is the plain weighted average: 0.6 × 20 + 0.4 × 10 = 16%.',
            },
            {
              do: 'Compare reward per unit of risk',
              ask: 'The risk-free rate is 3%. Which has the best (return − 3%) ÷ risk: all stocks, the 60/40 mix, or all bonds?',
              replies: ['All stocks, 0.30', 'The 60/40 mix, 0.32', 'All bonds, 0.20'],
              right: 1,
              why: 'Stocks: 6 ÷ 20 = 0.30. Mix: 4.4 ÷ 13.56 = 0.32. Bonds: 2 ÷ 10 = 0.20. The mix gives the most return for each unit of risk.',
            },
          ],
          record: 'In your own words: why can a mix beat both of its parts on return per unit of risk?',
          after: 'That ratio is the Sharpe ratio. It is how professionals compare portfolios of different sizes of risk.',
        },
      },
      {
        say: "Beta behaves better than standard deviation. The beta of a portfolio really is the weighted average of its parts. Then CAPM gives the required return.",
        board: {
          title: 'Portfolio beta',
          lines: [
            'βp = Σ (weight × beta)',
            '60% at β 1.3, 40% at β 0.5',
            'βp = 0.78 + 0.20 = 0.98',
            'CAPM, 4% + 5% premium: 4 + 0.98 × 5 = 8.9%',
          ],
        },
      },
      {
        check: {
          ask: 'A portfolio has a beta of 1.2. The market falls 10%. About what would you expect the portfolio to do, other things equal?',
          replies: ['Fall about 12%', 'Fall about 8%', 'Fall about 10%', 'Rise about 2%'],
          right: 0,
          why: 'Beta 1.2 means it tends to move 1.2 times as much as the market, so about −12%. It is an average tendency, not a promise.',
        },
      },
      { say: "Rebalancing keeps the plan honest. If stocks rise, your 60% becomes 65%, so you sell a little and buy bonds to get back to your target." },
      { say: "A number is not a plan. Ask when the money is needed. Money for a down payment in two years does not belong in something that can fall by a third." },
      { pause: 'Any questions so far? The correlation formula looks scary, but it is just four terms, so ask about any one of them.' },
      {
        solve: {
          title: 'The risk of a 50/50 mix',
          prompt: 'You mix two funds 50/50. Fund A has a standard deviation of 15%, Fund B has 25%, and their correlation is 0.2. What is the portfolio standard deviation, in percent?',
          answer: 15.81,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Variance = 0.25 × 0.0225 + 0.25 × 0.0625 + 2 × 0.5 × 0.5 × 0.2 × 0.15 × 0.25.',
            'That is 0.005625 + 0.015625 + 0.00375 = 0.025. Take the square root.',
          ],
          solution: 'σp² = 0.5²×0.15² + 0.5²×0.25² + 2×0.5×0.5×0.2×0.15×0.25 = 0.005625 + 0.015625 + 0.00375 = 0.025. σp = √0.025 = 0.1581, or 15.81%. The plain average would be 20%.',
          after: 'About 15.8%, well under the weighted average of 20%. Correlation did that.',
        },
      },
      {
        solve: {
          title: 'The required return of a portfolio',
          prompt: 'A portfolio holds 50% in a stock with beta 1.4, 30% in one with beta 1.0 and 20% in one with beta 0.6. The risk-free rate is 3% and the market premium is 6%. What is its CAPM required return, in percent?',
          answer: 9.72,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            'First the portfolio beta: 0.5 × 1.4 + 0.3 × 1.0 + 0.2 × 0.6.',
            'Beta is 1.12. Then 3% + 1.12 × 6%.',
          ],
          solution: 'βp = 0.70 + 0.30 + 0.12 = 1.12. Required return = 3% + 1.12 × 6% = 3% + 6.72% = 9.72%.',
          after: 'A beta above 1 means the portfolio swings more than the market, so it must promise more.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the risk of a portfolio usually less than the weighted average of its parts\' risks?',
          look: ['correlation', 'diversification', 'cancel', 'weighted average', 'not perfectly'],
          model: 'Assets that are not perfectly correlated do not all fall together, so some of their ups and downs cancel. That makes the standard deviation of the mix smaller than the weighted average. Only perfect correlation removes the benefit.',
        },
      },
      { say: "So when someone shows you a portfolio, ask two questions. What is the expected return, and how much risk did you pay for it?" },
    ],
    recap: [
      'A portfolio\'s expected return is the weighted average of its parts, but its risk is not.',
      'Portfolio risk uses correlation: the lower it is, the more risk cancels. At +1 nothing cancels.',
      'The Sharpe ratio, (return − risk-free) ÷ risk, compares reward per unit of risk.',
      'Portfolio beta is the weighted average of the betas, and CAPM turns it into a required return.',
    ],
    words: [
      { term: 'portfolio weight', means: 'The share of your money held in one asset' },
      { term: 'correlation', means: 'How closely two assets move together, from −1 to +1' },
      { term: 'Sharpe ratio', means: 'Return above the risk-free rate, divided by standard deviation' },
      { term: 'risk tolerance', means: 'How much loss a person can stand without giving up' },
      { term: 'time horizon', means: 'How long before the money will be needed' },
    ],
    homework: {
      deed: 'Build a paper two-fund mix and compute its return, risk and Sharpe',
      how: '1) Pick two real funds from a free fund page, one stock and one bond. 2) Write down each one\'s long-run return and standard deviation, and assume a correlation of 0.3. 3) Choose a 60/40 mix on paper only, with no real money. 4) Compute the mix\'s return, standard deviation and Sharpe ratio using a 3% risk-free rate. 5) Save the sheet and write one sentence on how the mix compares with each fund alone.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'fin201-8',
    title: 'Messy projects: uneven cash, working capital and taxes',
    minutes: 13,
    goals: [
      'Build the full cash-flow table for a project with uneven flows',
      'Include working capital, salvage and the depreciation tax shield correctly',
      'Test a decision by changing the discount rate',
    ],
    steps: [
      {
        say: "Real projects do not give you one clean number each year. Equipment is sold, inventory ties up cash, and taxes bite. Today we build the whole table.",
        board: {
          title: 'Practice: a full project table',
          lines: [
            'Year 0: equipment plus working capital',
            'Years 1 to n: after-tax operating cash',
            'Last year: salvage, plus working capital back',
            'Discount each cell, add, test the rate',
          ],
        },
      },
      {
        say: "Our project is a packaging machine. It costs $120,000 and needs $10,000 of extra inventory and cash, called working capital. Both go out on day one.",
        board: {
          title: 'Case: the packaging machine',
          lines: [
            'Year 0: −120,000 − 10,000 = −130,000',
            'Years 1 to 4 cash flow after tax:',
            '40,000   45,000   45,000   40,000',
            'Year 4 extra: +10,000 working capital back',
            'Year 4 extra: +8,000 salvage after tax',
          ],
        },
      },
      { say: "Working capital is an outflow at the start and comes back at the end. It is not a cost, it is a loan you make to the project." },
      {
        say: "Discount at 9%. Add up the present values and subtract what you paid on day one.",
        board: {
          title: 'Discounting the table',
          lines: [
            'Year 1: 40,000 ÷ 1.09 = 36,697',
            'Year 2: 45,000 ÷ 1.09² = 37,876',
            'Year 3: 45,000 ÷ 1.09³ = 34,748',
            'Year 4: 58,000 ÷ 1.09⁴ = 41,089',
            'Sum 150,410 − 130,000: NPV = $20,410',
          ],
        },
      },
      {
        check: {
          ask: 'A teammate left out the $10,000 working capital entirely, both going in and coming back. What happens to the NPV?',
          replies: ['It is overstated', 'It is understated', 'It does not change', 'It becomes negative'],
          right: 0,
          why: 'Working capital goes out now and returns four years later. Leaving out both skips a cost today worth $10,000 and a return worth only $7,084, so the NPV looks about $2,900 too good.',
        },
      },
      {
        say: "Taxes. Depreciation is not cash, but it lowers taxable income, so it saves cash in taxes. That saving is the depreciation tax shield.",
        board: {
          title: 'The depreciation tax shield',
          lines: [
            'Shield = depreciation × tax rate',
            'Machine $120,000 over 4 years: $30,000 a year',
            'Tax rate 25%: shield = $7,500 a year',
            'It is real cash, so it belongs in the table',
          ],
        },
      },
      { say: "Use the tax rate your finance team gives you. We use 25%. Our packaging flows already include this shield, so do not add it twice." },
      { say: "A reminder: ignore sunk costs. If you paid $5,000 last month for a feasibility study, that money is gone whatever you decide." },
      { say: "Another mistake: do not put interest payments in the cash flows. The discount rate already charges the project for the money it uses." },
      {
        say: "Now test the decision. The discount rate is itself an estimate. Rerun the table at nearby rates and watch whether the answer flips.",
        board: {
          title: 'Testing the rate',
          lines: [
            'At 7%: NPV = $27,669',
            'At 9%: NPV = $20,410',
            'At 11%: NPV = $13,669',
            'IRR is about 15.6%, far above any of these',
          ],
        },
      },
      { say: "This project passes at every rate we tried, with room to spare. That is defensible. A tiny positive NPV that flips with a one-point change is not." },
      {
        say: "One more tool. The profitability index is the present value of the inflows divided by the cost. Here it is 150,410 ÷ 130,000, or 1.16.",
      },
      {
        check: {
          ask: 'A project has a profitability index of 0.94. What does that say about its NPV?',
          replies: ['NPV is positive', 'NPV is negative', 'NPV is zero', 'It cannot be known'],
          right: 1,
          why: 'An index below 1 means the present value of the inflows is less than the cost, so NPV is negative. At exactly 1 NPV is zero, and above 1 it is positive.',
        },
      },
      { pause: 'Any questions so far? Tables like this are what you will build on the job, so ask about any row.' },
      {
        solve: {
          title: 'The depreciation tax shield',
          prompt: 'A company buys equipment for $80,000 and depreciates it evenly over 4 years. Its tax rate is 25%. How much does the tax shield save in each year, in dollars?',
          answer: 5000,
          unit: 'dollars',
          accept: ['5000', '$5,000'],
          hints: [
            'First the yearly depreciation: 80,000 ÷ 4.',
            'Depreciation is $20,000 a year. Multiply by the 25% tax rate.',
          ],
          solution: 'Depreciation = 80,000 ÷ 4 = $20,000 a year. Shield = 20,000 × 0.25 = $5,000 a year.',
          after: 'Five thousand dollars of tax saved each year, though no cash was spent on depreciation.',
        },
      },
      {
        solve: {
          title: 'A small project with working capital',
          prompt: 'A project costs $75,000 in equipment and $5,000 in working capital, all at the start. It brings $30,000 after tax at the end of each of 3 years, plus the $5,000 back at the end of year 3. The required return is 8%. What is the NPV, in dollars?',
          answer: 1282.07,
          tolerance: 5,
          unit: 'dollars',
          accept: ['1282.07', '1,282.07'],
          hints: [
            'Year 0 is −80,000. Years 1 and 2 are 30,000 each. Year 3 is 35,000.',
            'Discount at 8%: 30,000 ÷ 1.08, 30,000 ÷ 1.08², and 35,000 ÷ 1.08³. Add them and subtract 80,000.',
          ],
          solution: 'PVs: 30,000 ÷ 1.08 = 27,777.78; 30,000 ÷ 1.1664 = 25,720.16; 35,000 ÷ 1.259712 = 27,784.13. Sum = 81,282.07. NPV = 81,282.07 − 80,000 = $1,282.07.',
          after: 'Barely positive. At 10% this same project is negative, so I would not call it a safe yes.',
        },
      },
      {
        note: {
          prompt: 'Write the rows every project table needs, in order, and one mistake you would watch for in each.',
          example: 'Year 0: equipment and working capital, so do not forget inventory. Years 1 to n: after-tax cash, so no interest. Last year: salvage and working capital back. Then discount and test the rate.',
        },
      },
      { say: "That finishes practice. Next unit we leave the classroom: how people paid to do this work really do it, starting with the spreadsheet they all share." },
    ],
    recap: [
      'A full project table has year-0 outlays including working capital, after-tax operating cash, and in the last year salvage and working capital back.',
      'The depreciation tax shield, depreciation × tax rate, is real cash saved. Sunk costs and interest are left out.',
      'Rerun NPV at nearby discount rates. A decision that survives the changes is one you can defend.',
      'A profitability index below 1 means a negative NPV, and above 1 a positive one.',
    ],
    words: [
      { term: 'working capital', means: 'Cash and inventory tied up in running the project, recovered at the end' },
      { term: 'salvage value', means: 'What the equipment can be sold for at the end' },
      { term: 'depreciation tax shield', means: 'The tax saved because depreciation lowers taxable income' },
      { term: 'profitability index', means: 'Present value of inflows divided by the cost' },
      { term: 'sensitivity test', means: 'Rerunning a result with nearby inputs to see if the decision changes' },
    ],
    homework: {
      deed: 'Build a full NPV table for a real purchase and test the rate',
      how: '1) Pick a real purchase that would pay back over time, such as a sewing machine for a small business, a second-hand freezer for a stall, or a laptop for freelance work. 2) In a spreadsheet, list the cost, any extra cash it ties up, the yearly benefit after tax and what you could sell it for at the end. 3) Discount at a rate you can explain, and compute the NPV. 4) Rerun it at two points above and below. 5) Save the sheet and write whether the answer ever flips.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'fin201-9',
    title: 'The analyst\'s spreadsheet: PMT, NPV and IRR',
    minutes: 13,
    goals: [
      'Use the spreadsheet functions that do time-value math for you',
      'Set up a model with labeled inputs that someone else can change',
      'Report a financing comparison in a short email',
    ],
    steps: [
      {
        say: "Welcome to the job unit. Most finance work in an office starts in a spreadsheet, Excel or Google Sheets. Their money functions are the same.",
        board: {
          title: 'The analyst\'s toolkit',
          lines: [
            '=PMT(rate, nper, pv)    the loan payment',
            '=FV(rate, nper, pmt)    where deposits end up',
            '=PV(rate, nper, pmt)    what a stream is worth now',
            '=NPV(rate, flows)       the discounted sum',
            '=IRR(flows)             the break-even return',
          ],
        },
      },
      { say: "Here is your first real request. Dana runs operations at a small delivery company. She emails: we need a $38,000 van, which financing should we take?" },
      { say: "Two offers. The dealer lends at 7.2% over 60 months. The credit union lends at 6.0% over 48 months. Dana wants a recommendation she can understand." },
      {
        say: "First, set up the sheet properly. Inputs go in labeled cells at the top, and formulas below point to them. No number is typed inside a formula.",
        board: {
          title: 'Model hygiene',
          lines: [
            'B1 Price 38000   B2 Rate 7.2%   B3 Months 60',
            'Label every input and say its unit',
            'Formulas refer to cells, never to typed numbers',
            'Change one input and the whole sheet updates',
          ],
        },
      },
      { say: "Why so strict? Because Dana will want to try a different price, and because a number typed inside a formula is where mistakes hide for months." },
      {
        say: "Now the payment. The rate you give the function must match its periods, as in the last unit. Monthly payments need a monthly rate.",
        board: {
          title: 'The loan payment',
          lines: [
            '=PMT(B2/12, B3, -B1)',
            '7.2% ÷ 12 = 0.6% a month, 60 months, $38,000',
            'Result: 756.04',
            'Without the minus before B1 it shows −756.04',
          ],
        },
      },
      {
        check: {
          ask: 'A cell holds =PMT(0.06/12, 48, 38000) and shows −892.43. What does the minus sign mean?',
          replies: ['The loan was a mistake', 'It is money paid out', 'The rate is negative', 'The result is rounded'],
          right: 1,
          why: 'The spreadsheet treats money you receive as positive and money you pay as negative. You received the 38,000, so the payments come back negative. A minus before the amount flips it.',
        },
      },
      {
        lab: {
          title: 'Building the van comparison',
          at: 2,
          intro: 'Sit at the order desk. The slate is a spreadsheet. We will build both loans side by side and read the answers.',
          steps: [
            { do: 'Type the dealer loan\'s three inputs', see: 'The cells read Price 38,000, Rate 7.2%, Months 60, each with its label and unit.' },
            { do: 'Enter =PMT(B2/12, B3, -B1)', see: 'The cell shows 756.04. Multiply by 60 in the next cell: 45,362.18 paid in all.' },
            {
              do: 'Build the credit union column',
              ask: 'The credit union loan shows a payment of 892.43 for 48 months. What is the total interest on it?',
              replies: ['About $4,837', 'About $42,837', 'About $892'],
              right: 0,
              why: '892.43 × 48 = 42,836.69 paid in all. Subtract the $38,000 borrowed and the interest is about $4,837. The $42,837 answer is the total repaid, not the interest.',
            },
            {
              do: 'Compare the two columns',
              ask: 'Which loan costs less in total interest, and which has the lower monthly payment?',
              replies: ['Dealer cheaper in both', 'Credit union cheaper in interest, dealer lower payment', 'Credit union cheaper in both'],
              right: 1,
              why: 'The credit union charges a lower rate and for fewer months, so less interest overall. But repaying faster means a higher payment: $892.43 against $756.04.',
            },
          ],
          record: 'In your own words: why can the loan with the lower payment cost more in total?',
          after: 'The cheapest loan overall is not always the one a business can afford each month. Both numbers matter.',
        },
      },
      { say: "One more thing about the comparison. Dana must also check fees, any down payment, and whether the company has room in its monthly budget." },
      { say: "Spreadsheets run the problem in other directions too. =NPER finds how many periods, and =RATE finds the rate, when you know the other pieces." },
      {
        say: "Now projects. NPV in a spreadsheet has one famous trap. The function treats the first value in your range as if it comes at the end of period one.",
        board: {
          title: 'The NPV trap',
          lines: [
            'Cost today goes OUTSIDE the function:',
            '=-250000 + NPV(0.10, B2:F2)',
            'B2:F2 holds the cash for years 1 to 5',
            'IRR is different: put year 0 inside, =IRR(A2:F2)',
          ],
        },
      },
      {
        check: {
          ask: 'A2 holds −50,000 and B2, C2 and D2 each hold 20,000, one per year. Which formula gives the NPV at 8%?',
          replies: ['=NPV(0.08, A2:D2)', '=A2 + NPV(0.08, B2:D2)', '=NPV(0.08, B2:D2)', '=NPV(0.08, A2:D2) / 1.08'],
          right: 1,
          why: 'The year-0 cost is not discounted, so it sits outside, and the three inflows go inside, starting one year out. The first option discounts the cost a year too. The result should be 1,541.94.',
        },
      },
      { say: "Always check one cell by hand with a calculator before you send a sheet. If your hand number and your cell disagree, one of them has a mistake." },
      {
        say: "Now the result. A busy manager will read the first two lines. So the email leads with the answer.",
        board: {
          title: 'The email to Dana',
          lines: [
            'Subject says what you decided or recommend',
            'Line 1: the recommendation in plain words',
            'Line 2: the two numbers, payment and total interest',
            'Then the assumptions, and what you need from her',
            'Attach the sheet',
          ],
        },
      },
      { say: "For example: Dana, I recommend the credit union loan. It saves $2,525 in interest, though the payment is $136 a month higher. Can the budget take it?" },
      { pause: 'Any questions so far? The sign and the NPV trap catch everyone once, so ask about either.' },
      {
        solve: {
          title: 'The dealer\'s payment',
          prompt: 'Using the same method as the spreadsheet, what is the monthly payment on $38,000 at 7.2% a year for 60 months, in dollars? Use `PMT = PV × r ÷ [1 − (1 + r)^−n]`.',
          answer: 756.04,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['756.04', '$756.04'],
          hints: [
            'The monthly rate is 0.072 ÷ 12 = 0.006, and n is 60.',
            '1.006^−60 is about 0.6985. So the bottom is 1 − 0.6985 = 0.3015, and the top is 38,000 × 0.006 = 228.',
          ],
          solution: 'r = 0.072 ÷ 12 = 0.006, n = 60. 1.006^−60 = 0.69855. Bottom = 0.30145. Top = 38,000 × 0.006 = 228. PMT = 228 ÷ 0.30145 = $756.04.',
          after: 'The same number your cell showed. The function just does this arithmetic for you.',
        },
      },
      {
        solve: {
          title: 'How much the credit union saves',
          prompt: 'The dealer loan has a payment of $756.04 for 60 months, and the credit union loan $892.43 for 48 months, both on $38,000. How much less interest does the credit union loan cost, in dollars?',
          answer: 2525.49,
          tolerance: 2,
          unit: 'dollars',
          accept: ['2525.49', '$2,525.49', '2525'],
          hints: [
            'Total paid is payment × months. Then subtract the $38,000 for the interest.',
            'Dealer interest is 756.04 × 60 − 38,000 = 7,362.40. Credit union interest is 892.43 × 48 − 38,000 = 4,836.64.',
          ],
          solution: 'Dealer: 756.04 × 60 = 45,362.40, so interest is 7,362.40. Credit union: 892.43 × 48 = 42,836.64, so interest is 4,836.64. Difference is about $2,525.',
          after: 'About $2,525. That is the number that goes in the second line of the email.',
        },
      },
      {
        note: {
          prompt: 'Write the three habits that keep a spreadsheet model trustworthy, in your own words.',
          example: 'Inputs in labeled cells with units. Formulas point to cells and never to typed numbers. Check one cell by hand before sending it.',
        },
      },
      { say: "Good. Next time we move from loans to securities: how to read a fund fact sheet and know what its numbers are really telling you." },
    ],
    recap: [
      'PMT, FV, PV, NPV and IRR do the arithmetic. You still have to match the rate to the period and watch the signs.',
      'Good models have labeled inputs at the top and formulas that point to cells, never to typed numbers.',
      'In a spreadsheet, NPV starts discounting at the end of period one, so a cost today goes outside the function.',
      'Lead an email with the recommendation, then the key numbers, then the assumptions and what you need.',
    ],
    words: [
      { term: 'input cell', means: 'A labeled cell that holds an assumption the model uses' },
      { term: 'sign convention', means: 'Money received is positive and money paid is negative' },
      { term: 'PMT function', means: 'A spreadsheet function that finds a loan\'s regular payment' },
      { term: 'NPV function', means: 'A spreadsheet function that discounts a list of cash flows from period one' },
      { term: 'IRR function', means: 'A spreadsheet function that finds the rate that makes NPV zero' },
    ],
    homework: {
      deed: 'Build a two-loan comparison sheet and email the result to yourself',
      how: '1) Find two real loan offers or published rates, for a car, a student loan or a personal loan from a credit union or bank website. 2) Open Google Sheets or Excel and put the amount, rate and months for each in labeled cells. 3) Use =PMT with a minus before the amount to find each payment, then compute total interest. 4) Check one payment by hand with the formula. 5) Write a four-line email that leads with your pick, and send it to yourself with the sheet attached.',
      link: 'https://www.consumerfinance.gov',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'fin201-10',
    title: 'Reading a bond fund fact sheet',
    minutes: 13,
    goals: [
      'Pull the key facts from a fund fact sheet',
      'Estimate how a bond fund reacts when rates change',
      'Explain a fund\'s numbers plainly without telling someone what to buy',
    ],
    steps: [
      {
        say: "Another real task. Priya works in HR. Her company's retirement plan lists two bond funds, and she asks you what their fact sheets actually say.",
        board: {
          title: 'On the job: the fund fact sheet',
          lines: [
            'A fact sheet is usually one or two pages',
            'Find: cost, rate risk, credit risk, yield',
            'Then: benchmark, holdings, turnover, loads',
            'The full details live in the prospectus',
          ],
        },
      },
      { say: "Your job is to explain, not advise. Telling a person what to buy is regulated advice, for a licensed adviser. Explaining what words mean is education." },
      {
        say: "Start with cost. The expense ratio is the fund's yearly fee as a percent of your money, taken out of the fund before you ever see a statement.",
        board: {
          title: 'The expense ratio',
          lines: [
            'Yearly cost = expense ratio × your balance',
            'Fund A: 0.05% on $20,000 = $10 a year',
            'Fund B: 0.85% on $20,000 = $170 a year',
            'You never write a check, so it is easy to miss',
          ],
        },
      },
      {
        check: {
          ask: 'A fund\'s expense ratio is 0.50%. About how much does it take in a year from a $10,000 balance?',
          replies: ['$5', '$50', '$500', '$0.50'],
          right: 1,
          why: '0.50% is 0.005, and 0.005 × 10,000 = $50. The $5 answer slips a decimal place, and $500 would be a 5% fee.',
        },
      },
      {
        say: "Now the two risks of a bond fund. Duration is the rate risk. It is roughly the percent a fund's price falls for each one point rise in interest rates.",
        board: {
          title: 'Duration: the rate risk',
          lines: [
            'Price change ≈ − duration × change in yield',
            'Fund A: duration 6.2 years',
            'Rates up 1 point: about −6.2%',
            'On $20,000 that is about −$1,240',
          ],
        },
      },
      { say: "It is an approximation, best for small moves, and it assumes every yield moves together. But it turns a vague worry into a number." },
      {
        check: {
          ask: 'Fund A has a duration of 6.2 and Fund B of 3.1. If interest rates rise, which fund\'s price should fall more?',
          replies: ['Fund B, the lower one', 'Fund A, about twice as much', 'Both the same', 'Neither falls'],
          right: 1,
          why: 'Duration measures rate sensitivity. Fund A\'s 6.2 is double Fund B\'s 3.1, so for the same rise in rates its price should fall about twice as much.',
        },
      },
      {
        say: "The other risk is credit risk: a borrower failing to pay. Ratings run from AAA down. BBB and above is investment grade, and below that is high yield.",
        board: {
          title: 'Credit quality',
          lines: [
            'Ratings: AAA, AA, A, BBB … then BB, B, CCC',
            'BBB and up: investment grade',
            'BB and below: high yield, sometimes called junk',
            'Lower rating, higher yield, higher chance of loss',
          ],
        },
      },
      { say: "Fund B's sheet says its average quality is BB. That, not magic, is why it yields more than Fund A. The extra yield pays for taking credit risk." },
      {
        lab: {
          title: 'Reading two fact sheets',
          at: 1,
          intro: 'Come to the price board. It shows two made-up fund sheets side by side, Fund A and Fund B, invented for practice. Let us read them like analysts.',
          steps: [
            { do: 'Read Fund A\'s top box', see: 'Expense ratio 0.05%, duration 6.2 years, SEC yield 4.3%, average credit quality AA. Benchmark: a broad U.S. bond index.' },
            { do: 'Read Fund B\'s top box', see: 'Expense ratio 0.85%, duration 3.1 years, SEC yield 5.6%, average credit quality BB. Same broad bond index as its benchmark.' },
            {
              do: 'Find where each fund\'s risk lives',
              ask: 'Which statement describes the two funds best?',
              replies: ['A has more rate risk, B more credit risk', 'A has more of both', 'B has more of both', 'They carry the same risk'],
              right: 0,
              why: 'A: long duration, high quality, so rate risk dominates. B: short duration, lower quality, so credit risk dominates. The yield gap pays for B\'s credit risk.',
            },
            {
              do: 'Find the fine print on performance',
              ask: 'The sheet says past performance does not guarantee future results. Why must it say this?',
              replies: ['Because the fund lost money', 'Because a good past can mislead', 'Because yields never change'],
              right: 1,
              why: 'Fund materials carry this warning because a good past is easy to mistake for a promise. Markets, rates and credit conditions change.',
            },
          ],
          record: 'In your own words: where does Fund A\'s risk come from, and where does Fund B\'s?',
          after: 'Neither fund is free of risk. They simply hold different risks, and you can read exactly which.',
        },
      },
      { say: "A word on yield. The SEC yield is a standard 30-day number, net of costs, figured the same way for every bond fund. It compares apples to apples." },
      { say: "Last details. The benchmark is the index the fund is measured against. Turnover is how often it trades. A load is a sales charge, paid to the seller." },
      { say: "Also check the holdings. The top-ten list shows whether the fund leans on Treasuries, company bonds or something else." },
      {
        say: "Now the result. Your handoff to Priya should define the terms, give the numbers side by side, and be honest about what you are not saying.",
        board: {
          title: 'The handoff note',
          lines: [
            'One line each: what the term means',
            'A small table, Fund A against Fund B',
            'Where each fund\'s risk lives',
            'A line: this is education, not advice',
            'Pointer: the plan\'s adviser or helpline',
          ],
        },
      },
      { pause: 'Any questions so far? Duration is the hard one, so ask me anything about it.' },
      {
        solve: {
          title: 'What Fund B costs a year',
          prompt: 'Priya has $20,000 in Fund B, whose expense ratio is 0.85%. How many dollars does the fund take in fees in one year?',
          answer: 170,
          unit: 'dollars',
          accept: ['170', '$170'],
          hints: [
            'Fees are the expense ratio times the balance.',
            'Convert 0.85% to 0.0085, then multiply by 20,000.',
          ],
          solution: '0.85% = 0.0085. 0.0085 × 20,000 = $170 a year, or about $14 a month, taken from the fund.',
          after: '$170 a year, quietly. Fund A would take $10 on the same money.',
        },
      },
      {
        solve: {
          title: 'A rate rise and Fund A',
          prompt: 'Fund A has a duration of 6.2. Interest rates rise by 1.5 percentage points. About how many dollars would a $20,000 holding in Fund A fall, as a positive number?',
          answer: 1860,
          tolerance: 5,
          unit: 'dollars',
          accept: ['1860', '$1,860'],
          hints: [
            'Percent change is about duration times the change in yield.',
            '6.2 × 1.5 = 9.3%. Then take 9.3% of $20,000.',
          ],
          solution: 'Price change ≈ −duration × Δyield = −6.2 × 1.5% = −9.3%. 9.3% of $20,000 = $1,860.',
          after: 'A bond fund can fall too. And it would still have paid its interest along the way.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the fund with the higher yield not simply the better fund?',
          look: ['risk', 'credit', 'duration', 'yield', 'fee'],
          model: 'A higher yield usually pays for more risk, such as lower credit quality. It may also carry higher fees. You have to compare yield with duration, credit quality and cost, not yield alone.',
        },
      },
      { say: "That is the skill: take a page of jargon and turn it into plain facts and honest limits. Next we write a case for a project and defend it." },
    ],
    recap: [
      'The expense ratio is a yearly fee taken from your balance. Small percentages become real dollars over time.',
      'Duration estimates a bond fund\'s rate risk: price change ≈ −duration × change in yield.',
      'Credit quality shows the other risk. A higher yield usually means lower quality, and so more risk.',
      'Explain fund facts plainly, but leave buying advice to a licensed adviser and say so.',
    ],
    words: [
      { term: 'expense ratio', means: 'A fund\'s yearly fee as a percent of the money invested' },
      { term: 'duration', means: 'A measure of how much a bond\'s price changes when rates change' },
      { term: 'credit quality', means: 'How likely a borrower is to repay, shown as a rating' },
      { term: 'SEC yield', means: 'A standard 30-day yield, net of costs, that lets you compare funds' },
      { term: 'prospectus', means: 'The official document describing a fund and its risks' },
    ],
    homework: {
      deed: 'Fill out a fact-sheet checklist for one real bond fund',
      how: '1) Find the fact sheet or summary page of one real bond fund or bond ETF on a fund company\'s site. 2) In a document, list its expense ratio, duration, SEC yield, average credit quality, benchmark and three largest holdings. 3) Estimate the dollar change on $10,000 if rates rise one point. 4) Write three plain sentences on where its risk lives. 5) End with a line saying this is education, not advice, and save it.',
      link: 'https://www.investor.gov',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'fin201-11',
    title: 'The capital request: scenarios and the one-page memo',
    minutes: 14,
    goals: [
      'Run base, best and worst cases on a project',
      'Find the break-even number that would flip the decision',
      'Write a recommendation a manager can act on',
    ],
    steps: [
      {
        say: "Marcus manages a plant. He wants a $250,000 packaging machine that he says will save $70,000 a year for five years. The hurdle rate is 10%.",
        board: {
          title: 'On the job: the capital request',
          lines: [
            'Cost $250,000, saves $70,000 a year, 5 years',
            'Hurdle rate set by the finance team: 10%',
            'Your job: test it, then recommend',
            'Never just report one number',
          ],
        },
      },
      { say: "The hurdle rate is the minimum return the company requires. Finance sets it, so you use it, not invent it. Unit one's NPV does the rest." },
      {
        say: "Base case first. Five equal savings at 10% is an annuity, which you know how to value. Then subtract what the machine costs.",
        board: {
          title: 'Base case',
          lines: [
            'Annuity factor, 10% for 5 years: 3.7908',
            'PV of savings = 70,000 × 3.7908 ≈ $265,355',
            'NPV = 265,355 − 250,000 = $15,355',
            'IRR is about 12.4%, above the 10% hurdle',
          ],
        },
      },
      { say: "Positive, but not by much. The question a good analyst asks next is: how wrong could the $70,000 be? Everything depends on that estimate." },
      {
        say: "So run scenarios. Marcus's best guess is the base. Ask what the savings would be if things go well and if they go badly. Then rerun the table.",
        board: {
          title: 'Three scenarios',
          lines: [
            'Worst: $55,000 a year → NPV −$41,507',
            'Base:  $70,000 a year → NPV +$15,355',
            'Best:  $85,000 a year → NPV +$72,217',
            'Same cost, same hurdle rate, same five years',
          ],
        },
      },
      {
        check: {
          ask: 'The worst case gives a negative NPV. What is the most useful thing to report about that?',
          replies: ['Hide it, since the base is positive', 'Show it, with what would cause it', 'Average the three and report one number', 'Only report the best case'],
          right: 1,
          why: 'A decision-maker needs the range and the reasons behind the downside. Hiding or averaging away a bad case is a failure of honesty, and the surprise will land on you later.',
        },
      },
      {
        lab: {
          title: 'Three scenarios and a break-even',
          at: 0,
          intro: 'Come to the demonstration table. Three brass stacks stand for the savings in each case. We will weigh each against the $250,000 cost.',
          steps: [
            { do: 'Weigh the base case', see: 'Five years of $70,000 are worth $265,355 today. The cost weighs $250,000, so the scale tips $15,355 your way.' },
            { do: 'Weigh the worst case', see: 'Five years of $55,000 are worth only $208,493 today. The cost outweighs it by $41,507.' },
            {
              do: 'Search for the break-even savings',
              ask: 'About what yearly savings would make the NPV exactly zero?',
              replies: ['$50,000', '$65,949', '$70,000'],
              right: 1,
              why: '250,000 ÷ 3.7908 = $65,949. Savings below that lose value, above it add value. Marcus\'s $70,000 is only 6% above it.',
            },
            {
              do: 'Read the margin of safety',
              ask: 'How far could the savings fall from $70,000 before the project stops paying?',
              replies: ['About 6%', 'About 20%', 'About 50%'],
              right: 0,
              why: '(70,000 − 65,949) ÷ 70,000 is about 5.8%. A thin cushion. A shortfall that small would sink the project.',
            },
          ],
          record: 'In your own words: what does the break-even savings tell Marcus that the NPV alone does not?',
          after: 'The break-even turns the whole debate into one question: can he be sure of $65,949 a year?',
        },
      },
      {
        check: {
          ask: 'The savings estimate is $70,000 and the break-even is $65,949. Which best describes the project\'s cushion?',
          replies: ['Comfortable: savings can miss by 20%', 'Thin: savings can miss by only about 6%', 'None, since the NPV is positive', 'Large, since the IRR beats the hurdle'],
          right: 1,
          why: 'Savings can fall about 6% before the NPV hits zero. A positive NPV and an IRR above the hurdle are true, but both are small margins here.',
        },
      },
      { say: "The break-even is a gift to the reader. Instead of arguing about whether the savings are 70 or 75, you ask whether they are at least about 66." },
      { say: "Document every assumption and its source: the savings from the plant's own log, the cost from a vendor quote. An assumption nobody owns is a guess." },
      {
        say: "Now the memo. One page, written for a manager who reads the top and skims the rest. The structure never changes.",
        board: {
          title: 'The one-page memo',
          lines: [
            '1. Recommendation and the ask, in two lines',
            '2. The numbers: a small three-scenario table',
            '3. Break-even and what could go wrong',
            '4. Assumptions, with their sources',
            '5. The next step and who does it',
          ],
        },
      },
      { say: "Be honest in the framing. Never choose inputs to reach the answer you or your boss want. Real analysis follows the numbers, not the wish." },
      { say: "A good memo also says what would change your mind: for example, a vendor reference showing savings under $66,000 a year turns this to a no." },
      { say: "Round sensibly. $15,355 can be written as about $15,000. But never round a loss into a gain, and never hide the sign." },
      { pause: 'Any questions so far? The memo is what gets read, so ask about anything in its structure.' },
      {
        solve: {
          title: 'The break-even savings',
          prompt: 'A machine costs $250,000 and saves the same amount each year for 5 years. The hurdle rate is 10%, and the 5-year annuity factor at 10% is 3.7908. What yearly saving gives an NPV of exactly zero, in dollars?',
          answer: 65949,
          tolerance: 20,
          unit: 'dollars',
          accept: ['65949', '$65,949', '65,949'],
          hints: [
            'NPV is zero when the present value of the savings equals the cost.',
            'Savings × 3.7908 = 250,000. Divide 250,000 by 3.7908.',
          ],
          solution: 'Set savings × 3.7908 = 250,000. Savings = 250,000 ÷ 3.7908 = $65,949 a year.',
          after: 'About $65,950. Below that the machine loses money at a 10% hurdle.',
        },
      },
      {
        solve: {
          title: 'The worst-case NPV',
          prompt: 'In the worst case the machine saves only $55,000 a year for 5 years. The cost is $250,000 and the hurdle rate 10%, with a 5-year annuity factor of 3.7908. What is the NPV, in dollars? Use a minus sign for a loss.',
          answer: -41507,
          tolerance: 20,
          unit: 'dollars',
          accept: ['-41507', '-$41,507', '-41,507'],
          hints: [
            'Present value of the savings is 55,000 × 3.7908.',
            'That is about 208,494. Subtract the 250,000 cost.',
          ],
          solution: 'PV of savings = 55,000 × 3.7908 = 208,494. NPV = 208,494 − 250,000 = −$41,506 (about −$41,507 with an unrounded factor).',
          after: 'A loss of about $41,500. That number belongs in the memo.',
        },
      },
      {
        code: {
          title: 'The recommendation paragraph',
          kind: 'write',
          prompt: 'Write the opening paragraph of your memo to the CFO. Recommend a decision, give the base NPV, name the worst case or the risk, and say what you would confirm next. Use at least three sentences.',
          starter: 'I think we should buy it.',
          tests: [
            { name: 'Between 55 and 130 words', words: [55, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Says recommend', uses: 'recommend' },
            { name: 'Gives the NPV', uses: 'NPV' },
            { name: 'Uses a dollar figure', uses: '\\$\\d' },
            { name: 'Names the risk or worst case', uses: 'worst|downside|risk' },
            { name: 'Says what to confirm or do next', uses: 'confirm|verify|next' },
          ],
          hints: [
            'Lead with the decision: I recommend we approve or decline the machine.',
            'Then the base NPV in dollars, the downside in dollars or its cause, and one thing to confirm next.',
          ],
          solution: 'I recommend we approve the $250,000 packaging machine. At our 10% hurdle rate its NPV is about $15,000 if it saves $70,000 a year. The decision is close: in the worst case, savings of $55,000 turn the NPV to about −$41,000, and the project breaks even near $65,900 a year. Before we commit, I suggest Marcus confirm the savings estimate against the line\'s own logs and a vendor reference.',
          review: 'Look for the decision first, a base NPV with the hurdle rate, a clear statement of the downside and break-even, and a concrete next step. Honest, plain, short.',
          after: 'A manager can act on that paragraph. The numbers are in it, and so is the risk.',
        },
      },
      {
        note: {
          prompt: 'Write the single break-even sentence you would put in the memo, in your own words.',
          example: 'The machine pays for itself if it saves at least about $65,900 a year, which is only 6% below the estimate.',
        },
      },
      { say: "One last case ahead. Everything we have done assumes an honest set of numbers, and the next lesson is about what honesty costs and what it protects." },
    ],
    recap: [
      'Run a base, best and worst case and report all three, with the reasons behind the worst.',
      'The break-even input tells the reader exactly how wrong the estimate can be: here savings of $65,949 a year.',
      'Use the hurdle rate the finance team provides, and write down each assumption with its source.',
      'The memo leads with the recommendation, then the numbers, the risks, the assumptions and the next step.',
    ],
    words: [
      { term: 'hurdle rate', means: 'The minimum return a company requires before it funds a project' },
      { term: 'scenario analysis', means: 'Rerunning the numbers for good, expected and bad outcomes' },
      { term: 'break-even', means: 'The input value at which the NPV is exactly zero' },
      { term: 'margin of safety', means: 'How far an estimate can miss before the decision changes' },
      { term: 'assumption', means: 'An input you estimate rather than know' },
    ],
    homework: {
      deed: 'Write a one-page request memo for a purchase, with three scenarios',
      how: '1) Pick a real purchase you or someone you know is weighing, such as a laptop for a freelance job or a used oven for a bake sale. 2) Estimate its cost, yearly benefit, years of use and a hurdle rate you can justify. 3) In a spreadsheet, compute the NPV for a worst, base and best case, and the break-even benefit. 4) Write a one-page memo with the recommendation first, a small table, the risks and the assumptions. 5) Save it as a PDF.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'fin201-12',
    title: 'Fees, conflicts of interest and honest numbers',
    minutes: 12,
    goals: [
      'Show how a small yearly fee shrinks a long-run balance',
      'Spot a conflict of interest and ask the right question about it',
      'Report numbers honestly, with their assumptions',
    ],
    steps: [
      {
        say: "This is the lesson I wish I had learned first. In finance the numbers matter, and so does who is paid and how. Start with the quiet killer, fees.",
        board: {
          title: 'On the job: fees and honest numbers',
          lines: [
            'Fees compound against you, just like returns',
            'Know who is paid and how',
            'State your assumptions out loud',
            'Never let a chart mislead',
          ],
        },
      },
      {
        say: "Your firm is preparing a fee illustration for a client meeting that a licensed adviser will lead. You build the numbers. Here is the setup.",
        board: {
          title: 'The fee illustration',
          lines: [
            'Saving $400 a month for 30 years',
            'Investments earn 7% a year before fees',
            'Low-cost fund fee 0.1%, so net 6.9%',
            'Higher-cost fund fee 1.0%, so net 6.0%',
          ],
        },
      },
      {
        say: "Same deposits, same markets. Only the fee differs. Use the future value of an annuity from unit one, with the net rate each time.",
        board: {
          title: 'What the fee costs',
          lines: [
            'Net 6.9%:  ends near $478,468',
            'Net 6.0%:  ends near $401,806',
            'Gap: about $76,662',
            'You paid in only $144,000 in total',
          ],
        },
      },
      { say: "A fee under a point higher took about $77,000, over half of everything the saver put in. It never appeared on a bill. It just shrank the final number." },
      {
        check: {
          ask: 'Two funds earn the same 7% before fees. One charges 0.1% and the other 1.0%. After 30 years, what is the gap in the balance?',
          replies: ['About 1% of the balance', 'Much larger than 1%, because the loss compounds', 'Nothing, since both earn 7%', 'Exactly the fees paid in dollars'],
          right: 1,
          why: 'The fee cuts the return every year, and the lost return would have earned more itself. Here the gap is about 19% of the lower balance, far more than 0.9 points suggests.',
        },
      },
      {
        say: "Now conflicts of interest. A conflict exists when someone's pay depends on what you choose: commissions, sales loads, fees on funds they own.",
        board: {
          title: 'Conflicts of interest',
          lines: [
            'Commission: paid when you buy a product',
            'Fee on assets: paid more as your balance grows',
            'Own-brand funds: the firm earns on both sides',
            'A conflict is not wrong, but it must be disclosed',
          ],
        },
      },
      { say: "In the U.S., registered investment advisers are fiduciaries who owe clients their best interest. Brokers follow Regulation Best Interest." },
      { say: "Ask any adviser plainly: how are you paid? U.S. firms give new retail clients a short plain-English paper, Form CRS, that says so." },
      {
        check: {
          ask: 'A salesperson earns a bigger commission on Fund X than on Fund Y. Fund X is the one he recommends. What is the right reaction?',
          replies: ['Assume he is lying', 'Ask how he is paid and compare the funds on cost and fit', 'Buy Fund X, since he knows it best', 'Ignore fees, since the commission is his'],
          right: 1,
          why: 'A conflict does not prove bad advice, but it is a reason to look harder. Ask how he is paid, then compare the two funds yourself on cost, risk and fit.',
        },
      },
      { say: "Now your own honesty as the analyst. It is easy to make a true number mislead. Here are the traps people fall into." },
      {
        say: "Keep this list by your desk. Every item is a way real reports have gone wrong.",
        board: {
          title: 'Honest numbers',
          lines: [
            'Compare net of fees with net of fees',
            'Show a range, not a single hopeful figure',
            'Do not choose a start date that flatters',
            'Say what the assumptions are, and who made them',
            'Correct a mistake the moment you find it',
          ],
        },
      },
      { say: "Past returns do not guarantee future ones. A projection is an illustration of an assumption, so label it that way and never promise it." },
      { say: "Professional codes, like the CFA Institute's, put the client first and demand accurate reporting. Mistakes happen. Hiding them is the failure." },
      { pause: 'Any questions so far? These are judgment calls, so bring me a case you are unsure about.' },
      {
        solve: {
          title: 'Fee drag on a smaller plan',
          prompt: 'A saver puts $300 a month into a fund for 25 years. Markets earn 7% a year before fees, compounded monthly. With a 0.2% fee the net rate is 6.8%, and with a 1.2% fee it is 5.8%. About how much larger is the balance with the low fee, in dollars?',
          answer: 33853,
          tolerance: 100,
          unit: 'dollars',
          accept: ['33853', '$33,853', '33,853'],
          hints: [
            'Use FV = PMT × [(1 + r)^n − 1] ÷ r with r = net rate ÷ 12 and n = 300, once for each net rate.',
            'At 6.8% the balance is about $235,469, and at 5.8% about $201,616. Subtract.',
          ],
          solution: 'r = 0.068 ÷ 12, n = 300: FV = 300 × 784.9 = about $235,469. r = 0.058 ÷ 12, n = 300: FV = about $201,616. Difference is about $33,853.',
          after: 'About $33,900 from one point of fee. The saver deposited only $90,000 in all.',
        },
      },
      {
        solve: {
          title: 'The first-year fee dollars',
          prompt: 'A client has $50,000 in a fund with an expense ratio of 1.2%. In dollars, how much does the fund take in fees in the first year?',
          answer: 600,
          unit: 'dollars',
          accept: ['600', '$600'],
          hints: [
            'Fees are the expense ratio times the balance.',
            '1.2% is 0.012. Multiply by 50,000.',
          ],
          solution: '1.2% = 0.012. 0.012 × 50,000 = $600 in the first year, and more as the balance grows.',
          after: '$600 in year one, growing with the balance. A client deserves to hear that number out loud.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should an analyst show the assumptions and the range behind a projection?',
          look: ['assumption', 'range', 'honest', 'mislead', 'guarantee'],
          model: 'A projection is only as good as its assumptions, and a single number can look like a promise. Showing the assumptions and a range lets the reader judge for themselves and keeps the report honest and not misleading.',
        },
      },
      { say: "You now have the tools of the trade and the habits that keep them honest. In the last unit you use both on a project of your own." },
    ],
    recap: [
      'A small yearly fee compounds against you: here a fee under one point higher cost about $77,000 on $144,000 of deposits.',
      'A conflict of interest exists when someone\'s pay depends on your choice. Ask how they are paid.',
      'In the U.S., advisers owe a fiduciary duty, brokers follow Regulation Best Interest, and Form CRS says how a firm is paid.',
      'Report honestly: compare like with like, show ranges and assumptions, and correct errors at once.',
    ],
    words: [
      { term: 'fee drag', means: 'The long-run loss of balance caused by yearly fees' },
      { term: 'conflict of interest', means: 'A situation where someone\'s pay depends on what you choose' },
      { term: 'fiduciary', means: 'Someone legally bound to act in a client\'s best interest' },
      { term: 'Form CRS', means: 'A short U.S. document where a firm explains its services and how it is paid' },
      { term: 'disclosure', means: 'Telling the reader the facts that could change their decision' },
    ],
    homework: {
      deed: 'Make a one-page fee illustration for two real funds',
      how: '1) Look up the expense ratios of two real funds that do the same job, such as two broad stock index funds. 2) In a spreadsheet, assume $200 a month for 30 years and 7% a year before fees, compounded monthly. 3) Compute the balance after fees for each, and the gap. 4) Write a short page with the numbers, your assumptions and a line saying it is an illustration, not a promise or advice. 5) Save it and show it to someone.',
      link: 'https://www.finra.org',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'fin201-13',
    title: 'Your project: choose the question and gather inputs',
    minutes: 13,
    goals: [
      'Choose a real money question that time-value tools can answer',
      'Write the question as one clear sentence with a decision rule',
      'List every input with a unit, a source and how sure you are',
    ],
    steps: [
      {
        say: "Welcome to your project. For four lessons you build one thing and keep it: a small workbook that answers a money question from your own life.",
        board: {
          title: 'Your project: a money-question workbook',
          lines: [
            'One real question from your own life',
            'Lesson 13 plan · 14 build · 15 check · 16 show',
            'Each lesson\'s homework is that step, done in real life',
            'You analyze. You do not trade or risk real money',
            'You keep the finished workbook',
          ],
        },
      },
      { say: "At the end you can show it to a manager, a friend or an interviewer. It uses payments, present value, NPV and honest reporting." },
      {
        say: "The best question has a cost, money over time, and two options to compare. Here are four that work well. Choose the one that is true for you.",
        board: {
          title: 'Four good questions',
          lines: [
            'A. Extra loan payment, or save that money?',
            'B. Buy it, or rent or lease it, for three years?',
            'C. Is this course or certificate worth its price?',
            'D. Save $150 or $200 a month to reach my goal?',
          ],
        },
      },
      { say: "Each one needs only tools you already have. And none of them puts real money at risk. You are analyzing a decision, and the decision stays yours." },
      { say: "I will build option A beside you. You have a $12,000 car loan at 7% with 36 months left. Extra $200 a month on the loan, or save it at 4%?" },
      {
        say: "Write the question as one sentence. It forces you to name the options, the time and the goal. A vague question gives a vague model.",
        board: {
          title: 'The question, in one sentence',
          lines: [
            'Should I [option A] or [option B],',
            'over [how long], so that [what I want]?',
            'Should I put $200 a month extra on my 7% loan',
            'or save it at 4%, over 3 years, to end with the most?',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a well-formed question for a model?',
          replies: ['How can I get richer?', 'Should I pay $200 extra a month on my 7% loan or save it at 4% for 3 years?', 'Is debt bad?', 'What will the market do next year?'],
          right: 1,
          why: 'It names two options, the numbers, and a time span. A model can answer it. The others are too broad, or ask about something nobody can know.',
        },
      },
      {
        say: "Now the inputs sheet. Every input gets a name, a value, a unit, a source and how sure you are. This is the first tab of your workbook.",
        board: {
          title: 'The inputs sheet',
          lines: [
            'Name | Value | Unit | Source | How sure',
            'Loan balance | 12,000 | $ | my statement | sure',
            'Loan rate | 7.0% | per year | my loan paper | sure',
            'Months left | 36 | months | my statement | sure',
            'Savings rate | 4.0% | per year | my bank\'s page | fairly',
          ],
        },
      },
      { say: "An input you cannot source is a guess, and the model should say so. In lesson fifteen you will test the shaky ones by changing them." },
      {
        check: {
          ask: 'Your savings rate comes from a bank ad that may change next month. How should the sheet treat it?',
          replies: ['Hide it in a formula', 'Label it as fairly sure and test other values later', 'Round it to a whole number', 'Replace it with the loan rate'],
          right: 1,
          why: 'Put it in an input cell, say how sure you are, and test nearby values later. Hiding or rounding it makes the model look surer than it is.',
        },
      },
      { say: "Think about the comparison rate. Paying down a loan earns exactly the loan's rate, with no risk. So the fair question is whether saving can beat 7%." },
      {
        say: "Decide the rule before you calculate. That stops you from bending the answer to what you already wanted.",
        board: {
          title: 'Decide the rule first',
          lines: [
            'State what result would make you pick A',
            'For example: A, if it leaves me more money after 3 years',
            'Name the horizon: here, 36 months',
            'Name what the model ignores: taxes, fees, emergencies',
          ],
        },
      },
      { say: "Write down what it leaves out: taxes, fees, early-payoff penalties, cash on hand, emergencies. You will put that list in your summary." },
      { pause: 'Any questions so far? A good question makes the next three lessons easy, so ask if yours is not clear yet.' },
      {
        solve: {
          title: 'The regular loan payment',
          prompt: 'Your loan is $12,000 at 7% a year with 36 monthly payments. What is the regular monthly payment, in dollars?',
          answer: 370.53,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['370.53', '$370.53'],
          hints: [
            'Monthly rate is 0.07 ÷ 12 = 0.0058333, and n is 36.',
            'PMT = 12,000 × 0.0058333 ÷ (1 − 1.0058333^−36). The bottom is about 0.1889.',
          ],
          solution: 'r = 0.07 ÷ 12 = 0.0058333. 1.0058333^−36 = 0.81106. Bottom = 0.18894. Top = 12,000 × 0.0058333 = 70. PMT = 70 ÷ 0.18894 = $370.53.',
          after: '$370.53 a month. That goes in your inputs sheet as a calculated cell.',
        },
      },
      {
        solve: {
          title: 'Interest if you pay only the minimum',
          prompt: 'If you pay only the regular $370.53 for all 36 months on a $12,000 loan, how much total interest do you pay, in dollars? Use the unrounded payment, 370.5252.',
          answer: 1338.91,
          tolerance: 1,
          unit: 'dollars',
          accept: ['1338.91', '$1,338.91'],
          hints: [
            'Total paid is the payment times the months.',
            '370.5252 × 36 = 13,338.91. Subtract the $12,000 you borrowed.',
          ],
          solution: '370.5252 × 36 = 13,338.91. Interest = 13,338.91 − 12,000 = $1,338.91.',
          after: 'About $1,339. Option A should beat that number, and your model will show by how much.',
        },
      },
      {
        code: {
          title: 'Write your question',
          kind: 'write',
          prompt: 'Write the one-sentence question for your own project. Name two options, give at least one number, and say how long you are looking ahead.',
          starter: 'Money stuff.',
          tests: [
            { name: 'Between 18 and 60 words', words: [18, 60] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Asks a question (should I, or whether)', uses: 'should I|whether|which', flags: 'i' },
            { name: 'Names two options with or', uses: '\\bor\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Gives a time span', uses: 'month|year|week' },
          ],
          hints: [
            'Start with Should I … or … and name both options.',
            'Add at least one real figure, such as an amount or a rate, and end with how long you will look ahead.',
          ],
          solution: 'Should I put an extra $200 a month toward my $12,000 car loan at 7%, or save it in an account paying 4%, over the next 3 years, so that I end up with the most money and no debt?',
          review: 'Look for two clearly named options, real numbers, a time span and a goal. The question should be answerable by a model, not an opinion.',
          after: 'That is a question a model can answer. Keep it above your inputs sheet.',
        },
      },
      {
        note: {
          prompt: 'List three inputs your project will need and where you will find each one.',
          example: 'The loan balance and rate from my last statement. The savings rate from my bank\'s website. The months left from my payment schedule.',
        },
      },
      { say: "Tonight's homework is the plan: your question, your inputs with sources, and your decision rule. Next lesson we build the model from it." },
    ],
    recap: [
      'A good project question has two options, a stream of money over time, real numbers and a horizon.',
      'Write the question as one sentence: should I A or B, over how long, so that what.',
      'List each input with a value, a unit, a source and how sure you are, then test the shaky ones later.',
      'Decide the decision rule and what the model leaves out before you calculate.',
    ],
    words: [
      { term: 'decision rule', means: 'The result that would make you choose one option, written before you calculate' },
      { term: 'horizon', means: 'How far ahead the model looks' },
      { term: 'inputs sheet', means: 'The tab listing every assumption with its source' },
      { term: 'comparison rate', means: 'The rate you give up by choosing one option over another' },
      { term: 'out of scope', means: 'Something the model deliberately leaves out, and says so' },
    ],
    homework: {
      deed: 'Plan your project: question, inputs with sources and a decision rule',
      how: '1) Choose your real money question from the four, or another with a cost, a stream over time and two options. 2) Write it as one sentence with numbers and a horizon. 3) In a spreadsheet, make an Inputs tab with columns for name, value, unit, source and how sure you are, and fill in at least six inputs. 4) Write your decision rule and a list of what the model leaves out. 5) Save the file with today\'s date in its name.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'fin201-14',
    title: 'Your project: build the model',
    minutes: 14,
    goals: [
      'Lay out a workbook with inputs, a schedule and results',
      'Build a month-by-month loan schedule with formulas',
      'Compare two options on the same footing',
    ],
    steps: [
      {
        say: "Today you build. You have a question and an inputs sheet. Now the model that answers it, using the discipline from lesson nine.",
        board: {
          title: 'The workbook\'s three tabs',
          lines: [
            'Inputs · Schedule · Results',
            'Blue text for numbers you type, black for formulas',
            'No typed numbers inside formulas',
            'One row on the Schedule for each month',
          ],
        },
      },
      {
        say: "The schedule is a table. Each row is one month. The start balance grows by interest, shrinks by the payment, and becomes the next row's start.",
        board: {
          title: 'The schedule columns',
          lines: [
            'A Month   B Start balance   C Interest',
            'D Payment   E End balance',
            'C = B × yearly rate ÷ 12',
            'E = B + C − D',
            'Next row\'s B = this row\'s E',
          ],
        },
      },
      { say: "Option A pays the regular payment plus $200. The regular payment comes from =PMT, and it sits in the Inputs tab so one cell feeds the whole sheet." },
      {
        say: "Here are the first rows for option A. Check yours against these numbers as you go. The last row is the interesting one.",
        board: {
          title: 'Option A, the first rows',
          lines: [
            'Month 1: start 12,000.00, interest 70.00',
            '   payment 570.53, end 11,499.47',
            'Month 2: start 11,499.47, interest 67.08',
            '   payment 570.53, end 10,996.03',
            'Month 23: a smaller last payment of 288.69',
          ],
        },
      },
      { say: "The last payment is the smaller of the usual payment and what is still owed. In the sheet that is =MIN, so the balance can never go below zero." },
      {
        check: {
          ask: 'In the schedule, what should the Interest cell in each row compute?',
          replies: ['The year\'s interest on the balance', 'Start balance × yearly rate', 'Start balance × yearly rate ÷ 12', 'End balance × yearly rate ÷ 12'],
          right: 2,
          why: 'Interest accrues monthly on what you owed at the start of that month. A yearly rate is divided by 12, and the end balance does not exist yet when interest is figured.',
        },
      },
      { say: "Build one row correctly. Check it by hand with a calculator. Only then fill down. A mistake copied down 36 rows is 36 mistakes." },
      {
        lab: {
          title: 'Building the schedule',
          at: 2,
          intro: 'Sit at the order desk. The slate holds the empty schedule for option A. We will fill it from your inputs and read the results.',
          steps: [
            {
              do: 'Fill in month 1',
              ask: 'The balance is $12,000 and the rate is 7% a year. What is month 1\'s interest?',
              replies: ['$70.00', '$840.00', '$7.00'],
              right: 0,
              why: '12,000 × 0.07 ÷ 12 = $70. Without the ÷ 12 you would get $840, a whole year of interest in one month.',
            },
            { do: 'Fill down to month 22', see: 'The balance sinks steadily. At the end of month 22 it is $287.02.' },
            {
              do: 'Work out month 23\'s last payment',
              ask: 'The balance is $287.02 and that month\'s interest is $1.67. What payment finishes the loan?',
              replies: ['$570.53', '$288.69', '$287.02'],
              right: 1,
              why: 'You owe the balance plus the interest: 287.02 + 1.67 = $288.69. Paying the full $570.53 would overpay. That is what =MIN prevents.',
            },
            { do: 'Add the savings column', see: 'After the loan ends, the cash that was going to it flows into savings at 4%: $281.83 in month 23, then $570.53 a month to month 36.' },
            { do: 'Read the Results tab', see: 'Option A: loan gone, $840.25 of interest, $7,861.29 saved. Option B: loan gone, $1,338.91 of interest, $7,636.31 saved.' },
          ],
          record: 'In your own words: why does option A end with more savings even though it saves nothing for the first 22 months?',
          after: 'The schedule shows the whole story month by month. That is what makes it a model and not a guess.',
        },
      },
      {
        say: "Option B is simpler on purpose: pay the regular $370.53 for 36 months, and save $200 a month at 4%. Both end debt-free, so they compare fairly.",
        board: {
          title: 'Option B and the Results tab',
          lines: [
            'B: pay $370.53 for 36 months, save $200 a month',
            'Savings = last month × (1 + 0.04 ÷ 12) + 200',
            'Results: interest paid, debt left, end savings',
            'A $7,861.29   B $7,636.31   A ahead by $224.98',
          ],
        },
      },
      { say: "Look at that honestly. A is ahead by about $225, roughly 3% of the final savings. Money questions are often close, and saying so is the right finding." },
      { say: "Label your formulas. A short note on a cell, like interest = start balance × yearly rate ÷ 12, helps a reader and helps you in six months." },
      { say: "Keep the model as simple as the question allows. A clear model of two plain options beats a clever one that nobody trusts." },
      {
        check: {
          ask: 'Why does the last payment use the smaller of the usual payment and the balance plus interest?',
          replies: ['To make the loan last longer', 'So the balance never goes below zero', 'To lower the interest rate', 'To round the payment'],
          right: 1,
          why: 'In the last month you owe less than the usual payment. Without the limit, the schedule would overpay and show a negative balance.',
        },
      },
      { say: "Freeze the top row and widen the columns. A table that is easy to read is a table where mistakes are easy to see." },
      { pause: 'Any questions so far? Building is the hands-on part, so tell me where your own sheet is getting stuck.' },
      {
        solve: {
          title: 'Interest in month 2',
          prompt: 'After month 1 of option A the balance is $11,499.47. What is month 2\'s interest at 7% a year, in dollars?',
          answer: 67.08,
          tolerance: 0.05,
          unit: 'dollars',
          accept: ['67.08', '$67.08'],
          hints: [
            'Interest = start balance × yearly rate ÷ 12.',
            '11,499.47 × 0.07 = 804.96. Then divide by 12.',
          ],
          solution: '11,499.47 × 0.07 ÷ 12 = 804.96 ÷ 12 = $67.08.',
          after: 'Down from $70.00 in month 1, because the balance is smaller. That is the benefit of paying early.',
        },
      },
      {
        solve: {
          title: 'The month the loan ends',
          prompt: 'Option A pays $570.53 a month on a $12,000 loan at 7% a year. The function NPER gives 22.5 months. In which whole month does the schedule\'s last payment fall?',
          answer: 23,
          unit: 'month',
          accept: ['23', 'month 23'],
          hints: [
            'You cannot make half a payment, so a fraction means one more payment.',
            'Round 22.5 up to the next whole month.',
          ],
          solution: 'NPER = 22.5, so 22 full payments leave a small balance. A 23rd, smaller payment clears it. The last payment is in month 23.',
          after: 'Month 23. The spreadsheet function and your schedule agree, which is a good sign.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does one row of your schedule lead to the next?',
          look: ['balance', 'interest', 'payment', 'next row', 'start'],
          model: 'Each row takes the start balance, adds a month of interest and subtracts the payment to get the end balance. That end balance becomes the next row\'s start balance, so the schedule carries forward month by month.',
        },
      },
      { say: "Build yours tonight, from your own inputs. Next lesson is the fun part: trying to break it." },
    ],
    recap: [
      'A clean workbook has an Inputs tab, a Schedule tab with one row a month, and a Results tab.',
      'Each row: interest = start balance × rate ÷ 12, end balance = start + interest − payment, then the next row starts there.',
      'Use MIN so the last payment cannot overpay, and build one row right before filling down.',
      'Compare options on the same footing, and report a small difference honestly as small.',
    ],
    words: [
      { term: 'schedule', means: 'A table that follows a balance month by month' },
      { term: 'end balance', means: 'What is still owed after a month\'s interest and payment' },
      { term: 'fill down', means: 'Copying a formula to the rows below it' },
      { term: 'MIN function', means: 'A function that returns the smaller of two numbers' },
      { term: 'results tab', means: 'The page that shows the answer to the question' },
    ],
    homework: {
      deed: 'Build the schedule and results tabs for your own project',
      how: '1) Open the file from last time and add a Schedule tab for your first option, one row per period. 2) Build the first row with formulas that point to your Inputs tab, and check it by hand. 3) Fill down, then build the second option. 4) Add a Results tab that shows the key numbers side by side and a one-line answer. 5) Save a new version with a note on what you added.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'fin201-15',
    title: 'Your project: check, stress and improve it',
    minutes: 14,
    goals: [
      'Check a model three ways: reconcile, second method and rough estimate',
      'Test it with extreme inputs and a sensitivity table',
      'Improve it using what a second person finds',
    ],
    steps: [
      {
        say: "A model that gives an answer is not the same as a model that gives the right answer. Today you try to break your own work, before someone else does.",
        board: {
          title: 'Try to break it',
          lines: [
            'Reconcile: the balance ends at zero',
            'Second method: a function agrees with the table',
            'Rough check: a back-of-envelope estimate',
            'Extremes: inputs where the answer is known',
            'Sensitivity: change the shaky inputs',
          ],
        },
      },
      {
        say: "Reconcile first. Totals must tie. What you paid in total must equal the loan plus the interest, to the penny.",
        board: {
          title: 'Reconcile the totals',
          lines: [
            'Final balance should read $0.00',
            'A paid 12,840.25 = 12,000 + 840.25 interest',
            'B paid 13,338.91 = 12,000 + 1,338.91 interest',
            'Interest A saves: 1,338.91 − 840.25 = $498.66',
          ],
        },
      },
      {
        check: {
          ask: 'Option A\'s schedule ends with a balance of $14.20 after the last payment. What is the most useful reaction?',
          replies: ['Round it to zero', 'Look for the cause, such as a missing MIN or a rate error', 'Add $14.20 to the savings', 'Ignore it, since it is small'],
          right: 1,
          why: 'A balance that does not tie to zero means a formula is wrong somewhere. Small errors are often big errors in disguise. Find the cause rather than patching the number.',
        },
      },
      {
        say: "Second method. Reach the same answer by a different route. A spreadsheet function should agree with your table.",
        board: {
          title: 'A second method',
          lines: [
            '=NPER(0.07/12, −570.53, 12000) gives 22.5 months',
            'Schedule: 22 full payments and a small 23rd',
            'Two routes, one answer: both are probably right',
            'If they disagree, one has a bug',
          ],
        },
      },
      { say: "Two independent methods that agree are strong evidence. If they disagree, one has a mistake, and you have just learned where to look." },
      { say: "Third, a rough check. It does not need to be exact. It needs to land in the right neighborhood and tell you if you are off by a factor of ten." },
      {
        check: {
          ask: 'Roughly, a $12,000 loan at 7% runs 2 years. Using an average balance near half the loan, about how much total interest?',
          replies: ['$420', '$840', '$1,680', '$8,400'],
          right: 1,
          why: 'Average balance 6,000 × 7% × 2 years = $840. The real figure is a little different, but this lands in the right neighborhood and would catch a slip of a decimal point.',
        },
      },
      {
        lab: {
          title: 'Audit a broken model',
          at: 0,
          intro: 'Come to the demonstration table. I have a copy of the loan model with a hidden fault. Your job is to find it, fix it and stress it.',
          steps: [
            { do: 'Open the broken sheet', see: 'Month 1 interest reads 840.00 on a $12,000 balance at 7%. The balance rises instead of falling, and never reaches zero.' },
            {
              do: 'Find the cause',
              ask: 'Which error explains an interest of 840.00 in month 1?',
              replies: ['The rate was not divided by 12', 'The payment was typed twice', 'The loan amount is wrong'],
              right: 0,
              why: '12,000 × 0.07 = 840, a full year of interest charged in one month. Dividing by 12 gives the correct $70.',
            },
            { do: 'Fix it and refill down', see: 'Month 1 interest reads 70.00. The final balance reaches $0.00 in month 23 and the totals tie out.' },
            {
              do: 'Test an extreme input',
              ask: 'Set the savings rate equal to the loan rate, 7%. What should the two options show?',
              replies: ['A far ahead', 'The same ending savings', 'B far ahead'],
              right: 1,
              why: 'If saving earns exactly what the loan costs, paying the loan early and saving instead are the same trade. The model shows both ending at $7,986.02.',
            },
            {
              do: 'Run a higher savings rate',
              ask: 'Set the savings rate to 8%. Which option ends ahead?',
              replies: ['Option A, paying the loan early', 'Option B, saving'],
              right: 1,
              why: 'At 8%, saving beats the loan\'s 7%, so B ends about $79 ahead. A guaranteed 8% on savings would be rare, though, and a risky return can also fall short.',
            },
          ],
          record: 'In your own words: which check caught the fault, and why would a total alone have missed it?',
          after: 'Checks catch what staring at numbers does not. A model you tried to break is a model you can trust.',
        },
      },
      {
        say: "That last test is a sensitivity table. Vary the shakiest input and watch the answer. Here is ours across several savings rates.",
        board: {
          title: 'Sensitivity: option A minus option B',
          lines: [
            'Savings at 2%: A ahead by $365',
            'Savings at 4%: A ahead by $225',
            'Savings at 6%: A ahead by $77',
            'Savings at 7%: equal. At 8%: B ahead by $79',
          ],
        },
      },
      { say: "Read it as a decision rule: pay the loan early unless you are sure savings will beat 7%. Accounts rarely do, and risky investments can fall." },
      { say: "Break-even is the best single fact in the model. It turns the whole question into one number you can compare with your own situation." },
      { say: "Next, ask someone to break it. Hand over the sheet with no explanation. Wherever they get confused is where your labels need work." },
      { say: "Keep a version note: date, what changed and why. When you fix a mistake, write it down. Never quietly change numbers a reader has seen." },
      { say: "Do each check the day you build, not the day before you share. A mistake found late costs more, and one found by a reader costs the most." },
      { pause: 'Any questions so far? If a check on your own sheet disagrees with itself, bring it here and we will find out why.' },
      {
        solve: {
          title: 'The break-even savings rate',
          prompt: 'You can pay a 7% loan early or save the same money. At what yearly savings rate do the two options end exactly equal, in percent?',
          answer: 7,
          unit: 'percent',
          accept: ['7', '7%', '7.0'],
          hints: [
            'Paying the loan early earns you the loan\'s rate by avoiding its interest.',
            'The options tie when saving earns exactly what the loan costs.',
          ],
          solution: 'Paying early saves interest at the loan\'s rate, 7%. Saving only matches that if it earns 7% too. At 7% the options end equal.',
          after: 'Seven percent, the loan\'s own rate. Break-even is often the loan rate or the hurdle rate itself.',
        },
      },
      {
        solve: {
          title: 'A rough check on total interest',
          prompt: 'Estimate the total interest on a $12,000 loan at 7% over 3 years, by using an average balance of half the loan: 6,000 × 7% × 3. What do you get, in dollars?',
          answer: 1260,
          unit: 'dollars',
          accept: ['1260', '$1,260'],
          hints: [
            'Average balance is 6,000. Multiply by the yearly rate and by the years.',
            '6,000 × 0.07 = 420 a year. Then times 3.',
          ],
          solution: '6,000 × 0.07 = 420 a year. 420 × 3 = $1,260. The exact figure, $1,339, is close, so the rough check agrees with the schedule.',
          after: 'About $1,260 against the real $1,339. Close enough to say the model is in the right range.',
        },
      },
      {
        note: {
          prompt: 'Write three checks you will run on your own model, including one extreme input where you know the answer.',
          example: 'The final balance must be zero. A function like NPER must agree. If both options earn the same rate, they must end equal.',
        },
      },
      { say: "Run those checks on your own model tonight. Next lesson we finish it and show it, including how to say it on a résumé." },
    ],
    recap: [
      'Check a model three ways: totals that reconcile, a second method that agrees, and a rough estimate in the right range.',
      'Test extremes where you know the answer, such as equal rates giving equal results.',
      'A sensitivity table shows how the decision changes as a shaky input moves, and break-even is the key fact.',
      'Have someone try to break it, keep a version note, and write down every fix.',
    ],
    words: [
      { term: 'reconcile', means: 'Make sure totals tie out exactly' },
      { term: 'sensitivity table', means: 'A table showing how the answer changes as one input changes' },
      { term: 'extreme input test', means: 'A check using inputs where the right answer is known' },
      { term: 'back-of-envelope', means: 'A quick rough estimate used to check a precise answer' },
      { term: 'version note', means: 'A written record of what changed and why' },
    ],
    homework: {
      deed: 'Check and stress-test your model, and ask a friend to break it',
      how: '1) Reconcile your model: the final balance and the total paid should tie out. 2) Check it a second way with a spreadsheet function or a hand calculation, and do a rough estimate. 3) Add a sensitivity table that changes your shakiest input to at least four values. 4) Remove private details, then give the sheet to a friend or family member with no explanation and note where they get confused. 5) Fix what you find and write a version note listing every change.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'fin201-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Turn a working sheet into a one-page summary a stranger can read',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: "Finishing is a skill. Most projects die at ninety percent. Today you turn a working sheet into something another person can read in two minutes.",
        board: {
          title: 'The one-page summary',
          lines: [
            'The question, in one sentence',
            'The answer and the key number, first',
            'A small table: the options side by side',
            'Break-even and what could go wrong',
            'Assumptions, and what the model leaves out',
          ],
        },
      },
      { say: "Lead with the answer. For our project: paying the loan early leaves about $225 more after 36 months, around 3%, unless savings can earn 7% or more." },
      { say: "Notice the honest wording. A small gap, a break-even, a condition. It does not oversell, and that restraint is exactly what makes a reader trust it." },
      {
        say: "Now clean up the workbook before anyone sees it. A few minutes here separates a school exercise from something you could hand a manager.",
        board: {
          title: 'Clean up the workbook',
          lines: [
            'Remove private details: account numbers, names',
            'Label every tab, input and result',
            'Freeze the header rows and check the formats',
            'Save the summary page as a PDF',
            'Name the file clearly, with the date',
          ],
        },
      },
      { say: "If the numbers are your real finances, share a copy with sample values. Privacy comes first. The method is what you are showing, not your balances." },
      {
        say: "Now put it on a résumé. A strong line has an action verb, what you did, a number, and the tool. No vague claims.",
        board: {
          title: 'The résumé line',
          lines: [
            'Action verb + what you did + a number + the tool',
            'Built a Google Sheets model comparing early loan',
            'payoff with saving over 36 months; tested 5 rates',
            'Not: responsible for helping with money projects',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Responsible for money projects', 'Built a spreadsheet model comparing loan payoff with saving over 36 months, tested 5 rates', 'Helped with finance stuff', 'Good at Excel and numbers'],
          right: 1,
          why: 'It starts with an action, says what was built, gives numbers, and names the tool. The others claim a skill without showing anything a reader can check.',
        },
      },
      {
        say: "In an interview, tell it as a story of about sixty seconds. Interviewers remember a clear story long after they forget a list of skills.",
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: a real question I had',
            'Task: decide with numbers, not a hunch',
            'Action: built the schedule, checked it, tested rates',
            'Result: the number, and what I learned',
            'Limit: one thing the model does not cover',
          ],
        },
      },
      { say: "Say the limit out loud. Interviewers trust someone who knows where the model stops. It shows judgment, which finance jobs really hire for." },
      {
        check: {
          ask: 'An interviewer asks what your model does not cover. What is the best answer?',
          replies: ['It covers everything', 'I would rather not say', 'It leaves out taxes and emergencies, so I treat it as a guide, not a guarantee', 'Nothing important'],
          right: 2,
          why: 'Naming real limits shows honesty and judgment. Claiming the model covers everything is a red flag, and dodging the question is worse.',
        },
      },
      { say: "Keep it where you can show it: a folder or a simple page with the PDF summary, a clean copy of the sheet, and a two-line description." },
      { say: "What next? FIN 301 prices investments, FIN 302 runs a firm's capital budgeting, and FIN 304 covers personal finance. This class sits under all three." },
      { say: "Beyond the game, the CFA Program is the best-known credential for investment work, and modeling courses build spreadsheet speed. Both take real time." },
      { pause: 'Any questions so far? Show me your summary page if you would like, and tell me one limit you would say in an interview.' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'Option A ends with $7,861.29 in savings and option B with $7,636.31, both debt-free. By what percent of B\'s balance is A ahead? Give it in percent.',
          answer: 2.95,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'First the gap: 7,861.29 − 7,636.31.',
            'The gap is $224.98. Divide by 7,636.31 and multiply by 100.',
          ],
          solution: 'Gap = 7,861.29 − 7,636.31 = 224.98. 224.98 ÷ 7,636.31 = 0.02946, or about 2.95%.',
          after: 'About three percent. Saying a small gap is small is part of reporting honestly.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project. Start with an action verb, say what you built or compared, include a number and name the tool.',
          starter: 'Responsible for helping with money stuff.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with an action verb', uses: '^\\s*(Built|Created|Modeled|Compared|Analyzed|Designed|Developed|Calculated|Tested)' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the tool', uses: 'Excel|Sheets|spreadsheet|workbook|model' },
            { name: 'Avoids vague phrases', lacks: 'responsible for|duties included|helped with|stuff' },
          ],
          hints: [
            'Begin with Built, Compared or Analyzed, and say what the model compared.',
            'Add a real number, such as the months, the dollars or the scenarios tested, and name the spreadsheet.',
          ],
          solution: 'Built a Google Sheets model that compared paying off a $12,000 loan early with saving instead, and tested five savings-rate scenarios over 36 months.',
          review: 'Look for a strong action verb, a clear description of what was compared, real numbers and a named tool. No vague phrases.',
          after: 'A reader can picture exactly what you did. That is what a résumé line is for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a money model trustworthy enough to show another person?',
          look: ['inputs', 'source', 'checked', 'assumption', 'break-even'],
          model: 'It has labeled inputs with sources, formulas that point to them, and checks that reconcile and agree with a second method. It states its assumptions and limits, and shows how the answer changes as the shaky inputs change.',
        },
      },
      { say: "That is the class, and you have a real project to show for it. Take the final test when you are ready, and then keep modeling real questions." },
    ],
    recap: [
      'A one-page summary leads with the answer and the key number, then the table, the break-even and the limits.',
      'Clean the workbook, remove private details, label everything and save a PDF.',
      'A résumé line: action verb, what you did, a number and the tool. Tell it as a sixty-second story with one honest limit.',
      'FIN 301, 302 and 304 are the next steps, and the CFA Program and financial modeling courses go further.',
    ],
    words: [
      { term: 'one-page summary', means: 'A short page that gives the question, answer, numbers, risks and assumptions' },
      { term: 'portfolio', means: 'A collection of your finished work to show others' },
      { term: 'action verb', means: 'A verb such as built or compared that starts a résumé line' },
      { term: 'limitation', means: 'Something your model does not cover, stated honestly' },
      { term: 'CFA Program', means: 'A professional course and exam series for investment work' },
    ],
    homework: {
      deed: 'Finish your project: a one-page summary, a clean file and a résumé line',
      how: '1) Write a one-page summary: your question, the answer first with the key number, a small table, the break-even and risks, and your assumptions and limits. 2) Clean the workbook: remove private details, label everything and save the summary as a PDF. 3) Write one résumé line with an action verb, a number and the tool. 4) Practice a sixty-second spoken story, including one limit, and record it on your phone. 5) Show the summary to one real person and note what they ask.',
      link: 'https://www.investor.gov',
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
  {
    ask: 'You will deposit $100 at the end of each month for 2 years into an account paying 3% a year, compounded monthly. Which r and n go in the formula?',
    replies: ['r = 3%, n = 2', 'r = 0.25%, n = 24', 'r = 0.25%, n = 2', 'r = 3%, n = 24'],
    right: 1,
    why: 'Monthly deposits need a monthly rate, 3% ÷ 12 = 0.25%, and 2 × 12 = 24 months. The other options mix a yearly rate with months or a monthly rate with years.',
  },
  {
    ask: '$1,000 grows to $1,210 in 2 years with yearly compounding. What yearly rate did it earn?',
    replies: ['10%', '10.5%', '21%', '5%'],
    right: 0,
    why: '(1,210 ÷ 1,000)^(1/2) = 1.10, so 10% a year. The 10.5% answer splits the 21% total into halves and ignores that year two earns interest on year one.',
  },
  {
    ask: 'A bond has a 6% coupon on $1,000 face and pays semiannually. What does each payment look like?',
    replies: ['$60 once a year', '$60 every six months', '$30 once a year', '$30 every six months'],
    right: 3,
    why: 'The yearly coupon is $60, paid in two halves of $30, one every six months. A yield for the bond is then also halved for each period.',
  },
  {
    ask: 'A bond sells at a discount, below its face value. How does its yield to maturity compare with its coupon rate?',
    replies: ['Lower', 'Equal', 'Higher', 'It cannot be compared'],
    right: 2,
    why: 'Buying below par means you also gain as the price rises to face value, so the yield to maturity beats the coupon rate. At par they match, and above par the yield is lower.',
  },
  {
    ask: 'Two funds with standard deviations of 20% and 10% are mixed 50/50. Their correlation is 0. What is the mix\'s standard deviation?',
    replies: ['15%', 'About 11.2%', '30%', '7.5%'],
    right: 1,
    why: 'Variance = 0.25 × 0.04 + 0.25 × 0.01 = 0.0125, and its square root is about 11.2%. The 15% answer is the weighted average, which ignores diversification.',
  },
  {
    ask: 'A machine costs $100,000 and saves the same amount each year for 5 years. The annuity factor at the hurdle rate is 3.79. What yearly saving gives an NPV of zero?',
    replies: ['About $26,385', 'About $20,000', 'About $37,900', 'About $100,000'],
    right: 0,
    why: 'Savings × 3.79 must equal the cost, so savings = 100,000 ÷ 3.79, about $26,385. Anything less loses value at that hurdle rate.',
  },
  {
    ask: 'A project costs $90,000 plus $10,000 of working capital that is recovered at the end. How is it treated in the cash flows?',
    replies: ['As a sunk cost', 'Ignored, since it comes back', 'Year 0 outflow of $100,000, and $10,000 back at the end', 'Year 0 outflow of only $90,000'],
    right: 2,
    why: 'Working capital is cash tied up. It goes out at the start and returns at the end, so both belong in the table. Leaving them out overstates the NPV.',
  },
  {
    ask: 'Cell A1 holds −10,000, today\'s cost. Cells B1 to D1 hold 4,000 each for the next three years. Which formula gives the NPV at 10%?',
    replies: ['=NPV(0.10, B1:D1)', '=NPV(0.10, A1:D1)', '=NPV(0.10, A1:D1) / 1.10', '=A1 + NPV(0.10, B1:D1)'],
    right: 3,
    why: 'A spreadsheet NPV starts discounting at the end of period one, so today\'s cost stays outside and is added in. The first option leaves the cost out, and the others discount it.',
  },
  {
    ask: 'An analyst\'s projection assumes 9% returns for 20 years. What is the honest way to present it?',
    replies: ['Show only 9%, since it is the best guess', 'Show a range, state the assumptions and say it is not a promise', 'Round 9% up to 10% so it looks better', 'Leave the assumption out so it does not distract'],
    right: 1,
    why: 'A single number can read as a promise. Showing a range and the assumptions lets the reader judge, and saying it is an illustration keeps the report honest.',
  },
  {
    ask: 'Your project\'s loan schedule ends with a balance that is not zero after the last payment. What is the best next step?',
    replies: ['Ignore it, since it is small', 'Type zero over the balance', 'Trace the schedule for the cause, such as a rate not divided by 12', 'Add a larger final payment'],
    right: 2,
    why: 'A balance that does not tie out means a formula is wrong somewhere. Patching the number hides the error. Find the cause and fix the formula so the whole table is right.',
  },
];
