// ECON 202 — Intermediate Macroeconomics. Professor Priya Selvaratnam, the Curve
// Room, in the Goldmark Exchange (stations: the demonstration table, the supply
// and demand board; Lena the graduate assistant stands at the board). Four
// lessons and the final test; the shape is written at the top of ./index.js.
// Growth (the production function, the Solow model, ideas and institutions); the
// classical and Keynesian models (AD-AS, the Keynesian cross); money, inflation
// and policy (the quantity theory, Fisher, the Phillips curve, the Taylor rule);
// the open economy (real exchange rates, parity, net exports, the trilemma).
// American institutions as they are today. Numbers in worked examples are made up.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'econ202-1',
    title: 'Growth: why some economies get rich',
    minutes: 13,
    goals: [
      'Use the rule of 70 to see how growth rates compound',
      'Run the Solow model to a steady state and say what moves it',
      'Name the long-run drivers of income per person: ideas, skills and institutions',
    ],
    steps: [
      {
        say: 'Welcome back to the Curve Room. In ECON 102 you measured an economy. Today we ask why some economies keep getting richer, and some do not.',
        board: {
          title: 'ECON 202 · Lesson 1: Growth',
          lines: [
            'Growth rates and the rule of 70',
            'The production function',
            'The Solow model: saving, capital, steady state',
            'Ideas, skills and institutions',
          ],
        },
      },
      { say: 'Start with a gap. Two countries each produce $10,000 per person today. One grows 2% a year. The other grows 4%.' },
      { say: 'After 35 years the 2% country has doubled, to $20,000. The 4% country has nearly quadrupled, to about $39,000. Two points of growth, a huge gap.' },
      {
        say: 'There is a shortcut for this, and every economist carries it in her head.',
        board: {
          title: 'The rule of 70',
          lines: [
            'Years to double ≈ 70 ÷ growth rate (in percent)',
            '2% a year: 70 ÷ 2 = 35 years',
            '4% a year: 70 ÷ 4 = 17.5 years',
            'It comes from ln 2 ≈ 0.69, so it is a close estimate',
            'Small differences in growth compound into huge gaps',
          ],
        },
      },
      {
        solve: {
          title: 'Doubling time',
          prompt: 'A country’s output per person grows 3.5% a year. Use the rule of 70: about how many years until it doubles?',
          answer: 20,
          tolerance: 0.5,
          unit: 'years',
          hints: [
            'Rule of 70: years = 70 ÷ growth rate in percent.',
            '70 ÷ 3.5 is the same as 140 ÷ 7.',
          ],
          solution: '70 ÷ 3.5 = 20 years. (The exact answer is ln 2 ÷ ln 1.035 ≈ 20.1 years, so the rule is very close.)',
          after: 'Twenty years. The U.S. has grown close to 2% a year per person for over a century, so a typical American far out-earns a great-grandparent.',
        },
      },
      { say: 'Growth in the long run is mostly about output per worker, not the size of the population. So we model one worker and the tools she works with.' },
      {
        say: 'Economists write the economy’s recipe as a production function.',
        board: {
          title: 'The production function',
          lines: [
            'Y = A · K^α · L^(1−α)',
            'Y output · K capital (machines, buildings) · L labor',
            'A: technology, how well we combine them',
            'α ≈ 1/3 in the U.S.: capital earns about a third of income',
            'Per worker: y = A · k^α, with k = K ÷ L',
          ],
        },
      },
      { say: 'Because α is below one, each extra machine adds less than the last. A carpenter with two saws is better off. With ten saws, the tenth does nothing.' },
      {
        check: {
          ask: 'A farm has one tractor per worker. A second tractor raises output a lot. A tenth raises it barely. What is this?',
          replies: ['Diminishing returns to capital', 'Technological progress', 'Depreciation', 'Increasing returns to scale'],
          right: 0,
          why: 'More capital per worker always helps, but each extra unit helps less. That is why piling up machines alone cannot make an economy grow forever.',
        },
      },
      { say: 'Robert Solow turned this into a model of how a country’s capital grows. Each year people save part of output, and that saving becomes new machines.' },
      {
        say: 'Here is the model, per worker, with a toy production function so the numbers stay clean.',
        board: {
          title: 'The Solow model, per worker',
          lines: [
            'Output: y = √k  (a toy: α = 1/2, A = 1)',
            'Investment = s × y  (s = share of output saved)',
            'Depreciation = δ × k  (δ = share of capital that wears out)',
            'Change in k = s·y − δ·k',
            'k grows when investment beats depreciation',
          ],
        },
      },
      {
        lab: {
          title: 'Watch a country build capital',
          at: 0,
          intro: 'Come over to the demonstration table. The brass counters are capital per worker, k. We will run the model a year at a time: s = 0.3, δ = 0.1.',
          steps: [
            {
              do: 'Start with k = 1',
              see: 'Output y = √1 = 1. Investment is 0.3 × 1 = 0.3. Depreciation is 0.1 × 1 = 0.1. Capital grows by 0.2, to 1.2.',
            },
            {
              do: 'Jump to k = 4',
              ask: 'With k = 4, what is the change in capital this year?',
              replies: ['+0.2', '0', '−0.2'],
              right: 0,
              why: 'y = 2. Investment = 0.3 × 2 = 0.6. Depreciation = 0.1 × 4 = 0.4. Net +0.2. Still growing, but in percent it is much slower than at k = 1.',
            },
            {
              do: 'Jump to k = 9',
              ask: 'With k = 9, what happens to capital?',
              replies: ['It grows by 0.9', 'It stays at 9: investment equals depreciation', 'It shrinks by 0.9'],
              right: 1,
              why: 'y = 3. Investment = 0.9. Depreciation = 0.9. Net zero. Capital has stopped growing: this is the steady state.',
            },
            {
              do: 'Jump to k = 16',
              ask: 'A country starts with too much capital, k = 16. What happens?',
              replies: ['It keeps growing', 'It stays at 16', 'It shrinks back toward 9'],
              right: 2,
              why: 'y = 4. Investment = 1.2. Depreciation = 1.6. Net −0.4. Machines wear out faster than saving replaces them, so k falls toward 9.',
            },
          ],
          record: 'In your own words: why does capital per worker stop growing even though people keep saving?',
          after: 'Every path leads to 9. A country far below its steady state grows fast. One already there stops. That is the heart of the Solow model.',
        },
      },
      { say: 'At k = 9, saving exactly replaces what wears out, so capital and output per worker stop growing. Here is a way to find that point directly.' },
      {
        say: 'Set investment equal to depreciation and solve.',
        board: {
          title: 'The steady state',
          lines: [
            'Steady state: s·y = δ·k, so k stops changing',
            'With y = √k: s√k = δk, so √k = s ÷ δ',
            'So k* = (s ÷ δ)² and y* = s ÷ δ',
            'Our run: s = 0.3, δ = 0.1: k* = 9, y* = 3',
            'Far below k*: fast growth. At k*: none.',
          ],
        },
      },
      {
        solve: {
          title: 'A higher saving rate',
          prompt: 'Same toy economy, `y = √k` and δ = 0.1, but the saving rate is s = 0.4. What is the steady-state output per worker, y*?',
          answer: 4,
          hints: [
            'In this toy model y* = s ÷ δ.',
            '0.4 ÷ 0.1 = 4. (Then k* = 16.)',
          ],
          solution: 's√k = δk gives √k = s ÷ δ = 0.4 ÷ 0.1 = 4. So y* = 4 and k* = 16. Compare s = 0.3, where y* was 3.',
          after: 'A higher saving rate lifted y* from 3 to 4. But notice what it did not do: it did not make output grow forever.',
        },
      },
      {
        check: {
          ask: 'A country raises its saving rate and keeps it there. In the Solow model, what happens in the long run?',
          replies: ['Its growth rate rises for good', 'Output per worker falls, since people consume less', 'Output per worker settles at a higher level, and growth fades back', 'Nothing changes at all'],
          right: 2,
          why: 'More saving moves the steady state up. On the way there, growth is faster, but once it arrives growth stops (or returns to the technology rate). A level effect, not a growth-rate effect.',
        },
      },
      { say: 'So what keeps income per worker rising for a century? Technology: the A. Better ideas let the same workers and machines make more.' },
      { say: 'Ideas are special. When one person uses a recipe, everyone else still can. Paul Romer won a Nobel Prize for building growth models around that fact.' },
      {
        say: 'Put it together: what separates rich countries from poor ones?',
        board: {
          title: 'Why some countries are rich',
          lines: [
            'Physical capital: more machines (with diminishing returns)',
            'Human capital: schooling, health, skills',
            'Technology: ideas, and how well they are used',
            'Institutions: property rights, courts, stable rules',
            'Acemoglu, Johnson, Robinson: 2024 Nobel, on institutions',
          ],
        },
      },
      { say: 'Convergence: a poor country with good institutions can copy ideas and catch up. South Korea in 1960 was among the poorer countries. Today it is rich.' },
      {
        check: {
          ask: 'Two countries share the same s, δ and technology. One has k = 1, the other k = 4 (steady state 9). Whose k grows faster in percent?',
          replies: ['k = 4: richer countries grow faster', 'k = 1: it is further below its steady state', 'The same, since s and δ are equal', 'Neither: both are at the steady state'],
          right: 1,
          why: 'At k = 1 capital grows by 0.2, which is 20%. At k = 4 it also grows by 0.2, which is only 5%. Poorer means faster, when the fundamentals match. That is conditional convergence.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “To get rich, a country just needs to save and build more factories.” What does the Solow model say back?',
          look: ['diminishing', 'steady state', 'technology', 'ideas'],
          model: 'More saving and capital help, but with diminishing returns. A country reaches a steady state where growth stops. Lasting growth comes from technology and ideas, plus skills and institutions that put them to use.',
        },
      },
      { say: 'Next time we ask what happens when an economy stumbles: two big models of recessions, and the fight between them.' },
    ],
    recap: [
      'Growth compounds. Years to double ≈ 70 ÷ the growth rate in percent, so two points of growth is a huge gap over decades.',
      'In the Solow model saving builds capital, but diminishing returns bring a steady state where s·y = δ·k and growth stops.',
      'A higher saving rate raises the level of income once. Lasting growth in income per worker comes from technology.',
      'Skills and institutions decide how well a country uses its capital and ideas, and whether poor countries catch up.',
    ],
    words: [
      { term: 'rule of 70', means: 'years to double ≈ 70 ÷ the growth rate in percent' },
      { term: 'production function', means: 'the recipe linking output to capital, labor and technology' },
      { term: 'diminishing returns', means: 'each extra unit of capital adds less output than the last' },
      { term: 'steady state', means: 'where investment equals depreciation, so capital per worker stops changing' },
      { term: 'depreciation', means: 'the part of the capital stock that wears out each year' },
      { term: 'human capital', means: 'the skills and health people carry into work' },
      { term: 'convergence', means: 'the tendency of poorer countries to grow faster and catch up' },
      { term: 'institutions', means: 'the rules and organizations, such as courts and property rights, that shape incentives' },
    ],
    homework: {
      deed: 'Find the U.S. growth rate over 25 years and its doubling time',
      how: 'On FRED, search “Real GDP per capita” (series A939RX0Q048SBEA). Note the value now and 25 years ago. Growth per year ≈ ((now ÷ then)^(1/25) − 1) × 100. Divide 70 by that to get the doubling time. Write three lines.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'econ202-2',
    title: 'The classical and Keynesian models',
    minutes: 13,
    goals: [
      'Say what each school predicts for a recession, and why they differ',
      'Use aggregate demand and supply to trace a demand shock and a supply shock',
      'Solve a simple Keynesian cross for output and for the spending needed to close a gap',
    ],
    steps: [
      {
        say: 'Last time we asked why economies grow. Today: why they sometimes stall, and the two big answers economists give.',
        board: {
          title: 'ECON 202 · Lesson 2: Two Models',
          lines: [
            'Potential output and the gap',
            'The classical view: prices adjust',
            'The Keynesian view: prices stick',
            'AD–AS and the Keynesian cross',
          ],
        },
      },
      { say: 'In 2009 millions of Americans wanted work and could not find it, and factories ran below capacity. Why did the economy not just fix itself?' },
      {
        say: 'First, a benchmark: potential output, Y*. It is what the economy makes when everyone who wants work has it and capital is used normally.',
        board: {
          title: 'Aggregate demand and supply',
          lines: [
            'Price level up the side, real GDP along the bottom',
            'AD: total spending, falls as the price level rises',
            'SRAS: in the short run firms supply more if prices rise',
            'LRAS: vertical at potential output Y*',
            'Gap = Y − Y*; negative means output is below potential',
          ],
        },
      },
      { say: 'The classical view: wages and prices adjust quickly. If workers sit idle, wages fall, costs fall, and firms hire again. The economy heals itself.' },
      { say: 'Classical economists also hold that money is neutral. Double the money supply and, in the long run, prices double and real output stays put.' },
      { say: 'John Maynard Keynes wrote in the Great Depression, when at worst about one U.S. worker in four had no job. Waiting for wages to fall took too long.' },
      { say: 'His reason: wages and prices are sticky. Contracts and fear of conflict keep wages from falling fast. So spending decides output for a while.' },
      {
        say: 'Here they are side by side.',
        board: {
          title: 'Classical vs. Keynesian',
          lines: [
            'Classical: flexible prices; output returns to Y* by itself',
            'Keynesian: sticky prices; output can stay below Y* for years',
            'Classical: money is neutral; policy cannot help',
            'Keynesian: demand drives output; policy can help',
            'Most economists: sticky short run, classical long run',
          ],
        },
      },
      {
        check: {
          ask: 'Two economists in a slump. A says, “Wages will fall and hiring will return on its own.” B says, “Wages are stuck, so spending must rise.” Who is who?',
          replies: ['A is Keynesian; B is classical', 'Both are classical', 'A is classical; B is Keynesian', 'Both are Keynesian'],
          right: 2,
          why: 'A trusts flexible wages to heal the market: classical. B says stuck wages leave output below potential until demand rises: Keynesian.',
        },
      },
      {
        lab: {
          title: 'Shocks on the AD–AS board',
          at: 1,
          intro: 'Come over to the supply and demand board. Lena has the curves up. We will hit the economy with two kinds of shock and watch what moves.',
          steps: [
            {
              do: 'Shift AD left: households cut spending',
              see: 'The AD line slides left. Along the short-run supply line, output falls below Y* and the price level dips a little. Unemployment rises.',
            },
            {
              do: 'Wait, with sticky wages',
              ask: 'Wages are sticky. What happens to output in the short run?',
              replies: ['It stays below Y*', 'It is back at Y* within weeks', 'It rises above Y*'],
              right: 0,
              why: 'Sticky wages mean costs do not fall, so the short-run supply line does not move. Output stays low until demand recovers or wages slowly adjust.',
            },
            {
              do: 'Wait, with flexible wages (classical)',
              see: 'Idle workers bid wages down. Costs fall, the short-run supply line shifts right, and the economy slides down the AD line back to Y*, at a lower price level.',
            },
            {
              do: 'Reset, then raise the price of oil',
              ask: 'Oil prices jump, raising firms’ costs. Which way does the short-run supply line move, and what happens to output and prices?',
              replies: ['Right: output rises, prices fall', 'Left: output falls, prices fall', 'Left: output falls, prices rise'],
              right: 2,
              why: 'Higher costs mean firms supply less at every price. Output falls while prices rise: stagflation, as in the 1970s after the 1973 oil embargo.',
            },
            {
              do: 'Ask Lena about boosting demand',
              ask: 'In the oil shock, policymakers boost demand to restore output. What is the cost?',
              replies: ['The price level goes higher still', 'It fixes both problems', 'It lowers prices'],
              right: 0,
              why: 'Demand policy moves the AD line right: output recovers, but along a supply line that is already shifted left, so prices rise more. A supply shock forces a hard choice.',
            },
          ],
          record: 'In your own words: why is a supply shock harder to fight than a demand shock?',
          after: 'A demand shock moves output and prices in the same direction. A supply shock moves them in opposite directions. That is why 1970s policy was so hard.',
        },
      },
      { say: 'Now give the Keynesian view some numbers. Spending is C + I + G, and people spend a share of what they keep: C = 200 + 0.8(Y − T).' },
      {
        say: 'Output equals spending in equilibrium. Here is the algebra.',
        board: {
          title: 'The Keynesian cross',
          lines: [
            'Y = C + I + G;  C = 200 + 0.8(Y − T)',
            'I = 300, G = 400, T = 400',
            'Y = 200 + 0.8Y − 320 + 300 + 400 = 580 + 0.8Y',
            '0.2Y = 580, so Y = 2,900',
            'Multiplier = 1 ÷ (1 − 0.8) = 5',
          ],
        },
      },
      { say: 'Suppose potential output is 3,000. This economy sits at 2,900, a gap of 100. With sticky prices, the market does not close it quickly.' },
      {
        solve: {
          title: 'A shock to investment',
          prompt: 'Same economy: `C = 200 + 0.8(Y − T)`, T = 400, G = 400. Firms get gloomy and cut investment from 300 to 250. What is the new equilibrium Y?',
          answer: 2650,
          hints: [
            'Y = 200 + 0.8Y − 320 + 250 + 400 = 530 + 0.8Y.',
            '0.2Y = 530, so Y = 2,650. (Investment fell 50; the multiplier is 5.)',
          ],
          solution: 'Y = 200 + 0.8(Y − 400) + 250 + 400 = 530 + 0.8Y. So 0.2Y = 530 and Y = 2,650. A $50 fall in investment cut output by 250, five times as much.',
          after: 'The multiplier works downward too. A small drop in confidence can shrink output a lot.',
        },
      },
      {
        solve: {
          title: 'Closing the gap with spending',
          prompt: 'Now Y = 2,650 and potential output is Y* = 3,000. By how much must the government raise G to reach Y*? (MPC = 0.8.)',
          answer: 70,
          hints: [
            'The gap is 3,000 − 2,650 = 350.',
            'The multiplier is 5, so ΔG = 350 ÷ 5.',
          ],
          solution: 'Gap = 350. Multiplier = 1 ÷ (1 − 0.8) = 5. ΔG = 350 ÷ 5 = 70. Check: G = 470 gives Y = 200 + 0.8(Y − 400) + 250 + 470 = 600 + 0.8Y, so Y = 3,000.',
          after: 'Seventy. That is the Keynesian case in one number: a modest push can close a large gap while prices are stuck.',
        },
      },
      {
        check: {
          ask: 'In this economy (MPC 0.8), a rise in G of 20 closes a gap of 100. How big a tax cut closes the same gap?',
          replies: ['20', '25', '100', '16'],
          right: 1,
          why: 'People save part of a tax cut first, so the tax multiplier is 0.8 ÷ 0.2 = 4, smaller than 5. A cut of 25 gives 4 × 25 = 100.',
        },
      },
      { say: 'Who was right? Most economists blend them: sticky prices for a year or two, classical later. Keynes quipped, “In the long run we are all dead.”' },
      { say: 'Stimulus has limits too: laws take months, and borrowing can crowd out private investment. The Keynesian case is strongest when the slump is deep.' },
      {
        check: {
          ask: 'The central bank doubles the money supply. What does the classical model predict for the long run?',
          replies: ['Real output doubles', 'Unemployment disappears', 'Real output falls', 'Prices roughly double and real output is unchanged'],
          right: 3,
          why: 'Neutrality: in the long run money changes the price level, not real output. Even Keynesians accept this for the long run. They think the short run can differ.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why an economy might stay below potential output for years if wages and prices are sticky.',
          look: ['sticky', 'demand', 'wages', 'spending'],
          model: 'If wages and prices do not fall quickly, firms keep costs and prices high while demand is weak. Output stays below potential and workers stay idle until spending recovers or wages slowly adjust.',
        },
      },
      { say: 'Next time: money, inflation, and how the central bank sets its rate.' },
    ],
    recap: [
      'Potential output Y* is what the economy makes at normal full employment. The gap Y − Y* is negative in a slump.',
      'Classical: flexible prices return the economy to Y*, and money is neutral. Keynesian: sticky prices let output stay low, so demand policy can help.',
      'A demand shock moves output and prices together. A supply shock, such as an oil spike, moves them opposite ways: stagflation.',
      'The spending multiplier is 1 ÷ (1 − MPC); a tax cut’s is smaller. Most economists use Keynes for the short run and classical for the long run.',
    ],
    words: [
      { term: 'potential output', means: 'the real GDP the economy makes at normal full employment (Y*)' },
      { term: 'output gap', means: 'actual output minus potential, often as a percent of potential' },
      { term: 'sticky prices', means: 'wages and prices that adjust slowly, which keeps output off its potential' },
      { term: 'aggregate demand', means: 'total spending on the economy’s output at each price level' },
      { term: 'stagflation', means: 'stagnant output and rising prices together, usually after a supply shock' },
      { term: 'neutrality of money', means: 'the long-run idea that money changes prices but not real output' },
      { term: 'Keynesian cross', means: 'the model where output settles where it equals planned spending' },
    ],
    homework: {
      deed: 'Find the U.S. output gap for the last quarter on FRED',
      how: 'On FRED graph GDPC1 (real GDP) and GDPPOT (the CBO’s estimate of potential). Compute (GDPC1 − GDPPOT) ÷ GDPPOT × 100 for the latest quarter. Then find the quarter of the biggest negative gap since 2000. Write three lines about what you see.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'econ202-3',
    title: 'Money, inflation and monetary policy',
    minutes: 14,
    goals: [
      'Use the quantity theory and the Fisher equation to link money, inflation and interest rates',
      'Explain why expectations break the Phillips curve trade-off',
      'Compute a rate from the Taylor rule and say what it implies',
    ],
    steps: [
      {
        say: 'You have met the Fed and the CPI. Now the harder question: what causes inflation, and what can a central bank really do about it?',
        board: {
          title: 'ECON 202 · Lesson 3: Money and Prices',
          lines: [
            'MV = PY: the quantity theory',
            'Nominal and real rates: the Fisher equation',
            'Expectations and the Phillips curve',
            'The Taylor rule: how the Fed sets its rate',
          ],
        },
      },
      { say: 'Picture an island with 100 coins. Each coin changes hands 5 times a year buying fruit, so spending is 500. If it grows 500 fruit, a fruit costs 1.' },
      { say: 'Now it mints 100 more coins. Spending doubles to 1,000. The fruit did not double, so the price goes to about 2. More money chased the same goods.' },
      {
        say: 'That is the quantity theory of money.',
        board: {
          title: 'The quantity theory',
          lines: [
            'M × V = P × Y',
            'M money supply · V velocity (times a coin changes hands)',
            'P price level · Y real output',
            'Growth rates: %ΔM + %ΔV = %ΔP + %ΔY',
            'V steady: inflation ≈ money growth − output growth',
          ],
        },
      },
      {
        solve: {
          title: 'Money and inflation',
          prompt: 'Money grows 8% a year and real output grows 3%. Velocity is constant. By the quantity theory, what is inflation, in percent a year?',
          answer: 5,
          unit: 'percent',
          hints: [
            '%ΔM + %ΔV = %ΔP + %ΔY, with %ΔV = 0.',
            '8 + 0 = %ΔP + 3.',
          ],
          solution: '8 + 0 = %ΔP + 3, so %ΔP = 5%. Money grows 5 points faster than output, and that gap shows up as inflation.',
          after: 'Five percent. Friedman said inflation is always and everywhere a monetary phenomenon. Germany in 1923 printed money to pay bills, and prices soared.',
        },
      },
      { say: 'Careful: the link holds over decades. Over a few years velocity moves a lot. After 2008 the Fed created huge reserves, yet inflation stayed low.' },
      { say: 'Next, interest rates. Lenders want a real return, so the rate they ask adds the inflation they expect. That is the Fisher equation.' },
      {
        say: 'Lender and borrower agree on the nominal rate before they know what inflation will be.',
        board: {
          title: 'The Fisher equation',
          lines: [
            'i ≈ r + πe',
            'i nominal rate · r real rate · πe expected inflation',
            'Exact: 1 + i = (1 + r)(1 + π)',
            'Inflation above expectations: the real rate ends up lower',
            'That helps borrowers and hurts lenders',
          ],
        },
      },
      {
        check: {
          ask: 'You lend $1,000 at 5% when you and the borrower both expect 2% inflation. Inflation turns out to be 4%. Who did better than expected?',
          replies: ['The lender, since inflation was higher', 'Neither: the rate was fixed at 5%', 'The borrower: the real rate came in at 1%, not 3%', 'Both gained equally'],
          right: 2,
          why: 'Expected real rate: 5 − 2 = 3%. Actual real rate: 5 − 4 = 1%. The borrower repays in cheaper dollars; the lender gets less real return than she bargained for.',
        },
      },
      { say: 'In 1958 A. W. Phillips found that low unemployment came with rising wages in British data. Policymakers read it as a menu: inflation for jobs.' },
      { say: 'Friedman and Edmund Phelps said no. Workers care about real wages. Once they expect inflation they demand it, and the trade-off vanishes.' },
      {
        say: 'Here is the version with expectations.',
        board: {
          title: 'The expectations Phillips curve',
          lines: [
            'π = πe − β(u − u*)',
            'u* is the natural rate of unemployment',
            'u below u*: inflation runs above what people expect',
            'u at u*: inflation equals what people expect',
            'No lasting lower unemployment from higher inflation',
          ],
        },
      },
      {
        solve: {
          title: 'Reading the Phillips curve',
          prompt: 'Expected inflation is 2%. β = 0.5. The natural rate u* is 5%. Unemployment is 4%. Using `π = πe − β(u − u*)`, what is inflation, in percent?',
          answer: 2.5,
          unit: 'percent',
          hints: [
            'u − u* = 4 − 5 = −1.',
            'π = 2 − 0.5 × (−1) = 2 + 0.5.',
          ],
          solution: 'π = 2 − 0.5(4 − 5) = 2 − 0.5(−1) = 2.5%. Unemployment one point below its natural rate pushes inflation half a point above what people expect.',
          after: 'But watch the next year: once people expect 2.5%, the curve moves up. Holding unemployment at 4% needs ever-rising inflation.',
        },
      },
      { say: 'Congress gave the Fed a dual mandate: maximum employment and stable prices. Since 2012 the Fed has defined stable prices as 2% inflation.' },
      { say: 'In 1979 Paul Volcker’s Fed fought double-digit inflation. Rates neared 20% around 1981. Inflation fell, but unemployment reached nearly 11% in 1982.' },
      {
        check: {
          ask: 'Why was the Volcker disinflation so painful?',
          replies: ['Expectations were high, so prices kept rising until a deep slump broke them', 'The Fed had printed too little money, so credit dried up for firms', 'Oil prices were falling, which cut firms’ revenue and hiring', 'Workers demanded lower wages, so prices fell too fast'],
          right: 0,
          why: 'Expectations were entrenched. Wage and price setters kept raising prices until a deep recession convinced them the Fed was serious. Credibility is what makes later disinflation cheaper.',
        },
      },
      {
        say: 'In 1993 John Taylor noticed that the Fed’s moves fit a simple rule. It has become a standard benchmark.',
        board: {
          title: 'The Taylor rule (all in percent)',
          lines: [
            'i = r* + π + 0.5(π − π*) + 0.5(output gap)',
            'r* = 2, the neutral real rate · π* = 2, the target',
            'Inflation up 1 point: raise the rate by 1.5 points',
            'More than one for one, so the real rate rises',
            'Output below potential: cut the rate',
          ],
        },
      },
      {
        lab: {
          title: 'The Taylor dial',
          at: 0,
          intro: 'Come over to the demonstration table. The brass dial is the Taylor rule. We will turn inflation and the output gap and read what rate it says.',
          steps: [
            {
              do: 'Set inflation 2%, gap 0',
              see: 'i = 2 + 2 + 0.5(0) + 0.5(0) = 4%. Neutral: a real rate of 2%, inflation on target, the economy at potential.',
            },
            {
              do: 'Set inflation 4%, gap 0',
              ask: 'What rate does the rule give?',
              replies: ['4%', '6%', '7%'],
              right: 2,
              why: 'i = 2 + 4 + 0.5(4 − 2) + 0 = 7%. Inflation rose 2 points, and the rate rose 3 points. The real rate climbs from 2% to 3%, which cools spending.',
            },
            {
              do: 'Set inflation 2%, gap −2',
              ask: 'A mild recession: output is 2% below potential. What rate?',
              replies: ['3%', '4%', '5%'],
              right: 0,
              why: 'i = 2 + 2 + 0.5(0) + 0.5(−2) = 3%. The rule cuts a point to support demand.',
            },
            {
              do: 'Set inflation 2%, gap −10',
              ask: 'A crash. The rule says −1%. Can the Fed really set that?',
              replies: ['Yes, it sets any rate it wants', 'Not really: rates cannot go much below zero, so it needs other tools', 'Yes, by printing less money'],
              right: 1,
              why: 'Cash pays zero, so deposit rates hit a floor near zero: the zero lower bound. In December 2008 the Fed cut to nearly zero and turned to other tools.',
            },
          ],
          record: 'In your own words: why does the Taylor rule raise the rate by more than the rise in inflation?',
          after: 'That is a real benchmark. Economists and central bankers compare the Fed’s actual rate to a Taylor-rule rate all the time.',
        },
      },
      { say: 'At the zero floor, the Fed bought long-term bonds in huge amounts after 2008 (quantitative easing) and promised low short rates: forward guidance.' },
      { say: 'Expectations are the heart of it. If people believe the Fed will hit 2%, wage and price setters aim for 2% too. That is credibility.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how the Taylor rule responds to inflation above target, and to a recession.',
          example: 'Inflation up: raise the rate by more than inflation rose. Output below potential: lower the rate. It can only cut so far, because rates cannot go much below zero.',
        },
      },
      { say: 'Next time we open the economy to the world: exchange rates, capital flows and shocks that cross borders.' },
    ],
    recap: [
      'The quantity theory: MV = PY. With steady velocity, inflation ≈ money growth minus output growth. It works over decades more than quarters.',
      'The Fisher equation: nominal rate ≈ real rate + expected inflation. Surprise inflation helps borrowers and hurts lenders.',
      'With expectations, the Phillips curve has no lasting trade-off. Fighting entrenched inflation can be painful, as in 1979–82.',
      'The Taylor rule sets the rate from inflation and the gap, raising it by more than one for one with inflation. It cannot go far below zero.',
    ],
    words: [
      { term: 'quantity theory', means: 'MV = PY: with steady velocity, money growth beyond output growth becomes inflation' },
      { term: 'velocity', means: 'how many times a unit of money changes hands in a year' },
      { term: 'Fisher equation', means: 'nominal rate ≈ real rate + expected inflation' },
      { term: 'natural rate of unemployment', means: 'the unemployment rate at which inflation matches what people expect' },
      { term: 'Phillips curve', means: 'the link between unemployment and inflation, once expectations are taken into account' },
      { term: 'Taylor rule', means: 'a rule of thumb for the policy rate from inflation and the output gap' },
      { term: 'zero lower bound', means: 'the floor near zero below which policy rates cannot easily go' },
      { term: 'forward guidance', means: 'a central bank’s statements about where it expects rates to go' },
    ],
    homework: {
      deed: 'Work out today’s Taylor-rule rate by hand and compare it with the Fed',
      how: 'Look up the Fed’s current federal funds target range, the latest 12-month PCE inflation, and an output gap (FRED: GDPC1 vs GDPPOT). Plug into i = 2 + π + 0.5(π − 2) + 0.5(gap). Write the rate you get, the Fed’s, and one reason they differ.',
      link: 'https://www.atlantafed.org/cqer/research/taylor-rule',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'econ202-4',
    title: 'Open economy, exchange rates and shocks',
    minutes: 14,
    goals: [
      'Tell nominal from real exchange rates and compute a real rate',
      'Use interest parity and net exports to trace a change in rates through the exchange rate',
      'State the policy trilemma and give examples',
    ],
    steps: [
      {
        say: 'So far the economy has been closed. Real economies buy from, sell to and borrow from the rest of the world. Today we open the door.',
        board: {
          title: 'ECON 202 · Lesson 4: The Open Economy',
          lines: [
            'Nominal and real exchange rates',
            'Purchasing power and interest parity',
            'Net exports and the exchange rate',
            'Floating, fixed, and the trilemma',
          ],
        },
      },
      { say: 'You plan a trip to Paris. Last year a euro cost $1.00. This year it costs $1.20. Your 100-euro hotel room just went from $100 to $120.' },
      { say: 'The nominal exchange rate is the price of one currency in another: here, dollars per euro. When a dollar buys fewer euros, the dollar has depreciated.' },
      {
        check: {
          ask: 'The rate moves from $1.00 per euro to $1.20 per euro. What happened to the dollar?',
          replies: ['It appreciated', 'Nothing: prices are the same', 'It depreciated: it buys fewer euros', 'It was fixed'],
          right: 2,
          why: 'A euro now costs more dollars, so a dollar buys fewer euros (1 ÷ 1.20 ≈ 0.83, down from 1). The dollar depreciated against the euro.',
        },
      },
      { say: 'But the hotel is only part of it. For trade, what matters is how much a dollar buys abroad compared with at home. That is the real exchange rate.' },
      {
        say: 'Multiply the nominal rate by the price ratio.',
        board: {
          title: 'The real exchange rate',
          lines: [
            'Real rate = E × P_EU ÷ P_US   (E = dollars per euro)',
            'P_EU: price of a basket in euros · P_US: in dollars',
            'Says how many U.S. baskets one EU basket buys',
            'Real rate up: foreign goods dearer, U.S. goods cheaper',
            'Real rate down: foreign goods cheaper (a strong dollar)',
          ],
        },
      },
      {
        solve: {
          title: 'A real exchange rate',
          prompt: 'E = $1.10 per euro. A basket costs €50 in the euro area and $60 in the U.S. Compute the real exchange rate, `E × P_EU ÷ P_US`, to two decimals.',
          answer: 0.92,
          tolerance: 0.01,
          hints: [
            'Convert the euro basket to dollars: 1.10 × 50.',
            '55 dollars ÷ 60 dollars = 0.9167.',
          ],
          solution: 'E × P_EU = 1.10 × 50 = $55. Divide by P_US = $60: 55 ÷ 60 = 0.917. One euro-area basket buys about 0.92 of a U.S. basket: foreign goods are a bit cheaper.',
          after: 'Under 1 means the euro basket is cheaper than the U.S. one at this exchange rate. Real, not nominal, rates drive trade.',
        },
      },
      { say: 'Purchasing power parity says an identical good should cost the same everywhere once converted. If it did not, someone would buy cheap and sell dear.' },
      { say: 'In practice it holds only loosely and slowly, since many things cannot be shipped. The Economist’s Big Mac index, since 1986, is a playful test.' },
      {
        say: 'The other anchor is interest parity: money moves to where returns are higher.',
        board: {
          title: 'Interest parity',
          lines: [
            'Invest $1 at home at rate i, or abroad at i*',
            'Equal expected return: i = i* + expected depreciation',
            'Higher home rate: home currency expected to depreciate',
            'In practice the pattern often fails in the short run',
            'Capital flows chase rates and move exchange rates',
          ],
        },
      },
      {
        solve: {
          title: 'Interest parity',
          prompt: 'U.S. interest rates are 5% and euro-area rates are 3%. If interest parity holds, by how much per year is the dollar expected to depreciate against the euro, in percent?',
          answer: 2,
          unit: 'percent',
          hints: [
            'i = i* + expected depreciation of the dollar.',
            'Expected depreciation = 5 − 3.',
          ],
          solution: 'i = i* + expected depreciation, so expected depreciation = 5 − 3 = 2% a year. The extra interest on dollars is offset by an expected weakening of the dollar.',
          after: 'Two percent. Notice both facts: a rise in U.S. rates lifts the dollar today, and then it is expected to drift down.',
        },
      },
      { say: 'When the dollar rises in real terms, U.S. goods get dearer abroad and foreign goods cheaper here. Exports fall, imports rise, and net exports fall.' },
      {
        lab: {
          title: 'The market for dollars',
          at: 1,
          intro: 'Come over to the board. Lena has drawn the market for dollars: the price of a dollar in euros up the side, the quantity of dollars along the bottom.',
          steps: [
            {
              do: 'Raise U.S. interest rates',
              see: 'Investors want U.S. bonds, so they demand dollars. The demand line shifts right, and the price of a dollar in euros rises. The dollar appreciates.',
            },
            {
              do: 'Read what happens to U.S. exports',
              ask: 'With a stronger dollar, what happens to U.S. net exports?',
              replies: ['They fall', 'They rise', 'They do not change'],
              right: 0,
              why: 'U.S. goods cost more abroad and imports cost less here. Exports fall, imports rise, so net exports fall.',
            },
            {
              do: 'Now cut U.S. rates instead',
              ask: 'Investors move money out of dollars. What happens to the dollar and to U.S. exporters?',
              replies: ['Dollar strengthens; exporters gain', 'Dollar weakens; exporters lose', 'Dollar weakens; exporters gain'],
              right: 2,
              why: 'Less demand for dollars lowers its price. A weaker dollar makes U.S. goods cheaper abroad, helping exporters. This is one way monetary easing boosts demand in an open economy.',
            },
            {
              do: 'Fix the exchange rate at today’s level',
              ask: 'A country pegs its currency to the dollar while money moves freely. The U.S. raises rates. What must the country do, and what has it given up?',
              replies: ['Raise its rates too; it gave up its own monetary policy', 'Lower its rates; it gave up free capital', 'Nothing; it gave up nothing'],
              right: 0,
              why: 'Otherwise money flows out and the peg breaks. With a fixed rate and free capital, it cannot set its own interest rate.',
            },
          ],
          record: 'In your own words: how does a rise in domestic interest rates change net exports?',
          after: 'You traced the path: rates, capital flows, the exchange rate, net exports. Central banks watch every link.',
        },
      },
      {
        say: 'That last step is the policy trilemma. A country can have only two of three things.',
        board: {
          title: 'The trilemma: pick two',
          lines: [
            'Fixed exchange rate + free capital: no own monetary policy',
            'Floating rate + free capital: own policy (the U.S.)',
            'Fixed rate + own policy: needs capital controls',
            'Euro-area members: one currency, one central bank',
            'Hong Kong: pegged to the U.S. dollar, capital moves freely',
          ],
        },
      },
      { say: 'When a peg cracks, it breaks fast. Thailand gave up the baht’s peg in July 1997 after investors bet against it, and the crisis spread.' },
      {
        check: {
          ask: 'A country with a floating rate and free capital increases government spending. Rates rise. What is the open-economy effect?',
          replies: ['The currency weakens and net exports rise, adding to the stimulus', 'The currency strengthens and net exports fall, offsetting part of the stimulus', 'The currency is unaffected, so the stimulus works in full', 'The central bank has to abandon its peg and cut rates'],
          right: 1,
          why: 'Higher rates draw capital in, the currency rises, and net exports fall. Under floating rates, fiscal stimulus is partly offset; monetary policy works the other way and is stronger.',
        },
      },
      {
        check: {
          ask: 'A recession abroad cuts foreign incomes. What happens to U.S. exports and net exports, other things equal?',
          replies: ['Exports rise because U.S. goods look cheaper', 'Exports fall and net exports fall', 'Nothing, since trade depends only on prices', 'Imports rise sharply'],
          right: 1,
          why: 'Foreign buyers with lower incomes buy fewer U.S. goods. A shock abroad reaches us through demand for exports. This is how recessions travel.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Trace, step by step, what happens to U.S. exports when the Fed raises interest rates.',
          look: ['dollar', 'appreciate', 'exports', 'capital'],
          model: 'Higher U.S. rates attract foreign investors, who demand dollars. The dollar appreciates. U.S. goods cost more abroad, so exports fall and imports rise: net exports drop.',
        },
      },
      { say: 'That closes ECON 202: growth, two models of the cycle, money, and the world around us. Trade itself is the subject of ECON 302.' },
    ],
    recap: [
      'The nominal exchange rate is the price of one currency in another. The real rate adjusts for prices: E × P_foreign ÷ P_home.',
      'Purchasing power parity holds loosely over long spans. Interest parity says the higher-rate currency is expected to depreciate by the rate gap.',
      'A stronger currency lowers net exports; a weaker one raises them. This is how rates reach the open economy.',
      'The trilemma: a fixed rate, free capital and independent monetary policy cannot all coexist. Foreign shocks arrive through exports and capital.',
    ],
    words: [
      { term: 'nominal exchange rate', means: 'the price of one currency in terms of another' },
      { term: 'real exchange rate', means: 'the nominal rate adjusted for price levels: how many home baskets a foreign basket buys' },
      { term: 'appreciation', means: 'a currency buying more of another than before' },
      { term: 'depreciation', means: 'a currency buying less of another than before' },
      { term: 'purchasing power parity', means: 'the idea that a good should cost the same in any currency after conversion' },
      { term: 'interest parity', means: 'equal expected returns at home and abroad, so the rate gap equals expected depreciation' },
      { term: 'net exports', means: 'exports minus imports' },
      { term: 'trilemma', means: 'a country can have only two of: a fixed rate, free capital flows, independent monetary policy' },
    ],
    homework: {
      deed: 'Find the dollar-euro rate a year ago and today and say who gained',
      how: 'On FRED, graph DEXUSEU (U.S. dollars per euro). Note the rate a year ago and now. Compute the percent change. Say whether the dollar appreciated or depreciated against the euro, and who gained: an American traveler in Paris, or a U.S. exporter to Europe.',
      link: 'https://fred.stlouisfed.org/series/DEXUSEU',
    },
  },
];

