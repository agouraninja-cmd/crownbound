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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phar301-5',
    title: 'Binding numbers on realistic data',
    minutes: 13,
    goals: [
      'Turn the occupancy formula around to find the concentration for a target occupancy',
      'Convert between nM, µM and M without slipping a factor of a thousand',
      'Tell Kd, Ki and IC50 apart and know which one a table gives you',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Unit one taught the ideas. Now you work numbers on messy, realistic data until you trust your own answers.',
        board: {
          title: 'PHAR 301 · Lesson 5: Binding Numbers in Practice',
          lines: [
            'Occupancy, and its inverse',
            'Units: nM, µM and M',
            'Kd, Ki or IC50: which one is it?',
            'Estimate first, then calculate',
          ],
        },
      },
      { say: 'Everything today is one line from lesson 1: occupancy = [L] ÷ ([L] + Kd). We will turn it around and use it on real-looking numbers.' },
      {
        say: 'Worked case. A drug has Kd = 4 nM. You want 80% of receptors occupied. What concentration does that take?',
        board: {
          title: 'Turning the formula around',
          lines: [
            'Occupancy f = L ÷ (L + Kd)',
            'Solve for L: L = Kd × f ÷ (1 − f)',
            'f = 0.50 gives L = 1 × Kd',
            'f = 0.80 gives L = 4 × Kd',
            'f = 0.90 gives L = 9 × Kd',
          ],
        },
      },
      { say: 'Here: L = 4 × 0.80 ÷ 0.20 = 16 nM. Notice the estimate first: 80% needs about four Kds, and four fours are sixteen. The two agree.' },
      { say: 'Now see what it means for dosing. Going from 80% to 90% takes you from four Kds to nine, more than double the drug for ten more points.' },
      {
        check: {
          ask: 'A drug has Kd = 25 nM. What concentration gives 90% occupancy?',
          replies: ['225 nM', '90 nM', '22.5 nM', '250 nM'],
          right: 0,
          why: '90% occupancy takes nine Kds: 9 × 25 = 225 nM. Check with the formula: L = 25 × 0.9 ÷ 0.1 = 225. The curve is steep near the Kd and flat above it.',
        },
      },
      {
        say: 'Next, units. Kd is quoted in nM in one paper and µM in the next. One micromolar is a thousand nanomolar. Mixing them is the commonest slip.',
        board: {
          title: 'Units without slips',
          lines: [
            '1 µM = 1,000 nM',
            '1 nM = 0.001 µM',
            '1 mM = 1,000 µM',
            'Put both numbers in one unit before you divide',
            'Write the unit beside every number as you work',
          ],
        },
      },
      { say: 'A bare “50” could be nanomolar or micromolar, and the answer changes a thousand-fold. Carry the unit through every line of the working.' },
      {
        solve: {
          title: 'Mixed units',
          prompt: 'A drug has Kd = 0.2 µM. At the receptor its concentration is 50 nM. What percent of receptors are occupied? Use occupancy = [L] ÷ ([L] + Kd).',
          answer: 20,
          unit: '%',
          hints: [
            'Put both in nM first: 0.2 µM is 200 nM.',
            'Occupancy = 50 ÷ (50 + 200) = 50 ÷ 250.',
          ],
          solution: '0.2 µM = 200 nM. Occupancy = 50 ÷ (50 + 200) = 50 ÷ 250 = 0.20, so 20% of receptors are occupied. The estimate agrees: 50 is a quarter of Kd, so well under half.',
          after: 'Had you divided 50 by 0.2 you would have got nonsense. Same unit first, always.',
        },
      },
      {
        say: 'Second trap: which number is in the table? Three look alike and are not the same thing.',
        board: {
          title: 'Three numbers that look alike',
          lines: [
            'Kd: how tightly a ligand binds, from binding itself',
            'Ki: an inhibitor’s own binding constant for an enzyme',
            'IC50: concentration that halves the signal in one assay',
            'A competitive inhibitor’s IC50 rises as substrate rises',
            'Compare IC50s only from the same assay',
          ],
        },
      },
      { say: 'For a competitive inhibitor, more substrate means more inhibitor is needed to halve the signal. The IC50 moves. Ki, the drug’s own constant, does not.' },
      {
        check: {
          ask: 'Two papers report IC50 values of 10 nM and 40 nM for the same competitive inhibitor. One used far more substrate. What is the likely cause of the gap?',
          replies: ['The assay with more substrate reports the smaller IC50', 'One paper must be wrong; an IC50 never varies', 'The assay with more substrate reports the larger IC50', 'The drug changed its structure'],
          right: 2,
          why: 'More substrate competes harder for the pocket, so more inhibitor is needed to halve the signal. IC50 depends on assay conditions; Ki does not. Compare IC50s only from matching assays.',
        },
      },
      {
        lab: {
          title: 'Reading a dose–response card',
          at: 0,
          intro: 'Come to the demonstration table. Odessa laid out two drugs tested at the same four concentrations. We will read them against each other.',
          steps: [
            {
              do: 'Read drug M’s card',
              see: 'Drug M, Kd = 10 nM. At 10, 30, 100 and 1,000 nM, occupancy reads 50%, 75%, 91% and 99%.',
            },
            {
              do: 'Read drug N’s card',
              see: 'Drug N, Kd = 100 nM. At the same four concentrations, occupancy reads 9%, 23%, 50% and 91%.',
            },
            {
              do: 'Compare the two at 30 nM',
              ask: 'At 30 nM, which drug has more receptors filled?',
              replies: ['M: 75% against 23%', 'N: 75% against 23%', 'They are equal at 30 nM'],
              right: 0,
              why: 'M’s Kd is ten times smaller, so it binds tighter. At 30 nM it fills three-quarters of its receptors, N fills under a quarter.',
            },
            {
              do: 'Raise drug M from 100 to 1,000 nM',
              ask: 'Ten times the concentration moved M from 91% to 99%. What is the lesson?',
              replies: ['Ten times the dose buys only a few more points', 'Ten times the dose gives ten times the effect', 'Occupancy falls at high dose'],
              right: 0,
              why: 'The curve flattens near 100%. Extra drug fills few new receptors, but can still add side effects from other targets.',
            },
            {
              do: 'Read the note stapled to the card',
              see: 'It says “IC50 18 nM” beside the Kd column. That number came from a different assay. You may not swap it in for Kd.',
            },
          ],
          record: 'In your own words: why convert every concentration to one unit before you divide?',
          after: 'Cards like that cross a chemist’s desk every week. The ones who check units first are the ones trusted with the data.',
        },
      },
      { say: 'Check your own work with two habits. Estimate before you calculate, then ask: can this answer exist? Occupancy lives between 0 and 100 percent.' },
      { say: 'Say your answer in a sentence with its unit. “About 16 nanomolar gives 80 percent occupancy” is checkable. “16” alone is not.' },
      {
        check: {
          ask: 'A student calculates 130% occupancy. What is the best conclusion?',
          replies: ['A very tight drug', 'An arithmetic or unit error: occupancy cannot pass 100%', 'The drug must be an agonist', 'A fine result to report'],
          right: 1,
          why: 'Occupancy is a fraction of receptors, so it cannot exceed 100%. An impossible answer is a signal to recheck the units and the algebra, usually a factor of a thousand.',
        },
      },
      {
        solve: {
          title: 'Find the Kd',
          prompt: 'A drug’s concentration at the receptor is 15 nM and it occupies 60% of the receptors. What is its Kd? Turn the formula around: Kd = [L] × (1 − f) ÷ f.',
          answer: 10,
          unit: 'nM',
          hints: [
            'f = 0.60, so 1 − f = 0.40.',
            'Kd = 15 × 0.40 ÷ 0.60 = 6 ÷ 0.6.',
          ],
          solution: 'Kd = 15 × 0.40 ÷ 0.60 = 6 ÷ 0.60 = 10 nM. Check by plugging back in: 15 ÷ (15 + 10) = 0.60. The check passes.',
          after: 'Plugging the answer back in is the best proof you have. Make it a habit.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you check a binding calculation before you trust it?',
          look: ['estimate', 'units', '100%', 'plug back'],
          model: 'Estimate the answer first from the number of Kds. Put every concentration in one unit. Make sure occupancy stays between 0 and 100 percent. Then plug the answer back into the formula to see that it reproduces the numbers you started from.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: a formula you can turn around, units you carry through, and a number you can check. That is what makes a binding table usable.' },
    ],
    recap: [
      'Turned around, occupancy gives L = Kd × f ÷ (1 − f): 50% takes one Kd, 80% takes four, 90% takes nine.',
      'Convert all concentrations to one unit first. 1 µM = 1,000 nM, and a bare number hides which one it is.',
      'Kd and Ki are constants of the drug; an IC50 depends on the assay, so compare IC50s only from matching assays.',
      'Estimate first, make sure the answer can exist (0–100%), and plug it back into the formula to check.',
    ],
    words: [
      { term: 'occupancy', means: 'the fraction of a target’s binding sites that have a drug bound at a given moment' },
      { term: 'nanomolar (nM)', means: 'a billionth of a mole per liter; 1,000 nM is 1 µM' },
      { term: 'Ki', means: 'the binding constant of an inhibitor for its enzyme, not tied to one assay’s conditions' },
      { term: 'dose–response curve', means: 'a plot of effect against drug concentration, which rises and then flattens' },
      { term: 'plateau', means: 'the flat top of a curve, where more drug adds almost nothing' },
    ],
    homework: {
      deed: 'Build an occupancy curve in a spreadsheet and compare two drugs',
      how: '1) Open Google Sheets or Excel. In column A list concentrations in nM: 1, 3, 10, 30, 100, 300, 1000, 3000. 2) Put a Kd of 20 (nM) in cell D1. In B2 type =A2/(A2+$D$1)*100 and fill it down. 3) Put a second Kd of 200 in D2 and build column C the same way. 4) Make a line chart of B and C against A. 5) Write two sentences: at what concentration does each drug reach 90%, and what does the chart say about doubling a dose? Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phar301-6',
    title: 'Reading an SAR table like a chemist',
    minutes: 14,
    goals: [
      'Find the pharmacophore by comparing analogs that differ in one place',
      'Calculate fold change, selectivity and ligand efficiency',
      'Choose the next analog to make and say why',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson 2 had a short series. Real tables are longer and noisier. The method is the same: compare rows that differ in one place.',
        board: {
          title: 'PHAR 301 · Lesson 6: Reading an SAR Table',
          lines: [
            'One change per row, one number per column',
            'Fold change and selectivity',
            'Ligand efficiency: potency per atom',
            'Pick the next analog, and say why',
          ],
        },
      },
      { say: 'Here is a table from a made-up project. Each analog changes the parent in one way. The first IC50 is the target’s, the second an off-target’s.' },
      {
        say: 'Read it slowly. The target column first, then the off-target.',
        board: {
          title: 'The table (IC50 in nM)',
          lines: [
            'Parent: OH, plain ring · target 100 · off-target 1,000',
            'A1: CH₃ added · target 20 · off-target 600',
            'A2: OH → F · target 4,000 · off-target 8,000',
            'A3: OH → OCH₃ · target 900 · off-target 2,000',
            'A4: Cl added · target 15 · off-target 30',
          ],
        },
      },
      { say: 'A1 is five times better than the parent. A2 and A3 lost the OH and fell badly: neither F nor OCH₃ can donate a hydrogen bond. The OH is likely key.' },
      { say: 'Now the second column. Selectivity is the off-target IC50 divided by the target IC50. A bigger number means the drug hits the wrong protein far less.' },
      {
        check: {
          ask: 'Using the table, which analog is the most selective, and by how much?',
          replies: ['A1, 30-fold', 'A4, 2-fold', 'The parent, 10-fold', 'A1, 5-fold'],
          right: 0,
          why: 'A1: 600 ÷ 20 = 30-fold. A4 is the most potent but 30 ÷ 15 is only 2-fold. The parent is 1,000 ÷ 100 = 10. Five-fold was A1’s gain in potency, not its selectivity.',
        },
      },
      { say: 'Look at A4: most potent at 15 nM, yet nearly as strong on the off-target. Potent and selective differ. Side effects follow the off-target.' },
      {
        say: 'A third lens is ligand efficiency. Adding atoms nearly always adds potency. Efficiency asks whether each atom earned its place.',
        board: {
          title: 'Ligand efficiency (LE)',
          lines: [
            'pIC50 = −log10 of the IC50 in molar',
            '10 nM = 10⁻⁸ M, so pIC50 = 8',
            'LE ≈ 1.37 × pIC50 ÷ heavy atoms',
            'Heavy atoms: every atom except hydrogen',
            'Rule of thumb: 0.3 or more is good',
          ],
        },
      },
      { say: 'Why care? Big molecules fail the rule of five and are harder to absorb. A compound with the same potency from fewer atoms has more room to grow.' },
      {
        solve: {
          title: 'Ligand efficiency',
          prompt: 'A compound has IC50 = 10 nM and 25 heavy atoms. Use LE = 1.37 × pIC50 ÷ heavy atoms. What is its ligand efficiency, to two decimal places?',
          answer: 0.44,
          tolerance: 0.01,
          unit: 'per heavy atom',
          hints: [
            '10 nM = 10⁻⁸ M, so pIC50 = 8.',
            'LE = 1.37 × 8 ÷ 25 = 10.96 ÷ 25.',
          ],
          solution: 'pIC50 = −log10(10⁻⁸) = 8. LE = 1.37 × 8 ÷ 25 = 10.96 ÷ 25 = 0.438, about 0.44. That is above the rule-of-thumb 0.3, so the atoms are earning their keep.',
          after: 'A figure like that goes in the table beside potency. It stops a team falling for size.',
        },
      },
      {
        lab: {
          title: 'Choosing between two jars',
          at: 2,
          intro: 'Come to the jars and scales. Odessa has two new analogs from the same project, each with a card. You will decide which one the team builds on.',
          steps: [
            {
              do: 'Read jar B1’s card',
              see: 'B1: target IC50 30 nM, off-target IC50 3,000 nM, 22 heavy atoms, molecular weight 310. It passes all four rule-of-five limits.',
            },
            {
              do: 'Read jar B2’s card',
              see: 'B2: target IC50 5 nM, off-target IC50 100 nM, 38 heavy atoms, molecular weight 560. It fails the weight limit.',
            },
            {
              do: 'Work out B1’s selectivity',
              ask: 'What is B1’s selectivity, off-target ÷ target?',
              replies: ['100-fold', '10-fold', '90-fold'],
              right: 0,
              why: '3,000 ÷ 30 = 100-fold. For B2 it is 100 ÷ 5 = 20-fold, so B1 is five times more selective.',
            },
            {
              do: 'Work out each ligand efficiency',
              ask: 'B1 has pIC50 7.5 and 22 atoms, B2 has pIC50 8.3 and 38 atoms. Which has the higher LE?',
              replies: ['B2, because it is more potent', 'B1: about 0.47 against 0.30', 'They are equal'],
              right: 1,
              why: 'B1: 1.37 × 7.5 ÷ 22 = 0.47. B2: 1.37 × 8.3 ÷ 38 = 0.30. B2’s extra potency was bought with many extra atoms.',
            },
            {
              do: 'Decide which to build on',
              ask: 'Which jar does the team carry forward?',
              replies: ['B1: selective, efficient and drug-like', 'B2: the most potent', 'Neither; start over'],
              right: 0,
              why: 'B1 has better selectivity and efficiency and passes the rule of five. Its potency can be improved by adding well-chosen groups. B2 is already heavy.',
            },
          ],
          record: 'In your own words: why did the less potent compound win?',
          after: 'That judgment, made with three numbers instead of one, is the core of the job.',
        },
      },
      { say: 'That was a teaching series of two. Real project tables run to hundreds of rows in a spreadsheet, and the same three columns decide most of them.' },
      {
        say: 'Mistakes people really make when reading these tables.',
        board: {
          title: 'Mistakes in SAR tables',
          lines: [
            'A higher IC50 is weaker, not stronger',
            'Compare only numbers from the same assay',
            'Two changes at once hide which one mattered',
            'One noisy number is not a trend: look for repeats',
            'One analog is an anecdote; a series is evidence',
          ],
        },
      },
      {
        check: {
          ask: 'An analog changes OH to F and adds a methyl at the same time, and potency drops. What can you conclude?',
          replies: ['Nothing firm; two changes were made at once', 'The OH is certainly essential', 'The methyl is certainly harmful', 'The fluorine is certainly harmful'],
          right: 0,
          why: 'With two changes you cannot tell which one caused the drop. Change one thing per analog, or make both single-change analogs as well.',
        },
      },
      {
        solve: {
          title: 'Selectivity, on your own',
          prompt: 'Analog Z has IC50 = 0.05 µM at the target and 4 µM at an off-target. What is its selectivity (off-target ÷ target)?',
          answer: 80,
          unit: 'fold',
          hints: [
            'Convert first: 0.05 µM is 50 nM, and 4 µM is 4,000 nM.',
            'Selectivity = 4,000 ÷ 50.',
          ],
          solution: '0.05 µM = 50 nM and 4 µM = 4,000 nM. Selectivity = 4,000 ÷ 50 = 80-fold. Dividing the raw numbers, 4 ÷ 0.05, gives the same answer here because both are in µM.',
          after: 'Eighty-fold is a believable figure. If you had got eight thousand, you would have gone back to the units.',
        },
      },
      { say: 'Check before you share: a smaller IC50 means stronger, units match, and the answer is believable. Then ask another person to look at the table too.' },
      {
        note: {
          prompt: 'Write two rules for reading an SAR table that you will use from now on.',
          example: 'One change per analog. Compare selectivity and efficiency, not just potency.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: potency, selectivity and efficiency, read together. The best compound is rarely the most potent one.' },
    ],
    recap: [
      'Compare rows that differ in one place. A big loss on swapping a group points to a key contact, part of the pharmacophore.',
      'Selectivity is off-target IC50 ÷ target IC50, and the most potent analog is not always the most selective.',
      'Ligand efficiency ≈ 1.37 × pIC50 ÷ heavy atoms; about 0.3 or more suggests every atom earns its place.',
      'Avoid mixing assays, changing two things at once and trusting a single noisy number.',
    ],
    words: [
      { term: 'fold change', means: 'how many times larger or smaller one value is than another' },
      { term: 'selectivity', means: 'how much more strongly a compound hits its target than an off-target, as a ratio' },
      { term: 'off-target', means: 'a protein the drug was not designed to hit but binds anyway' },
      { term: 'pIC50', means: 'the negative log of the IC50 in molar; larger means more potent' },
      { term: 'ligand efficiency', means: 'potency per heavy atom, about 1.37 × pIC50 ÷ heavy atoms' },
      { term: 'heavy atom', means: 'any atom in a molecule other than hydrogen' },
    ],
    homework: {
      deed: 'Rebuild the lesson’s SAR table in a spreadsheet and pick the next analog',
      how: '1) In a spreadsheet, enter the five compounds with target IC50 (nM): 100, 20, 4000, 900, 15; off-target IC50: 1000, 600, 8000, 2000, 30; heavy atoms: 22, 23, 22, 23, 23. 2) Add columns: fold change vs parent (=$B$2/B2 style, so a bigger number means a stronger analog), selectivity (=off/target), pIC50 (=-LOG10(B2*1E-9)) and LE (=1.37*pIC50/heavy atoms). 3) Rank the analogs. 4) Write three sentences saying which analog you would build on next and why, naming at least two numbers. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phar301-7',
    title: 'Predicting absorption on new molecules',
    minutes: 14,
    goals: [
      'Apply the rule of five to a new molecule and count its failures',
      'Calculate ionization for a weak base as well as a weak acid',
      'Say where in the body a drug is mostly charged or uncharged',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 3 you met the rule of five and the acid formula. Today you use them on molecules you have not seen, and add the weak base.',
        board: {
          title: 'PHAR 301 · Lesson 7: Absorption on New Molecules',
          lines: [
            'The rule of five as a checklist',
            'Weak bases as well as weak acids',
            'Where in the body a drug is charged',
            'Acid or base? Decide before you calculate',
          ],
        },
      },
      {
        say: 'First the checklist. You can run it on any drawn structure in a minute, with a count of atoms and one computed number.',
        board: {
          title: 'The rule of five, as a checklist',
          lines: [
            'Molecular weight over 500?',
            'logP over 5?',
            'Hydrogen-bond donors (OH and NH groups) over 5?',
            'Acceptors (all N and O atoms) over 10?',
            'Count the failures: 0 good, 1 maybe, 2 or more poor',
          ],
        },
      },
      { say: 'Lipinski counted groups and atoms. A donor is an OH or NH group; an acceptor is any nitrogen or oxygen atom. Other programs count a bit differently.' },
      {
        solve: {
          title: 'Count the failures',
          prompt: 'A candidate has molecular weight 540, logP 3.0, six OH or NH groups and eight nitrogen and oxygen atoms. How many rule-of-five limits does it break?',
          answer: 2,
          hints: [
            'Weight over 500? logP over 5? Donors over 5? Acceptors over 10?',
            'It breaks the weight limit and the donor limit.',
          ],
          solution: 'Weight 540 is over 500: fail. logP 3.0 is under 5: pass. Donors 6 are over 5: fail. Acceptors 8 are under 10: pass. Two failures, so poor oral absorption is likely.',
          after: 'Two failures is a warning, not a verdict. But you would want a reason before spending a year on it.',
        },
      },
      { say: 'One failure is common among marketed drugs. Fexofenadine, a known antihistamine, weighs about 502 and is sold as a pill. Two or more is the alarm.' },
      {
        say: 'Now bases. Many drugs carry an amine that picks up a hydrogen ion. A base is charged in acid and neutral in base: the mirror image of an acid.',
        board: {
          title: 'Acid or base?',
          lines: [
            'Acid (COOH, phenol): charged when pH is above pKa',
            'Base (amine): charged when pH is below pKa',
            'Acid: ionized ÷ unionized = 10^(pH − pKa)',
            'Base: ionized ÷ unionized = 10^(pKa − pH)',
            'For a base, pKa means that of its charged form',
          ],
        },
      },
      { say: 'Lidocaine is an amine with a pKa near 7.9. At blood pH 7.4, about three parts are charged to one neutral, and the neutral part enters the nerve.' },
      {
        solve: {
          title: 'A weak base in blood',
          prompt: 'A weak base has pKa 9.4. At blood pH 7.4, how many times more ionized than unionized is it? Use 10^(pKa − pH).',
          answer: 100,
          hints: [
            'For a base the exponent is pKa − pH: 9.4 − 7.4.',
            'The exponent is 2, and 10² = 100.',
          ],
          solution: 'Ionized ÷ unionized = 10^(9.4 − 7.4) = 10² = 100. So about 99% of the drug is charged in blood and about 1% is neutral and free to cross membranes.',
          after: 'Only the neutral one percent crosses at any instant, but as it leaves, more converts. Equilibrium refills it.',
        },
      },
      { say: 'In the stomach, at pH 1.5, that same drug is almost entirely charged. Bases dissolve beautifully there and cross poorly. The intestine is kinder.' },
      {
        check: {
          ask: 'An amine drug with pKa 9 is put in three beakers: pH 2, pH 7.4 and pH 10. In which is the largest share uncharged?',
          replies: ['pH 2', 'pH 7.4', 'pH 10', 'The same in all three'],
          right: 2,
          why: 'A base is neutral when pH is above its pKa. At pH 10 it is mostly neutral. At pH 2 it is almost entirely charged. At 7.4 it is mostly charged.',
        },
      },
      {
        lab: {
          title: 'An amine salt, acid and base',
          at: 1,
          intro: 'Come to the compounding bench. Odessa has the solution of an amine drug sold as its hydrochloride salt, plus sodium hydroxide and a dilute acid.',
          steps: [
            {
              do: 'Dissolve the amine salt in water',
              see: 'A clear solution forms at once. The salt is the charged form of the amine, and water loves it.',
            },
            {
              do: 'Add sodium hydroxide drop by drop',
              see: 'The clear liquid turns cloudy, then milky droplets gather. The base removed the hydrogen ion, so the amine became neutral and oily.',
            },
            {
              do: 'Name the cloudy material',
              ask: 'What is the cloudy material?',
              replies: ['The neutral, unionized amine', 'The charged amine salt', 'Table salt crystals'],
              right: 0,
              why: 'Removing the hydrogen ion left the neutral amine, which water does not dissolve well. The charged form stayed dissolved. Table salt would simply dissolve.',
            },
            {
              do: 'Add a little dilute acid',
              see: 'The cloudiness clears at once. The amine took its hydrogen ion back and dissolved again as the charged salt.',
            },
            {
              do: 'Predict membrane crossing',
              ask: 'Which form crosses a fatty gut membrane more easily?',
              replies: ['The cloudy, neutral form', 'The clear, charged form', 'Neither'],
              right: 0,
              why: 'The neutral form is fat-friendly and slips through membranes. The charged form is wrapped in water and crosses poorly.',
            },
          ],
          record: 'In your own words: how does a base behave differently from the acid in lesson 3?',
          after: 'Same tension, opposite direction. An acid is neutral in acid. A base is neutral in base.',
        },
      },
      { say: 'This is why many amine drugs are sold as salts. The hydrochloride dissolves in water. In the body, pH decides how much turns neutral and crosses.' },
      {
        say: 'Mistakes people really make with these calculations.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Using the acid formula for a base, or the reverse',
            'Swapping the order of pKa and pH in the subtraction',
            'Forgetting that a base’s pKa is its charged form’s',
            'Skipping the sanity check: above 100% is an error',
            'Treating the rule of five as proof, not a screen',
          ],
        },
      },
      {
        check: {
          ask: 'A student uses the acid formula for an amine with pKa 9.4 at pH 7.4 and gets 0.01. What does that tell you?',
          replies: ['Nothing is wrong: 0.01 means the amine is mostly neutral at pH 7.4', 'She used the acid formula; for a base the exponent is pKa − pH', 'She forgot to convert to nM', 'Amines cannot be ionized'],
          right: 1,
          why: 'For a base the exponent is pKa − pH, which gives 100, mostly charged. The acid formula gave the exact reverse. Decide acid or base before you calculate.',
        },
      },
      {
        solve: {
          title: 'A weak acid in the intestine',
          prompt: 'A weak acid has pKa 4.4. In the small intestine, at pH 6.4, what percent of the drug is unionized? Ionized ÷ unionized = 10^(pH − pKa).',
          answer: 0.99,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Ionized ÷ unionized = 10^(6.4 − 4.4) = 100.',
            'So 1 part unionized in 101 parts: 1 ÷ 101.',
          ],
          solution: 'Ionized ÷ unionized = 10² = 100, so unionized is 1 part in 101: 1 ÷ 101 = 0.0099, or about 0.99%. Mostly ionized, so it dissolves well but only a sliver crosses at once.',
          after: 'Still, the intestine’s vast surface and the equilibrium refilling make absorption workable.',
        },
      },
      { say: 'The rule of thumb to keep: acids are charged at high pH, bases at low pH. Say it aloud once and the formulas will follow.' },
      { say: 'When you present a prediction, say the number and the caveat: “Mostly charged at pH 7.4, so expect modest crossing.” A prediction is not a result.' },
      {
        explain: {
          ask: 'In your own words: why is an amine drug mostly charged in the stomach, yet still absorbed in the intestine?',
          look: ['pH', 'neutral', 'charged', 'surface'],
          model: 'In the stomach the pH is far below the amine’s pKa, so it is almost all charged and dissolves but crosses poorly. In the intestine the pH is higher, so more is neutral, and the huge surface area and a refilling equilibrium let enough cross.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: run the five-rule checklist, decide acid or base, then calculate, then check that the answer makes sense.' },
    ],
    recap: [
      'Run the rule of five as a checklist: weight, logP, donors, acceptors. Zero or one failure is fine, two or more is a warning.',
      'An acid is charged at high pH, a base at low pH. Base: ionized ÷ unionized = 10^(pKa − pH). Acid: 10^(pH − pKa).',
      'The neutral form crosses membranes and the charged form dissolves; the stomach and intestine differ in pH, so absorption differs.',
      'Many amines are sold as salts, such as hydrochlorides, so that they dissolve.',
    ],
    words: [
      { term: 'weak base', means: 'a molecule, often an amine, that picks up a hydrogen ion and becomes charged' },
      { term: 'salt form', means: 'a drug supplied as a charged compound with a counter-ion, such as a hydrochloride, to help it dissolve' },
      { term: 'hydrogen-bond donor', means: 'an OH or NH group that can give a hydrogen to a bond' },
      { term: 'hydrogen-bond acceptor', means: 'a nitrogen or oxygen atom that can receive a hydrogen bond' },
      { term: 'rule-of-five failure', means: 'one of Lipinski’s four limits that a molecule exceeds' },
    ],
    homework: {
      deed: 'Make a charge-by-pH chart for one real acid and one real base',
      how: '1) Pick one drug that is a weak acid (for example ibuprofen) and one that is a weak base (for example propranolol). 2) On DrugBank or PubChem find each one’s pKa and write down where you found it. 3) In a spreadsheet compute ionized ÷ unionized at pH 1.5, 6.5 and 7.4 with =10^(pH-pKa) for the acid and =10^(pKa-pH) for the base. 4) Turn each ratio into percent ionized. 5) Write two sentences saying where each drug is most likely to cross a membrane. Save the sheet.',
      link: 'https://go.drugbank.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phar301-8',
    title: 'Stability, shelf life and the prodrug fix',
    minutes: 14,
    goals: [
      'Use first-order decay to find a drug’s half-life and shelf life',
      'Match a cause of breakdown to the fix that suits it',
      'Decide when a prodrug is the right answer',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson 3 said drugs break down. Today you put numbers on how fast, which is what decides the date on a bottle.',
        board: {
          title: 'PHAR 301 · Lesson 8: Stability and the Prodrug Fix',
          lines: [
            'First-order decay: half-life and shelf life',
            'Match each cause of breakdown to a fix',
            'Prodrugs: when and why',
            'Check: does the number make sense?',
          ],
        },
      },
      {
        say: 'Companies must show how fast a drug degrades before a bottle may carry an expiry date. Most degradation follows one simple pattern, first order.',
        board: {
          title: 'First-order decay',
          lines: [
            'The same fraction is lost each day, not the same amount',
            'C = C0 × e^(−k × t), where k is the rate constant',
            'Half-life: t½ = 0.693 ÷ k',
            'Shelf life: t90 = 0.105 ÷ k',
            't90 = time until 90% of the labeled amount remains',
          ],
        },
      },
      { say: 'The same fraction each day gives a curve, not a line. k has a unit of one per time, so keep the time unit through the whole problem.' },
      {
        solve: {
          title: 'A shelf life',
          prompt: 'A drug in solution loses potency by first-order decay with k = 0.0021 per day. Using t90 = 0.105 ÷ k, how many days until 90% of it remains?',
          answer: 50,
          unit: 'days',
          hints: [
            'Use t90 = 0.105 ÷ k with k = 0.0021 per day.',
            '0.105 ÷ 0.0021 = 50.',
          ],
          solution: 't90 = 0.105 ÷ 0.0021 = 50 days. After 50 days the solution holds 90% of its labeled strength, so a 50-day limit is the longest honest date.',
          after: 'Fifty days. A company would round down, not up, to leave some margin.',
        },
      },
      { say: 'Not every drug follows first order, and the pattern is found by testing, not assumed. But first order covers many solutions and suspensions.' },
      { say: 'How do firms find k? They store samples hot and humid on purpose. A standard test is 40 °C and 75% humidity for six months, with assays along the way.' },
      { say: 'Heat speeds most reactions: a common rule of thumb is two to three times faster per 10 °C. So a hot test can predict a cool shelf, within limits.' },
      {
        check: {
          ask: 'A tablet’s accelerated test at 40 °C gives a t90 of 8 months. What is the likely shelf life at room temperature?',
          replies: ['Longer than 8 months, because reactions slow when cooler', 'Shorter than 8 months', 'Exactly 8 months', 'Nothing can be inferred at all'],
          right: 0,
          why: 'Cooler storage slows degradation, so the same loss takes longer. The accelerated test is deliberately harsh. The firm still confirms the date with real-time storage.',
        },
      },
      {
        say: 'Each cause has its own fix. Name the cause first, then pick the remedy.',
        board: {
          title: 'Cause of breakdown, then the fix',
          lines: [
            'Hydrolysis of ester or amide: keep dry, desiccant, tight cap',
            'Oxidation by air: antioxidant, sealed under nitrogen',
            'Damage by light: amber glass or opaque packaging',
            'Poor solubility: a salt form or another dosage form',
            'Digested or destroyed in the gut: injection or a prodrug',
          ],
        },
      },
      { say: 'Amber glass does nothing for a moisture problem, and a desiccant does nothing for light damage. A fix for the wrong cause is wasted money.' },
      {
        check: {
          ask: 'A drug in clear solution turns yellow in sunlight but stays stable in the dark. Which fix matches?',
          replies: ['A desiccant packet', 'Storing it warm', 'An amber bottle that blocks light', 'Adding more water'],
          right: 2,
          why: 'The cause is light, so block the light. A desiccant removes moisture, which is not the problem here. Warmth and more water would not help.',
        },
      },
      {
        lab: {
          title: 'Two samples of aspirin',
          at: 1,
          intro: 'Come to the compounding bench. Odessa kept two aspirin samples for weeks, one sealed and dry, one with a damp cloth beside it. Let us compare them.',
          steps: [
            {
              do: 'Smell the sealed, dry sample',
              see: 'Almost no smell. The crystals are clean and white.',
            },
            {
              do: 'Smell the damp sample',
              see: 'A sharp vinegar smell. Water cut the ester, and acetic acid, the acid in vinegar, formed.',
            },
            {
              do: 'Add iron(III) chloride solution to each',
              see: 'The sealed sample stays pale yellow. The damp sample turns deep violet. Salicylic acid, the other breakdown product, has a free OH that iron colors.',
            },
            {
              do: 'Read the color',
              ask: 'What does the violet color tell you?',
              replies: ['Free salicylic acid is present: the ester has broken down', 'The aspirin is stronger', 'Iron has dissolved'],
              right: 0,
              why: 'Intact aspirin has no free phenol OH, so it does not turn violet. The color shows hydrolysis has freed salicylic acid. Pharmacopeias use this kind of test to limit it.',
            },
            {
              do: 'Choose the storage fix',
              ask: 'Which choice best protects aspirin tablets?',
              replies: ['A tight cap with a desiccant', 'A clear jar in the sun', 'A loose cap in a steamy bathroom'],
              right: 0,
              why: 'The cause is moisture, so keep it dry. Heat and humidity speed hydrolysis, so the bathroom is the worst place of all.',
            },
          ],
          record: 'In your own words: how did you know water was the cause?',
          after: 'Two jars, one variable, one clear answer. That is how stability studies are designed.',
        },
      },
      { say: 'Sometimes the answer is to change the molecule. A prodrug carries a removable cap that fixes absorption or stability, and the body strips it off.' },
      { say: 'The cap must come off in the right place. Too early, in the gut, and the benefit is lost. Too late, and the patient never gets the active drug.' },
      {
        say: 'Prodrugs in use. Each solves one weakness, and each depends on an enzyme.',
        board: {
          title: 'Prodrugs in use',
          lines: [
            'Enalapril → enalaprilat: an ester capped to cross the gut',
            'Valacyclovir → acyclovir: better absorbed by mouth',
            'Clopidogrel: activated by the liver enzyme CYP2C19',
            'A prodrug needs enzymes, and people differ in them',
            'Test: is the cap removed fast, and only in the body?',
          ],
        },
      },
      {
        check: {
          ask: 'A prodrug is activated by an enzyme that some people make less of. What is the likely result in those people?',
          replies: ['Less active drug and a weaker effect', 'A stronger effect', 'No difference for anyone', 'The prodrug becomes toxic by itself'],
          right: 0,
          why: 'If the enzyme is scarce, less prodrug is converted, so less active drug reaches the target. That is why labels for some prodrugs, like clopidogrel, mention people who make less of the enzyme.',
        },
      },
      {
        solve: {
          title: 'A half-life, on your own',
          prompt: 'A drug in a vial decays by first order with k = 0.0099 per day. Using t½ = 0.693 ÷ k, what is its half-life in days?',
          answer: 70,
          tolerance: 1,
          unit: 'days',
          hints: [
            'Use t½ = 0.693 ÷ k with k = 0.0099 per day.',
            '0.693 ÷ 0.0099 = 70.',
          ],
          solution: 't½ = 0.693 ÷ 0.0099 = 70 days. After 70 days half is left. Its shelf life, t90, would be 0.105 ÷ 0.0099, about 10.6 days: far shorter than the half-life.',
          after: 'Remember that shelf life is much shorter than half-life. A date is set where 10% is gone, not 50%.',
        },
      },
      {
        note: {
          prompt: 'Write the steps you would follow when a drug degrades in its bottle: cause first, then fix.',
          example: 'Find the cause (water, air, light, heat). Test one change. Re-measure k. Choose the cheapest fix that works.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: breakdown has a rate, a cause and a fix. And sometimes the cure is a prodrug, designed to be broken down in the right place.' },
    ],
    recap: [
      'First-order decay loses the same fraction each time: t½ = 0.693 ÷ k and t90 = 0.105 ÷ k. Shelf life is much shorter than half-life.',
      'Accelerated tests, such as 40 °C and 75% humidity, use heat to predict how fast a drug degrades on the shelf.',
      'Name the cause (moisture, air, light, gut enzymes) before choosing the fix (desiccant, antioxidant, amber glass, injection or prodrug).',
      'A prodrug fixes absorption or stability but depends on an enzyme, and enzyme levels differ between people.',
    ],
    words: [
      { term: 'first-order decay', means: 'loss at a rate proportional to the amount left, so the same fraction goes in each time step' },
      { term: 'rate constant (k)', means: 'the number that sets how fast a first-order process runs, in one per time' },
      { term: 'half-life', means: 'the time for half of the amount to be gone' },
      { term: 't90', means: 'the time until 90% of the labeled amount remains; the usual basis for a shelf life' },
      { term: 'accelerated stability test', means: 'storage at high heat and humidity to speed degradation and predict shelf life' },
      { term: 'desiccant', means: 'a drying agent packed with a product to absorb moisture' },
    ],
    homework: {
      deed: 'Read three medicine labels at home and link each storage rule to its chemistry',
      how: '1) Pick three products from your own home (a pain reliever, a vitamin, an eye drop or similar). Do not open, test or take anything. 2) For each, read the package for storage words (cool, dry place, protect from light, keep tightly closed, refrigerate) and the expiry date. 3) In a three-row table write the product, the storage rule, the likely cause it guards against (moisture, light, heat, air) and one sentence of reasoning. 4) Add a line saying what you would change about where you store each one. Keep the table.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phar301-9',
    title: 'A week on a medicinal chemistry team',
    minutes: 14,
    goals: [
      'Describe the design–make–test–analyze cycle and the tools a team uses',
      'Choose the next analogs to make from a table, against the team’s goals',
      'Write a short update that a manager can act on',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are a junior chemist on a small team, and your manager has a question for you.',
        board: {
          title: 'PHAR 301 · Lesson 9: A Week on a Chemistry Team',
          lines: [
            'The design–make–test–analyze cycle',
            'Tools: spreadsheet, sketcher, notebook, ChEMBL',
            'Safety and records come with the job',
            'The result is an email a manager can use',
          ],
        },
      },
      { say: 'The case. Dana, your manager, sends the project table on Monday. She wants two analogs to make next, and she wants them by Friday’s meeting.' },
      { say: 'Teams like yours work in a loop, not a straight line. They design a molecule, make it, test it, analyze the result, and go round again.' },
      {
        say: 'This loop is called DMTA. A single turn takes weeks, and a project may run dozens of turns before it has a lead.',
        board: {
          title: 'The DMTA cycle',
          lines: [
            'Design: choose analogs from the table and the target’s shape',
            'Make: a chemist synthesizes two to five at a time',
            'Test: assays for potency, selectivity and solubility',
            'Analyze: update the table, then decide',
            'Each turn takes weeks; many turns reach a lead',
          ],
        },
      },
      { say: 'The table lives in a spreadsheet, one row an analog. Structures are drawn in a sketcher such as ChemDraw, MarvinSketch or the free MolView.' },
      { say: 'Before choosing, look for precedent. ChEMBL is a free database of activities from papers, and PubChem lists structures. Someone may have tried it.' },
      {
        say: 'Teams agree their goals first, in writing, and put them in the table. Dana’s team has three.',
        board: {
          title: 'The team’s goals for a lead',
          lines: [
            'Potency: IC50 under 50 nM',
            'Selectivity: at least 50-fold over the off-target',
            'Solubility: at least 20 µg/mL',
            'A compound must meet all three, not just one',
            'Goals are written in the table before anyone chooses',
          ],
        },
      },
      {
        check: {
          ask: 'Compound X has IC50 10 nM, selectivity 80-fold and solubility 4 µg/mL. Against the team’s goals, what is true?',
          replies: ['It meets potency and selectivity but fails solubility', 'It meets all three goals', 'It fails potency', 'It fails selectivity'],
          right: 0,
          why: 'IC50 under 50 nM: yes. Selectivity at least 50-fold: yes, 80. Solubility at least 20 µg/mL: no, only 4. One miss means it is not yet a lead.',
        },
      },
      {
        lab: {
          title: 'Dana’s project table',
          at: 2,
          intro: 'Come to the jars and scales. Odessa has the team’s four compounds on a card each. Read them against the goals, then plan the next round.',
          steps: [
            {
              do: 'Read the four cards',
              see: 'C1: 40 nM, 50-fold, 5 µg/mL. C2: 8 nM, 10-fold, 80 µg/mL. C3: 25 nM, 100-fold, 60 µg/mL. C4: 6 nM, 90-fold, 1 µg/mL.',
            },
            {
              do: 'Check each against the goals',
              ask: 'Which compound meets all three goals (under 50 nM, 50-fold or more, 20 µg/mL or more)?',
              replies: ['C1', 'C2', 'C3', 'C4'],
              right: 2,
              why: 'C1 fails solubility, C2 fails selectivity and C4 fails solubility. Only C3 meets all three.',
            },
            {
              do: 'Read Dana’s margin note',
              see: 'It says: “C4 is our best scaffold. Can we fix its solubility without losing potency?” C4 is a flat, oily ring system with no charged group.',
            },
            {
              do: 'Choose a change for C4',
              ask: 'Which change is most likely to raise C4’s solubility?',
              replies: ['Add a basic amine that is charged at gut pH', 'Add a long oily chain', 'Make it heavier and flatter', 'Remove every polar group'],
              right: 0,
              why: 'A charged group helps a molecule dissolve, as you saw with amine salts. Oily chains and extra flat bulk lower solubility.',
            },
            {
              do: 'Plan the next round',
              ask: 'Dana can fund two analogs. What is the best plan?',
              replies: ['Two different solubilizing groups on C4, tested beside C4 as a control', 'Twenty random changes at once', 'Remake C3 and do nothing else', 'Ignore solubility and chase potency'],
              right: 0,
              why: 'Two single changes on the best scaffold keeps the comparison clean, and C4 beside them is the control. Twenty at once cannot be funded or read.',
            },
          ],
          record: 'In your own words: why did you choose C4 and not C3?',
          after: 'You used the team’s goals, not a favorite number. That is what makes the argument yours and the table’s.',
        },
      },
      { say: 'Notice what you did. You used the goals, not a favorite number. Dana will ask why, and the table, not your opinion, should answer her.' },
      { say: 'Safety travels with the work. Every chemical has a safety data sheet, an SDS. Chemists wear goggles, gloves and a coat, and use a fume hood.' },
      { say: 'Records matter as much as results. Work goes in an electronic lab notebook, an ELN, dated and signed, because patents and regulators rely on it.' },
      {
        check: {
          ask: 'A colleague wants to fix a typo in last month’s ELN entry by overwriting it. What is the usual correct practice?',
          replies: ['Overwrite it quietly', 'Delete the page', 'Add a dated correction and keep the original visible', 'Say nothing and leave it'],
          right: 2,
          why: 'Records must show what was originally written. A dated, signed correction keeps the history honest. Quiet overwriting is the thing auditors and patent lawyers look for.',
        },
      },
      { say: 'Now the result. Managers read many emails, so lead with the decision, give two reasons from the table, name the risk, and say what you need.' },
      {
        say: 'Here is the shape of the update you will write for Dana.',
        board: {
          title: 'The four-part update',
          lines: [
            'Decision first: what you recommend',
            'Two reasons, each with a number from the table',
            'One risk, said plainly',
            'What you need, and by when',
            'Keep it short: about 100 to 150 words',
          ],
        },
      },
      {
        code: {
          title: 'Write the update to Dana',
          kind: 'write',
          prompt: 'Write a short email to Dana recommending two analogs of C4 to make next. Give the decision first, two reasons with numbers from the table, one risk, and what you need.',
          starter: 'Hi Dana,\n\nHere is my update.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Names compound C4', uses: 'C4' },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Says what the solubility problem is', uses: 'solubilit', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
            { name: 'Says what you need', uses: '\\bneed', flags: 'i' },
            { name: 'Two to five short paragraphs', paragraphs: [2, 5] },
          ],
          hints: [
            'Open with the recommendation: make two analogs of C4, each with a different solubilizing group.',
            'Two reasons with numbers: C4 is 6 nM and 90-fold selective, but only 1 µg/mL against the goal of 20.',
            'Then one risk (potency or selectivity may drop) and what you need (time or approval, and a date).',
          ],
          solution: 'Hi Dana,\nI recommend we make two analogs of C4, each with a different solubilizing group such as a basic amine, and test them beside C4 as the control.\n\nTwo reasons. C4 is already potent at 6 nM and 90-fold selective, so the scaffold is worth keeping. Its solubility is 1 µg/mL against our goal of 20, and that is the only goal it misses.\n\nThe risk is that a new group costs potency or selectivity, so I will report both numbers for each analog.\n\nI need two weeks of chemist time and your approval of the two groups by Thursday. Thanks, Alex',
          review: 'Is the decision first? Are there two reasons backed by numbers from the table? Is the risk honest and is the ask specific?',
          after: 'That is an update a manager can act on in thirty seconds. Keep that shape for every report you write.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a team agree on goals before choosing which analogs to make?',
          look: ['goals', 'compare', 'argue', 'decision'],
          model: 'Goals written down in advance let the team judge every compound the same way, so a favorite number cannot win an argument. They make the decision about the table, not about opinions, and they tell the chemists when a compound is finished.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: the loop, the table, the goals, the notebook and a short honest update. That is a week on a team, and you can do all of it at a desk.' },
    ],
    recap: [
      'Medicinal chemists work in a design–make–test–analyze loop, with the table in a spreadsheet and precedent in ChEMBL and PubChem.',
      'A team writes goals first (here potency, selectivity and solubility). A compound is a lead only when it meets all of them.',
      'Safety data sheets, protective gear and a dated electronic lab notebook with visible corrections are part of the work.',
      'Update your manager in four parts: the decision, two reasons with numbers, one risk, and what you need.',
    ],
    words: [
      { term: 'DMTA', means: 'design, make, test, analyze: the repeating cycle of a medicinal chemistry project' },
      { term: 'ELN', means: 'electronic lab notebook, the dated, signed record of lab work' },
      { term: 'SDS', means: 'safety data sheet, the document that tells how to handle a chemical safely' },
      { term: 'ChEMBL', means: 'a free database of measured drug-like compounds and their activities from papers' },
      { term: 'scaffold', means: 'the core structure of a series of analogs, to which different groups are added' },
      { term: 'control', means: 'a known comparison included in a test so the result can be judged' },
    ],
    homework: {
      deed: 'Build a goals table in a spreadsheet and send a four-part update on it',
      how: '1) In Google Sheets enter the four compounds from the lab: name, IC50 (nM), selectivity (fold), solubility (µg/mL). C1: 40, 50, 5. C2: 8, 10, 80. C3: 25, 100, 60. C4: 6, 90, 1. 2) Add a column “Meets all goals?” with =IF(AND(B2<50,C2>=50,D2>=20),"yes","no") and fill it down. 3) Write a 100–150 word update in the four-part shape: decision, two reasons with numbers, one risk, what you need. 4) Send it to a friend or to yourself by email and keep the sent message. Optional: look up one real compound series on ChEMBL and see what its table looks like.',
      link: 'https://www.ebi.ac.uk/chembl/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phar301-10',
    title: 'Reading a drug label for the chemistry',
    minutes: 13,
    goals: [
      'Find the chemistry, clearance and interaction facts in an FDA label',
      'Explain why blocking a metabolizing enzyme can raise a drug’s level',
      'Answer a drug-information question honestly, with sources and limits',
    ],
    steps: [
      {
        say: 'Today’s case is a drug-information question, the kind a safety or medical-information team answers daily.',
        board: {
          title: 'PHAR 301 · Lesson 10: Reading a Drug Label',
          lines: [
            'The FDA label is the drug’s official biography',
            'Which sections hold the chemistry',
            'Interactions and the CYP enzymes',
            'Reports are signals, not proof',
          ],
        },
      },
      { say: 'The case. A drug safety colleague asks why a statin’s label mentions grapefruit juice. She wants a plain answer today, with its section.' },
      { say: 'Every U.S. prescription drug has an FDA-approved label, its prescribing information. DailyMed, from the National Library of Medicine, posts them free.' },
      {
        say: 'Newer labels use numbered sections, the same in every label. You can learn five of them in a minute.',
        board: {
          title: 'Sections that matter to a chemist',
          lines: [
            '2  Dosage and Administration',
            '5  Warnings and Precautions',
            '7  Drug Interactions',
            '11 Description: structure, formula, solubility',
            '12 Clinical Pharmacology: how it acts, how it is cleared',
          ],
        },
      },
      { say: 'Section 11 is the chemist’s page: formula, weight, structure, and whether the drug is a salt. Section 12 has half-life and the enzymes involved.' },
      { say: 'Many drugs are cleared by the CYP family of liver enzymes. CYP3A4 handles a large share. Something that blocks it can raise levels of those drugs.' },
      {
        check: {
          ask: 'Simvastatin is cleared mainly by CYP3A4, and a lot of grapefruit juice blocks that enzyme in the gut. What does the label’s warning protect against?',
          replies: ['Too much simvastatin in the blood, raising the risk of side effects', 'Too little drug being absorbed', 'Simvastatin turning into another drug in the juice', 'Nothing; it is a flavor warning'],
          right: 0,
          why: 'With the enzyme blocked, less drug is destroyed on its way through the gut wall and liver, so more reaches the blood. Higher levels mean a higher risk of the drug’s side effects.',
        },
      },
      {
        lab: {
          title: 'A label, section by section',
          at: 0,
          intro: 'Come to the demonstration table. Odessa has a mock label for a teaching drug called Examplol. Open its sections one at a time.',
          steps: [
            {
              do: 'Open section 11, Description',
              see: 'Examplol: a weak base, sold as the hydrochloride salt. Molecular weight 410. Freely soluble in water, slightly soluble in ethanol.',
            },
            {
              do: 'Think about “hydrochloride salt”',
              ask: 'What does “hydrochloride salt” tell a chemist?',
              replies: ['The amine is charged in the tablet, which helps it dissolve', 'The drug contains bleach', 'The drug is an acid', 'The drug cannot be absorbed'],
              right: 0,
              why: 'An amine sold as a hydrochloride is supplied in its charged form, which dissolves readily. You saw the same thing in the amine-salt demonstration.',
            },
            {
              do: 'Open section 12, Clinical Pharmacology',
              see: 'Half-life about 6 hours. Cleared mostly by CYP3A4. Oral bioavailability about 30%, because much is destroyed on first pass through the liver.',
            },
            {
              do: 'Read “bioavailability about 30%”',
              ask: 'What does a bioavailability of 30% mean?',
              replies: ['About 30% of an oral dose reaches the blood unchanged', 'The tablet is 30% pure', '30% of patients respond', 'The drug lasts 30 hours'],
              right: 0,
              why: 'Bioavailability is the fraction of a dose that reaches the general circulation unchanged. Here, first-pass breakdown removes the rest.',
            },
            {
              do: 'Open section 7, Drug Interactions',
              see: 'Strong CYP3A4 inhibitors raise Examplol levels about three-fold. The label says to lower the dose or avoid the combination.',
            },
            {
              do: 'Write your colleague’s answer',
              ask: 'What should your note to the colleague say?',
              replies: ['Cite section 7 and explain that a blocked CYP3A4 means higher levels', 'Tell patients to stop their other medicines', 'Say the interaction does not matter', 'Leave section 7 out'],
              right: 0,
              why: 'Cite the label, explain the mechanism in a sentence, and stop there. Advice to a patient belongs to their doctor or pharmacist, not to you.',
            },
          ],
          record: 'In your own words: which three sections would you open first for a chemistry question, and why?',
          after: 'That is how a drug-information specialist reads a label: sections first, then mechanism, then a short answer.',
        },
      },
      { say: 'Your statin answer has the same shape: the drug is cleared by CYP3A4, much grapefruit juice blocks it, and the label’s interaction section says so.' },
      {
        say: 'The ethics of this job are simple, and they matter.',
        board: {
          title: 'Ethics of a drug-information job',
          lines: [
            'Report what the label says and cite the section',
            'Never tell a patient to start, stop or change a medicine',
            'Send patient questions to a pharmacist or doctor',
            'Say what is known and what is not',
            'Write down the date of the label you read',
          ],
        },
      },
      { say: 'Safety reports are another source. FAERS, the FDA’s Adverse Event Reporting System, collects reports from doctors, patients and companies.' },
      { say: 'A report is a signal, not proof. It says an event was reported with a drug, not that the drug caused it. Drugs are often taken together.' },
      {
        check: {
          ask: 'FAERS holds 300 reports of nausea with Drug D. What is the right reading?',
          replies: ['D is proven to cause nausea', 'D is proven safe', 'A signal worth a closer look, but a report is not proof of cause', 'Reports never matter'],
          right: 2,
          why: 'Reports can flag something to study, but they come without a comparison group and often without a clear cause. They need follow-up in better data.',
        },
      },
      {
        say: 'A good answer to any drug question follows one pattern.',
        board: {
          title: 'A good answer to a drug question',
          lines: [
            'One plain sentence first',
            'Then the evidence, with the label section',
            'Then what is not known',
            'Then who to ask next',
            'Name your source and its date',
          ],
        },
      },
      {
        solve: {
          title: 'Reading bioavailability',
          prompt: 'A label lists oral bioavailability of 30%. How many milligrams of a 200 mg tablet reach the blood unchanged?',
          answer: 60,
          unit: 'mg',
          hints: [
            'Bioavailability is the fraction that reaches the blood: 30% = 0.30.',
            '0.30 × 200 mg = 60 mg.',
          ],
          solution: '30% of 200 mg is 0.30 × 200 = 60 mg. The other 140 mg is lost on the way, mostly to first-pass breakdown in the gut wall and liver.',
          after: 'This is why an injected dose and an oral dose of the same drug are rarely the same size.',
        },
      },
      {
        note: {
          prompt: 'Write the four-part answer you would give your colleague about grapefruit and the statin.',
          example: 'Answer. Evidence and section. What is not known. Who to ask next, and the label date.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: a label is a map of the chemistry, and a good answer cites it, explains it briefly and knows where its own knowledge ends.' },
    ],
    recap: [
      'The FDA label (on DailyMed) has numbered sections: 11 describes the chemistry, 12 how the drug is cleared, 7 the interactions.',
      'CYP enzymes clear many drugs, so something that blocks one can raise the level of a drug it clears.',
      'Bioavailability is the fraction of an oral dose reaching the blood unchanged; first-pass breakdown removes the rest.',
      'Answer drug questions with a sentence, evidence, its limits and who to ask. Never advise a patient. FAERS reports are signals, not proof.',
    ],
    words: [
      { term: 'prescribing information', means: 'the FDA-approved label for a drug, with numbered sections' },
      { term: 'CYP enzymes', means: 'a family of liver and gut enzymes that chemically alter many drugs' },
      { term: 'bioavailability', means: 'the fraction of a dose that reaches the blood unchanged' },
      { term: 'drug interaction', means: 'a change in one drug’s effect or level caused by another drug or a food' },
      { term: 'FAERS', means: 'the FDA’s database of reported adverse events; reports show signals, not proof of cause' },
      { term: 'DailyMed', means: 'the free National Library of Medicine site that publishes FDA drug labels' },
    ],
    homework: {
      deed: 'Read one real label and write a four-part drug-information answer',
      how: '1) On DailyMed pick a drug label you are curious about, such as simvastatin or ibuprofen, and note the label’s date. 2) From section 11 copy the molecular weight and whether it is a salt. From section 12 copy the half-life and any enzymes named. From section 7 copy one interaction. 3) Write a one-page note in the four-part pattern: one plain sentence, evidence with section numbers, what is not known, who to ask next. 4) Do not give advice to anyone. Save the note and the label link.',
      link: 'https://dailymed.nlm.nih.gov/dailymed/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phar301-11',
    title: 'Reading trial evidence and the dossier',
    minutes: 14,
    goals: [
      'Report a two-arm result as an absolute difference, a ratio and an NNT',
      'Use the rule of three when no events were seen',
      'Say where evidence lives: a registry, FDA reviews and the five dossier modules',
    ],
    steps: [
      {
        say: 'Today you are a junior associate at a small drug company. The medical director has a question about a Phase 2 result and wants plain numbers.',
        board: {
          title: 'PHAR 301 · Lesson 11: Reading Trial Evidence',
          lines: [
            'Absolute and relative differences',
            'NNT: patients treated for one extra success',
            'No events seen is not no risk',
            'Registries, reviews and the dossier',
          ],
        },
      },
      { say: 'The case. In a Phase 2 trial, 100 patients got Drug R and 100 got placebo. On R, 40 responded. On placebo, 25 did. She asks: how big is the effect?' },
      { say: 'Two honest ways to say it. Absolute: 40% responded on the drug, 25% on placebo, a gap of 15 points. Relative: 1.6 times the placebo rate.' },
      {
        say: 'Learn three numbers for any two-arm trial, and report them together.',
        board: {
          title: 'Three numbers from a two-arm trial',
          lines: [
            'Absolute difference = rate on drug − rate on placebo',
            'Ratio of rates = rate on drug ÷ rate on placebo',
            'NNT = 1 ÷ absolute difference',
            'NNT: patients treated for one extra responder',
            'Report all three, never only the biggest',
          ],
        },
      },
      { say: 'Press releases love the relative number because it sounds big: “60 percent more responders”. A careful scientist gives both.' },
      {
        solve: {
          title: 'The ratio of rates',
          prompt: 'In a trial, 45% of patients on the drug respond and 30% on placebo. What is the ratio of rates, drug ÷ placebo?',
          answer: 1.5,
          tolerance: 0.01,
          hints: [
            'Divide the drug’s rate by the placebo’s rate.',
            '45 ÷ 30 = 1.5.',
          ],
          solution: 'Ratio = 45% ÷ 30% = 1.5. The absolute difference is 15 percentage points, and the NNT is 1 ÷ 0.15, about 7. All three belong in the report.',
          after: 'A ratio of 1.5 and a gap of 15 points describe the same result. Give both.',
        },
      },
      {
        check: {
          ask: 'A drug cuts a rare side effect from 2 in 1,000 to 1 in 1,000, and a headline says “50% fewer events!” What is the absolute difference?',
          replies: ['1 in 1,000, a very small gap', '50 in 100', '1 in 2', 'It cannot be found'],
          right: 0,
          why: 'The rate fell from 0.2% to 0.1%, a gap of 0.1 percentage point. The relative number, 50%, is true and misleading on its own. The NNT would be 1,000.',
        },
      },
      { say: 'Now NNT. If the gap is 0.15, the NNT is 1 ÷ 0.15, about 7. Treat seven people, and one extra person responds who would not have on placebo.' },
      {
        solve: {
          title: 'NNT, on your own',
          prompt: 'In a trial 35% respond on the drug and 25% on placebo. Use NNT = 1 ÷ (absolute difference). What is the NNT?',
          answer: 10,
          hints: [
            'The absolute difference is 35% − 25% = 10 percentage points = 0.10.',
            'NNT = 1 ÷ 0.10.',
          ],
          solution: 'Absolute difference = 0.35 − 0.25 = 0.10. NNT = 1 ÷ 0.10 = 10. Treat ten patients for one extra responder. The ratio of rates is 1.4.',
          after: 'Ten is a believable NNT for many drugs. A tiny NNT is rare, and a huge one is a warning.',
        },
      },
      { say: 'Phase 2 trials are small. A few hundred people can show if a drug seems to work, but not a rare harm, as lesson 4’s one-in-a-thousand case showed.' },
      {
        say: 'There is a quick rule for that, and you should know it. It is called the rule of three.',
        board: {
          title: 'The rule of three',
          lines: [
            'No events in n patients is not the same as zero risk',
            'The true rate could still be up to about 3 ÷ n',
            '300 patients, no events: up to about 1%',
            '3,000 patients, no events: up to about 0.1%',
            'A rough upper limit at the usual 95% level',
          ],
        },
      },
      {
        solve: {
          title: 'The rule of three',
          prompt: 'In a trial of 600 patients, nobody had serious kidney injury. Using the rule of three (3 ÷ n), what is the rough upper limit on the true rate, in percent?',
          answer: 0.5,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Rule of three: upper limit ≈ 3 ÷ n, with n = 600.',
            '3 ÷ 600 = 0.005, which is 0.5%.',
          ],
          solution: '3 ÷ 600 = 0.005, or 0.5%. Nobody was hurt among 600, yet the true rate could be as high as about 1 in 200. A larger trial is needed to look for rarer harm.',
          after: 'A clean trial narrows the risk but never removes it. That is why Phase 4 exists.',
        },
      },
      {
        check: {
          ask: 'A Phase 2 trial of 150 patients saw no deaths. Which wording is most honest?',
          replies: ['Drug R is proven safe', 'No deaths were seen in 150 patients; a rare risk cannot be ruled out', 'Drug R may cause 3% deaths', 'Deaths cannot happen in Phase 2'],
          right: 1,
          why: 'Zero seen is a fact about 150 people. With the rule of three, the true rate could still be about 2%. Honest wording reports the fact and its limit.',
        },
      },
      { say: 'Where does the evidence live? ClinicalTrials.gov is the public registry of trials: plans, status, often results. Trials should register first.' },
      { say: 'Drugs@FDA holds the FDA’s review documents for approved drugs: the reviewers’ own reading of the trials, with the numbers. A top primary source.' },
      {
        say: 'A company’s application is called the dossier. Its international layout, the Common Technical Document, has five modules.',
        board: {
          title: 'The dossier at a glance',
          lines: [
            'Module 1: forms and regional information',
            'Module 2: summaries of everything',
            'Module 3: quality, the chemistry of making the drug',
            'Module 4: nonclinical, animal and lab studies',
            'Module 5: clinical, the trials in people',
          ],
        },
      },
      {
        check: {
          ask: 'A chemist wants to know where a drug’s purity and manufacturing are described in the dossier. Which module?',
          replies: ['Module 5, clinical', 'Module 3, quality', 'Module 4, nonclinical', 'Module 1, forms'],
          right: 1,
          why: 'Module 3 is quality: how the drug substance and product are made, tested and kept stable. Module 5 holds the human trials and Module 4 the animal studies.',
        },
      },
      { say: 'Honesty is the whole job. Report disappointing results as clearly as pleasing ones. Selective reporting hides harm, and it is why registries exist.' },
      {
        note: {
          prompt: 'Write the three-sentence summary you would send the director for the trial of 40% against 25%.',
          example: 'R was better than placebo: 40% against 25%, a gap of 15 points (NNT about 7). It is a small trial, so it cannot show rare harm.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: give three numbers, state what the trial could not show, and say where the evidence lives so anyone can check you.' },
    ],
    recap: [
      'Report a two-arm result as an absolute difference, a ratio of rates and an NNT (1 ÷ the difference). Do not give only the biggest.',
      'A relative figure can make a tiny absolute change sound large; always say both.',
      'No events in n patients means the true rate could still be up to about 3 ÷ n (the rule of three).',
      'Find evidence in ClinicalTrials.gov and Drugs@FDA; a dossier has five modules, and Module 3 covers quality.',
    ],
    words: [
      { term: 'absolute difference', means: 'the plain gap between two rates, in percentage points' },
      { term: 'NNT', means: 'number needed to treat: patients treated for one extra success, 1 ÷ the absolute difference' },
      { term: 'ratio of rates', means: 'one group’s rate divided by the other’s' },
      { term: 'rule of three', means: 'with no events in n patients, the true rate may be up to about 3 ÷ n' },
      { term: 'registry', means: 'a public list of trials, with plans and results, such as ClinicalTrials.gov' },
      { term: 'dossier', means: 'the full application a company files, organized in five modules' },
    ],
    homework: {
      deed: 'Find a real trial and report its results three ways',
      how: '1) On ClinicalTrials.gov find a completed Phase 3 trial that has posted results, for any drug that interests you. 2) Under Outcome Measures write down the rate of the main outcome in each arm. 3) In a spreadsheet compute the absolute difference, the ratio of rates and the NNT. 4) Write three sentences for a medical director: the result, what the trial could not show (such as rare harms or other groups), and the trial’s registry number. Save the sheet and the note.',
      link: 'https://clinicaltrials.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phar301-12',
    title: 'Assays, controls and an honest lab record',
    minutes: 14,
    goals: [
      'Calculate percent inhibition from a plate’s controls',
      'Judge a plate with the Z′ factor and a sample with its HPLC purity',
      'Keep a record that a stranger can trust and repeat',
    ],
    steps: [
      {
        say: 'Today you are a lab technician. A robot finished a screening plate overnight, and your manager has two questions about it.',
        board: {
          title: 'PHAR 301 · Lesson 12: Assays, Controls and a Record',
          lines: [
            'Controls: what 0% and 100% look like',
            'Percent inhibition from a plate',
            'Purity by area percent',
            'A record someone else can trust',
          ],
        },
      },
      { say: 'The case. Sam, your manager, asks: is the plate good enough to believe, and which wells are hits? You have the readings and the controls.' },
      { say: 'Every plate carries controls. The negative control has no drug, so the enzyme runs at full speed. The positive control holds a known full blocker.' },
      {
        say: 'Compounds are judged against those two. Here the signal is proportional to enzyme activity, so a blocked enzyme gives a low signal.',
        board: {
          title: 'Percent inhibition',
          lines: [
            'Signal is proportional to enzyme activity',
            'Negative control (no drug): full signal',
            'Positive control (full block): low signal',
            '% inhibition = 100 × (neg − sample) ÷ (neg − pos)',
            '0% means like no drug; 100% means like the full blocker',
          ],
        },
      },
      { say: 'Worked case. Negative control 1,000, positive control 100, a sample reads 400. That is 100 × (1,000 − 400) ÷ (1,000 − 100) = 600 ÷ 900, about 67%.' },
      {
        solve: {
          title: 'Percent inhibition',
          prompt: 'Negative control reads 2,000, positive control reads 200, and a sample well reads 650. What is the percent inhibition? Use 100 × (neg − sample) ÷ (neg − pos).',
          answer: 75,
          unit: '%',
          hints: [
            'neg − sample = 2,000 − 650 = 1,350.',
            'neg − pos = 1,800, and 1,350 ÷ 1,800 = 0.75.',
          ],
          solution: '100 × (2,000 − 650) ÷ (2,000 − 200) = 100 × 1,350 ÷ 1,800 = 75%. The sample blocks the enzyme three-quarters as well as the full blocker does.',
          after: 'Seventy-five percent, from two controls and a reading. No unit slips, no guessing.',
        },
      },
      { say: 'Is the plate good? One measure, the Z′ factor, comes from the controls alone. It asks if the two groups are far enough apart for their scatter.' },
      {
        say: 'Z′ was proposed for screening assays in 1999, and almost every screening lab still reports it.',
        board: {
          title: 'The Z′ factor',
          lines: [
            'Z′ = 1 − 3 × (SD pos + SD neg) ÷ |mean pos − mean neg|',
            'Above 0.5: an excellent assay window',
            '0 to 0.5: marginal',
            'Below 0: the controls overlap, do not use the plate',
            'It judges the assay, not the compounds',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a screening plate',
          at: 0,
          intro: 'Come to the demonstration table. Odessa’s plate has its controls laid out in the first and last columns. Judge it, then read two compound wells.',
          steps: [
            {
              do: 'Read the control wells',
              see: 'Negative controls average 1,000 with a standard deviation of 40. Positive controls average 200 with a standard deviation of 40.',
            },
            {
              do: 'Work out the Z′ factor',
              ask: 'Z′ = 1 − 3 × (40 + 40) ÷ 800. What is it?',
              replies: ['0.7', '0.3', '1.3'],
              right: 0,
              why: '3 × 80 = 240, and 240 ÷ 800 = 0.3, so Z′ = 1 − 0.3 = 0.7. Above 0.5 is an excellent window, so the plate is usable.',
            },
            {
              do: 'Read compound well F7',
              see: 'Well F7 reads 500.',
            },
            {
              do: 'Work out F7’s percent inhibition',
              ask: 'With neg 1,000 and pos 200, what is the percent inhibition of F7?',
              replies: ['50%', '62.5%', '37.5%'],
              right: 1,
              why: '(1,000 − 500) ÷ (1,000 − 200) = 500 ÷ 800 = 0.625. The wrong picks come from dividing by the wrong span.',
            },
            {
              do: 'Look at the outer wells',
              see: 'The wells around the plate’s edge read about 30% lower than the middle. The edges dried out a little overnight.',
            },
            {
              do: 'Decide what to do about the edge wells',
              ask: 'What is the right way to handle the edge wells?',
              replies: ['Flag them, rerun them and say so in the record', 'Quietly drop any inconvenient wells', 'Average them in with everything else', 'Ignore it'],
              right: 0,
              why: 'Edge effects are real and common. Flag them and rerun them, then write down what you did. Dropping wells without saying so is a data-integrity problem.',
            },
          ],
          record: 'In your own words: what did the controls let you decide, and what would you tell Sam?',
          after: 'Plate usable, edge wells flagged, hits to retest. That is the whole report in three lines.',
        },
      },
      { say: 'A hit on a plate is not yet a result. Hits are retested in fresh wells and in a dose series, and only then is an IC50 trusted. One well is a rumor.' },
      { say: 'Purity matters as much as the plate. A sample of 80% compound and 20% leftover reagent can fake a potency. Chemists check it by HPLC.' },
      {
        say: 'On an HPLC trace each peak is one substance, and its area tells how much.',
        board: {
          title: 'Purity by HPLC',
          lines: [
            'Each peak is one substance in the sample',
            'Area percent = main peak area ÷ total area × 100',
            'Journals generally want 95% or more',
            'An impurity can be the real active one',
            'Report purity beside every potency',
          ],
        },
      },
      {
        check: {
          ask: 'A sample’s main HPLC peak is 9,100 of 10,000 total area. What is the purity, and what do you do?',
          replies: ['91%, below the usual 95% bar: purify it or flag it', '91%, fine to report as is', '9%, very pure', 'It cannot be told'],
          right: 0,
          why: '9,100 ÷ 10,000 = 91%. That is under the usual 95% standard, so either purify the sample or flag its potency as preliminary.',
        },
      },
      {
        say: 'Now the record. A good one lets a stranger repeat your work and see what you saw. The FDA’s data-integrity idea is the word ALCOA.',
        board: {
          title: 'ALCOA: a record you can trust',
          lines: [
            'Attributable: who did it, and when',
            'Legible: readable now and in ten years',
            'Contemporaneous: written when it happened',
            'Original: the first record, or a certified copy',
            'Accurate: true and complete, corrections shown',
          ],
        },
      },
      {
        check: {
          ask: 'At 4 PM you realize you forgot to write down a reading from 10 AM. What is the right way to handle it?',
          replies: ['Backdate it to 10 AM', 'Leave it out', 'Record it now, marked as a late entry with today’s date and time', 'Ask a colleague to write it'],
          right: 2,
          why: 'Records must show when they were really written. A late entry, dated now and saying what time it refers to, is honest. Backdating is not.',
        },
      },
      { say: 'Rules differ by setting. Research labs follow their institution’s policy. Labs making finished medicines follow Good Manufacturing Practice.' },
      { say: 'Your note to Sam has three lines: the plate’s Z′ and whether it is usable, the flagged wells, and the hits you recommend retesting.' },
      {
        explain: {
          ask: 'In your own words: why does every plate need both a positive and a negative control?',
          look: ['no drug', 'full block', 'scale', 'compare'],
          model: 'The negative control shows what full activity looks like and the positive control shows what full inhibition looks like. Together they give a scale from 0% to 100%, so each compound well can be judged against them, and the gap between them says whether the plate can be trusted.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: controls give the scale, Z′ judges the plate, purity judges the sample, and an honest record lets someone else check you.' },
    ],
    recap: [
      'Percent inhibition = 100 × (neg − sample) ÷ (neg − pos), where the controls set 0% and 100%.',
      'A Z′ factor above 0.5 means an excellent assay window; below 0 the controls overlap and the plate should not be used.',
      'Purity by HPLC is the main peak’s area ÷ total area. Journals generally want 95% or more, and purity is reported beside potency.',
      'ALCOA records are attributable, legible, contemporaneous, original and accurate. Late entries are marked, never backdated.',
    ],
    words: [
      { term: 'negative control', means: 'a well with no drug, showing the enzyme at full activity' },
      { term: 'positive control', means: 'a well with a known full blocker, showing the lowest signal possible' },
      { term: 'percent inhibition', means: 'how far a sample moves the signal from the negative control toward the positive control' },
      { term: 'Z′ factor', means: 'a plate-quality score from the spread and separation of the controls; above 0.5 is excellent' },
      { term: 'HPLC', means: 'high-performance liquid chromatography, which separates a sample into its substances as peaks' },
      { term: 'ALCOA', means: 'attributable, legible, contemporaneous, original, accurate: the marks of a trustworthy record' },
    ],
    homework: {
      deed: 'Run a mock screening plate in a spreadsheet and write the note to Sam',
      how: '1) In Google Sheets make a column of 8 negative controls using =RANDBETWEEN(900,1100) and a column of 8 positive controls using =RANDBETWEEN(150,250). Copy both and paste as values only so they stop changing. 2) Compute each column’s average with =AVERAGE and standard deviation with =STDEV. 3) Compute Z′ = 1-3*(SDpos+SDneg)/ABS(AVGneg-AVGpos). 4) Add 10 “compound” readings between 200 and 1000 and compute percent inhibition for each; flag any at 50% or more. 5) Write a three-line note: the Z′ and whether the plate is usable, anything you would flag, the hits to retest. Save the file.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phar301-13',
    title: 'Project: plan your drug-family dossier',
    minutes: 13,
    goals: [
      'Write one narrow question that a table of drugs can answer',
      'Choose three to five related drugs and the columns of the table',
      'Name a source for every column and set four sittings on a calendar',
    ],
    steps: [
      {
        say: 'Unit four is one project, carried through four lessons. It is a real document, built from free public sources, that you keep and can show.',
        board: {
          title: 'PHAR 301 · Lesson 13: Plan Your Dossier',
          lines: [
            'The project: a drug-family dossier',
            'Start with one narrow question',
            'Choose 3–5 drugs and the columns',
            'List sources and set four sittings',
          ],
        },
      },
      { say: 'A dossier here means two pages that compare a family of approved drugs and explain what the chemistry says about how they differ.' },
      {
        say: 'This is what the finished dossier holds. Keep it in front of you while you plan.',
        board: {
          title: 'What the dossier holds',
          lines: [
            'A one-sentence question',
            'A table of 3–5 related approved drugs',
            'A rule-of-five check and an ionization note',
            'What differs, and what the difference explains',
            'One redesign idea, the limits and your sources',
          ],
        },
      },
      { say: 'Pick a family: drugs that hit the same target but behave differently. Antihistamines, beta-blockers and statins are classic, with public data.' },
      { say: 'Good questions are narrow. “All about statins” is too wide. “Why does pravastatin avoid simvastatin’s CYP3A4 interactions?” A table can settle that.' },
      {
        check: {
          ask: 'Which question is narrow enough for a two-page dossier?',
          replies: ['How do all drugs work?', 'What is the best medicine?', 'Why does cetirizine cause less drowsiness than hydroxyzine?', 'Is chemistry important?'],
          right: 2,
          why: 'It names two drugs, one property and one comparison. The others are too wide for a table to settle in two pages.',
        },
      },
      { say: 'Choose your columns before you collect anything. Otherwise you gather what is easy to find, not what answers the question.' },
      {
        say: 'Here is a starting set of columns. Cut it to fit your question.',
        board: {
          title: 'Columns for a drug-family table',
          lines: [
            'Name, year approved, and what it treats',
            'Molecular weight and formula',
            'Key groups, and whether acid, base or neither',
            'Rule-of-five counts: donors, acceptors, XLogP',
            'Half-life and main route of clearance, from the label',
          ],
        },
      },
      {
        lab: {
          title: 'Planning at the jars',
          at: 2,
          intro: 'Come to the jars and scales. Odessa has four jars from one drug family and a question card. Plan the table before anyone opens a jar.',
          steps: [
            {
              do: 'Read the question card',
              see: 'It says: “Why is Drug 3 less likely to cause drowsiness than Drug 1?” The four jars hold related compounds.',
            },
            {
              do: 'Read the jar labels',
              see: 'Each label has a name, a molecular weight and a drawing. None says which are acids or bases, and none gives a half-life.',
            },
            {
              do: 'Choose the first column to add',
              ask: 'Which column do you add first to answer the question?',
              replies: ['Whether each drug is an acid or a base, since charge affects brain entry', 'The color of each jar', 'The price per tablet', 'The year the company was founded'],
              right: 0,
              why: 'The question is about drowsiness, which depends on reaching the brain, and charge at body pH affects that. Color, price and company dates do not.',
            },
            {
              do: 'Name a source for each column',
              see: 'Weight and drawing: PubChem. Half-life and clearance: the FDA label on DailyMed. A column with no named source cannot go in the table.',
            },
            {
              do: 'Meet a column with no source',
              ask: 'A column has no source you can name. What do you do?',
              replies: ['Drop the column or find a source', 'Fill it with a guess', 'Copy it from memory', 'Mark each cell “probably”'],
              right: 0,
              why: 'Every number must trace to a place a reader can check. If you cannot name one, the column is not ready for the table.',
            },
          ],
          record: 'In your own words: what makes a question narrow enough to answer?',
          after: 'A narrow question, a short column list and a named source for each: that is a plan.',
        },
      },
      { say: 'Write your plan as four sittings: plan, collect, check, finish. Put them on a real calendar with dates. A project without dates stays a wish.' },
      {
        say: 'These four sittings are the next four lessons, and each lesson’s homework is one of them.',
        board: {
          title: 'The four sittings',
          lines: [
            'Lesson 13: question, drugs, columns, sources',
            'Lesson 14: collect the data into a table',
            'Lesson 15: check it, fix it, find the gaps',
            'Lesson 16: write it up and show it',
            'Each sitting: 30 to 45 minutes of real work',
          ],
        },
      },
      { say: 'Guard your scope. Three to five drugs, about ten columns, two pages. A smaller dossier you finish beats a huge one that never ends.' },
      {
        check: {
          ask: 'Your plan lists 12 drugs and 25 columns for a first dossier. What is the best advice?',
          replies: ['Add more drugs to be thorough', 'Cut to 3 to 5 drugs and about ten columns you can finish', 'Start collecting and decide later', 'Skip the question'],
          right: 1,
          why: 'Scope is the commonest reason a project is never finished. Three to five drugs and about ten columns fit four short sittings and two pages.',
        },
      },
      { say: 'One boundary. This is a study of public data, not medical advice. If a friend asks “should I take this?”, the answer is: ask a pharmacist or a doctor.' },
      {
        note: {
          prompt: 'Write your question, your three to five drugs and your columns in a few lines.',
          example: 'Question: why does cetirizine cause less drowsiness than hydroxyzine? Drugs: hydroxyzine, cetirizine, loratadine. Columns: weight, groups, acid or base, half-life.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: one narrow question, a short list of drugs and columns, a named source for each, and four dated sittings. Now go and plan yours.' },
    ],
    recap: [
      'The project is a two-page dossier comparing three to five related approved drugs, built from public sources.',
      'A good question is narrow: it names the drugs, one property and one comparison.',
      'Choose the columns before you collect, and name a source for each. A column with no source is dropped.',
      'Keep the scope small, put four sittings on a calendar, and treat the work as a study of data, never advice.',
    ],
    words: [
      { term: 'dossier', means: 'a compact document that gathers evidence on one subject, with its sources' },
      { term: 'drug family', means: 'a group of approved drugs that act on the same target or share a structure' },
      { term: 'scope', means: 'how much a project tries to cover; a smaller scope is easier to finish' },
      { term: 'primary source', means: 'the original page or document a fact comes from, such as a label' },
      { term: 'column', means: 'one property recorded for every drug in a table' },
    ],
    homework: {
      deed: 'Write your dossier question, pick 3–5 drugs and set up the table',
      how: '1) Choose a drug family and write your question in one sentence. 2) List three to five approved drugs in it. 3) In Google Sheets or Excel make a table with one row per drug and about ten columns, each with a header that includes its unit. 4) On a second sheet called “Sources” write, for each column, the page you will use (PubChem, DailyMed and so on). 5) Put the next three sittings on your calendar. Save the file and screenshot the calendar.',
      link: 'https://pubchem.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phar301-14',
    title: 'Project: collect the data with a source for every number',
    minutes: 14,
    goals: [
      'Fill a table from PubChem and DailyMed with a source beside every number',
      'Keep units, ranges and rounding consistent',
      'Record what you cannot find, instead of guessing',
    ],
    steps: [
      {
        say: 'Today you fill the table. It looks easy and goes wrong quietly. The cure is a habit: every number gets its source the moment you write it.',
        board: {
          title: 'PHAR 301 · Lesson 14: Collect the Data',
          lines: [
            'One row a drug, one source a number',
            'Units, ranges and rounding',
            'A missing value is a result too',
            'Save versions as you go',
          ],
        },
      },
      {
        say: 'Use the same routine for every drug, so the table is consistent and anyone can check it.',
        board: {
          title: 'The collection routine',
          lines: [
            'Find the drug page: PubChem, then the label on DailyMed',
            'Copy the number with its unit',
            'Paste the page address beside it',
            'Note the date you looked, because pages change',
            'Use one unit for the whole column',
          ],
        },
      },
      { say: 'PubChem gives weight, formula, XLogP and counts of hydrogen-bond donors and acceptors. XLogP is a computed estimate, so call it an estimate.' },
      { say: 'PubChem’s acceptor count can differ from Lipinski’s count of N and O atoms, because programs count differently. Say which you used, in a footnote.' },
      { say: 'The label gives half-life, how the drug is cleared and its interactions. Use the label for what the body does, and PubChem for what the molecule is.' },
      {
        check: {
          ask: 'Where do you take a drug’s half-life from?',
          replies: ['PubChem’s molecular weight field', 'The FDA label’s Clinical Pharmacology section', 'A friend’s guess', 'The first web page that appears'],
          right: 1,
          why: 'Half-life describes what the body does, and the FDA label’s Clinical Pharmacology section (section 12) is the primary source. A guess or a random page cannot be checked.',
        },
      },
      {
        say: 'Now the traps. These four cause most of the quiet errors in a table like yours.',
        board: {
          title: 'Traps when collecting',
          lines: [
            'Units differ between sources: convert, then label',
            'A range is a range: copy it, do not pick one',
            'Computed values are estimates: label them so',
            'Counts depend on the method: say which one',
            'A missing value stays missing',
          ],
        },
      },
      { say: 'Units first. One label may give a half-life in hours and another in minutes. Convert before you compare, and put the unit in the column heading.' },
      {
        solve: {
          title: 'Mixed half-life units',
          prompt: 'Drug A’s label gives a half-life of 540 minutes. Drug B’s gives 8 hours. What is Drug A’s half-life in hours?',
          answer: 9,
          unit: 'hours',
          hints: [
            'There are 60 minutes in an hour.',
            '540 ÷ 60 = 9.',
          ],
          solution: '540 minutes ÷ 60 = 9 hours. So Drug A (9 hours) lasts a little longer than Drug B (8 hours). Compared raw, 540 would have looked 67 times longer.',
          after: 'Convert first, compare second. That one step prevents the most embarrassing mistake in a table.',
        },
      },
      {
        lab: {
          title: 'Filling a table from the cards',
          at: 2,
          intro: 'Come to the jars and scales. Odessa has a card for each of three made-up drugs. Fill the dossier table from them the way you will from real pages.',
          steps: [
            {
              do: 'Read Jar 1’s card',
              see: 'Alphaquin: weight 390, donors 2, acceptors 6, XLogP 3.4 (computed). Half-life: 480 minutes.',
            },
            {
              do: 'Read Jar 2’s card',
              see: 'Betaquin: weight 505, donors 3, acceptors 5, XLogP 4.1 (computed). Half-life: 9 hours.',
            },
            {
              do: 'Put the half-lives in one unit',
              ask: 'Both half-lives in hours: which drug lasts longer?',
              replies: ['Alphaquin: 480 against 9', 'Betaquin: 9 hours against 8 hours', 'They are equal'],
              right: 1,
              why: '480 minutes is 8 hours, so Betaquin’s 9 hours is longer. Reading 480 against 9 without converting gives the wrong answer.',
            },
            {
              do: 'Read Jar 3’s card',
              see: 'Gammaquin: weight 410, donors 1, acceptors 4, XLogP 2.2 (computed). Half-life: not given on the card.',
            },
            {
              do: 'Fill Gammaquin’s half-life cell',
              ask: 'What do you write in the half-life cell?',
              replies: ['“Not on card”, plus where you looked', 'A guess of 8 hours', 'The average of the other two', 'Nothing, and no note'],
              right: 0,
              why: 'A missing value is information. Say it is missing and where you looked, so a reader knows it was not overlooked. A guess or an average would be a made-up number.',
            },
          ],
          record: 'In your own words: what did you do with the unit trap and with the missing value?',
          after: 'Card, unit, source, gap. Repeat that habit a drug at a time.',
        },
      },
      { say: 'Fill gaps honestly. “Not reported on the label, checked on the date” is a result, and an honest one. A made-up number ends a dossier’s credibility.' },
      {
        say: 'Last, protect your work. A table is hours of effort, and a careless save can lose it or hide a change.',
        board: {
          title: 'Save and name your work',
          lines: [
            'Name versions: dossier_v1, dossier_v2, never “final_final”',
            'Keep a Sources sheet: drug, field, page, date',
            'Do not overwrite raw numbers with rounded ones',
            'Round only in the final table, and say how',
            'Copy the file to a second place when you finish',
          ],
        },
      },
      {
        check: {
          ask: 'You rounded XLogP to a whole number in the raw sheet and now need one decimal. What went wrong?',
          replies: ['Nothing; round early to keep things neat', 'The unit was wrong', 'The label changed', 'Rounding the raw data threw away detail you cannot get back'],
          right: 3,
          why: 'Rounding is a one-way door. Keep the raw numbers and round only in the table you show, saying how you rounded.',
        },
      },
      { say: 'Time-box it. About ten minutes a drug. If a number takes over five minutes to find, mark it missing and move on. You can come back.' },
      { say: 'One more habit. When a source and your memory disagree, the source wins, and when two sources disagree, record both and say which you trust and why.' },
      {
        explain: {
          ask: 'In your own words: why does every number in your table need its own source and date?',
          look: ['source', 'date', 'check', 'trust'],
          model: 'A source lets anyone check the number, and a date shows which version of the page it came from, since labels and databases change. Without them a reader cannot trust the table, and neither can you when you come back to it later.',
        },
      },
      { pause: PAUSE },
      { say: 'By the end of your sitting you should have a table with gaps marked and a Sources sheet. Next time, you audit it the way a reviewer would.' },
    ],
    recap: [
      'Collect with a routine: drug page, number with unit, page address, date looked. One unit per column.',
      'PubChem gives the molecule’s computed properties (label XLogP as an estimate); the FDA label gives what the body does.',
      'Convert units before comparing, copy ranges as ranges, and say which method counted donors and acceptors.',
      'A missing value stays missing and is noted. Never fill a gap with a guess or an average, and keep raw numbers unrounded.',
    ],
    words: [
      { term: 'XLogP', means: 'a computed estimate of how fat-loving a molecule is, listed by PubChem' },
      { term: 'range', means: 'a pair of values, such as 12 to 14 hours, that a source gives instead of one number' },
      { term: 'raw data', means: 'the numbers exactly as collected, before any rounding or conversion' },
      { term: 'time-box', means: 'to limit the time spent on a task so it cannot swallow the whole sitting' },
      { term: 'version', means: 'a saved copy of a file at one stage, named so it can be told from the others' },
    ],
    homework: {
      deed: 'Fill your dossier table and a Sources sheet from PubChem and DailyMed',
      how: '1) Open your table from lesson 13. For each drug, find its PubChem page and copy molecular weight, formula, XLogP, hydrogen-bond donor and acceptor counts. 2) Find each drug’s FDA label on DailyMed and copy the half-life and clearance route from section 12. 3) On the Sources sheet record drug, field, page address and the date for every number. 4) Put every column in one unit; leave any gap as “not found” with where you looked. 5) Save as dossier_v1 and copy it to a second place.',
      link: 'https://dailymed.nlm.nih.gov/dailymed/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phar301-15',
    title: 'Project: check, fix and name the limits',
    minutes: 14,
    goals: [
      'Audit a table by recounting a random sample and scanning for impossible values',
      'Check that every claim has a column and a source behind it',
      'Write the limits of your own work honestly',
    ],
    steps: [
      {
        say: 'A table you have not checked is a rumor. Today you audit your own work the way a reviewer would, before anyone else does.',
        board: {
          title: 'PHAR 301 · Lesson 15: Check and Improve',
          lines: [
            'Audit the numbers: recount a sample',
            'Sanity checks: sizes, signs and units',
            'Does the table answer the question?',
            'Say the limits out loud',
          ],
        },
      },
      {
        say: 'Run these five checks on every table you will show anyone.',
        board: {
          title: 'Five checks on every table',
          lines: [
            'Recount: redo five cells from the source page',
            'Sanity: weights about 100 to 900, XLogP about −2 to 8',
            'Units: every column in one unit',
            'Missing: every empty cell says why',
            'Source: every number has a page and a date',
          ],
        },
      },
      { say: 'Recount means going back to the source for a random sample, not the cells you remember. Pick five with a die. Find the page. Compare.' },
      {
        solve: {
          title: 'What a sample tells you',
          prompt: 'You recount 5 of 40 cells and find 1 wrong. If the whole table has the same error rate, about how many cells are wrong?',
          answer: 8,
          hints: [
            'The sample error rate is 1 in 5.',
            '1 in 5 of 40 cells is 40 ÷ 5.',
          ],
          solution: '1 wrong in 5 is a rate of one in five. Applied to 40 cells that is 40 ÷ 5 = 8 wrong cells. A small sample is rough, but it tells you the whole table needs a full recheck.',
          after: 'Errors in hand-copied data are common. Finding yours is the point of the audit.',
        },
      },
      {
        check: {
          ask: 'One of your five recounted cells is wrong. What do you do?',
          replies: ['Fix that cell and stop; the other four were right', 'Recheck every cell, because the error rate may be high', 'Round all the numbers', 'Delete the sample'],
          right: 1,
          why: 'One error in a sample of five means errors are likely elsewhere. Fixing only that cell leaves the rest unchecked. Go through the whole table against its sources.',
        },
      },
      { say: 'Then do the sanity pass. Scan down each column. A weight of 3.9 instead of 390 stands out in a column, not one cell at a time.' },
      {
        say: 'Add the rule-of-five check as a column, with the same counting method for every drug and a footnote naming it.',
        board: {
          title: 'The rule-of-five column',
          lines: [
            'Molecular weight over 500: yes or no',
            'XLogP over 5: yes or no',
            'Donors over 5: yes or no',
            'Acceptors over 10: yes or no',
            'Failures: add up the four',
          ],
        },
      },
      {
        lab: {
          title: 'Auditing a table card',
          at: 2,
          intro: 'Come to the jars and scales. Odessa has a table card with mistakes planted in it. Find them the way you will in your own table.',
          steps: [
            {
              do: 'Read the table card',
              see: 'Four drugs. Row 3 gives weight 41 and XLogP 3.2. Row 2’s half-life column holds both 8 and 480. Row 4’s half-life has no source.',
            },
            {
              do: 'Study row 3’s weight',
              ask: 'What is wrong with weight 41 in row 3?',
              replies: ['Likely a slipped decimal: it should probably be about 410', 'Nothing; 41 is a normal drug weight', 'The XLogP is wrong', 'Weights are always under 10'],
              right: 0,
              why: 'Oral drugs almost never weigh 41. A slipped decimal point is the usual cause, and it shows up in a column scan. Check the source before correcting it.',
            },
            {
              do: 'Study row 2’s half-life column',
              ask: 'What is wrong with row 2’s half-life column?',
              replies: ['Hours and minutes are mixed', 'The number is too long', 'The numbers are rounded', 'It has a source'],
              right: 0,
              why: '8 is hours and 480 is minutes, which is also 8 hours. Mixed units in one column make every comparison false.',
            },
            {
              do: 'Study row 4’s missing source',
              ask: 'Row 4’s half-life has no source. What do you do?',
              replies: ['Find the source or mark the cell “source needed”', 'Leave it; it looks right', 'Ask a friend to guess', 'Copy row 3’s value'],
              right: 0,
              why: 'A number with no source cannot be checked. Find where it came from, or flag it, and never leave it looking finished.',
            },
            {
              do: 'Fix the card',
              see: 'You correct the decimal, convert 480 minutes to 8 hours, and mark row 4 “source needed”. The card now passes all five checks.',
            },
          ],
          record: 'In your own words: which of the three mistakes would you have missed reading one cell at a time?',
          after: 'The best audit is a column scan plus a random recount. It takes ten minutes and saves your reputation.',
        },
      },
      { say: 'Now the harder check: does the table answer the question? Read your question, then your columns. Is there a column behind each claim you plan to make?' },
      { say: 'No column behind a claim? Add the column or drop the claim. “Drug 3 stays out of the brain because it is charged” needs an ionization column.' },
      {
        check: {
          ask: 'Your dossier claims Drug B lasts longer in the body. Which column must support the claim?',
          replies: ['Year approved', 'XLogP', 'Molecular weight', 'Half-life from the label, in one unit'],
          right: 3,
          why: 'How long a drug lasts is half-life, from the label, in a single unit. The other columns may be interesting but do not show duration.',
        },
      },
      {
        say: 'Every dossier needs a limits section. Here are the usual limits of a table like yours.',
        board: {
          title: 'What a table like yours cannot show',
          lines: [
            'Computed values are estimates, not measurements',
            'Labels describe average patients, not you',
            'Four or five drugs show a pattern, not a rule',
            'A pattern in a table is not proof of cause',
            'Say what you did not check',
          ],
        },
      },
      { say: 'Write the limits as three honest sentences. A dossier that names its limits is trusted more, not less. Reviewers get suspicious when they see none.' },
      { say: 'Then ask a person to try to break it: a pharmacist, a chemistry teacher or a classmate. Ask one thing: where would you not trust this?' },
      { say: 'Keep the audit log. Write what you checked and what you changed. It proves the work was checked, and it tells you what to look for next time.' },
      {
        note: {
          prompt: 'Write the three biggest limits of your dossier, one sentence each.',
          example: 'My values for XLogP are computed estimates. Four drugs cannot prove why one differs. I did not check how patients actually respond.',
        },
      },
      { pause: PAUSE },
      { say: 'To take away: recount, scan, trace every claim to a column and a source, name your limits, and let a second person look. That is a checked document.' },
    ],
    recap: [
      'Audit a table by recounting a random sample of cells from their sources and scanning each column for impossible values or mixed units.',
      'One error in a sample suggests more elsewhere: recheck the whole table rather than only the cell you found.',
      'Every claim needs a column behind it and every number a source; if not, add the column or drop the claim.',
      'Write the limits plainly (estimates, small sample, pattern not proof) and ask someone to try to break your dossier.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of work against its sources to find mistakes' },
      { term: 'sanity check', means: 'a quick look to see whether a value is even possible' },
      { term: 'random sample', means: 'cells chosen by chance, so the check is not biased toward ones you remember' },
      { term: 'limitation', means: 'something your work cannot show, stated honestly' },
      { term: 'peer review', means: 'having another person look for weaknesses before the work is shared' },
    ],
    homework: {
      deed: 'Audit your dossier table, fix it and write its three limits',
      how: '1) Pick five cells at random (roll a die or use a random-number tool) and recheck each against its source page. Count how many were wrong. 2) Scan each column for impossible values and mixed units. 3) Add a rule-of-five column with a footnote naming your counting method. 4) Write a short audit log: what you checked, what you changed. 5) Write three one-sentence limits. 6) Send the table and the limits to one person (a classmate, a teacher or a pharmacist you know) and ask where they would not trust it. Keep the sent message.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phar301-16',
    title: 'Project: finish it, show it and plan what is next',
    minutes: 14,
    goals: [
      'Write the dossier’s plain-language summary and put the two pages in order',
      'Turn the project into a résumé line, a portfolio page and a 60-second story',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. Today you finish the dossier and learn to show it so a stranger sees why it matters.',
        board: {
          title: 'PHAR 301 · Lesson 16: Finish and Show It',
          lines: [
            'The two-page dossier, in order',
            'A plain-language summary',
            'Résumé line, portfolio page, interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Put the two pages in this order. Busy readers read the top, so the answer goes first.',
        board: {
          title: 'Two pages, in this order',
          lines: [
            'Title and the one-sentence question',
            'Summary: the answer in three or four plain sentences',
            'The table, with units and sources',
            'What the differences explain, and one redesign idea',
            'Limits, sources and the date',
          ],
        },
      },
      { say: 'The summary says the question, the answer, one number that supports it and the limit, in plain words a non-chemist can follow.' },
      { say: 'A redesign idea is one change you would try, with the reason from your table. It is an idea, not a claim you tested. Say that it is an idea.' },
      {
        check: {
          ask: 'Which opening sentence of a summary is best?',
          replies: ['Chemistry is very interesting and complicated.', 'Many drugs were studied in this document.', 'Cetirizine is charged, which fits its lower drowsiness (label data, three drugs).', 'Here is a table.'],
          right: 2,
          why: 'It states a finding, names the evidence and says how much data stands behind it. The others say nothing a reader can use.',
        },
      },
      {
        code: {
          title: 'Write your summary',
          kind: 'write',
          prompt: 'Write a three- to five-sentence plain-language summary of a drug-family dossier: the question, the answer, one number that supports it, and one limit.',
          starter: 'My dossier asks',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '45 to 110 words', words: [45, 110] },
            { name: 'Includes at least one number', count: '\\d', min: 1 },
            { name: 'Names a limit', uses: 'limit|cannot|only|not prove|small', flags: 'i' },
            { name: 'Avoids filler words', lacks: '\\b(very|really|interesting)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: the question. Sentence two: the answer in plain words.',
            'Add one number from your table, then end with what the dossier cannot show.',
          ],
          solution: 'My dossier asks why cetirizine causes less drowsiness than hydroxyzine. The table fits one explanation: cetirizine carries an acid group that is charged at body pH, which should limit its entry to the brain. Its weight is 388.9 against 374.9 for hydroxyzine, so size alone does not explain it. The limit is that two drugs cannot prove the cause.',
          review: 'Does it state the question and the answer plainly, give one real number, and name a limit? Is it free of jargon a non-chemist cannot follow?',
          after: 'A summary like that is what a busy reader actually reads. Keep it at the top of the page.',
        },
      },
      { say: 'Résumé next: one line, verb first, with a number in it. “Compared four antihistamines on structure and half-life; wrote a sourced two-page dossier.”' },
      {
        say: 'Then decide where it will be seen. Keep it to your own work and public data.',
        board: {
          title: 'Where to show it',
          lines: [
            'Résumé: one line under Projects',
            'Portfolio: a PDF and a short note, on a free page or drive',
            'LinkedIn: add it to Projects and link the PDF',
            'Interview: a 60-second story, not a lecture',
            'Never include private data or anyone else’s work',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the question, what you did, what you found, what next. Sixty seconds, ending on the limit.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Interested in drugs and chemistry.', 'Compared four antihistamines on structure and half-life; wrote a sourced dossier.', 'Did a project for class.', 'Responsible for learning about medicines.'],
          right: 1,
          why: 'It starts with a verb, says what was done, with what and how much, and names the result. The others describe feelings or duties, not work.',
        },
      },
      { say: 'Be honest about what it is. A study of public data by a student is real work, but it is not clinical research. Say exactly what it is.' },
      {
        say: 'Here is where this class can go next, and where free tools keep you learning.',
        board: {
          title: 'What to learn next',
          lines: [
            'PHAR 302: how the body handles a drug, and dosing',
            'PHAR 303: how drugs are made into tablets and solutions',
            'PHAR 304: how pharmacists check and counsel safely',
            'Free tools: PubChem, ChEMBL, DailyMed, Drugs@FDA',
            'Library: An Introduction to Medicinal Chemistry, G. Patrick',
          ],
        },
      },
      { say: 'Real jobs use this: medicinal and process chemistry, drug metabolism, regulatory affairs, quality control, pharmacy. Each starts with these habits.' },
      { say: 'A pharmacist in the U.S. needs a Pharm.D. and a state license. Sources, checks and honest limits are what that profession is built on.' },
      {
        explain: {
          ask: 'In your own words: describe your dossier in sixty seconds: the question, what you did, what you found and one limit.',
          look: ['question', 'found', 'limit', 'source'],
          model: 'I asked why one drug in a family behaves differently from another. I gathered public data from PubChem and FDA labels into a table, with a source for every number, and checked it. The difference in charge fit the pattern, but with only a few drugs it cannot prove the cause.',
        },
      },
      { pause: PAUSE },
      { say: 'You began this class with a drug as a shape that fits. You finish with a document showing that you can read the evidence about one. Well done.' },
    ],
    recap: [
      'Order the dossier: question, a plain summary, the sourced table, what the differences explain with one redesign idea, then limits and sources.',
      'A good summary states the question, the answer, one supporting number and the limit in plain words.',
      'Show the work as a résumé line (verb first, with a number in it), a portfolio PDF and a sixty-second story that ends on the limit.',
      'Be honest about what it is, and keep learning: PHAR 302 to 304, free databases and a medicinal chemistry textbook.',
    ],
    words: [
      { term: 'plain-language summary', means: 'a short account of the work in words a non-specialist can follow' },
      { term: 'redesign idea', means: 'one change to a molecule you would try, with a reason, offered as an idea and not a result' },
      { term: 'portfolio', means: 'a small collection of your own work that you can show to an employer or school' },
      { term: 'résumé line', means: 'one short bullet describing a project, starting with a verb and giving a number and a result' },
      { term: 'limits section', means: 'the part of a report that says honestly what the work cannot show' },
    ],
    homework: {
      deed: 'Finish the dossier PDF, add a résumé line and send it to one person',
      how: '1) Lay out your two pages in the order from the lesson: title and question, plain summary, sourced table, what the differences explain with one redesign idea, limits and sources. 2) Export it as a PDF. 3) Write one résumé line for it, verb first, with a number in it. 4) Practice your sixty-second story out loud once and time it. 5) Send the PDF to one real person (a teacher, classmate or pharmacist you know) and ask for one comment. Share only your own work, with no private information. Keep the PDF and the sent message.',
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
  {
    ask: 'A drug has Kd = 6 nM. What concentration gives 75% receptor occupancy?',
    replies: ['12 nM', '18 nM', '24 nM', '36 nM'],
    right: 1,
    why: 'Turn the formula around: L = Kd × f ÷ (1 − f) = 6 × 0.75 ÷ 0.25 = 18 nM. Equivalently, 75% takes three Kds.',
  },
  {
    ask: 'Analog M: target IC50 25 nM, off-target 2,500 nM. Analog N: target 5 nM, off-target 50 nM. Which is more selective?',
    replies: ['N, because it is more potent', 'N, 10-fold', 'M, 2,475-fold', 'M, 100-fold'],
    right: 3,
    why: 'Selectivity is off-target ÷ target. M: 2,500 ÷ 25 = 100-fold. N: 50 ÷ 5 = 10-fold. Potency and selectivity are different things.',
  },
  {
    ask: 'An amine drug has pKa 8.4. At blood pH 7.4, what is the ratio of ionized to unionized form?',
    replies: ['10 to 1', '1 to 10', '100 to 1', '1 to 1'],
    right: 0,
    why: 'For a base, ionized ÷ unionized = 10^(pKa − pH) = 10^(8.4 − 7.4) = 10. It is mostly charged, with about one part in eleven neutral.',
  },
  {
    ask: 'A drug in solution decays by first order with k = 0.0035 per day. Using t90 = 0.105 ÷ k, what is its shelf life?',
    replies: ['3 days', '300 days', '0.37 days', '30 days'],
    right: 3,
    why: 't90 = 0.105 ÷ 0.0035 = 30 days. The shelf life is when 90% of the labeled amount remains, and is much shorter than the half-life.',
  },
  {
    ask: 'Compound X has IC50 10 nM and 80-fold selectivity but solubility of 2 µg/mL against a team goal of 20. What should the team do?',
    replies: ['Make analogs that raise solubility while holding potency and selectivity', 'Ignore the goal because potency is good', 'Quietly drop the solubility goal', 'Declare X the final drug'],
    right: 0,
    why: 'A lead must meet all goals. X is a good scaffold with one miss, so the next cycle should change one thing at a time to fix solubility and measure potency and selectivity again.',
  },
  {
    ask: 'FAERS holds 300 reports of nausea with Drug D. What is the right reading?',
    replies: ['D is proven to cause nausea', 'D is proven safe', 'A signal worth a closer look, but a report is not proof of cause', 'Reports never matter'],
    right: 2,
    why: 'Reports can flag something to study, but they have no comparison group and often no clear cause. They need follow-up in better data.',
  },
  {
    ask: 'In a trial, 30% of patients on the drug respond and 20% on placebo. What is the number needed to treat (NNT)?',
    replies: ['1.5', '10', '30', '100'],
    right: 1,
    why: 'The absolute difference is 10 points, 0.10. NNT = 1 ÷ 0.10 = 10. The ratio of rates is 1.5, which is a different figure.',
  },
  {
    ask: 'A plate’s negative control reads 1,200 and its positive control reads 200. A compound well reads 450. What is its percent inhibition?',
    replies: ['37.5%', '62.5%', '75%', '25%'],
    right: 2,
    why: '100 × (neg − sample) ÷ (neg − pos) = 100 × 750 ÷ 1,000 = 75%. 37.5% comes from dividing the sample by the negative control alone.',
  },
  {
    ask: 'In your dossier table, Drug A’s half-life is 600 minutes and Drug B’s is 8 hours, in the same column. What should you do?',
    replies: ['Leave it; both are numbers', 'Delete both cells', 'Round both to the nearest ten', 'Convert to one unit and put it in the column heading'],
    right: 3,
    why: 'Mixed units make every comparison false. Convert both (600 minutes is 10 hours) and put the unit in the heading so a reader cannot misread it.',
  },
  {
    ask: 'Your table of four drugs shows that the drug with a charged group is the least sedating. What is the honest conclusion?',
    replies: ['It proves charge causes less sedation', 'Charge has no effect on sedation', 'It fits that explanation, but four drugs cannot prove the cause', 'Nothing can ever be said from a table'],
    right: 2,
    why: 'A pattern across a few drugs supports an explanation without proving it. Say what it fits and what it cannot show, and name the limit in your dossier.',
  },
];
