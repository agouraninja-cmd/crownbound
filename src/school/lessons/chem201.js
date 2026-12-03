// CHEM 201 — Organic Chemistry I. Professor Sigrid Lindqvist, the Crucible Room
// (the Hall of Natural Sciences). The chemistry of carbon: its structure, bonding and
// functional groups; alkanes, alkenes and stereochemistry; substitution and
// elimination; alcohols, ethers and the habit of drawing a mechanism. The first term
// of organic chemistry as it is taught today. Its stations: 0 the demonstration table
// (the molecule models: isomers), 1 the fume hood (the bromine test; alkyl halides;
// the Lucas test), 2 the balance table (unused here — CHEM 202 weighs there). The
// carbonyl family, aromatics and spectroscopy are CHEM 202's; this class only names
// the carbonyl groups. It leans on CHEM 101/102 (shape, polarity, equilibrium, acids).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chem201-1',
    title: 'Structure, bonding and functional groups',
    minutes: 14,
    goals: [
      'Read a bond-line drawing and count its carbons and hydrogens',
      'Say whether a carbon is sp³, sp² or sp, and what shape it makes',
      'Spot the common functional groups in a molecule',
    ],
    steps: [
      {
        say: 'Welcome to Organic Chemistry. Goggles on. This is the chemistry of carbon, and it is the chemistry of you: food, medicine, plastic, fuel.',
        board: {
          title: 'CHEM 201 · Lesson 1: Structure and functional groups',
          lines: [
            'Carbon makes four bonds',
            'Shape: sp³, sp² and sp',
            'Drawing molecules the quick way',
            'Functional groups: where the chemistry happens',
          ],
        },
      },
      { say: 'Start with a puzzle. Two different substances have the same formula, C₂H₆O. One is the alcohol in a drink. The other is a gas that boils at −24 °C.' },
      { say: 'Same atoms, different connections: constitutional isomers. Ethanol, CH₃CH₂–OH, is a liquid that boils at 78 °C. Dimethyl ether, CH₃–O–CH₃, is the gas.' },
      {
        say: 'Carbon has four valence electrons, so it makes four bonds. How they are arranged sets the shape. You know the tool: electron groups push apart.',
        board: {
          title: 'The three carbons',
          lines: [
            'sp³: four single bonds, tetrahedral, 109.5°  (ethane)',
            'sp²: one double bond, flat triangle, 120°  (ethene)',
            'sp: one triple bond, straight line, 180°  (ethyne)',
            'Count the groups around the carbon, as in VSEPR',
          ],
        },
      },
      { say: 'A double bond is two bonds of two kinds. One is a sigma bond, head-on. The other is a pi bond, a cloud above and below, weaker and more reactive.' },
      { say: 'A pi bond also locks the molecule. You cannot twist around a double bond without breaking it. Remember that for cis and trans next lesson.' },
      {
        say: 'Nobody draws every atom. In a bond-line drawing, each corner and each line end is a carbon, and the hydrogens are not drawn.',
        board: {
          title: 'Bond-line drawings',
          lines: [
            'Corners and ends = carbon atoms',
            'Hydrogens are left out: add them to give each C four bonds',
            'Atoms other than C and H are written, with their H',
            'A zigzag of 4 points is butane, C₄H₁₀',
          ],
        },
      },
      {
        check: {
          ask: 'A zigzag line has five points, and the last one carries an –OH. How many carbons does it have, and what is the compound?',
          replies: ['Four carbons, butanol', 'Five carbons, a pentanol', 'Five carbons, a pentane', 'Six carbons, with the O'],
          right: 1,
          why: 'Every point is a carbon, so there are five, and the O is not counted as one. The –OH makes it an alcohol: a pentanol. With no –OH it would be pentane.',
        },
      },
      {
        say: 'Molecules are sorted by functional groups: small clusters of atoms that act alike wherever they sit. Learn them and you can predict the molecule.',
        board: {
          title: 'Functional groups, part one',
          lines: [
            'Alkene  C=C       Alkyne  C≡C',
            'Alcohol  –OH      Ether  C–O–C',
            'Amine  –NH₂ (or –NHR, –NR₂)',
            'Alkyl halide  C–F, C–Cl, C–Br, C–I',
          ],
        },
      },
      {
        say: 'The big family is the carbonyl, a carbon double-bonded to oxygen, C=O. What sits next to it gives it a name.',
        board: {
          title: 'Functional groups, part two: C=O',
          lines: [
            'Aldehyde: C=O with an H on it (end of a chain)',
            'Ketone: C=O between two carbons',
            'Carboxylic acid: C=O with an –OH on it',
            'Ester: C=O with an –OR on it',
            'Amide: C=O with an N on it',
          ],
        },
      },
      {
        check: {
          ask: 'Acetone, the main part of nail polish remover, is CH₃–C(=O)–CH₃. What functional group does it have?',
          replies: ['An aldehyde', 'An alcohol', 'A carboxylic acid', 'A ketone'],
          right: 3,
          why: 'The C=O sits between two carbons, so it is a ketone. An aldehyde would have a hydrogen on the carbonyl carbon, as in CH₃CHO.',
        },
      },
      {
        say: 'There is a quick check for the formula, too. A chain with no rings or double bonds, an alkane, has the most hydrogens it can: CₙH₂ₙ₊₂.',
        board: {
          title: 'Degrees of unsaturation',
          lines: [
            'Alkane: CₙH₂ₙ₊₂ is "saturated" (the most H it can hold)',
            'Each ring or π bond removes two H',
            'DoU = (2C + 2 + N − H − X) ÷ 2   (X = halogens)',
            'DoU = number of rings + π bonds',
          ],
        },
      },
      {
        solve: {
          title: 'Count the rings and bonds',
          prompt: 'Toluene, a paint solvent, has the formula C₇H₈. Use `DoU = (2C + 2 + N − H − X) ÷ 2`. How many degrees of unsaturation does it have?',
          answer: 4,
          hints: [
            'C = 7, H = 8, and there is no N or halogen. The top of the fraction is 2 × 7 + 2 − 8.',
            '(14 + 2 − 8) = 8, and 8 ÷ 2 = ?',
          ],
          solution: '(2 × 7 + 2 − 8) ÷ 2 = 8 ÷ 2 = 4. Toluene is a six-carbon ring with three double bonds: one ring plus three π bonds is 4. Benzene rings always count as 4.',
          after: 'A DoU of 4 or more is a quick hint that a benzene ring may be in the molecule.',
        },
      },
      { say: 'Boiling points show how tightly molecules hold each other. Nonpolar ones cling by weak London forces. An O–H clings far harder, by hydrogen bonds.' },
      {
        lab: {
          title: 'Building isomers',
          at: 0,
          intro: 'Come to the demonstration table. There is a box of black carbon balls, white hydrogens, and red oxygens with springs for bonds.',
          steps: [
            {
              do: 'Build C₄H₁₀ as a straight chain',
              see: 'Four black balls in a row, ten whites around them. That is butane, which boils at about −0.5 °C and fills lighters.',
            },
            {
              do: 'Rearrange into a different C₄H₁₀',
              ask: 'Move one carbon to a branch. How many constitutional isomers does C₄H₁₀ have in all?',
              replies: ['1', '2', '3', '4'],
              right: 1,
              why: 'Only two ways exist: the straight chain, and the branched 2-methylpropane (isobutane). Every other arrangement is the same molecule turned over.',
            },
            {
              do: 'Make all the C₅H₁₂ isomers',
              see: 'There are three: pentane (boils at 36 °C), 2-methylbutane (28 °C), and the round 2,2-dimethylpropane (9.5 °C), which is nearly a gas on a warm day.',
            },
            {
              do: 'Compare the three boiling points',
              ask: 'Same atoms, but the branched ones boil lower. Why?',
              replies: ['A rounder molecule touches its neighbors less, so it holds on less', 'Branched molecules weigh less', 'Branches carry a charge'],
              right: 0,
              why: 'The attraction between nonpolar molecules grows with the surface they share. A compact, branched shape touches its neighbors less, so it boils at a lower temperature.',
            },
            {
              do: 'Build C₂H₆O both ways',
              ask: 'Ethanol boils at 78 °C and dimethyl ether at −24 °C. What explains the 100 degrees?',
              replies: ['Ethanol is heavier', 'Ethanol has an O–H, which hydrogen-bonds to its neighbors', 'Dimethyl ether is ionic'],
              right: 1,
              why: 'Both have the same mass. Only ethanol has an O–H that can form hydrogen bonds between molecules. Ether has none, so it escapes as a gas.',
            },
          ],
          record: 'In your own words: how can two molecules with the same formula act so differently?',
          after: 'Connections decide the substance. That is why organic chemists draw structures, not just formulas.',
        },
      },
      {
        note: {
          prompt: 'Pick one medicine or food you know (aspirin works) and write which functional groups its structure contains.',
          example: 'Aspirin has a benzene ring, a carboxylic acid and an ester. Looking up its drawing on PubChem shows them all.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the simplest families, alkanes and alkenes, how to name them, and a new kind of handedness that matters in every medicine.' },
    ],
    recap: [
      'Carbon forms four bonds: sp³ (tetrahedral, single), sp² (flat, double) and sp (linear, triple).',
      'In a bond-line drawing every corner and end is a carbon, and hydrogens fill each carbon to four bonds.',
      'Functional groups (alkene, alcohol, ether, amine, halide, and the C=O family) decide how a molecule behaves.',
      'Isomers share a formula but not a structure. Degrees of unsaturation = rings + π bonds.',
    ],
    words: [
      { term: 'constitutional isomers', means: 'molecules with the same formula whose atoms are connected in a different order' },
      { term: 'hybridization', means: 'the mix of orbitals a carbon uses to bond: sp³, sp² or sp' },
      { term: 'sigma bond', means: 'a bond formed by orbitals overlapping head-on; every single bond is one' },
      { term: 'pi bond', means: 'the second and third bond of a double or triple bond: weaker, above and below the axis' },
      { term: 'bond-line structure', means: 'a drawing in which corners and ends are carbons and hydrogens on carbon are not drawn' },
      { term: 'functional group', means: 'a cluster of atoms that gives a molecule its characteristic behavior' },
      { term: 'degrees of unsaturation', means: 'the number of rings plus π bonds in a molecule, found from its formula' },
    ],
    homework: {
      deed: 'Draw the isomers of C₄H₁₀O and name their groups',
      how: 'Open the free MolView editor (molview.org) or use pencil and paper. Draw every constitutional isomer of C₄H₁₀O that you can find (there are seven: four alcohols and three ethers). Mark the functional group on each. Search each one’s boiling point and check that the alcohols boil higher than the ethers.',
      link: 'https://molview.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chem201-2',
    title: 'Alkanes, alkenes and stereochemistry',
    minutes: 14,
    goals: [
      'Name a simple alkane or alkene from its structure',
      'Tell cis from trans, and say why an alkene cannot twist',
      'Find a stereocenter and label it R or S',
    ],
    steps: [
      {
        say: 'Today: the simplest hydrocarbons, how to name them, and the idea that a molecule can have a left hand and a right hand.',
        board: {
          title: 'CHEM 201 · Lesson 2: Alkanes, alkenes, stereochemistry',
          lines: [
            'Alkanes: single bonds, CₙH₂ₙ₊₂',
            'Naming them: the IUPAC method',
            'Alkenes: cis, trans and the bromine test',
            'Handedness: stereocenters, R and S',
          ],
        },
      },
      {
        say: 'Alkanes hold only carbon and hydrogen, with single bonds: the fuel in a stove or a lighter. Learn ten chain names and you can name almost anything.',
        board: {
          title: 'The chain stems',
          lines: [
            '1 meth · 2 eth · 3 prop · 4 but · 5 pent',
            '6 hex · 7 hept · 8 oct · 9 non · 10 dec',
            'Alkane ending: -ane (hexane)',
            'A branch: -yl (methyl, ethyl)',
          ],
        },
      },
      {
        say: 'Naming follows rules everyone shares, so any chemist can draw your molecule from its name. Take 2,2,4-trimethylpentane, the one in gasoline ratings.',
        board: {
          title: 'IUPAC naming, in order',
          lines: [
            '1. Find the longest carbon chain: the parent (pentane)',
            '2. Number from the end nearest a branch',
            '3. Name each branch and its number (2,2,4-trimethyl)',
            '4. Alphabetical order; di, tri, tetra do not count',
            '2,2,4-trimethylpentane: 5 chain C + 3 methyls = C₈H₁₈',
          ],
        },
      },
      { say: 'Octane ratings come from this molecule. A fuel that resists knocking as well as 2,2,4-trimethylpentane, called isooctane, is rated 100.' },
      {
        check: {
          ask: 'CH₃–CH(CH₃)–CH₂–CH₃ is drawn with a branch on the second carbon of a four-carbon chain. What is its name?',
          replies: ['2-methylbutane', '3-methylbutane', '2-ethylpropane', 'Methylpentane'],
          right: 0,
          why: 'The longest chain has four carbons: butane. Number from the end nearest the branch, which gives 2-methyl. 3-methylbutane would be the same molecule numbered from the wrong end.',
        },
      },
      { say: 'Alkenes have a C=C and the formula CₙH₂ₙ. The ending is -ene, and the number says where the double bond starts: but-1-ene, but-2-ene.' },
      {
        say: 'A double bond does not twist, so two groups can sit on the same side or on opposite sides. That is a real difference, not a drawing quirk.',
        board: {
          title: 'cis and trans',
          lines: [
            'cis: the two groups are on the same side of C=C',
            'trans: they are on opposite sides',
            'cis-2-butene boils at 3.7 °C, trans-2-butene at 0.9 °C',
            'They are stereoisomers: same bonds, different 3-D shape',
          ],
        },
      },
      { say: 'Alkenes are reactive where alkanes are not. The weak π bond is the exposed part, and a simple test shows it. Let us go and see.' },
      {
        lab: {
          title: 'Is it saturated?',
          at: 1,
          intro: 'Come to the fume hood. Bromine is toxic and stains, so Tobias handles the bottle. You watch the two tubes from behind the sash.',
          steps: [
            {
              do: 'Add orange bromine solution to cyclohexane',
              see: 'A few drops go into a tube of cyclohexane, in the dark of the hood. Swirled, the tube stays orange. Nothing happens.',
            },
            {
              do: 'Add the same to cyclohexene',
              see: 'The orange fades within a second or two, tube after tube, until it is colorless. The bromine has added across the C=C and is gone.',
            },
            {
              do: 'Hold the cyclohexane tube under a bright lamp',
              see: 'After some minutes the orange slowly fades, and a trace of HBr fume forms at the mouth of the tube. That is a different, much slower reaction that needs light.',
            },
            {
              do: 'Think about the unknown',
              ask: 'A liquid with formula C₆H₁₂ turns bromine colorless in seconds, in the dark. What is it?',
              replies: ['Cyclohexane, a ring', 'An alkene', 'An alkane'],
              right: 1,
              why: 'C₆H₁₂ has one degree of unsaturation: a ring or a C=C. Cyclohexane, a ring, does not react in the dark, so the quick fade means a C=C: an alkene.',
            },
          ],
          record: 'In your own words: why does bromine react with the double bond at once but not with the single bonds?',
          after: 'The π bond is the weak, exposed part of an alkene. Reactions of alkenes start there; we meet one in lesson 4.',
        },
      },
      {
        say: 'Now handedness. Hold your hands up: they are mirror images, but you cannot lay one exactly over the other. Molecules can do this too.',
      },
      {
        say: 'Remember carvone from General Chemistry? One mirror form smells of spearmint, the other of caraway. The test is a carbon with four different groups.',
        board: {
          title: 'The stereocenter',
          lines: [
            'A carbon bonded to four DIFFERENT groups',
            'Such a molecule has a mirror image it cannot overlap',
            'The pair are enantiomers',
            '2-butanol: C2 holds H, OH, CH₃ and CH₂CH₃ → chiral',
            'n stereocenters: at most 2ⁿ stereoisomers',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these molecules has a stereocenter?',
          replies: ['Propan-1-ol, CH₃CH₂CH₂OH', 'Propan-2-ol, (CH₃)₂CHOH', 'Ethanol, CH₃CH₂OH', 'Butan-2-ol, CH₃CH(OH)CH₂CH₃'],
          right: 3,
          why: 'Only butan-2-ol has a carbon (C2) with four different groups: H, OH, CH₃ and CH₂CH₃. In propan-2-ol the middle carbon holds two identical CH₃ groups.',
        },
      },
      { say: 'Enantiomers have the same boiling point and the same melting point. The difference shows up in a chiral setting: in your nose, enzymes, and cells.' },
      {
        say: 'To tell the mirror twins apart on paper, we label each center R or S. Rank the four groups by atomic number of the attached atom, highest first.',
        board: {
          title: 'R and S',
          lines: [
            '1. Rank the 4 groups; the highest atomic number is 1st',
            '2. Turn the molecule so the lowest (usually H) points away',
            '3. Trace 1 → 2 → 3: clockwise is R, counterclockwise is S',
            'CHFClBr: Br > Cl > F > H',
          ],
        },
      },
      {
        check: {
          ask: 'In CHFClBr, with H pointing away from you, Br → Cl → F goes counterclockwise. Is the center R or S?',
          replies: ['R', 'S', 'Neither: it has no stereocenter', 'It cannot be told'],
          right: 1,
          why: 'Br (35), Cl (17), F (9) is the priority order, with H last and pointing away. Counterclockwise is S. The carbon holds four different atoms, so it is a stereocenter.',
        },
      },
      {
        solve: {
          title: 'How many carbons?',
          prompt: 'An alkane `CₙH₂ₙ₊₂` has a molar mass of 86.18 g/mol. Use C = 12.011 and H = 1.008. How many carbons does it have?',
          answer: 6,
          hints: [
            'Molar mass = 12.011 × n + 1.008 × (2n + 2). Group the n terms: (12.011 + 2.016) × n + 2.016.',
            '14.027 n + 2.016 = 86.18. Subtract 2.016, then divide by 14.027.',
          ],
          solution: '12.011n + 1.008(2n + 2) = 14.027n + 2.016. Set it to 86.18: 14.027n = 84.16, so n = 6.00. It is hexane, C₆H₁₄. A quick check: each CH₂ adds 14.03.',
          after: 'Every extra CH₂ adds 14.03 g/mol, so alkanes climb in tidy steps of 14.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a chain of single bonds twist freely, but an alkene’s two ends cannot?',
          look: ['double bond', 'pi bond', 'rotate', 'break'],
          model: 'Around a single bond the overlap is head-on, so the atoms can spin without breaking it. A double bond also holds a pi bond above and below the axis, and turning would pull that overlap apart. So the groups stay fixed, which gives cis and trans.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what happens when you give a molecule a leaving group. Two reactions compete, and you will learn how to bet on the winner.' },
    ],
    recap: [
      'Name an alkane by its longest chain, then number the branches from the nearest end. Ten stems cover most molecules.',
      'A C=C blocks twisting, so cis and trans are different compounds. Bromine fades at once with an alkene.',
      'A stereocenter is a carbon with four different groups; its mirror image cannot be overlapped.',
      'R and S label each center by priority. With n centers there are at most 2ⁿ stereoisomers.',
    ],
    words: [
      { term: 'alkane', means: 'a hydrocarbon with only single bonds: CₙH₂ₙ₊₂' },
      { term: 'alkene', means: 'a hydrocarbon with a carbon-carbon double bond: CₙH₂ₙ' },
      { term: 'IUPAC name', means: 'the systematic name built from the longest chain and its numbered branches' },
      { term: 'cis / trans', means: 'the groups are on the same side or on opposite sides of a double bond' },
      { term: 'stereocenter', means: 'a carbon bonded to four different groups' },
      { term: 'enantiomers', means: 'a pair of mirror-image molecules that cannot be laid over each other' },
      { term: 'R / S', means: 'the labels that say which hand a stereocenter has, by priority of its groups' },
    ],
    homework: {
      deed: 'Find the stereocenters in a real medicine',
      how: 'Look up ibuprofen on PubChem or MolView and draw its structure. Circle each carbon that has four different groups (it has one). Then find carvone or limonene and do the same. Write which form is R and which is S, and what each smells like. Ibuprofen is sold as an equal mix of both forms.',
      link: 'https://molview.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chem201-3',
    title: 'Substitution and elimination reactions',
    minutes: 14,
    goals: [
      'Tell an SN2 from an SN1 reaction by its rate and its product',
      'Predict when an alkyl halide gives an alkene instead',
      'Choose the likely reaction from the halide and the reagent',
    ],
    steps: [
      {
        say: 'Today: the two most important families of reactions in the course. Master these and the rest of organic chemistry is variations.',
        board: {
          title: 'CHEM 201 · Lesson 3: Substitution and elimination',
          lines: [
            'Substitution: swap a group',
            'Elimination: lose H and X, make C=C',
            'SN2 and SN1 · E2 and E1',
            'The halide and the reagent decide',
          ],
        },
      },
      {
        say: 'An alkyl halide has a polar C–X bond. The carbon is slightly positive. A nucleophile, which loves positive centers, can attack there.',
        board: {
          title: 'The setting',
          lines: [
            'Nucleophile: donates an electron pair to a carbon',
            'Leaving group: leaves with the bond’s electrons (I⁻, Br⁻, Cl⁻)',
            'Substitution: R–X + Nu⁻ → R–Nu + X⁻',
            'Elimination: base removes H, X leaves, C=C forms',
          ],
        },
      },
      {
        say: 'First, substitution with one step: SN2. S for substitution, N for nucleophilic, 2 because two things meet in the slow step.',
        board: {
          title: 'SN2',
          lines: [
            'One step: Nu attacks as X leaves, from the back side',
            'Rate = k[R–X][Nu⁻]: second order',
            'Inversion of configuration (an umbrella blown inside out)',
            'Methyl > 1° > 2° ≫ 3°: crowding blocks the back',
          ],
        },
      },
      { say: 'Because it attacks from the back, a carbon with three big groups cannot be reached. A chiral carbon comes out flipped, with the opposite R or S label.' },
      { say: 'Stereochemistry shows the difference. (R)-2-bromobutane with hydroxide by SN2 gives (S)-butan-2-ol, flipped. By SN1 it gives both.' },
      {
        say: 'The other path has two steps. The halide leaves first, making a carbocation. The nucleophile then fills the vacancy. That is SN1.',
        board: {
          title: 'SN1',
          lines: [
            'Step 1 (slow): X⁻ leaves → carbocation, planar',
            'Step 2 (fast): Nu⁻ attacks from either face',
            'Rate = k[R–X]: first order, no nucleophile in it',
            '3° > 2° ≫ 1°: stable carbocations form',
            'A chiral carbon gives a mixture of both mirror forms',
          ],
        },
      },
      { say: 'A carbocation is steadier with more carbon groups around it, because they feed it electrons. That is why tertiary halides do SN1 and not SN2.' },
      {
        check: {
          ask: 'Tripling [R–Br] triples the rate. Tripling [Nu⁻] changes nothing. Which mechanism is it?',
          replies: ['SN2, with a strong nucleophile', 'E2, with a base', 'SN1', 'Neither: the rate depends on both'],
          right: 2,
          why: 'The rate depends on [R–Br] only, so only the halide takes part in the slow step: the ionization of SN1. An SN2 or an E2 would also speed up with more nucleophile or base.',
        },
      },
      {
        solve: {
          title: 'How much faster?',
          prompt: 'An SN2 reaction has `rate = k[RBr][OH⁻]`. You triple [RBr] and double [OH⁻]. By what factor does the rate change?',
          answer: 6,
          hints: [
            'The rate is proportional to each concentration. Tripling one multiplies the rate by 3.',
            'Both changes multiply: 3 × 2 = ?',
          ],
          solution: 'Rate ∝ [RBr] × [OH⁻]. Tripling [RBr] gives ×3, doubling [OH⁻] gives ×2, so the rate goes up 3 × 2 = 6 times. For SN1 it would be ×3 only.',
          after: 'Compare how a rate responds to each change: that is how chemists tell the mechanisms apart in a lab.',
        },
      },
      { say: 'The better the leaving group, the faster both paths run. Iodide is best, then bromide, then chloride. Fluoride barely leaves at all.' },
      {
        say: 'Now elimination: a base pulls off a hydrogen, the halide leaves, and a double bond forms. E2 does it in one step.',
        board: {
          title: 'E2 and E1',
          lines: [
            'E2: strong base takes H as X leaves, in one step',
            'Rate = k[R–X][base]; H and X lie on opposite sides',
            'E1: carbocation first, then a base takes H',
            'Zaitsev: the more substituted alkene usually wins',
            'Heat and strong bases favor elimination',
          ],
        },
      },
      {
        say: 'Zaitsev’s rule: of the possible alkenes, the one with more carbon groups on the C=C is steadier, and it is usually the main product.',
      },
      {
        say: 'The choice is a decision tree. Look at the halide first, then at the reagent. Is it a strong nucleophile, a strong base, or only a weak one?',
        board: {
          title: 'Which reaction?',
          lines: [
            'Methyl or 1°: SN2 (unless a bulky strong base: E2)',
            '2°: good nucleophile, weak base (I⁻, CN⁻): SN2',
            '2°: strong base (RO⁻, OH⁻): mostly E2',
            '3°: strong base → E2; weak base or just solvent → SN1 + E1',
            'A polar aprotic solvent (acetone, DMSO) boosts SN2',
          ],
        },
      },
      {
        lab: {
          title: 'Halides on the bench',
          at: 1,
          intro: 'Back at the fume hood. Tobias has alkyl bromides, alkyl chlorides and two reagents: sodium iodide in acetone, and silver nitrate in ethanol.',
          steps: [
            {
              do: 'Add 1-bromobutane to sodium iodide in acetone',
              see: 'Within a few minutes the clear tube turns cloudy white. Iodide has replaced bromide, and sodium bromide does not dissolve in acetone, so it drops out.',
            },
            {
              do: 'Add 2-bromobutane, and tert-butyl bromide',
              see: 'The secondary one stays clear at first and clouds only slowly. The tertiary one stays clear as long as you watch.',
            },
            {
              do: 'Rank them for SN2',
              ask: 'Iodide is a strong nucleophile in acetone. Which order is the SN2 speed, fastest first?',
              replies: ['Tertiary, secondary, primary', 'Secondary, primary, tertiary', 'Primary, secondary, tertiary'],
              right: 2,
              why: 'SN2 needs a clear path to the back of the carbon. Primary is open, secondary is crowded, and tertiary is blocked: 1° > 2° > 3°.',
            },
            {
              do: 'Add tert-butyl chloride to silver nitrate in ethanol',
              see: 'A thick white precipitate of silver chloride appears at once. 1-chlorobutane in a second tube stays clear at room temperature.',
            },
            {
              do: 'Explain the reversal',
              ask: 'Now the tertiary halide reacts instantly and the primary does not. Why?',
              replies: ['Silver and ethanol help the halide leave, and a tertiary carbocation is stable', 'Ethanol is a stronger nucleophile than iodide', 'Tertiary halides are smaller'],
              right: 0,
              why: 'Silver pulls the chloride off, and ethanol is a polar solvent that helps ions form. A 3° carbocation is stable enough to form fast. A primary one is not, so nothing happens.',
            },
          ],
          record: 'In your own words: which reagent favored SN2 and which favored SN1, and what in the tubes told you?',
          after: 'Same halides, opposite order. The conditions choose the mechanism, not just the molecule.',
        },
      },
      {
        check: {
          ask: 'tert-butyl bromide is heated with sodium ethoxide, a strong base, in ethanol. What is the main product?',
          replies: ['tert-butyl ethyl ether by SN2', '2-methylpropene by E2', 'A mix of enantiomers by SN1', 'No reaction'],
          right: 1,
          why: 'A tertiary halide cannot do SN2, and a strong base plus heat favors elimination. The base removes H and the halide leaves: the alkene 2-methylpropene.',
        },
      },
      {
        check: {
          ask: '1-bromobutane is mixed with sodium cyanide, NaCN, in DMSO, a polar aprotic solvent. What happens?',
          replies: ['SN1, through a carbocation', 'E1, giving but-1-ene', 'SN2, making CH₃CH₂CH₂CH₂CN', 'Nothing'],
          right: 2,
          why: 'A primary halide with a good nucleophile that is not strongly basic, in a polar aprotic solvent, is the textbook SN2. Cyanide replaces bromide.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does SN2 fail on a tertiary halide while SN1 works well on it?',
          look: ['crowded', 'back side', 'carbocation', 'stable'],
          model: 'SN2 needs the nucleophile to reach the back of the carbon, and three bulky groups block it. SN1 does not need that: the halide leaves on its own and leaves a tertiary carbocation, which is stable because its three alkyl groups donate electrons.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we apply all this to alcohols, which can be made to do the same tricks, and learn to draw a mechanism like a pro.' },
    ],
    recap: [
      'SN2: one step, rate = k[RX][Nu], back-side attack, inversion; best on methyl and primary carbons.',
      'SN1: two steps through a carbocation, rate = k[RX], mixed stereochemistry; best on tertiary carbons.',
      'E2 is a strong base removing H as X leaves; the more substituted alkene (Zaitsev) is the usual main product.',
      'Choose by the halide (1°, 2°, 3°), the strength of the base or nucleophile, the solvent and the heat.',
    ],
    words: [
      { term: 'nucleophile', means: 'a species that donates an electron pair to form a new bond' },
      { term: 'leaving group', means: 'the atom or group that departs with the bond’s electrons; iodide and bromide are good ones' },
      { term: 'SN2', means: 'substitution, nucleophilic, bimolecular: one step, back-side attack, inversion' },
      { term: 'SN1', means: 'substitution, nucleophilic, unimolecular: two steps, through a carbocation' },
      { term: 'carbocation', means: 'a carbon with three bonds and a positive charge; tertiary is steadiest' },
      { term: 'E2', means: 'elimination in one step: a base removes H as the leaving group goes' },
      { term: "Zaitsev's rule", means: 'elimination usually gives the more substituted alkene as the main product' },
    ],
    homework: {
      deed: 'Predict ten reactions, then check yourself',
      how: 'Write ten alkyl halide and reagent pairs (for example: 1-bromopropane with NaCN, 2-bromo-2-methylpropane with NaOEt and heat, 2-bromobutane with water). For each, decide SN2, SN1, E2 or E1 and sketch the product. Then compare your answers with the examples at Master Organic Chemistry or Khan Academy’s organic chemistry course and mark your score.',
      link: 'https://www.khanacademy.org/science/organic-chemistry',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chem201-4',
    title: 'Alcohols, ethers and reaction mechanisms',
    minutes: 14,
    goals: [
      'Name an alcohol and say whether it is primary, secondary or tertiary',
      'Explain and draw a mechanism with curved arrows',
      'Predict what an alcohol does with HBr, with heat and acid, and with an oxidant',
    ],
    steps: [
      {
        say: 'Alcohols and ethers are the next step along the carbon chain, and our first full chance to draw mechanisms.',
        board: {
          title: 'CHEM 201 · Lesson 4: Alcohols, ethers, mechanisms',
          lines: [
            'Alcohols: R–OH, named and classed',
            'Ethers: R–O–R, the quiet solvents',
            'Curved arrows: the grammar of a mechanism',
            'What alcohols do: swap, lose water, oxidize',
          ],
        },
      },
      {
        say: 'An alcohol is an –OH on a carbon that has only single bonds. Name it with -ol, and number the chain from the end nearest the OH.',
        board: {
          title: 'Naming and classing alcohols',
          lines: [
            'CH₃CH₂OH: ethanol',
            'CH₃CH(OH)CH₃: propan-2-ol (rubbing alcohol)',
            'Primary 1°: C–OH carbon has one C neighbor or none',
            'Secondary 2°: two C neighbors. Tertiary 3°: three',
          ],
        },
      },
      { say: 'The O–H lets alcohol molecules hold hands by hydrogen bonds. Propane, 44 g/mol, boils at −42 °C. Ethanol, 46 g/mol, boils at 78 °C.' },
      { say: 'Small alcohols mix with water through those same bonds. Ethanol mixes freely. Hexanol, with its long oily tail, barely dissolves.' },
      {
        say: 'Ethers, R–O–R, have no O–H, so no hydrogen bonds. Diethyl ether boils at 35 °C. It is flammable, and old stored ether can form explosive peroxides.',
      },
      { say: 'Ethers rarely react, which makes them good solvents: diethyl ether and THF. Diethyl ether was also the first widely used anesthetic, in the 1840s.' },
      {
        say: 'Now mechanisms: a movie of where the electron pairs go. A curved arrow starts at a pair, a bond or a lone pair, and ends where the pair lands.',
        board: {
          title: 'Reading curved arrows',
          lines: [
            'The tail starts at a lone pair or a bond (the electron source)',
            'The head points to where the pair goes',
            'Nucleophile (rich) attacks electrophile (poor)',
            'A full-headed arrow moves two electrons',
          ],
        },
      },
      {
        say: 'Here is one with an alkene. The C=C is rich in electrons. In HBr it attacks the H, forms a carbocation, and bromide then closes in.',
        board: {
          title: 'Alkene + HBr: electrophilic addition',
          lines: [
            'CH₃CH=CH₂ + H–Br',
            '1. π electrons take H: carbocation CH₃CH⁺CH₃ forms',
            '2. Br⁻ attacks the C⁺',
            'Product: CH₃CHBrCH₃ (2-bromopropane)',
            "Markovnikov: H goes to the carbon that already has more H",
          ],
        },
      },
      { say: 'Why that carbon? H adding there leaves the charge on the more substituted carbon: the steadier carbocation. Markovnikov is a cation rule.' },
      {
        check: {
          ask: '2-methylpropene, (CH₃)₂C=CH₂, reacts with HBr. What is the main product?',
          replies: ['1-bromo-2-methylpropane', '2-bromo-2-methylpropane', '2-bromobutane', 'Methylpropane'],
          right: 1,
          why: 'H goes onto the CH₂ carbon, leaving the cation on the tertiary carbon, which then takes Br: (CH₃)₃C–Br, 2-bromo-2-methylpropane.',
        },
      },
      {
        say: 'An alcohol can become an alkyl halide with HBr or HCl. OH⁻ is a poor leaving group, but acid turns it into water, which leaves easily.',
        board: {
          title: 'tert-butanol + HCl (SN1)',
          lines: [
            '1. Acid protonates the OH: –OH becomes –OH₂⁺',
            '2. Water leaves: tertiary carbocation (CH₃)₃C⁺',
            '3. Cl⁻ attacks the cation',
            'Product: (CH₃)₃C–Cl + H₂O',
          ],
        },
      },
      {
        lab: {
          title: 'The Lucas test',
          at: 1,
          intro: 'At the fume hood again. Tobias has the Lucas reagent: zinc chloride in concentrated hydrochloric acid. It fumes, so sash down.',
          steps: [
            {
              do: 'Add tert-butanol (tertiary) to the reagent',
              see: 'The clear mix goes cloudy almost instantly, then separates into two layers. The oily top layer is tert-butyl chloride.',
            },
            {
              do: 'Add 2-butanol (secondary)',
              see: 'Clear at first. After about five minutes it turns cloudy, as a second layer slowly builds.',
            },
            {
              do: 'Add 1-butanol (primary)',
              see: 'It stays clear at room temperature. Nothing happens within minutes.',
            },
            {
              do: 'Explain the order',
              ask: 'Why does the tertiary alcohol react first and the primary last?',
              replies: ['Tertiary alcohols are lighter', 'The tertiary carbocation is the most stable, so it forms fastest', 'Primary alcohols do not contain OH'],
              right: 1,
              why: 'The alcohol is protonated, water leaves, and a carbocation forms (SN1). A tertiary cation is far steadier than a primary one, so it forms much faster.',
            },
          ],
          record: 'In your own words: what does the acid do to the OH, and why does that help?',
          after: 'A chemist can tell a 1°, 2° and 3° alcohol apart in minutes with three tubes. Tests like this sorted molecules long before instruments.',
        },
      },
      {
        say: 'Heat an alcohol with concentrated sulfuric acid and it loses water to make an alkene, an elimination. Zaitsev again: the more substituted alkene wins.',
      },
      {
        say: 'The other big reaction is oxidation. The alcohol carbon gets an extra bond to oxygen. That needs a hydrogen on it, so only some alcohols can do it.',
        board: {
          title: 'Oxidizing alcohols (chromate oxidants)',
          lines: [
            'Primary 1°: → aldehyde → carboxylic acid',
            'Secondary 2°: → ketone, and it stops',
            'Tertiary 3°: no reaction, no H on the carbon',
            'Chromate turns from orange to green as it works',
          ],
        },
      },
      { say: 'That color change was how early breath tests worked: ethanol in the breath turned orange chromate green. Today’s instruments use other methods.' },
      {
        check: {
          ask: 'Which alcohol cannot be oxidized by chromate?',
          replies: ['Ethanol', 'Propan-2-ol', 'Propan-1-ol', '2-methylpropan-2-ol'],
          right: 3,
          why: 'It is tertiary: the carbon with the OH holds three carbon groups and no hydrogen. Without that H there is no way to form a C=O.',
        },
      },
      {
        solve: {
          title: 'Percent yield',
          prompt: 'You react 7.41 g of tert-butanol (74.12 g/mol, 0.100 mol) with HCl and isolate 6.94 g of tert-butyl chloride (92.57 g/mol). The ratio is 1 : 1. What is the percent yield?',
          answer: 75,
          tolerance: 1,
          unit: '%',
          hints: [
            'The theoretical yield is 0.100 mol of product. Multiply by its molar mass.',
            '0.100 × 92.57 = 9.26 g. Percent yield = actual ÷ theoretical × 100.',
          ],
          solution: '7.41 g ÷ 74.12 = 0.100 mol. The 1 : 1 ratio predicts 0.100 mol × 92.57 = 9.26 g of product. 6.94 ÷ 9.26 × 100 = 75%. A real chemist always loses some in the washing and transfers.',
          after: 'A yield of 75% is good in a teaching lab. The rest stays in the flask, on the glass and in the wash.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does HBr add to propene to give 2-bromopropane and not 1-bromopropane?',
          look: ['carbocation', 'secondary', 'stable', 'Markovnikov'],
          model: 'The H adds to the end carbon, which puts the positive charge on the middle carbon. That secondary carbocation is steadier than the primary one that would form the other way. Bromide then attacks the cation, so Br ends up on the middle carbon.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Organic I. Draw it, name it, name the bonds that move. Next term: the carbonyl group, and a ring that breaks every rule so far.' },
    ],
    recap: [
      'Alcohols are named -ol and classed 1°, 2° or 3°. Hydrogen bonding raises their boiling points; ethers cannot hydrogen-bond.',
      'A curved arrow starts at an electron pair and ends where the pair goes. Nucleophiles attack electrophiles.',
      'HBr adds to an alkene through a carbocation, with H on the carbon that has more H (Markovnikov).',
      'An alcohol makes alkyl halides with HX, alkenes with heat and acid, and carbonyls on oxidation; tertiary alcohols do not oxidize.',
    ],
    words: [
      { term: 'alcohol', means: 'a compound with an –OH on a saturated carbon' },
      { term: 'ether', means: 'a compound with an oxygen between two carbons: R–O–R' },
      { term: 'primary, secondary, tertiary', means: 'how many carbons (1, 2 or 3) are attached to the carbon that carries the functional group' },
      { term: 'mechanism', means: 'a step-by-step picture of where the electrons move in a reaction' },
      { term: 'curved arrow', means: 'an arrow showing a pair of electrons moving from its tail to its head' },
      { term: "Markovnikov's rule", means: 'in adding HX to an alkene, H goes to the carbon with more H, giving the steadier carbocation' },
      { term: 'percent yield', means: 'actual product ÷ theoretical product × 100' },
    ],
    homework: {
      deed: 'Draw four mechanisms with curved arrows',
      how: 'On paper, draw these step by step, with curved arrows: SN2 of CH₃Br with hydroxide; HBr adding to propene; tert-butanol with HCl; and an E2 of 2-bromopropane with ethoxide. Number each step. Then check them against a worked solution in Khan Academy’s organic chemistry or your textbook, and redo any that were wrong.',
      link: 'https://www.khanacademy.org/science/organic-chemistry',
    },
  },
];

export const EXAM = [
  {
    ask: 'A compound has the formula C₆H₁₀. How many rings plus double bonds does it have?',
    replies: ['1', '2', '3', '4'],
    right: 1,
    why: 'DoU = (2 × 6 + 2 − 10) ÷ 2 = 2. It could be a ring and a C=C, a diene, or an alkyne.',
  },
  {
    ask: 'Why does ethanol boil at 78 °C while its isomer dimethyl ether boils at −24 °C?',
    replies: ['Ethanol has a longer chain', 'Ether has stronger London forces', 'Ethanol can hydrogen-bond through its O–H', 'Ethanol is ionic'],
    right: 2,
    why: 'Both have the same mass. Only ethanol has an O–H that bonds to neighbors, so it takes much more energy to boil. Ether has no O–H.',
  },
  {
    ask: 'What is the name of CH₃CH₂CH(CH₃)CH₂CH₃, a five-carbon chain with a one-carbon branch on the middle carbon?',
    replies: ['3-methylpentane', '2-ethylbutane', '2-methylpentane', '3-ethylbutane'],
    right: 0,
    why: 'The longest chain has five carbons (pentane), and the branch sits on carbon 3, whichever end you count from. 2-ethylbutane would pick a shorter chain.',
  },
  {
    ask: 'Which of these molecules is chiral?',
    replies: ['3-methylpentane', '2-methylbutane', '2,2-dimethylbutane', '3-methylhexane'],
    right: 3,
    why: 'Carbon 3 of 3-methylhexane has H, CH₃, CH₂CH₃ and CH₂CH₂CH₃, four different groups. The other three each have two identical groups on any candidate carbon.',
  },
  {
    ask: '(R)-2-bromobutane reacts with hydroxide by a clean SN2. What is the main product?',
    replies: ['(S)-butan-2-ol', '(R)-butan-2-ol', 'A 50:50 mix of both', 'But-2-ene only'],
    right: 0,
    why: 'SN2 goes with inversion: the nucleophile enters from the back, so the center flips. OH has the same priority order as Br, so R becomes S.',
  },
  {
    ask: 'A reaction’s rate doubles when [RX] doubles, and doubles again when [Nu⁻] doubles. Which rate law fits?',
    replies: ['rate = k[RX]', 'rate = k[RX][Nu⁻]', 'rate = k[Nu⁻]', 'rate = k[RX]²'],
    right: 1,
    why: 'The rate depends on each concentration once, so it is first order in each: rate = k[RX][Nu⁻]. That is SN2.',
  },
  {
    ask: 'tert-Butyl chloride in warm ethanol, with no strong base, reacts. Which statement is true?',
    replies: ['It reacts by SN2 in one step', 'It needs a strong nucleophile to start', 'It inverts its stereochemistry', 'It goes through a carbocation'],
    right: 3,
    why: 'A tertiary halide in a polar solvent ionizes first, giving a carbocation: SN1 (with some E1). SN2 is blocked by crowding.',
  },
  {
    ask: '2-bromo-2-methylbutane is treated with a strong base, sodium ethoxide. What is the main alkene?',
    replies: ['2-methylbut-1-ene', '3-methylbut-1-ene', '2-methylbut-2-ene', '2-methylbutane'],
    right: 2,
    why: 'By Zaitsev’s rule the more substituted alkene wins: the C=C between C2 and C3, with three alkyl groups on it, is 2-methylbut-2-ene.',
  },
  {
    ask: 'Propan-2-ol is warmed with an orange chromate oxidant, which turns green. What is the organic product?',
    replies: ['Propanal', 'Propanoic acid', 'No reaction', 'Propanone (acetone)'],
    right: 3,
    why: 'A secondary alcohol oxidizes to a ketone and stops there. Propan-2-ol gives propanone, the acetone in nail polish remover.',
  },
  {
    ask: 'But-1-ene reacts with HBr. What is the main product?',
    replies: ['2-bromobutane', '1-bromobutane', '1,2-dibromobutane', 'Butane'],
    right: 0,
    why: 'H adds to CH₂, the carbon with more hydrogens, leaving a secondary cation on carbon 2, which takes Br: 2-bromobutane (Markovnikov).',
  },
];