export const EXAM = [
  {
    ask: 'A country’s output per person grows 7% a year. About how long until it doubles?',
    replies: ['35 years', '14 years', '10 years', '7 years'],
    right: 2,
    why: 'Rule of 70: 70 ÷ 7 = 10 years. The exact answer, ln 2 ÷ ln 1.07, is about 10.2 years.',
  },
  {
    ask: 'In the toy Solow model y = √k with s = 0.2 and δ = 0.1, what is steady-state output per worker?',
    replies: ['1', '2', '4', '0.5'],
    right: 1,
    why: 'In this model y* = s ÷ δ = 0.2 ÷ 0.1 = 2 (and k* = 4). Check: investment 0.2 × 2 = 0.4 equals depreciation 0.1 × 4 = 0.4.',
  },
  {
    ask: 'Two countries have the same saving rate and technology. One is far below its steady state. In the Solow model, which grows faster?',
    replies: ['The richer one', 'They grow the same', 'The poorer one', 'Neither: both are stuck'],
    right: 2,
    why: 'Diminishing returns mean the poorer country adds more output per added machine, so it catches up. This is conditional convergence.',
  },
  {
    ask: 'Wages are sticky and demand falls. A Keynesian predicts what for output in the short run?',
    replies: ['It rises as prices fall', 'It stays at potential', 'It stays below potential', 'It cannot be predicted'],
    right: 2,
    why: 'Sticky wages keep costs from falling, so the economy does not return to Y* quickly. That is the core Keynesian claim.',
  },
  {
    ask: 'An oil price spike raises every firm’s costs. What happens to output and the price level in the short run?',
    replies: ['Output falls and prices rise', 'Output rises and prices rise', 'Output falls and prices fall', 'Output rises and prices fall'],
    right: 0,
    why: 'The short-run supply curve shifts left: stagflation. A supply shock moves output and prices in opposite directions.',
  },
  {
    ask: 'Output is 3,000 below potential and the MPC is 0.75. By roughly how much must government spending rise to close the gap?',
    replies: ['3,000', '750', '1,500', '12,000'],
    right: 1,
    why: 'The multiplier is 1 ÷ (1 − 0.75) = 4. ΔG = 3,000 ÷ 4 = 750.',
  },
  {
    ask: 'Money grows 10% a year, output 4%, velocity is steady. By the quantity theory, inflation is about what?',
    replies: ['14%', '4%', '10%', '6%'],
    right: 3,
    why: '%ΔM + %ΔV = %ΔP + %ΔY gives 10 + 0 = %ΔP + 4, so inflation is 6%.',
  },
  {
    ask: 'A bond pays 6% and people expect 2% inflation. What real rate do they expect?',
    replies: ['8%', '4%', '3%', '12%'],
    right: 1,
    why: 'Fisher: r ≈ i − πe = 6 − 2 = 4%. If inflation turns out higher, the real return is lower.',
  },
  {
    ask: 'Using i = 2 + π + 0.5(π − 2) + 0.5(gap), what rate does the Taylor rule give for inflation of 3% and a gap of −2%?',
    replies: ['4.5%', '5.5%', '6%', '3.5%'],
    right: 0,
    why: 'i = 2 + 3 + 0.5(1) + 0.5(−2) = 5 + 0.5 − 1 = 4.5%.',
  },
  {
    ask: 'The U.S. raises interest rates while the euro area does not. What does standard analysis predict for the dollar and U.S. net exports?',
    replies: ['Dollar falls; net exports rise', 'Dollar rises; net exports rise', 'Dollar falls; net exports fall', 'Dollar rises; net exports fall'],
    right: 3,
    why: 'Higher returns draw capital into dollars, so the dollar appreciates. A stronger dollar makes U.S. goods dearer abroad, so net exports fall.',
  },
];
