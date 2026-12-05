// BIOC 201 — Laboratory Methods in Biomedical Science. Professor Lakshmi Iyengar, the
// Pre-Med Lab (the Teaching Infirmary, Heartsease). Safety and the notebook, solutions
// and pipetting, the microscope, the spectrophotometer and the gel, and honest data.
// Stations: 0 the demonstration table (the safety walk-through, the pipette and the
// balance), 1 the microscopes (Tomasz: a blood smear), 2 the centrifuge (a hematocrit).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bioc201-1',
    title: 'Lab safety and the notebook',
    minutes: 12,
    goals: [
      'Choose the right protective gear and know the first response to a spill or splash',
      "Find what you need on a chemical's safety data sheet",
      'Write a notebook entry that another person could repeat',
    ],
    steps: [
      {
        say: "Welcome to the Pre-Med Lab. I'm Professor Iyengar. Before we touch a single tube, we talk about not getting hurt.",
        board: {
          title: 'BIOC 201 · Lesson 1: Safety and the notebook',
          lines: [
            'Protect yourself and your samples',
            'Know the hazard before you open the bottle',
            'First response: eyewash, wash, tell someone',
            'Write it down as it happens',
          ],
        },
      },
      { say: 'I work in a research lab and in a clinic. In both, the people who are good at the work are the careful ones, never the hurried ones.' },
      {
        say: 'Start with what you wear. This is the minimum for almost any wet lab, and it is not optional.',
        board: {
          title: 'Protective gear',
          lines: [
            'Splash goggles on your eyes (not just glasses)',
            'Lab coat, buttoned, with long sleeves',
            'Gloves for the task (nitrile is common), changed when soiled',
            'Long pants and closed-toe shoes',
            'Hair tied back; no food or drink at the bench',
          ],
        },
      },
      { say: 'Gloves protect you and your sample. But a glove that touched a tube, then your phone or a doorknob, spreads what it touched. Take them off first.' },
      {
        say: 'Labs have several kinds of hazard. Learn to name them, because each one has its own rule.',
        board: {
          title: 'Kinds of hazard',
          lines: [
            'Chemical: acids, solvents, toxins (read the SDS)',
            'Biological: blood, cultures, cells (biosafety level)',
            'Physical: sharps, broken glass, heat, spinning rotors',
            'Fire and electrical: flammables, wet hands near outlets',
          ],
        },
      },
      { say: 'Biological labs are ranked by biosafety level. Level 1 is for agents that do not usually make healthy adults ill. Level 2 is for moderate hazards.' },
      { say: 'Human blood and body fluids are handled at level 2. Treat every sample as if it could carry an infection, because you cannot see which ones do.' },
      { say: 'One chemical rule you will use for life: when you dilute a strong acid, add the acid slowly to the water. Never pour water into concentrated acid.' },
      {
        check: {
          ask: 'You need to dilute concentrated sulfuric acid with water. What is the safe way?',
          replies: [
            'Pour the water into the acid quickly so it mixes',
            'Add the acid slowly to the water, stirring',
            'Mix them in a sealed bottle so nothing splashes',
          ],
          right: 1,
          why: 'Diluting a strong acid gives off a lot of heat. Acid added slowly to a large amount of water spreads the heat. Water on concentrated acid can boil and spit it out.',
        },
      },
      {
        say: 'Every chemical comes with a safety data sheet, an SDS. It has sixteen numbered sections, and the order is the same for every product.',
        board: {
          title: 'Reading a safety data sheet',
          lines: [
            'Section 2: hazards, signal word, pictograms',
            'Section 4: first-aid measures',
            'Section 7: handling and storage',
            'Section 8: exposure controls and protective gear',
            'Section 13: disposal',
          ],
        },
      },
      { say: 'The bottle label is the short version: a signal word, Warning or Danger, and pictograms like a flame or a skull. The SDS gives the rest.' },
      {
        check: {
          ask: 'A bottle of solvent breaks and splashes a colleague. Which SDS section tells you the first-aid steps?',
          replies: ['Section 13, disposal', 'Section 4, first-aid measures', 'Section 7, handling and storage'],
          right: 1,
          why: 'Section 4 is first aid. Section 13 is how to throw the chemical away and section 7 is how to store it. Read section 4 before you need it.',
        },
      },
      {
        lab: {
          title: 'The safety walk-through',
          at: 0,
          intro: 'Come over to the demonstration table. We will gear up and walk through what to do when something goes wrong.',
          steps: [
            {
              do: 'Put your protective gear on',
              see: 'Coat first, then goggles, then gloves last, pulled over the cuffs. To leave, you take the gloves off first, turning them inside out as you go.',
            },
            {
              do: 'Read the label on the ethanol bottle',
              ask: 'The 70% ethanol bottle shows a flame pictogram and the word Danger. Where does it go when you finish?',
              replies: ['Back on the open shelf by the burner', 'Into the flammables cabinet', 'Into a drawer with the acids'],
              right: 1,
              why: 'A flame means flammable. It belongs in a flammables cabinet, away from heat and away from oxidizers and strong acids.',
            },
            {
              do: 'Walk to the eyewash station',
              ask: 'A splash gets in someone’s eye. How long do you flush at the eyewash?',
              replies: ['About 15 seconds', 'About 1 minute', 'At least 15 minutes'],
              right: 2,
              why: 'The standard is at least 15 minutes, holding the eyelids open, then seek medical care. Seconds are not enough to wash a chemical out.',
            },
            {
              do: 'Open the waste bins',
              ask: 'You used a pipette tip on a blood sample. Which bin does it go in?',
              replies: ['Regular trash', 'Down the sink', 'The biohazard waste'],
              right: 2,
              why: 'Anything that touched human blood goes in the biohazard waste. Needles and blades go in the rigid sharps container instead, never in a bag.',
            },
            {
              do: 'Wipe a small spill of water on the bench',
              see: 'Small spills are cleaned right away with the right absorbent. A large or unknown spill: tell people, keep clear, and get help instead of cleaning it up yourself.',
            },
          ],
          record: 'In your own words: what are the first three things you do if a chemical splashes on your arm?',
          after: 'None of this is hard. It only works if it is automatic, so practice it until it is.',
        },
      },
      { say: 'Now the notebook. A lab notebook is the record of what you did and what happened. Its job is to let someone, including you in a year, repeat the work.' },
      {
        say: 'The rules are simple, and they are the same in a university lab, a hospital lab and a biotech company.',
        board: {
          title: 'Notebook rules',
          lines: [
            'Bound, numbered pages (or an electronic notebook)',
            'Date every entry; write in ink',
            'Never erase: one line through a mistake, initial it',
            'Write it when it happens, not from memory later',
            'Units, lot numbers and instrument names every time',
          ],
        },
      },
      {
        say: 'A good entry has the same parts every time, so anyone can find what they need.',
        board: {
          title: 'Parts of an entry',
          lines: [
            'Title and date',
            'Purpose: what question are you asking?',
            'Materials, with amounts and lot numbers',
            'Procedure, and every change from the plan',
            'Raw data, observations, then your conclusion',
          ],
        },
      },
      { say: 'Write what happened, not what should have happened. A strange result stays in. Erasing or inventing data is misconduct, and it ends careers.' },
      {
        check: {
          ask: 'You wrote 5.2 mL, but you really measured 5.0 mL. What do you do?',
          replies: [
            'Rip the page out and rewrite it cleanly',
            'Scratch it out thoroughly and write 5.0',
            'Draw one line through 5.2, write 5.0 beside it, and initial and date',
          ],
          right: 2,
          why: 'One line leaves the old number readable, so nothing is hidden. The initials and date say who changed it and when. Erasing or tearing out pages looks like hiding data.',
        },
      },
      {
        note: {
          prompt: 'Write a short notebook entry for an everyday "experiment", like making a cup of tea: purpose, materials with amounts, steps, and one observation.',
          example: 'Purpose: does stirring change how fast sugar dissolves? Materials: 5 g sugar, 100 mL tap water at 20 °C...',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: protect yourself, know the hazard before you open the bottle, and write it down as it happens.' },
    ],
    recap: [
      'Goggles, a buttoned coat, gloves and closed shoes are the minimum. Take gloves off before touching phones and doorknobs.',
      'Read the label and the SDS: hazards in section 2, first aid in section 4. Acid goes into water, never water into acid.',
      'Eyes and skin get at least 15 minutes of flushing. Blood-contaminated waste goes in the biohazard bin, sharps in the sharps box.',
      'A notebook is dated, in ink, never erased, written as it happens, and complete enough for someone to repeat the work.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: a sixteen-section sheet on a chemical’s hazards, first aid, storage and disposal' },
      { term: 'biosafety level', means: 'a rank (1 to 4) for how carefully a biological agent must be contained' },
      { term: 'PPE', means: 'personal protective equipment: goggles, coat, gloves and the like' },
      { term: 'sharps', means: 'needles, blades and glass that can cut or stab; disposed of in a rigid container' },
      { term: 'raw data', means: 'the measurements as you first recorded them, before any calculation' },
      { term: 'reproducibility', means: 'the ability of someone else to repeat your work and get the same result' },
    ],
    homework: {
      deed: 'Look up a household SDS and write one proper notebook entry',
      how: 'Search for the safety data sheet of a cleaner at home, such as bleach, and find its hazards in section 2 and first aid in section 4. Then run a small test: does sugar dissolve faster in hot or cold tap water? Write a dated entry with purpose, amounts, temperatures, times and observations.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bioc201-2',
    title: 'Solutions, dilutions and pipetting',
    minutes: 14,
    goals: [
      'Calculate how much solid to weigh for a solution of a given molarity',
      'Use C₁V₁ = C₂V₂ and serial dilutions to make a weaker solution',
      'Choose a micropipette and use it so the volume is accurate',
    ],
    steps: [
      {
        say: 'Almost every experiment starts the same way: someone makes a solution at the right strength. Get that wrong and everything after it is wrong too.',
        board: {
          title: 'BIOC 201 · Lesson 2: Solutions and pipetting',
          lines: [
            'Concentration: how much solute in how much solution',
            'Making a solution from a solid',
            'Diluting a stock: C₁V₁ = C₂V₂',
            'Pipetting small volumes accurately',
          ],
        },
      },
      {
        say: 'Concentration is the amount of solute in a given amount of solution. Labs use several units, and you must be able to switch between them.',
        board: {
          title: 'Ways to say concentration',
          lines: [
            'Molarity M = moles of solute per liter of solution',
            '1 mM = 0.001 M · 1 µM = 0.000001 M',
            'mass per volume: mg/mL, µg/mL',
            'percent w/v = grams per 100 mL (0.9% = 9 g per liter)',
          ],
        },
      },
      {
        say: 'Here is how you make a solution from a solid. Say you need 500 mL of 0.15 M sodium chloride, molar mass 58.44 g/mol.',
        board: {
          title: 'Worked example: 500 mL of 0.15 M NaCl',
          lines: [
            'moles needed = M × L = 0.15 × 0.500 = 0.075 mol',
            'grams = moles × molar mass',
            '0.075 mol × 58.44 g/mol = 4.383 g',
            'Weigh 4.38 g, dissolve, fill to 500 mL',
          ],
        },
      },
      { say: 'Notice that this is close to the saline in an IV bag, which is 0.9 percent, or 9 grams per liter. That works out to about 0.154 molar.' },
      { say: 'The procedure matters as much as the math. Dissolve the solid in less water than the final volume, pour into a volumetric flask, fill to the line.' },
      {
        check: {
          ask: 'A student weighs the right amount of salt and adds it to 500 mL of water in a beaker. What went wrong?',
          replies: [
            'The final volume is more than 500 mL, so the solution is too weak',
            'Nothing; 500 mL of water makes a 500 mL solution',
            'The salt should have been added to the flask first, dry',
          ],
          right: 0,
          why: 'The dissolved solute takes up room, so the total is a bit over 500 mL. Molarity is per liter of solution, not per liter of water. Fill up to the line to hit exactly 500.',
        },
      },
      {
        solve: {
          title: 'Weighing out glucose',
          prompt: 'You need 250 mL of 0.40 M glucose. Glucose has a molar mass of 180.16 g/mol. How many grams do you weigh out?',
          answer: 18.02,
          tolerance: 0.1,
          unit: 'g',
          hints: [
            'Moles first: M × L. Remember 250 mL is 0.250 L.',
            '0.40 × 0.250 = 0.100 mol. Now multiply by the molar mass, 180.16.',
          ],
          solution: '250 mL = 0.250 L. Moles = 0.40 mol/L × 0.250 L = 0.100 mol. Grams = 0.100 mol × 180.16 g/mol = 18.02 g. Dissolve, then fill to 250 mL.',
          after: 'That is the whole method. Moles from concentration and volume, then grams from the molar mass.',
        },
      },
      {
        say: 'Often you start from a concentrated stock and dilute it. The amount of solute does not change, only the volume does.',
        board: {
          title: 'Dilution: C₁V₁ = C₂V₂',
          lines: [
            'C₁, V₁ = the stock you start with',
            'C₂, V₂ = the diluted solution you want',
            'Example: 200 mL of 0.25 M from a 5 M stock',
            'V₁ = (0.25 × 200) ÷ 5 = 10 mL of stock',
            'Add stock to a flask, then water up to 200 mL',
          ],
        },
      },
      { say: 'Units only have to match on each side: mL with mL, M with M. Watch for one side in millimolar and the other in molar.' },
      { say: 'A common slip is to add the stock to a full volume of water. Add the stock first, then water up to the final volume, and mix.' },
      {
        solve: {
          title: 'Making a buffer',
          prompt: 'You have a 1 M stock of a buffer. How many mL of stock do you need to make 50 mL of a 20 mM solution?',
          answer: 1,
          unit: 'mL',
          hints: [
            'Make the units match: 1 M is 1000 mM.',
            'V₁ = (C₂ × V₂) ÷ C₁ = (20 × 50) ÷ 1000.',
          ],
          solution: 'C₁ = 1000 mM, C₂ = 20 mM, V₂ = 50 mL. V₁ = (20 × 50) ÷ 1000 = 1.0 mL of stock, then water to 50 mL total.',
          after: 'One milliliter, which you will pipette. Which brings us to the pipette.',
        },
      },
      {
        say: 'For big dilutions, do it in steps. A serial dilution takes a fixed amount of each tube into the next, so the factors multiply.',
        board: {
          title: 'Serial dilution, 1:10 steps',
          lines: [
            '1 mL sample + 9 mL diluent = 1:10 (factor 10)',
            'Take 1 mL of that into 9 mL more: now 1:100',
            'Then 1:1,000, and so on (10⁻¹, 10⁻², 10⁻³)',
            'Stock 8 × 10⁶ per mL → after three steps: 8 × 10³ per mL',
          ],
        },
      },
      {
        check: {
          ask: 'A culture has 4 × 10⁸ cells per mL. You make three 1:10 serial dilutions. How many cells per mL in the third tube?',
          replies: ['4 × 10⁷', '4 × 10⁵', '4 × 10⁶', '1.2 × 10⁹'],
          right: 1,
          why: 'Each step divides by 10, so three steps divide by 1,000. 4 × 10⁸ ÷ 10³ = 4 × 10⁵ cells per mL.',
        },
      },
      { say: 'The glassware matters too. A beaker is for mixing and is only roughly marked. A volumetric flask or a graduated cylinder is for measuring.' },
      {
        say: 'For small volumes you use a micropipette. Each size has a range, such as 20 to 200 microliters, and works well only inside that range.',
        board: {
          title: 'Using a micropipette',
          lines: [
            'Pick the smallest size whose range holds your volume',
            'Press to the first stop to draw up; release slowly',
            'Press to the second stop to empty the tip fully',
            'Tip a few mm under the surface, held straight up',
            'New tip for every sample; never lay it down full',
          ],
        },
      },
      {
        lab: {
          title: 'Pipetting by the numbers',
          at: 0,
          intro: 'Come over to the demonstration table. A pipette and a balance. We will check how accurate your hands are.',
          steps: [
            {
              do: 'Choose a pipette for 15 µL',
              ask: 'You have three pipettes: a P1000 (100–1000 µL), a P200 (20–200 µL), a P20 (2–20 µL). Which for 15 µL?',
              replies: ['The P1000', 'The P200', 'The P20'],
              right: 2,
              why: 'The P20 covers 2 to 20 µL, so 15 µL sits well inside its range. Using a larger pipette for a small volume makes the error big relative to what you wanted.',
            },
            {
              do: 'Draw up water slowly with the P200',
              see: 'The plunger stops firmly at the first stop. You dip the tip a few millimeters under, release slowly, and a clean column of water rises with no bubbles.',
            },
            {
              do: 'Spot a bubble in the tip',
              ask: 'There is a bubble in the tip. What do you do?',
              replies: ['Dispense it back and draw again', 'Carry on; bubbles are small', 'Tap the tip against the bench'],
              right: 0,
              why: 'A bubble means the tip holds less liquid than the dial says. Dispense back and draw again with a slower release and the tip well under the surface.',
            },
            {
              do: 'Dispense 100 µL of water onto the balance, ten times',
              ask: 'Water is about 1 g per mL. What should the balance show after ten 100 µL spots?',
              replies: ['About 0.1 g', 'About 1.0 g', 'About 10 g'],
              right: 1,
              why: 'Ten times 100 µL is 1000 µL, which is 1 mL, and 1 mL of water weighs about 1 g. A balance can check a pipette this way.',
            },
            {
              do: 'Read the balance',
              see: 'The balance shows 0.995 g. About half a percent low, which is within what a good pipette allows. Your technique is sound.',
            },
          ],
          record: 'In your own words: why do we weigh water to check a pipette instead of just looking at the liquid?',
          after: 'Many labs run this exact check on a schedule. A pipette that is off is a source of error you never see.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you fill a volumetric flask to the line instead of adding the stated volume of water to the solid?',
          look: ['volume', 'solution', 'solute', 'line'],
          model: 'The dissolved solute takes up room, so the total volume of the solution is more than the water you put in. Concentration is moles per liter of solution, so you dissolve first, then fill up to the line to make exactly that volume.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: weigh, dissolve, fill to the line; dilute with C₁V₁ = C₂V₂; and pipette within the range, slowly, with a fresh tip.' },
    ],
    recap: [
      'Molarity is moles per liter of solution. Moles = M × L, then grams = moles × molar mass.',
      'Dissolve first, then fill to the line of a volumetric flask. The final volume is of the solution, not of the water added.',
      'C₁V₁ = C₂V₂ finds how much stock to use. Match the units on each side.',
      'A serial dilution multiplies the factors. Use the pipette whose range holds your volume, and a fresh tip each time.',
    ],
    words: [
      { term: 'molarity', means: 'moles of solute per liter of solution' },
      { term: 'stock solution', means: 'a concentrated solution you dilute to make working solutions' },
      { term: 'dilution factor', means: 'how many times weaker the diluted solution is than the stock' },
      { term: 'serial dilution', means: 'a chain of dilutions, each made from the one before' },
      { term: 'volumetric flask', means: 'glassware with one line, made to hold an exact volume' },
      { term: 'micropipette', means: 'an adjustable pipette for volumes of microliters to a milliliter' },
    ],
    homework: {
      deed: 'Make a serial dilution at home with food coloring',
      how: 'Line up six clear cups. Put exactly 100 mL of water in cups 2 to 6 and 200 mL of strongly colored water in cup 1. Move 100 mL from cup 1 into cup 2, mix, then 2 to 3, and so on. That is a 1:2 series. Photograph the cups against white paper, write each cup’s dilution factor (1, 2, 4, 8, 16, 32), and note in a dated entry where the color stops being visible.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bioc201-3',
    title: 'Microscopy, spectrophotometry and gels',
    minutes: 14,
    goals: [
      'Focus a compound microscope and work out its magnification and the size of what you see',
      "Use a spectrophotometer's absorbance to find a concentration",
      'Read a DNA gel against its ladder',
    ],
    steps: [
      {
        say: 'Three instruments carry most of biology: the microscope to see, the spectrophotometer to measure, and the gel to separate. Learn each one well.',
        board: {
          title: 'BIOC 201 · Lesson 3: Three instruments',
          lines: [
            'Microscope: see cells, estimate their size',
            'Spectrophotometer: absorbance tells concentration',
            'Gel electrophoresis: sort DNA by size',
            'Each is read against a blank, a standard or a ladder',
          ],
        },
      },
      {
        say: 'A compound microscope has two lenses that multiply: the eyepiece and the objective. Total magnification is their product.',
        board: {
          title: 'The compound microscope',
          lines: [
            'Eyepiece usually 10×; objectives 4×, 10×, 40×, 100×',
            'Total = eyepiece × objective: 10 × 40 = 400×',
            'Always start on the lowest power',
            'Coarse focus only at low power; fine focus at 40×',
            '100× is used only with immersion oil',
          ],
        },
      },
      { say: 'Why low power first? The field of view is wide, so you can find the sample. Then you center what you want and step up one objective at a time.' },
      { say: 'Light microscopes can separate two points about 0.2 micrometers apart, so you can see bacteria and cell parts, but not most viruses.' },
      { say: 'Adjust the light too. The condenser and the diaphragm set contrast: stained cells want bright light; living unstained cells need less.' },
      {
        check: {
          ask: 'Your eyepiece is 10× and you swing in the 40× objective. What is the total magnification?',
          replies: ['40×', '50×', '400×'],
          right: 2,
          why: 'Magnifications multiply: 10 × 40 = 400×. Adding them would not describe two lenses working in series.',
        },
      },
      {
        lab: {
          title: 'A blood smear under the microscope',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz has stained a blood smear. Let us find the cells and measure one.',
          steps: [
            {
              do: 'Put the slide on the stage and use the 4× objective',
              see: 'At low power you see a pinkish haze with tiny dots. The slide is in the light path, but nothing is sharp yet. Bring it into focus with the coarse knob.',
            },
            {
              do: 'Step up to 10×, then 40×, using only the fine focus',
              see: 'Round red cells fill the field, each paler in the center. A few larger cells have deep purple nuclei: white blood cells. The red cells have no nucleus at all.',
            },
            {
              do: 'Choose where to look first on a new slide',
              ask: 'You put on a new slide and see nothing but a blur. Which objective do you begin with?',
              replies: ['The 4× objective', 'The 100× oil objective', 'Whichever is already in place'],
              right: 0,
              why: 'Low power is easy to focus and shows a wide field, so you find the sample first. Starting at high power risks driving the lens into the slide.',
            },
            {
              do: 'Measure a red cell against the field',
              ask: 'At 400× the field is 450 µm across, and 60 red cells in a row cross it. How wide is one cell?',
              replies: ['7.5 µm', '75 µm', '0.75 µm'],
              right: 0,
              why: '450 µm ÷ 60 cells = 7.5 µm each. Real red cells are about 7 to 8 µm, so the estimate agrees.',
            },
            {
              do: 'Switch off the lamp and lower the stage',
              see: 'Lowering the stage and turning the nosepiece back to low power before you remove the slide keeps lens and slide safe. Lenses are cleaned only with lens paper.',
            },
          ],
          record: 'In your own words: how did you work out the size of a cell you could not measure with a ruler?',
          after: 'That is how cell size is measured: a known field and a count. Tomasz does this every day.',
        },
      },
      {
        say: 'A spectrophotometer shines one color of light through a sample and measures how much gets through. A colored or absorbing sample blocks some of it.',
        board: {
          title: 'Absorbance and Beer–Lambert',
          lines: [
            'Transmittance T = light out ÷ light in',
            'Absorbance A = −log₁₀ (T)',
            'T = 10% means A = 1; T = 1% means A = 2',
            'A = ε × l × c: absorbance rises with concentration',
            'Blank first: set A = 0 on the solvent alone',
          ],
        },
      },
      { say: 'Absorbance tracks concentration in a straight line only from roughly 0.1 to 1. Above that, dilute the sample and read it again.' },
      {
        say: 'To find an unknown, you measure standards of known concentration, draw the line, and read your unknown off it. That is a standard curve.',
        board: {
          title: 'A standard curve',
          lines: [
            '0 mg/mL → A 0.00 · 0.1 → 0.15',
            '0.2 mg/mL → 0.30 · 0.4 mg/mL → 0.60',
            'Slope: 1.5 absorbance units per mg/mL',
            'Unknown reads A = 0.45',
            'c = 0.45 ÷ 1.5 = 0.30 mg/mL',
          ],
        },
      },
      {
        check: {
          ask: 'Your sample reads an absorbance of 2.4, far above your standards. What is the best next step?',
          replies: [
            'Report the 2.4 as the result',
            'Dilute the sample and read it again, then correct for the dilution',
            'Change the blank until the number looks lower',
          ],
          right: 1,
          why: 'Above about 1 to 2 the instrument is outside its straight-line range, so 2.4 is unreliable. Dilute, read in range, and multiply back by the dilution factor.',
        },
      },
      {
        say: 'DNA absorbs ultraviolet light at 260 nanometers. For double-stranded DNA, A = 1.0 in a 1 cm cuvette is about 50 micrograms per milliliter.',
      },
      {
        solve: {
          title: 'DNA concentration',
          prompt: 'You dilute a DNA sample 1:50 and read A₂₆₀ = 0.40 in a 1 cm cuvette. Use 1.0 A₂₆₀ = 50 µg/mL. What is the concentration of the original sample, in µg/mL?',
          answer: 1000,
          unit: 'µg/mL',
          accept: ['1 mg/mL', '1mg/mL'],
          hints: [
            'First the diluted tube: 0.40 × 50 µg/mL.',
            '0.40 × 50 = 20 µg/mL in the diluted tube. The original was 50 times stronger.',
          ],
          solution: 'Diluted sample: 0.40 × 50 µg/mL = 20 µg/mL. The dilution was 1:50, so multiply by 50: 20 × 50 = 1000 µg/mL, which is 1.0 mg/mL.',
          after: 'Always multiply back by your dilution. Forgetting that step is among the commonest lab mistakes.',
        },
      },
      {
        say: 'Now the gel. The backbone of DNA is negatively charged, so in an electric field it travels toward the positive electrode through a gel mesh.',
        board: {
          title: 'Agarose gel electrophoresis',
          lines: [
            'Load wells at the negative end; DNA runs toward positive',
            'Smaller fragments move farther, larger stay near the wells',
            'A ladder of known sizes runs alongside',
            'A dye stain shows the bands under the right light',
            'Example: a band between the 1,000 and 1,500 rungs is in between',
          ],
        },
      },
      {
        say: 'To size a band, compare it to the ladder. A band between the 1,000 and 1,500 bp rungs is between those sizes; the nearer a rung, the nearer its size.',
      },
      {
        check: {
          ask: 'On a gel, your sample band has run farther than the ladder’s 500 bp band. What can you say about its size?',
          replies: [
            'It is larger than 500 bp',
            'It is smaller than 500 bp',
            'It is exactly 500 bp',
          ],
          right: 1,
          why: 'Smaller DNA moves through the gel faster and ends up farther from the wells. A band beyond the 500 bp rung is shorter than 500 bp.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you set the spectrophotometer to zero with a blank before you read your samples?',
          look: ['blank', 'solvent', 'absorbs', 'zero'],
          model: 'The buffer or solvent and the cuvette absorb a little light too. The blank holds everything except your substance, so setting it to zero means the reading you get afterward comes only from what you are measuring.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: focus low to high and multiply the lenses, blank and read in range, and size a band against its ladder.' },
    ],
    recap: [
      'Total magnification is eyepiece times objective. Start low, center the sample, and step up one objective at a time.',
      'A cell’s size can be found from the field’s width and how many cells span it.',
      'Absorbance A = −log T and rises with concentration. Blank first; read between about 0.1 and 1; dilute if it is above.',
      'DNA runs toward the positive electrode, smaller pieces faster. Size a band by comparing it to the ladder.',
    ],
    words: [
      { term: 'objective', means: 'one of the lenses on the microscope’s nosepiece, nearest the slide' },
      { term: 'field of view', means: 'the circle of the sample you can see at one time' },
      { term: 'absorbance', means: 'how much light a sample takes in, as −log₁₀ of the fraction that gets through' },
      { term: 'blank', means: 'a sample with everything but the substance measured, used to set zero' },
      { term: 'standard curve', means: 'a line of known concentrations against readings, used to find an unknown' },
      { term: 'ladder', means: 'a mix of DNA pieces of known sizes run beside the sample on a gel' },
      { term: 'base pair (bp)', means: 'the unit for the length of double-stranded DNA' },
    ],
    homework: {
      deed: 'Run a virtual gel and size the bands',
      how: "Open the University of Utah's free Learn.Genetics virtual gel electrophoresis lab and run it. Write down which fragments ran farthest and why. Then write one notebook entry stating, for each of the three instruments today, one question it can answer, and for the spectrophotometer and the gel, the blank or ladder you would run with it.",
      link: 'https://learn.genetics.utah.edu/content/labs/gel/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bioc201-4',
    title: 'Analyzing and reporting data',
    minutes: 14,
    goals: [
      'Calculate a mean, a standard deviation and a percent error',
      'Tell accuracy from precision, and random error from systematic error',
      'Report a result with units, a spread and an honest account of what limits it',
    ],
    steps: [
      {
        say: 'You have run the experiment. Now comes the part that decides whether anyone should believe it: the numbers, and how you tell the story they tell.',
        board: {
          title: 'BIOC 201 · Lesson 4: Data and reporting',
          lines: [
            'Accuracy, precision and error',
            'Mean and standard deviation',
            'Outliers and replicates',
            'Say what the data show, and no more',
          ],
        },
      },
      {
        say: 'Two words that people mix up. Accuracy is how close you are to the true value. Precision is how close your repeats are to one another.',
        board: {
          title: 'Accuracy and precision',
          lines: [
            'Accurate: close to the true value',
            'Precise: repeats agree with each other',
            'Random error: scatter, up and down; averaging helps',
            'Systematic error: always the same push; averaging does not help',
          ],
        },
      },
      { say: 'Every measurement has some error. The aim is to know how big it is and which kind it is, not to pretend it is zero.' },
      { say: 'A scale that always reads 0.5 grams high is very precise and not accurate. You can weigh a hundred times and the average will still be wrong by 0.5.' },
      {
        check: {
          ask: 'A pipette set to 100 µL always delivers about 94 µL, every time, very consistently. What is this?',
          replies: [
            'Good precision, but a systematic error',
            'Poor precision, random error',
            'Good accuracy and good precision',
          ],
          right: 0,
          why: 'The results agree with each other, so precision is good. They are consistently off in one direction, which is systematic error. The pipette needs calibration.',
        },
      },
      { say: 'To see scatter you need replicates. Technical ones repeat a measurement on one sample. Biological ones use independent samples, like different people.' },
      {
        say: 'The standard summary of replicates is the mean and the standard deviation. The SD says how far values typically sit from the mean.',
        board: {
          title: 'Mean and SD, worked',
          lines: [
            'Values: 10.2, 9.8, 10.1, 9.9  → mean = 10.0',
            'Deviations: +0.2, −0.2, +0.1, −0.1',
            'Squares: 0.04 + 0.04 + 0.01 + 0.01 = 0.10',
            'Sample SD = √(0.10 ÷ (n − 1)) = √0.0333 = 0.18',
            'Report: 10.0 ± 0.2 (SD), n = 4',
          ],
        },
      },
      { say: 'We divide by n minus one, not n, for a sample, because the mean came from the same data. A spreadsheet does it for you.' },
      {
        solve: {
          title: 'Standard deviation of four replicates',
          prompt: 'Four replicate readings of a concentration are 4.8, 5.1, 5.0 and 5.1 mM. What is the sample standard deviation (n − 1)? Give two decimals.',
          answer: 0.14,
          tolerance: 0.01,
          unit: 'mM',
          hints: [
            'Mean first: (4.8 + 5.1 + 5.0 + 5.1) ÷ 4. Then each value’s deviation from it.',
            'Mean 5.0. Deviations: −0.2, +0.1, 0, +0.1. Squares add to 0.06. Divide by 3, then take the square root.',
          ],
          solution: 'Mean = 20.0 ÷ 4 = 5.0. Squared deviations: 0.04 + 0.01 + 0 + 0.01 = 0.06. Variance = 0.06 ÷ 3 = 0.02. SD = √0.02 = 0.14 mM.',
          after: 'Report it as 5.0 ± 0.14 mM (SD, n = 4).',
        },
      },
      {
        say: 'To judge a method against a known value, use percent error: the gap between your result and the accepted value, as a percent of the accepted value.',
        board: {
          title: 'Percent error',
          lines: [
            '% error = |measured − accepted| ÷ accepted × 100',
            'Pipette set to 50 µL delivers 48 µL on average',
            '|48 − 50| ÷ 50 × 100 = 4%',
          ],
        },
      },
      {
        solve: {
          title: 'Percent error of a pipette',
          prompt: 'A pipette is set to 200 µL. Weighing water shows it delivers an average of 194 µL. What is the percent error?',
          answer: 3,
          unit: '%',
          hints: [
            'Subtract: how far off is 194 from 200?',
            'The gap is 6 µL. Divide by the accepted 200, then multiply by 100.',
          ],
          solution: '|194 − 200| = 6 µL. 6 ÷ 200 = 0.03. Times 100 is 3%.',
          after: 'Three percent is too high for a good pipette. It should be recalibrated.',
        },
      },
      {
        lab: {
          title: 'Reading a hematocrit',
          at: 2,
          intro: 'Come over to the centrifuge. We will spin a blood sample and take a measurement, with a repeat, the way a lab does.',
          steps: [
            {
              do: 'Fill a capillary tube and seal one end with clay',
              see: 'Blood climbs into the thin glass tube by capillary action. You press the dry end into clay to seal it. The tube holds a column of blood about 40 mm long.',
            },
            {
              do: 'Load the tube into the rotor',
              ask: 'You loaded one tube. Where should the second go to keep the rotor balanced?',
              replies: ['Next to it, on the same side', 'Directly opposite, with a matching load', 'It does not matter at this speed'],
              right: 1,
              why: 'The load must be spread evenly around the rotor, so a matching tube goes directly opposite. An unbalanced rotor can shake itself apart.',
            },
            {
              do: 'Close the lid and spin for about five minutes',
              see: 'After the spin the tube shows layers: a tall dark red column of packed cells at the bottom, a very thin white line above it, and clear yellowish plasma on top.',
            },
            {
              do: 'Read the packed red cells against the whole column',
              ask: 'The red column is 18 mm tall and the whole blood column is 40 mm. What is the hematocrit?',
              replies: ['18%', '45%', '55%'],
              right: 1,
              why: 'Hematocrit is the percent of the blood’s volume that is red cells: 18 ÷ 40 = 0.45, so 45%. Adults run roughly 40 to 50 percent for men and 35 to 45 for women; each lab prints its own range.',
            },
            {
              do: 'Read the duplicate tube',
              ask: 'The duplicate reads 44%. You also had 46% from a third tube. What do you report?',
              replies: ['The mean, 45%, with n = 3 and the range', 'Only the best-looking tube', 'The highest number, to be safe'],
              right: 0,
              why: 'Report the mean of your replicates with how many there were and the spread. Picking the tube you like is cherry-picking, however neat it feels.',
            },
          ],
          record: 'In your own words: why do we run duplicates, and what would make you throw one out?',
          after: 'Hematocrit is a real clinical measurement, and this is how it is done. The white line is the buffy coat, the white cells and platelets.',
        },
      },
      { say: 'The SD also gives a feel for noise. About two thirds of values fall within one SD of the mean if the data are roughly bell-shaped.' },
      {
        say: 'Now outliers. One value is far from the rest. The urge to delete it is strong, and it is almost always the wrong first move.',
        board: {
          title: 'Handling an outlier',
          lines: [
            'Look in your notebook: was there a known problem?',
            'A documented cause (a bubble): you may exclude it, and say so',
            'No cause found: keep it, or report with and without',
            'Decide your rule before you see the result',
          ],
        },
      },
      {
        check: {
          ask: 'Five replicates; one is far from the rest. Your notebook says you saw a bubble in that tip. What do you do?',
          replies: [
            'Quietly drop it from the table',
            'Keep it, because every value must stay',
            'Exclude it, and write in the report that you did and why',
          ],
          right: 2,
          why: 'A documented, real cause is a fair reason to exclude a value, but you say that you did. Dropping it silently hides it. Dropping one with no reason is just choosing the answer.',
        },
      },
      {
        say: 'Reporting honestly means three things: enough method to repeat it, the result with units and spread, and a claim no bigger than the data support.',
        board: {
          title: 'Report the result',
          lines: [
            'Result: 5.0 ± 0.14 mM (mean ± SD, n = 4)',
            'Axes labeled with units; say what error bars show',
            'Methods: enough to repeat; Results: data, not opinion',
            'Say what limited you: few samples, one day, one instrument',
          ],
        },
      },
      {
        check: {
          ask: 'A treated group averages 12 and a control averages 10, with n = 3 each and SD about 4 in both. What is the honest statement?',
          replies: [
            'The treatment works; 12 is higher than 10',
            'The gap is small next to the scatter, so these data cannot tell us either way',
            'The treatment does nothing, since the groups are close',
          ],
          right: 1,
          why: 'A gap of 2 against an SD of 4 with three samples a group is well within chance. It neither proves nor rules out an effect. You need more replicates and a statistical test.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between accuracy and precision, and why does repeating a measurement fix only one kind of error?',
          look: ['accuracy', 'precision', 'random', 'systematic'],
          model: 'Accuracy is closeness to the true value, precision is how well repeats agree. Repeating and averaging cancels random scatter, so it improves precision. A systematic error pushes every result the same way, so averaging does not remove it.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: summarize with mean and SD, find your errors, keep your outliers honest, and claim only what you can show.' },
    ],
    recap: [
      'Accuracy is closeness to the truth; precision is agreement between repeats. Averaging reduces random error but not systematic error.',
      'Mean and sample standard deviation (n − 1) summarize replicates. Percent error is |measured − accepted| ÷ accepted × 100.',
      'Never delete an outlier quietly. Exclude one only for a documented cause, and say so.',
      'Report units, spread and n, state your limits, and claim no more than the data support.',
    ],
    words: [
      { term: 'accuracy', means: 'how close a measurement is to the true value' },
      { term: 'precision', means: 'how closely repeated measurements agree with each other' },
      { term: 'systematic error', means: 'an error that pushes every result the same way' },
      { term: 'standard deviation', means: 'a measure of how far values typically sit from their mean' },
      { term: 'replicate', means: 'a repeat of a measurement or of an independent sample' },
      { term: 'outlier', means: 'a value far from the rest of the data' },
      { term: 'percent error', means: 'the size of an error as a percent of the accepted value' },
    ],
    homework: {
      deed: 'Measure your reaction time ten times and report it properly',
      how: 'Have a friend hold a ruler vertically at the zero end and drop it with no warning while your thumb and finger are open below it. Catch it and note the distance in cm. Do it ten times. The time is t = √(2d ÷ 980) seconds for d in cm. Compute the mean and SD of d in a spreadsheet, convert the mean to time, and write a dated notebook entry reporting it with units, n, and anything that might have affected it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bioc201-5',
    title: 'Practice: solutions you can trust',
    minutes: 13,
    goals: [
      'Calculate the mass for a solution from a hydrate or a percent w/v recipe',
      'Make a working strength from a concentrated stock without a unit slip',
      'Sanity-check any recipe before you weigh or pipette anything',
    ],
    steps: [
      {
        say: 'Back in the Pre-Med Lab. In lesson 2 you learned how to make a solution. Today you practice until you stop making the classic slips.',
        board: {
          title: 'BIOC 201 · Lesson 5: Solutions you can trust',
          lines: [
            'Hydrates: the water counts in the molar mass',
            'Percent w/v and 10× stocks',
            'The unit slips: mL vs L, mM vs M',
            'Estimate first, then calculate',
          ],
        },
      },
      { say: 'The math is not the hard part. In a real lab the errors come from a wrong unit, a wrong bottle, or a number nobody stopped to doubt.' },
      {
        say: 'First trap: hydrates. Some salts are sold with water locked into the crystal, and the bottle tells you how much.',
        board: {
          title: 'Worked example: a hydrate',
          lines: [
            'Copper sulfate pentahydrate: 249.68 g/mol',
            'Anhydrous (no water): 159.61 g/mol',
            'Want 100 mL of 0.10 M: 0.10 × 0.100 = 0.0100 mol',
            'Mass = 0.0100 × 249.68 = 2.50 g of the pentahydrate',
          ],
        },
      },
      { say: 'Always read the exact name and molar mass on the bottle you are holding, not the one in the recipe. The two can be different salts.' },
      {
        check: {
          ask: 'A recipe is written for the anhydrous salt (159.61 g/mol) but you grab the pentahydrate (249.68) and weigh the recipe’s mass. The solution is…',
          replies: [
            'Too concentrated, because water adds to the salt',
            'Too weak, because each gram holds less of the salt itself',
            'Exactly right, because the moles are the same',
          ],
          right: 1,
          why: 'Part of every gram of the hydrate is water. So you get fewer moles of the actual salt than the recipe wanted, and the solution comes out weaker.',
        },
      },
      { say: 'This catches people in real labs too. The label’s formula weight on the bottle in your hand, not the recipe’s, is the number you use.' },
      {
        say: 'Second tool: percent weight per volume. Many lab and clinical recipes use it, and it is the easiest to do in your head.',
        board: {
          title: 'Percent w/v',
          lines: [
            '% w/v = grams per 100 mL of finished solution',
            '5% w/v sucrose: 5 g in every 100 mL',
            '200 mL of 5%: 5 × 2 = 10 g',
            'Weigh, dissolve in less water, fill to 200 mL',
          ],
        },
      },
      {
        solve: {
          title: 'Weighing a base',
          prompt: 'You need 250 mL of 20 mM Tris base (121.14 g/mol). How many grams do you weigh? Give two decimals.',
          answer: 0.61,
          tolerance: 0.01,
          unit: 'g',
          hints: [
            'Moles: 0.020 mol/L times 0.250 L.',
            '0.020 × 0.250 = 0.0050 mol. Times 121.14 g/mol.',
          ],
          solution: '20 mM = 0.020 M. 250 mL = 0.250 L. Moles = 0.020 × 0.250 = 0.0050 mol. Mass = 0.0050 × 121.14 = 0.606 g, about 0.61 g.',
          after: 'Just over half a gram. That is a weight you must measure on a balance, not guess.',
        },
      },
      { say: 'Notice how small that mass is. For under a gram, use a balance that reads to 0.01 g or finer, not a kitchen scale.' },
      {
        say: 'Third tool: working strengths. Labs keep concentrated stocks, like 10×, because they store well and weigh once. You dilute to 1× when you use them.',
        board: {
          title: 'Stocks and "×"',
          lines: [
            '10× stock = ten times the working strength',
            'To make 1×: one part stock, nine parts water',
            'Dilution factor = final volume ÷ stock volume',
            '500 mL of 1× needs 500 ÷ 10 = 50 mL of 10× stock',
          ],
        },
      },
      {
        solve: {
          title: 'Using a 10× stock',
          prompt: 'You need 500 mL of a 1× buffer and your stock is 10×. How many mL of stock go in the flask?',
          answer: 50,
          unit: 'mL',
          hints: [
            'The dilution factor is 10. What is 500 divided by 10?',
            'Add 50 mL of stock, then water up to the 500 mL line.',
          ],
          solution: 'Dilution factor = 10. Stock volume = 500 ÷ 10 = 50 mL. Add it to a flask, then bring to 500 mL with water, and mix.',
        },
      },
      { say: 'Notice the pattern: this is C₁V₁ = C₂V₂ from lesson 2, with the strength written as a ×. It is the same rule in a different costume.' },
      { say: 'Another classic slip is mixing mM with M. One molar is 1,000 millimolar, so a mix-up is a thousandfold error.' },
      { say: 'Here is the habit that saves careers. Before you calculate, estimate. How big should the answer be? Then see if the calculator agrees.' },
      { say: 'Say you get 58 grams of salt for 100 mL of 0.1 M. A tenth of a mole is about six grams per liter, so per 100 mL it should be well under one gram.' },
      {
        check: {
          ask: 'You calculate 58 g of NaCl (58.44 g/mol) for 100 mL of 0.1 M. What is your best move?',
          replies: [
            'Weigh it; the calculator does not lie',
            'Stop and recheck: 0.1 mol per liter is about 5.8 g per liter, so about 0.58 g here',
            'Weigh half, just to be safe',
          ],
          right: 1,
          why: 'Estimating shows 58 g is 100 times too big, so a decimal point or a unit slipped somewhere, such as 100 mL treated as 10 L. Always check that the size of the answer makes sense.',
        },
      },
      {
        lab: {
          title: 'Catch the error in three recipes',
          at: 0,
          intro: 'Come to the demonstration table. Three recipe cards are laid out, and a trainee wrote each one. Let us check them like a lab would.',
          steps: [
            {
              do: 'Read card A: 5.84 g NaCl for 1 L of 1 M',
              ask: 'NaCl is 58.44 g/mol. Is the card right?',
              replies: ['Yes, that is one mole', 'No, it should be 58.44 g', 'No, it should be 0.584 g'],
              right: 1,
              why: 'A 1 M solution needs one full mole per liter, which is 58.44 g. The card is off by a factor of ten. A moved decimal point is a very common slip.',
            },
            {
              do: 'Read card B: 5 mL of 1 M stock, water to 50 mL',
              ask: 'The card says this makes 100 mM. Is it right?',
              replies: ['Yes, 1 M × 5 mL ÷ 50 mL = 0.1 M', 'No, it needs 0.5 mL', 'No, it needs 50 mL'],
              right: 0,
              why: 'C₂ = C₁V₁ ÷ V₂ = 1 × 5 ÷ 50 = 0.1 M, which is 100 mM. This card is correct, and it is good to say so after checking.',
            },
            {
              do: 'Read card C: 20 mL of 10× stock, water to 200 mL',
              ask: 'What strength is the finished solution?',
              replies: ['10×', '2×', '1×'],
              right: 2,
              why: 'The stock is diluted tenfold, 200 ÷ 20, so 10× becomes 1×. It is the same idea as C₁V₁ = C₂V₂ with strengths in ×.',
            },
            {
              do: 'Initial each card and write the lot number',
              see: 'Card A goes back to the trainee with a note, and cards B and C are signed off. The lot number of each bottle goes on the card, so a bad batch can be traced later.',
            },
          ],
          record: 'In your own words: what is the quickest check you can do on a recipe card before you weigh anything?',
          after: 'Nobody in a good lab is embarrassed by a recheck. Mistakes are cheap before the bottle is opened and costly after.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-step "recipe check" you will do before preparing any solution: units, estimate, and which bottle.',
          example: '1) Are all volumes in the same unit? 2) Roughly how big should the answer be? 3) Is this the exact salt on the bottle?',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: read the bottle, make the units match, estimate first, and write the lot number. That is what trustworthy solutions look like.' },
    ],
    recap: [
      'A hydrate carries water in its molar mass. Use the exact formula and molar mass of the bottle you are holding.',
      'Percent w/v is grams per 100 mL of finished solution. A 10× stock needs a dilution factor of 10: one part stock, nine parts water.',
      'Make units match (mL with mL, M with M) and estimate the size of the answer before you weigh or pipette.',
      'Write the lot number on the recipe. If something is off later, you can trace which batch caused it.',
    ],
    words: [
      { term: 'hydrate', means: 'a salt crystal with water built in, such as copper sulfate pentahydrate' },
      { term: 'anhydrous', means: 'a form of a salt with no water in the crystal' },
      { term: 'percent w/v', means: 'grams of solute per 100 mL of finished solution' },
      { term: 'working strength', means: 'the concentration you actually use in an experiment, such as 1×' },
      { term: 'lot number', means: 'the batch code on a bottle, used to trace a problem to one batch' },
    ],
    homework: {
      deed: 'Calculate and check three recipes, then make a liter of salt water',
      how: '1) Pick three recipes and calculate each: 250 mL of 0.5 M NaCl (58.44 g/mol), 200 mL of 5% w/v sugar, and 300 mL of 1× from a 10× stock. 2) Beside each, write your estimate first and one line on why the answer is sensible. 3) Make 1 liter of 0.9% w/v table salt in water on a kitchen scale (9 g; 100 mL would need under a gram, finer than most kitchen scales read). It is only for practice: never use it on eyes, nose or skin wounds. 4) Photograph the page and the finished cup.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bioc201-6',
    title: 'Practice: serial dilutions and plate counts',
    minutes: 13,
    goals: [
      'Plan a serial dilution that lands a count in the usable range',
      'Calculate colony-forming units per milliliter from a plate',
      'Spot the technique errors that spoil a dilution series',
    ],
    steps: [
      {
        say: 'Today the serial dilution gets put to work. Microbiology, food safety labs and clinical labs all count living cells this way.',
        board: {
          title: 'BIOC 201 · Lesson 6: Serial dilutions and plate counts',
          lines: [
            'How many cells are alive in this sample?',
            'Dilute until you can count them',
            'Plate a known volume and count colonies',
            'Work back to the original concentration',
          ],
        },
      },
      { say: 'The idea is simple. A cell that lands on a plate of nutrient agar, and survives, grows into a visible colony. One colony stands for one starting cell.' },
      { say: 'That is why the unit is CFU per milliliter, colony-forming units. Two cells that stick together would make one colony, so we count units, not cells.' },
      { say: 'Food labs use this same method on milk, juice and salad greens. Water labs use it on samples from a pool or a river.' },
      {
        say: 'You cannot count a plate with a thousand colonies, and a plate with five is too few to trust. Labs work in a fixed window.',
        board: {
          title: 'The countable range',
          lines: [
            'Count plates with 30 to 300 colonies',
            'Fewer than 30: too much chance in a small count',
            'More than 300: crowded; "too numerous to count"',
            'Plate several dilutions so one lands in range',
          ],
        },
      },
      { say: 'The window is a rule of thumb. Your lab’s procedure may say 25 to 250, so use the numbers in your own protocol.' },
      {
        say: 'Here is the calculation. You divide by the volume you plated and by the dilution that tube represents.',
        board: {
          title: 'CFU per mL',
          lines: [
            'CFU/mL = colonies ÷ (mL plated × dilution)',
            'Plated 0.1 mL of the 10⁻⁶ tube; counted 56 colonies',
            '56 ÷ (0.1 × 0.000001) = 56 ÷ 0.0000001',
            '= 5.6 × 10⁸ CFU per mL in the original',
          ],
        },
      },
      { say: 'In words: 56 colonies came from a tenth of a milliliter, so a full milliliter of that tube holds 560. Undo the millionfold dilution and you have it.' },
      {
        check: {
          ask: 'Plates from the 10⁻⁴, 10⁻⁵ and 10⁻⁶ tubes show about 800, 85 and 9 colonies. Which plate do you use?',
          replies: ['The 10⁻⁴ plate, the most colonies', 'The 10⁻⁵ plate, 85 colonies', 'The 10⁻⁶ plate, the cleanest'],
          right: 1,
          why: 'Only the 85-colony plate is within 30 to 300. The 800 plate is crowded and the 9 plate is too few to count on. You report from the plate in range.',
        },
      },
      {
        solve: {
          title: 'A plate from the 10⁻⁴ tube',
          prompt: 'You plated 0.1 mL of the 10⁻⁴ tube and counted 34 colonies. How many million CFU per mL were in the original sample? Give one decimal.',
          answer: 3.4,
          tolerance: 0.05,
          unit: 'million CFU/mL',
          hints: [
            'CFU/mL = 34 ÷ (0.1 × 0.0001) = 34 ÷ 0.00001.',
            'That is 3.4 million per mL. Check the units: the answer box asks in millions.',
          ],
          solution: '0.1 × 0.0001 = 0.00001. 34 ÷ 0.00001 = 3,400,000 CFU/mL, which is 3.4 million CFU/mL.',
          after: 'Careful with the zeros. Writing in scientific notation keeps them straight.',
        },
      },
      { say: 'Check that answer: 34 colonies, a tenth of a milliliter, a ten-thousandfold dilution. That is 340 per mL, times ten thousand: millions. It fits.' },
      {
        say: 'The dilution series itself is where the quiet mistakes happen. These four habits matter more than any calculation.',
        board: {
          title: 'Habits that protect the count',
          lines: [
            'New tip for every tube: a used tip carries cells over',
            'Mix each tube well before you take from it',
            'Dispense into the liquid; never rinse and reuse a tip',
            'Plate duplicates and label every plate on the base',
          ],
        },
      },
      {
        check: {
          ask: 'A student uses one pipette tip all the way through the series, from the stock to the weakest tube. What happens to the counts?',
          replies: [
            'They read too high, because cells carry over into the later tubes',
            'They read too low, because the tip loses some liquid',
            'Nothing changes, because the tip is sterile',
          ],
          right: 0,
          why: 'A reused tip drags cells from stronger tubes into weaker ones. The later tubes then hold more than their dilution says, and every count after the first is inflated.',
        },
      },
      {
        solve: {
          title: 'Choosing the plate',
          prompt: 'A 0.1 mL spread from the 10⁻⁵ tube gave 187 colonies, and the 10⁻⁶ tube gave 21. Using the 10⁻⁵ plate, how many million CFU per mL?',
          answer: 187,
          tolerance: 2,
          unit: 'million CFU/mL',
          hints: [
            'The 10⁻⁵ plate is the one inside 30 to 300. 187 ÷ (0.1 × 0.00001).',
            '0.1 × 0.00001 = 0.000001. 187 ÷ 0.000001 = 187,000,000.',
          ],
          solution: 'Use the 187-colony plate. 187 ÷ (0.1 × 10⁻⁵) = 187 ÷ 10⁻⁶ = 187,000,000 CFU/mL = 187 million.',
          after: 'The 21-colony plate would give 210 million. That is close, but it carries more chance, so you report the one in range.',
        },
      },
      {
        lab: {
          title: 'Plan and plate a dilution series',
          at: 0,
          intro: 'At the demonstration table I have a milk-spoilage sample, tubes of sterile saline and nutrient agar plates. Set up a series for me.',
          steps: [
            {
              do: 'Put 900 µL of saline in each tube',
              ask: 'You add 100 µL of sample to the first 900 µL. What is the dilution in that tube?',
              replies: ['1:10, the factor is 10', '1:100', '1:9'],
              right: 0,
              why: 'The sample is 100 µL out of 1,000 µL total, so one part in ten. Do not confuse the 9 parts of diluent with the dilution itself.',
            },
            {
              do: 'Change the tip and mix each tube',
              see: 'A fresh tip each step, and a swirl on the vortex mixer. Skip that, and the second tube carries over cells from the first, so every count after it reads too high.',
            },
            {
              do: 'Spread 100 µL from three tubes on plates',
              see: 'Tubes 10⁻⁴, 10⁻⁵ and 10⁻⁶ go on the agar. After a day in the incubator, colonies show as small round dots, and you count them.',
            },
            {
              do: 'Pick which plate to count',
              ask: 'The three plates show crowded growth, 87 colonies and 6 colonies. Which do you count?',
              replies: ['The crowded one', 'The plate with 6', 'The plate with 87'],
              right: 2,
              why: 'Eighty-seven is within the 30 to 300 window. The crowded plate cannot be counted and six colonies are too few to trust.',
            },
          ],
          record: 'In your own words: why do we plate more than one dilution of the same sample?',
          after: 'Good. You will never know ahead of time which tube lands in range, so you plate a spread and choose after.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why only plates with 30 to 300 colonies are counted.',
          look: ['crowded', 'chance', 'few', 'accurate'],
          model: 'Below 30 colonies, a small count is mostly chance, so it is not a reliable estimate. Above 300 the colonies crowd and merge, so you cannot count them accurately. The window gives the most trustworthy number.',
        },
      },
      { say: 'Remember that a spread plate counts only living cells that grow on that agar at that temperature. It is an estimate, not a head count.' },
      { pause: PAUSE },
      { say: 'Remember: plate a spread, count only what is in range, and divide back through the volume and the dilution.' },
    ],
    recap: [
      'A colony stands for one colony-forming unit. Count plates with 30 to 300 colonies and ignore the rest.',
      'CFU/mL = colonies ÷ (mL plated × dilution). Scientific notation keeps the zeros straight.',
      'A new tip for every tube, mixing every tube, and labeled duplicates protect the count from quiet errors.',
      'Plate several dilutions because you cannot know in advance which one will land in range.',
    ],
    words: [
      { term: 'CFU', means: 'colony-forming unit: one cell or clump that grows into one visible colony' },
      { term: 'agar', means: 'a jelly made from seaweed that holds nutrients for growing microbes in a dish' },
      { term: 'countable range', means: 'the 30 to 300 colonies a plate must hold to be counted' },
      { term: 'diluent', means: 'the liquid, such as sterile saline, that you dilute a sample into' },
      { term: 'carryover', means: 'cells or liquid moved from one tube to the next by a reused tip' },
    ],
    homework: {
      deed: 'Make a food-coloring serial dilution and document it',
      how: '1) Use five clear cups. Put 9 mL of water in each of four (a 10 mL oral syringe from a pharmacy is handy) and leave one for the stock. 2) Put 1 mL of food coloring in the stock cup with 9 mL of water. 3) Take 1 mL from the stock into the first water cup and mix, then 1 mL from that into the next, and so on, using a clean syringe or rinsed spoon each time. 4) Line the cups on white paper and photograph them. 5) Under the photo, write each cup’s dilution (the stock cup is 10⁻¹, the first water cup 10⁻², and so on) and say which step you can no longer see.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bioc201-7',
    title: 'Practice: standard curves and straight lines',
    minutes: 13,
    goals: [
      'Blank-correct readings and read an unknown off a standard curve',
      'Correct for a sample you diluted before measuring',
      'Judge whether a curve and a reading are trustworthy',
    ],
    steps: [
      {
        say: 'In lesson 3 you met absorbance. Today you do what a technician does with it all day: turn a reading into a concentration you can report.',
        board: {
          title: 'BIOC 201 · Lesson 7: Standard curves in practice',
          lines: [
            'Subtract the blank',
            'Fit a line through the standards',
            'Read the unknown off the line',
            'Multiply back for any dilution',
          ],
        },
      },
      { say: 'A protein assay is a good example. Say you want the protein in a sample. You mix it with a dye that turns bluer the more protein there is.' },
      { say: 'You also mix a set of standards, solutions with known protein amounts, usually made from a purified protein such as albumin.' },
      {
        say: 'Here is a clean worked example. The numbers are made friendly on purpose, so you can see the pattern.',
        board: {
          title: 'Worked example: the curve',
          lines: [
            'Standard (mg/mL): 0, 0.2, 0.4, 0.6, 0.8',
            'Raw A: 0.05, 0.15, 0.25, 0.35, 0.45',
            'Subtract blank (0.05): 0, 0.10, 0.20, 0.30, 0.40',
            'Slope = 0.40 ÷ 0.8 = 0.50 absorbance per mg/mL',
          ],
        },
      },
      { say: 'The blank is the standard with no protein. It still absorbs a little, from the dye and the cuvette, so you subtract it from everything.' },
      {
        say: 'Now an unknown. The sample reads 0.35 raw. Subtract the blank, then divide by the slope.',
        board: {
          title: 'Worked example: the unknown',
          lines: [
            'Raw A of sample: 0.35',
            'Corrected: 0.35 − 0.05 = 0.30',
            'Concentration = 0.30 ÷ 0.50 = 0.60 mg/mL',
            'Check it sits inside the standards (0 to 0.8): yes',
          ],
        },
      },
      {
        check: {
          ask: 'With the same curve, a sample reads 0.55 raw. What is its protein concentration, if the blank is 0.05?',
          replies: ['1.0 mg/mL', '1.1 mg/mL', '0.55 mg/mL', '0.9 mg/mL'],
          right: 0,
          why: 'Subtract the blank: 0.55 − 0.05 = 0.50. Divide by the slope 0.50: 1.0 mg/mL. That is just above the top standard at 0.8, so dilute and rerun to be sure.',
        },
      },
      {
        solve: {
          title: 'Reading an unknown',
          prompt: 'Using the same curve (slope 0.50 per mg/mL, blank 0.05), a sample reads 0.32 raw. What is its concentration in mg/mL?',
          answer: 0.54,
          tolerance: 0.01,
          unit: 'mg/mL',
          hints: [
            'Subtract the blank first: 0.32 − 0.05.',
            'The corrected absorbance is 0.27. Divide by the slope, 0.50.',
          ],
          solution: 'Corrected A = 0.32 − 0.05 = 0.27. Concentration = 0.27 ÷ 0.50 = 0.54 mg/mL.',
        },
      },
      { say: 'Often the sample is too strong to read, so you dilute it first. Then you must multiply back, or you will report a number that is far too low.' },
      {
        solve: {
          title: 'A diluted sample',
          prompt: 'You diluted a sample 1 part in 5 (1:5) before the assay. Its blank-corrected absorbance was 0.30 on a curve with slope 0.50 per mg/mL. What is the concentration of the original sample, in mg/mL?',
          answer: 3,
          unit: 'mg/mL',
          hints: [
            'First the concentration of the diluted tube: 0.30 ÷ 0.50.',
            'That is 0.60 mg/mL in the tube. The tube was one part in five, so multiply by 5.',
          ],
          solution: 'Diluted tube: 0.30 ÷ 0.50 = 0.60 mg/mL. The dilution factor is 5, so the original is 0.60 × 5 = 3.0 mg/mL.',
          after: 'Forgetting that last multiplication is one of the most common mistakes in the lab.',
        },
      },
      { say: 'Write the dilution factor on the tube when you make it. By the time the readings come back, memory will not be enough.' },
      {
        check: {
          ask: 'A sample diluted 1:10 reads 0.42 mg/mL off the curve. What do you report for the original sample?',
          replies: ['0.042 mg/mL', '0.42 mg/mL', '4.2 mg/mL'],
          right: 2,
          why: 'The tube you measured held one tenth of the original strength. Multiply the 0.42 by the dilution factor of 10 to get 4.2 mg/mL.',
        },
      },
      {
        say: 'Before you trust a curve, look at it. Three quick checks catch most of the trouble.',
        board: {
          title: 'Three checks on a standard curve',
          lines: [
            'Do the points lie close to a line (R² near 1)?',
            'Does the line pass close to zero?',
            'Is your unknown inside the range of the standards?',
            'Did one standard sit off the line? Remake it and rerun',
          ],
        },
      },
      { say: 'R squared shows how tightly points hug the line. Many labs want 0.99 or better, but look at the picture too: one bad point can hide.' },
      { say: 'Spreadsheets and plate readers fit the line for you, but do it by hand once. Then you know what the software is really doing.' },
      {
        lab: {
          title: 'Build and use a standard curve',
          at: 0,
          intro: 'At the demonstration table the plate reader has printed raw readings for five standards and three samples. Let us work them up.',
          steps: [
            {
              do: 'Subtract the blank from the 0.4 mg/mL standard',
              ask: 'The blank reads 0.06 and the 0.4 mg/mL standard reads 0.26. What is its corrected value?',
              replies: ['0.32', '0.26', '0.20'],
              right: 2,
              why: 'Corrected = 0.26 − 0.06 = 0.20. You subtract the blank from every reading, standards and samples alike.',
            },
            {
              do: 'Plot the five standards',
              ask: 'Four points lie on the line, but the 0.6 mg/mL standard sits far below it. What do you do first?',
              replies: ['Throw out the point and move on silently', 'Redo that standard and the plate, and note it', 'Bend the line toward it'],
              right: 1,
              why: 'A single point off the line points to a pipetting or mixing error in that tube. You remake it, rerun, and write down what happened.',
            },
            {
              do: 'Read sample 3',
              ask: 'Its corrected absorbance is 1.60, but the top standard (0.8 mg/mL) corrects to only 0.40. What do you do?',
              replies: ['Extend the line and report it', 'Dilute it and rerun, so it falls in range', 'Report "greater than 0.8 mg/mL" and stop'],
              right: 1,
              why: 'Beyond the standards you are guessing, and above the straight range the instrument may not stay linear. Dilute into range, rerun, and multiply back.',
            },
          ],
          record: 'In your own words: what are the three checks you run on a standard curve before you trust a sample?',
          after: 'Those checks take one minute and save the whole experiment from a bad number.',
        },
      },
      { say: 'Report your answer with sensible digits. If the pipetting is good to about two figures, a result like 0.5400 mg/mL claims more than you know.' },
      {
        note: {
          prompt: 'Write the steps from raw reading to final answer for a diluted sample: blank, slope, dilution. Use your own numbers.',
          example: 'Raw 0.45 − blank 0.05 = 0.40; ÷ slope 0.50 = 0.80 mg/mL; × dilution 10 = 8.0 mg/mL.',
        },
      },
      { pause: PAUSE },
      { say: 'Blank, line, unknown, dilution. In that order, every time, and the number you report will hold up.' },
    ],
    recap: [
      'Subtract the blank from every reading, then divide the corrected absorbance by the slope to get the concentration.',
      'Multiply back by the dilution factor, or you will report a number too low by that factor.',
      'Check that points hug the line, that it passes near zero, and that the unknown is inside the standards.',
      'A point far off the line is a signal to remake it, not to hide it or bend the line.',
    ],
    words: [
      { term: 'blank', means: 'a sample with everything but the thing you are measuring; its reading is subtracted from all others' },
      { term: 'standard', means: 'a solution of known concentration used to build the curve' },
      { term: 'slope', means: 'how much the reading rises for each unit of concentration' },
      { term: 'R²', means: 'a number up to 1 that says how closely points follow a fitted line' },
      { term: 'dilution factor', means: 'the number you multiply by to get back to the original concentration' },
    ],
    homework: {
      deed: 'Build a standard curve in a spreadsheet and read an unknown',
      how: '1) Open Google Sheets or Excel. 2) Type standards 0, 0.2, 0.4, 0.6 and 0.8 mg/mL in column A and raw absorbances 0.06, 0.17, 0.26, 0.38, 0.46 in column B. 3) In column C, subtract the 0.06 blank. 4) Make a scatter chart of C against A, add a trendline, and show its equation and R². 5) An unknown reads 0.31 raw: calculate its concentration from the equation (it should come out near 0.5 mg/mL). 6) Save or screenshot the chart and your working.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bioc201-8',
    title: 'Practice: scale, size and band sizing',
    minutes: 13,
    goals: [
      'Work out the field of view at each magnification and size a cell with it',
      'Estimate the size of a DNA band by comparing it with a ladder',
      'Troubleshoot a poor image or a poor gel',
    ],
    steps: [
      {
        say: 'Pictures and gels are only data if you can put a number on them. Today you practice measuring what you see.',
        board: {
          title: 'BIOC 201 · Lesson 8: Scale, size and band sizing',
          lines: [
            'Field of view and how it scales',
            'Sizing a cell with a micrometer',
            'Sizing a DNA band from a ladder',
            'What a bad result is telling you',
          ],
        },
      },
      { say: 'Start with the microscope. At higher magnification, you see a smaller piece of the slide. The field of view shrinks as the magnification goes up.' },
      {
        say: 'The rule is simple, and it saves you from measuring every time.',
        board: {
          title: 'Field of view scales inversely',
          lines: [
            'Field × total magnification = constant',
            'At 40× the field is 4.5 mm across',
            'At 400× it is 4.5 ÷ 10 = 0.45 mm = 450 µm',
            'Going up ×10 makes the field ×10 smaller',
          ],
        },
      },
      { say: 'The numbers depend on your microscope. Measure your own field once at each objective, and tape the values to the base.' },
      {
        solve: {
          title: 'Field of view',
          prompt: 'At 100× total magnification you measure a field of 1.8 mm across. What is the field of view at 400×, in micrometers?',
          answer: 450,
          unit: 'µm',
          hints: [
            'Going from 100× to 400× is four times higher, so the field is four times smaller.',
            '1.8 mm ÷ 4 = 0.45 mm. Change to micrometers: 1 mm is 1000 µm.',
          ],
          solution: '400 ÷ 100 = 4, so the field shrinks fourfold: 1.8 ÷ 4 = 0.45 mm. 0.45 mm × 1000 = 450 µm.',
        },
      },
      { say: 'To measure a real cell, you calibrate with a stage micrometer. It is a slide with a tiny ruler etched in it, usually with lines every 10 micrometers.' },
      {
        check: {
          ask: 'At 400× you see a stage micrometer with 10 µm gaps. A cell fills 3 gaps across. About how wide is it?',
          replies: ['3 µm', '30 µm', '300 µm'],
          right: 1,
          why: 'Three gaps of 10 µm is 30 µm. Using a ruler in the same picture means you never have to trust your memory of the magnification.',
        },
      },
      {
        say: 'Always put a scale bar on a micrograph. It is the one thing that lets someone else tell how big the thing really is.',
        board: {
          title: 'A good micrograph record',
          lines: [
            'Slide ID, stain, date',
            'Objective and total magnification',
            'A scale bar (for example 20 µm)',
            'What you see, in your own words',
          ],
        },
      },
      { say: 'Phone photos through an eyepiece work fine for records, as long as the scale bar is in the picture.' },
      {
        lab: {
          title: 'Measure a red blood cell',
          at: 1,
          intro: 'Come to the microscopes. Tomasz has set up a stage micrometer and a blood smear. We will measure a cell for real.',
          steps: [
            {
              do: 'Focus the micrometer at 400×',
              ask: 'The field is 450 µm and the lines are 10 µm apart. About how many lines cross the field?',
              replies: ['45', '450', '4.5'],
              right: 0,
              why: '450 ÷ 10 = 45 lines. If you counted far fewer, check that you are really at 400×.',
            },
            {
              do: 'Swap in the blood smear and find a cell',
              see: 'The red cells are pale pink discs with a lighter center, all about the same size. A white cell sits among them, larger, with a dark purple nucleus.',
            },
            {
              do: 'Compare a red cell to the micrometer scale',
              ask: 'A red cell spans three quarters of one 10 µm gap. About how wide is it?',
              replies: ['0.75 µm', '75 µm', '7.5 µm'],
              right: 2,
              why: 'Three quarters of 10 µm is 7.5 µm. That is typical, since human red cells are roughly 6 to 8 µm across.',
            },
            {
              do: 'Draw a 10 µm scale bar and record',
              see: 'The record has the slide, stain, 400×, a 10 µm bar, and your note: red cells about 7.5 µm, with a pale center.',
            },
          ],
          record: 'In your own words: why do you use a scale bar instead of just writing down the magnification?',
          after: 'A scale bar travels with the picture. Magnification changes when an image is resized, and the bar does not.',
        },
      },
      {
        say: 'Now the gel. DNA fragments sort by size, and a ladder gives you a ruler, but a log ruler, not an even one.',
        board: {
          title: 'Sizing a band from a ladder',
          lines: [
            'Distance run is linear in log (size)',
            'Ladder: 1000 bp at 20 mm, 500 at 32 mm, 250 at 44 mm',
            'Each halving of size = 12 mm farther',
            'A band at 38 mm is halfway from 500 to 250',
          ],
        },
      },
      { say: 'On a semi-log plot, equal steps in distance are equal ratios in size. Halfway in distance between 500 and 250 is not 375; it is the geometric middle.' },
      { say: 'Gel software does this fit for you from the ladder. You still need to know what it is doing, so you can catch a nonsense answer.' },
      {
        solve: {
          title: 'Sizing a band',
          prompt: 'Using the ladder above (500 bp at 32 mm, and each 12 mm farther halves the size), about how large is a band that ran 38 mm? Answer in bp.',
          answer: 354,
          tolerance: 10,
          unit: 'bp',
          hints: [
            '38 mm is 6 mm past the 500 bp band, which is half of a 12 mm step.',
            'Half a halving is dividing by the square root of 2, about 1.41. 500 ÷ 1.41.',
          ],
          solution: '38 − 32 = 6 mm, which is half of one 12 mm halving step. Size = 500 ÷ 2^(0.5) = 500 ÷ 1.414 ≈ 354 bp.',
          after: 'A straight in-between of 375 would be wrong by about 20 bp. The log scale is the whole point of the ladder.',
        },
      },
      { say: 'Bands near the edges of a gel can run a little crooked, the so-called smile. Put a ladder in more than one lane if the size matters.' },
      {
        check: {
          ask: 'You load a gel and see smeared, fuzzy bands. Which cause is most likely?',
          replies: [
            'Too much sample or too much voltage',
            'The ladder was too small',
            'The gel was too clean',
          ],
          right: 0,
          why: 'Overloading and high voltage both smear bands. Load less DNA, or run slower, or recheck that the buffer is the right strength and fresh.',
        },
      },
      {
        check: {
          ask: 'A gel shows no bands at all, not even the ladder. What do you check first?',
          replies: [
            'That the gel was stained and imaged, and the wells were at the negative end',
            'Load ten times more sample next time without checking',
            'Assume the ladder is always invisible',
          ],
          right: 0,
          why: 'No ladder means a problem with the whole gel: no stain, no imaging, a run backward so DNA ran off the wrong end, or a power problem. Check those before blaming your sample.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would get the size of an unknown band from a gel photo with a ladder.',
          look: ['ladder', 'distance', 'log', 'compare'],
          model: 'Measure how far the ladder bands and the unknown ran from the well. Plot or compare distance against the log of size, since distance changes evenly with each halving. Read the unknown between the ladder bands it falls between.',
        },
      },
      { pause: PAUSE },
      { say: 'Size and scale: put a ruler in every picture, use the log for DNA, and when something looks wrong, ask what it is telling you.' },
    ],
    recap: [
      'Field of view shrinks in proportion as total magnification rises: ten times the magnification means a tenth of the field.',
      'Calibrate with a stage micrometer and put a scale bar on every micrograph. Red cells are about 7 µm across.',
      'On a gel, distance run is linear in the log of size, so each halving of size moves the band the same distance.',
      'Smears often mean overloading or too much voltage. No bands even in the ladder points to stain, imaging or power.',
    ],
    words: [
      { term: 'field of view', means: 'the width of the circle of slide you see through the microscope' },
      { term: 'stage micrometer', means: 'a slide with a tiny ruler etched into it, used to calibrate a microscope' },
      { term: 'scale bar', means: 'a line of known length drawn on an image to show real size' },
      { term: 'ladder', means: 'a mix of DNA fragments of known sizes run beside samples as a ruler' },
      { term: 'semi-log', means: 'a scale where one axis is evenly spaced in logarithms, so steps are ratios' },
    ],
    homework: {
      deed: 'Photograph an object beside a ruler and add a scale bar',
      how: '1) Place a millimeter ruler next to a small object such as a grain of rice, a coin or a seed. 2) Photograph it from directly above with your phone, close and in focus. 3) Open the photo in any editor or slide, and find how many pixels or screen millimeters equal 5 mm on the ruler. 4) Draw a 5 mm scale bar on the picture and label it. 5) State the object’s length from the picture and check it against the ruler. Save the labeled image.',
      link: 'https://imagej.net/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bioc201-9',
    title: 'On the job: the hospital lab and the specimen',
    minutes: 14,
    goals: [
      'Decide whether a specimen can be accepted, using two identifiers',
      'Spin and read a hematocrit and report it with its context',
      'Say what CLIA, HIPAA and a critical value mean for your work',
    ],
    steps: [
      {
        say: 'Now we leave the practice bench and go to work. This is what a day looks like for a technician in a hospital laboratory.',
        board: {
          title: 'BIOC 201 · Lesson 9: The hospital lab',
          lines: [
            'A tube arrives: is it the right patient?',
            'The test: do it the same way every time',
            'The result: report it where it can be acted on',
            'Privacy, rules and critical values',
          ],
        },
      },
      { say: 'It is 6:40 on a Tuesday morning. You are the technician at the bench in a hospital lab.' },
      { say: 'The emergency department sends up a tube of blood with an order for a hematocrit. Let us follow it.' },
      { say: 'Everything today comes down to one fact. The result belongs to a real patient, so the tube, the label and the number must all be right.' },
      {
        say: 'Here is the journey of a specimen. A test is only as good as every step before it, and most of those steps happen away from your bench.',
        board: {
          title: 'From order to result',
          lines: [
            'Order entered in the lab computer system',
            'Blood drawn; tube labeled at the bedside',
            'Tube travels to the lab; you receive it',
            'You test it; the result is checked and released',
          ],
        },
      },
      { say: 'Studies find that many lab errors happen before the test starts, in labeling and handling. So careful receiving is a big part of the job.' },
      {
        say: 'When a tube arrives, you decide whether to accept it. These checks come first, before any instrument.',
        board: {
          title: 'Accept or reject a specimen',
          lines: [
            'Two identifiers on the tube match the order',
            'Right tube type for the test',
            'No leak, no clots in a tube that should not clot',
            'Enough blood; drawn and received in time',
            'Doubt about any of these: do not run it',
          ],
        },
      },
      { say: 'Two identifiers usually means a full name plus a date of birth or record number. A name alone is not enough, because patients can share one.' },
      {
        check: {
          ask: 'A tube arrives with a name on it but nothing else, and the order lists a date of birth. What is the right move?',
          replies: [
            'Run it; the name is close enough',
            'Write the date of birth on the label from the order',
            'Do not run it; follow the policy to get a new, properly labeled tube',
          ],
          right: 2,
          why: 'A tube with a partly missing label cannot be tied safely to one patient. Adding the identifier yourself risks putting a result on the wrong chart. The usual rule is recollection.',
        },
      },
      { say: 'Labs use a laboratory information system, an LIS, and barcode labels. You scan the tube and it is checked against the order.' },
      { say: 'The system helps, but a human still decides. If the screen and the tube disagree, trust neither until you find out why.' },
      {
        say: 'Three sets of rules shape the work. You do not need to memorize them. You need to know they exist and who to ask.',
        board: {
          title: 'The rules around the work',
          lines: [
            'CLIA: U.S. law for labs testing human specimens',
            'Accreditation (such as CAP) is an outside inspection',
            'HIPAA: patient results are private',
            'Share only with the care team who needs them',
          ],
        },
      },
      {
        check: {
          ask: 'A friend asks you what your neighbor’s blood test result was. You saw it at work. What do you say?',
          replies: [
            'Tell them, since it is only a hematocrit',
            'Tell them quietly if they promise to keep it private',
            'Nothing; patient results are private and are shared only for care',
          ],
          right: 2,
          why: 'Patient results are protected health information. Sharing one without a work reason breaks privacy law and your employer’s rules, however small the result.',
        },
      },
      { say: 'Now the test. The hematocrit is the percent of blood volume taken up by red cells. You spin a thin tube, and the red cells pack at the bottom.' },
      {
        solve: {
          title: 'Reading a hematocrit',
          prompt: 'After spinning, the red cell column is 16 mm tall and the whole column of blood, cells plus plasma, is 40 mm. What is the hematocrit, as a percent?',
          answer: 40,
          unit: '%',
          hints: [
            'Hematocrit is the red column divided by the whole column.',
            '16 ÷ 40 = 0.40. Multiply by 100 to get a percent.',
          ],
          solution: 'Hematocrit = red column ÷ whole column × 100 = 16 ÷ 40 × 100 = 40%.',
        },
      },
      {
        say: 'Compare your result with the reference range, which is printed on the report. Ranges differ between labs and between adults and children.',
        board: {
          title: 'Reference range and critical value',
          lines: [
            'Reference range: where most healthy people fall',
            'Adults: very roughly 36% to 50%, by sex; use your lab’s',
            'Critical value: a dangerous result needing a call now',
            'Phone it to the nurse or doctor; they read it back',
          ],
        },
      },
      {
        check: {
          ask: 'You get a result so far outside the normal range that your lab lists it as critical. What do you do?',
          replies: [
            'Phone the care team, give the result, and have them read it back',
            'Post it to the chart and wait for them to notice',
            'Rerun it three times first, then email the result',
          ],
          right: 0,
          why: 'A critical value can mean the patient is in danger now. You phone it to a responsible person, who reads it back so nothing is misheard, and you record the call.',
        },
      },
      {
        lab: {
          title: 'Spin, read and hand off a hematocrit',
          at: 2,
          intro: 'Come to the centrifuge. There is a patient tube from the emergency department and a capillary tube ready to fill. Let us work it start to finish.',
          steps: [
            {
              do: 'Check the tube against the order',
              ask: 'The name and date of birth on the tube match the order exactly. What is the next step?',
              replies: ['Mix gently, fill the capillary tube and proceed', 'Skip the check, it is a busy morning', 'Ask the nurse to send a second tube'],
              right: 0,
              why: 'Two identifiers match, so you may proceed. Mix the tube gently, because red cells settle, and then fill the capillary tube.',
            },
            {
              do: 'Seal the tube and spin it',
              see: 'The sealed capillary goes in the rotor, with the seal outward. The lid is closed and latched, and it spins for the time and speed in your procedure, about five minutes.',
            },
            {
              do: 'Read the column',
              ask: 'The red column is 21 mm and the whole column is 50 mm. What is the hematocrit?',
              replies: ['42%', '21%', '58%'],
              right: 0,
              why: '21 ÷ 50 = 0.42, so 42%. Reading 21% would be forgetting to divide, and 58% is the plasma share.',
            },
            {
              do: 'Compare with the printed range',
              ask: 'The range printed for this patient is 41% to 50%. What do you do with 42%?',
              replies: ['Phone it as critical', 'Flag it as abnormal and low', 'Report it normally, as within the range'],
              right: 2,
              why: '42% sits inside the printed range, so it is reported in the usual way. Only the doctor decides what a result means for the patient.',
            },
            {
              do: 'Write the handoff note',
              see: 'Hct 42%. Specimen ending 4471, received 06:44, tested 06:58. No clots or leaks. Within the printed range. Report released in the system.',
            },
          ],
          record: 'In your own words: what are the three facts a busy nurse needs from your handoff note?',
          after: 'Notice what the note does. It gives the result, the context and the status, so the nurse can act on it in ten seconds.',
        },
      },
      {
        note: {
          prompt: 'Write your own handoff note for a made-up result: the number, the specimen, the times, anything unusual, and what happens next.',
          example: 'Hct 45%. Specimen ending 1180, tested 14:20. No problems with the tube. Reported in the system.',
        },
      },
      { pause: PAUSE },
      { say: 'The work is not glamorous, and it is the base of medicine. Doctors make decisions on numbers like yours, so take the care seriously every single time.' },
    ],
    recap: [
      'Receive each specimen carefully: two identifiers must match the order, and any doubt means do not run it.',
      'Hematocrit is the red column divided by the whole column. Report it with the specimen, times and any problems noted.',
      'CLIA is the U.S. law for human specimen testing. HIPAA keeps patient results private, shared only for care.',
      'A critical value is phoned to the care team, who read it back. Reference ranges are the lab’s own and are printed on the report.',
    ],
    words: [
      { term: 'LIS', means: 'laboratory information system: the software that tracks orders, tubes and results' },
      { term: 'specimen', means: 'a sample taken from a patient, such as a tube of blood' },
      { term: 'CLIA', means: 'Clinical Laboratory Improvement Amendments: the U.S. rules for labs that test human specimens' },
      { term: 'HIPAA', means: 'the U.S. privacy law protecting patients’ health information' },
      { term: 'critical value', means: 'a dangerous result that must be phoned to the care team at once' },
      { term: 'reference range', means: 'the span in which most healthy people’s results fall, set by each lab' },
    ],
    homework: {
      deed: 'Read about a hematocrit test and write a handoff note',
      how: '1) Find the hematocrit test in MedlinePlus’s lab tests list and read it. 2) In five lines of your own words, write the path from "doctor orders" to "result released". 3) Invent a result and write a handoff note for it: number, specimen, times, anything unusual, and status. 4) Check that your note could be understood by a busy nurse in ten seconds. Keep the page. Do not use real patients’ information.',
      link: 'https://medlineplus.gov/lab-tests/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bioc201-10',
    title: 'On the job: SOPs and quality control',
    minutes: 14,
    goals: [
      'Follow a standard operating procedure and know when to ask before changing it',
      'Plot a control on a Levey-Jennings chart and apply two common rules',
      'Report a failed control clearly to a supervisor',
    ],
    steps: [
      {
        say: 'Today is about how a lab earns trust. A patient will never see your bench, so the lab has to prove, every day, that its numbers are right.',
        board: {
          title: 'BIOC 201 · Lesson 10: SOPs and quality control',
          lines: [
            'The SOP: one way to do it, written down',
            'Calibrate, then run controls',
            'Chart the controls over time',
            'When a control fails, stop and tell someone',
          ],
        },
      },
      { say: 'A case. A clinical chemistry analyzer measures glucose in patients’ blood. Before the first patient of the day, you run a control. Let us see why.' },
      { say: 'The first tool is the SOP, the standard operating procedure. It is the written instructions for a task, so any trained person does it the same way.' },
      {
        say: 'Every good SOP has the same parts. You will read dozens of them in a career.',
        board: {
          title: 'What an SOP contains',
          lines: [
            'Purpose and scope: what it covers',
            'Materials, reagents and equipment',
            'Numbered steps, in order',
            'Quality control and safety notes',
            'Version number, date and who approved it',
          ],
        },
      },
      { say: 'Follow the SOP as written. If you think a step is wrong, do not quietly change it.' },
      { say: 'Tell your supervisor instead. A change to the SOP is reviewed and approved, so that it changes for everyone at once.' },
      { say: 'Two words get mixed up. Calibration sets the instrument’s scale using standards of known value. Quality control checks that it is still working.' },
      {
        check: {
          ask: 'Which statement describes quality control?',
          replies: [
            'Setting the instrument’s scale with known standards',
            'Running a sample of known value to confirm the instrument still gives the right answer',
            'Cleaning the instrument at the end of the day',
          ],
          right: 1,
          why: 'Calibration adjusts the scale. Quality control, or QC, runs a material with a known expected value and checks the result, like a daily quiz for the instrument.',
        },
      },
      {
        say: 'Labs chart QC results on a Levey-Jennings chart. The center line is the target mean, with lines at one, two and three standard deviations.',
        board: {
          title: 'The Levey-Jennings chart',
          lines: [
            'Center line: the control’s mean (say 100)',
            'Lines at ±1, ±2 and ±3 SD (SD = 3 here)',
            '±2 SD: 94 to 106 · ±3 SD: 91 to 109',
            'Each day’s control is a dot, left to right',
          ],
        },
      },
      { say: 'The mean and SD come from many earlier runs of the same control. Any new point is judged by how many SDs it sits from the mean.' },
      {
        solve: {
          title: 'How far from the mean?',
          prompt: 'A glucose control has a mean of 100 and an SD of 3 mg/dL. Today it reads 107. How many standard deviations from the mean is that? Give two decimals.',
          answer: 2.33,
          tolerance: 0.02,
          unit: 'SD',
          hints: [
            'Find the distance from the mean first: 107 − 100.',
            'The distance is 7. Divide it by the SD of 3.',
          ],
          solution: '107 − 100 = 7 mg/dL. 7 ÷ 3 = 2.33 SD above the mean.',
        },
      },
      {
        say: 'Labs apply rules to the chart. These two are among the simplest of the widely used set, called Westgard rules.',
        board: {
          title: 'Two QC rules',
          lines: [
            '1-3s: one point beyond ±3 SD → reject the run',
            '2-2s: two in a row beyond 2 SD, same side → reject',
            'Rejected: hold patient results, troubleshoot',
            'Fix, rerun the control, then release results',
          ],
        },
      },
      {
        solve: {
          title: 'The 3 SD limit',
          prompt: 'The glucose control has a mean of 100 and an SD of 3. What is the upper 3 SD limit, in mg/dL?',
          answer: 109,
          unit: 'mg/dL',
          hints: [
            'Three SDs is 3 × 3 = 9.',
            'Add that to the mean of 100.',
          ],
          solution: '3 × 3 = 9. 100 + 9 = 109 mg/dL. A control above 109 breaks the 1-3s rule.',
        },
      },
      { say: 'One more number labs love is the coefficient of variation, the CV. It is the SD as a percent of the mean.' },
      { say: 'Because it is a percent, the CV lets you compare the spread of a glucose test with a hematocrit test, even though their units differ.' },
      {
        check: {
          ask: 'A control has a mean of 200 and an SD of 6. What is the CV?',
          replies: ['3%', '6%', '33%'],
          right: 0,
          why: 'CV = SD ÷ mean × 100 = 6 ÷ 200 × 100 = 3%. A CV of a few percent is typical for good routine chemistry.',
        },
      },
      {
        lab: {
          title: 'Reading a control chart',
          at: 0,
          intro: 'At the demonstration table, this morning’s glucose control chart is spread out. The mean is 100 and the SD is 3. Walk along the runs with me.',
          steps: [
            {
              do: 'Plot run 1: 98',
              ask: 'Is run 1 in control?',
              replies: ['Yes, it is within ±2 SD', 'No, it is beyond 2 SD', 'No, it is beyond 3 SD'],
              right: 0,
              why: '98 is two below the mean, less than one SD, well inside ±2 SD (94 to 106). Release it.',
            },
            {
              do: 'Plot run 2: 107',
              see: 'It lands above +2 SD (106) but inside +3 SD (109). One point beyond 2 SD is a warning, not a rejection. You watch the next run closely.',
            },
            {
              do: 'Plot run 3: 108',
              ask: 'Two runs in a row beyond +2 SD, on the same side. What do you do?',
              replies: ['Report patients and keep going', 'Hold patient results and troubleshoot', 'Delete run 2 as a fluke'],
              right: 1,
              why: 'That breaks the 2-2s rule. Deleting data is never allowed, and reporting while out of control could send out wrong results. Hold and troubleshoot.',
            },
            {
              do: 'Troubleshoot',
              ask: 'What do you try first?',
              replies: ['Widen the limits so the runs pass', 'Change the mean to 105', 'Check reagent and control vial dates, then recalibrate and rerun'],
              right: 2,
              why: 'You look for a cause: old reagent, a bad control vial, a calibration drift. Moving the limits to fit the data hides the problem.',
            },
            {
              do: 'Write it in the QC log',
              see: 'Date and time, both runs, the rule broken, what you checked and changed, the rerun result, your initials. If it is not written, an inspector assumes it was not done.',
            },
          ],
          record: 'In your own words: why is it wrong to move the control limits so a failed run passes?',
          after: 'Good. The limits come from the instrument’s long history, and they are not for bargaining with.',
        },
      },
      {
        code: {
          title: 'Tell your supervisor',
          kind: 'write',
          prompt: 'Write a short email (45 to 110 words) to your supervisor about the failed control. Say what failed, which rule, that patient results are held, and what you are doing.',
          starter: 'Hi,',
          tests: [
            { name: '45 to 110 words', words: [45, 110] },
            { name: 'Says the control failed', uses: 'control' },
            { name: 'Names the rule or the pattern', uses: '2-2s|two in a row|two runs' },
            { name: 'Says patient results are held', uses: 'held|hold' },
            { name: 'Says what you are doing about it', uses: 'reagent|calibrat|rerun' },
          ],
          hints: [
            'Start with the facts: which control, which runs, what values.',
            'Then the rule, then that results are held, then your next step and a question for them.',
          ],
          solution: 'Hi Dana, the glucose control failed this morning. Runs 2 and 3 read 107 and 108 against a mean of 100 and an SD of 3, so two runs in a row were beyond +2 SD and broke the 2-2s rule. I have held all patient results and logged both runs. I am replacing the reagent and recalibrating now, then I will rerun the control. Can you review the log with me before we release anything?',
          review: 'Look for facts first, the rule named, patient results held, an action underway and a clear ask. No blame, no guessing.',
          after: 'That is an email a supervisor can act on without a single follow-up question.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write what you do when a control is out of range, step by step, and what you never do.',
          example: 'Hold results, find the cause, rerun the control, log it, tell my supervisor. I never delete the failed run.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember: follow the SOP, calibrate, run controls, chart them, and when one fails, stop, hold the results and say so plainly.' },
    ],
    recap: [
      'An SOP is the written, approved way to do a task. Follow it as written, and ask your supervisor to change it rather than changing it yourself.',
      'Calibration sets the instrument’s scale. Quality control checks, with a known sample, that it still gives the right answer.',
      'On a Levey-Jennings chart, a point beyond 3 SD, or two in a row beyond 2 SD on the same side, rejects the run.',
      'When a control fails, hold patient results, find the cause, rerun, log everything, and tell your supervisor. Never delete a result.',
    ],
    words: [
      { term: 'SOP', means: 'standard operating procedure: the written, approved steps for a task' },
      { term: 'calibration', means: 'setting an instrument’s scale using standards of known value' },
      { term: 'quality control (QC)', means: 'running a sample of known value to confirm that a test still works' },
      { term: 'Levey-Jennings chart', means: 'a chart of control results over time, with lines at the mean and ±1, 2 and 3 SD' },
      { term: 'CV', means: 'coefficient of variation: the SD as a percent of the mean' },
    ],
    homework: {
      deed: 'Weigh a US nickel ten times and chart the results',
      how: '1) A US nickel is specified at 5.000 g, so it is a fine control. Use a kitchen scale that reads to 0.1 g or better. 2) Weigh it ten times, setting the scale to zero and putting the coin back down each time. Write each reading in a spreadsheet. 3) Calculate the mean and SD. 4) Chart the ten readings in order, and add lines at the mean and at ±2 SD. 5) Write two lines on whether any point would break a 2-2s or a 1-3s rule. If every reading is identical, your scale steps are too coarse to show any spread; say so and try a finer scale. Keep the chart. Ideally weigh it once a day for a week to see drift.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bioc201-11',
    title: 'On the job: the research bench',
    minutes: 14,
    goals: [
      'Label, store and track reagents so every tube can be traced',
      'Prepare a running buffer and a gel from a stock and a recipe',
      'Set up an experiment with controls and a master mix',
    ],
    steps: [
      {
        say: 'Research labs run differently from hospital labs. The question changes every few weeks, and nobody inspects each step for you.',
        board: {
          title: 'BIOC 201 · Lesson 11: The research bench',
          lines: [
            'Label, record and trace everything',
            'Prepare buffers and gels from a recipe',
            'Controls tell you if the experiment worked',
            'Master mixes for several reactions at once',
          ],
        },
      },
      { say: 'So good habits are your quality control. The tube you label today decides whether anyone can trust the data next month.' },
      { say: 'The case. You are the new research technician, and your principal investigator, the PI, hands you a list.' },
      { say: 'Make a running buffer, pour a gel, and set up PCR reactions for eight samples. Let us do it the way a working lab does.' },
      {
        say: 'Start with the tubes. A tube you cannot identify is a tube you must throw away, so labels are not a small thing.',
        board: {
          title: 'What goes on every tube',
          lines: [
            'What it is (name or short code)',
            'Concentration or version',
            'Date made, and your initials',
            'Small enough text; waterproof marker or label',
            'Aliquot: small portions, so you thaw only what you use',
          ],
        },
      },
      { say: 'Freezers hold a lab’s memory. Keep an inventory with each item’s location.' },
      { say: 'Record the lot number when you open a new reagent, so that a problem can be traced to one batch.' },
      {
        check: {
          ask: 'You find a tube in the freezer labeled only "DNA", with no date or initials. What is the right action?',
          replies: [
            'Use it; DNA is DNA',
            'Do not use it; ask around, and if no one can say what it is, discard it per policy',
            'Guess the owner and put your own label on it',
          ],
          right: 1,
          why: 'An unlabeled tube cannot be trusted. Its identity, concentration and history are unknown, so using it risks a wrong result you cannot explain. Never guess at a label.',
        },
      },
      {
        say: 'Now the buffer. Gels for DNA are usually run in a buffer called TAE or TBE. Labs keep it at 50× and dilute it for use.',
        board: {
          title: 'Buffer and gel recipes',
          lines: [
            'TAE comes as a 50× stock; the gel and tank use 1×',
            '1 L of 1× needs 1 L ÷ 50 = 20 mL of stock',
            'A 1% agarose gel is 1 g per 100 mL of buffer',
            'Microwave to dissolve, then cool before pouring',
          ],
        },
      },
      {
        solve: {
          title: 'The running buffer',
          prompt: 'You need 1 liter of 1× TAE and your stock is 50×. How many milliliters of stock do you use?',
          answer: 20,
          unit: 'mL',
          hints: [
            'The dilution factor is 50. How many mL are in a liter?',
            '1000 mL ÷ 50 = 20 mL of stock, then water to 1000 mL.',
          ],
          solution: 'Dilution factor 50. 1000 mL ÷ 50 = 20 mL of 50× stock, then water to a total of 1000 mL.',
        },
      },
      {
        solve: {
          title: 'The gel',
          prompt: 'The PI wants 100 mL of a 1.5% agarose gel. How many grams of agarose do you weigh?',
          answer: 1.5,
          unit: 'g',
          hints: [
            'Percent w/v is grams per 100 mL.',
            '1.5% of 100 mL is 1.5 g. Add it to 100 mL of 1× buffer.',
          ],
          solution: '1.5% w/v means 1.5 g per 100 mL. For 100 mL, weigh 1.5 g of agarose and dissolve it in 100 mL of 1× buffer.',
        },
      },
      { say: 'Safety on the bench. Hot agarose can boil over when you swirl it, so wear gloves and goggles and a heat-proof glove.' },
      { say: 'The stain you use and the UV light box each have their own rules. Use only what your lab has approved, and learn its shielding rules.' },
      {
        say: 'Now the experiment. Any result is only meaningful next to its controls. Without them, you cannot tell a real result from a failed reaction.',
        board: {
          title: 'Controls in a PCR',
          lines: [
            'Positive control: DNA that should work → a band',
            'No-template control (NTC): water → no band',
            'No band in the positive: the reaction failed',
            'A band in the NTC: contamination; repeat it',
          ],
        },
      },
      {
        check: {
          ask: 'Your positive control gives no band. What does that tell you about a sample that also shows no band?',
          replies: [
            'The sample has no target DNA, for certain',
            'The sample must be contaminated',
            'Nothing reliable; the reaction itself may have failed, so repeat it',
          ],
          right: 2,
          why: 'If the positive control fails, the reaction chemistry did not work, so a blank lane for a sample can mean anything. Fix the reaction first, then trust the samples.',
        },
      },
      {
        say: 'Instead of pipetting each ingredient eight times, make one master mix of what the tubes share, and add only the DNA to each.',
        board: {
          title: 'Master mix arithmetic',
          lines: [
            '8 samples + 1 NTC + 1 positive = 10 reactions',
            'Make one extra to cover pipetting loss: 11',
            'Each reaction needs 18 µL of mix (the rest is DNA)',
            '11 × 18 µL = 198 µL of master mix',
          ],
        },
      },
      {
        solve: {
          title: 'Master mix volume',
          prompt: 'You run 6 samples, 1 no-template control and 1 positive control, and you make mix for one extra reaction. Each reaction takes 20 µL of mix. How many µL of master mix do you make?',
          answer: 180,
          unit: 'µL',
          hints: [
            'Count the reactions: 6 + 1 + 1, then one extra.',
            '9 reactions × 20 µL.',
          ],
          solution: '6 + 1 + 1 = 8 reactions, plus one extra is 9. 9 × 20 µL = 180 µL of master mix.',
        },
      },
      {
        check: {
          ask: 'Why do you make master mix for one more reaction than you need?',
          replies: [
            'A little liquid always stays in the tip and tube, so the last tube would come up short',
            'The extra reaction is the control',
            'Enzymes work better in larger volumes',
          ],
          right: 0,
          why: 'Some liquid clings to tips and tube walls. A little extra means the last reaction gets the same volume as the first.',
        },
      },
      {
        lab: {
          title: 'Set up eight reactions',
          at: 0,
          intro: 'At the demonstration table are the primers, the enzyme mix, eight sample tubes and a tray on ice. The PI wants these running by ten.',
          steps: [
            {
              do: 'Label ten tubes: eight samples, NTC and positive',
              ask: 'What should the positive control show once the reaction is done?',
              replies: ['A band of the expected size, showing the reaction works', 'No band at all', 'A smear of every size'],
              right: 0,
              why: 'The positive control holds DNA that should be copied. A clear band of the right size proves your chemistry, the enzyme and the cycler all did their jobs.',
            },
            {
              do: 'Mix the shared ingredients for eleven',
              see: 'Buffer, enzyme mix, primers and water go into one tube, kept on ice. Only the DNA differs from tube to tube. You mix gently and spin it down.',
            },
            {
              do: 'Add the template to each tube',
              ask: 'Which tube gets water in place of DNA?',
              replies: ['The positive control', 'The no-template control', 'Sample 1'],
              right: 1,
              why: 'The no-template control gets water. If it shows a band at the end, something in your reagents carried contaminating DNA.',
            },
            {
              do: 'Write the plan in the notebook',
              see: 'Date, the protocol and its version, each reagent’s lot number, the volumes, the tube order and the cycler program, all in your electronic notebook before you press start.',
            },
          ],
          record: 'In your own words: what could go wrong if you skip the no-template control?',
          after: 'The PI reads the gel tomorrow. Because of your controls and your notes, the answer will mean something.',
        },
      },
      {
        note: {
          prompt: 'Write the labeling rule you will follow from now on for any tube you make, and why a missing date costs you.',
          example: 'Name, concentration, date, initials. Without a date, nobody can tell if it is still good, so it gets thrown out.',
        },
      },
      { pause: PAUSE },
      { say: 'The bench rewards habits: a label on everything, a note before you start, and controls beside every sample.' },
    ],
    recap: [
      'Label every tube with what it is, concentration, date and initials, and keep an inventory and lot numbers.',
      'Stocks like 50× TAE are diluted by the factor. A 1% agarose gel is 1 g per 100 mL of buffer.',
      'A positive control proves the reaction can work. A no-template control shows contamination if it gives a band.',
      'Make master mix for one extra reaction, add only the template to each tube, and write the plan down before you start.',
    ],
    words: [
      { term: 'aliquot', means: 'a small portion of a stock, stored so you thaw only what you need' },
      { term: 'PI', means: 'principal investigator: the scientist who leads a research lab' },
      { term: 'positive control', means: 'a sample that should give a positive result, showing the method works' },
      { term: 'no-template control', means: 'a reaction with water instead of DNA, to detect contamination' },
      { term: 'master mix', means: 'one mix of every ingredient the reactions share, divided among the tubes' },
    ],
    homework: {
      deed: 'Build a master mix calculator and a tube label template',
      how: '1) Open Google Sheets or Excel. 2) Make a calculator: an input cell for the number of samples, one for controls, one for the extra, one for the µL of mix per reaction. Add a formula for the total µL needed. 3) Test it with 6 samples, 2 controls, 1 extra and 20 µL, and check it gives 180. 4) Make a one-page label template with space for name, concentration, date and initials. 5) Skim one real protocol from Addgene’s protocol page and note the lines where it names a control. Save the sheet and the template.',
      link: 'https://www.addgene.org/protocols/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bioc201-12',
    title: 'On the job: incidents, integrity and speaking up',
    minutes: 14,
    goals: [
      'Take the right first steps after a sharps injury or splash and report it',
      'Write an incident report that sticks to facts',
      'Handle a request to leave data out without breaking integrity',
    ],
    steps: [
      {
        say: 'The last lesson of this unit is the one people skip. It is about what you do when something goes wrong, and when someone asks you to bend the data.',
        board: {
          title: 'BIOC 201 · Lesson 12: Incidents and integrity',
          lines: [
            'First response to a sharps injury or splash',
            'The incident report: facts only',
            'Cleaning a spill the way the SOP says',
            'Keeping data honest when someone pushes',
          ],
        },
      },
      { say: 'Two cases. First, a coworker pricks her finger with a used needle during a blood draw.' },
      { say: 'Second, a senior colleague asks you to leave one result out of a table. Both are about doing the right thing under pressure.' },
      {
        say: 'The first case is urgent. A needlestick is one of the real hazards in clinical and research labs, and the first steps are the same in most workplaces.',
        board: {
          title: 'After a sharps injury or splash',
          lines: [
            'Skin: wash with soap and water; do not squeeze or scrub hard',
            'Eyes, nose, mouth: flush with water for a long time',
            'Do not use bleach or strong chemicals on skin',
            'Tell your supervisor and go to occupational health at once',
          ],
        },
      },
      { say: 'Why at once? Some preventive treatments work best when started within hours of an exposure. Waiting to see if it is serious can cost the protection.' },
      {
        check: {
          ask: 'A used needle pricks your finger. What is the right order?',
          replies: [
            'Finish the task, then mention it at the end of the shift',
            'Wash it with soap and water, then report it right away and get evaluated',
            'Squeeze out the blood and put on a bandage',
          ],
          right: 1,
          why: 'Wash first, then report and get evaluated at once, because time matters for treatment. Squeezing does not help, and waiting wastes the hours that count.',
        },
      },
      {
        say: 'Afterward comes the incident report. It is a form, usually electronic, and its job is to learn from what happened so it happens less often.',
        board: {
          title: 'Writing an incident report',
          lines: [
            'Who, what, when and where, in order',
            'What you saw and did, in plain words',
            'Facts only: no blame, no guessing, no jokes',
            'Report near misses too: nothing happened this time',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: [
            'It happened because Sam is careless',
            'At 10:15 a capped needle slipped; I washed the site and told my supervisor at 10:18',
            'This rule is silly and everyone breaks it',
          ],
          right: 1,
          why: 'An incident report states what happened, when, and what was done. Blame and opinion belong in no one’s record and make people stop reporting.',
        },
      },
      { say: 'Reporting near misses matters because they are free lessons. A recapped needle that nearly stuck someone shows a hazard before it hurts anyone.' },
      {
        say: 'Spills. Many labs disinfect blood spills with a fresh dilution of household bleach, and your SOP gives the exact strength. Here is the arithmetic.',
        board: {
          title: 'A 1-in-10 bleach dilution',
          lines: [
            '1:10 means 1 part bleach in 10 parts total',
            'For 500 mL: 500 ÷ 10 = 50 mL of bleach',
            'Add water to reach 500 mL; mix gently',
            'Make it fresh: bleach loses strength with time',
          ],
        },
      },
      {
        solve: {
          title: 'Disinfectant for a bench',
          prompt: 'Your SOP calls for a fresh 1:10 dilution of bleach. How many mL of bleach do you need to make 2 liters of it?',
          answer: 200,
          unit: 'mL',
          hints: [
            '2 liters is 2000 mL, and the dilution is one part in ten.',
            '2000 ÷ 10 = 200 mL of bleach, then water to 2000 mL.',
          ],
          solution: '1:10 means 1 part bleach in 10 parts total. 2000 mL ÷ 10 = 200 mL of bleach. Add water to a total of 2000 mL. Wear gloves and goggles, and never mix bleach with other cleaners.',
        },
      },
      {
        say: 'Now the second case. A senior colleague looks at your table of five replicates and says, "That fourth one ruins the average. Just leave it out."',
        board: {
          title: 'Keeping the data honest',
          lines: [
            'Never delete or hide a result because it is inconvenient',
            'Exclude only by a rule decided before you looked',
            'Say what you excluded and why in the report',
            'If you are unsure, ask your PI or your integrity office',
          ],
        },
      },
      {
        check: {
          ask: 'You notice nothing wrong with replicate 4 except that it is far from the others. Your colleague says to drop it. What do you do?',
          replies: [
            'Drop it; the senior person knows best',
            'Politely say you will keep it unless there is a recorded technical reason; ask the PI',
            'Quietly change it to look like the others',
          ],
          right: 1,
          why: 'An odd value is not a reason to remove it. You exclude only with a pre-set or documented technical reason, and you raise the question openly. Changing numbers is misconduct.',
        },
      },
      { say: 'How you say it matters. Try: "I would rather keep it and show it. If there is a reason it is wrong, let us write it down."' },
      { say: 'If work involves people or animals, a committee must approve it first: an IRB for people, an IACUC for animals.' },
      { say: 'If you are not sure whether your project needs approval, ask before you start, not after the data are in.' },
      {
        lab: {
          title: 'The needlestick drill',
          at: 0,
          intro: 'At the demonstration table we run through an exposure drill with a practice dummy and a mock form. Say aloud what you would do at each step.',
          steps: [
            {
              do: 'Step away and look at the wound',
              ask: 'The needle has just pricked a colleague’s finger. What happens first?',
              replies: ['Wash the area with soap and running water', 'Put on a bandage and keep working', 'Wipe it with a little bleach'],
              right: 0,
              why: 'Washing with soap and water is the first step. Bleach or strong chemicals can damage skin and do not help, and a bandage hides the wound.',
            },
            {
              do: 'Tell the supervisor and call occupational health',
              see: 'Your supervisor stays with her, gives you the exposure steps from the SOP, and she is taken to be evaluated right away, with the source patient’s details held privately.',
            },
            {
              do: 'Secure the needle',
              ask: 'Where does the used needle go?',
              replies: ['Into a bag with the trash', 'Into the rigid sharps container, without recapping', 'Back in its cap, to be tidy'],
              right: 1,
              why: 'Used needles go straight into the rigid sharps container. Recapping is how many needlesticks happen.',
            },
            {
              do: 'Fill in the incident report',
              see: 'Your report: "At 10:15 during a blood draw, a needle slipped and pricked A. Lee’s left finger. She washed the site at 10:16. Supervisor told 10:18." No blame, no guesses.',
            },
          ],
          record: 'In your own words: why do we report an incident even when nobody ends up hurt?',
          after: 'Every lab has one story that changed its rules. Reporting is how it becomes a lesson instead of a repeat.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you should never drop a data point only because it ruins the average.',
          look: ['honest', 'rule', 'document', 'bias'],
          model: 'Dropping a value because it is inconvenient biases the result toward what you hoped to see. You exclude data only for a documented technical reason or a rule set before looking, and you say so in the report.',
        },
      },
      { pause: PAUSE },
      { say: 'Be the person who washes, reports, writes facts, and keeps the data whole. It is the habit every lab is built on.' },
    ],
    recap: [
      'After a sharps injury or splash, wash or flush first, then report and get evaluated at once, because treatment works best when it is early.',
      'An incident report states who, what, when, where and what was done, in facts. Near misses are worth reporting too.',
      'Disinfectants like a 1:10 bleach dilution are made fresh, to the strength in your SOP, and never mixed with other cleaners.',
      'Never delete or hide inconvenient data. Exclude only for a documented reason set in advance, and say so openly.',
    ],
    words: [
      { term: 'sharps injury', means: 'a cut or stick from a needle, blade or broken glass' },
      { term: 'occupational health', means: 'the service that evaluates and treats work-related injuries and exposures' },
      { term: 'near miss', means: 'an event that could have caused harm but did not' },
      { term: 'data integrity', means: 'keeping records complete, accurate and unaltered' },
      { term: 'IRB', means: 'institutional review board: a committee that approves research on people' },
    ],
    homework: {
      deed: 'Write a near-miss report and practice a script for honest data',
      how: '1) Think of a real near miss from any setting, such as a kitchen or workshop, or invent a lab one. 2) Write a one-page report with who, what, when, where, what was done, and one change that would prevent it. Facts only. 3) Write two sentences you could say to a colleague who asks you to leave out an inconvenient result. 4) Skim the OSHA page on bloodborne pathogens and note three controls it names. Keep the page. Do not use real patients’ details.',
      link: 'https://www.osha.gov/bloodborne-pathogens',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bioc201-13',
    title: 'Project: plan a measurement study',
    minutes: 13,
    goals: [
      'Turn a vague worry about accuracy into a testable question',
      'Design a weighing study with replicates and a rule set in advance',
      'Write a one-page protocol and an empty data sheet',
    ],
    steps: [
      {
        say: 'This is the start of your project. Over four lessons you will do, at home, what a lab does every year: check how good its measuring tools really are.',
        board: {
          title: 'BIOC 201 · Lesson 13: Plan the study',
          lines: [
            'The project: how good are your own measuring tools?',
            'Lesson 13 plan · 14 run · 15 check · 16 show',
            'You keep the data and a one-page report',
            'Water, a scale and a notebook; nothing hazardous',
          ],
        },
      },
      { say: 'Labs test their pipettes on a schedule, because a tool that drifts quietly ruins data. You will test three tools from your own kitchen the same way.' },
      {
        say: 'The method is weighing. Water is about one gram per milliliter, so the mass of water a tool delivers tells you the volume it delivered.',
        board: {
          title: 'The gravimetric method',
          lines: [
            'Water at room temperature: about 0.998 g per mL',
            'Treat it as 1.00: the difference is only 0.2%',
            'Tool delivers water into a cup on the scale',
            'Mass in grams ≈ volume in mL',
          ],
        },
      },
      { say: 'Your question is simple: for each tool, how close is the volume to the one it claims, and how consistent is it from one try to the next?' },
      { say: 'It is a fair test only if the scale, the water and the person stay the same. Everything except the tool should be held steady.' },
      {
        say: 'Pick three tools you already own or can buy for a dollar or two. They should each deliver a different amount.',
        board: {
          title: 'Choose three tools and targets',
          lines: [
            'A: 10 mL oral syringe (from a pharmacy); target 10 mL',
            'B: a tablespoon measuring spoon; target about 14.8 mL',
            'C: a quarter-cup measure; target about 59 mL',
            'Any three will do; write down which and the target',
          ],
        },
      },
      {
        say: 'Next, the scale. A tool is only as good as the instrument you check it against, and a kitchen scale has limits. Find its smallest step.',
        board: {
          title: 'The resolution rule',
          lines: [
            'Resolution = the smallest step the display shows',
            'One step should be 1% or less of your smallest weight',
            '0.1 g scale and a 10 g delivery: 0.1 ÷ 10 = 1%',
            'A 1 g scale cannot judge a 10 g delivery well',
          ],
        },
      },
      {
        solve: {
          title: 'Is the scale good enough?',
          prompt: 'Your scale reads in steps of 0.1 g and the smallest delivery you will weigh is 10 g. What percent of that delivery is one step of the scale?',
          answer: 1,
          unit: '%',
          hints: [
            'Divide the step by the delivery: 0.1 ÷ 10.',
            '0.1 ÷ 10 = 0.01. Multiply by 100.',
          ],
          solution: '0.1 g ÷ 10 g = 0.01, and 0.01 × 100 = 1%. That just meets the rule. A scale reading to 0.01 g would be better still.',
          after: 'If your scale only reads whole grams, skip the syringe and use bigger volumes, like a quarter cup and a half cup.',
        },
      },
      { say: 'Now replicates. One reading shows you nothing about scatter. Ten readings per tool lets you calculate a mean and an SD you can trust a little.' },
      {
        check: {
          ask: 'Why weigh each tool ten times instead of once?',
          replies: [
            'To make the study take longer',
            'To see how much the results scatter, not only where one landed',
            'To make the average match the target',
          ],
          right: 1,
          why: 'One reading cannot show scatter. Several readings let you calculate the SD and CV, which tell you how consistent the tool is. They do not force the average to anything.',
        },
      },
      {
        say: 'Here is a habit from quality control. Decide what counts as a good tool before you collect a single number.',
        board: {
          title: 'Rules you set in advance',
          lines: [
            'Accuracy: percent error within ±3% of the target',
            'Precision: CV within 2%',
            'Write them down now, before any data',
            'Say how you will treat a spill or an odd value',
          ],
        },
      },
      { say: 'Why before? If you set the line after seeing the data, it is too easy to draw it where your favorite tool passes. Pre-set rules keep you honest.' },
      {
        check: {
          ask: 'Which should be written down before you collect any data?',
          replies: [
            'Your conclusion about which tool is best',
            'The rule for what counts as a good tool',
            'The chart’s title',
          ],
          right: 1,
          why: 'The pass rule goes first, so the data cannot nudge it. The conclusion comes only after the data, and the chart’s title does not affect the result.',
        },
      },
      {
        say: 'Last, the protocol: a one-page recipe that someone else could follow. It is a mini SOP, and you will use it exactly as written next lesson.',
        board: {
          title: 'Your one-page protocol',
          lines: [
            'Question, tools and targets, and the scale used',
            'Steps: tare, fill, deliver, weigh, record, repeat',
            'Ten replicates a tool, in a mixed order',
            'Pass rules, and what to do with a spill',
            'A data table: tool, replicate, grams, notes',
          ],
        },
      },
      {
        solve: {
          title: 'A target mass',
          prompt: 'The quarter-cup measure holds about 59 mL when filled to the brim. Using 1.00 g per mL, how many grams of water should it deliver?',
          answer: 59,
          unit: 'g',
          hints: [
            'One mL of water is about one gram.',
            '59 mL is about 59 g. That is your target for tool C.',
          ],
          solution: 'At about 1 g per mL, 59 mL of water has a mass of about 59 g. That is the target against which you will judge tool C.',
        },
      },
      {
        note: {
          prompt: 'Write your study question, your three tools with their targets, and your two pass rules, in your own words.',
          example: 'Which of my syringe, spoon and cup is most accurate and most consistent? Pass: error within ±3%, CV within 2%.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan itself: the protocol page, the pass rules and a blank data sheet. Next lesson, we run it.' },
    ],
    recap: [
      'Water is about 1 g per mL, so the mass delivered by a tool tells you its volume. Weighing checks the tool.',
      'The scale’s smallest step should be 1% or less of the smallest delivery you weigh.',
      'Ten replicates per tool show scatter. Set the pass rules for error and CV before you collect data.',
      'A one-page protocol and a blank data table let you run the study exactly as planned.',
    ],
    words: [
      { term: 'gravimetric', means: 'measured by weight; here, finding a volume by weighing the water' },
      { term: 'resolution', means: 'the smallest step an instrument’s display can show' },
      { term: 'replicate', means: 'a repeat of the same measurement under the same conditions' },
      { term: 'protocol', means: 'a written, step-by-step method that someone else could follow' },
      { term: 'pass rule', means: 'a limit on error or spread, decided before the data, that a tool must meet' },
    ],
    homework: {
      deed: 'Write your protocol page, pass rules and a blank data sheet',
      how: '1) Choose three volume tools and their targets, such as a 10 mL oral syringe (10 mL), a tablespoon (about 14.8 mL) and a quarter-cup measure (about 59 mL). 2) Check your scale’s smallest step and use the resolution rule to confirm it is good enough. 3) Write a one-page protocol: question, tools, targets, steps, ten replicates a tool, and what to do with a spill. 4) Write two pass rules, such as error within ±3% and CV within 2%. 5) Make a spreadsheet with columns for tool, replicate, grams and notes. Save all three pages. This study is for practice, never for measuring medicine.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bioc201-14',
    title: 'Project: run the study cleanly',
    minutes: 13,
    goals: [
      'Set up a balance and a bench so the readings can be trusted',
      'Run replicates the same way every time and record raw data as it happens',
      'Handle a spill or odd reading without breaking your own rules',
    ],
    steps: [
      {
        say: 'Today the plan meets the bench. Good measurement is mostly discipline: same steps, same order, honest notes. Cleverness matters much less.',
        board: {
          title: 'BIOC 201 · Lesson 14: Run it',
          lines: [
            'Set up the bench and the scale',
            'Run every replicate the same way',
            'Mix up the order of the tools',
            'Record the raw number, the moment you read it',
          ],
        },
      },
      { say: 'Choose a place first. A scale wants a flat, hard, steady surface, away from drafts, with nothing leaning on it. A wobbly counter ruins the last digit.' },
      { say: 'Keep a towel nearby. Spills happen, and a wet scale can read wrong and can be damaged.' },
      {
        say: 'Set up like a technician. Five minutes of preparation prevents most of the problems people meet halfway through.',
        board: {
          title: 'Bench setup checklist',
          lines: [
            'Scale level, on a hard surface, away from drafts',
            'Switch it on and let it warm up a minute',
            'One cup for the scale, one jug of room-temperature water',
            'Notebook open, pen ready, data sheet open',
            'Phone off, or put away',
          ],
        },
      },
      { say: 'Use the same water and the same cup for the whole study. Tap water at room temperature is fine. Cold water sweats on the cup and can change the mass.' },
      { say: 'Warming up and taring are small steps. Skipping them is how a whole afternoon of readings ends up a few tenths of a gram off.' },
      {
        say: 'Each replicate follows the same short routine, so differences in the numbers come from the tool and not from you.',
        board: {
          title: 'One replicate, the same way each time',
          lines: [
            'Put the empty cup on the scale and tare it to zero',
            'Fill the tool to its mark, eye level with the line',
            'Deliver the water into the cup the same way',
            'Wait for the display to settle, then read and record',
          ],
        },
      },
      { say: 'On the syringe, read the bottom of the curve, the meniscus, at eye level. Looking from above or below shifts the volume and adds error.' },
      { say: 'Do not run all ten of one tool, then all ten of the next. Alternate A, B, C, A, B, C, so slow drift in the scale or your technique spreads evenly.' },
      {
        check: {
          ask: 'Why alternate tools A, B, C, A, B, C instead of running ten of one tool first?',
          replies: [
            'It is faster',
            'So any slow drift, such as scale warm-up or tiring, affects all tools about equally',
            'So tool A gets the best results',
          ],
          right: 1,
          why: 'Slow changes in the scale or in you would otherwise land on only the last tool. Mixing the order spreads them across all tools, so they cannot fake a difference.',
        },
      },
      {
        solve: {
          title: 'Does the density matter?',
          prompt: 'A tool delivers water with a mass of 9.60 g. Water at room temperature is 0.998 g per mL. How many mL did it deliver? Give two decimals.',
          answer: 9.62,
          tolerance: 0.01,
          unit: 'mL',
          hints: [
            'Volume = mass ÷ density.',
            '9.60 ÷ 0.998 = 9.62 mL, only 0.02 more than the grams.',
          ],
          solution: 'Volume = mass ÷ density = 9.60 g ÷ 0.998 g/mL = 9.62 mL. The density correction is only about 0.2%, so treating 1 g as 1 mL is fine here.',
        },
      },
      {
        say: 'Write each number down the instant you read it. Memory edits things. And write down anything odd, even if it seems small, like a drip or a bubble.',
        board: {
          title: 'Record like a scientist',
          lines: [
            'Raw reading in grams, straight into the sheet',
            'Time or order number',
            'A note for anything odd: drip, bubble, spill, bump',
            'Never fix or round a reading afterward',
          ],
        },
      },
      {
        check: {
          ask: 'During replicate 7 of tool B, a few drops run down the outside of the cup before you weigh. What do you do?',
          replies: [
            'Delete it and pretend it never happened',
            'Record the reading, note the drops, and apply your pre-set rule for odd values',
            'Round it up to the target',
          ],
          right: 1,
          why: 'The reading stays in the record with a note. If your rule says to exclude spills, you exclude it openly. Deleting or rounding is how hidden bias creeps in.',
        },
      },
      { say: 'Do not watch the running average while you work. If you see it creeping toward a number you like, it is hard to resist nudging the next reading.' },
      {
        lab: {
          title: 'Run a set of replicates',
          at: 0,
          intro: 'At the demonstration table I have a balance, a 10 mL syringe, a jug of water and a data sheet. Run the first replicates with me.',
          steps: [
            {
              do: 'Level the balance and tare the cup',
              see: 'The bubble sits centered in its level. With the empty cup on the pan and the tare pressed, the display reads 0.0 g and holds steady.',
            },
            {
              do: 'Deliver 10 mL from the syringe',
              ask: 'The scale reads 9.8 g. What goes in the data sheet?',
              replies: ['9.8 g and the replicate number', '10.0 g, because that was the target', '9.8 g after a second try to improve it'],
              right: 0,
              why: 'You record exactly what the display shows. A second try to get a better number is a different replicate, not a correction.',
            },
            {
              do: 'Weigh replicate 2 with the cup slipping',
              ask: 'The cup slips, 2 mL runs onto the bench, and the scale shows 7.7 g. What do you do?',
              replies: ['Round it up to 10.0 g', 'Delete the line and say nothing', 'Record 7.7 g with a note "spilled", redo the replicate, and decide by your rule'],
              right: 2,
              why: 'The note preserves the story. Your pre-set rule decides whether a spilled replicate counts, and the decision is written in the open.',
            },
            {
              do: 'Finish ten and save the sheet',
              see: 'Ten rows are filled for the syringe. You save the sheet, take a photo of the notebook page, and write the time. Nothing is calculated yet.',
            },
          ],
          record: 'In your own words: what would you change in your setup so a spill is less likely?',
          after: 'Good habits make the clean runs easy and the odd runs easy to explain.',
        },
      },
      {
        note: {
          prompt: 'Write the setup and one-replicate routine as five numbered steps you can follow without thinking. Add one thing you will watch out for.',
          example: '1) Tare cup. 2) Fill to the mark at eye level. 3) Deliver. 4) Wait for the display to settle. 5) Record. Watch for: drips.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the real run: thirty replicates, all three tools, in mixed order, with honest notes. Next lesson we find out what they say.' },
    ],
    recap: [
      'Set up on a hard, level surface, warm up the scale, and use the same cup and water throughout.',
      'Use the same routine every replicate: tare, fill at eye level, deliver, wait, read, record.',
      'Alternate the tools so slow drift does not land on only one of them.',
      'Record raw numbers at once, with a note for anything odd. Never round, fix or delete a reading afterward.',
    ],
    words: [
      { term: 'tare', means: 'set the scale to zero with the empty container on it' },
      { term: 'meniscus', means: 'the curved surface of a liquid in a container; read it at its bottom, at eye level' },
      { term: 'drift', means: 'a slow change in an instrument or a technique over time' },
      { term: 'raw reading', means: 'the number exactly as the instrument showed it' },
    ],
    homework: {
      deed: 'Run thirty replicates, all three tools, and record raw data',
      how: '1) Set up your bench as in the checklist and let the scale warm up. 2) Run the tools in the order A, B, C, A, B, C, ... until each has ten replicates: tare the cup, fill at eye level, deliver, wait for the display, read, record. 3) Record each number in your sheet at once, with notes for anything odd, and mark spills. 4) Do not calculate anything yet. 5) Save the sheet and photograph your notebook page. Plan about 30 to 40 minutes. Water only, and wipe up spills so nobody slips.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bioc201-15',
    title: 'Project: analyze, check and improve',
    minutes: 14,
    goals: [
      'Calculate mean, SD, percent error and CV for each tool in a spreadsheet',
      'Tell a precise-but-biased tool from a scattered one and judge it against your rules',
      'Change one thing, retest, and report what happened',
    ],
    steps: [
      {
        say: 'You have thirty honest numbers. Now they get to speak. The steps are the ones from lessons 4 and 10, applied to your own data.',
        board: {
          title: 'BIOC 201 · Lesson 15: Analyze and improve',
          lines: [
            'Mean and SD for each tool',
            'Percent error against the target',
            'CV, and a chart that shows spread',
            'Compare with your rules; change one thing; retest',
          ],
        },
      },
      { say: 'Do the arithmetic in the sheet, but think before you trust it. A formula pointed at the wrong cells gives a confident wrong answer.' },
      {
        say: 'A spreadsheet does the arithmetic in four formulas. Put each tool’s ten readings in a column and use these.',
        board: {
          title: 'The four formulas',
          lines: [
            'Mean: =AVERAGE(B2:B11)',
            'SD (sample): =STDEV.S(B2:B11)',
            '% error: =ABS(mean − target) / target * 100',
            'CV %: =SD / mean * 100',
          ],
        },
      },
      {
        say: 'Here is a worked case. A tool’s five readings were 9.6, 9.7, 9.5, 9.8 and 9.6 g, against a 10 g target. Mean first.',
        board: {
          title: 'Worked example: five readings',
          lines: [
            'Readings: 9.6, 9.7, 9.5, 9.8, 9.6 → mean = 9.64',
            'SD (n − 1) ≈ 0.11',
            '% error = |9.64 − 10| ÷ 10 × 100 = 3.6%',
            'CV = 0.11 ÷ 9.64 × 100 ≈ 1.2%',
          ],
        },
      },
      { say: 'Read it as a story. The scatter is small, a CV near 1 percent, so the tool is consistent. But it is 3.6 percent low, every time. That is bias.' },
      { say: 'Each number answers one question. The mean says where the tool lands, the SD says how much it scatters, and the error says how far off it is.' },
      {
        solve: {
          title: 'Percent error',
          prompt: 'A tool aimed at 10.0 g gave a mean of 9.64 g. What is its percent error? Give one decimal.',
          answer: 3.6,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'The gap is |9.64 − 10.0|.',
            '0.36 ÷ 10.0 = 0.036. Multiply by 100.',
          ],
          solution: '|9.64 − 10.0| = 0.36 g. 0.36 ÷ 10.0 = 0.036, which is 3.6%.',
        },
      },
      {
        solve: {
          title: 'The CV',
          prompt: 'A tool has a mean of 9.6 g and an SD of 0.24 g. What is its CV, as a percent? Give one decimal.',
          answer: 2.5,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'CV is the SD divided by the mean.',
            '0.24 ÷ 9.6 = 0.025. Multiply by 100.',
          ],
          solution: 'CV = SD ÷ mean × 100 = 0.24 ÷ 9.6 × 100 = 2.5%.',
        },
      },
      {
        check: {
          ask: 'A tool has a CV of 0.8% but its mean is 5% below target. How would you describe it?',
          replies: [
            'Precise but not accurate: a consistent shortfall',
            'Accurate but not precise',
            'Both accurate and precise',
          ],
          right: 0,
          why: 'Small scatter means high precision, while a large gap from the target means poor accuracy. A steady push in one direction is systematic error.',
        },
      },
      { say: 'Systematic error has causes you can look for. One is reading the line from the wrong angle.' },
      { say: 'Others are liquid left clinging in the tool, or a tool that simply holds less than its label says.' },
      {
        check: {
          ask: 'A tool is always 5% low. Which action is most likely to help?',
          replies: [
            'Run a hundred more replicates and average them',
            'Look for the cause, such as reading angle or dead volume in the tip, and fix the technique',
            'Remove the lowest readings',
          ],
          right: 1,
          why: 'Averaging more readings cannot cancel a steady push in one direction. You have to find the cause and change something, then test again.',
        },
      },
      {
        say: 'Improving a method means changing one thing at a time. If you change three, you will never know which one worked.',
        board: {
          title: 'Change one thing, retest',
          lines: [
            'Pick the likeliest cause and one fix',
            'Run five new replicates with only that change',
            'Recalculate error and CV; compare with before',
            'Record what changed and what you found',
          ],
        },
      },
      { say: 'Also look at your chart. Plot each tool’s ten points in order. A drift up or down, or one far-off point, shows up in a picture faster than in a table.' },
      {
        lab: {
          title: 'Read three tools and pick one',
          at: 0,
          intro: 'At the demonstration table a student has put three tools’ results on cards. Judge them against her rules: error within ±3%, CV within 2%.',
          steps: [
            {
              do: 'Read card C: quarter cup, mean 56.2 g, target 59 g',
              ask: 'What is its percent error?',
              replies: ['4.7%', '2.8%', '0.05%'],
              right: 0,
              why: '|56.2 − 59| = 2.8 g, and 2.8 ÷ 59 = 0.0475, which is 4.7%. The 2.8 on its own is a mass, not a percent.',
            },
            {
              do: 'Read card A: syringe, error 0.4%, CV 0.9%',
              ask: 'Does it pass both rules?',
              replies: ['No, it fails both', 'It passes accuracy but fails precision', 'Yes, it passes both'],
              right: 2,
              why: 'An error of 0.4% is inside ±3%, and a CV of 0.9% is inside 2%. The syringe passes both.',
            },
            {
              do: 'Read card B: spoon, error 3.6%, CV 1.2%',
              ask: 'What does the card tell the student to try?',
              replies: ['Hope for a better day', 'Remove two readings to improve the average', 'Look for a cause of the steady shortfall, change one thing, and retest'],
              right: 2,
              why: 'The spoon is precise but 3.6% low, outside the rule. That is bias. She finds the likely cause, changes one thing, and runs five new replicates.',
            },
          ],
          record: 'In your own words: which tool would you trust for a measurement that matters, and why?',
          after: 'Notice how the pre-set rules make the verdicts easy. Nobody has to argue about what counts as good.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you tell a tool that is precise but biased from one that is simply scattered.',
          look: ['mean', 'target', 'spread', 'SD'],
          model: 'A biased tool has a small SD or CV but a mean that sits away from the target by a steady amount. A scattered tool has a large SD, with readings spread out. The first needs its cause fixed, the second needs steadier technique or a better tool.',
        },
      },
      { say: 'When you report a tool, give both the error and the CV. Either one alone can mislead a reader.' },
      { pause: PAUSE },
      { say: 'Your homework is the analysis and one improvement trial. Next time you finish the project and show it.' },
    ],
    recap: [
      'For each tool, calculate the mean, the sample SD, the percent error against the target and the CV.',
      'A small CV with a large error means precise but biased. Averaging more readings cannot fix a steady error.',
      'Judge each tool against the rules you set before the data, and chart the points in order to spot drift.',
      'To improve a method, change one thing, run five new replicates, recalculate and record what happened.',
    ],
    words: [
      { term: 'percent error', means: 'the gap between the measured mean and the target, as a percent of the target' },
      { term: 'CV', means: 'coefficient of variation: the SD as a percent of the mean' },
      { term: 'bias', means: 'a steady push in one direction that makes results too high or too low' },
      { term: 'dead volume', means: 'liquid that stays in a tool or tip and is not delivered' },
      { term: 'retest', means: 'repeat a measurement after one change to see whether it helped' },
    ],
    homework: {
      deed: 'Analyze your data, chart it, and retest one change',
      how: '1) In your sheet, calculate for each tool the mean, sample SD (STDEV.S), percent error against its target, and CV. 2) Make a chart of each tool’s ten readings in order. 3) Compare each tool with the pass rules you wrote in lesson 13. 4) Pick the tool that missed a rule, or the weakest one. Choose one likely cause and one fix, such as reading at eye level or wetting the tip first. 5) Run five new replicates with only that change, recalculate, and write three lines on what changed. Save the sheet and the chart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bioc201-16',
    title: 'Project: finish it and show it',
    minutes: 14,
    goals: [
      'Write a one-page report that states results honestly with their limits',
      'Turn the project into a résumé line and a 30-second interview answer',
      'Choose what to learn next in the biomedical lab path',
    ],
    steps: [
      {
        say: 'You have finished a real study. A result is not finished until someone else can read it. Today you give it a shape you can hand to anyone.',
        board: {
          title: 'BIOC 201 · Lesson 16: Finish and show it',
          lines: [
            'A one-page report',
            'A résumé line with numbers in it',
            'A 30-second answer for an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report has the same parts as a paper in a journal, only shorter. A reader should be able to scan it in a minute.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and date',
            'Question and method, in three or four sentences',
            'Table of results, with units, and a labeled chart',
            'What you found, and what limits it',
            'One sentence on what you would do next',
          ],
        },
      },
      { say: 'State results with their spread and the number of readings, so the reader knows how much weight each can carry.' },
      {
        say: 'Compare these two lines, one vague and one honest. You will write the honest kind.',
        board: {
          title: 'Report a result honestly',
          lines: [
            'Vague: "The syringe is very accurate."',
            'Honest: "Syringe: 9.98 ± 0.09 g (mean ± SD, n = 10)."',
            '"Error 0.2%; CV 0.9%; passes both rules."',
            'Limits: one scale, one person, one day, tap water',
          ],
        },
      },
      {
        solve: {
          title: 'The headline number',
          prompt: 'The syringe was aimed at 10.0 g and its mean was 9.98 g. What is its percent error? Give one decimal.',
          answer: 0.2,
          tolerance: 0.02,
          unit: '%',
          hints: [
            'The gap is |9.98 − 10.0|.',
            '0.02 ÷ 10.0 = 0.002. Multiply by 100.',
          ],
          solution: '|9.98 − 10.0| = 0.02 g. 0.02 ÷ 10.0 = 0.002, or 0.2%.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in an honest report?',
          replies: [
            'The syringe is the best measuring tool in the world',
            'The syringe averaged 9.98 g (SD 0.09, n = 10) on my scale, within my 3% rule',
            'The spoon failed, so my scale must be wrong',
          ],
          right: 1,
          why: 'The honest line gives the number, the spread, the count and the limit of what was tested. The other two claim far more than ten kitchen readings can show.',
        },
      },
      { say: 'The limits section is a strength, not an apology. Saying what your study could not tell you makes the rest more believable.' },
      { say: 'Name the file clearly, like kitchen-tools-study.pdf, with the date, so you can find it in a year.' },
      {
        say: 'Now the résumé. A good line names what you did, how, and a number. Employers skim, so the verb and the numbers do the work.',
        board: {
          title: 'A résumé line, in a formula',
          lines: [
            'Start with a strong verb: designed, ran, analyzed',
            'Say what and how: gravimetric accuracy study',
            'Add the numbers: three tools, ten readings each',
            'Name the skills and the product: spreadsheet, one-page report',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet (18 to 45 words) about this project. Start with a verb, and include a number, a method, and the statistics you used.',
          starter: 'Responsible for ',
          tests: [
            { name: '18 to 45 words', words: [18, 45] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a statistic you used', uses: 'SD|standard deviation|CV|percent error|mean' },
            { name: 'Names the method', uses: 'gravimetric|weigh|mass|balance|scale' },
            { name: 'No weak opener', lacks: '^\\s*(responsible for|helped with|worked on)' },
          ],
          hints: [
            'Begin with a verb like Designed or Ran, then say what kind of study.',
            'Add the numbers (three tools, ten readings each) and the statistics you calculated.',
          ],
          solution: 'Designed and ran a gravimetric accuracy and precision study of three kitchen volume tools (n = 10 each), calculating mean, SD, percent error and CV in a spreadsheet and reporting the results in a one-page report.',
          review: 'Look for a strong verb, the method, numbers, the statistics, and a finished product. No vague openers.',
          after: 'That one line tells an employer you can design a measurement, run it cleanly and report it honestly.',
        },
      },
      {
        say: 'In an interview, someone may say, "Tell me about a time you worked with data." You have your answer. Keep it to about thirty seconds.',
        board: {
          title: 'A 30-second answer',
          lines: [
            'Situation: I wanted to know how good my tools were',
            'Action: weighed water, ten replicates, mixed order',
            'Result: numbers, and what I found',
            'Lesson: I changed one thing and retested',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a time you worked with data. Which opening is strongest?',
          replies: [
            'I am a very careful person who loves science',
            'I ran a three-tool study, ten readings each, found the spoon 3.6% low, and retested a fix',
            'I took a class once',
          ],
          right: 1,
          why: 'A specific project with numbers and a follow-up shows what you actually did. Claims about being careful have no evidence behind them.',
        },
      },
      { say: 'Keep your work where you can find it: the report as a PDF in a cloud folder, the raw data sheet beside it, and a link you can paste in an application.' },
      {
        lab: {
          title: 'Peer review at the table',
          at: 0,
          intro: 'At the demonstration table are three student draft reports with a red pen beside them. Review them the way a lab colleague would.',
          steps: [
            {
              do: 'Read draft 1: a table of numbers with no units',
              ask: 'What is the fix?',
              replies: ['Add units to every column heading', 'Make the table bigger', 'Remove the table'],
              right: 0,
              why: 'A number without a unit is almost useless. Put grams or percent in each column heading.',
            },
            {
              do: 'Read draft 2: "Tool A is the best in the world"',
              ask: 'What should the line say instead?',
              replies: ['Tool A is clearly the best of all tools', 'Tool A: 9.98 ± 0.09 g (n = 10), within the rule on this scale', 'Tool A is good'],
              right: 1,
              why: 'The honest version gives the number, the spread, the count and where it applies. Reviewers strike words like "best in the world".',
            },
            {
              do: 'Read draft 3: a chart with no axis labels',
              see: 'You mark it: add the axis titles with units, say what each point is, and say whether the error bars show SD. A chart should be understandable on its own.',
            },
          ],
          record: 'In your own words: what is the one change that would most improve your own report?',
          after: 'Everyone gets reviewed in a lab, including the professors. It is how reports get better.',
        },
      },
      {
        note: {
          prompt: 'Write your 30-second interview answer in four sentences: situation, action, result and what you learned.',
          example: 'I wanted to know how accurate my kitchen tools were, so I weighed ten deliveries of water from each...',
        },
      },
      { pause: PAUSE },
      {
        say: 'Where next? BIOC 301, Human Biochemistry, and BIOC 302, Molecular and Cell Biology, build the science behind the bench.',
      },
      { say: 'Ask the counselor at Heartsease about your road. And in the real world, ask about helping in a campus lab.' },
      { say: 'A person who can measure carefully and write it down honestly is more useful in a lab than you might think.' },
    ],
    recap: [
      'A one-page report has a question, method, table with units, labeled chart, findings, limits and a next step.',
      'Report results as mean ± SD with n, and state the limits. Do not claim more than your readings can show.',
      'A strong résumé line starts with a verb, names the method and the numbers, and states what you produced.',
      'A 30-second interview answer gives the situation, action, result and what you learned, with specifics.',
    ],
    words: [
      { term: 'limits', means: 'what your study could not show, such as one scale, one person or one day' },
      { term: 'peer review', means: 'checking by a colleague before work is shared more widely' },
      { term: 'portfolio', means: 'a collection of your work that you can show to a reader or an employer' },
      { term: 'résumé bullet', means: 'one line on a résumé that names what you did, how, and a number' },
    ],
    homework: {
      deed: 'Finish the one-page report, a résumé line and an interview answer',
      how: '1) Write a one-page report with title, question, method, a table with units, a labeled chart, findings with mean ± SD and n, limits, and a next step. 2) Save it as a PDF and keep it beside your raw data sheet. 3) Write one résumé bullet with a verb, the method and the numbers. 4) Write your 30-second interview answer and say it aloud once, timing it. 5) Send the report to one person for comments, such as a friend or a teacher, and note one change you make. Keep the files.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are diluting a bottle of concentrated hydrochloric acid for a buffer. What is the safe order?',
    replies: [
      'Add the acid slowly to the water, stirring',
      'Add water to the acid in one quick pour',
      'Add equal amounts of each at once',
      'Warm the acid first so it mixes better',
    ],
    right: 0,
    why: 'Dilution of a strong acid releases heat. Putting the acid into a large amount of water spreads that heat safely. Water on concentrated acid can spit.',
  },
  {
    ask: 'You wrote 12 mL in your notebook, but it was really 13 mL. What is the correct fix?',
    replies: [
      'Erase it and write 13 mL',
      'Tear the page out and rewrite it',
      'Cover the 12 with correction fluid',
      'Draw one line through 12, write 13, and initial and date it',
    ],
    right: 3,
    why: 'A single line keeps the old value readable, and initials and a date show who changed it. Erasing or hiding a value looks like concealing data.',
  },
  {
    ask: 'How many grams of NaCl (58.44 g/mol) do you weigh for 250 mL of 0.20 M solution?',
    replies: ['11.69 g', '2.92 g', '14.61 g', '0.05 g'],
    right: 1,
    why: 'Moles = 0.20 M × 0.250 L = 0.050 mol. Grams = 0.050 × 58.44 = 2.92 g. Remember to convert mL to liters first.',
  },
  {
    ask: 'You have a 2 M stock. How many mL of it make 50 mL of a 0.1 M solution?',
    replies: ['4 mL', '0.25 mL', '10 mL', '2.5 mL'],
    right: 3,
    why: 'C₁V₁ = C₂V₂, so V₁ = (0.1 × 50) ÷ 2 = 2.5 mL. Add 2.5 mL of stock and then water up to 50 mL.',
  },
  {
    ask: 'A culture has 5 × 10⁷ cells per mL. You make four 1:10 serial dilutions. How many cells per mL are in the fourth tube?',
    replies: ['5 × 10³', '5 × 10⁴', '5 × 10⁶', '5 × 10¹¹'],
    right: 0,
    why: 'Four 1:10 steps divide by 10⁴. 5 × 10⁷ ÷ 10⁴ = 5 × 10³ cells per mL.',
  },
  {
    ask: 'You need to pipette 150 µL. You own a P20 (2–20 µL), a P200 (20–200 µL) and a P1000 (100–1000 µL). Which is the best choice?',
    replies: ['The P1000', 'Use the P20 several times', 'Any of them', 'The P200'],
    right: 3,
    why: 'The P200 has 150 µL comfortably in its range. The P1000 can reach it but is less accurate near the bottom of its range, and the P20 repeated adds error each time.',
  },
  {
    ask: 'Your eyepiece is 10× and you use the 100× oil immersion objective. What is the total magnification?',
    replies: ['110×', '100×', '1,000×', '10,000×'],
    right: 2,
    why: 'The lenses multiply: 10 × 100 = 1,000×. Oil immersion is used with that objective so the light is not lost at the glass and air boundary.',
  },
  {
    ask: 'A spectrophotometer reads 0.30 for a standard of 0.10 mg/mL, and 0.90 for your sample, which is in the straight-line range. What is the sample?',
    replies: ['0.60 mg/mL', '0.27 mg/mL', '0.30 mg/mL', '9.0 mg/mL'],
    right: 2,
    why: 'Absorbance is proportional to concentration. 0.90 is three times 0.30, so the sample is three times 0.10 mg/mL, or 0.30 mg/mL.',
  },
  {
    ask: 'On an agarose gel, which statement about DNA is right?',
    replies: [
      'It runs to the negative electrode, large pieces first',
      'It runs to the positive electrode, small pieces farthest',
      'It runs to the positive electrode, large pieces farthest',
      'It stays in the well until stained',
    ],
    right: 1,
    why: 'DNA is negatively charged, so it moves toward the positive electrode. The gel slows large fragments more, so small ones end up farthest from the wells.',
  },
  {
    ask: 'A balance reads 0.5 g too high on every weighing. What does averaging 100 weighings do?',
    replies: [
      'Cancels the error, since it averages out',
      'Reveals the true value, within the SD',
      'Improves precision, but the average is still about 0.5 g high',
      'Doubles the error',
    ],
    right: 2,
    why: 'A constant bias is a systematic error. Averaging reduces random scatter, so the result is precise, but every reading is shifted the same way and so is the mean.',
  },
  {
    ask: 'How many grams of copper sulfate pentahydrate (249.68 g/mol) do you weigh to make 100 mL of 0.10 M solution?',
    replies: ['1.60 g', '0.25 g', '2.50 g', '24.97 g'],
    right: 2,
    why: '0.10 mol/L × 0.100 L = 0.0100 mol. Times 249.68 g/mol is 2.50 g. The pentahydrate’s molar mass includes its water, so use the figure on the bottle.',
  },
  {
    ask: 'A colleague pricks her finger with a used needle. What is the correct sequence?',
    replies: [
      'Wash with soap and water, then report at once and get evaluated',
      'Finish the task, then mention it at the end of the shift',
      'Squeeze the finger hard and wipe it with bleach',
      'Put on a bandage and keep working',
    ],
    right: 0,
    why: 'Wash first, then report and get evaluated right away, because some preventive treatments work best when started early. Squeezing or bleach does not help.',
  },
  {
    ask: 'You plate 0.1 mL of the 10⁻⁵ tube and count 120 colonies. What is the CFU per mL of the original sample?',
    replies: ['1.2 × 10⁶', '1.2 × 10⁷', '1.2 × 10⁹', '1.2 × 10⁸'],
    right: 3,
    why: 'CFU/mL = 120 ÷ (0.1 × 10⁻⁵) = 120 ÷ 10⁻⁶ = 1.2 × 10⁸. Dividing by the volume plated and the dilution undoes both.',
  },
  {
    ask: 'The blank reads 0.05 and the curve slope is 0.50 per mg/mL. A sample diluted 1:4 reads 0.45 raw. What is the original concentration?',
    replies: ['0.80 mg/mL', '3.2 mg/mL', '3.6 mg/mL', '0.90 mg/mL'],
    right: 1,
    why: 'Subtract the blank: 0.40. Divide by the slope: 0.80 mg/mL in the diluted tube. Multiply by the dilution factor 4: 3.2 mg/mL. Skipping the blank gives 3.6.',
  },
  {
    ask: 'At 40× total magnification the field of view is 4.5 mm across. How wide is it at 100×?',
    replies: ['11.25 mm', '0.45 mm', '1.8 mm', '18 mm'],
    right: 2,
    why: 'Field times magnification stays constant. 4.5 mm × 40 ÷ 100 = 1.8 mm. Going up in magnification shrinks the field in proportion.',
  },
  {
    ask: 'A ladder’s bands halve in size every 12 mm of run. An unknown band runs 24 mm farther than the 1000 bp band. About how big is it?',
    replies: ['500 bp', '125 bp', '750 bp', '250 bp'],
    right: 3,
    why: '24 mm is two halving steps. 1000 halves to 500, then to 250 bp. Distance run is linear in the log of size, so equal distances mean equal ratios.',
  },
  {
    ask: 'A tube arrives at the lab with a name on it, but no date of birth or record number. The order lists a date of birth. What should the technician do?',
    replies: [
      'Not run it, and ask for a new, properly labeled tube per policy',
      'Run it, since the name is enough',
      'Write the date of birth on the label from the order',
      'Run it and flag the result as uncertain',
    ],
    right: 0,
    why: 'Two identifiers must match the order. A partly labeled tube cannot be tied safely to one patient, and adding identifiers yourself risks a result on the wrong chart.',
  },
  {
    ask: 'A control has a mean of 50 and an SD of 2. Two runs in a row read 54.5 and 55. What should you do?',
    replies: [
      'Release patient results, since both are inside 3 SD',
      'Reject the run and hold patient results: two in a row beyond +2 SD',
      'Delete both and rerun without recording them',
      'Move the mean to 53 so the runs pass',
    ],
    right: 1,
    why: '+2 SD is 54, and both runs are above it on the same side, so the 2-2s rule rejects the run. Deleting data or moving the limits hides the problem.',
  },
  {
    ask: 'In your PCR, the no-template control shows a band the same size as your target. What does that most likely mean?',
    replies: [
      'The reaction is working better than expected',
      'The gel ran too long',
      'The ladder was loaded in the wrong lane',
      'Contamination with target DNA: discard the reagents and repeat with fresh ones',
    ],
    right: 3,
    why: 'The no-template control has water in place of DNA, so it should show no band. A band means something in the reagents carried target DNA, and the run cannot be trusted.',
  },
  {
    ask: 'Ten weighings of a tool meant to deliver 10.0 g give a mean of 9.60 g and an SD of 0.12 g. What is the best description?',
    replies: [
      'Precise but not accurate: a steady shortfall of about 4%',
      'Accurate but not precise',
      'Both accurate and precise',
      'Neither: the error is random scatter of about 4%',
    ],
    right: 0,
    why: 'The CV is about 1.3%, so the readings agree. The mean is 0.40 g or 4% below target every time, which is systematic error that more averaging cannot fix.',
  },
];
