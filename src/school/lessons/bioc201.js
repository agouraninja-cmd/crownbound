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
];
