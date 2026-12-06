// FIN 301 — Investments. Professor Kwabena Asamoah, the Trading Floor, in the
// Goldmark Exchange. Sixteen lessons in four units and the final test; the shape is written at the
// top of ./index.js. This is education, not personal investment advice.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'fin301-1',
    title: 'Stocks, bonds, funds and how markets trade them',
    minutes: 13,
    goals: [
      'Tell stocks, bonds, mutual funds and ETFs apart',
      'Read a bid, an ask and the spread, and choose a market or limit order',
      'Show how a small fee grows into a large cost over years',
    ],
    steps: [
      {
        say: "Welcome to Investments. In Principles of Finance you learned to value money. Now you choose what to own, and how to buy it. I will keep it practical.",
        board: {
          title: 'What you can own',
          lines: [
            'Stock: a share of ownership in a company',
            'Bond: a loan you make, repaid with interest',
            'Fund: a basket of stocks or bonds, bought as one thing',
            'Each is bought and sold on a market',
          ],
        },
      },
      { say: "A stock is ownership. You claim whatever is left after everyone else is paid, and often get a vote. You earn dividends and any rise in price." },
      { say: "A bond is a loan. You get fixed interest and your money back. In bankruptcy lenders are paid before stockholders: safer, and lower pay." },
      {
        say: "Buying dozens of stocks one by one is slow. A fund pools many investors' money and buys a basket. Two forms matter most.",
        board: {
          title: 'Mutual funds and ETFs',
          lines: [
            'Mutual fund: bought from the fund company at one price a day',
            'ETF (exchange-traded fund): trades all day like a stock',
            'Index fund: holds a basket that copies an index',
            'Active fund: a manager picks, hoping to beat the index',
          ],
        },
      },
      { say: "An index tracks a group of stocks. The S&P 500 holds about 500 large U.S. companies, weighted by size. An index fund just owns them all." },
      {
        check: {
          ask: "Which describes an index fund?",
          replies: ["A manager picks the stocks she thinks will win", "A basket built to copy a market index", "A loan to a company", "A fund that only trades once a year"],
          right: 1,
          why: "An index fund copies an index, so it needs no star picker and is usually cheap. Active funds are the ones that try to beat the market.",
        },
      },
      {
        say: "Every fund charges an expense ratio, a yearly percentage of what you hold. It sounds small. Over decades it is not.",
        board: {
          title: 'Fee drag',
          lines: [
            '$10,000 for 30 years, market return 7% a year',
            'Fund A keeps 6.95% (fee 0.05%): $75,063',
            'Fund B keeps 6.00% (fee 1.00%): $57,435',
            'The fee costs you $17,628, almost a quarter of the pile',
          ],
        },
      },
      { say: "You pay that fee every year, whether the fund does well or badly. Fees are one of the few things in investing you can control." },
      { say: "Odalys makes the same point from her side of the board: she cannot promise you a return, but she can show you every cost before you trade." },
      { say: "Where do trades happen? A company first sells shares in a primary market. After that, owners trade in a secondary market, like an exchange." },
      {
        say: "Every stock has two prices. Buyers will pay the bid. Sellers want the ask. The gap is the spread, and market-makers like Odalys earn it.",
        board: {
          title: 'Bid, ask, spread',
          lines: [
            'Bid $49.90: the most a buyer will pay now',
            'Ask $50.10: the least a seller will take now',
            'Spread = $0.20, or 0.4% of the $50.00 midpoint',
            'You buy at the ask and sell at the bid',
          ],
        },
      },
      {
        lab: {
          title: 'Placing two orders',
          at: 2,
          intro: "Come over to the order desk. Winston has a slate ready. The stock is quoted at 49.90 bid, 50.10 ask. Let us place two kinds of order.",
          steps: [
            { do: "Place a market buy for 100 shares", see: "It fills at once at the ask, $50.10. Cost: $5,010. Winston: \"A market order buys now, at whatever the going price is.\"" },
            {
              do: "Sell the 100 shares right back",
              ask: "You sell immediately at the bid. How much did the round trip cost you?",
              replies: ["$0", "$20", "$200"],
              right: 1,
              why: "You bought at 50.10 and sold at 49.90, a loss of 20 cents a share, or $20 on 100 shares. That is the spread, the cost of trading right now.",
            },
            { do: "Place a limit buy at $49.90 for 100 shares", see: "It waits on the book. A limit order trades only at your price or better. Nothing happens yet." },
            {
              do: "Watch the price jump to $52 and never come back",
              ask: "Your limit order is still waiting at 49.90. Does it fill?",
              replies: ["Yes, at $49.90", "No, it sits unfilled and you miss the move", "Yes, at $52"],
              right: 1,
              why: "A limit order guarantees the price, not the trade. A market order guarantees the trade, not the price. Pick which you care about more.",
            },
          ],
          record: "In your own words: when would you pick a limit order over a market order?",
          after: "Most small investors in liquid stocks and ETFs do fine with simple orders. Limit orders matter for thin markets and big moves.",
        },
      },
      {
        say: "One more detail. In the U.S., a stock trade settles the next business day, called T+1. Most brokers charge no commission on stock or ETF trades.",
        board: {
          title: 'The real costs of trading',
          lines: [
            'Spread: paid on every trade',
            'Fund expense ratio: paid every year',
            'Taxes on gains and dividends, in taxable accounts',
            'Commissions: now zero at most U.S. brokers',
          ],
        },
      },
      {
        check: {
          ask: "A stock is quoted 24.90 bid and 25.10 ask. You want it now and care most about getting it quickly. Which order fits?",
          replies: ["A limit buy at $24.00", "A market buy", "A limit sell at $26.00"],
          right: 1,
          why: "A market order fills right away at the ask. A limit buy far below the market may never fill, and a sell order is the wrong direction.",
        },
      },
      { pause: "Questions? Spreads and fees look tiny on a single trade. They are the quiet reason many investors trail the market." },
      {
        solve: {
          title: 'The cost of the spread',
          prompt: "A stock is quoted 24.90 bid and 25.10 ask. If you buy at the ask and sell at once at the bid, what do you lose, as a percent of the $25.00 midpoint?",
          answer: 0.8,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            "Spread = ask minus bid, in dollars per share.",
            "25.10 − 24.90 = 0.20. Then 0.20 ÷ 25.00.",
          ],
          solution: "Spread = 25.10 − 24.90 = $0.20. As a percent of the $25.00 midpoint: 0.20 ÷ 25.00 = 0.008 = 0.8%.",
          after: "Eight tenths of a percent, just to trade in and out. Liquid stocks have far smaller spreads.",
        },
      },
      {
        solve: {
          title: 'Ten years of fees',
          prompt: "You invest $10,000 for 10 years. Fund A grows 7.9% a year after its fee. Fund B grows 6.9% a year after its fee. How many dollars more is Fund A worth at the end?",
          answer: 1901.74,
          tolerance: 10,
          unit: 'dollars',
          hints: [
            "Compute each pile: 10,000 × 1.079^10 and 10,000 × 1.069^10.",
            "About 21,390 and 19,488. Subtract.",
          ],
          solution: "Fund A: 10,000 × 1.079^10 = $21,390.18. Fund B: 10,000 × 1.069^10 = $19,488.44. The difference is $1,901.74, from one point of fee.",
          after: "One percentage point of fee cost about a sixth of your gain, in just ten years.",
        },
      },
      {
        note: {
          prompt: "In your own words: why can a fund with a low fee beat a fund with a smarter manager?",
          example: "The fee is certain every year, while a manager's skill is not. A small fee compounds into a big cost, so a cheap fund keeps more of the market's return.",
        },
      },
      { say: "Next time, we turn from single assets to a whole portfolio, and why mixing them well is the closest thing finance has to a free lunch." },
    ],
    recap: [
      "A stock is ownership, a bond is a loan, and funds hold baskets of both. ETFs trade all day, mutual funds once a day.",
      "Index funds copy a market index with no stock-picking, and usually cost very little.",
      "Buy at the ask and sell at the bid. A market order trades now at the going price, and a limit order sets your price.",
      "Fees and spreads compound against you. One point of fee can eat a large share of long-run gains.",
    ],
    words: [
      { term: 'expense ratio', means: "A fund's yearly fee as a percent of your holding" },
      { term: 'index fund', means: 'A fund built to copy a market index' },
      { term: 'ETF', means: 'A fund that trades on an exchange all day like a stock' },
      { term: 'bid / ask', means: 'The best price to sell at / the best price to buy at' },
      { term: 'spread', means: 'The gap between the ask and the bid' },
      { term: 'limit order', means: 'An order that trades only at your price or better' },
    ],
    homework: {
      deed: 'Compare the fees of two real funds and compute the 30-year cost',
      how: "On a fund company's site, find two funds that track the same index, such as the S&P 500, and compare their expense ratios. Assume 7% a year before fees and $10,000 for 30 years. Compute the final value of each in a spreadsheet and write the dollar difference.",
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'fin301-2',
    title: 'Portfolio theory and diversification',
    minutes: 13,
    goals: [
      'Compute the return and risk of a two-asset portfolio',
      'Explain why correlation decides how much diversification helps',
      'Compare investments with the Sharpe ratio',
    ],
    steps: [
      {
        say: "Harry Markowitz won a Nobel Prize for one insight. Do not judge an asset alone. Judge what it does to your whole portfolio.",
        board: {
          title: 'Portfolio Theory',
          lines: [
            'Return of a portfolio = weighted average of returns',
            'Risk is NOT a weighted average',
            'It depends on how the assets move together',
            'Correlation: from −1 to +1',
          ],
        },
      },
      { say: "Start with return. If you hold 60% in A returning 10% and 40% in B returning 5%, your expected return is 0.6 × 10 + 0.4 × 5 = 8%. Easy." },
      { say: "Risk is different. Mixing two risky assets can give less risk than either. The reason is correlation: how closely the two move together." },
      {
        say: "Here is the formula. Do not memorize it, but notice the last term. That is where correlation lives.",
        board: {
          title: 'Two-asset portfolio risk',
          lines: [
            'σp² = w1²σ1² + w2²σ2² + 2·w1·w2·ρ·σ1·σ2',
            'w = weights (add to 1), σ = standard deviation, ρ = correlation',
            'σ1 = 20%, σ2 = 10%, ρ = 0.2, 50/50:',
            'σp² = 0.01 + 0.0025 + 0.002 = 0.0145,  σp = 12.04%',
          ],
        },
      },
      { say: "Look at that. A plain average of 20% and 10% would be 15%. The mix has only 12.04%. That gap is the diversification benefit." },
      {
        say: "How big is the benefit? It depends on ρ. Lower correlation, bigger benefit. At +1 there is none.",
        board: {
          title: 'Correlation decides the benefit',
          lines: [
            '50/50 of σ1 = 20% and σ2 = 10%:',
            'ρ = +1:   σp = 15%   (just the average, no benefit)',
            'ρ = +0.2: σp = 12.04%',
            'ρ = −1:   σp = 5%    (a big benefit)',
          ],
        },
      },
      {
        check: {
          ask: "You own a tech fund. Which second holding most reduces your portfolio's risk, if returns and risk are similar?",
          replies: ["Another tech fund, correlation near +0.95", "A fund that moves opposite to tech, correlation near −0.3", "The same tech fund again"],
          right: 1,
          why: "Lower correlation brings more reduction. Two tech funds move almost together, so they add little diversification.",
        },
      },
      {
        lab: {
          title: 'The two-asset dial',
          at: 0,
          intro: "Come to the demonstration table. I have a dial that mixes a risky asset (SD 20%) and a safer one (SD 10%), correlation 0.2. Turn it and read the risk.",
          steps: [
            { do: "Put everything in the safer asset", see: "The portfolio's SD is 10%. All the risk is that of the one asset." },
            { do: "Turn the dial to 50/50", see: "SD is 12.04%, below the 15% plain average. Mixing has helped already." },
            {
              do: "Find the lowest-risk mix",
              ask: "Which mix has the lowest SD? (Try 0%, 14% and 50% in the risky asset.)",
              replies: ["All in the safer asset, 0% risky", "About 14% risky, 86% safer", "50/50"],
              right: 1,
              why: "At 14% risky the SD is only 9.6%, lower than the safer asset alone. Adding a bit of a riskier asset can cut total risk if they do not move together.",
            },
            { do: "Set correlation to +1 and read 50/50", see: "SD jumps to 15%, exactly the average. When assets move in lock step, mixing buys nothing." },
          ],
          record: "In your own words: why can adding a risky asset make a portfolio safer?",
          after: "That is the surprise at the heart of portfolio theory. Risk adds up less than you would guess.",
        },
      },
      {
        say: "Now return per unit of risk. The Sharpe ratio is the extra return over a risk-free rate, divided by the standard deviation. Higher is better.",
        board: {
          title: 'The Sharpe ratio',
          lines: [
            'Sharpe = (return − risk-free rate) ÷ SD',
            'Fund A: return 9%, SD 15%, risk-free 3%',
            'Sharpe = (9 − 3) ÷ 15 = 0.40',
            'It asks: how much extra return per unit of risk?',
          ],
        },
      },
      { say: "Use it to compare funds that take different risks. A fund returning 12% is not better than one returning 8% if it needed twice the risk to do it." },
      {
        check: {
          ask: "Fund X: 8% return, SD 10%. Fund Y: 12% return, SD 20%. Risk-free rate is 2%. Which has the higher Sharpe ratio?",
          replies: ["Y, because it returns more", "X, 0.60 against 0.50", "They are equal"],
          right: 1,
          why: "X: (8 − 2) ÷ 10 = 0.60. Y: (12 − 2) ÷ 20 = 0.50. Y returns more but takes disproportionately more risk.",
        },
      },
      {
        say: "Many mixes exist. The best ones give the highest return for each level of risk. We call that set the efficient frontier.",
        board: {
          title: 'Using the idea',
          lines: [
            'Efficient frontier: best return for each level of risk',
            'Add a risk-free asset: mix cash with a risky fund',
            '70% fund (9%, SD 15%) + 30% bills (3%):',
            'Return 7.2%, SD 10.5%',
          ],
        },
      },
      { say: "In practice you mix asset classes: U.S. stocks, international stocks, bonds. Rebalancing keeps your mix near target as prices drift." },
      { say: "One caution. Correlations are not fixed. In a crisis, like 2008, many assets fell together. Diversification helps less then, but it still helps." },
      { pause: "Any questions? Next we try to put a price on a single stock." },
      {
        solve: {
          title: 'Risk of a two-stock mix',
          prompt: "Stock A and Stock B each have a standard deviation of 20%. Their correlation is 0.5. You hold 50% in each. What is the portfolio's standard deviation, in percent?",
          answer: 17.32,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            "Variance = 0.5²×0.2² + 0.5²×0.2² + 2×0.5×0.5×0.5×0.2×0.2.",
            "That is 0.01 + 0.01 + 0.01 = 0.03. Take the square root.",
          ],
          solution: "Variance = 0.25×0.04 + 0.25×0.04 + 2×0.25×0.5×0.04 = 0.01 + 0.01 + 0.01 = 0.03. SD = √0.03 = 0.1732, or 17.32%.",
          after: "17.3%, below the 20% of each stock. A correlation of 0.5 still helps.",
        },
      },
      {
        solve: {
          title: 'Which fund is better for its risk?',
          prompt: "A fund earned 11% with a standard deviation of 16%. The risk-free rate is 3%. What is its Sharpe ratio?",
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            "Sharpe = (return − risk-free rate) ÷ SD.",
            "(11 − 3) ÷ 16 = 8 ÷ 16.",
          ],
          solution: "Excess return = 11% − 3% = 8%. Sharpe = 8 ÷ 16 = 0.50.",
          after: "0.50. Now you have a yardstick for comparing any two funds.",
        },
      },
      {
        note: {
          prompt: "In your own words: what does correlation measure, and why does it matter more than any one asset's risk?",
          example: "Correlation measures how much two assets move together. Low correlation means one zigs while the other zags, so combined risk falls below the average of their risks.",
        },
      },
      { say: "You now own the idea behind every target-date fund and every sensible portfolio. Hold on to it: assets are judged by what they add to the whole." },
    ],
    recap: [
      "A portfolio's expected return is the weighted average, but its risk is lower than the weighted average when correlation is below 1.",
      "The lower the correlation, the bigger the diversification benefit. At +1 there is none.",
      "The Sharpe ratio, (return − risk-free) ÷ SD, compares investments by return per unit of risk.",
      "Correlations rise in crises, so diversification helps less when you need it most, but it still helps.",
    ],
    words: [
      { term: 'correlation', means: 'How closely two assets move together, from −1 to +1' },
      { term: 'diversification benefit', means: 'The risk removed by mixing assets that move differently' },
      { term: 'Sharpe ratio', means: 'Extra return over the risk-free rate per unit of risk' },
      { term: 'efficient frontier', means: 'The mixes with the highest return for each level of risk' },
      { term: 'asset allocation', means: 'How money is divided among stocks, bonds and others' },
      { term: 'rebalancing', means: 'Trading back to your target mix after prices drift' },
    ],
    homework: {
      deed: 'Compute the risk of a two-fund portfolio of your own',
      how: "Pick two real funds, for example a U.S. stock fund and a bond fund. Look up each one's 10-year annualized return and standard deviation, and assume a correlation of 0.2. In a spreadsheet, compute the risk of a 60/40 mix and compare it with the plain weighted average.",
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'fin301-3',
    title: 'Valuing a stock: DCF and multiples',
    minutes: 14,
    goals: [
      'Value a company with a discounted cash flow and a terminal value',
      'Move from enterprise value to a value per share',
      'Value a stock with multiples and know what they hide',
    ],
    steps: [
      {
        say: "Price is what the market asks today. Value is what a business is worth. Investors spend their careers on the gap. I will show you the two main tools.",
        board: {
          title: 'Two ways to value a stock',
          lines: [
            'DCF: discount the cash the business will make',
            'Multiples: price it like similar companies',
            'DCF says what it is worth. Multiples say what others pay.',
            'Use both as a check on each other',
          ],
        },
      },
      { say: "A DCF is the present value you already know, applied to a company. Forecast the cash it frees up, then discount it at a rate that reflects the risk." },
      {
        say: "The cash is free cash flow: what the business makes after taxes and after the spending it needs to keep running. Lenders and owners share it.",
        board: {
          title: 'Building a DCF',
          lines: [
            '1. Forecast free cash flow (FCF) for each year',
            '2. Pick a discount rate, the WACC',
            '3. Add a terminal value for all the years after',
            '4. Discount all of it: enterprise value (EV)',
          ],
        },
      },
      { say: "The WACC is the blended cost of the company's debt and equity. You will build one in Corporate Finance. For now it is simply given." },
      { say: "You cannot forecast forever. After five or ten years you stop and assume steady growth. That final lump is the terminal value." },
      {
        say: "Terminal value is the growing-perpetuity formula from Principles of Finance, with free cash flow for dividends. Here is the full example.",
        board: {
          title: 'DCF example ($ millions)',
          lines: [
            'FCF: yr 1 = 100, yr 2 = 110, yr 3 = 120.  WACC 9%, g = 3%',
            'TV at yr 3 = 120 × 1.03 ÷ (0.09 − 0.03) = 2,060',
            'PV of FCF = 91.74 + 92.59 + 92.66 = 277.0',
            'PV of TV = 2,060 ÷ 1.09^3 = 1,590.7.  EV = 1,867.7',
          ],
        },
      },
      {
        say: "EV is the whole business. Lenders own part of it. Subtract net debt, which is debt minus cash, to find the owners' share. Then divide by shares.",
        board: {
          title: 'From EV to a price per share',
          lines: [
            'Equity value = EV − debt + cash',
            'Net debt = $300 million; EV = $1,867.7 million',
            'Equity = 1,867.7 − 300 = $1,567.7 million',
            'Shares 50 million: value per share = $31.35',
          ],
        },
      },
      {
        check: {
          ask: "A company's enterprise value is $800 million. It has $200 million of debt and $50 million of cash. What is the equity value?",
          replies: ["$600 million", "$650 million", "$850 million", "$1,050 million"],
          right: 1,
          why: "Equity = EV − debt + cash = 800 − 200 + 50 = $650 million. Lenders have the first claim, and cash is yours.",
        },
      },
      { say: "Look at the example again. The terminal value is 85% of the total. Most of a DCF is a guess about the far future. That is a warning." },
      {
        say: "Test how fragile it is. Change one input and watch the value move. This is why every DCF should come with a range, not a single number.",
        board: {
          title: 'Sensitivity (enterprise value)',
          lines: [
            'Base case (WACC 9%, g 3%): $1,868 million',
            'WACC 8% instead of 9%: $2,245 million (+20%)',
            'Growth 2% instead of 3%: $1,627 million (−13%)',
            'One point of WACC moves the answer by a fifth',
          ],
        },
      },
      {
        say: "Now multiples. The price-to-earnings ratio, P/E, is price over earnings per share. Take similar companies' typical P/E and apply it to yours.",
        board: {
          title: 'Valuing with multiples',
          lines: [
            'P/E = price ÷ earnings per share',
            'EV/EBITDA = enterprise value ÷ EBITDA, operating earnings',
            'Peers\' P/E: 12, 15, 18. Median 15',
            'EPS $2.40 × 15 = $36.00',
          ],
        },
      },
      {
        lab: {
          title: 'The comparables board',
          at: 1,
          intro: "Come over to the price board. Odalys has posted three similar companies. Let us value a fourth by what the market pays for the others.",
          steps: [
            { do: "Read the three peers' P/E ratios", see: "The board shows 12, 15 and 18. Odalys: \"Pick peers in the same business, with similar growth and risk. That matters more than the arithmetic.\"" },
            {
              do: "Apply the median P/E to our company's EPS of $2.40",
              ask: "The median P/E is 15. What price does it imply?",
              replies: ["$28.80", "$36.00", "$43.20"],
              right: 1,
              why: "2.40 × 15 = $36.00. The 12 and 18 give $28.80 and $43.20, a range worth reporting.",
            },
            {
              do: "Spot a one-time $0.60 gain inside the $2.40 EPS",
              ask: "Which earnings should you multiply?",
              replies: ["$2.40, the reported number", "$1.80, the recurring earnings", "Either gives the same answer"],
              right: 1,
              why: "A one-time gain will not repeat. Multiplying it by 15 would pay for money that is already gone. Use recurring earnings: 1.80 × 15 = $27.",
            },
            { do: "Switch to EV/EBITDA for two firms with very different debt", see: "EBITDA is earnings before interest, taxes, depreciation and amortization. It sits before debt costs, so firms compare fairly. P/E is skewed by heavy debt." },
          ],
          record: "In your own words: what are two ways a multiple can mislead you?",
          after: "A multiple is a fast way to see what others pay. It is only as good as the peers you choose.",
        },
      },
      { say: "Compare the two. A DCF is built from the business itself but needs guesses. Multiples need fewer guesses but borrow the market's mood." },
      {
        check: {
          ask: "Most analysts treat a DCF's result as a range rather than one number. Why?",
          replies: ["Spreadsheets cannot store one number", "Small changes in WACC or growth shift the value a lot", "The formula is only approximately true", "Investors are told to"],
          right: 1,
          why: "Terminal value dominates, and it depends on WACC and growth. A one-point change moves the value by double digits.",
        },
      },
      { pause: "Questions? Valuation is craft, not an answer key. Bring up anything that feels like false precision." },
      {
        solve: {
          title: 'The terminal value',
          prompt: "A company's free cash flow in its final forecast year is $200 million. The WACC is 10% and long-run growth is 3%. What is the terminal value in that year, in millions?",
          answer: 2942.86,
          tolerance: 2,
          unit: 'million dollars',
          accept: ['2942.86', '2,942.86'],
          hints: [
            "Next year's cash flow is the last year's times (1 + g).",
            "TV = 200 × 1.03 ÷ (0.10 − 0.03) = 206 ÷ 0.07.",
          ],
          solution: "TV = FCF × (1 + g) ÷ (WACC − g) = 200 × 1.03 ÷ 0.07 = 206 ÷ 0.07 = 2,942.86 million.",
          after: "About $2.9 billion, in the final year's dollars. You would then discount it back to today.",
        },
      },
      {
        solve: {
          title: 'The price per share',
          prompt: "A DCF gives an enterprise value of $2,000 million. The company has $600 million of debt, $100 million of cash and 50 million shares. What is the value per share, in dollars?",
          answer: 30,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            "Equity value = EV − debt + cash.",
            "2,000 − 600 + 100 = 1,500. Divide by 50 million shares.",
          ],
          solution: "Equity value = 2,000 − 600 + 100 = $1,500 million. Per share: 1,500 ÷ 50 = $30.00.",
          after: "$30 a share. If it trades at $24, the DCF says it is cheap, if you believe the forecast.",
        },
      },
      {
        note: {
          prompt: "In your own words: why does a DCF depend so much on the terminal value, and what does that mean for how far to trust it?",
          example: "Most of the value sits in years after the forecast, which depend on guesses about WACC and growth. A small change in either shifts the answer a lot, so I should treat it as a range.",
        },
      },
      { say: "Next, whether any of this beats the market. The honest answer is part of the next lesson, along with what goes wrong in our own heads." },
    ],
    recap: [
      "A DCF discounts forecast free cash flow, plus a terminal value, at the WACC to get enterprise value.",
      "Equity value = EV − debt + cash. Divide by the number of shares for a value per share.",
      "Terminal value is often most of the total, so small changes in WACC or growth swing the answer. Report a range.",
      "Multiples such as P/E price a company like its peers. They are quick, but only as good as the peers and the earnings used.",
    ],
    words: [
      { term: 'free cash flow (FCF)', means: 'Cash left after taxes and the spending needed to run the business' },
      { term: 'terminal value', means: 'The value of all cash flows after the forecast period' },
      { term: 'enterprise value (EV)', means: 'The value of the whole business, before subtracting debt' },
      { term: 'net debt', means: 'Debt minus cash' },
      { term: 'P/E ratio', means: 'Price per share divided by earnings per share' },
      { term: 'comparables', means: 'Similar companies used to set a multiple' },
    ],
    homework: {
      deed: 'Build a one-page valuation of a real company with a DCF and a P/E check',
      how: "Pick a company you know. From its latest annual report or a free finance site, take free cash flow, net debt and shares. Project 5 years of growth, choose a WACC and a growth rate, and compute a value per share. Then compare it with a peers' median P/E times EPS.",
      link: 'https://www.sec.gov/edgar',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'fin301-4',
    title: 'Efficient markets and investor behavior',
    minutes: 13,
    goals: [
      'State the efficient market hypothesis and its three forms',
      'Explain why beating the market is hard and what luck can look like',
      'Name common investor biases and a rule that guards against each',
    ],
    steps: [
      {
        say: "Last question: can you beat the market? One idea says no, because prices already know everything. Another says people are not so rational.",
        board: {
          title: 'Efficient Markets and Behavior',
          lines: [
            'Efficient market: prices already reflect available information',
            'So price changes come from news, which is unpredictable',
            'Behavioral finance: people make predictable mistakes',
            'Both are partly right',
          ],
        },
      },
      {
        say: "Eugene Fama described three levels of efficiency, by what information is already in the price.",
        board: {
          title: 'Three forms of market efficiency',
          lines: [
            'Weak: past prices. Chart patterns cannot beat the market',
            'Semi-strong: all public news. Reading reports will not beat it',
            'Strong: all information, even private',
            'Insiders do profit from secrets, which is why the law bans it',
          ],
        },
      },
      { say: "Why should prices be efficient? Thousands of professionals compete to act on good news first. By the time you read it, the price has moved." },
      {
        check: {
          ask: "A company reports surprisingly good earnings. Its stock jumps within seconds and then stays flat. This fits which form of efficiency?",
          replies: ["It breaks all three forms", "Semi-strong: public news was reflected at once", "Only the strong form", "None of them apply"],
          right: 1,
          why: "The news was public, and the price absorbed it at once, leaving no easy profit afterward. That is the semi-strong form at work.",
        },
      },
      { say: "What does the evidence say? S&P publishes a yearly scorecard. Over long stretches, most active U.S. stock funds trail their index after fees." },
      { say: "That does not mean no one wins. Winners are hard to pick in advance, and last year's winner often is not next year's. Hence index funds." },
      {
        lab: {
          title: 'Real or random?',
          at: 0,
          intro: "Come to the demonstration table. Winston has laid out two price charts. One is a real stock. One is built from coin flips. Can you tell?",
          steps: [
            { do: "Study chart X", see: "It rises for months, falls, then climbs again. It looks like a trend with momentum." },
            { do: "Study chart Y", see: "It also shows long climbs and drops. Winston grins: \"Y is coin flips, up one day for heads, down for tails.\"" },
            {
              do: "Ask what Y teaches",
              ask: "A random series produced something that looks like trends. What does that say?",
              replies: ["Y is secretly a real market", "Randomness produces streaks that look like patterns", "Coin flips cannot make a trend"],
              right: 1,
              why: "People see patterns in luck. Streaks happen by chance, so a pattern in the past is not proof of one in the future.",
            },
            {
              do: "Run 1,000 coin-flip managers for 3 years",
              ask: "Each has a 50% chance to beat the market each year. About how many beat it all three years?",
              replies: ["About 8", "About 125", "About 500"],
              right: 1,
              why: "Chance of three in a row is 0.5 × 0.5 × 0.5 = 1/8, so 1,000 ÷ 8 = 125 managers. They look brilliant and had only luck.",
            },
          ],
          record: "In your own words: why is a manager's winning streak weak proof of skill?",
          after: "With enough players, some win a long streak by luck. Judge a process and its fees, not just a record.",
        },
      },
      {
        say: "Markets are not perfect. Bubbles happen: technology stocks soared in the late 1990s then fell hard. Housing did something similar in the 2000s.",
        board: {
          title: 'Where markets look less efficient',
          lines: [
            'Bubbles and crashes: prices far from value for a while',
            'Momentum: winners tend to keep winning for months',
            'Limits to arbitrage: mispricing can last',
            'But it is hard to profit after costs, and hard to time',
          ],
        },
      },
      {
        say: "Behavioral finance asks why. Kahneman and Tversky showed people weigh losses about twice as much as gains. Here are the common biases.",
        board: {
          title: 'Common investor biases',
          lines: [
            'Overconfidence: trading too much; heavy traders earn less',
            'Loss aversion: a loss hurts about twice as much as a gain',
            'Herding: buying what everyone else is buying',
            'Anchoring: stuck on the price you paid',
          ],
        },
      },
      { say: "The disposition effect is a cousin. Investors tend to sell winners too early to lock in the gain, and cling to losers hoping to break even." },
      { say: "Notice that none of these is about being unintelligent. Smart people fall for all of them, which is exactly why you want rules, not willpower." },
      {
        check: {
          ask: "Maya will not sell a stock down 40%. \"I'll sell when it gets back to what I paid.\" Which bias is most at work?",
          replies: ["Herding", "Anchoring on her purchase price, with loss aversion", "Diversification", "Market efficiency"],
          right: 1,
          why: "The price she paid is irrelevant to the stock's future. Selling makes the loss feel real, so she holds. The right question is whether she would buy it today.",
        },
      },
      {
        say: "You cannot remove a bias by knowing about it. You build rules that act before your feelings do.",
        board: {
          title: 'Rules that guard against bias',
          lines: [
            'Write a plan and the reasons, before you buy',
            'Automatic monthly contributions: no timing',
            'Rebalance by a calendar, not by mood',
            'Low-cost index funds as the default, and check rarely',
          ],
        },
      },
      { say: "Winston tells new investors one thing: most mistakes are made on a bad day with a phone in hand. Put distance between a feeling and a trade." },
      { pause: "Questions? This is education, not advice about your own money. For that, see a fee-only fiduciary planner, who must act in your interest." },
      {
        solve: {
          title: 'Five-year winners by luck',
          prompt: "1,000 fund managers each have a 50% chance of beating the market in any year, independently. About how many are expected to beat it in all of five years in a row?",
          answer: 31.25,
          tolerance: 1,
          unit: 'managers',
          hints: [
            "The chance of five wins in a row is 0.5 multiplied five times.",
            "0.5^5 = 1/32. Then 1,000 ÷ 32.",
          ],
          solution: "Chance = 0.5^5 = 1/32 = 0.03125. Expected managers = 1,000 × 0.03125 = 31.25, about 31 managers.",
          after: "About 31 managers with a perfect five-year record, and not one of them needed any skill.",
        },
      },
      {
        solve: {
          title: 'The gamble most people refuse',
          prompt: "A fair coin is flipped. Heads, you win $150. Tails, you lose $100. What is the expected value of one flip, in dollars?",
          answer: 25,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            "Each outcome has a probability of 0.5.",
            "0.5 × 150 + 0.5 × (−100) = 75 − 50.",
          ],
          solution: "Expected value = 0.5 × 150 + 0.5 × (−100) = 75 − 50 = +$25.",
          after: "A positive $25 bet, yet many people decline it, because the $100 loss looms larger than the $150 gain. That is loss aversion.",
        },
      },
      {
        note: {
          prompt: "In your own words: name one bias you have seen in your own money choices, and write one rule that would guard against it.",
          example: "I held a stock after it fell because I wanted to get back what I paid. My rule: before holding, ask whether I would buy it today at this price.",
        },
      },
      { say: "That finishes the class. You can value an asset, build a portfolio, and know where your own head will trip you. All three matter." },
    ],
    recap: [
      "In an efficient market prices already reflect available information, so price changes follow news and are hard to predict.",
      "Most active funds trail their index over long periods after fees, and a winning streak can happen by pure luck.",
      "Markets are not perfectly efficient. Bubbles happen, but profiting from them after costs is hard.",
      "Common biases are overconfidence, loss aversion, herding, anchoring and the disposition effect. Rules made in advance guard against them.",
    ],
    words: [
      { term: 'efficient market', means: 'A market where prices already reflect available information' },
      { term: 'overconfidence', means: 'Believing you know more than you do, and trading too often' },
      { term: 'loss aversion', means: 'Feeling a loss more strongly than an equal gain' },
      { term: 'herding', means: 'Copying what the crowd is buying or selling' },
      { term: 'anchoring', means: 'Fixing on an irrelevant number, such as your purchase price' },
      { term: 'disposition effect', means: 'Selling winners too soon and holding losers too long' },
    ],
    homework: {
      deed: 'Write a one-page investment policy for yourself',
      how: "On one page, write what you would invest in and why, how much you would put in each month, when you would rebalance, and two rules for when markets drop. Name one bias you are most likely to fall for and the rule that guards against it. Date it and keep it where you will see it.",
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'fin301-5',
    title: 'Practice: measuring returns the right way',
    minutes: 13,
    goals: [
      'Compute a total return that counts dividends as well as price',
      'Tell an average return from a compound (geometric) return',
      'Annualize a return over several years without the common mistakes',
    ],
    steps: [
      {
        say: "Unit two is practice. You learned the ideas; now we make them sure. Today: returns. Most mistakes in investing start with a return measured wrong.",
        board: {
          title: 'Practice: Measuring Returns',
          lines: [
            'Total return = price change + income, over the start price',
            'Average return is not what your money earned',
            'Compound (geometric) return is',
            'Annualize before you compare',
          ],
        },
      },
      { say: "Start with total return. A fund page that shows only the price chart leaves out the dividends. Over decades, dividends are a big part of the gain." },
      {
        say: "Here is a worked example. Watch each piece go in.",
        board: {
          title: 'Total return, worked',
          lines: [
            'Buy at $40.00, receive $1.20 in dividends',
            'Sell at $43.00 one year later',
            'Gain = (43.00 − 40.00) + 1.20 = $4.20',
            'Total return = 4.20 ÷ 40.00 = 10.5%',
            'Price alone said 7.5%: it missed 3 points',
          ],
        },
      },
      { say: "Now the trap. A stock rises 50% one year and falls 50% the next. The average is zero. Did you break even? Take $100 and see." },
      {
        say: "The $100 became $150, then $75. You lost a quarter. Losses and gains do not cancel, because the fall works on a bigger pile.",
        board: {
          title: 'Average versus compound',
          lines: [
            '+50% then −50%: $100 → $150 → $75',
            'Arithmetic average: (50 − 50) ÷ 2 = 0%',
            'Compound: (1.5 × 0.5)^(1/2) − 1 = −13.4% a year',
            'Your money earned the compound return',
          ],
        },
      },
      {
        check: {
          ask: "A fund returned +20% then −20%. What happened to $1,000?",
          replies: ["It is back to $1,000", "It is $960", "It is $1,040"],
          right: 1,
          why: "$1,000 × 1.2 = $1,200, then × 0.8 = $960. A gain and an equal loss always leave you behind, and the bigger the swings, the further.",
        },
      },
      { say: "That gap has a name: volatility drag. The more a holding swings, the more its average return overstates what you actually keep." },
      {
        say: "To compare investments held for different lengths of time, annualize. The compound annual growth rate, CAGR, does it in one line.",
        board: {
          title: 'CAGR',
          lines: [
            'CAGR = (end ÷ start)^(1 ÷ years) − 1',
            '$10,000 → $16,000 in 5 years',
            '(1.6)^(0.2) − 1 = 9.86% a year',
            'Not 60% ÷ 5 = 12%: that ignores compounding',
          ],
        },
      },
      { say: "Two more mistakes I see every term. One: comparing a five-year total return with another fund's one-year return. Annualize both first." },
      { say: "Two: annualizing a short lucky stretch. A 4% month is not a 60% year. Do not stretch less than a year into a yearly figure." },
      { say: "The industry's performance standard, GIPS, forbids annualizing a return for a period under a year. Copy that habit in your own work." },
      {
        check: {
          ask: "A fund page says '+45% over 5 years.' Another says '+9% last year.' Which is the fair first step to compare them?",
          replies: ["Pick the 45%, it is bigger", "Turn the 45% into a yearly compound rate", "Divide 45 by 5 and call it 9%"],
          right: 1,
          why: "Annualized, 45% over five years is (1.45)^(0.2) − 1 = 7.7% a year. Dividing by five gives 9%, which overstates it.",
        },
      },
      { say: "Check your own work the same way every time: does the answer pass a rough guess? 60% in five years should be a bit under 12% a year. It was." },
      { pause: "Questions? Do a worked one now, then one more on your own." },
      {
        solve: {
          title: 'Three years, compounded',
          prompt: "A fund returned +20%, then −10%, then +15%. What was its compound annual return over the three years, in percent?",
          answer: 7.49,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            "Multiply the growth factors: 1.20 × 0.90 × 1.15.",
            "That is 1.242. Now take the cube root and subtract 1.",
          ],
          solution: "1.20 × 0.90 × 1.15 = 1.242. The cube root of 1.242 is about 1.0749, so the compound return is 7.49% a year. The plain average, 8.33%, overstates it.",
          after: "Right. Notice the average, 8.33%, would have flattered the fund by almost a point.",
        },
      },
      {
        solve: {
          title: 'A total return with a dividend',
          prompt: "You bought a stock at $25.00. It paid $0.80 in dividends over the year and you sold it at $24.50. What was your total return, in percent?",
          answer: 1.2,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            "Price change plus dividends: (24.50 − 25.00) + 0.80.",
            "That is $0.30. Divide by the $25.00 you paid.",
          ],
          solution: "(24.50 − 25.00) + 0.80 = $0.30. 0.30 ÷ 25.00 = 0.012 = 1.2%. The price fell, but the dividend left you slightly ahead.",
          after: "Price alone said you lost 2%. The total return says you made 1.2%. Always count the income.",
        },
      },
      {
        note: {
          prompt: "In your own words: why is the compound return the honest one, and when does the average mislead most?",
          example: "My money grows by multiplying, not adding, so the compound return is what I keep. The average misleads most when returns swing a lot.",
        },
      },
      { say: "Next time we use these returns to build a portfolio, watch it drift, and put it back in line." },
    ],
    recap: [
      "Total return counts price change and income. A price chart alone leaves out dividends.",
      "A gain and an equal loss leave you behind. The compound return, not the average, is what your money earned.",
      "Annualize with CAGR before comparing, and never stretch a lucky month into a yearly figure.",
      "Check every answer against a rough guess before you trust it.",
    ],
    words: [
      { term: 'total return', means: 'Price change plus income, as a share of what you paid' },
      { term: 'arithmetic mean', means: 'The plain average of several returns' },
      { term: 'geometric mean', means: 'The compound average: the steady rate that gives the same end value' },
      { term: 'CAGR', means: 'Compound annual growth rate: (end ÷ start)^(1 ÷ years) − 1' },
      { term: 'volatility drag', means: 'How swings pull the compound return below the average' },
    ],
    homework: {
      deed: 'Compute a real fund’s 5-year compound return, with and without dividends',
      how: "Pick any broad index fund or ETF. On its page or a free quote site, find its price five years ago and today, and its 5-year total return (which counts dividends). In a spreadsheet, compute the CAGR from price alone with =(end/start)^(1/5)-1, then compare it with the total return the fund reports, annualized. Write one sentence on the gap. Paper only: buy nothing.",
      link: 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'fin301-6',
    title: 'Practice: drift and rebalancing',
    minutes: 13,
    goals: [
      'Set a target mix and see how markets pull a portfolio off it',
      'Work out the trades that put a portfolio back on target',
      'Rebalance with new money to avoid selling and taxes',
    ],
    steps: [
      {
        say: "In lesson two you learned why to mix assets. Today you keep the mix. Markets will not hold it for you: they push it off every day.",
        board: {
          title: 'Practice: Drift and Rebalancing',
          lines: [
            'Target: the mix you chose on purpose',
            'Drift: what markets do to it',
            'Rebalance: trade back to the target',
            'Rule: on a calendar, or when a band is crossed',
          ],
        },
      },
      { say: "Why care? If stocks run up and you never rebalance, your 60/40 portfolio slowly becomes 80/20. You now carry risk you never chose." },
      { say: "Drift is quiet. Nobody sends a letter saying your risk went up. You only find out in a crash, when the stock share you forgot about falls hardest." },
      {
        lab: {
          title: 'A year of drift on the price board',
          at: 1,
          intro: "Come to the price board. Odalys will run a year of prices over a $100,000 portfolio set at 60% stocks and 40% bonds.",
          steps: [
            { do: "Start the year", see: "Stocks $60,000, bonds $40,000. Odalys: \"Sixty, forty. Exactly what you asked for. Now watch.\"" },
            { do: "Run the year forward", see: "The board clacks. Stocks rise 25% to $75,000. Bonds earn 2% to $40,800. The total is $115,800." },
            {
              do: "Read the new mix",
              ask: "What share of the portfolio is now in stocks?",
              replies: ["About 60%", "About 65%", "About 75%"],
              right: 1,
              why: "75,000 ÷ 115,800 = 64.8%. A good year for stocks quietly raised your risk by almost five points.",
            },
            {
              do: "Work out the trade back to 60/40",
              ask: "To return to 60% stocks, how much stock do you sell and move to bonds?",
              replies: ["$5,520", "$15,000", "$4,200"],
              right: 0,
              why: "Target stocks = 0.60 × 115,800 = $69,480. You hold $75,000, so sell $5,520 of stock and buy $5,520 of bonds.",
            },
          ],
          record: "In your own words: why does rebalancing mean selling what just did well?",
          after: "That is rebalancing. It feels wrong to sell a winner, and that is exactly why a written rule does it for you.",
        },
      },
      {
        say: "Here is the arithmetic you just did, as a recipe you can use on any portfolio.",
        board: {
          title: 'The rebalancing recipe',
          lines: [
            '1. Add up the total value',
            '2. Target $ = target weight × total',
            '3. Trade = target $ − current $ for each holding',
            '4. Check: the trades add up to zero',
          ],
        },
      },
      { say: "Step four is your self-check. Every dollar sold must be a dollar bought. If your trades do not sum to zero, you made a mistake." },
      {
        check: {
          ask: "Your target is 50/50. You hold $56,000 in stocks and $44,000 in bonds. What is the trade?",
          replies: ["Sell $6,000 stocks, buy $6,000 bonds", "Sell $12,000 stocks", "Buy $6,000 stocks"],
          right: 0,
          why: "The total is $100,000, so each target is $50,000. Stocks are $6,000 over and bonds $6,000 under. The two trades sum to zero.",
        },
      },
      {
        say: "When should you rebalance? Two common rules. Neither is magic. Pick one, write it down, and keep it.",
        board: {
          title: 'When to rebalance',
          lines: [
            'Calendar: once a year, on a set date',
            'Band: when a weight drifts 5 points off target',
            'Both: check yearly, trade only past the band',
            'Too often: more costs, little benefit',
          ],
        },
      },
      { say: "In a taxable account, selling a winner creates a capital gain you owe tax on. In a 401(k) or IRA, trades inside the account are not taxed." },
      {
        say: "So the cheapest way to rebalance is with new money. Send each new deposit to whatever is under target, and you may never need to sell.",
        board: {
          title: 'Rebalance with new money',
          lines: [
            'Hold $64,000 stocks, $36,000 bonds (target 60/40)',
            'Add $10,000: total becomes $110,000',
            'Target stocks $66,000, bonds $44,000',
            'Put $2,000 in stocks and $8,000 in bonds',
          ],
        },
      },
      { say: "Common mistake: rebalancing to the target from memory, without adding up the total first. Always start from today's real values." },
      {
        check: {
          ask: "You hold stocks in a taxable account that have risen a lot, and you add money every month. What is the cheapest way back to target?",
          replies: ["Sell the stocks now and pay the tax", "Send new deposits to bonds until the mix is back", "Wait for a crash to fix it"],
          right: 1,
          why: "New money sent to what is under target fixes the mix with no sale, so no capital gain is taxed. Waiting for a crash is a hope, not a rule.",
        },
      },
      { say: "Another mistake: counting a fund twice. A target-date fund already holds stocks and bonds. Look inside before you add it to your mix." },
      { say: "And one about time: rebalancing is about risk, not about squeezing out return. Some years it costs a little return. It keeps you on the mix you chose." },
      { pause: "Questions? Then one on your own, start to finish." },
      {
        solve: {
          title: 'New money, put where it is needed',
          prompt: "Your target is 70% stocks, 30% bonds. You hold $77,000 in stocks and $23,000 in bonds, and you add $20,000. How many of the new dollars should go to bonds to land exactly on target?",
          answer: 13000,
          unit: 'dollars',
          hints: [
            "New total = 77,000 + 23,000 + 20,000. Target bonds = 30% of it.",
            "Total $120,000, so target bonds = $36,000. You hold $23,000.",
          ],
          solution: "New total = $120,000. Target bonds = 0.30 × 120,000 = $36,000. You hold $23,000, so $13,000 goes to bonds and $7,000 to stocks, making stocks $84,000, which is 70%.",
          after: "Back on target, and not one share sold. That is the quiet way to rebalance.",
        },
      },
      {
        explain: {
          ask: "Explain to a friend why a portfolio drifts, and two ways to bring it back.",
          look: ['target', 'drift', 'sell', 'new money', 'taxes'],
          model: "Whatever does best grows into a bigger share, so the mix drifts from the target and the risk changes. You can sell some of the winner and buy the laggard, or send new money to what is under target, which avoids selling and taxes.",
        },
      },
      { say: "Next time: a full DCF on a harder company, and the five ways analysts most often fool themselves with one." },
    ],
    recap: [
      "Markets push a portfolio off its target. Left alone, a 60/40 mix drifts toward whatever did best.",
      "Rebalance with the recipe: total, target dollars, trades, and check that the trades sum to zero.",
      "Pick a rule, by calendar or by band, and keep it in writing.",
      "New money sent to what is under target rebalances without selling, and without taxes in a taxable account.",
    ],
    words: [
      { term: 'target allocation', means: 'The mix of assets you chose on purpose' },
      { term: 'drift', means: 'How market moves pull a portfolio away from its target' },
      { term: 'rebalancing', means: 'Trading back to the target mix' },
      { term: 'rebalancing band', means: 'How far a weight may drift before you trade' },
      { term: 'capital gain', means: 'The profit from selling something for more than you paid' },
    ],
    homework: {
      deed: 'Rebalance an imaginary $50,000 portfolio after a year of real returns',
      how: "On paper or in a spreadsheet, set a $50,000 imaginary portfolio at 60% in a U.S. stock index fund and 40% in a U.S. bond index fund. Look up each fund's real return over the last 12 months on a free quote site. Grow each part by its return, find the new mix, and write the two trades back to 60/40. Check that they sum to zero. Then redo it using a $5,000 imaginary deposit instead of selling. No real money.",
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'fin301-7',
    title: 'Practice: a full DCF, and how analysts fool themselves',
    minutes: 14,
    goals: [
      'Build free cash flow from an income statement and the cash flow statement',
      'Compute a terminal value and its present value',
      'Catch the five most common DCF mistakes in your own model',
    ],
    steps: [
      {
        say: "In lesson three you met the DCF. Today you build one from real statements, and then I show you the mistakes that make DCFs say whatever you hoped.",
        board: {
          title: 'Practice: A Full DCF',
          lines: [
            'Free cash flow from the statements',
            'Five years forecast, then a terminal value',
            'Discount at the WACC',
            'Then check it before you believe it',
          ],
        },
      },
      {
        say: "Free cash flow to the firm is the cash the business throws off after it pays taxes and keeps itself going. Here is the formula.",
        board: {
          title: 'Free cash flow to the firm',
          lines: [
            'FCF = EBIT × (1 − tax rate)',
            '      + depreciation and amortization',
            '      − capital spending (capex)',
            '      − increase in net working capital',
          ],
        },
      },
      { say: "EBIT is on the income statement. Depreciation, capex and working capital changes are on the cash flow statement. A 10-K has all of them." },
      { say: "Why add depreciation back? It is an expense on paper but no cash leaves that year. The cash left when the machine was bought: that is capex." },
      {
        check: {
          ask: "A company's working capital rises by $10 million because customers are paying more slowly. What does that do to free cash flow?",
          replies: ["Raises it by $10 million", "Lowers it by $10 million", "No effect"],
          right: 1,
          why: "Cash tied up in unpaid bills is cash the owners cannot have yet. A rise in net working capital is subtracted from free cash flow.",
        },
      },
      {
        solve: {
          title: 'Free cash flow from the statements',
          prompt: "EBIT is $200 million and the tax rate is 21%. Depreciation is $40 million, capex is $60 million and net working capital rose $10 million. What is free cash flow, in millions?",
          answer: 128,
          unit: 'million dollars',
          hints: [
            "First, EBIT after tax: 200 × (1 − 0.21).",
            "That is 158. Then 158 + 40 − 60 − 10.",
          ],
          solution: "After-tax EBIT = 200 × 0.79 = 158. FCF = 158 + 40 − 60 − 10 = $128 million.",
          after: "Right. That 128 is year zero. Your forecast grows it from here.",
        },
      },
      {
        say: "Past year five, no one can forecast year by year. So we assume steady growth forever and capture it in one number, the terminal value.",
        board: {
          title: 'Terminal value (growing perpetuity)',
          lines: [
            'TV at year 5 = FCF6 ÷ (WACC − g) = FCF5 × (1 + g) ÷ (WACC − g)',
            'FCF5 = 150, g = 2.5%, WACC = 9%',
            'TV = 150 × 1.025 ÷ 0.065 = 2,365',
            'Today: 2,365 ÷ 1.09^5 = 1,537',
          ],
        },
      },
      { say: "Notice the TV is grown one more year before dividing. Forgetting the (1 + g) is mistake number one, and it is very common." },
      {
        say: "Here are the five mistakes. Before you trust any DCF, yours or a stranger's, run down this list.",
        board: {
          title: 'Five DCF mistakes to catch',
          lines: [
            '1. TV built on FCF5, not FCF5 × (1 + g)',
            '2. Growth forever above the economy, or g ≥ WACC',
            '3. TV more than about 75% of the total: look hard',
            '4. Equity cash flows discounted at the WACC',
            '5. Forgetting debt, cash and options per share',
          ],
        },
      },
      { say: "On number two: no company outgrows the whole economy forever. Long-run g is usually set between 2% and 3%, near long-run nominal growth." },
      { say: "If g reaches the WACC, the formula divides by zero or goes negative. That is not a huge value. It is a broken model." },
      { say: "On number four: free cash flow to the firm goes to lenders and owners alike, so it is discounted at the WACC, the blend of both their costs." },
      { say: "On number five: the DCF gives the whole firm's value. Subtract debt, add cash, and divide by diluted shares, counting options and stock grants." },
      {
        check: {
          ask: "Your DCF's terminal value is 85% of the enterprise value. What should you do first?",
          replies: ["Report it: the math is right", "Test the long-run growth and WACC, and show a range", "Raise the growth rate to be safe"],
          right: 1,
          why: "When most of the value sits in a guess about forever, small input changes swing the answer. Stress-test g and WACC and report a range.",
        },
      },
      { pause: "Questions? Now one on your own: the terminal value, done right." },
      {
        solve: {
          title: 'A terminal value, done right',
          prompt: "Year-5 free cash flow is $80 million. Long-run growth is 3% and the WACC is 8%. What is the terminal value at year 5, in millions?",
          answer: 1648,
          tolerance: 1,
          unit: 'million dollars',
          hints: [
            "Grow FCF one year: 80 × 1.03.",
            "That is 82.4. Divide by (0.08 − 0.03).",
          ],
          solution: "FCF6 = 80 × 1.03 = 82.4. TV = 82.4 ÷ 0.05 = $1,648 million. Forgetting the growth step gives 1,600, $48 million too low.",
          after: "Good. And to bring it to today you would still divide by 1.08 to the fifth power.",
        },
      },
      {
        note: {
          prompt: "Write the five-mistake checklist in your own words, the way you would tape it above your desk.",
          example: "Grow FCF a year before the TV. Keep g at 2–3% and below WACC. If TV is over 75%, show a range. Match cash flows to the right rate. Subtract debt, add cash.",
        },
      },
      { say: "Next time we practice bonds: price, yield, and what happens to your bond fund when rates move." },
    ],
    recap: [
      "Free cash flow = EBIT after tax + depreciation − capex − the rise in net working capital.",
      "The terminal value uses next year's cash flow: FCF5 × (1 + g) ÷ (WACC − g), then is discounted to today.",
      "Keep long-run growth near 2–3% and below the WACC. A TV over about 75% of value calls for a range.",
      "Run the five-mistake checklist on every DCF before you believe it.",
    ],
    words: [
      { term: 'free cash flow (FCF)', means: 'Cash a business generates after taxes and the spending needed to keep going' },
      { term: 'EBIT', means: 'Earnings before interest and taxes: operating profit' },
      { term: 'capex', means: 'Capital expenditure: cash spent on long-lived assets' },
      { term: 'net working capital', means: 'Current operating assets minus current operating liabilities' },
      { term: 'terminal value', means: 'The value of all cash flows after the forecast years, in one number' },
      { term: '10-K', means: "A U.S. public company's audited annual report, filed with the SEC" },
    ],
    homework: {
      deed: 'Compute one year of free cash flow for a real company from its 10-K',
      how: "Pick a public company. Find its latest 10-K on SEC EDGAR (search the company name). From the income statement take EBIT (operating income) and the effective tax rate; from the cash flow statement take depreciation and amortization, capital expenditures, and the change in working capital. Compute FCF with the formula in a spreadsheet, and write one sentence on what surprised you.",
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'fin301-8',
    title: 'Practice: bond prices, yields and duration',
    minutes: 13,
    goals: [
      'Price a bond from its coupons, face value and yield',
      'Explain why bond prices fall when interest rates rise',
      'Estimate a bond fund’s loss from a rate rise with duration',
    ],
    steps: [
      {
        say: "Most portfolios hold bonds, and most investors are surprised when their bond fund falls. Today you learn to see it coming.",
        board: {
          title: 'Practice: Bonds',
          lines: [
            'Price = present value of coupons + face value',
            'Yield up → price down',
            'Duration: how hard the price falls',
            'Bond fund loss ≈ −duration × rate change',
          ],
        },
      },
      { say: "A bond pays fixed coupons and returns its face value, usually $1,000, at maturity. Its price is just those payments discounted at today's yield." },
      {
        say: "A worked example. Five years, a 4% coupon paid once a year, $1,000 face, and market yields are now 5%.",
        board: {
          title: 'Pricing a bond, worked',
          lines: [
            'Coupons: $40 a year for 5 years',
            'Face: $1,000 at year 5',
            'Price = Σ 40 ÷ 1.05^t + 1,000 ÷ 1.05^5',
            'Price = $956.71: a discount, below face',
          ],
        },
      },
      { say: "Why below $1,000? New bonds pay 5%. Yours pays only 4%, so a buyer pays less for it until its return equals 5%." },
      { say: "Run it the other way. If yields fall to 3%, the same bond is worth $1,045.80. It pays more than new bonds, so it sells at a premium." },
      {
        check: {
          ask: "Interest rates rise across the market. What happens to the price of a bond you already own?",
          replies: ["It rises", "It falls", "It stays at face value until maturity"],
          right: 1,
          why: "Your fixed coupon is now worth less than what new bonds pay, so buyers pay less for it. Price and yield move in opposite directions.",
        },
      },
      {
        say: "How much does the price fall? Duration tells you. It is measured in years, and it is the price's sensitivity to rates.",
        board: {
          title: 'Duration',
          lines: [
            'Price change ≈ −duration × change in yield',
            'Duration 6, yields +1 point: price ≈ −6%',
            'Longer maturity → longer duration → more risk',
            'Lower coupon → longer duration',
          ],
        },
      },
      { say: "Every bond fund lists its duration on its fact sheet. A short-term fund might be 2 years, a total bond market fund about 6, a long fund 15 or more." },
      { say: "Duration is roughly the average wait for a bond's cash, each payment weighted by its present value. A zero-coupon bond's equals its maturity." },
      { say: "That is why 2022 hurt. Yields rose by several points in one year, and long-duration bond funds fell by a quarter or more." },
      {
        check: {
          ask: "Two bond funds: A has a duration of 2, B of 12. Yields rise one point. Roughly how do they fare?",
          replies: ["Both fall about 1%", "A falls about 2%, B about 12%", "B rises, since it pays more"],
          right: 1,
          why: "Loss ≈ duration × rate rise. The long fund carries six times the rate risk. The rule is an estimate, close for small moves.",
        },
      },
      { say: "One honest caution. Duration is a straight-line estimate. For big moves it overstates losses a little, because of curvature, called convexity." },
      {
        say: "Common mistakes: using the coupon rate as the yield, forgetting that yields are per year, and thinking a bond fund cannot lose money.",
        board: {
          title: 'Checks before you trust it',
          lines: [
            'Coupon rate ≠ yield, unless price = face',
            'Price under face ↔ yield above coupon',
            'Funds never mature: they can lose',
            'Hold past the duration to likely recover',
          ],
        },
      },
      { pause: "Questions? Then do these two on your own." },
      {
        solve: {
          title: 'A bond fund and a rate rise',
          prompt: "You hold $10,000 in a bond fund with a duration of 6.5 years. Yields rise by 0.75 percentage points. Using duration, about how many dollars does the fund lose?",
          answer: 487.5,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            "Price change ≈ −duration × change in yield, in percent.",
            "6.5 × 0.75 = 4.875%. Take that share of $10,000.",
          ],
          solution: "Loss ≈ 6.5 × 0.75% = 4.875%. 0.04875 × 10,000 = $487.50. The higher yield then earns some of it back over time.",
          after: "About $488. Not a disaster, but a surprise to anyone who thought bonds never fall.",
        },
      },
      {
        solve: {
          title: 'Current yield',
          prompt: "A bond with a $1,000 face value pays a 4% annual coupon and trades at $956.71. What is its current yield (annual coupon ÷ price), in percent?",
          answer: 4.18,
          tolerance: 0.01,
          unit: 'percent',
          hints: [
            "The annual coupon is 4% of $1,000.",
            "$40 ÷ $956.71.",
          ],
          solution: "Coupon = $40. Current yield = 40 ÷ 956.71 = 4.18%. The yield to maturity is higher, 5%, because it also counts the climb back to $1,000.",
          after: "Current yield counts only the coupon. Yield to maturity counts the coupon and the pull back to face.",
        },
      },
      {
        explain: {
          ask: "Explain to a friend why her bond fund fell last year when interest rates went up.",
          look: ['rates', 'price', 'fixed', 'duration', 'new bonds'],
          model: "Her fund holds bonds with fixed coupons. When new bonds started paying more, the old ones were worth less, so their prices fell. How much depends on duration: the longer it is, the bigger the drop.",
        },
      },
      { say: "That ends practice. Next unit you go to work: a client, an analyst's note, a performance report, and the rules of the trade." },
    ],
    recap: [
      "A bond's price is its coupons and face value discounted at today's yield.",
      "When yields rise, existing bonds fall in price; when yields fall, they rise.",
      "Duration estimates the damage: price change ≈ −duration × change in yield.",
      "Bond funds never mature and can lose money. Check a fund's duration before you buy it.",
    ],
    words: [
      { term: 'coupon', means: "A bond's fixed interest payment" },
      { term: 'face value', means: 'What a bond repays at maturity, usually $1,000' },
      { term: 'yield to maturity', means: 'The return if you buy at today’s price and hold to the end' },
      { term: 'duration', means: "A bond's sensitivity to interest rates, in years" },
      { term: 'current yield', means: 'Annual coupon divided by price' },
      { term: 'convexity', means: 'The curve in the price-yield link that duration ignores' },
    ],
    homework: {
      deed: 'Estimate how three real bond funds would fare if rates rose one point',
      how: "On a fund company's site, find a short-term, an intermediate and a long-term U.S. Treasury or bond index fund. From each fact sheet write down its duration and its yield. For a $10,000 imaginary holding in each, estimate the loss if yields rose by one percentage point, and how many years of its yield would earn that back. Write one sentence on which you would hold for money needed in two years, and why.",
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'fin301-9',
    title: 'On the job: a client and her investment policy',
    minutes: 14,
    goals: [
      'Gather what an adviser needs to know before suggesting any investment',
      'Write the core of an investment policy statement for a case client',
      'Explain the duties and licenses that govern advice in the U.S.',
    ],
    steps: [
      {
        say: "Unit three is the job. Each lesson is a case like the ones people are paid for. Today you are a junior at an advisory firm, and a client walks in.",
        board: {
          title: 'On the Job: The Client',
          lines: [
            'Rosa Delgado, 58, a school administrator',
            'Savings: $400,000 in a 401(k) and an IRA',
            'Wants to retire at 65',
            'Lost sleep in 2022 when her account fell 18%',
          ],
        },
      },
      { say: "Rule one of the job: no product talk until you know the client. Advisers call this knowing your customer, and in the U.S. it is a regulatory duty." },
      {
        say: "Firms gather it into an investment policy statement, an IPS. The CFA Institute teaches seven things it must cover. Learn the list.",
        board: {
          title: 'What an IPS covers',
          lines: [
            'Objectives: Return and Risk',
            'Constraints: Time horizon, Taxes, Liquidity',
            '             Legal and regulatory, Unique circumstances',
            'Then: allocation, benchmark, rebalancing rule',
            'Signed by the client, reviewed every year',
          ],
        },
      },
      { say: "Split risk in two. Risk tolerance is how much she is willing to bear. Risk capacity is how much she can afford to bear. They often disagree." },
      { say: "Rosa has seven years to work and perhaps thirty of withdrawals, so her capacity is moderate. Her sleepless 2022 says her willingness is low." },
      {
        check: {
          ask: "A client's capacity for risk is high but his willingness is low. Which is the usual professional approach?",
          replies: ["Go with the capacity: he can afford it", "Lean to the lower of the two, and explain the trade-off", "Ignore both and pick the market average"],
          right: 1,
          why: "A portfolio a client panics out of in a crash is worse than a slightly safer one he keeps. Plan to the lower of the two, and show him what it costs.",
        },
      },
      {
        say: "Next, the return she needs. She says she wants $600,000 at 65, with no more savings added. That sets a required return.",
        board: {
          title: 'Required return',
          lines: [
            'Needed: $400,000 → $600,000 in 7 years',
            '(600 ÷ 400)^(1/7) − 1 = 5.96% a year',
            'Compare with what her risk level can expect',
            'If they do not meet: save more, work longer, or spend less',
          ],
        },
      },
      { say: "Notice the last line. If the needed return is beyond her risk level, the honest answer is not more risk than she can stand. It is to change the plan." },
      {
        solve: {
          title: 'A required return',
          prompt: "A client has $250,000 and wants $400,000 in 8 years with no new savings. What compound return per year does that require, in percent?",
          answer: 6.05,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            "Required return = (goal ÷ today)^(1 ÷ years) − 1.",
            "(400 ÷ 250) = 1.6. Take the 8th root of 1.6 and subtract 1.",
          ],
          solution: "1.6^(1/8) = 1.0605, so about 6.05% a year. That is a moderate goal: a balanced portfolio has a reasonable but not certain chance of it.",
          after: "Right. Now the question is whether her risk level can reasonably expect it.",
        },
      },
      {
        say: "Now the rules you work under. Who may give advice, and with what duty, is set by law. These are the U.S. rules today.",
        board: {
          title: 'Duties and licenses (U.S.)',
          lines: [
            'Registered investment adviser: a fiduciary duty',
            'Broker-dealer: Regulation Best Interest (since 2020)',
            'Exams: SIE, Series 7, Series 65 or 66',
            'Unlicensed? Do not give personal investment advice',
          ],
        },
      },
      { say: "A fiduciary must put the client's interest first and disclose conflicts. Reg BI makes a broker act in the client's best interest when recommending." },
      { say: "Adviser licensing also varies by state, so check yours. And remember: what you do in this class is a case study, never advice to a real person." },
      {
        check: {
          ask: "A friend asks you which stocks he should buy with his savings. You are a student with no license. What is right?",
          replies: ["Tell him your three favorites", "Explain the general ideas and suggest a fee-only licensed adviser for advice", "Buy them for him"],
          right: 1,
          why: "General education is fine. Personal recommendations, especially for pay, are regulated advice. Point him to a licensed fiduciary.",
        },
      },
      { say: "One more habit of the job: write down what the client told you, in her words, the same day. The IPS and your notes protect her, and you." },
      {
        note: {
          prompt: "In your own words: what is the difference between risk tolerance and risk capacity, and what do you do when they disagree?",
          example: "Tolerance is how much risk she is willing to take; capacity is how much she can afford. When they differ, I plan to the lower one and show her what it costs.",
        },
      },
      { pause: "Questions? Then write Rosa the note that goes with her draft policy." },
      {
        code: {
          title: 'The email to the client',
          kind: 'write',
          prompt: "Write Rosa a short email (one or two paragraphs) summarizing her draft policy: her goal, her required return, the risk level you suggest and why, and that nothing is guaranteed. Ask her to confirm.",
          starter: "Hi Rosa, you will definitely have $600,000 if you buy our fund.",
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Names the goal in dollars', uses: '600,000' },
            { name: 'Gives the required return', uses: '6(\\.0)?%|5\\.9\\d?%' },
            { name: 'Says nothing is guaranteed', uses: 'guarantee|not certain|no promise', flags: 'i' },
            { name: 'Asks her to confirm', uses: '\\?' },
            { name: 'Promises nothing', lacks: 'definitely|will have|guaranteed return', flags: 'i' },
          ],
          hints: [
            "Open with her goal, $600,000 at 65, and the 6% a year it needs.",
            "Then say you suggest a moderate mix because of how 2022 felt, say returns are not guaranteed, and ask: does this match what you want?",
          ],
          solution: "Hi Rosa,\n\nThank you for our meeting. Your goal is $600,000 by age 65, and from $400,000 with no new savings that needs about 6% a year. Because the 2022 drop cost you sleep, I suggest a moderate mix, roughly half stocks and half bonds, rather than a riskier one. A mix like that has a reasonable chance of reaching 6%, but returns are not guaranteed, and some years will be negative. If it falls short, saving a little more or working a year longer would close the gap.\n\nDoes this match what you want? Once you confirm, I will send the full policy for you to sign.\n\nBest,\nAlex",
          review: "Look for the goal and required return stated plainly, a risk level tied to her own history, a clear statement that nothing is guaranteed, and a question asking her to confirm.",
          after: "Clear, honest, and no promises. That is the email that keeps a client for twenty years.",
        },
      },
      { say: "Next case: your manager wants an equity research note on a company by Friday." },
    ],
    recap: [
      "Know the client before any product: objectives (return, risk) and constraints (time, taxes, liquidity, legal, unique).",
      "Risk tolerance is willingness, risk capacity is ability. Plan to the lower and explain the cost.",
      "If the required return is out of reach, change the plan, not the risk.",
      "In the U.S. advisers owe a fiduciary duty and brokers follow Reg BI. Unlicensed, give no personal advice.",
    ],
    words: [
      { term: 'investment policy statement (IPS)', means: 'A written plan of a client’s goals, limits and portfolio rules' },
      { term: 'risk tolerance', means: 'How much risk a client is willing to bear' },
      { term: 'risk capacity', means: 'How much risk a client can afford to bear' },
      { term: 'required return', means: 'The yearly return needed to reach a goal' },
      { term: 'fiduciary', means: "One legally bound to put a client's interest first" },
      { term: 'Regulation Best Interest', means: "The SEC rule requiring brokers to act in a customer's best interest" },
    ],
    homework: {
      deed: 'Draft a one-page investment policy for an imaginary client',
      how: "Invent a client: age, savings, goal and how they felt in the last market drop. On one page, fill in the seven IPS headings (return, risk, time horizon, taxes, liquidity, legal, unique), compute their required return, and suggest a broad stock/bond mix with one sentence of reasons. Mark it 'Case study, not advice.' Then read FINRA's BrokerCheck page so you know how a real client checks an adviser.",
      link: 'https://brokercheck.finra.org',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'fin301-10',
    title: 'On the job: the equity research note',
    minutes: 14,
    goals: [
      'Read a stock’s quote screen for market value, multiples and yield',
      'Turn a DCF and a multiple into one target price and a rating',
      'Name the rules that keep research honest',
    ],
    steps: [
      {
        say: "New case. You are a junior analyst. Your manager emails: one page on Harrow Foods by Friday, a rating and a target price. Here is what a note holds.",
        board: {
          title: 'On the Job: The Research Note',
          lines: [
            'Rating: buy, hold or sell, and the target price',
            'Thesis: why, in three sentences',
            'Valuation: the DCF and the comparables',
            'Risks: what would prove you wrong',
            'Disclosures: any conflicts',
          ],
        },
      },
      { say: "Before any model, read the quote screen. Every broker and free finance site shows the same handful of numbers. You should read them in seconds." },
      {
        lab: {
          title: 'Reading a quote screen',
          at: 1,
          intro: "Come to the price board. Odalys has Harrow Foods up: price $40.00, 250 million shares, EPS $2.50, a $1.00 yearly dividend.",
          steps: [
            {
              do: "Work out the market capitalization",
              ask: "What is Harrow's market cap?",
              replies: ["$10 billion", "$250 million", "$40 billion"],
              right: 0,
              why: "Market cap = price × shares = $40 × 250 million = $10 billion. It is what the stock market values the owners' stake at today.",
            },
            {
              do: "Work out the P/E",
              ask: "What is the price-to-earnings ratio?",
              replies: ["10", "16", "25"],
              right: 1,
              why: "P/E = 40 ÷ 2.50 = 16. Investors pay $16 for each $1 of yearly earnings.",
            },
            { do: "Read the dividend yield", see: "The board shows 2.50%. Odalys: \"A dollar a year on a forty-dollar stock. And the payout is forty percent of earnings, so there is room to keep it.\"" },
            { do: "Read the 52-week range", see: "$31.20 to $44.80. Odalys: \"It tells you where it has been, not where it is going. Do not anchor on the high.\"" },
          ],
          record: "Write the four numbers you read and what each one tells you, in one line each.",
          after: "Four numbers, read in a minute. Now the real work: what it is worth.",
        },
      },
      {
        say: "Your DCF says $48 a share. The peers trade at a P/E of 17 on next year's earnings, and you forecast $2.50, which gives $42.50.",
        board: {
          title: 'Harrow Foods: two values',
          lines: [
            'DCF: $48.00 a share',
            'Comparables: 17 × $2.50 = $42.50',
            'Blend 50/50: $45.25 target price',
            'Price $40.00: upside = 45.25 ÷ 40 − 1 = 13.1%',
          ],
        },
      },
      { say: "Firms set rating rules in advance. A common one: buy above 10% upside, sell below 10% downside, hold between. Use your firm's, and state it." },
      {
        check: {
          ask: "Under a rule of buy above 10% upside, sell below −10%, hold between, what is Harrow's rating at a $45.25 target and a $40 price?",
          replies: ["Sell", "Hold", "Buy"],
          right: 2,
          why: "45.25 ÷ 40 − 1 = 13.1% upside, above the 10% line, so buy. Show the sensitivity too: a DCF at $44 would make it a hold.",
        },
      },
      {
        say: "Look at where the two values sit. When the DCF and the comparables disagree by a lot, find out why before you average them.",
        board: {
          title: 'When the two values disagree',
          lines: [
            'Check the DCF growth and WACC first',
            'Check the peers really are peers',
            'Check one-time items in the earnings',
            'Then blend, and show the range',
          ],
        },
      },
      { say: "Here the gap is $5.50, about 12%. Normal. A DCF at $80 against comparables at $42 would mean a mistake somewhere, most often the terminal value." },
      { say: "Now the risks section. Name what would prove you wrong, with numbers: if grain costs rise 10%, margins fall a point and the target drops to about $41." },
      { say: "A note that lists no risks is not confident. It is unfinished. Your manager will send it straight back." },
      {
        say: "Research has rules, because readers trade on it. These are the ones you will meet in your first week.",
        board: {
          title: 'Keeping research honest',
          lines: [
            'Insider trading: never trade on material nonpublic info',
            'Reg FD: companies must tell all investors at once',
            'Disclose any holding or firm conflict on the note',
            'Rating and pay kept apart from banking deals',
            'CFA Code: independence and objectivity',
          ],
        },
      },
      { say: "If a company insider tells you next quarter's sales before they are public, stop. You may not trade on it or pass it on. Tell your compliance officer." },
      {
        check: {
          ask: "At dinner, a Harrow manager hints that a big contract will be announced next week. What do you do?",
          replies: ["Raise your rating before the news", "Do nothing with it and report the contact to compliance", "Tell your best client quietly"],
          right: 1,
          why: "That is likely material nonpublic information. Trading or tipping on it is illegal insider trading. Do not act on it, and tell compliance at once.",
        },
      },
      { say: "Last, the reader. Your manager reads the first three lines and the target. Put the answer first, then the reasons. Every note, every time." },
      { pause: "Questions? Then two numbers for your own note." },
      {
        solve: {
          title: 'Upside to a blended target',
          prompt: "Your DCF gives $62 a share and comparables give $54. You weight them 60% DCF and 40% comparables. The stock trades at $52. What is the upside to your target, in percent?",
          answer: 13.08,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            "Target = 0.6 × 62 + 0.4 × 54.",
            "That is $58.80. Upside = 58.80 ÷ 52 − 1.",
          ],
          solution: "Target = 37.20 + 21.60 = $58.80. Upside = 58.80 ÷ 52 − 1 = 13.08%.",
          after: "About 13%. A buy under the 10% rule, and close enough to the line that your risks section matters.",
        },
      },
      {
        explain: {
          ask: "Explain how you got from two valuations to one rating, as you would to your manager in thirty seconds.",
          look: ['DCF', 'comparables', 'weight', 'target', 'upside', 'rule'],
          model: "The DCF gave $48 and peers at 17 times earnings gave $42.50. I weighted them equally for a $45.25 target, 13% above today's $40. Our rule is buy above 10%, so it is a buy, but a weaker DCF would make it a hold.",
        },
      },
      { say: "Next case: the quarter has ended and a client wants to know how her portfolio did. Harder to answer honestly than it sounds." },
    ],
    recap: [
      "Read the quote screen first: market cap, P/E, dividend yield and the 52-week range.",
      "Blend a DCF and a multiple into one target price, and rate it by a rule set in advance.",
      "A note puts the answer first and names its risks with numbers.",
      "Never trade on or pass on material nonpublic information; disclose conflicts; tell compliance.",
    ],
    words: [
      { term: 'market capitalization', means: 'Share price times shares outstanding' },
      { term: 'target price', means: "An analyst's estimate of what a stock is worth, often a year ahead" },
      { term: 'dividend yield', means: 'Yearly dividend divided by price' },
      { term: 'material nonpublic information', means: 'Facts not yet public that would likely move the price' },
      { term: 'Regulation FD', means: 'The SEC rule that companies must share material news with all investors at once' },
      { term: 'compliance officer', means: "The person at a firm who makes sure it follows the law and its own rules" },
    ],
    homework: {
      deed: 'Write a one-page practice research note on a real public company',
      how: "Pick a real company. From a free quote site, record its price, market cap, P/E and dividend yield. Value it with a simple P/E against two peers, and if you built a DCF in lesson 3, blend the two. Write one page: a rating with your target, a three-sentence thesis, the valuation, and two risks with numbers. Mark it 'Practice note, not advice', and do not trade on it.",
      link: 'https://www.sec.gov/edgar/search/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'fin301-11',
    title: 'On the job: reporting performance honestly',
    minutes: 13,
    goals: [
      'Compute a time-weighted return when money moves in and out',
      'Choose a fair benchmark and measure the gap to it',
      'Write a quarterly update a client can trust, good news or bad',
    ],
    steps: [
      {
        say: "New case. The quarter has closed, and you are writing the performance report for a client. The question sounds simple: how did we do?",
        board: {
          title: 'On the Job: Performance',
          lines: [
            'How much did the portfolio earn?',
            'Compared with what?',
            'Was it the manager, or the client’s timing?',
            'Said plainly, with fees taken out',
          ],
        },
      },
      { say: "The trap is deposits. If a client adds money right before a drop, her dollars fall, but that was her timing, not the manager's choices." },
      {
        say: "So the profession reports a time-weighted return. Cut the period at each deposit, find each piece's return, and chain them.",
        board: {
          title: 'Time-weighted return, worked',
          lines: [
            'Start $100,000; Q1 +10% → $110,000',
            'Client adds $50,000 → $160,000',
            'Q2: −5% → $152,000',
            'TWR = 1.10 × 0.95 − 1 = +4.5%',
            'Yet $152,000 is only $2,000 above $150,000 put in',
          ],
        },
      },
      { say: "Both are true. The time-weighted 4.5% judges the manager. The client's dollar result, measured by a money-weighted return, is what she lived." },
      { say: "Firms that claim GIPS, the CFA Institute's Global Investment Performance Standards, generally must report time-weighted returns for this reason." },
      {
        check: {
          ask: "Which return should judge a manager who cannot control when clients add money?",
          replies: ["The money-weighted return", "The time-weighted return", "The client's dollar gain"],
          right: 1,
          why: "Time-weighting removes the effect of deposits and withdrawals, which the manager did not choose. It is the GIPS standard for judging managers.",
        },
      },
      {
        say: "Next, compared with what? The benchmark must match what the portfolio actually holds. A 60/40 portfolio is not judged against stocks alone.",
        board: {
          title: 'A fair benchmark',
          lines: [
            'Match the holdings: 60% stock index, 40% bond index',
            'Stocks +10%, bonds +3%',
            'Blend = 0.6 × 10 + 0.4 × 3 = 7.2%',
            'Portfolio 6.5% net of fees: 0.7 points behind',
          ],
        },
      },
      { say: "Choose the benchmark before the period starts, and keep it. Changing it afterward to one you beat is a classic way to mislead a client." },
      { say: "Report net of fees, what the client actually got. Gross returns may be shown too, but labeled. A fee the client paid is part of the result." },
      {
        check: {
          ask: "Your stock fund trailed the S&P 500 this year but beat a small-company index. The fund holds large U.S. companies. Which do you report against?",
          replies: ["The small-company index, since we beat it", "The S&P 500, the benchmark that matches the holdings", "No benchmark this year"],
          right: 1,
          why: "The benchmark must match what the fund holds and be fixed in advance. Picking the one you happen to beat is misleading, and against GIPS.",
        },
      },
      { say: "When you trail the benchmark, say so in the first paragraph, give the main reason in plain words, and say what, if anything, changes." },
      {
        say: "A good quarterly report always has the same parts, in the same order, so the client learns where to look.",
        board: {
          title: 'The quarterly report',
          lines: [
            'The result, net of fees, and the benchmark',
            'The gap and its main reason',
            'The mix now, against the policy',
            'What happens next, and how to reach you',
          ],
        },
      },
      { say: "Most firms use reporting software, but you must still check it. Tie the ending value to the custodian's statement before anything goes out." },
      {
        note: {
          prompt: "In your own words: why can a client lose dollars in a year when her manager's time-weighted return was positive?",
          example: "She added most of her money just before a fall. The manager's choices earned a positive return, but her big deposit came at a bad time, so her own dollars fell.",
        },
      },
      { pause: "Questions? Then compute a quarter, and write the paragraph." },
      {
        solve: {
          title: 'Chaining three periods',
          prompt: "A portfolio earned +4% in its first period, −3% in its second and +6% in its third, with cash flows in between. What is its time-weighted return for the whole time, in percent?",
          answer: 6.93,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            "Chain the growth factors: 1.04 × 0.97 × 1.06.",
            "That is 1.0693. Subtract 1.",
          ],
          solution: "1.04 × 0.97 × 1.06 = 1.069328, so the time-weighted return is 6.93%. Adding the three returns would give 7%, which is close here but wrong in method.",
          after: "Right. Chain, never add.",
        },
      },
      {
        code: {
          title: 'The honest quarterly paragraph',
          kind: 'write',
          prompt: "The portfolio returned 6.5% net of fees; its 60/40 benchmark returned 7.2%. Write one paragraph to the client that leads with the result, names the benchmark, gives the gap and one plain reason, and makes no excuses or promises.",
          starter: "It was a great quarter and we expect to do much better next time!",
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Gives the portfolio return', uses: '6\\.5' },
            { name: 'Gives the benchmark return', uses: '7\\.2' },
            { name: 'Says it is net of fees', uses: 'net of fees|after fees', flags: 'i' },
            { name: 'Admits the shortfall', uses: 'behind|trail|below|short', flags: 'i' },
            { name: 'Makes no promises', lacks: 'expect to do much better|guarantee|will beat', flags: 'i' },
          ],
          hints: [
            "First sentence: the portfolio returned 6.5% after fees, against 7.2% for its benchmark.",
            "Then: that is 0.7 points behind, the main reason in one plain sentence (say, a smaller stock weight in a strong stock quarter), and what you will keep doing.",
          ],
          solution: "This quarter your portfolio returned 6.5% net of fees, while its benchmark, 60% U.S. stocks and 40% U.S. bonds, returned 7.2%. We finished 0.7 points behind. The main reason is that we held a little less in stocks than the benchmark during a strong quarter for stocks. Your mix is still within the range in your policy, and we will rebalance on the usual date in January. Please call me with any questions.",
          review: "Look for the result first, the benchmark named, the gap stated, one plain reason, fees counted, and no promises about next quarter.",
          after: "Plain and honest. A client who hears bad news straight believes your good news too.",
        },
      },
      { say: "Next case: the trading desk and its rules. Most careers in finance that end badly end there, so we take it slowly." },
    ],
    recap: [
      "Time-weighted return chains the returns between cash flows, judging the manager and not the client's timing.",
      "The money-weighted, dollar result is what the client lived. Both are true; say which you show.",
      "A benchmark must match the holdings and be fixed in advance. Report net of fees.",
      "When you trail, say so first, give the reason plainly, and promise nothing.",
    ],
    words: [
      { term: 'time-weighted return', means: 'A return that removes the effect of deposits and withdrawals' },
      { term: 'money-weighted return', means: "A return that counts when and how much money went in: the client's own result" },
      { term: 'benchmark', means: 'The index a portfolio is measured against' },
      { term: 'net of fees', means: 'After the fees the client paid' },
      { term: 'GIPS', means: "The CFA Institute's Global Investment Performance Standards" },
    ],
    homework: {
      deed: 'Write a quarterly performance report for a paper portfolio',
      how: "Take two broad index funds (one stock, one bond) as a 60/40 paper portfolio of $20,000. From a free quote site, get each fund's return for the last full quarter. Compute the portfolio's return, then a blended benchmark from two matching indexes. Then assume an imaginary $5,000 deposit on the quarter's middle day: look up both funds' closing prices that day, value the portfolio just before the deposit, and chain the two halves into a time-weighted return. Compare it with the dollar gain. Write a one-paragraph report as in class. Paper only.",
      link: 'https://www.cfainstitute.org/standards/professionals/gips',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'fin301-12',
    title: 'On the job: trading rules, taxes and ethics',
    minutes: 13,
    goals: [
      'Recognize the trading practices that are illegal or unethical',
      'Apply the wash-sale rule and the $3,000 capital-loss limit',
      'Raise a concern with a manager in writing, clearly and calmly',
    ],
    steps: [
      {
        say: "Last case of the unit. You sit on a trading desk. Most of the job is careful and dull. A few moments will test you. Today we rehearse them.",
        board: {
          title: 'On the Job: The Desk’s Rules',
          lines: [
            'Best execution: the best price you can get for the client',
            'No front-running the client’s order',
            'No churning: trading to earn commissions',
            'Fair allocation of trades among clients',
            'Personal trades pre-cleared with compliance',
          ],
        },
      },
      { say: "Front-running: you know a client is about to buy a million shares, so you buy first for yourself. It is illegal, and firms watch for it." },
      { say: "Churning: trading a client's account far more than her goals need, to earn fees. Regulators look at turnover and costs, and it ends careers." },
      { say: "Cherry-picking: placing trades in a block, then giving the winners to your favored accounts. Every client in a block must be treated fairly." },
      {
        check: {
          ask: "A colleague buys shares for himself minutes before placing a large client buy order in the same stock. What is this?",
          replies: ["Smart timing", "Front-running, which is prohibited", "Best execution"],
          right: 1,
          why: "He is using knowledge of his client's order to profit ahead of it. That is front-running, against the rules and the client.",
        },
      },
      {
        say: "Taxes shape trading too. In a U.S. taxable account, a realized loss can offset gains. That is tax-loss harvesting, and it has two limits.",
        board: {
          title: 'Capital losses (U.S. federal)',
          lines: [
            'Losses offset gains first',
            'Then up to $3,000 a year against ordinary income',
            '($1,500 if married filing separately)',
            'The rest carries forward to later years',
          ],
        },
      },
      {
        say: "Limit two is the wash-sale rule. Sell at a loss and buy a substantially identical security within 30 days before or after, and the loss is disallowed.",
        board: {
          title: 'The wash-sale rule',
          lines: [
            'Window: 30 days before and after the sale',
            'Includes buys in your IRA, and your spouse’s',
            'Usually added to the new shares’ basis (not in an IRA)',
            'Check with a tax professional for your case',
          ],
        },
      },
      { say: "Many investors switch to a similar but not identical fund. Whether two funds are 'substantially identical' is a gray area, and firms set rules." },
      {
        solve: {
          title: 'Harvested losses, carried forward',
          prompt: "This year an investor realized $5,000 of capital gains and harvested $9,000 of capital losses. She files single. After deducting the most allowed against ordinary income, how many dollars of loss carry forward?",
          answer: 1000,
          unit: 'dollars',
          hints: [
            "Losses offset gains first: 9,000 − 5,000.",
            "That leaves $4,000. Up to $3,000 goes against ordinary income this year.",
          ],
          solution: "Net loss = 9,000 − 5,000 = $4,000. She deducts $3,000 against ordinary income this year, and $1,000 carries forward to next year.",
          after: "Right. A thousand dollars waits for next year's return.",
        },
      },
      {
        check: {
          ask: "You sell a fund at a $2,000 loss on March 1 and buy the same fund back on March 15. What happens to the loss for taxes?",
          replies: ["It counts in full this year", "It is disallowed and added to the new shares' cost basis", "It doubles"],
          right: 1,
          why: "The rebuy is within 30 days, so it is a wash sale. The loss is not lost forever: it raises the new shares' basis and counts when you finally sell.",
        },
      },
      { say: "Now the hard moment. Your manager asks you to move clients into the firm's own high-fee fund. The cheaper index fund they hold suits them better." },
      { say: "Do not refuse in a hallway. Write it down, calmly: what was asked, why it may not suit the clients, and a question that invites a better path." },
      { say: "If it is not resolved, take it to compliance. Firms have a way to raise such concerns, and the CFA Code puts clients' interests before the firm's." },
      {
        say: "Here is the shape of any concern raised in writing. It works for trading, for numbers that look wrong, for anything.",
        board: {
          title: 'Raising a concern in writing',
          lines: [
            'What was asked, plainly, without blame',
            'Why it may not serve the client',
            'A proposed next step, as a question',
            'Compliance brought in, or offered',
          ],
        },
      },
      {
        note: {
          prompt: "Write in your own words one practice from today that is illegal, and why it harms the client.",
          example: "Front-running: trading ahead of a client's big order. I profit from knowing her order, and my buying pushes up the price she pays.",
        },
      },
      { pause: "Questions? Then write that email." },
      {
        code: {
          title: 'Raising a concern',
          kind: 'write',
          prompt: "Write a short, polite email to your manager about moving clients into the firm's higher-fee fund. Say what was asked, why it may not be in the clients' best interest, propose a next step, and copy compliance or offer to.",
          starter: "This is wrong and I won't do it.",
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'Names the clients’ interest', uses: "best interest|clients'? interest", flags: 'i' },
            { name: 'Mentions the fees', uses: 'fee|cost', flags: 'i' },
            { name: 'Brings in compliance', uses: 'compliance', flags: 'i' },
            { name: 'Proposes a step or asks a question', uses: '\\?|propose|suggest', flags: 'i' },
            { name: 'Stays calm', lacks: "won't do it|this is wrong|!", flags: 'i' },
          ],
          hints: [
            "Open with what you were asked to do, plainly and without blame.",
            "Then say the index fund costs less and fits their policies, ask whether you could review it with compliance before any trade, and thank them.",
          ],
          solution: "Hi Dana,\n\nThis morning you asked me to move several clients into our Growth Fund before quarter end. Before I place any trades, I want to raise a concern. For these clients the index fund they hold now costs about one point less a year and fits their written policies, so I am not sure the switch is in their best interest. Could we review the accounts together with compliance this week? I am glad to prepare a comparison of fees and fit for each one.\n\nThanks,\nAlex",
          review: "Look for a calm tone, the request stated plainly, the clients' interest and the fee difference named, a proposed next step, and compliance brought in.",
          after: "That is how a professional says no: in writing, about the clients, with a better path offered.",
        },
      },
      { say: "That ends the job unit. Next, your own project: a paper portfolio, with a policy of your own, built and tracked like a professional's." },
    ],
    recap: [
      "Front-running, churning and cherry-picking are prohibited. Best execution and fair allocation are owed to every client.",
      "U.S. capital losses offset gains, then up to $3,000 a year of ordinary income; the rest carries forward.",
      "A wash sale (the same security bought within 30 days before or after a loss sale) disallows the loss for now.",
      "Raise a concern in writing, calmly, about the clients, and bring in compliance.",
    ],
    words: [
      { term: 'best execution', means: "The duty to get a client the best terms reasonably available for a trade" },
      { term: 'front-running', means: "Trading ahead of a client's order to profit from it" },
      { term: 'churning', means: "Excessive trading in a client's account to earn fees" },
      { term: 'tax-loss harvesting', means: 'Selling at a loss to offset gains and lower taxes' },
      { term: 'wash sale', means: 'A loss sale with a substantially identical buy within 30 days, so the loss is disallowed' },
      { term: 'cost basis', means: 'What you paid for an investment, used to figure the gain or loss' },
    ],
    homework: {
      deed: 'Read the IRS rules on capital losses and wash sales and work one example',
      how: "Read the capital losses and wash sales sections of IRS Publication 550 (free on irs.gov). Then, on paper, invent a year with three sales: one gain, one loss, and one loss repurchased within 30 days. Work out the net gain or loss, what is deductible, what carries forward, and the new cost basis of the repurchased shares. Note anything you would ask a tax professional about.",
      link: 'https://www.irs.gov/publications/p550',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'fin301-13',
    title: 'Your project: plan a paper portfolio and its policy',
    minutes: 13,
    goals: [
      'Write a one-page investment policy for a $10,000 paper portfolio',
      'Choose three low-cost index funds and a target mix for them',
      'Set a benchmark, a rebalancing rule and the limits of the project',
    ],
    steps: [
      {
        say: "Unit four is yours. Over four lessons you build a paper portfolio: $10,000 of pretend money, run exactly as a professional runs a real one.",
        board: {
          title: 'Your Project: A Paper Portfolio',
          lines: [
            'Lesson 13: plan it and write its policy',
            'Lesson 14: buy it on paper and set up the tracker',
            'Lesson 15: check it against its benchmark',
            'Lesson 16: finish the report and show it',
          ],
        },
      },
      { say: "Paper means no real money. You record real prices and real returns, but nothing is bought. That keeps it safe, and it keeps you honest." },
      { say: "Why this project? It uses the whole class at once: fees, diversification, returns, rebalancing, a policy, a benchmark and an honest report." },
      {
        say: "Start, as with Rosa, with the policy. Yours fits on one page. Here is what goes on it.",
        board: {
          title: 'Your one-page policy',
          lines: [
            'Goal and time horizon (pretend, but specific)',
            'Target mix: three funds and their weights',
            'Benchmark: the indexes those funds follow',
            'Rule: rebalance past a 5-point band',
            'Limits: paper only, education, not advice',
          ],
        },
      },
      {
        say: "Keep it simple and cheap. Three broad index funds cover most of the world's investable stocks and bonds.",
        board: {
          title: 'A three-fund portfolio',
          lines: [
            'A U.S. total stock market index fund',
            'An international (non-U.S.) stock index fund',
            'A U.S. total bond market index fund',
            'Look for expense ratios under about 0.10%',
          ],
        },
      },
      { say: "You choose the actual funds. Any large fund company offers all three as ETFs or mutual funds. Write each one's name, ticker and expense ratio." },
      {
        check: {
          ask: "Which choice best fits a simple, low-cost paper portfolio?",
          replies: ["Three broad index funds with tiny fees", "Ten hot stocks from the news", "One sector fund that rose 80% last year"],
          right: 0,
          why: "Broad index funds diversify across thousands of holdings at low cost. Hot stocks and last year's winners concentrate risk and invite the biases of lesson four.",
        },
      },
      { say: "Now the mix. A long horizon can carry more stock. A common starting point for a young investor is 60% U.S. stock, 20% international, 20% bonds." },
      { say: "That is an example, not a recommendation. Pick weights you can defend in one sentence from your goal and your horizon, and write that sentence." },
      {
        say: "The benchmark is set now, not later. It is the same weights in the indexes your funds follow, so you can see what fees and timing cost you.",
        board: {
          title: 'Setting the benchmark',
          lines: [
            'Same weights as the target: 60 / 20 / 20',
            'In the indexes, not the funds',
            'Written down before the first trade',
            'Never changed to one you happen to beat',
          ],
        },
      },
      {
        check: {
          ask: "Your target is 60/20/20. When should you write down the benchmark?",
          replies: ["After a month, once you see what you beat", "Now, before the first trade", "Only if the portfolio falls"],
          right: 1,
          why: "A benchmark chosen after the fact can always be one you beat. Fixing it first is what makes the comparison honest, as GIPS asks of firms.",
        },
      },
      { say: "Write the limits in plain words at the top: paper money, for learning, not advice to anyone. If a friend asks to copy it, the limits say why not." },
      { say: "Last, your tracker's shape. One sheet, one row per fund: name, ticker, target weight, expense ratio, then columns for each date you check." },
      { pause: "Questions? Then two quick jobs: the dollars per fund, and the policy's first paragraph." },
      {
        solve: {
          title: 'Dollars per fund',
          prompt: "You set your $10,000 paper portfolio at 55% U.S. stock, 25% international stock and 20% bonds. How many dollars go to the international fund?",
          answer: 2500,
          unit: 'dollars',
          hints: [
            "Target dollars = weight × total.",
            "0.25 × 10,000.",
          ],
          solution: "0.25 × $10,000 = $2,500. The U.S. fund gets $5,500 and bonds $2,000. Check: 5,500 + 2,500 + 2,000 = $10,000.",
          after: "And check it sums to $10,000. Always.",
        },
      },
      {
        code: {
          title: 'Your policy’s first paragraph',
          kind: 'write',
          prompt: "Write the opening of your one-page policy, three to six sentences: the goal and time horizon, the three funds and their weights, the benchmark, the rebalancing rule, and that it is a paper portfolio for learning.",
          starter: "I will pick some stocks and see what happens.",
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives weights in percent', count: '\\d+%', min: 3 },
            { name: 'Names a benchmark', uses: 'benchmark', flags: 'i' },
            { name: 'Has a rebalancing rule', uses: 'rebalanc', flags: 'i' },
            { name: 'Says it is paper money', uses: 'paper|pretend|simulated', flags: 'i' },
          ],
          hints: [
            "Start with the goal: for example, a long-term retirement fund, with a 30-year horizon.",
            "Then: 60% U.S. stock index, 20% international, 20% bonds; the benchmark is the same weights in their indexes; rebalance if a weight drifts 5 points; it is a $10,000 paper portfolio for learning.",
          ],
          solution: "This is a $10,000 paper portfolio for learning, with no real money invested. Its pretend goal is long-term retirement saving over a 30-year horizon. It holds 60% in a US total stock market index fund, 20% in an international stock index fund and 20% in a US total bond market index fund. Its benchmark is the same weights in the three indexes those funds follow. I will rebalance only when a weight drifts more than 5 points from its target.",
          review: "Look for a clear goal and horizon, three funds with weights that sum to 100%, a benchmark fixed in advance, a rebalancing rule, and a plain statement that no real money is involved.",
          after: "A real policy, short enough to follow. That is the hardest part done.",
        },
      },
      {
        note: {
          prompt: "In one sentence each: why you chose your weights, and what you would do if your stock funds fell 20% next month.",
          example: "I chose 80% stock because the pretend goal is thirty years away. If stocks fall 20%, I follow my rule: rebalance only if the band is crossed, and sell nothing in a panic.",
        },
      },
      { say: "Next time you buy it, on paper, at real prices, and build the tracker." },
    ],
    recap: [
      "The project is a $10,000 paper portfolio: real prices, no real money, run like a professional's.",
      "Its one-page policy names the goal, horizon, three funds and weights, the benchmark, the rule and the limits.",
      "Three broad, low-cost index funds diversify across most of the world's stocks and bonds.",
      "Fix the benchmark before the first trade, and never change it to one you beat.",
    ],
    words: [
      { term: 'paper portfolio', means: 'A practice portfolio tracked at real prices with no real money' },
      { term: 'three-fund portfolio', means: 'U.S. stocks, international stocks and bonds, each in one index fund' },
      { term: 'ticker', means: 'The short code a fund or stock trades under' },
      { term: 'international fund', means: 'A fund holding companies outside your home country' },
      { term: 'time horizon', means: 'How long until the money is needed' },
    ],
    homework: {
      deed: 'Write your paper portfolio’s one-page policy and choose its three funds',
      how: "1. On a large fund company's site, choose a U.S. total stock market index fund, an international stock index fund and a U.S. total bond market index fund. 2. Write each one's name, ticker, expense ratio and the index it follows. 3. Write your one-page policy: goal, horizon, weights, benchmark, rebalancing rule, and 'paper only, not advice.' 4. Date it and save it. Buy nothing.",
      link: 'https://www.bogleheads.org/wiki/Three-fund_portfolio',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'fin301-14',
    title: 'Your project: buy it on paper and build the tracker',
    minutes: 14,
    goals: [
      'Record paper purchases at real prices, in whole or fractional shares',
      'Build a tracker that values the portfolio and its weights on any date',
      'Keep a trade log a stranger could check',
    ],
    steps: [
      {
        say: "Today you buy your portfolio, on paper, at real prices, and build the sheet that tracks it. Do it the way a back office would: every number traceable.",
        board: {
          title: 'Your Project: Buy and Track',
          lines: [
            'Pick one date and one price for each fund',
            'Shares = dollars ÷ price',
            'Log every trade: date, ticker, price, shares',
            'The tracker values it on any date',
          ],
        },
      },
      { say: "Why one date? Funds priced on different days cannot be added up honestly. A professional values everything as of one moment." },
      { say: "Use the closing price on one day for all three funds. A free quote site shows it. Write the date beside every price, always." },
      {
        lab: {
          title: 'Paper fills at the order desk',
          at: 2,
          intro: "Come to the order desk. Winston will fill your paper orders. Your U.S. stock fund closed at $271.40, and you have $6,000 for it.",
          steps: [
            {
              do: "Ask for whole shares only",
              ask: "How many whole shares can $6,000 buy at $271.40?",
              replies: ["21", "22", "23"],
              right: 1,
              why: "6,000 ÷ 271.40 = 22.1, so 22 whole shares, for $5,970.80. 23 would cost $6,242.20, more than you have.",
            },
            { do: "Write the leftover cash", see: "Winston pencils $29.20 into a cash line. \"Cash is a holding too. Leave it out and your total will not add up.\"" },
            { do: "Try a fractional fill instead", see: "Many U.S. brokers now sell fractions of a share. 22.1076 shares, $6,000.00 exactly, no cash left. Winston: \"Either is fine. Write which you chose.\"" },
            {
              do: "Choose an order type for an ETF",
              ask: "For a large, liquid ETF during market hours, which order is usually fine for a small paper buy?",
              replies: ["A market order, or a limit near the ask", "A limit order far below the price", "No order: wait for a crash"],
              right: 0,
              why: "A big, liquid ETF has a tiny spread, so a market order or a limit at the ask fills near the fair price. A low limit may never fill.",
            },
          ],
          record: "Write your three paper fills: date, ticker, price, shares and cost, and the cash left.",
          after: "Three fills and a cash line. Now the sheet that keeps track of them.",
        },
      },
      {
        say: "Here is the tracker's layout. Two tabs: a trade log that never changes, and a holdings tab that values everything on a date.",
        board: {
          title: 'The tracker',
          lines: [
            'Log: date, ticker, buy/sell, price, shares, cost',
            'Holdings: ticker, shares, price on date, value',
            'Weight = value ÷ total value',
            'Add the cash line; total must tie to the log',
          ],
        },
      },
      { say: "Notice the log never changes. A mistake is fixed by a new, dated line that corrects it, never by rubbing the old one out." },
      { say: "In a spreadsheet, value is =shares*price, and weight is =value/total. Put the total in one cell and refer to it, so nothing is typed twice." },
      { say: "Google Sheets has a GOOGLEFINANCE function that fetches a quote. It is handy, but prices can lag. For your report, copy each date's close in by hand." },
      {
        check: {
          ask: "Valued at the same closing prices you bought at, your holdings tab totals $10,027, not the $10,000 you put in. What is the most likely error?",
          replies: ["Prices moved, as expected", "A typo or a double-counted line: check against the log", "Gains from buying at a good price"],
          right: 1,
          why: "At the prices you paid, the total must equal what you put in. A gap means a typo, a missed or doubled line, or a wrong price.",
        },
      },
      {
        say: "Dividends count. When a fund pays one, add a log line: date, ticker, 'dividend', amount. Either hold it as cash or buy more shares, and say which.",
        board: {
          title: 'Dividends in the log',
          lines: [
            'A line for every payment, on its pay date',
            'Kept as cash, or reinvested in shares',
            'Total return needs it: price alone misses it',
            'Bond funds usually pay monthly',
          ],
        },
      },
      { say: "Ignoring dividends is the most common error in paper portfolios. It makes a bond fund look like it earned almost nothing, which is wrong." },
      { say: "Set a rhythm: value it on the same weekday each week, at the close. Do not check it every hour. That way lies the overconfidence of lesson four." },
      {
        check: {
          ask: "Your bond fund paid a $6.40 dividend that you forgot to log. What does that do to your reported return?",
          replies: ["Nothing", "Understates it", "Overstates it"],
          right: 1,
          why: "The dividend is part of your total return. Leaving it out makes the fund, and the whole portfolio, look worse than it did.",
        },
      },
      {
        say: "Before you close the sheet each week, run the same three checks. It takes a minute and catches nearly everything.",
        board: {
          title: 'The weekly checks',
          lines: [
            'Every price has this week’s date',
            'Total = holdings + cash',
            'Weights add to 100%',
          ],
        },
      },
      { pause: "Questions? Then two fills of your own to work." },
      {
        solve: {
          title: 'Whole shares and the cash left',
          prompt: "You have $2,000 for an international index ETF that closed at $63.85. With whole shares only, how many dollars of cash are left over?",
          answer: 20.65,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            "Shares = 2,000 ÷ 63.85, rounded down.",
            "That is 31 shares, costing 31 × 63.85 = $1,979.35.",
          ],
          solution: "2,000 ÷ 63.85 = 31.3, so 31 shares for 31 × 63.85 = $1,979.35. Cash left = 2,000 − 1,979.35 = $20.65.",
          after: "Twenty dollars and sixty-five cents. It goes on the cash line.",
        },
      },
      {
        solve: {
          title: 'A weight on the holdings tab',
          prompt: "A week later your U.S. stock fund is worth $6,180, international $2,010, bonds $1,995, and cash $45. What share of the portfolio is the U.S. stock fund, in percent?",
          answer: 60.41,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            "Total first: 6,180 + 2,010 + 1,995 + 45.",
            "That is $10,230. Then 6,180 ÷ 10,230.",
          ],
          solution: "Total = $10,230. Weight = 6,180 ÷ 10,230 = 60.41%. Within a point of the 60% target, so no trade.",
          after: "Right on the policy. No rebalancing needed.",
        },
      },
      {
        explain: {
          ask: "Explain how your tracker would let a stranger check every number in it.",
          look: ['log', 'date', 'price', 'shares', 'cash', 'total'],
          model: "Every trade and dividend is a dated line in the log with its price and shares. The holdings tab multiplies shares by a dated price, adds the cash, and the totals tie back to what went in and came out.",
        },
      },
      { say: "Next time we check it: the return, the benchmark, the weights, the fees. And we hunt for the errors that every first tracker has." },
    ],
    recap: [
      "Buy on paper at one dated closing price per fund; shares = dollars ÷ price, and the cash left is a holding too.",
      "Keep a trade log that never changes and a holdings tab that values the portfolio on any date.",
      "Log every dividend: total return needs it.",
      "Value it on a set day each week, and tie the total back to the log.",
    ],
    words: [
      { term: 'closing price', means: "A security's last trade price of the trading day" },
      { term: 'fractional share', means: 'Part of one share, sold by many brokers' },
      { term: 'trade log', means: 'A dated record of every buy, sell and dividend' },
      { term: 'reinvest', means: 'Use a dividend to buy more of the same fund' },
      { term: 'back office', means: 'The part of a firm that records, settles and checks trades' },
    ],
    homework: {
      deed: 'Buy your paper portfolio at real prices and build the tracker sheet',
      how: "1. Pick today's or yesterday's close for your three funds from a free quote site and write the date. 2. In Google Sheets or Excel, make a Log tab and record three paper buys (price, shares, cost) and the cash left. 3. Make a Holdings tab with =shares*price, a total, and weights. 4. Check the total ties to $10,000. 5. Set a weekly day to update it. No real money.",
      link: 'https://support.google.com/docs/answer/3093281',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'fin301-15',
    title: 'Your project: check it and improve it',
    minutes: 13,
    goals: [
      'Compute your paper portfolio’s return and its gap to the benchmark',
      'Check the weights against your band and the blended fee',
      'Find and fix the errors in your own tracker',
    ],
    steps: [
      {
        say: "A few weeks of prices are in your tracker. Today you check it the way an auditor would, then improve what you find. Here is the order of work.",
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            '1. Audit the sheet: does every number tie?',
            '2. Return: total, with dividends',
            '3. Benchmark: the gap, and why',
            '4. Weights against the band; the blended fee',
          ],
        },
      },
      { say: "Audit first, because every later number rests on it. Check that the log's cost adds to $10,000 and that every price has a date." },
      {
        say: "These are the errors I find in nearly every first tracker. Look for each one in yours.",
        board: {
          title: 'The usual errors',
          lines: [
            'A dividend never logged',
            'A price from the wrong date or the wrong fund',
            'Cash left out of the total',
            'A formula pointing at the wrong row',
            'A number typed where a formula belongs',
          ],
        },
      },
      { say: "One quick test: change one price by a dollar and watch the total. If it does not move by exactly shares × $1, a formula is broken." },
      {
        check: {
          ask: "You change one fund's price by $1.00 and its 22 shares' value rises by $1.00, not $22.00. What is wrong?",
          replies: ["The value cell was typed, not =shares*price", "Nothing, that is correct", "The fund paid a dividend"],
          right: 0,
          why: "If value were =shares*price, a dollar on the price would add $22. A typed number does not follow its inputs: replace it with the formula.",
        },
      },
      { say: "Now the return: value today, with cash and dividends, over the $10,000 you began with, less one. A few weeks is not a year: do not annualize it." },
      {
        say: "Then the benchmark. Take each index's return over the same dates and blend by your target weights. The gap is mostly fees, cash and rounding.",
        board: {
          title: 'Return against benchmark',
          lines: [
            'Portfolio: $10,000 → $10,270 = +2.70%',
            'Benchmark: 0.6 × 3.5 + 0.2 × 2.0 + 0.2 × 1.5 = 2.80%',
            'Gap: −0.10 points',
            'Likely causes: fees, a little cash, rounding',
          ],
        },
      },
      { say: "A small gap behind the benchmark is normal for index funds: fees and a little cash. A large one, either way, usually means an error in your sheet." },
      {
        say: "Next, the weights. Is any fund more than 5 points off target? If so, your policy says rebalance, on paper, with a dated log line.",
        board: {
          title: 'The blended fee',
          lines: [
            'Weighted expense ratio = Σ weight × fee',
            '0.60 × 0.03% + 0.20 × 0.05% + 0.20 × 0.04%',
            '= 0.018 + 0.010 + 0.008 = 0.036% a year',
            'On $10,000: about $3.60 a year',
          ],
        },
      },
      { say: "That fee is what your whole portfolio costs to own. Compare it with the 1% many active funds charge: about $100 a year on the same money." },
      {
        check: {
          ask: "After four weeks your portfolio is up 3%. A friend says that is 39% a year. What do you tell him?",
          replies: ["He is right, and you should say so", "Do not annualize a few weeks: report 3% for the period", "Call it 12% a year"],
          right: 1,
          why: "Four weeks of luck stretched into a year is fantasy. Report the return for the period it covers, as GIPS requires for periods under a year.",
        },
      },
      { say: "Improving is not chasing returns. Do not swap funds because one did better this month. Improve the sheet, the checks and the report." },
      { say: "Last, improve. Write down every error you found and the fix. That list is evidence of skill: it shows you can check your own work." },
      { pause: "Questions? Then two checks of your own." },
      {
        solve: {
          title: 'Your blended fee',
          prompt: "Your portfolio is 55% in a fund costing 0.04%, 25% in one costing 0.08% and 20% in one costing 0.05%. What is its weighted expense ratio, in percent a year?",
          answer: 0.052,
          tolerance: 0.0005,
          unit: 'percent',
          hints: [
            "Multiply each weight by its fee and add: 0.55 × 0.04 + 0.25 × 0.08 + 0.20 × 0.05.",
            "0.022 + 0.020 + 0.010.",
          ],
          solution: "0.55 × 0.04 = 0.022, 0.25 × 0.08 = 0.020, 0.20 × 0.05 = 0.010. Total = 0.052% a year, about $5.20 on $10,000.",
          after: "About five dollars a year. Cheap enough that fees will barely touch your result.",
        },
      },
      {
        solve: {
          title: 'The gap to the benchmark',
          prompt: "Your paper portfolio went from $10,000 to $10,312 over the period. Its blended benchmark returned 2.60% over the same dates. By how many percentage points did the portfolio beat the benchmark?",
          answer: 0.52,
          tolerance: 0.01,
          unit: 'points',
          hints: [
            "Portfolio return = 10,312 ÷ 10,000 − 1.",
            "That is 3.12%. Subtract 2.60.",
          ],
          solution: "Return = 3.12%. Gap = 3.12 − 2.60 = +0.52 points. For an index portfolio that is suspicious: check for a doubled dividend or a wrong price before you celebrate.",
          after: "Ahead by half a point. Now check why, because an index portfolio should not beat its own indexes.",
        },
      },
      {
        note: {
          prompt: "List every error you found in your own tracker and how you fixed it. If you found none, list the three checks you ran.",
          example: "I had typed the bond fund's value instead of a formula; I replaced it. I had missed a $6.40 dividend; I logged it. My total now ties to the log.",
        },
      },
      { say: "Next time you finish it: the one-page report, and how to talk about this project in an interview." },
    ],
    recap: [
      "Audit first: every cost ties to the log, every price has a date, and every value is a formula.",
      "Report the return for the period, with dividends and cash, and never annualize a few weeks.",
      "Compare with a blended benchmark over the same dates. A large gap either way usually means an error.",
      "Weigh each fund's fee by its weight to find what the whole portfolio costs.",
    ],
    words: [
      { term: 'audit', means: 'A check that every number can be traced and trusted' },
      { term: 'blended benchmark', means: 'Index returns combined by the portfolio’s target weights' },
      { term: 'weighted expense ratio', means: "The portfolio's overall yearly fee, each fund's fee weighted by its share" },
      { term: 'cash drag', means: 'The lower return from money left in cash' },
      { term: 'tracking difference', means: "The gap between a fund's return and its index's" },
    ],
    homework: {
      deed: 'Audit your paper portfolio, compute its return against the benchmark',
      how: "1. Run the three audit checks on your tracker: costs tie to the log, every price is dated, every value is a formula (change a price by $1 to test). 2. Log any dividends paid since you bought. 3. Compute the return since the start and the blended benchmark return over the same dates. 4. Compute the weighted expense ratio. 5. Write a list of errors found and fixes made.",
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'fin301-16',
    title: 'Your project: finish the report and show it',
    minutes: 13,
    goals: [
      'Write a one-page report of your paper portfolio that a manager would read',
      'Describe the project truthfully on a résumé and in an interview',
      'Choose what to learn next in investing',
    ],
    steps: [
      {
        say: "Last lesson. You finish the project and learn to show it. A finished, honest one-pager is worth more than a clever unfinished model.",
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'A one-page report: answer first',
            'A résumé line that is true',
            'A two-minute story for an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: "The report follows the quarterly report's shape from lesson eleven, plus what you learned. One page, no more.",
        board: {
          title: 'The one-page report',
          lines: [
            'Result: return for the period vs the benchmark',
            'The mix now, against the policy',
            'Costs: the blended fee',
            'Errors found and fixed',
            'What I would change, and why',
          ],
        },
      },
      { say: "Put the result in the first line. A reader who stops after one sentence should know how it did and against what." },
      { say: "Add one small chart: the portfolio's value and the benchmark's, week by week, both starting at $10,000. Label the axes. No 3D, no decoration." },
      {
        check: {
          ask: "Which sentence should open your report?",
          replies: ["Investing is a fascinating subject with a long history.", "Over eight weeks the paper portfolio returned 2.7%, against 2.8% for its benchmark.", "I learned a lot."],
          right: 1,
          why: "The answer first: the result, the period and the benchmark in one sentence. Background can come later, or not at all.",
        },
      },
      {
        say: "Now the résumé. Say what you did, with numbers, and say it was simulated. Never let a reader think it was real money.",
        board: {
          title: 'A true résumé line',
          lines: [
            'Built and tracked a $10,000 simulated portfolio',
            'of three index funds for 8 weeks against a',
            'blended benchmark; wrote its investment policy',
            'and a one-page performance report',
          ],
        },
      },
      { say: "Avoid words like 'managed' or 'returned' for clients. You managed nothing real, and saying so is a misstatement an interviewer will catch." },
      { say: "In an interview, tell it in four beats: the goal, what you built, a problem you found and fixed, and what you would do differently." },
      { say: "The problem-and-fix beat is the one they remember. 'I found my return was off because I had missed a dividend' shows you check your work." },
      {
        check: {
          ask: "An interviewer asks: 'Did you beat the market?' Your paper portfolio trailed its benchmark by 0.1 points. Which answer is best?",
          replies: ["Say yes, since it was only practice", "Say it trailed by 0.1 points, mostly fees and cash, as an index portfolio should", "Change the subject to your DCF"],
          right: 1,
          why: "The truth, with the reason, shows you understand what you built. An index portfolio is meant to track, not beat, its indexes.",
        },
      },
      {
        say: "What next? The finance department and the profession offer clear paths. Pick one.",
        board: {
          title: 'What to learn next',
          lines: [
            'FIN 302 Corporate Finance; FIN 304 Personal Finance',
            'FINRA SIE exam: the entry exam for securities work',
            'CFA Program: the analyst’s credential',
            'Keep the paper portfolio going for a year',
          ],
        },
      },
      { say: "You can take the SIE on your own, with no firm to sponsor you. The CFA Program is long and hard; Level I is open to students near the end of a degree." },
      { say: "Whatever you choose, keep the paper portfolio. A year of honest weekly records will teach you more about your own nerves than any textbook." },
      { say: "And a last word, from a man who traded bonds for a living: the best investors I knew were patient, cheap, diversified and honest with themselves." },
      { pause: "Questions? Then write the summary that opens your report and your résumé line." },
      {
        code: {
          title: 'The report’s opening and your résumé line',
          kind: 'write',
          prompt: "Write two paragraphs. First, the report's opening: the result for the period, the benchmark and the gap, and one reason. Second, your résumé line for the project, clearly saying it was simulated.",
          starter: "I managed a portfolio and beat the market.",
          tests: [
            { name: 'About 50 to 140 words', words: [50, 140] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Gives returns in percent', count: '\\d(\\.\\d+)?%', min: 2 },
            { name: 'Names the benchmark', uses: 'benchmark', flags: 'i' },
            { name: 'Says it was simulated', uses: 'simulated|paper', flags: 'i' },
            { name: 'Claims no real management', lacks: 'beat the market|managed (a|client)', flags: 'i' },
          ],
          hints: [
            "Paragraph one: over N weeks the paper portfolio returned X%, against Y% for its blended benchmark, a gap of Z points, mostly because of…",
            "Paragraph two: Built and tracked a $10,000 simulated portfolio of three index funds for 8 weeks against a blended benchmark; wrote its investment policy and performance report.",
          ],
          solution: "Over eight weeks the paper portfolio returned 2.70%, against 2.80% for its blended benchmark of 60% U.S. stocks, 20% international stocks and 20% U.S. bonds. It trailed by 0.10 points, mostly because of fund fees and about $50 left in cash.\n\nBuilt and tracked a $10,000 simulated portfolio of three index funds for 8 weeks against a blended benchmark; wrote its investment policy, audited the tracker and wrote a one-page performance report.",
          review: "Look for the result, the benchmark and the gap in the first sentences, a plain reason, and a résumé line with numbers that clearly says the portfolio was simulated.",
          after: "Honest, specific and finished. That is what employers hire.",
        },
      },
      {
        solve: {
          title: 'One more check before it goes out',
          prompt: "Your report says the portfolio grew from $10,000 to $10,186 and the benchmark returned 1.98%. By how many percentage points did the portfolio trail the benchmark?",
          answer: 0.12,
          tolerance: 0.01,
          unit: 'points',
          hints: [
            "Portfolio return = 10,186 ÷ 10,000 − 1.",
            "That is 1.86%. Subtract it from 1.98.",
          ],
          solution: "Return = 1.86%. Gap = 1.98 − 1.86 = 0.12 points behind. Check the sentence in your report says the same number.",
          after: "Every number in the report checked once more against the sheet. Now it can go out.",
        },
      },
      {
        explain: {
          ask: "Tell me, as you would an interviewer, the story of your project in four beats.",
          look: ['goal', 'built', 'benchmark', 'error', 'fixed', 'differently'],
          model: "I set a pretend long-term goal and wrote a one-page policy. I built a $10,000 paper portfolio of three index funds and tracked it weekly against a blended benchmark. I found my return was off from a missed dividend and fixed it. Next time I would automate the dividend log.",
        },
      },
    ],
    recap: [
      "A one-page report puts the result, the period and the benchmark first, then the mix, costs, errors and changes.",
      "On a résumé, give numbers and say plainly the portfolio was simulated.",
      "In an interview, tell it in four beats: goal, what you built, a problem fixed, what you would change.",
      "Next steps: FIN 302 or 304, the SIE exam, the CFA Program, and keeping the portfolio for a year.",
    ],
    words: [
      { term: 'one-pager', means: 'A report short enough to read in two minutes, answer first' },
      { term: 'SIE exam', means: "FINRA's Securities Industry Essentials exam, the entry exam for securities work" },
      { term: 'CFA Program', means: 'The three-level credential program of the CFA Institute for investment analysts' },
      { term: 'simulated', means: 'Practiced with pretend money, not real' },
    ],
    homework: {
      deed: 'Finish your paper portfolio’s one-page report and add the project to your résumé',
      how: "1. Write the one-page report: result vs benchmark first, the mix, the blended fee, errors fixed, what you would change, and a simple chart. 2. Check every number against the tracker. 3. Add the project to your résumé or portfolio as a simulated project, with numbers. 4. Practice the four-beat story aloud once and record it on your phone.",
      link: 'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam',
    },
  },
];

