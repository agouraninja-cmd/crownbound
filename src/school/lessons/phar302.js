// PHAR 302 — Pharmacokinetics & Dosing. Professor Rosalind Achterberg, the
// Compounding Room (the Apothecary Hall at Heartsease). ADME; half-life and
// steady state; dose calculations and kidney function; therapeutic drug
// monitoring. Advanced level, introductory pharmacokinetics (first-order, one
// compartment); U.S. practice and units. Its stations: 0 the demonstration table
// (a tank with a tap and a drain), 1 the compounding bench (Odessa: a dye in a
// cylinder; a child’s dose in an oral syringe), 2 the jars and scales (a
// clipboard of drug-level reports). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phar302-1',
    title: 'ADME: how the body handles a drug',
    minutes: 14,
    goals: [
      'Describe absorption, distribution, metabolism and excretion in order',
      'Calculate bioavailability and volume of distribution',
      'Explain first-pass metabolism and why enzyme inhibitors change drug levels',
    ],
    steps: [
      {
        say: 'Welcome to PHAR 302. I’m Professor Achterberg. Pharmacology asks what a drug does to the body. This class asks what the body does to the drug.',
        board: {
          title: 'PHAR 302 · Lesson 1: ADME',
          lines: [
            'Absorption: getting into the blood',
            'Distribution: spreading through the body',
            'Metabolism: being changed, mostly by the liver',
            'Excretion: leaving, mostly through the kidneys',
          ],
        },
      },
      { say: 'Four steps, always in that order: A, D, M, E. A dose that is right for one patient and wrong for another is almost always a story about one of them.' },
      {
        say: 'Absorption first. A tablet must dissolve, cross the gut wall, and pass the liver before reaching the general circulation. Some is lost on the way.',
        board: {
          title: 'Bioavailability (F)',
          lines: [
            'F = fraction of the dose that reaches the blood unchanged',
            'IV dose: F = 1 (100%) by definition',
            'Oral: F = AUC(oral) ÷ AUC(IV), for the same dose',
            'AUC = area under the concentration-time curve',
          ],
        },
      },
      { say: 'AUC is total exposure: concentration, summed over time. If a pill’s curve has half the area of an IV dose of the same size, half the drug got in.' },
      {
        solve: {
          title: 'Oral bioavailability',
          prompt: 'A 100 mg oral dose gives AUC = 30 mg·h/L. The same 100 mg given IV gives AUC = 75 mg·h/L. What is the oral bioavailability F, as a percent?',
          answer: 40,
          unit: '%',
          hints: [
            'F = AUC(oral) ÷ AUC(IV). The doses are equal, so no other correction is needed.',
            '30 ÷ 75 = 0.4. As a percent that is?',
          ],
          solution: 'F = 30 ÷ 75 = 0.40, or 40%. Only four tenths of the swallowed dose reached the circulation; the rest was not absorbed or was removed on the first pass through the liver.',
          after: 'Forty percent. That is why an oral dose is often larger than the IV dose for the same effect.',
        },
      },
      { say: 'Blood from the gut goes to the liver first, through the portal vein. Liver enzymes can destroy part of a drug on that trip.' },
      { say: 'Nothing has reached the rest of the body yet. That early loss is first-pass metabolism.' },
      {
        check: {
          ask: 'A drug has an oral bioavailability of 5%, but an IV dose is fully effective at a tiny dose. What is the most likely reason?',
          replies: ['The liver removes most of it on the first pass', 'It is too small to be absorbed', 'The IV form is a different drug', 'The kidneys excrete it before it enters the blood'],
          right: 0,
          why: 'A low F with a strong IV effect points to first-pass loss: the gut absorbs it, but the liver removes most before it reaches the circulation. This is why nitroglycerin is placed under the tongue.',
        },
      },
      {
        say: 'Distribution. Once in blood, a drug spreads into tissues. We summarize how far with the volume of distribution, Vd.',
        board: {
          title: 'Volume of distribution',
          lines: [
            'Vd = dose ÷ starting concentration (IV, mixed at once)',
            'An apparent volume, not a real one',
            'Small Vd: stays in the blood (warfarin, about 10 L)',
            'Huge Vd: soaks into tissue (digoxin, about 500 L)',
            'Only unbound (free) drug is active; albumin binds many drugs',
          ],
        },
      },
      {
        lab: {
          title: 'A dye in a cylinder: volume of distribution',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has two cylinders of water and 100 mg of red dye for each. We will measure a volume as a pharmacologist does.',
          steps: [
            {
              do: 'Dissolve 100 mg of dye in a 2 L cylinder',
              see: 'You stir until the water is uniformly pink. A sample read on the spectrophotometer says 50 mg/L, which is 100 mg spread through 2 liters.',
            },
            {
              do: 'Compute the volume',
              ask: 'Using Vd = dose ÷ concentration, with 100 mg and 50 mg/L, what is Vd?',
              replies: ['2 L', '0.5 L', '5,000 L'],
              right: 0,
              why: '100 mg ÷ 50 mg/L = 2 L, exactly the cylinder’s real volume. Nothing hides the dye, so the apparent volume equals the real volume.',
            },
            {
              do: 'Repeat with charcoal beads in the second cylinder',
              see: 'The second 2 L cylinder has activated charcoal beads in it, which soak up dye. After stirring, a sample of the liquid reads only 5 mg/L.',
            },
            {
              do: 'Compute the apparent volume again',
              ask: 'Now Vd = 100 mg ÷ 5 mg/L. What do you get?',
              replies: ['2 L', '20 L', '0.05 L'],
              right: 1,
              why: '100 ÷ 5 = 20 L. The formula treats the dye as if it were spread through 20 liters, even though the cylinder holds only 2.',
            },
            {
              do: 'Explain the result',
              ask: 'The cylinder holds only 2 L. Why does the formula say 20 L?',
              replies: ['The dye is held in the beads, so little stays in the liquid', 'The balance was wrong', 'The water expanded'],
              right: 0,
              why: 'Most of the dye is held out of the liquid we sample. A drug stored in fat or tissue behaves the same: blood shows little, so Vd comes out huge. Vd is apparent, not anatomical.',
            },
          ],
          record: 'In your own words: why can a drug have a Vd of 500 liters in a person who holds about 5 liters of blood?',
          after: 'Exactly the logic behind digoxin’s 500 liters: it is in the tissues, not the blood.',
        },
      },
      { say: 'Protein binding matters too. Many drugs ride on albumin in the blood, and only the free, unbound part can act or be cleared.' },
      { say: 'Metabolism. The liver chemically changes drugs, usually to make them more water-soluble so the kidneys can remove them.' },
      { say: 'Phase I reactions oxidize the drug, mostly with CYP enzymes. Phase II attaches a water-soluble group, as in glucuronidation.' },
      {
        say: 'Enzymes can be switched down or up, and that changes a drug’s level. These are the usual suspects.',
        board: {
          title: 'Changing the metabolism',
          lines: [
            'Inhibitor: slows the enzyme, drug level rises',
            '   e.g., grapefruit juice slows intestinal CYP3A4',
            'Inducer: speeds the enzyme, drug level falls',
            '   e.g., rifampin, St. John’s wort',
            'Genes matter too: people differ in CYP2D6 activity',
          ],
        },
      },
      {
        check: {
          ask: 'A patient on a statin that CYP3A4 breaks down starts drinking large amounts of grapefruit juice. What do you expect?',
          replies: ['The statin level rises, with a higher risk of side effects', 'The statin level falls', 'Nothing changes', 'The statin is excreted faster'],
          right: 0,
          why: 'Grapefruit juice inhibits CYP3A4 in the gut wall, so less statin is broken down and more reaches the blood. Higher levels raise the risk of muscle damage with some statins.',
        },
      },
      { say: 'Excretion. Most drugs leave by the kidneys in urine, some in bile and feces, a few through the lungs.' },
      { say: 'The kidney filters blood, can pump some drugs out into the urine, and can take some back. Poor kidney function slows all of it, so a drug builds up.' },
      {
        explain: {
          ask: 'In your own words: follow a swallowed tablet through A, D, M and E, and name where it could be lost.',
          look: ['absorbed', 'liver', 'tissues', 'kidneys'],
          model: 'The tablet dissolves and is absorbed across the gut wall, passes the liver where first-pass metabolism may remove part of it, enters the blood and spreads into tissues, is changed by liver enzymes, and is finally cleared, mostly by the kidneys.',
        },
      },
      { pause: PAUSE },
      { say: 'A, D, M, E. Next time we put numbers on the last two together: how fast the body clears a drug.' },
    ],
    recap: [
      'ADME: absorption, distribution, metabolism, excretion. Bioavailability F = AUC(oral) ÷ AUC(IV), for the same dose; an IV dose has F = 1.',
      'First-pass metabolism by the liver can remove much of an oral dose before it reaches the circulation.',
      'Vd = dose ÷ starting concentration. It is an apparent volume; drugs stored in tissue have a huge Vd.',
      'Enzyme inhibitors raise a drug’s level and inducers lower it. The kidneys remove most drugs, so poor kidney function slows excretion.',
    ],
    words: [
      { term: 'bioavailability', means: 'the fraction of a dose that reaches the blood unchanged' },
      { term: 'AUC', means: 'area under the curve: total drug exposure over time' },
      { term: 'first-pass metabolism', means: 'removal of part of an oral dose by the liver before it reaches the circulation' },
      { term: 'volume of distribution', means: 'the apparent volume a drug seems to be spread through: dose ÷ concentration' },
      { term: 'CYP enzymes', means: 'a family of liver enzymes that oxidize many drugs' },
      { term: 'inducer', means: 'something that speeds up a drug-metabolizing enzyme' },
    ],
    homework: {
      deed: 'Look up one drug’s ADME facts on its label',
      how: 'Pick a drug you or your family take. Find its label on DailyMed and read the “Clinical Pharmacology” section. Write down its bioavailability, how it is metabolized (which enzyme), and how it leaves the body. Is there any food or drug that changes its level?',
      link: 'https://dailymed.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phar302-2',
    title: 'Half-life and steady state',
    minutes: 14,
    goals: [
      'Use half-life to find how much drug remains after a given time',
      'Explain steady state and why it takes about four to five half-lives',
      'Calculate an average steady-state concentration from dose, interval and clearance',
    ],
    steps: [
      {
        say: 'Welcome back. Last time we followed a dose through the body. Now we ask how fast it leaves, and what happens when you keep giving it.',
        board: {
          title: 'PHAR 302 · Lesson 2: Half-life and Steady State',
          lines: [
            'First-order elimination: a fixed fraction leaves per hour',
            'Half-life: time for the level to halve',
            'Steady state: dose in equals drug out',
            'Css = (F × dose ÷ interval) ÷ clearance',
          ],
        },
      },
      { say: 'At ordinary doses the body removes a fixed fraction of a drug each hour. That is first-order elimination. High levels leave faster than low ones.' },
      {
        say: 'The easiest way to describe it is the half-life: the time it takes for the concentration to fall by half. It does not depend on how much you took.',
        board: {
          title: 'Half-life, t½',
          lines: [
            'After 1 half-life: 50% left · 2: 25% · 3: 12.5%',
            'After n half-lives: (½)ⁿ of the original',
            't½ = 0.693 ÷ k   (k = elimination rate constant)',
            'k = CL ÷ Vd, so t½ = 0.693 × Vd ÷ CL',
            'About 4–5 half-lives: nearly all gone (94–97%)',
          ],
        },
      },
      { say: 'Notice that half-life depends on two things: how big the body’s space for the drug is, Vd, and how fast the body clears it, CL.' },
      {
        solve: {
          title: 'How much is left?',
          prompt: 'A patient takes a single 200 mg dose of a drug with a half-life of 6 hours. How many mg are still in the body 18 hours later? Assume all 200 mg was absorbed.',
          answer: 25,
          unit: 'mg',
          hints: [
            'How many half-lives is 18 hours? Divide 18 by 6.',
            'Three half-lives. Halve 200 three times: 200 → 100 → 50 → ?',
          ],
          solution: '18 ÷ 6 = 3 half-lives. 200 × (½)³ = 200 ÷ 8 = 25 mg remain. About 87.5% of the dose is gone.',
          after: 'Twenty-five milligrams. Three half-lives take away seven eighths. That arithmetic is the heart of dosing intervals.',
        },
      },
      { say: 'Now give the drug over and over. Each dose adds to what is left from the last. The level climbs, but how far?' },
      {
        say: 'Try it with a dose every half-life, counting each dose as 100 units. Watch the peaks and troughs creep up.',
        board: {
          title: 'A dose every half-life (100 units each)',
          lines: [
            'Dose 1: peak 100, falls to 50 by the next dose',
            'Dose 2: peak 150, falls to 75',
            'Dose 3: peak 175, falls to 87.5',
            'The limit: peaks near 200, troughs near 100',
          ],
        },
      },
      { say: 'The climb slows because more leaves when more is there. It levels off where each dose just replaces what was lost since the last one.' },
      {
        lab: {
          title: 'A tank with a tap and a drain',
          at: 0,
          intro: 'Come to the demonstration table. Odessa built a tank. The tap is the dose, the drain is clearance, and the water level is the drug in the body.',
          steps: [
            {
              do: 'Open the tap to a steady drip',
              see: 'Water enters at a constant rate. The drain flows faster when the level is higher, slower when it is lower, just as a body clears a drug in proportion to how much is there.',
            },
            {
              do: 'Watch the level',
              see: 'The level rises fast at first, then more slowly, and flattens out. It stops rising where the outflow through the drain exactly matches the inflow from the tap.',
            },
            {
              do: 'Compare inflow and outflow at the plateau',
              ask: 'At the flat level, how does the drain’s outflow compare with the tap’s inflow?',
              replies: ['They are equal', 'Inflow is larger', 'Outflow is larger'],
              right: 0,
              why: 'The level is steady only because what leaves matches what enters. That balance is steady state.',
            },
            {
              do: 'Double the drip rate',
              see: 'The level climbs to a new plateau, about twice as high. Odessa times it: it takes about as long to level off as before.',
            },
            {
              do: 'Draw the conclusion',
              ask: 'What does doubling the dose rate change?',
              replies: ['The plateau doubles; the time to reach it stays about the same', 'The plateau stays; the time halves', 'Both double'],
              right: 0,
              why: 'The plateau height scales with dose rate, but the time to reach it depends only on half-life. A bigger dose does not get you to steady state faster.',
            },
            {
              do: 'Widen the drain',
              see: 'With a wider drain (faster clearance), the plateau is lower and it is reached sooner. That is a drug with a shorter half-life.',
            },
          ],
          record: 'In your own words: why does doubling a dose not shorten the time to steady state?',
          after: 'Remember the tank, and you can reason about nearly any dosing question without a formula.',
        },
      },
      { say: 'The same rule in numbers: about 4 to 5 half-lives to reach steady state. After 4 half-lives you are at about 94%; after 5, about 97%.' },
      { say: 'Drugs with a short half-life swing widely between doses, so they are given often, or as extended-release forms that smooth the swings.' },
      {
        check: {
          ask: 'A drug has a half-life of 8 hours. About how long until steady state if you start a regular dose?',
          replies: ['About 8 hours', 'About 32 to 40 hours', 'About 3 hours', 'About 8 days'],
          right: 1,
          why: 'Steady state takes about 4 to 5 half-lives: 4 × 8 = 32 and 5 × 8 = 40 hours. Waiting for eight hours would get you only to half of the final level.',
        },
      },
      {
        say: 'At steady state, the average amount in equals the average amount out. That gives a formula for the average level.',
        board: {
          title: 'Average steady-state concentration',
          lines: [
            'Dose rate = F × dose ÷ interval (τ)',
            'Css,avg = dose rate ÷ clearance (CL)',
            'Double the dose or halve the interval: Css doubles',
            'Double the clearance: Css halves',
          ],
        },
      },
      {
        solve: {
          title: 'Average level at steady state',
          prompt: 'A patient takes 300 mg by mouth every 12 hours. F = 0.8 and clearance CL = 4 L/h. What is the average steady-state concentration?',
          answer: 5,
          unit: 'mg/L',
          hints: [
            'Dose rate = F × dose ÷ interval = 0.8 × 300 ÷ 12.',
            'That is 20 mg/h going in. Divide by CL = 4 L/h.',
          ],
          solution: 'Dose rate = 0.8 × 300 mg ÷ 12 h = 20 mg/h. Css,avg = 20 mg/h ÷ 4 L/h = 5 mg/L.',
          after: 'Five milligrams per liter. Change any of the four numbers and you can predict how the level moves.',
        },
      },
      { say: 'To skip the wait for steady state, give a loading dose: a larger first dose that fills the body’s space at once. LD = target × Vd ÷ F.' },
      {
        check: {
          ask: 'A patient’s level is too low, so the dose is doubled with the same interval. Once it settles, what should the new level be, roughly?',
          replies: ['Roughly double the old level, once it settles', 'Unchanged', 'Half the old level', 'Four times the old level'],
          right: 0,
          why: 'At steady state, Css is proportional to dose rate when clearance is constant. Doubling the dose doubles the level, but it takes about four to five half-lives to settle.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does it take the same time to reach steady state whether the dose is large or small?',
          look: ['half-life', 'plateau', 'proportional', 'time'],
          model: 'Elimination is first-order, so a fixed fraction leaves per hour. The level approaches its plateau at a speed set by the half-life, not by the dose. A bigger dose raises the plateau, but about four to five half-lives are still needed.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, how kidney function sets clearance, and how we adjust doses for it.' },
    ],
    recap: [
      'First-order elimination removes a fixed fraction per time. After n half-lives, (½)ⁿ of the drug remains; t½ = 0.693 × Vd ÷ CL.',
      'Steady state, where dose in equals elimination, is reached after about 4–5 half-lives, whatever the dose.',
      'Css,avg = (F × dose ÷ interval) ÷ CL. Doubling the dose rate doubles the level but not the time.',
      'A loading dose, target concentration × Vd ÷ F, gets to the target faster.',
    ],
    words: [
      { term: 'half-life', means: 'the time for a drug’s concentration to fall by half' },
      { term: 'first-order elimination', means: 'removal of a fixed fraction of the drug per unit time' },
      { term: 'clearance (CL)', means: 'the volume of blood cleared of drug per unit time, such as L/h' },
      { term: 'steady state', means: 'when the drug going in per interval equals the drug removed' },
      { term: 'dosing interval', means: 'the time between doses, written τ' },
      { term: 'loading dose', means: 'a larger first dose given to reach the target level quickly' },
    ],
    homework: {
      deed: 'Plot a drug’s decay by hand over five half-lives',
      how: 'Pick a drug and look up its half-life on its label. On paper, start with a 100 mg dose and write the amount remaining at each half-life up to five. Plot time against amount. Mark where 94% has gone. Then note how long steady state would take for that drug.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phar302-3',
    title: 'Dose calculations and kidney function',
    minutes: 14,
    goals: [
      'Calculate a weight-based dose and the volume of liquid to measure',
      'Estimate creatinine clearance with the Cockcroft–Gault equation',
      'Explain how a dose is adjusted when kidney function is low',
    ],
    steps: [
      {
        say: 'Welcome back. Two situations make a standard dose wrong: a small body, and a failing kidney. Today you handle both with arithmetic.',
        board: {
          title: 'PHAR 302 · Lesson 3: Dose Calculations',
          lines: [
            'Weight-based doses: mg per kg',
            'From milligrams to milliliters',
            'Creatinine clearance: Cockcroft–Gault',
            'Adjusting a dose for the kidneys',
          ],
        },
      },
      { say: 'Children are not small adults. Many drugs are dosed by body weight, written mg/kg, so a larger child gets a larger dose.' },
      { say: 'Decimal points are where doses go wrong. Write 0.5 mg, never .5 mg, and 5 mg, never 5.0 mg: a missed dot is a tenfold error.' },
      {
        say: 'The method is the same every time: find the dose in milligrams, then the volume that holds that many milligrams. Say the units out loud as you go.',
        board: {
          title: 'From mg/kg to mL',
          lines: [
            '1. dose (mg) = dose rate (mg/kg) × weight (kg)',
            '2. volume (mL) = dose (mg) ÷ strength (mg per mL)',
            'Acetaminophen suspension: 160 mg per 5 mL = 32 mg/mL',
            'Check the answer: is it a sensible amount to swallow?',
          ],
        },
      },
      {
        lab: {
          title: 'Measuring a child’s dose',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has children’s acetaminophen suspension, 160 mg in each 5 mL, and a rack of oral syringes. A child needs a dose.',
          steps: [
            {
              do: 'Read the bottle and the order',
              see: 'The bottle reads 160 mg per 5 mL. The child weighs 16 kg. The prescriber’s order is 10 mg/kg for each dose. Odessa has you write units on every number.',
            },
            {
              do: 'Work out the dose in milligrams',
              ask: 'What is 10 mg/kg for a 16 kg child?',
              replies: ['160 mg', '16 mg', '1,600 mg'],
              right: 0,
              why: '10 mg/kg × 16 kg = 160 mg. A result of 16 mg or 1,600 mg would be off by a decimal point, which is the classic dosing mistake.',
            },
            {
              do: 'Convert the dose to a volume',
              ask: 'The bottle has 160 mg in 5 mL. How many mL is 160 mg?',
              replies: ['5 mL', '1 mL', '160 mL'],
              right: 0,
              why: '160 mg is exactly the amount in 5 mL, so 5 mL. If the strength were 80 mg per 5 mL, the same dose would take 10 mL.',
            },
            {
              do: 'Draw it up in an oral syringe',
              see: 'Odessa draws up to the 5 mL line, taps out air bubbles, and lines the plunger’s leading edge up with the mark. She does not use a kitchen spoon: household spoons vary a lot in size.',
            },
            {
              do: 'Check the daily limit',
              ask: 'The daily maximum is 75 mg/kg. What is the most this 16 kg child can have in 24 hours?',
              replies: ['1,200 mg', '160 mg', '75 mg'],
              right: 0,
              why: '75 mg/kg × 16 kg = 1,200 mg in 24 hours, counting every product containing acetaminophen. Hidden doses in cold remedies are a common cause of overdose.',
            },
          ],
          record: 'In your own words: why does Odessa write the units on every number and not use a kitchen spoon?',
          after: 'That is the whole discipline: units, a sanity check, and the right measuring tool.',
        },
      },
      {
        say: 'Now the kidney. Most drugs are cleared there, so a weak kidney lets drugs build up. We estimate it from creatinine, a waste product of muscle.',
      },
      {
        say: 'The Cockcroft–Gault equation estimates creatinine clearance, CrCl, in mL/min from age, weight and serum creatinine. Many drug labels use it.',
        board: {
          title: 'Cockcroft–Gault',
          lines: [
            'CrCl = (140 − age) × weight(kg) ÷ (72 × SCr)',
            'Multiply by 0.85 for women',
            'SCr = serum creatinine, in mg/dL',
            'Normal adult CrCl: roughly 90–120 mL/min',
          ],
        },
      },
      {
        solve: {
          title: 'Creatinine clearance, a man',
          prompt: 'A 60-year-old man weighs 80 kg and has serum creatinine 1.0 mg/dL. Estimate his CrCl in mL/min with Cockcroft–Gault.',
          answer: 88.9,
          tolerance: 0.5,
          unit: 'mL/min',
          hints: [
            'Age term: 140 − 60 = 80. Multiply by his weight: 80 × 80.',
            '80 × 80 = 6,400. The bottom is 72 × 1.0. Divide.',
          ],
          solution: '(140 − 60) × 80 ÷ (72 × 1.0) = 6,400 ÷ 72 ≈ 88.9 mL/min. He is a man, so no 0.85 factor.',
          after: 'About 89 mL/min: a little below the middle of normal.',
        },
      },
      {
        solve: {
          title: 'Creatinine clearance, a woman',
          prompt: 'A 70-year-old woman weighs 60 kg and has serum creatinine 1.2 mg/dL. Estimate her CrCl in mL/min. Remember the factor for women.',
          answer: 41.3,
          tolerance: 0.5,
          unit: 'mL/min',
          hints: [
            '(140 − 70) × 60 = 4,200. Bottom: 72 × 1.2 = 86.4.',
            '4,200 ÷ 86.4 ≈ 48.6. Women: multiply by 0.85.',
          ],
          solution: '(140 − 70) × 60 ÷ (72 × 1.2) = 4,200 ÷ 86.4 ≈ 48.6. Times 0.85 for a woman: ≈ 41.3 mL/min.',
          after: 'About 41 mL/min. Her creatinine of 1.2 looks nearly normal on a lab report, but her clearance is under half.',
        },
      },
      { say: 'The liver is harder. No single number predicts liver clearance the way CrCl predicts the kidney, so labels give cautions and scores guide the doctor.' },
      { say: 'Creatinine rises late, too. In a sudden injury, the kidneys can lose a lot of function before the number moves much.' },
      { say: 'That is why we calculate, not just read the creatinine. A small woman can have a “normal” creatinine and a poor kidney, because she has little muscle.' },
      { say: 'Which weight goes in? Practice varies for patients far above ideal weight, so follow your hospital’s rule. Our problems give you the weight to use.' },
      {
        say: 'Adjusting is simple in principle. If a renal drug’s clearance is half of normal, halve the dose or double the interval. Labels give exact tables.',
        board: {
          title: 'Adjusting for the kidneys',
          lines: [
            'Mostly renal drug: clearance falls with CrCl',
            'Lower the dose, or lengthen the interval, or both',
            'Rough scaling: dose × (patient CrCl ÷ normal CrCl)',
            'Always use the drug’s own label or reference table',
          ],
        },
      },
      {
        check: {
          ask: 'A mostly renal drug is 500 mg every 12 hours at normal function. A patient’s CrCl is half of normal. What is a reasonable first adjustment?',
          replies: ['Give about 250 mg every 12 hours, or 500 mg every 24 hours', 'Double the dose', 'No change', 'Give 500 mg every 6 hours'],
          right: 0,
          why: 'Half the clearance means twice the buildup on the same dose. Halving the dose or doubling the interval keeps the average level where it was. The label’s table gives the exact answer.',
        },
      },
      {
        check: {
          ask: 'An 85-year-old frail woman with very little muscle mass has a serum creatinine of 0.7 mg/dL, which looks normal. What should you suspect?',
          replies: ['Her kidney function may be worse than the creatinine suggests', 'Her kidneys are perfectly healthy', 'Her creatinine is falsely high', 'The test cannot be used at all'],
          right: 0,
          why: 'Creatinine comes from muscle. With little muscle, even poor kidneys give a low creatinine. Cockcroft–Gault is only an estimate, so clinicians use judgment and sometimes other tests.',
        },
      },
      {
        note: {
          prompt: 'Write the Cockcroft–Gault equation from memory, then note which patient it is most likely to mislead.',
          example: 'CrCl = (140 − age) × kg ÷ (72 × SCr), × 0.85 for women. It misleads for very thin or frail patients.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, how we check that the dose worked: measuring the drug in the blood.' },
    ],
    recap: [
      'Weight-based dose: mg/kg × kg gives mg; mg ÷ strength (mg/mL) gives mL. Write the units and check that the answer is sensible.',
      'Use an oral syringe, not a kitchen spoon. Count every product containing the same drug toward the daily maximum.',
      'Cockcroft–Gault: CrCl = (140 − age) × weight ÷ (72 × SCr), times 0.85 for women. It is an estimate.',
      'For a mostly renal drug, lower the dose or lengthen the interval as CrCl falls; use the label’s table. Creatinine misleads in frail patients.',
    ],
    words: [
      { term: 'mg/kg', means: 'milligrams of drug per kilogram of body weight' },
      { term: 'serum creatinine', means: 'a waste product of muscle in the blood; rises when kidneys fail' },
      { term: 'creatinine clearance', means: 'an estimate of how much blood the kidneys clear of creatinine each minute' },
      { term: 'Cockcroft–Gault', means: 'the common equation that estimates creatinine clearance from age, weight and creatinine' },
      { term: 'oral syringe', means: 'a marked syringe with no needle for measuring liquid doses by mouth' },
    ],
    homework: {
      deed: 'Calculate the creatinine clearance for three imaginary patients',
      how: 'Make up three patients: a 30-year-old man (90 kg, SCr 0.9), a 65-year-old woman (70 kg, SCr 1.1) and an 80-year-old man (65 kg, SCr 1.5). Use Cockcroft–Gault for each, and write each answer in mL/min. Say which one would need a dose cut for a mostly renal drug.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phar302-4',
    title: 'Therapeutic drug monitoring',
    minutes: 14,
    goals: [
      'Say which drugs need blood-level monitoring and why',
      'Time a blood sample correctly and judge a level against its range',
      'Adjust a dose from a measured steady-state level',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson. For most drugs, the label dose is enough. For a few, we check the blood to be sure. That is therapeutic drug monitoring.',
        board: {
          title: 'PHAR 302 · Lesson 4: Drug Monitoring',
          lines: [
            'Why a few drugs need blood levels',
            'When to draw the sample',
            'Reading a level against its range',
            'Adjusting the dose from a level',
          ],
        },
      },
      {
        say: 'Monitor a drug when the gap between “works” and “harms” is narrow, patients vary a lot, and the level predicts effect better than the dose does.',
        board: {
          title: 'Drugs often monitored',
          lines: [
            'Lithium: about 0.6–1.2 mEq/L',
            'Digoxin: about 0.5–2.0 ng/mL (lower for heart failure)',
            'Phenytoin: about 10–20 mg/L (total)',
            'Gentamicin, vancomycin: levels guide each dose',
            'Tacrolimus, cyclosporine: after a transplant',
          ],
        },
      },
      { say: 'The ranges are guides, not laws. A patient can do well outside the range, and be harmed within it. We treat the patient, not the number.' },
      { say: 'Timing matters as much as the number. A level means nothing unless you know when it was drawn compared with the dose.' },
      { say: 'Antibiotics add a twist. Gentamicin may get a peak and a trough. For serious MRSA infections, vancomycin is now guided by AUC, not trough alone.' },
      { say: 'Protein binding adds another. Phenytoin rides on albumin, so with low albumin the total level can look low while the free drug is high.' },
      { say: 'Not every drug with a narrow margin uses a level. Warfarin is guided by a clotting test, the INR, because that measures the effect directly.' },
      { say: 'A level also asks: is the patient taking it, is a symptom toxicity, did a new drug interact? It is a tool, not a verdict.' },
      {
        say: 'Three rules: wait for steady state, draw a trough just before the next dose, and for digoxin wait several hours so tissues catch up.',
        board: {
          title: 'When to draw a level',
          lines: [
            'After steady state: 4–5 half-lives on the same dose',
            'Trough: just before the next dose (most drugs)',
            'Lithium: about 12 hours after the last dose',
            'Digoxin: at least 6–8 hours after a dose',
            'Always record the time of the last dose and of the draw',
          ],
        },
      },
      {
        lab: {
          title: 'Reading three drug-level reports',
          at: 2,
          intro: 'Come to the jars and scales. Odessa clipped three lab reports to a board. Read each as a pharmacist would, and decide what to do.',
          steps: [
            {
              do: 'Read the lithium report',
              see: 'Lithium level 1.8 mEq/L, drawn 12 hours after the last dose. The note says the patient is shaky, nauseated, and has had diarrhea for two days.',
            },
            {
              do: 'Judge the lithium level',
              ask: 'The range is about 0.6–1.2 mEq/L. What does this level say?',
              replies: ['It is above the range and toxicity is likely', 'It is in range', 'It is too low, so raise the dose'],
              right: 0,
              why: '1.8 is well above 1.2, and the symptoms fit lithium toxicity. Dehydration from diarrhea lowers lithium clearance. The patient needs urgent medical review, not an extra dose.',
            },
            {
              do: 'Read the digoxin report',
              see: 'Digoxin level 3.1 ng/mL, drawn 2 hours after the dose. The patient feels well. The range is about 0.5–2.0.',
            },
            {
              do: 'Judge the digoxin level',
              ask: 'Should you trust that level?',
              replies: ['No: it was drawn too soon after the dose, so redraw later', 'Yes: stop the drug now', 'Yes: double the interval'],
              right: 0,
              why: 'Digoxin takes hours to distribute into tissues, and blood levels are falsely high until then. Redraw at least 6 to 8 hours after a dose before acting.',
            },
            {
              do: 'Read the phenytoin report',
              see: 'A patient’s phenytoin dose was raised 20%, from 300 to 360 mg a day. The level then rose from 9 mg/L to 22 mg/L, above the 10–20 range. This is a teaching case.',
            },
            {
              do: 'Explain the jump',
              ask: 'Why did a 20% dose rise more than double the level?',
              replies: ['Its metabolism saturates, so clearance falls as the dose rises', 'The lab made an error', 'The patient gained weight'],
              right: 0,
              why: 'Phenytoin’s liver enzymes become saturated near the usual dose, so a small increase in dose can give a large increase in level. Most drugs are linear and do not do this.',
            },
          ],
          record: 'In your own words: what two facts do you need about a level before you can act on it?',
          after: 'The time of the draw, and the time of the dose. A number without those is not a result.',
        },
      },
      {
        say: 'For a drug with linear kinetics, adjusting is proportional. If you want a level 1.5 times higher at steady state, give 1.5 times the dose.',
        board: {
          title: 'Adjusting from a level (linear drugs)',
          lines: [
            'New dose = old dose × (target Css ÷ measured Css)',
            'Wait 4–5 half-lives before the next level',
            'Does not work for phenytoin: its kinetics are non-linear',
            'Check the patient, kidney function, adherence first',
          ],
        },
      },
      {
        solve: {
          title: 'Adjust the dose from a level',
          prompt: 'A patient takes 250 mg twice daily and has a steady-state average level of 6 mg/L. The target is 9 mg/L. The drug has linear kinetics. What new dose, in mg, twice daily?',
          answer: 375,
          unit: 'mg',
          hints: [
            'New dose = old dose × (target ÷ measured).',
            '250 × (9 ÷ 6) = 250 × 1.5.',
          ],
          solution: '250 mg × (9 ÷ 6) = 250 × 1.5 = 375 mg twice daily. Recheck the level after four to five half-lives on the new dose.',
          after: '375 mg. A tablet strength that does not make that exactly is a conversation with the prescriber.',
        },
      },
      {
        solve: {
          title: 'A loading dose',
          prompt: 'A drug has Vd = 40 L and F = 1 (given IV). You want an immediate concentration of 2 mg/L. What loading dose, in mg? Use LD = target × Vd ÷ F.',
          answer: 80,
          unit: 'mg',
          hints: [
            'Plug in: LD = 2 mg/L × 40 L ÷ 1.',
            'The liters cancel and leave milligrams.',
          ],
          solution: 'LD = 2 mg/L × 40 L ÷ 1 = 80 mg. The loading dose fills the volume; maintenance doses then replace what is cleared.',
          after: 'Eighty milligrams fills the space at once, as the dye did in the cylinder.',
        },
      },
      {
        check: {
          ask: 'A patient’s vancomycin level, measured at what seemed a trough, is low. Before raising the dose, which question comes first?',
          replies: ['When was the dose given, and when was the sample drawn?', 'What color is the sample tube?', 'What does the patient eat for breakfast?', 'Is the patient taller than average?'],
          right: 0,
          why: 'A level drawn too late looks falsely low, and one drawn early looks falsely high. Check the timing of the dose and the draw first, then kidney function and adherence, before changing a dose.',
        },
      },
      {
        check: {
          ask: 'Which finding best justifies monitoring a drug with levels?',
          replies: ['A narrow gap between effective and toxic levels, with big differences between patients', 'The drug is expensive', 'The drug is a tablet', 'The drug has a long name'],
          right: 0,
          why: 'Monitoring pays when the margin is thin and patients vary widely in how they handle the drug. Then a level tells you more than the dose does.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a digoxin level drawn two hours after a dose likely to mislead you?',
          look: ['distribution', 'tissues', 'falsely high', 'redraw'],
          model: 'Digoxin takes several hours to spread from the blood into tissues. Soon after a dose the blood level is much higher than it will be once distribution is complete, so the level looks falsely high. Wait at least 6 to 8 hours before drawing.',
        },
      },
      { say: 'In many hospitals, pharmacists run a dosing service: they read the levels, do these calculations and recommend the next dose to the team.' },
      { pause: PAUSE },
      { say: 'That is the arc: absorb, spread, change, clear, then check. A pharmacist who can do these sums can catch the dose that would have hurt someone.' },
    ],
    recap: [
      'Monitor a drug when the gap between effective and toxic levels is narrow, patients vary, and the level predicts effect better than the dose.',
      'Draw levels after steady state (4–5 half-lives), usually at a trough. Lithium about 12 hours after a dose; digoxin at least 6–8 hours.',
      'For a linear drug, new dose = old dose × (target ÷ measured level). Phenytoin is non-linear: small dose changes can give large level changes.',
      'Always record when the dose was given and when the sample was drawn. A level without timing can mislead.',
    ],
    words: [
      { term: 'therapeutic range', means: 'the blood levels that usually work without causing harm' },
      { term: 'trough', means: 'the lowest level in a dosing interval, just before the next dose' },
      { term: 'narrow therapeutic index', means: 'a small gap between a helpful and a harmful dose' },
      { term: 'non-linear kinetics', means: 'when the body’s enzymes saturate, so a small dose rise gives a large level rise' },
      { term: 'adherence', means: 'whether the patient takes the drug as prescribed' },
    ],
    homework: {
      deed: 'Write a one-page monitoring plan for one drug',
      how: 'Pick lithium, digoxin or phenytoin. Using its label on DailyMed, write down its therapeutic range, when to draw a level, its half-life, and when steady state is reached. Then write two sentences for a patient on why the blood test matters.',
      link: 'https://dailymed.nlm.nih.gov/',
    },
  },
];

export const EXAM = [
  {
    ask: 'The same 200 mg dose is given by mouth and IV. The oral AUC is 45 mg·h/L and the IV AUC is 90 mg·h/L. What is the oral bioavailability?',
    replies: ['50%', '200%', '45%', '90%'],
    right: 0,
    why: 'F = AUC(oral) ÷ AUC(IV) = 45 ÷ 90 = 0.5, or 50%. Half the dose reached the circulation.',
  },
  {
    ask: 'A drug has low oral bioavailability but works at a small IV dose. Which process most likely removes it from an oral dose?',
    replies: ['Excretion by the lungs', 'First-pass metabolism in the liver', 'Binding to the tablet', 'Fast stomach emptying'],
    right: 1,
    why: 'Blood from the gut passes through the liver first, which can destroy much of an oral dose before it reaches the general circulation. An IV dose skips that step.',
  },
  {
    ask: 'A 300 mg IV dose gives an initial concentration of 6 mg/L. What is the volume of distribution?',
    replies: ['0.02 L', '1,800 L', '50 L', '6 L'],
    right: 2,
    why: 'Vd = dose ÷ concentration = 300 mg ÷ 6 mg/L = 50 L. It is an apparent volume, not a real one.',
  },
  {
    ask: 'A patient receives 80 mg of a drug with a half-life of 4 hours. How much is left after 12 hours, assuming all of it was absorbed?',
    replies: ['40 mg', '20 mg', '27 mg', '10 mg'],
    right: 3,
    why: '12 hours is 3 half-lives. 80 → 40 → 20 → 10 mg.',
  },
  {
    ask: 'A drug has a half-life of 12 hours. About how long until steady state with regular dosing?',
    replies: ['About 2 to 2.5 days', 'About 12 hours', 'About 6 hours', 'About 10 days'],
    right: 0,
    why: 'Steady state takes about 4 to 5 half-lives: 48 to 60 hours, or two to two and a half days.',
  },
  {
    ask: 'A patient has an average steady-state level of 4 mg/L on 200 mg every 12 hours. The dose is doubled with the same interval. What should happen, if clearance does not change?',
    replies: ['The level stays at 4 mg/L', 'The average level rises to about 8 mg/L, after four to five half-lives', 'The level reaches steady state twice as fast', 'The level falls to 2 mg/L'],
    right: 1,
    why: 'Css is proportional to dose rate, so doubling the dose doubles the level. The time to reach it depends only on the half-life, so it is not shortened.',
  },
  {
    ask: 'A 50-year-old man weighs 90 kg and has serum creatinine 1.0 mg/dL. What is his estimated CrCl by Cockcroft–Gault?',
    replies: ['72 mL/min', '90 mL/min', '112.5 mL/min', '125 mL/min'],
    right: 2,
    why: '(140 − 50) × 90 ÷ (72 × 1.0) = 8,100 ÷ 72 = 112.5 mL/min. No 0.85 factor since he is a man.',
  },
  {
    ask: 'A 12 kg child needs 15 mg/kg of a medicine in a suspension of 160 mg per 5 mL. How many mL is the dose?',
    replies: ['1.9 mL', '9 mL', '3.2 mL', '5.6 mL'],
    right: 3,
    why: '15 × 12 = 180 mg. Then 180 ÷ 160 × 5 mL = 5.6 mL. Writing units at each step prevents a decimal-point error.',
  },
  {
    ask: 'A digoxin level drawn 2 hours after a dose reads high in a patient who feels well. What is the best next step?',
    replies: ['Stop digoxin for a week', 'Redraw the level at least 6 to 8 hours after a dose', 'Double the next dose', 'Ignore all digoxin levels'],
    right: 1,
    why: 'Digoxin takes hours to distribute into tissues, so an early level is falsely high. Redraw at the right time before changing the treatment.',
  },
  {
    ask: 'Phenytoin’s dose is raised 20% and the blood level more than doubles. Which explanation fits best?',
    replies: ['The lab’s result is always wrong', 'Phenytoin is cleared only by the lungs', 'The patient absorbs it twice as well', 'Its liver metabolism saturates, so clearance falls as the dose rises'],
    right: 3,
    why: 'Phenytoin’s enzymes saturate near the usual dose, so its kinetics are non-linear. Small dose changes can make large level changes, so adjust it in small steps.',
  },
];
