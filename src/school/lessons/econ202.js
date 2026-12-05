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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'econ202-5',
    title: 'Growth practice: accounting and catching up',
    minutes: 13,
    goals: [
      'Split a country’s growth into capital, labor and technology',
      'Estimate how long catching up takes with the rule of 70',
      'Check a steady-state answer by plugging it back in',
    ],
    steps: [
      {
        say: 'Welcome back. Unit 1 gave you the tools. For the next four lessons you use them on cases, the way a research assistant at a development bank would.',
        board: {
          title: 'ECON 202 · Lesson 5: Growth Practice',
          lines: [
            'Growth accounting: where did the growth come from?',
            'Catching up, with the rule of 70',
            'Steady states, checked by plugging in',
            'Three slips to catch in your own work',
          ],
        },
      },
      { say: 'Economists often get asked this: a country’s output grew 3% last year. How much came from machines, workers and better ideas?' },
      {
        say: 'Growth accounting answers it with the production function you already know.',
        board: {
          title: 'Growth accounting',
          lines: [
            '%ΔY = %ΔA + α·%ΔK + (1 − α)·%ΔL',
            'Use α = 1/3: capital gets 1/3, labor gets 2/3',
            'Capital’s part = (1/3) × capital growth',
            'Labor’s part = (2/3) × labor growth',
            'What is left over is technology: the Solow residual',
          ],
        },
      },
      { say: 'Worked: output grows 3%, capital 3%, labor 1.5%. Capital adds 1.0 point. Labor adds 2/3 of 1.5, which is 1.0. That leaves 1.0 for technology.' },
      { say: 'Moses Abramovitz called that leftover “a measure of our ignorance.” It holds ideas, but also better management and plain measurement error.' },
      {
        solve: {
          title: 'Find the residual',
          prompt: 'Output grows 4% a year, capital 6%, labor 1%. Use α = 1/3. How much of the 4% is left for technology, in percentage points? Round to two decimals.',
          answer: 1.33,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Capital’s part is (1/3) × 6. Labor’s part is (2/3) × 1.',
            'Capital 2.00 plus labor 0.67 is 2.67. Subtract from 4.',
          ],
          solution: 'Capital: (1/3) × 6 = 2.00. Labor: (2/3) × 1 = 0.67. Together 2.67. Technology = 4 − 2.67 = 1.33 points.',
          after: 'About a third of that growth came from technology. Real estimates for rich countries often give technology a large share of long-run gains.',
        },
      },
      {
        check: {
          ask: 'Output grows 2%. Capital grows 3% and labor 0.75%, with α = 1/3. What is technology’s share, in points?',
          replies: ['0.5', '1.5', '2.0', '−0.5'],
          right: 0,
          why: 'Capital adds 1.0 and labor adds (2/3) × 0.75 = 0.5, a total of 1.5. Output grew 2, so the leftover for technology is 0.5.',
        },
      },
      {
        say: 'Before the next case, here are the slips people really make. Keep this list beside you all unit.',
        board: {
          title: 'Three slips to catch',
          lines: [
            'Percent, not decimals: use 3.5, not 0.035, in the rule of 70',
            'Points, not percent: 3% to 5% is up 2 points',
            'Right weights: labor gets 2/3 here, not 1/2',
            'Level or growth? Saving more lifts the level once',
            'Plug your answer back in before moving on',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds years to double at 3.5% growth as 70 ÷ 0.035 = 2,000. What went wrong?',
          replies: ['Nothing: that is the rule', 'The rule needs the rate in percent, 3.5, so the answer is 20 years', 'The rule only works above 5%', 'It should be 70 × 3.5'],
          right: 1,
          why: 'The rule of 70 takes the growth rate as a plain number of percent. 70 ÷ 3.5 = 20 years. An answer of 2,000 years should have set off an alarm.',
        },
      },
      { say: 'Now catching up. Country A makes $10,000 per person and grows 6% a year. Country B makes $40,000 and, to keep it simple, does not grow.' },
      {
        say: 'To reach four times its income, A must double twice.',
        board: {
          title: 'Catching up in doublings',
          lines: [
            'Gap: $40,000 ÷ $10,000 = 4, which is two doublings',
            'One doubling takes 70 ÷ 6 ≈ 11.7 years',
            'Two doublings take about 23 years',
            'Check: 10,000 → 20,000 → 40,000',
          ],
        },
      },
      {
        solve: {
          title: 'Years to catch up',
          prompt: 'Country A earns $10,000 per person and grows 5% a year. Country B earns $40,000 and stays flat. Use the rule of 70: about how many years until A matches B?',
          answer: 28,
          tolerance: 1,
          unit: 'years',
          hints: [
            'A must double twice, since 40,000 ÷ 10,000 = 4.',
            'One doubling is 70 ÷ 5 = 14 years. Two is 28.',
          ],
          solution: 'One doubling takes 70 ÷ 5 = 14 years. Four times the income is two doublings, so 2 × 14 = 28 years. The exact answer is about 28.4.',
          after: 'Twenty-eight years of steady 5% growth. Few countries manage that for long, and that is why catching up is rare.',
        },
      },
      { say: 'Treat that as a best case. Growth usually fades as a country gets richer, and the leader keeps growing too. Real catch-up takes longer.' },
      {
        say: 'Last case: a steady state. The toy economy is back, y = √k, with a saving rate s = 0.24 and depreciation δ = 0.08.',
        board: {
          title: 'Steady state, practice',
          lines: [
            'y* = s ÷ δ and k* = (s ÷ δ)²',
            'Here s ÷ δ = 0.24 ÷ 0.08 = 3',
            'So y* = 3 and k* = 9',
            'Check: s·y* = 0.72 and δ·k* = 0.72',
          ],
        },
      },
      {
        solve: {
          title: 'Steady-state capital',
          prompt: 'Toy economy `y = √k`, saving rate s = 0.3, depreciation δ = 0.05. What is steady-state capital per worker, k*?',
          answer: 36,
          hints: [
            'First find y* = s ÷ δ = 0.3 ÷ 0.05.',
            'y* = 6, and since y = √k, k* = 6² = 36.',
          ],
          solution: 'y* = s ÷ δ = 0.3 ÷ 0.05 = 6. Because y = √k, k* = y*² = 36. Check: investment 0.3 × 6 = 1.8 and depreciation 0.05 × 36 = 1.8.',
          after: 'Always run the last check: investment equals depreciation. If they do not match, you made an arithmetic slip.',
        },
      },
      { say: 'Notice the habit. One idea, one number, one check. A good analyst plugs the answer back in before she sends it to anyone.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words what the Solow residual is and why Abramovitz called it a measure of our ignorance.',
          look: ['technology', 'leftover', 'capital', 'labor'],
          model: 'It is the part of output growth left after counting what capital and labor added. It stands for technology, but also anything we did not measure, so it is partly a measure of what we do not know.',
        },
      },
      { say: 'Next time: the Keynesian cross again, with new numbers and the policy puzzles that budget offices really face.' },
    ],
    recap: [
      'Growth accounting splits output growth into α × capital, (1 − α) × labor and a residual for technology and everything uncounted.',
      'Catching up is a count of doublings: years per doubling is 70 ÷ the growth rate, times the number of doublings in the gap.',
      'A steady state must pass the plug-in test: investment s·y equals depreciation δ·k.',
      'Catch the usual slips: percent versus decimals, points versus percent, wrong weights, and level versus growth.',
    ],
    words: [
      { term: 'growth accounting', means: 'splitting output growth into the parts due to capital, labor and technology' },
      { term: 'Solow residual', means: 'the part of growth left after counting capital and labor; a measure of technology and what is uncounted' },
      { term: 'total factor productivity', means: 'how much output comes from a given amount of capital and labor; the residual’s other name' },
      { term: 'percentage point', means: 'the unit for the gap between two percentages: 3% to 5% is 2 points' },
      { term: 'doubling time', means: 'the years a quantity growing at a steady rate takes to double' },
    ],
    homework: {
      deed: 'Build a doubling-time table for five countries from World Bank data',
      how: '1) On the World Bank page, open the “GDP per capita (constant US$)” series. 2) Pick five countries, including the U.S. 3) Copy each one’s value for a year about 25 years ago and the latest year. 4) For each, growth per year = ((latest ÷ earlier)^(1/25) − 1) × 100. 5) Doubling time = 70 ÷ growth. 6) Mark which country is catching up to the U.S. Save the table.',
      link: 'https://data.worldbank.org/indicator/NY.GDP.PCAP.KD',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'econ202-6',
    title: 'Fiscal puzzles on the Keynesian cross',
    minutes: 14,
    goals: [
      'Solve a Keynesian cross for output on a new set of numbers',
      'Size a spending increase or a tax cut that closes a gap',
      'Check an answer by plugging it back in, and catch sign slips',
    ],
    steps: [
      {
        say: 'In Lesson 2 you solved the cross once. Budget offices solve it again and again on fresh numbers. Today is that practice.',
        board: {
          title: 'ECON 202 · Lesson 6: Fiscal Puzzles',
          lines: [
            'A new economy to solve',
            'Spending and tax multipliers',
            'The balanced budget surprise',
            'Plugging in to check',
          ],
        },
      },
      {
        say: 'Here is today’s economy. All numbers are made up, but the method is the real one.',
        board: {
          title: 'A new economy',
          lines: [
            'C = 100 + 0.75(Y − T)',
            'I = 200, G = 300, T = 300',
            'Equilibrium: Y = C + I + G',
            'Spending multiplier: 1 ÷ (1 − 0.75) = 4',
            'Tax multiplier: −0.75 ÷ (1 − 0.75) = −3',
          ],
        },
      },
      {
        say: 'Solve it by writing the equilibrium out and collecting the Y terms.',
        board: {
          title: 'Solving the cross',
          lines: [
            'Y = 100 + 0.75(Y − 300) + 200 + 300',
            'Y = 100 + 0.75Y − 225 + 500 = 375 + 0.75Y',
            '0.25Y = 375, so Y = 1,500',
            'Check: C = 100 + 0.75 × 1,200 = 1,000',
            '1,000 + 200 + 300 = 1,500. It balances.',
          ],
        },
      },
      { say: 'Always do that last line. If C + I + G does not equal your Y, you made a slip, and you should find it before anyone else does.' },
      { say: 'Why is the tax multiplier smaller? Spending is spent in full. A dollar of tax cut is partly saved first, so only 0.75 of it starts the chain.' },
      {
        solve: {
          title: 'More government spending',
          prompt: 'In this economy (C = 100 + 0.75(Y − T), I = 200, T = 300), government spending rises from 300 to 340. What is the new equilibrium Y?',
          answer: 1660,
          hints: [
            'The multiplier is 4 and G rose by 40.',
            'Y rises by 4 × 40 = 160, from 1,500.',
          ],
          solution: 'Y = 100 + 0.75Y − 225 + 200 + 340 = 415 + 0.75Y. So 0.25Y = 415 and Y = 1,660. Check: 1,500 + 4 × 40 = 1,660.',
          after: 'Two roads, one answer. The shortcut with the multiplier and the full algebra agree. Do both when you can.',
        },
      },
      {
        check: {
          ask: 'The marginal propensity to consume is 0.6. What is the spending multiplier?',
          replies: ['0.6', '1.6', '2.5', '4'],
          right: 2,
          why: 'The multiplier is 1 ÷ (1 − MPC) = 1 ÷ 0.4 = 2.5. A lower MPC means more leaks into saving, so a smaller multiplier.',
        },
      },
      {
        say: 'These are the slips that sink a budget office’s estimate.',
        board: {
          title: 'Slips to catch',
          lines: [
            'Consumption uses Y − T, not Y',
            'Taxes: −MPC ÷ (1 − MPC). Spending: 1 ÷ (1 − MPC)',
            'A tax cut is a negative ΔT, so output rises',
            'Policy size = gap ÷ multiplier, with the right one',
            'Plug in: does C + I + G equal Y?',
          ],
        },
      },
      {
        check: {
          ask: 'A student solves C = 100 + 0.75(Y − 300), I = 200, G = 300 and gets Y = 1,000. What does plugging it in show?',
          replies: ['It checks out', 'Spending would be 1,125, not 1,000, so it is wrong', 'Spending would be 900, so it is wrong', 'The check cannot be done'],
          right: 1,
          why: 'C = 100 + 0.75 × 700 = 625. Then C + I + G = 625 + 200 + 300 = 1,125, which is not 1,000. Plugging in catches errors in seconds.',
        },
      },
      { say: 'Now the policy question. Suppose potential output is 1,650 and we sit at 1,500. The gap is 150. Congress is weighing a tax cut.' },
      {
        solve: {
          title: 'Size the tax cut',
          prompt: 'Same economy, Y = 1,500, potential Y* = 1,650, MPC = 0.75. How big a tax cut (a drop in T, as a positive number) closes the gap?',
          answer: 50,
          hints: [
            'The tax multiplier is −3, so ΔY = −3 × ΔT.',
            'You need ΔY = 150, so ΔT = −50. The cut is 50.',
          ],
          solution: 'The tax multiplier is −0.75 ÷ 0.25 = −3. We need ΔY = +150, so ΔT = 150 ÷ (−3) = −50. A tax cut of 50. (A spending rise would need only 150 ÷ 4 = 37.5.)',
          after: 'Fifty of tax cut, or 37.5 of spending, closes the same gap. Spending is more powerful per dollar, but taxes may be easier to pass.',
        },
      },
      { say: 'Now a surprise. What if the government raises spending and taxes by the same amount, so the budget stays balanced? You might guess nothing happens.' },
      {
        solve: {
          title: 'The balanced budget trick',
          prompt: 'In this economy the government raises both G and T by 60. By how much does equilibrium Y change?',
          answer: 60,
          hints: [
            'ΔY = 4 × ΔG + (−3) × ΔT, with both changes equal to 60.',
            '240 − 180 = 60.',
          ],
          solution: 'ΔY = 4 × 60 + (−3) × 60 = 240 − 180 = 60. The balanced budget multiplier is 1: output rises by exactly the amount spent.',
          after: 'Output rose 60, so the multiplier is 1. The spending counts in full, and the tax only takes the part people would have spent.',
        },
      },
      { say: 'In the real world, textbook multipliers are an upper guide. Imports, taxes on new income and the central bank’s response all shrink them.' },
      { say: 'Economists still argue about how big real multipliers are, and they differ by the state of the economy. A good analyst gives a range and says why.' },
      { say: 'Choosing between taxes and spending is also political. The arithmetic tells you what each does. It does not tell you which one voters will accept.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the steps you follow to size a policy that closes a gap on the Keynesian cross, in your own words.',
          example: 'Find the gap. Pick the multiplier that matches the policy. Divide. Plug back in to check.',
        },
      },
      { say: 'Next time: inflation and real interest rates, with harder cases than before.' },
    ],
    recap: [
      'Solve the cross by writing Y = C + I + G, putting in C = a + MPC(Y − T), and collecting the Y terms.',
      'Spending multiplier 1 ÷ (1 − MPC); tax multiplier −MPC ÷ (1 − MPC). Policy size is the gap divided by the matching multiplier.',
      'Raising G and T together raises output by exactly that amount: a balanced budget multiplier of 1.',
      'Plug the answer back into C + I + G. Real multipliers are smaller than the textbook ones, so report a range.',
    ],
    words: [
      { term: 'marginal propensity to consume', means: 'the share of each extra dollar of after-tax income that people spend' },
      { term: 'spending multiplier', means: 'how much output changes per dollar of added spending: 1 ÷ (1 − MPC)' },
      { term: 'tax multiplier', means: 'how much output changes per dollar of tax change: −MPC ÷ (1 − MPC)' },
      { term: 'balanced budget multiplier', means: 'the effect of raising spending and taxes together, which equals 1' },
      { term: 'fiscal policy', means: 'the government’s choices about spending and taxes' },
    ],
    homework: {
      deed: 'Build the Keynesian cross in a spreadsheet and test two policies',
      how: '1) In Google Sheets or Excel, make labeled cells for autonomous spending a, MPC, I, G and T. 2) Compute Y with the formula = (a − MPC*T + I + G) / (1 − MPC). 3) Compute the two multipliers in their own cells. 4) Test a spending rise of 40 and a tax cut of 40, and note both new values of Y. 5) Add a row that plugs Y back into C + I + G as a check. Save the file or take a screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'econ202-7',
    title: 'Inflation and real rates: harder cases',
    minutes: 14,
    goals: [
      'Compute exact real returns and the nominal rate a deal needs',
      'Use the quantity theory when velocity is moving',
      'Find the unemployment a Phillips curve needs for a target',
    ],
    steps: [
      {
        say: 'You met MV = PY, the Fisher equation and the Phillips curve. Today they get harder, and you get practice reading what the answers mean.',
        board: {
          title: 'ECON 202 · Lesson 7: Inflation Practice',
          lines: [
            'Exact real rates, not just the shortcut',
            'The rate a lender needs',
            'Money growth with moving velocity',
            'The Phillips curve, run backward',
          ],
        },
      },
      { say: 'The Fisher shortcut, i ≈ r + πe, is fine at low rates. When rates are high, or you need a precise answer, use the exact form.' },
      {
        say: 'A worked case: a bond pays 7% and inflation is 3%.',
        board: {
          title: 'Exact Fisher',
          lines: [
            '1 + i = (1 + r)(1 + π)',
            'So 1 + r = (1 + i) ÷ (1 + π)',
            'Bond: 1.07 ÷ 1.03 = 1.0388, so r ≈ 3.9%',
            'Shortcut: 7 − 3 = 4%. Close, but not exact',
            'The gap widens as rates get larger',
          ],
        },
      },
      {
        solve: {
          title: 'A saver’s real return',
          prompt: 'A savings account pays 4.5% a year. Inflation is 3.0%. What is the real return, to the nearest tenth of a percent?',
          answer: 1.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Use 1 + r = (1 + i) ÷ (1 + π) = 1.045 ÷ 1.03.',
            '1.045 ÷ 1.03 is about 1.0146. So r is about 1.5%.',
          ],
          solution: '1.045 ÷ 1.03 = 1.0146, so the exact real return is 1.46%, or 1.5% to the nearest tenth. The shortcut 4.5 − 3.0 = 1.5 gives the same here.',
          after: 'The saver’s purchasing power grew only about 1.5%. Always look at the real return, not the posted rate.',
        },
      },
      { say: 'Banks advertise nominal rates because they sound bigger. A careful analyst always converts to a real rate before judging a deal.' },
      { say: 'Now flip it. A lender decides the real return she needs, forms an expectation of inflation, and sets the nominal rate. That is how loans are priced.' },
      {
        solve: {
          title: 'The rate a lender needs',
          prompt: 'A lender wants a 2% real return and expects inflation of 3.5%. What nominal rate should she charge, to the nearest tenth of a percent?',
          answer: 5.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Shortcut: i ≈ r + πe = 2 + 3.5.',
            'Exact: 1.02 × 1.035 = 1.0557, so i ≈ 5.6%. Either is close.',
          ],
          solution: 'Shortcut: 2 + 3.5 = 5.5%. Exact: 1.02 × 1.035 = 1.0557, so 5.57%. The two agree to within a tenth.',
          after: 'The lender builds expected inflation into the rate. If inflation comes in higher than she expected, she is the one who loses.',
        },
      },
      {
        check: {
          ask: 'A 6% fixed loan is made when people expect 2% inflation. Inflation turns out to be 4%. Who gains against what was expected?',
          replies: ['The borrower: the real rate is about 2%, not the expected 4%', 'The lender: the real rate is higher', 'Neither: a fixed loan cannot change in real terms', 'The borrower: the nominal rate falls'],
          right: 0,
          why: 'The expected real rate was 6 − 2 = 4%. Actual is about 6 − 4 = 2%. Dollars repaid are worth less than expected, so the borrower gains and the lender loses.',
        },
      },
      { say: 'In the 1970s U.S. inflation repeatedly came in above what lenders had expected, and people who borrowed at fixed rates came out ahead.' },
      {
        say: 'Next, the quantity theory when velocity is not steady.',
        board: {
          title: 'MV = PY with moving V',
          lines: [
            '%ΔM + %ΔV = %ΔP + %ΔY',
            'Inflation: %ΔP = %ΔM + %ΔV − %ΔY',
            'Money 6%, velocity −2%, output 2%',
            'Inflation = 6 − 2 − 2 = 2%',
            'Faster money growth can hide behind falling velocity',
          ],
        },
      },
      { say: 'After financial crises people hoard cash and velocity falls, so a big rise in money did not raise prices as fast as a naive reading predicted.' },
      {
        solve: {
          title: 'Money with moving velocity',
          prompt: 'Money grows 9% a year, velocity falls 3%, and real output grows 2%. By the quantity theory, what is inflation, in percent a year?',
          answer: 4,
          unit: 'percent',
          hints: [
            '%ΔP = %ΔM + %ΔV − %ΔY.',
            '9 + (−3) − 2 = 4.',
          ],
          solution: '%ΔP = %ΔM + %ΔV − %ΔY = 9 − 3 − 2 = 4% a year.',
          after: 'Four percent. If velocity had stayed constant, the same money growth would have meant 7%. Velocity is the reason this theory needs care.',
        },
      },
      { say: 'Now the Phillips curve, run backward. A central bank wants a target and asks how much slack in the labor market it would take to get there.' },
      {
        solve: {
          title: 'Unemployment for a target',
          prompt: 'Use π = πe − β(u − u*). Expected inflation πe = 3%, β = 0.5, natural rate u* = 4.5%. What unemployment rate u brings inflation down to 2%?',
          answer: 6.5,
          unit: 'percent',
          hints: [
            'Set 2 = 3 − 0.5 × (u − 4.5).',
            '0.5 × (u − 4.5) = 1, so u − 4.5 = 2. Then u = 6.5.',
          ],
          solution: '2 = 3 − 0.5(u − 4.5). So 0.5(u − 4.5) = 1 and u − 4.5 = 2. Unemployment must rise to 6.5%, two points above its natural rate.',
          after: 'Two points of extra unemployment, if expectations stay at 3%. That is why central banks work to anchor expectations: it makes disinflation cheaper.',
        },
      },
      { say: 'Every answer should end in a plain sentence. “Unemployment must rise two points” is the answer. The bare number 6.5 is not.' },
      {
        say: 'Slips to watch for, in all four problems today.',
        board: {
          title: 'Slips to catch',
          lines: [
            'Match units: annual rates with annual rates',
            'Real is nominal minus inflation, not plus it',
            '“Inflation fell” means prices still rose, just slower',
            'Use expected inflation to price a loan, actual to judge it',
            'The shortcut loosens when rates are high',
          ],
        },
      },
      {
        check: {
          ask: 'Inflation falls from 5% last year to 3% this year. What is true?',
          replies: ['Prices are falling', 'Prices are still rising, but more slowly', 'Prices are back to last year’s level', 'Deflation has begun'],
          right: 1,
          why: 'Inflation is the rate of change of prices. A fall from 5% to 3% is disinflation: prices still rise 3% a year. Deflation would be a negative rate.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a lender includes expected inflation in a loan’s interest rate, and who gains if inflation is higher than expected.',
          look: ['real', 'expected', 'borrower', 'lender'],
          model: 'A lender wants a real return, so she adds the inflation she expects to the rate. If inflation comes in higher than expected, the dollars she is repaid buy less than planned, so the borrower gains and she loses.',
        },
      },
      { say: 'Next time: the Taylor rule and the open economy, worked on fresh cases.' },
    ],
    recap: [
      'Exact real rate: 1 + r = (1 + i) ÷ (1 + π). The shortcut i − π is close at low rates and loosens as rates rise.',
      'A lender sets the nominal rate from the real return she wants plus the inflation she expects. Surprise inflation moves value from lender to borrower.',
      'With velocity moving, inflation ≈ money growth + velocity change − output growth.',
      'Run the Phillips curve backward to see the slack a target needs. “Inflation fell” means disinflation, not falling prices.',
    ],
    words: [
      { term: 'real return', means: 'the gain in purchasing power after inflation is taken out' },
      { term: 'expected inflation', means: 'the inflation rate people and lenders plan around when they set rates and wages' },
      { term: 'velocity', means: 'how often a unit of money changes hands in a year' },
      { term: 'disinflation', means: 'a fall in the inflation rate; prices still rise, only more slowly' },
      { term: 'anchored expectations', means: 'people’s inflation expectations staying steady near the central bank’s target' },
    ],
    homework: {
      deed: 'Work out your own real return on savings and on a loan',
      how: '1) Find a savings account rate (APY) on a bank’s website. 2) On FRED, open CPIAUCSL and set units to “Percent Change from Year Ago”; note the latest value. 3) Real return = (1 + APY) ÷ (1 + inflation) − 1. 4) Do the same for a loan rate you know or one a bank advertises. 5) Write three lines saying who is gaining in real terms. Save the page.',
      link: 'https://fred.stlouisfed.org/series/CPIAUCSL',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'econ202-8',
    title: 'The Taylor rule and open-economy cases',
    minutes: 14,
    goals: [
      'Compute a Taylor-rule rate and say what it means at the limit of zero',
      'Compute a real exchange rate and read the direction of a quote',
      'Trace a foreign rate change through parity to the dollar',
    ],
    steps: [
      {
        say: 'Two tools to sharpen today: the rule that benchmarks the Fed, and the arithmetic of exchange rates. Both have traps for the unwary.',
        board: {
          title: 'ECON 202 · Lesson 8: Rules and Rates',
          lines: [
            'The Taylor rule, on harder cases',
            'The limit at zero',
            'Exchange rate quotes and their direction',
            'Parity, traced step by step',
          ],
        },
      },
      {
        say: 'Recall the rule. All values are in percent.',
        board: {
          title: 'The Taylor rule',
          lines: [
            'i = r* + π + 0.5(π − π*) + 0.5(output gap)',
            'r* = 2 and π* = 2',
            'Inflation 4, gap +1: i = 2 + 4 + 1 + 0.5 = 7.5',
            'Both pressures push the rate up',
          ],
        },
      },
      {
        solve: {
          title: 'A hot economy',
          prompt: 'Use i = 2 + π + 0.5(π − 2) + 0.5 × gap. Inflation is 5% and the output gap is +2%. What rate does the rule give, in percent?',
          answer: 9.5,
          unit: 'percent',
          hints: [
            '0.5 × (5 − 2) = 1.5 and 0.5 × 2 = 1.',
            '2 + 5 + 1.5 + 1 = 9.5.',
          ],
          solution: 'i = 2 + 5 + 0.5(5 − 2) + 0.5 × 2 = 2 + 5 + 1.5 + 1 = 9.5%. The real rate, 9.5 − 5 = 4.5%, is well above neutral.',
          after: 'The rule is a benchmark, not a law. But it tells you how forcefully a central bank would have to lean against a boom.',
        },
      },
      { say: 'Notice the rule’s design: the rate rises 1.5 points for each point of inflation. More than one for one, so the real rate rises and cools the economy.' },
      { say: 'Now the other end. A deep slump with weak inflation. What does the rule say?' },
      {
        solve: {
          title: 'A deep slump',
          prompt: 'Inflation is 0.5% and the output gap is −8%. Using the same rule, what rate does it give, in percent? (A negative answer is allowed.)',
          answer: -2.25,
          unit: 'percent',
          hints: [
            '0.5 × (0.5 − 2) = −0.75 and 0.5 × (−8) = −4.',
            '2 + 0.5 − 0.75 − 4 = −2.25.',
          ],
          solution: 'i = 2 + 0.5 + 0.5(0.5 − 2) + 0.5(−8) = 2 + 0.5 − 0.75 − 4 = −2.25%. The rule asks for a rate below zero.',
          after: 'A negative number. Central banks in the U.S. can’t cut much below zero, so in slumps they turn to other tools.',
        },
      },
      {
        check: {
          ask: 'The rule says −2.25%, but the policy rate is already near zero. What can a central bank do?',
          replies: ['Set the rate at −2.25% anyway', 'Hold near zero and use other tools, such as buying bonds or guiding expectations', 'Raise the rate to be safe', 'Nothing is possible'],
          right: 1,
          why: 'There is a practical floor near zero. In 2008 and again in 2020 the Fed held its rate near zero and used asset purchases and forward guidance to add stimulus.',
        },
      },
      { say: 'Switch to exchange rates. The first trap is direction. Always check which currency is in the numerator.' },
      {
        say: 'The quote “$1.25 per pound” means one pound costs 1.25 dollars.',
        board: {
          title: 'Reading a quote',
          lines: [
            'E = dollars per pound: one pound costs E dollars',
            'E rises 1.25 → 1.35: pound stronger, dollar weaker',
            'E falls: pound weaker, dollar stronger',
            'Real rate = E × P_UK ÷ P_US',
            'Baskets: £40 in the UK, $58 in the U.S.',
          ],
        },
      },
      { say: 'Why does this matter on the job? An exporter, an importer and a traveler each read the same quote and each can misread its direction.' },
      { say: 'Worked: at E = 1.25 the UK basket costs 1.25 × 40 = $50. Against $58 at home, the real rate is 50 ÷ 58 = 0.86. UK goods are cheap for Americans.' },
      {
        check: {
          ask: 'A quote of dollars per pound moves from 1.25 to 1.35. What happened?',
          replies: ['The dollar strengthened against the pound', 'The pound weakened', 'The dollar weakened: a pound now costs more dollars', 'Nothing: only prices matter'],
          right: 2,
          why: 'E is the price of a pound in dollars. A pound that costs more dollars means the dollar buys fewer pounds: the dollar weakened.',
        },
      },
      {
        solve: {
          title: 'A weaker dollar',
          prompt: 'Same baskets (£40 in the UK, $58 in the U.S.), but E rises to $1.375 per pound. What is the real exchange rate, E × P_UK ÷ P_US, to two decimals?',
          answer: 0.95,
          tolerance: 0.01,
          hints: [
            '1.375 × 40 = 55 dollars.',
            '55 ÷ 58 = 0.948.',
          ],
          solution: '1.375 × 40 = $55. Divide by $58: 55 ÷ 58 = 0.948, or 0.95. UK goods are still cheaper than U.S. goods, but less so than before (0.86).',
          after: 'The real rate rose from 0.86 to 0.95: British goods got dearer for Americans and American goods cheaper for the British. That helps U.S. exporters.',
        },
      },
      {
        say: 'Last, parity, traced step by step. It links the two interest rates to the exchange rate you expect.',
        board: {
          title: 'Parity, step by step',
          lines: [
            'i = i* + expected depreciation of the dollar',
            'U.S. rate above the foreign rate: dollar expected to fall',
            'A foreign rate rises: money flows toward that currency',
            'Its price rises, so the dollar weakens against it',
          ],
        },
      },
      {
        solve: {
          title: 'Parity, step by step',
          prompt: 'Interest parity: i = i* + expected depreciation of the dollar. U.S. rates are 4.5% and UK rates are 3.0%. By how much is the dollar expected to depreciate per year, in percent?',
          answer: 1.5,
          unit: 'percent',
          hints: [
            'Expected depreciation = i − i*.',
            '4.5 − 3.0 = 1.5.',
          ],
          solution: 'Expected depreciation of the dollar = i − i* = 4.5 − 3.0 = 1.5% a year. Investors accept a weaker dollar later in exchange for the higher U.S. rate now.',
          after: 'One and a half percent. If the UK’s rate rose to 5%, the same formula would say the dollar is expected to appreciate by 0.5%.',
        },
      },
      {
        check: {
          ask: 'The UK raises its interest rate and the U.S. does not. Other things equal, what happens to the dollar against the pound?',
          replies: ['It strengthens', 'It weakens: investors move toward pounds and the price of a pound rises', 'It does not change', 'It becomes fixed'],
          right: 1,
          why: 'Higher UK rates attract investors to pounds, raising demand for pounds. A pound costs more dollars, so the dollar weakens against it.',
        },
      },
      { say: 'One more trap. A real exchange rate near 1 does not mean every price matches. Housing and haircuts cannot be shipped, so parity holds only loosely.' },
      { say: 'And the rule, rates and exchange rates all work together. A rate decision moves the dollar, and the dollar moves exporters’ sales.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why the Taylor rule is a benchmark and not a command, and what a central bank does when it points below zero.',
          look: ['benchmark', 'zero', 'judgment', 'tools'],
          model: 'The rule is a simple guide to the usual response to inflation and slack. Central banks use judgment too. When it points below zero, they hold near zero and use other tools such as bond buying and guidance about the future.',
        },
      },
      { say: 'That ends the practice unit. Next you meet these tools on the job: a jobs report, a CPI report, a rate decision and a currency scenario.' },
    ],
    recap: [
      'The Taylor rule adds a response to inflation and to the gap. A hot economy gives a high rate; a deep slump can give a negative one.',
      'With rates near zero, central banks use other tools: bond purchases and guidance about future rates.',
      'Check the direction of a quote: dollars per pound rising means the dollar is weaker. Real rate = E × P_foreign ÷ P_home.',
      'Parity says expected depreciation equals the home rate minus the foreign rate. A foreign rate rise weakens the dollar, other things equal.',
    ],
    words: [
      { term: 'output gap', means: 'actual output minus potential, as a percent of potential' },
      { term: 'zero lower bound', means: 'the practical floor near zero for a central bank’s policy rate' },
      { term: 'asset purchases', means: 'a central bank buying bonds to push down longer-term rates' },
      { term: 'forward guidance', means: 'a central bank telling markets what it expects to do with rates' },
      { term: 'appreciate', means: 'to rise in value against another currency' },
      { term: 'depreciate', means: 'to fall in value against another currency' },
    ],
    homework: {
      deed: 'Compare one product’s price in two countries at today’s exchange rate',
      how: '1) Pick a product sold with a listed price in both the U.S. and the euro area (a brand’s own online store works). 2) On FRED open DEXUSEU (U.S. dollars per euro) and note the latest rate. 3) Convert the euro price to dollars: euros × rate. 4) Compute the ratio, euro price in dollars ÷ U.S. price. 5) Note that European prices include sales tax (VAT) and U.S. prices usually do not, and write two lines on what that does to the comparison. Save the page.',
      link: 'https://fred.stlouisfed.org/series/DEXUSEU',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'econ202-9',
    title: 'On the job: reading the jobs report',
    minutes: 14,
    goals: [
      'Name what the jobs report measures and where each number comes from',
      'Use a three-month average and the participation rate to read it fairly',
      'Write a short, honest email that answers a manager’s question',
    ],
    steps: [
      {
        say: 'From today you work the way people paid to do this work do. You are a junior analyst at a regional retailer, and your manager has a question.',
        board: {
          title: 'ECON 202 · Lesson 9: The Jobs Report',
          lines: [
            'A manager’s question',
            'One report, two surveys',
            'Averages beat single months',
            'Telling it plainly in an email',
          ],
        },
      },
      { say: 'Her message reads: “Is hiring cooling? Do we still need to pay a sign-on bonus? Three sentences by noon, please.”' },
      {
        say: 'Your source is the Employment Situation report from the Bureau of Labor Statistics, usually out on the first Friday of the month.',
        board: {
          title: 'The Employment Situation',
          lines: [
            'Payrolls: jobs added or lost, from a survey of employers',
            'Unemployment rate: unemployed ÷ labor force, from households',
            'Participation rate: labor force ÷ working-age population',
            'Average hourly earnings: a read on wage growth',
            'Released by the BLS, usually the first Friday',
          ],
        },
      },
      { say: 'Two surveys sit behind it. Employers report jobs. Households report who works. A self-employed person shows up only in the household one.' },
      { say: 'To be counted as unemployed you must have no job, have looked for work in the last four weeks, and be available to start.' },
      {
        solve: {
          title: 'The unemployment rate',
          prompt: 'A month’s report shows 7.2 million people unemployed and a labor force of 160.0 million. What is the unemployment rate, in percent?',
          answer: 4.5,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Rate = unemployed ÷ labor force.',
            '7.2 ÷ 160.0 = 0.045.',
          ],
          solution: 'Unemployment rate = 7.2 ÷ 160.0 = 0.045, or 4.5%. The labor force counts both the employed and the unemployed.',
          after: 'Four and a half percent. Note that it counts only people looking for work, not everyone without a job.',
        },
      },
      { say: 'People who stop looking leave the labor force and drop out of the rate. So the unemployment rate can fall for a bad reason.' },
      {
        check: {
          ask: 'The unemployment rate falls from 4.6% to 4.5%, but the participation rate falls from 62.4% to 62.0%. What might be happening?',
          replies: ['Hiring surged', 'Some people stopped looking, which lowers the rate without new jobs', 'The labor force grew faster than the population', 'Nothing can be said'],
          right: 1,
          why: 'A falling participation rate means fewer people are in the labor force. Some of the fall in unemployment may be people giving up. Read the two numbers together.',
        },
      },
      {
        say: 'Here is how a careful analyst reads the report.',
        board: {
          title: 'Reading it like a pro',
          lines: [
            'Use a three-month average, not one month',
            'Check the revisions to the last two months',
            'Read the unemployment rate with participation',
            'Compare wage growth with inflation',
            'Write down the release date and the series used',
          ],
        },
      },
      { say: 'One month is noisy. The report is a survey, and earlier months are revised as responses arrive. The release’s notes say how big a change counts.' },
      {
        solve: {
          title: 'A three-month average',
          prompt: 'Payroll gains in the last three months were +180, +120 and +60 (thousand jobs). What is the three-month average, in thousands?',
          answer: 120,
          unit: 'thousand jobs',
          hints: [
            'Add the three and divide by 3.',
            '(180 + 120 + 60) ÷ 3 = 360 ÷ 3.',
          ],
          solution: '(180 + 120 + 60) ÷ 3 = 360 ÷ 3 = 120 thousand jobs a month. Note the trend: 180, then 120, then 60. The average hides a steady slowdown.',
          after: 'The average is 120, but the direction is down. You should say both: the level and the slope.',
        },
      },
      {
        check: {
          ask: 'The last three months of gains were +180, +100 and +110 (thousand), after the middle month was revised up from +60. What is the average?',
          replies: ['100', '110', '130', '150'],
          right: 2,
          why: '(180 + 100 + 110) ÷ 3 = 390 ÷ 3 = 130. Revisions change the answer, so always use the latest figures and say which release they came from.',
        },
      },
      { say: 'Your tools are the BLS release itself, FRED for charts of PAYEMS (payrolls), UNRATE and CIVPART (participation), and a spreadsheet for the averages.' },
      { say: 'The ethics of the job: say what the data show and what they cannot. One report cannot say what next month brings, so never claim it does.' },
      {
        say: 'Now the product. Your manager will read the email, not the spreadsheet.',
        board: {
          title: 'The email, in five lines',
          lines: [
            'Line 1: the answer to her question',
            'Lines 2–3: three numbers, each with units and a date',
            'Line 4: one caution, such as revisions or noise',
            'Line 5: what you will check next',
            'Plain words. No jargon she must look up.',
          ],
        },
      },
      {
        code: {
          title: 'Email to your manager',
          kind: 'write',
          prompt: 'Write an email of 4 to 7 sentences to your manager. Answer her question first, give three numbers with their units, and end with one caution.',
          starter: 'Hi — the jobs report came out. It looked fine to me. More later.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'At least three numbers', count: '\\d+', min: 3 },
            { name: 'Mentions unemployment', uses: 'unemployment', flags: 'i' },
            { name: 'Gives an average', uses: 'average', flags: 'i' },
            { name: 'Ends with a caution', uses: 'caution|revis|noisy|noise|however', flags: 'i' },
          ],
          hints: [
            'Start with the answer: is hiring cooling, yes or no, and what it means for the bonus.',
            'Use an average such as “payrolls grew by an average of 120,000 jobs a month”, and add the unemployment rate.',
            'Finish with a caution, such as “the last two months will be revised”.',
          ],
          solution: 'Hiring looks like it is cooling, but only gently, so I would keep the sign-on bonus for now. Payrolls grew by an average of 120,000 jobs a month over the last three months, down from 180,000 in the first month of that stretch. The unemployment rate is 4.5%, and the participation rate held at 62.0%. One caution: the last two months will be revised, and a single report is noisy. I will check the next release and send you an update the day it comes out.',
          review: 'Is the answer first? Are there three numbers with units and a time frame? Is there one honest caution and no claim about the future?',
          after: 'That is an email a manager can act on: the answer, the evidence, the caution.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which three numbers from a jobs report would you put in an email to a manager, and why those three?',
          example: 'The three-month payroll average, the unemployment rate, and the participation rate, because together they show hiring, slack and who is looking.',
        },
      },
      { say: 'Next time: the CPI report, and a contract that depends on it.' },
    ],
    recap: [
      'The jobs report has payrolls (from employers) and the unemployment and participation rates (from households).',
      'Read the unemployment rate with the participation rate. A fall can come from people leaving the labor force.',
      'Use a three-month average, use the latest revised figures, and say what the report cannot tell you.',
      'A good email answers first, gives three numbers with units, adds one caution, and says what you will watch next.',
    ],
    words: [
      { term: 'payrolls', means: 'the count of jobs on employers’ books; the monthly change is the headline number' },
      { term: 'labor force', means: 'people who are employed plus people unemployed and looking for work' },
      { term: 'participation rate', means: 'the labor force as a share of the working-age population' },
      { term: 'revision', means: 'a later correction to an earlier figure when more data come in' },
      { term: 'three-month average', means: 'the mean of the last three months, used to smooth out noise' },
    ],
    homework: {
      deed: 'Chart 12 months of job gains and write a short note on them',
      how: '1) On FRED open PAYEMS and set units to “Change, Thousands of Persons”. 2) Download the last 12 months into a spreadsheet. 3) Add a column with the three-month average. 4) Add the latest UNRATE and CIVPART. 5) Write a note of four sentences to an imagined manager: answer first, three numbers, one caution. Save the sheet and the note.',
      link: 'https://fred.stlouisfed.org/series/PAYEMS',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'econ202-10',
    title: 'On the job: the CPI report and a contract',
    minutes: 14,
    goals: [
      'Compute year-over-year and annualized monthly inflation from the index',
      'Say how headline, core and the Fed’s own measure differ',
      'Price a contract with a CPI escalator and recommend a choice',
    ],
    steps: [
      {
        say: 'Today you are a purchasing manager at a small furniture maker. A supplier has sent a contract, and the owner wants your advice.',
        board: {
          title: 'ECON 202 · Lesson 10: The CPI Report',
          lines: [
            'The index and the inflation rate',
            'Headline, core and the Fed’s measure',
            'An escalator clause',
            'A recommendation, in writing',
          ],
        },
      },
      { say: 'The supplier offers two ways to set next year’s price for lumber: a fixed 3% increase, or an increase equal to inflation, measured by the CPI.' },
      { say: 'The owner asks, “Which is cheaper? And what is the CPI anyway?” Start with the second question.' },
      { say: 'Your tools are the BLS’s CPI release, FRED for the series, and a spreadsheet. Every number you give her should name its month and its source.' },
      {
        say: 'The Consumer Price Index prices a basket of goods and services each month. The report gives an index level, and you work out the rate.',
        board: {
          title: 'From index to inflation',
          lines: [
            'CPI-U is an index: a made-up base year equals 100',
            'Year over year: (index now ÷ index a year ago − 1) × 100',
            'Monthly rate annualized: (1 + m)^12 − 1',
            'Core CPI leaves out food and energy',
            'Headline CPI includes everything',
          ],
        },
      },
      {
        solve: {
          title: 'Year-over-year inflation',
          prompt: 'The CPI index was 250.0 a year ago and is 256.0 now. What is the inflation rate over the year, in percent?',
          answer: 2.4,
          unit: 'percent',
          hints: [
            'Rate = (256.0 ÷ 250.0 − 1) × 100.',
            '256 ÷ 250 = 1.024.',
          ],
          solution: '256.0 ÷ 250.0 = 1.024, so inflation is 2.4% over the year.',
          after: 'Two point four percent. The index level means nothing by itself; the change is what counts.',
        },
      },
      { say: 'Headline CPI moves with gasoline and groceries. Core leaves them out because they swing so much, so it often shows the underlying trend better.' },
      {
        say: 'The Fed’s 2% target is on a different measure: the price index for personal consumption expenditures, or PCE.',
        board: {
          title: 'CPI versus PCE',
          lines: [
            'CPI: a fixed basket of what urban households buy',
            'PCE: a broader measure, from business records',
            'Housing weighs more in the CPI than in PCE',
            'The two usually move together, but not exactly',
            'The Fed’s 2% target is on PCE',
          ],
        },
      },
      { say: 'So when you read that the Fed is near target, check which measure the speaker means. Mixing them up is a common slip.' },
      {
        solve: {
          title: 'One month, annualized',
          prompt: 'Prices rose 0.3% in one month. If that pace lasted all year, what would annual inflation be? Compute (1 + 0.003)^12 − 1, in percent.',
          answer: 3.66,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Raise 1.003 to the 12th power on a calculator.',
            '1.003^12 is about 1.0366, so 3.66%.',
          ],
          solution: '1.003^12 = 1.0366, so 3.66% a year. A quick check: 12 × 0.3 = 3.6, which is close because the monthly rate is small.',
          after: 'Three point seven. Analysts annualize monthly numbers to compare them with the 2% target, but one month is noisy, so they never lean on one.',
        },
      },
      {
        check: {
          ask: 'Inflation falls from 4% to 3%. The owner says, “So lumber will cost less next year.” What do you answer?',
          replies: ['Yes, prices are falling', 'Not necessarily: prices still rise 3%, only more slowly', 'Yes, but only for core goods', 'No, prices are unchanged'],
          right: 1,
          why: 'Inflation is the rate of rising prices. A fall from 4% to 3% means prices still rise, at a slower pace. Be precise about this with a manager.',
        },
      },
      {
        say: 'Now the contract, and the traps hidden in its words.',
        board: {
          title: 'An escalator clause, read carefully',
          lines: [
            'Which index: CPI-U, or CPI-W (the one for Social Security)?',
            'Seasonally adjusted or not? Contracts use not adjusted',
            'Which two months: same months each year',
            'A cap or a floor on the increase?',
            'The base price the increase applies to',
          ],
        },
      },
      { say: 'Contracts usually use the not-seasonally-adjusted index because it is never revised. The adjusted index changes later, which would reopen the price.' },
      {
        solve: {
          title: 'Price the escalator',
          prompt: 'The supplier’s current lumber price is $50,000 a year. The CPI rises 3.2% over the year. What would the CPI-linked price be next year, in dollars?',
          answer: 51600,
          unit: 'dollars',
          accept: ['$51,600', '51,600'],
          hints: [
            'New price = 50,000 × (1 + 0.032).',
            '50,000 × 1.032 = 51,600.',
          ],
          solution: '$50,000 × 1.032 = $51,600. The fixed 3% option would have been $51,500, so here the fixed price is $100 cheaper.',
          after: 'The fixed option wins at 3.2% inflation, by $100. Below 3% the CPI-linked one wins. What matters is what you expect, and how wrong you could be.',
        },
      },
      {
        check: {
          ask: 'You expect inflation around 2.5%, but it could reach 5%. The CPI-linked contract has no cap. What is the real trade-off?',
          replies: ['None: the CPI always costs less', 'The CPI deal is cheaper if you are right, but has no limit if inflation surprises up', 'The fixed deal is risky because it changes', 'Both cost exactly the same'],
          right: 1,
          why: 'Linked to the CPI, you pay less when inflation is low and more when it is high, with no upper limit. A fixed price gives certainty. A cap on the CPI option can give some of each.',
        },
      },
      { say: 'A word on ethics. You are advising your employer. Give the owner the choice that fits the facts, even if the supplier’s rep would like the other.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why an escalator tied to the CPI can cost more or less than a fixed increase, and what a cap does.',
          look: ['inflation', 'fixed', 'cap', 'risk'],
          model: 'A CPI-linked price rises with actual inflation, so it costs less than a fixed increase when inflation is low and more when it is high. A cap limits how high it can go, which reduces the owner’s risk.',
        },
      },
      {
        code: {
          title: 'Recommendation to the owner',
          kind: 'write',
          prompt: 'Write 4 to 7 sentences to the owner: which contract you recommend, why, one number to support it, and the risk of your choice.',
          starter: 'We should probably take the fixed one. It is simpler.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Names the CPI', uses: 'CPI' },
            { name: 'At least three numbers', count: '\\d+', min: 3 },
            { name: 'Names a risk', uses: 'risk|cap|if inflation|surpris', flags: 'i' },
          ],
          hints: [
            'Start with the recommendation in one sentence.',
            'Support it with a number, like the cost at 3.2% inflation, and say what you expect inflation to be.',
            'End with the risk, such as no cap on the CPI deal.',
          ],
          solution: 'I recommend the fixed 3% increase. It would put next year’s lumber bill at $51,500, which is within $100 of the CPI-linked price if inflation runs at 3.2%. The CPI option is cheaper only if inflation stays under 3%, and the contract has no cap. If inflation surprises us at 5%, we would pay $52,500 instead. I would rather know the cost now, and if the supplier will add a cap on the CPI option, I would look at it again.',
          review: 'Does it give a clear recommendation first, support it with numbers, and name the risk honestly?',
          after: 'A clear recommendation, the numbers behind it, and the risk named. That is how an analyst earns the owner’s trust.',
        },
      },
      { say: 'Next time: a central bank decision, and what it means for a loan.' },
    ],
    recap: [
      'Year-over-year inflation is (index now ÷ index a year ago − 1). An annualized month is (1 + m)^12 − 1, and a single month is noisy.',
      'Headline CPI includes food and energy; core leaves them out. The Fed’s 2% target is on PCE, not the CPI.',
      'In a contract, read which index, adjusted or not, which months, and whether there is a cap or a floor.',
      'Compare options at the inflation you expect and at a bad surprise. Fixed gives certainty; CPI-linked has no upper limit unless capped.',
    ],
    words: [
      { term: 'CPI', means: 'the Consumer Price Index, which tracks the cost of a typical basket of goods and services' },
      { term: 'core inflation', means: 'inflation leaving out the volatile food and energy prices' },
      { term: 'PCE price index', means: 'the price measure the Federal Reserve uses for its 2% target' },
      { term: 'annualize', means: 'to restate a one-month change as the yearly rate it would equal if it continued' },
      { term: 'escalator clause', means: 'a contract term that raises the price in step with an index such as the CPI' },
      { term: 'cap', means: 'an upper limit on how much a price can rise under a contract' },
    ],
    homework: {
      deed: 'Compute 12 months of CPI inflation and price a contract escalator',
      how: '1) On FRED open CPIAUCNS (CPI, not seasonally adjusted) and CPILFESL (core). Download the last 25 months of the index. 2) Compute the year-over-year rate for each of the last 12 months for both. 3) Compute the latest month’s change annualized, using the seasonally adjusted CPILFESL (monthly changes in the unadjusted index swing with the seasons). 4) Price a $10,000 yearly contract with a CPI escalator and with a fixed 3% increase, using the latest year-over-year rate. 5) Write two sentences saying which is cheaper and why that could change. Save the sheet.',
      link: 'https://www.bls.gov/cpi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'econ202-11',
    title: 'On the job: the Fed, the curve and a loan',
    minutes: 14,
    goals: [
      'Read an FOMC statement, a target range and a dot plot for what they say',
      'Work out the rate on a floating loan and what a cut would change',
      'Explain a rate trade-off honestly, without promising what the Fed will do',
    ],
    steps: [
      {
        say: 'Today you work at a community bank. A small business owner is borrowing $200,000 and asks, “Should I fix my rate or let it float?”',
        board: {
          title: 'ECON 202 · Lesson 11: Rates and a Loan',
          lines: [
            'What the Fed announces',
            'How a floating loan is priced',
            'The yield curve as a clue',
            'Explaining a trade-off honestly',
          ],
        },
      },
      { say: 'Your job is not to predict the Fed. It is to show the owner how each choice behaves if rates go up, or down, or stay put.' },
      {
        say: 'First, what the Fed publishes after each meeting.',
        board: {
          title: 'What the Fed publishes',
          lines: [
            'FOMC statement: the target range for the federal funds rate',
            'Eight scheduled meetings a year',
            'Summary of Economic Projections, each quarter',
            'The dot plot: each member’s own rate projection',
            'A dot is a view, never a promise',
          ],
        },
      },
      { say: 'The Fed’s own words matter too. Statements often say future moves depend on “incoming data,” which is a polite way of saying that it has not decided.' },
      { say: 'The statement gives a range, like 3.50% to 3.75%. The numbers in today’s example are made up, but the method is the real one.' },
      { say: 'Many business loans float on a benchmark. Prime is a common one, and it has long been set 3 points above the top of the Fed’s target range.' },
      {
        solve: {
          title: 'The floating rate today',
          prompt: 'The target range is 3.50% to 3.75%. Prime is 3 points above the top of the range. The loan floats at prime plus 1 point. What is the loan’s rate now, in percent?',
          answer: 7.75,
          unit: 'percent',
          hints: [
            'Prime = 3.75 + 3.',
            'Prime is 6.75. Add the 1 point: 7.75.',
          ],
          solution: 'Prime = 3.75 + 3 = 6.75%. The loan floats at prime plus 1 = 7.75%.',
          after: 'Seven and three-quarters. When the Fed moves, this rate moves with it, usually at once.',
        },
      },
      { say: 'The fixed offer from the bank is 7.50%. So the floating loan costs a quarter point more today. Why would anyone choose it?' },
      { say: 'Because the Fed might cut. If it does, the floating rate falls and the fixed rate stays. If it raises rates instead, the floating rate rises.' },
      {
        solve: {
          title: 'What a cut is worth',
          prompt: 'The Fed cuts by 0.5 points and prime follows. The loan floats at prime plus 1, and the fixed rate is 7.50%. On a $200,000 balance, how many dollars a year does floating then save compared with fixed?',
          answer: 500,
          unit: 'dollars a year',
          hints: [
            'Floating becomes 7.75 − 0.5 = 7.25%.',
            'The gap to 7.50% is 0.25 points. 0.25% of $200,000 is $500.',
          ],
          solution: 'Floating falls to 7.75 − 0.5 = 7.25%. That is 0.25 points under the 7.50% fixed rate. 0.0025 × $200,000 = $500 a year.',
          after: 'Five hundred a year. A half-point cut only just beats fixed, while a half-point rise would cost three times as much. That asymmetry is the question.',
        },
      },
      {
        check: {
          ask: 'The Fed’s dot plot shows most members expect rates to fall over the next year. What can you tell the owner?',
          replies: ['Rates will definitely fall', 'The members’ own views point lower, but the Fed has revised such projections before', 'The floating loan is a sure winner', 'The dots set the loan rate'],
          right: 1,
          why: 'A dot is one member’s projection at that time. They change as data change. You can report the view; you cannot promise the outcome.',
        },
      },
      {
        say: 'The yield curve is another clue. It plots Treasury yields by length of loan.',
        board: {
          title: 'The yield curve',
          lines: [
            'Normal: longer loans yield more than shorter ones',
            'Spread = 10-year yield − 2-year yield (FRED: T10Y2Y)',
            'A negative spread is an inverted curve',
            'Inversion has often come before recessions',
            'It is a clue, not a clock',
          ],
        },
      },
      {
        solve: {
          title: 'The spread',
          prompt: 'The 2-year Treasury yields 4.2% and the 10-year yields 3.9%. What is the 10-year minus 2-year spread, in percentage points?',
          answer: -0.3,
          unit: 'points',
          hints: [
            'Spread = 10-year − 2-year.',
            '3.9 − 4.2 = −0.3.',
          ],
          solution: 'Spread = 3.9 − 4.2 = −0.3 points. The curve is inverted: markets are pricing lower short-term rates later.',
          after: 'Negative 0.3. Many investors read this as a sign that rates are expected to fall, often because growth is expected to slow.',
        },
      },
      {
        check: {
          ask: 'The curve is inverted. What is the best use of that fact when advising the owner?',
          replies: ['It proves a recession starts in six months', 'It means floating rates will fall by next year', 'One clue that markets expect lower rates later, shared with a caveat', 'It means fixed rates are illegal'],
          right: 2,
          why: 'An inverted curve has often come before recessions, with long and uneven delays. Treat it as a clue and say so, not a forecast.',
        },
      },
      { say: 'The ethics are plain. Do not promise what the Fed will do. Show the cost in each case. For a loan this size, the owner should also see an accountant.' },
      {
        say: 'Your note to the owner has a shape too.',
        board: {
          title: 'The note, in five lines',
          lines: [
            'Today’s two rates, side by side',
            'What a cut and a rise each do, in dollars a year',
            'What the Fed and the curve suggest, with caveats',
            'What cannot be known',
            'Next step: talk to the lender and an accountant',
          ],
        },
      },
      {
        code: {
          title: 'A note on fixed or floating',
          kind: 'write',
          prompt: 'Write 4 to 7 sentences to the owner laying out the trade-off between the fixed 7.50% loan and the floating 7.75% one, without promising what the Fed will do.',
          starter: 'Floating is better because rates are going down. Trust me.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Mentions fixed and floating', uses: 'fixed' },
            { name: 'Mentions floating or variable', uses: 'floating|variable', flags: 'i' },
            { name: 'Gives a dollar figure', uses: '\\$\\s?\\d' },
            { name: 'Admits what cannot be known', uses: 'cannot|can’t|no one|uncertain|not certain|may not', flags: 'i' },
            { name: 'No promises', lacks: 'trust me|guarantee|definitely|for sure', flags: 'i' },
          ],
          hints: [
            'Set the two rates side by side: 7.50% fixed and 7.75% floating today.',
            'Say what a 0.5-point cut and a 0.5-point rise would each do, in dollars a year on $200,000.',
            'Say plainly that no one can know what the Fed will do, and suggest talking with the lender and an accountant.',
          ],
          solution: 'Today the fixed loan costs 7.50% and the floating loan 7.75%, so floating starts a quarter point higher. If the Fed cuts by half a point, floating falls to 7.25% and saves about $500 a year on $200,000. If it raises by half a point, floating costs about $1,500 a year more than fixed. The Fed’s own projections lean toward cuts, but they have changed before, and no one can know what it will do. Fixed buys certainty, floating buys a bet on lower rates. Please go over both with the lender and an accountant.',
          review: 'Does it give both rates, the cost of a cut and a rise in dollars, and an honest line on what cannot be known?',
          after: 'Both choices laid out, with dollars and without promises. That is the job.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to a friend why a dot plot is a projection and not a promise, and why that matters when advising someone about a loan.',
          look: ['projection', 'promise', 'revised', 'uncertain'],
          model: 'A dot is one Fed member’s view of where rates may go, based on today’s data. It changes when the data change. So you can tell a borrower what members expect, but you cannot promise it, and a choice should hold up if the Fed is wrong.',
        },
      },
      { say: 'Next time: a scenario memo for a company that sells abroad.' },
    ],
    recap: [
      'The FOMC statement gives the target range for the federal funds rate; the dot plot is each member’s projection, not a promise.',
      'A floating loan moves with its benchmark. Prime has long sat 3 points above the top of the Fed’s range.',
      'The 10-year minus 2-year spread below zero is an inverted curve: a clue that rates may fall, not a timer for a recession.',
      'Lay out each choice in dollars under a cut, a hold and a rise. Say what cannot be known, and send big decisions to a lender and an accountant.',
    ],
    words: [
      { term: 'FOMC', means: 'the Federal Open Market Committee, the group that sets the Fed’s target rate' },
      { term: 'federal funds rate', means: 'the interest rate banks charge each other, which the Fed targets' },
      { term: 'prime rate', means: 'a benchmark bank lending rate, long set 3 points above the top of the Fed’s target range' },
      { term: 'dot plot', means: 'a chart of each FOMC member’s own projection of the future policy rate' },
      { term: 'yield curve', means: 'a chart of Treasury yields across loan lengths' },
      { term: 'inverted curve', means: 'when short-term yields exceed long-term yields' },
    ],
    homework: {
      deed: 'Summarize the latest Fed decision in five lines with a curve chart',
      how: '1) On the Federal Reserve’s site open the most recent FOMC statement. 2) Write down the target range, the date, and one sentence from the statement about inflation. 3) Open that meeting’s Summary of Economic Projections and note the median projected rate for the end of this year. 4) On FRED chart T10Y2Y for the last two years and screenshot it. 5) Write a five-line summary with a caveat. Save the page.',
      link: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'econ202-12',
    title: 'On the job: a strong-dollar scenario memo',
    minutes: 14,
    goals: [
      'Build a base, strong-dollar and weak-dollar scenario for a small exporter',
      'Show how a currency move reaches profit, and what the firm might do',
      'Write a scenario memo that states assumptions and limits plainly',
    ],
    steps: [
      {
        say: 'Last case of the unit. You are in finance at a small company that sells machine parts to Europe. The chief financial officer has a question for you.',
        board: {
          title: 'ECON 202 · Lesson 12: A Scenario Memo',
          lines: [
            'A CFO’s question',
            'A scenario table in a spreadsheet',
            'Options the firm has',
            'Stating assumptions and limits',
          ],
        },
      },
      { say: 'She asks: “If the dollar gets stronger against the euro, what does that do to our profit? Give me a one-page memo with a few cases.”' },
      { say: 'Here is the firm. It sells a part for €1,000 in euros. Its costs are in dollars: $800 a part. Today a euro is worth $1.10.' },
      {
        say: 'Start by writing the three cases in a table. Analysts call this scenario analysis.',
        board: {
          title: 'The scenario table',
          lines: [
            'Price €1,000 · cost $800 per part',
            'Base: E = $1.10 → revenue $1,100, margin $300',
            'Strong dollar: E = $1.00 → revenue $1,000',
            'Weak dollar: E = $1.20 → revenue $1,200',
            'Margin = revenue − cost',
          ],
        },
      },
      {
        solve: {
          title: 'The strong-dollar margin',
          prompt: 'Using the table, at E = $1.00 per euro the part’s revenue is $1,000 and cost is $800. What is the margin per part, in dollars?',
          answer: 200,
          unit: 'dollars',
          hints: [
            'Margin = revenue − cost.',
            '1,000 − 800 = 200.',
          ],
          solution: 'Revenue at E = 1.00 is €1,000 × 1.00 = $1,000. Margin = 1,000 − 800 = $200 per part. At the base rate it was $300.',
          after: 'Two hundred dollars, down from three hundred. A euro worth about 9% fewer dollars cut the margin by a third.',
        },
      },
      { say: 'Why so big? Costs are in dollars and do not move. The whole currency move lands on the margin, a small gap between two big numbers.' },
      {
        check: {
          ask: 'Which is true when the dollar strengthens, for a U.S. firm that prices in euros and pays costs in dollars?',
          replies: ['Revenue in dollars rises', 'Revenue in dollars falls while costs stay the same, so the margin shrinks', 'Costs fall along with revenue', 'Nothing changes'],
          right: 1,
          why: 'Each euro converts into fewer dollars, so dollar revenue falls. Dollar costs are unchanged, so the margin takes the hit.',
        },
      },
      { say: 'The firm has options. It could raise its euro price, but buyers may then buy fewer parts. It could shift some costs into euros. Or it could hedge.' },
      {
        solve: {
          title: 'Price to restore the margin',
          prompt: 'At E = $1.00 per euro, what euro price per part would bring the dollar margin back to $300, with costs of $800?',
          answer: 1100,
          unit: 'euros',
          accept: ['€1,100', '1,100'],
          hints: [
            'You need revenue of 800 + 300 = $1,100.',
            'At $1.00 per euro, $1,100 is €1,100.',
          ],
          solution: 'Needed dollar revenue is 800 + 300 = $1,100. At $1.00 per euro that means a price of €1,100, a rise of 10%.',
          after: 'A 10% price rise restores the margin on paper. Whether buyers accept it is the next question.',
        },
      },
      {
        check: {
          ask: 'The firm raises its euro price 10%, and the number of parts it sells falls 12%. What happens to its euro revenue?',
          replies: ['It rises 10%', 'It falls about 3%', 'It falls 12%', 'It is unchanged'],
          right: 1,
          why: '1.10 × 0.88 = 0.968, so revenue falls about 3.2%. A price rise only helps if buyers do not cut back by more than the price rose. That is the demand elasticity at work.',
        },
      },
      {
        say: 'A memo is more than numbers. It states what you assumed and what you do not know.',
        board: {
          title: 'The assumptions list',
          lines: [
            'Exchange rates: base, strong and weak, with the source and date',
            'Volume: unchanged in every case (a simplification)',
            'Costs: all in dollars and fixed',
            'No hedging in the base cases',
            'Name what is left out and why it could matter',
          ],
        },
      },
      { say: 'Hedging locks in a rate ahead of time, for instance with a bank’s forward contract. It has costs and rules, so ask a bank and an accountant.' },
      { say: 'The ethics: do not make any case look more certain than it is. Three scenarios are a range, not a forecast. Say which you think likeliest, and why.' },
      { say: 'Cite your data and its date. Economic figures are revised, and an exchange rate moves by the hour. A reader should know which numbers you saw.' },
      {
        say: 'Put the memo together in this order, and keep it to one page.',
        board: {
          title: 'The one-page memo',
          lines: [
            'The answer first: how much margin is at stake',
            'The scenario table, three rows',
            'One or two options and their trade-offs',
            'Assumptions and what you left out',
            'Source and date of every number',
          ],
        },
      },
      {
        code: {
          title: 'The scenario memo',
          kind: 'write',
          prompt: 'Write a memo of 5 to 8 sentences to the CFO. Give the base, strong-dollar and weak-dollar margins, one thing the firm could do, and the assumptions behind the numbers.',
          starter: 'The dollar might get stronger and that would hurt us. We should watch it.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: '5 to 8 sentences', sentences: [5, 8] },
            { name: 'Names the base case', uses: 'base', flags: 'i' },
            { name: 'Names the strong-dollar case', uses: 'strong', flags: 'i' },
            { name: 'Names the weak-dollar case', uses: 'weak', flags: 'i' },
            { name: 'At least four numbers', count: '\\d+', min: 4 },
            { name: 'States assumptions', uses: 'assum', flags: 'i' },
          ],
          hints: [
            'Give the three margins per part: $300 base, $200 strong dollar, $400 weak dollar.',
            'Name one option, such as raising the euro price to €1,100 or asking the bank about a hedge.',
            'Say what you assumed: costs fixed in dollars, sales volume unchanged, rates from a stated source and date.',
          ],
          solution: 'Our margin per part depends on the dollar. In the base case, at $1.10 per euro, it is $300. In the strong-dollar case, at $1.00, it falls to $200, a drop of a third. In the weak-dollar case, at $1.20, it rises to $400. One option is to raise our euro price to €1,100 if buyers will accept it, or to ask the bank about a hedge. These numbers assume our costs stay at $800 in dollars and that we sell the same number of parts, which may not hold. Exchange rates are from FRED as of this week and will move.',
          review: 'Are the three margins correct, is there one option, and are the assumptions and limits stated plainly?',
          after: 'Three cases, one option and your assumptions in the open. A CFO can work with that.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Name two assumptions in your memo that could be wrong, and how each would change the answer if it were.',
          example: 'Sales volume staying the same could be wrong: if buyers cut back after a price rise, the weak-dollar gain shrinks.',
        },
      },
      { say: 'That closes the work unit. Next, you take one project from start to finish: a briefing on the economy, built from real data, and yours to keep.' },
    ],
    recap: [
      'Scenario analysis sets out a base case and a few alternatives, each with its inputs and result, in a table.',
      'A currency move lands on the margin: dollar revenue changes while dollar costs do not, so a small move can cut profit a lot.',
      'The firm’s options are a price change, shifting costs into the sales currency, or hedging with a bank. Test each against how buyers react.',
      'A good memo states its assumptions, cites its data and date, and says that three scenarios are a range, not a forecast.',
    ],
    words: [
      { term: 'scenario analysis', means: 'working out results under a few different assumptions, such as base, best and worst case' },
      { term: 'margin', means: 'revenue minus cost, the money a sale leaves after paying its costs' },
      { term: 'hedge', means: 'a deal that locks in a rate or price ahead of time to reduce risk' },
      { term: 'forward contract', means: 'an agreement to exchange money at a rate fixed today for a date in the future' },
      { term: 'assumption', means: 'a thing you take as given, which you must state so a reader can judge it' },
    ],
    homework: {
      deed: 'Build a three-scenario exchange-rate sheet and write a four-sentence memo',
      how: '1) On FRED open DEXUSEU and look at the last five years of the chart; note the highest, lowest and latest values. 2) Invent a product: a euro price and a dollar cost. 3) In a spreadsheet, compute revenue and margin at the high, low and latest rates. 4) Compute the euro price needed to restore the latest-rate margin at the worst rate. 5) Write a four-sentence memo stating your assumptions. Save the sheet and the memo.',
      link: 'https://fred.stlouisfed.org/series/DEXUSEU',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'econ202-13',
    title: 'Your project: plan an economy briefing',
    minutes: 13,
    goals: [
      'Name a reader and a question your briefing can truly answer',
      'Choose six data series and say why each is there',
      'Write down your backtest and what would change your mind',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you carry one project from a blank page to something you can show an employer or a professor.',
        board: {
          title: 'ECON 202 · Lesson 13: Plan Your Briefing',
          lines: [
            'The project in one sentence',
            'A reader and a question',
            'Six series from FRED',
            'The backtest, and what would change your mind',
          ],
        },
      },
      { say: 'The project: a one-page briefing on where the U.S. economy stands, built from real data in a spreadsheet, with a Taylor-rule check on a past stretch.' },
      { say: 'Why this one? Reading data and saying what it means is what analysts at banks, firms and agencies do all day. And it uses everything in this course.' },
      { say: 'It is also yours to keep. You can update it every quarter with fresh numbers and watch the economy move.' },
      {
        say: 'Every good briefing starts with a person and a question.',
        board: {
          title: 'A reader and a question',
          lines: [
            'Reader: a real person, such as a family member or classmate',
            'Question: one the data can answer, in one line',
            'Good: “Is the economy running hot or cool?”',
            'Bad: “Will there be a recession next year?”',
            'The page must answer in its first sentence',
          ],
        },
      },
      { say: 'Why is the bad question bad? Nobody can read next year’s recession off a spreadsheet. A question you cannot answer makes a page that only pretends to.' },
      {
        say: 'Now pick six series. These are the ones I suggest, all free on FRED.',
        board: {
          title: 'Six series',
          lines: [
            'GDPC1: real GDP · GDPPOT: potential GDP (the gap)',
            'UNRATE: the unemployment rate',
            'PCEPILFE: core PCE price index (inflation)',
            'FEDFUNDS: the effective federal funds rate',
            'DGS10: the 10-year Treasury yield',
          ],
        },
      },
      { say: 'GDP is quarterly, the others monthly or daily. FRED can turn them into quarterly averages for you. Mixing frequencies is a classic source of errors.' },
      { say: 'PCEPILFE is an index, not a rate. You will compute the year-over-year change yourself, so you understand every number on the page.' },
      {
        solve: {
          title: 'Inflation from an index',
          prompt: 'The core PCE price index was 120.0 a year ago and is 123.0 now. What is year-over-year inflation, in percent?',
          answer: 2.5,
          unit: 'percent',
          hints: [
            'Rate = (now ÷ a year ago − 1) × 100.',
            '123 ÷ 120 = 1.025.',
          ],
          solution: '123.0 ÷ 120.0 = 1.025, so inflation is 2.5% over the year. This is the same method as for the CPI, now applied to the Fed’s measure.',
          after: 'Two and a half percent. That is a number you will compute for real in the next lesson.',
        },
      },
      {
        check: {
          ask: 'Which two FRED series give you the output gap?',
          replies: ['UNRATE and FEDFUNDS', 'GDPC1 and GDPPOT', 'PCEPILFE and DGS10', 'FEDFUNDS and GDPPOT'],
          right: 1,
          why: 'The gap is (actual − potential) ÷ potential. Actual real GDP is GDPC1 and the CBO’s estimate of potential is GDPPOT.',
        },
      },
      {
        say: 'Now the backtest. Pick a past stretch of at least eight quarters. Each quarter, compute the Taylor rule and compare it with the actual policy rate.',
      },
      { say: 'Some economists argued the Fed kept rates below what such rules suggested in 2021 and 2022. Your data will tell you what they say for your period.' },
      {
        say: 'Last piece of planning: decide your test before you look at the results.',
        board: {
          title: 'What would change my mind',
          lines: [
            'Write the claim you expect before you build anything',
            'Write what result would show the claim is weak',
            'Example: a gap under 1 point is not much of a claim',
            'Deciding first keeps you honest with yourself',
            'You can still be surprised, and say so',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a question your data could really answer?',
          replies: ['Will the Fed cut next month?', 'Was the policy rate above or below the Taylor rule in 2022?', 'Will the dollar rise next year?', 'Is the economy fair?'],
          right: 1,
          why: 'Looking back at published data, you can compute what the rule said and compare it with the actual rate. The others ask for a forecast or a value judgment.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write a plan of 5 to 9 sentences: your reader, your question, your six series by their FRED names, your backtest period, and what result would change your mind.',
          starter: 'I will make a page about the economy.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'Names a reader', uses: 'reader|read by|for my|audience', flags: 'i' },
            { name: 'Names GDPC1', uses: 'GDPC1' },
            { name: 'Names UNRATE', uses: 'UNRATE' },
            { name: 'Names FEDFUNDS', uses: 'FEDFUNDS' },
            { name: 'States a backtest period', uses: 'backtest|quarters|from 20', flags: 'i' },
            { name: 'Says what would change your mind', uses: 'change my mind|would show|if the gap|weak', flags: 'i' },
          ],
          hints: [
            'Say who will read the page and the one question it answers.',
            'List the six: GDPC1, GDPPOT, UNRATE, PCEPILFE, FEDFUNDS and DGS10, each with a few words on why.',
            'End with the period you will test and what result would change your mind.',
          ],
          solution: 'My reader is my cousin, who is deciding whether to wait on a big purchase. My question is whether the economy is running hot or cool. I will use GDPC1 and GDPPOT for the output gap, UNRATE for jobs, PCEPILFE for inflation, FEDFUNDS for the policy rate and DGS10 for long rates. I will backtest the Taylor rule over eight quarters, from 2021 to 2022, against FEDFUNDS. I expect the rule to sit above the actual rate. If the gap between them is under one point, I would say the claim is weak, and that would change my mind.',
          review: 'Is there a named reader and a question the data can answer, the six series with a reason, a backtest period, and a result that would change his mind?',
          after: 'That is a real plan: a reader, a question, six series and a test written down before the data. Now go and do it.',
        },
      },
      {
        note: {
          prompt: 'Write the claim you expect your data to show, and the result that would make you drop it.',
          example: 'I expect the rule to say higher than the actual rate. If they differ by under a point, I will drop the claim.',
        },
      },
      { say: 'Next time: you build the spreadsheet.' },
    ],
    recap: [
      'A briefing starts with a reader and one question the data can answer, such as “Is the economy running hot or cool?”',
      'Six series cover the page: GDPC1 and GDPPOT, UNRATE, PCEPILFE, FEDFUNDS and DGS10. Watch frequencies and units.',
      'The backtest compares the Taylor rule with the actual policy rate over a past stretch of at least eight quarters.',
      'Write the claim you expect, and the result that would change your mind, before you look at the data.',
    ],
    words: [
      { term: 'briefing', means: 'a short document that tells a busy reader where things stand and what it means' },
      { term: 'FRED', means: 'the Federal Reserve Bank of St. Louis’s free database of economic data' },
      { term: 'backtest', means: 'checking a rule or idea against past data to see how it would have done' },
      { term: 'frequency', means: 'how often a data series is reported: daily, monthly or quarterly' },
      { term: 'potential GDP', means: 'the economy’s estimated output at normal full employment' },
    ],
    homework: {
      deed: 'Write your one-page project plan: reader, question, six series, backtest',
      how: '1) Pick a real reader and write your question in one line. 2) List your six FRED series by ID and one reason each. 3) Pick a backtest period of at least eight quarters. 4) Write the claim you expect and the result that would change your mind. 5) Check on FRED that each series has data for your period, and note its frequency. Save the page.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'econ202-14',
    title: 'Your project: build the sheet',
    minutes: 14,
    goals: [
      'Bring FRED data into a spreadsheet and line it up by date',
      'Compute the output gap, inflation and the Taylor-rule rate',
      'Make a chart whose title states its finding and cites its source',
    ],
    steps: [
      {
        say: 'Today you build. The homework is the lesson: by the end of the week you should have a working spreadsheet of your own.',
        board: {
          title: 'ECON 202 · Lesson 14: Build the Sheet',
          lines: [
            'Get the data and keep it clean',
            'Compute the gap, inflation and the rule',
            'Chart it honestly',
            'Label everything and cite the source',
          ],
        },
      },
      {
        say: 'First, getting the data in. This is the part where most small mistakes begin.',
        board: {
          title: 'Getting the data in',
          lines: [
            'On each series’ FRED page, use Download for CSV or Excel',
            'Or use Edit Graph: set frequency to quarterly, average',
            'Import to Google Sheets or Excel, one tab per series',
            'Never edit the raw tabs; compute in new columns',
            'Keep a Sources tab: series ID and download date',
          ],
        },
      },
      { say: 'FRED labels a quarter with its first day, so 2025-01-01 means the first quarter. Line your series up on that date, never on row numbers.' },
      { say: 'A one-row slip pairs one quarter’s inflation with another’s gap. Everything still computes, and the answer is quietly wrong. That is the worst error.' },
      {
        say: 'Now the three formulas, each in its own labeled column.',
        board: {
          title: 'Three formulas',
          lines: [
            'Gap (%) = (GDPC1 − GDPPOT) ÷ GDPPOT × 100',
            'Inflation (%) = (PCE now ÷ PCE four quarters ago − 1) × 100',
            'Rule (%) = 2 + π + 0.5(π − 2) + 0.5 × gap',
            'Put the 2s in labeled cells, so you can change them',
            'Example gap: 22,000 vs 22,500 is −2.2%',
          ],
        },
      },
      {
        solve: {
          title: 'The gap column',
          prompt: 'In one quarter GDPC1 is 22,000 and GDPPOT is 22,500 (billions of chained dollars). What is the output gap, in percent, to one decimal?',
          answer: -2.2,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Gap = (22,000 − 22,500) ÷ 22,500 × 100.',
            '−500 ÷ 22,500 = −0.0222, which is −2.2%.',
          ],
          solution: '(22,000 − 22,500) ÷ 22,500 = −0.0222, so the gap is −2.2%. Output is a little over 2% below potential.',
          after: 'Negative 2.2. Notice that you multiply by 100, so the gap is in percent, which is the unit the rule wants.',
        },
      },
      {
        solve: {
          title: 'The rule column',
          prompt: 'In one quarter inflation is 3.2% and the gap is −1.0%. Using Rule = 2 + π + 0.5(π − 2) + 0.5 × gap, what is the rule’s rate, in percent?',
          answer: 5.3,
          unit: 'percent',
          hints: [
            '0.5 × (3.2 − 2) = 0.6, and 0.5 × (−1.0) = −0.5.',
            '2 + 3.2 + 0.6 − 0.5 = 5.3.',
          ],
          solution: 'Rule = 2 + 3.2 + 0.5 × 1.2 + 0.5 × (−1.0) = 2 + 3.2 + 0.6 − 0.5 = 5.3%.',
          after: 'Five point three. In your sheet this is one formula you copy down the column, one row for each quarter.',
        },
      },
      {
        check: {
          ask: 'Your inflation formula compares each row with the row just above it, but your data are quarterly. What does it measure?',
          replies: ['Year-over-year inflation', 'One quarter’s change, not a year’s', 'The output gap', 'Nothing at all'],
          right: 1,
          why: 'For quarterly data a year ago is four rows back, not one. Comparing with the row above gives a one-quarter change, which is about a quarter of the annual figure.',
        },
      },
      {
        check: {
          ask: 'Your gap cell shows −0.022 (a fraction), but the Taylor formula expects percent. What goes wrong?',
          replies: ['The rule is too high, because the gap’s pull is 100 times too small', 'The rule is too low', 'Nothing: the formula adjusts itself', 'The rule is exactly right'],
          right: 0,
          why: 'The rule needs −2.2, not −0.022. With the fraction, the gap term all but vanishes, so a slump pulls the rule down far less than it should. Multiply by 100.',
        },
      },
      { say: 'Mind the units. GDPC1 and GDPPOT are both in billions of chained dollars, so their ratio works. Check each series’ page before combining.' },
      {
        say: 'Now charts. A chart is an argument, so make it a fair one.',
        board: {
          title: 'Charts that tell the truth',
          lines: [
            'The title states the finding, not just the topic',
            'Label the axes with units',
            'One message per chart',
            'Put the rule and the actual rate on the same axis',
            'Source and download date in small type underneath',
          ],
        },
      },
      { say: 'Do not let the chart outrun the facts. An axis that starts far from zero can make a small gap look huge, so label the scale and say what it means.' },
      { say: 'Your headline chart is the one with two lines: the Taylor rule and the policy rate, quarter by quarter. Everything else on the page supports it.' },
      {
        code: {
          title: 'Title and source line',
          kind: 'write',
          prompt: 'Write a chart title that states a finding, then a source line with the FRED series names and when you downloaded them. Use your own numbers or invented ones.',
          starter: 'Chart of the economy',
          tests: [
            { name: '15 to 50 words', words: [15, 50] },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Cites FRED', uses: 'FRED' },
            { name: 'Names a series', uses: 'FEDFUNDS|PCEPILFE|GDPC1|GDPPOT|UNRATE' },
            { name: 'Does not just name the topic', lacks: 'chart of|graph of|data on', flags: 'i' },
          ],
          hints: [
            'State the finding in a sentence, for example how far the policy rate sat from the rule.',
            'Add “Source: FRED” with two or three series names and the month you downloaded them.',
          ],
          solution: 'In my sample quarter the policy rate sat 2.3 points below the Taylor rule. Source: FRED (FEDFUNDS, PCEPILFE, GDPC1, GDPPOT), downloaded this month; the rule uses 2% for the neutral rate and the inflation target.',
          review: 'Does the title say what the chart shows with a number, and does the source line name FRED, the series and the download date?',
          after: 'A title that makes a claim, and a source line that lets anyone check it. Charts like that get trusted.',
        },
      },
      { say: 'Name your columns so a stranger could read them: “Gap (%)”, “Core PCE inflation, year over year (%)”, “Taylor rule (%)”. Future you is that stranger.' },
      { say: 'Keep raw data and formulas apart, and label every column. If a number turns out to be wrong, you want to find the bad cell in a minute, not an hour.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Which of your formulas is most likely to hide an error, and how would you check it?',
          example: 'The inflation column, because it compares rows four apart. I would recompute one quarter by hand.',
        },
      },
      { say: 'Next time: you hunt for your own mistakes, test the result, and improve the page.' },
    ],
    recap: [
      'Bring data in as raw tabs, keep a Sources tab, line series up on dates, and compute in separate labeled columns.',
      'Gap = (GDPC1 − GDPPOT) ÷ GDPPOT × 100. Inflation compares with four quarters back. Rule = 2 + π + 0.5(π − 2) + 0.5 × gap.',
      'Quiet errors, like a row slip or a fraction where percent was expected, still compute. Check units and dates.',
      'A chart’s title states its finding; its axes carry units; its source line names the series and the date.',
    ],
    words: [
      { term: 'raw data', means: 'the numbers exactly as downloaded, never edited, kept so errors can be traced' },
      { term: 'chained dollars', means: 'GDP measured in dollars adjusted so that different years can be compared' },
      { term: 'frequency conversion', means: 'turning monthly or daily data into quarterly averages so series match' },
      { term: 'source line', means: 'a note on a chart naming where its numbers came from and when' },
    ],
    homework: {
      deed: 'Build the spreadsheet: six series, gap, inflation, Taylor rule and one chart',
      how: '1) Download your six series from FRED. 2) Import them as raw tabs and add a Sources tab. 3) Make a merged tab by quarter. 4) Add columns for gap, year-over-year inflation and the Taylor rule, with the 2s in labeled cells. 5) Chart the rule against FEDFUNDS, with a finding as the title and a source line. 6) Save a copy of the sheet.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'econ202-15',
    title: 'Your project: check and improve it',
    minutes: 14,
    goals: [
      'Hand-check numbers and compare them with a published value',
      'Test how far your result depends on the rule’s inputs',
      'Word a claim in proportion to the evidence, and fix what a reader finds',
    ],
    steps: [
      {
        say: 'Good analysts assume their sheet has a mistake and go looking for it. Today you do the same with yours.',
        board: {
          title: 'ECON 202 · Lesson 15: Check and Improve',
          lines: [
            'Hand-check and compare with a published number',
            'How much does the answer depend on inputs?',
            'Wording a claim in proportion to the evidence',
            'Let a reader find what you missed',
          ],
        },
      },
      {
        say: 'Start with four checks. You should do all four before anyone else sees your page.',
        board: {
          title: 'Four checks',
          lines: [
            'Recompute two numbers by hand, with a calculator',
            'Compare with a published figure from FRED’s own units',
            'Scan every column for units, dates and signs',
            'Change one input and see how far the answer moves',
          ],
        },
      },
      { say: 'FRED can show a series as “Percent Change from Year Ago.” If yours differs by a lot, find out why. A tenth of a point can be rounding.' },
      {
        say: 'Another check is the data’s age. FRED’s numbers get revised, GDP especially, so note when you downloaded.',
        board: {
          title: 'Data vintage',
          lines: [
            'Figures are revised when better data come in',
            'Note the download date next to every chart',
            'A sister site, ALFRED, keeps older versions',
            'A result built on one vintage may change on the next',
            'Say so if a headline number is a first estimate',
          ],
        },
      },
      { say: 'Revisions can change a story. A quarter that looked like a slump at first can be revised away later, so use the freshest data and name the vintage.' },
      {
        solve: {
          title: 'How far from the rule?',
          prompt: 'In one quarter your rule says 5.3% and the actual policy rate (FEDFUNDS) was 3.0%. By how many points was the actual rate below the rule?',
          answer: 2.3,
          unit: 'points',
          hints: [
            'Rule minus actual.',
            '5.3 − 3.0 = 2.3.',
          ],
          solution: '5.3 − 3.0 = 2.3 points. The actual rate sat 2.3 points under the rule’s benchmark that quarter.',
          after: 'Two and a third points. But how solid is that number? It rests on choices you made. Let us test them.',
        },
      },
      { say: 'The rule has an input economists argue about: the neutral rate r*. We used 2. Some versions use a lower number. Try 1 and see what happens.' },
      {
        solve: {
          title: 'Change the neutral rate',
          prompt: 'Same quarter (inflation 3.2%, gap −1.0%), but with r* = 1 instead of 2. What does the rule now give, in percent?',
          answer: 4.3,
          unit: 'percent',
          hints: [
            'The rule is r* + π + 0.5(π − 2) + 0.5 × gap, and r* drops by 1.',
            'Before it was 5.3, so now it is 4.3.',
          ],
          solution: 'Rule = 1 + 3.2 + 0.6 − 0.5 = 4.3%. The actual rate, 3.0%, is now 1.3 points below it, not 2.3.',
          after: 'Four point three. The gap to the actual rate shrank from 2.3 to 1.3 points. The conclusion survives, but its size depends on r*.',
        },
      },
      {
        say: 'This is how you size a claim. Say as much as the evidence supports, and no more.',
        board: {
          title: 'Wording a claim',
          lines: [
            'Say “the rule suggested,” not “the Fed was wrong”',
            'Give a range when an input could change the answer',
            'A gap that survives every input is a stronger claim',
            'A gap that flips with a small change is “it depends”',
            'Say what the rule leaves out, such as the Fed’s mandate',
          ],
        },
      },
      {
        lab: {
          title: 'Audit a draft briefing',
          at: 0,
          intro: 'Come over to the demonstration table. I have laid out a student’s draft with planted errors. Find each one, as you would in your own sheet.',
          steps: [
            {
              do: 'Read the headline number',
              ask: 'The draft says “Inflation is 0.3%.” The cell compares each month with the previous month. What is wrong?',
              replies: ['It is one month’s change, not the year-over-year rate', 'It should be in dollars', 'It is core inflation'],
              right: 0,
              why: 'Comparing with the previous row gives a monthly change. The briefing needs the year-over-year rate, compared with the same month a year earlier.',
            },
            {
              do: 'Check the gap column',
              ask: 'The gap column shows −0.022, and the rule adds 0.5 × −0.022. The rule wants percent. What is the fix?',
              replies: ['Multiply the gap by 100 first', 'Divide the gap by 100', 'Leave it'],
              right: 0,
              why: 'The gap must be −2.2, a percent, to match the rule’s other terms. As a fraction its effect almost disappears.',
            },
            {
              do: 'Check the dates',
              ask: 'The rule in row 12 uses inflation from row 13. What does this do?',
              replies: ['Nothing', 'It pairs a quarter’s rule with the next quarter’s inflation', 'It averages two quarters'],
              right: 1,
              why: 'The rows are shifted by one period, so each rule is computed from the wrong quarter. It is a quiet error: the numbers look reasonable.',
            },
            {
              do: 'Read the closing claim',
              ask: 'The draft ends, “The Fed clearly made a mistake.” Your notes say the rule moves a full point with r*. What is better wording?',
              replies: ['The rule suggested a higher rate, though the size depends on its inputs', 'The Fed was clearly wrong', 'No change is needed'],
              right: 0,
              why: 'A benchmark rule is not a verdict, and a result that depends on an input should say so. This wording is true and still makes the point.',
            },
          ],
          record: 'In your own words: which of the four errors would you be most likely to make, and what check catches it?',
          after: 'Four errors, found by habit and not luck. Run those four checks on your own sheet.',
        },
      },
      {
        check: {
          ask: 'Your year-over-year inflation reads 2.5%, but FRED’s “Percent Change from Year Ago” shows 2.6%. What is the best first step?',
          replies: ['Assume FRED is wrong', 'Check you used the same series and quarter, since rounding can explain a tenth', 'Delete your sheet', 'Ignore it'],
          right: 1,
          why: 'A tenth of a point is often rounding or a slightly different date. A gap of a full point would mean something is wrong. Look at series, dates and units first.',
        },
      },
      {
        check: {
          ask: 'With r* = 2 your rule is 2.3 points above the actual rate. With r* = 1 it is 1.3 above. What do you say?',
          replies: ['The rule was above the actual rate in both cases, by about 1.3 to 2.3 points', 'The rule was exactly 2.3 points above', 'The rule does not matter', 'The Fed broke its rules'],
          right: 0,
          why: 'Both versions point the same way, so the direction holds. The size depends on r*, so report it as a range.',
        },
      },
      { say: 'Be your own skeptic first. Ask, “If this result were wrong, where would the mistake most likely be?” Then go and look there.' },
      { say: 'Also check the story against the world. If your rule says 15% in a calm year, suspect your sheet before you suspect the economy.' },
      { say: 'Now ask someone. Hand your page to a friend and say nothing. Ask them to tell you what it claims. Wherever they stumble, you fix the page.' },
      { say: 'Keep a short change log: what you found, what you changed and why. It is good practice and it will help you talk about the project later.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a result that changes when you change r* should be reported as a range and not as one number.',
          look: ['range', 'depends', 'input', 'claim'],
          model: 'If a small change to an input moves the answer, one number overstates what you know. A range shows how much depends on the choice, and the direction still holds if every version points the same way.',
        },
      },
      { say: 'Next time: you finish the page and learn how to show it.' },
    ],
    recap: [
      'Check by recomputing two numbers by hand, comparing with a published figure, scanning units, dates and signs, and changing one input.',
      'A change of r* from 2 to 1 moves the Taylor rule by exactly 1 point. Test inputs before you trust the size of a gap.',
      'Word claims in proportion: “the rule suggested” is true, and a range is honest. A result that flips with an input is “it depends.”',
      'Let a reader find what you missed, and keep a short change log of what you fixed and why.',
    ],
    words: [
      { term: 'sensitivity', means: 'how much an answer changes when one input is changed' },
      { term: 'neutral rate', means: 'the interest rate that neither speeds up nor slows down the economy; written r*' },
      { term: 'vintage', means: 'the version of a data series as it stood on a given date, before later revisions' },
      { term: 'change log', means: 'a short record of what you fixed in a document and why' },
      { term: 'audit', means: 'a careful check of work for errors, done as if someone else made it' },
    ],
    homework: {
      deed: 'Check your sheet, run the backtest, test r*, and log what you fixed',
      how: '1) Recompute two quarters of inflation and the rule by hand. 2) Compare your inflation with FRED’s “Percent Change from Year Ago” for the same series. 3) For each quarter of your backtest, compute rule minus actual rate. 4) Re-run with r* = 1 and note how the gaps change. 5) Give your page to one person and ask what it claims. 6) Write a change log of at least three items. Save it.',
      link: 'https://fred.stlouisfed.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'econ202-16',
    title: 'Your project: finish and show it',
    minutes: 13,
    goals: [
      'Put your work on one clear page a reader can use in two minutes',
      'Write an honest résumé line and a sixty-second spoken answer',
      'Name what to learn next to go further in economics',
    ],
    steps: [
      {
        say: 'You have data, a sheet and a result you have tested. Now you make it something another person will read in two minutes.',
        board: {
          title: 'ECON 202 · Lesson 16: Finish and Show',
          lines: [
            'The one page',
            'Showing it to a real person',
            'Résumé line, portfolio and interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the page, in order.',
        board: {
          title: 'The one page',
          lines: [
            'Headline: one sentence that answers the reader’s question',
            'Chart: the Taylor rule against the policy rate',
            'Three bullets: growth, jobs, inflation, each with a date',
            'One line: what I do not know',
            'Sources and download date at the bottom',
          ],
        },
      },
      { say: 'Write for the reader, not for your professor. If you say “output gap,” add a clause: “how far output sits below what the economy can do.”' },
      {
        check: {
          ask: 'A reader asked, “Is the economy running hot?” Which headline serves her best?',
          replies: ['Macroeconomic indicators, an overview', 'Warm, not hot: inflation is above target but slack is small', 'Notes on FRED data', 'The Taylor rule and its history'],
          right: 1,
          why: 'It answers her question in the first line and hints at the reasons. The others only name a topic and leave her to work out the answer.',
        },
      },
      { say: 'Now show it to a real person. Say only, “Tell me what this says.” Then stay quiet and listen. Their first misreading is your best edit.' },
      { say: 'Write down one question they asked and one change you made because of it. Thank them. That small loop is how analysts get better.' },
      {
        say: 'Now how to name the work. A résumé line is one sentence of facts.',
        board: {
          title: 'The résumé line',
          lines: [
            'Start with a verb: Built, Backtested, Presented',
            'Say what, with which tools, for whom',
            'Include one number, such as six series or eight quarters',
            'Never claim more than you did',
            'A self-directed project is a fair label',
          ],
        },
      },
      { say: 'An example: “Built a one-page U.S. economic briefing in Google Sheets from six FRED series; backtested a Taylor rule over eight quarters.”' },
      { say: 'For a portfolio, keep the PDF and a view-only link to the sheet in one folder, with a note on its sources and date. Leave out anything private.' },
      {
        say: 'In an interview you may get sixty seconds. Here is a shape that works.',
        board: {
          title: 'The sixty-second answer',
          lines: [
            'The question I wanted to answer, and for whom',
            'What I did: the data, the formulas, the checks',
            'What I found, with a number and its limits',
            'What I would do next, or do differently',
            'Be ready for: what would change your mind?',
          ],
        },
      },
      { say: 'Be honest about limits. Say the rule is a benchmark, not a forecast, and that the size of your result depended on an input. Interviewers trust that.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé that describe your briefing. Start with a verb, include a number, and name the data source.',
          starter: 'Did a project about the economy.',
          tests: [
            { name: '18 to 45 words', words: [18, 45] },
            { name: '1 or 2 sentences', sentences: [1, 2] },
            { name: 'Starts with a verb', uses: '^\\s*(built|created|designed|compiled|analyzed|backtested|developed)', flags: 'i' },
            { name: 'Names FRED', uses: 'FRED' },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'No empty boasting', lacks: 'expert|guru|world-class|revolutionary|passionate', flags: 'i' },
          ],
          hints: [
            'Begin with “Built” or “Backtested”.',
            'Include the tool (a spreadsheet), the data (FRED) and a number such as six series or eight quarters.',
          ],
          solution: 'Built a one-page U.S. economic briefing in Google Sheets from 6 FRED series, and backtested a Taylor rule against the federal funds rate over 8 quarters.',
          review: 'Does it open with a verb, say what the work was and what it used, give one number, and claim no more than he did?',
          after: 'One honest sentence with a number. That is a line a hiring manager can read in five seconds.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is the most honest and useful?',
          replies: ['Expert economist with deep knowledge of the Fed', 'Built a briefing from six FRED series and backtested a rule over eight quarters', 'Worked on the economy', 'Predicted interest rates accurately'],
          right: 1,
          why: 'It names the action, the data and numbers, and claims only what was done. The others boast, say nothing, or promise what no one can do.',
        },
      },
      { say: 'What next? ECON 301, Econometrics, teaches regression and how to tell a cause from a coincidence. ECON 302 takes up trade. Both build on this class.' },
      { say: 'Beyond class: read the Fed’s Monetary Policy Report, out twice a year, and update your sheet each quarter. Doing it again teaches more than once.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Give your sixty-second answer: what your briefing asked, what you did, what you found, and what you would do next.',
          look: ['question', 'data', 'found', 'next'],
          model: 'I asked whether the economy is running hot. I pulled six FRED series, built a sheet for the gap, inflation and a Taylor rule, and backtested it. The rule suggested higher rates than were set, though the size depended on the neutral rate. Next I would add more quarters.',
        },
      },
      { say: 'That is ECON 202. You can read growth, the cycle, money and the world’s shocks, and you have a piece of real work to show for it.' },
    ],
    recap: [
      'One page: a headline that answers the question, a chart of the rule against the policy rate, three dated bullets, what you do not know, and sources.',
      'Show it to a real person and listen. Their first misreading is your best edit.',
      'A résumé line starts with a verb, names the tools and data, has a number, and never claims more than you did.',
      'Next steps: ECON 301 for regression, ECON 302 for trade, and updating your briefing each quarter.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your own work you can share with an employer or a school' },
      { term: 'résumé line', means: 'one sentence, starting with a verb, that says what you did, with what, and how much' },
      { term: 'headline', means: 'the first sentence of a page, which answers the reader’s question' },
      { term: 'view-only link', means: 'a shared link that lets someone read a file but not change it' },
    ],
    homework: {
      deed: 'Finish the one-page briefing, show it to one person, and write your résumé line',
      how: '1) Lay out one page: headline, your chart, three dated bullets, one line on what you do not know, and sources with the download date. 2) Export it as a PDF. 3) Give it to one real person and say only, “Tell me what this says.” 4) Write down one question they asked and one change you made. 5) Write your résumé line and your sixty-second answer. 6) Save the PDF, the sheet link and the line in one folder.',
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
  {
    ask: 'Output grows 3% a year, capital 3% and labor 0.6%. With α = 1/3, how many points of the growth are left for technology?',
    replies: ['0.6', '1.0', '1.6', '2.4'],
    right: 2,
    why: 'Capital adds (1/3) × 3 = 1.0 and labor adds (2/3) × 0.6 = 0.4. Output grew 3, so the leftover is 3 − 1.0 − 0.4 = 1.6 points.',
  },
  {
    ask: 'C = 50 + 0.5(Y − T), I = 100, G = 150, T = 100. What is equilibrium output Y?',
    replies: ['400', '500', '600', '250'],
    right: 1,
    why: 'Y = 50 + 0.5Y − 50 + 100 + 150 = 250 + 0.5Y, so 0.5Y = 250 and Y = 500. Check: C = 50 + 0.5 × 400 = 250, and 250 + 100 + 150 = 500.',
  },
  {
    ask: 'MPC is 0.8 and the output gap is 200. How big a tax cut closes the gap?',
    replies: ['40', '200', '160', '50'],
    right: 3,
    why: 'The tax multiplier is −0.8 ÷ 0.2 = −4, so you need a cut of 200 ÷ 4 = 50. A spending rise would need only 40, since its multiplier is 5.',
  },
  {
    ask: 'A 6% fixed loan is made when 2% inflation is expected. Inflation runs at 4%. Compared with what was expected, who gains?',
    replies: ['The borrower: the real rate is about 2%, not 4%', 'The lender: the real rate is about 8%', 'Neither: fixed means fixed', 'The borrower: the nominal rate falls to 4%'],
    right: 0,
    why: 'The expected real rate was 6 − 2 = 4%. Actual is about 6 − 4 = 2%. The lender is repaid in dollars worth less than planned, so the borrower gains.',
  },
  {
    ask: 'Using i = 2 + π + 0.5(π − 2) + 0.5 × gap, what rate does the Taylor rule give for inflation of 4% and a gap of −2%?',
    replies: ['4%', '5%', '6%', '7%'],
    right: 2,
    why: '2 + 4 + 0.5 × (4 − 2) + 0.5 × (−2) = 2 + 4 + 1 − 1 = 6%. The gap pulls the rate down a point; the extra inflation pushes it up.',
  },
  {
    ask: 'Payroll gains were +200, +100 and 0 (thousand jobs) in the last three months. What is the three-month average?',
    replies: ['0', '100 thousand', '150 thousand', '300 thousand'],
    right: 1,
    why: '(200 + 100 + 0) ÷ 3 = 100 thousand a month. The average also hides a steady slowdown, so say both the level and the direction.',
  },
  {
    ask: 'Prices rose 0.5% in one month. About what annual rate would that pace give if it lasted all year?',
    replies: ['About 6%', 'About 0.5%', 'About 3%', 'About 12%'],
    right: 0,
    why: '1.005^12 is about 1.062, so roughly 6.2% a year. Analysts annualize to compare with a 2% target, but one month is noisy and they do not lean on it.',
  },
  {
    ask: 'The Fed’s target range is 4.00% to 4.25%. By the usual convention, where does the prime rate sit?',
    replies: ['4.25%', '5.25%', '6.25%', '7.25%'],
    right: 3,
    why: 'Prime has long been set 3 points above the top of the Fed’s target range: 4.25 + 3 = 7.25%. A loan priced at prime plus 1 would cost 8.25%.',
  },
  {
    ask: 'A firm sells a part for €500 with costs of $400. The euro falls from $1.20 to $1.00. What is its dollar margin per part now?',
    replies: ['$300', '$200', '$100', '$0'],
    right: 2,
    why: 'At $1.00 per euro, €500 brings in $500, and the margin is 500 − 400 = $100. At $1.20 it was $600 − $400 = $200, so the margin halved.',
  },
  {
    ask: 'Your backtest finds the Taylor rule at 5.3% when the policy rate was 3.0%. With r* = 1 the rule is 4.3%. What is the fairest summary?',
    replies: ['The rule suggested a higher rate than was set, by about 1.3 to 2.3 points', 'The Fed made a mistake of exactly 2.3 points', 'The rule is useless', 'The rule and the Fed agreed'],
    right: 0,
    why: 'Both versions point the same way, so the direction holds. The size depends on r*, so report it as a range, and call the rule a benchmark, not a verdict.',
  },
];
