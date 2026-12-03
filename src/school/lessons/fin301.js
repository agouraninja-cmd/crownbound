// FIN 301 — Investments. Professor Kwabena Asamoah, the Trading Floor, in the
// Goldmark Exchange. Four lessons and the final test; the shape is written at the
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
          after: "One percentage point of fee cost almost a fifth of your gain, in just ten years.",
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
      { pause: "Any questions? Next we try to put a price on a single stock, which is where the weighted average of everything else starts." },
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
            'One point moves the answer by a fifth',
          ],
        },
      },
      {
        say: "Now multiples. The price-to-earnings ratio, P/E, is price over earnings per share. Take similar companies' typical P/E and apply it to yours.",
        board: {
          title: 'Valuing with multiples',
          lines: [
            'P/E = price ÷ earnings per share',
            'EV/EBITDA = enterprise value ÷ operating earnings (EBITDA)',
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
            { do: "Switch to EV/EBITDA for two firms with very different debt", see: "EV counts debt and cash on both sides, so the firms compare fairly. P/E is distorted when one firm borrows heavily and the other does not." },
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
            'Insider trading is illegal because the strong form fails',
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
      { pause: "Questions? This is education, not advice about your own money. For that, see a fee-only planner who must act in your interest." },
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
    why: "Equity = EV − debt + cash = 900 − 300 + 100 = $700 million. Divided by 40 million shares, that is $17.50. The $22.50 answer forgets the debt.",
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
];
