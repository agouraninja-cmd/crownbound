// PHAR 301 — Medicinal Chemistry & Drug Design. Professor Rosalind Achterberg,
// the Compounding Room (the Apothecary Hall at Heartsease). Drugs, receptors and
// the lock-and-key idea; structure, activity and potency; absorption and the
// stability of drug molecules; from a lead compound to clinical trials. Advanced
// level (it follows organic chemistry and biochemistry); U.S. practice (FDA).
// Its stations: 0 the demonstration table (an enzyme model; the screening plate),
// 1 the compounding bench (Odessa: a weak acid in acid and in base), 2 the jars
// and scales (a series of analogs). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phar301-1',
    title: 'Drugs, receptors and the lock-and-key idea',
    minutes: 14,
    goals: [
      'Explain how a drug binds a receptor or an enzyme, and the forces that hold it',
      'Tell an agonist from an antagonist, and a competitive inhibitor from the rest',
      'Calculate the fraction of receptors a drug occupies from its concentration and Kd',
    ],
    steps: [
      {
        say: 'Welcome to PHAR 301. I’m Professor Achterberg. For twenty years I checked other people’s doses. Here you learn why a molecule works at all.',
        board: {
          title: 'PHAR 301 · Lesson 1: Drugs and Their Targets',
          lines: [
            'A drug works by binding a target, almost always a protein',
            'Receptor, enzyme, ion channel, transporter',
            'Lock and key, then induced fit',
            'Agonist, antagonist, affinity, Kd',
          ],
        },
      },
      { say: 'Almost every drug does its work by sticking to something. Not magic: a molecule binds a protein, and the protein’s job changes.' },
      {
        say: 'Four kinds of target cover most medicines. Memorize the list, then we will go deep on two.',
        board: {
          title: 'The four common targets',
          lines: [
            'Receptors: propranolol blocks the beta receptor',
            'Enzymes: statins block HMG-CoA reductase',
            'Ion channels: local anesthetics block sodium channels',
            'Transporters: SSRIs block the serotonin transporter',
          ],
        },
      },
      { say: 'In 1894 Emil Fischer pictured a lock and key: the target’s pocket is a fixed shape, and only a key of the right shape turns it.' },
      { say: 'In 1958 Daniel Koshland refined it. Proteins flex. The pocket closes around the molecule: induced fit, a glove, not a lock.' },
      {
        say: 'What holds the drug in the pocket are weak forces, many of them at once. Each is small. Together they are strong, and they let go again.',
        board: {
          title: 'How a drug sticks (non-covalent)',
          lines: [
            'Ionic bond: charge to opposite charge',
            'Hydrogen bond: N–H or O–H to an O or N',
            'Hydrophobic effect: oily groups pack into oily pockets',
            'van der Waals: weak attractions between close atoms',
            'Rare: covalent (aspirin on COX, penicillin on its enzyme)',
          ],
        },
      },
      {
        check: {
          ask: 'A drug binds its target tightly, yet when the drug leaves the blood the effect fades within hours. Which kind of binding fits best?',
          replies: ['A covalent bond that can never break', 'Many weak forces that can release again', 'A single very strong ionic bond that is permanent', 'No binding at all'],
          right: 1,
          why: 'Most drugs bind with a set of weak, reversible forces. When the blood level falls, the drug lets go and the target recovers. Covalent drugs, like aspirin on COX, are the exception.',
        },
      },
      { say: 'Words. A ligand is any molecule that binds a receptor. An agonist binds and turns it on. An antagonist binds and blocks it, without turning it on.' },
      { say: 'Morphine is an agonist at the mu-opioid receptor. Naloxone is an antagonist there. In an overdose it displaces morphine, and breathing returns.' },
      {
        say: 'Enzymes are the other big family. An inhibitor stops the enzyme’s work. A competitive inhibitor looks like the substrate and sits in the same pocket.',
        board: {
          title: 'Competitive inhibition',
          lines: [
            'Inhibitor and substrate compete for one pocket',
            'More substrate can win the pocket back',
            'Ibuprofen blocks the COX enzyme',
            'Captopril blocks ACE, the angiotensin-converting enzyme',
          ],
        },
      },
      {
        lab: {
          title: 'The lock and the key, in plaster',
          at: 0,
          intro: 'Come to the demonstration table. Odessa made a plaster model of an enzyme with a pocket and a lever. We will test what fits and what jams it.',
          steps: [
            {
              do: 'Slide the substrate block into the pocket',
              see: 'The block fits snugly. A lever beside the pocket swings across: the model’s “reaction.” The enzyme did its job.',
            },
            {
              do: 'Try a round ball and a bulged block',
              see: 'The ball does not enter. A block like the substrate, but with a bulge, will not seat. Neither triggers the lever. Shape matters.',
            },
            {
              do: 'Seat a drug-shaped block in the pocket',
              see: 'This block fits the pocket, but it is missing the part that trips the lever. It sits there, filling the pocket and doing nothing.',
            },
            {
              do: 'Predict the rate of reaction',
              ask: 'With the drug block seated in the pocket, what happens to the reaction rate?',
              replies: ['It falls, because fewer pockets are free', 'It speeds up', 'It stays the same'],
              right: 0,
              why: 'A pocket filled by the inhibitor cannot take a substrate. Fewer free pockets means a lower rate. That is how a competitive inhibitor slows an enzyme.',
            },
            {
              do: 'Flood the table with substrate blocks',
              see: 'With many more substrate blocks pushing at the pockets, the lever swings more often again. The blocks win the pockets back some of the time.',
            },
            {
              do: 'Draw the conclusion',
              ask: 'What does that say about a competitive inhibitor?',
              replies: ['More substrate can overcome it', 'It permanently disables the enzyme', 'It changes the enzyme’s shape far from the pocket'],
              right: 0,
              why: 'Competitors share one pocket, so raising the amount of substrate shifts the balance back. A noncompetitive inhibitor works elsewhere and extra substrate cannot fix it.',
            },
          ],
          record: 'In your own words: why does a drug block shaped like the substrate slow the reaction, and how can the substrate undo it?',
          after: 'Crude, but the logic is exactly what happens in a cell, with real proteins and real molecules.',
        },
      },
      {
        say: 'Now put a number on tightness. Affinity says how tightly a drug binds. Its measure is the dissociation constant, Kd.',
        board: {
          title: 'Kd and occupancy',
          lines: [
            'Kd = concentration at which half the receptors are occupied',
            'Smaller Kd = tighter binding = higher affinity',
            'Occupancy = [L] ÷ ([L] + Kd)',
            '[L] = Kd gives 50% · [L] = 9 × Kd gives 90%',
          ],
        },
      },
      { say: 'Because of that curve, doubling a dose does not double the effect. Once most receptors are filled, more drug adds little but side effects.' },
      {
        solve: {
          title: 'How many receptors are occupied?',
          prompt: 'A drug has Kd = 10 nM. At the receptor, its concentration is 30 nM. What percent of receptors are occupied? Use occupancy = [L] ÷ ([L] + Kd).',
          answer: 75,
          unit: '%',
          hints: [
            'Plug in: 30 ÷ (30 + 10).',
            '30 ÷ 40 = 0.75. Turn the fraction into a percent.',
          ],
          solution: 'Occupancy = 30 ÷ (30 + 10) = 30 ÷ 40 = 0.75, so 75% of receptors are occupied. At [L] = Kd (10 nM) it would be 50%.',
          after: 'Three times the Kd fills three quarters. The curve flattens fast, which is why a bigger dose rarely means a bigger effect.',
        },
      },
      {
        check: {
          ask: 'Drug A has Kd = 2 nM at a receptor, drug B has Kd = 200 nM. Which statement is right?',
          replies: ['A binds tighter, so the same concentration fills more receptors', 'B binds tighter because its number is larger', 'They bind equally if the doses are equal', 'A is certainly the better medicine'],
          right: 0,
          why: 'A smaller Kd means higher affinity, so A is 100 times tighter. But tight binding alone does not make a good medicine: selectivity, absorption and safety matter too.',
        },
      },
      { say: 'Last idea today: selectivity. A drug binds its target best, but nearly always also binds others. Many side effects come from those other bindings.' },
      {
        explain: {
          ask: 'In your own words: how does an antagonist like naloxone treat an overdose, even though it activates nothing?',
          look: ['receptor', 'binds', 'blocks', 'agonist'],
          model: 'Naloxone fits the opioid receptor tightly but does not turn it on. It displaces the agonist, morphine, from the receptor and blocks it, so the opioid’s effect, including slowed breathing, is reversed.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: a drug is a shape that fits, held by weak forces, with a Kd that sets how much of it you need.' },
    ],
    recap: [
      'Most drugs act by binding a protein target: a receptor, enzyme, ion channel or transporter. Proteins flex to fit the drug: induced fit.',
      'Binding uses many weak, reversible forces: ionic bonds, hydrogen bonds, hydrophobic packing, van der Waals. Covalent drugs are the exception.',
      'An agonist activates a receptor; an antagonist blocks it. A competitive inhibitor shares the substrate’s pocket, so more substrate can undo it.',
      'Kd is the concentration giving 50% occupancy. Occupancy = [L] ÷ ([L] + Kd), so effect flattens at high doses.',
    ],
    words: [
      { term: 'ligand', means: 'any molecule that binds a receptor or other target' },
      { term: 'agonist', means: 'a ligand that binds a receptor and activates it' },
      { term: 'antagonist', means: 'a ligand that binds a receptor and blocks it without activating it' },
      { term: 'affinity', means: 'how tightly a drug binds its target' },
      { term: 'Kd', means: 'the concentration at which half of the targets are occupied; smaller means tighter' },
      { term: 'induced fit', means: 'the target changes shape to close around the molecule that binds it' },
      { term: 'competitive inhibitor', means: 'an inhibitor that sits in the substrate’s pocket, so more substrate can overcome it' },
    ],
    homework: {
      deed: 'Look up one drug’s target and draw how it binds',
      how: 'Pick a familiar drug, such as ibuprofen, a statin or propranolol. On DrugBank or PubChem, find its target and say if it is an agonist, an antagonist or an inhibitor. Then sketch the target pocket and the drug, and label two of the bonds that could hold them together.',
      link: 'https://go.drugbank.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phar301-2',
    title: 'Structure, activity and potency',
    minutes: 14,
    goals: [
      'Explain what structure-activity relationships (SAR) are and how chemists use them',
      'Name three kinds of change to a molecule and what each can do',
      'Compare potency, efficacy and safety, and calculate a fold change in potency',
    ],
    steps: [
      {
        say: 'Welcome back. Last time a drug was a shape that fits. This time we ask what happens when you change the shape a little.',
        board: {
          title: 'PHAR 301 · Lesson 2: Structure and Activity',
          lines: [
            'SAR: change one thing, measure the result',
            'Groups, shape and mirror images',
            'Potency, efficacy and the therapeutic index',
            'Better on paper is not better in a patient',
          ],
        },
      },
      { say: 'The core method is plain: make a molecule, test it, change one piece, test again. The pattern you find is the structure-activity relationship, SAR.' },
      { say: 'Chemists keep a table: structures in one column, activity in the next. After a few dozen rows, you learn which pieces matter and which are decoration.' },
      {
        say: 'The part that makes the key contacts is the pharmacophore. Keep it and the molecule still fits. Change it and activity usually collapses.',
        board: {
          title: 'Three ways to change a molecule',
          lines: [
            'Add or swap a group (OH, CH₃, F, an ester, an acid)',
            'Change shape: ring size, flexibility, a double bond',
            'Change 3-D arrangement: mirror-image forms (stereoisomers)',
            'Each changes binding, absorption or both',
          ],
        },
      },
      { say: 'A famous case: put an acetyl group on each of morphine’s two OH groups and you get heroin. It is more fat-soluble, so it enters the brain faster.' },
      { say: 'Same pharmacophore, very different delivery. That is why a small chemical change can make a drug far more dangerous, not just stronger.' },
      { say: 'Another, from your medicine cabinet: hydroxyzine makes people drowsy. Its acid form, cetirizine, is charged and enters the brain far less.' },
      {
        check: {
          ask: 'A chemist adds a carboxylic acid group to a drug so the body keeps it out of the brain. What is she relying on?',
          replies: ['The charged form crosses the blood-brain barrier less easily', 'Acids always bind the receptor more tightly', 'Acids are not metabolized', 'Acids dissolve in fat'],
          right: 0,
          why: 'A carboxylic acid is often ionized at body pH. Charged molecules cross fatty membranes poorly, so less reaches the brain. That is the logic behind cetirizine versus hydroxyzine.',
        },
      },
      {
        say: 'Mirror images matter too. Your hands are mirror images that do not overlay, and so are some molecules. A receptor can tell them apart.',
        board: {
          title: 'Stereochemistry in drugs',
          lines: [
            'Enantiomers: mirror-image molecules, same formula',
            'Ibuprofen is sold as a 50:50 mix of both forms',
            '(S)-ibuprofen is the one that blocks COX',
            'Esomeprazole is the (S) form of omeprazole',
          ],
        },
      },
      {
        say: 'Now measure activity. Potency is how much drug an effect takes, written as the EC50 or IC50: the concentration giving half the maximum.',
        board: {
          title: 'Potency and efficacy',
          lines: [
            'EC50 or IC50 = concentration for a half-maximal effect',
            'Lower EC50 or IC50 = more potent',
            'Efficacy = the largest effect the drug can reach',
            'Therapeutic index = toxic dose ÷ effective dose',
            'Bigger index = wider margin of safety',
          ],
        },
      },
      { say: 'Potency is not efficacy. Two drugs can reach the same peak effect, one at a tenth the dose. Potency says how much, not how well it works.' },
      {
        lab: {
          title: 'Reading a series of analogs',
          at: 2,
          intro: 'Come to the jars and scales. Odessa has a labeled jar for each analog in a teaching series, with its test results on a card.',
          steps: [
            {
              do: 'Read the parent’s card',
              see: 'Parent compound: IC50 100 nM against its enzyme. It has a hydroxyl (OH) group and a plain ring. This is the number every analog is compared to.',
            },
            {
              do: 'Read analog 1: a methyl added',
              see: 'Analog 1 adds one methyl group next to the ring. IC50 is now 20 nM. A small oily group packs into a small oily pocket and holds the molecule tighter.',
            },
            {
              do: 'Read analog 2: the OH swapped for F',
              see: 'Analog 2 replaces the OH with fluorine. IC50 jumps to 4,000 nM, forty times weaker. Fluorine cannot donate a hydrogen bond.',
            },
            {
              do: 'Interpret analog 2',
              ask: 'What does that big loss of potency suggest?',
              replies: ['The OH makes a hydrogen bond the pocket needs', 'The pocket dislikes any halogen', 'The assay failed'],
              right: 0,
              why: 'Swapping one group for a similar-sized one that lacks a hydrogen-bond donor cost 40-fold in potency. That points to the OH as part of the pharmacophore.',
            },
            {
              do: 'Read analog 3: an acid group added',
              see: 'Analog 3 adds a carboxylic acid. In the test tube, IC50 is 25 nM, more potent than the parent. In rats it barely works at all.',
            },
            {
              do: 'Explain the animal result',
              ask: 'Why might a potent test-tube compound do nothing in an animal?',
              replies: ['It binds well but is charged and is poorly absorbed', 'The animal’s enzyme has a different shape', 'The compound is too potent'],
              right: 0,
              why: 'In a test tube the molecule meets the enzyme directly. In an animal it must first get absorbed and reach the target. A charged acid crosses membranes poorly. Next lesson covers that.',
            },
          ],
          record: 'In your own words: which analog would you make next and why?',
          after: 'That table, and the arguing over it, is what a medicinal chemistry team does all day.',
        },
      },
      {
        solve: {
          title: 'How many times more potent?',
          prompt: 'A lead compound has IC50 = 80 nM. After redesign, an analog has IC50 = 2 nM. How many times more potent is the analog?',
          answer: 40,
          unit: 'times',
          hints: [
            'Lower IC50 means more potent. Compare the two numbers.',
            'Fold change = old IC50 ÷ new IC50 = 80 ÷ 2.',
          ],
          solution: 'The fold improvement is 80 nM ÷ 2 nM = 40. The analog reaches half-maximal effect at one fortieth of the concentration.',
          after: 'Forty-fold. Impressive, but remember analog 3: potency alone does not make a medicine.',
        },
      },
      {
        check: {
          ask: 'Drug X has a therapeutic index of 4. Drug Y has a therapeutic index of 40. Other things equal, which has the wider safety margin?',
          replies: ['Drug X', 'Drug Y', 'Neither; the index says nothing about safety', 'They are the same'],
          right: 1,
          why: 'The therapeutic index is toxic dose divided by effective dose. At 40, the toxic dose is forty times the effective one. At 4, an error or a drug interaction can push a patient across much sooner.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a very potent compound not always a better drug?',
          look: ['potency', 'absorbed', 'safety', 'efficacy'],
          model: 'Potency only says how little drug is needed for an effect. A potent compound may be poorly absorbed, quickly broken down, toxic or non-selective. A good drug balances potency, efficacy, absorption and safety.',
        },
      },
      { pause: PAUSE },
      { say: 'Chemists therefore make dozens of analogs, not one. Each row of the table is a small experiment, and the best compound is rarely the first.' },
      { say: 'To take away: change one thing, measure, repeat. And remember that the test tube is only the first exam.' },
    ],
    recap: [
      'SAR is the pattern between a molecule’s structure and its activity, found by changing one piece at a time and testing each analog.',
      'A group swap, a shape change or a mirror-image form can change binding, absorption or both, as heroin and cetirizine show.',
      'Potency (EC50 or IC50, lower is stronger) is not efficacy (the largest effect). A potent compound may still fail in a patient.',
      'Therapeutic index is toxic dose ÷ effective dose. The bigger it is, the wider the safety margin.',
    ],
    words: [
      { term: 'SAR', means: 'structure-activity relationship: how changes in a molecule change its effect' },
      { term: 'pharmacophore', means: 'the set of features of a molecule needed for its key contacts with the target' },
      { term: 'analog', means: 'a molecule made by changing a part of a known molecule' },
      { term: 'enantiomer', means: 'one of a pair of mirror-image molecules' },
      { term: 'IC50', means: 'the concentration of an inhibitor that gives half the maximum inhibition' },
      { term: 'efficacy', means: 'the largest effect a drug can produce' },
      { term: 'therapeutic index', means: 'the toxic dose divided by the effective dose; bigger is safer' },
    ],
    homework: {
      deed: 'Compare two drugs in one family and find what differs',
      how: 'Pick a pair of related drugs, such as hydroxyzine and cetirizine, or morphine and codeine. Look up both structures on PubChem and write down exactly which groups differ. Then write one sentence on what that difference does, using what you learned today.',
      link: 'https://pubchem.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phar301-3',
    title: 'Absorption and the stability of drug molecules',
    minutes: 14,
    goals: [
      'Use Lipinski’s rule of five to judge whether a molecule is likely to be absorbed',
      'Calculate how much of a weak acid or base is ionized at a given pH',
      'Explain why drugs break down, and how a prodrug helps',
    ],
    steps: [
      {
        say: 'Welcome back. A drug that binds well in a test tube must still survive a trip: swallowed, dissolved, absorbed, past the liver. Today is that trip.',
        board: {
          title: 'PHAR 301 · Lesson 3: Absorption and Stability',
          lines: [
            'To work, an oral drug must dissolve, cross, and survive',
            'The rule of five',
            'Ionization and pH',
            'Breakdown and prodrugs',
          ],
        },
      },
      { say: 'To get from a tablet to the blood, a molecule crosses the gut wall: a layer of cells with fatty membranes. Most drugs go through, not between.' },
      { say: 'So a molecule needs two opposing traits: enough water-loving character to dissolve in the gut, and enough fat-loving character to cross a membrane.' },
      {
        say: 'Christopher Lipinski, at Pfizer, noticed that most successful pills share a size and a balance. His four limits are a quick screen.',
        board: {
          title: 'Lipinski’s rule of five',
          lines: [
            'Molecular weight: under 500',
            'logP (fat-loving measure): under 5',
            'Hydrogen-bond donors (OH, NH): 5 or fewer',
            'Hydrogen-bond acceptors (O, N): 10 or fewer',
            'More than one failure: absorption is likely poor',
          ],
        },
      },
      { say: 'It is a guide, not a law. Many antibiotics and natural-product drugs break it, often by using transporters. But breaking several is a warning.' },
      {
        check: {
          ask: 'A candidate has molecular weight 720, 7 hydrogen-bond donors and logP 6. What would you predict for an oral tablet?',
          replies: ['Excellent absorption', 'Poor absorption; it breaks three of the four limits', 'Poor absorption; it breaks none of them', 'It is certainly fine'],
          right: 1,
          why: 'It exceeds the limits on molecular weight, donors and logP. That is three failures. The rule is a screen, not proof, but this molecule is unlikely to be a good pill.',
        },
      },
      {
        say: 'Next, ionization. Many drugs are weak acids or bases, so their charge depends on pH. A charged molecule dissolves well but crosses membranes badly.',
        board: {
          title: 'Ionization (Henderson–Hasselbalch)',
          lines: [
            'Weak acid: ionized/unionized = 10^(pH − pKa)',
            'Weak base: ionized/unionized = 10^(pKa − pH)',
            'pH = pKa: half and half',
            'Stomach pH about 1–2; small intestine about 6–7.5',
            'Unionized form crosses membranes; ionized dissolves',
          ],
        },
      },
      { say: 'Here is why a weak acid like aspirin is unionized in the stomach, where it is acidic, and ionized in the blood, near pH 7.4.' },
      {
        lab: {
          title: 'A weak acid in acid and in base',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has benzoic acid, a weak acid, and two beakers: dilute acid and sodium bicarbonate solution.',
          steps: [
            {
              do: 'Add benzoic acid to the dilute acid',
              see: 'The white crystals sink and stay solid. Almost nothing dissolves. In acid, the molecule holds on to its hydrogen and stays unionized.',
            },
            {
              do: 'Add benzoic acid to sodium bicarbonate',
              see: 'Bubbles of carbon dioxide rise and the crystals disappear into a clear solution. The base took the hydrogen, so the molecule became a charged ion.',
            },
            {
              do: 'Name what is dissolved',
              ask: 'What form of the molecule is in the clear solution?',
              replies: ['The ionized benzoate', 'The unionized benzoic acid', 'A different element'],
              right: 0,
              why: 'The base removed a hydrogen ion, leaving the negative benzoate ion. Ions are attracted to water, so it dissolves.',
            },
            {
              do: 'Add hydrochloric acid drop by drop',
              see: 'White cloudiness appears again, and then a white solid settles. Acid gave the hydrogen back, and the unionized form is poorly soluble in water.',
            },
            {
              do: 'Predict membrane crossing',
              ask: 'Which form would cross a fatty cell membrane more easily?',
              replies: ['The unionized form', 'The ionized form', 'Both equally'],
              right: 0,
              why: 'The unionized molecule is neutral and fat-friendly, so it slips through membranes. The ion is surrounded by water and crosses poorly.',
            },
          ],
          record: 'In your own words: why is a drug’s charge a trade-off between dissolving and crossing a membrane?',
          after: 'That tension is at the heart of formulation: dissolve first, cross second.',
        },
      },
      {
        solve: {
          title: 'Aspirin in the stomach',
          prompt: 'Aspirin is a weak acid with pKa about 3.5. In the stomach, pH is 1.5. How many times more unionized than ionized aspirin is there? Use 10^(pKa − pH).',
          answer: 100,
          hints: [
            'For an acid, unionized ÷ ionized = 10^(pKa − pH). Subtract: 3.5 − 1.5.',
            'The exponent is 2. 10² = 100.',
          ],
          solution: 'unionized ÷ ionized = 10^(3.5 − 1.5) = 10² = 100. About 99% of aspirin is unionized in stomach acid, which favors crossing the stomach wall.',
          after: 'A hundred to one. Still, most of aspirin is absorbed in the small intestine, because its surface is so huge.',
        },
      },
      { say: 'Absorption happens mostly in the small intestine. Its folds and villi give it a vast surface. Surface beats a favorable pH.' },
      {
        say: 'Now stability. Drugs fall apart. Esters and amides are the weak links, since water can cut them. That is hydrolysis.',
        board: {
          title: 'How drugs break down',
          lines: [
            'Hydrolysis: water cuts an ester or amide',
            'Aspirin + water → salicylic acid + acetic acid (vinegar smell)',
            'Oxidation: air attacks some groups; light speeds it',
            'Liver enzymes (CYP) chemically alter the drug (first pass)',
            'Proteins and peptides are digested: insulin cannot be a pill',
          ],
        },
      },
      { say: 'You can spot this at home: an old aspirin bottle that smells like vinegar has had moisture at work. Throw it out.' },
      {
        say: 'Chemists turn a weakness into a feature. A prodrug is inactive until converted. Enalapril, an ester, is absorbed, then cut to the active acid.',
      },
      {
        check: {
          ask: 'Enalaprilat, the active drug, is poorly absorbed by mouth. Why is enalapril, the ester, taken as a pill?',
          replies: ['Uncharged, so absorbed; the body then converts it to the active acid', 'The ester is a stronger inhibitor', 'The ester is a stimulant', 'The ester is absorbed through the skin'],
          right: 0,
          why: 'Capping the acid as an ester removes the charge, so the molecule crosses the gut wall. Enzymes in the body then remove the cap to release the active acid. That is the prodrug trick.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a molecule that is perfect in a test tube sometimes fail as a pill?',
          look: ['absorbed', 'charge', 'dissolve', 'break down'],
          model: 'It must dissolve in the gut, cross fatty membranes, and survive the liver. A molecule that is too large, too charged or too oily is not absorbed, and one that breaks down in acid or in the liver never reaches its target.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: the target is only half the problem. The other half is getting there alive.' },
    ],
    recap: [
      'Lipinski’s rule of five (weight under 500, logP under 5, up to 5 donors, up to 10 acceptors) screens for oral absorption. It is a guide, not a law.',
      'Unionized molecules cross membranes; ionized ones dissolve in water. Henderson–Hasselbalch gives the ratio: acid 10^(pH − pKa).',
      'Most absorption happens in the small intestine, because of its huge surface.',
      'Esters and amides hydrolyze; liver enzymes and digestive enzymes break drugs down. A prodrug is made on purpose to be converted in the body.',
    ],
    words: [
      { term: 'logP', means: 'a measure of how fat-loving a molecule is; higher means more oily' },
      { term: 'pKa', means: 'the pH at which half of a molecule is ionized' },
      { term: 'ionization', means: 'a molecule gaining or losing a hydrogen ion and becoming charged' },
      { term: 'hydrolysis', means: 'breaking a bond, such as an ester, with water' },
      { term: 'prodrug', means: 'an inactive molecule the body converts into the active drug' },
      { term: 'first-pass metabolism', means: 'breakdown of an oral drug by the liver before it reaches the general circulation' },
    ],
    homework: {
      deed: 'Check three drugs against the rule of five',
      how: 'On PubChem, look up the molecular weight, hydrogen-bond donors and acceptors, and XLogP for ibuprofen, atorvastatin and one drug of your choice. Write each against Lipinski’s limits. Atorvastatin is a drug that breaks the rule. Find out which limits it breaks.',
      link: 'https://pubchem.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phar301-4',
    title: 'From a lead compound to clinical trials',
    minutes: 14,
    goals: [
      'Describe the steps from a drug target to a lead compound to an approved drug',
      'Say what each phase of a clinical trial asks, and how many people it involves',
      'Work out how few compounds survive when each stage drops many',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson. We have a target, a molecule that fits, and a way to get it in. Now: how does a compound become a medicine you can buy?',
        board: {
          title: 'PHAR 301 · Lesson 4: From Lead to Trial',
          lines: [
            'Target, hit, lead, candidate',
            'Preclinical work and the IND',
            'Phases 1, 2 and 3, then FDA review',
            'Most compounds fail along the way',
          ],
        },
      },
      {
        say: 'The path begins with a target: a protein we believe drives a disease. We must show that changing it helps, in cells and animals. That is validation.',
        board: {
          title: 'Discovery, step by step',
          lines: [
            'Target: a protein linked to disease, then validated',
            'Screen: test huge libraries of compounds',
            'Hit: a compound that shows activity',
            'Lead: a hit improved in potency, selectivity and ADME',
            'Candidate: the one lead chosen to go into people',
          ],
        },
      },
      { say: 'Screening is done by robots. A library may hold hundreds of thousands to millions of compounds, tested in plates of many tiny wells.' },
      {
        lab: {
          title: 'Reading a screening plate',
          at: 0,
          intro: 'Come to the demonstration table. Odessa set up a 96-well screening plate, one test compound in each well. We find the hits and pick a lead.',
          steps: [
            {
              do: 'Look at the assay setup',
              see: 'Each well holds the target enzyme, one test compound and a dye that fades when the enzyme works. A dark well means the enzyme was blocked: possible hit.',
            },
            {
              do: 'Read the plate',
              see: 'Most wells are pale. Four wells are dark. The rest of the library did nothing to this enzyme.',
            },
            {
              do: 'Work out the hit rate',
              ask: 'Four hits out of 96 wells is about what percent?',
              replies: ['About 4%', 'About 25%', 'About 96%'],
              right: 0,
              why: '4 ÷ 96 is about 0.042, or 4%. Real screens have much lower hit rates, often well under 1%. This is a teaching plate.',
            },
            {
              do: 'Read the hits’ cards',
              see: 'Hit A: IC50 20 nM, but it kills cells at 1,000 nM. Hit B: IC50 50 nM, no harm to cells until 50,000 nM. Hit C: IC50 5,000 nM, safe. Hit D: IC50 80 nM, but it breaks down in minutes.',
            },
            {
              do: 'Choose a lead',
              ask: 'Which hit do you carry forward as the lead?',
              replies: ['A, the most potent', 'B, a wide gap between effect and harm', 'C, the safest', 'D, a decent IC50'],
              right: 1,
              why: 'A has only a 50-fold window before it harms cells. B has a 1,000-fold window and fair potency, and potency can be improved. C is too weak and D is too unstable.',
            },
          ],
          record: 'In your own words: why is the safety window as important as potency when choosing a lead?',
          after: 'Chemists then spend years improving B’s potency, absorption and stability, one change at a time.',
        },
      },
      { say: 'Before any human takes it, the candidate goes through preclinical testing, in cells and then animals, to learn how it behaves and what it harms.' },
      {
        say: 'Then the company files an Investigational New Drug application, an IND, with the FDA. If the FDA does not object, trials in people may begin.',
        board: {
          title: 'Clinical trials (FDA’s description, U.S.)',
          lines: [
            'Phase 1: about 20–100 volunteers; safety and dose',
            'Phase 2: up to several hundred patients; does it work?',
            'Phase 3: about 300–3,000 patients; confirm and compare',
            'Then an NDA to the FDA; reviewers decide on approval',
            'Phase 4: watching safety after the drug is on the market',
          ],
        },
      },
      { say: 'Phase 1 is mostly healthy volunteers, since the first question is: is it safe, and what does the body do with it? Some cancer drugs start in patients.' },
      { say: 'Phase 3 is the large test. Patients are randomly assigned to the new drug or a comparison, often a placebo, and usually nobody knows which.' },
      {
        check: {
          ask: 'A new drug is given to 40 healthy volunteers at rising doses, mainly to learn about safety and how the body handles it. Which phase is this?',
          replies: ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4'],
          right: 0,
          why: 'Small groups, often healthy volunteers, safety and dose: that is Phase 1. Phase 2 asks if it works in patients, Phase 3 confirms in large groups, Phase 4 follows the marketed drug.',
        },
      },
      { say: 'Why random and blind? People improve on their own, and expectation changes how they feel. Randomizing and blinding keeps the comparison fair.' },
      { say: 'Every trial also needs an ethics board, an IRB, and each volunteer’s informed consent. Those are not paperwork. They protect people.' },
      {
        say: 'All this takes years, often ten or more, and costs far more than most people imagine. Most compounds that enter people never reach a pharmacy.',
        board: {
          title: 'Why so many fail',
          lines: [
            'Not effective enough in patients',
            'Unexpected toxicity or side effects',
            'Poor absorption or unstable in the body',
            'Roughly one in ten entering trials is approved (estimates)',
          ],
        },
      },
      {
        solve: {
          title: 'How many survive?',
          prompt: 'Suppose 200 candidates start. 50% pass Phase 1, 25% of those pass Phase 2, 60% of those pass Phase 3, and 80% of those get approved. How many are approved?',
          answer: 12,
          unit: 'drugs',
          hints: [
            'Apply each stage in turn: 200 × 0.5 = 100 survive Phase 1.',
            '100 × 0.25 = 25 pass Phase 2. 25 × 0.60 = 15 pass Phase 3. Then take 80% of that.',
          ],
          solution: '200 × 0.50 = 100. 100 × 0.25 = 25. 25 × 0.60 = 15. 15 × 0.80 = 12. Twelve of 200, or 6%. (These stage rates are made up for practice.)',
          after: 'Six percent. And each of those twelve cost years and a fortune. This is why medicines are expensive to develop.',
        },
      },
      {
        check: {
          ask: 'A big Phase 3 trial finds the drug helps, but about 1 in 1,000 patients get serious liver injury that Phase 2 had missed. Why did Phase 2 miss it?',
          replies: ['Phase 2 was too small to see a rare effect', 'Liver injury never appears in people', 'Phase 2 patients were healthy volunteers', 'The FDA hid the result'],
          right: 0,
          why: 'With a few hundred patients, a 1-in-1,000 effect will probably not show up even once. A Phase 3 trial of thousands can see it, and Phase 4 watching after approval finds rarer problems still.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a drug go through three phases of trials instead of one big trial?',
          look: ['safety', 'dose', 'effective', 'larger'],
          model: 'Each phase answers one question before more people are exposed. Phase 1 checks safety and dose in a few people, Phase 2 checks whether it seems to work, and Phase 3 confirms benefit and finds rarer side effects in thousands. It protects people and saves cost.',
        },
      },
      { pause: PAUSE },
      { say: 'After approval the work goes on. Pharmacists and doctors report side effects, and the FDA can add warnings or pull a drug years later.' },
      { say: 'That is the whole arc: a shape that fits, made to get in, tested in the test tube, in animals, and then, carefully, in people.' },
    ],
    recap: [
      'Discovery runs target, screen, hit, lead, candidate. A lead is a hit improved in potency, selectivity, and absorption and stability.',
      'Preclinical testing and an IND filed with the FDA come before any human trial.',
      'Phase 1 (tens of volunteers) tests safety and dose, Phase 2 (hundreds) whether it works, Phase 3 (up to thousands) confirms it; then FDA review.',
      'Most candidates fail, so the stage rates multiply: the chance that one compound survives them all is small.',
    ],
    words: [
      { term: 'hit', means: 'a compound that shows activity in a screen' },
      { term: 'lead compound', means: 'a hit that has been improved enough to be worth developing' },
      { term: 'IND', means: 'Investigational New Drug application, the FDA filing that allows trials in people' },
      { term: 'placebo', means: 'an inactive treatment used as a comparison in a trial' },
      { term: 'randomized, blinded trial', means: 'a trial where assignment is by chance and participants and often doctors do not know who gets which' },
      { term: 'NDA', means: 'New Drug Application, the request for FDA approval to market a drug' },
      { term: 'IRB', means: 'an ethics board that reviews a trial to protect participants' },
    ],
    homework: {
      deed: 'Trace one approved drug’s path through the FDA',
      how: 'Pick a drug approved in the last ten years. Go to Drugs@FDA or the FDA’s novel drug approvals page. Write down its approval year, what it treats, and what phase 3 trials were described in its review documents or press release.',
      link: 'https://www.accessdata.fda.gov/scripts/cder/daf/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A drug fits a receptor’s pocket and blocks it, but does not activate it. What is it called?',
    replies: ['An antagonist', 'An agonist', 'A prodrug', 'A substrate'],
    right: 0,
    why: 'A ligand that binds and blocks without activating is an antagonist. An agonist activates the receptor. A prodrug is an inactive molecule converted by the body.',
  },
  {
    ask: 'Drug P has Kd = 5 nM at a receptor. At what concentration are half the receptors occupied?',
    replies: ['50 nM', '0.5 nM', '5 nM', '2.5 nM'],
    right: 2,
    why: 'Kd is by definition the concentration at which half the receptors are occupied: here, 5 nM. At [L] = Kd, occupancy = [L] ÷ ([L] + Kd) = 50%.',
  },
  {
    ask: 'A competitive enzyme inhibitor is slowing a reaction. What would partly overcome it?',
    replies: ['Lowering the temperature', 'Adding more of the inhibitor', 'Removing the enzyme', 'Raising the substrate concentration'],
    right: 3,
    why: 'The inhibitor and substrate share the same pocket, so more substrate wins pockets back. A noncompetitive inhibitor binds elsewhere and cannot be overcome this way.',
  },
  {
    ask: 'Replacing an OH group with fluorine drops a compound’s potency 40-fold. What is the best inference?',
    replies: ['The OH formed a hydrogen bond the pocket needs', 'The pocket dislikes halogens in general', 'The compound was more soluble', 'The test was flawed'],
    right: 0,
    why: 'Fluorine is similar in size but cannot donate a hydrogen bond. A big loss suggests the OH was a key contact, part of the pharmacophore.',
  },
  {
    ask: 'Analog 1 has IC50 = 6 nM and analog 2 has IC50 = 60 nM. What is correct?',
    replies: ['Analog 2 is 10 times more potent', 'They are equally potent', 'Analog 1 is 100 times more potent', 'Analog 1 is 10 times more potent'],
    right: 3,
    why: 'Lower IC50 means more potent. 60 ÷ 6 = 10, so analog 1 is ten times more potent.',
  },
  {
    ask: 'A candidate has molecular weight 650, 8 hydrogen-bond donors and logP 6.2. According to the rule of five, what is likely?',
    replies: ['Good oral absorption', 'Poor oral absorption', 'It is certainly toxic', 'It must be injected for sure'],
    right: 1,
    why: 'It fails on molecular weight, donors and logP. The rule is a screen: this molecule is unlikely to be absorbed well by mouth, though exceptions exist.',
  },
  {
    ask: 'A weak acid has pKa = 4.5. In the intestine at pH 6.5, what is the ratio of ionized to unionized form?',
    replies: ['1 to 100', '100 to 1', '10 to 1', '2 to 1'],
    right: 1,
    why: 'For an acid, ionized ÷ unionized = 10^(pH − pKa) = 10^(6.5 − 4.5) = 10² = 100. It is mostly ionized there, so dissolves well and crosses less easily.',
  },
  {
    ask: 'Why can’t insulin be made into an ordinary pill?',
    replies: ['It is a protein, digested in the gut before it can be absorbed', 'It is too small to be absorbed', 'It is too oily', 'It dissolves in the stomach and is too potent'],
    right: 0,
    why: 'Insulin is a protein. Digestive enzymes cut proteins and peptides into pieces, so it does not survive a trip through the gut and is injected.',
  },
  {
    ask: 'Why is enalapril, an ester, given instead of its active acid, enalaprilat?',
    replies: ['The ester binds the enzyme more tightly', 'The ester is cheaper', 'The ester is better absorbed, then converted in the body to the active acid', 'The acid is toxic'],
    right: 2,
    why: 'Enalapril is a prodrug. Capping the acid removes its charge so it crosses the gut wall, and body enzymes convert it to the active enalaprilat.',
  },
  {
    ask: 'In a trial, patients are assigned by chance to the new drug or a placebo, and neither they nor their doctors know who got which. Why is it designed this way?',
    replies: ['To make the trial cheaper', 'To keep expectation and chance from biasing the comparison', 'To hide side effects from the FDA', 'To ensure that every patient improves'],
    right: 1,
    why: 'People improve on their own and expectation changes how they feel. Random assignment and blinding keep the two groups alike, so a difference can be credited to the drug.',
  },
];
