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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chem301-5',
    title: 'Charge, pH and the pI of a peptide',
    minutes: 12,
    goals: [
      'Use the Henderson-Hasselbalch equation to find how much of a group is charged',
      'Work out the net charge of a short peptide at a given pH',
      'Find the pI of an amino acid with a charged side chain',
    ],
    steps: [
      {
        say: 'Welcome back. In the first unit you met amino acids. Now you will use them: predicting charge, which decides how a protein behaves in a tube.',
        board: {
          title: 'CHEM 301 · Lesson 5: Charge and pI',
          lines: [
            'pH = pKa + log ([base] ÷ [acid])',
            'Each ionizable group is a little on/off switch',
            'Net charge = add up every group, ends included',
            'pI: the pH where the net charge is zero',
          ],
        },
      },
      { say: 'Why care? Charge decides whether a protein sticks to a column, which way it moves in a gel, and whether it dissolves. Labs plan around it daily.' },
      {
        say: 'The tool is the Henderson-Hasselbalch equation, from your general chemistry. It tells you how much of a group has lost its proton at a given pH.',
        board: {
          title: 'Henderson-Hasselbalch',
          lines: [
            'pH = pKa + log ([A⁻] ÷ [HA])',
            'pH = pKa → half and half',
            'pH one unit above pKa → 10 parts base to 1 part acid',
            'pH one unit below pKa → 1 part base to 10 parts acid',
          ],
        },
      },
      { say: 'Worked case. Histidine’s side chain has a pKa near 6.0. Blood is pH 7.4, which is 1.4 above it. The ratio is 10 to the 1.4: about 25 to 1.' },
      { say: 'That is 25 out of 26 parts: about 96 percent deprotonated, so mostly uncharged. Near pH 6, histidine is the one side chain that switches.' },
      {
        solve: {
          title: 'How much is deprotonated?',
          prompt: 'The same histidine side chain (pKa 6.0) sits in a buffer at pH 7.0. The pH is 1.0 above the pKa, so [base] ÷ [acid] = 10. What percent is deprotonated?',
          answer: 90.9,
          tolerance: 0.5,
          unit: '%',
          accept: ['91', '91%', '90.9%'],
          hints: [
            'A ratio of 10 to 1 means 10 parts base in a total of 10 + 1 parts.',
            '10 ÷ 11 = 0.909. Turn it into a percent.',
          ],
          solution: 'pH − pKa = 1.0, so [base] ÷ [acid] = 10. Fraction base = 10 ÷ (10 + 1) = 0.909, about 90.9 percent deprotonated.',
          after: 'One pH unit away from the pKa already gives you roughly 91 to 9.',
        },
      },
      {
        say: 'Now a whole peptide. Count its charged groups: the two ends, and each side chain. Then use the pH to decide each one.',
        board: {
          title: 'Net charge of a peptide at pH 7',
          lines: [
            'N-terminus (pKa ≈ 9): protonated, +1',
            'C-terminus (pKa ≈ 2): deprotonated, −1',
            'Lys, Arg side chains: +1 · Asp, Glu side chains: −1',
            'His (pKa ≈ 6): mostly neutral at pH 7',
            'Add them: that is the net charge',
          ],
        },
      },
      {
        check: {
          ask: 'The tripeptide Gly-Lys-Gly sits at pH 7. What is its net charge?',
          replies: ['−1', '0', '+1', '+2'],
          right: 2,
          why: 'The N-terminus is +1, the lysine side chain is +1 and the C-terminus is −1. Glycine side chains are just H. That gives +1.',
        },
      },
      { say: 'Only the two ends of a peptide are free. Every other backbone group is tied up in a peptide bond, so only the side chains add to the count.' },
      {
        say: 'The pI comes from the same count. Walk up the pH scale: at each pKa a group loses a proton. The pI is where the net charge is zero.',
        board: {
          title: 'pI of lysine (pKa 2.18, 8.95, 10.53)',
          lines: [
            'Low pH: +2 (both amines charged, COOH neutral)',
            'After pKa 2.18: +1',
            'After pKa 8.95: 0   ← the neutral form lives here',
            'After pKa 10.53: −1',
            'pI = (8.95 + 10.53) ÷ 2 = 9.74',
          ],
        },
      },
      { say: 'The rule: find the two pKa values on either side of the zero-charge form and average them. Not all three, and not just the first two.' },
      {
        solve: {
          title: 'pI of glutamate',
          prompt: 'Glutamate has three groups: α-carboxyl pKa 2.19, side-chain carboxyl pKa 4.25, amino pKa 9.67. Fully protonated it is +1. Which two pKa values bracket the zero-charge form? Average them to get the pI.',
          answer: 3.22,
          tolerance: 0.02,
          hints: [
            'Charge by stage: +1, then 0 after pKa 2.19, then −1 after pKa 4.25, then −2.',
            'Zero charge lies between 2.19 and 4.25. Add them and divide by 2.',
          ],
          solution: 'Charges: +1 → 0 at pKa 2.19 → −1 at pKa 4.25 → −2 at pKa 9.67. The neutral form lies between 2.19 and 4.25, so pI = (2.19 + 4.25) ÷ 2 = 3.22.',
          after: 'Acidic amino acids have a low pI, basic ones a high pI. Lysine was 9.74, glutamate 3.22.',
        },
      },
      { say: 'Three mistakes to watch for. Averaging the wrong pair of pKa values. Forgetting the two ends of a peptide. Mixing up the sign around the pI.' },
      { say: 'On that last one: above the pI the protein has shed protons and is negative. Below the pI it is positive. Say it aloud once.' },
      {
        check: {
          ask: 'A protein has a pI of 5.2 and sits in a buffer at pH 8.0. What is its net charge, and which way does it move in an electric field?',
          replies: ['Positive; toward the negative electrode', 'Zero; it does not move', 'Negative; toward the positive electrode', 'Positive; toward the positive electrode'],
          right: 2,
          why: 'The pH is above the pI, so the protein has lost more protons than it keeps and is negative. Negative charge moves toward the positive electrode.',
        },
      },
      { say: 'Priya uses exactly this reasoning to pick a buffer before she packs a column. Go and watch her pick the pH and the beads.' },
      {
        lab: {
          title: 'Catching a protein on a column',
          at: 0,
          intro: 'Come over to the demonstration table. Priya has set up an ion-exchange column, the workhorse of protein purification.',
          steps: [
            {
              do: 'Pack a cation-exchange column and set the buffer to pH 7',
              see: 'The beads in the column carry fixed negative charges, so they hold positively charged molecules and let negative ones pass.',
            },
            {
              do: 'Predict which protein will stick',
              ask: 'Protein A has a pI of 9.0 and protein B a pI of 4.5. At pH 7, which one is positive and will bind these beads?',
              replies: ['Protein A', 'Protein B', 'Both'],
              right: 0,
              why: 'At pH 7 protein A is below its pI of 9, so it is positive and clings to the negative beads. Protein B is above its pI, so it is negative and is repelled.',
            },
            {
              do: 'Load the mixture and wash',
              see: 'Protein B comes straight out in the wash. Protein A stays on the column. One step has already split the mixture.',
            },
            {
              do: 'Choose how to release protein A',
              ask: 'Which change lets protein A come off the beads?',
              replies: ['Add salt, or raise the pH above 9, to break its grip', 'Lower the pH to 3, so it is more positive', 'Wash longer with the same buffer'],
              right: 0,
              why: 'Salt ions compete for the beads, and a pH above 9 strips A’s positive charge. Lowering the pH only makes A more positive and holds it harder.',
            },
          ],
          record: 'In your own words: how did you use the pI to plan which buffer pH to use?',
          after: 'Many drugs you can buy, from insulin to antibodies, are purified with columns like this one.',
        },
      },
      {
        note: {
          prompt: 'In your own words, give the steps for finding the pI of an amino acid with a charged side chain.',
          example: 'List every group and its pKa. Step up the pH and track the charge from the most positive form down. Find the form with charge zero and average the pKa values on each side of it.',
        },
      },
      { pause: PAUSE },
      { say: 'Charge is the first practical use of everything in unit 1. Next time we do the same for enzymes: reading real rate data until you are sure of it.' },
    ],
    recap: [
      'Henderson-Hasselbalch: pH = pKa + log([base] ÷ [acid]); one pH unit from the pKa is about a 10 to 1 split.',
      'Net charge of a peptide: add the two ends and every charged side chain at the given pH.',
      'The pI is the average of the two pKa values on either side of the zero-charge form.',
      'Above its pI a protein is negative; below it, positive. Ion-exchange columns use exactly this.',
    ],
    words: [
      { term: 'Henderson-Hasselbalch equation', means: 'pH = pKa + log([base] ÷ [acid]), the link between pH and how much of a group is charged' },
      { term: 'pKa', means: 'the pH at which half of a group has lost its proton' },
      { term: 'net charge', means: 'the sum of all the positive and negative charges on a molecule' },
      { term: 'ion-exchange column', means: 'a column of charged beads that holds molecules of the opposite charge' },
      { term: 'pI', means: 'short for isoelectric point, the pH where a molecule’s net charge is zero' },
    ],
    homework: {
      deed: 'Work out a short peptide’s charge at three pH values',
      how: '1) Write down a peptide of 6–8 amino acids with at least one Lys, Arg, Asp or Glu in it. 2) List each group that can charge (both ends and the side chains) with its approximate pKa from your notes. 3) Work out the net charge at pH 2, pH 7 and pH 12. 4) Estimate the pI. 5) Check yourself with the free ExPASy Compute pI/Mw tool and write down how close you came.',
      link: 'https://web.expasy.org/compute_pi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chem301-6',
    title: 'Reading enzyme data: plots, units and inhibitors',
    minutes: 12,
    goals: [
      'Pick good substrate concentrations and avoid the usual rate-measuring mistakes',
      'Find Vmax and Km from a double-reciprocal plot',
      'Tell competitive from noncompetitive inhibition on the plot, and find Ki',
    ],
    steps: [
      {
        say: 'Last time we worked on charge. Today the data is rates. Real labs do not hand you Km. They hand you a table of numbers, and you have to read it.',
        board: {
          title: 'CHEM 301 · Lesson 6: Enzyme data',
          lines: [
            'Choose [S] around Km, from about 0.2×Km to 5×Km',
            '1/v against 1/[S]: a straight line',
            'y-intercept = 1/Vmax · slope = Km ÷ Vmax',
            'Inhibitors change the line in a pattern',
          ],
        },
      },
      { say: 'First, design. If Km is near 5 mM, measuring at 100 and 200 mM tells you little: both sit near top speed. Spread points on both sides of Km.' },
      {
        say: 'Michaelis-Menten is a curve. A straight line is easier to read. Take reciprocals of both sides: 1/v = (Km ÷ Vmax) × (1/[S]) + 1/Vmax. That is a line.',
        board: {
          title: 'The double-reciprocal (Lineweaver-Burk) plot',
          lines: [
            'Plot 1/v (up) against 1/[S] (across)',
            'y-intercept = 1/Vmax',
            'slope = Km ÷ Vmax',
            'x-intercept = −1/Km',
          ],
        },
      },
      { say: 'Worked case. The points are 1/[S] = 0.5 with 1/v = 0.12, and 1/[S] = 0.1 with 1/v = 0.04. Slope: (0.12 − 0.04) ÷ (0.5 − 0.1) = 0.20.' },
      { say: 'Follow the line back to 1/[S] = 0. From 0.1 to 0 the line drops 0.1 × 0.20 = 0.02, so the intercept is 0.04 − 0.02 = 0.02. Vmax = 1 ÷ 0.02 = 50.' },
      {
        solve: {
          title: 'Km from the line',
          prompt: 'Using the worked case (slope 0.20, y-intercept 0.02, so Vmax = 50 µM/min), find Km. Remember slope = Km ÷ Vmax. Km is in mM.',
          answer: 10,
          tolerance: 0.2,
          unit: 'mM',
          hints: [
            'Slope = Km ÷ Vmax, so Km = slope × Vmax.',
            '0.20 × 50.',
          ],
          solution: 'Km = slope × Vmax = 0.20 × 50 = 10 mM. Check with the x-intercept: −1/Km = −0.10, which is where the line crosses the axis.',
          after: 'Two numbers from one line, and a built-in check from the third.',
        },
      },
      { say: 'A reminder from lesson 2: use the initial rate, from the straight start of the progress curve. Wait too long and you measure the tail.' },
      {
        check: {
          ask: 'An enzyme has Km near 5 mM. Which set of substrate concentrations will best let you find Km and Vmax?',
          replies: ['100, 150 and 200 mM', '1, 2.5, 5, 10 and 25 mM', '0.001, 0.002 and 0.003 mM', 'Only 5 mM, measured five times'],
          right: 1,
          why: 'You want points well below, around and well above Km. 1 to 25 mM spans it. High values alone sit on the flat top, and one concentration gives no curve at all.',
        },
      },
      {
        say: 'Before the inhibitors, the mistakes. Most bad enzyme data comes from a few habits, and all of them are easy to catch once you know them.',
        board: {
          title: 'Mistakes that spoil enzyme data',
          lines: [
            'Measuring late, after the straight part has bent',
            'Every [S] far above Km: nothing to fit',
            'Mixing mM and µM in one table',
            'Not checking the blank (no enzyme) for drift',
            'Trusting a line through just two points',
          ],
        },
      },
      { say: 'Units deserve a second look. A tube of 0.5 mM and one of 500 µM are the same, and a table that mixes the two gives a plot that makes no sense.' },
      {
        say: 'Now inhibitors. Run the same enzyme with and without a compound, and plot both lines. Where the lines meet tells you how the compound works.',
        board: {
          title: 'Reading inhibitors from the lines',
          lines: [
            'Competitive: lines meet on the y-axis (same Vmax)',
            'The inhibited line is steeper: apparent Km is higher',
            'Noncompetitive: lines meet on the x-axis (same Km)',
            'The inhibited line has a higher y-intercept: Vmax is lower',
          ],
        },
      },
      { say: 'For a competitive inhibitor the apparent Km is Km × (1 + [I] ÷ Ki). Ki is the inhibitor’s own constant: small Ki, tight binder.' },
      {
        solve: {
          title: 'Finding Ki',
          prompt: 'Without inhibitor Km = 10 mM. With 30 µM of a competitive inhibitor, the apparent Km is 25 mM. Use Km,app = Km × (1 + [I] ÷ Ki). What is Ki in µM?',
          answer: 20,
          tolerance: 0.5,
          unit: 'µM',
          hints: [
            'Divide: 25 ÷ 10 = 2.5, so 1 + [I] ÷ Ki = 2.5.',
            '[I] ÷ Ki = 1.5, so Ki = 30 ÷ 1.5.',
          ],
          solution: 'Km,app ÷ Km = 25 ÷ 10 = 2.5 = 1 + 30 ÷ Ki. So 30 ÷ Ki = 1.5, and Ki = 30 ÷ 1.5 = 20 µM.',
          after: 'Drug companies rank their candidates by numbers like this one.',
        },
      },
      {
        check: {
          ask: 'With an inhibitor the y-intercept rises from 0.02 to 0.04, and the x-intercept is the same. What is the new Vmax, in µM/min?',
          replies: ['25', '50', '100', '12.5'],
          right: 0,
          why: 'Vmax is 1 ÷ the y-intercept: 1 ÷ 0.04 = 25 µM/min, down from 50. The same x-intercept means the same Km, so this is noncompetitive.',
        },
      },
      { say: 'Modern labs fit the curve straight from the data with software. You still draw this plot, because a line shows at a glance when a point is off.' },
      {
        lab: {
          title: 'Is the compound a competitive inhibitor?',
          at: 2,
          intro: 'Come over to the spectrometer. We have two unknown compounds, X and Y. Each is a candidate drug for the same enzyme. Let us find out how each works.',
          steps: [
            {
              do: 'Measure at 1, 2, 4 and 8 mM substrate, with and without X',
              see: 'Without X the rates are 20, 33, 50 and 67 µM/min. With X they are 9, 17, 29 and 44. Every point is lower, but by a smaller share as substrate rises.',
            },
            {
              do: 'Take reciprocals and plot both lines',
              see: 'Two straight lines. The one with X is steeper. They meet on the y-axis at 0.01.',
            },
            {
              do: 'Read what the shared y-intercept means',
              ask: 'The two lines cross at the same point on the y-axis. What does that say about X?',
              replies: ['Vmax is unchanged, so X is competitive', 'Km is unchanged, so X is noncompetitive', 'X is not an inhibitor at all'],
              right: 0,
              why: 'The y-intercept is 1/Vmax. If it does not move, the top speed is the same, and only Km rises. That is the signature of a competitive inhibitor.',
            },
            {
              do: 'Repeat with compound Y',
              see: 'The lines for Y and the control cross on the x-axis at −0.25 (that is, 1/Km), and Y’s line has a higher y-intercept.',
            },
            {
              do: 'Read compound Y',
              ask: 'The lines cross on the x-axis, and Y’s y-intercept is higher. What changed?',
              replies: ['Km is the same; Vmax is lower', 'Km is higher; Vmax is the same', 'Both are unchanged'],
              right: 0,
              why: 'The x-intercept is −1/Km, so a shared x-intercept means the same Km. A higher y-intercept means a lower Vmax. That is noncompetitive inhibition.',
            },
          ],
          record: 'In your own words: how do you tell compounds X and Y apart from the lines?',
          after: 'Modern labs fit the curve by computer, but they still look at this plot to check what the fit says.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can you tell from a double-reciprocal plot whether an inhibitor is competitive?',
          look: ['y-axis', 'Vmax', 'Km', 'steeper', 'lines'],
          model: 'Run the enzyme with and without the inhibitor and plot 1/v against 1/[S]. If the two lines meet on the y-axis, Vmax is unchanged and only Km rises, so the inhibitor is competitive.',
        },
      },
      { pause: PAUSE },
      { say: 'The reading skill, then: spread your points, take the initial rates, and let the lines tell you what the compound does. Next we put numbers on energy.' },
    ],
    recap: [
      'Choose substrate concentrations from well below to well above Km, and use initial rates.',
      'On a 1/v against 1/[S] plot: y-intercept = 1/Vmax, slope = Km ÷ Vmax, x-intercept = −1/Km.',
      'Competitive inhibitors: lines meet on the y-axis. Noncompetitive: they meet on the x-axis.',
      'For a competitive inhibitor, Km,app = Km × (1 + [I] ÷ Ki); a small Ki means a tight binder.',
    ],
    words: [
      { term: 'initial rate', means: 'the rate measured early on, before substrate runs low' },
      { term: 'double-reciprocal plot', means: 'a plot of 1/v against 1/[S] that turns the Michaelis-Menten curve into a line' },
      { term: 'apparent Km', means: 'the Km you measure in the presence of an inhibitor' },
      { term: 'Ki', means: 'the inhibitor’s dissociation constant; smaller means tighter binding' },
      { term: 'noncompetitive inhibitor', means: 'a compound that binds away from the active site and lowers Vmax without changing Km' },
    ],
    homework: {
      deed: 'Find Vmax and Km from a table of rates in a spreadsheet',
      how: '1) In Google Sheets or Excel, enter [S] = 1, 2, 4, 8, 16 mM and rates v = 11.4, 20, 32, 45.7, 58.2 µM/min. 2) In two new columns compute 1/[S] and 1/v. 3) Make a scatter chart of 1/v against 1/[S] and add a trendline. 4) Use the SLOPE and INTERCEPT functions to get both numbers. 5) Work out Vmax and Km and write them under the chart. They should land near 80 µM/min and 6 mM.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chem301-7',
    title: 'ATP bookkeeping: fat, sugar and the cost of work',
    minutes: 12,
    goals: [
      'Use coupling to see how ATP drives an unfavorable reaction',
      'Count the ATP from a fatty acid, step by step',
      'Compare the energy in a gram of fat with a gram of carbohydrate',
    ],
    steps: [
      {
        say: 'You counted the ATP from one glucose. Practice is counting it again from other fuels, and knowing where counts go wrong.',
        board: {
          title: 'CHEM 301 · Lesson 7: ATP bookkeeping',
          lines: [
            'Coupling: ΔG values of linked reactions add up',
            'Fatty acids: cut into acetyl-CoA, two carbons at a time',
            'Count carriers, then convert to ATP',
            'Fat is the denser fuel',
          ],
        },
      },
      { say: 'First, why ATP works. A reaction with positive ΔG will not go on its own. Link it to ATP hydrolysis, and the two ΔG values simply add.' },
      { say: 'That is the idea behind the word “high-energy.” ATP is not special by itself: it is a reaction that reliably gives up a lot of free energy.' },
      {
        say: 'Worked case. Glucose plus phosphate to glucose-6-phosphate has ΔG°′ of +13.8 kJ/mol. ATP hydrolysis is −30.5. Together: −16.7. The pair runs downhill.',
        board: {
          title: 'Coupling reactions',
          lines: [
            'Glucose + Pi → glucose-6-P:  +13.8 kJ/mol',
            'ATP → ADP + Pi:  −30.5 kJ/mol',
            'Coupled (hexokinase): −16.7 kJ/mol',
            'Sum the ΔG°′ values; negative means it can go',
          ],
        },
      },
      { say: 'Cells do not run the two as separate reactions. The enzyme, hexokinase here, transfers the phosphate from ATP directly to the sugar.' },
      {
        say: 'Now fat. Beta-oxidation snips a fatty acid two carbons at a time into acetyl-CoA, and each round yields one NADH and one FADH₂.',
        board: {
          title: 'Beta-oxidation of palmitate (16 carbons)',
          lines: [
            'Activation first: costs 2 ATP equivalents',
            '16 carbons → 8 acetyl-CoA, in 7 rounds',
            'Each round: 1 FADH₂ and 1 NADH',
            'Each acetyl-CoA in the cycle: 10 ATP',
          ],
        },
      },
      { say: 'For a chain of n carbons: (n ÷ 2) − 1 rounds, and n ÷ 2 acetyl-CoA. For 16 carbons that is 7 rounds and 8 acetyl-CoA.' },
      {
        check: {
          ask: 'Stearate has 18 carbons. How many rounds of beta-oxidation does it need?',
          replies: ['9', '7', '18', '8'],
          right: 3,
          why: 'Rounds = (carbons ÷ 2) − 1 = 18 ÷ 2 − 1 = 8, since the last round releases two acetyl-CoA at once. Nine acetyl-CoA come out in all.',
        },
      },
      {
        solve: {
          title: 'ATP from palmitate',
          prompt: 'Palmitate: 7 rounds each give 1 FADH₂ (1.5 ATP) and 1 NADH (2.5 ATP). The 8 acetyl-CoA each give 10 ATP through the citric acid cycle and chain. Activation costs 2 ATP. Net ATP?',
          answer: 106,
          tolerance: 0.5,
          unit: 'ATP',
          hints: [
            'Rounds: 7 × 1.5 = 10.5 and 7 × 2.5 = 17.5. Acetyl-CoA: 8 × 10 = 80.',
            '10.5 + 17.5 + 80 = 108. Then take off 2 for activation.',
          ],
          solution: 'FADH₂: 7 × 1.5 = 10.5. NADH: 7 × 2.5 = 17.5. Acetyl-CoA: 8 × 10 = 80. Total 108, minus 2 for activation = 106 ATP.',
          after: '106 from one fatty acid, against about 32 from a glucose.',
        },
      },
      { say: 'Compare per carbon. Glucose gives 32 ATP from 6 carbons: about 5.3 each. Palmitate gives 106 from 16: about 6.6 each.' },
      { say: 'Fat carbons carry more hydrogen and less oxygen, so they are more reduced and have more energy to give up. That is why fat is the dense fuel.' },
      {
        solve: {
          title: 'How efficient is the cell?',
          prompt: 'Burning one mole of glucose releases 2,840 kJ. A cell makes about 32 ATP, each worth 30.5 kJ under standard conditions. What percent of the energy is saved as ATP?',
          answer: 34.4,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'Energy saved: 32 × 30.5.',
            '32 × 30.5 = 976 kJ. Divide by 2,840 and multiply by 100.',
          ],
          solution: '32 × 30.5 = 976 kJ saved. 976 ÷ 2,840 = 0.344, about 34 percent. Inside a real cell ATP is worth more than 30.5 kJ, so the true efficiency is higher; the rest leaves as heat.',
          after: 'Warmth you feel is the other two thirds. It keeps you at body temperature.',
        },
      },
      {
        say: 'Cells decide which fuel to burn by hormones. After a meal, insulin tells cells to store sugar. Between meals, glucagon tells the liver to release it.',
        board: {
          title: 'Choosing the fuel',
          lines: [
            'Fed: insulin high; sugar used and stored',
            'Between meals: glucagon high; liver releases glucose',
            'Long fast or long exercise: fat supplies more',
            'High ATP slows the pathways; high AMP speeds them',
          ],
        },
      },
      { say: 'Most counting mistakes are small. Forgetting the 2 for activation. Counting one pyruvate, not two. Using the older 3 ATP per NADH.' },
      { say: 'That last one is why textbooks differ: older ones give 36 or 38 ATP per glucose, newer ones about 30 to 32. Always check which values a book uses.' },
      {
        check: {
          ask: 'A student gets 108 ATP from palmitate. A textbook says 106. What is the most likely slip?',
          replies: ['The student counted too few acetyl-CoA', 'The student forgot the 2 ATP for activation', 'The student used the wrong number of carbons', 'The student left out the NADH'],
          right: 1,
          why: 'The 108 is the total before activation. Taking away the 2 ATP equivalents spent to start the fatty acid gives 106.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a gram of fat hold about twice the energy of a gram of carbohydrate?',
          look: ['reduced', 'carbons', 'oxidized', 'ATP', 'water'],
          model: 'Fat carbons are more reduced, with more hydrogen and less oxygen. Oxidizing them yields more NADH and FADH₂ per carbon, so more ATP. Carbohydrate already carries oxygen, so it is partly oxidized.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now count energy from sugar or fat and check your own answer. Next: the same care for DNA, with primers, copies and fragments.' },
    ],
    recap: [
      'Coupling: add the ΔG°′ values; ATP hydrolysis (−30.5 kJ/mol) can drive reactions that are uphill alone.',
      'A chain of n carbons gives n ÷ 2 acetyl-CoA in (n ÷ 2) − 1 rounds of beta-oxidation.',
      'Palmitate nets about 106 ATP: 7 FADH₂, 7 NADH and 8 acetyl-CoA, less 2 for activation.',
      'Fat is the richer fuel per carbon and per gram; about a third of glucose’s energy is saved as ATP.',
    ],
    words: [
      { term: 'coupled reaction', means: 'two reactions linked so that the downhill one drives the uphill one' },
      { term: 'beta-oxidation', means: 'the pathway that cuts a fatty acid into acetyl-CoA two carbons at a time' },
      { term: 'insulin', means: 'the hormone that tells cells to take up and store sugar after a meal' },
      { term: 'glucagon', means: 'the hormone that tells the liver to release glucose between meals' },
      { term: 'ΔG°′', means: 'the standard free-energy change of a reaction at pH 7' },
    ],
    homework: {
      deed: 'Check a food label’s Calories against fat, carbohydrate and protein',
      how: '1) Pick a packaged food from your kitchen. 2) Write down grams of fat, carbohydrate and protein per serving. 3) Multiply: fat × 9, carbohydrate × 4, protein × 4 (Calories per gram). 4) Add them and compare with the label’s Calories. 5) Write two sentences on which fuel supplies the most and why a gram of fat counts more. Optionally look up the same food in USDA FoodData Central.',
      link: 'https://fdc.nal.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chem301-8',
    title: 'DNA problems: Tm, PCR copies and gel fragments',
    minutes: 12,
    goals: [
      'Estimate a primer’s melting temperature from its bases',
      'Predict how many copies a PCR makes',
      'Read the fragments of a restriction digest, and say what a mutation does',
    ],
    steps: [
      {
        say: 'Time to use the nucleic acid unit. Three jobs come up in every molecular biology lab: designing a primer, predicting a PCR, and reading a digest.',
        board: {
          title: 'CHEM 301 · Lesson 8: DNA problems',
          lines: [
            'Tm ≈ 2 (A+T) + 4 (G+C), for short primers',
            'PCR: copies = start × 2 to the number of cycles',
            'Digest: fragments add up to the whole',
            'Check what a mutation does to the codon',
          ],
        },
      },
      { say: 'PCR copies DNA in a machine that heats and cools. A primer starts each copy: a short strand of 18 to 25 bases matching the start of your target.' },
      { say: 'You need two primers, one for each end of the piece you want. Each cycle melts the strands, lets the primers stick, and lets polymerase extend them.' },
      {
        say: 'A primer must stick at the right temperature. A rough rule for short ones is the Wallace rule: 2 degrees for each A or T, and 4 for each G or C.',
        board: {
          title: 'Melting temperature of a primer',
          lines: [
            'Tm ≈ 2 × (number of A and T) + 4 × (number of G and C)',
            'Good for primers of about 14 to 20 bases',
            'Real labs use software for finer values',
            'Set the annealing step a few degrees below Tm',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate a primer’s Tm',
          prompt: 'A primer reads 5′-ATGAAACCTGGCGATTACGT-3′. It has 6 A, 5 T, 5 G and 4 C. Use the Wallace rule, Tm = 2(A+T) + 4(G+C). What is its Tm in °C?',
          answer: 58,
          tolerance: 0.5,
          unit: '°C',
          hints: [
            'A + T = 6 + 5 = 11. G + C = 5 + 4 = 9.',
            '2 × 11 = 22 and 4 × 9 = 36. Add them.',
          ],
          solution: 'A + T = 11, so 2 × 11 = 22. G + C = 9, so 4 × 9 = 36. Tm = 22 + 36 = 58 °C. Two primers for the same PCR should have Tm values within a few degrees of each other.',
          after: 'A G or C counts double an A or T. That is the three hydrogen bonds at work.',
        },
      },
      { say: 'Now the copies. Each PCR cycle doubles the target, because both strands are copied. After n cycles you have the starting amount times 2 to the n.' },
      {
        solve: {
          title: 'Copies after 10 cycles',
          prompt: 'A tube starts with 100 copies of the target. Each cycle doubles it. How many copies after 10 cycles, assuming every one works? (2¹⁰ = 1,024)',
          answer: 102400,
          accept: ['102,400', '1.024e5', '102400 copies'],
          unit: 'copies',
          hints: [
            'Copies = 100 × 2 to the 10th.',
            '100 × 1,024.',
          ],
          solution: '100 × 2¹⁰ = 100 × 1,024 = 102,400 copies. Real runs are a little less efficient, and in the end they level off as the reagents run out.',
          after: 'Twenty-five or thirty cycles is a common run, so the doubling is vast.',
        },
      },
      { say: 'A mistake to avoid: doubling is perfect only on paper. Real runs are a bit less efficient, and a primer that sticks wrongly adds extra products.' },
      { say: 'Primers can also stick to each other instead of to the template. Software checks for that, so use it before you order anything.' },
      { say: 'A control helps: run one tube with no template DNA. If a band shows up there, something in your reagents is contaminated.' },
      {
        say: 'Restriction enzymes cut DNA at a short sequence. EcoRI cuts at G^AATTC. Cut a circle twice and you get two pieces that add up to the whole.',
        board: {
          title: 'Reading a digest',
          lines: [
            'Circular plasmid, one cut: one linear piece, same size',
            'Circular plasmid, two cuts: two pieces',
            'Linear DNA, k cuts: k + 1 pieces',
            'Fragment sizes always add up to the total',
          ],
        },
      },
      {
        check: {
          ask: 'A 5,000 bp circular plasmid is cut at two sites, 1,200 bp apart on one side. What are the two fragments?',
          replies: ['1,200 bp and 1,200 bp', '2,500 bp and 2,500 bp', '1,200 bp and 3,800 bp', '5,000 bp and 1,200 bp'],
          right: 2,
          why: 'The short arc between the cuts is 1,200 bp. The rest of the circle is 5,000 − 1,200 = 3,800 bp. The two must add to 5,000.',
        },
      },
      {
        lab: {
          title: 'Reading a restriction digest on a gel',
          at: 1,
          intro: 'Come over to the gel box. Priya ran a plasmid digest this morning. Let us read it together.',
          steps: [
            {
              do: 'Find the ladder and the three sample lanes',
              see: 'Lane 1 is a ladder: 500, 1,000, 1,500, 2,000 and 3,000 bp. Lane 2 is the plasmid uncut. Lane 3 is the same plasmid cut with EcoRI.',
            },
            {
              do: 'Read lane 3',
              see: 'Two bands. One sits near 1,200 bp and one near 3,800 bp, between the 3,000 band and the top of the gel.',
            },
            {
              do: 'Check the pieces against the plasmid',
              ask: 'The two bands in lane 3 are 1,200 bp and 3,800 bp. What size is the plasmid?',
              replies: ['5,000 bp', '2,600 bp', '3,800 bp'],
              right: 0,
              why: 'The pieces of a cut plasmid always add up to the whole: 1,200 + 3,800 = 5,000 bp.',
            },
            {
              do: 'Look at the uncut plasmid in lane 2',
              ask: 'The uncut 5,000 bp plasmid ran lower than 5,000 on the ladder. Why?',
              replies: ['It is coiled up tight, so it slips through the gel faster', 'It lost some of its DNA', 'The gel was run backwards'],
              right: 0,
              why: 'Uncut plasmids are supercoiled and compact, and they move faster than a straight piece of the same size. It is a classic reason to always run an uncut lane for comparison.',
            },
          ],
          record: 'In your own words: how does adding up the fragments check your reading of the gel?',
          after: 'That is a routine check in every cloning lab, and it takes five minutes.',
        },
      },
      { say: 'Last, the job of reading a gene for mistakes. A single changed base can change a protein, or nothing at all, depending on the codon.' },
      {
        say: 'Last skill: what does a mutation do? Change one base, retranslate the codon, and compare. There are three outcomes.',
        board: {
          title: 'What a point mutation can do',
          lines: [
            'Silent: same amino acid (GAA → GAG, both Glu)',
            'Missense: different amino acid (GAG → GUG: Glu → Val)',
            'Nonsense: a stop codon appears (GAA → UAA)',
            'Missense sickle cell: Glu → Val in hemoglobin',
          ],
        },
      },
      {
        check: {
          ask: 'A mutation changes the codon GAG (glutamate) to GUG (valine) in mRNA. What kind of mutation is this?',
          replies: ['Silent', 'Nonsense', 'Missense', 'It cannot change the protein'],
          right: 2,
          why: 'One amino acid is swapped for another: that is a missense mutation. This exact change in the beta globin gene causes sickle cell disease.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the three jobs from this lesson (primer, copies, digest) and one number you would check for each.',
          example: 'Primer: Tm from the Wallace rule, two primers within a few degrees. Copies: start × 2 to the cycles. Digest: the fragments add up to the plasmid.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes practice. Next unit you will do this the way a lab does it: with real buffers, real assays and real reports.' },
    ],
    recap: [
      'The Wallace rule estimates a short primer’s Tm: 2 °C per A or T, 4 °C per G or C.',
      'PCR doubles the target each cycle: copies = start × 2 to the number of cycles, in the ideal case.',
      'Fragments of a digest add up to the whole; a circle cut twice gives two pieces.',
      'A point mutation is silent, missense or nonsense, by what it does to the codon.',
    ],
    words: [
      { term: 'primer', means: 'a short strand that starts DNA copying at a chosen spot' },
      { term: 'PCR', means: 'polymerase chain reaction: a heating and cooling cycle that doubles a chosen piece of DNA each round' },
      { term: 'Tm', means: 'melting temperature: the temperature at which half of a DNA duplex has come apart' },
      { term: 'restriction enzyme', means: 'an enzyme that cuts DNA at one short sequence' },
      { term: 'missense mutation', means: 'a change that swaps one amino acid for another' },
      { term: 'nonsense mutation', means: 'a change that turns a codon into a stop' },
    ],
    homework: {
      deed: 'Design a primer pair on paper and predict the PCR',
      how: '1) Make up a 60-base DNA sequence (A, T, G and C). 2) Your forward primer is its first 20 bases. 3) Your reverse primer is the reverse complement of its last 20 bases, written 5′ to 3′. 4) Count the bases in each primer and work out each Tm with the Wallace rule. 5) The product is 60 bp. Work out the copies after 25 cycles from 10 starting copies. 6) Optionally check against the free NCBI Primer-BLAST page.',
      link: 'https://www.ncbi.nlm.nih.gov/tools/primer-blast/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chem301-9',
    title: 'On the job: making a buffer to a client’s order',
    minutes: 12,
    goals: [
      'Turn a written request into a mass and a volume to measure out',
      'Follow the bench routine for a buffer, and say why each step is in order',
      'Read a safety data sheet and write a notebook entry for what you made',
    ],
    steps: [
      {
        say: 'Welcome to the working unit. This is how the work looks when someone pays for it. An email arrives from a scientist at a small biotech company.',
        board: {
          title: 'CHEM 301 · Lesson 9: The buffer order',
          lines: [
            '"I need 500 mL of 50 mM Tris, pH 8.0, by Thursday."',
            '"And 200 mL of 150 mM NaCl, from the 1 M stock."',
            'Your job: make it right, label it, write it down',
            'The enzyme assay depends on this being correct',
          ],
        },
      },
      { say: 'It sounds humble, but buffers are the most-made thing in any biochemistry lab. A wrong pH can make a good enzyme look dead, and cost someone a week.' },
      { say: 'Read the request for five facts: what, how much, how strong, what pH, and by when. If any is missing, ask before you weigh.' },
      { say: 'Tris is a common buffer. Its pKa is about 8.1 at 25 degrees, so it works best within one pH unit of that. pH 8.0 sits right at its center.' },
      { say: 'One catch: Tris’s pH drops about 0.03 units for each degree of warming. So set the pH at the temperature you will use it.' },
      {
        say: 'Now the arithmetic. Mass is molarity times volume times molar mass. Tris base is 121.14 grams per mole. Keep the volume in liters.',
        board: {
          title: 'How much to weigh',
          lines: [
            'grams = molarity (mol/L) × volume (L) × molar mass',
            'Tris base: 121.14 g/mol',
            '50 mM = 0.050 mol/L · 500 mL = 0.500 L',
            'Check the units cancel before you press equals',
          ],
        },
      },
      {
        solve: {
          title: 'Weigh out the Tris',
          prompt: 'The order is 500 mL of 50 mM Tris. Tris base is 121.14 g/mol. How many grams do you weigh out?',
          answer: 3.03,
          tolerance: 0.02,
          unit: 'g',
          hints: [
            'Moles needed: 0.050 mol/L × 0.500 L = 0.025 mol.',
            'Grams = 0.025 × 121.14.',
          ],
          solution: 'Moles = 0.050 × 0.500 = 0.025 mol. Mass = 0.025 × 121.14 = 3.03 g.',
          after: 'Three grams. On a balance that reads to 0.01 g, that is easy to hit.',
        },
      },
      {
        say: 'The second order is a dilution. You have 1 M sodium chloride and need 200 mL at 150 mM. The rule is C1 times V1 equals C2 times V2.',
        board: {
          title: 'Diluting a stock',
          lines: [
            'C₁ V₁ = C₂ V₂',
            'C₁ = stock concentration · V₁ = what you take',
            'C₂ = wanted concentration · V₂ = final volume',
            'Add stock to water, then top up to V₂',
          ],
        },
      },
      {
        solve: {
          title: 'Dilute the salt',
          prompt: 'You have 1 M NaCl (1000 mM). You need 200 mL of 150 mM NaCl. Using C₁V₁ = C₂V₂, how many mL of stock do you take?',
          answer: 30,
          tolerance: 0.2,
          unit: 'mL',
          hints: [
            'C₁ = 1000 mM, C₂ = 150 mM, V₂ = 200 mL. V₁ = C₂ × V₂ ÷ C₁.',
            '150 × 200 = 30,000. Divide by 1000.',
          ],
          solution: 'V₁ = C₂V₂ ÷ C₁ = 150 × 200 ÷ 1000 = 30 mL. Take 30 mL of stock and add water up to 200 mL.',
          after: 'Thirty of stock and 170 of water. The “up to” matters.',
        },
      },
      {
        check: {
          ask: 'A tech needs 100 mL of 0.1 M from a 1 M stock. She adds 10 mL of stock to 100 mL of water. What is wrong?',
          replies: ['Nothing; 10 mL of 1 M gives 0.1 M', 'The total is 110 mL, so it is too weak; make 10 mL of stock up to 100 mL', 'She used too little stock', 'The stock should be added last'],
          right: 1,
          why: 'Diluting means making up to the final volume. Ten mL of stock plus 90 mL of water makes 100 mL at 0.1 M. Adding to 100 mL of water gives 110 mL at about 0.091 M.',
        },
      },
      {
        say: 'Now the routine at the bench. The order of steps is not random. Each one is there so that the last step comes out right.',
        board: {
          title: 'The bench routine for a buffer',
          lines: [
            '1. Weigh the solid, with a clean spatula and weigh boat',
            '2. Dissolve in about 80% of the final volume',
            '3. Set the pH, a little acid or base at a time',
            '4. Make up to the final volume, then mix',
            '5. Label it, store it, and write it down',
          ],
        },
      },
      {
        say: 'Two documents guide the work. The SOP is the lab’s written recipe. The SDS, the safety data sheet, tells you what a chemical can do to you.',
        board: {
          title: 'The papers of the trade',
          lines: [
            'SOP: the lab’s approved steps for a task',
            'SDS: 16 sections on a chemical’s hazards',
            'Section 2: hazards · 4: first aid · 8: protective gear',
            'Section 13: disposal',
            'Lab notebook: what you did, with dates and initials',
          ],
        },
      },
      { say: 'To set the pH you will use dilute hydrochloric acid, not concentrated. Wear goggles, a lab coat and gloves, and add acid slowly while stirring.' },
      {
        check: {
          ask: 'A splash of a chemical lands on your hand. Which SDS section tells you the first-aid steps?',
          replies: ['Section 1, identification', 'Section 2, hazards', 'Section 4, first-aid measures', 'Section 13, disposal'],
          right: 2,
          why: 'Section 4 lists first-aid measures. Section 2 lists the hazards, 8 the protective gear and 13 the disposal. Know where the eyewash is before you need it.',
        },
      },
      {
        lab: {
          title: 'Making 500 mL of Tris buffer',
          at: 0,
          intro: 'Come over to the demonstration table. The balance, the stir plate and the pH meter are set out. Let us make the client’s buffer.',
          steps: [
            {
              do: 'Weigh 3.03 g Tris base; dissolve in about 400 mL water',
              see: 'The white powder dissolves in a minute on the stir plate. The pH meter reads 10.4, since Tris base is a base.',
            },
            {
              do: 'Bring the pH down toward 8.0',
              ask: 'The meter reads 10.4 and the target is 8.0. What do you add, a little at a time?',
              replies: ['Dilute hydrochloric acid', 'Sodium hydroxide', 'More Tris base'],
              right: 0,
              why: 'The solution is too basic, so add acid. Adding HCl turns some Tris base into Tris-HCl, the pair that makes the buffer. Add a little, then wait for the reading to settle.',
            },
            {
              do: 'Pour into a cylinder and add water to the 500 mL mark',
              see: 'The volume was about 400 mL plus the acid. Topping up now gives exactly 500 mL at the right pH.',
            },
            {
              do: 'Label the bottle',
              ask: 'What belongs on the label?',
              replies: ['Contents, concentration, pH, date and your initials', 'Only the word “buffer”', 'Just today’s date'],
              right: 0,
              why: 'A bottle with no clear label is a bottle nobody can trust. Add the temperature you set the pH at, too, since Tris moves with it.',
            },
          ],
          record: 'In your own words: why do you dissolve in less than the final volume and make up to it last?',
          after: 'That is a real buffer, made the way a working lab makes them.',
        },
      },
      { say: 'The last job is the record. A good notebook entry lets a stranger repeat exactly what you did, a year from now. Let me ask you to write one.' },
      {
        note: {
          prompt: 'Write the notebook entry for the buffer: date, what you made, the amounts, the pH and the temperature, and your initials.',
          example: 'Date. 500 mL of 50 mM Tris-HCl, pH 8.0 at 25 °C. 3.03 g Tris base in about 400 mL water, pH set with 1 M HCl, made up to 500 mL. Stored at room temperature. Initials.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the first case. Nothing in it was hard chemistry: careful arithmetic, a clear order and a clean record. Next: measuring protein.' },
    ],
    recap: [
      'Read a request for what, how much, how strong, at what pH and by when; ask if any is missing.',
      'grams = molarity × volume (in liters) × molar mass; for dilutions use C₁V₁ = C₂V₂ and make up to the final volume.',
      'Bench order for a buffer: weigh, dissolve in about 80% of the volume, set the pH, make up to volume, label.',
      'Use the SOP for the steps, the SDS for the hazards, and the notebook for a record someone else can repeat.',
    ],
    words: [
      { term: 'buffer', means: 'a solution that resists changes in pH when a little acid or base is added' },
      { term: 'molar mass', means: 'the mass of one mole of a substance, in grams per mole' },
      { term: 'stock solution', means: 'a concentrated solution you dilute to make working solutions' },
      { term: 'SOP', means: 'standard operating procedure: a lab’s written steps for a task' },
      { term: 'SDS', means: 'safety data sheet: a 16-section document on a chemical’s hazards and handling' },
    ],
    homework: {
      deed: 'Write a one-page recipe and safety note for a buffer, on paper',
      how: '1) Choose a buffer: 250 mL of 20 mM Tris at pH 7.5. 2) Work out the grams of Tris base to weigh (121.14 g/mol) and show the arithmetic. 3) Write the five bench steps in order, with the amounts. 4) Look up Tris on PubChem and note two things from its Safety and Hazards section. 5) Add the label you would put on the bottle. This is a paper exercise; do not make chemicals at home.',
      link: 'https://pubchem.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chem301-10',
    title: 'On the job: a protein assay and a standard curve',
    minutes: 12,
    goals: [
      'Explain what a standard curve is and build one from standards',
      'Read an unknown’s concentration off it, including a diluted sample',
      'Spot readings that do not belong on the curve and say what to do',
    ],
    steps: [
      {
        say: 'A manager at a protein lab leans over your bench. Three preparations of an enzyme need their protein amounts measured before anyone runs a gel.',
        board: {
          title: 'CHEM 301 · Lesson 10: The protein assay',
          lines: [
            'The request: how much protein is in each tube?',
            'The method: the Bradford assay, read at 595 nm',
            'The tool: a standard curve of known amounts',
            'The report: a table and the one thing to be careful of',
          ],
        },
      },
      { say: 'The Bradford assay uses a dye, Coomassie blue. With protein it turns from brown to blue: more protein, more blue, more absorbance at 595 nm.' },
      {
        say: 'The spectrometer gives absorbance, not concentration. To convert, you need a standard curve: tubes of a known protein at known amounts.',
        board: {
          title: 'The standard curve',
          lines: [
            'Standards: BSA at 0, 200, 400, 600, 800 µg/mL',
            'Read A₅₉₅ for each, with the 0 tube as the blank',
            'Plot absorbance against concentration',
            'Read each unknown off the line',
          ],
        },
      },
      { say: 'Standards are usually BSA, bovine serum albumin, because it is cheap and pure. Run each in duplicate so a single bad pipetting does not fool you.' },
      { say: 'In our run the standards read 0.00, 0.12, 0.24, 0.36 and 0.48. Every 200 µg/mL adds 0.12, so the slope is 0.0006 absorbance per µg/mL.' },
      {
        solve: {
          title: 'Read an unknown off the line',
          prompt: 'The standard curve is A₅₉₅ = 0.0006 × concentration (in µg/mL). An unknown sample reads A₅₉₅ = 0.30. What is its concentration?',
          answer: 500,
          tolerance: 2,
          unit: 'µg/mL',
          hints: [
            'Rearrange: concentration = absorbance ÷ 0.0006.',
            '0.30 ÷ 0.0006.',
          ],
          solution: 'Concentration = 0.30 ÷ 0.0006 = 500 µg/mL. It falls between the 400 and 600 standards, which is what we want.',
          after: 'Inside the range of the standards: a trustworthy answer.',
        },
      },
      { say: 'In a spreadsheet: enter the standards, add a scatter chart with a trendline, and use SLOPE, INTERCEPT and RSQ. An R² near 1 is a good line.' },
      { say: 'Good habits: the same volume of dye in every tube, the same wait before reading, and the unknowns in duplicate. If a pair disagrees badly, repeat it.' },
      { say: 'A dirty cuvette or a bubble in the light path can move a reading. Wipe the outside, tap out bubbles and rinse between samples.' },
      {
        say: 'The curve only speaks for the range it covers. An unknown above your top standard, or below your bottom one, is a guess, not a measurement.',
        board: {
          title: 'Stay inside the curve',
          lines: [
            'Unknown between lowest and highest standard: OK',
            'Above the top standard: dilute and read again',
            'Multiply the answer by the dilution factor',
            '1 part sample + 4 parts buffer = 5-fold dilution',
          ],
        },
      },
      {
        solve: {
          title: 'A diluted sample',
          prompt: 'A sample was too strong, so you mixed 1 part sample with 4 parts buffer (a 5-fold dilution). The diluted tube reads A₅₉₅ = 0.21. Using A = 0.0006 × concentration, what was the original sample’s concentration?',
          answer: 1750,
          accept: ['1,750', '1750 µg/mL', '1.75 mg/mL'],
          unit: 'µg/mL',
          hints: [
            'First the diluted tube: 0.21 ÷ 0.0006.',
            'That is 350 µg/mL in the tube. The original was five times stronger.',
          ],
          solution: 'Diluted tube: 0.21 ÷ 0.0006 = 350 µg/mL. The sample was diluted 5-fold, so the original is 5 × 350 = 1,750 µg/mL (1.75 mg/mL).',
          after: 'The easy slip is stopping at 350. Always multiply back.',
        },
      },
      {
        check: {
          ask: 'An unknown reads A₅₉₅ = 1.20. Your top standard reads 0.48. What should you do?',
          replies: ['Read the answer off the line anyway', 'Dilute the sample so it reads inside the standards, then multiply back', 'Subtract 0.48 and use what is left', 'Add more dye until it reads lower'],
          right: 1,
          why: 'Above the top standard the line is not proven to hold, since dye can run short. Dilute until the reading falls inside the standards, then multiply by the dilution factor.',
        },
      },
      {
        say: 'Know the limits. Coomassie binds mostly arginine and aromatic residues, so equal amounts of two proteins can read differently. BSA is a stand-in.',
        board: {
          title: 'Limits of the Bradford assay',
          lines: [
            'Different proteins give different color per mg',
            'So report “BSA equivalents”, not truth',
            'Detergents like SDS interfere with it',
            'BCA assay is a common detergent-tolerant choice',
            'Real curves bend at the top; ours is idealized',
          ],
        },
      },
      {
        check: {
          ask: 'A protein prep contains a strong detergent. Which choice is best for measuring its protein?',
          replies: ['Use the Bradford assay and ignore the detergent', 'Use a detergent-tolerant method such as BCA, or dilute the detergent below its limit', 'Add more Coomassie dye', 'Skip the blank'],
          right: 1,
          why: 'Detergents interfere with Coomassie binding and give wrong readings. Pick a method the detergent will not disturb, such as BCA, or dilute it enough to be under the kit’s stated limit.',
        },
      },
      {
        lab: {
          title: 'Running the protein assay',
          at: 2,
          intro: 'Come over to the spectrometer. The rack of standards is ready, and two unknowns wait beside it. Let us run it as a lab would.',
          steps: [
            {
              do: 'Blank with the zero tube',
              see: 'The zero tube holds dye and buffer but no protein. Set to zero, every other reading is the protein’s own color.',
            },
            {
              do: 'Read the five standards in order',
              see: 'They read 0.00, 0.12, 0.24, 0.36 and 0.48 at 595 nm. The points fall on a straight line.',
            },
            {
              do: 'Read unknown 1',
              ask: 'Unknown 1 reads 0.18. Using A = 0.0006 × concentration, what is its concentration?',
              replies: ['300 µg/mL', '108 µg/mL', '3,000 µg/mL'],
              right: 0,
              why: '0.18 ÷ 0.0006 = 300 µg/mL. It lies between the 200 and 400 standards, so the answer is inside the curve.',
            },
            {
              do: 'Read unknown 2, which is much stronger',
              see: 'It reads 0.95, well above the top standard of 0.48. You dilute 1 part sample with 3 parts buffer (4-fold) and read again: 0.26.',
            },
            {
              do: 'Work out unknown 2’s original concentration',
              ask: 'The 4-fold diluted tube reads 0.26. What was the original concentration?',
              replies: ['433 µg/mL', '1,733 µg/mL', '6,933 µg/mL'],
              right: 1,
              why: 'The tube holds 0.26 ÷ 0.0006 = 433 µg/mL. The sample was diluted 4-fold, so the original is 4 × 433 = about 1,733 µg/mL.',
            },
          ],
          record: 'In your own words: why was unknown 2 diluted and read again rather than read straight off the line?',
          after: 'That is the whole assay. A fresh technician does it in an afternoon.',
        },
      },
      {
        say: 'Now tell the manager. Keep it short: the results table, the method, any dilution, and one caution that the numbers are BSA equivalents.',
        board: {
          title: 'The reply to the manager',
          lines: [
            'Lead with the answer: the three concentrations',
            'Say how: Bradford, BSA standards, R² of the line',
            'Note any dilution factor you applied',
            'Add the caution: BSA equivalents',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you need a standard curve, and why must an unknown fall inside it?',
          look: ['standard', 'absorbance', 'known', 'range', 'dilute'],
          model: 'The spectrometer gives absorbance, so known amounts of protein let you build a line that turns absorbance into concentration. The line is proven only between the lowest and highest standards, so an unknown outside it must be diluted and re-read.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time the problem is a sequence on a page, and a colleague asking what it is.' },
    ],
    recap: [
      'A standard curve turns an absorbance into a concentration, using standards of known amounts and a blank.',
      'Read unknowns only inside the standards; above the top one, dilute, re-read and multiply back.',
      'The Bradford assay is quick, but different proteins give different color and detergents interfere.',
      'Report the table, the method, any dilution, and the BSA-equivalent caution.',
    ],
    words: [
      { term: 'absorbance', means: 'how much light a sample takes in at one wavelength' },
      { term: 'standard curve', means: 'a plot of readings from known amounts, used to read unknowns' },
      { term: 'blank', means: 'a tube with everything but the thing being measured, used as zero' },
      { term: 'dilution factor', means: 'how many times a sample was diluted; multiply the reading by it' },
      { term: 'BSA', means: 'bovine serum albumin, a cheap, pure protein used as a standard' },
    ],
    homework: {
      deed: 'Build a standard curve in a spreadsheet and read an unknown',
      how: '1) In Google Sheets or Excel, enter concentrations 0, 100, 200, 400, 800 µg/mL with absorbances 0.00, 0.06, 0.13, 0.24, 0.49. 2) Make a scatter chart with a trendline and the R² shown. 3) Use SLOPE and INTERCEPT to get the line. 4) An unknown reads 0.31: work out its concentration. 5) Another reads 0.80, above the standards: write down what you would do. 6) Save the sheet and a screenshot of the chart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chem301-11',
    title: 'On the job: identifying a protein with BLAST and UniProt',
    minutes: 12,
    goals: [
      'Run through the steps of identifying an unknown protein sequence',
      'Read a BLAST hit for identity, coverage and E-value',
      'Hand over a short, sourced summary a colleague can check',
    ],
    steps: [
      {
        say: 'A colleague sends you a text file. It holds a sequence of 330 amino acids from a sequencing run, with a note: “What is this, and how big?”',
        board: {
          title: 'CHEM 301 · Lesson 11: What is this protein?',
          lines: [
            'Input: a 330-amino-acid sequence',
            'Tools: NCBI BLAST, UniProt, RCSB PDB (all free)',
            'Output: a name, a size, a function, a source',
            'Always cite accession numbers',
          ],
        },
      },
      { say: 'This is bioinformatics, and nearly every biochemist does some. You need no code, only where to look and how to read the answer.' },
      {
        say: 'The first tool is BLAST. It compares your sequence against a database of millions of known ones and lists the closest matches, ranked.',
        board: {
          title: 'Reading a BLAST hit',
          lines: [
            'Identity: % of matched positions that are the same',
            'Query cover: how much of YOUR sequence is matched',
            'E-value: matches this good expected by chance',
            'Smaller E-value is better (1e-50 is very strong)',
          ],
        },
      },
      { say: 'Read the numbers together. A hit 95 percent identical but covering 15 percent of your sequence shares just one domain.' },
      { say: 'The E-value is how many matches this good you would expect by luck in a database that size. Very small means not luck. Near 1, ignore it.' },
      {
        check: {
          ask: 'A hit is 99% identical to your sequence but the query cover is only 15%. What is the sensible reading?',
          replies: ['Your protein is that protein', 'Only a small part of yours matches; look at the rest before naming it', 'The hit has no relation to your protein', 'The E-value must be high'],
          right: 1,
          why: 'High identity over a short stretch means one shared piece, like a domain. The other 85 percent of your protein could be something else. Look for hits with high cover as well.',
        },
      },
      { say: 'Say the top hit is 98 percent identical over the whole length, E-value zero: lactate dehydrogenase, the enzyme making lactate in lesson 3.' },
      { say: 'Check the species too. A near match from another animal still names the family; which organism your sample came from is a separate question.' },
      {
        say: 'Next, UniProt. Search for the hit’s accession and you get a curated page: its function, length, mass, domains, and links to any 3D structures.',
        board: {
          title: 'What a UniProt page tells you',
          lines: [
            'Name, organism and length in amino acids',
            'Function and where it works in the cell',
            'Reviewed (hand-checked) or unreviewed',
            'Links to structures in the PDB',
          ],
        },
      },
      {
        solve: {
          title: 'How big should it be?',
          prompt: 'The average amino acid weighs about 110 daltons (110 Da) once it is in a chain. Estimate the mass of the 330-amino-acid protein in kDa (1 kDa = 1,000 Da).',
          answer: 36.3,
          tolerance: 0.5,
          unit: 'kDa',
          hints: [
            'Multiply the number of amino acids by 110 Da.',
            '330 × 110 = 36,300 Da. Divide by 1,000.',
          ],
          solution: '330 × 110 Da = 36,300 Da = 36.3 kDa. A gel should show a band close to that, and UniProt will list the exact mass.',
          after: 'Keep 110 in your head. It gets you within about 10 percent of a real answer.',
        },
      },
      {
        solve: {
          title: 'How long is the gene?',
          prompt: 'Three DNA bases code for each amino acid, and the stop codon adds three more. How many bases long is the coding sequence for a 330-amino-acid protein?',
          answer: 993,
          unit: 'bases',
          hints: [
            'Bases for the amino acids: 330 × 3.',
            '330 × 3 = 990. Add the 3 bases of the stop codon.',
          ],
          solution: '330 amino acids × 3 = 990 bases. Add 3 for the stop codon: 993 bases (993 bp in double-stranded DNA).',
          after: 'The real gene may be longer; this is only the part that codes for the protein.',
        },
      },
      { say: 'If a hit has a structure in the PDB you can rotate it in 3D, as you did with hemoglobin in lesson 1, and find its active site.' },
      {
        say: 'Words matter. “Putative” or “hypothetical” means no one has shown what the protein does. The name is a prediction from similarity.',
        board: {
          title: 'How sure can you be?',
          lines: [
            'Similarity suggests a function; it does not prove one',
            '“Putative” and “hypothetical” mean predicted only',
            'Databases contain errors: check the source',
            'Never use this to decide a medical question',
          ],
        },
      },
      {
        check: {
          ask: 'A hit is named “putative kinase.” What does that tell you?',
          replies: ['Its kinase activity was proven in the lab', 'It was predicted to be a kinase from its sequence, but may not have been tested', 'It is not an enzyme', 'It is a kinase in every organism'],
          right: 1,
          why: '“Putative” means the name is a prediction from sequence similarity. A lab still has to show what the protein does before anyone should write it as fact.',
        },
      },
      {
        lab: {
          title: 'Does the band match the prediction?',
          at: 1,
          intro: 'Come over to the gel box. Priya ran four preparations of the protein. The prediction says 36 kDa. Let us see which ones agree.',
          steps: [
            {
              do: 'Read preparation 1',
              see: 'A single band just above the 37 kDa ladder band. That matches the prediction well.',
            },
            {
              do: 'Read preparation 2, run without a disulfide-breaking agent',
              ask: 'There is a band at 37 kDa and a second near 74 kDa, about twice the size. What is the likely explanation, and the test?',
              replies: ['A disulfide-linked dimer; add a reducing agent and see if it goes away', 'A different protein of exactly twice the mass', 'The ladder is mislabeled'],
              right: 0,
              why: 'Two chains joined by a disulfide bond run as one band of double size. A reducing agent breaks the bond and should leave only the 37 kDa band.',
            },
            {
              do: 'Read preparation 3',
              ask: 'Preparation 3 shows a band near 30 kDa and a faint smear below it. What does it suggest?',
              replies: ['Proteases clipped pieces off; keep it cold and add protease inhibitors', 'The sample is purer than the others', 'The gel ran backwards'],
              right: 0,
              why: 'A smaller band and a smear below the expected size are the sign of a protein partly chopped by proteases from the sample. Cold buffers and protease inhibitors protect it.',
            },
            {
              do: 'Read preparation 4',
              ask: 'Preparation 4 shows one band near 38.5 kDa, about 2.5 kDa heavier than predicted. What is a common reason?',
              replies: ['A purification tag added to one end', 'The protein is a different enzyme', 'The amino acids weigh more'],
              right: 0,
              why: 'Lab-made proteins often carry a short tag at one end for purification. It adds a few kDa to the band, so compare against the construct’s predicted mass, not the native one.',
            },
          ],
          record: 'In your own words: how does a gel check a prediction from the database?',
          after: 'A prediction from the database and a band from the gel: when they agree, you can trust both.',
        },
      },
      {
        say: 'Now the handoff. Keep it short and checkable, so your colleague can follow every number back to its source.',
        board: {
          title: 'The handoff to your colleague',
          lines: [
            'Top hit: name, organism, accession',
            'Identity, query cover and E-value',
            'Predicted mass and a PDB structure if there is one',
            'One caution, such as “function predicted only”',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the three-line summary you would send your colleague: what the protein is, how sure you are, and how big it should be.',
          example: 'Top BLAST hit is a lactate dehydrogenase: 98% identity, full cover, E-value 0. Predicted mass about 36 kDa. Function is predicted from similarity; the gel band should be checked at 36 to 37 kDa.',
        },
      },
      { pause: PAUSE },
      { say: 'One last lesson on the job: how to work safely, keep honest records and report a result that did not come out clean.' },
    ],
    recap: [
      'BLAST ranks known sequences by similarity; read identity, query cover and E-value together.',
      'UniProt gives a curated page: name, length, mass, function and links to structures.',
      'Estimate mass as the number of amino acids × 110 Da, and gene length as 3 × the amino acids plus 3.',
      'A name from similarity is a prediction; cite accessions and say when function is only predicted.',
    ],
    words: [
      { term: 'BLAST', means: 'a tool that compares a sequence with a database and ranks the closest matches' },
      { term: 'E-value', means: 'the number of matches this good expected by chance; smaller is stronger' },
      { term: 'query cover', means: 'the share of your sequence that a hit matches' },
      { term: 'accession number', means: 'the unique code that names one entry in a database' },
      { term: 'putative', means: 'predicted from similarity but not shown by experiment' },
      { term: 'domain', means: 'a part of a protein that folds and works as a unit' },
    ],
    homework: {
      deed: 'Look up a protein on UniProt, then BLAST it and write a summary',
      how: '1) Go to UniProt and search for human insulin (accession P01308). 2) Write down its length, its function line and how many structures the page links to. 3) Copy its sequence and run it in NCBI protein BLAST against the default database. 4) Record the top three hits from other species, with identity and E-value. 5) Write a three-line summary like the one in class, with the accessions. This is reading public data; no samples are needed.',
      link: 'https://www.uniprot.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chem301-12',
    title: 'On the job: safe work, honest records and a clear report',
    minutes: 12,
    goals: [
      'List the safety habits and biosafety basics of a working lab',
      'Keep a record that others can trust, and handle mistakes openly',
      'Write a short, honest report on a run that did not come out clean',
    ],
    steps: [
      {
        say: 'It is Friday afternoon. Your gel is done, and lane 3 is smeared. The manager wants a figure by Monday. What you do next tests a scientist.',
        board: {
          title: 'CHEM 301 · Lesson 12: Safe, honest, clear',
          lines: [
            'Safe: protect people, then protect samples',
            'Recorded: written so others can repeat it',
            'Honest: show what happened, not what you hoped',
            'Clear: a short report with a next step',
          ],
        },
      },
      { say: 'Start with safety. It is a set of habits more than rules, and the people who keep them are the ones working years later with all their fingers.' },
      {
        say: 'Every lab has the basics: coat, gloves and eye protection, no food or drink, hair tied back, and waste in its labeled container.',
        board: {
          title: 'Habits of a safe lab',
          lines: [
            'Coat, gloves and goggles on before you start',
            'Know where the eyewash and the exit are',
            'Read the SDS for anything new',
            'Waste goes in its labeled container',
            'No food, drink or phones at the bench',
          ],
        },
      },
      { say: 'Labs sort work into biosafety levels 1 to 4 by how risky the organisms are. Most teaching labs use level 1 or 2; your staff will say which.' },
      { say: 'Safety also protects your samples: change gloves between samples, label tubes before you fill them, and keep proteins on ice unless told otherwise.' },
      {
        say: 'Now the record. A lab notebook is a legal and scientific document. It is dated, written in the moment, and never tidied up afterward.',
        board: {
          title: 'Rules of a lab notebook',
          lines: [
            'Date and initial every entry as you write it',
            'Permanent ink, no loose scraps',
            'A mistake gets one line through it, never erased',
            'Record failed runs and odd results too',
            'Tape in or reference printouts and files',
          ],
        },
      },
      { say: 'Regulated labs use a checklist, ALCOA: records are attributable, legible, contemporaneous, original and accurate.' },
      { say: 'Ethics also means credit. Say where data came from and whose work you build on. Never present someone else’s result as your own.' },
      {
        check: {
          ask: 'You write the wrong volume in your notebook and notice at once. What is the right fix?',
          replies: ['Erase it and write the right one', 'Tear the page out and start again', 'Draw one line through it, write the correct value beside it, then initial and date', 'Cover it with correction fluid'],
          right: 2,
          why: 'A single line keeps the original readable, so no one can think you hid anything. Initials and a date show who changed it and when.',
        },
      },
      {
        say: 'Images and numbers need the same honesty. A figure should show what the gel really looked like, and the full original should always be kept.',
        board: {
          title: 'Honest figures and data',
          lines: [
            'Never touch up part of an image',
            'Splicing lanes? mark the joins clearly',
            'Keep the original, uncropped file',
            'Decide your rule for outliers before you look',
            'Report replicates, not just the best one',
          ],
        },
      },
      {
        check: {
          ask: 'Lane 3 smeared and the manager wants a clean figure. Which is the best thing to do?',
          replies: ['Crop lane 3 out and show the rest', 'Smooth the smear in image software', 'Show the real gel, report lane 3’s problem and rerun it', 'Say nothing and use last week’s gel'],
          right: 2,
          why: 'The real gel and an honest note let others judge for themselves, and rerunning fixes the cause. Hiding a lane or a bad result can end a scientist’s career.',
        },
      },
      {
        lab: {
          title: 'Troubleshooting a gel',
          at: 1,
          intro: 'Come over to the gel box. Priya has three gels on the bench, each with a different problem. Tell me what each one says.',
          steps: [
            {
              do: 'Look at the first gel, whose bands curve upward at the edges',
              ask: 'The bands “smile” at the edges. What is the usual cause?',
              replies: ['The gel ran too hot, so the middle ran faster; run it at lower voltage', 'The ladder is old', 'The protein is too small'],
              right: 0,
              why: 'The center of the gel heats up and runs faster than the edges. A lower voltage or a cooler room keeps the bands straight.',
            },
            {
              do: 'Look at the second gel, with one lane a smear',
              ask: 'One lane is a long smear, and the others are sharp bands. What does it suggest?',
              replies: ['That sample was degraded or overloaded', 'That sample is the purest', 'The gel is fine; smears are normal'],
              right: 0,
              why: 'A smear means a mix of many sizes, often from a sample broken down by proteases, or too much protein for the lane. Rerun with fresh sample and less of it.',
            },
            {
              do: 'Look at the third gel, with an empty lane',
              ask: 'Lane 5 shows no band at all, and the ladder is fine. What is the most likely cause?',
              replies: ['The sample was never loaded, or was too dilute', 'The protein is invisible to all gels', 'The ladder ate it'],
              right: 0,
              why: 'The ladder worked, so the gel and the stain did. An empty lane usually means the well missed the sample or too little went in. Check your loading volumes.',
            },
          ],
          record: 'In your own words: which clue on a gel tells you the sample, rather than the gel, is the problem?',
          after: 'Most failed gels are one of those three. Fix the cause before you repeat anything.',
        },
      },
      {
        solve: {
          title: 'How much to load',
          prompt: 'The protocol says to load 20 µg of protein per lane. Your sample is 2.5 µg per µL. How many µL do you load?',
          answer: 8,
          tolerance: 0.1,
          unit: 'µL',
          hints: [
            'Volume = amount wanted ÷ concentration.',
            '20 ÷ 2.5.',
          ],
          solution: 'Volume = 20 µg ÷ 2.5 µg/µL = 8 µL. Check that it fits the well: a mini-gel well holds only a few tens of µL, loading buffer included.',
          after: 'Eight microliters is a small drop. Slow, steady pipetting matters.',
        },
      },
      { say: 'Tell your manager early. A problem found on Friday is easy to fix; one hidden until Monday is not.' },
      {
        say: 'Now the report. A busy manager wants four things in this order: the result, what you did, what went wrong, and what you will do next.',
        board: {
          title: 'The honest handoff email',
          lines: [
            'Lead with the result in one sentence',
            'Say what you ran, in a line or two',
            'Name the problem plainly',
            'Say what you will do and when',
            'Attach the original image',
          ],
        },
      },
      {
        code: {
          title: 'Report a failed run honestly',
          kind: 'write',
          prompt: 'Write a short email to your manager, Dana. Lane 3 of this morning’s gel is smeared. Say what you ran, what you saw, what you think caused it, and what you will do next. About 80 to 150 words.',
          starter: 'Hi, the gel was fine, mostly. Ignore the weird lane.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Five to fourteen sentences', sentences: [5, 14] },
            { name: 'Names lane 3', uses: 'lane (3|three)', flags: 'i' },
            { name: 'Names the problem (smear, degraded or overloaded)', uses: 'smear|degrad|overload', flags: 'i' },
            { name: 'Says what you will do next (repeat, rerun or redo)', uses: '\\b(repeat|re-?run|redo)\\b', flags: 'i' },
            { name: 'Mentions the original image', uses: 'original|uncropped|attach', flags: 'i' },
            { name: 'Does not wave the problem away', lacks: '\\b(perfect|nothing wrong|ignore)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the result, then list what you ran: the protein in lanes 1 to 4 beside the ladder.',
            'Say plainly what lane 3 looked like and one likely cause, then what you will do and when, and mention the attached original.',
          ],
          solution: 'Hi Dana, this morning’s gel is done, but lane 3 is smeared. I ran the purified protein in lanes 1 to 4 next to the ladder. Lanes 1, 2 and 4 each show one clean band near 37 kDa. Lane 3 shows a smear below the band, which may mean the sample was partly degraded or overloaded. I have attached the original image, uncropped. I will repeat lane 3 this afternoon with a fresh aliquot and half the protein, and I will keep that sample on ice. I will send you the new gel as soon as it has run.',
          review: 'The professor looks for a clear result first, the problem named plainly (not hidden), a likely cause, a concrete next step with a time, and the original image offered. No blame and no excuses.',
          after: 'That email is one a manager will thank you for. Honest and short wins every time.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an honest report of a failed run help the team more than a clean-looking figure?',
          look: ['honest', 'repeat', 'trust', 'cause', 'time'],
          model: 'The team can only fix what it knows about. An honest report shows what happened, points to a cause and a next step, and keeps trust in your data. A hidden problem wastes everyone’s time later and harms your name.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the working unit. Now the last unit is yours. You will carry out one real project, start to finish, at home.' },
    ],
    recap: [
      'Safe habits: coat, gloves and goggles, no food, know the eyewash, read the SDS, waste in its container.',
      'A notebook is dated, initialed and permanent; a mistake gets one line through it, and failed runs are recorded.',
      'Honest figures: keep the original, never touch up part of an image, and report replicates.',
      'A good report leads with the result, names the problem and gives a next step with a time.',
    ],
    words: [
      { term: 'biosafety level', means: 'a 1 to 4 rating of the precautions a lab needs for the organisms it works with' },
      { term: 'ALCOA', means: 'a data checklist: attributable, legible, contemporaneous, original and accurate' },
      { term: 'data integrity', means: 'keeping records complete, truthful and unaltered' },
      { term: 'aliquot', means: 'a small measured portion of a sample' },
      { term: 'protease', means: 'an enzyme that cuts proteins into pieces' },
    ],
    homework: {
      deed: 'Read a household product’s SDS and write a notebook-style entry',
      how: '1) Pick a cleaning product at home (bleach, drain cleaner or window cleaner) and find its SDS on the maker’s website. 2) Note the hazards from Section 2, the first-aid steps from Section 4 and the protective gear from Section 8. 3) Write down any product it must never be mixed with. 4) Record all of it in a dated, initialed entry on paper. Read only: do not open or test the product.',
      link: 'https://www.osha.gov/hazcom',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chem301-13',
    title: 'Your project: plan a fair test of yeast and temperature',
    minutes: 12,
    goals: [
      'Turn a curiosity into a measurable question and a hypothesis with a reason',
      'Name what you change, what you measure and what you keep the same',
      'Plan the setup, the safety and the data table before you start',
    ],
    steps: [
      {
        say: 'This is your project: one real experiment, in your own kitchen, over four sittings. You plan it today, run it, check it, then show it.',
        board: {
          title: 'CHEM 301 · Lesson 13: Plan the project',
          lines: [
            'Question: does temperature change how fast yeast make CO₂?',
            'Sitting 1 plan · 2 do · 3 check · 4 show',
            'Cost: yeast, sugar, balloons, a thermometer',
            'You keep the result and the data',
          ],
        },
      },
      { say: 'It uses what you know. Yeast ferment sugar to ethanol and CO₂, from lesson 3: a chain of enzymes, and enzymes care about temperature.' },
      { say: 'A good question is specific and measurable. “How does yeast work?” is too big. “How fast do yeast make gas at 5, 21 and 38 degrees?” is not.' },
      { say: 'A hypothesis is a prediction with a reason, written before any data. Ours: warmer is faster up to about 40 degrees, since enzymes speed up.' },
      {
        say: 'Now sort your variables. One thing you change on purpose, one thing you measure, and everything else you hold the same, so the test is fair.',
        board: {
          title: 'The variables',
          lines: [
            'Change on purpose: temperature (cool, room, warm)',
            'Measure: gas made, from the balloon’s size',
            'Keep the same: yeast, sugar, water, bottle, balloon, time',
            'One change at a time, or you cannot tell the cause',
          ],
        },
      },
      {
        check: {
          ask: 'In the yeast test, which of these must you keep the same in every bottle?',
          replies: ['The temperature of the water', 'The amount of yeast and sugar', 'The balloon’s circumference at the end', 'The color of the balloon only'],
          right: 1,
          why: 'Temperature is what you change, and the circumference is what you measure. The yeast and sugar amounts must match, or a difference in gas might come from them instead.',
        },
      },
      {
        say: 'To measure gas in a kitchen, put a balloon on the bottle’s neck and measure its circumference with a tape, or a string and ruler.',
        board: {
          title: 'From circumference to volume',
          lines: [
            'Radius r = C ÷ (2π), with C the circumference',
            'Volume V = (4/3) × π × r³',
            'C = 31.4 cm → r = 5.0 cm → V ≈ 520 mL',
            'Not exact, but fine for comparing bottles',
          ],
        },
      },
      { say: 'Be honest about limits. A balloon is not a perfect sphere and pushes back as it stretches. Your volumes are estimates with the same error each time.' },
      {
        solve: {
          title: 'Balloon volume',
          prompt: 'A balloon’s circumference is 25.1 cm. Find its radius r = C ÷ (2π), then its volume V = (4/3) π r³, in mL (1 cm³ = 1 mL). Use π = 3.1416.',
          answer: 267,
          tolerance: 3,
          unit: 'mL',
          hints: [
            'r = 25.1 ÷ 6.2832 = about 3.99 cm.',
            'r³ = 63.7, and (4/3) × 3.1416 = 4.1888. Multiply: 4.1888 × 63.7.',
          ],
          solution: 'r = 25.1 ÷ (2 × 3.1416) = 3.995 cm. r³ = 63.8 cm³ (units cm³). V = 4.1888 × 63.8 = about 267 mL.',
          after: 'A balloon with a 25 cm circumference holds about 270 mL of gas.',
        },
      },
      {
        say: 'The design: three temperatures, cool from the fridge, room and a warm bath. Two bottles at each, so a fluke cannot fool you, plus a no-sugar control.',
        board: {
          title: 'The design: 7 bottles',
          lines: [
            'Cool (fridge, about 5 °C): 2 bottles',
            'Room (about 21 °C): 2 bottles',
            'Warm bath (about 38 °C): 2 bottles',
            'Control: room temperature, yeast but NO sugar',
            'Each: 250 mL water, 1 tsp sugar, ½ tsp yeast',
          ],
        },
      },
      { say: 'Read the balloon at 0, 10, 20, 30 and 40 minutes. The first ten are slow while the yeast wake up, so we take the rate from minute 10 to 40.' },
      {
        check: {
          ask: 'Why does the design include a control bottle with yeast but no sugar?',
          replies: ['To use up the extra balloon', 'To make the sugar bottles run faster', 'To show whether gas comes from the sugar, not from something else', 'Yeast needs a lonely bottle'],
          right: 2,
          why: 'If the no-sugar bottle stays flat, the gas in the others came from fermenting sugar. A control is the comparison that makes your result mean something.',
        },
      },
      {
        say: 'Safety first. This is a kitchen experiment with food ingredients, but hot water and glass can hurt you. The rules below keep it safe.',
        board: {
          title: 'Safety rules for this project',
          lines: [
            'Warm bath no hotter than 45 °C; check with a thermometer',
            'Never boil; never seal a bottle shut: balloon only',
            'Plastic bottles only; no glass',
            'Latex allergy? use a non-latex balloon or a bag',
            'Do not taste anything; wash hands; wipe spills',
          ],
        },
      },
      { say: 'Yeast stop working well above about 45 degrees and die near 50. That is denaturing, from lesson 2, and it is why the warm bath stays well under 45.' },
      { say: 'Last, the data table: one row per bottle per reading, with bottle, temperature, minute and circumference. Make it before the first reading.' },
      {
        note: {
          prompt: 'In your own words: name the one thing you change, the one you measure and four you keep the same.',
          example: 'I change the temperature. I measure the balloon’s circumference. I keep the same yeast, sugar, water volume and bottle size.',
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan in one paragraph: your question, a hypothesis with a reason, what you will change, what you will measure and what you keep the same.',
          starter: 'I will test yeast.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Names the question about temperature and yeast', uses: 'temperature', flags: 'i' },
            { name: 'Says what you measure (balloon or circumference)', uses: 'balloon|circumference', flags: 'i' },
            { name: 'Gives a hypothesis with a reason (because or since)', uses: 'hypothesis.*(because|since)|(because|since).*hypothesis', flags: 'is' },
            { name: 'Says what stays the same', uses: '\\b(same|constant|equal)\\b', flags: 'i' },
            { name: 'Names a control or the replicates', uses: 'control|two bottles|replicate', flags: 'i' },
          ],
          hints: [
            'Start with the question, then your hypothesis and the word “because.”',
            'Then say what you change, what you measure, what stays the same, and the control.',
          ],
          solution: 'My question is whether temperature changes how fast yeast make carbon dioxide from sugar. My hypothesis is that gas will form faster in warmer water, up to about 40 degrees, because the enzymes of fermentation speed up when they are warm. I will change the temperature: fridge, room and a warm bath. I will measure the circumference of a balloon on each bottle every ten minutes. I will keep the same amount of yeast, sugar and water, and the same bottle. Each temperature has two bottles, and one control bottle at room temperature has no sugar.',
          review: 'The professor looks for a specific question, a hypothesis with a stated reason, one thing changed and one measured, everything else held the same, and a control.',
          after: 'That is a plan a teacher or a lab manager would accept. Gather your materials.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting is the run itself. Bring your bottles, your thermometer and a timer. Keep your hypothesis safe: you may not change it afterward.' },
    ],
    recap: [
      'A good question is specific and measurable; a hypothesis is a prediction with a reason, written before the data.',
      'Change one variable, measure one, and keep everything else the same.',
      'Balloon volume: r = C ÷ (2π), V = (4/3)πr³; the estimate has error, but it is the same in every bottle.',
      'Replicates guard against flukes, a control shows where the gas comes from, and safe limits come first.',
    ],
    words: [
      { term: 'hypothesis', means: 'a prediction you can test, with a reason for it' },
      { term: 'independent variable', means: 'the thing you change on purpose' },
      { term: 'dependent variable', means: 'the thing you measure to see the effect' },
      { term: 'control', means: 'a run set up to show what happens without the thing being tested' },
      { term: 'replicate', means: 'a repeat of a run under the same conditions' },
    ],
    homework: {
      deed: 'Write your yeast and temperature plan and gather the materials',
      how: '1) Write the one-paragraph plan (question, hypothesis with a reason, what you change, measure and hold the same). 2) Make your data table with a row per bottle per reading: 7 bottles, readings at 0, 10, 20, 30 and 40 minutes. 3) Gather 7 clean plastic bottles of about 500 mL, 7 balloons, dry yeast, sugar, measuring spoons, a kitchen thermometer, a tape or string and ruler, and a timer. 4) Write the safety rules at the top of the page. Keep the plan: it is part of your finished project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chem301-14',
    title: 'Your project: run the experiment and keep the log',
    minutes: 12,
    goals: [
      'Run the trials in the planned order and record every reading',
      'Deal with surprises without hiding them',
      'Turn raw readings into a rate for each bottle',
    ],
    steps: [
      {
        say: 'Today you run it. The job is less about chemistry now and more about care: the same steps, the same way, and an honest log of what happened.',
        board: {
          title: 'CHEM 301 · Lesson 14: Run it',
          lines: [
            'Label bottles: C1 C2, R1 R2, W1 W2, N (no sugar)',
            'Set up the three water temperatures first',
            'Start the timer; read every 10 minutes to 40',
            'Write down what you see, not only numbers',
          ],
        },
      },
      {
        say: 'First the order of the day. A fixed routine means every bottle is treated alike, and that is what makes the comparison fair.',
        board: {
          title: 'The order of the run',
          lines: [
            '1. Set the baths and check each temperature',
            '2. Weigh sugar and yeast for every bottle',
            '3. Mix, fit balloons, start the timer',
            '4. Read every 10 minutes and write it down',
            '5. Photograph, clean up, wash hands',
          ],
        },
      },
      { say: 'Prepare before you add yeast. Label the bottles, put the table within reach, set the warm bath and check it with the thermometer.' },
      { say: 'Stagger the starts by a minute or two so you can read each bottle on time, and write the exact start time beside each bottle’s name.' },
      { say: 'Record the actual temperature, not your target. A bath aimed at 38 may read 36 or 40, and it cools as time passes. Check it at the start and end.' },
      { say: 'Add the same amount of sugar and yeast to each bottle, swirl, and fit a limp balloon on the neck at once. Note the exact start time for each bottle.' },
      {
        say: 'Measure circumference at the widest point, the same way each time, to the nearest half centimeter. One person should do all the measuring.',
        board: {
          title: 'How to read the balloon',
          lines: [
            'Wrap the string round the widest part',
            'Mark it, lay it on the ruler, read to 0.5 cm',
            'Same person, same spot, every time',
            'Write the reading before you do anything else',
          ],
        },
      },
      { say: 'If the warm bath cools, top it up with a little warm water and write down when you did it. A steady bath makes for a fairer test.' },
      {
        check: {
          ask: 'The warm bath reads 47 °C when you are ready to add the yeast. What do you do?',
          replies: ['Go ahead; heat helps yeast', 'Add cool water until it reads about 38 °C, then start', 'Add extra yeast to make up for it', 'Boil it to be sure it is clean'],
          right: 1,
          why: 'Above about 45 °C yeast begin to die, and hot water can scald you. Cool the bath to your target, check with the thermometer and then add the yeast.',
        },
      },
      {
        say: 'Things will go wrong, and that is data about your method. The rule is the same as in a real lab: write it down and deal with it openly.',
        board: {
          title: 'When something goes wrong',
          lines: [
            'Balloon flat but liquid foams: the seal leaks. Reseat, note it',
            'Balloon bursts: note the time and redo that bottle',
            'A reading that looks odd: record it, then note why it might be',
            'Never rub out, never smooth a number',
          ],
        },
      },
      {
        check: {
          ask: 'A warm bottle’s balloon looks flat though the liquid is foaming heavily. What is most likely, and what do you do?',
          replies: ['The yeast are dead; throw the result away', 'Gas leaks round the neck; reseat the balloon, note it and repeat that bottle', 'The thermometer is wrong', 'It is normal; ignore it'],
          right: 1,
          why: 'Foam means fermentation is running, so the gas is escaping somewhere, usually the seal. Fix the seal, write it in the log, and repeat the run so the data is fair.',
        },
      },
      { say: 'Expect a slow first ten minutes: the yeast wake up, and the first CO₂ dissolves in the water. That is why we use the 10 to 40 minute stretch.' },
      {
        solve: {
          title: 'The rate of one bottle',
          prompt: 'The warm bottle’s balloon holds 40 mL of gas at 10 minutes and 190 mL at 40 minutes. What is its rate, in mL per minute, over those 30 minutes?',
          answer: 5,
          tolerance: 0.1,
          unit: 'mL/min',
          hints: [
            'Rate = change in volume ÷ change in time.',
            '(190 − 40) ÷ 30.',
          ],
          solution: 'Rate = (190 − 40) mL ÷ (40 − 10) min = 150 ÷ 30 = 5 mL per minute.',
          after: 'Five milliliters a minute. You will get one rate like this for every bottle.',
        },
      },
      {
        solve: {
          title: 'The real temperature',
          prompt: 'The warm bath read 38.0 °C at the start and 33.5 °C at 40 minutes, since it cooled. Taking the mean of the two, what temperature do you record for this bottle?',
          answer: 35.75,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            'The mean is the two readings added and divided by 2.',
            '(38.0 + 33.5) ÷ 2.',
          ],
          solution: '(38.0 + 33.5) ÷ 2 = 71.5 ÷ 2 = 35.75 °C, about 35.8 °C. Record the mean, and note the drift of 4.5 °C.',
          after: 'Note the drift as well. A big drift is worth topping up the bath for in the improved version.',
        },
      },
      {
        lab: {
          title: 'A run at the table',
          at: 0,
          intro: 'Come over to the demonstration table. Priya has a bath, a thermometer and three bottles ready. Run one set with her and keep the log.',
          steps: [
            {
              do: 'Mix sugar and yeast in 250 mL of 38 °C water; fit balloon',
              see: 'The mixture foams and smells like bread dough. For the first ten minutes the balloon barely moves.',
            },
            {
              do: 'Read the circumference every ten minutes',
              see: 'After ten minutes the balloon begins to swell steadily, and each reading is a little larger than the one before.',
            },
            {
              do: 'Find an odd reading at 40 minutes',
              ask: 'At 40 minutes the warm bottle reads slightly smaller than at 30. What do you do with that number?',
              replies: ['Record it as read, note possible causes, and keep going', 'Rub it out and write the expected value', 'Delete the bottle from the table'],
              right: 0,
              why: 'The log is a record of what happened. The bath may have cooled, or gas may have leaked. Write the reading as it was, note the possible reasons, and decide later whether to repeat it.',
            },
            {
              do: 'Compare with the no-sugar control',
              see: 'The control balloon stays almost flat for the full forty minutes. The gas in the other bottles came from the sugar.',
            },
          ],
          record: 'In your own words: write the log entry for one bottle, including anything odd.',
          after: 'A log like that is worth more than a perfect-looking table.',
        },
      },
      { say: 'Before you tidy up, photograph the bottles and your table. Then pour the contents down the drain, rinse the bottles and wash your hands.' },
      {
        note: {
          prompt: 'Write the log entry for one bottle: its name, the real temperature, the start time, your readings and anything unusual.',
          example: 'Bottle W1. Water 38 °C at the start, 34 °C at the end. Started 3:05 PM. Circumference: 0 cm (limp), 10, 16, 20, 23 at 10-minute steps. The balloon leaked slightly at 30 minutes; I reseated it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting you check your results: how far you can trust them, what the controls say, and how to improve the design.' },
    ],
    recap: [
      'Prepare, label and check temperatures first; record the actual temperature, not the target.',
      'Log everything you see, including leaks, bursts and odd readings; never rub out or smooth a number.',
      'Rate = change in volume ÷ change in time, taken over the steady stretch (10 to 40 minutes).',
      'Photograph your table and back it up before you clean up.',
    ],
    words: [
      { term: 'log', means: 'the dated record of what you did and saw, written as it happens' },
      { term: 'lag phase', means: 'the slow start before a population such as yeast gets going' },
      { term: 'rate', means: 'how much changes per unit of time' },
      { term: 'drift', means: 'a slow change in a condition, such as a bath cooling, that you should record' },
    ],
    homework: {
      deed: 'Run all seven bottles and fill in your log',
      how: '1) Set up the three temperatures and check each with the thermometer (warm bath no hotter than 45 °C). 2) For each of the 7 bottles: 250 mL of water, 1 tsp sugar (none in the control) and ½ tsp yeast, swirl, balloon on the neck, no sealing. 3) Measure the balloon’s circumference at 0, 10, 20, 30 and 40 minutes and write each in your table, plus the temperature at the start and end. 4) Note anything odd. 5) Photograph the bottles and the table, then wash everything and your hands. Do not taste anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chem301-15',
    title: 'Your project: check the results and improve the design',
    minutes: 12,
    goals: [
      'Work out a mean rate and its spread for each temperature',
      'Judge whether a difference is real or just noise',
      'Name a weakness in the design and one fix for it',
    ],
    steps: [
      {
        say: 'You have a table of numbers. Today you turn it into an answer and, just as important, judge how far you can trust that answer.',
        board: {
          title: 'CHEM 301 · Lesson 15: Check and improve',
          lines: [
            'A rate for every bottle (mL per minute)',
            'A mean and a spread for every temperature',
            'Is the gap bigger than the spread?',
            'What would you change next time?',
          ],
        },
      },
      {
        say: 'Step one: convert each reading from circumference to volume, then take the rate from minute 10 to 40 for each bottle, as you did last time.',
        board: {
          title: 'The analysis, step by step',
          lines: [
            'Circumference → volume: V = (4/3)π(C ÷ 2π)³',
            'Rate per bottle: (V₄₀ − V₁₀) ÷ 30',
            'Mean of the two bottles at each temperature',
            'Spread: half the gap between the two',
          ],
        },
      },
      { say: 'Step two: for each temperature, average the two bottles. The average is your best guess. The gap between them is your first hint about trust.' },
      { say: 'Do the conversion once in a spreadsheet and copy the formula down, so a typo cannot hide in a single cell.' },
      {
        solve: {
          title: 'How big is the spread?',
          prompt: 'The two warm bottles have rates of 4.2 and 5.8 mL/min. The mean is 5.0. Take half the gap between them as the spread (±). Give the spread as a percent of the mean.',
          answer: 16,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The gap is 5.8 − 4.2 = 1.6, so half the gap is 0.8.',
            '0.8 ÷ 5.0 × 100.',
          ],
          solution: 'Half the gap is (5.8 − 4.2) ÷ 2 = 0.8 mL/min. As a percent of the mean: 0.8 ÷ 5.0 × 100 = 16 percent. Report it as 5.0 ± 0.8 mL/min.',
          after: 'Five, plus or minus 0.8. That is how a careful scientist writes a result.',
        },
      },
      {
        say: 'Now the question that matters: is the difference between temperatures real? Compare the gap between the temperatures to the spread within each.',
        board: {
          title: 'Real difference or noise?',
          lines: [
            'Gap between temperatures much bigger than the spread: real',
            'Gap about the size of the spread: cannot tell',
            'More replicates make the spread smaller',
            'Always say how many bottles stand behind a number',
          ],
        },
      },
      { say: 'Q10 lets you compare your yeast with other processes. Doubling per 10 degrees is typical, but yours may differ, and that is worth saying.' },
      { say: 'Make a chart: temperature across, mean rate up. Use AVERAGE and a scatter chart, and add the spread as error bars.' },
      { say: 'Look at the pattern first. You predicted warmer is faster. If the data say otherwise, that is a finding: report what you saw, not what you hoped.' },
      {
        solve: {
          title: 'The effect of 10 degrees',
          prompt: 'Many biological rates change by a similar factor for each 10 °C. Q10 = (R₂ ÷ R₁) to the power 10 ÷ (T₂ − T₁). Suppose your rates were 2.0 mL/min at 22 °C and 4.4 mL/min at 32 °C. What is Q10?',
          answer: 2.2,
          tolerance: 0.05,
          hints: [
            'The temperatures differ by exactly 10 °C, so the power is 1.',
            'Q10 = 4.4 ÷ 2.0.',
          ],
          solution: 'T₂ − T₁ = 10, so the power is 10 ÷ 10 = 1. Q10 = 4.4 ÷ 2.0 = 2.2: the rate rose 2.2 times for a 10 °C rise.',
          after: 'A Q10 near 2 is common for processes run by enzymes.',
        },
      },
      {
        check: {
          ask: 'Your rates are 0.4 mL/min at 5 °C, 2.1 at 21 °C and 5.0 at 38 °C. What would you expect at 55 °C?',
          replies: ['Higher still, about 10', 'Much lower, since the yeast’s enzymes are denatured by the heat', 'The same as at 38 °C', 'Exactly zero at once, then it recovers'],
          right: 1,
          why: 'Rates climb with warmth only up to an optimum. Beyond about 45 °C the enzymes denature and the yeast die, so the rate drops. To see the peak you would need a few more temperatures.',
        },
      },
      { say: 'Now the controls. The no-sugar bottle should stay almost flat. If it swells, something besides fermentation fills it; account for that.' },
      {
        check: {
          ask: 'The no-sugar bottle in the warm bath swelled a little in the first ten minutes, before the yeast had time to work. What is the most likely cause?',
          replies: ['The yeast ate the water', 'The warm air in the bottle expanded', 'The balloon made its own gas', 'The thermometer leaked'],
          right: 1,
          why: 'Air expands when it warms. A cool bottle dropped in a warm bath fills the balloon a little with no yeast at all. A no-sugar control at every temperature would show how much to subtract.',
        },
      },
      { say: 'A small spread means your replicates agree and your method is steady. A large one means bottles differed, and the log may say how.' },
      {
        say: 'Last, improvement. Every real experiment has flaws, and the good ones say so. Name them and pick the fix that would help most.',
        board: {
          title: 'Ways to improve the design',
          lines: [
            'More temperatures (add 30 and 45 °C) to find the peak',
            'More bottles at each: three or four, not two',
            'Keep the bath steady; top it up with warm water',
            'A no-sugar control at every temperature',
            'Measure gas more directly, in a syringe or inverted cup',
          ],
        },
      },
      {
        lab: {
          title: 'Reviewing a group’s data',
          at: 0,
          intro: 'Come over to the demonstration table. Another group has left their results here. Read them like a reviewer, not a friend.',
          steps: [
            {
              do: 'Read the table of mean rates',
              see: 'Cool: 0.4 and 0.5 mL/min. Room: 2.0 and 2.2. Warm: 4.2 and 5.8. The no-sugar control reads 0.1.',
            },
            {
              do: 'Judge the temperature effect',
              ask: 'Is there a real effect of temperature on the rate?',
              replies: ['Yes: the gaps between temperatures are far bigger than the spread within each', 'No: the replicates differ', 'Cannot say without a fourth temperature'],
              right: 0,
              why: 'Room is about four to five times cool, and warm is more than double room, while each pair of replicates differs by a small amount. The effect is clear even with only two bottles each.',
            },
            {
              do: 'Notice the warm replicates are further apart than the rest',
              ask: 'The warm pair (4.2 and 5.8) differ more than the other pairs. What is the most useful next step?',
              replies: ['Delete the lower one', 'Check the log: did the warm bath drift between the two bottles?', 'Average them and say nothing'],
              right: 1,
              why: 'A bigger spread usually has a cause you can find. A bath that cooled between the two runs would explain it. Look at the log before you decide anything.',
            },
          ],
          record: 'In your own words: how do you tell a real effect from noise?',
          after: 'That is peer review in miniature: read the numbers and the log together.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you show a friend that the temperature effect is real and not just noise?',
          look: ['replicates', 'spread', 'gap', 'control', 'mean'],
          model: 'Run replicates at each temperature, take the mean and the spread, and compare. If the gaps between the temperatures are much bigger than the spread within each, and the no-sugar control stays flat, the effect is real.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting is the last: you finish the project and learn how to show it, on a résumé, in a portfolio and in an interview.' },
    ],
    recap: [
      'Get a rate for each bottle, then a mean and a spread for each temperature; report results as mean ± spread.',
      'A difference is real when the gap between conditions is much bigger than the spread within them.',
      'Q10 = (R₂ ÷ R₁)^(10 ÷ ΔT); enzyme-run processes are often near 2, until heat denatures them.',
      'Controls and flaws belong in the results: name the weaknesses and the fixes.',
    ],
    words: [
      { term: 'mean', means: 'the average of a set of measurements' },
      { term: 'spread', means: 'how far repeated measurements differ from one another' },
      { term: 'error bar', means: 'a mark on a chart showing the spread of a measurement' },
      { term: 'Q10', means: 'the factor by which a rate changes for a 10 °C rise' },
      { term: 'optimum', means: 'the condition, such as a temperature, at which a rate is highest' },
    ],
    homework: {
      deed: 'Analyze your yeast data in a spreadsheet and write a conclusion',
      how: '1) Enter your readings in Google Sheets or Excel and convert each circumference to volume with V = (4/3)π(C ÷ 2π)³. 2) For each bottle work out the rate from minute 10 to 40. 3) Use AVERAGE for each temperature and half the gap between the two bottles as the spread. 4) Make a chart of mean rate against temperature. 5) Write three sentences: your answer with numbers, the control’s result, and two flaws with a fix for each. 6) If you have time, repeat one bottle with your fix and compare.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chem301-16',
    title: 'Your project: finish it, show it and go further',
    minutes: 12,
    goals: [
      'Write the result up as a one-page report with an honest conclusion',
      'Turn the project into a résumé line and a 60-second interview story',
      'Pick what to learn next in biochemistry and how to get lab experience',
    ],
    steps: [
      {
        say: 'You have a result and an honest idea of how far to trust it. The last job is to finish it, so it works for you: a page, a résumé line and a story.',
        board: {
          title: 'CHEM 301 · Lesson 16: Finish and show it',
          lines: [
            'A one-page report: question to limits',
            'A résumé line with a number in it',
            'A 60-second story for an interview',
            'A plan for what to learn next',
          ],
        },
      },
      {
        say: 'The report is one page. A reader should learn in two minutes what you asked, did and found, and how far to trust it.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and your name, with the date',
            'Question and hypothesis',
            'Method in three or four lines',
            'Table and chart of the results',
            'Conclusion with numbers, then limits and next steps',
          ],
        },
      },
      { say: 'Put the answer first, with numbers, and the caveat after. For example: yeast made gas 2.4 times faster at 38 °C than at 21 °C, from two bottles each.' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'Your mean rates were 5.0 mL/min at 38 °C and 2.1 mL/min at 21 °C. By what factor was the warm rate larger? Give it to one decimal place.',
          answer: 2.4,
          tolerance: 0.05,
          unit: 'times',
          hints: [
            'Divide the warm rate by the room rate.',
            '5.0 ÷ 2.1.',
          ],
          solution: '5.0 ÷ 2.1 = 2.38, about 2.4 times faster. It is a ratio of two means, so say how many bottles stand behind each.',
          after: '2.4 times: a number a reader remembers.',
        },
      },
      {
        check: {
          ask: 'Which conclusion is the most honest summary of the project?',
          replies: ['Yeast always ferment fastest at 38 °C', 'Heat makes every enzyme work faster', 'In my test, 38 °C gave about 2.4 times the rate of 21 °C, from two bottles each', 'The experiment proved temperature controls all fermentation'],
          right: 2,
          why: 'It states your own measured result, with numbers and the size of the test. “Always,” “every” and “proved” claim far more than two bottles at three temperatures can show.',
        },
      },
      { say: 'Before you write anything up, reread your plan from lesson 13. Say whether you did what you planned, and where you changed it, and why.' },
      {
        say: 'On a résumé, a project is a line of what you did, how and with what result. Start with a verb and put a number in it.',
        board: {
          title: 'A résumé line for the project',
          lines: [
            'Designed and ran a controlled fermentation experiment',
            'Tested yeast CO₂ output at 5, 21 and 38 °C, with replicates',
            'Logged 35 timed readings; analyzed them in Google Sheets',
            'Found a 2.4-fold rate increase from 21 to 38 °C',
          ],
        },
      },
      { say: 'Do not oversell. Call it an independent project and list it under Projects. Honest small work with real numbers beats a big claim.' },
      {
        check: {
          ask: 'Which résumé line for this project is strongest?',
          replies: ['Interested in biochemistry and yeast', 'Worked on a yeast experiment for science', 'Ran a controlled yeast test at 3 temperatures; found a 2.4-fold faster rate at 38 °C', 'Responsible for helping with an enzyme project'],
          right: 2,
          why: 'It begins with an action, names the method and ends with a measured result. The others say only that you were interested or involved, with nothing to check.',
        },
      },
      {
        say: 'A portfolio page holds a photo of your bottles, the table, the chart and the conclusion, plus your raw data. Keep personal details off it.',
        board: {
          title: 'The 60-second story (STAR)',
          lines: [
            'Situation: I wanted to test what heat does to yeast',
            'Task: design a fair test with a kitchen and a spreadsheet',
            'Action: seven bottles, controls, replicates, a log',
            'Result: 2.4 times faster at 38 °C, with limits',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project in one or two sentences. Start with an action, name the method and give a number from your result.',
          starter: 'Worked on a science project about yeast.',
          tests: [
            { name: 'Between 20 and 55 words', words: [20, 55] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names yeast or fermentation', uses: 'yeast|fermentation', flags: 'i' },
            { name: 'Names temperature', uses: 'temperature|°C|degrees', flags: 'i' },
            { name: 'Avoids vague phrases like “worked on”', lacks: '\\b(worked on|helped with|responsible for)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Designed, Ran or Tested.',
            'Add what you tested, how many readings or bottles, and the result as a number.',
          ],
          solution: 'Designed and ran a controlled fermentation experiment on how temperature affects yeast CO₂ output; logged 35 timed readings and analyzed them in Google Sheets, finding a 2.4-fold faster rate at 38 °C than at 21 °C.',
          review: 'The professor looks for a strong opening verb, the method named, and a real number from the result. Honest wording, not exaggeration.',
          after: 'That line is true, specific and checkable. That is what makes it work.',
        },
      },
      { say: 'In an interview, tell the four beats on the board: the situation, your task, what you did and the result. Say it aloud once to hear where you stumble.' },
      {
        say: 'What next? Analytical Chemistry teaches measurement in depth, and Cell and Molecular Biology goes further into genes and signaling.',
        board: {
          title: 'Where to go from here',
          lines: [
            'CHEM 302 Analytical Chemistry: error, spectroscopy',
            'BIO 301 Cell & Molecular Biology: genes and signaling',
            'Ask a professor about undergraduate research',
            'Look for lab technician or assistant positions',
            'Read papers on PubMed, starting with the abstract',
          ],
        },
      },
      { say: 'In an interview, it is fine to say what you do not know. “I only had two bottles per temperature, so I would repeat it with more” shows real judgment.' },
      { say: 'To get lab experience, ask. Email a professor with your report attached and say you would like to help in a lab. A real project gets replies.' },
      {
        note: {
          prompt: 'Write your 60-second story in four sentences: the situation, the task, what you did and the result.',
          example: 'I wanted to know what warmth does to yeast. I planned a fair test with seven bottles. I ran it, logged it and analyzed it in a spreadsheet. Yeast made gas 2.4 times faster at 38 °C, though I only had two bottles at each temperature.',
        },
      },
      { pause: PAUSE },
      { say: 'You have measured, built a buffer, read a gel, identified a protein and run an experiment of your own. Take the final test when you are ready.' },
    ],
    recap: [
      'A one-page report holds the question, method, table and chart, a conclusion with numbers, and the limits.',
      'State the headline as a ratio with the test’s size, and never claim more than your data can show.',
      'A résumé line starts with a verb, names the method and ends in a real number from the result.',
      'Use the STAR story, keep your data, and ask a professor about lab experience with your report in hand.',
    ],
    words: [
      { term: 'conclusion', means: 'the answer to the question, stated with numbers and its limits' },
      { term: 'portfolio', means: 'a collection of your work, with evidence, to show others' },
      { term: 'STAR story', means: 'situation, task, action, result: a four-part way to tell what you did' },
      { term: 'limitation', means: 'a weakness in a study that readers should know about' },
    ],
    homework: {
      deed: 'Finish the project: a one-page report, a résumé line and a recording',
      how: '1) Write a one-page report: title, question and hypothesis, method in a few lines, your results table and chart, a conclusion with numbers, and the limits. 2) Write one résumé line for the project, starting with a verb and with a number in it. 3) Record yourself on your phone telling the 60-second story: situation, task, action, result. 4) Save the report, the raw data and the recording in one folder you can find later. 5) Send the report to a friend or a teacher for a reaction.',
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
  {
    ask: 'The tripeptide Ala-Asp-Gly sits at pH 7. Counting both ends and the side chains, what is its net charge?',
    replies: ['−2', '0', '−1', '+1'],
    right: 2,
    why: 'The N-terminus is +1, the C-terminus is −1 and the aspartate side chain is −1. That sums to −1. Alanine and glycine have uncharged side chains.',
  },
  {
    ask: 'A protein has a pI of 9.0. On a cation-exchange column at pH 7, what happens to it?',
    replies: ['It sticks, because it is positive and the beads are negative', 'It runs straight through, because it is negative', 'It unfolds', 'It has no charge, so it sticks'],
    right: 0,
    why: 'At pH 7 the protein is below its pI, so it is positive. The beads carry negative charges, so they hold it until salt or a higher pH releases it.',
  },
  {
    ask: 'On a double-reciprocal plot, the lines for an enzyme with and without an inhibitor meet on the y-axis. What does that say?',
    replies: ['Km is unchanged and Vmax falls', 'Both Km and Vmax fall', 'The compound is not an inhibitor', 'Vmax is unchanged, so the inhibitor is competitive'],
    right: 3,
    why: 'The y-intercept is 1/Vmax. A shared y-intercept means the same top speed, while the inhibitor raises Km. That is competitive inhibition.',
  },
  {
    ask: 'A line of 1/v against 1/[S] has a slope of 0.20 and a y-intercept of 0.02. What are Vmax and Km?',
    replies: ['Vmax = 0.02 and Km = 0.20', 'Vmax = 50 and Km = 10', 'Vmax = 10 and Km = 50', 'Vmax = 5 and Km = 1'],
    right: 1,
    why: 'Vmax = 1 ÷ intercept = 1 ÷ 0.02 = 50. Km = slope × Vmax = 0.20 × 50 = 10.',
  },
  {
    ask: 'A fatty acid has 14 carbons. How many rounds of beta-oxidation does it need to be split into acetyl-CoA?',
    replies: ['14', '8', '6', '7'],
    right: 2,
    why: 'Rounds = (carbons ÷ 2) − 1 = 14 ÷ 2 − 1 = 6. Seven acetyl-CoA come out in all, and 7 is the count of those, not of rounds.',
  },
  {
    ask: 'Use the Wallace rule, Tm = 2(A+T) + 4(G+C). What is the Tm of the primer 5′-ATGCATGC-3′?',
    replies: ['24 °C', '16 °C', '32 °C', '48 °C'],
    right: 0,
    why: 'It has 4 A or T and 4 G or C: 2 × 4 + 4 × 4 = 8 + 16 = 24 °C.',
  },
  {
    ask: 'In a Bradford assay, an unknown reads above your top standard. What should you do?',
    replies: ['Read the concentration off the line anyway', 'Subtract the top standard from it', 'Add more protein', 'Dilute it so it reads inside the standards, then multiply back'],
    right: 3,
    why: 'The curve is only proven between the standards. Dilute the sample until it reads inside the range, then multiply the answer by the dilution factor.',
  },
  {
    ask: 'A gel has one smeared lane, and your manager wants a clean figure for a meeting. What is the honest choice?',
    replies: ['Crop the smeared lane out and show the rest', 'Show the real gel, report the problem with the lane and rerun it', 'Smooth the smear with image software', 'Use a gel from a previous week'],
    right: 1,
    why: 'Others can only judge your work if they see what happened. Hiding or changing a lane breaks data integrity; an honest report and a rerun fix the problem.',
  },
  {
    ask: 'In your yeast project, a control bottle at room temperature has yeast but no sugar. What is its job?',
    replies: ['To use up spare yeast', 'To make the others run faster', 'To show whether the gas really comes from fermenting sugar', 'To measure the temperature'],
    right: 2,
    why: 'If the no-sugar bottle stays flat, the gas in the other bottles came from sugar. The control is the comparison that gives the result its meaning.',
  },
  {
    ask: 'A sample diluted 1 part with 3 parts buffer (4-fold) reads 200 µg/mL in the assay. What was the original concentration?',
    replies: ['800 µg/mL', '600 µg/mL', '200 µg/mL', '50 µg/mL'],
    right: 0,
    why: 'The reading is for the diluted tube, so multiply by the dilution factor: 4 × 200 = 800 µg/mL.',
  },
];