export const EXAM = [
  {
    ask: "Two S&P 500 index funds track the same index. Fund A charges 0.05% a year and Fund B charges 0.90%. Before fees both earn 7%. Over 30 years, which is true?",
    replies: ["Fund A finishes well ahead, because fees compound", "Fund B finishes ahead, since it costs more", "They finish equal, as they track the same index", "Fund B finishes ahead, as higher fees mean better management"],
    right: 0,
    why: "The same holdings earn the same before fees. The 0.85-point fee gap comes out of your return every year and compounds into a large difference.",
  },
  {
    ask: "A stock is quoted at 19.95 bid and 20.05 ask. You buy at the market and sell immediately. Roughly what did the trip cost per share?",
    replies: ["$0.00", "$0.10", "$0.05", "$0.20"],
    right: 1,
    why: "You buy at the ask, 20.05, and sell at the bid, 19.95. The $0.10 gap is the spread, the cost of trading right now.",
  },
  {
    ask: "You want to buy a thinly traded stock and refuse to pay more than $12.00 a share. Which order fits?",
    replies: ["A market buy", "A market sell", "A limit buy at $12.00", "A limit sell at $12.00"],
    right: 2,
    why: "A limit order sets your price. It may not fill, but you will never pay more than $12.00. A market order takes whatever price is on offer.",
  },
  {
    ask: "Stock A and Stock B have the same expected return and the same risk. Which pairing gives the lowest portfolio risk?",
    replies: ["Correlation +1.0", "Correlation +0.5", "Correlation 0", "Correlation −0.5"],
    right: 3,
    why: "The lower the correlation, the more the two cancel each other's swings. At +1 mixing helps not at all. A negative correlation helps the most.",
  },
  {
    ask: "Fund P returns 10% with an SD of 12%. Fund Q returns 7% with an SD of 5%. The risk-free rate is 2%. Which has the higher Sharpe ratio?",
    replies: ["P, with 0.67", "Q, with 1.00", "They are equal", "P, because it returns more"],
    right: 1,
    why: "P: (10 − 2) ÷ 12 = 0.67. Q: (7 − 2) ÷ 5 = 1.00. Q earns more per unit of risk, even though its raw return is lower.",
  },
  {
    ask: "A company has an enterprise value of $900 million, debt of $300 million and cash of $100 million. It has 40 million shares. What is the DCF value per share?",
    replies: ["$15.00", "$22.50", "$20.00", "$17.50"],
    right: 3,
    why: "Equity = EV − debt + cash = 900 − 300 + 100 = $700 million. Divided by 40 million shares, that is $17.50. The $22.50 answer ignores both the debt and the cash.",
  },
  {
    ask: "A DCF values a company at $40 a share. The analyst lowers the growth rate by one point. The value drops to $32. What does this show?",
    replies: ["DCF values are very sensitive to the inputs", "The model is wrong", "Growth does not matter", "The terminal value is zero"],
    right: 0,
    why: "A small change in a long-run input moves the value by a fifth. That is why a DCF is reported as a range.",
  },
  {
    ask: "Your company's EPS is $3.00, including a one-time gain of $1.00. Similar firms trade at a P/E of 14. Which is the better price estimate?",
    replies: ["$42, using $3.00", "$14, using the P/E alone", "$28, using recurring EPS of $2.00", "$60, using the gain"],
    right: 2,
    why: "A one-time gain will not repeat, so applying a multiple to it overpays for money already earned. Use recurring earnings: 2.00 × 14 = $28.",
  },
  {
    ask: "A fund manager beat the market in each of the last four years. Which statement is most reasonable?",
    replies: ["She must have skill, since it is four years", "She will certainly win the fifth year", "The market is inefficient", "It could be luck: among many managers, some will win four straight"],
    right: 3,
    why: "With 1,000 coin-flip managers, about 62 would win four years in a row by chance. A record alone cannot prove skill.",
  },
  {
    ask: "An investor sells her winning stocks quickly to lock in gains, but holds her losing stocks hoping they recover. This behavior is called...",
    replies: ["The disposition effect", "Herding", "Rebalancing", "Diversification"],
    right: 0,
    why: "The disposition effect is selling winners too soon and holding losers too long, driven by loss aversion.",
  },
  {
    ask: "A fund returned +30% one year and −30% the next. What was its compound annual return over the two years?",
    replies: ["0%, since the gains and losses cancel", "About −4.6% a year", "About +4.6% a year", "−30%, the last year's figure"],
    right: 1,
    why: "1.30 × 0.70 = 0.91, so $100 became $91. The compound rate is √0.91 − 1 = −4.6% a year. The average of zero hides the loss.",
  },
  {
    ask: "Your target is 60% stocks and 40% bonds. You now hold $72,000 in stocks and $48,000 in bonds. What should you do?",
    replies: ["Sell $12,000 of stocks", "Buy $12,000 of stocks", "Nothing: the mix is on target", "Sell all the bonds"],
    right: 2,
    why: "The total is $120,000, and 60% of it is $72,000. Stocks and bonds are exactly on target, so no trade is needed.",
  },
  {
    ask: "In a DCF, year-5 free cash flow is $100 million, long-run growth 2% and the WACC 9%. Which terminal value at year 5 is built correctly?",
    replies: ["$1,457 million", "$1,429 million", "$1,133 million", "$5,100 million"],
    right: 0,
    why: "TV = FCF5 × (1 + g) ÷ (WACC − g) = 102 ÷ 0.07 = $1,457 million. Leaving out the growth step gives $1,429 million.",
  },
  {
    ask: "A bond fund has a duration of 8 years. If interest rates rise by half a percentage point, about how much does its price change?",
    replies: ["It rises about 4%", "It falls about 0.5%", "It falls about 8%", "It falls about 4%"],
    right: 3,
    why: "Price change ≈ −duration × change in yield = −8 × 0.5% = −4%. Rates up, bond prices down.",
  },
  {
    ask: "A client can afford a lot of risk, but he sold everything in panic during the last crash. How should his plan treat risk?",
    replies: ["Use his high capacity: he can afford it", "Put him entirely in stocks to make up for lost time", "Lean to his lower willingness, and explain the trade-off", "Ignore his past behavior"],
    right: 2,
    why: "A plan he abandons in a crash fails. Advisers plan to the lower of risk tolerance and risk capacity, and show what that costs.",
  },
  {
    ask: "A client added a large deposit just before the market fell. Which return fairly judges the manager, who did not choose the deposit's timing?",
    replies: ["The money-weighted return", "The time-weighted return", "The client's dollar gain", "The best single month"],
    right: 1,
    why: "The time-weighted return chains returns between cash flows, removing the client's timing. GIPS generally requires it for judging managers.",
  },
  {
    ask: "A large-company U.S. stock fund trailed the S&P 500 this year but beat a small-company index. Which benchmark belongs in the report?",
    replies: ["The small-company index, which it beat", "Whichever flatters the fund most", "None this year", "The S&P 500, which matches what it holds"],
    right: 3,
    why: "A benchmark must match the holdings and be fixed in advance. Switching to one you happen to beat misleads the client.",
  },
  {
    ask: "You sell a fund at a $1,500 loss on May 1 and buy the same fund back on May 20 in a U.S. taxable account. What happens to the loss?",
    replies: ["It is disallowed for now and added to the new shares' cost basis", "It counts in full this year", "It is lost forever", "It becomes a gain"],
    right: 0,
    why: "A substantially identical buy within 30 days of a loss sale is a wash sale. The loss is deferred: it raises the new shares' basis.",
  },
  {
    ask: "You put $3,000 of pretend money into an ETF that closed at $72.40, buying whole shares only. How much cash is left over?",
    replies: ["$0.00", "$44.40", "$31.60", "$72.40"],
    right: 2,
    why: "3,000 ÷ 72.40 = 41.4, so 41 whole shares for $2,968.40. Cash left = 3,000 − 2,968.40 = $31.60, a holding to record too.",
  },
  {
    ask: "Which résumé line describes a class paper-portfolio project honestly?",
    replies: ["Managed $10,000 for clients and beat the market", "Built and tracked a $10,000 simulated index portfolio against a benchmark", "Ran an investment fund", "Advised investors on stock picks"],
    right: 1,
    why: "It gives the numbers and says plainly the portfolio was simulated. The others claim real money, clients or advice that never existed.",
  },
];
