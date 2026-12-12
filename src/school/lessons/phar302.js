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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phar302-5',
    title: 'Practice: half-life from two blood levels',
    minutes: 14,
    goals: [
      'Find the elimination rate constant k from two measured levels',
      'Turn k into a half-life, and predict a level at any later time',
      'Catch the usual slips: log base 10, mixed units, and the wrong clock',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know half-life from lesson 2. Now you find it yourself from real measured levels, the way a dosing pharmacist does.',
        board: {
          title: 'PHAR 302 · Lesson 5: Half-life from two levels',
          lines: [
            'Two levels after the same dose give k',
            'k gives the half-life: t½ = 0.693 ÷ k',
            'C later = C now × e^(−k × t)',
            'You work it, then check it',
          ],
        },
      },
      { say: 'In lesson 2 the half-life was handed to you. In a real patient it is not. Kidneys, age and other drugs change it, so we measure.' },
      {
        say: 'Take two levels after one dose, both after distribution is done. The drop between them tells you k, the fraction leaving per hour.',
        board: {
          title: 'k from two levels',
          lines: [
            'k = ln(C1 ÷ C2) ÷ (t2 − t1)',
            'ln is the natural log: LN on a calculator',
            'Units of k: per hour (h⁻¹)',
            't½ = 0.693 ÷ k',
          ],
        },
      },
      { say: 'A worked example. A level of 16 mg/L at 2 hours after a dose, and 4 mg/L at 10 hours. The ratio is 4, and the time between is 8 hours.' },
      { say: 'ln 4 is 1.386. Divide by 8 hours: k is about 0.173 per hour. Then t½ = 0.693 ÷ 0.173, which is 4 hours.' },
      { say: 'Check it by eye. 16 to 8 to 4 is two halvings, and two halvings in 8 hours means 4 hours each. The formula and the eye agree.' },
      { say: 'Which level goes on top? Always the earlier, higher one. Then the log is positive, and so is k.' },
      {
        solve: {
          title: 'Your turn: k from two levels',
          prompt: 'After one IV dose, a drug level is 20 mg/L at 1 hour and 5 mg/L at 7 hours. What is k, in h⁻¹? Give three decimal places.',
          answer: 0.231,
          tolerance: 0.002,
          unit: 'per hour',
          hints: [
            'k = ln(C1 ÷ C2) ÷ (t2 − t1) = ln(20 ÷ 5) ÷ (7 − 1).',
            'ln 4 = 1.386. Divide by 6 hours.',
          ],
          solution: 'C1 ÷ C2 = 20 ÷ 5 = 4. ln 4 = 1.386. The time between is 7 − 1 = 6 h. k = 1.386 ÷ 6 ≈ 0.231 h⁻¹.',
          after: 'About 0.231 per hour: roughly a fifth of the drug leaves each hour.',
        },
      },
      {
        solve: {
          title: 'One more on your own: the half-life',
          prompt: 'Use the k you just found, 0.231 h⁻¹. What is the half-life, in hours?',
          answer: 3,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            't½ = 0.693 ÷ k.',
            '0.693 ÷ 0.231 = ?',
          ],
          solution: 't½ = 0.693 ÷ 0.231 = 3.0 hours. Check: 20 → 10 → 5 is two halvings in 6 hours, so 3 hours each.',
          after: 'Three hours, and the eye check agrees. Always do both.',
        },
      },
      {
        say: 'Now go forward in time. With k known, you can predict the level at any hour, and so time a dose or a blood draw.',
        board: {
          title: 'Predicting a level',
          lines: [
            'C(t) = C0 × e^(−k × t)',
            'C0: the level at the start of the time span',
            'e^x is EXP on a calculator or spreadsheet',
            'Time to fall to a target: t = ln(C0 ÷ target) ÷ k',
          ],
        },
      },
      {
        solve: {
          title: 'When will the level be low enough?',
          prompt: 'A level is 12 mg/L now. k = 0.1 h⁻¹. What will the level be in 5 hours, in mg/L? Give one decimal place.',
          answer: 7.3,
          tolerance: 0.05,
          unit: 'mg/L',
          hints: [
            'C = 12 × e^(−0.1 × 5) = 12 × e^(−0.5).',
            'e^(−0.5) ≈ 0.607. Multiply by 12.',
          ],
          solution: 'C = 12 × e^(−0.5) = 12 × 0.607 ≈ 7.3 mg/L. Sanity check: t½ = 0.693 ÷ 0.1 ≈ 6.9 h, so 5 hours is less than one half-life, and the level should be a bit above 6.',
        },
      },
      {
        say: 'These are the slips that real people make with these sums. Learn them now and you will catch them in yourself.',
        board: {
          title: 'The usual slips',
          lines: [
            'Using log base 10 instead of ln: k comes out 2.3 times too small',
            'Mixing minutes and hours in one sum',
            'Timing from the end of an infusion vs its start',
            'Using a level drawn before distribution was done',
          ],
        },
      },
      { say: 'On many calculators and in spreadsheets, LOG means base 10. You want LN. If your half-life comes out about 2.3 times too long, look there first.' },
      { say: 'Timing is the other trap. Write the clock time of each draw, then subtract. The span is between the two draws, not from the dose.' },
      { say: 'Real draws are rarely on the hour. 09:40 to 14:10 is 4.5 hours, not 4.3. Convert the minutes to a fraction of an hour before you divide.' },
      {
        check: {
          ask: 'Levels fall from 16 to 4 mg/L in 8 hours. A student reports a half-life of 9.2 hours. What is the likely slip?',
          replies: ['They used log base 10 instead of the natural log', 'They swapped C1 and C2', 'They used minutes instead of hours', 'Nothing; 9.2 hours is right'],
          right: 0,
          why: 'Two halvings in 8 hours is a half-life of 4 hours. log10(4) ÷ 8 = 0.075, and 0.693 ÷ 0.075 ≈ 9.2. The base-10 log gives a k about 2.3 times too small.',
        },
      },
      {
        check: {
          ask: 'Why should both levels be drawn after distribution is complete?',
          replies: ['Early levels fall fast as drug moves into tissues, so k looks too big', 'Early levels are always too low', 'The lab cannot measure early levels', 'It does not matter when they are drawn'],
          right: 0,
          why: 'Right after a dose, the level falls both from elimination and from spreading into tissues. Using that steep part makes the half-life look shorter than it is.',
        },
      },
      {
        lab: {
          title: 'Checking a colleague’s half-life sheet',
          at: 2,
          intro: 'Come to the jars and scales. Odessa clipped a worksheet to the board. A student worked out a half-life. Check it as you would check a colleague.',
          steps: [
            {
              do: 'Read the times and levels',
              see: 'Dose ended at 08:00. Level 1: 18 mg/L at 09:00. Level 2: 9 mg/L at 13:00. The sheet says t½ = 4 hours.',
            },
            {
              do: 'Estimate by eye first',
              ask: 'From 18 to 9 mg/L between 09:00 and 13:00, what half-life do you expect?',
              replies: ['4 hours', '5 hours', '2 hours'],
              right: 0,
              why: '18 to 9 is exactly one halving, and 09:00 to 13:00 is 4 hours. The eye check gives 4 hours.',
            },
            {
              do: 'Look at the student’s working',
              see: 'The student wrote ln(18 ÷ 9) ÷ (13 − 8) = 0.693 ÷ 5 = 0.139, then 0.693 ÷ 0.139 = 5 hours, and then crossed it out and wrote 4.',
            },
            {
              do: 'Find the mistake',
              ask: 'What went wrong in the working?',
              replies: ['They timed from the dose, 08:00, not from the first level', 'They used the wrong log', 'They forgot to convert to minutes'],
              right: 0,
              why: 'The time span is between the two levels, 09:00 to 13:00, so 4 hours. Measuring from the dose added an hour. The final answer was right, but the working was not.',
            },
            {
              do: 'Write the correction',
              see: 'You write: “k = ln(2) ÷ 4 h = 0.173 h⁻¹, t½ = 4 h. Time span is between the two draws.” Odessa initials it.',
            },
          ],
          record: 'In your own words: why check the working and not only the answer?',
          after: 'A right answer from wrong working is luck. Next time the luck runs out. Check the steps.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-line checklist for any half-life sum.',
          example: '1. Time span between the two draws, in hours. 2. Use LN, not LOG. 3. Check by counting halvings.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: two levels give k, k gives the half-life, and counting halvings checks it.' },
    ],
    recap: [
      'k = ln(C1 ÷ C2) ÷ (t2 − t1), with both levels after distribution; t½ = 0.693 ÷ k.',
      'C(t) = C0 × e^(−k × t) predicts a level; t = ln(C0 ÷ target) ÷ k finds when it reaches a target.',
      'Use the natural log (LN), keep all times in hours, and take the time span between the draws.',
      'Check every answer by counting halvings by eye.',
    ],
    words: [
      { term: 'elimination rate constant (k)', means: 'the fraction of drug removed per unit of time, such as per hour' },
      { term: 'natural log (ln)', means: 'the logarithm to base e, used in first-order decay' },
      { term: 'distribution phase', means: 'the early fall in level as drug moves from blood into tissues' },
      { term: 'eye check', means: 'counting halvings to see whether a calculated answer is reasonable' },
    ],
    homework: {
      deed: 'Work out three half-lives from made-up pairs of levels',
      how: '1. On paper, make up three pairs of levels and times, for example 30 mg/L at 2 h and 7.5 mg/L at 8 h. 2. For each, find k with the natural log, then the half-life. 3. Check each by counting halvings. 4. Do one on purpose with LOG (base 10) and note how far off it is. Keep the page. Made-up numbers only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phar302-6',
    title: 'Practice: building a dosing regimen',
    minutes: 14,
    goals: [
      'Calculate a maintenance dose from a target level, clearance, interval and F',
      'Calculate a loading dose, including a salt factor',
      'Round a dose to a real product and check the result',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 2 you predicted a level from a dose. Today you go the other way: start with the level you want and build the dose.',
        board: {
          title: 'PHAR 302 · Lesson 6: Building a regimen',
          lines: [
            'Maintenance dose = Css × CL × τ ÷ (F × S)',
            'Loading dose = Css × Vd ÷ (F × S)',
            'S = salt factor: fraction that is active drug',
            'Round to a real product, then recheck',
          ],
        },
      },
      { say: 'It is lesson 2’s formula turned around. There, Css = F × dose ÷ τ ÷ CL. Solve for the dose, and you have the maintenance dose.' },
      { say: 'A worked example. Target average level 10 mg/L, CL 3 L/h, every 8 hours, given IV so F is 1. Dose = 10 × 3 × 8 = 240 mg every 8 hours.' },
      { say: 'Say the units as you go: mg/L times L/h gives mg/h. Times 8 hours gives mg. If the units do not land on mg, the formula is wrong.' },
      { say: 'Clearance is often written per kilogram, such as 0.05 L/h/kg. Multiply by the weight first, so it is in L/h, before you use it.' },
      {
        solve: {
          title: 'Your turn: an oral maintenance dose',
          prompt: 'Target average level 15 mg/L. CL = 2 L/h. The drug is given by mouth every 12 hours, with F = 0.6. What dose, in mg, every 12 hours?',
          answer: 600,
          unit: 'mg',
          hints: [
            'Dose = Css × CL × τ ÷ F = 15 × 2 × 12 ÷ 0.6.',
            '15 × 2 × 12 = 360. Now divide by 0.6.',
          ],
          solution: 'Dose = 15 mg/L × 2 L/h × 12 h ÷ 0.6 = 360 ÷ 0.6 = 600 mg every 12 hours. Dividing by F makes the oral dose bigger, since only 60% gets in.',
          after: 'Six hundred milligrams. Forget F and you would give 360 mg and wonder why the level is low.',
        },
      },
      {
        say: 'Now the salt. Many drugs come as a salt, such as a sodium or hydrochloride form. Only part of each milligram is the active drug.',
        board: {
          title: 'The salt factor, S',
          lines: [
            'S = active drug ÷ salt form, by weight',
            'Aminophylline is about 80% theophylline: S ≈ 0.8',
            'Phenytoin sodium is about 92% phenytoin: S ≈ 0.92',
            'A label may state the salt or the base drug: read which',
          ],
        },
      },
      { say: 'Aminophylline is an older salt form of theophylline, still a classic textbook case. To give a set amount of theophylline, you divide by 0.8.' },
      {
        say: 'The loading dose works the same way, with Vd in place of clearance and no interval. It fills the space once; the maintenance dose keeps it full.',
        board: {
          title: 'Loading vs maintenance',
          lines: [
            'Loading: Css × Vd ÷ (F × S), given once',
            'Maintenance: Css × CL × τ ÷ (F × S), every τ',
            'Vd often given per kg: multiply by weight first',
            'A loading dose does not change the final steady state',
          ],
        },
      },
      {
        solve: {
          title: 'A loading dose with a salt factor',
          prompt: 'A 70 kg patient needs theophylline. Vd = 0.5 L/kg. Target level 10 mg/L. You will give aminophylline IV (F = 1, S = 0.8). What loading dose of aminophylline, in mg?',
          answer: 437.5,
          tolerance: 1,
          unit: 'mg',
          hints: [
            'Vd = 0.5 L/kg × 70 kg = 35 L. Theophylline needed = 10 mg/L × 35 L.',
            '350 mg of theophylline. Divide by S = 0.8 to get the aminophylline.',
          ],
          solution: 'Vd = 0.5 × 70 = 35 L. Theophylline needed = 10 × 35 = 350 mg. Aminophylline = 350 ÷ 0.8 = 437.5 mg. In practice that is rounded to a measurable amount.',
          after: 'About 440 mg. Skip S and you would underdose by a fifth.',
        },
      },
      {
        check: {
          ask: 'A patient is switched from an IV drug (F = 1) to the same drug by mouth with F = 0.5. To keep the same level, the daily dose should be…',
          replies: ['Doubled', 'Halved', 'Kept the same', 'Quadrupled'],
          right: 0,
          why: 'Only half the oral dose reaches the blood, so twice as much must be swallowed to deliver the same amount. Forgetting F on an IV-to-oral switch is a common error.',
        },
      },
      {
        say: 'Now make it real. Nobody measures 437.5 mg to the half milligram, and nobody sells a 590 mg tablet. You round to a product.',
        board: {
          title: 'From a number to a regimen',
          lines: [
            'Round to a strength that exists',
            'Choose an interval people can keep: q8h, q12h, daily',
            'Recalculate the level from the rounded dose',
            'Is it still inside the target range?',
          ],
        },
      },
      { say: 'Rounding is fine, within reason. Many hospitals allow it within about 10% of the calculated dose. Then you recheck the level the rounded dose gives.' },
      { say: 'One more real-world point. Theophylline is rarely used now, but the method is the same for any drug: target, clearance, F, S, round, recheck.' },
      {
        lab: {
          title: 'Choosing a product for a calculated dose',
          at: 2,
          intro: 'Come to the jars and scales. Odessa has a shelf of tablet strengths. Your calculation says 590 mg every 12 hours. Let’s turn it into a real regimen.',
          steps: [
            {
              do: 'Read the shelf',
              see: 'The drug comes as 200 mg and 300 mg tablets, both scored. There is no 590 mg anything.',
            },
            {
              do: 'Pick the closest regimen',
              ask: 'Which choice is closest to 590 mg every 12 hours?',
              replies: ['Two 300 mg tablets every 12 hours (600 mg)', 'One 300 mg tablet every 12 hours', 'Three 300 mg tablets every 8 hours'],
              right: 0,
              why: '600 mg is within 2% of 590 mg, at the same interval. Three 300 mg tablets every 8 hours would be 2,700 mg a day, more than twice the daily dose.',
            },
            {
              do: 'Recheck the level',
              see: 'You recalculate with 600 mg. The predicted average level is 15.3 mg/L instead of 15.0. Odessa nods: well inside the range.',
            },
            {
              do: 'Think about the patient',
              ask: 'The patient struggles to swallow tablets. What do you do?',
              replies: ['Ask whether a liquid form or a different strength suits them', 'Tell them to crush any tablet', 'Ignore it; the math is done'],
              right: 0,
              why: 'A dose that cannot be taken does not work. Some tablets must not be crushed, such as extended-release forms, so check a reference such as ISMP’s Do Not Crush list before suggesting it.',
            },
          ],
          record: 'In your own words: why recalculate the level after rounding the dose?',
          after: 'The math gives a number; a regimen is a number a patient can actually take. You need both.',
        },
      },
      {
        check: {
          ask: 'You calculate a maintenance dose of 4,800 mg every 8 hours for a drug usually given at 400 mg. What is the best next step?',
          replies: ['Stop and recheck the units and each step before going on', 'Give it; the formula says so', 'Give half and see', 'Round it to 5,000 mg'],
          right: 0,
          why: 'An answer twelve times the usual dose almost always means a unit slip, such as mL/min used as L/h. Recalculate from the top; never act on a strange number.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do F and S change a dose, and why?',
          look: ['fraction', 'divide', 'bigger', 'active'],
          model: 'F is the fraction that reaches the blood and S is the fraction of the salt that is active drug. Both are less than one, so you divide by them, and the dose to give becomes bigger to deliver the same active drug.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: work out the dose from the target, divide by F and S, round to a real product, and check the level again.' },
    ],
    recap: [
      'Maintenance dose = Css × CL × τ ÷ (F × S); loading dose = Css × Vd ÷ (F × S).',
      'An oral dose is divided by F, so it is larger than the IV dose for the same level.',
      'A salt form is only partly active drug: divide by S (aminophylline ≈ 0.8, phenytoin sodium ≈ 0.92).',
      'Round to a real product and a practical interval, then recalculate the level it gives.',
    ],
    words: [
      { term: 'maintenance dose', means: 'the regular dose that keeps the level at its target' },
      { term: 'salt factor (S)', means: 'the fraction of a salt form’s weight that is the active drug' },
      { term: 'regimen', means: 'a dose, a route and an interval together, such as 600 mg by mouth every 12 hours' },
      { term: 'target concentration', means: 'the blood level a dose is designed to reach' },
      { term: 'rounding', means: 'adjusting a calculated dose to a strength that exists' },
    ],
    homework: {
      deed: 'Build two dosing regimens for made-up patients and check them',
      how: '1. On paper, invent two patients with a target level, a clearance, an F and an interval. 2. Work out the maintenance dose for each, writing units at every step. 3. Round to a strength you find on a real label on DailyMed, and recalculate the level. 4. Keep the page. Made-up patients only; never use this to change anyone’s medicine.',
      link: 'https://dailymed.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phar302-7',
    title: 'Practice: kidney function with real-world numbers',
    minutes: 14,
    goals: [
      'Calculate ideal and adjusted body weight and pick one for Cockcroft–Gault',
      'Convert a creatinine reported in µmol/L to mg/dL',
      'Tell an estimated GFR from a creatinine clearance, and know which a label means',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 3 the problems handed you the weight to use. Real charts do not. Today you choose it, and handle the other traps.',
        board: {
          title: 'PHAR 302 · Lesson 7: Kidney numbers in real life',
          lines: [
            'Which weight: actual, ideal or adjusted',
            'Creatinine in other units',
            'eGFR vs CrCl: two different numbers',
            'Read the label’s own table',
          ],
        },
      },
      { say: 'Cockcroft–Gault was built on weight. In a patient with a lot of body fat, actual weight overestimates kidney function.' },
      { say: 'Fat adds weight but makes little creatinine. The equation reads the extra weight as extra muscle, and extra kidney work, which it is not.' },
      {
        say: 'So many hospitals use ideal body weight, or an adjusted weight between ideal and actual. Here are the common formulas.',
        board: {
          title: 'Body weights (Devine)',
          lines: [
            'IBW, men: 50 kg + 2.3 kg per inch over 5 feet',
            'IBW, women: 45.5 kg + 2.3 kg per inch over 5 feet',
            'AdjBW = IBW + 0.4 × (actual − IBW)',
            'Use actual weight if it is below IBW',
          ],
        },
      },
      { say: 'When to use which varies. A common rule: actual weight if below ideal, ideal if near it, adjusted if well above it. Follow your hospital’s policy.' },
      { say: 'Height is often in the chart in centimeters. Divide by 2.54 for inches. A man 178 cm tall is 70 inches, which is 10 inches over 5 feet.' },
      {
        solve: {
          title: 'Ideal body weight',
          prompt: 'A man is 5 feet 10 inches tall. What is his ideal body weight by the Devine formula, in kg?',
          answer: 73,
          unit: 'kg',
          hints: [
            'He is 10 inches over 5 feet. Each inch adds 2.3 kg to the base of 50 kg.',
            '50 + 10 × 2.3 = ?',
          ],
          solution: '10 inches over 5 feet. IBW = 50 + 10 × 2.3 = 50 + 23 = 73 kg.',
        },
      },
      {
        solve: {
          title: 'Adjusted weight, then CrCl',
          prompt: 'The same man (IBW 73 kg) actually weighs 123 kg, is 50 years old and has SCr 1.0 mg/dL. Using adjusted body weight in Cockcroft–Gault, what is his CrCl in mL/min?',
          answer: 116.3,
          tolerance: 0.6,
          unit: 'mL/min',
          hints: [
            'AdjBW = 73 + 0.4 × (123 − 73) = 73 + 20 = 93 kg.',
            'CrCl = (140 − 50) × 93 ÷ (72 × 1.0). Work out 90 × 93, then divide by 72.',
          ],
          solution: 'AdjBW = 73 + 0.4 × 50 = 93 kg. CrCl = (140 − 50) × 93 ÷ (72 × 1.0) = 8,370 ÷ 72 ≈ 116.3 mL/min.',
          after: 'With his actual weight you would get about 154 mL/min: a big overestimate.',
        },
      },
      { say: 'Creatinine has two units. The U.S. uses mg/dL. Much of the world reports µmol/L. Cockcroft–Gault as written needs mg/dL.' },
      {
        say: 'The conversion is one number, and it is worth memorizing, because the mistake is huge.',
        board: {
          title: 'Creatinine units',
          lines: [
            'mg/dL = µmol/L ÷ 88.4',
            '88 µmol/L ≈ 1.0 mg/dL',
            'A value like “110” is µmol/L, never mg/dL',
            'Always read the unit on the lab report',
          ],
        },
      },
      {
        check: {
          ask: 'A report from abroad gives creatinine 133 µmol/L. What is it in mg/dL?',
          replies: ['About 1.5 mg/dL', '133 mg/dL', 'About 13.3 mg/dL', 'About 0.15 mg/dL'],
          right: 0,
          why: '133 ÷ 88.4 ≈ 1.5 mg/dL. Plugging 133 into Cockcroft–Gault as if it were mg/dL would give a clearance close to zero.',
        },
      },
      {
        say: 'Labs now report an eGFR, usually from the CKD-EPI 2021 equation, which does not use race. It is in mL/min per 1.73 m² of body surface.',
        board: {
          title: 'eGFR vs CrCl',
          lines: [
            'eGFR: from the lab, mL/min/1.73 m², stages kidney disease',
            'CrCl: Cockcroft–Gault, mL/min, used in many older labels',
            'They can differ, most in the old, small or large',
            'Use the measure the drug’s label used',
          ],
        },
      },
      { say: 'Metformin’s U.S. label uses eGFR: do not start below 45, and stop below 30. Many older labels give their tables in CrCl. Read which one.' },
      { say: 'Current FDA guidance lets new labels use either measure. So the habit stays the same: open the label and see which one its table uses.' },
      {
        check: {
          ask: 'A man is 5 feet 2 inches tall and weighs 55 kg. Which weight would most policies use in Cockcroft–Gault?',
          replies: ['His actual weight, since it is about the same as his IBW', 'Adjusted body weight', 'Twice his IBW', 'No weight at all'],
          right: 0,
          why: 'His IBW is 50 + 2 × 2.3 = 54.6 kg, and he weighs 55 kg, about the same. When actual is at or near ideal, the weights agree and actual is fine.',
        },
      },
      {
        lab: {
          title: 'Three charts, three traps',
          at: 2,
          intro: 'Come to the jars and scales. Odessa clipped three chart pages to the board. Each hides a trap. Find it before you calculate.',
          steps: [
            {
              do: 'Read the first chart',
              see: 'A 68-year-old woman, 5 feet 4 inches, 58 kg. Creatinine 97 µmol/L. A note says “SCr 97, CrCl about 0”.',
            },
            {
              do: 'Find the trap',
              ask: 'What went wrong in that note?',
              replies: ['97 µmol/L was used as mg/dL; it is about 1.1 mg/dL', 'The weight is wrong', 'Nothing; her kidneys have failed'],
              right: 0,
              why: '97 ÷ 88.4 ≈ 1.1 mg/dL. Used correctly, her CrCl is about 45 mL/min, low but far from zero.',
            },
            {
              do: 'Read the second chart',
              see: 'A 45-year-old man, 6 feet tall, IBW 77.6 kg, actual weight 160 kg. SCr 0.9. Someone used 160 kg and got 235 mL/min.',
            },
            {
              do: 'Choose the weight',
              ask: 'Which weight would most hospitals use here?',
              replies: ['Adjusted body weight, since he is far above ideal', 'His actual weight of 160 kg', 'Any weight; it makes no difference'],
              right: 0,
              why: 'At about twice his ideal weight, actual weight overstates clearance. Adjusted weight, about 111 kg, gives about 162 mL/min. Check your hospital’s policy.',
            },
            {
              do: 'Read the third chart',
              see: 'A metformin order. The chart shows eGFR 28 mL/min/1.73 m² and a CrCl of 34 mL/min. The note used the CrCl and approved it.',
            },
            {
              do: 'Judge the third',
              ask: 'Which number does metformin’s label use, and what does it say?',
              replies: ['eGFR; below 30 it is contraindicated, so call the prescriber', 'CrCl; 34 is fine', 'Neither; metformin needs no kidney check'],
              right: 0,
              why: 'Metformin’s U.S. label is written in eGFR. At 28, it should not be used. The right number, from the right equation, for the right label.',
            },
          ],
          record: 'In your own words: which of the three traps do you think you would most likely fall into, and how will you catch it?',
          after: 'Units, weight and the label’s own measure. Three questions to ask before every kidney calculation.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does using actual body weight overestimate kidney function in a very heavy patient?',
          look: ['fat', 'muscle', 'creatinine', 'overestimate'],
          model: 'Cockcroft–Gault assumes weight tracks muscle, which makes creatinine. Extra fat adds weight but little creatinine or kidney work, so actual weight makes clearance look higher than it is.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: check the unit, choose the weight, and use the measure the label used.' },
    ],
    recap: [
      'IBW (Devine): 50 kg for men or 45.5 kg for women, plus 2.3 kg per inch over 5 feet. AdjBW = IBW + 0.4 × (actual − IBW).',
      'Actual weight overestimates CrCl in patients far above ideal weight; follow your hospital’s policy on which weight to use.',
      'Creatinine in µmol/L ÷ 88.4 gives mg/dL; Cockcroft–Gault needs mg/dL.',
      'eGFR (CKD-EPI 2021) and CrCl (Cockcroft–Gault) differ; use the one the drug’s label uses.',
    ],
    words: [
      { term: 'ideal body weight (IBW)', means: 'an estimate of lean weight from height, by the Devine formula' },
      { term: 'adjusted body weight', means: 'IBW plus 40% of the weight above IBW, for heavy patients' },
      { term: 'eGFR', means: 'estimated glomerular filtration rate, reported by labs in mL/min/1.73 m²' },
      { term: 'µmol/L', means: 'micromoles per liter, the unit used for creatinine in much of the world' },
      { term: 'CKD-EPI', means: 'the equation labs use to estimate GFR; its 2021 version does not use race' },
    ],
    homework: {
      deed: 'Find one drug label’s kidney table and read which measure it uses',
      how: '1. On DailyMed, open the label of a mostly renal drug, such as gabapentin, metformin or enoxaparin. 2. Find the kidney dosing section. 3. Write down whether it uses CrCl or eGFR, and copy its table. 4. Work out the dose it gives for a made-up patient with CrCl 40 mL/min. Keep the page.',
      link: 'https://dailymed.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phar302-8',
    title: 'Practice: infusion rates and checking your own work',
    minutes: 14,
    goals: [
      'Convert a dose in mcg/kg/min into a pump rate in mL/h',
      'Use units to set up and check any dose sum',
      'Check your own work with an estimate and a second method',
    ],
    steps: [
      {
        say: 'Welcome back. The last practice lesson: infusion rates, where most of the units in this class meet at once, and how to check yourself.',
        board: {
          title: 'PHAR 302 · Lesson 8: Rates and self-checks',
          lines: [
            'mcg/kg/min → mg/h → mL/h',
            'Let the units carry the sum',
            'Estimate first, calculate, then check',
            'The tenfold error and how to stop it',
          ],
        },
      },
      { say: 'Many drugs in a hospital run as a continuous infusion. The order says a dose per kilogram per minute. The pump wants milliliters per hour.' },
      { say: 'Most pumps today are smart pumps with a drug library, which warns at doses outside set limits. It helps, but it only checks what you type in.' },
      {
        say: 'Set it up as a chain of fractions, so each unit cancels the one before. If the units cancel to mL/h, the sum is set up right.',
        board: {
          title: 'The unit chain',
          lines: [
            'dose (mcg/kg/min) × weight (kg) = mcg/min',
            'mcg/min × 60 min/h = mcg/h',
            'mcg/h ÷ 1,000 mcg/mg = mg/h',
            'mg/h ÷ concentration (mg/mL) = mL/h',
          ],
        },
      },
      { say: 'Worked example: dopamine 5 mcg/kg/min for an 80 kg patient. That is 400 mcg/min, times 60 is 24,000 mcg/h, which is 24 mg/h.' },
      { say: 'The premixed bag holds 400 mg in 250 mL, which is 1.6 mg/mL. 24 mg/h ÷ 1.6 mg/mL = 15 mL/h. That is the pump rate.' },
      {
        solve: {
          title: 'Your turn: a pump rate',
          prompt: 'Order: 3 mcg/kg/min for a 70 kg patient. The bag holds 200 mg in 250 mL. What pump rate, in mL/h? Give one decimal place.',
          answer: 15.8,
          tolerance: 0.1,
          unit: 'mL/h',
          hints: [
            '3 × 70 = 210 mcg/min. × 60 = 12,600 mcg/h = 12.6 mg/h.',
            'Concentration: 200 mg ÷ 250 mL = 0.8 mg/mL. 12.6 ÷ 0.8 = ?',
          ],
          solution: '3 × 70 = 210 mcg/min; × 60 = 12,600 mcg/h = 12.6 mg/h. Bag: 200 ÷ 250 = 0.8 mg/mL. Rate = 12.6 ÷ 0.8 = 15.75 ≈ 15.8 mL/h.',
          after: 'About 15.8 mL/h. Now check it the other way around.',
        },
      },
      {
        solve: {
          title: 'Check it backward',
          prompt: 'A pump runs at 15.75 mL/h of a 0.8 mg/mL bag into a 70 kg patient. What dose is that, in mcg/kg/min?',
          answer: 3,
          tolerance: 0.02,
          unit: 'mcg/kg/min',
          hints: [
            '15.75 mL/h × 0.8 mg/mL = 12.6 mg/h = 12,600 mcg/h.',
            '12,600 ÷ 60 = 210 mcg/min. Divide by 70 kg.',
          ],
          solution: '15.75 × 0.8 = 12.6 mg/h = 12,600 mcg/h. ÷ 60 = 210 mcg/min. ÷ 70 kg = 3 mcg/kg/min. It matches the order.',
          after: 'Working backward from your answer to the order is one of the strongest self-checks there is.',
        },
      },
      {
        say: 'The most dangerous slips in this work are factors of ten and a thousand. These are where they hide.',
        board: {
          title: 'Where tenfold errors hide',
          lines: [
            'mg vs mcg: a factor of 1,000',
            'Per minute vs per hour: a factor of 60',
            'A missing leading zero: .5 read as 5',
            'A trailing zero: 5.0 read as 50',
            'Pounds entered as kilograms: a factor of 2.2',
          ],
        },
      },
      { say: 'Write mcg, never µg: the µ can be misread as m. That is on the ISMP list of error-prone abbreviations, which many U.S. hospitals and pharmacies use.' },
      {
        check: {
          ask: 'You calculate a pump rate of 945 mL/h for a drug that usually runs at 10 to 20 mL/h. What is the most likely slip?',
          replies: ['You multiplied by 60 twice, or skipped a unit step', 'The patient is unusually large', 'The bag is unusually weak', 'It is fine; pumps go that fast'],
          right: 0,
          why: '945 is 60 times 15.75. An answer near a factor of 60 or 1,000 away from the usual points to a units slip. Recalculate from the unit chain.',
        },
      },
      {
        say: 'Here is the habit that catches nearly everything: guess, then calculate, then check a different way.',
        board: {
          title: 'Check your own work',
          lines: [
            '1. Estimate: roughly what should it be?',
            '2. Calculate, with units on every number',
            '3. Check backward, or by a second method',
            '4. Compare with the usual dose range',
            '5. For high-alert drugs: an independent double check',
          ],
        },
      },
      { say: 'An independent double check means a second person does the sum from the order without seeing yours. Many hospitals require it for high-alert drugs.' },
      { say: 'ISMP keeps a list of high-alert medications, such as insulin, heparin, opioids and concentrated electrolytes. Those deserve the extra step.' },
      {
        check: {
          ask: 'Which is a truly independent double check?',
          replies: ['A colleague works it out from the order without seeing your answer', 'A colleague looks at your answer and agrees', 'You redo it yourself the same way', 'You ask the patient'],
          right: 0,
          why: 'If the second person sees your answer, they tend to agree with it. Working from the original order alone is what makes the check independent.',
        },
      },
      {
        lab: {
          title: 'Two people, one infusion',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has an infusion order and a premixed bag. You and she will each work it out alone, then compare.',
          steps: [
            {
              do: 'Read the order and the bag',
              see: 'Order: 0.1 mcg/kg/min for a 50 kg patient. The bag label reads 4 mg in 250 mL. You turn your back to Odessa and work it alone.',
            },
            {
              do: 'Estimate first',
              ask: 'Is the answer likely under or over 100 mL/h?',
              replies: ['Under: the dose is tiny and the bag fairly concentrated', 'Over: it must run fast', 'There is no way to guess'],
              right: 0,
              why: '0.1 × 50 = 5 mcg/min, or 0.3 mg/h. At 4 mg in 250 mL that is a small volume an hour. A quick guess sets a fence.',
            },
            {
              do: 'Calculate the rate',
              ask: '5 mcg/min = 0.3 mg/h. The bag is 0.016 mg/mL. What rate?',
              replies: ['18.75 mL/h', '1.875 mL/h', '187.5 mL/h'],
              right: 0,
              why: '0.3 ÷ 0.016 = 18.75 mL/h. The other two are off by tenfold in each direction, which is exactly the slip a double check is for.',
            },
            {
              do: 'Compare with Odessa',
              see: 'Odessa turns round. Her sheet says 18.75 mL/h. Both answers match, and both of you sign the check.',
            },
          ],
          record: 'In your own words: why did you work it alone before comparing?',
          after: 'Two people who agree because they worked alone are a real check. Two who agree because they looked are one person twice.',
        },
      },
      {
        note: {
          prompt: 'Write the unit chain from mcg/kg/min to mL/h from memory, and your own five-step self-check.',
          example: 'mcg/kg/min × kg × 60 ÷ 1,000 ÷ mg/mL = mL/h. Estimate, calculate, check backward, compare to range, double check.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit, the job itself: real cases, the tools people use, and how the result is told to the team.' },
    ],
    recap: [
      'mcg/kg/min × kg × 60 ÷ 1,000 gives mg/h; divide by the bag’s mg/mL to get the pump rate in mL/h.',
      'Tenfold errors hide in mg vs mcg, minutes vs hours, missing leading zeros, trailing zeros and pounds vs kilograms.',
      'Estimate, calculate with units, check backward, and compare with the usual range.',
      'An independent double check is worked from the order alone, without seeing the first answer.',
    ],
    words: [
      { term: 'continuous infusion', means: 'a drug given steadily into a vein by a pump' },
      { term: 'pump rate', means: 'how fast an infusion runs, in mL/h' },
      { term: 'unit chain', means: 'a dose sum set up so each unit cancels the one before' },
      { term: 'independent double check', means: 'a second person works the dose from the order without seeing the first answer' },
      { term: 'high-alert medication', means: 'a drug that can cause serious harm if given in error' },
      { term: 'tenfold error', means: 'a dose ten times too big or too small, usually from a decimal or unit slip' },
    ],
    homework: {
      deed: 'Work three infusion rates forward and backward',
      how: '1. Make up three infusion orders in mcg/kg/min, with a weight and a bag strength. 2. Before calculating, write a rough estimate. 3. Work out each rate in mL/h with the unit chain. 4. Check each by working backward to the dose. 5. Read the ISMP error-prone abbreviations list and note two you had not known. Keep the page.',
      link: 'https://www.ismp.org/recommendations/error-prone-abbreviations-list',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phar302-9',
    title: 'On the job: a vancomycin dosing consult',
    minutes: 14,
    goals: [
      'Describe how a hospital pharmacist doses vancomycin by AUC today',
      'Calculate a 24-hour AUC from a daily dose and a clearance',
      'Adjust the dose when kidney function changes, and record it',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Each lesson is one real case, with the tools people use. Case one: a consult to dose vancomycin, the most common one there is.',
        board: {
          title: 'PHAR 302 · Lesson 9: A vancomycin consult',
          lines: [
            'The case: Mr. Okafor, 62, MRSA in the blood',
            'The target: an AUC of 400–600 mg·h/L',
            'The tools: protocol, levels, dosing software',
            'The result: a note in the chart',
          ],
        },
      },
      { say: 'Vancomycin treats serious infections with MRSA, a staph germ that resists many antibiotics.' },
      { say: 'Too little vancomycin fails the patient, and the germ may grow more resistant. Too much can harm the kidneys.' },
      { say: 'In many U.S. hospitals the team writes “pharmacy to dose”. Under a hospital protocol, the pharmacist then picks the dose, orders levels and adjusts.' },
      { say: 'What a pharmacist may do under a protocol depends on state law and the hospital’s rules. Check your state and your hospital’s policy.' },
      {
        say: 'Dosing changed in 2020. A consensus guideline from ASHP, IDSA and others moved serious MRSA infections from trough levels to AUC.',
        board: {
          title: 'Vancomycin today (2020 consensus)',
          lines: [
            'Target AUC24 400–600 mg·h/L (assuming MIC 1)',
            'Trough-only dosing is no longer advised',
            'Best: Bayesian software with one or two levels',
            'Or: a peak and a trough with first-order equations',
            'Above 600: more kidney injury, no better cure',
          ],
        },
      },
      { say: 'Bayesian software starts from what is typical for patients like him, then uses his own levels to estimate his own clearance. Several programs exist.' },
      {
        say: 'The arithmetic behind it is lesson 2’s. At steady state, exposure over a day equals the daily dose divided by clearance.',
        board: {
          title: 'AUC from dose and clearance',
          lines: [
            'AUC24 = total daily dose ÷ CL',
            'Units: mg ÷ (L/h) = mg·h/L',
            'New daily dose = target AUC × CL',
            'Split it into a practical interval',
          ],
        },
      },
      { say: 'Here is the case. Mr. Okafor, 62, 80 kg, has MRSA in his blood. He got a loading dose, then 1,250 mg every 12 hours. Two levels were drawn.' },
      {
        solve: {
          title: 'His AUC',
          prompt: 'Mr. Okafor gets vancomycin 1,250 mg every 12 hours. From his two levels, the software estimates his clearance at 5 L/h. What is his AUC24, in mg·h/L?',
          answer: 500,
          unit: 'mg·h/L',
          hints: [
            'Daily dose = 1,250 mg × 2 doses = 2,500 mg.',
            'AUC24 = 2,500 mg ÷ 5 L/h.',
          ],
          solution: 'Daily dose = 1,250 × 2 = 2,500 mg. AUC24 = 2,500 ÷ 5 = 500 mg·h/L, in the middle of the 400–600 target.',
          after: 'Five hundred: right on target. Keep the dose and keep watching his kidneys.',
        },
      },
      { say: 'Three days later his creatinine rises from 1.0 to 1.4 mg/dL. He has had low blood pressure. New levels put his clearance at 3.5 L/h.' },
      { say: 'That is the usual story. Sick patients’ kidneys change from day to day, so the dose that was right on Monday can be too much by Thursday.' },
      {
        solve: {
          title: 'The new daily dose',
          prompt: 'His clearance is now 3.5 L/h. You want an AUC24 of 500 mg·h/L. What total daily dose, in mg, gives that?',
          answer: 1750,
          unit: 'mg',
          accept: ['1,750 mg'],
          hints: [
            'New daily dose = target AUC × CL.',
            '500 × 3.5 = ?',
          ],
          solution: 'Daily dose = 500 mg·h/L × 3.5 L/h = 1,750 mg a day. On the old dose of 2,500 mg his AUC would be 2,500 ÷ 3.5 ≈ 714, above the safe range.',
          after: 'In practice you might give 1,750 mg every 24 hours or 875 mg every 12, rounded to the vials and the hospital’s rules.',
        },
      },
      {
        check: {
          ask: 'Which finding should make you recheck a vancomycin dose soonest?',
          replies: ['A rising serum creatinine', 'The patient asks for a snack', 'The bag is a different color', 'The patient’s fever broke'],
          right: 0,
          why: 'Vancomycin is cleared by the kidneys. A rising creatinine means clearance is falling, the AUC is climbing, and the risk of kidney injury goes up.',
        },
      },
      {
        lab: {
          title: 'Reading a dosing software report',
          at: 2,
          intro: 'Come to the jars and scales. Odessa printed a dosing program’s report for Mr. Okafor. Read it the way you would on a shift.',
          steps: [
            {
              do: 'Read the inputs',
              see: 'Weight 80 kg, age 62, creatinine 1.4. Dose 1,250 mg q12h. Peak 32 mg/L at 1 hour after the end of the infusion, trough 18 mg/L just before the next dose.',
            },
            {
              do: 'Check the timing',
              ask: 'Before trusting the result, what must you confirm?',
              replies: ['The real times of each dose and each draw in the chart', 'The color of the tubes', 'The brand of the software'],
              right: 0,
              why: 'The program believes the times you enter. A dose hung an hour late, or a draw timed wrong, gives a wrong clearance and a wrong AUC.',
            },
            {
              do: 'Read the estimate',
              see: 'Estimated CL 3.5 L/h, half-life about 12 hours, AUC24 on the current dose about 714 mg·h/L. It suggests 1,750 mg every 24 hours.',
            },
            {
              do: 'Judge the suggestion',
              ask: 'Does the suggestion fit what you worked out by hand?',
              replies: ['Yes: 1,750 mg a day for an AUC near 500', 'No: the dose should go up', 'No: stop vancomycin'],
              right: 0,
              why: 'Your hand sum gave the same daily dose. The software is a tool. Your own check is what lets you trust it, or catch it when its inputs are wrong.',
            },
          ],
          record: 'In your own words: why should a pharmacist still check a dosing program’s answer by hand?',
          after: 'Software makes good dosing faster. It does not make a wrong input right.',
        },
      },
      {
        say: 'The result goes in the chart as a pharmacokinetic note. The team reads it on rounds, and the next pharmacist reads it at handoff.',
        board: {
          title: 'The dosing note',
          lines: [
            'Indication, target and current dose',
            'Levels with times, and the estimated CL and AUC',
            'The new dose, and why',
            'Next levels and labs: when',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the note for the next pharmacist?',
          replies: ['When the next levels and creatinine are due', 'How tired you were', 'Your opinion of the doctor', 'Nothing; they can work it out'],
          right: 0,
          why: 'A handoff must say what happens next. Without the plan for levels and labs, the next shift may miss the moment the dose needs to change again.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did vancomycin dosing move from trough levels to AUC?',
          look: ['exposure', 'kidney', 'trough', 'target'],
          model: 'AUC measures total exposure over a day, which tracks both cure and kidney harm better than one trough. Pushing troughs high to hit targets caused kidney injury without better cures, so AUC of 400–600 became the target.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: estimate his clearance, set the dose for an AUC of 400–600, watch his kidneys, and write down the plan.' },
    ],
    recap: [
      'For serious MRSA infections, vancomycin is dosed to an AUC24 of 400–600 mg·h/L, per the 2020 consensus guideline.',
      'AUC24 = total daily dose ÷ CL; new daily dose = target AUC × CL.',
      'Bayesian software estimates a patient’s own clearance from levels; check the times and check its answer by hand.',
      'A dosing note gives target, levels with times, CL and AUC, the new dose, and when the next levels are due.',
    ],
    words: [
      { term: 'MRSA', means: 'methicillin-resistant Staphylococcus aureus, a staph germ resistant to many antibiotics' },
      { term: 'AUC24', means: 'the area under the concentration curve over 24 hours: total daily exposure' },
      { term: 'pharmacy to dose', means: 'an order that lets the pharmacist choose and adjust a dose under a protocol' },
      { term: 'Bayesian dosing', means: 'estimating a patient’s own drug clearance from typical values and their measured levels' },
      { term: 'nephrotoxicity', means: 'harm to the kidneys from a drug' },
    ],
    homework: {
      deed: 'Write a dosing note for a made-up vancomycin patient',
      how: '1. Invent a patient with a weight, a dose, a clearance and two level times. 2. Work out the AUC24, and a new dose if it is outside 400–600. 3. Write a short note with the target, levels and times, CL, AUC, new dose and when the next levels are due. 4. Keep it. Made-up patient only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phar302-10',
    title: 'On the job: the morning renal-dosing review',
    minutes: 14,
    goals: [
      'Work through a hospital list of patients with low kidney function',
      'Match each drug’s dose to its label’s kidney table',
      'Recommend a change through the right channel and record it',
    ],
    steps: [
      {
        say: 'Case two: 7 a.m. in a hospital pharmacy. The computer has printed a list of patients whose kidney function is low and who take kidney-cleared drugs.',
        board: {
          title: 'PHAR 302 · Lesson 10: The renal review',
          lines: [
            'The report: low CrCl plus a renal drug',
            'The tool: each drug’s label table, and the policy',
            'The action: a recommendation, and a note',
            'The patients: four of them this morning',
          ],
        },
      },
      { say: 'Many U.S. hospitals run this review daily. The report flags a patient; a pharmacist decides whether the dose is right for that kidney.' },
      { say: 'Some hospitals let pharmacists adjust renal doses under a policy approved by the pharmacy and therapeutics committee.' },
      { say: 'Others need a call to the prescriber for every change. Know which kind of hospital you are in before your first shift.' },
      {
        say: 'The steps are the same for every patient on the list. Lesson 3 and lesson 7 gave you the tools; this is how they are used together.',
        board: {
          title: 'For each patient',
          lines: [
            '1. Today’s creatinine, and is it stable?',
            '2. CrCl or eGFR, whichever the label uses',
            '3. The label’s table for that range',
            '4. Is the current dose inside it?',
            '5. Recommend, record, and recheck tomorrow',
          ],
        },
      },
      { say: 'Step one matters. If creatinine is changing fast, any estimate is out of date. Note it, and recheck sooner.' },
      { say: 'Patient one. A 78-year-old woman, 60 kg, creatinine 1.6 mg/dL, on enoxaparin 60 mg every 12 hours to treat a clot.' },
      {
        solve: {
          title: 'Patient one: her CrCl',
          prompt: 'A 78-year-old woman weighs 60 kg; serum creatinine 1.6 mg/dL. What is her CrCl by Cockcroft–Gault, in mL/min? One decimal place.',
          answer: 27.4,
          tolerance: 0.3,
          unit: 'mL/min',
          hints: [
            '(140 − 78) × 60 = 3,720. Bottom: 72 × 1.6 = 115.2.',
            '3,720 ÷ 115.2 ≈ 32.3. Now the factor for women.',
          ],
          solution: '(140 − 78) × 60 ÷ (72 × 1.6) = 3,720 ÷ 115.2 ≈ 32.3. × 0.85 ≈ 27.4 mL/min.',
          after: 'Under 30. That is the line on enoxaparin’s label.',
        },
      },
      {
        say: 'Enoxaparin’s U.S. label is clear. Treatment is usually 1 mg/kg every 12 hours; below a CrCl of 30, it is 1 mg/kg once a day.',
        board: {
          title: 'Enoxaparin and the kidney (U.S. label)',
          lines: [
            'Treatment: 1 mg/kg every 12 hours',
            'CrCl under 30: 1 mg/kg once daily',
            'Prevention: 40 mg daily; CrCl under 30: 30 mg daily',
            'Watch for bleeding; anti-Xa levels in some cases',
          ],
        },
      },
      {
        check: {
          ask: 'Patient one is on 60 mg every 12 hours with a CrCl of about 27. What do you recommend?',
          replies: ['60 mg once daily, per the label for CrCl under 30', 'Keep 60 mg every 12 hours', 'Raise it to 90 mg every 12 hours', 'Stop all anticoagulation'],
          right: 0,
          why: '1 mg/kg for 60 kg is 60 mg, and under a CrCl of 30 the label gives it once daily. Twice daily would let it build up and raise the risk of bleeding.',
        },
      },
      { say: 'Patient two. A man on gabapentin 600 mg three times daily, 1,800 mg a day, for nerve pain. His CrCl is 25 mL/min. He has been drowsy and unsteady.' },
      { say: 'Gabapentin is cleared almost entirely by the kidneys, unchanged. Its label gives a dose range for each band of CrCl.' },
      {
        lab: {
          title: 'Sorting the morning list',
          at: 0,
          intro: 'Come to the demonstration table. Odessa laid out the other three patient cards with the gabapentin label’s table. Work through them.',
          steps: [
            {
              do: 'Read the gabapentin table',
              see: 'CrCl 60 or more: 900–3,600 mg a day. 30–59: 400–1,400 mg a day. 15–29: 200–700 mg a day. Under 15: 100–300 mg a day.',
            },
            {
              do: 'Judge patient two',
              ask: 'He takes 1,800 mg a day with a CrCl of 25. What does the table say?',
              replies: ['It is far above the 200–700 mg range; recommend a lower dose', 'It is inside the range', 'It is too low'],
              right: 0,
              why: 'At CrCl 15–29 the range is 200–700 mg a day. 1,800 mg is more than twice the top, and drowsiness and unsteadiness fit too much gabapentin.',
            },
            {
              do: 'Read patient three',
              see: 'A woman on a kidney-cleared antibiotic at a reduced dose. Her creatinine fell from 2.1 to 1.0 over three days as a kidney injury healed. Her CrCl is now about 70.',
            },
            {
              do: 'Judge patient three',
              ask: 'What is the risk now?',
              replies: ['Her dose may now be too low; recommend raising it as the label allows', 'None; reduced doses are always safer', 'Her dose is now too high'],
              right: 0,
              why: 'Renal review works both ways. As kidneys recover, a reduced dose can leave an infection undertreated. Recommend going back up as the label allows.',
            },
            {
              do: 'Read patient four',
              see: 'A man on hemodialysis three times a week. His drug is removed by dialysis. The chart says the dose was given at 8 a.m., before dialysis at 9 a.m.',
            },
            {
              do: 'Judge patient four',
              ask: 'What would you suggest about the timing?',
              replies: ['Give it after dialysis on dialysis days, so it is not washed out', 'Give it twice', 'Timing never matters'],
              right: 0,
              why: 'A drug that dialysis removes should usually be given after the session on dialysis days. Many labels and references say so.',
            },
          ],
          record: 'In your own words: why does the renal review look for doses that are too low as well as too high?',
          after: 'Four patients, four different answers, all from the same five steps.',
        },
      },
      {
        say: 'Then you act. Call or message the prescriber with a clear recommendation, or adjust by protocol, and write a note either way.',
        board: {
          title: 'Closing the loop',
          lines: [
            'Recommend: drug, current dose, CrCl, label range, new dose',
            'Adjust by protocol only if your hospital allows it',
            'Note in the chart what you found and did',
            'Recheck tomorrow’s creatinine',
          ],
        },
      },
      { say: 'And watch for drowsiness, falls and bleeding: these are often the first signs of a renal drug building up, long before a level comes back.' },
      {
        check: {
          ask: 'Your hospital has no renal dosing protocol. You find a dose that is too high. What do you do?',
          replies: ['Contact the prescriber with a clear recommendation, then document it', 'Change the order yourself', 'Tell the patient to skip doses', 'Wait to see if anything happens'],
          right: 0,
          why: 'Without a protocol, the prescriber changes the order. Your job is to give them the facts and a clear recommendation, and to record that you did.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of a renal dose check, and one sign at the bedside that a renal drug is building up.',
          example: 'Creatinine stable? CrCl or eGFR? Label table. Dose inside it? Recommend and record. Sign: new drowsiness or confusion.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: same five steps for every patient, both directions, and close the loop with the prescriber.' },
    ],
    recap: [
      'A renal dosing review matches each patient’s CrCl or eGFR to the drug label’s table, every day.',
      'Enoxaparin treatment: 1 mg/kg every 12 hours, or once daily if CrCl is under 30 (U.S. label).',
      'Doses can be too low as kidneys recover; drugs removed by dialysis are usually given after the session.',
      'Recommend clearly to the prescriber or adjust by an approved protocol, and document it.',
    ],
    words: [
      { term: 'renal dosing', means: 'adjusting a drug’s dose to a patient’s kidney function' },
      { term: 'P&T committee', means: 'the hospital’s pharmacy and therapeutics committee, which approves drug policies' },
      { term: 'hemodialysis', means: 'a machine that filters the blood when the kidneys have failed' },
      { term: 'enoxaparin', means: 'a low-molecular-weight heparin given by injection to prevent or treat clots' },
      { term: 'closing the loop', means: 'making sure a recommendation was received, acted on and recorded' },
    ],
    homework: {
      deed: 'Make a renal dosing card for two drugs from their labels',
      how: '1. On DailyMed, open the labels for enoxaparin and gabapentin. 2. For each, copy the kidney dosing table onto one index card or one page, with the measure it uses (CrCl or eGFR). 3. Add one line: what to watch for if the dose is too high. 4. Keep the card. It is for study, not for advising anyone.',
      link: 'https://dailymed.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phar302-11',
    title: 'On the job: a new drug that raises a level',
    minutes: 14,
    goals: [
      'Predict how a change in clearance changes a steady-state level',
      'Spot common interactions that raise lithium levels',
      'Tell a prescriber about it clearly in SBAR form',
    ],
    steps: [
      {
        say: 'Case three: a community pharmacy. A woman stable on lithium for years brings in a new prescription. The screen flashes an interaction warning.',
        board: {
          title: 'PHAR 302 · Lesson 11: An interaction',
          lines: [
            'The patient: Mrs. Lindqvist, 58, on lithium',
            'Last level: 0.9 mEq/L, stable for a year',
            'New: hydrochlorothiazide 25 mg daily',
            'The question: what will her level do?',
          ],
        },
      },
      { say: 'In lesson 1, interactions came from liver enzymes: inhibitors and inducers.' },
      { say: 'Lithium is not metabolized at all. The kidneys clear it, much as they handle sodium, so different rules apply.' },
      {
        say: 'Several common drugs make the kidneys hold on to lithium. Her new water pill is one of them.',
        board: {
          title: 'Drugs that can raise lithium',
          lines: [
            'Thiazide diuretics, such as hydrochlorothiazide',
            'NSAIDs, such as ibuprofen and naproxen',
            'ACE inhibitors and ARBs, such as lisinopril, losartan',
            'Dehydration, vomiting, diarrhea, a low-salt diet',
          ],
        },
      },
      { say: 'Thiazides can cut lithium clearance by roughly a quarter or more. The level rises over the next week or two, as lesson 2’s steady state predicts.' },
      {
        say: 'Lesson 2 gives the size of the rise. At steady state, the level is the dose rate divided by clearance. Same dose, lower clearance, higher level.',
        board: {
          title: 'A change in clearance',
          lines: [
            'Css new = Css old × (CL old ÷ CL new)',
            'Clearance down 25%: CL new = 0.75 × CL old',
            'Level up by 1 ÷ 0.75, about a third',
            'Reached in about 4–5 half-lives',
          ],
        },
      },
      {
        solve: {
          title: 'Her predicted level',
          prompt: 'Mrs. Lindqvist’s lithium level is 0.9 mEq/L. Suppose the thiazide cuts her lithium clearance by 25%, and her dose stays the same. What will her new steady-state level be, in mEq/L?',
          answer: 1.2,
          tolerance: 0.01,
          unit: 'mEq/L',
          hints: [
            'New CL = 0.75 × old CL. Css new = Css old ÷ 0.75.',
            '0.9 ÷ 0.75 = ?',
          ],
          solution: 'Css new = 0.9 × (1 ÷ 0.75) = 0.9 ÷ 0.75 = 1.2 mEq/L, at the top of the usual 0.6–1.2 range, with no margin left for a bout of dehydration.',
          after: 'At the very top of the range, from one new prescription. That is why the warning flashed.',
        },
      },
      {
        check: {
          ask: 'Which over-the-counter product should Mrs. Lindqvist be warned about, since it can also raise her lithium?',
          replies: ['Ibuprofen', 'Acetaminophen', 'A saline nasal spray', 'Petroleum jelly'],
          right: 0,
          why: 'NSAIDs such as ibuprofen and naproxen reduce lithium clearance. Acetaminophen does not, so it is often the safer pain reliever, if her prescriber agrees.',
        },
      },
      { say: 'The tools are the interaction checker in the pharmacy system, the lithium label, and a reference such as Lexicomp or Micromedex. Use at least two.' },
      { say: 'Interaction checkers fire often, and many warnings are minor. That is alert fatigue. This one is real, because lithium’s range is narrow.' },
      { say: 'Your options to suggest: a different blood pressure drug, or keep it with a lower lithium dose and an early level. The prescriber decides.' },
      { say: 'Tell her, too, in plain words: drink normally, and call if she gets shaky, very thirsty, sick to her stomach or confused.' },
      { say: 'Those are early signs of too much lithium. Severe toxicity is an emergency and needs urgent care.' },
      {
        say: 'You will call the prescriber. Use SBAR, the structure many U.S. hospitals and pharmacies use for a clear clinical message.',
        board: {
          title: 'SBAR',
          lines: [
            'Situation: who, and what the issue is',
            'Background: what she takes and her last level',
            'Assessment: what you think will happen',
            'Recommendation: what you suggest, and a follow-up',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the Assessment part of the call?',
          replies: ['I expect her lithium level to rise toward 1.2 or higher over the next two weeks', 'She is 58 and on lithium 300 mg three times a day', 'Could you consider a different blood pressure drug?', 'I am calling about Mrs. Lindqvist'],
          right: 0,
          why: 'Situation names the issue, Background gives the facts, Assessment is your judgment of what it means, and Recommendation is what you ask for.',
        },
      },
      {
        code: {
          title: 'Your SBAR call',
          kind: 'write',
          prompt: 'In 60 to 130 words, write what you will say to the prescriber about Mrs. Lindqvist, in SBAR order: situation, background, assessment, recommendation.',
          starter: 'Hi, there is an interaction. Can you fix it?',
          tests: [
            { name: 'About 60 to 130 words', words: [60, 130] },
            { name: 'Names lithium', uses: 'lithium', flags: 'i' },
            { name: 'Names the new drug', uses: 'hydrochlorothiazide|thiazide|HCTZ', flags: 'i' },
            { name: 'Gives her last level', uses: '0\\.9', flags: 'i' },
            { name: 'Predicts the rise', uses: 'rise|increase|higher|1\\.2', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|consider|could you|would you', flags: 'i' },
            { name: 'Asks for a follow-up level', uses: 'level (in|within|after)|recheck|check (a|her) level|repeat', flags: 'i' },
          ],
          hints: [
            'Start with who you are and who the patient is, then her current lithium dose and her last level of 0.9.',
            'Say you expect it to rise to about 1.2, suggest another blood pressure drug or a lower lithium dose, and ask for a level in about a week.',
          ],
          solution: 'Hello, this is the pharmacist at Riverside Pharmacy, calling about Mrs. Lindqvist, who brought in a new prescription for hydrochlorothiazide 25 mg daily. She takes lithium 300 mg three times a day, and her last level was 0.9 mEq/L, stable for a year. Thiazides reduce lithium clearance, so I expect her level to rise to about 1.2 or higher over the next two weeks. I suggest you consider a different blood pressure drug. If you keep the thiazide, could you consider a lower lithium dose, and recheck her level within a week?',
          review: 'SBAR order; lithium, the thiazide and the last level of 0.9; a clear prediction; a recommendation with options; and a follow-up level.',
          after: 'Short, in order, with a clear ask. A busy prescriber can act on that in one minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a 25% fall in clearance raise a steady-state level by a third, not a quarter?',
          look: ['divide', 'clearance', 'steady state', '0.75'],
          model: 'At steady state the level is the dose rate divided by clearance. Dividing by 0.75 instead of 1 multiplies the level by 1 ÷ 0.75, which is 1.33, so the level rises by a third.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: a drop in clearance raises the level by the same ratio; know the usual culprits, and tell the prescriber in SBAR.' },
    ],
    recap: [
      'At the same dose, Css new = Css old × (CL old ÷ CL new); the change takes 4–5 half-lives to settle.',
      'Thiazides, NSAIDs, ACE inhibitors, ARBs and dehydration can all raise lithium levels.',
      'Use the pharmacy system’s checker and at least one more reference; take narrow-range drug warnings seriously.',
      'Tell the prescriber in SBAR: situation, background, assessment, recommendation, with a follow-up level.',
    ],
    words: [
      { term: 'drug interaction', means: 'when one drug changes the effect or level of another' },
      { term: 'thiazide diuretic', means: 'a water pill such as hydrochlorothiazide, used for blood pressure' },
      { term: 'NSAID', means: 'a nonsteroidal anti-inflammatory drug, such as ibuprofen or naproxen' },
      { term: 'alert fatigue', means: 'ignoring warnings because so many of them are minor' },
      { term: 'SBAR', means: 'situation, background, assessment, recommendation: a structure for a clinical message' },
    ],
    homework: {
      deed: 'Record a one-minute SBAR call for a made-up interaction case',
      how: '1. Pick a made-up patient on lithium who is starting naproxen. 2. Work out the predicted level if clearance falls 20% from a level of 0.8. 3. Write an SBAR message of about 100 words. 4. Record yourself saying it on your phone in about a minute, and keep the recording. Made-up patient only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phar302-12',
    title: 'On the job: phenytoin, albumin and the consult note',
    minutes: 14,
    goals: [
      'Correct a total phenytoin level for low albumin, and know when to ask for a free level',
      'Explain why a “low” total level can hide a high free level',
      'Write a short consult note in SOAP form',
    ],
    steps: [
      {
        say: 'Case four: a hospital ward. The team asks pharmacy to look at a phenytoin level. They want to raise the dose. You write the consult note.',
        board: {
          title: 'PHAR 302 · Lesson 12: A phenytoin consult',
          lines: [
            'The patient: Mr. Haddad, 74, seizures, very ill',
            'Total phenytoin: 8 mg/L (range 10–20)',
            'Albumin: 2.0 g/dL (normal about 3.5–5)',
            'The question: is he really low?',
          ],
        },
      },
      { say: 'In lesson 1 you learned only the free, unbound drug acts. In lesson 4, that phenytoin rides on albumin. Here both ideas meet in one patient.' },
      { say: 'The lab’s total level counts bound plus free drug. In a well person about 90% of phenytoin is bound. With little albumin, more of it is free.' },
      {
        say: 'So a low albumin makes the total look low while the free, active drug may be normal or high. One classic estimate corrects for it.',
        board: {
          title: 'Correcting for albumin (Sheiner–Tozer)',
          lines: [
            'Corrected = measured ÷ (0.2 × albumin + 0.1)',
            'Albumin in g/dL',
            'A rough estimate; it can be off in very ill patients',
            'Best: a measured free level (about 1–2 mg/L)',
          ],
        },
      },
      {
        solve: {
          title: 'Mr. Haddad’s corrected level',
          prompt: 'Mr. Haddad’s total phenytoin is 8 mg/L and his albumin is 2.0 g/dL. Using corrected = measured ÷ (0.2 × albumin + 0.1), what is his corrected level, in mg/L?',
          answer: 16,
          unit: 'mg/L',
          hints: [
            '0.2 × 2.0 + 0.1 = 0.5.',
            '8 ÷ 0.5 = ?',
          ],
          solution: '0.2 × 2.0 + 0.1 = 0.5. Corrected = 8 ÷ 0.5 = 16 mg/L, inside the 10–20 range. He is not really low.',
          after: 'Sixteen, not eight. Raising his dose would have pushed him toward toxicity.',
        },
      },
      {
        solve: {
          title: 'One more: a different patient',
          prompt: 'Another patient has a total phenytoin of 7 mg/L and an albumin of 2.5 g/dL. What is the corrected level, in mg/L? One decimal place.',
          answer: 11.7,
          tolerance: 0.1,
          unit: 'mg/L',
          hints: [
            '0.2 × 2.5 + 0.1 = 0.6.',
            '7 ÷ 0.6 = ?',
          ],
          solution: '0.2 × 2.5 + 0.1 = 0.6. Corrected = 7 ÷ 0.6 ≈ 11.7 mg/L, inside the range.',
        },
      },
      { say: 'Kidney failure loosens the binding too, and the estimate is weakest in the sickest patients.' },
      { say: 'That is why a measured free level is best when your lab offers it. The estimate is a guide while you wait.' },
      {
        check: {
          ask: 'The team wants to raise Mr. Haddad’s phenytoin because his total level is 8. What do you recommend?',
          replies: ['Hold the dose change and check a free phenytoin level', 'Raise it by 50%', 'Double it', 'Stop phenytoin'],
          right: 0,
          why: 'His corrected level is about 16, in range. Raising the dose of a non-linear drug on a misleading total could push the free level into toxicity. A free level settles it.',
        },
      },
      { say: 'Look at the patient, too. Is he having seizures? Is he unsteady, with jerky eye movements? Those can be signs of too much phenytoin.' },
      {
        say: 'Before you write, collect the facts in one place. A rushed note misses the one number that matters.',
        board: {
          title: 'Gather before you write',
          lines: [
            'Dose, and the time of the last dose',
            'Level, with the time it was drawn',
            'Albumin, creatinine, and other drugs he takes',
            'Seizures or signs of toxicity since admission',
          ],
        },
      },
      {
        say: 'You write it up as a consult note. Many pharmacists use SOAP, which doctors and nurses read every day.',
        board: {
          title: 'A SOAP note',
          lines: [
            'Subjective: what the team and patient report',
            'Objective: levels, labs, weights, times',
            'Assessment: what the numbers mean',
            'Plan: what you recommend, and when to recheck',
          ],
        },
      },
      { say: 'A good note is short, gives numbers with units and times, and ends with a plan someone can act on. Write it so the night pharmacist can carry on.' },
      { say: 'Ethics shape it too. Write only what you know, mark estimates as estimates, and never chart a guess as a fact. Someone will act on it.' },
      {
        check: {
          ask: 'Which line belongs in the Objective part of the note?',
          replies: ['Total phenytoin 8 mg/L, albumin 2.0 g/dL, drawn 06:00', 'Recommend a free phenytoin level', 'Team concerned his level is low', 'Corrected level likely in range'],
          right: 0,
          why: 'Objective is the measured data, with units and times. The team’s concern is Subjective, the meaning is Assessment, and the free level is the Plan.',
        },
      },
      {
        code: {
          title: 'Write the Assessment and Plan',
          kind: 'write',
          prompt: 'In 50 to 110 words, write the Assessment and Plan parts of the note for Mr. Haddad. Give the corrected level and what you recommend.',
          starter: 'Level low. Increase dose.',
          tests: [
            { name: 'About 50 to 110 words', words: [50, 110] },
            { name: 'Has an Assessment', uses: 'assessment', flags: 'i' },
            { name: 'Has a Plan', uses: 'plan', flags: 'i' },
            { name: 'Names albumin', uses: 'albumin', flags: 'i' },
            { name: 'Gives the corrected level', uses: '16', flags: 'i' },
            { name: 'Asks for a free level', uses: 'free (phenytoin )?level', flags: 'i' },
            { name: 'Does not raise the dose now', uses: '(no|not|hold|without) (change|increas|rais)|continue (the )?current', flags: 'i' },
          ],
          hints: [
            'Assessment: the total of 8 looks low, but albumin is 2.0, so the corrected level is about 16, in range.',
            'Plan: continue the current dose, no increase now, check a free phenytoin level, and watch for signs of toxicity.',
          ],
          solution: 'Assessment: Total phenytoin 8 mg/L appears low, but albumin is 2.0 g/dL. The corrected estimate is about 16 mg/L, within 10–20, so his exposure is likely adequate. This is an estimate and may be off in a very ill patient. Plan: Continue the current dose with no increase now. Check a free phenytoin level (target about 1–2 mg/L). Watch for unsteadiness, jerky eye movements or confusion. Pharmacy will review the free level when it returns.',
          review: 'An Assessment and a Plan, albumin named, a corrected level near 16 marked as an estimate, a free level ordered, no dose increase now, and signs to watch.',
          after: 'Clear, short and safe. That note just stopped a dose increase that would have hurt him.',
        },
      },
      {
        note: {
          prompt: 'Write the albumin correction from memory, and say when you would ask for a free level instead.',
          example: 'Corrected = total ÷ (0.2 × albumin + 0.1). Ask for a free level when albumin is low, the kidneys fail, or the patient is very ill.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the cases. Next unit, you build one real thing of your own with everything this class has taught.' },
    ],
    recap: [
      'Only free phenytoin acts; with low albumin a “low” total level can hide a normal or high free level.',
      'Sheiner–Tozer estimate: corrected = total ÷ (0.2 × albumin + 0.1); a measured free level (about 1–2 mg/L) is better.',
      'Never raise a non-linear drug like phenytoin on a misleading total level.',
      'A SOAP note: Subjective, Objective, Assessment, Plan; numbers with units and times, estimates marked as estimates.',
    ],
    words: [
      { term: 'albumin', means: 'the main blood protein that carries many drugs' },
      { term: 'free level', means: 'the measured concentration of unbound, active drug' },
      { term: 'corrected level', means: 'a total level adjusted by formula for low albumin' },
      { term: 'SOAP note', means: 'a clinical note in four parts: subjective, objective, assessment, plan' },
      { term: 'consult', means: 'a request from the care team for a specialist’s advice' },
    ],
    homework: {
      deed: 'Write a SOAP note for a made-up phenytoin patient',
      how: '1. Invent a patient with a total phenytoin level and an albumin. 2. Work out the corrected level. 3. Write a short SOAP note, about 120 words, with numbers, units and times, and a plan. 4. Read it aloud once as if handing off to a night pharmacist, and fix anything unclear. Keep the note. Made-up patient only.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phar302-13',
    title: 'Project, step 1: plan a dosing workbook',
    minutes: 13,
    goals: [
      'Choose the four calculations your workbook will do, and their units',
      'Pick test cases with answers you already know from this class',
      'Set the limits: made-up patients, for study only',
    ],
    steps: [
      {
        say: 'Unit 4 is your project: a pharmacokinetics workbook in a spreadsheet, built and tested by you, and yours to keep. Today you plan it.',
        board: {
          title: 'PHAR 302 · Lesson 13: Plan the project',
          lines: [
            'The project: a dosing workbook in a spreadsheet',
            'Four sittings: plan, build, test, finish',
            'Each lesson’s homework is that step, done in real life',
            'For study only, with made-up patients',
          ],
        },
      },
      { say: 'Why a spreadsheet? Pharmacists, students and drug researchers use them every day for exactly these sums.' },
      { say: 'Google Sheets is free with a Google account. Excel and the free LibreOffice Calc work just as well. Use whichever you have.' },
      { say: 'Building one makes you understand each formula well enough to teach it to a computer. And testing it teaches you how dose errors hide.' },
      {
        say: 'A good project is small and finished. Four tabs, each one a calculation you already know from this class.',
        board: {
          title: 'Four tabs',
          lines: [
            '1. Kidney: IBW, adjusted weight, Cockcroft–Gault',
            '2. Half-life: k from two levels, t½, a level at time t',
            '3. Regimen: maintenance and loading doses, with F and S',
            '4. Infusion: mcg/kg/min to mL/h, and back',
          ],
        },
      },
      { say: 'Each tab has three parts: inputs with their units, outputs with their units, and a short box of test cases at the bottom.' },
      { say: 'Units go in the column headers, every time: “Weight (kg)”, “SCr (mg/dL)”. Lesson 8 showed you where tenfold errors hide. Headers are your first fence.' },
      {
        say: 'Test cases are the heart of it. A test case is an input whose right answer you already know, worked by hand.',
        board: {
          title: 'Test cases you already have',
          lines: [
            'CrCl: 60 y man, 80 kg, SCr 1.0 → 88.9 mL/min',
            'CrCl: 70 y woman, 60 kg, SCr 1.2 → 41.3 mL/min',
            'k: 20 mg/L at 1 h, 5 mg/L at 7 h → 0.231 per hour',
            'Rate: 3 mcg/kg/min, 70 kg, 0.8 mg/mL → 15.75 mL/h',
          ],
        },
      },
      {
        check: {
          ask: 'Why test a Cockcroft–Gault formula with a patient whose SCr is 1.2, not only one whose SCr is 1.0?',
          replies: ['Some formula mistakes give the right answer only when SCr is 1', 'SCr of 1.0 is not allowed', 'Spreadsheets cannot divide by 1', 'There is no reason'],
          right: 0,
          why: 'Dividing by 72 and then multiplying by SCr, instead of dividing by 72 × SCr, gives the same answer when SCr is 1. Only a test with another value catches it.',
        },
      },
      { say: 'Choose at least three test cases for each tab: one ordinary, one with a woman or a salt factor, and one near an edge, such as a very low clearance.' },
      { say: 'Write each test case’s answer by hand now, before the sheet exists. That way the sheet cannot talk you into its own answer.' },
      {
        say: 'Now the limits. This is a study tool. It is never used to dose a real person, yours or anyone’s.',
        board: {
          title: 'The rules of the project',
          lines: [
            'Made-up patients only',
            'A clear line on every tab: for study, not patient care',
            'No real names, birth dates or health records in it',
            'Real dosing uses hospital tools and a pharmacist',
          ],
        },
      },
      {
        check: {
          ask: 'A relative asks you to use your finished workbook to check their own medicine dose. What do you say?',
          replies: ['It is a study tool; their pharmacist or doctor should check any dose', 'Sure, enter their numbers', 'Only if they promise not to tell', 'Yes, if the answer looks normal'],
          right: 0,
          why: 'A student project is not a validated clinical tool, and dosing a real person is a licensed professional’s job. Point them kindly to their pharmacist.',
        },
      },
      { say: 'Plan your three sittings now. Building takes about 45 minutes, testing about 30, and finishing about 30. Put them in your calendar.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In 60 to 130 words, write your plan: the four tabs, how you will show units, your test cases, the study-only rule, and when you will build, test and finish.',
          starter: 'I will make a spreadsheet for doses.',
          tests: [
            { name: 'About 60 to 130 words', words: [60, 130] },
            { name: 'Names a spreadsheet program', uses: 'sheets|excel|libreoffice|spreadsheet', flags: 'i' },
            { name: 'Includes kidney function', uses: 'cockcroft|crcl|creatinine|kidney', flags: 'i' },
            { name: 'Includes half-life', uses: 'half-life|half life', flags: 'i' },
            { name: 'Says how units are shown', uses: 'unit', flags: 'i' },
            { name: 'Plans test cases', uses: 'test', flags: 'i' },
            { name: 'Says it is for study only', uses: 'study|made-up|not for (real|patient)|never .*real', flags: 'i' },
            { name: 'Says when it will be built', uses: 'build', flags: 'i' },
          ],
          hints: [
            'Name the program and the four tabs: kidney, half-life, regimen, infusion. Say units go in every header.',
            'Then say you will use at least three hand-worked test cases a tab, that it is for study with made-up patients only, and give days to build, test and finish.',
          ],
          solution: 'I will build a pharmacokinetics workbook in Google Sheets with four tabs: kidney function (IBW, adjusted weight and Cockcroft–Gault CrCl), half-life, dosing regimen, and infusion rate. Every input and output header will show its unit, such as Weight (kg). Each tab will have at least three test cases I have worked by hand, including one with SCr not equal to 1. It is for study only, with made-up patients, and every tab will say it is not for patient care. I will build it on Saturday, test it on Monday and finish it on Wednesday.',
          review: 'A program, the four tabs, units in headers, at least three hand-worked test cases a tab, the study-only rule, and a day for each sitting.',
          after: 'A plan with days and test cases on it is a plan you can finish.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you choose the test cases before you build the formulas?',
          look: ['answer', 'hand', 'catch', 'formula'],
          model: 'If I already know the right answers, worked by hand, I can tell at once whether a formula is wrong. Choosing them after building tempts me to accept whatever the sheet says.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: four tabs, units in every header, test cases with known answers, and made-up patients only.' },
    ],
    recap: [
      'The project: a four-tab pharmacokinetics workbook (kidney, half-life, regimen, infusion) in a free spreadsheet.',
      'Every input and output has its unit in its header.',
      'Each tab has at least three hand-worked test cases, including one that catches the classic mistakes.',
      'It is a study tool with made-up patients only; real doses are checked by a pharmacist or prescriber.',
    ],
    words: [
      { term: 'workbook', means: 'a spreadsheet file with several tabs (sheets)' },
      { term: 'test case', means: 'an input whose right output you know in advance' },
      { term: 'input cell', means: 'a cell where the user types a value' },
      { term: 'output cell', means: 'a cell whose value a formula works out' },
      { term: 'scope', means: 'what a project will and will not do' },
    ],
    homework: {
      deed: 'Make the blank workbook: four tabs, headers with units, test cases',
      how: '1. Open Google Sheets (free) or any spreadsheet program and make a new workbook. 2. Make four tabs: Kidney, Half-life, Regimen, Infusion. 3. On each, type input and output headers with their units, and a line saying “For study only — not for patient care”. 4. Under each, write three test cases with the answers you worked by hand. 5. Save it, and keep your written plan.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phar302-14',
    title: 'Project, step 2: build the formulas',
    minutes: 14,
    goals: [
      'Write each pharmacokinetic formula as a spreadsheet formula',
      'Avoid the spreadsheet traps: LOG for LN, missing brackets, wrong cells',
      'Get your first test cases to pass',
    ],
    steps: [
      {
        say: 'Welcome back. Today you build. You have the tabs, the headers and the test cases. Now the formulas go in, one tab at a time.',
        board: {
          title: 'PHAR 302 · Lesson 14: Build it',
          lines: [
            'One tab at a time, one formula at a time',
            'Test each formula as soon as it is in',
            'Brackets, LN, and the right cells',
          ],
        },
      },
      { say: 'Start with the kidney tab. Put the inputs in column B: age in B2, weight in B3, SCr in B4, sex as M or F in B5, height in inches in B6.' },
      { say: 'Put the labels in column A beside them, with units: “Age (years)”, “Weight (kg)”, “SCr (mg/dL)”. You planned those headers last time.' },
      {
        say: 'Here are the kidney formulas, written the way a spreadsheet wants them. Type them yourself; copying hides mistakes from you.',
        board: {
          title: 'The kidney tab',
          lines: [
            'IBW:  =IF(B5="M",50,45.5)+2.3*(B6-60)',
            'AdjBW:  =B8+0.4*(B3-B8)     (B8 holds IBW)',
            'CrCl:  =(140-B2)*B3/(72*B4)*IF(B5="F",0.85,1)',
            'Brackets around 72*B4: the whole bottom line',
          ],
        },
      },
      { say: 'Notice the brackets around 72*B4. Without them, a spreadsheet divides by 72 and then multiplies by SCr. That is the trap from last lesson’s check.' },
      {
        solve: {
          title: 'Predict a test case for the IBW cell',
          prompt: 'Your IBW formula is =IF(B5="M",50,45.5)+2.3*(B6-60). A test case: a woman, 66 inches tall. What should the cell show, in kg? One decimal place.',
          answer: 59.3,
          tolerance: 0.05,
          unit: 'kg',
          hints: [
            'She is a woman, so the base is 45.5. She is 66 − 60 = 6 inches over 5 feet.',
            '45.5 + 2.3 × 6 = ?',
          ],
          solution: 'Base 45.5 kg for a woman, plus 2.3 × 6 = 13.8. IBW = 59.3 kg. Enter the case and compare with the cell.',
          after: 'If your cell says 59.3, the formula passes this case. Now try a man.',
        },
      },
      {
        lab: {
          title: 'A formula that passes the wrong test',
          at: 0,
          intro: 'Come to the demonstration table. Odessa has her laptop open with a student’s kidney tab. It passed its test. Let’s see whether it should have.',
          steps: [
            {
              do: 'Read the student’s formula',
              see: 'The CrCl cell reads =(140-B2)*B3/72*B4. The test case was a 60-year-old man, 80 kg, SCr 1.0, and the cell shows 88.9. It “passed”.',
            },
            {
              do: 'Try a second test case',
              see: 'Odessa types a 70-year-old woman, 60 kg, SCr 1.2. With the 0.85 factor, the cell shows 59.5. Your hand answer from lesson 3 was 41.3.',
            },
            {
              do: 'Find the bug',
              ask: 'Why did the first case pass and the second fail?',
              replies: ['Without brackets it multiplies by SCr; with SCr 1.0 that changes nothing', 'The woman’s weight was entered wrong', 'Spreadsheets round differently'],
              right: 0,
              why: 'The formula is (140 − age) × weight ÷ 72 × SCr. When SCr is 1 that equals the right answer by luck. Any other SCr exposes it.',
            },
            {
              do: 'Fix and rerun both cases',
              see: 'You add brackets: /(72*B4). The man still shows 88.9, and the woman now shows 41.3. Both pass.',
            },
          ],
          record: 'In your own words: what did this bug teach you about choosing test cases?',
          after: 'One test case can pass by luck. Choose cases that make each part of a formula matter.',
        },
      },
      { say: 'Now the half-life tab. Put the first level in B2, the second in B3, their times in hours in B4 and B5.' },
      {
        say: 'Here is where lesson 5’s warning comes back. In spreadsheets, LOG is base 10. You want LN.',
        board: {
          title: 'The half-life tab',
          lines: [
            'k:  =LN(B2/B3)/(B5-B4)',
            't½:  =LN(2)/B6        (B6 holds k)',
            'Level at time t:  =B7*EXP(-B6*B8)',
            'Never LOG: it is base 10 in Sheets and Excel',
          ],
        },
      },
      {
        check: {
          ask: 'Your half-life tab gives 6.9 hours for a test case whose hand answer is 3 hours. What do you check first?',
          replies: ['Whether the formula uses LOG instead of LN', 'Whether the sheet is saved', 'The font size', 'Whether the times are in bold'],
          right: 0,
          why: 'LOG gives a k about 2.3 times too small, so a half-life about 2.3 times too long: 3 × 2.3 ≈ 6.9. That is exactly the base-10 slip.',
        },
      },
      {
        say: 'Then the regimen and infusion tabs. These are lesson 6 and lesson 8, typed in.',
        board: {
          title: 'Regimen and infusion tabs',
          lines: [
            'Maintenance:  =Css*CL*tau/(F*S)',
            'Loading:  =Css*Vd/(F*S)',
            'Rate (mL/h):  =dose*kg*60/1000/conc',
            'Use cell names or clear labels next to each input',
          ],
        },
      },
      { say: 'Sheets and Excel both let you name a cell, so a formula can say CL instead of B3. Named cells make formulas easier to check.' },
      { say: 'In the infusion tab, keep the 60 and the 1,000 visible in the formula, not hidden in one mystery number. Then anyone can see the unit steps.' },
      { say: 'Work tab by tab. After each formula, type in a test case and compare. Do not build all four tabs and test at the end; you will not find the bug.' },
      {
        check: {
          ask: 'You finish all four tabs and only then test. Three cases fail. What is the main cost of testing so late?',
          replies: ['It is harder to tell which formula, or which part, is wrong', 'Spreadsheets cannot be fixed later', 'Tests only work on new sheets', 'Nothing; it is the same'],
          right: 0,
          why: 'Testing each formula as it goes in tells you exactly where a bug is. Testing at the end leaves many places it could be hiding.',
        },
      },
      {
        note: {
          prompt: 'List the four spreadsheet traps you will watch for while you build.',
          example: 'Brackets around the whole bottom line. LN not LOG. The right cell in each formula. Units: mcg to mg, minutes to hours.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: type each formula, test it at once with a case that makes every part matter, and use LN, never LOG.' },
    ],
    recap: [
      'Kidney tab: IBW =IF(sex="M",50,45.5)+2.3*(inches−60); CrCl with brackets around 72*SCr.',
      'Half-life tab: k =LN(C1/C2)/(t2−t1); t½ =LN(2)/k; a level at t =C0*EXP(−k*t). LOG is base 10.',
      'Regimen and infusion tabs follow lessons 6 and 8; named cells make formulas easier to check.',
      'Test each formula as soon as it is in, with a case that makes every part of it matter.',
    ],
    words: [
      { term: 'cell reference', means: 'a cell’s address, such as B3, used in a formula' },
      { term: 'named cell', means: 'a cell given a name, such as CL, to use in formulas' },
      { term: 'order of operations', means: 'the order a formula is worked: brackets, then × and ÷ left to right, then + and −' },
      { term: 'LN', means: 'the spreadsheet function for the natural log' },
      { term: 'EXP', means: 'the spreadsheet function for e raised to a power' },
    ],
    homework: {
      deed: 'Build all four tabs and pass at least one test case on each',
      how: '1. Open the workbook you made last time. 2. Type the formulas for each tab yourself, with brackets and LN. 3. After each formula, enter a hand-worked test case and compare. 4. Mark each case pass or fail in a column beside it. 5. Save it. Made-up patients only.',
      link: 'https://support.google.com/docs/answer/46977',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phar302-15',
    title: 'Project, step 3: test it and make it safer',
    minutes: 14,
    goals: [
      'Run every test case and add an automatic pass or fail check',
      'Add input limits and warnings that stop impossible numbers',
      'Have another person use it and fix what confuses them',
    ],
    steps: [
      {
        say: 'Welcome back. Your workbook works on your test cases. Today you try to break it, then make it harder to misuse. That is how real tools are made.',
        board: {
          title: 'PHAR 302 · Lesson 15: Check and improve',
          lines: [
            'Run every test case, automatically',
            'Edge cases: blanks, zeros, wrong units',
            'Input limits and warnings',
            'A second person tries it',
          ],
        },
      },
      { say: 'First, let the sheet judge itself. Beside each test case, add a cell that compares the result with the hand answer.' },
      {
        say: 'A small tolerance allows for rounding. Then one glance shows whether everything passes.',
        board: {
          title: 'An automatic check',
          lines: [
            'Expected (hand) in D2, result in E2',
            'Check:  =IF(ABS(E2-D2)<=0.1,"PASS","FAIL")',
            'Conditional formatting: FAIL turns red',
            'Rerun all checks after any change',
          ],
        },
      },
      {
        solve: {
          title: 'A new test case for the half-life tab',
          prompt: 'Add a test case: 30 mg/L at 2 hours and 7.5 mg/L at 8 hours. What k, in h⁻¹, should the sheet show? Three decimal places.',
          answer: 0.231,
          tolerance: 0.002,
          unit: 'per hour',
          hints: [
            '30 ÷ 7.5 = 4, and the time between is 8 − 2 = 6 hours.',
            'ln 4 ÷ 6 = 1.386 ÷ 6 = ?',
          ],
          solution: 'k = ln(30 ÷ 7.5) ÷ (8 − 2) = ln 4 ÷ 6 = 1.386 ÷ 6 ≈ 0.231 h⁻¹. Two halvings in 6 hours: t½ = 3 h. Same k as lesson 5, from different numbers.',
          after: 'A different input with a known answer. Good test suites have many such cases.',
        },
      },
      { say: 'Next, edge cases: inputs at the border of sense. What does your sheet do with a blank weight, an SCr of zero, or the same two levels?' },
      { say: 'A blank or zero SCr makes Cockcroft–Gault divide by zero, and the cell shows #DIV/0!.' },
      { say: 'That is better than a wrong number. A clear message, such as “Enter SCr in mg/dL”, is better still.' },
      {
        say: 'Spreadsheets have data validation: a rule on an input cell that rejects values outside a range. Use it as a fence against slips.',
        board: {
          title: 'Fences on the inputs',
          lines: [
            'Weight: 30 to 300 kg; reject anything else',
            'SCr: 0.2 to 15 mg/dL; a value like 97 means µmol/L',
            'Age: 18 to 110 (Cockcroft–Gault is for adults)',
            'Message: =IF(B4="","Enter SCr", …your formula…)',
          ],
        },
      },
      {
        check: {
          ask: 'Someone types 97 into the SCr cell. Your validation allows 0.2 to 15. What does the fence protect them from?',
          replies: ['A µmol/L value used as mg/dL, which would give a CrCl near zero', 'Typing too fast', 'A weight in pounds', 'A wrong age'],
          right: 0,
          why: 'Lesson 7’s trap: 97 µmol/L is about 1.1 mg/dL. No adult has an SCr of 97 mg/dL, so the fence rejects it and asks again.',
        },
      },
      { say: 'Some hospitals round a very low SCr up for frail older patients before using Cockcroft–Gault. Others do not.' },
      {
        say: 'Practice differs there, so do not hide a choice inside a formula. Write your choices down where a user can see them.',
        board: {
          title: 'Choices to show, not hide',
          lines: [
            'Which weight: actual, ideal or adjusted, and when',
            'Whether a low SCr is rounded up',
            'Tolerance used in the PASS check',
            'Which equation: Cockcroft–Gault, not eGFR',
          ],
        },
      },
      { say: 'Then compare against an outside source. A trusted online calculator, such as MDCalc’s Cockcroft–Gault page, should agree with your sheet.' },
      {
        check: {
          ask: 'Your sheet and MDCalc disagree on a CrCl by about 15%. What is the most likely cause to check first?',
          replies: ['A different weight or the 0.85 factor used in one of them', 'MDCalc is broken', 'Your computer is slow', 'Spreadsheets cannot multiply'],
          right: 0,
          why: 'A 15% gap matches the 0.85 factor for women, and other gaps often come from actual vs ideal weight. Match the inputs first, then compare the formulas.',
        },
      },
      { say: 'Last, a second person. Hand your sheet to someone who has not seen it. Give no help. Watch where they hesitate, and write it down.' },
      {
        lab: {
          title: 'Watching someone use your sheet',
          at: 0,
          intro: 'Come to the demonstration table. Odessa will play a first-time user of your workbook. Watch her, and do not help.',
          steps: [
            {
              do: 'Hand her the infusion tab',
              see: 'She types 154 into the weight cell. Your validation accepts it, since 154 is under 300. Then she says, “The chart said 154 pounds.”',
            },
            {
              do: 'Find the weakness',
              ask: 'What went wrong, and what is the fix?',
              replies: ['The header did not make kilograms obvious; label it and add a pounds converter', 'She should know better', 'Remove the weight cell'],
              right: 0,
              why: 'A 154 kg patient is possible, so validation cannot catch it. A clear “Weight (kg)” header and a pounds-to-kg helper beside it make the slip less likely.',
            },
            {
              do: 'Watch the kidney tab',
              see: 'She enters everything but leaves sex blank. The CrCl cell quietly uses the male formula, with no warning.',
            },
            {
              do: 'Judge it',
              ask: 'What should the sheet do with a blank sex cell?',
              replies: ['Show “Enter M or F” instead of a number', 'Assume male', 'Assume female'],
              right: 0,
              why: 'A silent default is a hidden guess. A sheet should refuse to give a number until every input it needs is there.',
            },
          ],
          record: 'In your own words: what did watching someone else teach you that your own tests could not?',
          after: 'You know what your headers mean. A new user does not. Their confusion is your next fix.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an error message better than a quiet default when an input is missing?',
          look: ['silent', 'guess', 'wrong', 'number'],
          model: 'A quiet default gives a number that looks right but is built on a guess, so nobody knows to question it. An error message stops the user and makes them supply the missing fact.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: let the sheet test itself, fence the inputs, refuse to guess, and watch a stranger use it.' },
    ],
    recap: [
      'An automatic check, =IF(ABS(result−expected)<=0.1,"PASS","FAIL"), reruns every test case after any change.',
      'Edge cases: blanks, zeros and impossible values; data validation fences each input to a sensible range.',
      'A sheet should show a clear message, not a silent default, when an input is missing.',
      'Compare with a trusted calculator, and watch another person use it without help.',
    ],
    words: [
      { term: 'edge case', means: 'an input at the limit of what makes sense, used to test a tool' },
      { term: 'data validation', means: 'a spreadsheet rule that rejects inputs outside a set range' },
      { term: 'conditional formatting', means: 'a rule that colors a cell by its value' },
      { term: 'usability test', means: 'watching a new user try a tool without help, to see where they get stuck' },
      { term: 'test suite', means: 'the full set of test cases for a tool' },
    ],
    homework: {
      deed: 'Add PASS/FAIL checks, input fences, and watch one person use it',
      how: '1. Add a PASS/FAIL cell beside every test case and make FAIL turn red. 2. Add data validation to the weight, age and SCr cells, and a message for blank inputs. 3. Compare two CrCl answers with MDCalc’s Cockcroft–Gault page. 4. Ask a friend or relative to work one made-up case on your sheet without help; write down where they got stuck and fix it. 5. Save it.',
      link: 'https://www.mdcalc.com/calc/43/creatinine-clearance-cockcroft-gault-equation',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phar302-16',
    title: 'Project, step 4: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the workbook with an About tab, sources and a test record',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in pharmacokinetics',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson. Your workbook works and is tested. Today you finish it so others can trust it, and learn to talk about it.',
        board: {
          title: 'PHAR 302 · Lesson 16: Finish and show',
          lines: [
            'An About tab: purpose, formulas, sources, limits',
            'A clean copy to share',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'A tool nobody can understand is a tool nobody can check. The About tab is where you explain it, in plain words.' },
      {
        say: 'Here is what the About tab holds. It is short, and it is honest about what the sheet cannot do.',
        board: {
          title: 'The About tab',
          lines: [
            'Purpose: a study tool for PK calculations',
            'Formulas used, with their sources',
            'Test record: how many cases, all passing, the date',
            'Limits: adults, one compartment, not for patient care',
            'Version and date',
          ],
        },
      },
      { say: 'Name your sources: the Cockcroft–Gault paper from 1976, the Devine weight formula, and a textbook such as Winter’s Basic Clinical Pharmacokinetics.' },
      { say: 'Limits matter. Cockcroft–Gault is for adults. Phenytoin is non-linear, so the simple regimen tab does not apply to it. Say so.' },
      {
        check: {
          ask: 'Which limit belongs on your About tab?',
          replies: ['The regimen tab assumes linear kinetics, so it does not apply to phenytoin', 'The sheet uses a nice font', 'It was hard to build', 'It is always right'],
          right: 0,
          why: 'Lesson 4 showed that phenytoin’s clearance falls as the dose rises. A limit like this tells a reader exactly where the tool stops being true.',
        },
      },
      { say: 'Then make a clean copy to share. In Google Sheets, share a view-only link, or download a PDF of each tab. Keep your working copy separate.' },
      {
        say: 'Now, how to talk about it. On a résumé, one line says what you built, with what, and how you know it works.',
        board: {
          title: 'On a résumé',
          lines: [
            'Built a pharmacokinetic dosing workbook in Google Sheets',
            'Kidney function, half-life, regimens and infusion rates',
            'Verified against 12 hand-worked test cases',
            'Added input checks after user testing',
          ],
        },
      },
      { say: 'In an interview, tell one story: a bug you found, how you found it, and what you changed. The missing brackets around 72 × SCr are a good one.' },
      { say: 'That story shows the habit employers want most in anyone who handles doses: you check your own work, and you know how errors hide.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a mistake you caught.” Which answer is strongest?',
          replies: ['A formula passed with SCr 1.0 but failed at 1.2; I found missing brackets and added tests', 'I never make mistakes', 'The spreadsheet had some bugs', 'I asked someone else to check it all'],
          right: 0,
          why: 'It is specific, shows how you found the error, and what you changed so it cannot return. Interviewers listen for that shape: situation, action, result.',
        },
      },
      {
        say: 'What next? It depends on where you are going. Here are real next steps, from this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'PHAR 304: practice and patient safety',
            'A clinical PK textbook: Winter’s, or Bauer’s',
            'Two-compartment and Bayesian models',
            'R or Python for pharmacometrics',
            'Pharmacists: residency, then BCPS certification',
          ],
        },
      },
      { say: 'Pharmacometrics is a real and growing career: people who model drug levels to choose doses in drug trials, at drug companies and at the FDA.' },
      {
        code: {
          title: 'Your project lines',
          kind: 'write',
          prompt: 'In 50 to 110 words, write a résumé line for your workbook, then a short interview answer about one error you caught and how.',
          starter: 'I made a spreadsheet.',
          tests: [
            { name: 'About 50 to 110 words', words: [50, 110] },
            { name: 'Names the tool you built', uses: 'workbook|spreadsheet|sheets|excel', flags: 'i' },
            { name: 'Names what it calculates', uses: 'half-life|clearance|crcl|cockcroft|infusion|dos', flags: 'i' },
            { name: 'Says how it was verified', uses: 'test|verified|checked', flags: 'i' },
            { name: 'Gives a number', uses: '\\d', flags: 'i' },
            { name: 'Tells an error you caught', uses: 'bug|error|mistake|wrong|fail', flags: 'i' },
            { name: 'Says what you changed', uses: 'fixed|added|changed|corrected', flags: 'i' },
          ],
          hints: [
            'Résumé line: what you built, in what program, what it calculates, and how many test cases it passed.',
            'Interview answer: one specific error, the test that exposed it, and what you fixed or added.',
          ],
          solution: 'Résumé: Built a pharmacokinetic dosing workbook in Google Sheets for kidney function, half-life, dosing regimens and infusion rates, verified against 12 hand-worked test cases. Interview: My Cockcroft–Gault formula passed its first test, but that patient had a creatinine of 1.0. A second case at 1.2 failed, because missing brackets made it multiply by creatinine instead of dividing. I fixed the brackets and added test cases that make every part of each formula matter.',
          review: 'A résumé line with the tool, what it calculates and a count of test cases; then one specific error, how it was found, and the fix.',
          after: 'That is a project you can show, and a story you can tell. Both are true, and both are yours.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the most important habit this class has taught you about doses?',
          look: ['units', 'check', 'estimate', 'test'],
          model: 'Never trust a dose number until I have checked it: units on every number, an estimate first, a second method or a test case, and a look at whether the answer makes sense for the patient.',
        },
      },
      { pause: PAUSE },
      { say: 'That is PHAR 302. Absorb, spread, change, clear, check, and now build. A person who can do these sums, and check them, keeps patients safe.' },
    ],
    recap: [
      'An About tab gives purpose, formulas with sources, the test record, limits and a version date.',
      'Share a view-only copy or a PDF; keep the working copy separate.',
      'On a résumé: what you built, what it calculates, and how it was verified. In an interview: one error and how you caught it.',
      'Next: PHAR 304, a clinical PK textbook, Bayesian models, and R or Python for pharmacometrics.',
    ],
    words: [
      { term: 'documentation', means: 'the written explanation of what a tool does and how to use it' },
      { term: 'limitations', means: 'the cases where a tool or formula is not valid' },
      { term: 'pharmacometrics', means: 'the science of modeling drug levels and effects to choose doses' },
      { term: 'view-only link', means: 'a shared link that lets others see a file but not change it' },
      { term: 'version', means: 'a dated, numbered state of a file, so changes can be tracked' },
    ],
    homework: {
      deed: 'Finish the workbook, share a view-only copy, and write your project lines',
      how: '1. Add an About tab with purpose, formulas and sources, the test record (how many cases pass, and the date), limits, and a version number. 2. Make a view-only link or a PDF of every tab. 3. Write your résumé line and your interview story. 4. Record a one-minute walk-through of the sheet on your phone or computer. Keep all of it.',
      link: 'https://www.bls.gov/ooh/healthcare/pharmacists.htm',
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
  {
    ask: 'After one dose, a drug level is 24 mg/L at 2 hours and 6 mg/L at 8 hours, both after distribution. What is its half-life?',
    replies: ['6 hours', '1.5 hours', '3 hours', '12 hours'],
    right: 2,
    why: '24 → 12 → 6 is two halvings in 6 hours, so 3 hours each. By formula: k = ln(4) ÷ 6 ≈ 0.231 per hour, and 0.693 ÷ 0.231 = 3 hours.',
  },
  {
    ask: 'You want an average level of 10 mg/L. CL = 4 L/h, the drug is given by mouth every 12 hours, and F = 0.8. What maintenance dose?',
    replies: ['600 mg every 12 hours', '480 mg every 12 hours', '384 mg every 12 hours', '300 mg every 12 hours'],
    right: 0,
    why: 'Dose = Css × CL × τ ÷ F = 10 × 4 × 12 ÷ 0.8 = 480 ÷ 0.8 = 600 mg. Forgetting to divide by F gives 480 mg and a level that is too low.',
  },
  {
    ask: 'A lab report gives serum creatinine as 177 µmol/L. What is it in the mg/dL that Cockcroft–Gault needs?',
    replies: ['177 mg/dL', '17.7 mg/dL', '0.5 mg/dL', 'About 2.0 mg/dL'],
    right: 3,
    why: 'mg/dL = µmol/L ÷ 88.4, so 177 ÷ 88.4 ≈ 2.0 mg/dL. Using 177 as if it were mg/dL would make the clearance look close to zero.',
  },
  {
    ask: 'An order is 5 mcg/kg/min for a 60 kg patient. The bag holds 1.6 mg/mL. What pump rate?',
    replies: ['18 mL/h', '11.25 mL/h', '112.5 mL/h', '1.125 mL/h'],
    right: 1,
    why: '5 × 60 = 300 mcg/min; × 60 = 18,000 mcg/h = 18 mg/h. 18 ÷ 1.6 = 11.25 mL/h. The other answers are tenfold slips, or mg/h mistaken for mL/h.',
  },
  {
    ask: 'A patient gets vancomycin 1,000 mg every 12 hours, and his estimated clearance is 4 L/h. What is his AUC24, and how does it compare with the usual target?',
    replies: ['250 mg·h/L, too low', '1,000 mg·h/L, too high', '500 mg·h/L, inside the 400–600 target', '125 mg·h/L, far too low'],
    right: 2,
    why: 'AUC24 = daily dose ÷ CL = 2,000 mg ÷ 4 L/h = 500 mg·h/L, inside the 400–600 target of the 2020 consensus guideline.',
  },
  {
    ask: 'An 80 kg patient is to be treated for a clot with enoxaparin. His CrCl is 22 mL/min. What does the U.S. label recommend?',
    replies: ['80 mg once daily', '80 mg every 12 hours', '40 mg every 12 hours', '160 mg once daily'],
    right: 0,
    why: 'Treatment is 1 mg/kg every 12 hours, but below a CrCl of 30 the label gives 1 mg/kg once daily: 80 mg once a day, watching for bleeding.',
  },
  {
    ask: 'A patient’s lithium level is 0.8 mEq/L. A new drug lowers her lithium clearance by 20%, and the dose stays the same. What steady-state level do you expect?',
    replies: ['0.64 mEq/L', '0.96 mEq/L', '0.8 mEq/L', '1.0 mEq/L'],
    right: 3,
    why: 'Css new = Css old × (CL old ÷ CL new) = 0.8 ÷ 0.8 = 1.0 mEq/L. A 20% fall in clearance raises the level by a quarter, not a fifth.',
  },
  {
    ask: 'A patient’s total phenytoin level is 6 mg/L and his albumin is 2.0 g/dL. What is the corrected level by the Sheiner–Tozer estimate?',
    replies: ['6 mg/L', '12 mg/L', '3 mg/L', '30 mg/L'],
    right: 1,
    why: 'Corrected = 6 ÷ (0.2 × 2.0 + 0.1) = 6 ÷ 0.5 = 12 mg/L, inside the 10–20 range. A measured free level is better when it is available.',
  },
  {
    ask: 'A spreadsheet’s CrCl formula reads =(140-B2)*B3/72*B4. It gives the right answer for a test patient with SCr 1.0. Why is it still wrong?',
    replies: ['It should use LN', 'It is missing the patient’s height', 'It multiplies by SCr instead of dividing; with SCr 1.0 that hides the bug', 'Spreadsheets cannot do this sum'],
    right: 2,
    why: 'Without brackets around 72*B4, the sheet divides by 72 and then multiplies by SCr. With SCr of 1 the two agree by luck; any other value exposes it.',
  },
  {
    ask: 'A relative asks you to check their own dose with the dosing workbook you built in this class. What is the right reply?',
    replies: ['It is a study tool; please ask your pharmacist or doctor to check any dose', 'Sure, give me your numbers', 'Only if the dose looks unusual', 'Yes, if you promise not to tell anyone'],
    right: 0,
    why: 'A student workbook is not a validated clinical tool, and dosing a real person is a licensed professional’s job. Point them kindly to their pharmacist.',
  },
];
