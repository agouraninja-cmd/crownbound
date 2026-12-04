// CHEM 301 — Biochemistry. Professor Leilani Akamu, the Retort Room (the Hall
// of Natural Sciences). Amino acids, proteins and their folding; enzymes and
// how they work; metabolism, glycolysis through cellular respiration; and the
// chemistry of copying and reading genes. Its stations: 0 the demonstration
// table (yeast in sealed flasks), 1 the gel box (Priya's protein gel, SDS-PAGE),
// 2 the spectrometer (an enzyme's colour; DNA's light at 260 nm). The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chem301-1',
    title: 'Amino acids, proteins and their folding',
    minutes: 14,
    goals: [
      'Draw an amino acid and say how the 20 differ',
      'Describe the four levels of protein structure',
      'Explain why a protein folds, and how size is read on a gel',
    ],
    steps: [
      {
        say: "Welcome to Biochemistry. I'm Professor Akamu. You know organic chemistry. Now watch those same rules build a living thing.",
        board: {
          title: 'CHEM 301 · Lesson 1: Amino acids and proteins',
          lines: [
            'Twenty amino acids, one backbone, twenty side chains',
            'The peptide bond joins them in a chain',
            'The chain folds: four levels of structure',
            'Shape is function; wrong shape is disease',
          ],
        },
      },
      { say: 'On my family’s farm I learned that a coffee bean holds proteins, sugars and oils, and roasting changes them all. Chemistry in a cup. Start small.' },
      {
        say: 'An amino acid has a central carbon, the alpha carbon. Around it: an amino group, a carboxyl group, a hydrogen and a side chain called R.',
        board: {
          title: 'An amino acid',
          lines: [
            'α-carbon in the middle, bonded to four things:',
            'H₃N⁺ (amino) · COO⁻ (carboxyl) · H · R (side chain)',
            'At body pH both ends are charged: a zwitterion',
            'R is the only part that differs among the twenty',
          ],
        },
      },
      { say: 'At cell pH the amino group holds a proton and the carboxyl has lost one. Neutral overall, charged at both ends: a zwitterion.' },
      {
        say: 'The side chain decides how an amino acid behaves. Sort the twenty by it and you get four families.',
        board: {
          title: 'Families of side chains',
          lines: [
            'Nonpolar: Ala, Val, Leu, Phe… hide from water',
            'Polar, uncharged: Ser, Thr, Asn, Gln, Cys',
            'Acidic, negative: Asp, Glu',
            'Basic, positive: Lys, Arg, His',
          ],
        },
      },
      { say: 'Cysteine is special. Two cysteines can link their sulfur atoms into a disulfide bond, a strong covalent bridge that locks a fold in place.' },
      {
        say: 'Amino acids join with a peptide bond. The carboxyl of one meets the amino group of the next, and a water molecule is lost.',
        board: {
          title: 'The peptide bond',
          lines: [
            'amino acid 1 + amino acid 2 → dipeptide + H₂O',
            'C–N bond: partial double bond, flat and rigid',
            'A chain has an N-terminus and a C-terminus',
            'Written N → C: Gly-Ala-Ser is not Ser-Ala-Gly',
          ],
        },
      },
      {
        check: {
          ask: 'At pH 7, which amino acid’s side chain would carry a negative charge, so it can bind a metal ion?',
          replies: ['Leucine, with its hydrocarbon side chain', 'Lysine, with an amino group', 'Serine, with a hydroxyl', 'Aspartate, with a carboxylate'],
          right: 3,
          why: 'Aspartate and glutamate have carboxyl side chains, which lose a proton and sit as negative carboxylates. Lysine is positive; serine and leucine carry no charge.',
        },
      },
      {
        say: 'A chain of amino acids is a protein once it folds. We describe the folding at four levels, each built on the one below.',
        board: {
          title: 'Four levels of structure',
          lines: [
            '1° primary: the sequence of amino acids',
            '2° secondary: α helix and β sheet, held by backbone H-bonds',
            '3° tertiary: the whole chain’s 3D fold, side chains pairing up',
            '4° quaternary: several chains together (hemoglobin has four)',
          ],
        },
      },
      { say: 'Why does a chain fold? Mostly to hide its oily side chains from water. They bury in a core; charged ones face out. That is the hydrophobic effect.' },
      { say: 'Around 1960 Christian Anfinsen unfolded ribonuclease with urea and a reducing agent, then removed both. It refolded and worked again.' },
      { say: 'One small change in the sequence can ruin a shape. In sickle cell disease one glutamate in hemoglobin’s beta chain is replaced by valine, an oily one.' },
      {
        solve: {
          title: 'Isoelectric point of glycine',
          prompt: 'Glycine has two ionizable groups: the carboxyl (pKa 2.34) and the amino group (pKa 9.60). At its isoelectric point, pI, the molecule has no net charge. For a neutral amino acid pI = (pKa₁ + pKa₂) ÷ 2. What is glycine’s pI?',
          answer: 5.97,
          tolerance: 0.02,
          hints: [
            'Add the two pKa values: 2.34 + 9.60.',
            'The sum is 11.94. Divide by 2.',
          ],
          solution: 'pI = (2.34 + 9.60) ÷ 2 = 11.94 ÷ 2 = 5.97. At that pH glycine is the zwitterion with no net charge, so it does not move in an electric field.',
          after: 'At a pH above its pI glycine carries a net negative charge; below it, a positive one.',
        },
      },
      {
        lab: {
          title: 'Sizing proteins on a gel',
          at: 1,
          intro: 'Come over to the gel box. Priya has a protein gel running. We will read it the way a research lab would.',
          steps: [
            {
              do: 'Prepare the samples with SDS and heat',
              see: 'SDS is a detergent. With heat it unfolds each protein and coats it in negative charge in proportion to its length. Now every chain has the same charge per unit of size.',
            },
            {
              do: 'Run the gel',
              see: 'The current pulls the proteins through the gel toward the positive end. Small proteins wriggle through quickly and travel far. Large ones lag near the top. A ladder of known sizes runs in the first lane.',
            },
            {
              do: 'Read an unknown band against the ladder',
              ask: 'Ladder bands are 75, 50, 37 and 25 kDa. The unknown sits just below the 50 band, above the 37. What is its best estimate?',
              replies: ['About 42 kDa', 'About 75 kDa', 'About 25 kDa'],
              right: 0,
              why: 'It ran farther than 50, so it is smaller than 50, but not as far as 37, so it is bigger than 37. Between them: about 42 kDa.',
            },
            {
              do: 'Run an antibody, with and without a disulfide-breaking agent',
              see: 'Without it, an antibody shows one band near 150 kDa. With the agent added, that band disappears and two appear, near 50 and near 25 kDa.',
            },
            {
              do: 'Explain what split',
              ask: 'Why did one band become two?',
              replies: ['Disulfide bonds were holding separate chains together, and the agent broke them', 'The agent cut the peptide bonds in the chain', 'The antibody was partly unfolded by heat'],
              right: 0,
              why: 'The reducing agent breaks disulfide bridges between cysteines, freeing the antibody’s heavy and light chains. Peptide bonds are far too strong for it.',
            },
          ],
          record: 'In your own words: why does SDS let you read a protein’s size from how far it moves?',
          after: 'Every protein lab does this. It is the quickest way to ask: how big is it, and is it pure?',
        },
      },
      {
        check: {
          ask: 'One mutation swaps a surface charged residue for another charged one. Another puts a charge in the oily core. Which more likely wrecks the fold?',
          replies: ['Both equally', 'The charged-for-charged swap on the surface', 'Neither; folding does not depend on the sequence', 'The oily-to-charged swap in the core'],
          right: 3,
          why: 'A charge buried in the oily core is unwelcome there and can force the chain to refold. A like-for-like swap on the surface changes little.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did Anfinsen’s experiment show that the amino acid sequence contains the instructions for folding?',
          look: ['unfolded', 'refolded', 'sequence', 'urea', 'active'],
          model: 'He unfolded ribonuclease with urea and a reducing agent, then removed both. With no cell or helper present, the chain refolded and the enzyme worked again. So the sequence holds what the fold needs.',
        },
      },
      { pause: PAUSE },
      { say: 'A folded protein is a machine with a shape. Next time: the ones that run chemistry, the enzymes.' },
    ],
    recap: [
      'An amino acid is a central carbon with an amino group, a carboxyl group, H and a side chain R; R makes the twenty differ.',
      'Peptide bonds join amino acids N to C, losing water; the bond is flat and rigid.',
      'Structure has four levels: sequence, helix and sheet, whole fold, and multi-chain assembly.',
      'The sequence drives the fold, mostly by hiding oily side chains; SDS gel electrophoresis reads size.',
    ],
    words: [
      { term: 'amino acid', means: 'a molecule with an amino group, a carboxyl group and a side chain on one central carbon' },
      { term: 'zwitterion', means: 'a molecule with both a positive and a negative charge and no net charge' },
      { term: 'peptide bond', means: 'the amide bond that joins amino acids in a protein, made with loss of water' },
      { term: 'α helix', means: 'a spiral secondary structure held by hydrogen bonds along the backbone' },
      { term: 'disulfide bond', means: 'a covalent S–S bridge between two cysteine side chains' },
      { term: 'hydrophobic effect', means: 'the driving force that buries oily side chains away from water' },
      { term: 'isoelectric point', means: 'the pH at which a molecule has no net charge' },
      { term: 'SDS-PAGE', means: 'a gel method that separates proteins by size once they are unfolded and coated in charge' },
    ],
    homework: {
      deed: 'Look at a real protein in 3D and name its parts',
      how: 'Open the free RCSB Protein Data Bank in a browser and search for "hemoglobin" (entry 1A3N is a good one). Rotate the structure. Find the four chains, the heme groups and a helix. Write down how many amino acids are in one chain, and one fact the page gives about its function.',
      link: 'https://www.rcsb.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chem301-2',
    title: 'Enzymes and how they work',
    minutes: 14,
    goals: [
      'Explain how an enzyme speeds a reaction without changing its equilibrium',
      'Use the Michaelis-Menten equation to find a rate',
      'Tell competitive from noncompetitive inhibition',
    ],
    steps: [
      {
        say: 'Look at the brass models on the shelf. Each has a pocket. That pocket is where a living cell does its chemistry, quickly and in the right place.',
        board: {
          title: 'CHEM 301 · Lesson 2: Enzymes',
          lines: [
            'Catalysts: faster, but the same equilibrium',
            'Active site: where the substrate fits',
            'Michaelis-Menten: rate versus substrate',
            'Inhibitors: how drugs slow enzymes',
          ],
        },
      },
      { say: 'Almost all enzymes are proteins. Without them, many reactions in a cell would take years. With them, they take milliseconds.' },
      {
        say: 'A reaction has a hill to climb, the activation energy. An enzyme does not change where the reaction ends. It lowers the hill.',
        board: {
          title: 'What a catalyst does',
          lines: [
            'Lowers activation energy (the transition state is eased)',
            'Does NOT change ΔG or the equilibrium',
            'Speeds forward and reverse reactions alike',
            'Is not used up: ready for the next molecule',
          ],
        },
      },
      { say: 'It does this in the active site, a pocket shaped to hold the substrate. When the substrate binds, the enzyme closes a little around it: induced fit.' },
      { say: 'Side chains do the chemistry. Chymotrypsin, a gut enzyme that cuts proteins, uses serine 195, histidine 57 and aspartate 102: a catalytic triad.' },
      {
        check: {
          ask: 'An enzyme speeds up the conversion of A to B by a million times. What does it do to the equilibrium ratio of B to A?',
          replies: ['Raises it a millionfold', 'Lowers it a millionfold', 'Leaves it unchanged', 'Makes it exactly 1'],
          right: 2,
          why: 'A catalyst speeds both directions equally, so it gets to equilibrium faster but does not move it. The ratio is set by ΔG, which the enzyme does not change.',
        },
      },
      {
        say: 'How fast does an enzyme go? More substrate raises the rate, then it flattens as every enzyme is busy. Michaelis and Menten described it in 1913.',
        board: {
          title: 'Michaelis-Menten',
          lines: [
            'v = Vmax [S] / (Km + [S])',
            'Vmax: top speed, every enzyme working',
            'Km: the [S] at which v = Vmax / 2',
            'kcat = Vmax / [E]total: turnovers per second',
          ],
        },
      },
      { say: 'Km is a useful number. A low Km means the enzyme reaches half speed with very little substrate. It is a rough sign of tight binding.' },
      { say: 'kcat is the turnover number: molecules one enzyme converts a second. Many manage hundreds to thousands. Carbonic anhydrase manages about a million.' },
      {
        solve: {
          title: 'A rate from the equation',
          prompt: 'An enzyme has Vmax = 80 µM/min and Km = 4 mM. What is its rate at [S] = 12 mM? Use v = Vmax[S] ÷ (Km + [S]).',
          answer: 60,
          tolerance: 0.5,
          unit: 'µM/min',
          hints: [
            'Plug in: v = 80 × 12 ÷ (4 + 12). Start with the bottom: 4 + 12.',
            '80 × 12 = 960, and 4 + 12 = 16. Divide.',
          ],
          solution: 'v = Vmax[S] ÷ (Km + [S]) = 80 × 12 ÷ (4 + 12) = 960 ÷ 16 = 60 µM/min. At [S] = 3 × Km the enzyme runs at three quarters of its top speed.',
          after: 'Sixty out of eighty. Past a few times Km, extra substrate buys very little.',
        },
      },
      {
        solve: {
          title: 'Turnover number',
          prompt: 'A solution has 0.0020 µM enzyme. Its Vmax is 0.60 µM of product per second. What is kcat (= Vmax ÷ [E]total), in turnovers per second?',
          answer: 300,
          tolerance: 1,
          unit: 'per second',
          hints: [
            'kcat = Vmax ÷ [E]total.',
            'Divide 0.60 by 0.0020.',
          ],
          solution: 'kcat = 0.60 µM/s ÷ 0.0020 µM = 300 per second. Each enzyme molecule converts 300 substrate molecules every second.',
        },
      },
      {
        lab: {
          title: 'Watching an enzyme work',
          at: 2,
          intro: 'Come over to the spectrometer. We are using an enzyme that turns a colourless substrate yellow. The yellow is easy to measure.',
          steps: [
            {
              do: 'Start the reaction and watch absorbance at 405 nm',
              see: 'The reading climbs in a straight line for the first minute or two, then curves over and levels off as the substrate runs low.',
            },
            {
              do: 'Pick the part of the curve to measure',
              ask: 'To find the enzyme’s true rate, where do you measure the slope?',
              replies: ['The first straight part, the initial rate', 'The flat end of the curve', 'The average of the whole curve'],
              right: 0,
              why: 'Early on, substrate is plentiful and little product has built up, so the rate is clean. Later the substrate is used up and the curve bends. Always use the initial rate.',
            },
            {
              do: 'Repeat at several substrate concentrations',
              see: 'At 1, 2, 4 and 8 mM substrate the initial rates are 20, 33, 50 and 67 µM/min. At 100 mM it is 96, and it barely rises above that however much more you add.',
            },
            {
              do: 'Read Km off the table',
              ask: 'The top speed is about 100 µM/min. At what [S] was the rate 50, half of it?',
              replies: ['1 mM', '4 mM', '8 mM'],
              right: 1,
              why: 'Km is the substrate concentration at half the top speed. Here the rate was 50 at 4 mM, so Km is about 4 mM.',
            },
            {
              do: 'Add a competitive inhibitor and repeat',
              ask: 'The inhibitor looks like the substrate. At low [S] the rate drops, but at 100 mM it returns to nearly 100. What changed?',
              replies: ['Km rose; Vmax is the same', 'Vmax fell; Km is the same', 'Both are lower'],
              right: 0,
              why: 'A competitive inhibitor fights the substrate for the same site. More substrate can outcompete it, so the top speed returns, but it takes more substrate to reach half speed: Km rises.',
            },
          ],
          record: 'In your own words: how did you find Km from the table of rates?',
          after: 'That is how real kinetics papers are done: a tube, a light and a lot of substrate concentrations.',
        },
      },
      {
        say: 'Inhibitors come in kinds. A competitive one blocks the active site: Km rises, Vmax stays. A noncompetitive one binds elsewhere: Vmax falls.',
        board: {
          title: 'Inhibitors',
          lines: [
            'Competitive: fits the active site; Km up, Vmax same',
            'Noncompetitive: binds elsewhere; Vmax down, Km same',
            'Irreversible: bonds covalently (aspirin on COX)',
            'Many drugs are inhibitors: statins, penicillin',
          ],
        },
      },
      {
        check: {
          ask: 'A statin is built to look like the substrate of HMG-CoA reductase, and it binds the active site reversibly. What happens to Km and Vmax?',
          replies: ['Both fall', 'Km stays; Vmax falls', 'Km rises; Vmax stays the same', 'Both rise'],
          right: 2,
          why: 'Binding the active site makes it a competitive inhibitor. It competes with substrate, so more substrate is needed for half speed (Km rises), but flooding the enzyme can still reach the same top speed.',
        },
      },
      { say: 'Cells tune their enzymes too. An end product often binds the pathway’s first enzyme and slows it: feedback inhibition. Nothing is overmade.' },
      { say: 'Temperature and pH matter too. Each enzyme has a best range. Too hot or too acidic and the fold is lost: it is denatured and stops working.' },
      {
        note: {
          prompt: 'In your own words, define Km and kcat and what each tells you about an enzyme. Use one example.',
          example: 'Km is the substrate level giving half top speed, so a low Km means tight binding. kcat is how many substrate molecules one enzyme turns over each second. Carbonic anhydrase has a very high kcat.',
        },
      },
      { pause: PAUSE },
      { say: 'Enzymes give the chemistry speed and shape. Next: the biggest chain of them, which turns your breakfast into ATP.' },
    ],
    recap: [
      'An enzyme lowers activation energy and speeds a reaction both ways; it does not change ΔG or equilibrium.',
      'Michaelis-Menten: v = Vmax[S] ÷ (Km + [S]); Km is the [S] at half Vmax; kcat = Vmax ÷ [E].',
      'Measure the initial rate, from the straight part of the curve.',
      'Competitive inhibitors raise Km and keep Vmax; noncompetitive ones lower Vmax and keep Km.',
    ],
    words: [
      { term: 'activation energy', means: 'the energy hill a reaction must climb; an enzyme lowers it' },
      { term: 'active site', means: 'the pocket in an enzyme where the substrate binds and reacts' },
      { term: 'induced fit', means: 'the enzyme changes shape slightly to close round its substrate' },
      { term: 'Km', means: 'the substrate concentration at which an enzyme runs at half its top speed' },
      { term: 'Vmax', means: 'an enzyme’s top speed, when every enzyme molecule is busy' },
      { term: 'kcat', means: 'turnover number: substrate molecules one enzyme converts each second' },
      { term: 'competitive inhibitor', means: 'a molecule that blocks the active site; it raises Km and leaves Vmax' },
      { term: 'feedback inhibition', means: 'an end product that slows an early enzyme of its own pathway' },
    ],
    homework: {
      deed: 'Plot a Michaelis-Menten curve by hand and read Km',
      how: 'Take Vmax = 100 and Km = 4, and work out v = 100[S] ÷ (4 + [S]) for [S] = 1, 2, 4, 8, 16 and 32. Plot [S] against v on graph paper, or in a spreadsheet. Mark Vmax and the point where v is half of it, and read off Km. Then redo the plot with a new Km of 8, and say what changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chem301-3',
    title: 'Metabolism: glycolysis and cellular respiration',
    minutes: 14,
    goals: [
      'Follow glucose through glycolysis and say what it yields',
      'Describe the citric acid cycle and the electron transport chain',
      'Work out how much ATP one glucose can make',
    ],
    steps: [
      {
        say: 'You are burning glucose right now, slowly, without a flame. The job is to catch its energy in a form a cell can spend. That form is ATP.',
        board: {
          title: 'CHEM 301 · Lesson 3: Metabolism',
          lines: [
            'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy',
            'Glycolysis: glucose → 2 pyruvate (cytoplasm)',
            'Citric acid cycle: finishes the carbon (mitochondria)',
            'Electron transport: most of the ATP',
          ],
        },
      },
      { say: 'Burn glucose in a flame and the energy is lost as heat. A cell does it in many small steps and saves a good share as ATP.' },
      { say: 'The carriers matter. NAD⁺ takes two electrons and a hydrogen and becomes NADH. FAD likewise becomes FADH₂. They carry energy to the last stage.' },
      {
        say: 'Glycolysis takes place in the cytoplasm and needs no oxygen. Ten steps turn one six-carbon glucose into two three-carbon pyruvates.',
        board: {
          title: 'Glycolysis, in two phases',
          lines: [
            'Investment: spend 2 ATP to prime the sugar',
            'Splits into two 3-carbon pieces',
            'Payoff: make 4 ATP and 2 NADH',
            'Net per glucose: 2 ATP, 2 NADH, 2 pyruvate',
          ],
        },
      },
      { say: 'The controlled step is the third one, run by phosphofructokinase. Plenty of ATP slows it down, so a cell with energy to spare stops burning sugar.' },
      {
        say: 'What happens to pyruvate depends on oxygen. With oxygen it enters the mitochondrion and loses a carbon as CO₂, becoming acetyl-CoA.',
        board: {
          title: 'The citric acid cycle',
          lines: [
            'Acetyl-CoA (2 carbons) enters; two CO₂ leave',
            'Per acetyl-CoA: 3 NADH, 1 FADH₂, 1 ATP (or GTP)',
            'Per glucose it turns twice: 6 NADH, 2 FADH₂, 2 ATP',
            'The carbons of glucose all leave as CO₂',
          ],
        },
      },
      { say: 'The carbon of the glucose you ate leaves as the CO₂ you breathe out. Breathing is how you get rid of burned food.' },
      {
        say: 'The carriers pay out at the electron transport chain. NADH hands electrons down proteins in the inner mitochondrial membrane. Oxygen waits at the end.',
        board: {
          title: 'Electron transport and ATP synthase',
          lines: [
            'Electrons pass down the chain, ending on O₂ → H₂O',
            'The chain pumps H⁺ out, building a gradient',
            'H⁺ flows back through ATP synthase, a turbine',
            'The flow turns the synthase and makes ATP',
            'About 2.5 ATP per NADH, 1.5 per FADH₂',
          ],
        },
      },
      { say: 'The gradient is the key idea. Peter Mitchell proposed it in 1961 and later won a Nobel Prize. Electron energy is stored as a proton gradient.' },
      {
        check: {
          ask: 'Cyanide blocks the last protein of the electron transport chain, where electrons reach oxygen. What happens in the cell?',
          replies: ['Electron flow stops, no gradient builds, and ATP output collapses', 'Glycolysis makes more ATP than before', 'The cell makes oxygen', 'Nothing; the citric acid cycle makes all the ATP'],
          right: 0,
          why: 'With the electrons unable to leave the chain, the pumps stop, the proton gradient fades, and ATP synthase has no flow to run on. NADH piles up and the cycle backs up.',
        },
      },
      { say: 'Count what the cell has made so far. Per glucose: carbon fully burned to CO₂, and ten NADH and two FADH₂ waiting to pay out.' },
      { say: 'Oxygen is the last stop. It takes the electrons and picks up protons, making water. That is why you breathe: oxygen is the electron sink.' },
      {
        solve: {
          title: 'Counting the ATP from one glucose',
          prompt: 'Count one glucose: glycolysis gives 2 ATP and 2 NADH; the step from pyruvate to acetyl-CoA gives 2 NADH; the citric acid cycle gives 2 ATP, 6 NADH and 2 FADH₂. Use 2.5 ATP per NADH and 1.5 per FADH₂. How many ATP in all?',
          answer: 32,
          tolerance: 0.5,
          unit: 'ATP',
          hints: [
            'Substrate-level ATP: 2 + 2 = 4. NADH in all: 2 + 2 + 6 = 10. FADH₂: 2.',
            '4 + (10 × 2.5) + (2 × 1.5) = 4 + 25 + 3.',
          ],
          solution: 'Direct ATP: 2 + 2 = 4. NADH: 2 + 2 + 6 = 10, and 10 × 2.5 = 25. FADH₂: 2 × 1.5 = 3. Total: 4 + 25 + 3 = 32 ATP. Real cells make about 30 to 32, since moving the first 2 NADH into the mitochondrion can cost a little.',
          after: 'Thirty-two against the 2 from glycolysis alone. Oxygen makes about sixteen times more ATP from the same glucose.',
        },
      },
      {
        lab: {
          title: 'Yeast with no oxygen',
          at: 0,
          intro: 'Come over to the demonstration table. Three sealed flasks, each with a balloon on the neck. Yeast is a cell that can live without oxygen.',
          steps: [
            {
              do: 'Set up the flasks and wait half an hour',
              see: 'Flask A has live yeast and sugar water. B has live yeast and plain water. C has yeast that was boiled first, and sugar water. All are kept warm.',
            },
            {
              do: 'Check the balloons',
              see: 'The balloon on A is plump and the flask smells like bread dough or beer. The balloons on B and C are flat.',
            },
            {
              do: 'Bubble the gas through limewater',
              see: 'Gas from A turns clear limewater cloudy white. That is the test for carbon dioxide.',
            },
            {
              do: 'Decide why the yeast makes alcohol',
              ask: 'In a sealed flask, with almost no oxygen, why does the yeast ferment pyruvate to ethanol and CO₂?',
              replies: ['It regenerates NAD⁺, so glycolysis can keep running', 'It makes ATP from ethanol', 'Oxygen is poisonous to yeast'],
              right: 0,
              why: 'Glycolysis needs NAD⁺ at one step. Without oxygen to reoxidize NADH, the cell dumps its electrons onto pyruvate to remake NAD⁺. Your muscles make lactate for the same reason.',
            },
          ],
          record: 'In your own words: why were flasks B and C needed in the experiment?',
          after: 'Fermentation yields only 2 ATP a glucose, but it keeps the cell alive without oxygen. Bread and beer both depend on it.',
        },
      },
      {
        check: {
          ask: 'During a sprint your muscles run short of oxygen. What do they do with pyruvate, and why?',
          replies: ['Send it to the citric acid cycle faster', 'Turn it to lactate, which regenerates NAD⁺ so glycolysis continues', 'Turn it to glucose', 'Stop all ATP making'],
          right: 1,
          why: 'Without oxygen the chain stops, so NAD⁺ must be regenerated another way. Making lactate does it, letting glycolysis keep supplying a little ATP.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the cell oxidize glucose in many small steps rather than all at once, and where does most of the ATP come from?',
          look: ['steps', 'NADH', 'electron transport', 'gradient', 'ATP synthase'],
          model: 'Many small steps let the cell capture energy in carriers like NADH instead of losing it as heat. Most of the ATP comes at the end: electrons pass down the chain, pump protons into a gradient, and ATP synthase makes ATP as the protons flow back.',
        },
      },
      { pause: PAUSE },
      { say: 'So glucose in, ATP out. The cell’s energy plan is chemistry you could write on paper. Last lesson: the molecule that holds the plan itself.' },
    ],
    recap: [
      'Glycolysis turns one glucose into 2 pyruvate, a net 2 ATP and 2 NADH, with no oxygen needed.',
      'The citric acid cycle finishes the carbon as CO₂ and fills carriers with electrons: NADH and FADH₂.',
      'The electron transport chain pumps protons; ATP synthase uses the gradient to make about 2.5 ATP per NADH and 1.5 per FADH₂.',
      'About 30–32 ATP per glucose with oxygen; fermentation only recycles NAD⁺ and nets just 2 ATP.',
    ],
    words: [
      { term: 'glycolysis', means: 'the ten-step pathway in the cytoplasm that splits glucose into two pyruvates' },
      { term: 'NADH', means: 'a carrier that holds two electrons and a hydrogen, ready to pay out in the chain' },
      { term: 'acetyl-CoA', means: 'the two-carbon molecule from pyruvate that enters the citric acid cycle' },
      { term: 'citric acid cycle', means: 'the mitochondrial cycle that finishes oxidizing carbon and loads carriers' },
      { term: 'electron transport chain', means: 'proteins in the inner mitochondrial membrane that pass electrons to oxygen and pump protons' },
      { term: 'ATP synthase', means: 'the enzyme that makes ATP as protons flow back through it' },
      { term: 'fermentation', means: 'making ethanol or lactate from pyruvate to regenerate NAD⁺ without oxygen' },
    ],
    homework: {
      deed: 'Watch yeast ferment sugar and explain the bubbles',
      how: 'Mix a half teaspoon of dry yeast and a teaspoon of sugar in half a cup of warm (not hot) water. Cover and wait 15 minutes, then note the foam. Repeat with no sugar. Write four sentences naming the pathway, the gas made and why the sugarless cup stayed flat.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chem301-4',
    title: 'Nucleic acids: the chemistry of copying and reading genes',
    minutes: 14,
    goals: [
      'Describe a nucleotide and how a strand of DNA is joined',
      'Explain how DNA polymerase copies a strand, with its direction rule',
      'Read a template strand into an mRNA and its codons',
    ],
    steps: [
      {
        say: 'We finish with the molecule that holds the plan. You will meet it as chemistry: a polymer built from a small repeating unit.',
        board: {
          title: 'CHEM 301 · Lesson 4: Nucleic acids',
          lines: [
            'The nucleotide: base + sugar + phosphate',
            'DNA is a double helix; strands run opposite ways',
            'Copying: DNA polymerase, 5′ to 3′',
            'Reading: DNA → mRNA → protein',
          ],
        },
      },
      {
        say: 'A nucleotide has three parts: a nitrogen base, a five-carbon sugar and a phosphate. The sugar is deoxyribose in DNA and ribose in RNA.',
        board: {
          title: 'The nucleotide',
          lines: [
            'Bases: A, G (two rings) · C, T, U (one ring)',
            'DNA uses A, T, G, C · RNA uses A, U, G, C',
            'Sugar carbons are numbered 1′ to 5′',
            'Base on 1′ · phosphate on 5′ · an OH on 3′',
          ],
        },
      },
      { say: 'Nucleotides join with a phosphodiester bond: the 5′ phosphate of one links to the 3′ hydroxyl of the one before. So a strand has a direction.' },
      {
        say: 'DNA is two strands wound together, running in opposite directions: antiparallel. The bases face inward and pair by hydrogen bonds.',
        board: {
          title: 'Base pairing',
          lines: [
            'A pairs with T (two hydrogen bonds)',
            'G pairs with C (three hydrogen bonds)',
            'Chargaff: A = T and G = C in double-stranded DNA',
            '5′ ATGC 3′ pairs with 3′ TACG 5′',
          ],
        },
      },
      {
        check: {
          ask: 'A DNA strand reads 5′-GATTACA-3′. What is the sequence of the strand that pairs with it, written 5′ to 3′?',
          replies: ['5′-CTAATGT-3′', '5′-TGTAATC-3′', '5′-GATTACA-3′', '5′-CUAAUGU-3′'],
          right: 1,
          why: 'The partner of GATTACA is complementary: CTAATGT, but it runs the opposite way. Written 5′ to 3′, that is read backwards: TGTAATC.',
        },
      },
      { say: 'Because G–C has three bonds and A–T two, DNA rich in G and C is harder to pull apart. It melts at a higher temperature.' },
      {
        say: 'To copy DNA, a helicase unzips the two strands and each becomes a template. The enzyme DNA polymerase builds a new partner for each.',
        board: {
          title: 'Copying DNA',
          lines: [
            'DNA polymerase adds a nucleotide to a 3′ OH',
            'So new DNA grows only 5′ → 3′',
            'It needs a primer: a short start to extend',
            'Leading strand: continuous · lagging: in Okazaki pieces',
            'Ligase seals the pieces',
          ],
        },
      },
      { say: 'The chemistry: the strand’s 3′ hydroxyl attacks the incoming nucleotide’s phosphate and pyrophosphate is released. Its breakdown drives the step on.' },
      { say: 'Polymerase proofreads: if it adds a wrong base, it backs up and cuts it out. With the cell’s repair crews, about one base in a billion ends up wrong.' },
      {
        say: 'Reading a gene is transcription. RNA polymerase reads a template strand and builds an RNA copy, with U where T would be.',
        board: {
          title: 'Transcription',
          lines: [
            'RNA polymerase reads the template 3′ → 5′',
            'It builds the RNA 5′ → 3′, no primer needed',
            'Template 3′-TAC GGA TTC-5′',
            'mRNA 5′-AUG CCU AAG-3′  (U in place of T)',
          ],
        },
      },
      {
        solve: {
          title: 'Transcribe a template strand',
          prompt: 'The template strand reads 3′-TACGCAATC-5′. What mRNA does RNA polymerase build, written 5′ to 3′ in capital letters with no spaces?',
          answer: 'AUGCGUUAG',
          hints: [
            'Pair each base: T with A, A with U, C with G, G with C. Remember, RNA has U, not T.',
            'The template’s 3′ end pairs with the mRNA’s 5′ end, so pairing left to right gives the mRNA 5′ to 3′: T→A, A→U, C→G … AUG so far.',
          ],
          solution: 'Template 3′-T A C G C A A T C-5′ pairs to A U G C G U U A G, written 5′ to 3′. The mRNA is 5′-AUGCGUUAG-3′: three codons, AUG, CGU, UAG.',
          after: 'AUG starts, CGU is arginine, and UAG says stop. Next the ribosome reads three letters at a time.',
        },
      },
      { say: 'Not all of the mRNA is read the moment it is made. In cells with a nucleus the RNA is first trimmed and capped, and then it goes out to the ribosomes.' },
      {
        say: 'Translation reads the mRNA three letters at a time. Each codon names an amino acid. A transfer RNA carries it, its anticodon pairing with the codon.',
        board: {
          title: 'Translation',
          lines: [
            'AUG = start (Met) · UAA, UAG, UGA = stop',
            '64 codons: 61 name an amino acid, 3 say stop',
            'The code is redundant: most amino acids have 2–6 codons',
            'AUG CCU AAG = Met-Pro-Lys',
            'The ribosome’s RNA makes the peptide bond',
          ],
        },
      },
      {
        check: {
          ask: 'A mutation changes one base in the third position of a codon, and the protein is unchanged. How is that possible?',
          replies: ['The ribosome ignores the third base always', 'The mutation was in a stop codon', 'The code is redundant: several codons can name the same amino acid', 'Proteins do not depend on the code'],
          right: 2,
          why: 'The genetic code is degenerate: most amino acids have more than one codon, usually differing at the third base. A change there is often silent.',
        },
      },
      {
        lab: {
          title: 'Reading DNA with light',
          at: 2,
          intro: 'Come over to the spectrometer. Nucleic acids absorb ultraviolet light at 260 nm, proteins at 280 nm. That tells us how much and how clean.',
          steps: [
            {
              do: 'Blank with the buffer',
              see: 'The spectrometer reads zero with just buffer. Now any absorbance is from the sample.',
            },
            {
              do: 'Read a DNA sample at 260 and 280 nm',
              see: 'Sample 1 reads 0.50 at 260 nm and 0.27 at 280 nm. The ratio of A260 to A280 is 1.85, close to the 1.8 expected of clean DNA.',
            },
            {
              do: 'Read a sample from a rushed extraction',
              ask: 'Sample 2 reads 0.50 at 260 and 0.40 at 280, a ratio of 1.25. What does that suggest?',
              replies: ['Protein or phenol is still in the sample', 'It is purer than sample 1', 'It is RNA'],
              right: 0,
              why: 'Proteins absorb at 280 nm, so leftover protein pulls the ratio below 1.8. A clean RNA sample would read near 2.0, higher, not lower.',
            },
            {
              do: 'Read sample 3',
              ask: 'Sample 3 reads 0.50 at 260 and 0.25 at 280, a ratio of 2.0. Which does that fit?',
              replies: ['Clean DNA', 'Clean RNA', 'Pure protein'],
              right: 1,
              why: 'Pure RNA gives an A260/A280 near 2.0, while pure DNA gives near 1.8. A pure protein would absorb mostly at 280, giving a ratio well below 1.',
            },
          ],
          record: 'In your own words: why does a purity check come before an experiment that needs DNA?',
          after: 'Labs read this number all the time. A clean sample saves a week of mystery failures.',
        },
      },
      {
        solve: {
          title: 'How much DNA is in the tube?',
          prompt: 'A 10-fold dilution of a DNA stock (1 part stock, 9 parts buffer) reads A260 = 0.40. For double-stranded DNA, an A260 of 1.0 equals 50 µg/mL. What is the concentration of the undiluted stock, in µg/mL?',
          answer: 200,
          tolerance: 1,
          unit: 'µg/mL',
          hints: [
            'First the diluted sample: 0.40 × 50 µg/mL.',
            'That is 20 µg/mL in the dilution. The stock is 10 times stronger.',
          ],
          solution: 'Diluted sample: 0.40 × 50 µg/mL = 20 µg/mL. It was diluted 10-fold, so the stock is 10 × 20 = 200 µg/mL.',
          after: 'Two hundred micrograms a milliliter is a fine yield for a quick extraction.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does DNA polymerase need a primer, and why can it only build 5′ to 3′?',
          look: ['3′', 'OH', 'primer', 'extend', 'nucleotide'],
          model: 'DNA polymerase can only add a nucleotide to an existing 3′ hydroxyl, so it needs a primer to start from, and each new nucleotide goes on the 3′ end. That makes the growth direction 5′ to 3′ only.',
        },
      },
      { pause: PAUSE },
      { say: 'From amino acids to enzymes to energy to genes. That is Biochemistry: the molecules, and the rules they follow.' },
    ],
    recap: [
      'A nucleotide is base + sugar + phosphate; strands join by phosphodiester bonds and run 5′ to 3′, antiparallel in DNA.',
      'A pairs with T (two bonds), G with C (three); GC-rich DNA melts at a higher temperature.',
      'DNA polymerase extends a primer’s 3′ OH, building 5′ to 3′ and proofreading as it goes.',
      'RNA polymerase transcribes a template into mRNA with U; ribosomes read codons: AUG starts, UAA, UAG and UGA stop.',
    ],
    words: [
      { term: 'nucleotide', means: 'a base, a sugar and a phosphate; the unit of DNA and RNA' },
      { term: 'phosphodiester bond', means: 'the link between the 3′ OH of one nucleotide and the 5′ phosphate of the next' },
      { term: 'antiparallel', means: 'running in opposite directions, as the two strands of DNA do' },
      { term: 'DNA polymerase', means: 'the enzyme that builds a new DNA strand on a template, 5′ to 3′' },
      { term: 'transcription', means: 'making an RNA copy of a gene with RNA polymerase' },
      { term: 'codon', means: 'three bases of mRNA that name one amino acid, or say stop' },
      { term: 'anticodon', means: 'the three bases on a transfer RNA that pair with a codon' },
    ],
    homework: {
      deed: 'Transcribe and translate a short gene on paper',
      how: 'Invent a template strand of 15 bases, such as 3′-TACCCGTTTAATACT-5′. Write the mRNA it makes (5′ to 3′). Then split it into codons and, using a codon table from a biochemistry book or a free online one, write the amino acid for each, stopping at a stop codon. Then change one base and say whether the protein changed.',
      link: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which amino acid side chain would carry a negative charge at the pH of a cell?',
    replies: ['Glutamate', 'Lysine', 'Leucine', 'Serine'],
    right: 0,
    why: 'Glutamate’s side chain is a carboxyl group, which loses a proton and is negative at cellular pH. Lysine is positive; leucine and serine are uncharged.',
  },
  {
    ask: 'A protein’s buried core is made of oily side chains. A mutation puts a charged side chain in one core position. What is the likely result?',
    replies: ['No effect, since folding ignores side chains', 'The protein folds tighter', 'The peptide bonds break', 'The fold is strained, since a charge does not suit the oily core'],
    right: 3,
    why: 'The hydrophobic effect drives folding, so a charge in an oily core is out of place and can strain or misfold the protein.',
  },
  {
    ask: 'On an SDS gel, a protein runs between the 50 and 37 kDa ladder bands, closer to 50. Which is the best estimate of its size?',
    replies: ['About 25 kDa', 'About 46 kDa', 'About 75 kDa', 'About 100 kDa'],
    right: 1,
    why: 'Smaller proteins run farther. Between 50 and 37, and closer to 50, puts it near 46 kDa.',
  },
  {
    ask: 'An enzyme speeds a reaction a thousandfold. What is true of the reaction’s equilibrium?',
    replies: ['It moves a thousandfold toward the products', 'It moves toward the reactants', 'It is unchanged', 'It disappears'],
    right: 2,
    why: 'A catalyst lowers the hill both ways, so it reaches equilibrium sooner without changing where it is.',
  },
  {
    ask: 'An enzyme has Vmax = 100 µM/s and Km = 5 mM. What is its rate at [S] = 5 mM?',
    replies: ['25 µM/s', '50 µM/s', '75 µM/s', '100 µM/s'],
    right: 1,
    why: 'Km is the substrate concentration at half of Vmax. At [S] = Km the rate is 50 µM/s.',
  },
  {
    ask: 'A new drug resembles an enzyme’s substrate and binds its active site reversibly. What does it do to Km and Vmax?',
    replies: ['Lowers Vmax; Km unchanged', 'Lowers both', 'Raises both', 'Raises Km; Vmax unchanged'],
    right: 3,
    why: 'It is a competitive inhibitor. Extra substrate can still outcompete it, so Vmax is the same, but half speed takes more substrate, so Km rises.',
  },
  {
    ask: 'In which place does most of the ATP from one glucose get made?',
    replies: ['ATP synthase driven by the proton gradient', 'The citric acid cycle directly', 'Glycolysis in the cytoplasm', 'The step that makes acetyl-CoA'],
    right: 0,
    why: 'Glycolysis and the cycle make only a few ATP directly. Most come from ATP synthase, driven by the proton gradient built by the electron transport chain.',
  },
  {
    ask: 'A muscle cell in a hard sprint makes lactate from pyruvate. What is the main benefit?',
    replies: ['It makes lots of ATP', 'It regenerates NAD⁺ so glycolysis can continue', 'It makes oxygen', 'It makes glucose'],
    right: 1,
    why: 'Without oxygen the chain cannot reoxidize NADH. Making lactate regenerates NAD⁺, so glycolysis keeps going and makes its 2 ATP.',
  },
  {
    ask: 'A template strand reads 3′-TACAAA-5′. What mRNA is made, written 5′ to 3′?',
    replies: ['AUGUUU', 'ATGTTT', 'UACAAA', 'TACAAA'],
    right: 0,
    why: 'Each template base is paired: T→A, A→U, C→G, A→U, A→U, A→U. The mRNA is 5′-AUGUUU-3′, with U instead of T.',
  },
  {
    ask: 'A DNA sample has an A260/A280 ratio of 1.2, well below 1.8. What is the most likely problem?',
    replies: ['The sample is RNA', 'The sample is too concentrated', 'Protein is contaminating it', 'The sample has no DNA in it'],
    right: 2,
    why: 'Protein absorbs at 280 nm, so it drags the ratio down. Clean DNA reads about 1.8 and RNA about 2.0.',
  },
];
