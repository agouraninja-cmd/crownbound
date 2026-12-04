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
        say: "Back to the Retort Room. Today is titration, the oldest precise method in chemistry, and still the one many labs run by habit.",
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
          ask: 'You titrate vinegar (acetic acid) with NaOH. The equivalence point is at a pH a little above 8. Which indicator suits?',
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
              see: 'At 16.50 mL the pink lingers. One drop later, at 16.60 mL, a faint pink holds for 30 seconds. That is the endpoint. Stop.',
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
        say: "Come to the spectrometer wall in a moment. First, a question: how do you measure how much of a dye is in a cup, without tasting it?",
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
          after: 'Same method a forensic or food lab uses, on a bigger scale. Rf is how you tell the bands apart on a plate.',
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
      },
      {
        say: 'Injections vary a little. So analysts add an internal standard, a known amount of a different compound, to every vial and use the ratio of areas.',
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
          prompt: 'A 50.0 mg/L caffeine standard gives a peak area of 2,000. You dilute a drink 1 to 2 (5.00 mL made up to 10.00 mL) and its caffeine peak has area 1,500. How much caffeine is in the undiluted drink?',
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
];
