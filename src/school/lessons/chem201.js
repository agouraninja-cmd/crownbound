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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chem201-5',
    title: 'Naming and drawing under pressure',
    minutes: 12,
    goals: [
      'Find the true longest chain, even when a drawing hides it',
      'Number a chain correctly and name alkanes and alkenes',
      'Check a name by drawing the molecule back from it',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Unit 1 gave you the tools. Now you use them fast and carefully, on molecules that are drawn to trick you.',
        board: {
          title: 'CHEM 201 · Lesson 5: Naming under pressure',
          lines: [
            'The longest chain, even when it bends',
            'Lowest numbers, and how ties are broken',
            'Alkenes: the C=C gets the lowest number',
            'Check a name by drawing it back',
          ],
        },
      },
      { say: 'The test of any name is simple. Can another chemist draw your molecule from it? If you cannot draw it back, the name is wrong.' },
      {
        say: 'Take CH₃CH₂CH(CH₂CH₃)CH₂CH₂CH₃. Three arms leave the middle carbon: two ethyl and one propyl. The ethyl looks like a branch, but is it?',
        board: {
          title: 'Worked case: name this molecule',
          lines: [
            'CH₃CH₂CH(CH₂CH₃)CH₂CH₂CH₃',
            'Three arms from one carbon: ethyl, ethyl, propyl',
            'Longest chain: propyl arm + middle C + an ethyl = 6 C',
            'The leftover arm is a branch: ethyl, on carbon 3',
            'Name: 3-ethylhexane (C₈H₁₈)',
          ],
        },
      },
      { say: 'Number from the end that gives the branch the lower number. From the ethyl end the branch is on carbon 3. From the propyl end it would be 4. So 3.' },
      {
        check: {
          ask: 'A student names that same molecule 3-propylpentane. What went wrong?',
          replies: ['The parent chain is not the longest one', 'The propyl should be numbered 4', 'Pentane cannot have a branch', 'Nothing: both names are allowed'],
          right: 0,
          why: 'The chain through the propyl arm has six carbons, so the parent is hexane. The name 3-propylpentane describes the same molecule but breaks the rule. Only one name is correct.',
        },
      },
      {
        say: 'If both ends give the same numbers, the branch first in the alphabet gets the lower number. Di, tri and tetra do not count when you alphabetize.',
        board: {
          title: 'Tie-breaks, in order',
          lines: [
            'First the C=C (if any), then the branches: lowest numbers',
            'Still tied: first branch in the alphabet gets the lower',
            'ethyl before methyl: 3-ethyl-5-methylheptane',
            'Ignore di, tri, tetra when alphabetizing',
          ],
        },
      },
      { say: 'Try 3-ethyl-5-methylheptane. Branches sit at 3 and 5 from the left, and at 3 and 5 from the right. A tie, so the alphabet decides: ethyl gets 3.' },
      {
        say: 'Alkenes add one rule at the top. The parent must contain the C=C, and the C=C gets the lowest number, ahead of any branch.',
        board: {
          title: 'Naming an alkene',
          lines: [
            '1. Longest chain that CONTAINS the C=C',
            '2. Number so the C=C gets the lowest number',
            '3. Branches next, only if the C=C ties',
            '4. Ending -ene, with its number: pent-2-ene',
            '5. In front: E (trans-like) or Z (cis-like)',
          ],
        },
      },
      {
        say: 'Try CH₃CH=CHCH(CH₃)₂. The chain has five carbons. From the left the C=C starts at 2. From the right it starts at 3. Pick 2: 4-methylpent-2-ene.',
      },
      { say: 'E and Z handle groups that are not simple. Rank the two groups on each end of the C=C. Higher ranks on the same side is Z, on opposite sides is E.' },
      {
        check: {
          ask: 'What is the name of CH₂=C(CH₃)CH₂CH₃?',
          replies: ['3-methylbut-3-ene', '2-methylbut-1-ene', '2-ethylprop-1-ene', '2-methylbutane'],
          right: 1,
          why: 'The longest chain holding the C=C is four carbons, so butene, with the C=C at position 1 and a methyl on 2. 2-ethylprop-1-ene breaks the longest-chain rule.',
        },
      },
      {
        solve: {
          title: 'Count the unsaturation',
          prompt: 'Caffeine, in coffee and tea, is C₈H₁₀N₄O₂. Use `DoU = (2C + 2 + N − H − X) ÷ 2`. How many degrees of unsaturation does it have?',
          answer: 6,
          hints: [
            'C = 8, N = 4, H = 10, and no halogens. Oxygen does not appear in the formula.',
            '(16 + 2 + 4 − 10) = 12, and 12 ÷ 2 = ?',
          ],
          solution: '(2 × 8 + 2 + 4 − 10) ÷ 2 = 12 ÷ 2 = 6. Caffeine has two rings, two C=O bonds, a C=C and a C=N: six in all. Oxygen never changes the count; nitrogen adds one.',
          after: 'A formula that gives a DoU you cannot match to a drawing means the drawing is wrong.',
        },
      },
      { say: 'Three mistakes cost most points: missing the longest chain, numbering from the wrong end, and skipping the alphabet rule. Check all three.' },
      { say: 'Draw back every name you write. It takes ten seconds and catches nearly every slip. Now let us test the rules on a whole family of molecules.' },
      {
        lab: {
          title: 'All the C₆H₁₄ isomers',
          at: 0,
          intro: 'Come to the demonstration table. We will build every isomer of hexane from the kit and name each one, to test your rules.',
          steps: [
            {
              do: 'Build all the C₆H₁₄ isomers',
              ask: 'Build until you cannot find a new one. How many constitutional isomers does C₆H₁₄ have?',
              replies: ['3', '4', '5', '6'],
              right: 2,
              why: 'There are five: hexane, 2-methylpentane, 3-methylpentane, 2,2-dimethylbutane and 2,3-dimethylbutane. Any sixth you build is one of these turned over.',
            },
            {
              do: 'Make the one with a methyl on carbon 3',
              ask: 'A methyl group sits on the third carbon of a five-carbon chain. What is it called?',
              replies: ['3-methylpentane', '2-ethylbutane', '3-methylhexane'],
              right: 0,
              why: 'The longest chain is five carbons, so pentane. 2-ethylbutane describes the same model but picks a chain of four, which breaks the longest-chain rule.',
            },
            {
              do: 'Find the most compact isomer',
              see: 'It is the one with two methyls on the same carbon, 2,2-dimethylbutane. It is close to a ball, with the fewest places for neighbors to touch.',
            },
            {
              do: 'Rank them by expected boiling point',
              ask: 'Which isomer should boil lowest?',
              replies: ['Hexane, the straight chain', '2,2-dimethylbutane, the most compact', '3-methylpentane'],
              right: 1,
              why: 'A compact molecule touches its neighbors in fewer places, so it holds on less. The handbook agrees: 2,2-dimethylbutane boils at about 50 °C, hexane at about 69 °C.',
            },
          ],
          record: 'In your own words: how do you know you have found every isomer and not built one twice?',
          after: 'Five isomers, five different names. A good name is a fingerprint.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you choose the parent chain and the numbering, and what do you do when two numberings tie?',
          look: ['longest', 'lowest', 'alphabet', 'branch'],
          model: 'Find the longest carbon chain; for an alkene it must contain the C=C. Number from the end that gives the C=C, then the branches, the lowest numbers. If still tied, the branch first in the alphabet gets the lower number.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we practice the other half of unit 1: handedness. Same method: a fixed routine, followed every time, beats talent.' },
    ],
    recap: [
      'Find the longest chain first, even if it bends round a corner; an alkene’s parent must contain the C=C.',
      'Number for the lowest numbers: the C=C first, then the branches, then the alphabet breaks any tie.',
      'Check a name by drawing the molecule back from it. If you cannot, the name is wrong.',
      'A formula’s degrees of unsaturation must match the rings and π bonds you drew.',
    ],
    words: [
      { term: 'parent chain', means: 'the longest chain of carbons that the name is built on' },
      { term: 'locant', means: 'the number in a name that says where a branch or double bond sits' },
      { term: 'substituent', means: 'a group attached to the parent chain, such as methyl or ethyl' },
      { term: 'E / Z', means: 'labels for a C=C by whether the higher-ranked groups are on opposite sides or the same side' },
      { term: 'condensed formula', means: 'a formula written in order along the chain, like CH₃CH₂CH₃' },
    ],
    homework: {
      deed: 'Draw 10 molecules from their names and check them in MolView',
      how: '1. Write these ten names on paper: 3-ethylhexane, 2,3-dimethylbutane, 2,2,4-trimethylpentane, 4-methylpent-2-ene, 2-methylbut-1-ene, 3,3-dimethylhexane, hex-2-ene, 2,4-dimethylhexane, 3-methylhept-3-ene, 2-methylpent-2-ene.\n2. Draw each as a bond-line structure without looking anything up.\n3. Open molview.org and type each name into the search box. Compare its drawing with yours.\n4. For each miss, write which rule you broke (longest chain, numbering or alphabet).\n5. Keep the page with your corrections as your proof.',
      link: 'https://molview.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chem201-6',
    title: 'Stereochemistry drills and checks',
    minutes: 13,
    goals: [
      'Rank four groups, including the tie-breaks, and label R or S',
      'Fix a label when the lowest group points toward you',
      'Count stereoisomers and spot a meso compound',
    ],
    steps: [
      {
        say: 'Stereochemistry is where most students lose points, and where real drugs are made safe or unsafe. The cure is a fixed routine, followed every time.',
        board: {
          title: 'CHEM 201 · Lesson 6: Stereochemistry drills',
          lines: [
            'Find every stereocenter',
            'Rank the four groups, with tie-breaks',
            'Label R or S, even when H points at you',
            'Count the stereoisomers: 2ⁿ at most',
          ],
        },
      },
      {
        say: 'Here is the routine. You met R and S in unit 1. Today we add the part that makes it work on hard molecules: what to do when atoms tie.',
        board: {
          title: 'The routine',
          lines: [
            '1. Mark each carbon with four DIFFERENT groups',
            '2. Rank: the higher atomic number at first contact wins',
            '3. Tie? Compare the sets of atoms one step further out',
            '4. Lowest group away from you; trace 1 → 2 → 3',
            'Clockwise is R, counterclockwise is S',
          ],
        },
      },
      {
        say: 'Worked case: lactic acid, CH₃CH(OH)COOH. The one your muscles make is (S)-lactic acid. Rank the groups on the middle carbon.',
        board: {
          title: 'Lactic acid, CH₃CH(OH)COOH',
          lines: [
            '1: OH (oxygen, atomic number 8)',
            '2: COOH (carbon holding O, O, O)',
            '3: CH₃ (carbon holding H, H, H)',
            '4: H',
            'Hydrogen away, 1 → 2 → 3 counterclockwise: S',
          ],
        },
      },
      { say: 'Notice the tie between COOH and CH₃. Both start with carbon, so you look one step out. Three oxygens beat three hydrogens.' },
      { say: 'To see S, hold the model with H pointing away. Go from OH to COOH to CH₃. Counterclockwise is S, and that is the form muscle makes.' },
      {
        check: {
          ask: 'In 2-butanol, CH₃CH(OH)CH₂CH₃, which group is third in priority?',
          replies: ['OH', 'CH₂CH₃', 'CH₃', 'H'],
          right: 2,
          why: 'The order is OH, then CH₂CH₃ (a carbon holding C, H, H), then CH₃ (a carbon holding H, H, H), then H. The ethyl beats the methyl one step out.',
        },
      },
      { say: 'A classic trap: CH₂OH outranks CH₂CH₃. Both start with carbon, so look out one step. The first holds O, H, H and the second C, H, H. Oxygen wins.' },
      {
        say: 'Now a real problem. The drawing does not always put the lowest group in back. When it points at you, trace the circle anyway and flip the letter.',
        board: {
          title: 'The flip rule',
          lines: [
            'H pointing AWAY: read R or S as you see it',
            'H pointing TOWARD you: read it, then FLIP the letter',
            'Swap any two groups on a center: R ↔ S',
            'The letter is a label, not the way it rotates light',
          ],
        },
      },
      {
        check: {
          ask: 'The hydrogen points toward you, and 1 → 2 → 3 runs clockwise. What is the label?',
          replies: ['R', 'S', 'It cannot be assigned', 'It is racemic'],
          right: 1,
          why: 'Clockwise would be R with the hydrogen in back. With it pointing at you the view is reversed, so flip it: S.',
        },
      },
      { say: 'Enantiomers match in melting point, boiling point and density. They turn polarized light in opposite directions. Mix equal parts and nothing turns.' },
      { say: 'A 50:50 mixture of enantiomers is called racemic. Many drugs are sold that way, because separating the two forms is hard and costs more.' },
      {
        say: 'Counting: n stereocenters give at most 2ⁿ stereoisomers. Symmetry can lower it. A meso compound is its own mirror image.',
        board: {
          title: 'Counting stereoisomers',
          lines: [
            'n different stereocenters: 2ⁿ stereoisomers',
            '2,3-dibromopentane: 2 centers, 4 isomers',
            '2,3-dibromobutane: 2 centers but symmetric: only 3',
            'The third is meso: it has a mirror plane inside',
          ],
        },
      },
      {
        solve: {
          title: 'Count the stereoisomers',
          prompt: 'How many stereoisomers does `CH₃CH(Br)CH(Cl)CH(OH)CH₂CH₃` have? Its three stereocenters are all different, so none of them is meso.',
          answer: 8,
          hints: [
            'Mark the carbons with four different groups: the CHBr, the CHCl and the CHOH. That is 3 centers.',
            'Two choices at each center: 2 × 2 × 2.',
          ],
          solution: 'The CH(Br), CH(Cl) and CH(OH) carbons each hold four different groups, so n = 3. The ends of the chain are different, so there is no symmetry. 2³ = 8 stereoisomers.',
          after: 'Eight possible isomers means a drug maker has to know which one is in the bottle.',
        },
      },
      { say: 'Real life: ibuprofen has one stereocenter. It is sold as the racemic mix, and the S form does most of the work. A chemist has to know which is which.' },
      {
        lab: {
          title: 'The mirror test',
          at: 0,
          intro: 'Come to the demonstration table. We will build a molecule and its mirror image, and try to lay one on the other.',
          steps: [
            {
              do: 'Build CHFClBr and then its mirror image',
              see: 'You build a carbon with H, F, Cl and Br, then a second one as a reflection. Turn them any way you like: they will not lie on top of each other.',
            },
            {
              do: 'Swap two groups on one model',
              see: 'It now overlays the other model exactly. Swapping any two groups on a stereocenter turns it into its mirror image.',
            },
            {
              do: 'Compare their properties in the tables',
              ask: 'Which property would differ between the two enantiomers?',
              replies: ['Boiling point', 'Direction they rotate polarized light', 'Melting point', 'Density'],
              right: 1,
              why: 'Enantiomers share boiling point, melting point and density. They rotate polarized light by equal amounts in opposite directions.',
            },
            {
              do: 'Mix equal amounts of both',
              ask: 'A 50:50 mixture of two enantiomers rotates light by how much?',
              replies: ['Twice as much', 'Not at all', 'Half as much'],
              right: 1,
              why: 'The two rotations are equal and opposite, so they cancel. A 50:50 mixture is called racemic.',
            },
          ],
          record: 'In your own words: what does it mean for a molecule to have a mirror image it cannot overlap?',
          after: 'You just did what drug chemists do every day: check that the molecule in the bottle is the one on the label.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you assign R or S, and what do you do when the hydrogen points toward you?',
          look: ['priority', 'away', 'clockwise', 'flip'],
          model: 'Rank the four groups by atomic number at first contact, going further out to break ties. Look with the lowest away from you and trace 1 → 2 → 3: clockwise is R, counterclockwise S. If the lowest points at you, read it and flip the letter.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: when a halide meets a reagent, four reactions compete. You will learn to ask four questions and let the answer fall out.' },
    ],
    recap: [
      'Rank the groups by atomic number; at a tie, compare the atoms one step further out until the tie breaks.',
      'With the lowest group away from you, clockwise is R and counterclockwise is S. If it points at you, flip the letter.',
      'Swapping two groups on a stereocenter turns R into S; enantiomers differ only in how they rotate light.',
      'n stereocenters give at most 2ⁿ stereoisomers; a symmetric molecule can have a meso form and fewer.',
    ],
    words: [
      { term: 'priority', means: 'the rank of a group on a stereocenter, set by atomic number' },
      { term: 'racemic mixture', means: 'equal amounts of two enantiomers, which together rotate no light' },
      { term: 'meso compound', means: 'a molecule with stereocenters that is its own mirror image because it is symmetric' },
      { term: 'optical rotation', means: 'how far a compound turns the plane of polarized light, and in which direction' },
      { term: 'diastereomers', means: 'stereoisomers that are not mirror images of each other' },
    ],
    homework: {
      deed: 'Label the stereocenters of three real molecules and check them on PubChem',
      how: '1. Pick three molecules that each have one stereocenter: 2-butanol, lactic acid and one of your choice (for example 1-phenylethanol).\n2. Draw each on paper and put a star on the stereocenter.\n3. Write the four groups in priority order and note which one is lowest.\n4. Decide R or S from your drawing, using the flip rule if needed.\n5. On PubChem, search for the form you drew, such as "(S)-2-butanol" or "(R)-lactic acid", and open its page. Its IUPAC name shows the label, like (2S)-butan-2-ol. Does it agree with you? If not, find which step slipped.\n6. Keep the page as your proof.',
      link: 'https://pubchem.ncbi.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chem201-7',
    title: 'SN1, SN2, E1 or E2: choosing right',
    minutes: 13,
    goals: [
      'Run four questions to choose the reaction a halide will undergo',
      'Predict the product for a given halide, reagent and solvent',
      'Check a prediction against the rate law and the product',
    ],
    steps: [
      {
        say: 'You learned four reactions in unit 1. Today you learn to choose between them, quickly, the way a working chemist does.',
        board: {
          title: 'CHEM 201 · Lesson 7: SN1, SN2, E1 or E2?',
          lines: [
            'Four questions give the answer',
            'Is the carbon methyl, 1°, 2° or 3°?',
            'Is the reagent a strong base, a good Nu, or neither?',
            'What is the solvent? How hot is it?',
          ],
        },
      },
      { say: 'Nobody guesses. In a lab or a plant you ask the same four questions in the same order, and the answer usually falls out.' },
      {
        say: 'This table is your decision aid. Keep it on the page beside every problem until it lives in your head.',
        board: {
          title: 'The decision table',
          lines: [
            'Methyl or 1°: SN2 (E2 only with a bulky strong base)',
            '3° + strong base: E2',
            '3°, no strong base, polar solvent: SN1 and E1',
            '2°: strong base gives E2; good Nu, weak base gives SN2',
            'Heat pushes toward elimination',
          ],
        },
      },
      {
        say: 'Case one. 1-chlorobutane, sodium iodide, acetone. Primary carbon, good nucleophile, polar aprotic solvent: SN2. The product is 1-iodobutane.',
      },
      { say: 'This is the Finkelstein reaction. Sodium chloride does not dissolve in acetone, so it drops out as a solid. That pulls the reaction forward.' },
      { say: 'Notice what the solvent did. Without acetone the salts stay dissolved and the swap stalls. The solvent is part of the reaction, not a bystander.' },
      {
        say: 'Case two. 2-bromopropane, sodium ethoxide, ethanol, warm. Secondary carbon with a strong base and heat: E2. The main product is propene.',
      },
      {
        say: 'Case three: tert-butyl bromide in warm ethanol, no strong base. Tertiary, polar solvent: SN1, with some E1. Mostly ethyl tert-butyl ether.',
      },
      {
        say: 'Case four: the same halide, now with sodium ethoxide, a strong base. E2 takes over. Same bromide, different conditions, different product.',
        board: {
          title: 'Same halide, different conditions',
          lines: [
            'tBuBr + EtOH, warm: ether (SN1) + a little alkene (E1)',
            'tBuBr + NaOEt: 2-methylpropene (E2)',
            'Strong base removes H before the cation can form',
            'SN2 never wins at a tertiary carbon: too crowded',
          ],
        },
      },
      {
        check: {
          ask: '2-bromobutane is warmed with sodium ethoxide in ethanol. What is the main reaction?',
          replies: ['SN1 through a carbocation', 'E2, giving mostly but-2-ene', 'SN2 from the back side', 'No reaction'],
          right: 1,
          why: 'A secondary halide with a strong base and heat favors E2. By Zaitsev’s rule the more substituted alkene, but-2-ene, is the main product.',
        },
      },
      {
        check: {
          ask: 'Bromomethane reacts with sodium hydroxide. Which reaction occurs?',
          replies: ['E2, giving ethene', 'SN1 through a methyl cation', 'SN2, giving methanol', 'No reaction'],
          right: 2,
          why: 'A methyl carbon is unhindered, so SN2 is easy. It has no neighboring carbon to lose a hydrogen from, so E2 is impossible, and a methyl cation is far too unstable for SN1.',
        },
      },
      {
        say: 'Sanity check every answer. Substitution swaps one group for another. Elimination loses H and X and makes a C=C. If yours does neither, you slipped.',
        board: {
          title: 'Check the product',
          lines: [
            'Substitution: X is gone, Nu is on the same carbon',
            'Elimination: H and X are gone, a C=C has appeared',
            'Tertiary carbon and a nucleophile only? Not SN2',
            'Count the atoms before and after',
          ],
        },
      },
      {
        solve: {
          title: 'Read a rate law',
          prompt: 'An SN2 reaction has rate = k[RX][Nu⁻]. You triple [RX] and double [Nu⁻]. By what factor does the rate change?',
          answer: 6,
          hints: [
            'Each concentration appears once in the rate law, so each acts directly.',
            'Tripling gives 3 times; doubling gives 2 times; together 3 × 2.',
          ],
          solution: 'The rate is first order in each, so it is multiplied by 3 for [RX] and by 2 for [Nu⁻]: 3 × 2 = 6. In an SN1 only [RX] would count, and the factor would be 3.',
          after: 'That is a way to tell the two apart in the lab: change [Nu⁻] and see whether the rate moves.',
        },
      },
      { say: 'Three mistakes to watch. Calling every secondary halide SN2. Forgetting the solvent. And forgetting heat, which tips a competition toward elimination.' },
      {
        lab: {
          title: 'The gas from a hot flask',
          at: 1,
          intro: 'Come to the fume hood. Tobias will warm a halide with a strong base and we will see what bubbles out.',
          steps: [
            {
              do: 'Warm 2-bromopropane with sodium ethoxide in ethanol',
              see: 'Tobias warms the flask gently behind the sash. Bubbles of gas rise steadily and go through a tube into a second tube.',
            },
            {
              do: 'Bubble the gas into orange bromine solution',
              see: 'The orange fades to colorless within seconds. The gas has a C=C that bromine adds across, the same test as in lesson 2.',
            },
            {
              do: 'Decide what the gas is',
              ask: 'What gas leaves the flask?',
              replies: ['Propane, from an SN2', 'Propene, from an E2', 'Hydrogen bromide gas'],
              right: 1,
              why: 'Bromine fades only with a C=C. Propene, CH₃CH=CH₂, comes from the E2 reaction. Propane has no C=C and would not change the color.',
            },
            {
              do: 'Plan to favor substitution instead',
              ask: 'Which change would push this halide toward SN2?',
              replies: ['More heat and a stronger base', 'A good nucleophile that is a weak base, in a polar aprotic solvent', 'A tertiary halide'],
              right: 1,
              why: 'Iodide, cyanide and azide are good nucleophiles but weak bases. In acetone or DMSO, at lower temperature, substitution wins over elimination.',
            },
          ],
          record: 'In your own words: which change tips this reaction from elimination toward substitution?',
          after: 'The same bottle of halide can give two different products. You choose by choosing conditions.',
        },
      },
      {
        note: {
          prompt: 'Write the four questions in your own words, then run 2-bromopentane with sodium ethoxide, warm, through them.',
          example: 'Carbon? 2°. Reagent? strong base. Solvent? ethanol. Heat? yes. So E2, and Zaitsev gives pent-2-ene.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we add alkenes and alcohols and write full mechanisms, arrow by arrow, for the reactions you can now predict.' },
    ],
    recap: [
      'Ask four questions in order: the carbon (methyl, 1°, 2°, 3°), the reagent, the solvent and the heat.',
      'Methyl and primary go SN2; tertiary with a strong base goes E2; tertiary without one goes SN1 and E1.',
      'A good nucleophile that is a weak base, in a polar aprotic solvent, favors substitution; heat favors elimination.',
      'Check the answer: substitution swaps a group; elimination loses H and X to make a C=C.',
    ],
    words: [
      { term: 'nucleophile', means: 'a species with a lone pair that attacks a positive or partly positive carbon' },
      { term: 'strong base', means: 'a species that takes a hydrogen so readily it often drives elimination' },
      { term: 'polar aprotic solvent', means: 'a polar solvent with no O–H or N–H, such as acetone or DMSO' },
      { term: 'rate law', means: 'the equation that says how the rate depends on concentrations' },
      { term: 'Finkelstein reaction', means: 'an SN2 swap of one halide for another that is driven by a salt falling out of solution' },
    ],
    homework: {
      deed: 'Make an SN1/SN2/E1/E2 decision card and test it on six cases',
      how: '1. On one page, draw a decision card that asks the four questions in order and ends in SN2, SN1, E2 or E1.\n2. Test it on these six: (a) bromoethane + NaCN in DMSO; (b) 2-bromo-2-methylpropane + NaOEt; (c) 2-bromo-2-methylpropane in warm ethanol; (d) 2-bromopropane + NaOEt, heat; (e) 1-bromobutane + NaI in acetone; (f) iodomethane + NaOH.\n3. For each, write the reaction and one sentence of why.\n4. Compare with the lesson’s table and fix the card where it misled you.\n5. Photograph the card and the six answers.',
      link: 'https://www.khanacademy.org/science/organic-chemistry',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chem201-8',
    title: 'Predicting products, drawing mechanisms',
    minutes: 13,
    goals: [
      'Predict the product of HBr or H₂ with an alkene',
      'Plan a two-step route from an alcohol to a halide',
      'Draw a mechanism and check its charge and atom count',
    ],
    steps: [
      {
        say: 'You can now name, label and choose. Today we put them together: given a starting material and a reagent, predict the product and draw how it forms.',
        board: {
          title: 'CHEM 201 · Lesson 8: Products and mechanisms',
          lines: [
            'Read the reagent: what does it want?',
            'Alkenes take HBr and H₂',
            'Alcohols: HBr, hot acid, oxidants',
            'A two-step route: one product feeds the next',
          ],
        },
      },
      { say: 'The skill is not memory. It is reading the starting material and the reagent and asking what each one wants.' },
      {
        say: 'This cheat sheet is the whole reagent list for the term. Read each line as a question the reagent asks.',
        board: {
          title: 'What each reagent does',
          lines: [
            'HBr + alkene: H and Br add; H to the C with more H',
            'H₂, Pd/C + alkene: H adds to both carbons; C=C becomes C–C',
            'HBr + 3° alcohol: OH is replaced by Br (SN1)',
            'Hot conc. H₂SO₄ + alcohol: loses water, makes an alkene',
            'Chromate: 1° and 2° alcohols oxidize; 3° does not',
          ],
        },
      },
      { say: 'Hydrogenation needs a catalyst, palladium on carbon, where the alkene and H₂ meet on the metal. It is how liquid oils are hardened into solid fats.' },
      {
        say: 'Worked case: 2-methylbut-2-ene plus HBr. H goes to the carbon with more hydrogens, the charge lands on the tertiary carbon, and Br⁻ attacks it.',
        board: {
          title: 'Worked: 2-methylbut-2-ene + HBr',
          lines: [
            '(CH₃)₂C=CHCH₃ + HBr',
            'H goes to the CH, the carbon with more H',
            'Cation: (CH₃)₂C⁺–CH₂CH₃, tertiary',
            'Br⁻ attacks: 2-bromo-2-methylbutane',
          ],
        },
      },
      { say: 'The arrows: one from the π bond to the H, one from the H–Br bond onto bromine, and one from a lone pair on Br⁻ to the cation. Three arrows, two steps.' },
      {
        check: {
          ask: '2-methylpropene reacts with HBr. What is the main product?',
          replies: ['1-bromo-2-methylpropane', '1,2-dibromo-2-methylpropane', '2-bromo-2-methylpropane', '2-bromobutane'],
          right: 2,
          why: 'H goes to the CH₂ carbon, leaving a tertiary cation on the other carbon. Br⁻ lands there: (CH₃)₃C–Br, 2-bromo-2-methylpropane.',
        },
      },
      {
        say: 'Now a route. Start with butan-2-ol. Hot concentrated sulfuric acid takes off water to give mostly but-2-ene, the Zaitsev product. Then add HBr.',
        board: {
          title: 'A two-step route',
          lines: [
            'Butan-2-ol: CH₃CH(OH)CH₂CH₃',
            'Step 1, hot conc. H₂SO₄: but-2-ene (loses H₂O)',
            'Step 2, HBr: 2-bromobutane',
            'Net: OH replaced by Br, through an alkene',
          ],
        },
      },
      { say: 'One warning. A secondary carbocation can shift a hydrogen and become tertiary. When that is possible, flag it and check your text.' },
      { say: 'You will meet that rearrangement properly later. For now, knowing it exists is enough to keep you from trusting a product too fast.' },
      { say: 'Mechanisms are a check, too. If you cannot draw how a product forms, with every arrow, you do not yet know that it forms.' },
      {
        check: {
          ask: 'A student’s step shows a carbocation forming from an alkene and HBr, with no bromide anywhere. What is wrong?',
          replies: ['Nothing; a cation is complete', 'Charge is not conserved: a Br⁻ must appear', 'The H should be negative', 'The cation should be neutral'],
          right: 1,
          why: 'The reactants are neutral, so the products must add to zero. A +1 cation needs a −1 partner, so Br⁻ must show up on the right of the arrow.',
        },
      },
      {
        solve: {
          title: 'Hydrogenation as a clue',
          prompt: 'An unknown C₆H₁₀ takes up exactly 1 mole of H₂ with Pd/C and gives C₆H₁₂, which does not turn bromine colorless. How many rings does the unknown have?',
          answer: 1,
          hints: [
            'C₆H₁₀ has two degrees of unsaturation: (12 + 2 − 10) ÷ 2. Only one is used up by one H₂.',
            'What stays in C₆H₁₂ cannot be a C=C, because bromine does not react with it. So it must be a ring.',
          ],
          solution: 'C₆H₁₀ has DoU 2. One H₂ removes one π bond. C₆H₁₂ is still unsaturated by 1 but does not decolorize bromine, so that one is a ring. The unknown has one ring and one C=C.',
          after: 'Two simple tests settled a structure. Chemists did this for a century before instruments.',
        },
      },
      {
        solve: {
          title: 'How many alkenes?',
          prompt: '2-bromo-3-methylbutane, CH₃CH(Br)CH(CH₃)₂, is treated with a strong base. How many different alkenes (counting structures, not cis or trans) can form?',
          answer: 2,
          hints: [
            'An alkene forms by taking an H from a carbon next to the C–Br carbon. List those carbons.',
            'One neighbor is the CH₃ (gives 3-methylbut-1-ene). The other is the CH with two methyls (gives 2-methylbut-2-ene).',
          ],
          solution: 'The carbon with Br has two neighbors: CH₃ and CH(CH₃)₂. Taking H from the CH₃ gives 3-methylbut-1-ene. Taking H from the CH gives 2-methylbut-2-ene, the Zaitsev product and the major one. Two alkenes.',
          after: 'The more substituted one, 2-methylbut-2-ene, is the main product.',
        },
      },
      { say: 'Three habits catch most errors. Count bonds on every carbon. Check that charge matches on both sides. And count atoms before and after the arrow.' },
      {
        check: {
          ask: 'Which alcohol gives a ketone when oxidized with chromate?',
          replies: ['Ethanol', '2-methylpropan-2-ol', 'Butan-1-ol', 'Butan-2-ol'],
          right: 3,
          why: 'A secondary alcohol, with one H on the carbon holding the OH, oxidizes to a ketone. Butan-2-ol gives butanone. Primary alcohols go on to aldehydes and acids.',
        },
      },
      {
        note: {
          prompt: 'Write a two-step route from an alcohol you choose to an alkyl halide. Give the reagents and name the intermediate.',
          example: 'Pentan-2-ol, hot conc. H₂SO₄ gives pent-2-ene, then HBr gives 2-bromopentane.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is unit 2. Next, unit 3: how people paid to do this work do it. We start with the safety sheet, the most important page in any lab.' },
    ],
    recap: [
      'HBr adds to an alkene with H on the carbon that has more H; H₂ with Pd/C turns a C=C into a C–C.',
      'A tertiary alcohol with HBr gives an alkyl halide by SN1; hot acid makes an alkene; chromate oxidizes 1° and 2° alcohols.',
      'A route links reactions: an alcohol can become an alkene and then a halide in two steps.',
      'Check every mechanism: four bonds on each carbon, charge balanced, atoms counted before and after.',
    ],
    words: [
      { term: 'hydrogenation', means: 'adding H₂ across a C=C, usually with a metal catalyst such as Pd/C' },
      { term: 'Markovnikov’s rule', means: 'in HX addition the H goes to the carbon that already has more hydrogens' },
      { term: 'catalyst', means: 'a substance that speeds a reaction without being used up' },
      { term: 'reaction route', means: 'a series of reactions that turns one compound into another' },
      { term: 'rearrangement', means: 'a shift of a hydrogen or group in a carbocation that gives a steadier one' },
    ],
    homework: {
      deed: 'Draw three full mechanisms and check each for charge and atoms',
      how: '1. On paper, draw complete curved-arrow mechanisms for: (a) propene + HBr; (b) tert-butanol + HBr (SN1); (c) butan-2-ol with hot sulfuric acid, then HBr on the alkene.\n2. Mark every charge and lone pair.\n3. For each step, count the atoms on the left and right, and check that the charge adds up.\n4. Circle any step where a carbon has five bonds and fix it.\n5. Photograph your pages as your proof.',
      link: 'https://www.chemguide.co.uk/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chem201-9',
    title: 'The safety data sheet and the lab notebook',
    minutes: 13,
    goals: [
      'Find the facts you need on a safety data sheet before opening a bottle',
      'Choose protective gear and know what to do in a spill or splash',
      'Keep a lab notebook entry that someone else could follow',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Picture your first week in a lab. A new bottle arrives, and your supervisor says, "Read the sheet, then set up the hood."',
        board: {
          title: 'CHEM 201 · Lesson 9: The sheet and the notebook',
          lines: [
            'Unit 3: how chemists work today',
            'The safety data sheet (SDS): 16 sections',
            'Reading it before you open the bottle',
            'The lab notebook: a legal record',
          ],
        },
      },
      { say: 'Every chemical comes with an SDS, written by the supplier. In the U.S., employers must keep one for each hazardous chemical and let workers read it.' },
      {
        say: 'An SDS has sixteen sections in the same order, whoever wrote it. You do not read it all. You learn where the answers are.',
        board: {
          title: 'The sections that matter most',
          lines: [
            '2  Hazards: pictograms, signal word, hazard statements',
            '4  First-aid measures',
            '7  Handling and storage;  8  Exposure controls and PPE',
            '9  Properties: flash point, boiling point',
            '10  Stability;  13  Disposal',
          ],
        },
      },
      { say: 'Take acetone, a solvent in some nail polish removers. Its sheet says Danger: highly flammable, serious eye irritation, and it may cause drowsiness.' },
      {
        say: 'The key number for a solvent is its flash point: the lowest temperature at which its vapor can catch fire. For acetone it is about −20 °C.',
        board: {
          title: 'Reading an acetone sheet',
          lines: [
            'Signal word: Danger',
            'Highly flammable liquid and vapor',
            'Serious eye irritation; may cause drowsiness',
            'Flash point about −20 °C: any spark can light the vapor',
            'Waste: non-halogenated organic solvent container',
          ],
        },
      },
      { say: 'A flash point below room temperature means the vapor can ignite in a cold room. So no flames, no sparks, and acetone lives in a flammables cabinet.' },
      {
        check: {
          ask: 'Solvent A has a flash point of −20 °C. Solvent B has 60 °C. Which is more dangerous near a spark at room temperature?',
          replies: ['Solvent A, whose vapor is already ignitable', 'Solvent B, because the number is bigger', 'Both the same', 'Neither, if the bottle is closed'],
          right: 0,
          why: 'A flash point below room temperature means the liquid is already giving off enough vapor to ignite. Solvent B needs warming to 60 °C first.',
        },
      },
      { say: 'Diethyl ether is worse: flash point −45 °C, boiling near 35 °C, and old opened bottles can form explosive peroxides. Date a bottle when you open it.' },
      { say: 'Now the gear: chemical splash goggles, not street glasses, and a lab coat. Pick gloves from the sheet and a glove chart; no glove stops everything.' },
      { say: 'Thin nitrile gloves suit many jobs, but acetone can get through them in about a minute. If you splash, change gloves at once, before they feel wet.' },
      {
        check: {
          ask: 'You splash acetone on a thin nitrile glove. What should you do?',
          replies: ['Keep working: nitrile blocks everything', 'Change the glove at once and wash your hands', 'Wipe the glove on your lab coat', 'Add a second glove over it'],
          right: 1,
          why: 'Acetone can pass through thin nitrile in about a minute, often before you feel it. Change the glove right away, wash your hands, and check the glove chart for a better kind.',
        },
      },
      { say: 'Know where the eyewash and safety shower are before you open anything. Flush an eye splash for fifteen minutes, eyelids held open, then get help.' },
      {
        solve: {
          title: 'From mass to volume',
          prompt: 'A procedure calls for 25.0 g of acetone. Its density is 0.79 g/mL. What volume do you measure, in mL?',
          answer: 31.6,
          tolerance: 0.3,
          unit: 'mL',
          hints: [
            'Density = mass ÷ volume, so volume = mass ÷ density.',
            '25.0 ÷ 0.79 = ?',
          ],
          solution: 'Volume = mass ÷ density = 25.0 g ÷ 0.79 g/mL = 31.6 mL. Procedures give a mass, but chemists pour by volume with a measuring cylinder, so this conversion is routine.',
          after: 'Always write down which one you used, the mass or the volume, and the density.',
        },
      },
      {
        lab: {
          title: 'Setting up the hood for acetone',
          at: 1,
          intro: 'Come to the fume hood. Tobias has a new bottle of acetone. Before it opens, you set up as the sheet says.',
          steps: [
            {
              do: 'Read the label against the sheet',
              see: 'The bottle shows a flame pictogram and an exclamation mark, with the word Danger. They match Section 2 of the sheet, which says highly flammable and an eye irritant.',
            },
            {
              do: 'Set the sash height',
              ask: 'Where should the sash be while you pour?',
              replies: ['All the way up, for room', 'At the marked working height', 'Removed completely'],
              right: 1,
              why: 'The marked height is where the hood pulls air in fast enough to carry vapor away and the glass still shields your face.',
            },
            {
              do: 'Clear the ignition sources',
              see: 'Tobias unplugs a hot plate and moves it out. Acetone vapor is heavier than air and can creep along a bench to a flame or a spark.',
            },
            {
              do: 'Pour and spill a few milliliters',
              ask: 'A little acetone lands on the bench. What do you do first?',
              replies: ['Wipe it with a paper towel and bin it', 'Warn the people near you, remove ignition sources, absorb with a spill pad', 'Pour water on it'],
              right: 1,
              why: 'Tell others first, then remove ignition sources and absorb the liquid with a spill pad, which goes into chemical waste. A towel in a normal bin is not safe.',
            },
            {
              do: 'Dispose of the used pad and solvent',
              see: 'They go into the non-halogenated organic waste container, labeled with its contents and dated. Never down the sink.',
            },
          ],
          record: 'In your own words: which three facts from the sheet changed how you set up the hood?',
          after: 'Two minutes with the sheet before you start prevents most accidents. That habit is the real skill.',
        },
      },
      {
        say: 'Now the notebook. In a company it is a legal record. A page can decide a patent or show an auditor that a batch was made the right way.',
        board: {
          title: 'Keeping a lab notebook',
          lines: [
            'Bound pages, numbered; blue or black pen',
            'Date every entry; sign it, and have a witness sign',
            'A mistake: one line through it, initial, never erase',
            'Record what you DID and SAW, not what you planned',
            'Amounts, lot numbers, times, anything odd',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your own notebook entry for pouring 30 mL of acetone in the hood: what you did, with amounts, and what you saw.',
          example: '3 Mar. 10:15. Poured 30 mL acetone (lot 4471) into a beaker in hood 2. Clear, colorless, no residue. Waste into the non-halogenated carboy.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: scaling a reaction up. Same chemistry, a bigger flask, and the new problems that come with it.' },
    ],
    recap: [
      'The SDS has the same sixteen sections everywhere: read hazards (2), first aid (4), handling and PPE (7–8), properties (9) and disposal (13).',
      'A flash point below room temperature means the vapor can ignite near any spark.',
      'Choose goggles, coat and gloves from the sheet; know the eyewash and shower; absorb a spill and dispose of it as waste.',
      'A lab notebook is dated, signed and honest: what you did and saw, mistakes struck through once, never erased.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: a supplier’s sixteen-section document on a chemical’s hazards and handling' },
      { term: 'flash point', means: 'the lowest temperature at which a liquid gives off enough vapor to ignite' },
      { term: 'PPE', means: 'personal protective equipment: goggles, gloves, lab coat' },
      { term: 'fume hood', means: 'a ventilated cabinet that pulls vapor away from the person working in it' },
      { term: 'pictogram', means: 'the red-bordered diamond symbol on a label that shows a hazard' },
    ],
    homework: {
      deed: 'Read a real SDS and write a one-page hazard summary',
      how: '1. Pick a product at home that holds one named chemical, such as nail polish remover or rubbing alcohol. Do not open or use it for this.\n2. Search the product name plus "SDS" and open the maker’s sheet, or find the chemical on PubChem and open its safety section.\n3. Write down: the signal word, the hazard statements, the flash point, the first-aid steps for eyes and for swallowing, and the disposal note.\n4. Write three sentences: what you would wear and where you would work with it, and what you would never do near it.\n5. Save the page as your proof.',
      link: 'https://pubchem.ncbi.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chem201-10',
    title: 'Scaling a reaction up',
    minutes: 13,
    goals: [
      'Find the limiting reagent and use equivalents',
      'Scale a recipe to a target amount of product at a real yield',
      'Name what changes safely and not safely when the flask gets bigger',
    ],
    steps: [
      {
        say: 'Case: your manager says, "We need 100 grams of 1-bromobutane for next week. The recipe in the file makes 20. What do we buy?"',
        board: {
          title: 'CHEM 201 · Lesson 10: Scaling a reaction',
          lines: [
            'Limiting reagent, equivalents, yield',
            'Scaling a recipe to a target',
            'What changes when the flask gets bigger',
            'A plan you can hand to a manager',
          ],
        },
      },
      {
        say: 'A classic reaction: butan-1-ol, sodium bromide and sulfuric acid make 1-bromobutane. Acid makes OH a leaving group, and bromide does an SN2.',
      },
      {
        say: 'Here is the small recipe, with moles worked out. Moles are what chemistry runs on. Grams are only what the balance shows.',
        board: {
          title: 'The recipe, small scale',
          lines: [
            '15.0 g butan-1-ol (74.12 g/mol) = 0.202 mol',
            'NaBr, 1.2 equivalents = 0.243 mol = 25.0 g',
            'Sulfuric acid, added slowly while cooling',
            '1-bromobutane: 137.02 g/mol',
            'Theoretical yield: 0.202 mol × 137.02 = 27.7 g',
          ],
        },
      },
      { say: 'The alcohol is the limiting reagent: it runs out first and sets the most product you can get.' },
      { say: 'NaBr is in excess because it is cheap, and a little extra pushes the reaction along. Excess reagents are rinsed away in the work-up.' },
      { say: 'Chemists write amounts as equivalents. The limiting reagent is 1.0; the rest are relative to it. So 1.2 equivalents is 1.2 mol per mol of it.' },
      {
        check: {
          ask: 'A recipe calls for 1.5 equivalents of a reagent with 0.20 mol of the limiting reagent. How many moles of the reagent do you use?',
          replies: ['0.15 mol', '0.30 mol', '1.5 mol', '0.20 mol'],
          right: 1,
          why: 'Equivalents are multiples of the limiting reagent’s moles: 1.5 × 0.20 mol = 0.30 mol.',
        },
      },
      {
        say: 'Now the manager’s question. The recipe gave 70% yield. To end with 100 g of product, you must start with enough for more than 100 g in theory.',
        board: {
          title: 'Scaling to 100 g at 70% yield',
          lines: [
            'Aim in theory: 100 ÷ 0.70 = 143 g of product',
            'Moles needed: 143 ÷ 137.02 = 1.04 mol',
            'Butan-1-ol: 1.04 × 74.12 = 77 g',
            'NaBr at 1.2 eq: 1.04 × 1.2 × 102.89 = 128 g',
          ],
        },
      },
      {
        solve: {
          title: 'Scale it yourself',
          prompt: 'Your manager now wants 50.0 g of 1-bromobutane (137.02 g/mol) and your yield is 70%. How many grams of butan-1-ol (74.12 g/mol) do you need?',
          answer: 38.6,
          tolerance: 0.3,
          unit: 'g',
          hints: [
            'Divide the 50.0 g target by 0.70 to get the theoretical yield you must plan for.',
            '71.4 g ÷ 137.02 = 0.521 mol. Then multiply by 74.12 g/mol.',
          ],
          solution: '50.0 ÷ 0.70 = 71.4 g in theory. 71.4 ÷ 137.02 g/mol = 0.521 mol. The 1 : 1 ratio means 0.521 mol of butan-1-ol, and 0.521 × 74.12 = 38.6 g.',
          after: 'Plan for the yield you really get, not the yield on paper.',
        },
      },
      { say: 'Now the part that is easy to forget: bigger is not just more. Heat is the main problem. This reaction gives off heat when the acid is added.' },
      { say: 'In a small flask the heat leaves through the glass. A large flask has less surface for each liter inside, so heat escapes more slowly.' },
      { say: 'When heat cannot leave as fast as it is made, the temperature climbs, the reaction speeds up, and it can run away. That is how flasks boil over.' },
      {
        say: 'So at scale you add the acid in portions, watch the thermometer, keep a cooling bath ready, and use bigger glassware so nothing foams over.',
        board: {
          title: 'What changes at scale',
          lines: [
            'Heat: less surface per liter, so it cools more slowly',
            'Add reagents slowly, in portions, and watch the temperature',
            'Bigger glassware: never fill a flask more than half',
            'Someone else reads your plan before you start',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a reaction get harder to keep cool at a larger scale?',
          replies: ['A bigger flask has less surface for its volume, so heat escapes more slowly', 'Reactions release more heat per gram when scaled', 'Ice melts faster in big baths', 'The reagents get stronger'],
          right: 0,
          why: 'Heat leaves through the surface, but the amount of reacting liquid grows faster than the surface does. Nothing about the chemistry changes; the cooling does.',
        },
      },
      { say: 'In industry, a second person reviews every scale-up for hazards. If no one is assigned to read your plan, ask. That is care, not weakness.' },
      {
        lab: {
          title: 'Weighing for the batch',
          at: 2,
          intro: 'Come to the balance table. Amara has it set up. We will weigh the real amounts for the small recipe and then the yield.',
          steps: [
            {
              do: 'Tare the flask and add butan-1-ol',
              see: 'You press tare, and the display reads 0.000 g. Pouring in the butanol, the number climbs until it reads 15.0 g.',
            },
            {
              do: 'Watch the reading with the doors open',
              ask: 'The display flickers between 14.98 and 15.02. What do you do?',
              replies: ['Average whatever you see', 'Close the draft doors and wait for it to settle', 'Blow on the pan'],
              right: 1,
              why: 'Air currents move the reading. Close the glass doors, wait for the number to hold still, then write it down.',
            },
            {
              do: 'Work out the NaBr for 1.2 equivalents',
              ask: 'The 15.0 g of butan-1-ol is 0.202 mol. What mass of NaBr (102.89 g/mol) is 1.2 equivalents?',
              replies: ['20.8 g', '25.0 g', '31.2 g'],
              right: 1,
              why: '1.2 × 0.202 mol = 0.243 mol, and 0.243 × 102.89 = 25.0 g. 20.8 g is 1.0 equivalent; 31.2 g is 1.5.',
            },
            {
              do: 'Weigh the dry product after the work-up',
              see: 'The flask of dried 1-bromobutane reads 19.5 g. If it were still wet with water or solvent, the number would read high.',
            },
            {
              do: 'Work out the percent yield',
              ask: 'Theoretical yield is 27.7 g. What is the percent yield for 19.5 g?',
              replies: ['70%', '81%', '142%'],
              right: 0,
              why: '19.5 ÷ 27.7 × 100 = 70%. 142% turns the ratio upside down. A yield above 100% means the product is wet or impure.',
            },
          ],
          record: 'In your own words: what would you check if your yield came out above 100%?',
          after: 'Weigh, calculate, check. A good chemist trusts the number only after asking if it makes sense.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the alcohol the limiting reagent here, and why use extra NaBr?',
          look: ['limiting', 'excess', 'cheap', 'equivalent'],
          model: 'The alcohol runs out first, so it sets the most product possible. NaBr is used in excess, 1.2 equivalents, because it is cheap and a bit extra pushes the reaction toward product.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: you have made a product. Is it the right stuff, and is it pure? Chemists have simple ways to tell.' },
    ],
    recap: [
      'The limiting reagent runs out first and sets the theoretical yield; the others are given as equivalents of it.',
      'To scale to a target, divide by the real yield, convert to moles, then to grams of each reagent.',
      'At larger scale heat escapes more slowly: add reagents in portions, keep cooling ready and have the plan reviewed.',
      'A percent yield above 100% means the product is wet or impure, not that you made extra.',
    ],
    words: [
      { term: 'limiting reagent', means: 'the reactant that runs out first and sets the most product possible' },
      { term: 'equivalent', means: 'an amount of a reagent stated as a multiple of the limiting reagent’s moles' },
      { term: 'theoretical yield', means: 'the most product the limiting reagent could give' },
      { term: 'scale-up', means: 'repeating a reaction in larger amounts, where heat and mixing behave differently' },
      { term: 'work-up', means: 'the steps after a reaction that separate and clean the product' },
    ],
    homework: {
      deed: 'Scale a recipe and find its limiting ingredient',
      how: '1. Pick a simple recipe you could cook, like pancakes or muffins, with at least four ingredients by weight or volume.\n2. Look at what you actually have at home and write each ingredient’s amount available.\n3. Work out how many batches each ingredient could make; the smallest number is the limiting ingredient.\n4. Scale the recipe to three times the servings and write every amount, with flour as 1.0 equivalent.\n5. Cook one batch if you like and weigh the food before and after to see what was lost as steam.\n6. Keep the page with your table as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chem201-11',
    title: 'Is it pure? Melting points and TLC',
    minutes: 13,
    goals: [
      'Judge purity from a melting range',
      'Run a TLC plate and calculate an Rf',
      'Read a certificate of analysis and report a result honestly',
    ],
    steps: [
      {
        say: 'Case: a customer says the white powder you shipped does not look right. You have two ways to check: its melting point and a thin-layer plate.',
        board: {
          title: 'CHEM 201 · Lesson 11: Is it pure?',
          lines: [
            'A melting range: a fast purity test',
            'TLC: separate it, see it, measure Rf',
            'Reading a certificate of analysis',
            'Telling the customer, honestly',
          ],
        },
      },
      { say: 'The solid is labeled benzoic acid, a common food preservative. Its literature melting point is 122 °C. You measure 117 to 120 °C. Is it pure?' },
      {
        say: 'A pure compound melts sharply, within a degree or two of its literature value. Impurities disturb the crystal, so it melts lower and wider.',
        board: {
          title: 'Melting point',
          lines: [
            'Pure: sharp, within 1–2 °C of the literature value',
            'Impure: melts LOWER and over a WIDER range',
            'Report a range: first drop to fully liquid',
            'Heat fast first, then repeat at 1–2 °C a minute',
          ],
        },
      },
      { say: 'Your 117 to 120 °C starts 5 degrees low and covers 3 degrees. Both are signs the sample is not pure benzoic acid.' },
      { say: 'If you think a solid is compound X, mix it with a known sample of X. If the mixture still melts sharp at the same point, they match.' },
      { say: 'If the mixture melts lower and wider than either, they are different compounds. That is the mixed melting point test, and it is still used.' },
      {
        check: {
          ask: 'A solid melts at 105 to 110 °C. Its literature value is 122 °C. What is the best conclusion?',
          replies: ['It is probably impure, or a different compound', 'It is pure, because it melted', 'Its purity is higher than the standard', 'Nothing can be said'],
          right: 0,
          why: 'Melting much lower than the literature value and over a wide range both point to impurity. It could also simply be another compound.',
        },
      },
      {
        say: 'The second test separates a mixture. In thin-layer chromatography, TLC, a solvent climbs a silica-coated plate. Compounds climb different distances.',
        board: {
          title: 'TLC',
          lines: [
            'Spot the sample low on a silica plate; a solvent climbs',
            'Polar compounds stick to silica and travel less',
            'Less polar compounds travel farther',
            'Rf = distance the spot moved ÷ distance the solvent moved',
            'One spot in several solvents suggests a pure compound',
          ],
        },
      },
      { say: 'Many compounds with a ring show as dark spots under a 254 nanometer UV lamp. Others need a stain. Mark the spots in pencil right away.' },
      {
        solve: {
          title: 'Calculate an Rf',
          prompt: 'On a TLC plate the solvent front moved 8.0 cm. The spot moved 3.2 cm from the starting line. What is its Rf?',
          answer: 0.4,
          hints: [
            'Rf = spot distance ÷ solvent distance.',
            '3.2 ÷ 8.0 = ?',
          ],
          solution: 'Rf = 3.2 cm ÷ 8.0 cm = 0.40. Rf is always between 0 and 1, and it has no units, because it is a ratio of two distances.',
          after: 'Report the Rf with the solvent you used. A different solvent gives a different Rf.',
        },
      },
      {
        check: {
          ask: 'Compound A has Rf 0.60 on silica and compound B has 0.25. Which is more polar?',
          replies: ['A, because it traveled farther', 'B, because it stuck to the silica more', 'They are equal', 'It depends on the lamp'],
          right: 1,
          why: 'Silica is polar. The more polar compound clings to it and moves less. B, with the lower Rf, is the more polar.',
        },
      },
      {
        say: 'Results go on a certificate of analysis, a CoA. It ties the paper to one lot. Each test has a specification, which the buyer sets, and a result.',
        board: {
          title: 'Reading a certificate of analysis',
          lines: [
            'Lot number and date: ties the paper to the bottle',
            'Test: what was measured (appearance, melting point, assay)',
            'Specification: the range the buyer will accept',
            'Result: what the lab measured',
            'Passes only if the result is inside the specification',
          ],
        },
      },
      {
        check: {
          ask: 'A CoA says: assay specification 98.0% minimum, result 97.6%. What is the verdict?',
          replies: ['Passes: 97.6 is close to 98', 'Fails: it is below the 98.0% minimum', 'Passes: minimum means at most', 'Cannot tell without the lot'],
          right: 1,
          why: 'The specification is a floor. 97.6% is under it, so the lot fails, however close it looks. Close is not inside.',
        },
      },
      { say: 'Ethics matter most here. If a result is out of specification, you report it as it is.' },
      { say: 'You never round it up, change it, or retest until you like the answer. A retest is fine if you can say what went wrong the first time.' },
      {
        lab: {
          title: 'Melting point and a TLC plate',
          at: 0,
          intro: 'Come to the demonstration table. We have a melting-point apparatus, a pure sample of benzoic acid, and the suspect powder.',
          steps: [
            {
              do: 'Run the pure sample slowly',
              see: 'It begins to shrink at 121 °C and is a clear liquid by 122.5 °C: a range of 1.5 degrees, right on the literature value.',
            },
            {
              do: 'Run the suspect powder',
              see: 'It starts to melt at 113 °C and is not fully clear until 119 °C: lower and wider.',
            },
            {
              do: 'Compare the two ranges',
              ask: 'What do the two ranges tell you about the suspect?',
              replies: ['It is purer than the standard', 'It is impure: lower and wider', 'The apparatus is broken'],
              right: 1,
              why: 'Impurities lower and widen a melting range. The suspect is not pure benzoic acid, or is not that compound at all.',
            },
            {
              do: 'Look at the TLC plate under the UV lamp',
              see: 'The pure sample is one dark spot. The suspect gives the same spot and a faint second one lower on the plate.',
            },
            {
              do: 'Interpret the second spot',
              ask: 'The second spot sits lower on the plate than the main one. What does that suggest?',
              replies: ['A more polar impurity that sticks more to silica', 'A less polar impurity', 'A scratch on the plate'],
              right: 0,
              why: 'Compounds that move less are more polar. The faint lower spot is a more polar impurity, consistent with the low, wide melting range.',
            },
          ],
          record: 'In your own words: how do the two tests agree, and what would you tell the customer?',
          after: 'Two simple tests, one story. When independent tests agree, you can be confident.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences to the customer: your test results, what they mean, and what you suggest. Use numbers.',
          example: 'The powder melted at 113–119 °C against 122 °C expected, and TLC shows a second spot, so it is not pure. We suggest recrystallizing it and sending a retest.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next: you have a result and a recommendation. How do you tell a manager, in a page, so they can act? And how do you make a choice greener?' },
    ],
    recap: [
      'A pure compound melts sharply near its literature value; an impure one melts lower and over a wider range.',
      'TLC separates a mixture; Rf is spot distance over solvent distance, and polar compounds travel less on silica.',
      'A certificate of analysis lists each test with its specification and result; a result outside the spec fails.',
      'Report out-of-spec results exactly as measured. Never round up, adjust or retest until you like the answer.',
    ],
    words: [
      { term: 'melting range', means: 'the temperatures from the first drop of liquid to a fully clear liquid' },
      { term: 'TLC', means: 'thin-layer chromatography: a solvent climbing a coated plate to separate compounds' },
      { term: 'Rf', means: 'the distance a spot moved divided by the distance the solvent moved' },
      { term: 'assay', means: 'a test that measures how much of a compound a sample contains' },
      { term: 'specification', means: 'the range of a result that a buyer or standard accepts' },
      { term: 'recrystallization', means: 'dissolving a solid hot and cooling it so purer crystals form' },
    ],
    homework: {
      deed: 'Separate marker ink by paper chromatography and calculate Rf values',
      how: '1. Use a coffee filter cut into a strip about 2 cm wide, and a black water-based (washable) marker.\n2. Draw a pencil line 2 cm from the bottom and put a dot of marker on it.\n3. Stand the strip in about 1 cm of plain water in a glass so the water touches the strip below the dot, not the dot itself.\n4. When the water has climbed near the top, take it out and mark the water front with pencil.\n5. Measure from the pencil line to the middle of each color band and to the water front, and calculate each Rf.\n6. Repeat with a second brand and compare. Photograph both strips with your numbers as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chem201-12',
    title: 'Reports, greener choices and waste',
    minutes: 13,
    goals: [
      'Say what green chemistry asks of a choice, and calculate an E-factor',
      'Compare a hazardous solvent with a better one, including layer order',
      'Write a short, honest recommendation to a manager',
    ],
    steps: [
      {
        say: 'Case: your team washes a product with dichloromethane, DCM. Your manager writes, "Can we swap it for something safer? Keep it short."',
        board: {
          title: 'CHEM 201 · Lesson 12: Reports and greener choices',
          lines: [
            'A manager’s question, answered in a short email',
            'Green chemistry: fewer hazards, less waste',
            'E-factor: how much waste per kilogram of product',
            'Waste streams and how they are kept apart',
          ],
        },
      },
      {
        say: 'Green chemistry is a real field, set out in twelve principles in 1998. You do not need all twelve. A few guide most daily choices.',
        board: {
          title: 'Green chemistry: a few of the twelve',
          lines: [
            'Prevent waste rather than clean it up',
            'Use safer solvents and reagents',
            'Use less energy; run at room temperature if you can',
            'Choose renewable starting materials when you can',
          ],
        },
      },
      { say: 'DCM boils at 40 °C, does not burn, and is a health concern, so it is tightly regulated. It is also halogenated waste, which costs more to dispose of.' },
      { say: 'A common replacement for a wash is ethyl acetate. It is much less toxic, but flammable, with a flash point near −4 °C. Ignition rules still apply.' },
      { say: 'Another option is 2-methyltetrahydrofuran, made from plant waste. Real choices weigh hazard, source, cost and whether the process still works.' },
      {
        check: {
          ask: 'You swap DCM for ethyl acetate in a water wash. Where does the organic layer sit?',
          replies: ['At the bottom, like DCM', 'At the same height as water', 'On top, because ethyl acetate is less dense than water', 'It cannot be predicted'],
          right: 2,
          why: 'DCM is denser than water, so it sinks. Ethyl acetate is lighter than water, so it floats. The layers flip, which is the sort of detail that causes a lost batch.',
        },
      },
      { say: 'A swap is never free. Your product may dissolve differently, and the boiling point changes how you evaporate it. So you test small first.' },
      {
        say: 'To compare processes, chemists use a number called the E-factor: the mass of waste for each unit mass of product. Lower is better.',
        board: {
          title: 'E-factor',
          lines: [
            'E = (total mass in − mass of product) ÷ mass of product',
            'Waste counts: solvents, spent reagents, by-products',
            'Water is often left out of the count, so say if you did',
            'Lower is better; compare two routes, not two products',
          ],
        },
      },
      {
        solve: {
          title: 'Find the E-factor',
          prompt: 'A step uses 120 g of materials in total, solvents and reagents included, and gives 20 g of product. Using E = (total in − product) ÷ product, what is the E-factor?',
          answer: 5,
          hints: [
            'Waste is everything that went in and did not end up as product.',
            '(120 − 20) ÷ 20 = ?',
          ],
          solution: 'Waste = 120 − 20 = 100 g. E = 100 ÷ 20 = 5. Five grams of waste for each gram of product. A greener route that cut the solvent in half would lower it.',
          after: 'The number is only useful when you compare two routes on the same basis.',
        },
      },
      { say: 'Waste has rules. Halogenated solvents like DCM go in their own container, apart from acetone and ethyl acetate. Never mix them.' },
      { say: 'Label every container with its contents, keep it closed, and move it to the waste area on schedule. Nothing goes down a drain unless site rules allow.' },
      {
        check: {
          ask: 'Where does used ethyl acetate go?',
          replies: ['Down the sink with plenty of water', 'The non-halogenated organic waste container', 'The halogenated waste container', 'The ordinary trash'],
          right: 1,
          why: 'Ethyl acetate has no halogen, so it goes with other non-halogenated organic solvents. Putting it with halogenated waste raises disposal cost and breaks the labeling rule.',
        },
      },
      {
        say: 'Now the email itself. A manager reads it between meetings. Put the answer first, then one reason, one catch, and the next step.',
        board: {
          title: 'A short email to a manager',
          lines: [
            'Line 1: the answer (yes, with one condition)',
            'Line 2: the reason (hazard, waste or cost)',
            'Line 3: the catch (flammable, layers flip)',
            'Line 4: the next step and when',
          ],
        },
      },
      { say: 'Use numbers and units. Do not just write safer: say what is safer, such as toxicity or disposal. And never call anything completely safe.' },
      {
        code: {
          title: 'Recommend the swap',
          kind: 'write',
          prompt: 'Write a short email to your manager recommending ethyl acetate in place of dichloromethane in a water wash. Give the answer first, one reason, one catch, and a next step.',
          starter: 'Hi, I think we should change the solvent. Thanks.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: '4 to 9 sentences', sentences: [4, 9] },
            { name: 'Names ethyl acetate', uses: 'ethyl acetate', flags: 'i' },
            { name: 'Names dichloromethane or DCM', uses: 'dichloromethane|DCM', flags: 'i' },
            { name: 'Gives a catch (flammable, layers or flash point)', uses: 'flammab|layer|flash point', flags: 'i' },
            { name: 'Gives a next step', uses: 'next|trial|test|try', flags: 'i' },
            { name: 'Does not call anything completely safe', lacks: 'completely safe|totally safe|perfectly safe|100% safe', flags: 'i' },
          ],
          hints: [
            'Start with the answer: yes, we can replace dichloromethane with ethyl acetate for the water wash, if we test a small batch first.',
            'Give one reason (less toxic, no halogenated waste) and one catch (it is flammable, and the organic layer will be on top).',
            'End with a next step and a time, such as running a 5 g trial this week.',
          ],
          solution: 'Hi Dana, yes, we can replace dichloromethane with ethyl acetate in the water wash, as long as we test it first. Ethyl acetate is much less toxic, and it goes into non-halogenated waste, which is cheaper to dispose of. The catch is that it is flammable, with a flash point near −4 °C, so the hood rules still apply, and it is lighter than water, so the organic layer will be on top instead of on the bottom. My next step is a 5 g trial this week to check that our product dissolves and the yield holds. I will send you the numbers on Friday.',
          review: 'The professor looks for the answer first, one reason with a hazard or waste fact, one honest catch, a concrete next step with a time, and no claim that anything is completely safe.',
          after: 'That is a real kind of writing: short, factual and ready to act on. Managers keep people who write it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is an E-factor, and why would a manager care about it?',
          example: 'It is grams of waste per gram of product. A lower number means less waste to buy, handle and dispose of, so it saves money as well as the planet.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is unit 3. Unit 4 is yours: one project, four sittings, something you will keep and can show an employer.' },
    ],
    recap: [
      'Green chemistry asks for less waste and safer solvents and reagents; weigh hazard, source, cost and whether the process still works.',
      'Swapping a solvent changes behavior: ethyl acetate floats on water where DCM sinks, and it is flammable.',
      'E-factor is waste mass divided by product mass; compare two routes on the same basis.',
      'Keep halogenated and non-halogenated waste apart, label every container, and write recommendations with the answer first.',
    ],
    words: [
      { term: 'green chemistry', means: 'designing reactions and products to cut waste and hazard' },
      { term: 'E-factor', means: 'mass of waste produced for each unit mass of product' },
      { term: 'halogenated waste', means: 'waste solvent that contains F, Cl, Br or I, kept in its own container' },
      { term: 'dichloromethane', means: 'DCM: a volatile chlorinated solvent that is regulated for its health risks' },
      { term: 'ethyl acetate', means: 'a flammable solvent, less toxic than DCM, lighter than water' },
    ],
    homework: {
      deed: 'Compare two products’ safety sheets and write a five-sentence recommendation',
      how: '1. Pick two household products that do the same job, such as two nail polish removers or two cleaners. Do not open, mix or use them for this.\n2. Find each product’s SDS online by searching its name plus "SDS".\n3. Make a small table with each one’s signal word, hazard statements, flash point and disposal note.\n4. Write a five-sentence recommendation to a friend: the answer first, one reason, one catch, a next step.\n5. Keep the table and your note as your proof.',
      link: 'https://pubchem.ncbi.nlm.nih.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chem201-13',
    title: 'Project: plan your molecule field guide',
    minutes: 12,
    goals: [
      'Choose eight organic molecules from your own home',
      'Decide what each page of the guide will record',
      'Set up a four-sitting plan with tools you already have',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, in four lessons, and you keep it. You will make a field guide to eight organic molecules found in your own home.',
        board: {
          title: 'CHEM 201 · Lesson 13: Plan the field guide',
          lines: [
            'The project: a field guide to molecules at home',
            'Pick eight with real, different structures',
            'Decide what every page records',
            'Four sittings: plan, do, check, finish',
          ],
        },
      },
      { say: 'A field guide is how scientists learn a place: look, name, note one feature. Yours is a place made of molecules: kitchen, bathroom, garage shelf.' },
      {
        say: 'You find them by reading labels. You never open, mix or taste anything for this. Reading is all it takes.',
        board: {
          title: 'Where to find molecules',
          lines: [
            'Vanillin: vanilla extract and imitation vanilla',
            'Limonene: citrus peel, many cleaners',
            'Menthol: lip balm and cough drops',
            'Ethanol: hand sanitizer; acetone or ethyl acetate: remover',
            'Caffeine: coffee and tea; eugenol: cloves',
          ],
        },
      },
      { say: 'Safety first. Never mix household products. Bleach with ammonia or with acid cleaners gives off toxic gas. This guide is reading, not experimenting.' },
      {
        say: 'Choose with a purpose. You need variety: rings, double bonds, an alcohol, a carbonyl, at least two molecules with a stereocenter.',
        board: {
          title: 'Picking your eight',
          lines: [
            'At least 3 different functional groups across the eight',
            'One with a ring, one with a C=C',
            'At least 2 with a stereocenter',
            'A PubChem page exists for each (search the name)',
            'Write where in your home you found each one',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best pick for your field guide?',
          replies: ['Table salt, NaCl', 'Water, H₂O', 'Menthol from a lip balm or cough drop', 'An iron nail'],
          right: 2,
          why: 'Menthol is organic and varied: a ring, an alcohol group and three stereocenters. Salt, water and iron are not organic molecules with carbon structures to draw.',
        },
      },
      {
        say: 'Each molecule gets one page with the same five lines. The same pattern on every page is what makes a guide easy to use.',
        board: {
          title: 'The page for each molecule',
          lines: [
            'Common and IUPAC name; where you found it at home',
            'Formula, molar mass and degrees of unsaturation',
            'Bond-line drawing with the groups circled',
            'Stereocenters, with R or S where it has them',
            'One predicted property and the reason for it',
          ],
        },
      },
      { say: 'Here is a model page. Menthol is C₁₀H₂₀O. Its one degree of unsaturation is its ring. It has an alcohol group and three stereocenters.' },
      { say: 'Three stereocenters means up to eight stereoisomers. The one in peppermint is (1R,2S,5R). It melts near 42 °C and boils near 212 °C.' },
      { say: 'Prediction for the page: it dissolves poorly in water, because ten carbons outweigh one –OH. That is the form your own predictions should take.' },
      {
        check: {
          ask: 'Which prediction for menthol in water is best reasoned?',
          replies: ['Very soluble, because it has an –OH', 'Poorly soluble: ten carbons outweigh one –OH', 'It reacts violently with water', 'Insoluble because it is ionic'],
          right: 1,
          why: 'An –OH helps, but a ten-carbon hydrocarbon body dominates. Menthol is only slightly soluble in water. It has no ionic character, and it does not react with water.',
        },
      },
      { say: 'Your tools are free. PubChem gives formula, mass, structure and IUPAC name. MolView draws. Pencil and paper are best: drawing builds skill.' },
      {
        solve: {
          title: 'Fill in a page: vanillin',
          prompt: 'Vanillin, the main flavor of vanilla, is C₈H₈O₃. Use `DoU = (2C + 2 + N − H − X) ÷ 2`. How many degrees of unsaturation does it have?',
          answer: 5,
          hints: [
            'C = 8, H = 8, no N or halogen. Oxygen is not in the formula.',
            '(16 + 2 − 8) ÷ 2 = ?',
          ],
          solution: '(2 × 8 + 2 − 8) ÷ 2 = 10 ÷ 2 = 5. Vanillin has a benzene ring (4: one ring and three double bonds) and one C=O: 5 in all.',
          after: 'That one line, formula to DoU, is on every page you will make.',
        },
      },
      {
        lab: {
          title: 'Sort the shelf of models',
          at: 0,
          intro: 'Come to the demonstration table. There is a shelf of molecule models. Try sorting them the way your guide will.',
          steps: [
            {
              do: 'Pick up the vanillin model',
              see: 'A six-membered ring with three double bonds, an –OH and an –OCH₃ on it, and a –CHO. Three different groups on one small molecule.',
            },
            {
              do: 'Pick up limonene',
              ask: 'Which groups does limonene have?',
              replies: ['An alkene (two C=C) and a ring', 'An alcohol and an ether', 'A ketone and an amine'],
              right: 0,
              why: 'Limonene, C₁₀H₁₆, has one ring and two C=C: a DoU of 3. It has no oxygen at all.',
            },
            {
              do: 'Pick up ethanol and menthol, and sort by –OH',
              ask: 'You sort the models by one rule: has an –OH. Which group goes together?',
              replies: ['Limonene and acetone', 'Menthol and limonene', 'Ethanol, menthol and vanillin'],
              right: 2,
              why: 'Ethanol and menthol have an alcohol –OH, and vanillin has one on its ring. Limonene and acetone have none.',
            },
          ],
          record: 'In your own words: which three functional groups would you most like to have in your guide, and why?',
          after: 'Sorting by group is exactly what your guide does for the whole house.',
        },
      },
      {
        say: 'Two traps. Do not choose eight that look alike, and do not choose molecules with no PubChem page. Both make later sittings painful.',
      },
      {
        note: {
          prompt: 'Write the eight molecules you plan to include, and where in your home you will find each one.',
          example: 'Menthol: lip balm. Limonene: orange peel. Ethanol: hand sanitizer. Vanillin: vanilla extract. Caffeine: tea. Eugenol: clove oil. Lactic acid: yogurt label. Capsaicin: hot sauce.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next sitting you draw, count and label them all. Bring your list. Four sittings, one page each, and then you have a guide.' },
    ],
    recap: [
      'The project is a field guide to eight organic molecules found at home, found by reading labels only.',
      'Pick for variety: several functional groups, a ring, a C=C, and at least two stereocenters.',
      'Every page records the names, formula and DoU, a drawing with groups circled, stereocenters, and one reasoned prediction.',
      'Use free tools: PubChem to look up, MolView or pencil to draw. Never mix or test household chemicals.',
    ],
    words: [
      { term: 'field guide', means: 'a book of pages with the same layout that helps you recognize things in the real world' },
      { term: 'PubChem', means: 'a free database of molecules from the U.S. National Institutes of Health' },
      { term: 'IUPAC name', means: 'the systematic name every chemist can draw the molecule from' },
      { term: 'molar mass', means: 'the mass in grams of one mole of a compound, in g/mol' },
      { term: 'predicted property', means: 'a behavior such as water solubility reasoned from a molecule’s groups' },
    ],
    homework: {
      deed: 'Choose eight molecules from home and start the field-guide table',
      how: '1. Walk through your kitchen, bathroom and one shelf elsewhere, reading labels only. Do not open or mix anything.\n2. Choose eight molecules following the lesson’s rules: variety of groups, one ring, one C=C, at least two with a stereocenter.\n3. For each, search its name on PubChem and note the formula, molar mass and the page address.\n4. Make a table (paper or spreadsheet) with columns: name, where found, formula, molar mass, PubChem link.\n5. Keep the table as your proof.',
      link: 'https://pubchem.ncbi.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chem201-14',
    title: 'Project: draw, count and label every page',
    minutes: 13,
    goals: [
      'Draw a molecule from its PubChem picture in your own hand',
      'Work out its formula, mass and degrees of unsaturation',
      'Find and label stereocenters, including in a ring',
    ],
    steps: [
      {
        say: 'This is the sitting where the guide gets made. For each molecule you will draw, count, name groups, find stereocenters and predict a property.',
        board: {
          title: 'CHEM 201 · Lesson 14: Do the pages',
          lines: [
            'Draw it yourself in bond-line form',
            'Count C and H; get formula, mass and DoU',
            'Circle groups; mark stereocenters',
            'Cross-check with PubChem',
          ],
        },
      },
      { say: 'Draw first, look second. Copy the PubChem picture by hand, not on a screen. Copying with your own hand is what makes it stick.' },
      {
        say: 'A worked page: limonene, the smell of orange peel. Draw a ring with one C=C, a methyl on that ring, and an isopropenyl group on the far side.',
        board: {
          title: 'Limonene: a worked page',
          lines: [
            'C₁₀H₁₆, 136.23 g/mol; DoU = (20 + 2 − 16) ÷ 2 = 3',
            'One ring + two C=C = 3, which matches',
            'Groups: two alkenes, one in the ring, one in the side chain',
            'Stereocenter at C4 (the ring carbon with the side chain)',
            'Orange peel is (4R); the mirror form smells of pine',
          ],
        },
      },
      { say: 'Why is C4 a stereocenter? Its two ring paths differ: one leads to the double bond, the other does not. So all four groups on it are different.' },
      { say: 'The ring carbon with the methyl sits in the C=C, flat with only three attachments, so it is not a center. Only C4 is. One star on the page.' },
      { say: 'Priority at C4: the isopropenyl group first, then the ring arm toward the double bond, then the other ring arm, then hydrogen.' },
      { say: 'Trace that order with H pointing away and see if you get R. Then check PubChem’s (4R). If you disagree, use the flip rule before blaming the page.' },
      {
        say: 'Always check the formula against the DoU. A drawing with one ring and two C=C must have a DoU of 3. If you count 2 or 4, a bond is missing or extra.',
      },
      { say: 'Do the arithmetic from your own count of carbons and hydrogens first. Only then open PubChem and compare. If they match, you counted right.' },
      {
        check: {
          ask: 'You draw menthol as a ring with an –OH, and count 18 hydrogens. PubChem says C₁₀H₂₀O. What most likely happened?',
          replies: ['PubChem is wrong', 'You dropped hydrogens: recount the missing bonds on each carbon', 'Menthol contains a C=C', 'The hydrogen count does not matter'],
          right: 1,
          why: 'Two missing hydrogens usually means a carbon in your drawing has too few bonds. Recount each carbon to four bonds, ring carbons included.',
        },
      },
      {
        say: 'Stereocenters in rings are where people stumble. In a ring, count the two ways round the ring as different groups, if they lead somewhere different.',
        board: {
          title: 'Stereocenters in rings',
          lines: [
            'Four different groups, counting each ring path separately',
            'Menthol: C1, C2 and C5 each qualify',
            'A ring carbon with two H, or two identical paths: no',
            'Check the second path by walking round to the same spot',
          ],
        },
      },
      {
        solve: {
          title: 'Molar mass of vanillin',
          prompt: 'Vanillin is C₈H₈O₃. Use C = 12.011, H = 1.008, O = 15.999 g/mol. What is its molar mass, in g/mol?',
          answer: 152.15,
          tolerance: 0.2,
          unit: 'g/mol',
          hints: [
            'Multiply each atom’s mass by how many there are: 8 C, 8 H, 3 O.',
            '96.09 + 8.06 + 48.00 = ?',
          ],
          solution: '8 × 12.011 = 96.088. 8 × 1.008 = 8.064. 3 × 15.999 = 47.997. Total 152.149, or 152.15 g/mol. PubChem lists 152.15 for vanillin.',
          after: 'If your number and PubChem’s differ by more than a rounding, recount the atoms.',
        },
      },
      {
        say: 'Each page ends with one predicted property and a reason. Use the groups. A good reason is one sentence long and says because.',
        board: {
          title: 'A good prediction',
          lines: [
            'Name the property: water solubility, boiling point...',
            'Name the group that decides it',
            'Say which way: higher or lower, more or less',
            'Write the reason in one sentence with because',
          ],
        },
      },
      {
        check: {
          ask: 'Why does ethanol mix with water but limonene does not?',
          replies: ['Ethanol’s O–H bonds hydrogen to water, while limonene is a hydrocarbon with no such group', 'Limonene is heavier', 'Ethanol is ionic', 'Limonene has a double bond'],
          right: 0,
          why: 'Ethanol’s –OH makes hydrogen bonds with water. Limonene has only C and H, so it clings to itself and floats on water in its own layer.',
        },
      },
      {
        check: {
          ask: 'You count caffeine, C₈H₁₀N₄O₂, as DoU 6, but your drawing shows only 5 rings and π bonds. What do you do?',
          replies: ['Change the formula to match the drawing', 'Trust the drawing: it looks right', 'Recount the rings and double bonds: one is missing', 'Delete caffeine'],
          right: 2,
          why: 'The formula is the measured fact, and the DoU follows from it. When your drawing does not match, recount rings and double bonds until it does.',
        },
      },
      {
        lab: {
          title: 'Testing a prediction',
          at: 0,
          intro: 'Come to the demonstration table. We test the predictions you will write: what mixes with water and what does not.',
          steps: [
            {
              do: 'Add ethanol to water',
              see: 'The two mix completely into one clear liquid. Ethanol’s –OH forms hydrogen bonds with water.',
            },
            {
              do: 'Add limonene (orange oil) to water',
              see: 'It floats in a separate layer on top. It has no group that can bond to water, and it is less dense.',
            },
            {
              do: 'Drop in a crystal of menthol',
              see: 'Almost all of it stays solid, with only a trace dissolving. You can smell mint above the glass.',
            },
            {
              do: 'Predict vanillin',
              ask: 'Vanillin has an –OH, an –OCH₃ and a C=O on a ring. Where would you put it?',
              replies: ['Fully mixing with water, like ethanol', 'Slightly soluble in water, more soluble in ethanol', 'Insoluble in everything'],
              right: 1,
              why: 'Its polar groups help, but the ring and carbons hold it back. Vanillin dissolves only slightly in water and well in ethanol.',
            },
          ],
          record: 'In your own words: which group decided each result, and how?',
          after: 'Each prediction in your guide should be a sentence like those: group, direction, because.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether a ring carbon is a stereocenter?',
          look: ['four different', 'ring', 'path', 'groups'],
          model: 'A ring carbon is a stereocenter when its four attachments are all different, counting the two ways round the ring as separate groups if they lead to different places. Two H, or two identical paths, rule it out.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Do not rush all eight in one go. One at a time, pencil first, about ten minutes a page.' },
      { say: 'Expect mistakes in this draft. That is fine. Next sitting we hunt for the errors every first draft has, and fix them.' },
    ],
    recap: [
      'Draw each molecule by hand from the PubChem picture, then count C and H to get formula, mass and DoU.',
      'DoU must equal the rings plus π bonds in your drawing; if not, recount before you go on.',
      'A ring carbon is a stereocenter when its four groups differ, counting the two ring paths separately.',
      'Each prediction names the property, the deciding group, the direction and a reason with because.',
    ],
    words: [
      { term: 'ring path', means: 'one of the two ways round a ring from a given carbon, which may lead somewhere different' },
      { term: 'molar mass check', means: 'comparing your own sum of atom masses with the figure PubChem gives' },
      { term: 'miscible', means: 'able to mix completely, like ethanol and water' },
      { term: 'hydrogen bond', means: 'an attraction between an O–H or N–H and a lone pair on a nearby O or N' },
    ],
    homework: {
      deed: 'Draw and analyze your eight molecules: formula, DoU, groups, stereocenters',
      how: '1. For each of your eight molecules, copy the PubChem structure by hand as a bond-line drawing.\n2. Count carbons and hydrogens yourself, and write the formula and molar mass.\n3. Compute the DoU from the formula and check it equals the rings plus π bonds in your drawing.\n4. Circle every functional group and name it; mark each stereocenter with a star.\n5. Write one predicted property with its reason, in a sentence with because.\n6. Keep your eight pages as your proof, even where something is still wrong. Lesson 15 fixes them.',
      link: 'https://pubchem.ncbi.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chem201-15',
    title: 'Project: check it and improve it',
    minutes: 12,
    goals: [
      'Run four checks on every page and find the usual errors',
      'Recheck an R or S label when it disagrees with a reference',
      'Get an outside reader to test whether the guide is clear',
    ],
    steps: [
      {
        say: 'Every first draft has errors. Checking is not an insult to your work. It is the part of the work that makes it worth trusting.',
        board: {
          title: 'CHEM 201 · Lesson 15: Check it',
          lines: [
            'Four checks on every page',
            'Hunt for the usual mistakes',
            'Let someone else read it',
            'Fix, and log what you fixed',
          ],
        },
      },
      {
        say: 'Four checks. They take about five minutes a page, and they catch nearly everything.',
        board: {
          title: 'The four checks',
          lines: [
            '1. Formula and molar mass match PubChem',
            '2. DoU equals the rings plus π bonds drawn',
            '3. Every carbon has four bonds; stereocenters rechecked',
            '4. Every claim has a because',
          ],
        },
      },
      { say: 'Here is a student’s menthol page. Formula C₁₀H₁₈O. DoU 2, one ring and one C=C. One stereocenter. Dissolves freely in water because of its –OH.' },
      { say: 'Before I tell you, find the faults yourself. There are four. Use the four checks. Pause here if you like and write them down.' },
      {
        say: 'The four faults: the formula should end in H₂₀; the DoU is 1 (a ring, no C=C); there are three stereocenters; and the claim ignores ten carbons.',
        board: {
          title: 'A student’s page, corrected',
          lines: [
            'Formula: C₁₀H₂₀O, not C₁₀H₁₈O',
            'DoU: 1, because there is a ring and no C=C',
            'Stereocenters: 3 (C1, C2, C5), not 1',
            'Water: only slightly soluble, since ten carbons outweigh –OH',
          ],
        },
      },
      {
        solve: {
          title: 'What does the student’s formula say?',
          prompt: 'The student wrote menthol as C₁₀H₁₈O. Use `DoU = (2C + 2 + N − H − X) ÷ 2`. What DoU does that formula give?',
          answer: 2,
          hints: [
            'C = 10, H = 18, no N or halogen.',
            '(20 + 2 − 18) ÷ 2 = ?',
          ],
          solution: '(2 × 10 + 2 − 18) ÷ 2 = 4 ÷ 2 = 2. The drawing has only one ring and no double bond, so DoU 1. The formula and the drawing disagree, which is the signal to recount hydrogens.',
          after: 'That mismatch is how a good checker catches an error without looking anything up.',
        },
      },
      {
        check: {
          ask: 'A page shows DoU 2 for a molecule drawn with one ring and no double bonds. What does that tell you?',
          replies: ['The drawing is fine', 'The formula and drawing disagree: recount', 'The molecule has a triple bond', 'PubChem is wrong'],
          right: 1,
          why: 'DoU counts rings plus π bonds. If the number does not match what you drew, one of them is wrong, and a recount will say which.',
        },
      },
      { say: 'Read your drawing against the checks slowly, with a pencil tip on each carbon. Most slips are found by touching each atom, not by glancing.' },
      { say: 'A second source matters too. Two independent sources that agree beat one. Compare PubChem with a maker’s SDS or a textbook table.' },
      {
        say: 'Stereo labels need care. If your R or S differs from PubChem’s, do not just flip yours. Recheck the priorities, then whether H points away.',
      },
      {
        check: {
          ask: 'You assign R, but PubChem’s name says S. What should you do first?',
          replies: ['Trust PubChem without looking', 'Change PubChem’s page', 'Recheck priorities and whether H points away, and fix whichever step slipped', 'Flip a coin'],
          right: 2,
          why: 'The label comes from two steps: the ranking and the view. A mismatch means one slipped. Find which, so you do not repeat it on the next molecule.',
        },
      },
      {
        lab: {
          title: 'Error hunt',
          at: 0,
          intro: 'Come to the demonstration table. Amara left three labeled models with a mistake each. Find them the way you will check your own pages.',
          steps: [
            {
              do: 'Look at the model labeled ethanol, CH₃CH₂OH',
              ask: 'The model’s formula reads C₂H₄O, but ethanol is C₂H₆O. What is missing?',
              replies: ['Two hydrogens', 'The oxygen', 'A carbon'],
              right: 0,
              why: 'C₂H₆O minus C₂H₄O leaves 2 H. Two carbon bonds were left empty, so two hydrogens were never added to the model.',
            },
            {
              do: 'Look at the model labeled "no stereocenter"',
              see: 'It is 2-butanol. C2 holds H, OH, CH₃ and CH₂CH₃, four different groups. The label is wrong, since 2-butanol has one stereocenter.',
            },
            {
              do: 'Check a model tagged R',
              ask: 'Priorities 1 → 2 → 3 run clockwise, but H points toward you. The tag says R. What is correct?',
              replies: ['R is right', 'S', 'It cannot be told'],
              right: 1,
              why: 'With the lowest group toward you, the view is reversed. Clockwise as seen means S in truth. The tag should be flipped.',
            },
          ],
          record: 'In your own words: which of the three errors would you be most likely to make, and what check catches it?',
          after: 'None of those errors needed a reference book. A calm second look found each one.',
        },
      },
      {
        say: 'Then hand the guide to someone who has never studied chemistry. Can they find the –OH on your menthol page? If not, your labeling is unclear.',
        board: {
          title: 'The outside reader',
          lines: [
            'Pick a friend or family member with no chemistry',
            'Do not explain: let them read it cold',
            'Ask: where is the group? What is this molecule for?',
            'Fix whatever they could not find',
          ],
        },
      },
      { say: 'Fix the page in a different color, so you can see what changed. A corrected draft with its marks showing is better evidence than a clean page.' },
      { say: 'Log your fixes on a separate page: what was wrong, and what you changed. That log is what you can talk about later. It shows you check your own work.' },
      {
        note: {
          prompt: 'Write the three checks you will run on every page from now on, in your own words, and which error you made most.',
          example: 'Recount H and compare with PubChem. Check DoU against the drawing. Recheck every star in rings. I forgot ring paths most.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next sitting is the last: put it all on one page, and learn how to say what you did to an employer or a teacher.' },
    ],
    recap: [
      'Run four checks on every page: formula and mass, DoU against the drawing, bond counts and stereocenters, and a reason for every claim.',
      'A DoU that disagrees with your drawing means a recount, not a guess.',
      'If your R or S disagrees with a source, recheck the priorities and the view before changing anything.',
      'Have a non-chemist read the guide cold, fix what they could not find, and log every correction.',
    ],
    words: [
      { term: 'cross-check', means: 'comparing two independent sources and trusting a fact more when both agree' },
      { term: 'error log', means: 'a page listing each mistake found and how it was fixed' },
      { term: 'cold read', means: 'having someone read your work without any explanation from you' },
      { term: 'recount', means: 'going back to counting atoms or bonds from scratch to find a slip' },
    ],
    homework: {
      deed: 'Run four checks on every page and have someone read your guide',
      how: '1. For each of your eight pages, check the formula and molar mass against PubChem.\n2. Check that the DoU matches the rings plus π bonds you drew, and that every carbon has four bonds.\n3. Re-do every R or S label slowly, and compare with PubChem’s stereo name. Find any slip.\n4. Hand the pages to a friend or family member with no chemistry and ask them to find the main functional group on two pages.\n5. Write an error log: what was wrong, what you changed. Keep it with your corrected pages as your proof.',
      link: 'https://pubchem.ncbi.nlm.nih.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chem201-16',
    title: 'Project: finish, show and name it',
    minutes: 12,
    goals: [
      'Put the field guide on one clear page and credit your sources',
      'Explain your best molecule in sixty seconds to a non-chemist',
      'Describe the project on a résumé and say what to learn next',
    ],
    steps: [
      {
        say: 'You have eight checked pages. Today you finish: one clean guide, a way to say it out loud, and a line for your résumé or portfolio.',
        board: {
          title: 'CHEM 201 · Lesson 16: Finish and show',
          lines: [
            'The guide on one clear page',
            'A 60-second talk for a non-chemist',
            'The résumé line and the interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'Chemists are judged on clarity as much as on correctness. A page that is read beats a perfect one that is not.' },
      {
        say: 'A one-page layout puts the table first. The reader should see all eight molecules in ten seconds.',
        board: {
          title: 'A one-page layout',
          lines: [
            'Title, your name and the date',
            'Table of eight: name, formula, where found',
            'A bond-line drawing for each, groups circled',
            'One surprising fact, e.g. mirror forms smell different',
            'Sources: PubChem pages and any SDS',
          ],
        },
      },
      { say: 'The surprising fact does the most work. Carvone’s mirror forms smell of spearmint and caraway. Limonene’s smell of orange and pine.' },
      { say: 'Credit your sources on the page: list the PubChem pages you used. Never present a database drawing as your own. Your checks are your work.' },
      {
        check: {
          ask: 'Where should the guide say it used PubChem and any safety sheets?',
          replies: ['Nowhere: it is common knowledge', 'Only if someone asks', 'On the page, in a sources line', 'Only on the résumé'],
          right: 2,
          why: 'A sources line lets any reader check your facts, and it is basic honesty. A guide that hides its sources is not trusted.',
        },
      },
      {
        say: 'Now say it out loud. A sixty-second talk has one aim: leave a non-chemist knowing one real thing about a molecule they have at home.',
        board: {
          title: 'A 60-second talk',
          lines: [
            'Open with a molecule they know: menthol, vanilla',
            'Show the drawing; point at the group that matters',
            'Say what that group does, in plain words',
            'Close with what you would study next',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening works best for a non-chemist?',
          replies: ['Today I will cover IUPAC nomenclature', 'Menthol is why cough drops feel cool: let me show you the one group responsible', 'I will read the table aloud', 'Sorry, this is not very good'],
          right: 1,
          why: 'Start from something they know, then point to one group. Jargon and apologies lose people. Nobody needs to hear the table read out.',
        },
      },
      {
        code: {
          title: 'Write your talk’s opening',
          kind: 'write',
          prompt: 'Write the opening of a 60-second talk about one molecule from your guide, for a friend who has never studied chemistry. Name the molecule, one group in it, and what that group does.',
          starter: 'Menthol is a molecule in cough drops.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: '4 to 9 sentences', sentences: [4, 9] },
            { name: 'Names a group or structure feature', uses: 'alcohol|alkene|ether|ring|stereocenter|group|–OH|double bond', flags: 'i' },
            { name: 'Gives a reason with because', uses: 'because', flags: 'i' },
            { name: 'Speaks to the listener with you or your', uses: '\\byou\\b|\\byour\\b', flags: 'i' },
          ],
          hints: [
            'Open with where the listener meets the molecule: a cough drop, an orange, a bottle of vanilla.',
            'Point at one group and say what it does in plain words, like an –OH that lets menthol hold on to water a little.',
            'Add one reason with because, and finish by saying what you would like to learn next.',
          ],
          solution: 'Think of the last cough drop you had. The cool feeling comes from a molecule called menthol, and you can find it in your lip balm too. Look at its drawing: a six-sided ring with an –OH group on it. That alcohol group is the part that lets it stick a little to water, but the ten carbons mean it still barely dissolves, because most of the molecule is oily. It also has three stereocenters, so there are eight different mirror and non-mirror forms, and the natural mint form is the one that feels coolest. Next, I want to learn how chemists tell those forms apart.',
          review: 'The professor looks for a molecule the listener knows, one named group with a plain statement of what it does, a reason with because, speaking to the listener, and a clear closing.',
          after: 'Say it aloud twice. If any sentence is hard to say, shorten it.',
        },
      },
      {
        say: 'The résumé line. Name the project, use a verb, and add true numbers from your own work. Never invent a number.',
        board: {
          title: 'On a résumé or portfolio',
          lines: [
            'Project name and year: Organic Chemistry Field Guide',
            'Skills: drawing, IUPAC naming, stereochemistry',
            'Tools: PubChem, MolView, reading safety data sheets',
            'Use your own true numbers; never invent them',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is best?',
          replies: ['Did a chemistry project', 'Drew eight household compounds; checked formulas on PubChem; labeled stereocenters', 'Worked hard on organic chemistry', 'Knows all of organic chemistry'],
          right: 1,
          why: 'It uses action verbs, says what was done, and shows checking. The others are vague or claim far more than anyone can honestly say.',
        },
      },
      { say: 'In an interview you may be asked about a weakness. Say it truthfully with a plan: I do not yet know spectroscopy, and I plan to take it next.' },
      { say: 'If asked about an error, tell what you caught and how you fixed it. Your error log is proof of care. Employers hire people who check their own work.' },
      { say: 'What next? CHEM 202 adds carbonyls, aromatic rings and spectroscopy, so you can identify an unknown, not only predict. CHEM 302 teaches measuring.' },
      { say: 'Beyond class: a campus lab safety course, a volunteer or assistant role in a teaching lab, and a conversation with someone who does the work you like.' },
      {
        note: {
          prompt: 'Write the one next skill or course you will take, and the first step you will do this month.',
          example: 'Take CHEM 202 for spectroscopy. This month: finish unit 1 of CHEM 202 and email the teaching-lab coordinator about volunteering.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is Organic Chemistry I, with something real to show. Goggles on for the next class: the carbonyl and the ring that breaks every rule.' },
    ],
    recap: [
      'Put the guide on one page, with the table first, a drawing per molecule, one surprising fact, and a sources line.',
      'A 60-second talk starts with a molecule the listener knows, points at one group, and says what it does in plain words.',
      'A résumé bullet uses a verb and your own true numbers; an interview answer about a weakness or error is honest, with a plan.',
      'Next steps: CHEM 202 for spectroscopy, a lab safety course, and a volunteer role in a teaching lab.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'sources line', means: 'a line on a page crediting where its facts came from' },
      { term: 'résumé bullet', means: 'one short line that starts with a verb and says what you did and with what result' },
      { term: 'spectroscopy', means: 'using light and other radiation to identify a molecule, taught in CHEM 202' },
    ],
    homework: {
      deed: 'Finish the field guide, show it to one person, and write your résumé line',
      how: '1. Put your eight corrected pages onto one sheet or a two-sided page, with the table first and a sources line at the bottom.\n2. Add one surprising fact about a molecule, such as mirror forms that smell different.\n3. Practice your 60-second talk twice out loud. Then give it to one real person and ask which part was unclear.\n4. Write one résumé bullet with your own real numbers and one sentence about what you will learn next.\n5. Keep the finished guide, the bullet and the name of the person you showed it to as your proof.',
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
  {
    ask: 'What is the IUPAC name of (CH₃)₂CH–CH(CH₃)–CH₂CH₃?',
    replies: ['3,4-dimethylpentane', '2-ethyl-3-methylbutane', '2,3-dimethylpentane', '2,3-dimethylhexane'],
    right: 2,
    why: 'The longest chain is five carbons, so pentane. Numbering from the end nearest the first branch puts the methyls on 2 and 3. 2-ethyl-3-methylbutane picks a shorter chain.',
  },
  {
    ask: 'A molecule has three stereocenters, all different, and no symmetry. At most how many stereoisomers does it have?',
    replies: ['8', '3', '6', '9'],
    right: 0,
    why: 'Each independent stereocenter doubles the count: 2 × 2 × 2 = 8. Symmetry could lower it, but here there is none.',
  },
  {
    ask: '1-chlorobutane is stirred with sodium iodide in acetone. What happens, and what helps it along?',
    replies: ['E2; the heat drives it', 'SN1; a carbocation forms', 'No reaction; iodide is too weak', 'SN2; sodium chloride is insoluble in acetone and drops out'],
    right: 3,
    why: 'A primary halide with a good nucleophile in a polar aprotic solvent goes SN2. NaCl does not dissolve in acetone, so it precipitates and pulls the reaction forward.',
  },
  {
    ask: 'tert-Butyl bromide is treated with sodium ethoxide in ethanol. What is the main product?',
    replies: ['tert-butyl ethyl ether by SN2', '2-methylpropene by E2', 'tert-butyl ethyl ether by SN1 only', 'No reaction'],
    right: 1,
    why: 'A tertiary halide with a strong base gives E2: the base removes an H as bromide leaves, making 2-methylpropene. SN2 cannot happen at such a crowded carbon.',
  },
  {
    ask: 'What is the product of 2-methylbut-2-ene with H₂ over Pd/C?',
    replies: ['2-methylbut-1-ene', '2-bromo-2-methylbutane', '2-methylbutane', '2-methylbutan-2-ol'],
    right: 2,
    why: 'Hydrogenation adds H to both carbons of the C=C and turns it into a single bond. The alkane 2-methylbutane forms. A bromine or an OH would need other reagents.',
  },
  {
    ask: 'A solvent’s safety sheet gives a flash point of −20 °C. What does that mean for working with it?',
    replies: ['It must be kept in a freezer', 'Its vapor can ignite at room temperature near a spark', 'It cannot burn at all', 'It is safe in any open container'],
    right: 1,
    why: 'The flash point is the lowest temperature at which vapor can ignite. At −20 °C it is far below room temperature, so any spark near an open container is a risk.',
  },
  {
    ask: 'A reaction uses 0.50 mol of A and 0.80 mol of B, which react 1 : 1 to make one product. Which is limiting, and how many moles of product at most?',
    replies: ['B is limiting; 0.80 mol', 'B is limiting; 0.50 mol', 'Both are limiting; 1.30 mol', 'A is limiting; 0.50 mol'],
    right: 3,
    why: 'A runs out first, after 0.50 mol, so A is limiting. The 1 : 1 ratio means at most 0.50 mol of product.',
  },
  {
    ask: 'A white solid should melt at 122 °C but melts at 114 to 119 °C. What is the best conclusion?',
    replies: ['It is pure, because it melted', 'It is probably impure, or a different compound', 'It is purer than the reference', 'The melting range tells you nothing'],
    right: 1,
    why: 'Impure samples melt lower and over a wider range. Here the sample is both. It could also be another compound entirely.',
  },
  {
    ask: 'You replace dichloromethane with ethyl acetate in a wash with water. What changes in how you separate the layers?',
    replies: ['Nothing changes', 'The organic layer is now at the bottom', 'The organic layer is now on top', 'The two liquids mix completely'],
    right: 2,
    why: 'Dichloromethane is denser than water and sinks. Ethyl acetate is lighter and floats on water, so the layers flip.',
  },
  {
    ask: 'Your field-guide drawing has six carbons, one oxygen, one ring and one C=C. Which formula should it match?',
    replies: ['C₆H₁₂O', 'C₆H₁₀O', 'C₆H₁₄O', 'C₆H₈O'],
    right: 1,
    why: 'Six carbons saturated would be C₆H₁₄. One ring and one C=C remove 2 H each, leaving C₆H₁₀O. Oxygen does not change the count.',
  },
];
