// ECON 102 — Macroeconomics. Professor Priya Selvaratnam, the Curve Room, in the
// Goldmark Exchange (stations: the demonstration table, the supply and demand
// board; Lena the graduate assistant stands at the board). Four lessons and the
// final test; the shape is written at the top of ./index.js.
// GDP and jobs; inflation and the CPI; the Federal Reserve, interest rates and
// money; budgets, debt and the business cycle. American institutions as they are
// today. Numbers in the worked examples are a made-up economy.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'econ102-1',
    title: 'GDP, jobs and measuring the economy',
    minutes: 13,
    goals: [
      'Say what GDP counts and add it up as C + I + G + NX',
      'Tell nominal GDP from real GDP and compute real growth',
      'Classify people as employed, unemployed or out of the labor force, and find the rates',
    ],
    steps: [
      {
        say: 'Welcome to Macroeconomics. Micro looks at one buyer or one firm. Macro looks at the whole economy at once, and it starts with measuring.',
        board: {
          title: 'ECON 102 · Lesson 1: Measuring',
          lines: [
            'GDP: what an economy produces',
            'C + I + G + NX',
            'Nominal and real',
            'Jobs: employed, unemployed, out of the labor force',
          ],
        },
      },
      { say: 'The news says: the economy grew 2.5 percent, unemployment is 4 percent. Today you learn exactly what those numbers count, and what they leave out.' },
      {
        say: 'Gross domestic product, GDP, is the market value of all final goods and services produced inside a country in a period, usually a quarter or a year.',
        board: {
          title: 'GDP, word by word',
          lines: [
            'Market value: priced in dollars',
            'Final: sold to the end user',
            'Goods and services: a car, a haircut',
            'Produced: made in THIS period',
            'Domestic: inside the country’s borders',
          ],
        },
      },
      { say: 'Why only final goods? A baker buys flour for $1 and sells bread for $3. Counting both would count the flour twice. GDP counts the $3 only.' },
      { say: 'It skips a used car resold this year: the car was made earlier. It also skips pure transfers, like Social Security checks. No good was produced.' },
      {
        say: 'There are four ways to spend on what an economy makes. Add them and you have GDP.',
        board: {
          title: 'GDP = C + I + G + NX',
          lines: [
            'C: consumption, what households buy',
            'I: investment, firms’ equipment, new homes, inventories',
            'G: government purchases of goods and services',
            'NX: net exports = exports − imports',
            'Stocks and bonds are NOT investment here.',
          ],
        },
      },
      {
        say: 'A toy economy, in billions of dollars. Copy it. Imports are subtracted because they are made abroad, but they sit inside C, I and G.',
        board: {
          title: 'A toy economy',
          lines: [
            'C = 700   I = 200   G = 250',
            'Exports = 150   Imports = 200',
            'NX = 150 − 200 = −50',
            'GDP = 700 + 200 + 250 − 50 = 1,100',
          ],
        },
      },
      {
        check: {
          ask: 'A family sells its used car to a neighbor for $8,000. What does that add to this year’s GDP?',
          replies: ['Nothing: the car was made earlier', '$8,000', '$4,000', '$16,000'],
          right: 0,
          why: 'GDP counts production in the period. The car was counted the year it was made. Any fee a dealer earns for the sale would count, but the swap itself adds nothing.',
        },
      },
      {
        solve: {
          title: 'Add up GDP',
          prompt: 'Consumption is 600, investment 150, government purchases 200, exports 130 and imports 100, all in billions of dollars. What is GDP, in billions?',
          answer: 980,
          unit: 'billion dollars',
          hints: [
            'First net exports: exports minus imports = 130 − 100 = +30.',
            'Add: 600 + 150 + 200 + 30.',
          ],
          solution: 'NX = 130 − 100 = 30. GDP = C + I + G + NX = 600 + 150 + 200 + 30 = 980 billion dollars.',
          after: 'Nine hundred eighty billion. Notice NX was positive here: the country sold more abroad than it bought.',
        },
      },
      { say: 'Now a trap. GDP rises 10 percent: did we make 10 percent more? Not if prices rose. Nominal GDP uses current prices, so prices alone can lift it.' },
      {
        say: 'Real GDP fixes that by pricing every year’s output at the same base prices. A tiny economy that makes only bread shows it.',
        board: {
          title: 'Nominal vs. real',
          lines: [
            'Year 1: 100 loaves at $2 = $200 (nominal)',
            'Year 2: 110 loaves at $2.50 = $275 (nominal)',
            'Real year 2, at year-1 price: 110 × $2 = $220',
            'Nominal growth 37.5%. Real growth: 220 ÷ 200 = +10%',
          ],
        },
      },
      {
        solve: {
          title: 'Real growth',
          prompt: 'An economy makes only shirts. Year 1: 50 shirts at $20. Year 2: 60 shirts at $25. Pricing year 2 at year-1 prices, what is real growth, in percent?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Real year 2 = 60 shirts × the year-1 price of $20.',
            'That is $1,200 against $1,000 in year 1: a rise of 200 on 1,000.',
          ],
          solution: 'Year 1 value = 50 × $20 = $1,000. Year 2 at year-1 prices = 60 × $20 = $1,200. Real growth = (1,200 − 1,000) ÷ 1,000 = 20%. (Nominal growth was 50%.)',
          after: 'Twenty percent real. The other 30 points of the nominal gain were only prices. Real GDP is the number to use for growth.',
        },
      },
      { pause: PAUSE },
      { say: 'GDP misses unpaid work like childcare at home, the underground economy, and pollution. It measures output well. It does not measure well-being.' },
      {
        say: 'Now jobs. Each month the Bureau of Labor Statistics surveys about 60,000 households. Every civilian adult, 16 or older, lands in one of three boxes.',
        board: {
          title: 'Three boxes (age 16 and over)',
          lines: [
            'Employed: did paid work in the survey week',
            'Unemployed: no job, looked in the past 4 weeks, can start',
            'Not in the labor force: neither (student, retired…)',
            'Labor force = employed + unemployed',
          ],
        },
      },
      { say: 'Two rates come out. Unemployment rate: unemployed ÷ labor force. Participation rate: labor force ÷ all adults age 16 and over.' },
      {
        lab: {
          title: 'Sorting a small town',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out cards for six people in one town. Put each in the right box, the way the survey does.',
          steps: [
            { do: 'Pick up Maria’s card', see: 'Maria bakes bread 35 hours a week. Employed, plainly. The survey asks about paid work in one particular week.' },
            {
              do: 'Pick up Sam’s card',
              ask: 'Sam mows lawns for pay about 10 hours a week and has no other job. Which box?',
              replies: ['Employed', 'Unemployed', 'Not in the labor force'],
              right: 0,
              why: 'One hour of paid work in the survey week is enough to count as employed. Part-time and self-employed work count.',
            },
            {
              do: 'Pick up Tom’s card',
              ask: 'Tom was laid off last month and applied to six jobs last week. Which box?',
              replies: ['Employed', 'Unemployed', 'Not in the labor force'],
              right: 1,
              why: 'He has no job, has actively looked in the past four weeks, and could start. That is the full definition of unemployed.',
            },
            {
              do: 'Pick up Joy’s card',
              ask: 'Joy wants a job but stopped looking six months ago because none seemed to exist. Which box?',
              replies: ['Unemployed', 'Employed', 'Not in the labor force'],
              right: 2,
              why: 'She is not actively looking, so she is not counted as unemployed. Economists call her a discouraged worker. She sits outside the labor force.',
            },
            {
              do: 'Find the rate for the whole town',
              ask: 'The town has 600 employed, 40 unemployed and 360 not in the labor force. What is the unemployment rate?',
              replies: ['6.25%', '4%', '6.67%'],
              right: 0,
              why: 'The labor force is 600 + 40 = 640. The rate is 40 ÷ 640 = 6.25%. The participation rate is 640 ÷ 1,000 = 64%.',
            },
          ],
          record: 'In your own words: why is someone who gave up looking for work not counted as unemployed?',
          after: 'That is why the headline rate can fall for a sad reason: people stop looking. Always read participation beside it.',
        },
      },
      { say: 'Unemployment comes in three kinds. Frictional: between jobs. Structural: skills or place do not match openings. Cyclical: a weak economy.' },
      { say: 'Frictional and structural unemployment never vanish, even in a boom. Together they are the natural rate. Recessions add cyclical.' },
      {
        check: {
          ask: 'A factory closes for good because robots do the work. Its welders have no skills for the new jobs nearby. What kind of unemployment is this?',
          replies: ['Frictional', 'Cyclical', 'Structural', 'It is not unemployment'],
          right: 2,
          why: 'The jobs these workers had are gone and the openings need other skills. That mismatch is structural. Cyclical means a recession, and frictional is a short search.',
        },
      },
      {
        check: {
          ask: 'Real GDP grew from $1,000 to $1,050 while nominal GDP grew from $1,000 to $1,155. About how much did prices rise?',
          replies: ['5%', '10%', '15.5%', '0%'],
          right: 1,
          why: 'Nominal grew 15.5% and real 5%. The gap is prices: 1,155 ÷ 1,050 = 1.10, so prices rose about 10%.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what GDP counts, and what the unemployment rate leaves out.',
          example: 'GDP is the value of final goods and services made in a period. The unemployment rate leaves out people who stopped looking, so I also check participation.',
        },
      },
      { say: 'With GDP and jobs in hand you can read most economic headlines. Next time we turn to prices.' },
    ],
    recap: [
      'GDP is the market value of final goods and services produced in a country in a period: C + I + G + NX.',
      'Nominal GDP can grow from prices alone. Real GDP uses constant prices, so it measures growth in output.',
      'Unemployed means no job, actively looking, and available. Unemployment rate = unemployed ÷ labor force.',
      'People who give up looking are not counted as unemployed, so read the participation rate with it.',
    ],
    words: [
      { term: 'GDP', means: 'the market value of all final goods and services made in a country in a period' },
      { term: 'nominal GDP', means: 'GDP measured at current prices' },
      { term: 'real GDP', means: 'GDP measured at constant prices, so it tracks output only' },
      { term: 'net exports', means: 'exports minus imports' },
      { term: 'labor force', means: 'people employed plus people unemployed' },
      { term: 'unemployment rate', means: 'the share of the labor force that is unemployed' },
      { term: 'participation rate', means: 'the share of adults who are in the labor force' },
      { term: 'discouraged worker', means: 'someone who wants work but has stopped looking' },
    ],
    homework: {
      deed: 'Read the latest jobs report and GDP release in real life',
      how: 'Open the Bureau of Labor Statistics’ Employment Situation summary and write down the unemployment rate, the participation rate and the number of jobs added. Then open the Bureau of Economic Analysis’s latest GDP release and write real GDP growth and which of C, I, G, NX moved most. Say in two sentences whether the economy looks strong.',
      link: 'https://www.bls.gov/news.release/empsit.nr0.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'econ102-2',
    title: 'Inflation and how prices rise',
    minutes: 13,
    goals: [
      'Compute an inflation rate from a price index',
      'Separate nominal from real interest rates and wages',
      'Name the main causes of inflation and who gains and loses from it',
    ],
    steps: [
      {
        say: 'In mid-2022, U.S. consumer prices rose about 9 percent a year, the fastest in about forty years. Today: what that means, and where it comes from.',
        board: {
          title: 'ECON 102 · Lesson 2: Inflation',
          lines: [
            'Inflation and the price index',
            'Nominal and real',
            'Causes: demand-pull, cost-push, expectations',
            'Who wins and who loses',
          ],
        },
      },
      { say: 'Inflation is a sustained rise in the general level of prices. One price rising, like eggs, is not inflation. Most prices rising together is.' },
      {
        say: 'To measure it, the Bureau of Labor Statistics prices a fixed basket of what households buy. That gives the Consumer Price Index, the CPI.',
        board: {
          title: 'The CPI and the inflation rate',
          lines: [
            'Basket: rent, food, gas, haircuts, medical care…',
            'CPI = (cost of basket now ÷ cost in base year) × 100',
            'Inflation rate = (CPI now − CPI before) ÷ CPI before',
            'Example: CPI 300 → 309: (9 ÷ 300) = 3%',
          ],
        },
      },
      {
        lab: {
          title: 'Pricing the basket',
          at: 0,
          intro: 'Come to the demonstration table. I have a tiny basket of three items, priced in two different years. You will build a price index.',
          steps: [
            { do: 'Price the basket in year 0', see: 'Gas: 10 gallons at $2.50 is $25. Pizza: 5 at $10 is $50. A phone bill: $25. The basket costs $100, so the index starts at 100.' },
            { do: 'Price it in year 1', see: 'Gas is now $3.00, so $30. Pizza is $10.50, so $52.50. The phone bill is still $25. The basket costs $107.50.' },
            {
              do: 'Compute inflation',
              ask: 'The basket went from $100 to $107.50. What is the inflation rate?',
              replies: ['7.5%', '8.5%', '10%'],
              right: 0,
              why: 'Inflation is the change divided by the starting cost: 7.50 ÷ 100 = 7.5%. The index is now 107.5.',
            },
            {
              do: 'Compare with gas alone',
              ask: 'Gas alone rose from $25 to $30, or 20%. Why did the basket rise only 7.5%?',
              replies: ['Gas is one part of the basket, and the other prices moved less', 'The index averages wrongly; it should show 20%', 'The phone bill fell'],
              right: 0,
              why: 'The index is a weighted average. A big move in one item is diluted by items that barely moved. The weights matter.',
            },
            { do: 'Rebuild it for a heavy driver', see: 'A driver buys 20 gallons, not 10. Year 0: $125. Year 1: $137.50. That is 10%. Your own inflation rate can differ from the official one.' },
          ],
          record: 'In your own words: why can your own inflation differ from the CPI’s?',
          after: 'The CPI is built the same way, with tens of thousands of prices and household spending weights. The idea is the same as this table.',
        },
      },
      {
        solve: {
          title: 'The inflation rate',
          prompt: 'The CPI was 250.0 last year and is 262.5 this year. What is the inflation rate, in percent?',
          answer: 5,
          unit: 'percent',
          hints: [
            'Change in the index: 262.5 − 250.0 = 12.5.',
            'Divide by the starting index: 12.5 ÷ 250.',
          ],
          solution: '(262.5 − 250.0) ÷ 250.0 = 12.5 ÷ 250 = 0.05, so inflation was 5%.',
          after: 'Five percent. Prices as a whole are 5 percent higher than a year ago, though no single price needs to match.',
        },
      },
      { say: 'Inflation matters because dollars buy less. A 3 percent raise in a 5 percent inflation year is a pay cut. So we separate nominal from real.' },
      {
        say: 'Nominal means in dollars as they are. Real means adjusted for prices. For interest, subtract inflation: that is what savings really earn.',
        board: {
          title: 'Nominal vs. real',
          lines: [
            'Real interest rate ≈ nominal rate − inflation rate',
            'Saving at 4% when inflation is 3%: real 1%',
            'Real wage = wage ÷ price level',
            'Wages up 3%, prices up 5%: real wage falls about 2%',
          ],
        },
      },
      {
        solve: {
          title: 'The real return',
          prompt: 'A savings account pays a nominal 6% a year. Inflation is 2.5%. Using the approximation, what is the real interest rate, in percent?',
          answer: 3.5,
          unit: 'percent',
          hints: [
            'Real rate ≈ nominal rate − inflation.',
            '6 − 2.5.',
          ],
          solution: 'Real interest rate ≈ nominal − inflation = 6% − 2.5% = 3.5%. Your purchasing power grows about 3.5% a year.',
          after: 'A real 3.5%. If inflation were 7%, the same account would shrink what you can buy.',
        },
      },
      { pause: PAUSE },
      { say: 'Businesses raise prices for two reasons: their own costs went up, or customers will pay more. Every cause of inflation is a version of one of those.' },
      {
        say: 'Where does inflation come from? Economists name three families of causes. Some episodes mix them.',
        board: {
          title: 'Causes of inflation',
          lines: [
            'Demand-pull: too much spending for what is available',
            'Cost-push: a supply shock raises costs (oil, shipping)',
            'Expectations: if all expect it, wages and prices follow',
            'Long run: lasting inflation needs money growth',
          ],
        },
      },
      {
        check: {
          ask: 'A hurricane shuts down refineries, and gasoline prices jump while spending elsewhere is unchanged. Which kind of cause is this?',
          replies: ['Demand-pull inflation', 'Cost-push inflation', 'Expectations', 'Deflation'],
          right: 1,
          why: 'A supply shock raised costs and cut output of gas. That is cost-push. Demand-pull would show spending rising across the economy.',
        },
      },
      { say: 'Inflation hurts people on fixed incomes and anyone holding cash. But borrowers gain: they repay in dollars that are worth less.' },
      {
        check: {
          ask: 'You hold a fixed-rate loan. Inflation turns out higher than the lender expected. Who gains?',
          replies: ['The lender, who is repaid in cheaper dollars', 'You, the borrower, who repay in cheaper dollars', 'Neither: the loan is fixed', 'Both equally'],
          right: 1,
          why: 'The payments are fixed in dollars. If prices rise faster than expected, each payment buys less for the lender. The borrower gains. Unexpected inflation moves wealth from lenders to borrowers.',
        },
      },
      { say: 'The CPI has flaws. People switch away from goods that got dear, and quality changes are hard to price. Still, it is the standard.' },
      {
        say: 'Central banks also watch core inflation, without food and energy, which bounce around. The Fed aims for 2 percent a year, by the PCE price index.',
        board: {
          title: 'Three words people mix up',
          lines: [
            'Inflation: prices rising',
            'Disinflation: prices still rising, but more slowly',
            'Deflation: prices actually falling',
            'Core inflation: leaves out food and energy',
          ],
        },
      },
      {
        check: {
          ask: 'Inflation falls from 6 percent to 3 percent. What happened to the price level?',
          replies: ['It fell back by 3%', 'It stopped rising', 'It kept rising, but more slowly', 'It fell by 6%'],
          right: 2,
          why: 'A positive rate means prices are still up from a year ago. 3% is slower than 6%, which is disinflation. Falling prices would be deflation, a negative rate.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why a 3 percent raise in a year of 5 percent inflation is a pay cut.',
          example: 'Prices rose faster than my pay, so my paycheck buys about 2 percent less than before. My nominal wage rose but my real wage fell.',
        },
      },
      { say: 'Inflation is a general price rise, measured by an index. It is also what makes a nominal number lie.' },
      { say: 'Next time: the institution charged with keeping inflation near 2 percent.' },
    ],
    recap: [
      'Inflation is a sustained rise in the general price level, measured as the percent change in a price index like the CPI.',
      'Real values adjust for prices. Real interest rate ≈ nominal rate − inflation.',
      'Demand-pull, cost-push shocks and expectations cause inflation; lasting inflation needs money growth.',
      'Unexpected inflation helps borrowers and hurts lenders and people with fixed incomes.',
    ],
    words: [
      { term: 'inflation', means: 'a sustained rise in the general level of prices' },
      { term: 'CPI', means: 'the Consumer Price Index: the cost of a fixed basket of household purchases' },
      { term: 'real interest rate', means: 'the nominal rate minus inflation: what savings really earn' },
      { term: 'demand-pull', means: 'inflation from spending that outruns what the economy can produce' },
      { term: 'cost-push', means: 'inflation from a rise in costs, such as an oil shock' },
      { term: 'disinflation', means: 'inflation that continues but at a lower rate' },
      { term: 'deflation', means: 'a fall in the general price level' },
    ],
    homework: {
      deed: 'Compute your own personal inflation rate',
      how: 'List five things you buy regularly: rent or food, gas, a phone plan, a coffee. Find or remember each price a year ago and now. Multiply by the number you buy in a month and add up the basket both years. Divide the change by last year’s total, and compare it to the latest CPI inflation on the BLS site.',
      link: 'https://www.bls.gov/cpi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'econ102-3',
    title: 'The Federal Reserve, interest rates and money',
    minutes: 14,
    goals: [
      'Describe what money does and how banks create deposits',
      'Explain how the Fed influences interest rates and why that moves spending',
      'Say why bond prices fall when interest rates rise',
    ],
    steps: [
      {
        say: 'When the Fed raises rates, your car loan and your savings account both notice. Today: what money is, who runs it, and how a decision reaches you.',
        board: {
          title: 'ECON 102 · Lesson 3: The Fed',
          lines: [
            'What money is, and how banks multiply it',
            'The Federal Reserve and its two jobs',
            'Interest rates: the Fed’s lever',
            'Bonds and rates move in opposite directions',
          ],
        },
      },
      {
        say: 'Money does three jobs. It is how we pay, how we count prices, and a way to hold value until later. Barter has none of those advantages.',
        board: {
          title: 'The three jobs of money',
          lines: [
            'Medium of exchange: you can pay with it',
            'Unit of account: prices are quoted in it',
            'Store of value: it holds worth until you spend it',
            'Inflation eats away at the third job.',
          ],
        },
      },
      { say: 'Most money is not cash. It is bank deposits. Banks take deposits and lend most of them out. When the loan is spent, it becomes someone else’s deposit.' },
      {
        say: 'A textbook model shows the chain. Banks must keep 10 percent in reserve. A $1,000 deposit lets a bank lend $900, which returns as a new deposit.',
        board: {
          title: 'The money multiplier (textbook)',
          lines: [
            'Reserve ratio r = 10%',
            '$1,000 deposited: keep $100, lend $900',
            'The $900 is deposited: keep $90, lend $810 …',
            'Total deposits = $1,000 ÷ r = $10,000',
          ],
        },
      },
      { say: 'A caution: the Fed set reserve requirements to zero in March 2020. Today banks face capital rules and the demand for loans. The model shows the idea.' },
      {
        solve: {
          title: 'The deposit chain',
          prompt: 'In the textbook model the reserve ratio is 20%. A new deposit of $500 enters the banking system. How much do total deposits grow in the end?',
          answer: 2500,
          unit: 'dollars',
          hints: [
            'The multiplier is 1 ÷ r = 1 ÷ 0.20.',
            'Multiply 500 by 5.',
          ],
          solution: 'Multiplier = 1 ÷ 0.20 = 5. Total deposits = $500 × 5 = $2,500. The first bank lends $400, the next $320, and so on until the sum reaches $2,500.',
          after: 'Twenty percent kept in reserve means a multiplier of 5.',
        },
      },
      {
        say: 'Now the Fed. Congress created it in 1913. It has seven governors, twelve regional Reserve Banks, and a committee that sets rates: the FOMC.',
        board: {
          title: 'The Federal Reserve',
          lines: [
            'Board of Governors: 7, appointed by the President,',
            'confirmed by the Senate, 14-year terms',
            'FOMC: sets monetary policy, meets 8 times a year',
            'Mandate: maximum employment and stable prices',
            'Aim: inflation of 2% a year (PCE price index)',
          ],
        },
      },
      { say: 'Its main lever is the federal funds rate: what banks charge each other for overnight loans. The Fed sets a target range for it, then steers to it.' },
      { say: 'It steers mostly by the rate it pays banks on reserves. Banks rarely lend for less than they can earn there, so other short rates follow.' },
      {
        say: 'Then the change travels. Bank loans, credit cards, car loans and mortgages tend to follow it, so the Fed’s one rate touches nearly every borrower.',
        board: {
          title: 'How a rate hike travels',
          lines: [
            'Fed raises its target rate',
            'Loans and mortgages get dearer',
            'Households and firms borrow and spend less',
            'Demand cools, so inflation cools; hiring slows',
          ],
        },
      },
      {
        check: {
          ask: 'A company planned to borrow to build a new warehouse. The Fed raises rates a lot. What is the most likely effect?',
          replies: ['The company is more likely to build, since money is scarce', 'The company is less likely to build, since borrowing costs more', 'No effect: the Fed only affects banks', 'The warehouse costs less to build'],
          right: 1,
          why: 'A higher borrowing cost cuts the return on the project, so some investments no longer pay. Higher rates slow investment and spending. That is how the Fed cools demand.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'The market for money',
          at: 1,
          intro: 'Come to the board. Lena has drawn the money market the way a textbook does: the interest rate is the price of holding money.',
          steps: [
            { do: 'Read the board', see: 'A vertical line is the money the Fed has put out. A downward line is demand: people hold more money when the rate is low, since holding cash costs less in lost interest.' },
            {
              do: 'The Fed buys bonds',
              ask: 'The Fed buys bonds from banks, creating more money. Which way does the supply line move, and what happens to the rate?',
              replies: ['Right, and the rate falls', 'Left, and the rate rises', 'Right, and the rate rises'],
              right: 0,
              why: 'More money against the same demand means holders must be tempted into holding it by a lower rate. Buying bonds lowers rates.',
            },
            { do: 'Watch spending respond', see: 'Cheaper loans bring more borrowing: car loans, mortgages, business loans. Spending and hiring rise over the next months.' },
            {
              do: 'The Fed sells bonds',
              ask: 'Now the Fed sells bonds, taking money out of the system. What happens to the rate?',
              replies: ['It falls', 'It rises', 'It stays the same'],
              right: 1,
              why: 'Less money against the same demand pushes the price of money, the rate, up. That slows borrowing and cools inflation.',
            },
          ],
          record: 'In your own words: how does the Fed turn a rate decision into less spending?',
          after: 'Today’s Fed mostly steers by the rate it pays banks, not by moving that line. The direction of effect is the same.',
        },
      },
      {
        say: 'One more link: bonds. A bond with fixed payments loses value when new bonds pay more. Picture one paying a fixed sum every year, forever.',
        board: {
          title: 'Bond prices and rates',
          lines: [
            'Price ≈ yearly payment ÷ market interest rate',
            '$50 a year when rates are 5%: worth $1,000',
            'Rates rise to 10%: worth $50 ÷ 0.10 = $500',
            'Rates up, bond prices down. Rates down, prices up.',
          ],
        },
      },
      {
        solve: {
          title: 'Pricing a bond',
          prompt: 'A bond pays $60 every year, forever. The market interest rate falls to 4%. What is the bond worth, in dollars?',
          answer: 1500,
          unit: 'dollars',
          hints: [
            'Price ≈ yearly payment ÷ market rate.',
            '60 ÷ 0.04.',
          ],
          solution: 'Price ≈ 60 ÷ 0.04 = $1,500. At a 6% rate it would have been worth $1,000; with rates lower, its fixed $60 is more attractive.',
          after: 'Fifteen hundred. When rates fall, existing bonds gain value; when rates rise, they lose it.',
        },
      },
      {
        check: {
          ask: 'You hold a bond paying a fixed $30 a year. New bonds start paying more. What happens to the price of yours?',
          replies: ['It rises', 'It falls', 'It stays the same', 'It doubles'],
          right: 1,
          why: 'Buyers can get more from a new bond, so they will pay less for yours until its yield matches. Fixed payments are worth less when market rates rise.',
        },
      },
      { say: 'Between March 2022 and July 2023 the Fed raised its target from near zero to 5.25–5.50 percent. Bond prices fell and mortgage rates jumped.' },
      {
        explain: {
          ask: 'Explain in your own words how the Fed can slow inflation by raising a single interest rate.',
          look: ['rate', 'borrow', 'spending', 'demand', 'inflation'],
          model: 'The Fed raises its target rate, so loans cost more across the economy. People and firms borrow and spend less, demand cools and price increases slow. The cost is slower hiring.',
        },
      },
      { say: 'The Fed has two jobs at once and one main lever. Keep that in mind when you read the next rate announcement.' },
    ],
    recap: [
      'Money is a medium of exchange, a unit of account and a store of value. Most of it is bank deposits.',
      'The Fed has a dual mandate: maximum employment and stable prices, with a 2% inflation aim.',
      'It steers the federal funds rate; higher rates make loans dearer, cool spending and slow inflation, at some cost to hiring.',
      'Bond prices move opposite to interest rates.',
    ],
    words: [
      { term: 'monetary policy', means: 'the central bank’s steering of interest rates and money to meet its goals' },
      { term: 'federal funds rate', means: 'the rate banks charge each other for overnight loans; the Fed’s main target' },
      { term: 'FOMC', means: 'the Federal Open Market Committee, which sets U.S. monetary policy' },
      { term: 'dual mandate', means: 'the Fed’s two goals: maximum employment and stable prices' },
      { term: 'reserve ratio', means: 'the share of deposits a bank keeps rather than lends' },
      { term: 'money multiplier', means: 'total deposits created per dollar of new deposit: 1 ÷ the reserve ratio' },
      { term: 'bond', means: 'a loan you hold, paying fixed interest' },
    ],
    homework: {
      deed: 'Look up the Fed’s current rate and compare it to your own loan or account',
      how: 'On the Federal Reserve’s site, find the current target range for the federal funds rate and the date of the last FOMC meeting. Then find the interest rate on a real savings account, a credit card or a car loan (yours or an advertised one). Write the gap between that rate and the Fed’s, and one sentence on why it is bigger or smaller.',
      link: 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'econ102-4',
    title: 'Budgets, debt and the business cycle',
    minutes: 14,
    goals: [
      'Tell a deficit from the national debt and update the debt from a deficit',
      'Describe the phases of the business cycle',
      'Use the spending multiplier and name the automatic stabilizers',
    ],
    steps: [
      {
        say: 'The economy does not grow in a straight line, and governments tax and spend, which pushes it. Today: the cycle, the budget, deficit versus debt.',
        board: {
          title: 'ECON 102 · Lesson 4: Cycles and budgets',
          lines: [
            'The business cycle',
            'Deficit vs. national debt',
            'The multiplier',
            'Automatic stabilizers',
          ],
        },
      },
      {
        say: 'Output rises, peaks, falls, and bottoms out, then rises again. That repeating swing is the business cycle. It is not regular, and no two are alike.',
        board: {
          title: 'The business cycle',
          lines: [
            'Expansion: output and jobs rise',
            'Peak: the top',
            'Contraction (recession): output and jobs fall',
            'Trough: the bottom, before recovery',
          ],
        },
      },
      { say: 'A rule of thumb: two quarters of falling real GDP is a recession. In the U.S. a committee at the NBER decides, weighing jobs, income and sales too.' },
      { say: 'Length varies. The 2007–2009 recession ran from December 2007 to June 2009. The 2020 one lasted two months, February to April, the shortest on record.' },
      {
        say: 'Now the government’s books. Revenue is what it collects, mostly taxes. Outlays are what it spends. The gap in one year is the deficit.',
        board: {
          title: 'Deficit vs. debt',
          lines: [
            'Deficit = spending − revenue, in ONE year',
            'Surplus = revenue − spending, in one year',
            'Debt = everything borrowed and not yet repaid',
            'Debt next year = debt now + deficit',
          ],
        },
      },
      { say: 'A deficit is a flow, like water into a bathtub. The debt is the water in the tub. A smaller deficit fills it more slowly. It does not drain it.' },
      {
        solve: {
          title: 'Update the debt',
          prompt: 'A country owes 20,000 (billions of dollars). This year it spends 6,500 and collects 4,900. Ignoring other changes, what is the debt at the end of the year, in billions?',
          answer: 21600,
          unit: 'billion dollars',
          hints: [
            'Deficit = spending − revenue = 6,500 − 4,900.',
            'Add the deficit, 1,600, to the old debt of 20,000.',
          ],
          solution: 'Deficit = 6,500 − 4,900 = 1,600. New debt = 20,000 + 1,600 = 21,600 billion dollars.',
          after: 'Twenty-one thousand six hundred. The deficit was 1,600; the debt is the whole pile.',
        },
      },
      {
        check: {
          ask: 'The federal deficit shrinks from $1.5 trillion one year to $1.0 trillion the next. What happens to the national debt?',
          replies: ['It shrinks by $0.5 trillion', 'It stops growing', 'It grows by $1.0 trillion', 'It falls to $1.0 trillion'],
          right: 2,
          why: 'Any deficit adds to the debt, since the government borrows the gap. A smaller deficit means slower growth in debt, not a falling one. Only a surplus would shrink it.',
        },
      },
      { say: 'Is debt a problem? A country is not a household: it lasts and borrows in its own currency. But more debt means more interest to pay.' },
      {
        say: 'Economists judge debt against the size of the economy. U.S. debt is in the tens of trillions of dollars, so the ratio to GDP is the standard measure.',
        board: {
          title: 'Judging the debt',
          lines: [
            'Debt-to-GDP = debt ÷ GDP',
            'Example: debt 21,600, GDP 27,000 → 80%',
            'Debt grows? It matters whether GDP grows faster.',
            'Interest costs are what the debt really takes from budgets.',
          ],
        },
      },
      { pause: PAUSE },
      {
        say: 'Now what governments can do about downturns. Fiscal policy is changes in spending and taxes. Some happen on their own, without a vote.',
        board: {
          title: 'Fiscal policy',
          lines: [
            'Discretionary: Congress votes a stimulus or a cut',
            'Automatic stabilizers: act with no vote',
            'Examples: unemployment insurance, progressive taxes',
            'In a recession they cushion falling income.',
          ],
        },
      },
      {
        check: {
          ask: 'In a recession, millions of people start collecting unemployment benefits and pay less income tax, with no new law passed. What is this called?',
          replies: ['Discretionary fiscal policy', 'Monetary policy', 'An automatic stabilizer', 'Crowding out'],
          right: 2,
          why: 'It happens automatically as the economy falls, with no vote. Benefits and lower taxes prop up incomes and spending. That is an automatic stabilizer.',
        },
      },
      { say: 'Government spending can have a bigger effect than its size, because one person’s spending is another’s income. That ripple is the multiplier.' },
      {
        lab: {
          title: 'The spending ripple',
          at: 0,
          intro: 'Come to the demonstration table. I have $100 in play money. Each person who gets a dollar keeps 20 cents and spends the rest.',
          steps: [
            { do: 'The government spends $100', see: 'A road crew is paid $100 in wages. That is the first round: $100 of new income.' },
            { do: 'Round two: the crew spends', see: 'The crew spends 80 percent, $80, at local shops. The shop owners now have $80 of new income.' },
            {
              do: 'Round three: the owners spend',
              ask: 'The owners also spend 80 percent of the $80. How much is spent in round three?',
              replies: ['$64', '$60', '$80'],
              right: 0,
              why: 'Eighty percent of 80 is 64. Each round is 0.8 times the last. The rounds shrink but never quite end.',
            },
            { do: 'Add every round', see: '100 + 80 + 64 + 51.2 + … closes in on $500. The first $100 grew five times, because each round of spending is income for someone else.' },
            {
              do: 'Change the saving',
              ask: 'If people spent 90 percent instead, so they kept only 10, what would the $100 grow to?',
              replies: ['$500', '$900', '$1,000'],
              right: 2,
              why: 'The total is 100 ÷ (1 − 0.9) = 100 ÷ 0.1 = $1,000. The more people spend, the bigger the multiplier.',
            },
          ],
          record: 'In your own words: why does $100 of government spending end up raising total spending by more than $100?',
          after: 'You just derived the textbook spending multiplier. Real life leaks more, so real-world multipliers are smaller.',
        },
      },
      {
        say: 'The formula uses the marginal propensity to consume, the MPC: the share of each extra dollar of income that people spend.',
        board: {
          title: 'The spending multiplier',
          lines: [
            'MPC = share of extra income that is spent',
            'Multiplier = 1 ÷ (1 − MPC)',
            'MPC 0.8: 1 ÷ 0.2 = 5',
            'Change in total spending = multiplier × first change',
          ],
        },
      },
      {
        solve: {
          title: 'The multiplier',
          prompt: 'People spend 75 cents of each extra dollar they receive. The government adds $20 billion of spending. What is the total change in spending, in billions?',
          answer: 80,
          unit: 'billion dollars',
          hints: [
            'MPC = 0.75, so the multiplier is 1 ÷ (1 − 0.75) = 1 ÷ 0.25.',
            'The multiplier is 4. Multiply by 20.',
          ],
          solution: 'Multiplier = 1 ÷ (1 − 0.75) = 4. Total change = 4 × 20 = $80 billion.',
          after: 'Eighty billion. In practice, taxes, saving and imports make real multipliers smaller, and economists argue about how much.',
        },
      },
      { say: 'Fiscal policy has limits. Laws take months, and it can arrive too late. Borrowing can push up rates and crowd out private investment.' },
      {
        note: {
          prompt: 'In your own words: the difference between a deficit and the national debt.',
          example: 'The deficit is how much the government borrows in one year. The debt is the total it has borrowed over all years and not paid back.',
        },
      },
      { say: 'That completes the macro toolkit: output, jobs, prices, money and the budget. ECON 202 builds models on top of it.' },
    ],
    recap: [
      'The business cycle swings from expansion through peak and recession to trough. The NBER dates recessions.',
      'The deficit is one year’s gap between spending and revenue. The debt is all borrowing not yet repaid. A smaller deficit still adds to debt.',
      'Debt is judged against GDP and interest costs, not the raw dollar figure alone.',
      'The spending multiplier is 1 ÷ (1 − MPC). Automatic stabilizers cushion downturns without a vote.',
    ],
    words: [
      { term: 'business cycle', means: 'the repeating rise and fall of output and jobs' },
      { term: 'recession', means: 'a significant, widespread drop in activity; the U.S. NBER dates them' },
      { term: 'deficit', means: 'the gap between spending and revenue in one year' },
      { term: 'national debt', means: 'all government borrowing that has not been repaid' },
      { term: 'fiscal policy', means: 'changes in government spending and taxes to steer the economy' },
      { term: 'automatic stabilizer', means: 'a tax or benefit that cushions downturns with no new law' },
      { term: 'multiplier', means: 'the total change in spending from a first change, 1 ÷ (1 − MPC)' },
      { term: 'MPC', means: 'marginal propensity to consume: share of an extra dollar that is spent' },
    ],
    homework: {
      deed: 'Look up the national debt and the latest deficit in real life',
      how: 'Open the Treasury’s Debt to the Penny page and write down the total public debt outstanding. Then find the latest annual federal deficit and divide the debt by the latest GDP to estimate debt-to-GDP. Write two sentences: what the deficit adds each year, and why the ratio matters more than the raw number.',
      link: 'https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'econ102-5',
    title: 'Growth rates, deflators and per-person numbers',
    minutes: 14,
    goals: [
      'Compute growth from a deflator, annualize a quarter and divide by population',
      'Tell percent change from percentage-point change',
      'Use the rule of 70 to see what a growth rate does over decades',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the ideas. This unit is practice on harder numbers, the kind a real data release hands you, until you are sure.',
        board: {
          title: 'ECON 102 · Practice: Rates of change',
          lines: [
            'The GDP deflator: prices for everything made',
            'Annualizing a quarter',
            'Per-person growth',
            'Percent vs. percentage points',
            'Rule of 70',
          ],
        },
      },
      { say: 'Three habits will save you from most mistakes. Name the units. Name the base you are comparing to. Check that the sign and the size make sense.' },
      {
        say: 'Start with prices. The CPI covers what consumers buy. The GDP deflator covers everything produced here, including machines and government purchases.',
        board: {
          title: 'The GDP deflator',
          lines: [
            'Deflator = nominal GDP ÷ real GDP × 100',
            'Base year: nominal = real, so the deflator is 100',
            'Year 2: nominal 1,092; real 1,040',
            '1,092 ÷ 1,040 × 100 = 105',
            'Prices of output rose 5%; real GDP grew 4%',
          ],
        },
      },
      { say: 'Check the story. Nominal GDP rose 9.2 percent, 1,092 over 1,000. Real rose 4 percent. The rest, about 5 percent, is price. The deflator found it.' },
      { say: 'Why not just use the CPI? It prices what households buy, imports included. The deflator prices what is made here, machines and government too.' },
      {
        solve: {
          title: 'Find the deflator',
          prompt: 'In a made-up economy, nominal GDP is 3,150 and real GDP, in base-year prices, is 3,000. What is the GDP deflator?',
          answer: 105,
          hints: [
            'Deflator = nominal ÷ real × 100.',
            '3,150 ÷ 3,000 = 1.05. Multiply by 100.',
          ],
          solution: 'Deflator = 3,150 ÷ 3,000 × 100 = 1.05 × 100 = 105. Prices of output are 5% above the base year.',
          after: 'One hundred five. The base year is always 100, so 105 means five percent above it.',
        },
      },
      {
        check: {
          ask: 'Nominal GDP rises 6% in a year and the deflator rises 2%. About how much did real GDP grow?',
          replies: ['8%', '4%', '2%', '6%'],
          right: 1,
          why: 'Nominal growth is real growth plus price growth, roughly. 6% − 2% = 4%. Taking the price part out is the whole point of the deflator.',
        },
      },
      { say: 'Now a trap in the news. The Bureau of Economic Analysis reports quarterly GDP growth at an annual rate, as if the quarter’s pace lasted a year.' },
      {
        say: 'A quarter of 1 percent is not "1 percent growth" in the headline. The headline compounds the quarter four times, because a year holds four quarters.',
        board: {
          title: 'Annualizing a quarter',
          lines: [
            'Annualized = (1 + q)^4 − 1, with q as a decimal',
            'q = 1% = 0.01: 1.01^4 = 1.0406',
            'Headline: about 4.06% at an annual rate',
            'Quick check: roughly 4 × q',
            'Always ask: quarterly pace or annual rate?',
          ],
        },
      },
      {
        solve: {
          title: 'Annualize a quarter',
          prompt: 'Real GDP grows 0.8% in one quarter. What is that at an annual rate, in percent? Use (1 + q)^4 − 1 and give it to two decimals.',
          answer: 3.24,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Write q as a decimal: 0.008. Compute 1.008^4.',
            '1.008 squared is 1.016064. Square that again, then subtract 1.',
          ],
          solution: '1.008^2 = 1.016064. 1.016064^2 = 1.03239. Subtract 1: 0.03239, or about 3.24% at an annual rate.',
          after: 'Three point two four. Four times 0.8 would give 3.2: close, but now you know where the extra comes from.',
        },
      },
      { say: 'Now people. If total output grows 3 percent and population grows 2 percent, almost no one is richer. Per-person numbers show it.' },
      {
        solve: {
          title: 'Growth per person',
          prompt: 'Real GDP goes from 2,000 to 2,100 (billions). Population goes from 100 to 102 (millions). By what percent did real GDP per person grow? Two decimals.',
          answer: 2.94,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Real GDP per person = real GDP ÷ population. Year 1: 2,000 ÷ 100 = 20.',
            'Year 2: 2,100 ÷ 102 = 20.588. Percent change: 0.588 ÷ 20.',
          ],
          solution: 'Year 1: 2,000 ÷ 100 = 20.00. Year 2: 2,100 ÷ 102 = 20.588. Growth = (20.588 − 20) ÷ 20 = 2.94%. The shortcut 5% − 2% = 3% is close.',
          after: 'Two point nine four. Total growth was 5 percent, but each person’s share grew less.',
        },
      },
      { pause: 'Any questions on deflators, annual rates or per-person growth? Ask before we turn to the next common slip.' },
      {
        say: 'One more slip, and it fills headlines. The unemployment rate goes from 4 percent to 5 percent. That is up one percentage point, and up 25 percent.',
        board: {
          title: 'Points vs. percent',
          lines: [
            'Percentage points: subtract the two rates',
            '4% → 5%: +1 percentage point',
            'Percent change: divide by the start: 1 ÷ 4 = +25%',
            'Say which one you mean, every time.',
          ],
        },
      },
      {
        check: {
          ask: 'The participation rate falls from 63.0% to 62.4%. Which statement is exactly right?',
          replies: ['It fell 0.6 percent', 'It fell 0.6 percentage points', 'It fell 6 percentage points', 'It fell 6 percent'],
          right: 1,
          why: 'Subtract the two rates and you get 0.6 percentage points. As a percent change it is 0.6 ÷ 63.0, about 1%. "0.6 percent" would mislead.',
        },
      },
      { say: 'Headlines mix these up all the time. When one says a rate rose, find the base before you trust it.' },
      {
        say: 'Last tool: the rule of 70. At a steady growth rate of g percent, a quantity doubles in about 70 divided by g years. It saves a calculator.',
        board: {
          title: 'The rule of 70',
          lines: [
            'Years to double ≈ 70 ÷ growth rate (in percent)',
            '2% a year: about 35 years',
            '7% a year: about 10 years',
            'Works for GDP, prices, savings, debt',
          ],
        },
      },
      {
        check: {
          ask: 'Real GDP per person grows 3.5% a year, steadily. About how long until it doubles?',
          replies: ['10 years', '20 years', '35 years', '70 years'],
          right: 1,
          why: 'Seventy divided by 3.5 is 20. A small difference in growth, 3.5 versus 2 percent, is 20 years against 35 years for a doubling.',
        },
      },
      { say: 'Small differences in growth add up over decades. That is why economists fight over one point of growth.' },
      {
        note: {
          prompt: 'In your own words: name the three habits for reading a growth number, and give one example of a slip each one catches.',
          example: 'Name the units (quarter or annual rate?). Name the base (percent or points?). Check sense (growth of 5% with prices up 6% means output fell).',
        },
      },
      { say: 'Next time: the same care for prices, wages and what your paycheck really buys.' },
    ],
    recap: [
      'GDP deflator = nominal GDP ÷ real GDP × 100. It measures prices of all output, and lets you split nominal growth into real and price.',
      'Quarterly GDP is reported at an annual rate: (1 + q)^4 − 1. Always ask whether a number is a quarter’s pace or a yearly one.',
      'Divide by population for per-person growth. Subtract rates for percentage points, divide by the start for percent change.',
      'Rule of 70: years to double ≈ 70 ÷ growth rate in percent.',
    ],
    words: [
      { term: 'GDP deflator', means: 'nominal GDP ÷ real GDP × 100: a price index for everything produced' },
      { term: 'base year', means: 'the year whose prices are used as the standard, with an index of 100' },
      { term: 'annual rate', means: 'a short period’s growth restated as if it lasted a year' },
      { term: 'per capita', means: 'divided by population: per person' },
      { term: 'percentage point', means: 'the difference between two percentages' },
      { term: 'rule of 70', means: 'years to double ≈ 70 ÷ the growth rate in percent' },
    ],
    homework: {
      deed: 'Annualize and per-person the latest GDP release',
      how: '1. Open the Bureau of Economic Analysis GDP page and find the latest real GDP growth rate, and say whether it is quarterly or at an annual rate. 2. Write the same number as a plain quarter’s growth, by solving (1 + q)^4 − 1 = the headline for q. 3. Look up U.S. population growth for the year (Census Bureau) and estimate real GDP per person growth by subtraction. 4. Write two sentences on what you found. Keep your page.',
      link: 'https://www.bea.gov/data/gdp/gross-domestic-product',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'econ102-6',
    title: 'Real dollars: wages, prices and buying power',
    minutes: 14,
    goals: [
      'Convert dollars from one year to another with a price index',
      'Work out a real wage change and the raise that keeps up with prices',
      'Compound inflation over years and spot the common mistakes',
    ],
    steps: [
      {
        say: 'Today the same care, for money in your own life. A salary, a rent, a price from ten years ago: none can be compared until the dollars are made real.',
        board: {
          title: 'ECON 102 · Practice: Real dollars',
          lines: [
            'Convert dollars across years with the CPI',
            'Real wages: pay vs. prices',
            'The raise that keeps your buying power',
            'Compounding inflation',
          ],
        },
      },
      { say: 'The tool is a ratio of index levels. One index number means little, since it depends on the base year. The ratio of two years means a lot.' },
      {
        say: 'To move dollars to a later year, multiply by the later index over the earlier one. Prices rose, so the number gets bigger.',
        board: {
          title: 'Moving dollars across time',
          lines: [
            'Amount now = amount then × (CPI now ÷ CPI then)',
            'Made-up CPI: then 240, now 300',
            '$1,000 then = 1,000 × 300 ÷ 240 = $1,250 now',
            'Same buying power, bigger number.',
          ],
        },
      },
      {
        solve: {
          title: 'A wage in today’s dollars',
          prompt: 'Years ago you could earn $15 an hour, when the CPI was 240. Today the CPI is 300. What hourly wage today has the same buying power, in dollars? Two decimals.',
          answer: 18.75,
          tolerance: 0.01,
          unit: 'dollars an hour',
          hints: [
            'Multiply by the later index over the earlier: 300 ÷ 240.',
            '300 ÷ 240 = 1.25. Then 15 × 1.25.',
          ],
          solution: '$15 × (300 ÷ 240) = $15 × 1.25 = $18.75 an hour. A $15 wage then buys what $18.75 buys now.',
          after: 'Eighteen seventy-five. A common slip is dividing the wrong way round. If prices rose, the later amount must be larger.',
        },
      },
      { say: 'On paper the wage went up 25 percent. In buying power it did not move at all. That is what real means.' },
      {
        lab: {
          title: 'Three raises, one year',
          at: 0,
          intro: 'Come to the demonstration table. Three coworkers each got a raise. Prices rose 4 percent this year. Who is really ahead?',
          steps: [
            { do: 'Read Ana’s pay slip', see: 'Ana: $20.00 an hour up to $20.60. That is a 3 percent raise: 0.60 ÷ 20.00. Prices rose 4 percent.' },
            {
              do: 'Judge Ana’s raise',
              ask: 'Ana’s pay rose 3% and prices rose 4%. What happened to her buying power?',
              replies: ['It fell about 1%', 'It rose 3%', 'It stayed the same'],
              right: 0,
              why: 'Her real wage is (1.03 ÷ 1.04) − 1, about −1%. She is paid more dollars that buy a little less.',
            },
            { do: 'Read Ben’s pay slip', see: 'Ben: $25.00 up to $26.50. That is 6 percent: 1.50 ÷ 25.00. His buying power rises about 1.9 percent: 1.06 ÷ 1.04 = 1.019.' },
            {
              do: 'Judge Cy’s raise',
              ask: 'Cy’s pay is frozen and prices rose 4%. What happened to his buying power?',
              replies: ['Nothing: his pay is the same', 'It fell about 3.8%', 'It rose 4%'],
              right: 1,
              why: 'Real wage change is (1.00 ÷ 1.04) − 1 = −3.8%. A freeze is a pay cut when prices rise.',
            },
          ],
          record: 'In your own words: why is a pay freeze a pay cut when inflation is positive?',
          after: 'Only Ben came out ahead. Whenever you see a raise, set it beside inflation before you cheer or complain.',
        },
      },
      { say: 'Official inflation is an average. Your basket differs, so a raise that beats the CPI can still lose to your rent.' },
      {
        solve: {
          title: 'The real wage change',
          prompt: 'Your pay rises from $20 to $21 an hour. The CPI rises from 250 to 260. By what percent did your real wage change? Two decimals; a rise is positive.',
          answer: 0.96,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Pay is up 21 ÷ 20 = 1.05. Prices are up 260 ÷ 250 = 1.04.',
            'Real wage ratio = 1.05 ÷ 1.04. Subtract 1.',
          ],
          solution: 'Pay ratio 21 ÷ 20 = 1.05. Price ratio 260 ÷ 250 = 1.04. Real ratio 1.05 ÷ 1.04 = 1.0096, so real wages rose about 0.96%. The shortcut 5% − 4% = 1% is close.',
          after: 'Under one percent. Nominal pay rose five, but four of it only kept up.',
        },
      },
      { pause: 'Questions so far on moving dollars across years, or on real wages? Next is the raise you would need to ask for.' },
      {
        say: 'To keep your buying power, your pay must rise by the same percent as prices. That is the minimum raise, before any reward for your work.',
        board: {
          title: 'The raise that keeps up',
          lines: [
            'Needed pay = old pay × (1 + inflation)',
            'Salary $50,000 with 4% inflation: 50,000 × 1.04',
            'Needed: $52,000, just to stay even',
            'A raise below inflation is a pay cut.',
          ],
        },
      },
      {
        solve: {
          title: 'The raise to stay even',
          prompt: 'You earn $48,000. Prices rose 3.5% since your last raise. What salary now gives you the same buying power, in dollars?',
          answer: 49680,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'Multiply the salary by 1 + 0.035.',
            '48,000 × 1.035.',
          ],
          solution: '$48,000 × 1.035 = $49,680. Any salary below that is a cut in buying power.',
          after: 'Forty-nine thousand six hundred eighty. That number is a good opening fact in any pay talk.',
        },
      },
      { say: 'In a pay talk, bring this number. It is a fact, not a demand, and it is hard to argue with.' },
      { say: 'Inflation compounds, like interest. Three percent a year does not make prices 30 percent higher in ten years. It makes them higher by a bit more.' },
      {
        solve: {
          title: 'Ten years of inflation',
          prompt: 'Inflation averages 3% a year for 10 years. A basket costs $100 today. What does it cost in 10 years, in dollars? One decimal.',
          answer: 134.4,
          tolerance: 0.3,
          unit: 'dollars',
          hints: [
            'Multiply by 1.03 each year, ten times: 1.03^10.',
            '1.03^10 is about 1.3439. Multiply by 100.',
          ],
          solution: '$100 × 1.03^10 = $100 × 1.3439 = $134.39, so about $134.4. Prices rise 34%, and by the rule of 70 they double in about 23 years.',
          after: 'About 134.4. A dollar saved at zero interest loses about a quarter of its buying power over ten years.',
        },
      },
      { say: 'Rule of 70 again: at 3 percent, prices double in about 23 years. Cash under a mattress loses to that.' },
      {
        say: 'Here are the mistakes I see most. Each one has a one-line check. Copy them; they work on any price comparison.',
        board: {
          title: 'Four slips and their checks',
          lines: [
            'Dividing CPI the wrong way: later amount must be bigger',
            'Comparing index levels across different base years',
            'Using 3% × 10 for compounding: use 1.03^10',
            'Using headline CPI for a very different budget',
          ],
        },
      },
      { say: 'Run the one-line check every time. It takes five seconds and catches nearly every error I see.' },
      {
        check: {
          ask: 'A rent was $900 when the CPI was 200. The CPI is now 260. What is the rent in today’s dollars?',
          replies: ['$692', '$1,080', '$1,170', '$1,260'],
          right: 2,
          why: 'Multiply by the later over the earlier: 900 × 260 ÷ 200 = 900 × 1.3 = $1,170. $692 divides the wrong way.',
        },
      },
      {
        check: {
          ask: 'Your raise is 2% and the CPI inflation rate is 3%. Your own costs rose 6% because of rent. What is the honest summary?',
          replies: ['I got a raise, so I am ahead', 'The CPI says −1%, but for me it is closer to −4%', 'My real wage rose 1%', 'Rent does not matter for real wages'],
          right: 1,
          why: 'Official inflation is an average for everyone. Your personal inflation depends on what you buy. A rent-heavy budget can feel prices far above the headline.',
        },
      },
      {
        explain: {
          ask: 'Explain how to tell whether a raise is a real gain, using an example with numbers of your own.',
          look: ['inflation', 'real', 'prices', 'buying power', 'raise', 'percent'],
          model: 'Compare the raise to inflation. If my pay rises 5 percent and prices rise 3 percent, my buying power rises about 2 percent. If prices rise 5 percent, the raise only kept me even. If prices rise more, my real pay fell.',
        },
      },
      { say: 'Next time: interest rates and bonds, with real numbers and real decisions.' },
    ],
    recap: [
      'To move dollars to a later year, multiply by the later index over the earlier one. Prices rose, so the amount gets bigger.',
      'Real wage change ≈ pay growth − inflation. A frozen wage is a pay cut when prices rise.',
      'The raise that keeps your buying power is old pay × (1 + inflation).',
      'Inflation compounds: 3% for 10 years is 1.03^10, about 34% in all, not 30%.',
    ],
    words: [
      { term: 'real wage', means: 'pay adjusted for prices: what it can really buy' },
      { term: 'buying power', means: 'how much a given amount of money can purchase' },
      { term: 'cost of living', means: 'what it costs to buy the things a household needs' },
      { term: 'compounding', means: 'growth on top of earlier growth, as with interest or inflation' },
      { term: 'personal inflation', means: 'the price change of your own basket of purchases' },
    ],
    homework: {
      deed: 'Put your own pay or rent into today’s dollars',
      how: '1. Pick one amount from your past: a first hourly wage, a rent, or a tuition bill, with the year. 2. Open the BLS CPI Inflation Calculator and convert it to today’s dollars. 3. Check the answer yourself with amount × CPI now ÷ CPI then. 4. Write two sentences: what did it really buy then, and is today’s version more or less than you expected? Save the page.',
      link: 'https://www.bls.gov/data/inflation_calculator.htm',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'econ102-7',
    title: 'Interest rates, bonds and present value',
    minutes: 14,
    goals: [
      'Compute an exact real interest rate and a present value',
      'Price a bond when market rates change',
      'Trace one Fed rate move through bonds, loans and spending',
    ],
    steps: [
      {
        say: 'Rates are the Fed’s lever, and they run through everything you borrow or save. Today you practice the arithmetic behind the headlines about them.',
        board: {
          title: 'ECON 102 · Practice: Rates and bonds',
          lines: [
            'The exact real rate',
            'Present value: money later is worth less now',
            'Pricing a bond when rates move',
            'Following one Fed move through the economy',
          ],
        },
      },
      { say: 'In unit one the real rate was nominal minus inflation. That is fine for small rates. The exact version divides, and it matters when rates are high.' },
      {
        say: 'A loaf costs $1. Save $100 at 8 percent for a year and you have $108. Prices rose 5 percent, so the loaf is $1.05. You buy 102.86 loaves.',
        board: {
          title: 'The exact real rate',
          lines: [
            '(1 + real) = (1 + nominal) ÷ (1 + inflation)',
            'Nominal 8%, inflation 5%: 1.08 ÷ 1.05 = 1.02857',
            'Real rate: 2.86%',
            'The shortcut 8 − 5 = 3 is close but not exact.',
          ],
        },
      },
      {
        solve: {
          title: 'The exact real rate',
          prompt: 'A one-year loan pays a nominal 9%. Inflation is 6%. What is the exact real interest rate, in percent? Two decimals.',
          answer: 2.83,
          tolerance: 0.03,
          unit: 'percent',
          hints: [
            'Divide 1.09 by 1.06.',
            '1.09 ÷ 1.06 = 1.02830. Subtract 1.',
          ],
          solution: '1.09 ÷ 1.06 = 1.0283. Subtract 1: a real rate of about 2.83%. The shortcut gives 3%.',
          after: 'Two point eight three. Whenever someone quotes a "real" rate, ask which version they used.',
        },
      },
      { say: 'Every loan is quoted in nominal terms. What matters to your budget is the real cost, once your pay rises with prices.' },
      { say: 'A dollar next year is worth less than a dollar today, since today’s dollar could earn interest. Present value turns future money into today’s.' },
      {
        say: 'To find what a future sum is worth today, divide by one plus the rate, once for each year. The rate here is what you could earn elsewhere.',
        board: {
          title: 'Present value',
          lines: [
            'PV = future amount ÷ (1 + rate)^years',
            '$1,000 in 2 years, rate 6%',
            '1.06^2 = 1.1236',
            '1,000 ÷ 1.1236 = $890',
            'A bigger rate makes the same future sum worth less.',
          ],
        },
      },
      {
        solve: {
          title: 'Present value',
          prompt: 'A relative will pay you $1,000 in 3 years. You could earn 5% a year elsewhere. What is the promise worth today, in dollars? Round to the nearest dollar.',
          answer: 864,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Divide by 1.05, three times: 1.05^3 = 1.157625.',
            '1,000 ÷ 1.157625.',
          ],
          solution: '1.05^3 = 1.157625. PV = 1,000 ÷ 1.157625 = $863.84, about $864. Put $864 in an account at 5% and in 3 years you have $1,000.',
          after: 'About $864. That is why a bird in the hand beats the same bird next year.',
        },
      },
      { say: 'Banks, pensions and companies discount every future payment. You will do it whenever you compare cash now with cash later.' },
      { pause: 'Questions on exact real rates or present value? Next we put it to work on a bond.' },
      {
        say: 'A bond is a loan you buy. Suppose it promises $1,040 in a year: your $1,000 plus a 4 percent coupon. What is it worth if new bonds now pay 5 percent?',
        board: {
          title: 'Pricing a one-year bond',
          lines: [
            'Pays $1,040 in one year (face 1,000, coupon 4%)',
            'Market rate rises to 5%',
            'Price = 1,040 ÷ 1.05 = $990.48',
            'Rates up, price down. Rates down, price up.',
          ],
        },
      },
      {
        solve: {
          title: 'A bond when rates rise',
          prompt: 'A one-year bond pays $1,040 at maturity, and market rates for such bonds are now 6%. What is its price today, in dollars? Round to the nearest dollar.',
          answer: 981,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Divide the payment by 1 + the market rate: 1.06.',
            '1,040 ÷ 1.06.',
          ],
          solution: '1,040 ÷ 1.06 = $981.13, about $981. Its price fell below face because new bonds pay more.',
          after: 'About $981. Anyone who needed to sell that bond early would take a loss, which is how banks get hurt when rates jump.',
        },
      },
      { say: 'In 2022 and 2023 rates rose fast, and some banks holding long bonds saw big paper losses. The arithmetic is the one you just did.' },
      {
        lab: {
          title: 'One Fed move, five effects',
          at: 1,
          intro: 'Come to the supply and demand board. Inflation is running hot and the Fed has just raised its policy rate. Follow the move down the line.',
          steps: [
            { do: 'Raise the policy rate', see: 'Banks pay more to borrow from each other overnight. They lift the prime rate, the rate on their best business loans, by about the same amount.' },
            {
              do: 'Check the existing bonds',
              ask: 'You hold a fixed-rate bond bought last year. What happens to its market price?',
              replies: ['It falls', 'It rises', 'It stays the same'],
              right: 0,
              why: 'New bonds pay more than yours, so buyers pay less for yours. Same coupon, lower price.',
            },
            {
              do: 'Check a new car loan',
              ask: 'A car loan’s rate rises from 6% to 8%. What happens to the number of buyers?',
              replies: ['More buyers', 'Fewer buyers', 'No change at all'],
              right: 1,
              why: 'A higher rate raises the monthly payment on the same car, so some buyers wait or buy cheaper. That cooling is the point of the Fed move.',
            },
            { do: 'Follow it to spending', see: 'Less borrowing means fewer cars, houses and factories bought. Total spending slows, and the pressure on prices eases.' },
            { do: 'Follow it to jobs', see: 'The cost: firms that sell less hire less. A rate move trades lower inflation for slower job growth. The Fed has two goals, stable prices and maximum employment.' },
          ],
          record: 'In your own words: how does one rate set by the Fed end up changing what you pay for a car?',
          after: 'That is the transmission: policy rate, market rates, borrowing, spending, prices. It takes months to arrive.',
        },
      },
      { say: 'Notice the delay. A rate move takes months to reach spending and longer to reach prices, so the Fed must act before it sees results.' },
      {
        say: 'Normally long-term rates sit above short-term ones. When short-term rates rise above long-term, the yield curve is called inverted.',
        board: {
          title: 'Reading the yield curve',
          lines: [
            'Normal: long-term rate > short-term rate',
            'Inverted: short-term rate > long-term rate',
            'Markets are betting rates will come down later.',
            'An inversion has often come before a recession.',
            'It is a clue, never a guarantee.',
          ],
        },
      },
      {
        check: {
          ask: 'You are owed $2,000 in 2 years and the rate you could earn is 10%. Which is closest to its value today?',
          replies: ['$2,000', '$1,653', '$1,800', '$2,420'],
          right: 1,
          why: 'Divide by 1.10 twice: 2,000 ÷ 1.21 = $1,653. $2,420 compounds forward instead of discounting back.',
        },
      },
      {
        check: {
          ask: 'The market rate falls from 5% to 3%. What happens to the price of a bond with a fixed coupon?',
          replies: ['It falls', 'It rises', 'It is unchanged', 'It becomes worthless'],
          right: 1,
          why: 'The bond’s fixed coupon now beats what new bonds pay, so buyers will pay more for it. Rates and bond prices move in opposite directions.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a bond’s price fall when market interest rates rise?',
          example: 'A bond’s payments are fixed. If new bonds pay more, nobody will pay full price for the old one. Its price drops until its return matches the new rate.',
        },
      },
      { say: 'Next time: the national books, with the same care for ratios.' },
    ],
    recap: [
      'The exact real rate is (1 + nominal) ÷ (1 + inflation) − 1. The subtraction shortcut is close when rates are small.',
      'Present value = future amount ÷ (1 + rate)^years. Money later is worth less now, and a higher rate lowers it more.',
      'A fixed bond’s price falls when market rates rise and rises when they fall: price = payments discounted at the market rate.',
      'A Fed rate move runs through market rates, borrowing and spending to prices and jobs, with a delay.',
    ],
    words: [
      { term: 'present value', means: 'what a future sum of money is worth today at a given rate' },
      { term: 'discounting', means: 'dividing a future amount by (1 + rate) for each year to find its value now' },
      { term: 'coupon', means: 'the fixed interest payment a bond makes' },
      { term: 'prime rate', means: 'the rate banks charge their best business customers, set off the Fed’s rate' },
      { term: 'inverted yield curve', means: 'short-term rates above long-term rates' },
      { term: 'policy rate', means: 'the interest rate the central bank sets to steer the economy' },
    ],
    homework: {
      deed: 'Value a promised payment two ways',
      how: '1. Invent a payment owed to you: $1,000 in 3 years. 2. On the Treasury’s Interest Rate Statistics page, open "Daily Treasury Par Yield Curve Rates" and read the latest 3-year rate. 3. Compute its present value with that rate: 1,000 ÷ (1 + rate)^3. 4. Redo it at a rate 2 points higher and write one sentence on why the value fell. Keep your calculation.',
      link: 'https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'econ102-8',
    title: 'Debt ratios, interest burdens and multipliers',
    minutes: 14,
    goals: [
      'Compute a debt-to-GDP ratio and see how it changes year to year',
      'Separate the primary deficit from interest and judge an interest burden',
      'Apply the multiplier with taxes and compare spending with a tax cut',
    ],
    steps: [
      {
        say: 'Debt headlines quote a big number with no context. Today you practice the ratios that give it a size, then the multiplier with more realism.',
        board: {
          title: 'ECON 102 · Practice: Budgets',
          lines: [
            'Debt-to-GDP, and why it can fall as debt grows',
            'Primary deficit and interest burden',
            'The multiplier with taxes',
            'Spending vs. a tax cut',
          ],
        },
      },
      { say: 'First the denominator. Why nominal GDP, not real? Debt is a fixed number of current dollars, so we divide by output in current dollars.' },
      {
        say: 'The debt-to-GDP ratio compares what is owed with a year of output. A large debt can be a smaller burden if the economy grows even faster.',
        board: {
          title: 'How the ratio moves',
          lines: [
            'Ratio = debt ÷ nominal GDP',
            'Year 1: debt 900, GDP 1,200: 75%',
            'Year 2: debt +4%, GDP +5%: 936 and 1,260',
            '936 ÷ 1,260 = 74.3%',
            'Debt grew, yet the ratio fell.',
          ],
        },
      },
      {
        solve: {
          title: 'The ratio next year',
          prompt: 'Debt is 1,500 and nominal GDP is 2,000. Next year debt rises 6% and nominal GDP rises 3%. What is next year’s debt-to-GDP ratio, in percent? One decimal.',
          answer: 77.2,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'New debt = 1,500 × 1.06 = 1,590. New GDP = 2,000 × 1.03 = 2,060.',
            '1,590 ÷ 2,060.',
          ],
          solution: 'Debt 1,500 × 1.06 = 1,590. GDP 2,000 × 1.03 = 2,060. Ratio = 1,590 ÷ 2,060 = 0.7718, so 77.2%, up from 75%.',
          after: 'Seventy-seven point two. Debt grew faster than GDP, so the ratio climbed.',
        },
      },
      { say: 'Name both sides of the ratio. Debt alone says little. Debt against the size of the economy tells you the weight.' },
      {
        say: 'Now what debt costs. Part of every deficit is just interest on past borrowing. Take it out and you see this year’s own choices.',
        board: {
          title: 'Primary deficit and the burden',
          lines: [
            'Primary deficit = deficit − interest paid',
            'Deficit 400, interest 150: primary 250',
            'Interest burden = interest ÷ revenue',
            '150 ÷ 1,000 = 15% of revenue',
            'A higher burden leaves less to spend.',
          ],
        },
      },
      {
        solve: {
          title: 'The interest burden',
          prompt: 'A government collects 4,000 in revenue, spends 4,900 in all, and 300 of that spending is interest. What share of revenue goes to interest, in percent? Give it to one decimal.',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Interest burden = interest ÷ revenue.',
            '300 ÷ 4,000.',
          ],
          solution: '300 ÷ 4,000 = 0.075, so 7.5% of revenue goes to interest. (The deficit is 4,900 − 4,000 = 900, and the primary deficit is 900 − 300 = 600.)',
          after: 'Seven point five. If interest rates rise, that share climbs over time as old debt is refinanced.',
        },
      },
      { say: 'Interest is the part of the budget nobody votes on this year. It was promised when the money was borrowed.' },
      {
        check: {
          ask: 'A budget has a deficit of 600, of which 250 is interest. What is the primary deficit?',
          replies: ['250', '600', '350', '850'],
          right: 2,
          why: 'Primary deficit = deficit − interest = 600 − 250 = 350. It shows what the government would borrow this year if it owed nothing.',
        },
      },
      { say: 'A primary deficit of zero means taxes cover every program and the government only borrows to pay interest. Economists use it as a benchmark.' },
      { pause: 'Questions on ratios, the primary deficit or the interest burden? Next is the multiplier, with taxes in it.' },
      {
        say: 'In unit one every extra dollar was spent or saved. Real people also pay taxes on it. That is a leak, and every leak shrinks the multiplier.',
        board: {
          title: 'The multiplier with taxes',
          lines: [
            'Keep-and-spend share = MPC × (1 − tax rate)',
            'Multiplier = 1 ÷ (1 − MPC × (1 − t))',
            'MPC 0.75, t = 20%: 0.75 × 0.8 = 0.6',
            '1 ÷ (1 − 0.6) = 2.5, not 4',
            'More leaks, smaller multiplier',
          ],
        },
      },
      {
        solve: {
          title: 'Multiplier with a tax leak',
          prompt: 'People spend 75% of each extra dollar after tax, and 20% of extra income is taxed. The government adds a $40 billion project. What is the total change in spending, in billions?',
          answer: 100,
          unit: 'billion dollars',
          hints: [
            'Share spent each round = 0.75 × (1 − 0.20) = 0.6.',
            'Multiplier = 1 ÷ (1 − 0.6) = 2.5. Multiply by 40.',
          ],
          solution: 'Spent share = 0.75 × 0.8 = 0.6. Multiplier = 1 ÷ 0.4 = 2.5. Total = 2.5 × 40 = $100 billion. Without the tax leak it would have been 4 × 40 = $160 billion.',
          after: 'One hundred billion. The tax leak alone cut the multiplier from 4 to 2.5.',
        },
      },
      { say: 'Imports leak too, since money spent on foreign goods becomes income abroad. Open economies have smaller multipliers still.' },
      {
        say: 'A tax cut differs from spending. Spending is a full dollar of income in round one. A tax cut is partly saved first, so it starts smaller.',
        board: {
          title: 'Spending vs. a tax cut',
          lines: [
            'Spending multiplier = 1 ÷ (1 − MPC)',
            'Tax-cut multiplier = MPC ÷ (1 − MPC)',
            'MPC 0.75: spending 4, tax cut 3',
            '$20 billion tax cut → 20 × 3 = $60 billion',
            'The tax cut is one round short.',
          ],
        },
      },
      {
        solve: {
          title: 'A tax cut’s ripple',
          prompt: 'People spend 80% of any extra dollar. Congress cuts taxes by $30 billion. What is the total change in spending, in billions? Use MPC ÷ (1 − MPC).',
          answer: 120,
          unit: 'billion dollars',
          hints: [
            'The multiplier is 0.8 ÷ (1 − 0.8) = 0.8 ÷ 0.2.',
            'It is 4. Multiply by 30.',
          ],
          solution: 'Tax multiplier = 0.8 ÷ 0.2 = 4. Total change in spending = 4 × $30 billion = $120 billion. The same dollars as direct spending would give 5 × 30 = $150 billion.',
          after: 'One hundred twenty billion. A tax cut moves spending, but a dollar of spending moves it more.',
        },
      },
      { say: 'Multipliers also depend on timing. In a deep recession, with idle workers, they tend to be larger than at full employment.' },
      {
        check: {
          ask: 'A country’s debt is rising 3% a year while its nominal GDP is rising 5% a year. What happens to its debt-to-GDP ratio?',
          replies: ['It rises', 'It falls', 'It stays the same', 'It cannot be told'],
          right: 1,
          why: 'The top grows slower than the bottom, so the ratio shrinks. That is how some countries cut debt burdens without ever running a surplus.',
        },
      },
      {
        explain: {
          ask: 'Explain why a country can have rising debt and a falling debt-to-GDP ratio at the same time.',
          look: ['GDP', 'grows faster', 'ratio', 'debt', 'deficit', 'economy'],
          model: 'The ratio is debt divided by GDP. If debt rises 3 percent and GDP rises 5 percent, the bottom grows faster than the top, so the ratio falls even though the amount owed is bigger.',
        },
      },
      { say: 'That finishes practice. Unit three takes the same tools to work, where someone hands you data and asks what it means.' },
    ],
    recap: [
      'Debt-to-GDP rises when debt grows faster than nominal GDP and falls when GDP grows faster, even with deficits.',
      'Primary deficit = deficit − interest. The interest burden is interest ÷ revenue, and it climbs as old debt is refinanced at higher rates.',
      'With taxes the multiplier is 1 ÷ (1 − MPC × (1 − t)): every leak makes it smaller.',
      'A tax cut’s multiplier, MPC ÷ (1 − MPC), is one less than a spending multiplier because the first round is partly saved.',
    ],
    words: [
      { term: 'debt-to-GDP ratio', means: 'a country’s debt divided by a year’s nominal GDP' },
      { term: 'primary deficit', means: 'the deficit before interest payments' },
      { term: 'interest burden', means: 'interest payments as a share of revenue' },
      { term: 'leakage', means: 'income that leaves the spending ripple: saving, taxes, imports' },
      { term: 'tax multiplier', means: 'the total change in spending from a $1 tax change: MPC ÷ (1 − MPC)' },
    ],
    homework: {
      deed: 'Put the federal debt in proportion',
      how: '1. Open the Treasury’s Debt to the Penny page and write today’s total public debt outstanding. 2. Look up the latest nominal GDP at the Bureau of Economic Analysis (annual rate, in dollars). 3. Divide debt by GDP and write the ratio as a percent. 4. Divide the debt by the U.S. population (Census Bureau) to get a per-person figure. 5. Write two sentences on which number tells you more and why. Keep the page.',
      link: 'https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'econ102-9',
    title: 'Pulling the data: FRED, a spreadsheet and a brief',
    minutes: 14,
    goals: [
      'Find official series on FRED and record what you need to cite them',
      'Compute a year-over-year change in a spreadsheet',
      'Write a short, honest data summary for a manager',
    ],
    steps: [
      {
        say: 'Welcome to the working unit. From here, each lesson is a task someone is paid to do. Today you are a junior analyst, and your manager has a request.',
        board: {
          title: 'ECON 102 · On the job: The data brief',
          lines: [
            'The ask: jobs, prices and rates on one page',
            'The source: official data, found on FRED',
            'The sheet: year-over-year in a spreadsheet',
            'The brief: short, dated, honest',
          ],
        },
      },
      { say: 'You work at a regional credit union. Dana, your manager, writes: "Board meets Friday. Can I get one page on jobs, prices and interest rates?"' },
      { say: 'Rule one: go to the source. Jobs and prices come from the Bureau of Labor Statistics, GDP from the Bureau of Economic Analysis, rates from the Fed.' },
      {
        say: 'FRED, run by the Federal Reserve Bank of St. Louis, gathers them in one free place. Every series has a short ID. These are the ones you will use most.',
        board: {
          title: 'Series you will use',
          lines: [
            'UNRATE: unemployment rate, monthly, percent',
            'CPIAUCSL: consumer price index, all urban consumers',
            'FEDFUNDS: effective federal funds rate, monthly',
            'GDPC1: real GDP, quarterly, annual rate',
            'PAYEMS: total nonfarm payroll jobs',
          ],
        },
      },
      { say: 'Beside every number you copy, write four things: the series ID, its units, how often it is published and the date you pulled it.' },
      { say: 'Check whether a series is seasonally adjusted. Some months always differ, like December sales. For month-to-month changes, use the adjusted series.' },
      {
        say: 'Now the sheet. Download the series as a file and open it in Excel or Google Sheets. The monthly index goes down a column, one row a month.',
        board: {
          title: 'Sheet formulas',
          code: 'Row 14 is this month. Row 2 is 12 months ago.\n\nYear over year:   =B14/B2-1\nMonth to month:   =B14/B13-1\n\nFormat the result as a percent.\nWrite the series ID in cell A1.',
        },
      },
      {
        solve: {
          title: 'Year-over-year inflation',
          prompt: 'In your sheet, the CPI index is 295.0 for March last year and 304.7 for March this year. What is the year-over-year inflation rate, in percent? Two decimals.',
          answer: 3.29,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            'The formula is this year ÷ last year − 1.',
            '304.7 ÷ 295.0 = 1.0329. Subtract 1 and write it as a percent.',
          ],
          solution: '304.7 ÷ 295.0 = 1.03288. Subtract 1 to get 0.03288, so inflation was about 3.29% year over year. In the sheet it is =B14/B2-1, formatted as a percent.',
          after: 'Three point two nine. That is the figure the news quotes as annual inflation.',
        },
      },
      { say: 'That one line is most of an analyst’s week: pull a series, compute a change, label it, and say where it came from.' },
      { say: 'A warning: first estimates get revised. The jobs report revises two months back, and GDP comes in three versions: advance, second and third.' },
      {
        check: {
          ask: 'The jobs report says 180,000 jobs were added. A month later that number is revised to 120,000. What should you take from this?',
          replies: ['The first number was a lie', 'First estimates are rough and get revised, so date them', 'The later number is always wrong', 'Revisions mean the data are useless'],
          right: 1,
          why: 'Agencies publish early, with incomplete surveys, then correct them. A good brief says which release the number came from and the date, so a revised figure is not a surprise.',
        },
      },
      {
        say: 'Now the brief. A board member will read it standing up. Put the answer first, then three dated numbers and one chart.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Line 1: the answer in one sentence',
            'Three numbers, each with its date',
            'One chart, labeled, axis starting at zero if bars',
            'One sentence on what it means for us',
            'Sources line: series IDs and date pulled',
          ],
        },
      },
      { say: 'Report what the data say, not what your boss hopes. Use the same window for every chart. Never trim an axis to make a change look huge.' },
      { pause: 'Questions on finding a series, the sheet formula or the brief? Then you will write the summary Dana asked for.' },
      {
        check: {
          ask: 'A chart of the unemployment rate shows 3.8% to 4.1% but its axis runs from 3.7 to 4.2, so the line looks like a cliff. What is wrong?',
          replies: ['Nothing: the numbers are correct', 'The axis exaggerates a small change', 'The rate should be shown as a bar', 'The source is wrong'],
          right: 1,
          why: 'The data are right but the picture misleads. A 0.3-point move is small. Show the axis wide enough that the picture matches the size of the change, or say plainly how small it is.',
        },
      },
      {
        code: {
          title: 'Write the summary for Dana',
          kind: 'write',
          prompt: 'Made-up figures: unemployment is 4.1% (UNRATE, up from 3.8% a year ago), CPI inflation is 3.3% year over year (CPIAUCSL), and the federal funds rate is 5.3% (FEDFUNDS). Write a short summary of 50 to 110 words for Dana, three to six sentences, with the numbers and where they came from.',
          starter: 'Things look bad. Prices are up a lot and jobs are weak. Rates are very high too.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the unemployment rate, 4.1', uses: '4\\.1' },
            { name: 'Gives inflation, 3.3', uses: '3\\.3' },
            { name: 'Gives the funds rate, 5.3', uses: '5\\.3' },
            { name: 'Names a source: FRED, BLS or the Fed', uses: 'FRED|BLS|Bureau of Labor|Federal Reserve|the Fed' },
            { name: 'No vague hype words', lacks: '\\b(very|really|huge|terrible|awful|amazing)\\b', flags: 'i' },
          ],
          hints: [
            'Start with one sentence of the answer, then give each number with its series and what it means.',
            'Add where the numbers came from, for example "from FRED, pulled today".',
          ],
          solution: 'Jobs are cooling a little while prices still rise and borrowing is costly. Unemployment is 4.1 percent (UNRATE), up from 3.8 percent a year ago. Consumer prices are 3.3 percent higher than a year ago (CPIAUCSL). The federal funds rate is 5.3 percent (FEDFUNDS), so our variable-rate loans stay expensive for members. All figures are from FRED, pulled today.',
          review: 'Look for the answer first, each number with a series name or source, no hype, and a sentence on what it means for the credit union.',
          after: 'That is a brief a manager can forward without checking you. Numbers, sources, and no adjectives doing the work of evidence.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four things to write beside every number you pull from a data source, and why.',
          example: 'The series ID, units, how often it comes out, and the date I pulled it. Without them nobody can find the same number again, and revised figures would confuse people.',
        },
      },
      { say: 'Next time the request is about pay: a manager wants a cost-of-living raise worked out.' },
    ],
    recap: [
      'Go to official sources. FRED collects BLS, BEA and Fed series in one free place, each with an ID like UNRATE or CPIAUCSL.',
      'Record the series ID, units, frequency and date pulled beside each number, and note whether it is seasonally adjusted.',
      'Year over year in a sheet is this year ÷ last year − 1. First estimates are revised, so date them.',
      'A brief puts the answer first, shows three dated numbers and one honest chart, and lists its sources.',
    ],
    words: [
      { term: 'FRED', means: 'the St. Louis Fed’s free database of economic data series' },
      { term: 'series ID', means: 'the short code that names one data series, such as UNRATE' },
      { term: 'seasonally adjusted', means: 'with regular seasonal swings removed' },
      { term: 'year over year', means: 'a change compared with the same period a year earlier' },
      { term: 'revision', means: 'a correction to an earlier published estimate' },
      { term: 'brief', means: 'a short document that gives a busy reader the answer and its evidence' },
    ],
    homework: {
      deed: 'Build a one-page economic brief from FRED',
      how: '1. On FRED, search UNRATE, CPIAUCSL and FEDFUNDS and download each as a spreadsheet (the Download button). 2. In Google Sheets or Excel, compute year-over-year change for CPIAUCSL with =B14/B2-1 or the equivalent. 3. Make one clearly labeled chart of one series. 4. Write 3 to 5 sentences of summary with each number, its series ID and date pulled. 5. Save the file and show it to someone.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'econ102-10',
    title: 'A cost-of-living raise memo',
    minutes: 14,
    goals: [
      'Pick a price index and compute a cost-of-living adjustment from it',
      'Cost the adjustment, payroll taxes included',
      'Write a fair, clear recommendation for a decision-maker',
    ],
    steps: [
      {
        say: 'In an ordinary job, macroeconomics often means one question: how much should pay, a lease or a contract rise with prices?',
        board: {
          title: 'ECON 102 · On the job: The raise memo',
          lines: [
            'The ask: a cost-of-living adjustment (COLA)',
            'The index: which price measure, and why',
            'The cost: payroll, plus employer taxes',
            'The memo: a recommendation and its limits',
          ],
        },
      },
      { say: 'You work in a small nonprofit with twelve staff. The director asks, "What raise would keep everyone even with prices, and what would it cost?"' },
      { say: 'First, the index. CPI-U covers all urban consumers. CPI-W covers urban wage earners and clerical workers. Both come from the BLS.' },
      {
        say: 'Social Security uses CPI-W. Its yearly cost-of-living increase compares the average CPI-W of July to September with the same quarter a year earlier.',
        board: {
          title: 'A COLA from the CPI',
          lines: [
            'COLA = (this year’s Q3 average ÷ last year’s) − 1',
            'Social Security: CPI-W, rounded to the nearest 0.1%',
            'Last Q3 average 300.0, this Q3 average 309.9',
            '309.9 ÷ 300.0 = 1.033, so a 3.3% COLA',
            'Whatever index you pick, say which and why.',
          ],
        },
      },
      {
        solve: {
          title: 'Compute the COLA',
          prompt: 'The average CPI-W for July to September was 312.0 last year and 322.4 this year. By Social Security’s method, what is the COLA, in percent? One decimal.',
          answer: 3.3,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Divide this year’s average by last year’s and subtract 1.',
            '322.4 ÷ 312.0 = 1.0333.',
          ],
          solution: '322.4 ÷ 312.0 = 1.03333. Subtract 1: 0.0333, or 3.3% to the nearest tenth. Everyone on Social Security would get a 3.3% raise from January.',
          after: 'Three point three. Notice it takes a quarter’s average, not one month, which smooths out a spike.',
        },
      },
      { say: 'A COLA is not a merit raise. It only restores buying power. Say so in the memo, so staff do not read it as a reward or a snub.' },
      {
        say: 'Now the cost. A raise is not the whole bill. The employer adds payroll tax: 6.2% Social Security (up to a wage cap) plus 1.45% Medicare.',
        board: {
          title: 'Costing the raise',
          lines: [
            'Payroll today: $600,000',
            'COLA 3.3%: 600,000 × 0.033 = $19,800',
            'Employer payroll tax 7.65% of the raise',
            '19,800 × 1.0765 = $21,315',
            'Ignoring the wage cap and benefits tied to pay',
          ],
        },
      },
      {
        solve: {
          title: 'Cost with payroll tax',
          prompt: 'Payroll is $600,000. A 3.3% COLA costs $19,800 in wages. Add the employer’s 7.65% payroll tax on that raise. What is the total yearly cost, in dollars, to the nearest dollar?',
          answer: 21315,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Payroll tax on the raise = 19,800 × 0.0765.',
            '19,800 × 1.0765 = total.',
          ],
          solution: '19,800 × 0.0765 = $1,514.70 of tax. Total = 19,800 + 1,514.70 = $21,314.70, about $21,315 a year. (Ignores any wage cap or pay-linked benefits.)',
          after: 'Twenty-one thousand three hundred fifteen. Budget people always ask for the loaded number, so give it first.',
        },
      },
      { say: 'Escalator clauses work the same way. A lease that says rent rises with the CPI does this arithmetic every year.' },
      { pause: 'Questions on picking an index, the COLA or its cost? Next we look at fairness, then you write the memo.' },
      { say: 'Percent or flat dollars? A flat amount helps lower-paid staff more as a share of pay. The same percent gives more dollars to the highest paid.' },
      {
        check: {
          ask: 'Everyone gets a flat $2,000 raise. What percent raise is that for someone earning $40,000?',
          replies: ['2%', '5%', '4%', '20%'],
          right: 1,
          why: '2,000 ÷ 40,000 = 0.05, or 5%. For someone earning $80,000 the same flat raise is 2.5%. A flat raise shifts more of the benefit to lower pay.',
        },
      },
      { say: 'Whichever you choose, apply it to everyone by one rule. Fair here means a rule you can explain, not a rate picked by feel.' },
      { say: 'Put facts in the memo, and label your own judgment as judgment. The reader should see where the data end and your opinion begins.' },
      {
        check: {
          ask: 'The budget set aside only $15,000. The COLA costs $21,315. What does a good memo do?',
          replies: ['Hide the gap and recommend the lower cost', 'State the gap and give options to close it', 'Recommend nothing', 'Cut the COLA to 1% without saying why'],
          right: 1,
          why: 'The gap is $6,315. A good memo says so plainly and offers choices: phase it in, use a flat raise, find savings, or fund part now. The director decides; you inform.',
        },
      },
      {
        say: 'One more standard: pay data is private. Share it only with those who must decide, and put only totals in the memo.',
        board: {
          title: 'Memo format',
          lines: [
            'Recommendation first, in one sentence',
            'The number: COLA percent and the index used',
            'The cost: with payroll tax, against the budget',
            'Options if there is a gap',
            'Limits: what this does not decide',
          ],
        },
      },
      {
        code: {
          title: 'Write the memo',
          kind: 'write',
          prompt: 'CPI-U rose 3.3% over the year. A 3.3% COLA costs $21,315 including payroll tax, and the budget has $15,000. Write a memo paragraph of 70 to 140 words to the director: a recommendation, the cost, and at least one way to close the gap.',
          starter: 'Staff want a raise because everything costs more. We should just give it.',
          tests: [
            { name: 'Between 70 and 140 words', words: [70, 140] },
            { name: 'Gives a recommendation', uses: 'recommend' },
            { name: 'Names the 3.3% COLA', uses: '3\\.3' },
            { name: 'Names the index used', uses: 'CPI' },
            { name: 'States the cost, 21,315', uses: '21,315' },
            { name: 'Mentions the budget gap or the 15,000', uses: '15,000|gap|short' },
            { name: 'Offers a way to close it', uses: 'phase|flat|option|instead|alternatively|part' },
          ],
          hints: [
            'Open with "I recommend…" then the percent and the index.',
            'Give the cost and the $15,000 budget, then offer an option like phasing it in.',
          ],
          solution: 'I recommend a 3.3 percent cost-of-living adjustment for all staff. It matches the year’s rise in CPI-U, so it keeps pay even with prices and is not a merit raise. The yearly cost is $21,315 including employer payroll tax. The budget has $15,000, which leaves a gap of $6,315. One option is to phase it in, with half in January and the rest in July. Another is a flat raise. I can model either before Friday’s meeting.',
          review: 'Look for a clear recommendation, the index and percent, the cost with the budget gap named, and at least one option, without hiding the gap.',
          after: 'A director can act on that. The gap is stated and the choices are laid out.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a cost-of-living adjustment does and does not do.',
          look: ['buying power', 'prices', 'index', 'merit', 'reward', 'even'],
          model: 'A COLA raises pay by the rise in a price index so buying power stays even. It does not reward good work. Staff end up no better off in real terms, just no worse. The index chosen should be stated.',
        },
      },
      { say: 'Next time: a borrower wants to know what a Fed rate move would do to a variable-rate loan.' },
    ],
    recap: [
      'A COLA matches pay to a price index so buying power holds. Social Security’s method compares the Q3 average of CPI-W with the year before.',
      'Always say which index you used, and say a COLA restores buying power rather than rewarding work.',
      'Cost a raise with employer payroll tax (7.65 percent, less above the wage cap): 3.3% on $600,000 is $19,800 in wages, about $21,315 loaded.',
      'A good memo leads with the recommendation, shows the gap against the budget, offers options, and keeps pay data private.',
    ],
    words: [
      { term: 'COLA', means: 'cost-of-living adjustment: a raise tied to a price index' },
      { term: 'CPI-U', means: 'the consumer price index for all urban consumers' },
      { term: 'CPI-W', means: 'the consumer price index for urban wage earners and clerical workers' },
      { term: 'escalator clause', means: 'a contract term that raises a payment with an index' },
      { term: 'merit raise', means: 'a raise based on performance, not prices' },
      { term: 'payroll tax', means: 'Social Security and Medicare tax on wages, split between employer and worker' },
    ],
    homework: {
      deed: 'Write a one-page COLA memo for an imaginary office',
      how: '1. Invent an office of ten people with a total payroll (any made-up round number). 2. Look up the most recent year-over-year change in CPI-U on the BLS CPI page and write it down with the date. 3. Compute the COLA, its wage cost and the cost with a 7.65% employer payroll tax. 4. Write a memo of about 150 words: a recommendation, the cost, a budget you invent, and one option. Save it. (Use no real names or salaries.)',
      link: 'https://www.bls.gov/cpi/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'econ102-11',
    title: 'Rate scenarios for a variable-rate loan',
    minutes: 14,
    goals: [
      'Read the Fed’s rate announcement and the prime rate linked to it',
      'Cost a variable-rate loan under different rate scenarios',
      'Explain a scenario to a business owner without giving advice',
    ],
    steps: [
      {
        say: 'Last case was about pay. This one is about borrowing. The Fed’s rate decisions reach a small business through its loan.',
        board: {
          title: 'ECON 102 · On the job: Rate risk',
          lines: [
            'The Fed announces a target range',
            'Banks set prime from it',
            'A variable loan follows prime',
            'A scenario table shows what that costs',
          ],
        },
      },
      { say: 'You work at a small-business center. Mo owns a bakery with a $200,000 line of credit. He asks, "If the Fed raises rates, what do I pay?"' },
      {
        say: 'The FOMC meets about every six weeks. After each meeting it posts a statement with a target range for the federal funds rate.',
        board: {
          title: 'From the Fed to your loan',
          lines: [
            'FOMC target range, for example 4.00%–4.25%',
            'By long convention, prime = top of range + 3 points',
            'Prime in the example: 4.25 + 3 = 7.25%',
            'Loan rate = prime + a margin the bank sets',
            'Margin +2.0 points: loan rate 9.25%',
          ],
        },
      },
      { say: 'The margin depends on the borrower and the bank. Prime moves with the Fed within days. The margin stays put unless the contract says otherwise.' },
      {
        solve: {
          title: 'The loan’s rate and cost',
          prompt: 'The FOMC target range is 4.00% to 4.25%. Prime is 3 points above the top. Mo’s loan costs prime + 2.0 points. If he owes the full $200,000 all year and pays interest only, what is the year’s interest, in dollars?',
          answer: 18500,
          unit: 'dollars',
          hints: [
            'Prime = 4.25 + 3 = 7.25%. Loan rate = 7.25 + 2.0.',
            'Interest = 9.25% of 200,000 = 200,000 × 0.0925.',
          ],
          solution: 'Prime = 4.25% + 3 = 7.25%. Loan rate = 7.25% + 2.0 = 9.25%. Interest = $200,000 × 0.0925 = $18,500 for the year, interest only.',
          after: 'Eighteen thousand five hundred. Now the question Mo actually asked.',
        },
      },
      { say: 'Notice the moving part is only prime. Mo’s margin, the 2.0 points, is set in his contract and stays the same.' },
      {
        say: 'A scenario table answers "what if?" without claiming to know the future. List possible rate moves and compute the cost of each.',
        board: {
          title: 'A scenario table',
          lines: [
            'Scenario | prime | loan rate | yearly interest',
            'Rates unchanged | 7.25% | 9.25% | $18,500',
            'Up 0.75 point | 8.00% | 10.00% | $20,000',
            'Up 1.50 points | 8.75% | 10.75% | $21,500',
            'Down 0.50 point | 6.75% | 8.75% | $17,500',
          ],
        },
      },
      {
        solve: {
          title: 'The cost of a rate rise',
          prompt: 'Mo owes $200,000 at a variable rate, interest only, held all year. If the Fed raises rates by 0.75 percentage point and his rate follows, how much more interest does he pay for a full year, in dollars?',
          answer: 1500,
          unit: 'dollars',
          hints: [
            'The extra interest is the balance times the change in rate.',
            '200,000 × 0.0075.',
          ],
          solution: '0.75 percentage point = 0.0075. Extra interest = 200,000 × 0.0075 = $1,500 a year, or $125 a month.',
          after: 'Fifteen hundred a year, $125 a month. A rule of thumb: each point on $200,000 is $2,000 a year.',
        },
      },
      { say: 'Mo may ask about switching to a fixed rate. That is for him and his banker. Your job is to show the arithmetic and what it leaves out.' },
      {
        check: {
          ask: 'A fixed rate is 9.75% and Mo’s variable rate is 9.25%. Prime then rises by 1 point and stays there. Which rate is lower after the rise?',
          replies: ['The variable rate, at 10.25%', 'The fixed rate, at 9.75%', 'They are equal', 'It cannot be told'],
          right: 1,
          why: 'The variable rate becomes 9.25 + 1 = 10.25%, above the fixed 9.75%. If rates fall instead, variable can win. Fixed buys certainty, and costs a little extra at the start.',
        },
      },
      { say: 'Neither is "better" for sure. Variable wins if rates fall or stay put, fixed wins if they rise. Nobody knows, so do not pretend to.' },
      { pause: 'Questions on the prime rate, the scenario table or fixed against variable? Next, what the Fed itself publishes about the future.' },
      { say: 'Four times a year the Fed publishes its Summary of Economic Projections. Each policymaker marks where they expect the rate to be: the dot plot.' },
      { say: 'The dots are forecasts, not promises, and they change with the news. Cite them as what policymakers expected on a date.' },
      {
        check: {
          ask: 'A colleague writes: "The Fed’s dots say rates will fall to 3% next year, so Mo’s loan will get cheaper." What is wrong?',
          replies: ['Nothing, the Fed set it in stone', 'The dots are forecasts that change, not promises', 'The Fed does not publish projections', 'The loan is fixed, so it cannot change'],
          right: 1,
          why: 'The Summary of Economic Projections shows what members expected on that date. New data change it. A fair statement is "as of this meeting, policymakers expected…"',
        },
      },
      {
        say: 'Last, the standards. You explain, you do not advise. His lender or a small-business counselor can see his whole situation.',
        board: {
          title: 'Standards for the note',
          lines: [
            'Say "if rates rise" not "rates will rise"',
            'Show the assumptions: balance, margin, interest only',
            'Cite the FOMC date and the table',
            'Name who can advise him: his lender or a counselor',
          ],
        },
      },
      {
        code: {
          title: 'Write the note to Mo',
          kind: 'write',
          prompt: 'Write an email of 70 to 130 words to Mo. Use these numbers: his loan costs $18,500 a year now, and $1,500 more if the Fed raises rates 0.75 point. Present them as scenarios, state an assumption, and point him to his lender.',
          starter: 'Hi Mo, rates are going up, so you will pay more. It will be bad. Switch to fixed.',
          tests: [
            { name: 'Between 70 and 130 words', words: [70, 130] },
            { name: 'Gives the current yearly interest, 18,500', uses: '18,500' },
            { name: 'Gives the extra cost, 1,500', uses: '1,500' },
            { name: 'Frames it as a scenario or "if"', uses: 'scenario|if the Fed|if rates' },
            { name: 'States an assumption', uses: 'assum|interest only|full balance|balance' },
            { name: 'Points him to his lender or a counselor', uses: 'lender|banker|bank|counselor' },
            { name: 'Makes no promise or advice', lacks: '\\b(will definitely|guarantee|you should (switch|go|lock|move|refinance)|switch to fixed)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you assumed: the full $200,000 balance, interest only, held for a year.',
            'End by saying his lender can look at his whole situation.',
          ],
          solution: 'Hi Mo, here is how a rate move could affect your line of credit. Assuming you owe the full $200,000 for a year and pay interest only, you pay about $18,500 a year today. In one scenario, if the Fed raises its rate 0.75 point and your loan follows, you would pay about $1,500 more, or $125 a month. That is a scenario, not a forecast. Your lender can talk through fixed and variable options for your situation.',
          review: 'Look for the two numbers, an assumption, the word if or scenario, no advice to switch, and a pointer to his lender.',
          after: 'Mo gets numbers he can use and an honest limit on what you know. That is what trust sounds like.',
        },
      },
      {
        explain: {
          ask: 'Explain how a decision by the Fed ends up changing the interest a small business pays on a variable loan.',
          look: ['Fed', 'prime', 'rate', 'margin', 'variable', 'loan'],
          model: 'The Fed moves its target range. Banks follow by moving the prime rate, usually by the same amount. A variable loan is priced at prime plus a margin, so its rate moves with prime, and interest costs follow.',
        },
      },
      { say: 'Next time: a politician’s budget claim lands on your desk, and your job is to check it.' },
    ],
    recap: [
      'The FOMC sets a target range for the federal funds rate. By convention banks set prime about 3 points above the top of the range.',
      'A variable-rate loan is prime plus a margin. A 0.75-point rise on $200,000 costs about $1,500 a year, or $125 a month.',
      'A scenario table lists what-ifs and their cost. It shows assumptions and never claims to know the future.',
      'The Fed’s projections are forecasts, not promises. Explain and show the arithmetic, and point to a lender or counselor for advice.',
    ],
    words: [
      { term: 'FOMC', means: 'the Federal Open Market Committee, which sets the Fed’s rate target' },
      { term: 'federal funds rate', means: 'the rate banks charge each other for overnight loans' },
      { term: 'prime rate', means: 'a bank’s base rate for its best business customers' },
      { term: 'margin', means: 'the extra points a lender adds to prime for a given loan' },
      { term: 'scenario', means: 'a what-if case with stated assumptions' },
      { term: 'dot plot', means: 'the chart of where each Fed policymaker expects rates to be' },
    ],
    homework: {
      deed: 'Make a rate scenario table for an imaginary loan',
      how: '1. Read the latest FOMC statement on the Federal Reserve website and write the target range and the meeting date. 2. Compute prime as the top of the range plus 3 points. 3. Invent a $50,000 loan at prime plus 2 points. 4. In a sheet, make a table for rates unchanged, up 1 point, up 2 points and down 1 point, with yearly interest for each. 5. Write two sentences explaining it to a friend as a scenario, not advice. Use no real loan.',
      link: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'econ102-12',
    title: 'Checking a budget claim and briefing the reader',
    minutes: 14,
    goals: [
      'Test a debt claim against GDP, prices and the right debt measure',
      'Choose a fair comparison window and show uncertainty',
      'Write a fair, sourced verdict for a general reader',
    ],
    steps: [
      {
        say: 'Last case in this unit. Budget numbers get quoted all the time, often without context. A good analyst checks a claim before anyone repeats it.',
        board: {
          title: 'ECON 102 · On the job: Checking the claim',
          lines: [
            'The claim: "The debt has doubled, we are broke"',
            'The checks: size, prices, which debt, which dates',
            'The sources: Treasury, CBO, FRED',
            'The verdict: fair, sourced, plain',
          ],
        },
      },
      { say: 'You intern at a city newsroom. An editor hands you a quote: "The national debt has doubled in ten years. We are going bankrupt."' },
      { say: 'First, separate fact from opinion. "Doubled in ten years" can be checked. "Bankrupt" is a judgment about the future, so treat it as one.' },
      {
        say: 'Your four checks come from unit two. Each takes one line of arithmetic, and each can change how the claim reads.',
        board: {
          title: 'Four checks',
          lines: [
            '1. Is the number right, and which debt is it?',
            '2. Size: compare it with GDP, the economy’s size',
            '3. Prices: adjust for inflation',
            '4. Window: do the start and end dates flatter?',
          ],
        },
      },
      { say: 'Check one, which debt? Gross debt includes what the government owes its own trust funds. Debt held by the public is owed to outsiders. Name which.' },
      {
        say: 'Here are made-up numbers for the ten years. Copy them. The debt doubled in dollars, and the economy grew too.',
        board: {
          title: 'Made-up numbers, ten years',
          lines: [
            'Debt: 14,000 → 28,000 (billions)',
            'Nominal GDP: 17,500 → 28,000 (billions)',
            'Prices over the same years: up 25%',
          ],
        },
      },
      {
        solve: {
          title: 'The ratio, then and now',
          prompt: 'Debt doubled from 14,000 to 28,000 (billions). Nominal GDP rose from 17,500 to 28,000. By how many percentage points did debt-to-GDP rise?',
          answer: 20,
          unit: 'percentage points',
          hints: [
            'Then: 14,000 ÷ 17,500. Now: 28,000 ÷ 28,000.',
            'Then 80%, now 100%. Subtract.',
          ],
          solution: 'Then: 14,000 ÷ 17,500 = 80%. Now: 28,000 ÷ 28,000 = 100%. Rise: 100 − 80 = 20 percentage points. The debt doubled, but the ratio rose by a quarter.',
          after: 'Twenty points. Doubling is true, but the burden grew far less than "doubled" suggests.',
        },
      },
      {
        solve: {
          title: 'Debt in real terms',
          prompt: 'Over the same ten years prices rose 25%. The debt doubled in dollars. By what percent did the debt rise in inflation-adjusted terms?',
          answer: 60,
          unit: 'percent',
          hints: [
            'Doubled means a ratio of 2.0. Prices ratio is 1.25.',
            '2.0 ÷ 1.25 = 1.6.',
          ],
          solution: 'Real ratio = 2.0 ÷ 1.25 = 1.6, so real debt rose 60%. Part of the doubling was just dollars losing value.',
          after: 'Sixty percent. Still a large rise, and still not a doubling in real terms.',
        },
      },
      { say: 'Change one thing at a time. Then you can say which check moved the story, and a reader can follow you.' },
      { pause: 'Questions on the checks or the numbers so far? Next come the dates, the interest costs and how to write the verdict.' },
      { say: 'Check four, the window. Starting at a low point and ending at a peak makes any trend look steeper. Try another start date.' },
      {
        check: {
          ask: 'A chart shows deficits for 2009 to 2012 only, the worst years after a recession, to claim "deficits always explode". What is the problem?',
          replies: ['Nothing, those years are real', 'The window is chosen to flatter the claim', 'Deficits cannot be charted', 'The chart should show debt only'],
          right: 1,
          why: 'Picking only the highest years proves nothing about the usual. A fair check shows a longer window or says why this one was chosen.',
        },
      },
      { say: 'Then the debt’s cost. Interest as a share of revenue or GDP shows what debt takes from budgets. Rising interest costs are a real concern.' },
      {
        say: 'A fair verdict says what is true, what is missing and what is judgment, in plain words. It never calls anyone a liar. The reader decides.',
        board: {
          title: 'The verdict',
          lines: [
            'Rating: Accurate, Needs context, or Misleading',
            'The true part: "the debt did double"',
            'The context: GDP ratio, prices, which debt',
            'The judgment part: "bankrupt" is opinion',
            'Sources and dates, with the series IDs',
          ],
        },
      },
      {
        check: {
          ask: 'The claim "the debt doubled" is accurate in dollars. The ratio to GDP rose from 80% to 100%. Which rating is fairest?',
          replies: ['Accurate: nothing to add', 'Needs context: true in dollars, smaller as a share of GDP', 'Misleading: the debt did not rise', 'False: it did not double'],
          right: 1,
          why: 'The number is right but unframed. The ratio rose 20 points and inflation took part of the doubling. "Needs context" tells the reader both things.',
        },
      },
      { say: 'Corrections are part of the job. If a source updates its numbers or you find a slip, fix the piece and say so plainly, with the date.' },
      {
        code: {
          title: 'Write the verdict',
          kind: 'write',
          prompt: 'Write a verdict of 60 to 120 words for readers. Say the debt did double in dollars, give the debt-to-GDP rise from 80% to 100%, say "bankrupt" is a judgment, and name your sources (Treasury or CBO).',
          starter: 'The council member is wrong and a liar. The debt is not a problem at all.',
          tests: [
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Says it doubled', uses: 'doubled' },
            { name: 'Gives the GDP ratio, 80 and 100', uses: '80' },
            { name: 'Mentions GDP', uses: 'GDP' },
            { name: 'Treats "bankrupt" as a judgment or opinion', uses: 'judg|opinion' },
            { name: 'Names a source: Treasury or CBO', uses: 'Treasury|CBO|Congressional Budget' },
            { name: 'No name-calling', lacks: '\\b(liar|lie|lying|stupid|idiot)\\b', flags: 'i' },
          ],
          hints: [
            'Say what is true first, then the GDP ratio, then what is opinion.',
            'End with "Sources: Treasury Fiscal Data and CBO" and the date.',
          ],
          solution: 'Needs context. The debt doubled in dollars over ten years, from 14,000 to 28,000 billion. But the economy also grew, so debt-to-GDP rose from 80 percent to 100 percent, not 200. Inflation also took part of the rise. Whether that means the country is going "bankrupt" is a judgment, not a measurement. Sources: Treasury Fiscal Data and the Congressional Budget Office.',
          review: 'Look for the true part, the GDP ratio, the line between fact and judgment, a named source and no insults.',
          after: 'That verdict gives credit for what is right and context for what is missing. A reader can trust it either way.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four checks you run on a budget or debt claim, and the question each answers.',
          example: 'Which debt is it? How big next to GDP? What about inflation? Do the dates flatter the story? Each one can change how the claim reads.',
        },
      },
      { say: 'That ends the working unit. Next, you take these tools into a project of your own, built over four lessons and kept.' },
    ],
    recap: [
      'Check four things: which debt is it, how big is it next to GDP, what does inflation change, and does the chosen window flatter the claim?',
      'Debt can double in dollars while debt-to-GDP rises far less, and real debt rises less than nominal debt.',
      'Gross debt includes what the government owes its own accounts. Debt held by the public is the figure CBO headlines. Say which one.',
      'A fair verdict separates fact from judgment, cites dated sources, and rates the claim without name-calling.',
    ],
    words: [
      { term: 'gross debt', means: 'all federal debt, including what is owed to the government’s own trust funds' },
      { term: 'debt held by the public', means: 'federal debt owed to people and institutions outside the government' },
      { term: 'Congressional Budget Office', means: 'the nonpartisan agency that projects the federal budget' },
      { term: 'fact-check', means: 'testing a claim against the best available data' },
      { term: 'comparison window', means: 'the start and end dates chosen to compare' },
      { term: 'nonpartisan', means: 'not favoring any political party' },
    ],
    homework: {
      deed: 'Fact-check one real debt or budget claim in a page',
      how: '1. Find one claim about the national debt or deficit in a news story or speech, and copy its exact words and source. 2. Open the Treasury’s Debt to the Penny page and FRED (series GFDEGDQ188S, federal debt as a percent of GDP). 3. Run the four checks: which debt, size against GDP, inflation, the dates. 4. Write a verdict of 100 words with a rating, the true part, the context and your sources with dates. Keep the page.',
      link: 'https://fiscaldata.treasury.gov/americas-finance-guide/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'econ102-13',
    title: 'Plan your own economy dashboard',
    minutes: 14,
    goals: [
      'Start a project from a question you would really act on',
      'Choose five indicators with sources, IDs and a reason each',
      'Plan the update schedule and what would change your mind',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you build one thing and keep it: a dashboard of the economy as it bears on your own money.',
        board: {
          title: 'ECON 102 · Your project: Plan it',
          lines: [
            '13 Plan it: question, indicators, schedule',
            '14 Do it: pull data, formulas, chart',
            '15 Check and improve it',
            '16 Finish it, show it, name it',
          ],
        },
      },
      {
        say: 'Here is the finished product. It is one page you could show an employer, and it is useful to you every month.',
        board: {
          title: 'What you will build',
          lines: [
            'Five official indicators, each with its change over a year',
            'Your own inflation rate, from your own spending',
            'A real-return check on savings or a loan',
            'A five-line briefing, and a notes box of sources',
            'A habit: update it once a month',
          ],
        },
      },
      { say: 'A project starts with a question, not a spreadsheet. Pick one you would act on: is my pay keeping up? Is my cash losing ground?' },
      { say: 'The question decides which numbers go on the page. Without one, you collect charts, and charts without a question are decoration.' },
      { say: 'Pick five indicators that answer it. Five is enough to be useful and few enough to read at a glance. Each needs a source, a series ID and a reason.' },
      {
        say: 'These are good candidates, all free on FRED. Choose the five that fit your question, and write why each is there.',
        board: {
          title: 'Candidates on FRED',
          lines: [
            'CPIAUCSL: prices, for inflation',
            'UNRATE: the job market',
            'FEDFUNDS: the Fed’s policy rate',
            'MORTGAGE30US: the 30-year mortgage rate, weekly',
            'DGS10: the 10-year Treasury yield, daily',
          ],
        },
      },
      { say: 'Add something personal too. Official inflation describes the average household. Your own inflation, built from your own spending, describes you.' },
      {
        solve: {
          title: 'Your spending weights',
          prompt: 'Your monthly spending is rent 900, food 400, transport 200 and everything else 500, in dollars. What percent of your spending is rent?',
          answer: 45,
          unit: 'percent',
          hints: [
            'Total spending = 900 + 400 + 200 + 500.',
            'Rent ÷ total = 900 ÷ 2,000.',
          ],
          solution: 'Total = 900 + 400 + 200 + 500 = 2,000. Rent share = 900 ÷ 2,000 = 0.45, or 45%. These shares are the weights for your own price index.',
          after: 'Forty-five percent. Rent is nearly half of this budget, so rent prices count nearly half in this person’s inflation.',
        },
      },
      {
        check: {
          ask: 'Your question is "Is my savings account keeping up with prices?" Which pair of numbers answers it best?',
          replies: ['UNRATE and GDPC1', 'My account’s rate and CPI year over year', 'MORTGAGE30US alone', 'PAYEMS and DGS10'],
          right: 1,
          why: 'To see whether savings keep up, set what the account pays against how fast prices rise. The other pairs describe jobs, output or borrowing, not your cash.',
        },
      },
      { say: 'Notice the order you just used: question first, numbers second. If an indicator does not help the question, leave it off the page.' },
      { say: 'Plan the updates. Data come out on a rhythm. Pick one day a month to refresh, a day after the main releases, so you always work with fresh numbers.' },
      {
        say: 'This is roughly when numbers arrive. Exact dates are published in advance by each agency, so check the calendar before you pick your update day.',
        board: {
          title: 'The release rhythm (roughly)',
          lines: [
            'CPI: monthly, around mid-month, for the month before',
            'Jobs report: monthly, usually the first Friday',
            'FOMC: about every six weeks',
            'GDP: three estimates for each quarter, a month apart',
            'Mortgage rate: weekly. Treasury yield: daily.',
          ],
        },
      },
      { say: 'Last, plan for being wrong. Data get revised, and it is easy to see what you hoped to see. Write down now what result would change your mind.' },
      {
        check: {
          ask: 'Which "what would change my mind" line is best?',
          replies: ['Nothing could, I already know', 'If my account’s real return is negative three months running, I will look at other options', 'If the numbers look bad I will stop looking', 'I will change my mind if someone disagrees'],
          right: 1,
          why: 'A good line names a number, a time and an action before you see the data. That keeps you honest when the data arrive.',
        },
      },
      { pause: 'Questions on the question, the indicators or the update plan? Then you write your plan.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 80 to 150 words: your question, five FRED series by ID (from CPIAUCSL, UNRATE, FEDFUNDS, MORTGAGE30US, GDPC1, DGS10, PAYEMS), which day each month you will update it, and what would change your mind.',
          starter: 'I want to look at the economy.',
          tests: [
            { name: 'Between 80 and 150 words', words: [80, 150] },
            { name: 'States a question', uses: '\\?' },
            { name: 'Names at least five series by ID', count: 'UNRATE|CPIAUCSL|FEDFUNDS|MORTGAGE30US|GDPC1|DGS10|PAYEMS', min: 5, flags: 'i' },
            { name: 'Sets an update schedule', uses: 'each month|every month|monthly', flags: 'i' },
            { name: 'Says what would change my mind', uses: '\\bif\\b', flags: 'i' },
            { name: 'Uses the word update', uses: 'update', flags: 'i' },
          ],
          hints: [
            'Open with your question, ending in a question mark.',
            'Name five series, then a day for monthly updating, then an "if … then I will …" line.',
          ],
          solution: 'My question: is my savings account keeping up with prices? I will track five series from FRED: CPIAUCSL for prices, FEDFUNDS for the Fed’s rate, UNRATE for the job market, MORTGAGE30US for borrowing costs and DGS10 for long-term rates. Beside them I will compute my own inflation from my own spending. I will update the sheet each month, the day after the CPI release. If my savings rate stays below inflation for three months in a row, I will look at higher-rate accounts and rethink my plan. If the data do not support my guess, I will say so.',
          review: 'Look for a real question, five named series, a monthly update day and a rule written before the data come in.',
          after: 'That is a plan. A stranger could read it and build the same page.',
        },
      },
      {
        explain: {
          ask: 'Explain why your project starts with a question and not with data.',
          look: ['question', 'decide', 'indicators', 'chart', 'act', 'data'],
          model: 'The question decides which numbers matter. Without one I would collect charts that look good but answer nothing. With one, each indicator has a reason, and I know what result would make me act.',
        },
      },
      { say: 'Next time you build it: the data, the formulas and your own inflation rate.' },
    ],
    recap: [
      'Start from a question you would act on, then choose about five indicators that answer it, each with a source, an ID and a reason.',
      'Add a personal measure: your own inflation, built from your own spending weights.',
      'Releases follow a rhythm: CPI mid-month, jobs usually the first Friday, FOMC about every six weeks. Pick one monthly update day.',
      'Before you see the data, write what would change your mind, with a number, a time and an action.',
    ],
    words: [
      { term: 'indicator', means: 'a measured number that tells you something about the economy' },
      { term: 'dashboard', means: 'one page that shows the key numbers at a glance' },
      { term: 'weights', means: 'the share each item has in a basket, such as rent in your budget' },
      { term: 'release calendar', means: 'the published dates when an agency issues its data' },
      { term: 'scope', means: 'what a project includes, and what it leaves out' },
    ],
    homework: {
      deed: 'Write a one-page plan for your own economy dashboard',
      how: '1. Write the one question your dashboard will answer. 2. Open FRED and choose five series that fit it; for each write its ID, units, how often it is published and why it is there. 3. List your own spending categories with rough monthly amounts (keep this private). 4. Pick your monthly update day after checking the BLS release calendar. 5. Write one "what would change my mind" line. Keep it to one page.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'econ102-14',
    title: 'Build it: pull data, calculate, chart',
    minutes: 14,
    goals: [
      'Set up a sheet with raw, calculation and display tabs',
      'Compute year-over-year changes, your own inflation and a real return',
      'Make one honest chart and a notes box of sources',
    ],
    steps: [
      {
        say: 'Today you build. The order matters. Raw data goes in one place, calculations in another, and the page you show in a third.',
        board: {
          title: 'ECON 102 · Your project: Build it',
          lines: [
            'Three tabs: Data, Calc, Dashboard',
            'Pull the series from FRED',
            'Formulas: year over year, your own inflation',
            'A chart, and a notes box of sources',
          ],
        },
      },
      {
        say: 'Open Google Sheets or Excel and make three tabs. Keep them separate, so you can always trace a number on the Dashboard back to its source.',
        board: {
          title: 'Three tabs',
          lines: [
            'Data: untouched downloads, dates in column A',
            'Calc: every formula, labeled',
            'Dashboard: the page you will show',
            'Never edit Data by hand. Fix things in Calc.',
          ],
        },
      },
      { say: 'On FRED, open each series and click Download for a spreadsheet file. Paste each into Data, one column each, dates down column A.' },
      { say: 'Check the dates line up. A monthly and a weekly series do not share rows. On FRED’s graph page you can change the frequency to monthly.' },
      {
        say: 'Now the formulas that do the work, all in Calc. Label every column in row 1, and write the series ID and the date pulled in a note above it.',
        board: {
          title: 'Formulas in Calc',
          code: 'Index or level (CPIAUCSL):\n  =Data!B14/Data!B2-1\n\nA rate, such as UNRATE: use points\n  =Data!B14-Data!B2\n\nReal rate (exact):\n  =(1+rate)/(1+inflation)-1',
        },
      },
      {
        check: {
          ask: 'Which formula gives the year-over-year percent change of the value in B14 against the value in B2?',
          replies: ['=B14-B2/B2', '=(B14-B2)/B2', '=B14/B2', '=B2/B14-1'],
          right: 1,
          why: 'Subtract first, then divide: (B14 − B2) ÷ B2. Without the parentheses the spreadsheet divides first and gets the wrong answer. =B14/B2-1 gives the same result.',
        },
      },
      { say: 'Next, your personal index. Weights are your own monthly spending by category. Price changes come from BLS category indexes on FRED, such as rent.' },
      {
        say: 'Each category’s weight is its share of the budget. Your inflation is the weighted average of each category’s price change.',
        board: {
          title: 'Your own inflation',
          lines: [
            'Rent 45%, up 5%: 0.45 × 5 = 2.25',
            'Food 20%, up 3%: 0.20 × 3 = 0.60',
            'Transport 10%, up 8%: 0.10 × 8 = 0.80',
            'Other 25%, up 2%: 0.25 × 2 = 0.50',
            'Your inflation: 2.25 + 0.60 + 0.80 + 0.50 = 4.15%',
          ],
        },
      },
      {
        solve: {
          title: 'Your personal inflation',
          prompt: 'Rent is 40% of a budget and rose 6%. Food is 30% and rose 2%. Everything else is 30% and rose 3%. What is this person’s inflation rate, in percent? Two decimals.',
          answer: 3.9,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            'Multiply each weight by its price change: 0.40 × 6, 0.30 × 2, 0.30 × 3.',
            '2.4 + 0.6 + 0.9.',
          ],
          solution: '0.40 × 6 = 2.4. 0.30 × 2 = 0.6. 0.30 × 3 = 0.9. Sum = 3.9%. Rent rose most and weighs most, so it pulls this person’s inflation above the 2% and 3% of the other items.',
          after: 'Three point nine. The weights, not the headline, are why your inflation differs from the CPI.',
        },
      },
      { say: 'Your inflation will differ from the CPI, and that is fine. The CPI is an average of millions of households. You are one household.' },
      { pause: 'Questions on the tabs, the formulas or the personal index? Then the real-return check, which is the payoff.' },
      {
        solve: {
          title: 'Your real return',
          prompt: 'Your savings account pays 4.5% a year. Your own inflation is 4.15%. What is the exact real return, in percent? Use (1.045 ÷ 1.0415) − 1 and give two decimals.',
          answer: 0.34,
          tolerance: 0.03,
          unit: 'percent',
          hints: [
            'Divide 1.045 by 1.0415.',
            'That is 1.00336. Subtract 1 and write it as a percent.',
          ],
          solution: '1.045 ÷ 1.0415 = 1.00336. Subtract 1: 0.00336, so a real return of about 0.34%. Your money barely grows in buying power.',
          after: 'Zero point three four. That is the sort of sentence your dashboard exists to put in front of you.',
        },
      },
      { say: 'Notice the exact formula barely changed things: 4.5 minus 4.15 is 0.35, and the exact answer is 0.34. Close, as it should be at small rates.' },
      { say: 'Now the chart. One chart says one thing. Decide the message first, then draw it.' },
      {
        say: 'Let the chart title state its finding, with the unit and source in small print. Check the axis so the picture matches the change.',
        board: {
          title: 'Chart rules',
          lines: [
            'Title states the finding, not just the topic',
            'Label axes with units. Show dates.',
            'Same time window across charts',
            'Source line: FRED, series ID, date pulled',
          ],
        },
      },
      {
        check: {
          ask: 'Which chart title is best?',
          replies: ['Inflation', 'Chart 1', 'Prices rose 3.3% in a year while my savings paid 4.5% (CPIAUCSL, FRED)', 'CPI'],
          right: 2,
          why: 'It states the finding, gives the numbers and the source. A one-word title makes the reader work out what they are looking at.',
        },
      },
      {
        code: {
          title: 'Write the notes box',
          kind: 'write',
          prompt: 'Write the notes box for your Dashboard tab in 60 to 110 words: where the numbers came from (FRED and at least three series IDs), what each tab holds, how the data were obtained, and one limit of the data.',
          starter: 'Numbers are from the internet.',
          tests: [
            { name: 'Between 60 and 110 words', words: [60, 110] },
            { name: 'Names FRED as the source', uses: 'FRED' },
            { name: 'Names at least three series IDs', count: 'UNRATE|CPIAUCSL|FEDFUNDS|MORTGAGE30US|GDPC1|DGS10|PAYEMS', min: 3, flags: 'i' },
            { name: 'Says what the tabs hold', uses: 'Calc|formula', flags: 'i' },
            { name: 'Says how the data were obtained', uses: 'downloaded|pulled|retrieved', flags: 'i' },
            { name: 'States a limit of the data', uses: 'limit|revis|estimate|adjusted', flags: 'i' },
          ],
          hints: [
            'Start with "Source: all figures are from FRED" and name three series.',
            'Add which tab has the raw data and which the formulas, and end with one limit, such as revisions.',
          ],
          solution: 'Source: all figures are from FRED, the St. Louis Fed’s database, downloaded on the date shown in each cell note. CPIAUCSL gives prices, UNRATE the jobs rate and FEDFUNDS the Fed’s rate. The Data tab holds the raw downloads and I never edit it. The Calc tab holds every formula, including year-over-year change and my own inflation. The Dashboard tab shows the results. One limit: first estimates are revised, so recent months can change.',
          review: 'Look for the source, at least three series IDs, what each tab holds, how the data were got and an honest limit.',
          after: 'Anyone can now trace every number you show. That is what separates a dashboard from a collection of screenshots.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why the raw data tab is never edited by hand.',
          example: 'If I fix a number in the raw data I can never tell what was original. Keeping it untouched lets me redo any calculation and show where each number came from.',
        },
      },
      { say: 'Next time: check it and improve it. Even good work has errors, and you want to find them first.' },
    ],
    recap: [
      'Use three tabs: Data holds untouched downloads, Calc holds labeled formulas, Dashboard holds what you show.',
      'Year over year is (new − old) ÷ old, with the old value 12 rows back for monthly data. Match frequencies before comparing.',
      'Your own inflation is the weighted average of price changes across your spending, and the exact real return is (1 + rate) ÷ (1 + inflation) − 1.',
      'A chart carries a finding as its title, labeled units, one time window and a source line.',
    ],
    words: [
      { term: 'raw data', means: 'the numbers exactly as downloaded, before any calculation' },
      { term: 'personal price index', means: 'your own inflation rate, weighted by your own spending' },
      { term: 'weighted average', means: 'an average where bigger items count for more' },
      { term: 'frequency', means: 'how often a series is published: daily, weekly, monthly' },
      { term: 'source line', means: 'a note under a chart saying where the data came from' },
    ],
    homework: {
      deed: 'Build your dashboard sheet from real FRED data',
      how: '1. Make a Google Sheet or Excel file with tabs Data, Calc and Dashboard. 2. Download your five series from FRED and paste them into Data. 3. In Calc, compute year over year for each and write the series ID and date pulled above each column. 4. Compute your own inflation: weights from your spending (estimates are fine), each category’s price change from its CPI series on FRED (search rent, food at home, gasoline). For rates such as UNRATE use the change in points, not percent. 5. On Dashboard, add one chart with a title that states its finding, and a notes box of sources. Stop at 45 minutes; finish next time if needed.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'econ102-15',
    title: 'Check and improve your dashboard',
    minutes: 14,
    goals: [
      'Audit a sheet for units, dates, adjustment, formulas and sense',
      'Find an off-by-one error and measure its size',
      'Use a reader’s reaction to improve the page',
    ],
    steps: [
      {
        say: 'A dashboard is worth keeping only if you can trust it. Today you audit your own work, as a careful analyst checks a number before it leaves.',
        board: {
          title: 'ECON 102 · Your project: Check it',
          lines: [
            'The five checks',
            'Compare with the agency’s own figure',
            'Ask someone else to read it',
            'Fix errors first, then clarity, then extras',
          ],
        },
      },
      {
        say: 'Run these five checks on every number. Most errors in real spreadsheets fall into one of them.',
        board: {
          title: 'The five checks',
          lines: [
            'Units: percent, index, dollars, thousands?',
            'Dates: do the numbers share the same month?',
            'Adjustment: all seasonally adjusted, or all not?',
            'Formulas: the right cells, the right row?',
            'Sense: does it match what the agency published?',
          ],
        },
      },
      { say: 'The last check is the strongest. The BLS publishes its own 12-month figure. Unadjusted CPIAUCNS matches it; adjusted CPIAUCSL can differ by a tenth.' },
      {
        lab: {
          title: 'Four flawed sheets',
          at: 0,
          intro: 'Come to the demonstration table. I have four sheets from other students, each with one flaw. Find what is wrong with each.',
          steps: [
            {
              do: 'Read sheet one',
              ask: 'Sheet one shows CPI inflation of 330%. The BLS says 3.3%. What is the likely slip?',
              replies: ['Inflation really jumped', 'It multiplied by 100 and then formatted as a percent', 'The BLS is wrong'],
              right: 1,
              why: 'A change of 0.033 formatted as a percent shows 3.3%. Multiplying by 100 first and then formatting gives 330%. Units slip.',
            },
            {
              do: 'Read sheet two',
              ask: 'Sheet two puts March jobs data beside February prices. What is the flaw?',
              replies: ['The dates do not match', 'Jobs should never sit beside prices', 'The sheet is too long'],
              right: 0,
              why: 'Each row should be one month for every series. Mixed dates make a comparison meaningless, even though each number is right.',
            },
            { do: 'Read sheet three', see: 'Sheet three compares an unadjusted jobs series with an adjusted price series. December hiring makes the jobs line leap, which looks like news and is only the season.' },
            {
              do: 'Read sheet four',
              ask: 'Sheet four’s unemployment chart axis runs 3.7 to 4.2, so a 0.3-point rise looks like a cliff. What is the flaw?',
              replies: ['The axis exaggerates a small change', 'The data are wrong', 'It should be a pie chart'],
              right: 0,
              why: 'The picture misleads even though the data are right. Widen the axis or say how small the change is.',
            },
          ],
          record: 'In your own words: which of these four flaws could be hiding in your own sheet?',
          after: 'None of these needed advanced math. Careful looking caught every one. That is the whole skill.',
        },
      },
      { say: 'In real work a second person often catches these. A good analyst asks, "Would I put my name on this number?" before sending it.' },
      {
        solve: {
          title: 'Size an off-by-one error',
          prompt: 'The right year-over-year formula uses row 2 (295.0) and row 14 (304.7). A sheet wrongly uses row 3 (296.1). By how many percentage points is its answer too low? Two decimals.',
          answer: 0.38,
          tolerance: 0.02,
          unit: 'percentage points',
          hints: [
            'Right: 304.7 ÷ 295.0 − 1 = 3.29%. Wrong: 304.7 ÷ 296.1 − 1.',
            'Wrong answer is about 2.90%. Subtract it from the right one.',
          ],
          solution: 'Right: 304.7 ÷ 295.0 − 1 = 3.288%. Wrong: 304.7 ÷ 296.1 − 1 = 2.904%. Difference = 0.384, about 0.38 percentage points too low. One row off changed the answer by more than a tenth of the inflation rate.',
          after: 'Zero point three eight. One row off, and a 3.3 percent year looks like 2.9.',
        },
      },
      { say: 'Off-by-one errors are the most common spreadsheet slip. A 12-month change needs the row exactly twelve back. Count it, then test it.' },
      {
        check: {
          ask: 'Your sheet shows year-over-year CPI of 3.9%. The BLS’s published 12-month change is 3.3%. What should you do first?',
          replies: ['Trust your sheet, it is newer', 'Check the cells, dates and series: something is off', 'Delete the BLS number', 'Round both to 4%'],
          right: 1,
          why: 'A 0.6-point gap is far more than rounding. Find the cause: wrong rows, a different index or the wrong month. Never publish a number that disagrees with the source without knowing why.',
        },
      },
      { say: 'A gap of a few tenths is easy to miss by eye. That is why you compare against the published number instead of trusting a glance.' },
      { pause: 'Questions on the five checks or the errors in the sheets? Next, a second pair of eyes.' },
      { say: 'You cannot see your own blind spots. Hand your page to one person and watch them read it. Do not explain it first.' },
      {
        say: 'Ask three questions, then be quiet and write down the answers. Do not defend the page. Every confusion you hear is a place to improve.',
        board: {
          title: 'Asking a reader',
          lines: [
            'What do you think this page says?',
            'What is confusing?',
            'What would you want added?',
            'Then listen. Do not defend.',
          ],
        },
      },
      {
        say: 'Improve in order: fix errors, then confusion, then add extras. Last, give every number a note: source, ID, date pulled, adjustment.',
        board: {
          title: 'The notes box',
          lines: [
            'Series name and ID',
            'Units and how often published',
            'Seasonally adjusted or not',
            'Date pulled',
          ],
        },
      },
      {
        check: {
          ask: 'After the audit you have an error, a confusing chart title and an idea for a sixth indicator. In what order do you work?',
          replies: ['Sixth indicator, title, error', 'Title, sixth indicator, error', 'Error, title, sixth indicator', 'Sixth indicator, error, title'],
          right: 2,
          why: 'Wrong numbers come first, since they undermine everything else. Then clarity. Extras last, if at all. Five clear, correct indicators beat six cluttered ones.',
        },
      },
      { say: 'A smaller page that is right beats a bigger one that might be wrong. You can always add later.' },
      { say: 'One more honesty check. Did you choose indicators that fit the question, or ones that agree with what you hoped? Keep the ones that disagree with you.' },
      {
        code: {
          title: 'Write your audit note',
          kind: 'write',
          prompt: 'Write an audit note of 60 to 120 words, four to nine sentences: three checks you ran, an error or weakness you found, and what you changed. Use details from your own sheet or invent plausible ones.',
          starter: 'I checked it. It was fine.',
          tests: [
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Mentions comparing with a published figure', uses: 'BLS|published|agency', flags: 'i' },
            { name: 'Names something found', uses: 'found|error|mistake|weak|wrong', flags: 'i' },
            { name: 'Says what changed', uses: 'fixed|changed|corrected|added|rewrote', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
          ],
          hints: [
            'Name three checks: the published figure, the dates and adjustment, and a reader.',
            'Then say what you found wrong and what you did about it.',
          ],
          solution: 'I ran three checks. First, I compared my year-over-year CPI with the BLS published 12-month change, and they matched at 3.3 percent. Second, I checked that every series was seasonally adjusted and that the dates lined up by month. Third, I asked a friend to read the page. I found one error: my mortgage column used weekly data in a monthly row. I fixed it by changing the frequency on FRED to monthly. My friend found the chart title unclear, so I rewrote it to state the finding.',
          review: 'Look for three real checks, one honest finding and one concrete change.',
          after: 'That note shows your work. Employers trust people who report their own errors.',
        },
      },
      {
        explain: {
          ask: 'Explain why comparing your number with the agency’s published figure is the strongest check.',
          look: ['published', 'match', 'BLS', 'error', 'rounding', 'trust'],
          model: 'The agency’s own figure is an independent answer to the same question. If mine matches within rounding, my formula and rows are probably right. If not, something is wrong and I find it before sharing.',
        },
      },
      { say: 'Next time: finish it, show it, and learn to put it on a résumé without exaggerating.' },
    ],
    recap: [
      'Run five checks on every number: units, dates, adjustment, formulas and sense against the agency’s own figure.',
      'Off-by-one rows are the commonest spreadsheet error. One row off moved a 3.29% rate to 2.90%.',
      'Ask one reader what the page says and what confuses them, listen without defending, then fix errors first, clarity second and extras last.',
      'Keep indicators that disagree with what you hoped, and give every number a note of source, ID, adjustment and date.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of work for errors' },
      { term: 'off-by-one error', means: 'using the neighboring row or cell by mistake' },
      { term: 'reasonableness check', means: 'comparing a result with a known figure to see if it makes sense' },
      { term: 'peer review', means: 'asking someone else to read and criticize your work' },
      { term: 'confirmation bias', means: 'favoring evidence that agrees with what you already believe' },
    ],
    homework: {
      deed: 'Audit your dashboard and have one person read it',
      how: '1. Compare your year-over-year CPI with the BLS’s published 12-month change for the same month; they should match within rounding if you use unadjusted CPIAUCNS, and within about a tenth if you use CPIAUCSL. 2. Check units, that every row is one month for every series, and that adjustment is the same throughout. 3. Reread each formula and count rows. 4. Hand the page to one person and ask the three questions without explaining; write down what they say. 5. Fix errors first, then clarity, and add the notes box. Save a note of what you changed.',
      link: 'https://www.bls.gov/cpi/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'econ102-16',
    title: 'Finish it, show it and name it',
    minutes: 14,
    goals: [
      'Finish the page with a short briefing and share it safely',
      'Write a true résumé bullet about the project',
      'Tell its story in thirty seconds and plan what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish. A project nobody sees is only half done. You will write the briefing, share it safely and learn to say what you did.',
        board: {
          title: 'ECON 102 · Your project: Finish it',
          lines: [
            'The finished page and its briefing',
            'Sharing without giving away private details',
            'A résumé bullet that is true',
            'The thirty-second story, and what to learn next',
          ],
        },
      },
      {
        say: 'Here is what a finished page holds. It should fit on one screen and read in a minute.',
        board: {
          title: 'The finished page',
          lines: [
            'A title that states the main finding',
            'Five indicators, each with its date',
            'One honest chart',
            'Your own inflation and your real return',
            'A five-line briefing and a notes box',
          ],
        },
      },
      { say: 'The briefing is five lines. What changed. What stayed the same. What it means for you. One thing you will do or watch. When you will look again.' },
      {
        check: {
          ask: 'Which is the best "one thing I will watch" line for a dashboard?',
          replies: ['I will watch the economy', 'I will watch whether my savings rate beats my own inflation for the next three months', 'I will worry about prices', 'I will watch everything'],
          right: 1,
          why: 'It names a number, a comparison and a time. That makes it checkable next month. "The economy" is too big to watch.',
        },
      },
      {
        say: 'Before you share, remove what is private: exact rent, pay, balances. Show percentages. Share a PDF or a view-only link, never the editable sheet.',
        board: {
          title: 'Sharing safely',
          lines: [
            'Remove exact rent, pay, balances, account numbers',
            'Percentages and rounded figures are enough',
            'Share a PDF or a view-only link',
            'Never share your login or the editable file',
          ],
        },
      },
      {
        check: {
          ask: 'Which version is safest to put in a portfolio?',
          replies: ['The sheet with your real pay and rent', 'A PDF with weights as percentages and no exact amounts', 'An editable link anyone can change', 'A screenshot showing your bank balance'],
          right: 1,
          why: 'Percentages and rounded numbers show the method without exposing your money. A PDF is a fixed copy, and you control who gets it.',
        },
      },
      { say: 'Your name is on this page, so share only what you would be glad to have read aloud. Pay and rent stay home.' },
      { pause: 'Questions on the briefing or on sharing? Next, how to put the project on a résumé.' },
      { say: 'A résumé bullet has a strong verb, what you built and with what, and a real number. Keep it true. If you built it for yourself, say so.' },
      {
        say: 'Never inflate. Do not say you "analyzed the economy" or "advised clients". Say what you really did, with the tools you really used.',
        board: {
          title: 'A true résumé bullet',
          lines: [
            'Verb: Built · Tracked · Compiled · Analyzed',
            'Object: a monthly dashboard of five indicators',
            'Tools: FRED, Google Sheets',
            'A number: five series, 12 months, one briefing',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 15 to 40 words about your dashboard. Start with a strong verb, say what you built and in what tool, and include a number. It must be true of your own project.',
          starter: 'Did a project about the economy.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with a strong verb', uses: '^\\s*[•\\-–]?\\s*(Built|Created|Designed|Developed|Tracked|Compiled|Analyzed|Produced|Maintained)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d|\\b(five|three|four|six|seven|twelve)\\b', flags: 'i' },
            { name: 'Names a tool: FRED, Sheets or Excel', uses: 'FRED|Sheets|Excel' },
            { name: 'Avoids weak phrases', lacks: '\\b(helped|worked on|responsible for|did)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with Built or Tracked, then say what: a monthly dashboard of five indicators.',
            'Add the tools, FRED and Google Sheets, and a number such as five series.',
          ],
          solution: 'Built a monthly dashboard of five official economic indicators from FRED in Google Sheets, adding my own inflation rate and a written briefing to compare my savings against prices.',
          review: 'Look for a strong opening verb, what was built, the tools, a number, and nothing that overstates what the project was.',
          after: 'That bullet is honest and specific. An interviewer will ask about it, and you will be able to answer.',
        },
      },
      { say: 'If you keep the dashboard going, update the bullet. Twelve months of monthly updates is a stronger line than a first draft.' },
      { say: 'In an interview, "tell me about a project" gets thirty seconds: the question, what you built, what you found and what you would do next.' },
      {
        say: 'Say it aloud once, now, before you need it. Out loud you will find the sentence that trips you, and a trip is easy to fix.',
        board: {
          title: 'The thirty-second story',
          lines: [
            'Question: was my cash keeping up with prices?',
            'Built: a dashboard of five official indicators',
            'Found: my real return was barely above zero',
            'Next: update monthly, and compare accounts',
          ],
        },
      },
      {
        say: 'Where next? ECON 202 builds the models behind these indicators, ECON 101 and 201 cover micro, and ECON 301 teaches regression for testing claims.',
      },
      {
        check: {
          ask: 'A dashboard shows your real savings return at 0.34% a month ago and 0.30% now. What is the honest one-line briefing?',
          replies: ['Savings are collapsing', 'My real return stayed near zero: about 0.3% a year', 'Inflation will fall next year', 'My account is the best available'],
          right: 1,
          why: 'It says what the numbers show and no more. Two readings 0.04 points apart are a hold, not a collapse, and the data say nothing about next year.',
        },
      },
      {
        explain: {
          ask: 'Tell the story of your dashboard in four sentences: the question, what you built, what you found and what you will do next.',
          look: ['question', 'built', 'FRED', 'found', 'inflation', 'next'],
          model: 'I wanted to know whether my savings keep up with prices. I built a dashboard in Google Sheets with five FRED series and my own inflation. I found my real return was close to zero. Next I will update it monthly and look at accounts that pay more.',
        },
      },
      { say: 'You began this class reading headlines about GDP and rates. Now you can pull the numbers, check them and say what they mean for a decision.' },
    ],
    recap: [
      'A finished page has a finding title, five dated indicators, an honest chart, your inflation and real return, a briefing and a notes box.',
      'Share safely: take out exact pay, rent and balances, use percentages, and send a PDF or view-only link.',
      'A true résumé bullet has a strong verb, what you built, the tools and a number, and never claims more than you did.',
      'Tell the project in thirty seconds: the question, what you built, what you found and what you will do next. Then keep learning: ECON 202 and ECON 301.',
    ],
    words: [
      { term: 'briefing', means: 'a short summary giving the main finding and what to do about it' },
      { term: 'portfolio', means: 'a collection of your work to show to others' },
      { term: 'view-only link', means: 'a shared link that lets people read a file but not change it' },
      { term: 'résumé bullet', means: 'one short line on a résumé describing something you did' },
      { term: 'regression', means: 'a statistical method for finding the relationship between measured things' },
    ],
    homework: {
      deed: 'Finish, share and describe your dashboard',
      how: '1. Write a five-line briefing on your page: what changed, what stayed, what it means for you, one thing you will watch, and your next update date. 2. Remove exact rent, pay and balances; show percentages. 3. Export a PDF or make a view-only link and show it to one person. 4. Write your résumé bullet and keep it. 5. Say your thirty-second story aloud once. 6. Put your next monthly update on your calendar.',
      link: 'https://fred.stlouisfed.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Consumption is 500, investment 120, government purchases 160, exports 90 and imports 110 (billions of dollars). What is GDP?',
    replies: ['740', '760', '780', '870'],
    right: 1,
    why: 'Net exports are 90 − 110 = −20. GDP = 500 + 120 + 160 − 20 = 760. Leaving out net exports gives 780; counting exports but forgetting to subtract imports gives 870.',
  },
  {
    ask: 'Nominal GDP grew 7% this year while the price level rose 4%. About how much did real GDP grow?',
    replies: ['About 3%', 'About 11%', 'About 4%', 'About 7%'],
    right: 0,
    why: 'Real growth is nominal growth minus the part due to prices, about 7% − 4% = 3%. (Exactly, 1.07 ÷ 1.04 − 1 is 2.9%.) Real GDP is the measure of output.',
  },
  {
    ask: 'A town has 700 employed, 50 unemployed and 250 adults not in the labor force. What is the unemployment rate?',
    replies: ['5.0%', '7.1%', '6.7%', '25%'],
    right: 2,
    why: 'The labor force is 700 + 50 = 750. The rate is 50 ÷ 750 = 6.7%. Dividing by all 1,000 adults gives 5%; dividing by only the employed gives 7.1%.',
  },
  {
    ask: 'The CPI was 200 last year and is 208 this year. What is the inflation rate?',
    replies: ['8%', '0.4%', '2%', '4%'],
    right: 3,
    why: 'Inflation is the change over the starting index: (208 − 200) ÷ 200 = 8 ÷ 200 = 4%. The 8 is the change in points, not in percent.',
  },
  {
    ask: 'A loan carries a nominal interest rate of 7% while inflation is 3%. About what is the real interest rate?',
    replies: ['10%', '4%', '3%', '7%'],
    right: 1,
    why: 'Real rate ≈ nominal − inflation = 7% − 3% = 4%. The lender is repaid in dollars worth about 3% less each year, so the real cost to the borrower is smaller.',
  },
  {
    ask: 'A big stimulus and low rates push total spending above what factories can make, and prices rise across the economy. This is mainly:',
    replies: ['Demand-pull inflation', 'Cost-push inflation', 'Deflation', 'Disinflation'],
    right: 0,
    why: 'Too much spending chasing limited output is demand-pull. Cost-push would start from a supply shock such as an oil price spike.',
  },
  {
    ask: 'Inflation is well above the Fed’s 2% aim and unemployment is low. What is the Fed most likely to do?',
    replies: ['Cut rates sharply', 'Leave rates at zero forever', 'Raise rates to cool spending', 'Raise taxes by itself'],
    right: 2,
    why: 'Higher rates make borrowing dearer, so spending and demand cool and inflation eases. The Fed cannot change taxes; that is Congress’s job.',
  },
  {
    ask: 'A bond pays $40 a year forever. The market interest rate is 8%. Using price ≈ payment ÷ rate, what is it worth?',
    replies: ['$320', '$3,200', '$40', '$500'],
    right: 3,
    why: '$40 ÷ 0.08 = $500. If the market rate rose to 10%, it would be worth only $400: bond prices move opposite to interest rates.',
  },
  {
    ask: 'A government owes 10,000. This year it spends 3,000 and collects 2,600. Ignoring other changes, what does it owe at year end?',
    replies: ['10,400', '10,000', '12,600', '9,600'],
    right: 0,
    why: 'The deficit is 3,000 − 2,600 = 400, and it is borrowed, so the debt grows to 10,400. A deficit always adds to the debt; only a surplus reduces it.',
  },
  {
    ask: 'People spend 90 cents of every extra dollar of income. A new project adds $5 billion of spending. What is the total change in spending?',
    replies: ['$5 billion', '$50 billion', '$45 billion', '$9 billion'],
    right: 1,
    why: 'The multiplier is 1 ÷ (1 − 0.9) = 10, so the total is 10 × $5 billion = $50 billion. Real-world multipliers are smaller, but the logic is this.',
  },
  {
    ask: 'Nominal GDP is 2,310 and real GDP, in base-year prices, is 2,200. What is the GDP deflator?',
    replies: ['95', '105', '110', '210'],
    right: 1,
    why: 'Deflator = nominal ÷ real × 100 = 2,310 ÷ 2,200 × 100 = 105. Prices of output are 5% above the base year.',
  },
  {
    ask: 'Real GDP grows 0.5% in one quarter. About what is that at an annual rate, as the Bureau of Economic Analysis reports it?',
    replies: ['0.5%', '1.0%', '2.0%', '5.0%'],
    right: 2,
    why: 'The annual rate compounds the quarter four times: 1.005^4 − 1 is about 2.02%. Reporting the quarter itself would be 0.5%.',
  },
  {
    ask: 'The unemployment rate falls from 5.0% to 4.5%. Which statement is exactly right?',
    replies: ['It fell 0.5 percentage point', 'It fell 0.5 percent', 'It fell 10 percentage points', 'It rose 0.5 percentage point'],
    right: 0,
    why: 'Subtract the two rates for percentage points: 0.5. As a percent change it fell 10%. Saying "0.5 percent" would be wrong either way.',
  },
  {
    ask: 'Your pay rises 3% while the CPI rises 5%. About how did your real wage change?',
    replies: ['+2%', '+8%', '−8%', '−2%'],
    right: 3,
    why: 'Real wage change is about pay growth minus inflation: 3 − 5 = −2%. More dollars, but each buys less.',
  },
  {
    ask: 'You show a friend a chart of a FRED series. Which note lets them find the same number?',
    replies: ['Series ID, units and the date pulled', 'My name only', 'The color of the line', 'A screenshot with no label'],
    right: 0,
    why: 'The ID names the series, the units say what the numbers mean, and the date covers later revisions. Without them nobody can check you.',
  },
  {
    ask: 'Debt is 600 and nominal GDP is 1,000. Next year debt rises 5% and nominal GDP rises 10%. What is the debt-to-GDP ratio then?',
    replies: ['60%', '63%', '57.3%', '55%'],
    right: 2,
    why: 'Debt 600 × 1.05 = 630. GDP 1,000 × 1.10 = 1,100. The ratio is 630 ÷ 1,100 = 57.3%, down from 60% even though debt grew.',
  },
  {
    ask: 'The average CPI-W for the third quarter was 200.0 last year and 206.0 this year. By Social Security’s method, what is the COLA?',
    replies: ['2.0%', '3.0%', '3.5%', '6.0%'],
    right: 1,
    why: 'Divide this year’s average by last year’s and subtract 1: 206.0 ÷ 200.0 = 1.03, so 3.0%.',
  },
  {
    ask: 'A business owes $100,000 on a variable-rate loan, interest only. The Fed raises rates and the loan rate rises 0.5 percentage point. How much more interest a year?',
    replies: ['$50', '$5,000', '$250', '$500'],
    right: 3,
    why: 'Extra interest = balance × change in rate = 100,000 × 0.005 = $500 a year.',
  },
  {
    ask: 'A speaker says the debt doubled in ten years. It did in dollars, but debt-to-GDP rose from 60% to 70%. What is the fairest rating?',
    replies: ['True, with nothing to add', 'Needs context: true in dollars, but the share of GDP rose far less', 'False, because GDP also grew', 'Meaningless, because debt never matters'],
    right: 1,
    why: 'The dollar figure is right but unframed. The ratio rose only 10 points, so the claim needs context rather than a flat true or false.',
  },
  {
    ask: 'Your dashboard shows CPI inflation of 330%. The BLS published 3.3%. What is the most likely cause?',
    replies: ['Inflation really jumped', 'The BLS has the wrong number', 'A formatting slip: multiplied by 100, then formatted as a percent', 'The series is seasonally adjusted'],
    right: 2,
    why: 'A 0.033 change formatted as a percent shows 3.3%. Multiplying by 100 first and then formatting gives 330%. When your number disagrees with the source, check units first.',
  },
];
