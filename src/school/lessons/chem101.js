// CHEM 101 — General Chemistry I. Professor Sigrid Lindqvist, the Crucible Room
// (the Hall of Natural Sciences). Atoms and the mole, the periodic table and
// electron structure, bonding and shape, and gases, solutions and the heat of
// reactions — the first term of general chemistry as it is taught today. Its
// stations: 0 the demonstration table (the flame tests), 1 the fume hood
// (Tobias: like dissolves like), 2 the balance table (Amara: the mass of a
// reaction, a hot pack and a cold pack). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'chem101-1',
    title: 'Atoms, the mole and chemical equations',
    minutes: 13,
    goals: [
      'Convert between grams and moles with a molar mass',
      'Balance a chemical equation without changing a formula',
      'Use a balanced equation to find how many grams a reaction makes',
    ],
    steps: [
      {
        say: "Welcome to the Crucible Room. I'm Professor Lindqvist. Goggles on — even on a day with no burner lit, they stay on.",
        board: {
          title: 'CHEM 101 · Lesson 1: Atoms, the mole, equations',
          lines: [
            'Atoms: what everything is made of',
            'The mole: how chemists count',
            'Equations: atoms rearranged, never lost',
            'Today: grams in, grams out',
          ],
        },
      },
      { say: 'I made flavors and perfumes for years. Every recipe was a chemical equation, and every batch started on a balance.' },
      {
        say: 'Start small. An atom is a tiny nucleus of protons and neutrons, with electrons moving around it.',
        board: {
          title: 'Inside an atom',
          lines: [
            'proton: charge +1, mass about 1 u (atomic mass unit)',
            'neutron: no charge, mass about 1 u, in the nucleus',
            'electron: charge −1, about 1/1836 the mass of a proton',
            'atomic number Z = number of protons = which element',
          ],
        },
      },
      { say: "The number of protons is the element's identity. Six protons is carbon, always. Add a proton and you have nitrogen." },
      { say: 'Neutrons can vary. Carbon-12 has six neutrons and carbon-14 has eight. Same element, different mass: those are isotopes.' },
      {
        check: {
          ask: 'One atom has 8 protons, 8 neutrons and 8 electrons. Another has 8 protons, 10 neutrons and 8 electrons. What are they?',
          replies: ['Two isotopes of the same element', 'Two different elements', 'The same atom, but one carries a charge'],
          right: 0,
          why: 'Both have 8 protons, so both are oxygen. Only the neutrons differ, so they are isotopes. A charge would need protons and electrons to differ.',
        },
      },
      { say: 'Atoms join into compounds. In H₂O, the small 2 is a subscript: two hydrogen atoms for every oxygen.' },
      {
        say: 'Atoms are far too small to count one by one. So chemists count them by the mole, the way a baker counts eggs by the dozen.',
        board: {
          title: 'The mole',
          lines: [
            '1 dozen = 12 things',
            "1 mole = 6.022 × 10²³ things (Avogadro's number)",
            'molar mass = grams per mole, from the periodic table',
            'H 1.008 · C 12.01 · O 16.00 · Na 22.99 · Cl 35.45',
            'H₂O: 2(1.008) + 16.00 = 18.02 g/mol',
          ],
        },
      },
      { say: "Here's the beautiful part. The mass on the periodic table, in grams, is one mole. Carbon says 12.01, so a mole of carbon is 12.01 g." },
      { say: 'For a compound, add up its atoms. Water is two hydrogens and an oxygen, so a mole of water is 18.02 grams.' },
      { say: 'That is a little more than a tablespoon of water. In it: about six hundred billion trillion molecules.' },
      {
        check: {
          ask: 'Table salt, NaCl, has a molar mass of 58.44 g/mol. How many moles are in 116.88 g of it?',
          replies: ['0.5 mol', '2.000 mol', '6,831 mol', '58.44 mol'],
          right: 1,
          why: 'Moles = grams ÷ molar mass. 116.88 ÷ 58.44 = 2.000 mol. If you multiplied, your units came out as g²/mol — a sure sign to divide.',
        },
      },
      {
        say: "Now equations. Reactants on the left, products on the right. The arrow means 'turns into'. Here's the gas in a kitchen stove burning.",
        board: {
          title: 'Burning methane',
          lines: [
            'Unbalanced: CH₄ + O₂ → CO₂ + H₂O',
            'Count: C 1 → 1 · H 4 → 2 · O 2 → 3',
            'Balanced: CH₄ + 2 O₂ → CO₂ + 2 H₂O',
            'Count: C 1 → 1 · H 4 → 4 · O 4 → 4',
          ],
        },
      },
      { say: 'Atoms are never made or destroyed in a reaction, only rearranged. Every atom on the left must turn up on the right.' },
      { say: 'You balance with the big numbers in front, the coefficients. Never change a subscript: H₂O₂ is hydrogen peroxide, not water.' },
      { say: 'Method: balance one element at a time, leave an element that stands alone, like O₂, for last, and recount every atom at the end.' },
      {
        lab: {
          title: 'Mass before and after a reaction',
          at: 2,
          intro: 'Come over to the balance table. Amara has two beakers ready. We are going to weigh a reaction, before and after.',
          steps: [
            {
              do: 'Weigh both beakers together',
              see: 'One beaker holds clear calcium chloride solution, the other clear sodium carbonate solution. Side by side on the pan, the balance reads 152.416 g.',
            },
            {
              do: 'Pour one into the other',
              see: 'The mixture turns cloudy white at once. Calcium carbonate, which is chalk, is forming as a fine solid and slowly settling.',
            },
            {
              do: 'Put both beakers back on the pan',
              ask: 'Both beakers go back on the pan, the empty one too. What will the balance read?',
              replies: ['Less than 152.416 g', '152.416 g', 'More than 152.416 g'],
              right: 1,
              why: 'Nothing got in and nothing got out. The atoms only swapped partners, so the mass is the same. That is the law of conservation of mass.',
            },
            {
              do: 'Try vinegar and baking soda',
              see: 'In an open beaker on the pan, it fizzes hard. This time the reading drifts steadily down as you watch.',
            },
            {
              do: 'Account for the drop',
              ask: 'Where did the missing mass go?',
              replies: ['Carbon dioxide gas escaped into the air', 'The reaction destroyed some of it', 'The beaker got lighter as it cooled'],
              right: 0,
              why: 'Vinegar and baking soda make carbon dioxide gas, and it bubbled out of the open beaker. Seal the beaker and the reading would hold steady.',
            },
          ],
          record: 'In your own words: why did one reaction keep its mass on the balance, and the other lose it?',
          after: 'Lavoisier showed this by careful weighing in the late 1700s. It is the reason every equation has to balance.',
        },
      },
      {
        check: {
          ask: 'Balance this: H₂ + O₂ → H₂O. Which is right?',
          replies: ['H₂ + O₂ → H₂O₂', '2 H₂ + 2 O₂ → 2 H₂O', '2 H₂ + O₂ → 2 H₂O'],
          right: 2,
          why: 'Left: 4 H and 2 O. Right: 4 H and 2 O. Changing H₂O to H₂O₂ makes the count work, but it is a different substance.',
        },
      },
      {
        say: 'A balanced equation is a recipe in moles. To go from grams of one thing to grams of another, you walk three steps.',
        board: {
          title: 'Grams to grams',
          lines: [
            '1. grams of A ÷ molar mass of A = moles of A',
            '2. moles of A × (ratio from the equation) = moles of B',
            '3. moles of B × molar mass of B = grams of B',
            'The ratio comes from the coefficients, never the grams',
          ],
        },
      },
      {
        solve: {
          title: 'Water from burning methane',
          prompt: 'A stove burns 8.02 g of methane: `CH₄ + 2 O₂ → CO₂ + 2 H₂O`. How many grams of water does it make? Molar masses: CH₄ 16.04 g/mol, H₂O 18.02 g/mol.',
          answer: 18.02,
          tolerance: 0.1,
          unit: 'g',
          hints: [
            'Step 1: turn grams of methane into moles. 8.02 ÷ 16.04 = ?',
            'You have 0.500 mol of CH₄. The equation makes 2 H₂O for every CH₄, so 1.000 mol of water. Now multiply by 18.02.',
          ],
          solution: '8.02 g ÷ 16.04 g/mol = 0.500 mol CH₄. The ratio is 2 H₂O : 1 CH₄, so 0.500 × 2 = 1.000 mol H₂O. 1.000 mol × 18.02 g/mol = 18.02 g of water.',
          after: 'Eight grams of gas made eighteen grams of water. The extra mass came from oxygen in the air.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when you balance an equation, why may you change the coefficients but never the subscripts?',
          look: ['coefficient', 'subscript', 'atoms', 'substance'],
          model: 'A coefficient says how many molecules take part, so changing it only changes the amount. A subscript is part of the formula: change it and you have written a different substance, like H₂O₂ instead of H₂O.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: count atoms in moles, and every one of them comes out the other side of the arrow.' },
    ],
    recap: [
      'The number of protons decides the element. Isotopes of it differ only in neutrons.',
      "A mole is 6.022 × 10²³ particles. An element's mass on the periodic table, in grams, is one mole of it.",
      'Balance with coefficients, never subscripts: atoms are rearranged, not made or lost.',
      'Grams to grams: divide by molar mass, use the equation’s mole ratio, multiply by molar mass.',
    ],
    words: [
      { term: 'atomic number', means: 'the number of protons in an atom; it decides which element it is' },
      { term: 'isotope', means: 'atoms of the same element with different numbers of neutrons' },
      { term: 'mole', means: '6.022 × 10²³ particles; the chemist’s counting unit' },
      { term: 'molar mass', means: 'the mass of one mole of a substance, in grams per mole' },
      { term: 'coefficient', means: 'the number in front of a formula in an equation: how many of it react or form' },
      { term: 'subscript', means: 'the small number in a formula: how many of that atom are in one unit' },
      { term: 'conservation of mass', means: 'in a reaction, atoms are rearranged but none are made or lost, so mass is unchanged' },
    ],
    homework: {
      deed: 'Balance five equations in the PhET simulation',
      how: "Open PhET's free Balancing Chemical Equations simulation in a browser. Play its Game at level 1 until you have balanced five equations. Write each balanced equation on paper and count every atom on both sides. Then work out the molar mass of baking soda, NaHCO₃ (you should get 84.01 g/mol).",
      link: 'https://phet.colorado.edu/en/simulations/balancing-chemical-equations',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'chem101-2',
    title: 'The periodic table and electron structure',
    minutes: 13,
    goals: [
      "Find an element's group, period and valence electrons on the table",
      'Write the electron configuration of a light element',
      'Predict trends in atom size and electronegativity across the table',
    ],
    steps: [
      {
        say: "Look at the wall: the periodic table. It's the most useful chart in science, and today you learn to read it.",
        board: {
          title: 'CHEM 101 · Lesson 2: The periodic table',
          lines: [
            'Rows are periods, columns are groups',
            'Electrons live in shells and subshells',
            'Valence electrons decide how an element behaves',
            'Trends: size and pull across the table',
          ],
        },
      },
      { say: 'In 1869 Mendeleev lined up the elements by mass and by how they behaved. Where nothing fit, he left a gap and predicted what would fill it.' },
      { say: "Gallium and germanium were found within twenty years, with nearly the properties he'd foretold. That's when chemists believed him." },
      {
        say: 'Today the table runs in order of atomic number. Rows are periods. Columns are groups, and a group is a family.',
        board: {
          title: 'Families to know',
          lines: [
            'Group 1, alkali metals: soft, react with water (Na, K)',
            'Group 2, alkaline earth metals (Mg, Ca)',
            'Group 17, halogens: reactive nonmetals (F, Cl, Br)',
            'Group 18, noble gases: barely react at all (He, Ne, Ar)',
            'Metals on the left, nonmetals on the upper right',
          ],
        },
      },
      { say: 'Why does a family behave alike? Because of its outermost electrons. To see them, you need to know where electrons live.' },
      {
        say: 'Electrons sit in shells, numbered 1, 2, 3 outward from the nucleus. Shells split into subshells named s, p, d and f.',
        board: {
          title: 'Where electrons go',
          lines: [
            's holds 2 · p holds 6 · d holds 10',
            'Fill order: 1s 2s 2p 3s 3p 4s 3d 4p',
            'Na (11 e⁻): 1s² 2s² 2p⁶ 3s¹',
            'Cl (17 e⁻): 1s² 2s² 2p⁶ 3s² 3p⁵',
          ],
        },
      },
      { say: 'Fill from the lowest energy up. Sodium has 11 electrons: two in 1s, two in 2s, six in 2p, and one left over in 3s.' },
      { say: 'The outermost shell is the valence shell. Sodium has one valence electron, chlorine has seven. Those few do all the chemistry.' },
      { say: 'A shortcut: groups 1 and 2 have 1 and 2 valence electrons. Groups 13 to 18 have 3 to 8. Helium, with only 2, is the exception.' },
      {
        check: {
          ask: 'Potassium sits just below sodium in group 1. How many valence electrons does it have?',
          replies: ['8', '19', '1'],
          right: 2,
          why: 'Every element in group 1 has one valence electron. That is why potassium reacts with water just as sodium does, only more violently.',
        },
      },
      {
        lab: {
          title: 'Flame tests',
          at: 0,
          intro: 'Come to the demonstration table. The burner is lit, and I have three salts from the flame test cabinet. Watch the flame, not the wire.',
          steps: [
            {
              do: 'Clean the wire loop',
              see: 'You dip the wire loop in dilute hydrochloric acid and hold it in the flame until the flame shows no color of its own. Now it is clean.',
            },
            {
              do: 'Dip it in sodium chloride',
              see: 'The flame flares a strong yellow-orange, the color of old sodium streetlights.',
            },
            {
              do: 'Clean it, then try copper chloride',
              see: 'A clear green flame, with a touch of blue at its edges.',
            },
            {
              do: 'Clean it, then try lithium chloride',
              see: 'A deep crimson red.',
            },
            {
              do: 'Compare the three',
              ask: 'All three salts were chlorides. What made the colors different?',
              replies: ['The chlorine', 'The metal in each salt', 'How hot the flame was'],
              right: 1,
              why: 'The chloride was the same every time, so the metal made the difference. Each element has its own electron energy levels, so it gives off its own colors.',
            },
            {
              do: 'Skip the cleaning once',
              ask: 'You skip cleaning after sodium. Your copper test now shows yellow over the green. Why?',
              replies: ['A trace of sodium was left on the loop', 'Copper burns yellow when it is hot', 'The acid itself burns yellow'],
              right: 0,
              why: "Sodium's yellow is so bright that a trace of it swamps other colors. That is why you clean the loop between every test.",
            },
          ],
          record: 'In your own words: where does the colored light in a flame test come from?',
          after: 'Heat lifts electrons to higher levels; as they fall back, they give off light. Astronomers read what stars are made of the same way.',
        },
      },
      { say: 'So electrons really do sit at fixed energy levels. Each drop between two levels gives light of one exact color.' },
      { say: 'One more thing on the table: why are the masses decimals? Remember isotopes. The printed mass is an average over them.' },
      {
        solve: {
          title: 'Why chlorine weighs 35.45',
          prompt: "Chlorine on Earth is 75.76% chlorine-35 (mass 34.97 u) and 24.24% chlorine-37 (mass 36.97 u). What is chlorine's average atomic mass, the number printed on the periodic table?",
          answer: 35.45,
          tolerance: 0.05,
          unit: 'u',
          hints: [
            'Weight each isotope by how common it is. Turn the percents into decimals: 0.7576 and 0.2424.',
            '0.7576 × 34.97 + 0.2424 × 36.97 = ?',
          ],
          solution: '0.7576 × 34.97 = 26.49. 0.2424 × 36.97 = 8.96. 26.49 + 8.96 = 35.45 u. It sits closer to 35 than to 37 because chlorine-35 is about three times as common.',
          after: "That's why the table's masses are decimals: each is a weighted average of the element's isotopes.",
        },
      },
      {
        say: 'Now trends. Two things fight: how many protons pull on the electrons, and how many shells of electrons stand in the way.',
        board: {
          title: 'Trends on the table',
          lines: [
            'Across a period (left to right): atoms get smaller',
            '   more protons pull the same shell in tighter',
            'Down a group: atoms get bigger (more shells)',
            'Electronegativity rises toward the upper right',
            'Fluorine pulls on electrons hardest of all',
          ],
        },
      },
      { say: 'Electronegativity is how hard an atom pulls on electrons it shares. Hold on to that word: next lesson it decides how bonds form.' },
      { say: 'Metals react by losing electrons. So the big atoms at the lower left, holding their outer electron loosely, react most readily.' },
      {
        check: {
          ask: 'Sodium and chlorine are both in period 3. Which atom is larger?',
          replies: ['Sodium: its outer electrons are pulled in less', 'Chlorine: it has more electrons', 'The same: they are in the same period'],
          right: 0,
          why: "Both fill the same three shells, but chlorine's 17 protons pull harder than sodium's 11. Chlorine's electrons are drawn in tighter, so sodium is larger.",
        },
      },
      {
        note: {
          prompt: 'Write the electron configuration of magnesium (12 electrons), and say how many valence electrons it has.',
          example: '1s² 2s² 2p⁶ 3s². Two valence electrons, which is why magnesium sits in group 2.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we put those valence electrons to work, holding atoms together.' },
    ],
    recap: [
      'Rows are periods; columns are groups, and the elements of a group behave alike.',
      'Electrons fill subshells from the lowest energy up: s holds 2, p holds 6, d holds 10.',
      'Valence electrons decide chemistry: groups 1 and 2 have 1 and 2, groups 13 to 18 have 3 to 8.',
      'Atoms shrink across a period and grow down a group. Electronegativity peaks at fluorine.',
    ],
    words: [
      { term: 'period', means: 'a row of the periodic table' },
      { term: 'group', means: 'a column of the periodic table; its elements behave alike' },
      { term: 'valence electrons', means: 'the electrons in the outermost shell, which take part in bonding' },
      { term: 'electron configuration', means: 'how an atom’s electrons fill its subshells, e.g. Na: 1s² 2s² 2p⁶ 3s¹' },
      { term: 'atomic radius', means: 'the size of an atom; smaller across a period, larger down a group' },
      { term: 'electronegativity', means: 'how strongly an atom pulls shared electrons toward itself' },
      { term: 'average atomic mass', means: 'the mass on the periodic table: the weighted average of an element’s isotopes' },
    ],
    homework: {
      deed: 'Write the electron configurations of elements 1 to 20',
      how: 'On paper, list the elements from hydrogen (1) to calcium (20). For each, write its electron configuration and its number of valence electrons, using the fill order 1s 2s 2p 3s 3p 4s. Then check every one against ptable.com (click an element to see its electrons) and circle any you got wrong.',
      link: 'https://ptable.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'chem101-3',
    title: 'Bonding and molecular shape',
    minutes: 13,
    goals: [
      'Tell an ionic bond from a covalent one, and write an ionic formula',
      'Draw the Lewis structure of a small molecule',
      'Predict a molecule’s shape and whether it is polar',
    ],
    steps: [
      {
        say: 'Atoms rarely stay alone. Today: why they stick together, and why the shape of what they build matters so much.',
        board: {
          title: 'CHEM 101 · Lesson 3: Bonding and shape',
          lines: [
            'Ionic bonds: electrons given away',
            'Covalent bonds: electrons shared',
            'Lewis structures: drawing the electrons',
            'Shape and polarity: why water is special',
          ],
        },
      },
      { say: 'In perfumery, shape is everything. Carvone has a mirror-image twin: one form smells of spearmint, the other of caraway.' },
      { say: 'Atoms bond to reach a stable outer shell, usually eight electrons, like the noble gases have. Chemists call it the octet rule.' },
      {
        say: 'The first way to get there: give electrons away. Sodium hands its one valence electron to chlorine, and both end up with full shells.',
        board: {
          title: 'Ionic bonds: metal + nonmetal',
          lines: [
            'Na → Na⁺ + e⁻      Cl + e⁻ → Cl⁻',
            'Opposite charges attract: NaCl, table salt',
            'Charges by group: 1 → +1 · 2 → +2 · 16 → −2 · 17 → −1',
            'Make the charges cancel: Mg²⁺ + 2 Cl⁻ → MgCl₂',
          ],
        },
      },
      { say: "Ions don't pair off one by one. They stack into a crystal lattice, which is why salt comes as hard little cubes that melt at 801 °C." },
      {
        check: {
          ask: 'Aluminum forms Al³⁺ and oxygen forms O²⁻. What is the formula of aluminum oxide?',
          replies: ['AlO', 'Al₂O₃', 'Al₃O₂', 'AlO₂'],
          right: 1,
          why: 'The charges must cancel. Two Al³⁺ make +6 and three O²⁻ make −6, so Al₂O₃. When stuck, cross the charges over as subscripts.',
        },
      },
      {
        say: 'The second way: share. Two nonmetals both want electrons, so neither gives one up. They share a pair, and that pair is a covalent bond.',
        board: {
          title: 'Covalent bonds: nonmetal + nonmetal',
          lines: [
            'One shared pair = a single bond (H–H)',
            'Two shared pairs = a double bond (O=C=O)',
            'Three shared pairs = a triple bond (N≡N)',
            'Lone pair: valence electrons not in a bond',
          ],
        },
      },
      {
        say: "To see a molecule, draw its Lewis structure. Here's water, step by step.",
        board: {
          title: 'The Lewis structure of water, H₂O',
          lines: [
            '1. Count valence e⁻: O 6 + H 1 + H 1 = 8',
            '2. O in the middle; bond each H to it: 2 bonds = 4 e⁻',
            '3. The other 4 e⁻ go on O as two lone pairs',
            '4. Check: O has 8 around it, each H has 2',
          ],
        },
      },
      { say: 'Hydrogen is the exception to the octet. It only ever holds two electrons, so it makes one bond and always sits on the outside.' },
      {
        solve: {
          title: 'Counting for carbon dioxide',
          prompt: 'You are about to draw carbon dioxide, CO₂, as a Lewis structure. First, the count: how many valence electrons do you have to place in all?',
          answer: 16,
          unit: 'electrons',
          hints: [
            'Carbon is in group 14 and oxygen in group 16. How many valence electrons does each have?',
            'Carbon has 4 and each oxygen has 6: 4 + 6 + 6 = ?',
          ],
          solution: 'C 4 + O 6 + O 6 = 16 valence electrons. Carbon goes in the middle. Two double bonds use 8, and the other 8 sit as two lone pairs on each oxygen: O=C=O. Every atom has 8.',
          after: 'Count first, every time, and the drawing almost does itself.',
        },
      },
      {
        say: 'Now shape. The electron groups around a central atom push each other as far apart as they can. That idea is called VSEPR.',
        board: {
          title: 'Shape from electron groups (VSEPR)',
          lines: [
            '2 groups: linear, 180° (CO₂)',
            '3 groups: trigonal planar, 120° (BF₃)',
            '4 groups: tetrahedral, 109.5° (CH₄)',
            '4 groups, 1 lone pair: trigonal pyramidal, 107° (NH₃)',
            '4 groups, 2 lone pairs: bent, 104.5° (H₂O)',
          ],
        },
      },
      { say: 'A lone pair counts as a group; a double bond counts as one. A shape names only the atoms: water has four groups, but its atoms are bent.' },
      {
        check: {
          ask: 'Formaldehyde, H₂C=O, has carbon in the middle with two single bonds, one double bond and no lone pairs. What shape is it?',
          replies: ['Tetrahedral', 'Linear', 'Bent', 'Trigonal planar'],
          right: 3,
          why: 'Three electron groups (the double bond counts once) spread out to 120° in a flat triangle: trigonal planar.',
        },
      },
      {
        say: "Last, polarity. When atoms with different electronegativities share, the sharing is uneven. In water, oxygen hogs the electrons.",
        board: {
          title: 'Polar or not?',
          lines: [
            'Polar bond: unequal sharing (O–H, C=O)',
            'Polar molecule: the pulls do not cancel',
            'CO₂: linear, the pulls cancel → nonpolar',
            'H₂O: bent, the pulls add up → polar',
            'Like dissolves like: polar with polar, nonpolar with nonpolar',
          ],
        },
      },
      { say: "Shape decides it. Carbon dioxide's two pulls point in opposite directions and cancel. Water's bend leaves its oxygen end slightly negative." },
      {
        lab: {
          title: 'Like dissolves like',
          at: 1,
          intro: "Come to the fume hood. Tobias uses hexane in here: its vapor burns easily and you shouldn't breathe it. Sash down to the mark.",
          steps: [
            {
              do: 'Shake salt in water, and in hexane',
              see: 'Two test tubes. The salt vanishes into the water. In the hexane the crystals only tumble, then settle to the bottom untouched.',
            },
            {
              do: 'Drop a crystal of iodine into water',
              see: 'The water turns a pale yellow-brown, but most of the gray-black crystal just sits there. Iodine barely dissolves in water.',
            },
            {
              do: 'Pour hexane on top and shake',
              ask: 'You shake, then let it settle into two layers. Hexane is less dense than water. Where does it end up?',
              replies: ['In the top layer', 'In the bottom layer', 'Mixed evenly through the water'],
              right: 0,
              why: 'Hexane is nonpolar, so it will not mix with water. At about 0.66 g/mL it floats on top, like oil on a puddle.',
            },
            {
              do: 'Look at the two layers',
              see: 'The top layer, the hexane, is now a clear violet. The water below has gone much paler.',
            },
            {
              do: 'Explain where the iodine went',
              ask: 'Why did the iodine move into the hexane?',
              replies: ['Iodine is made of ions, like salt', 'I₂ is nonpolar, like hexane', 'The shaking forced it upward'],
              right: 1,
              why: 'I₂ is two identical atoms sharing evenly, so it is nonpolar, and nonpolar dissolves in nonpolar. Salt, made of ions, chose the water.',
            },
          ],
          record: 'In your own words: why did the salt and the iodine end up in different layers?',
          after: "That's like dissolves like. It's why water alone won't wash off grease, and soap — one polar end, one oily end — will.",
        },
      },
      {
        explain: {
          ask: 'In your own words: carbon dioxide and water both have polar bonds. Why is only water a polar molecule?',
          look: ['shape', 'bent', 'linear', 'cancel'],
          model: 'In both, oxygen pulls the shared electrons toward itself. CO₂ is linear, so its two pulls point opposite ways and cancel. Water is bent, so its pulls add up and the oxygen side is slightly negative.',
        },
      },
      { pause: PAUSE },
      { say: 'Salt in your soup, oil on your pan, soap that grabs them both: all of it is bonding and shape.' },
    ],
    recap: [
      'Metals give electrons to nonmetals: an ionic bond. Make the charges cancel to write the formula.',
      'Nonmetals share pairs: a covalent bond. Count the valence electrons first to draw a Lewis structure.',
      'Electron groups spread apart: 2 linear, 3 trigonal planar, 4 tetrahedral. Lone pairs bend the shape.',
      'Polar bonds in an uneven shape make a polar molecule. Like dissolves like.',
    ],
    words: [
      { term: 'octet rule', means: 'atoms tend to bond until they have eight electrons in their outer shell (hydrogen: two)' },
      { term: 'ionic bond', means: 'the attraction between ions of opposite charge, formed when a metal gives electrons to a nonmetal' },
      { term: 'covalent bond', means: 'a pair of electrons shared between two atoms, usually nonmetals' },
      { term: 'Lewis structure', means: 'a drawing of a molecule showing its bonds and lone pairs as dots and lines' },
      { term: 'lone pair', means: 'a pair of valence electrons that is not part of a bond' },
      { term: 'VSEPR', means: 'valence shell electron pair repulsion: electron groups push apart, which sets a molecule’s shape' },
      { term: 'polar molecule', means: 'a molecule with a slightly negative end and a slightly positive end' },
    ],
    homework: {
      deed: 'Run a like-dissolves-like test in your kitchen',
      how: 'In a clear jar, shake a little cooking oil with water and watch them separate. Stir a spoon of salt and one of sugar into a glass of water, and a pinch of each into a spoon of oil. Then add a drop of dish soap to the oil-and-water jar and shake again. Write down what dissolved where, and why, using the words polar and nonpolar.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'chem101-4',
    title: 'Gases, solutions and energy in reactions',
    minutes: 14,
    goals: [
      'Use PV = nRT to find what a gas will do',
      'Work out the molarity of a solution, and dilute one',
      'Tell exothermic from endothermic, and calculate heat with q = mcΔT',
    ],
    steps: [
      {
        say: "Our last lesson: three ideas you'll meet in every lab and every kitchen. Gases, solutions, and the heat that reactions give or take.",
        board: {
          title: 'CHEM 101 · Lesson 4: Gases, solutions, energy',
          lines: [
            'Gases: PV = nRT',
            'Solutions: molarity = moles per liter',
            'Energy: exothermic and endothermic',
            'Heat: q = m × c × ΔT',
          ],
        },
      },
      { say: 'A gas is molecules flying about, bouncing off the walls. Every bounce is a push, and all those pushes together are pressure.' },
      {
        say: 'Four things describe a gas: pressure, volume, temperature and moles. One law ties them all together.',
        board: {
          title: 'The ideal gas law',
          lines: [
            'PV = nRT',
            'P in atm · V in liters · n in moles · T in kelvin',
            'R = 0.08206 L·atm/(mol·K)',
            'K = °C + 273.15',
            '1 mol of gas at 0 °C and 1 atm fills 22.4 L',
          ],
        },
      },
      { say: 'Temperature must be in kelvin. Zero kelvin is the coldest anything can be. Zero Celsius is only where water freezes.' },
      { say: "Hold n and V fixed, and P rises with T. That's why a tire reads low on a cold morning, and why a sealed can must never go in a fire." },
      {
        check: {
          ask: 'A sealed, rigid can of gas is warmed from 300 K to 600 K. What happens to the pressure inside?',
          replies: ['It halves', 'It stays the same', 'It doubles', 'It rises by 300 atm'],
          right: 2,
          why: 'With n and V fixed, pressure is proportional to the kelvin temperature. 300 K to 600 K doubles T, so P doubles. This only works in kelvin.',
        },
      },
      {
        solve: {
          title: 'A balloon of helium',
          prompt: 'A balloon holds 0.500 mol of helium at 25 °C and 1.00 atm. What is its volume? Use `PV = nRT`, with R = 0.08206 L·atm/(mol·K).',
          answer: 12.23,
          tolerance: 0.1,
          unit: 'L',
          hints: [
            'First, kelvin: 25 + 273.15 = 298.15 K. Then rearrange: V = nRT ÷ P.',
            'V = 0.500 × 0.08206 × 298.15 ÷ 1.00 = ?',
          ],
          solution: 'T = 25 + 273.15 = 298.15 K. V = nRT ÷ P = 0.500 mol × 0.08206 L·atm/(mol·K) × 298.15 K ÷ 1.00 atm = 12.23 L.',
          after: 'If you forgot kelvin, you got about 1 L. Convert the temperature first, every time.',
        },
      },
      {
        say: 'Now solutions. A solute dissolves in a solvent, and in the lab we measure how strong the result is as molarity.',
        board: {
          title: 'Molarity',
          lines: [
            'M = moles of solute ÷ liters of solution',
            '0.100 M NaCl: 0.100 mol (5.844 g) in each liter',
            'Dissolve, then fill to the mark: 1 L of SOLUTION',
            'Dilution: M₁V₁ = M₂V₂',
          ],
        },
      },
      { say: 'Notice: liters of solution, not of water. You dissolve the salt in some water, then top it up to the line on a volumetric flask.' },
      {
        check: {
          ask: 'You have 1.00 M stock solution (the strong one you dilute) and need 100 mL of 0.250 M. How much stock do you measure out before adding water?',
          replies: ['25.0 mL', '250 mL', '4.00 mL', '75.0 mL'],
          right: 0,
          why: 'M₁V₁ = M₂V₂: 1.00 × V₁ = 0.250 × 100 mL, so V₁ = 25.0 mL. Then add water up to 100 mL.',
        },
      },
      { say: 'Dilution never changes the moles of solute, only the water around them. That is all M₁V₁ = M₂V₂ says.' },
      {
        say: 'Last, energy. Every reaction either gives heat to its surroundings or takes heat from them.',
        board: {
          title: 'Heat in reactions',
          lines: [
            'Exothermic: releases heat, ΔH < 0 (burning, hand warmers)',
            'Endothermic: absorbs heat, ΔH > 0 (instant cold packs)',
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O(l)    ΔH = −890 kJ',
            'q = m × c × ΔT     water: c = 4.184 J/(g·°C)',
          ],
        },
      },
      { say: "The sign is from the reaction's point of view. Heat leaving the reaction makes ΔH negative, and the room gets warmer." },
      { say: 'A trick from my flavor days: menthol feels cold, but it barely cools anything. It sets off your cold-sensing nerves. Real cooling needs heat to flow.' },
      {
        lab: {
          title: 'A hot pack and a cold pack',
          at: 2,
          intro: "Come to the balance table. Amara has two foam cups of water and two white salts. We'll measure heat with a thermometer and a balance.",
          steps: [
            {
              do: 'Weigh 5.00 g of ammonium nitrate',
              see: 'Amara tares a weighing boat and taps in crystals until the balance reads 5.000 g. The first cup holds 50.0 g of water at 21.0 °C.',
            },
            {
              do: 'Stir it into the first cup',
              see: 'The crystals dissolve and the thermometer falls fast. It settles at 14.0 °C, and the cup feels cold in your hand.',
            },
            {
              do: 'Decide which kind it is',
              ask: 'The water got colder. Is dissolving ammonium nitrate exothermic or endothermic?',
              replies: ['Exothermic: it gave off cold', 'Endothermic: it took heat from the water', 'Neither: it only dissolved'],
              right: 1,
              why: 'Cold does not flow; heat does. The dissolving pulled heat out of the water, so it is endothermic, ΔH > 0. Many instant cold packs use this very salt.',
            },
            {
              do: 'Stir 5.00 g of calcium chloride into the second',
              see: 'From the same 21 °C start, the thermometer climbs past 30 °C to about 35 °C. The cup is warm to hold.',
            },
            {
              do: 'Give the sign of ΔH',
              ask: 'What is the sign of ΔH for dissolving calcium chloride?',
              replies: ['Negative', 'Positive', 'Zero'],
              right: 0,
              why: 'Heat left the dissolving salt and warmed the water, so the process is exothermic and ΔH is negative.',
            },
          ],
          record: 'In your own words: in each cup, which way did the heat flow, and how did you know?',
          after: "A foam cup, a balance and a thermometer: that's a calorimeter. Now let's put a number on that heat.",
        },
      },
      {
        solve: {
          title: 'Heat taken from the water',
          prompt: 'In the cold-pack cup, 55.0 g of solution (water plus salt) cooled from 21.0 °C to 14.0 °C. Treat it as water, c = 4.18 J/(g·°C). How many joules of heat did the dissolving absorb? Use `q = m × c × ΔT`.',
          answer: 1609,
          tolerance: 15,
          unit: 'J',
          hints: [
            'ΔT is the change in temperature: 21.0 − 14.0 = 7.0 °C. The mass is the whole solution, 55.0 g.',
            '55.0 × 4.18 × 7.0 = ?',
          ],
          solution: 'ΔT = 21.0 − 14.0 = 7.0 °C. q = 55.0 g × 4.18 J/(g·°C) × 7.0 °C = 1,609 J, about 1.61 kJ. The water lost that heat and the dissolving took it in, so ΔH is positive.',
          after: 'Divide by the salt’s 0.0625 mol (5.00 g ÷ 80.04 g/mol) and you get about +25.7 kJ per mole, right on the textbook value.',
        },
      },
      {
        note: {
          prompt: 'Write PV = nRT, M = mol/L and q = mcΔT, and beside each one a real thing it explains.',
          example: 'PV = nRT: a tire reads low on a cold morning. M = mol/L: hospital saline, 9 g of salt per liter, is about 0.15 M. q = mcΔT: why a big pot of water takes so long to boil.',
        },
      },
      { pause: PAUSE },
      { say: "That's General Chemistry I. Count in moles, read the table, draw the bonds, follow the heat. Next term: how fast reactions go, and how far." },
      { say: 'Goggles off now. And wash your hands on the way out, every time, even when you think you touched nothing.' },
    ],
    recap: [
      'PV = nRT ties together pressure, volume, moles and temperature. Always use kelvin.',
      'Molarity is moles per liter of solution. Dilution keeps the moles the same: M₁V₁ = M₂V₂.',
      'Exothermic reactions give heat out (ΔH < 0); endothermic ones take it in (ΔH > 0).',
      'q = m × c × ΔT measures heat. For water, c is 4.184 J/(g·°C).',
    ],
    words: [
      { term: 'ideal gas law', means: 'PV = nRT: how the pressure, volume, moles and temperature of a gas are tied together' },
      { term: 'kelvin', means: 'the absolute temperature scale: K = °C + 273.15; 0 K is the coldest possible' },
      { term: 'solute', means: 'the substance that is dissolved' },
      { term: 'solvent', means: 'the substance that does the dissolving, often water' },
      { term: 'molarity', means: 'concentration in moles of solute per liter of solution (M)' },
      { term: 'exothermic', means: 'releasing heat to the surroundings; ΔH is negative' },
      { term: 'endothermic', means: 'absorbing heat from the surroundings; ΔH is positive' },
      { term: 'specific heat', means: 'the heat needed to warm 1 g of a substance by 1 °C; for water, 4.184 J/(g·°C)' },
    ],
    homework: {
      deed: 'Work out the heat to boil a mug of water, then test it',
      how: 'Measure a mug of water (1 mL is about 1 g) and take its temperature, or call tap water 20 °C. Work out q = m × 4.184 × (100 − start) in joules, then in kJ. Then boil the same amount in an electric kettle or microwave, time it, and multiply its wattage by the seconds to get the joules it used. Write down why the two numbers differ.',
    },
  },
];

export const EXAM = [
  {
    ask: 'How many moles of water are in 9.01 g of it? (H₂O: 18.02 g/mol)',
    replies: ['2.00 mol', '162 mol', '0.500 mol', '9.01 mol'],
    right: 2,
    why: 'Moles = grams ÷ molar mass: 9.01 ÷ 18.02 = 0.500 mol. Multiplying instead gives units of g²/mol, a sign you went the wrong way.',
  },
  {
    ask: 'Ammonia is made by: _ N₂ + _ H₂ → _ NH₃. Which coefficients balance it?',
    replies: ['1, 3, 2', '1, 1, 1', '2, 3, 2', '1, 3, 1'],
    right: 0,
    why: 'With 2 NH₃ on the right there are 2 N and 6 H, matching 1 N₂ and 3 H₂ on the left. This is the Haber process, the source of nearly all synthetic nitrogen fertilizer.',
  },
  {
    ask: 'You dissolve 0.50 mol of sugar in water and fill the flask to 250 mL. What is the molarity of the solution?',
    replies: ['0.125 M', '2.0 M', '0.50 M', '125 M'],
    right: 1,
    why: 'Molarity is moles per liter of solution. 250 mL is 0.250 L, and 0.50 mol ÷ 0.250 L = 2.0 M. Turn mL into liters first.',
  },
  {
    ask: 'A hand warmer heats up as the iron powder inside it combines with oxygen from the air. What is true of this reaction?',
    replies: ['It is endothermic, so ΔH > 0', 'It takes heat from your hand', 'It has no ΔH, since nothing burns', 'It is exothermic, so ΔH < 0'],
    right: 3,
    why: 'Heat flows out of the reaction and into your hand, so it is exothermic and ΔH is negative. Rusting does the same, only too slowly to feel.',
  },
  {
    ask: 'Magnesium’s electron configuration is 1s² 2s² 2p⁶ 3s². Which element will behave most like magnesium?',
    replies: ['Sodium', 'Aluminum', 'Calcium', 'Neon'],
    right: 2,
    why: 'Elements in the same group have the same number of valence electrons. Calcium is directly below magnesium in group 2, with two valence electrons of its own.',
  },
  {
    ask: 'Which of these atoms has the highest electronegativity?',
    replies: ['Sodium', 'Oxygen', 'Carbon', 'Potassium'],
    right: 1,
    why: 'Electronegativity rises toward the upper right of the table (leaving out the noble gases). Of these, oxygen is furthest up and right. Only fluorine pulls harder.',
  },
  {
    ask: 'Calcium forms Ca²⁺ ions and chlorine forms Cl⁻ ions. What is the formula of calcium chloride?',
    replies: ['CaCl₂', 'CaCl', 'Ca₂Cl', 'Ca₂Cl₃'],
    right: 0,
    why: 'One Ca²⁺ carries +2, so it takes two Cl⁻ at −1 each to cancel it: CaCl₂. It is the salt that warmed the hot-pack cup.',
  },
  {
    ask: 'Ammonia, NH₃, has three bonds and one lone pair on its nitrogen. What is the molecule’s shape, counting only its atoms?',
    replies: ['Trigonal planar', 'Tetrahedral, like methane', 'Linear', 'Trigonal pyramidal'],
    right: 3,
    why: 'Four electron groups point to the corners of a tetrahedron, but a shape names only the atoms. With one corner a lone pair, the three hydrogens form a pyramid, about 107°.',
  },
  {
    ask: 'Why does sugar dissolve in your tea, while olive oil poured in floats on top?',
    replies: ['Sugar is lighter than oil', 'Sugar is polar, like water; oil is nonpolar', 'Oil is ionic and water is covalent', 'Hot water dissolves only solids'],
    right: 1,
    why: 'Like dissolves like. Sugar is covered in polar O–H groups that cling to water. Oil is mostly C–H, which is nonpolar, so it stays apart and, being less dense, floats.',
  },
  {
    ask: 'A gas in a syringe at 1.0 atm is squeezed from 50 mL to 25 mL, at the same temperature. What is its pressure now?',
    replies: ['0.5 atm', '1.0 atm', '2.0 atm', '25 atm'],
    right: 2,
    why: 'With n and T fixed, PV = nRT stays constant, so P × V cannot change. Halve the volume and the pressure doubles: 2.0 atm.',
  },
];
