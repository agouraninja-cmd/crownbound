// CHEM 302 — Analytical Chemistry. Professor Leilani Akamu, the Retort Room
// (the Hall of Natural Sciences). How to measure what is in a sample and how
// sure you can be: error and calibration, titration, spectroscopy (Beer's law)
// and chromatography. Its stations: 0 the demonstration table (the pipette and
// balance, the titration, the TLC plate), 1 the gel box (Priya's ladder is a
// calibration curve), 2 the spectrometer (Beer's law with a blue dye). The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chem302-1',
    title: 'Measurement, error and calibration',
    minutes: 14,
    goals: [
      'Tell accuracy from precision, and random error from systematic error',
      'Find a mean and a standard deviation, and report a result with its uncertainty',
      'Use a calibration line to turn an instrument signal into a concentration',
    ],
    steps: [
      {
        say: "Welcome to the Retort Room. I'm Professor Akamu. I grew up on a coffee farm, and the first thing I learned there was how to doubt a number.",
        board: {
          title: 'CHEM 302 · Lesson 1: Measurement and error',
          lines: [
            'Every result is a claim: a value and how far off it may be',
            'Accuracy and precision are different things',
            'Two kinds of error: random and systematic',
            'Calibration turns a signal into a concentration',
          ],
        },
      },
      { say: "A buyer once asked how much moisture was in our beans. 'About eleven percent' is not an answer. 'Eleven, give or take a half' is." },
      {
        say: 'Two words people mix up. Accuracy is how close you are to the true value. Precision is how close your repeats are to each other.',
        board: {
          title: 'Accuracy and precision',
          lines: [
            'accuracy: closeness to the true value',
            'precision: closeness of repeat results to each other',
            'You can be precise and wrong: a tight cluster off target',
            'Precision shows itself. Accuracy needs a true value to check',
          ],
        },
      },
      { say: 'Say a certified 10.000 g weight reads 10.043 g on a balance, every time. That balance is precise. It is not accurate.' },
      {
        check: {
          ask: 'A thermometer reads 20.3, 20.4 and 20.3 °C in an ice bath that is truly 0.0 °C. What is the best description?',
          replies: ['Accurate and precise', 'Precise but not accurate', 'Accurate but not precise', 'Neither: the readings disagree'],
          right: 1,
          why: 'The readings agree with each other, so it is precise. They are all about 20 degrees from the true value, so it is not accurate. That is a fault in the instrument.',
        },
      },
      {
        say: 'Errors come in two kinds. Random error scatters results both ways: a drip, a flicker in the reading. Averaging more runs shrinks it.',
        board: {
          title: 'Two kinds of error',
          lines: [
            'random: up and down, unpredictable; lowers precision',
            'averaging more runs shrinks its effect',
            'systematic: the same push every time; lowers accuracy',
            'a miscalibrated balance, a wrong blank, a contaminated reagent',
            'averaging does NOT remove it; only finding and fixing it does',
          ],
        },
      },
      {
        check: {
          ask: 'A pipette always delivers 0.2 mL too little. You repeat the measurement 50 times and average. What happens to the error?',
          replies: ['It shrinks toward zero, because the average is steadier', 'The scatter shrinks but the 0.2 mL shortfall remains', 'It doubles, because errors add up'],
          right: 1,
          why: 'The shortfall is systematic, the same every run. Averaging smooths random scatter only. You find a systematic error by checking against something known, like a standard.',
        },
      },
      {
        lab: {
          title: 'Checking a pipette against the balance',
          at: 0,
          intro: 'Come over to the demonstration table. Priya set a pipette and a balance side by side. We are going to check the pipette, not trust it.',
          steps: [
            {
              do: 'Deliver 10.00 mL of water onto the balance, five times',
              see: 'The balance reads 9.97, 9.99, 9.98, 9.99 and 9.97 g. Water at room temperature is 0.998 g/mL, so a perfect 10.00 mL weighs 9.98 g.',
            },
            {
              do: 'Judge the first pipette',
              ask: 'The mean is 9.98 g and the readings stay within 0.01 g of it. What do they say about this pipette?',
              replies: ['Accurate and precise', 'Precise, but it always delivers too much', 'Accurate on average, but badly scattered'],
              right: 0,
              why: 'The mean sits right on the true 9.98 g, so it is accurate. The readings barely scatter, so it is precise.',
            },
            {
              do: 'Try the second pipette, five more times',
              see: 'It reads 10.21, 10.22, 10.21, 10.20 and 10.22 g. The readings agree with each other to within 0.02 g.',
            },
            {
              do: 'Judge the second pipette',
              ask: 'What is wrong with the second pipette?',
              replies: ['Random error: it scatters', 'Systematic error: about 0.23 mL too much, every time', 'Nothing, because the readings agree'],
              right: 1,
              why: 'The mean is 10.21 g, about 0.23 g over the true 9.98 g, and the repeats hide it. Agreement is precision, not accuracy.',
            },
            {
              do: 'Weigh a certified 10.000 g weight',
              see: 'The balance reads 10.000 g. The balance is fine, so the fault really is in the second pipette. You have just calibrated against a standard.',
            },
          ],
          record: 'In your own words: why could you not have found the second pipette\'s fault by repeating it?',
          after: 'Precision is cheap to check and accuracy is not. That is why every lab keeps standards on the shelf.',
        },
      },
      {
        say: 'Now put numbers on scatter. You measure lead in a water sample five times and get 12.1, 12.4, 11.9, 12.3 and 12.3 ppb.',
        board: {
          title: 'Mean and standard deviation',
          lines: [
            'mean = sum ÷ n = 61.0 ÷ 5 = 12.2 ppb',
            'deviations: −0.1  +0.2  −0.3  +0.1  +0.1',
            'squares: 0.01 + 0.04 + 0.09 + 0.01 + 0.01 = 0.16',
            's = √(0.16 ÷ (n − 1)) = √0.04 = 0.2 ppb',
            'relative standard deviation = s ÷ mean = 1.6%',
          ],
        },
      },
      { say: 'We divide by n − 1, not n. You used the same data to find the mean, so the spread around it comes out a little too small. n − 1 corrects that.' },
      {
        solve: {
          title: 'Spread of five titrations',
          prompt: 'Five titrations used 25.10, 25.20, 24.90, 25.00 and 25.30 mL of titrant. What is the standard deviation s of the five volumes?',
          answer: 0.16,
          tolerance: 0.01,
          unit: 'mL',
          hints: [
            'First the mean: the sum is 125.50 mL, so the mean is 25.10 mL. Then each reading minus the mean.',
            'Deviations: 0, +0.10, −0.20, −0.10, +0.20. Squares add up to 0.10. Divide by n − 1 = 4, then take the square root.',
          ],
          solution: 'Mean = 125.50 ÷ 5 = 25.10 mL. Deviations 0, 0.10, −0.20, −0.10, 0.20. Squares: 0 + 0.01 + 0.04 + 0.01 + 0.04 = 0.10. s = √(0.10 ÷ 4) = √0.025 = 0.158, or 0.16 mL.',
          after: 'Dividing by 5 instead would have given 0.14. The n − 1 matters most with few replicates, and in the lab you always have few.',
        },
      },
      {
        say: 'Report what you know and no more. The last digit of the value must be the same decimal place as the uncertainty.',
        board: {
          title: 'Reporting a result',
          lines: [
            'lead = 12.2 ± 0.2 ppb (mean ± one standard deviation, n = 5)',
            'Not 12.2314 ± 0.2: those extra digits are noise',
            'Not 12.2: no uncertainty means no claim',
            'Say what the ± is, and how many runs you made',
          ],
        },
      },
      {
        check: {
          ask: 'A student has a mean of 0.04563 mg/L with a standard deviation of 0.0031. Which report is honest?',
          replies: ['0.04563 ± 0.0031 mg/L', '0.046 ± 0.003 mg/L', '0.0 ± 0.0 mg/L', '0.05 ± 0.0031 mg/L'],
          right: 1,
          why: 'The uncertainty is in the third decimal place, so the value goes to the third decimal place: 0.046 ± 0.003. The first keeps digits the data cannot support.',
        },
      },
      {
        say: 'Instruments do not read concentration. They read a signal: absorbance, current, peak height. Calibration is how you turn one into the other.',
        board: {
          title: 'A calibration line',
          lines: [
            'Measure standards of known concentration: x = ppm, y = signal',
            'Fit the line: y = m x + b (least squares)',
            'Example: y = 0.0500 x + 0.010 (x in ppm)',
            'Unknown reads 0.310. Solve: x = (y − b) ÷ m',
            'x = (0.310 − 0.010) ÷ 0.0500 = 6.00 ppm',
          ],
        },
      },
      {
        solve: {
          title: 'Read the unknown off the line',
          prompt: 'A calibration line for a nitrate test is y = 0.0400 x + 0.020, with y the absorbance and x the nitrate in mg/L. A water sample reads y = 0.340. What is its nitrate?',
          answer: 8,
          tolerance: 0.05,
          unit: 'mg/L',
          hints: [
            'Rearrange y = m x + b to x = (y − b) ÷ m.',
            'Subtract the intercept first: 0.340 − 0.020 = 0.320. Then divide by the slope, 0.0400.',
          ],
          solution: 'x = (y − b) ÷ m = (0.340 − 0.020) ÷ 0.0400 = 0.320 ÷ 0.0400 = 8.00 mg/L.',
          after: 'Skipping the intercept would give 8.5, a result about 6% high from one forgotten term.',
        },
      },
      {
        say: 'Two limits to respect. Stay inside the range of your standards: past the highest one the line may bend, and you are guessing.',
      },
      { say: 'And know your detection limit: the smallest amount you can tell from nothing. A common rule is three times the blank\'s spread, over the slope.' },
      { say: 'A blank spread of 0.002 and a slope of 0.0500 per ppm give 3 × 0.002 ÷ 0.0500 = 0.12 ppm. Below that, say "not detected", not "zero".' },
      {
        explain: {
          ask: 'In your own words: why can averaging many runs never fix a systematic error, and what does fix it?',
          look: ['random', 'systematic', 'standard', 'same', 'calibrate'],
          model: 'Averaging only smooths out random scatter. A systematic error pushes every run the same way, so the average is wrong by the same amount. You find it by measuring something of known value, a standard, and correcting for the difference.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: a number is only as good as its error bar, and an error bar is only honest if you checked against a standard.' },
    ],
    recap: [
      'Accuracy is closeness to the true value; precision is closeness of repeats. Precise does not mean accurate.',
      'Random error is averaged down. Systematic error is the same every run and is found only against a standard.',
      'Report mean ± standard deviation (s uses n − 1), to the same decimal place, with n.',
      'A calibration line turns signal into concentration: x = (y − b) ÷ m. Stay inside the standards’ range.',
    ],
    words: [
      { term: 'accuracy', means: 'how close a result is to the true value' },
      { term: 'precision', means: 'how close repeat results are to each other' },
      { term: 'systematic error', means: 'an error that pushes every result the same way; averaging does not remove it' },
      { term: 'standard deviation', means: 'a measure of the scatter of repeat results around their mean' },
      { term: 'calibration', means: 'measuring known standards to learn how an instrument’s signal relates to amount' },
      { term: 'blank', means: 'a sample with no analyte, used to find the background signal and the detection limit' },
      { term: 'detection limit', means: 'the smallest amount that can be told apart from a blank, often 3 × s_blank ÷ slope' },
    ],
    homework: {
      deed: 'Measure 100 mL of water five times and find the spread',
      how: 'Use a kitchen scale and a measuring cup. Fill the cup to 100 mL with water, pour it into a bowl on the scale, and write down the grams. Do this five times. Water is about 1 g per mL, so 100 mL should read near 100 g. In a spreadsheet, find the mean and the sample standard deviation (STDEV.S). Is your cup accurate? Precise? Write your result as mean ± s.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chem302-2',
    title: 'Titration and equilibrium methods',
    minutes: 14,
    goals: [
      'Calculate a concentration from the volume of titrant at the equivalence point',
      'Standardize a base against a primary standard',
      'Choose an indicator, and read a titration curve',
    ],
    steps: [
      {
        say: "Back to the Retort Room. Today is titration, one of the oldest precise methods in chemistry, and still run in labs every day.",
        board: {
          title: 'CHEM 302 · Lesson 2: Titration',
          lines: [
            'Add a solution of known strength until the reaction ends',
            'Count moles added, and you know the moles that were there',
            'Standardizing: how to know the known strength',
            'Indicators and curves: how to see the end',
          ],
        },
      },
      {
        say: 'The sample is the analyte, in the flask. The solution of known concentration in the burette is the titrant.',
        board: {
          title: 'Titration words',
          lines: [
            'analyte: what you are measuring (in the flask)',
            'titrant: known concentration (in the burette)',
            'equivalence point: moles added exactly match the reaction',
            'endpoint: where the indicator changes color',
            'A good endpoint lies as close as it can to the equivalence point',
          ],
        },
      },
      { say: 'The reaction must be fast, complete and have a known ratio, and you need a way to see when it is done. Acid and base fit all four.' },
      { say: 'A burette is a long glass tube with a tap, marked in tenths of a milliliter. A skilled hand can add one drop, about 0.05 mL, at a time.' },
      {
        say: 'For one acid proton against one hydroxide, the moles match at equivalence. For other ratios, count the moles with the equation.',
        board: {
          title: 'The titration calculation',
          lines: [
            'HCl + NaOH → NaCl + H₂O  (1 : 1)',
            'moles NaOH added = M × V (in liters)',
            '25.00 mL HCl needs 21.40 mL of 0.1000 M NaOH',
            '0.1000 × 0.02140 = 2.140 × 10⁻³ mol, so HCl is the same',
            'M(HCl) = 2.140 × 10⁻³ mol ÷ 0.02500 L = 0.0856 M',
          ],
        },
      },
      {
        check: {
          ask: 'A 20.00 mL sample of sulfuric acid, H₂SO₄ (two acid protons), needs 30.00 mL of 0.1000 M NaOH. What is its molarity?',
          replies: ['0.1500 M', '0.0750 M', '0.0667 M', '0.3000 M'],
          right: 1,
          why: 'NaOH: 0.1000 × 0.03000 = 0.003000 mol. Each H₂SO₄ takes 2 NaOH, so 0.001500 mol acid. Divide by 0.02000 L: 0.0750 M. Forget the 2 and you get 0.1500.',
        },
      },
      { say: 'So the arithmetic is the easy part. The hard part is knowing the titrant\'s concentration and seeing the end honestly. Both come next.' },
      { say: 'But how do you know your sodium hydroxide is 0.1000 M? Solid NaOH soaks up water and carbon dioxide from the air, so you cannot weigh it and trust it.' },
      {
        say: 'You standardize it against a primary standard: a pure, stable solid you can weigh exactly. For bases, the usual one is KHP.',
        board: {
          title: 'Standardizing NaOH with KHP',
          lines: [
            'KHP: potassium hydrogen phthalate, KHC₈H₄O₄, 204.22 g/mol',
            'one acid proton per KHP: KHP + NaOH → KNaP + H₂O',
            'Weigh KHP to 0.0001 g, dissolve, titrate',
            'moles NaOH = moles KHP = mass ÷ 204.22',
            'M(NaOH) = moles KHP ÷ liters of NaOH used',
          ],
        },
      },
      {
        solve: {
          title: 'Standardize the base',
          prompt: 'You weigh 0.5105 g of KHP (204.22 g/mol, one acid proton) and titrate it to the endpoint with 25.00 mL of sodium hydroxide. What is the molarity of the NaOH?',
          answer: 0.1,
          tolerance: 0.001,
          unit: 'M',
          hints: [
            'Moles of KHP = 0.5105 g ÷ 204.22 g/mol.',
            'That is 0.002500 mol, and NaOH is 1 : 1 with it. Divide by 0.02500 L.',
          ],
          solution: 'Moles KHP = 0.5105 ÷ 204.22 = 0.002500 mol. NaOH is 1 : 1, so also 0.002500 mol, in 0.02500 L. M = 0.002500 ÷ 0.02500 = 0.1000 M.',
          after: 'Now the base is a known solution. Every titration it does inherits the care you took here.',
        },
      },
      {
        say: 'The indicator is a dye that changes color around a certain pH. Look at the shape of a titration curve to pick one.',
        board: {
          title: 'Weak acid + strong base: the curve',
          lines: [
            'pH rises slowly, then jumps steeply at equivalence',
            'At equivalence the flask holds acetate, a weak base: pH above 7',
            'Half-way to equivalence: pH = pKa (acetic acid: 4.76)',
            'Methyl orange 3.1–4.4 · bromothymol blue 6.0–7.6',
            'Phenolphthalein: colorless to pink at 8.2–10',
          ],
        },
      },
      {
        check: {
          ask: 'You titrate vinegar (acetic acid) with NaOH. The equivalence point is at a pH near 8.8. Which indicator suits?',
          replies: ['Methyl orange, 3.1–4.4', 'Bromothymol blue, 6.0–7.6', 'Phenolphthalein, 8.2–10', 'Any of them: the jump is steep'],
          right: 2,
          why: 'The indicator should change inside the steep jump, near the equivalence pH. Methyl orange would change early and bromothymol blue near pH 7, both too soon for a weak acid.',
        },
      },
      {
        say: 'The half-way point is a gift. When half the acid has become acetate, the two are equal, so the pH equals the pKa. A curve gives you a constant.',
      },
      { say: 'That is the Henderson–Hasselbalch idea from General Chemistry II, used here as a measuring tool instead of a buffer recipe.' },
      {
        lab: {
          title: 'Titrating vinegar',
          at: 0,
          intro: 'Come to the demonstration table. A bottle of vinegar, a burette of 0.5000 M sodium hydroxide, and a flask. We are going to find its acidity.',
          steps: [
            {
              do: 'Fill the burette; pipet in 10.00 mL of vinegar',
              ask: 'You add 40 mL of water to the flask before you start. How does that change the volume of base needed?',
              replies: ['Not at all: the moles of acid are the same', 'It lowers it, because the acid is weaker', 'It raises it, because there is more liquid'],
              right: 0,
              why: 'Water adds no acid. The moles of acid, and so the moles of base needed, stay the same. Chemists dilute freely to cover the electrode or make the color easier to see.',
            },
            {
              do: 'Add three drops of phenolphthalein and swirl in base',
              see: 'The flask is clear. Pink flashes where each drop lands and fades as you swirl. Closer to the end, the pink takes longer to go.',
            },
            {
              do: 'Slow to a drop at a time',
              see: 'At 16.55 mL the pink lingers for a moment. One drop later, at 16.60 mL, a faint pink holds for 30 seconds. That is the endpoint. Stop.',
            },
            {
              do: 'Read the burette',
              ask: 'The bottom of the meniscus sits right on the 16.6 mL line. How do you record it?',
              replies: ['17 mL', '16.60 mL', '16.6000 mL'],
              right: 1,
              why: 'A burette is marked every 0.1 mL, and you estimate one more digit: 0.01 mL. 17 throws away precision. 16.6000 claims more than the glass can show.',
            },
            {
              do: 'Run two more flasks',
              see: 'They need 16.62 and 16.58 mL. All three agree within 0.1 mL, which is what you want. Their mean is 16.60 mL.',
            },
            {
              do: 'Think about overshooting',
              ask: 'A student overshoots to a deep magenta. How will the calculated acid concentration compare with the truth?',
              replies: ['Too high: extra base is counted as acid that was there', 'Too low', 'Correct, because the indicator is accurate'],
              right: 0,
              why: 'More base went in than the acid needed. The calculation treats all of it as reacting with acid, so the answer comes out too high. A systematic error, from the lab hand.',
            },
          ],
          record: 'In your own words: why do you slow to a drop at a time near the end, and why do you run three flasks?',
          after: 'That is a real titration. Three agreeing flasks tell you the result is precise. The standardized base tells you it is accurate.',
        },
      },
      {
        solve: {
          title: 'How strong is the vinegar?',
          prompt: 'The 10.00 mL of vinegar took 16.60 mL of 0.5000 M NaOH. Acetic acid is 60.05 g/mol. What is the vinegar in grams of acetic acid per 100 mL (percent w/v)?',
          answer: 4.98,
          tolerance: 0.02,
          unit: 'g per 100 mL',
          hints: [
            'Moles NaOH = 0.5000 × 0.01660 = 0.008300 mol. Acetic acid is 1 : 1.',
            'In 10.00 mL there is 0.008300 mol × 60.05 g/mol = 0.4984 g. Scale to 100 mL.',
          ],
          solution: 'Moles of acid = moles of NaOH = 0.5000 × 0.01660 = 0.008300 mol in 10.00 mL, which is 0.8300 M. Mass = 0.008300 × 60.05 = 0.4984 g in 10.00 mL, so 4.98 g per 100 mL.',
          after: 'About five percent, which is what a bottle of table vinegar says. You have just checked a label.',
        },
      },
      {
        say: 'There is another way to see the end: put a pH electrode in the flask and record the pH after each addition. No indicator, no eye to misjudge a color.',
        board: {
          title: 'Potentiometric titration',
          lines: [
            'The electrode gives a voltage: 59.16 mV per pH unit at 25 °C',
            'Calibrate with two buffers, say pH 4.00 and 7.00',
            'Plot pH against volume of titrant added',
            'The equivalence point is where the curve is steepest',
            'Cloudy or colored samples need this, not an indicator',
          ],
        },
      },
      {
        check: {
          ask: 'An ideal pH electrode gives 59.16 mV per pH unit at 25 °C. By about how much does its voltage change from a pH 7 buffer to a pH 10 buffer?',
          replies: ['About 20 mV', 'About 59 mV', 'About 118 mV', 'About 177 mV'],
          right: 3,
          why: 'Three pH units times 59.16 mV is about 177 mV. This steady slope, one decade of concentration per 59 mV, comes from the Nernst equation.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you standardize your sodium hydroxide instead of just weighing out 4.000 g and calling it 0.1000 M?',
          look: ['absorbs', 'water', 'carbon dioxide', 'primary standard', 'weigh'],
          model: 'Solid sodium hydroxide takes up water and carbon dioxide from the air, so what you weigh is not pure. Titrating a known mass of a primary standard like KHP finds the real concentration.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: a titration counts moles with a burette, and its answer is only as good as the standard behind the titrant.' },
    ],
    recap: [
      'At equivalence the moles of titrant match the analyte by the equation; M × V gives moles.',
      'NaOH is not a primary standard. Standardize it against a pure solid like KHP (204.22 g/mol).',
      'Pick an indicator that changes inside the steep jump. Weak acid with strong base: phenolphthalein.',
      'Three concordant flasks show precision. Overshooting makes the result too high.',
    ],
    words: [
      { term: 'titrant', means: 'the solution of known concentration added from the burette' },
      { term: 'analyte', means: 'the substance whose amount you are measuring' },
      { term: 'equivalence point', means: 'where the moles added exactly match the moles that react' },
      { term: 'endpoint', means: 'where the indicator changes color, which should be close to equivalence' },
      { term: 'primary standard', means: 'a pure, stable solid that can be weighed exactly to make a solution of known strength' },
      { term: 'standardization', means: 'finding the true concentration of a titrant against a primary standard' },
      { term: 'indicator', means: 'a dye that changes color within a narrow range of pH' },
    ],
    homework: {
      deed: 'Run a virtual titration and work out the concentration',
      how: 'Open the ChemCollective Virtual Lab and choose a titration problem: an acid of unknown concentration against a base of known strength. Add the indicator, run it three times, and write the burette readings. Take their mean, calculate the acid concentration by M × V, and give your result with a standard deviation. Check your answer against what the problem says.',
      link: 'https://chemcollective.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chem302-3',
    title: 'Spectroscopy: how light measures concentration',
    minutes: 14,
    goals: [
      'Convert between transmittance and absorbance',
      "Use Beer's law to find a concentration from an absorbance",
      'Build and use a calibration line on a spectrometer',
    ],
    steps: [
      {
        say: "Come to the spectrometer in a moment. First, a question: how do you measure how much of a dye is in a cup, without tasting it?",
        board: {
          title: 'CHEM 302 · Lesson 3: Spectroscopy',
          lines: [
            'A colored solution takes some light out of a beam',
            'The more dye, the more light is taken',
            'Absorbance: a number that grows with concentration',
            "Beer's law makes it a straight line",
          ],
        },
      },
      { say: 'Shine light of one wavelength through a solution. Some gets through, some is absorbed. The fraction that gets through is the transmittance, T.' },
      {
        say: 'Absorbance is a logarithm of that, so that it grows steadily with concentration. A is zero when everything gets through.',
        board: {
          title: 'Transmittance and absorbance',
          lines: [
            'T = I ÷ I₀  (light out ÷ light in)',
            'A = −log₁₀ T',
            'T = 100% → A = 0 · T = 10% → A = 1',
            'T = 1% → A = 2',
            'Example: T = 50% → A = −log 0.50 = 0.301',
          ],
        },
      },
      {
        solve: {
          title: 'From transmittance to absorbance',
          prompt: 'A solution lets through 25.0% of the light. What is its absorbance, A = −log₁₀ T?',
          answer: 0.602,
          tolerance: 0.005,
          hints: [
            'Turn the percent into a fraction first: T = 0.250.',
            'log₁₀ 0.250 = −0.602. The minus sign cancels the minus in the formula.',
          ],
          solution: 'T = 0.250. A = −log₁₀ 0.250 = 0.602. Check: T = 25% is a quarter of the light, and A = 0.6 sits between 0.301 (half) and 1 (a tenth).',
          after: 'A = 0.602 means 25% got through. An absorbance of 2 means only one percent did.',
        },
      },
      {
        say: 'The law is named for Beer and Lambert. Absorbance rises with the amount of dye in the beam\'s path: concentration and path length.',
        board: {
          title: "Beer's law",
          lines: [
            'A = ε × b × c',
            'ε: molar absorptivity in L/(mol·cm), set by dye and wavelength',
            'b: path length through the cuvette, usually 1.00 cm',
            'c: concentration in mol/L',
            'Absorbance is proportional to c: a straight line through zero',
          ],
        },
      },
      {
        check: {
          ask: 'A dye gives A = 0.300 in a 1.00 cm cuvette. You pour the same solution into a 2.00 cm cuvette. What does it read?',
          replies: ['0.150', '0.300', '0.600', '0.090'],
          right: 2,
          why: 'Absorbance is proportional to path length. Twice the path, twice the dye in the beam, twice the absorbance: 0.600. The concentration did not change, the beam just met more of it.',
        },
      },
      {
        say: 'Choose your wavelength with care. A dye looks blue because it absorbs orange-red and lets blue light through. So you measure where it absorbs most.',
        board: {
          title: 'Color seen and color absorbed',
          lines: [
            'A dye absorbs some colors and passes the rest to your eye',
            'blue dye: absorbs orange-red, you see blue',
            'red dye: absorbs blue-green, you see red',
            'The absorbed color is across the color wheel from the seen one',
          ],
        },
      },
      { say: 'A spectrometer sweeps one wavelength after another through the cuvette, and plots absorbance against wavelength. That plot is the spectrum.' },
      {
        say: 'At the peak the signal per unit of concentration is largest, and a small drift in wavelength matters least. Use the peak, called lambda max.',
      },
      {
        lab: {
          title: "Beer's law with a blue dye",
          at: 2,
          intro: 'Come to the spectrometer. Priya has blue dye in cuvettes, a water blank and a sports drink with the same dye. Let us build a calibration line.',
          steps: [
            {
              do: 'Zero the instrument on the water blank',
              see: 'The cuvette of water reads A = 0.000. From here on, the glass and the water count for nothing, only the dye does.',
            },
            {
              do: 'Scan the dye from 400 to 800 nm',
              see: 'The curve rises to a broad peak near 630 nm and falls on both sides. The dye absorbs orange-red light, so what reaches your eye is blue.',
            },
            {
              do: 'Choose the wavelength for the calibration',
              ask: 'Which setting do you pick for all your readings?',
              replies: ['630 nm, the peak', '450 nm, where the dye looks bluest', '800 nm, where there is no dye signal'],
              right: 0,
              why: 'At the peak each bit of dye absorbs the most, so the line is steepest and drift in wavelength matters least. Where the dye absorbs little, the signal is too weak to use.',
            },
            {
              do: 'Read four standards: 1.0, 2.0, 3.0 and 4.0 µM',
              see: 'The absorbances are 0.130, 0.260, 0.390 and 0.520. A straight line through zero, with a slope of 0.130 per µM.',
            },
            {
              do: 'Read the diluted sports drink',
              ask: 'The sample reads A = 0.325. What is the dye concentration?',
              replies: ['2.5 µM', '3.25 µM', '0.325 µM'],
              right: 0,
              why: 'The slope is 0.130 per µM, so c = 0.325 ÷ 0.130 = 2.5 µM. It sits between the 2.0 and 3.0 µM standards, so you are interpolating, which is safe.',
            },
            {
              do: 'Read the undiluted drink',
              see: 'It reads A = 2.6, and the number wobbles. At high absorbance almost no light reaches the detector, and the line bends. Dilute it and read again.',
            },
          ],
          record: 'In your own words: why is a dilution step part of the method, and when is it necessary?',
          after: 'That is the colorimetry that a water-testing lab runs. The sample, the standards and the blank all go through the same instrument.',
        },
      },
      {
        solve: {
          title: 'Dye concentration from absorbance',
          prompt: 'A dye has ε = 1.50 × 10⁴ L/(mol·cm) at its peak. A solution in a 1.00 cm cuvette reads A = 0.450. What is its concentration in µM (micromolar)?',
          answer: 30,
          tolerance: 0.2,
          unit: 'µM',
          hints: [
            'Rearrange A = ε b c to c = A ÷ (ε b).',
            'c = 0.450 ÷ (1.50 × 10⁴ × 1.00) = 3.00 × 10⁻⁵ mol/L. A micromolar is 10⁻⁶ M.',
          ],
          solution: 'c = A ÷ (ε b) = 0.450 ÷ (1.50 × 10⁴ L/(mol·cm) × 1.00 cm) = 3.00 × 10⁻⁵ mol/L = 30.0 µM.',
          after: 'Thirty millionths of a mole per liter, found without a scale or a taste. That is what spectroscopy gives you.',
        },
      },
      {
        say: 'The method has a fixed order, and a lab follows it every time. Skip a step and the line, and everything read from it, is off.',
        board: {
          title: 'The method, in order',
          lines: [
            '1. Blank: set A = 0 on the solvent',
            '2. Scan, pick the peak wavelength (λ max)',
            '3. Read 4–5 standards, plot A against c, fit the line',
            '4. Read the sample inside the range of the standards',
            '5. Convert with the line; multiply by any dilution',
          ],
        },
      },
      { say: 'Blank, standards and sample all go through the same kind of cuvette and the same instrument. That is how glass, solvent and lamp cancel out.' },
      {
        say: 'Most ions in water are colorless, so test kits add a reagent that makes a colored compound, then read its color. Phosphate is often done so.',
      },
      {
        say: 'The law has limits. It holds for dilute solutions and fails when stray light leaks to the detector or the molecules interact.',
        board: {
          title: 'Where the straight line bends',
          lines: [
            'above A of about 1 to 2: stray light, the line flattens',
            'concentrated solutions: molecules interact, ε shifts',
            'cloudy samples scatter light and read falsely high',
            'The fix: dilute, filter, stay inside the standards',
          ],
        },
      },
      {
        say: 'For a metal like lead, labs often turn the sample into atoms in a furnace and measure how much of a lamp\'s light they absorb. Same idea.',
      },
      {
        check: {
          ask: 'A calibration uses standards from 1 to 4 µM. Your sample reads A = 1.80, much higher than any standard. What should you do?',
          replies: ['Read off the line anyway: it is a straight line', 'Dilute the sample and read it again, within the standards', 'Subtract the blank twice', 'Report it as zero'],
          right: 1,
          why: 'Past your standards, and at high absorbance, the line may bend, so reading off it is a guess. Dilute until the reading lands inside the standards, then multiply back by the dilution.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you measure at the wavelength where the dye absorbs most, and why do you read a blank first?',
          look: ['peak', 'sensitivity', 'blank', 'solvent', 'zero'],
          model: 'At the peak each bit of dye absorbs most, so the signal and the slope are largest. The blank, a cuvette without the dye, is set to zero so that the glass and solvent do not count in the reading.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: light in, light out, take a logarithm, and you have a straight line from signal to concentration.' },
    ],
    recap: [
      'Transmittance T = I ÷ I₀ and absorbance A = −log₁₀ T. T = 10% is A = 1; T = 1% is A = 2.',
      "Beer's law: A = ε b c. Absorbance is proportional to concentration and path length.",
      'Measure at the peak (λ max), zero on a blank, and read inside the range of your standards.',
      'Colorless ions are turned into colored compounds before measuring. Dilute any sample that reads too high.',
    ],
    words: [
      { term: 'transmittance', means: 'the fraction of light that passes through a sample, I ÷ I₀' },
      { term: 'absorbance', means: 'A = −log₁₀ T; grows in proportion to concentration' },
      { term: 'molar absorptivity', means: 'ε, how strongly a dye absorbs at a wavelength, in L/(mol·cm)' },
      { term: 'path length', means: 'the distance the light travels through the sample, often 1.00 cm' },
      { term: 'cuvette', means: 'the small clear container that holds a sample in a spectrometer' },
      { term: 'lambda max', means: 'the wavelength at which a substance absorbs most strongly' },
    ],
    homework: {
      deed: "Plot a Beer's law line in the PhET simulation",
      how: "Open PhET's free Beer's Law Lab. Pick a solute, set the wavelength to its peak, and read the absorbance at four different concentrations. Write them in a table, plot absorbance against concentration, and find the slope. Then change the path length from 1.0 to 2.0 cm and see the slope change. Last, set a hidden concentration and find it from your line.",
      link: 'https://phet.colorado.edu/en/simulations/beers-law-lab',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chem302-4',
    title: 'Chromatography and separation',
    minutes: 14,
    goals: [
      'Explain how a mixture separates between a stationary and a mobile phase',
      'Calculate an Rf value and a resolution, and read a chromatogram',
      'Find the amount of a substance from its peak area',
    ],
    steps: [
      {
        say: "Most samples are mixtures, and an instrument rarely answers for one thing at a time. So first we separate. That is chromatography.",
        board: {
          title: 'CHEM 302 · Lesson 4: Chromatography',
          lines: [
            'A mobile phase carries the mixture past a stationary phase',
            'Each part sticks a different amount, so each moves differently',
            'TLC: a plate and a spot. HPLC and GC: a column and a detector',
            'Peak position says what; peak area says how much',
          ],
        },
      },
      {
        say: 'Picture a stream carrying leaves over a muddy bank. Leaves that stick to the mud fall behind; those that do not rush ahead. That is the whole idea.',
      },
      {
        say: 'The stationary phase stays put, like a silica plate or a packed column. The mobile phase, a liquid or gas, moves through and drags the sample.',
        board: {
          title: 'The two phases',
          lines: [
            'stationary: a solid or a coating that stays still',
            'mobile: a solvent or gas that flows',
            'Each compound splits its time between the two (partitioning)',
            'More time on the stationary phase = slower',
            'Like attracts like: polar sticks to polar silica',
          ],
        },
      },
      {
        check: {
          ask: 'On a polar silica TLC plate, with a less polar solvent, a polar compound and a nonpolar compound start together. Which travels farther?',
          replies: ['The nonpolar one: it sticks less to silica', 'The polar one: it dissolves best in the solvent', 'Both go the same distance'],
          right: 0,
          why: 'The polar compound clings to the polar silica and lags behind. The nonpolar one has little reason to stay and travels with the solvent. Polar means a lower Rf on silica.',
        },
      },
      {
        lab: {
          title: 'Spinach pigments on a TLC plate',
          at: 0,
          intro: 'Come to the demonstration table. Priya has crushed spinach in a little solvent, a silica plate and a jar. We are going to pull the green apart.',
          steps: [
            {
              do: 'Draw a baseline in pencil and spot the extract',
              ask: 'Why draw the line in pencil, not pen?',
              replies: ['Pen ink would dissolve and run up the plate too', 'Pencil dries faster', 'Pen cannot be seen on silica'],
              right: 0,
              why: 'Pen ink is itself a mix of dyes that dissolve in the solvent and rise with your sample. Graphite does not dissolve, so it stays where you put it.',
            },
            {
              do: 'Stand the plate in the jar and cap it',
              see: 'The solvent, a hexane and acetone mix, sits below the baseline. It climbs the plate by capillary action. The green spot stretches into bands as it rises.',
            },
            {
              do: 'Mark the solvent front before it dries',
              see: 'When the front is 8.0 cm up, you pencil it and take the plate out. Bands: orange-yellow at 7.6 cm, green at 4.8 cm, yellow at 2.4 cm.',
            },
            {
              do: 'Work out Rf for the orange-yellow band',
              ask: 'Rf = distance the band traveled ÷ distance the front traveled. What is it for the band at 7.6 cm?',
              replies: ['0.95', '1.05', '0.63'],
              right: 0,
              why: 'Rf = 7.6 ÷ 8.0 = 0.95. An Rf can never be above 1, since a compound cannot outrun the solvent.',
            },
            {
              do: 'Compare the bands',
              ask: 'The orange band is carotene, a hydrocarbon. The yellow band at 2.4 cm has oxygen groups. Which is more polar?',
              replies: ['Carotene, because it travels the farthest', 'The low yellow band, because it sticks to silica and lags', 'Neither: polarity does not affect it'],
              right: 1,
              why: 'The yellow band, a polar xanthophyll, holds on to the silica and lags (Rf = 0.30). Carotene, with no polar groups at all, runs near the front.',
            },
          ],
          record: 'In your own words: what made the green spot into bands, and what do the Rf values tell you?',
          after: 'Forensic and food labs use this same method. Rf is how you tell the bands apart on a plate.',
        },
      },
      {
        say: 'A plate is quick and cheap. For numbers you want a column. In HPLC a pump pushes liquid through a packed tube. In GC a gas carries vapors through one.',
      },
      {
        say: 'A detector at the far end draws a chromatogram, a graph of signal against time. Each compound makes a peak.',
        board: {
          title: 'Reading a chromatogram',
          lines: [
            'retention time: how long a compound takes to come out',
            'It is a fingerprint: same column and conditions, same time',
            'Peak area (or height) grows with the amount',
            'GC: volatile things; nonpolar columns pass low boilers first',
            'HPLC: things that dissolve and do not boil off well',
          ],
        },
      },
      { say: 'Gas chromatography needs a sample that turns to vapor without breaking. That suits fuels and flavors, and rules out most salts and large biomolecules.' },
      { say: 'A peak at 4.2 minutes does not prove caffeine. It says the thing behaves like caffeine. Confirm by running a pure standard under the same conditions.' },
      {
        say: 'Two neighbors are only useful if they are apart. Resolution measures that, using the gap between peaks and their base widths.',
        board: {
          title: 'Resolution',
          lines: [
            'Rs = 2 (t₂ − t₁) ÷ (w₁ + w₂)',
            't = retention times, w = peak widths at the base',
            'Rs = 1.5 or more: peaks fully separated',
            'Rs near 1: they overlap somewhat; Rs below 1: they blur together',
            'Fix: a slower flow, a longer column, a different solvent',
          ],
        },
      },
      {
        solve: {
          title: 'Are the peaks resolved?',
          prompt: 'Two peaks come out at 3.80 and 4.60 minutes, each with a base width of 0.40 minutes. What is the resolution Rs = 2(t₂ − t₁) ÷ (w₁ + w₂)?',
          answer: 2,
          tolerance: 0.05,
          hints: [
            'The gap is t₂ − t₁ = 4.60 − 3.80 = 0.80 minutes.',
            'The widths add to 0.80 minutes. Rs = 2 × 0.80 ÷ 0.80.',
          ],
          solution: 'Rs = 2 (4.60 − 3.80) ÷ (0.40 + 0.40) = 2 × 0.80 ÷ 0.80 = 2.0. That is above 1.5, so the peaks are fully separated.',
          after: 'Resolution above 1.5 means you can measure each peak on its own. Below 1, the area of one bleeds into the other.',
        },
      },
      {
        say: 'Now the amount. Peak area follows a calibration line, the same as the dye did. Run standards, then the sample, and compare.',
        board: {
          title: 'Quantitation',
          lines: [
            'Standard: 50.0 mg/L gives area 2,000',
            'Sample peak area: 1,500',
            'If area is proportional to concentration (through zero):',
            '1,500 ÷ 2,000 × 50.0 = 37.5 mg/L',
            'Multiply by the dilution factor if you diluted the sample',
          ],
        },
      },
      {
        say: 'Injections vary a little. So analysts add an internal standard, a known amount of a different compound, to every vial and use the ratio of areas.',
      },
      {
        check: {
          ask: 'Why add the same internal standard to every vial before injection?',
          replies: ['It makes the peaks taller', 'It cancels small differences in how much was injected', 'It shortens the run'],
          right: 1,
          why: 'If a little more goes in, both peaks grow together, and their ratio stays the same. Using the ratio removes that source of random error.',
        },
      },
      {
        solve: {
          title: 'Caffeine in a drink',
          prompt: 'A 50.0 mg/L caffeine standard gives a peak area of 2,000. You dilute a drink by half (5.00 mL made up to 10.00 mL) and its caffeine peak has area 1,500. How much caffeine is in the undiluted drink?',
          answer: 75,
          tolerance: 0.5,
          unit: 'mg/L',
          hints: [
            'First, the diluted sample: 1,500 ÷ 2,000 × 50.0 mg/L.',
            'That is 37.5 mg/L in the diluted sample. The drink was diluted by a factor of 2, so multiply back.',
          ],
          solution: 'Diluted sample = 1,500 ÷ 2,000 × 50.0 = 37.5 mg/L. The dilution factor is 10.00 ÷ 5.00 = 2, so the undiluted drink = 37.5 × 2 = 75.0 mg/L.',
          after: 'Forget the dilution factor and you report half the truth. In real labs, that bookkeeping is where results go wrong.',
        },
      },
      {
        say: 'Priya\'s gel box is another separation. Current pulls DNA through a gel sieve, and small pieces go farther. Her ladder of known sizes is a calibration.',
      },
      {
        explain: {
          ask: 'In your own words: how does chromatography separate two compounds, and how do you get an amount out of a peak?',
          look: ['stationary', 'mobile', 'sticks', 'retention', 'area', 'calibration'],
          model: 'The compounds split their time between a stationary phase and a mobile phase, so the one that sticks more moves more slowly and comes out later. A peak\'s area grows with the amount, so you compare it to standards run the same way.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: chromatography pulls a mixture apart, retention time tells you what each part is, and peak area tells you how much.' },
    ],
    recap: [
      'Compounds split their time between a stationary and a mobile phase; the ones that stick more come out later.',
      'Rf = distance of the band ÷ distance of the front, never above 1. On silica, polar compounds have lower Rf.',
      'Retention time says what, confirmed by a standard; peak area says how much, read off a calibration.',
      'Resolution Rs = 2(t₂ − t₁) ÷ (w₁ + w₂); 1.5 or more is a clean separation.',
    ],
    words: [
      { term: 'stationary phase', means: 'the solid or coating in a chromatograph that stays in place' },
      { term: 'mobile phase', means: 'the liquid or gas that carries the sample through the stationary phase' },
      { term: 'Rf', means: 'in TLC, the distance a spot traveled divided by the distance the solvent traveled' },
      { term: 'retention time', means: 'how long a compound takes to come off a column' },
      { term: 'chromatogram', means: 'a graph of detector signal against time, with a peak for each compound' },
      { term: 'resolution', means: 'how well two peaks are separated, from the gap and the widths' },
      { term: 'internal standard', means: 'a known amount of a second compound added to every sample to cancel injection differences' },
    ],
    homework: {
      deed: 'Separate marker ink on a coffee filter and measure Rf',
      how: 'Cut a strip of coffee filter. Draw a pencil line 2 cm from the bottom and put a dot of black water-soluble marker on it. Stand the strip in a glass with 1 cm of water so the dot stays above the water. When the water is near the top, take it out and mark the front. Measure how far each color traveled, and work out Rf for each band.',
    },
  },

  // ═════════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chem302-5',
    title: 'Confidence intervals and suspect results',
    minutes: 13,
    goals: [
      'Put a 95% confidence interval on a mean with Student’s t',
      'Test a suspect result with the Grubbs test before you drop it',
      'Compare your mean with a certified value and decide if there is a bias',
    ],
    steps: [
      {
        say: 'Welcome back. In unit 1 you learned mean ± s. Now we push it further: how sure you are of the mean itself, and what to do with an odd result.',
        board: {
          title: 'CHEM 302 · Lesson 5: How sure is the mean?',
          lines: [
            'A confidence interval: where the true mean probably lies',
            'A suspect result: test it, do not just delete it',
            'A certified value: is my method biased?',
            'Worked example, then you do one, then one more alone',
          ],
        },
      },
      { say: 'A standard deviation says how scattered single runs are. A client wants something else: how close is your average to the truth?' },
      {
        say: 'That is the confidence interval. With few replicates we use Student’s t, which widens the interval to pay for knowing little.',
        board: {
          title: 'The 95% confidence interval',
          lines: [
            'mean ± t × s ÷ √n',
            't at 95%, two-sided: n = 3 → 4.303 · n = 4 → 3.182',
            'n = 5 → 2.776 · n = 10 → 2.262 · large n → 1.96',
            't is looked up with n − 1 degrees of freedom',
          ],
        },
      },
      { say: 'Worked example. Lead in water: mean 12.2 ppb, s 0.2, n = 5. Half-width = 2.776 × 0.2 ÷ √5 = 0.25. Report 12.2 ± 0.3 ppb at 95%.' },
      { say: 'Note the rounding: one significant figure in the half-width, then the mean to the same decimal place. Same rule as unit 1.' },
      {
        solve: {
          title: 'Your turn: a nitrate interval',
          prompt: 'Four replicate nitrate results have a mean of 6.42 mg/L and s = 0.10 mg/L. With t = 3.182 for n = 4, what is the half-width of the 95% confidence interval?',
          answer: 0.16,
          tolerance: 0.005,
          unit: 'mg/L',
          hints: [
            'Half-width = t × s ÷ √n. Here √4 = 2.',
            '3.182 × 0.10 = 0.3182. Divide by 2.',
          ],
          solution: 'Half-width = t × s ÷ √n = 3.182 × 0.10 ÷ 2 = 0.159, about 0.16 mg/L. Report 6.42 ± 0.16 mg/L (95%, n = 4).',
          after: 'Good. With only four runs t is large. Two more runs would tighten that interval a good deal.',
        },
      },
      {
        check: {
          ask: 'You go from 4 replicates to 10, and s stays about the same. What happens to the 95% confidence interval?',
          replies: ['It gets wider, because there is more data to disagree', 'It gets narrower: t is smaller and √n is larger', 'It stays the same, because s did not change'],
          right: 1,
          why: 'Both changes help. t falls from 3.182 to 2.262, and you divide by √10 instead of √4. The interval shrinks to about 45% of its old width.',
        },
      },
      {
        say: 'Now the odd result. You get 10.2, 10.3, 10.1, 10.2 and 11.0. That 11.0 looks wrong. Deleting it because it looks wrong is not allowed.',
        board: {
          title: 'The Grubbs test for one suspect value',
          lines: [
            'G = |suspect − mean| ÷ s, using ALL the data',
            'Compare with G critical (95%): n = 5 → 1.715',
            'n = 6 → 1.887 · n = 7 → 2.020 · n = 10 → 2.290',
            'G above critical: you may reject it, and you say so',
            'Below: it stays, however much you dislike it',
          ],
        },
      },
      { say: 'Work it. Mean of all five is 10.36, and s is 0.365. G = (11.0 − 10.36) ÷ 0.365 = 1.75. That is just above 1.715, so it may go.' },
      { say: 'Even then, write it down: the value, the test, and the reason you think it happened. An outlier is often a clue, not just noise.' },
      {
        check: {
          ask: 'Six results give a suspect value with G = 1.60. G critical for n = 6 at 95% is 1.887. What do you do?',
          replies: ['Drop it, because it looks far off', 'Keep it in the mean and the standard deviation', 'Replace it with the average of the others', 'Run until you get six that agree'],
          right: 1,
          why: 'G is below the critical value, so the data give no grounds to reject it. Keep it. Rerunning until the numbers look nice is a quiet form of fraud.',
        },
      },
      {
        say: 'Last tool. A certified reference material, a CRM, comes with a true value on its certificate. Measure it to check your method for bias.',
        board: {
          title: 'Is my method biased? A t test',
          lines: [
            't = |mean − certified| × √n ÷ s',
            'Compare with t from the table, same n − 1',
            't above the table: a real bias. Find it and fix it',
            't below: no bias you can detect with this many runs',
          ],
        },
      },
      { say: 'Worked example. A CRM is certified at 10.00 ppm. Your five runs average 10.18 with s = 0.12. t = 0.18 × 2.236 ÷ 0.12 = 3.35.' },
      { say: 'Table t for n = 5 is 2.776. Yours is bigger, so the 0.18 ppm difference is real. That is a systematic error from unit 1, now caught with numbers.' },
      {
        solve: {
          title: 'Check a copper method against a CRM',
          prompt: 'A CRM is certified at 50.0 µg/L copper. Your four results average 51.2 µg/L with s = 0.80 µg/L. Find t = |mean − certified| × √n ÷ s.',
          answer: 3,
          tolerance: 0.02,
          hints: [
            'The difference is 51.2 − 50.0 = 1.2. √4 = 2.',
            '1.2 × 2 = 2.4. Divide by 0.80.',
          ],
          solution: 't = |51.2 − 50.0| × √4 ÷ 0.80 = 1.2 × 2 ÷ 0.80 = 3.0. The table t for n = 4 is 3.182, so 3.0 is just below it: no bias you can prove with four runs.',
          after: 'Close call. Two or three more runs would settle it. That is the honest next step, not a guess.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when may you throw out a result, and what must you write down when you do?',
          example: 'Only when a test like Grubbs says it is too far out at 95%, or when I know something went wrong, like a spill. I write the value, the test and the reason.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we carry uncertainty through a whole calculation, from the glassware to the final concentration.' },
    ],
    recap: [
      '95% confidence interval: mean ± t × s ÷ √n, with t from the table for n − 1 degrees of freedom.',
      'Grubbs: G = |suspect − mean| ÷ s. Reject only above the critical value, and record that you did.',
      'Against a CRM, t = |mean − certified| × √n ÷ s. Above the table value, the bias is real.',
    ],
    words: [
      { term: 'confidence interval', means: 'a range around a mean that probably holds the true value, such as 95% of the time' },
      { term: 'Student’s t', means: 'a factor that widens an interval when there are only a few replicates' },
      { term: 'degrees of freedom', means: 'for a mean and s, n − 1: the number used to look up t' },
      { term: 'outlier', means: 'a result far from the rest; it may be rejected only by a test, and on the record' },
      { term: 'Grubbs test', means: 'a test of one suspect value: G = |suspect − mean| ÷ s against a table' },
      { term: 'certified reference material', means: 'a material sold with a certified value, used to check a method for bias' },
    ],
    homework: {
      deed: 'Put a 95% confidence interval on your five water measurements',
      how: 'Take the five weighings of 100 mL of water from lesson 1 (or redo them on a kitchen scale). In a spreadsheet, find the mean, STDEV.S and the half-width with =T.INV.2T(0.05,4)*s/SQRT(5). Run a Grubbs test on the value farthest from the mean (critical 1.715 for n = 5). Write one line: mean ± half-width (95%, n = 5), and whether any point could be rejected.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chem302-6',
    title: 'Carrying uncertainty through a calculation',
    minutes: 13,
    goals: [
      'Know the tolerance of Class A glassware and where to find it',
      'Combine uncertainties for sums and for products and quotients',
      'Find the uncertainty of a titration result from each piece of it',
    ],
    steps: [
      {
        say: 'Today we follow uncertainty through a whole calculation. Every piece of glass and every reading adds a little doubt to the answer.',
        board: {
          title: 'CHEM 302 · Lesson 6: Propagating uncertainty',
          lines: [
            'Each input has an uncertainty',
            'Adding or subtracting: combine the absolute ones',
            'Multiplying or dividing: combine the relative ones',
            'The biggest piece usually decides the answer',
          ],
        },
      },
      {
        say: 'Start with the glass. Class A glassware is made to a tolerance, printed on it or in its standard. Class B is about twice as loose.',
        board: {
          title: 'Class A tolerances (common sizes)',
          lines: [
            '25 mL volumetric pipette: ± 0.03 mL',
            '50 mL burette: ± 0.05 mL',
            '100 mL volumetric flask: ± 0.08 mL',
            'Analytical balance: often ± 0.0002 g per weighing',
          ],
        },
      },
      {
        say: 'Rule one, for sums and differences: square the absolute uncertainties, add them, take the root. We call that adding in quadrature.',
        board: {
          title: 'Sums and differences',
          lines: [
            'y = a − b  →  u(y) = √(u(a)² + u(b)²)',
            'A burette reading is a difference: final − initial',
            'Each reading ± 0.02 mL → u = √(0.02² + 0.02²) = 0.028',
            'Not 0.04: errors rarely all push the same way',
          ],
        },
      },
      { say: 'Why the square root and not a plain sum? Random errors partly cancel. Adding them straight would assume the worst every time.' },
      {
        solve: {
          title: 'Weighing by difference',
          prompt: 'A weighing bottle reads 25.4321 g full and 24.9876 g after you tip out a sample. Each reading is ± 0.0002 g. What is the uncertainty of the sample mass, in grams?',
          answer: 0.00028,
          tolerance: 0.00002,
          unit: 'g',
          accept: ['0.0003'],
          hints: [
            'The mass is a difference, so combine the absolute uncertainties in quadrature.',
            '√(0.0002² + 0.0002²) = 0.0002 × √2.',
          ],
          solution: 'Mass = 25.4321 − 24.9876 = 0.4445 g. u = √(0.0002² + 0.0002²) = 0.00028 g. Report 0.4445 ± 0.0003 g.',
          after: 'Right. Two readings cost you √2 times one, not twice one.',
        },
      },
      {
        say: 'Rule two, for products and quotients: use relative uncertainties, each u divided by its value, and add those in quadrature.',
        board: {
          title: 'Products and quotients',
          lines: [
            'y = a × b ÷ c → u(y)/y = √(Σ (u/value)²)',
            'Example: c_NaOH = c_HCl × V_HCl ÷ V_NaOH',
            'c_HCl 0.1500 ± 0.0003 → 0.20%',
            'V_HCl 20.00 ± 0.04 → 0.20% · V_NaOH 25.00 ± 0.03 → 0.12%',
            '√(0.20² + 0.20² + 0.12²) = 0.31% of 0.1200 M',
          ],
        },
      },
      { say: 'So the base is 0.1200 ± 0.0004 M. Notice the pipette barely matters. The titrant’s strength and the burette carry most of the doubt.' },
      {
        check: {
          ask: 'You want a smaller uncertainty in that NaOH result. Which change helps most?',
          replies: ['A more exact 25 mL pipette', 'A better-known HCl concentration and a longer titration', 'More decimal places in the final answer', 'A different indicator color'],
          right: 1,
          why: 'The two biggest terms are the HCl’s strength and the titrant volume. A longer titration makes the same ± 0.04 mL a smaller share. Shrinking the smallest term barely moves the total.',
        },
      },
      { say: 'That is the habit to keep: find the biggest term first. Effort spent on the small ones is wasted.' },
      { say: 'Now one on your own. Same rule, different numbers: turn each piece into a percent, square, add, take the root.' },
      {
        solve: {
          title: 'Your own: the relative uncertainty',
          prompt: 'c = c_std × V_std ÷ V_sample. c_std = 0.0500 M ± 0.2%, V_std = 15.00 mL ± 0.04 mL, V_sample = 10.00 mL ± 0.02 mL. What is the relative uncertainty of c, in percent?',
          answer: 0.39,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Turn each into a percent: 0.2%, 0.04 ÷ 15.00 = 0.267%, 0.02 ÷ 10.00 = 0.20%.',
            '√(0.2² + 0.267² + 0.2²) = √(0.04 + 0.0711 + 0.04).',
          ],
          solution: 'Relative: 0.20%, 0.04 ÷ 15.00 = 0.267%, 0.02 ÷ 10.00 = 0.20%. Squares: 0.04 + 0.0711 + 0.04 = 0.151. √0.151 = 0.39%. The standard’s volume is the biggest term.',
          after: 'Good. The burette volume leads the budget, so a longer titration would help most here too.',
        },
      },
      {
        check: {
          ask: 'Which is the most common real mistake in propagating uncertainty?',
          replies: ['Using relative uncertainties for a product', 'Adding absolute uncertainties when the quantities are multiplied', 'Taking a square root at the end'],
          right: 1,
          why: 'Mixing the rules is the classic slip: absolute uncertainties of a quotient have different units and cannot be added. Products and quotients always go by relative uncertainty.',
        },
      },
      { say: 'Two more checks on your own work. The answer’s uncertainty can never be smaller than its biggest single piece. And the units must match.' },
      { say: 'Labs write this up as an uncertainty budget: a table with each source, its size and its share. Accredited labs keep one for every method.' },
      { say: 'And remember unit 1: this budget covers random doubt. A systematic error, like a pipette that always runs short, needs a standard to find.' },
      {
        explain: {
          ask: 'In your own words: when do you combine absolute uncertainties, and when relative ones?',
          look: ['add', 'subtract', 'multiply', 'divide', 'relative', 'quadrature'],
          model: 'When quantities are added or subtracted, I combine their absolute uncertainties in quadrature. When they are multiplied or divided, I combine their relative uncertainties, each u divided by its value, in quadrature.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, harder titrations: water hardness with EDTA, and the back titration used for antacid tablets.' },
    ],
    recap: [
      'Class A glassware has a printed tolerance: a 25 mL pipette ± 0.03 mL, a 50 mL burette ± 0.05 mL.',
      'Sums and differences: absolute uncertainties in quadrature. Products and quotients: relative ones in quadrature.',
      'Find the biggest term in the budget first; it decides the answer’s uncertainty.',
    ],
    words: [
      { term: 'tolerance', means: 'the largest error a piece of glassware is allowed by its standard' },
      { term: 'Class A', means: 'the tighter grade of volumetric glassware, about twice as exact as Class B' },
      { term: 'quadrature', means: 'combining uncertainties by squaring, adding and taking the square root' },
      { term: 'relative uncertainty', means: 'an uncertainty divided by its value, often written as a percent' },
      { term: 'uncertainty budget', means: 'a table of every source of uncertainty in a method and its share of the total' },
    ],
    homework: {
      deed: 'Build an uncertainty budget for a kitchen recipe measurement',
      how: 'Pick a recipe step that uses a measuring cup and a kitchen scale, such as 250 g of flour in 2 cups. Estimate each tool’s uncertainty by repeating it five times (the spread you measure). Make a spreadsheet table: source, value, uncertainty, relative uncertainty. Combine them with the rules from today. Circle the biggest term and write one line on how you would shrink it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chem302-7',
    title: 'Harder titrations: EDTA hardness and back titration',
    minutes: 14,
    goals: [
      'Run an EDTA titration and report water hardness as mg/L CaCO₃',
      'Work a back titration when the sample will not titrate directly',
      'Catch the common slips: the wrong ratio, the wrong units, the missed blank',
    ],
    steps: [
      {
        say: 'In lesson 2 you titrated acids with bases. Today, two titrations that labs run every week: water hardness, and an antacid tablet.',
        board: {
          title: 'CHEM 302 · Lesson 7: Harder titrations',
          lines: [
            'EDTA grabs metal ions one to one',
            'Hardness: Ca²⁺ and Mg²⁺, reported as mg/L CaCO₃',
            'Back titration: add too much, titrate what is left',
            'Check the ratio, the units and the blank',
          ],
        },
      },
      {
        say: 'EDTA is a molecule that wraps around a metal ion and holds it tight. One EDTA takes one metal ion, whatever the ion’s charge.',
        board: {
          title: 'Water hardness by EDTA',
          lines: [
            'Buffer the sample to pH 10 (ammonia buffer)',
            'Indicator Eriochrome Black T: wine red with Mg²⁺',
            'Titrate with EDTA until the color turns clear blue',
            'mol EDTA = mol (Ca²⁺ + Mg²⁺), one to one',
            'Report as mg/L CaCO₃ (molar mass 100.09 g/mol)',
          ],
        },
      },
      { say: 'Why the pH 10 buffer? EDTA holds metals only when it has lost its protons. In acid it lets go, and the endpoint never comes.' },
      {
        lab: {
          title: 'The hardness of the tap water',
          at: 0,
          intro: 'Come to the demonstration table. Priya has a flask of our own tap water, buffered, with the indicator in it. You run the burette.',
          steps: [
            {
              do: 'Pipette 50.00 mL of tap water into the flask',
              see: 'Priya adds 2 mL of pH 10 buffer and a pinch of Eriochrome Black T. The water turns wine red.',
            },
            {
              do: 'Titrate with 0.01000 M EDTA, slowing near the end',
              see: 'The red holds, then goes purple. One more drop and it snaps to a clear sky blue. The burette has gone from 0.30 to 12.70 mL.',
            },
            {
              do: 'Read the volume used',
              ask: 'How much EDTA did the titration use?',
              replies: ['12.70 mL', '12.40 mL', '13.00 mL'],
              right: 1,
              why: 'Volume used is the final reading minus the first: 12.70 − 0.30 = 12.40 mL. Using the final reading alone is a very common slip.',
            },
            {
              do: 'Run a blank of pure water the same way',
              see: 'Distilled water with buffer and indicator turns blue after 0.05 mL. Priya notes it: tiny, but it gets subtracted in careful work.',
            },
          ],
          record: 'Write down the two burette readings and the volume used. Why do we run a blank?',
          after: 'Now turn that 12.40 mL into a hardness. That is the part clients pay for.',
        },
      },
      { say: 'The worked steps. Moles of EDTA = 0.01000 × 0.01240 L = 1.240 × 10⁻⁴. That equals the moles of calcium and magnesium.' },
      { say: 'Express it as calcium carbonate, the convention: 1.240 × 10⁻⁴ × 100.09 g = 12.41 mg, in 0.05000 L. That is 248 mg/L.' },
      {
        say: 'What the number means to a client. The USGS sorts water by hardness, and it is the scale many utilities quote.',
        board: {
          title: 'Hardness scale (USGS, mg/L as CaCO₃)',
          lines: [
            '0–60: soft',
            '61–120: moderately hard',
            '121–180: hard',
            'over 180: very hard',
            'Hardness causes scale; it is not a health limit',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a well water sample',
          prompt: 'A 100.0 mL well water sample needs 18.60 mL of 0.01000 M EDTA. What is its hardness in mg/L as CaCO₃ (100.09 g/mol)?',
          answer: 186,
          tolerance: 1,
          unit: 'mg/L',
          hints: [
            'mol EDTA = 0.01000 × 0.01860 = 1.860 × 10⁻⁴. That is the moles of CaCO₃ by convention.',
            'Times 100.09 g/mol gives 0.01862 g = 18.62 mg. Divide by 0.1000 L.',
          ],
          solution: 'mol = 0.01000 × 0.01860 = 1.860 × 10⁻⁴ mol. Mass as CaCO₃ = 1.860 × 10⁻⁴ × 100.09 = 0.01862 g = 18.62 mg. In 0.1000 L: 186 mg/L.',
          after: 'Right. By the USGS scale, over 180 mg/L is very hard water. That one would scale a kettle fast.',
        },
      },
      {
        check: {
          ask: 'A student titrates a hard water sample without the pH 10 buffer. What will most likely happen?',
          replies: ['A sharp endpoint at a smaller volume', 'A slow, smeared endpoint or none, because EDTA binds poorly in acid', 'The same result, because the buffer is only for color'],
          right: 1,
          why: 'EDTA must lose its protons to hold metals. Without the buffer the reaction is weak and the color change drags. The buffer is part of the chemistry, not decoration.',
        },
      },
      {
        say: 'Now the back titration. Calcium carbonate in an antacid tablet does not dissolve in water, so you cannot titrate it straight.',
        board: {
          title: 'Back titration: an antacid tablet',
          lines: [
            'Add a known EXCESS of HCl: it dissolves the tablet',
            'CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂',
            'Titrate the HCl left over with NaOH',
            'HCl used = HCl added − HCl left',
            'mol CaCO₃ = HCl used ÷ 2',
          ],
        },
      },
      { say: 'In a real lab you would dissolve three tablets from different bottles and report the mean with its interval, as in lesson 5.' },
      { say: 'The trick is to count what was used up by counting what was not. Keep the 2 to 1 ratio in mind: that is where most students slip.' },
      {
        solve: {
          title: 'How much CaCO₃ in the tablet?',
          prompt: 'A tablet is dissolved in 50.00 mL of 0.5000 M HCl. The leftover acid needs 12.00 mL of 0.5000 M NaOH. How many milligrams of CaCO₃ (100.09 g/mol) were in the tablet?',
          answer: 950.9,
          tolerance: 1,
          unit: 'mg',
          hints: [
            'HCl added = 25.00 mmol. HCl left = NaOH used = 6.000 mmol. So 19.00 mmol of HCl reacted.',
            'CaCO₃ takes 2 HCl each, so 9.500 mmol of CaCO₃. Multiply by 100.09 mg/mmol.',
          ],
          solution: 'HCl added = 0.5000 × 50.00 = 25.00 mmol. Left = 0.5000 × 12.00 = 6.000 mmol. Used = 19.00 mmol. CaCO₃ = 19.00 ÷ 2 = 9.500 mmol × 100.09 = 951 mg.',
          after: 'If the label says 1000 mg, that is 95.1%. Whether it passes depends on the specification, which is next unit’s question.',
        },
      },
      {
        check: {
          ask: 'In that back titration, a student forgot the 2 : 1 ratio. What answer would they get?',
          replies: ['About 475 mg', 'About 1902 mg', 'About 951 mg', 'About 601 mg'],
          right: 1,
          why: 'Treating 19.00 mmol of HCl as 19.00 mmol of CaCO₃ doubles the answer to about 1902 mg. A tablet heavier than it could be is a clue to check the ratio.',
        },
      },
      { say: 'So check your own work three ways. Does the ratio match the balanced equation? Are the units mL and L sorted? Is the answer possible?' },
      { say: 'A 1902 mg dose in a tablet that weighs 1.3 g is impossible. A sanity check like that catches more errors than any formula.' },
      {
        note: {
          prompt: 'In your own words: write the steps of a back titration, and the one place it is easiest to go wrong.',
          example: 'Add a known excess of acid. Titrate what is left with base. Subtract to get the acid used. Divide by the ratio from the equation. The ratio is where I could slip.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what to do when the sample itself changes the signal. Standard addition and spike recovery.' },
    ],
    recap: [
      'EDTA binds metal ions 1 : 1 at pH 10; Eriochrome Black T turns from wine red to blue at the endpoint.',
      'Hardness = mol EDTA × 100.09 g/mol ÷ volume, reported as mg/L CaCO₃.',
      'Back titration: excess reagent, titrate the leftover, subtract, then apply the equation’s ratio.',
      'Check the volume used (final − initial), the ratio, the units, and whether the answer is even possible.',
    ],
    words: [
      { term: 'EDTA', means: 'a molecule that binds one metal ion tightly; used to titrate calcium, magnesium and other metals' },
      { term: 'complexometric titration', means: 'a titration in which the titrant binds metal ions into complexes' },
      { term: 'water hardness', means: 'the calcium and magnesium in water, usually reported as mg/L of CaCO₃' },
      { term: 'back titration', means: 'adding a known excess of reagent, then titrating what is left over' },
      { term: 'sanity check', means: 'asking whether an answer is even possible before you trust it' },
    ],
    homework: {
      deed: 'Look up your tap water’s hardness and work one hardness problem',
      how: 'Find your water utility’s yearly Consumer Confidence Report (search your city name and "water quality report"), or use a cheap hardness test strip. Write down the hardness and its unit. If it is in grains per gallon, multiply by 17.1 to get mg/L CaCO₃. Then work this: what volume of 0.01000 M EDTA would 50.00 mL of your water need? Show each step.',
      link: 'https://www.usgs.gov/special-topics/water-science-school/science/hardness-water',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chem302-8',
    title: 'Standard addition, spikes and matrix effects',
    minutes: 13,
    goals: [
      'Recognize a matrix effect, when the sample itself changes the signal',
      'Find a concentration by standard addition',
      'Check a method’s accuracy in a real sample with a spike recovery',
    ],
    steps: [
      {
        say: 'Last lesson of practice. Your calibration line was made in clean water. Real samples are not clean water, and sometimes that matters.',
        board: {
          title: 'CHEM 302 · Lesson 8: The matrix',
          lines: [
            'Matrix: everything in the sample except the analyte',
            'A matrix effect: same amount, different signal',
            'Fix 1: standard addition, calibrate in the sample',
            'Check: spike the sample and see if you get it back',
          ],
        },
      },
      { say: 'Salt in seawater, sugar in juice, color in river water: each can raise or lower the signal of the thing you want. That is a matrix effect.' },
      {
        lab: {
          title: 'Seeing a matrix effect',
          at: 2,
          intro: 'Come to the spectrometer. Priya has made two sets of iron standards: one in pure water, one in pond water. Same iron added to each pair.',
          steps: [
            {
              do: 'Read the standards made in pure water',
              see: '0, 1, 2 and 3 ppm read 0.000, 0.120, 0.241 and 0.360. A slope of 0.120 per ppm.',
            },
            {
              do: 'Read the same additions made in pond water',
              see: 'Additions of 0, 1, 2 and 3 ppm read 0.100, 0.196, 0.292 and 0.388. A slope of only 0.096 per ppm.',
            },
            {
              do: 'Compare the two slopes',
              ask: 'The slope in pond water is 20% lower. What does that tell you?',
              replies: ['The pond water dampens the iron signal: a matrix effect', 'The spectrometer is broken', 'The pond water has no iron'],
              right: 0,
              why: 'The same added iron gives less signal in pond water, so something in it holds iron back from the color reaction. A line made in pure water would read this sample low.',
            },
            {
              do: 'Read the pond line back to zero signal',
              see: 'Priya extends the line left. It crosses zero at about −1.04 ppm. The pond water held about 1.04 ppm iron to start.',
            },
          ],
          record: 'What would you have reported if you had read 0.100 off the pure-water line? Why is it wrong?',
          after: 'Off the clean line, 0.100 reads as 0.83 ppm, 20% low. That is what standard addition saves you from.',
        },
      },
      {
        say: 'That was standard addition. You add known amounts of the analyte to the sample itself, so every point has the same matrix.',
        board: {
          title: 'Standard addition',
          lines: [
            'Split the sample; add 0, 1, 2, 3 units of standard',
            'Plot signal (y) against added amount (x)',
            'Extend the line to y = 0: it crosses at x = −C',
            'C = intercept ÷ slope, in the measured solution',
            'Then undo any dilution to get the original sample',
          ],
        },
      },
      { say: 'Notice the pond line did not pass through zero. Forcing a line through the origin would have hidden the iron already there.' },
      { say: 'Worked example: the pond line has intercept 0.100 and slope 0.096 per ppm. C = 0.100 ÷ 0.096 = 1.04 ppm in the measured solution.' },
      {
        solve: {
          title: 'Your turn: lead in a juice sample',
          prompt: '10.0 mL of juice is diluted to 50.0 mL, then standards are added. The line is y = 0.0500 x + 0.200, with x the added lead in ppm in the measured solution. What is the lead in the ORIGINAL juice, in ppm?',
          answer: 20,
          tolerance: 0.1,
          unit: 'ppm',
          hints: [
            'In the measured solution, C = intercept ÷ slope = 0.200 ÷ 0.0500.',
            'That gives 4.00 ppm. The juice was diluted 5 times (10.0 to 50.0 mL), so multiply by 5.',
          ],
          solution: 'C measured = 0.200 ÷ 0.0500 = 4.00 ppm. Dilution factor = 50.0 ÷ 10.0 = 5. Original = 4.00 × 5 = 20.0 ppm.',
          after: 'Forgetting the dilution factor is the most common error here. Always write it on the page before you start.',
        },
      },
      { say: 'Standard addition works only while the line stays straight, so keep the additions inside the linear range from lesson 3.' },
      {
        say: 'Standard addition costs more work per sample. So most labs use a normal line and check it with a spike recovery instead.',
        board: {
          title: 'Spike recovery',
          lines: [
            'Measure the sample: C_sample',
            'Add a known spike to a second portion and measure: C_spiked',
            'Recovery % = (C_spiked − C_sample) ÷ spike added × 100',
            'Often 80–120% is accepted; the method sets the window',
            'Outside it: suspect the matrix, and use standard addition',
          ],
        },
      },
      { say: 'Example. A sample reads 4.0 ppm. Spiked with 5.0 ppm, it reads 8.6. Recovery = (8.6 − 4.0) ÷ 5.0 = 92%. The method works in this matrix.' },
      { say: 'In U.S. water labs the EPA method sets the spike level and the window. You follow the method; you do not pick your own.' },
      {
        check: {
          ask: 'A soil extract reads 2.0 ppm. Spiked with 10.0 ppm, it reads 8.5 ppm. The method’s window is 80–120%. What do you conclude?',
          replies: ['Recovery is 85%: accept the result', 'Recovery is 65%: the matrix is suppressing the signal', 'Recovery is 85%: rerun until it reaches 100%'],
          right: 1,
          why: '(8.5 − 2.0) ÷ 10.0 = 65%, well below 80%. The matrix is hiding a third of the analyte, so the sample result is probably low too. Report the failure and switch methods.',
        },
      },
      {
        check: {
          ask: 'Why add the spike to a second portion of the SAME sample, not to clean water?',
          replies: ['It is cheaper', 'To test the method in that matrix, which clean water cannot do', 'Clean water would dilute the spike'],
          right: 1,
          why: 'A spike in clean water only tests the calibration. A spike in the sample tests whether that sample’s matrix lets you see what is there.',
        },
      },
      {
        say: 'So now you can check your own work in three ways, and every working lab does all three in each batch.',
        board: {
          title: 'Checking your own work',
          lines: [
            'A standard or CRM: is there a bias?',
            'A duplicate: is it precise?',
            'A spike: does the matrix hide anything?',
            'Keep the additions inside the straight part of the line',
          ],
        },
      },
      { say: 'That closes the practice unit. You can calculate, combine uncertainty, titrate the hard ones and catch a matrix. Next, the job itself.' },
      {
        explain: {
          ask: 'In your own words: what is a matrix effect, and how does standard addition get around it?',
          look: ['matrix', 'signal', 'sample', 'add', 'same', 'intercept'],
          model: 'A matrix effect is when other things in the sample change the signal the analyte gives. Standard addition adds known amounts of analyte to the sample itself, so the calibration has the same matrix, and the line’s intercept over its slope gives the concentration.',
        },
      },
      { pause: PAUSE },
      { say: 'Next unit we go to work: a water lab, a drug factory, a crime lab and a quality office. Bring your error bars.' },
    ],
    recap: [
      'The matrix is everything in a sample except the analyte; it can raise or lower the signal.',
      'Standard addition: add standard to the sample itself; C = intercept ÷ slope, then undo any dilution.',
      'Spike recovery % = (spiked − unspiked) ÷ spike × 100; outside the method’s window, suspect the matrix.',
    ],
    words: [
      { term: 'matrix', means: 'everything in a sample other than the analyte' },
      { term: 'matrix effect', means: 'a change in the signal caused by the sample’s other contents' },
      { term: 'standard addition', means: 'calibrating by adding known amounts of analyte to the sample itself' },
      { term: 'spike', means: 'a known amount of analyte added to a sample to test the method' },
      { term: 'recovery', means: 'the share of a spike the method finds, as a percent' },
      { term: 'dilution factor', means: 'final volume ÷ sample volume; multiply a measured result by it to get the original' },
    ],
    homework: {
      deed: 'Work a standard addition in a spreadsheet and chart it',
      how: 'In a spreadsheet, enter added amounts 0, 2, 4, 6, 8 ppm and signals 0.152, 0.249, 0.351, 0.448, 0.553. Use =SLOPE() and =INTERCEPT() to fit the line, and make a scatter chart with a trendline. Find C = intercept ÷ slope. Then say what the original sample held if it had been diluted 10.0 mL to 25.0 mL. Save the file.',
    },
  },
  // ═════════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chem302-9',
    title: 'On the job: a well owner’s nitrate test',
    minutes: 14,
    goals: [
      'Follow a water sample from the bottle to the report: holding time, chain of custody, batch QC',
      'Compare a nitrate result with the U.S. drinking water limit, in the right units',
      'Write a plain, honest result email to a client',
    ],
    steps: [
      {
        say: 'This unit is the job itself. First case: a family on a farm well sends a water sample. They have a new baby, and they want to know about nitrate.',
        board: {
          title: 'CHEM 302 · Lesson 9: A nitrate test',
          lines: [
            'Client: a private well owner, new baby in the house',
            'Question: is the nitrate under the limit?',
            'The work: sample, batch QC, measure, report',
            'The limit: EPA MCL 10 mg/L nitrate as N',
          ],
        },
      },
      { say: 'Why nitrate and babies? High nitrate can stop an infant’s blood from carrying oxygen. That is why the U.S. limit was set where it is.' },
      { say: 'Methods matter too. U.S. labs use approved methods, such as EPA 300.0 by ion chromatography or EPA 353.2 by color, as written.' },
      { say: 'A private well is not regulated by the EPA. The owner is responsible, and in the U.S. they use a lab certified by their state.' },
      {
        say: 'The sample has rules before it reaches you. Break them and the result means nothing, however good your instrument.',
        board: {
          title: 'Before the bench',
          lines: [
            'Clean bottle from the lab; fill as the instructions say',
            'Keep at 6 °C or colder; nitrate unpreserved: 48 hours',
            'Chain of custody form: who held it, when, signed',
            'Late or warm on arrival: flag it, or ask for a new one',
          ],
        },
      },
      {
        check: {
          ask: 'The cooler arrives four days after sampling, at room temperature. What do you do?',
          replies: ['Run it anyway and report the number as usual', 'Run it only if the client asks politely', 'Tell the client it is past holding time and ask for a fresh sample', 'Add a correction factor for the delay'],
          right: 2,
          why: 'Past holding time, bacteria can change nitrate. A number from that bottle cannot be defended. If it is run at all, the report must flag it. A fresh sample is the honest answer.',
        },
      },
      {
        say: 'Samples are run in batches, and each batch carries its own checks. You learned every one of them in unit 2.',
        board: {
          title: 'The batch QC',
          lines: [
            'Calibration standards and a check standard',
            'Method blank: is anything creeping in?',
            'Lab control sample: a known in clean water',
            'Matrix spike: a known in a real sample',
            'Duplicate: RPD = |a − b| ÷ mean × 100',
          ],
        },
      },
      {
        lab: {
          title: 'Running a nitrate batch',
          at: 2,
          intro: 'Come to the spectrometer. Priya has a nitrate batch ready: the blank, a control, the client’s sample and its duplicate. You read them.',
          steps: [
            {
              do: 'Read the method blank',
              see: 'It reads below the detection limit. Nothing is creeping into the reagents.',
            },
            {
              do: 'Read the lab control sample, made at 5.00 mg/L N',
              ask: 'It reads 4.90 mg/L. Its window is 90–110%. Is the batch in control?',
              replies: ['Yes: 98% is inside the window', 'No: it should read exactly 5.00', 'Cannot tell without the sample'],
              right: 0,
              why: '4.90 ÷ 5.00 = 98%, inside 90–110%. A control never reads exactly its value. It only has to stay in its window.',
            },
            {
              do: 'Read the client’s sample and its duplicate',
              see: 'The sample reads 7.0 mg/L as N, the duplicate 7.4. Their RPD is 0.4 ÷ 7.2 = 5.6%, inside the method’s 20%.',
            },
            {
              do: 'Read the matrix spike',
              see: 'Spiked with 5.0 mg/L, the well water reads 11.9. Recovery = (11.9 − 7.2) ÷ 5.0 = 94%. The matrix is not hiding nitrate.',
            },
          ],
          record: 'List each QC check you read and whether it passed. Which one tells you about this particular well’s water?',
          after: 'Every check passed, so the 7.2 mean can go on a report. Without them it would be just a number.',
        },
      },
      { say: 'The two results average 7.2 mg/L as N. With the method’s uncertainty, the lab reports 7.2 ± 0.4. Now check the units before the limit.' },
      { say: 'Now units. Some instruments report nitrate as the whole ion, NO₃⁻. The U.S. limit is written as nitrogen, N. Mix them and you are off fourfold.' },
      {
        solve: {
          title: 'Nitrate ion to nitrate as N',
          prompt: 'An ion chromatograph reports 31.0 mg/L of nitrate as NO₃⁻. Convert it to mg/L nitrate as N. Use 14.01 g/mol for N and 62.00 g/mol for NO₃⁻.',
          answer: 7,
          tolerance: 0.05,
          unit: 'mg/L as N',
          hints: [
            'Only the nitrogen counts. Its share of the ion’s mass is 14.01 ÷ 62.00.',
            '31.0 × 14.01 ÷ 62.00 = 31.0 × 0.226.',
          ],
          solution: 'Nitrate as N = 31.0 × 14.01 ÷ 62.00 = 7.00 mg/L as N. That is under the 10 mg/L limit. Reported as the ion, the limit would be about 44 mg/L.',
          after: 'Right. Always write "as N" or "as NO₃⁻" after a nitrate result. A bare number invites a fourfold mistake.',
        },
      },
      { say: 'Last, the report. You state what you found, the limit and how sure you are. You do not tell them their baby is safe: that is not a chemist’s call.' },
      {
        say: 'Health questions go to their doctor and their state or county health department. Saying so is part of an honest report.',
        board: {
          title: 'A good result email',
          lines: [
            'The result, with units and uncertainty',
            'The limit it is compared with, and where it comes from',
            'What the QC showed, in one line',
            'Who to ask about health: doctor, health department',
            'No guesses, no promises',
          ],
        },
      },
      {
        code: {
          title: 'Email the well owner',
          kind: 'write',
          prompt: 'Write a short email to the well owner. Give the result (7.2 ± 0.4 mg/L nitrate as N), the EPA limit of 10 mg/L, that the quality checks passed, and who to ask about health.',
          starter: 'Hi, your water is fine.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Gives the result with units', uses: '7\\.2.*mg/L', flags: 'i' },
            { name: 'Names the limit of 10 mg/L', uses: '\\b10 mg/L', flags: 'i' },
            { name: 'Says the result is reported as nitrogen', uses: 'as N\\b|as nitrogen', flags: 'i' },
            { name: 'Mentions the quality checks', uses: 'quality|QC|control', flags: 'i' },
            { name: 'Points health questions to a doctor or health department', uses: 'doctor|health department|pediatrician', flags: 'i' },
          ],
          hints: [
            'Start with the number, its units and its uncertainty. Then the limit.',
            'Add one line on the quality checks, and one sending health questions to their doctor or health department.',
          ],
          solution: 'Hello Ms. Ortiz,\n\nYour well water sample, collected on May 3, contained 7.2 ± 0.4 mg/L of nitrate as N. The EPA drinking water limit for nitrate is 10 mg/L as N, so this result is below the limit. All of the quality checks in the batch passed, including a blank, a control sample, a duplicate and a spike in your own water.\n\nNitrate in wells can change with the seasons, so many health departments suggest testing once a year. For any questions about health, especially for your baby, please ask your doctor or your county health department.\n\nBest regards,\nThe lab',
          review: 'The professor looks for the number with units and uncertainty, the limit and its source, the QC in one line, and health questions sent to the right people, with no promises.',
          after: 'Clear, honest and kind. That is how a lab keeps clients for twenty years.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the checks a sample and its batch must pass before you would put its result on a report.',
          example: 'Cold and within holding time, chain of custody signed, blank clean, control sample in its window, duplicate RPD and spike recovery within limits.',
        },
      },
      { say: 'Read your email back as the client would. Is there a word they will not know? Is there a promise you cannot keep? Fix both.' },
      { say: 'One more thing a careful lab says: wells change. Nitrate often rises after rain on fertilized fields, so one result is a snapshot.' },
      {
        check: {
          ask: 'The client replies, "So my baby can drink it?" What is the right answer from the lab?',
          replies: ['"Yes, it is definitely safe."', '"It is below the EPA limit; for your baby, ask your doctor or health department."', '"No, never use well water for a baby."'],
          right: 1,
          why: 'You report the measurement and the limit. A health decision for a person belongs to a doctor or public health official. That boundary protects the client and you.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: a drug factory, where one wrong number can stop a whole production line.' },
    ],
    recap: [
      'A sample has rules before the bench: cold, within holding time, with a signed chain of custody.',
      'Each batch carries its QC: blank, control sample, matrix spike, duplicate. A result is reportable only if they pass.',
      'Nitrate as N = nitrate as NO₃⁻ × 14.01 ÷ 62.00; the U.S. limit is 10 mg/L as N.',
      'Report the number, its units, its uncertainty and the limit; send health questions to a doctor or health department.',
    ],
    words: [
      { term: 'MCL', means: 'maximum contaminant level: the EPA’s legal limit for a substance in public drinking water' },
      { term: 'holding time', means: 'how long a sample may wait before analysis and still give a valid result' },
      { term: 'chain of custody', means: 'a signed record of who held a sample and when, from collection to analysis' },
      { term: 'lab control sample', means: 'a known amount of analyte in clean water, run with each batch to check the method' },
      { term: 'RPD', means: 'relative percent difference between duplicates: |a − b| ÷ their mean × 100' },
      { term: 'certified lab', means: 'a lab approved by a state or agency to run regulated tests' },
    ],
    homework: {
      deed: 'Read your local water quality report and find three results',
      how: 'Search for your city or water utility’s Consumer Confidence Report, the yearly water quality report every U.S. community water system must publish. Find the nitrate result, one other contaminant and the lead result. For each, write the value, the unit, the limit (MCL or action level) and whether it is "as N" or similar. If you are on a private well, read your state’s well-testing page instead and list where you could get it tested.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chem302-10',
    title: 'On the job: a tablet assay in a drug QC lab',
    minutes: 13,
    goals: [
      'Calculate a tablet assay as percent of label claim and judge it against a specification',
      'Check system suitability before trusting an HPLC run',
      'Handle an out-of-specification result the way the FDA expects',
    ],
    steps: [
      {
        say: 'Second case. You work in quality control at a factory making acetaminophen tablets, labeled 500 mg. A batch of a million waits on your number.',
        board: {
          title: 'CHEM 302 · Lesson 10: A tablet assay',
          lines: [
            'The rules: current Good Manufacturing Practice (cGMP)',
            'The method: HPLC, from the USP monograph or validated in-house',
            'The question: is each batch within specification?',
            'Every step written, signed and kept',
          ],
        },
      },
      { say: 'The stakes are plain. Too little drug and it may not work. Too much and a patient may be harmed. Your number decides which batches go out.' },
      { say: 'In the U.S., drug labs work under cGMP, written into federal rules, and many methods come from the USP, the U.S. Pharmacopeia.' },
      {
        say: 'Before any sample, the instrument must prove it is working that day. That is system suitability. Fail it, and you run nothing.',
        board: {
          title: 'System suitability (typical checks)',
          lines: [
            'Replicate standard injections: RSD of area, often ≤ 2.0%',
            'Resolution from the nearest peak: often ≥ 2.0',
            'Tailing factor: often ≤ 2.0',
            'The monograph or SOP sets the exact numbers',
          ],
        },
      },
      {
        solve: {
          title: 'Does the system pass?',
          prompt: 'Five injections of the standard give peak areas (in thousands) of 100.2, 99.8, 100.5, 99.6 and 100.4. Find the RSD of the areas, in percent. The limit is 2.0%.',
          answer: 0.39,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Mean = 500.5 ÷ 5 = 100.1. Deviations: 0.1, −0.3, 0.4, −0.5, 0.3.',
            'Squares add to 0.60. s = √(0.60 ÷ 4) = 0.387. RSD = s ÷ mean × 100.',
          ],
          solution: 'Mean 100.1. Squares 0.01 + 0.09 + 0.16 + 0.25 + 0.09 = 0.60. s = √0.15 = 0.387. RSD = 0.387 ÷ 100.1 × 100 = 0.39%, well under 2.0%. The system passes.',
          after: 'Good. The same standard deviation from lesson 1, now deciding whether a factory may run.',
        },
      },
      {
        say: 'Now the assay. The sample is prepared so that a tablet exactly on label would give the same concentration as the standard.',
        board: {
          title: 'Percent of label claim',
          lines: [
            '% label claim = (area sample ÷ area standard) × 100',
            '(when sample and standard are prepared to the same strength)',
            'USP acetaminophen tablets: 90.0–110.0% of label',
            'Inside: passes. Outside: out of specification (OOS)',
          ],
        },
      },
      {
        solve: {
          title: 'Assay the batch',
          prompt: 'The standard solution gives an average area of 1,250,000. The tablet solution, prepared to match it if the tablet is exactly 500 mg, gives 1,217,500. What is the result as percent of label claim?',
          answer: 97.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Divide the sample area by the standard area.',
            '1,217,500 ÷ 1,250,000 = 0.974. Times 100.',
          ],
          solution: '% label claim = 1,217,500 ÷ 1,250,000 × 100 = 97.4%. That is 487 mg in a 500 mg tablet, inside 90.0–110.0%. The batch passes this test.',
          after: 'Right. In a real lab you would also check the standard’s own purity and every weighing, and a second analyst would review it.',
        },
      },
      { say: 'Assay is one test of several. A batch also passes dissolution, content uniformity and impurities before it may be released.' },
      { say: 'Now the hard day. Another batch comes out at 88.5%. That is out of specification. What happens next is set by FDA guidance on OOS results.' },
      {
        say: 'You do not retest until it passes. That practice, testing into compliance, was condemned in a 1993 court case and is still forbidden.',
        board: {
          title: 'An OOS result: what you do',
          lines: [
            'Keep everything: solutions, files, notebook',
            'Tell your supervisor at once',
            'Phase I: look for a lab error you can prove',
            'Proven error: invalidate and retest, on the record',
            'No proven error: the result stands; production investigates',
          ],
        },
      },
      {
        check: {
          ask: 'The OOS sample is rerun three times: 88.7%, 94.0% and 95.1%. A colleague says to report the two passing ones. What is right?',
          replies: ['Report the average of the two passing results', 'Report all results and investigate; no result is dropped without a proven cause', 'Rerun until three in a row pass', 'Report only the first result'],
          right: 1,
          why: 'Dropping the results you dislike is testing into compliance. Every result is reported, and a result is set aside only for a lab error you can prove and document.',
        },
      },
      { say: 'Data integrity has a short name in this world: ALCOA. Attributable, Legible, Contemporaneous, Original, Accurate. Every record must be all five.' },
      { say: 'A Phase I check is concrete: the right standard? the right dilution? the right column? a typo in the calculation? Each answer goes on the form.' },
      { say: 'Contemporaneous means written when it happened, not later from memory. Original means the first record, not a tidy copy. Inspectors check both.' },
      {
        check: {
          ask: 'You weighed a standard at 9:10 but forgot to write it down. At 11:00 you remember the number. What do you do?',
          replies: ['Write it in as if at 9:10', 'Write it now, dated 11:00, noting it was recorded late, and tell your supervisor', 'Leave it out and weigh nothing else'],
          right: 1,
          why: 'Backdating breaks ALCOA and is falsification. A late entry, honestly dated and explained, is allowed. The safest course may be to repeat the weighing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why may a QC chemist not simply retest an out-of-specification sample until it passes?',
          look: ['specification', 'retest', 'cause', 'record', 'patient', 'investigate'],
          model: 'Because if you retest until you get a pass, you are choosing the answer instead of measuring it. A bad batch could reach patients. You keep every result, investigate, and set one aside only for a lab error you can prove and document.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: a crime lab, where the result goes to a court, and the uncertainty matters as much as the number.' },
    ],
    recap: [
      'Drug QC runs under cGMP with written methods; system suitability must pass before any sample is run.',
      '% label claim = sample area ÷ standard area × 100 when both are prepared to the same strength.',
      'An OOS result is investigated, never retested away; a result is set aside only for a proven lab error.',
      'ALCOA: records are attributable, legible, contemporaneous, original and accurate.',
    ],
    words: [
      { term: 'cGMP', means: 'current Good Manufacturing Practice: the U.S. rules for making and testing drugs' },
      { term: 'USP', means: 'the U.S. Pharmacopeia, which publishes official standards and test methods for medicines' },
      { term: 'system suitability', means: 'checks run before samples to prove the instrument works that day' },
      { term: 'label claim', means: 'the amount of active ingredient a product says it contains' },
      { term: 'OOS', means: 'out of specification: a result outside the limits set for the product' },
      { term: 'ALCOA', means: 'attributable, legible, contemporaneous, original, accurate: the test of good records' },
    ],
    homework: {
      deed: 'Read an FDA warning letter about lab data and list what went wrong',
      how: 'Go to the FDA’s warning letters page and search for "out-of-specification" or "data integrity". Open one letter to a drug maker. Write down: the company type, three things the inspectors found wrong in the lab, and which ALCOA letter each one broke. Finish with one sentence on what the lab should have done instead.',
      link: 'https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/compliance-actions-and-activities/warning-letters',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chem302-11',
    title: 'On the job: blood alcohol in a crime lab',
    minutes: 14,
    goals: [
      'Describe how a forensic lab measures blood alcohol by headspace GC',
      'Report a result next to a legal limit with its measurement uncertainty',
      'Tell a detection limit from a quantitation limit, and identification from amount',
    ],
    steps: [
      {
        say: 'Third case. A driver’s blood sample arrives at the state crime lab after an arrest. Your number may decide a court case. So does your error bar.',
        board: {
          title: 'CHEM 302 · Lesson 11: Blood alcohol',
          lines: [
            'Client: the court, through the prosecutor or the defense',
            'Limit: 0.08 g/dL in most U.S. states (Utah: 0.05)',
            'Method: headspace gas chromatography',
            'Your job: the number, its uncertainty, nothing more',
          ],
        },
      },
      { say: 'The sample comes sealed, with a chain of custody like the well water, and a preservative so nothing in the tube makes or eats alcohol.' },
      {
        say: 'The method. A measured drop of blood and an internal standard go in a sealed vial and are warmed. Some ethanol rises into the gas above.',
        board: {
          title: 'Headspace GC with an internal standard',
          lines: [
            'Blood + internal standard (often n-propanol) in a sealed vial',
            'Warm it; inject the gas above the liquid',
            'GC separates ethanol from the internal standard',
            'Signal = area ethanol ÷ area internal standard',
            'Calibrate the ratio with ethanol standards',
          ],
        },
      },
      { say: 'Why the ratio? Same reason as the internal standard in lesson 4: small changes in injection or warming move both peaks together.' },
      { say: 'Many labs run every sample in duplicate on two different columns. If both agree, a coincidence of some other compound is very unlikely.' },
      {
        solve: {
          title: 'Read the blood alcohol',
          prompt: 'The calibration is y = 12.0 x + 0.010, where y is the area ratio and x the blood alcohol in g/dL. The sample’s mean ratio is 0.982. What is its blood alcohol, in g/dL?',
          answer: 0.081,
          tolerance: 0.0005,
          unit: 'g/dL',
          hints: [
            'Solve x = (y − b) ÷ m, as in lesson 1.',
            '0.982 − 0.010 = 0.972. Divide by 12.0.',
          ],
          solution: 'x = (0.982 − 0.010) ÷ 12.0 = 0.972 ÷ 12.0 = 0.081 g/dL.',
          after: 'Right. Now look at how close that is to 0.08. This is where the uncertainty stops being a formality.',
        },
      },
      {
        say: 'Accredited labs report an expanded uncertainty, usually at about 95% confidence. Say this lab’s is ± 0.004 g/dL at this level.',
        board: {
          title: 'The result next to the limit',
          lines: [
            'Result: 0.081 ± 0.004 g/dL (about 95% confidence)',
            'Range: 0.077 to 0.085 g/dL',
            'The limit 0.08 lies inside the range',
            'The lab reports; the court decides',
          ],
        },
      },
      { say: 'The chemist does not say "guilty" or "under the limit". You give the value and its uncertainty plainly, and the law applies its own rules.' },
      {
        check: {
          ask: 'A lawyer asks you to drop the uncertainty from the report because "it only confuses the jury." What do you do?',
          replies: ['Drop it, since the lawyer is responsible', 'Keep it: the result is not complete without its uncertainty', 'Round the result to 0.08 instead', 'Report a range only, with no value'],
          right: 1,
          why: 'An accredited lab’s result includes its uncertainty. A forensic chemist serves the evidence, not either side, and must not shape a report to help one.',
        },
      },
      {
        say: 'Lesson 1 gave you the detection limit. Its partner is the quantitation limit. One says "something is there"; the other says "and how much".',
        board: {
          title: 'LOD and LOQ',
          lines: [
            'LOD (detection) ≈ 3 × s_blank ÷ slope',
            'LOQ (quantitation) ≈ 10 × s_blank ÷ slope',
            'Below LOD: "not detected"',
            'Between LOD and LOQ: "detected, below LOQ", no number',
            'Above LOQ: report the amount with its uncertainty',
          ],
        },
      },
      {
        check: {
          ask: 'A method has a blank standard deviation of 0.002 in signal and a slope of 0.0500 per ppm. What is its LOQ?',
          replies: ['0.12 ppm', '0.40 ppm', '0.04 ppm', '4.0 ppm'],
          right: 1,
          why: 'LOQ = 10 × 0.002 ÷ 0.0500 = 0.40 ppm. The LOD would be 3 × 0.002 ÷ 0.0500 = 0.12 ppm.',
        },
      },
      {
        say: 'Amount is half the story. Identity is the other half, and a court wants two independent pieces of evidence for it.',
        board: {
          title: 'Identifying a compound',
          lines: [
            'One retention time can be shared by two compounds',
            'Two columns, or GC with a mass spectrometer (GC-MS)',
            'GC-MS: retention time AND the mass spectrum must match',
            'Always against a reference standard run the same day',
          ],
        },
      },
      {
        lab: {
          title: 'Which dye is in the candy?',
          at: 0,
          intro: 'Come to the demonstration table. The same logic works on a TLC plate. Priya extracted the blue coating of a candy. Which food dye is it?',
          steps: [
            {
              do: 'Spot the extract beside Blue 1 and Blue 2 standards',
              see: 'After the run, the extract’s spot sits level with Blue 1. Blue 2 has run to a different height.',
            },
            {
              do: 'Co-spot: the extract and Blue 1 on one spot',
              see: 'The co-spot runs as a single round spot. Had they been different dyes, it would have stretched or split in two.',
            },
            {
              do: 'Judge the evidence',
              ask: 'One plate, one solvent, one matching Rf. Is that enough to say it is Blue 1 in a court report?',
              replies: ['Yes: the spots match', 'Not alone: confirm with a second solvent or a spectrum', 'No: TLC cannot identify anything'],
              right: 1,
              why: 'One match in one system is strong evidence, not proof. A second, independent method makes it firm: another solvent system, or the dye’s absorbance spectrum.',
            },
            {
              do: 'Run the extract on the spectrometer',
              see: 'It absorbs most at 630 nm, matching Blue 1’s peak. Two independent methods now agree.',
            },
          ],
          record: 'In your own words: why did we need both the plate and the spectrum to name the dye?',
          after: 'That is identification the way a crime lab does it, with candy instead of evidence.',
        },
      },
      { say: 'Most labs also run a blank vial and a control blood of known alcohol in every batch, just like the nitrate batch in lesson 9.' },
      { say: 'If you are called to testify, stay inside your data. Say what you measured, how, and how sure. Do not guess about the driving.' },
      {
        explain: {
          ask: 'In your own words: why must a forensic result always come with its uncertainty, especially near a legal limit?',
          look: ['uncertainty', 'limit', 'range', 'court', 'confidence'],
          model: 'A measurement is a range, not a point. Near a legal limit the range may cross it, and the court needs to know that to apply the law fairly. Leaving the uncertainty out would make the result look surer than it is.',
        },
      },
      { pause: PAUSE },
      { say: 'Last case of the unit: the quiet paperwork that keeps every one of these labs honest. Control charts, SOPs, and the safety sheets.' },
    ],
    recap: [
      'Blood alcohol is measured by headspace GC with an internal standard, read from a ratio calibration.',
      'Report value ± expanded uncertainty; near a limit the range may cross it, and the court decides.',
      'LOD ≈ 3 s_blank ÷ slope says something is there; LOQ ≈ 10 s_blank ÷ slope is where you may give an amount.',
      'Identity needs two independent pieces of evidence against a reference standard.',
    ],
    words: [
      { term: 'headspace', means: 'the gas above a liquid in a sealed vial, sampled to measure volatile compounds' },
      { term: 'expanded uncertainty', means: 'an uncertainty widened to cover about 95% confidence, often by a factor of 2' },
      { term: 'LOQ', means: 'limit of quantitation: the smallest amount you can report with a number' },
      { term: 'GC-MS', means: 'gas chromatography with a mass spectrometer, which identifies compounds by their spectra' },
      { term: 'co-spot', means: 'a sample and a standard spotted together; one spot after the run supports the same identity' },
      { term: 'accreditation', means: 'formal recognition, such as to ISO/IEC 17025, that a lab is competent for its tests' },
    ],
    homework: {
      deed: 'Find a public lab accreditation scope and read what it covers',
      how: 'Search for "ISO/IEC 17025 scope of accreditation" with the name of your state crime lab or a big commercial testing lab. Open the scope document (often a PDF from ANAB or A2LA). Write down three tests the lab is accredited for, the method or technique named for each, and any uncertainty or range given. Finish with one sentence on why a court cares about this document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chem302-12',
    title: 'On the job: control charts, SOPs and the safety sheet',
    minutes: 14,
    goals: [
      'Build control limits from a check standard’s history and apply the Westgard rules',
      'Keep a lab notebook and follow an SOP the way an auditor expects',
      'Find what you need on a Safety Data Sheet, and tell your manager about a problem',
    ],
    steps: [
      {
        say: 'Last case of the unit. Your manager asks you, the new analyst, to look after the control chart for the nitrate check standard. It is a real job.',
        board: {
          title: 'CHEM 302 · Lesson 12: Keeping a lab honest',
          lines: [
            'The control chart: is the method still working?',
            'The SOP and the notebook: is the work traceable?',
            'The SDS: is the work safe?',
            'The email: bad news early, plainly',
          ],
        },
      },
      { say: 'A check standard is run in every batch. Plot its result each time on a chart, in order. That is a Shewhart control chart, used for a hundred years.' },
      {
        say: 'The limits come from the method’s own history: twenty or more past results give a mean and a standard deviation.',
        board: {
          title: 'Control limits',
          lines: [
            'Center line: the mean of past check results',
            'Warning limits: mean ± 2s',
            'Control limits: mean ± 3s',
            'Example: mean 5.02, s 0.08 mg/L',
            'Warning 4.86–5.18 · Control 4.78–5.26',
          ],
        },
      },
      { say: 'About 95% of results should land inside the warning lines and 99.7% inside the control lines, if nothing has changed.' },
      {
        solve: {
          title: 'Set the upper control limit',
          prompt: 'A copper check standard has a history of 25 results with a mean of 10.10 µg/L and s = 0.12 µg/L. What is its upper control limit (mean + 3s)?',
          answer: 10.46,
          tolerance: 0.005,
          unit: 'µg/L',
          hints: [
            '3s = 3 × 0.12.',
            '10.10 + 0.36.',
          ],
          solution: 'Upper control limit = 10.10 + 3 × 0.12 = 10.10 + 0.36 = 10.46 µg/L. The lower one is 10.10 − 0.36 = 9.74 µg/L.',
          after: 'Good. Put those lines on the chart before the next batch, not after you see where it lands.',
        },
      },
      {
        say: 'Then the rules for when to stop. Clinical and environmental labs widely use the Westgard rules.',
        board: {
          title: 'Westgard rules (the common ones)',
          lines: [
            '1-2s: one result past 2s: a warning, look closer',
            '1-3s: one result past 3s: reject the run',
            '2-2s: two in a row past the same 2s line: reject',
            'R-4s: two results 4s apart within a run: reject',
            '10x: ten in a row on one side of the mean: a shift',
          ],
        },
      },
      {
        check: {
          ask: 'With warning limits 4.86–5.18 and control limits 4.78–5.26, the last two checks read 5.19 and 5.21. What does the rule say?',
          replies: ['Fine: both are inside the control limits', '2-2s: two in a row past +2s; reject the run and look for a cause', '1-3s: reject only the second one', '10x: a shift; carry on and watch'],
          right: 1,
          why: 'Neither passes 3s, but two in a row past the same 2s line is a 2-2s violation. That pattern means a systematic error, not chance: a drifting standard or instrument.',
        },
      },
      { say: 'Rejecting the run means the samples in it are not reported. You find the cause, fix it, rerun the batch, and write all of it down.' },
      {
        say: 'Writing it down has rules too. The lab notebook and the SOP, the standard operating procedure, make every result traceable.',
        board: {
          title: 'Notebook and SOP rules',
          lines: [
            'Bound notebook or validated electronic system',
            'Ink, dated, as you work; sign each page',
            'A mistake: one line through it, initial, date, reason',
            'No white-out, no tearing pages, no "fixing" later',
            'Follow the SOP; any departure is a written deviation',
          ],
        },
      },
      { say: 'Most accredited labs work to ISO/IEC 17025. Auditors read your notebook, your charts and your uncertainty budgets, and they send blind samples.' },
      { say: 'Those blind samples are proficiency tests: an outside body sends an unknown, and your lab’s result is scored against everyone else’s.' },
      {
        say: 'And safety. Every chemical has a Safety Data Sheet, sixteen sections in the same order worldwide. Learn where to look before you need it.',
        board: {
          title: 'The Safety Data Sheet (SDS)',
          lines: [
            'Section 2: hazards and GHS pictograms',
            'Section 4: first aid',
            'Section 7: handling and storage',
            'Section 8: exposure limits and PPE',
            'U.S.: OSHA’s Lab Standard requires a Chemical Hygiene Plan',
          ],
        },
      },
      {
        check: {
          ask: 'A coworker splashes EDTA buffer in their eye. Which SDS section tells you the first aid?',
          replies: ['Section 2', 'Section 4', 'Section 8', 'Section 16'],
          right: 1,
          why: 'Section 4 is first-aid measures. In practice you go to the eyewash at once and flush for 15 minutes while someone else reads the SDS and calls for help.',
        },
      },
      { say: 'Now the part people skip: telling your manager. Bad news goes up early, with the facts, what it affects and what you will do next.' },
      {
        code: {
          title: 'Tell your manager about the chart',
          kind: 'write',
          prompt: 'Write a short email to your lab manager: the nitrate check standard broke the 2-2s rule today (5.19 and 5.21 mg/L), what you did about the samples, and your plan.',
          starter: 'The chart looks a bit off today, I think it is fine.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the rule that was broken', uses: '2-2s|two in a row|two consecutive', flags: 'i' },
            { name: 'Gives the two results', uses: '5\\.19.*5\\.21|5\\.21.*5\\.19', flags: 's' },
            { name: 'Says the samples were held, not reported', uses: 'held|hold|not (been )?reported|on hold', flags: 'i' },
            { name: 'Says what you will check for the cause', uses: 'cause|check|investigat', flags: 'i' },
            { name: 'Says the batch will be rerun', uses: 're-?run|reanaly[sz]', flags: 'i' },
          ],
          hints: [
            'Lead with the fact: which rule, which results, today.',
            'Then: the samples are on hold, what you will check (standard, reagents, instrument), and that you will rerun.',
          ],
          solution: 'Hi Dana,\n\nToday the nitrate check standard broke the 2-2s rule: the last two results were 5.19 and 5.21 mg/L, both above the upper warning limit of 5.18. I have put the twelve samples in today’s batch on hold, and none has been reported.\n\nTo find the cause, I will make a fresh check standard, check the reagent dates and run a new calibration. Once the check standard is back in control, I will rerun the batch and record everything in the notebook and the deviation log.\n\nI will update you by 3 PM.\n\nThanks,\nSam',
          review: 'The professor looks for the facts first, the samples held, a concrete plan to find the cause, the rerun, and a time for the next update.',
          after: 'That is the email managers remember, for the right reasons.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a lab reject a run for two results past 2s, even when neither one is past 3s?',
          look: ['two', 'row', 'chance', 'systematic', 'drift', 'cause'],
          model: 'One result past 2s happens by chance about one time in twenty. Two in a row on the same side is very unlikely by chance, so it points to a systematic change, like a drifting standard. The lab stops and finds the cause before reporting anything.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the job unit. Next, your own project: a real measurement, start to finish, that you can show anyone.' },
    ],
    recap: [
      'Control charts plot a check standard each batch: warning at ± 2s, control at ± 3s, from the method’s history.',
      'Westgard: 1-3s, 2-2s and R-4s reject the run; samples are held, the cause found, the batch rerun.',
      'Notebooks are ink, dated and signed; mistakes get one line, initials and a reason. Follow the SOP or write a deviation.',
      'The SDS has 16 sections: hazards in 2, first aid in 4, PPE in 8. Tell your manager early and plainly.',
    ],
    words: [
      { term: 'control chart', means: 'a plot of a check standard’s results over time, with warning and control limits' },
      { term: 'Westgard rules', means: 'a set of rules for when a control chart says a run must be rejected' },
      { term: 'SOP', means: 'standard operating procedure: the written, approved steps for a task' },
      { term: 'deviation', means: 'a documented departure from an SOP, with the reason and its effect' },
      { term: 'proficiency test', means: 'an unknown sent by an outside body to score a lab’s results against others' },
      { term: 'SDS', means: 'Safety Data Sheet: the 16-section document of a chemical’s hazards and safe handling' },
    ],
    homework: {
      deed: 'Read a real SDS and draw a control chart from ten numbers',
      how: 'Part 1: download the SDS for a product under your sink, such as dish soap or a cleaner (search the brand and "SDS"). Write what sections 2, 4 and 8 say. Do not mix or test any products. Part 2: in a spreadsheet, enter ten check results: 5.01, 4.98, 5.06, 5.10, 4.95, 5.03, 5.00, 5.12, 5.15, 5.17. Using mean 5.02 and s 0.08, chart them with lines at ± 2s and ± 3s. Which Westgard rule, if any, is close to breaking?',
    },
  },
  // ═════════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chem302-13',
    title: 'Your project: plan a homemade colorimeter assay',
    minutes: 13,
    goals: [
      'Turn the class into one real measurement: a blind dye unknown, read with light',
      'Plan the standards, the blank, the replicates and the data table before you start',
      'Write a project plan with its safety rules',
    ],
    steps: [
      {
        say: 'This is your project: one real analysis, at your kitchen table, over four sittings. Plan it today, run it, check it, then show it.',
        board: {
          title: 'CHEM 302 · Lesson 13: Plan the project',
          lines: [
            'Question: how strong is a blue dye solution I did not make?',
            'Tool: a phone light meter and a flashlight: a colorimeter',
            'Sitting 1 plan · 2 run · 3 check and improve · 4 show',
            'Cost: blue food coloring, water, cups, a syringe or spoons',
            'Two phones: your own and one borrowed for the day',
          ],
        },
      },
      { say: 'It uses everything. Beer’s law from lesson 3, calibration from lesson 1, replicates and intervals from unit 2, and the report from unit 3.' },
      { say: 'The blind part makes it honest. A helper, a friend or family member, makes the unknown in secret and writes the true value on sealed paper.' },
      {
        say: 'The chemistry is real. Blue food dye, FD&C Blue 1, absorbs orange and red light most strongly, near 630 nm. So we shine red light through it.',
        board: {
          title: 'The instrument',
          lines: [
            'Light: a phone flashlight behind red cellophane',
            'Cuvette: a clear, straight-sided glass or plastic cup',
            'Detector: a light-meter app on a second phone (lux)',
            'Fix all three in place with tape, in a dark room',
            'A = log₁₀(I_blank ÷ I_sample), from lesson 3',
          ],
        },
      },
      { say: 'Why the red cellophane? White light includes colors the dye barely absorbs. They pass straight through and make the dye look weaker than it is.' },
      { say: 'Phyphox, a free app, reads the light sensor on most Android phones. On an iPhone, use a camera-based light-meter app instead.' },
      {
        say: 'Now the standards. Make one stock: 5 drops of blue dye in 500 mL of water. Call it 100%. Every standard is a dilution of that stock.',
        board: {
          title: 'The standards: 20.0 mL each',
          lines: [
            'Blank: water only (0%)',
            '20%: 4.0 mL stock + 16.0 mL water',
            '40%: 8.0 mL stock + 12.0 mL water',
            '60%, 80%: the same way · 100%: stock alone',
            'A 10 mL syringe (no needle) measures best',
          ],
        },
      },
      {
        solve: {
          title: 'Plan a dilution',
          prompt: 'You want 20.0 mL of a 70% standard from the 100% stock. Using C₁V₁ = C₂V₂, how many mL of stock do you need? (The rest is water.)',
          answer: 14,
          tolerance: 0.05,
          unit: 'mL',
          hints: [
            'V₁ = C₂ × V₂ ÷ C₁.',
            '70 × 20.0 ÷ 100.',
          ],
          solution: 'V₁ = 70% × 20.0 mL ÷ 100% = 14.0 mL of stock, plus 6.0 mL of water.',
          after: 'Right. Write every dilution in your plan before you pick up the syringe.',
        },
      },
      {
        check: {
          ask: 'Why must the unknown be made from the SAME stock and dye as your standards?',
          replies: ['So it looks nicer', 'So the calibration applies to it: same dye, same matrix', 'So it is blue', 'It does not matter'],
          right: 1,
          why: 'A calibration only works for what it was made from. A different dye or brand absorbs differently. The helper uses your stock and writes how much stock went in.',
        },
      },
      { say: 'Replicates. Read the blank and each standard three times, taking the cup out and putting it back each time. That catches the wobble in your setup.' },
      { say: 'Read the unknown three times too, and a check standard of 50% once at the start and once at the end. If they differ, your setup drifted.' },
      {
        check: {
          ask: 'Your two readings of the 50% check standard, start and end, disagree by 15%. What does it most likely mean?',
          replies: ['The dye changed color', 'The setup drifted: a moved phone, a dimmer flashlight or room light', 'The unknown is wrong', 'Nothing: drift is normal'],
          right: 1,
          why: 'The check standard did not change, so the instrument did. Fix the setup, re-read the blank, and run the standards again. That is the control chart idea from lesson 12.',
        },
      },
      {
        say: 'Safety, even for food dye. This is a kitchen project, and the rules below keep it one.',
        board: {
          title: 'Safety rules for this project',
          lines: [
            'Food coloring and tap water only: no other chemicals',
            'Do not drink the solutions; label every cup',
            'Keep the phones dry: cups on a tray, away from the edge',
            'Dye stains: cover the table, wear old clothes',
            'Pour everything down the sink with water when done',
          ],
        },
      },
      { say: 'Last, the data table, made before the first reading: cup, intended %, reading 1, 2, 3, then columns for mean lux and absorbance.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in one paragraph: the question, the instrument, the standards and blank, the replicates and check standard, and one safety rule.',
          starter: 'I will measure some blue water.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'States the question about the unknown', uses: 'unknown', flags: 'i' },
            { name: 'Names the standards or a calibration', uses: 'standard|calibrat', flags: 'i' },
            { name: 'Names a blank', uses: '\\bblank\\b', flags: 'i' },
            { name: 'Says how many replicates', uses: 'three times|3 times|triplicate|replicate', flags: 'i' },
            { name: 'Gives a safety rule', uses: 'safe|do not drink|not drink|label', flags: 'i' },
          ],
          hints: [
            'Start with the question: how strong is the unknown my helper made?',
            'Then the instrument, the standards and blank, three readings each, the check standard, and one safety rule.',
          ],
          solution: 'My question is how strong a blind unknown of blue food dye is, made in secret by my brother from my stock. My instrument is a phone flashlight behind red cellophane, a clear cup, and a light-meter app on a second phone, all taped in place in a dark room. I will make a blank of water and standards of 20, 40, 60, 80 and 100 percent by dilution of the stock, read each three times, and turn the readings into absorbance for a calibration line. I will read a 50 percent check standard at the start and the end. For safety, I will label every cup and not drink any of it.',
          review: 'The professor looks for a clear question, the instrument, a blank and a range of standards, replicates, a check standard and a real safety rule.',
          after: 'That is a plan a lab manager would sign. Gather your materials.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which three things in your setup must stay exactly the same for every reading, and how will you make sure they do?',
          example: 'The flashlight’s place, the cup’s place and the phone’s place. I will tape all three down and mark where the cup goes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting is the run. Bring the plan, the cups and the sealed paper. Do not open it until you have your answer.' },
    ],
    recap: [
      'The project: read a blind blue-dye unknown with a homemade colorimeter, calibrated with your own standards.',
      'Standards by C₁V₁ = C₂V₂ from one stock, a water blank, three readings each, a check standard at start and end.',
      'Red light suits blue dye, which absorbs near 630 nm; A = log₁₀(I_blank ÷ I_sample).',
      'Food dye and water only; label the cups, keep the phones dry, drink nothing.',
    ],
    words: [
      { term: 'colorimeter', means: 'a simple instrument that measures how much light of one color a solution absorbs' },
      { term: 'stock solution', means: 'a concentrated solution that standards are made from by dilution' },
      { term: 'blind sample', means: 'a sample whose true value the analyst does not know until after reporting' },
      { term: 'check standard', means: 'a standard read during a run to show the instrument has not drifted' },
      { term: 'C₁V₁ = C₂V₂', means: 'the dilution rule: amount of solute before equals amount after' },
    ],
    homework: {
      deed: 'Write your colorimeter plan and make the standards',
      how: '1) Write the one-paragraph plan from class and the safety rules at the top of the page. 2) Make the stock: 5 drops of blue food coloring in 500 mL of water. 3) Make the blank and the 20, 40, 60, 80 and 100% standards, 20.0 mL each, in labeled clear cups. 4) Ask a helper to make an unknown from your stock in a matching cup and seal the true percent in an envelope. 5) Draw the data table. Take a photo of the cups.',
      link: 'https://phyphox.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chem302-14',
    title: 'Your project: run the standards and the unknown',
    minutes: 13,
    goals: [
      'Set up the colorimeter so that every reading is taken the same way',
      'Turn light readings into absorbance, live, as you record them',
      'Keep a clean, honest record of the run, odd readings included',
    ],
    steps: [
      {
        say: 'Today you run it. The plan is written and the cups are made. A run is calm and boring when it is done right, and that is the goal.',
        board: {
          title: 'CHEM 302 · Lesson 14: The run',
          lines: [
            'Set up, then do not touch the setup',
            'Blank first, then standards low to high, then the unknown',
            'Check standard at the start and the end',
            'Write every reading as you take it',
          ],
        },
      },
      { say: 'Set up in a dark room. Tape the flashlight, mark the cup’s spot, and tape the detector phone so its sensor faces the cup’s far side.' },
      { say: 'Turn the flashlight and the app on and wait a few minutes. An LED dims a little as it warms up. Watch the blank until it settles.' },
      {
        say: 'Go low to high. A strong standard read before a weak one can leave a little dye behind if you reuse a cup. Rinse and dry between cups anyway.',
        board: {
          title: 'The order of the run',
          lines: [
            '1. Blank × 3 (water): I_blank',
            '2. Check standard 50% × 1',
            '3. Standards 20 → 100% × 3 each',
            '4. Unknown × 3',
            '5. Check standard 50% × 1, then blank × 1',
          ],
        },
      },
      {
        say: 'Convert as you go, so a bad reading shows at once. You learned this in lesson 3: absorbance is the log of how much light went missing.',
        board: {
          title: 'From lux to absorbance',
          lines: [
            'T = I_sample ÷ I_blank',
            'A = −log₁₀(T) = log₁₀(I_blank ÷ I_sample)',
            'Spreadsheet: =LOG10(blank_cell / sample_cell)',
            'Example: blank 820 lux, sample 205 lux → A = 0.602',
          ],
        },
      },
      {
        solve: {
          title: 'Absorbance from your readings',
          prompt: 'Your blank reads 640 lux. A standard reads 256 lux. What is its absorbance, A = log₁₀(I_blank ÷ I_sample)?',
          answer: 0.398,
          tolerance: 0.003,
          hints: [
            'First the ratio: 640 ÷ 256.',
            '640 ÷ 256 = 2.50. log₁₀(2.50) is just under 0.4.',
          ],
          solution: 'I_blank ÷ I_sample = 640 ÷ 256 = 2.50. A = log₁₀(2.50) = 0.398. Transmittance is 40%.',
          after: 'Good. If a cup reads brighter than the blank, A comes out negative: stop and look for a moved cup or stray light.',
        },
      },
      {
        check: {
          ask: 'Halfway through, someone switches on the hall light and your 60% standard suddenly reads higher than the 40% one did. What do you do?',
          replies: ['Change the number to fit the trend', 'Note it, put the room back dark, re-read the blank, then re-read the standard', 'Delete the 60% standard', 'Carry on: it averages out'],
          right: 1,
          why: 'Stray light is a systematic change, not random scatter. Record what happened, restore the conditions, re-read the blank and repeat. Never edit a reading to fit the line.',
        },
      },
      { say: 'Compare your phone with a real instrument once, so you know what yours can and cannot do. Priya has run the same dye on the spectrometer.' },
      {
        lab: {
          title: 'Phone against spectrometer',
          at: 2,
          intro: 'Come to the spectrometer. Priya made the same five standards from the same dye. Let us see what a real instrument says about them.',
          steps: [
            {
              do: 'Scan the 60% standard from 400 to 700 nm',
              see: 'The curve peaks at 630 nm, the color Blue 1 absorbs most. It falls away fast below 560 nm.',
            },
            {
              do: 'Read all five standards at 630 nm',
              see: '0.214, 0.429, 0.641, 0.857 and 1.070. A straight line through zero, as Beer’s law says.',
            },
            {
              do: 'Compare with a student’s phone readings',
              ask: 'A student’s phone gave 0.110, 0.218, 0.320, 0.402 and 0.468. What is happening at the top?',
              replies: ['The line bends: broad light and stray light flatten it', 'The dye is changing', 'The spectrometer is wrong'],
              right: 0,
              why: 'The phone sees a band of red, not one wavelength, and some light leaks round the cup. Both bend the line at high absorbance, as in lesson 3. The low end is still straight.',
            },
          ],
          record: 'Write down the range in which your own readings stay straight, and why the top bends.',
          after: 'So the phone is a fair instrument within its range. Next time you will find that range in your own data.',
        },
      },
      {
        say: 'A record someone else can trust has the same parts in every lab, kitchen or crime lab. Check yours against this list.',
        board: {
          title: 'What your run record needs',
          lines: [
            'Date, place, and what the setup was (a photo helps)',
            'Every reading, in the order taken, with its cup',
            'Blank and check standard at start and end',
            'Every odd event, with the time and what you did',
          ],
        },
      },
      {
        check: {
          ask: 'Your blank read 820 lux at the start and 760 at the end. What does that tell you?',
          replies: ['Nothing: the blank is just water', 'The light or detector drifted about 7%; later readings may read too dark', 'The unknown is stronger than expected'],
          right: 1,
          why: 'Water did not change, so the setup did. A 7% drop in the light makes every later cup look like it absorbs more. Note it; next time you will judge how much it matters.',
        },
      },
      { say: 'Record honestly. If a reading looks odd, write it down anyway with a note. You will decide what to do with it next time, by a rule, not a feeling.' },
      { say: 'Take a photo of the setup and of your table. A photo of the setup is the easiest way to prove the conditions to someone later.' },
      { say: 'When you are done, re-read the blank. If it moved more than a few percent from the start, note that too: it is your drift.' },
      { say: 'And keep the envelope sealed. Your answer must be on paper before you know the true value, or the test is not blind.' },
      {
        note: {
          prompt: 'In your own words: write what went wrong or looked odd in your run, and what you did about it at the time.',
          example: 'The 80% cup read low once because I put it in turned. I noted it, put it back on the mark and read it again. The blank moved from 820 to 805 lux.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting: fit the line, find your linear range, read the unknown with its uncertainty, and only then open the envelope.' },
    ],
    recap: [
      'Fix the setup, let it settle, and run blank, check standard, standards low to high, unknown, then the checks again.',
      'A = log₁₀(I_blank ÷ I_sample); convert as you go so a bad reading shows at once.',
      'Stray light and broad light bend the line at the top; a real spectrometer stays straight further.',
      'Record every reading and every odd event as it happens; keep the unknown blind.',
    ],
    words: [
      { term: 'transmittance', means: 'the fraction of light that passes through a sample, I ÷ I_blank' },
      { term: 'stray light', means: 'light that reaches the detector without passing through the sample' },
      { term: 'drift', means: 'a slow change in an instrument’s reading over a run' },
      { term: 'spectrum', means: 'a plot of absorbance against wavelength, showing which colors a substance absorbs' },
      { term: 'run order', means: 'the planned sequence of readings in a run' },
    ],
    homework: {
      deed: 'Run your colorimeter: blank, standards and the blind unknown',
      how: '1) In a dark room, tape the flashlight (red cellophane over it), the cup’s place and the detector phone. 2) Read the blank three times, the 50% check standard once, then each standard three times, low to high, then the unknown three times, then the check standard and blank again. 3) Type every reading into a spreadsheet and add an absorbance column with =LOG10(blank/sample). 4) Note anything odd. 5) Photograph the setup. Keep the envelope sealed.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chem302-15',
    title: 'Your project: fit the line, find the range, read the unknown',
    minutes: 14,
    goals: [
      'Fit a calibration line in a spreadsheet and read its residuals',
      'Decide your linear range by a rule, and say so',
      'Report the unknown with its 95% interval, then check it against the true value',
    ],
    steps: [
      {
        say: 'Today you check and improve. You have readings. Now you decide what they can honestly say, before you open the envelope.',
        board: {
          title: 'CHEM 302 · Lesson 15: Check and improve',
          lines: [
            'Fit the line; look at the residuals',
            'Find the straight part: your linear range',
            'Read the unknown, with its interval',
            'Open the envelope; judge; improve one thing',
          ],
        },
      },
      { say: 'Put each standard’s mean absorbance against its percent. Then let the spreadsheet fit the least-squares line from lesson 1.' },
      {
        say: 'Four functions do it in any spreadsheet. Put them in cells beside the data so they update if you fix a reading.',
        board: {
          title: 'The spreadsheet tools',
          lines: [
            '=SLOPE(A_range, pct_range) → m',
            '=INTERCEPT(A_range, pct_range) → b',
            '=RSQ(A_range, pct_range) → R², closeness to a line',
            'Residual for each standard = A − (m × pct + b)',
            'Chart: scatter with a trendline, and residuals below',
          ],
        },
      },
      { say: 'R² is not enough. A line through a gentle curve can still give R² of 0.99. The residuals show the curve that R² hides.' },
      {
        say: 'A residual is how far each point sits off the line. Plot them in order. What their pattern looks like tells you what to do.',
        board: {
          title: 'Reading residuals',
          lines: [
            'Scattered above and below, no pattern: the line fits',
            'An arch (−, +, +, +, −): the data curve; the top bends',
            'One point far out: check that reading’s notes',
            'A slope in the residuals: a wrong blank or a drift',
          ],
        },
      },
      {
        check: {
          ask: 'Your residuals for 20, 40, 60, 80 and 100% are −0.006, +0.008, +0.010, +0.004 and −0.017. What do they say?',
          replies: ['The line fits; ignore them', 'An arch: the top bends; fit again without 100% and see if it straightens', 'The blank is wrong', 'Delete the 40% point'],
          right: 1,
          why: 'Negative at the ends and positive in the middle is an arch: the data curve. The 100% point is the likely cause, as the phone lab showed. Refit without it and report the range you kept.',
        },
      },
      { say: 'That is the rule for dropping a point: a pattern in the residuals and a known cause, written in your report. Never because it spoils the R².' },
      { say: 'Say your refit from 0 to 80% is A = 0.0120 × pct + 0.004, with no arch left. Your linear range is 0–80%. The unknown must read inside it.' },
      {
        solve: {
          title: 'Read the unknown',
          prompt: 'Your line is A = 0.0120 × pct + 0.004 (pct in %). The unknown’s mean absorbance is 0.418. What percent does it read?',
          answer: 34.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'pct = (A − b) ÷ m.',
            '(0.418 − 0.004) ÷ 0.0120 = 0.414 ÷ 0.0120.',
          ],
          solution: 'pct = (0.418 − 0.004) ÷ 0.0120 = 0.414 ÷ 0.0120 = 34.5%. That is inside the 0–80% range, so the line applies.',
          after: 'Good. Now how sure are you? That needs the three readings, not just their mean.',
        },
      },
      {
        say: 'Turn each of the three unknown readings into a percent, and put a confidence interval on their mean, exactly as in lesson 5.',
        board: {
          title: 'The unknown, with its interval',
          lines: [
            'Readings → 34.2, 34.5, 34.8%',
            'mean 34.5, s 0.3, n = 3, t = 4.303',
            'half-width = 4.303 × 0.3 ÷ √3 = 0.7',
            'Report: 34.5 ± 0.7% (95%, n = 3)',
          ],
        },
      },
      { say: 'This interval counts only the scatter of the unknown. The line’s own scatter and any drift add to it, so say it is a lower bound on the uncertainty.' },
      { say: 'Write that result down, with the date. Only now open the envelope. Say the helper wrote 7.0 mL of stock in 20.0 mL: a true value of 35.0%.' },
      {
        solve: {
          title: 'How far off were you?',
          prompt: 'Your result is 34.5% and the true value is 35.0%. What is the size of the error as a percent of the true value? (Give it without a sign.)',
          answer: 1.43,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Error = result − true = 34.5 − 35.0.',
            '0.5 ÷ 35.0 × 100.',
          ],
          solution: 'Error = 34.5 − 35.0 = −0.5 points. Relative to the true value: 0.5 ÷ 35.0 × 100 = 1.43%, reading slightly low. The true 35.0 lies inside 34.5 ± 0.7.',
          after: 'A homemade instrument within 1.5% of the truth, with an interval that holds it. That is a real result.',
        },
      },
      {
        say: 'Now improve one thing, as every lab does after a run. Pick the change that attacks your biggest source of error.',
        board: {
          title: 'Improve one thing',
          lines: [
            'Line bent at the top? A narrower color filter, or dilute',
            'Blank drifted? Shorter run, re-read the blank more often',
            'Scatter between replicates? A better mark for the cup',
            'Change one thing, re-run part of it, compare',
          ],
        },
      },
      {
        check: {
          ask: 'Your 80% and 100% standards bend the line. Which change helps most for an unknown that might be strong?',
          replies: ['Dilute the unknown into the linear range, then multiply back', 'Read it more times', 'Use a brighter room light', 'Force the line through the 100% point'],
          right: 0,
          why: 'Dilution brings a strong sample into the straight part of the line, and the dilution factor from lesson 8 brings the answer back. More readings do not straighten a curve.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did you write down your result before opening the envelope?',
          look: ['blind', 'before', 'bias', 'honest', 'true value'],
          model: 'So that knowing the true value could not change my choices, like which points to drop or how to round. A blind result tests the method honestly, the way a proficiency test does.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting, the last: write it up, and learn how to name it on a résumé and talk about it in an interview.' },
    ],
    recap: [
      'Fit with SLOPE, INTERCEPT and RSQ, then read the residuals: an arch means the top bends.',
      'Drop a point only for a pattern and a known cause, and report the linear range you kept.',
      'Report the unknown as mean ± t × s ÷ √n, written down before the true value is known.',
      'Compare with the true value, then improve the one thing that drives the biggest error.',
    ],
    words: [
      { term: 'residual', means: 'how far a point lies above or below the fitted line' },
      { term: 'R²', means: 'a number from 0 to 1 for how closely points follow a line; it can hide a gentle curve' },
      { term: 'linear range', means: 'the span of concentrations over which the calibration stays straight' },
      { term: 'relative error', means: 'the difference from the true value, as a percent of the true value' },
      { term: 'least squares', means: 'fitting the line that makes the sum of squared residuals as small as possible' },
    ],
    homework: {
      deed: 'Fit your calibration, read your unknown, then open the envelope',
      how: '1) In your spreadsheet, average each standard’s three readings and fit A against percent with =SLOPE, =INTERCEPT and =RSQ. 2) Add a residual column and chart it. 3) Decide your linear range and write one sentence on why. 4) Read the unknown, and give mean ± half-width (95%) from its three readings. 5) Write that down, then open the envelope and work out your relative error. 6) Name one improvement and, if you can, re-run the part it affects.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chem302-16',
    title: 'Your project: write it up and show it',
    minutes: 13,
    goals: [
      'Write a one-page analytical report with an honest summary',
      'Name the project on a résumé and tell it in an interview',
      'Choose what to learn next toward analytical work',
    ],
    steps: [
      {
        say: 'The last sitting. A result nobody can read is a result nobody can use. Today you finish the report and learn to show it.',
        board: {
          title: 'CHEM 302 · Lesson 16: Finish and show',
          lines: [
            'A one-page report, the way a lab writes one',
            'One résumé line with a number in it',
            'One story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Your report has the same parts as the nitrate email and the blood alcohol report, only longer. A reader should find each part in seconds.' },
      {
        say: 'Here is the shape. Keep it to one page. A photo of the setup and the calibration chart can go on a second.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and summary: what, how, result, how good',
            'Method: setup, standards, blank, replicates',
            'Results: value ± uncertainty (95%, n), linear range',
            'Quality: check standard, drift, true value',
            'Limits and next steps',
          ],
        },
      },
      { say: 'The summary is written last and read first. Four sentences: the question, the method, the result with its uncertainty, and how it compared.' },
      { say: 'Be plain about limits: broad red light, a line that bent past 80%, a blank that drifted 2%. Honest limits make a reader trust the rest.' },
      { say: 'And put the result in real terms. Your stock was 5 drops in 500 mL, so 100% means 10 drops per liter. That makes 34.5% easy to picture.' },
      {
        solve: {
          title: 'The result in real units',
          prompt: 'Your stock (100%) is 5 drops of dye in 500 mL, that is 10 drops per liter. Your unknown read 34.5%. How many drops per liter does that correspond to?',
          answer: 3.45,
          tolerance: 0.02,
          unit: 'drops per liter',
          hints: [
            '34.5% of the stock’s strength.',
            '0.345 × 10 drops per liter.',
          ],
          solution: '34.5% × 10 drops per liter = 0.345 × 10 = 3.45 drops per liter, about 3.5 drops in a liter of water.',
          after: 'Good. A reader who has never seen your kitchen can now picture the sample.',
        },
      },
      {
        say: 'Now the résumé. A good line names an action, a method and a result with a number. Recruiters skim, so the number does the work.',
        board: {
          title: 'A résumé line',
          lines: [
            'Action verb · method · result with a number',
            'Built a phone-based colorimeter and calibrated it',
            '…with a blank and five standards (R² 0.998, to 80%)',
            '…measured a blind unknown within 1.5% of its true value',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Did a chemistry project at home', 'Passionate about chemistry and science', 'Calibrated a homemade colorimeter and read a blind unknown within 1.5% of its true value', 'Used a phone for an experiment'],
          right: 2,
          why: 'It has an action, a method and a measured result a reader can check. The others say nothing an interviewer could ask about.',
        },
      },
      {
        say: 'In an interview, tell it as a story: the situation, your task, what you did, and the result. Interviewers call that STAR.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: a blind unknown and a homemade instrument',
            'Task: measure it and say how sure I was',
            'Action: standards, residuals, a 95% interval',
            'Result: within 1.5%; the true value inside my interval',
          ],
        },
      },
      { say: 'A favorite lab interview question is "Tell me about a result that did not look right." Your drifting blank or your bent line is that story.' },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the best kind of answer?',
          replies: ['"Nothing went wrong."', 'A real problem, how you found it, what you did, and what changed', 'A long list of every small mistake'],
          right: 1,
          why: 'Labs hire people who notice problems and handle them on the record. One real problem, found by a check and fixed, shows exactly that.',
        },
      },
      {
        say: 'Where this leads. Every job in this class hires people who can do what you just did, and each has a next step to learn.',
        board: {
          title: 'Where it leads',
          lines: [
            'Lab or QC technician: water, food, drugs, environment',
            'Forensic chemist: usually a chemistry degree',
            'Learn next: HPLC and GC hands-on, an internship',
            'Learn next: data in Excel or Python; ISO/IEC 17025',
            'The American Chemical Society has career guides',
          ],
        },
      },
      {
        code: {
          title: 'Write your summary',
          kind: 'write',
          prompt: 'Write the four-sentence summary at the top of your report: the question, the method, the result with its uncertainty, and how it compared with the true value.',
          starter: 'I did a project with blue dye and it worked.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives a result with ±', uses: '\\d\\s*±\\s*\\d' },
            { name: 'Names the standards or the calibration', uses: 'standard|calibrat', flags: 'i' },
            { name: 'Compares with the true value', uses: 'true value', flags: 'i' },
            { name: 'Names a limit or the linear range', uses: 'limit|linear|range|stray', flags: 'i' },
          ],
          hints: [
            'Sentence one: the question. Sentence two: the instrument and the standards.',
            'Sentence three: the result ± its uncertainty. Sentence four: the true value, and one limit.',
          ],
          solution: 'This project measured the strength of a blind blue food dye solution made by a helper. I built a colorimeter from a phone flashlight behind red cellophane and a light-meter app, and calibrated it with a blank and five standards made by dilution. The unknown read 34.5 ± 0.7% of the stock (95% confidence, three readings), within the linear range of 0 to 80%. The true value was 35.0%, inside my interval and 1.4% from my result.',
          review: 'The professor looks for the question, the method in one sentence, a result with its uncertainty and n, the comparison with the true value, and an honest limit.',
          after: 'That summary would stand at the top of a real lab report. Keep it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your résumé line for this project, and the one skill you will learn next.',
          example: 'Built and calibrated a phone colorimeter; measured a blind dye unknown within 1.5% of its true value. Next: get hands-on HPLC time through a campus lab job.',
        },
      },
      { pause: PAUSE },
      { say: 'You came in measuring water in a cup. You leave able to defend a number: its error bar, its checks, its limits. That is analytical chemistry.' },
      { say: 'When you are ready, the final test is at your desk. Thank you for working with me in the Retort Room.' },
    ],
    recap: [
      'A one-page report: summary, method, results with uncertainty, quality checks, and honest limits.',
      'Put the result in real units a reader can picture.',
      'A résumé line names an action, a method and a measured result; an interview story follows STAR.',
      'Next steps: hands-on HPLC or GC, data skills, an internship, and the standards labs work to.',
    ],
    words: [
      { term: 'summary', means: 'the first paragraph of a report: question, method, result and how good it is' },
      { term: 'limitations', means: 'the honest list of what could make a result wrong or narrow where it applies' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'QC technician', means: 'a lab worker who tests products or samples against specifications' },
      { term: 'internship', means: 'short paid or unpaid work in a real lab while studying' },
    ],
    homework: {
      deed: 'Finish your one-page colorimeter report and share it with one person',
      how: '1) Write the report: summary, method, results (value ± uncertainty, n, linear range), quality (check standard, drift, true value), limits and next steps. 2) Add the calibration chart and a photo of the setup. 3) Save it as a PDF. 4) Write your résumé line and your STAR story. 5) Send the report to one person (a teacher, a friend, a mentor) and ask them one question about it.',
      link: 'https://www.acs.org/careers.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A balance reads 50.12, 50.13 and 50.11 g for a certified 50.00 g weight. What is the best description?',
    replies: ['Accurate and precise', 'Accurate but not precise', 'Precise but not accurate', 'Neither accurate nor precise'],
    right: 2,
    why: 'The readings agree closely, so it is precise. All are about 0.12 g too high, so it is not accurate. Agreement among repeats does not show accuracy.',
  },
  {
    ask: 'Five replicates give 4.2, 4.4, 4.1, 4.3 and 4.5. What are the mean and sample standard deviation?',
    replies: ['4.30 and 0.16', '4.30 and 0.14', '4.30 and 0.025', '4.50 and 0.40'],
    right: 0,
    why: 'The mean is 4.30. Squared deviations sum to 0.10. Divide by n − 1 = 4 to get 0.025, then take the square root: 0.16. Dividing by n gives 0.14; 0.025 is the variance.',
  },
  {
    ask: 'A line is y = 0.0200 x + 0.005, with y the signal and x in ppm. A sample reads y = 0.405. What is x?',
    replies: ['8.1 ppm', '20.3 ppm', '0.0080 ppm', '20.0 ppm'],
    right: 3,
    why: 'x = (y − b) ÷ m = (0.405 − 0.005) ÷ 0.0200 = 20.0 ppm. Forgetting the intercept gives 20.3.',
  },
  {
    ask: 'A blank has a standard deviation of 0.004 in signal, and the calibration slope is 0.0200 per ppm. What is the detection limit (3 s ÷ slope)?',
    replies: ['0.2 ppm', '0.6 ppm', '0.012 ppm', '6 ppm'],
    right: 1,
    why: '3 × 0.004 = 0.012 signal units; divided by 0.0200 per ppm is 0.6 ppm. 0.2 ppm is s ÷ slope, without the 3.',
  },
  {
    ask: 'A 25.00 mL sample of NaOH of unknown strength needs 20.00 mL of 0.1500 M HCl to reach the endpoint. What is the NaOH concentration?',
    replies: ['0.1500 M', '0.1875 M', '0.1200 M', '0.0600 M'],
    right: 2,
    why: 'Moles HCl = 0.1500 × 0.02000 = 0.003000 mol, equal to the moles of NaOH (1 : 1). Divide by 0.02500 L: 0.1200 M. Using the volumes the wrong way up gives 0.1875.',
  },
  {
    ask: 'You titrate a weak acid with a strong base. Which indicator is best, and why?',
    replies: ['Phenolphthalein, since the equivalence point is slightly basic', 'Methyl orange, since all acids are acidic', 'Bromothymol blue, since neutral is the target', 'Any: color changes are all the same'],
    right: 0,
    why: 'At the equivalence point the flask holds the weak acid’s conjugate base, so the pH is above 7. Phenolphthalein changes at 8.2–10, inside the steep jump.',
  },
  {
    ask: 'A sample has an absorbance of 2.00. What percent of the light gets through?',
    replies: ['20%', '2%', '50%', '1%'],
    right: 3,
    why: 'T = 10^(−A) = 10⁻² = 0.01, or 1%. Each absorbance unit means ten times less light gets through.',
  },
  {
    ask: 'A dye at 5.0 µM reads A = 0.300 in a 1.00 cm cuvette. What does the same solution read in a 2.00 cm cuvette?',
    replies: ['0.150', '0.600', '0.300', '0.060'],
    right: 1,
    why: 'By Beer’s law, absorbance is proportional to path length. Doubling the path doubles A, to 0.600. The concentration has not changed.',
  },
  {
    ask: 'On a TLC plate, a spot moves 2.1 cm while the solvent front moves 7.0 cm. What is its Rf?',
    replies: ['0.30', '3.3', '0.70', '2.1'],
    right: 0,
    why: 'Rf = 2.1 ÷ 7.0 = 0.30. It is a ratio between 0 and 1, and a value above 1 means the numbers were flipped.',
  },
  {
    ask: 'Why do analysts add a fixed amount of an internal standard to every sample before an HPLC run?',
    replies: ['To make the peaks sharper', 'To cancel variation in injection volume by using peak ratios', 'To make the run faster', 'To replace the calibration'],
    right: 1,
    why: 'If a bit more or less is injected, both peaks scale together, so their ratio stays steady. It does not replace calibration. It improves the precision.',
  },
  {
    ask: 'Five replicates have a mean of 20.0 mg/L and s = 0.50 mg/L. With t = 2.776, what is the 95% confidence interval?',
    replies: ['20.0 ± 0.50 mg/L', '20.0 ± 1.39 mg/L', '20.0 ± 0.62 mg/L', '20.0 ± 0.28 mg/L'],
    right: 2,
    why: 'Half-width = t × s ÷ √n = 2.776 × 0.50 ÷ √5 = 0.62. The interval is about the mean, not single results, so it shrinks with √n.',
  },
  {
    ask: 'A result is c = a × b ÷ d, where a is ± 0.3%, b is ± 0.4% and d is exact. What is the relative uncertainty of c?',
    replies: ['0.5%', '0.7%', '0.1%', '0.35%'],
    right: 0,
    why: 'For products and quotients, combine relative uncertainties in quadrature: √(0.3² + 0.4²) = √0.25 = 0.5%. Adding them straight to 0.7% would overstate it.',
  },
  {
    ask: 'Six results include one suspect value with Grubbs G = 1.50; G critical for n = 6 at 95% is 1.887. What should the analyst do?',
    replies: ['Reject it, because it is the farthest from the mean', 'Replace it with a new run', 'Average it with its nearest neighbor', 'Keep it: the test gives no grounds to reject it'],
    right: 3,
    why: 'G is below the critical value, so the value stays in the data. Dropping results without a test and a reason biases the answer.',
  },
  {
    ask: 'A 50.00 mL water sample needs 10.00 mL of 0.01000 M EDTA. What is its hardness as mg/L CaCO₃ (100.09 g/mol)?',
    replies: ['100 mg/L', '200 mg/L', '20 mg/L', '400 mg/L'],
    right: 1,
    why: 'mol = 0.01000 × 0.01000 = 1.000 × 10⁻⁴; × 100.09 g/mol = 10.01 mg in 0.05000 L, or about 200 mg/L. EDTA binds the metal one to one.',
  },
  {
    ask: 'A sample reads 6.0 ppm. A portion spiked with 4.0 ppm reads 9.2 ppm. What is the spike recovery, and what does it suggest?',
    replies: ['153%: the spike was too small', '92%: fine', '80%: at the edge; the matrix may suppress the signal', '65%: the method failed'],
    right: 2,
    why: 'Recovery = (9.2 − 6.0) ÷ 4.0 = 80%, at the edge of a typical 80–120% window. A low recovery hints that the matrix hides some analyte; standard addition can confirm.',
  },
  {
    ask: 'A lab reports a private well’s nitrate as 30 mg/L of nitrate ion (NO₃⁻). How does it compare with the U.S. limit of 10 mg/L as N?',
    replies: ['Three times over the limit', 'Exactly at the limit', 'Far below, at 1 mg/L as N', 'Below it: about 6.8 mg/L as N'],
    right: 3,
    why: 'As N, 30 × 14.01 ÷ 62.00 = 6.8 mg/L, under 10. Reading the ion’s number against a limit written as N is a fourfold mistake.',
  },
  {
    ask: 'A drug batch assays at 88.5% of label claim against a 90.0–110.0% specification. A retest reads 96%. What is the right course?',
    replies: ['Investigate the OOS result; report all results; invalidate one only for a proven lab error', 'Report the passing retest only', 'Average the two results and release the batch', 'Retest until two in a row pass'],
    right: 0,
    why: 'Out-of-specification results are investigated, not retested away. Choosing the passing number is testing into compliance, which U.S. regulators forbid.',
  },
  {
    ask: 'A blood alcohol result is 0.081 ± 0.004 g/dL (about 95% confidence). The legal limit is 0.08 g/dL. What should the analyst report?',
    replies: ['"Over the limit"', 'The value with its uncertainty; the court applies the law', '"Under the limit", since 0.077 is possible', 'Only 0.08, rounded'],
    right: 1,
    why: 'The range 0.077–0.085 crosses the limit. The chemist reports the value and its uncertainty plainly; deciding what it means legally is the court’s job.',
  },
  {
    ask: 'A check standard’s control chart has mean 5.02 and s 0.08. Two runs in a row read 5.19 and 5.20. Which Westgard rule applies?',
    replies: ['None: both are inside the 3s limits', '1-3s: reject only the second run', '10x: a long shift', '2-2s: two in a row past the same 2s line; reject and find the cause'],
    right: 3,
    why: 'The +2s line is 5.18. Two consecutive results beyond it break the 2-2s rule, a sign of systematic change. The run is rejected and the cause found.',
  },
  {
    ask: 'A calibration’s residuals run −, +, +, +, − from the lowest standard to the highest. What does that pattern most likely mean?',
    replies: ['The fit is perfect', 'The blank was skipped', 'The data curve: the top standards bend away from the line', 'The unknown is out of range'],
    right: 2,
    why: 'An arch in the residuals means the data are curved, often bending at high absorbance. Refit over the straight part and report the linear range you kept.',
  },
];
