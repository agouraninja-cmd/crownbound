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
      deed: 'Read the latest jobs report and GDP release for real',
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
      deed: 'Look up the national debt and the latest deficit for real',
      how: 'Open the Treasury’s Debt to the Penny page and write down the total public debt outstanding. Then find the latest annual federal deficit and divide the debt by the latest GDP to estimate debt-to-GDP. Write two sentences: what the deficit adds each year, and why the ratio matters more than the raw number.',
      link: 'https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/',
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
];
