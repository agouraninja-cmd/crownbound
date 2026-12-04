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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'chem101-5',
    title: 'Limiting reagents and percent yield',
    minutes: 13,
    goals: [
      'Find which reactant runs out first by comparing moles',
      'Calculate the theoretical yield from the limiting reagent',
      'Calculate and explain a percent yield',
    ],
    steps: [
      {
        say: "Welcome to Unit 2. Foundations taught you the moves. Practice is where you get them right on harder, messier cases.",
        board: {
          title: 'CHEM 101 · Lesson 5: Limiting reagents',
          lines: ['Unit 2 · Practice', 'Same skills, realistic amounts', 'Today: what runs out, and what you really get'],
        },
      },
      { say: 'In Lesson 1 you went grams to moles to grams. That quietly assumed everything else was plentiful. Real reactions are not like that.' },
      { say: 'A baker has 2 eggs and plenty of flour, for a recipe that needs 1 egg per loaf. The eggs decide how many loaves. Chemistry works the same way.' },
      {
        say: 'The reactant that runs out first is the limiting reagent. It decides how much product you can make.',
        board: {
          title: 'The limiting reagent',
          lines: [
            'It runs out first and stops the reaction',
            'It sets the most product possible',
            'The others are in excess: some is left over',
            'Compare MOLES, never grams',
          ],
        },
      },
      { say: 'Why moles? An equation is a recipe in moles. Ten grams of one chemical and ten grams of another are not the same number of anything.' },
      {
        say: 'Worked case. Hydrogen burns in oxygen. You have 4.00 g of hydrogen and 16.0 g of oxygen. Turn both into moles first.',
        board: {
          title: 'Worked case: 2 H₂ + O₂ → 2 H₂O',
          lines: [
            '4.00 g H₂ ÷ 2.016 g/mol = 1.98 mol H₂',
            '16.0 g O₂ ÷ 32.00 g/mol = 0.500 mol O₂',
            '0.500 mol O₂ needs 2 × 0.500 = 1.00 mol H₂',
            'You have 1.98 mol H₂, so H₂ is in excess',
          ],
        },
      },
      { say: 'Oxygen is limiting. It makes 2 × 0.500 = 1.00 mol of water, which is 18.0 g. About 0.98 mol of hydrogen is left over, 1.98 g.' },
      {
        check: {
          ask: 'N₂ + 3 H₂ → 2 NH₃. You have 2 mol of N₂ and 3 mol of H₂. Which is limiting?',
          replies: ['N₂, because 2 is less than 3', 'H₂, because 2 mol of N₂ would need 6 mol of H₂', 'Neither: both run out together'],
          right: 1,
          why: 'Each N₂ needs three H₂. Two mol of N₂ would want 6 mol of H₂, and you have only 3. So H₂ runs out first. Do not compare raw mole counts without the ratio.',
        },
      },
      {
        say: 'A shortcut for the same answer: divide each amount in moles by its coefficient. The smaller result belongs to the limiting reagent.',
        board: {
          title: 'The shortcut',
          lines: [
            'moles ÷ coefficient, for each reactant',
            'N₂: 2 ÷ 1 = 2   H₂: 3 ÷ 3 = 1',
            'Smaller number: H₂ is limiting',
            'Then find product from the limiting one only',
          ],
        },
      },
      { say: 'The amount you could make, if every atom did its job, is the theoretical yield. What you actually collect, dried and weighed, is the actual yield.' },
      {
        say: 'Percent yield compares the two. Nobody gets a perfect hundred in real work, and a chemist reports the number honestly.',
        board: {
          title: 'Percent yield',
          lines: [
            '% yield = actual ÷ theoretical × 100',
            'Losses: product sticks to glass, side reactions, spills',
            'Over 100% means a mistake, often wet product',
            'Report the number you got, never the one you wanted',
          ],
        },
      },
      {
        check: {
          ask: 'A student reports 124% yield of a powder. What is the likeliest explanation?',
          replies: ['The reaction made extra atoms', 'The powder was still wet or impure when weighed', 'The equation was balanced twice'],
          right: 1,
          why: 'Atoms are not created. Over 100% almost always means water or leftover reactant added weight. Dry it and weigh again.',
        },
      },
      {
        lab: {
          title: 'Watching a reagent run out',
          at: 2,
          intro: 'Come to the balance table. Amara has a cup of vinegar and a spoon of baking soda. We will watch one of them run out.',
          steps: [
            {
              do: 'Add 1 g of baking soda to a lot of vinegar',
              see: 'It fizzes hard, the solid shrinks, and after a few seconds there is no fizz and no solid left.',
            },
            {
              do: 'Pour in more vinegar',
              ask: 'Nothing more happens. What does that tell you?',
              replies: ['The vinegar was the limiting reagent', 'The baking soda was the limiting reagent', 'The reaction needs heat'],
              right: 1,
              why: 'Extra vinegar changed nothing, so vinegar was never short. All the baking soda was used up, so it was the limiting reagent.',
            },
            {
              do: 'Add another spoon of baking soda',
              see: 'Fizzing starts again at once, and stops when that new solid is gone.',
            },
            {
              do: 'Keep adding baking soda until it stops fizzing',
              ask: 'Now a spoonful sits at the bottom and nothing fizzes. Which one is limiting?',
              replies: ['The baking soda', 'The vinegar', 'Neither is'],
              right: 1,
              why: 'Solid baking soda is still there, unused. The vinegar, the acetic acid in it, has all been used. Now vinegar is limiting.',
            },
          ],
          record: 'In your own words: how did you tell which ingredient was limiting at each stage?',
          after: 'The limiting reagent can change when you change the amounts. That is why recipes, and chemists, measure.',
        },
      },
      { say: 'A mistake to catch: people compare grams. Always convert to moles first, then check the ratio against the coefficients.' },
      { say: 'And a second: finding product from the excess reagent. Once you know which one is limiting, forget the other for the yield.' },
      {
        solve: {
          title: 'Chalk from two solutions',
          prompt: '11.1 g of CaCl₂ (110.98 g/mol) reacts with 15.9 g of Na₂CO₃ (105.99 g/mol): `CaCl₂ + Na₂CO₃ → CaCO₃ + 2 NaCl`. What is the most CaCO₃ (100.09 g/mol) it can make?',
          answer: 10.0,
          tolerance: 0.1,
          unit: 'g',
          hints: [
            'Moles of each: 11.1 ÷ 110.98 and 15.9 ÷ 105.99. The ratio in the equation is 1 : 1.',
            'CaCl₂ is 0.100 mol and Na₂CO₃ is 0.150 mol, so CaCl₂ runs out. 0.100 mol of CaCO₃ times 100.09 gives the answer.',
          ],
          solution: '11.1 ÷ 110.98 = 0.100 mol CaCl₂. 15.9 ÷ 105.99 = 0.150 mol Na₂CO₃. The ratio is 1 : 1, so CaCl₂ is limiting. 0.100 mol CaCO₃ × 100.09 g/mol = 10.0 g.',
        },
      },
      {
        solve: {
          title: 'How good was the batch?',
          prompt: 'The student dries the chalk and weighs 8.7 g. The theoretical yield was 10.01 g. What is the percent yield?',
          answer: 86.9,
          tolerance: 0.3,
          unit: '%',
          hints: ['Percent yield is actual divided by theoretical, times 100.', '8.7 ÷ 10.01 = 0.869. Move it to a percent.'],
          solution: '8.7 g ÷ 10.01 g = 0.869. × 100 = 86.9%. A good result for a solid you must filter and dry by hand.',
          after: 'About 87% is respectable. Some chalk always stays on the filter paper and the glass.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you compare moles, not grams, to find the limiting reagent?',
          look: ['moles', 'ratio', 'coefficient', 'grams'],
          model: 'The equation gives a ratio in moles, so only moles can be compared with the coefficients. Equal grams of two chemicals are different numbers of particles, so grams tell you nothing about which runs out.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The limiting reagent runs out first and sets the most product you can make.',
      'Convert to moles, divide each by its coefficient, and the smaller number is limiting.',
      'Theoretical yield comes from the limiting reagent alone. Percent yield is actual ÷ theoretical × 100.',
      'A yield over 100% means wet, impure or mis-weighed product, never extra atoms.',
    ],
    words: [
      { term: 'limiting reagent', means: 'the reactant that runs out first and sets how much product forms' },
      { term: 'excess reagent', means: 'a reactant with some left over after the reaction stops' },
      { term: 'theoretical yield', means: 'the most product the limiting reagent could make' },
      { term: 'actual yield', means: 'the amount of product you really collect and weigh' },
      { term: 'percent yield', means: 'actual yield divided by theoretical yield, times 100' },
    ],
    homework: {
      deed: 'Find the limiting reagent in a cup of vinegar at home',
      how: '1. Put about 60 mL of white vinegar (5% acidity) into a tall glass or jar standing in the sink. 2. Add baking soda a quarter teaspoon at a time and stir. It fizzes each time. Keep count. 3. Stop when a spoonful no longer fizzes and a little solid stays on the bottom. 4. Write how much baking soda you used in total (a teaspoon is roughly 4–5 g). 5. On paper, work out from the equation NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂ how much baking soda 60 mL of 5% vinegar should use (about 3 g of acetic acid) and write one line on whether your count agreed and why it might not. Wear eye protection and use a tall glass: it foams.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'chem101-6',
    title: 'Ions, formulas and names: practice',
    minutes: 12,
    goals: [
      'Write a correct formula from two ions by balancing charge',
      'Name ionic and simple covalent compounds from their formulas',
      'Find the molar mass of a compound with parentheses in it',
    ],
    steps: [
      {
        say: "Back in the Crucible Room. Today you read and write the language of chemistry, formulas and names, until you do not have to think about it.",
        board: {
          title: 'CHEM 101 · Lesson 6: Formulas and names',
          lines: ['Charges decide ionic formulas', 'Names tell you what is inside', 'Molar mass from any formula'],
        },
      },
      { say: 'This is real vocabulary. Ingredient lists, vitamin bottles and cleaning products name compounds this way, so you will use it all your life.' },
      {
        say: 'First, ions to know cold. Metals lose electrons and become positive. Nonmetals gain electrons and become negative.',
        board: {
          title: 'Ions to know',
          lines: [
            'Na⁺  K⁺  Mg²⁺  Ca²⁺  Al³⁺',
            'Cl⁻  O²⁻  S²⁻',
            'NH₄⁺ ammonium · OH⁻ hydroxide · NO₃⁻ nitrate',
            'SO₄²⁻ sulfate · CO₃²⁻ carbonate · PO₄³⁻ phosphate',
          ],
        },
      },
      { say: 'The compound as a whole is neutral. So the positive and negative charges must cancel. That one rule writes every ionic formula.' },
      {
        say: 'Cross the charges. The size of one ion’s charge becomes the subscript of the other, then reduce. Always check the total.',
        board: {
          title: 'Writing a formula',
          lines: [
            'Al³⁺ and O²⁻: swap 3 and 2 → Al₂O₃',
            'Check: 2 × (+3) + 3 × (−2) = 0',
            'Mg²⁺ and Cl⁻ → MgCl₂',
            'A group of atoms like SO₄ goes in parentheses: Al₂(SO₄)₃',
          ],
        },
      },
      {
        check: {
          ask: 'What is the formula of magnesium nitrate? Mg²⁺ and NO₃⁻.',
          replies: ['MgNO₃', 'Mg₂NO₃', 'Mg(NO₃)₂', 'Mg₂(NO₃)₃'],
          right: 2,
          why: 'One Mg²⁺ carries +2, so it needs two NO₃⁻ at −1 each. The nitrate is a group, so it goes in parentheses with the 2 outside: Mg(NO₃)₂.',
        },
      },
      { say: 'Say the rule once more, because it never changes: positive total plus negative total equals zero. If it does not, the formula is wrong.' },
      { say: 'Naming is as simple. Ionic: the metal name, then the nonmetal with -ide. NaCl is sodium chloride, CaO is calcium oxide.' },
      { say: 'Some metals form more than one ion, like iron. Then a Roman numeral gives the charge: FeCl₃ is iron(III) chloride, FeCl₂ is iron(II) chloride.' },
      {
        say: 'Two nonmetals bond covalently, and the names count atoms with prefixes. CO is carbon monoxide, CO₂ is carbon dioxide.',
        board: {
          title: 'Naming two nonmetals',
          lines: [
            'mono 1 · di 2 · tri 3 · tetra 4 · penta 5',
            'CO₂ carbon dioxide · N₂O₄ dinitrogen tetroxide',
            'CCl₄ carbon tetrachloride',
            'Water and ammonia keep their common names',
          ],
        },
      },
      {
        check: {
          ask: 'What is the name of FeCl₃?',
          replies: ['Iron chloride', 'Iron(III) chloride', 'Iron trichloride', 'Iron(II) chloride'],
          right: 1,
          why: 'Three Cl⁻ is −3, so the iron must be +3: iron(III) chloride. Prefixes like tri- are for two nonmetals, and plain "iron chloride" leaves out which ion.',
        },
      },
      {
        lab: {
          title: 'Which solutions carry current?',
          at: 0,
          intro: 'Come to the demonstration table. A small bulb is wired through two metal probes. We will dip them into liquids.',
          steps: [
            { do: 'Dip the probes in distilled water', see: 'The bulb stays dark. Pure water has almost no ions to carry current.' },
            {
              do: 'Dip them in salt water',
              ask: 'The bulb shines brightly. Why?',
              replies: ['Salt melts and makes heat', 'The dissolved Na⁺ and Cl⁻ ions carry the current', 'Salt water is hotter'],
              right: 1,
              why: 'NaCl splits into Na⁺ and Cl⁻ ions in water. Moving ions are the current. No ions, no current.',
            },
            { do: 'Dip them in sugar water', see: 'The bulb stays dark. Sugar dissolves, but as whole molecules, with no charge.' },
            {
              do: 'Dip them in vinegar',
              ask: 'The bulb glows dimly. What does that suggest?',
              replies: ['A few ions form but most molecules stay whole', 'Vinegar is a metal', 'There is no ionic bonding anywhere'],
              right: 0,
              why: 'Acetic acid is a weak acid. It splits into a small share of ions, enough for a dim glow, but most of it stays as whole molecules.',
            },
          ],
          record: 'In your own words: how does the bulb tell ionic compounds from covalent ones?',
          after: 'Chemists call a substance that makes ions in water an electrolyte. Sports drinks use that word too.',
        },
      },
      { say: 'Tip for names: the metal keeps its name and the nonmetal changes its ending. Chlorine becomes chloride, oxygen becomes oxide, sulfur becomes sulfide.' },
      { say: 'Last skill: molar mass with parentheses. The number outside multiplies every atom inside. Write the atom counts in a column and add.' },
      { say: 'Aluminum sulfate is used to clear cloudy water at treatment plants. A plant operator needs its molar mass to work out how much to dose.' },
      {
        solve: {
          title: 'Molar mass of aluminum sulfate',
          prompt: 'Al₂(SO₄)₃ is used in water treatment. Find its molar mass. Al 26.98, S 32.06, O 16.00 g/mol.',
          answer: 342.1,
          tolerance: 0.2,
          unit: 'g/mol',
          hints: ['Count atoms: 2 Al, then the 3 outside the parentheses multiplies S and O₄: 3 S and 12 O.', '2 × 26.98 = 53.96. 3 × 32.06 = 96.18. 12 × 16.00 = 192.00. Add them.'],
          solution: 'Atoms: Al 2, S 3, O 12. 53.96 + 96.18 + 192.00 = 342.14 g/mol.',
        },
      },
      {
        solve: {
          title: 'Count the oxygens',
          prompt: 'Calcium phosphate, Ca₃(PO₄)₂, is in bone. How many oxygen atoms are in one formula unit of it?',
          answer: 8,
          hints: ['The 2 outside the parentheses multiplies everything inside.', 'PO₄ has 4 oxygens. Times 2.'],
          solution: 'PO₄ holds 4 O. There are 2 PO₄ groups, so 4 × 2 = 8 oxygen atoms.',
        },
      },
      {
        note: {
          prompt: 'Write the formula and name of one compound in your kitchen, and how you found its charges.',
          example: 'Baking soda is sodium bicarbonate, NaHCO₃: Na⁺ with HCO₃⁻, one charge each.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An ionic compound is neutral: cross the charges to find the subscripts, and check the total is zero.',
      'Ionic names are metal + nonmetal-ide, with a Roman numeral when the metal can have more than one charge.',
      'Two nonmetals use prefixes: CO₂ is carbon dioxide.',
      'Parentheses multiply: Al₂(SO₄)₃ holds 2 Al, 3 S and 12 O.',
    ],
    words: [
      { term: 'ion', means: 'an atom or group of atoms with a charge, from gaining or losing electrons' },
      { term: 'polyatomic ion', means: 'a group of atoms that carries one charge together, like SO₄²⁻' },
      { term: 'formula unit', means: 'the smallest ratio of ions in an ionic compound, like NaCl' },
      { term: 'electrolyte', means: 'a substance that makes ions in water and so carries current' },
      { term: 'Roman numeral', means: 'in a name, the charge of a metal that can form more than one ion' },
    ],
    homework: {
      deed: 'Decode five ingredient labels into formulas',
      how: '1. Pick five products at home with ingredient lists: baking soda, table salt, an antacid, toothpaste, a vitamin bottle, a cleaner. 2. Find at least five chemical names in them. 3. For each, write the formula you think it has and check it on PubChem (search the name). 4. For two of them, add up the molar mass from the periodic table. 5. Make a table: product, ingredient, formula, ionic or covalent, molar mass. Keep the list.',
      link: 'https://pubchem.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'chem101-7',
    title: 'Lewis structures, shape and polarity: practice',
    minutes: 13,
    goals: [
      'Count valence electrons and draw a Lewis structure for a molecule or ion',
      'Predict a molecule’s shape and whether it is polar',
      'Use polarity to predict what dissolves in what',
    ],
    steps: [
      {
        say: "Today is practice on the hardest part of Unit 1: drawing molecules and reading shape. Pencil and paper out. You build this skill by drawing.",
        board: {
          title: 'CHEM 101 · Lesson 7: Shape and polarity',
          lines: ['Count electrons, then draw', 'Shape from electron groups', 'Polar or not: does the pull cancel?'],
        },
      },
      { say: 'Why bother? Shape and polarity explain why oil and water separate, why soap works and why some chemicals pass through skin and others do not.' },
      {
        say: 'Step one, every time: count valence electrons for the whole molecule. Add one for each negative charge of an ion, subtract one for each positive.',
        board: {
          title: 'Count valence electrons',
          lines: [
            'NH₃: 5 + 3 × 1 = 8',
            'SO₂: 6 + 2 × 6 = 18',
            'NO₃⁻: 5 + 3 × 6 + 1 = 24',
            'NH₄⁺: 5 + 4 × 1 − 1 = 8',
          ],
        },
      },
      { say: 'Step two: put the least electronegative atom in the middle, usually not hydrogen. Join each outer atom with a single bond.' },
      { say: 'Step three: give outer atoms lone pairs until each has eight electrons. Hydrogen only ever gets two.' },
      { say: 'Step four: put any leftovers on the center atom. If the center is still short of eight, turn a lone pair into a double bond.' },
      {
        say: 'Try ammonia. Eight electrons. Nitrogen in the middle, three bonds use six, and the last two form a lone pair on nitrogen.',
        board: {
          title: 'Ammonia, NH₃',
          lines: [
            '3 N–H bonds (6 e⁻) + 1 lone pair on N (2 e⁻) = 8',
            '4 electron groups round N: 3 bonds, 1 lone pair',
            'Shape: trigonal pyramid, like a tripod',
            'The lone pair is a bulge: NH₃ is polar',
          ],
        },
      },
      {
        check: {
          ask: 'How many valence electrons must you place in a Lewis structure of the nitrate ion, NO₃⁻?',
          replies: ['23', '24', '26', '17'],
          right: 1,
          why: 'N has 5, three O have 18 in all, and the minus charge adds 1: 5 + 18 + 1 = 24. Forget the charge and you end up with 23.',
        },
      },
      {
        say: 'Shape comes from counting the groups round the center, bonds and lone pairs alike. They push apart as far as they can.',
        board: {
          title: 'Shape from electron groups',
          lines: [
            '2 groups: linear (CO₂)',
            '3 groups: flat triangle (BF₃) or bent (SO₂)',
            '4 groups: tetrahedral (CH₄), pyramid (NH₃), bent (H₂O)',
            'Lone pairs count as groups but are not drawn in the shape',
          ],
        },
      },
      { say: 'Now polarity, in two questions. Is any bond polar? Do the bond pulls cancel in the shape? A symmetrical shape can cancel its own polar bonds.' },
      {
        say: 'CO₂ has two polar bonds pulling opposite ways, so the pulls cancel and the molecule is nonpolar. Water is bent, so its pulls do not cancel.',
        board: {
          title: 'Polar or nonpolar',
          lines: [
            'CO₂ linear: pulls cancel → nonpolar',
            'CCl₄ tetrahedral: pulls cancel → nonpolar',
            'H₂O bent, NH₃ pyramid → polar',
            'Polar dissolves polar. Nonpolar dissolves nonpolar.',
          ],
        },
      },
      {
        check: {
          ask: 'CCl₄ has four polar C–Cl bonds. Is the molecule polar?',
          replies: ['Yes, polar bonds always make a polar molecule', 'No, the bond pulls cancel in its tetrahedral shape', 'Yes, because chlorine is large'],
          right: 1,
          why: 'Four equal pulls point to the corners of a tetrahedron and cancel each other. Polar bonds do not guarantee a polar molecule. Shape matters.',
        },
      },
      {
        lab: {
          title: 'Like dissolves like, at the hood',
          at: 1,
          intro: 'Come to the fume hood. Tobias has water, cooking oil, ethanol and food coloring. We will use shape and polarity to predict first.',
          steps: [
            {
              do: 'Pour oil into water',
              see: 'The oil floats in a separate layer, however hard you shake. Shaken, it breaks into droplets and slowly gathers again.',
            },
            {
              do: 'Drip food coloring in',
              ask: 'The water-based coloring spreads through the water but not the oil. Why?',
              replies: ['Both are polar, so the dye stays with the water', 'Oil attracts dye strongly', 'Dye cannot dissolve in anything'],
              right: 0,
              why: 'Water and the dye are polar and like each other. Oil is nonpolar, so the dye stays out of it.',
            },
            { do: 'Add ethanol to water', see: 'They mix completely, with no layers. Ethanol has a polar –OH end that sticks to water.' },
            {
              do: 'Add ethanol to the oil',
              ask: 'Ethanol also has a nonpolar carbon end. Does it mix with oil a little?',
              replies: ['It does, a little, because of that carbon end', 'Never, since it is polar', 'Only when frozen'],
              right: 0,
              why: 'Ethanol is a bridge: its –OH end likes water and its carbon end likes oil. That is why alcohol and soap can carry oils away.',
            },
          ],
          record: 'In your own words: how did you use polarity to predict each mixture?',
          after: 'Good. Soap has a polar head and a nonpolar tail, so it ties oil to water. That is how it washes.',
        },
      },
      { say: 'A catch before the problem: a lone pair counts when you decide the shape, even though you draw only the atoms.' },
      { say: 'And a habit: after drawing, recount the electrons. If your picture shows 30 and the count said 32, something is missing.' },
      {
        solve: {
          title: 'Total valence electrons',
          prompt: 'How many valence electrons are in the sulfate ion, SO₄²⁻? S has 6 and O has 6.',
          answer: 32,
          hints: ['One sulfur and four oxygens.', '6 + 4 × 6 = 30, then add 2 for the 2− charge.'],
          solution: 'S: 6. Four O: 24. The 2− charge adds 2. Total 6 + 24 + 2 = 32 electrons.',
        },
      },
      {
        solve: {
          title: 'Lone pairs on nitrogen',
          prompt: 'In the Lewis structure of ammonia, NH₃, how many lone pairs are on the nitrogen atom?',
          answer: 1,
          hints: ['Eight electrons in all. Three N–H bonds use six of them.', 'The last two electrons are one pair.'],
          solution: 'NH₃ has 8 valence electrons. Three bonds use 6, leaving 2: one lone pair on nitrogen.',
          after: 'That one lone pair is why ammonia is pyramidal and polar.',
        },
      },
      {
        note: {
          prompt: 'Draw the Lewis structure of water and write whether it is polar and why.',
          example: 'H₂O: 8 electrons, two bonds, two lone pairs on O, bent, so polar.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Count valence electrons for the whole molecule first, adjusting for any charge.',
      'Bonds and lone pairs both count as electron groups when you pick the shape.',
      'A molecule is polar only if it has polar bonds that do not cancel in its shape.',
      'Like dissolves like: polar with polar, nonpolar with nonpolar, and molecules with both ends bridge the two.',
    ],
    words: [
      { term: 'valence electrons', means: 'the outer electrons that take part in bonding' },
      { term: 'lone pair', means: 'two electrons on one atom not shared in a bond' },
      { term: 'electron group', means: 'a bond or lone pair around a central atom' },
      { term: 'polar molecule', means: 'a molecule with one end slightly negative and one slightly positive' },
      { term: 'trigonal pyramid', means: 'the shape of NH₃: three bonds and one lone pair' },
    ],
    homework: {
      deed: 'Draw six Lewis structures and check them in a simulation',
      how: '1. On paper, count valence electrons and draw Lewis structures for H₂O, CO₂, NH₃, CH₄, N₂ and O₂. 2. Under each, write its shape and polar or nonpolar. 3. Open the free PhET Molecule Shapes simulation, build each molecule and compare your shapes with what it shows. 4. Correct anything that differs and write one line about why. 5. Keep the sheet.',
      link: 'https://phet.colorado.edu/en/simulations/molecule-shapes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'chem101-8',
    title: 'Gases, solutions and heat: checking your work',
    minutes: 12,
    goals: [
      'Keep units straight in gas law, molarity and heat problems',
      'Estimate an answer first to catch a wrong one',
      'Report an answer with sensible significant figures',
    ],
    steps: [
      {
        say: "Last lesson of the Practice unit. You can do the math. Today it is about getting it right every time, the habit of a working chemist.",
        board: {
          title: 'CHEM 101 · Lesson 8: Checking your work',
          lines: ['Units first', 'Estimate before you calculate', 'Does the answer make sense?'],
        },
      },
      { say: 'Most lost points in chemistry are not hard math. They are the wrong units, a forgotten conversion, or an answer nobody questioned.' },
      {
        say: 'Rule one: write the units on every number, and let them cancel. If the units do not come out right, the method is wrong.',
        board: {
          title: 'Traps in units',
          lines: [
            'Temperature in gas laws: kelvin, K = °C + 273.15',
            'Volume in molarity: liters, not mL',
            'Gas constant R = 0.08206 L·atm/(mol·K)',
            'Heat: q = m × c × ΔT, with c = 4.184 J/(g·°C) for water',
          ],
        },
      },
      { say: 'Gas laws need kelvin because the volume of a gas is proportional to absolute temperature. Celsius has its zero in the wrong place.' },
      {
        check: {
          ask: 'You use PV = nRT with the temperature 20 °C. What should you put in for T?',
          replies: ['20', '293', '253', '68'],
          right: 1,
          why: '20 + 273 = 293 K. Using 20 would say the gas is nearly at absolute zero. Always convert to kelvin before you plug in.',
        },
      },
      {
        say: 'Rule two: estimate first. A rough answer to one digit tells you quickly if your calculator answer is crazy.',
        board: {
          title: 'Worked case: gas in a bottle',
          lines: [
            'How many mol in 0.500 L at 1.00 atm and 293 K?',
            'Estimate: 1 mol is about 24 L, so 0.5 L is about 0.02 mol',
            'Calculate: n = PV/RT = 0.500 ÷ (0.08206 × 293)',
            'n = 0.0208 mol. Close to the estimate, so it is believable.',
          ],
        },
      },
      { say: 'Rule three: significant figures. Report no more digits than the least precise measurement you started with.' },
      {
        say: 'A kitchen scale that reads to a whole gram does not give you a result good to four digits. Rounding honestly is part of being believed.',
        board: {
          title: 'Sensible rounding',
          lines: [
            '0.500 L has 3 significant figures',
            'The answer keeps 3: 0.0208 mol',
            'Round only at the very end',
            'Keep extra digits in the middle of a problem',
          ],
        },
      },
      {
        check: {
          ask: 'A calculator gives 0.020781 mol from data good to 3 figures. How do you report it?',
          replies: ['0.020781 mol', '0.02 mol', '0.0208 mol'],
          right: 2,
          why: 'Three significant figures: 0.0208. Writing 0.020781 claims a precision you never measured, and 0.02 throws away a figure you had.',
        },
      },
      {
        say: 'Rule four: ask if it makes sense. A salt solution cannot be a hundred molar. Warming a cup of water takes thousands of joules, not billions.',
        board: {
          title: 'Sense checks',
          lines: [
            'Molarity: table salt tops out near 6 M',
            'Warming 200 g of water 50 °C: about 40,000 J',
            'A mole of gas near room temperature: about 24 L',
            'Yields cannot pass 100%',
          ],
        },
      },
      { say: 'This is how real labs work. A technician who gets a surprising number checks it before sending it on, because someone will act on it.' },
      { say: 'When an answer fails the sense check, do not just redo the arithmetic. Reread the question and check each unit first.' },
      { say: 'Keep a short list of these sense numbers in your notebook. Ten minutes of memorizing saves you from a hundred silly errors.' },
      { say: 'Two problems now. Do the estimate first on paper for each, then calculate, then compare the two.' },
      {
        solve: {
          title: 'Mass of salt for a solution',
          prompt: 'How many grams of NaCl (58.44 g/mol) are needed to make 250 mL of 0.100 M solution?',
          answer: 1.46,
          tolerance: 0.01,
          unit: 'g',
          hints: ['Estimate: 0.1 mol/L × 0.25 L is about 0.025 mol. Times about 58 g/mol is about 1.5 g.', 'Moles = 0.100 × 0.250 = 0.0250. Then multiply by 58.44.'],
          solution: '250 mL = 0.250 L. Moles = 0.100 mol/L × 0.250 L = 0.0250 mol. Mass = 0.0250 × 58.44 = 1.46 g.',
        },
      },
      {
        solve: {
          title: 'Heat to warm a pot of water',
          prompt: 'How much heat is needed to warm 200 g of water from 20 °C to 70 °C? Use c = 4.184 J/(g·°C) and give the answer in kilojoules.',
          answer: 41.84,
          tolerance: 0.1,
          unit: 'kJ',
          hints: ['ΔT is the final minus the starting temperature: 70 − 20.', '200 × 4.184 × 50 is in joules. Divide by 1000 for kilojoules.'],
          solution: 'ΔT = 50 °C. q = 200 g × 4.184 J/(g·°C) × 50 °C = 41,840 J = 41.84 kJ.',
          after: 'About 42 kJ. A kettle does that in under a minute, which fits your sense check.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe three habits that catch a wrong answer before you hand it in.',
          look: ['units', 'estimate', 'significant', 'sense'],
          model: 'Write the units on every number and check they cancel. Estimate roughly first and compare. Check the answer is believable and rounded to sensible significant figures.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write units on every number and let them cancel. Gas laws need kelvin, molarity needs liters.',
      'Estimate first, then calculate, then compare the two.',
      'Report only as many significant figures as your least precise measurement.',
      'If an answer fails the sense check, reread the question before redoing the arithmetic.',
    ],
    words: [
      { term: 'significant figures', means: 'the digits of a measurement that mean something, which set how many an answer may show' },
      { term: 'kelvin', means: 'the absolute temperature scale used in gas laws, zero at absolute zero' },
      { term: 'dimensional analysis', means: 'following units through a calculation so they cancel to the one wanted' },
      { term: 'estimate', means: 'a rough answer to one digit, used to catch a big mistake' },
    ],
    homework: {
      deed: 'Make a salt solution, work out its molarity, and judge the error',
      how: '1. Weigh 20 g of table salt on a kitchen scale (a teaspoon of fine salt is about 6 g, so roughly 3 to 4). 2. Dissolve it in a little water in a 1-liter jar or measuring jug, then add water up to the 1 L mark. 3. Work out the moles of NaCl (58.44 g/mol) and the molarity in mol/L. 4. A kitchen scale may be off by 1 g: compute the molarity if you had really used 19 g and 21 g, and write the range. 5. Seawater is roughly 0.6 M salt: write one sentence comparing yours. Keep your calculation page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'chem101-9',
    title: 'On the job: reading a label and a safety data sheet',
    minutes: 13,
    goals: [
      'Read a product label’s signal word, pictograms and hazard statements',
      'Find storage, protection and reactivity facts in a safety data sheet',
      'Explain why some everyday products must never be mixed',
    ],
    steps: [
      {
        say: "Welcome to Unit 3. From here we use chemistry the way people are paid to. Each lesson is one real case, and you finish by telling someone about it.",
        board: {
          title: 'CHEM 101 · Lesson 9: Labels and the SDS',
          lines: ['Unit 3 · On the Job', "Today's case: the supply closet", 'Tools: the label, pictograms, the SDS'],
        },
      },
      { say: 'Today you have started at a cleaning company. Your supervisor says: put the bleach and the toilet bowl cleaner on the same cart. Should you?' },
      {
        say: 'Start with what the law gives you. In the U.S., workers have a right to know what is in the chemicals they use.',
        board: {
          title: 'The right to know',
          lines: [
            'Hazard Communication Standard, from OSHA',
            'Containers carry a standard label',
            'The employer keeps a safety data sheet (SDS)',
            'Workers are trained to read both',
          ],
        },
      },
      { say: 'The label comes first. It is on the bottle and you can read it in ten seconds, before you ever open it.' },
      {
        say: 'Every hazardous product label has the same parts, in the same style, worldwide. Learn the pattern once and you can read any of them.',
        board: {
          title: 'Parts of a label',
          lines: [
            'Signal word: Danger (more serious) or Warning',
            'Pictogram: a symbol in a red diamond',
            'Hazard statement: "Causes severe skin burns"',
            'Precautions: gloves, goggles, do not mix',
            'Maker’s name and a phone number',
          ],
        },
      },
      {
        check: {
          ask: 'A cleaner’s label says Danger and shows a corrosion pictogram. What should you expect?',
          replies: ['It can burn skin and eyes, so wear goggles and gloves', 'It is flammable, so keep it near a flame', 'It is safe to touch if you wash afterward'],
          right: 0,
          why: 'The corrosion symbol means it can burn skin, damage eyes or eat metal. Danger is the stronger signal word. The label tells you how to protect yourself.',
        },
      },
      { say: 'A label is a summary. The safety data sheet is the whole story. The SDS always has sixteen sections in the same order, so you can find things fast.' },
      {
        say: 'You do not read all sixteen. You learn where to look for the question at hand.',
        board: {
          title: 'The SDS: sixteen sections',
          lines: [
            '1 Identification · 2 Hazards · 3 Ingredients',
            '4 First aid · 5 Fire · 6 Spills',
            '7 Handling and storage · 8 Protection',
            '9 Properties · 10 Stability and reactivity',
            '11 to 16: health data, disposal, transport, rules',
          ],
        },
      },
      { say: 'For our question, go to Section 10, reactivity. It lists what a chemical must not touch. Section 7 covers how to store it.' },
      {
        say: 'Here is why this matters. Household bleach is sodium hypochlorite in water. Many toilet bowl cleaners are acids. Together they make chlorine gas.',
        board: {
          title: 'Bleach plus acid',
          lines: [
            'Bleach: NaOCl in water',
            'Acid cleaner: often HCl or another acid',
            'NaOCl + 2 HCl → NaCl + Cl₂ + H₂O',
            'Cl₂ is a toxic gas that burns lungs and eyes',
            'Bleach with ammonia makes other toxic gases',
          ],
        },
      },
      {
        check: {
          ask: 'The cart is tight, so a coworker offers to store the bleach and toilet cleaner on one shelf. What do you say?',
          replies: ['Fine, if the caps are tight', 'Keep them apart and never mix them, even by accident', 'Fine, as long as it is cold'],
          right: 1,
          why: 'A leak or a tipped bottle could mix them. Storing reactive products apart is the standard answer, and the SDS says so in Sections 7 and 10.',
        },
      },
      {
        lab: {
          title: 'Reading a bleach label and SDS',
          at: 1,
          intro: 'Come to the fume hood. Tobias has a bottle of bleach and its safety data sheet. We will find the answers a cleaner needs.',
          steps: [
            { do: 'Read the bleach label', see: 'The signal word is Danger, with a corrosion pictogram. A line reads: causes serious eye damage, do not mix with other products.' },
            {
              do: 'Open the SDS to Section 10',
              ask: 'Under what to avoid, Section 10 lists strong acids and ammonia products. What does that mean for storage?',
              replies: ['Keep it away from them on the cart and the shelf', 'Add them for a stronger clean', 'Nothing, it is only a warning for chemists'],
              right: 0,
              why: 'Section 10 names what it reacts with. Your job is to keep those products apart in storage and in use.',
            },
            {
              do: 'Turn to Section 8',
              ask: 'What protection does it call for when handling the concentrate?',
              replies: ['Splash goggles and chemical-resistant gloves', 'A paper dust mask only', 'Nothing for short jobs'],
              right: 0,
              why: 'Section 8 lists personal protective equipment, called PPE. Eyes and skin are the risk, so goggles and gloves.',
            },
            { do: 'Check Section 4 for first aid', see: 'Eyes: rinse with water for at least 15 minutes and get medical help. In the U.S., Poison Help is 1-800-222-1222.' },
          ],
          record: 'In your own words: which three sections of an SDS would you check first for a new cleaner?',
          after: 'Good. Reading Sections 2, 7, 8 and 10 on a new product takes two minutes and prevents most accidents.',
        },
      },
      { say: 'Now put a number on it. Suppose a spill mixes 0.20 mol of the hypochlorite in the bleach with excess acid.' },
      {
        solve: {
          title: 'Chlorine from a spill',
          prompt: 'How many grams of Cl₂ (70.90 g/mol) form from 0.20 mol of NaOCl with excess HCl? `NaOCl + 2 HCl → NaCl + Cl₂ + H₂O`.',
          answer: 14.2,
          tolerance: 0.1,
          unit: 'g',
          hints: ['Look at the coefficients: one NaOCl gives one Cl₂.', 'So 0.20 mol of Cl₂. Multiply by the molar mass 70.90.'],
          solution: 'The ratio is 1 : 1, so 0.20 mol of NaOCl gives 0.20 mol of Cl₂. 0.20 × 70.90 g/mol = 14.2 g.',
          after: 'About 14 g, or nearly 5 liters of gas at room temperature. In a small bathroom, that is dangerous.',
        },
      },
      { say: 'Ethics of the job: if you see two products stored where they could mix, you say so. Telling your supervisor is part of the work.' },
      { say: 'And never test it yourself. You do not need to mix them to learn this. The SDS exists so nobody has to find out the hard way.' },
      {
        note: {
          prompt: 'Write three sentences to your supervisor: what you found, why it matters, and what you suggest.',
          example: 'The bleach and toilet cleaner can make chlorine gas if they mix. Section 10 says so. I suggest we keep them on separate shelves and carts.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A label shows a signal word, pictograms, hazard statements and precautions in a standard form.',
      'The safety data sheet has sixteen fixed sections. Check 2 (hazards), 7 (storage), 8 (protection) and 10 (reactivity) first.',
      'Bleach with acid makes chlorine gas, and bleach with ammonia makes other toxic gases. Never mix cleaners.',
      'You report unsafe storage. That is part of the job.',
    ],
    words: [
      { term: 'SDS', means: 'safety data sheet: the sixteen-section document on a hazardous chemical’s dangers and handling' },
      { term: 'pictogram', means: 'a symbol in a red diamond that shows the kind of hazard' },
      { term: 'signal word', means: 'Danger or Warning on a label, showing how serious the hazard is' },
      { term: 'PPE', means: 'personal protective equipment, like goggles and gloves' },
      { term: 'incompatible', means: 'two chemicals that react dangerously if they touch' },
    ],
    homework: {
      deed: 'Check three products at home and list what must never mix',
      how: '1. Pick three products from under your sink or in the garage (a bleach or cleaner, a drain or toilet cleaner, a window cleaner). 2. Photograph or copy each label: signal word, pictograms, one hazard statement. 3. Look up each one’s SDS on the maker’s website and note what Section 10 says it must not touch. 4. Make a one-page list: product, hazard, never mix with, where it is stored. 5. Move anything stored with something it should not touch. Do not mix any of them to test.',
      link: 'https://www.osha.gov/hazcom',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'chem101-10',
    title: 'On the job: making solutions in a lab',
    minutes: 13,
    goals: [
      'Prepare a solution of a given molarity from a solid',
      'Dilute a stock solution using C₁V₁ = C₂V₂',
      'Label a solution and record its preparation in a notebook',
    ],
    steps: [
      {
        say: "Case for today: a lab technician's morning. The skills are the molarity you already know. What an employer pays for is care and a clean record.",
        board: {
          title: 'CHEM 101 · Lesson 10: Making solutions',
          lines: ['On the Job: a technician at a water lab', 'From a solid', 'From a stock: dilution', 'Label it and write it down'],
        },
      },
      { say: 'You work at a water-testing company. Your lead leaves a note: please make 500 mL of 0.100 M NaCl, and 250 mL of 0.50 M HCl from the 6.0 M stock.' },
      { say: 'Labs make solutions every day to calibrate instruments and run tests. Get it wrong and every result after it is wrong too.' },
      {
        say: 'First, the salt. Work out the moles from the molarity and volume, then the grams. Then weigh it and dissolve it.',
        board: {
          title: 'From a solid',
          lines: [
            'moles = M × L = 0.100 × 0.500 = 0.0500 mol',
            'grams = 0.0500 × 58.44 = 2.92 g NaCl',
            'Weigh it, dissolve in less water than you need',
            'Fill to the mark of a volumetric flask',
          ],
        },
      },
      { say: 'Why dissolve first, then fill to the mark? The mark gives the volume of the whole solution, salt included. Adding 500 mL on top makes too much.' },
      { say: 'A volumetric flask holds exactly one volume at its mark. The marks on a beaker are rough, good for "about", never for a solution that must be exact.' },
      {
        check: {
          ask: 'You drop 2.92 g of salt into a beaker, add 500 mL of water and stop. Is it a true 0.100 M solution?',
          replies: ['Yes: 500 mL of water is 500 mL of solution', 'Not exactly: the salt adds volume, so make up to 500 mL in a volumetric flask', 'No: salt shrinks the volume'],
          right: 1,
          why: 'Molarity uses the volume of the finished solution. The dissolved salt takes up space, so you dissolve first and then fill to the mark.',
        },
      },
      {
        say: 'Now the acid. The 6.0 M HCl is a stock, a strong solution you dilute. Adding water changes the volume but not the moles of acid.',
        board: {
          title: 'From a stock: dilution',
          lines: [
            'Moles stay the same: M₁V₁ = M₂V₂',
            '6.0 M × V₁ = 0.50 M × 250 mL',
            'V₁ = 0.50 × 250 ÷ 6.0 = 20.8 mL of stock',
            'Add stock to some water, then fill to 250 mL',
          ],
        },
      },
      { say: 'Safety rule: acid goes into water, never water into acid. Concentrated acid can spatter. Goggles, gloves and a lab coat, and work in the hood.' },
      { say: 'Then mix it. Cap the flask and turn it over ten times. An unmixed solution is stronger at the bottom than at the top.' },
      {
        check: {
          ask: 'You dilute 25 mL of a 4.0 M stock up to 100 mL. What is the new molarity?',
          replies: ['16 M', '4.0 M', '1.0 M', '0.16 M'],
          right: 2,
          why: 'M₂ = M₁V₁ ÷ V₂ = 4.0 × 25 ÷ 100 = 1.0 M. The volume grew four times, so the concentration fell to a quarter.',
        },
      },
      {
        say: 'Last piece, and the one that sets a professional apart: the record. A solution nobody can trace is a solution nobody can trust.',
        board: {
          title: 'Label and notebook',
          lines: [
            'Label: name, concentration, date, initials, hazard',
            'Notebook: what, how much, who, when',
            'Write it as you go, in pen, never later',
            'A mistake gets one line through it, never an eraser',
          ],
        },
      },
      {
        lab: {
          title: 'Weighing salt and filling a flask',
          at: 2,
          intro: 'Come to the balance table. Amara will show how a technician weighs 2.92 g and makes up a 500 mL flask.',
          steps: [
            { do: 'Put a weigh boat on the pan and press tare', see: 'The display reads 0.000 g with the empty boat on it.' },
            { do: 'Tap in salt a little at a time', see: 'The display creeps up: 2.5, 2.8, 2.9. The last few crystals take patience.' },
            {
              do: 'Stop at 2.931 g',
              ask: 'You wanted 2.922 g but the display shows 2.931 g. What does a careful technician do?',
              replies: ['Record 2.931 g and work out the true molarity from it', 'Write 2.922 g, since that was the plan', 'Throw it out and start again every time'],
              right: 0,
              why: 'A notebook records what you did, not what you meant to do. 2.931 g is 0.0502 mol, so the solution is about 0.100 M. Write the real number.',
            },
            { do: 'Rinse the boat into the flask with water', see: 'A little water washes every last crystal into the flask. Swirl until all of it has dissolved.' },
            {
              do: 'Add water with a dropper near the top',
              ask: 'Where should the bottom of the curved surface of the liquid sit?',
              replies: ['Exactly on the mark, read at eye level', 'A little above the mark', 'Anywhere near the neck'],
              right: 0,
              why: 'The bottom of the curve, the meniscus, sits on the line when you read at eye level. A little over means too dilute.',
            },
          ],
          record: 'In your own words: why do you record the mass you actually weighed?',
          after: 'Good. Label the flask, cap it and write the entry now. Tomorrow you will not remember the third decimal.',
        },
      },
      {
        solve: {
          title: 'Stock acid to measure out',
          prompt: 'How many milliliters of 6.0 M HCl stock are needed to make 250 mL of 0.50 M HCl? Use `M₁V₁ = M₂V₂`.',
          answer: 20.8,
          tolerance: 0.1,
          unit: 'mL',
          hints: ['Known: M₁ = 6.0, M₂ = 0.50, V₂ = 250 mL. You want V₁.', 'V₁ = M₂ × V₂ ÷ M₁ = 0.50 × 250 ÷ 6.0.'],
          solution: 'V₁ = M₂V₂ ÷ M₁ = 0.50 × 250 ÷ 6.0 = 20.8 mL. Add the stock to about 150 mL of water, then fill to 250 mL.',
        },
      },
      {
        solve: {
          title: 'Salt for a bigger batch',
          prompt: 'How many grams of NaCl (58.44 g/mol) are needed to make 2.00 L of 0.150 M solution?',
          answer: 17.5,
          tolerance: 0.05,
          unit: 'g',
          hints: ['Moles = molarity × liters = 0.150 × 2.00.', '0.300 mol times 58.44 g/mol.'],
          solution: 'Moles = 0.150 mol/L × 2.00 L = 0.300 mol. Mass = 0.300 × 58.44 = 17.5 g.',
        },
      },
      { say: 'Sense check as you go: 17.5 g for two liters is believable. 175 g would be wrong by a factor of ten. If a number looks off, stop and ask.' },
      { say: 'The handoff: tell your lead what you made, how much, where it is, and the one thing to know. A good note takes four lines.' },
      {
        note: {
          prompt: 'Write the notebook entry for the salt solution: date, what, amounts, how, and your initials.',
          example: 'Today. 0.100 M NaCl, 500 mL. Weighed 2.931 g NaCl (58.44 g/mol), dissolved, filled to the mark. About 0.1003 M. A.B.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'For a solution from a solid: moles = M × L, grams = moles × molar mass, dissolve, then fill to the flask’s mark.',
      'Dilution keeps the moles: M₁V₁ = M₂V₂. Acid goes into water, never the reverse.',
      'Record the mass you really weighed, and work out the true concentration from it.',
      'Every solution gets a label and a notebook entry made at the time.',
    ],
    words: [
      { term: 'stock solution', means: 'a concentrated solution that is diluted to make weaker ones' },
      { term: 'dilution', means: 'adding solvent to lower the concentration, keeping the moles the same' },
      { term: 'volumetric flask', means: 'a flask that holds one exact volume at its mark' },
      { term: 'meniscus', means: 'the curve at the top of a liquid; you read its bottom' },
      { term: 'tare', means: 'to set a balance to zero with an empty container on it' },
    ],
    homework: {
      deed: 'Dilute a drink concentrate and keep a proper record',
      how: '1. Choose a drink concentrate you would normally drink (squash, cordial or syrup). 2. Measure 50 mL with a measuring cup, then add water until the total is 250 mL. 3. Use M₁V₁ = M₂V₂ to work out how strong it is compared with the original (50 × 100% = 250 × ?). 4. In pen, write a notebook entry: date, what, amounts, result, your initials. 5. Label the jar with name, strength, date and initials. Use clean utensils.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'chem101-11',
    title: 'On the job: quality control and honest measurements',
    minutes: 12,
    goals: [
      'Find the mean and standard deviation of repeated measurements',
      'Tell precision from accuracy and a systematic from a random error',
      'Report a result and its limits to a manager',
    ],
    steps: [
      {
        say: "Case for today: quality control. Much of chemistry as a job is measuring, then telling someone what you measured and whether to trust it.",
        board: {
          title: 'CHEM 101 · Lesson 11: Quality control',
          lines: ['On the Job: a bagging line', 'Mean and spread', 'Calibration and error', 'Report it to the line manager'],
        },
      },
      { say: 'You are a quality-control technician at a plant that bags baking soda. Each bag is labeled 500 g. Every hour you weigh five bags and report.' },
      { say: 'Companies need to know the product is what the label says, and that your numbers can be trusted. You are that check, for the whole shift.' },
      {
        say: 'Your five bags. First, the average, called the mean. Add them and divide by how many there are.',
        board: {
          title: 'Your data',
          lines: [
            'Bag masses in g: 502, 499, 503, 501, 500',
            'Mean = (502+499+503+501+500) ÷ 5 = 501.0 g',
            'In a spreadsheet: =AVERAGE(B2:B6)',
            'The label says 500 g. The mean is a little above it,',
            'but one bag, 499 g, is 1 g under. Report that too.',
          ],
        },
      },
      { say: 'The mean alone is not enough. Two lines could both average 501 g, one steady and one wild. The spread tells you which you have.' },
      {
        say: 'The standard deviation is the typical distance from the mean. Small means steady. The sample version divides by one less than the count.',
        board: {
          title: 'Spread',
          lines: [
            'Each bag minus the mean: +1, −2, +2, 0, −1',
            'Square them and add: 1 + 4 + 4 + 0 + 1 = 10',
            's = √(10 ÷ 4) = 1.58 g',
            'In a spreadsheet: =STDEV.S(B2:B6)',
          ],
        },
      },
      {
        check: {
          ask: 'The standard deviation of your five bags is small. What does that tell you?',
          replies: ['The bags are close to each other in mass', 'The scale is calibrated correctly', 'The mean equals the label'],
          right: 0,
          why: 'Standard deviation measures scatter, how close repeated results are to each other. It says nothing by itself about whether the scale reads true.',
        },
      },
      { say: 'Close to each other is precision. Close to the true value is accuracy. They are different, and you need both.' },
      {
        say: 'A scale that reads 2 g heavy every time is very precise and not accurate. That is a systematic error, one that pushes every result the same way.',
        board: {
          title: 'Precision and accuracy',
          lines: [
            'Precise: results agree with each other',
            'Accurate: results agree with the true value',
            'Random error: scatter, averages out',
            'Systematic error: same push every time, never averages out',
          ],
        },
      },
      { say: 'You catch a systematic error by calibrating. Before the shift you weigh a certified 500 g check weight. It reads 500.0 g. Good. Write it down.' },
      {
        check: {
          ask: 'A 500.0 g check weight reads 500.6 g, and a second check weight also reads 0.6 g high. What kind of error is that?',
          replies: ['A systematic error: the balance needs calibrating', 'A random error that will average out', 'No error, round it away'],
          right: 0,
          why: 'The same offset every time is systematic. Averaging more bags will not fix it. You report it and have the balance calibrated.',
        },
      },
      {
        say: 'Percent error compares a result to the true value: the difference, divided by the true value, times 100. For 500.6 against 500.0 it is 0.12 percent.',
        board: {
          title: 'Percent error',
          lines: [
            '% error = |measured − true| ÷ true × 100',
            '|500.6 − 500.0| ÷ 500.0 × 100 = 0.12%',
            'Whether that is acceptable is the company’s call',
            'You report it either way',
          ],
        },
      },
      { say: 'Ethics: a result outside what the company allows is reported as it is. Rounding it to look good is falsifying data, and it ends careers.' },
      {
        solve: {
          title: 'Mean of the five bags',
          prompt: 'The bag masses are 502, 499, 503, 501 and 500 g. What is the mean mass?',
          answer: 501.0,
          tolerance: 0.1,
          unit: 'g',
          hints: ['Add all five masses.', 'The sum is 2505. Divide by 5.'],
          solution: '502 + 499 + 503 + 501 + 500 = 2505 g. 2505 ÷ 5 = 501.0 g.',
        },
      },
      {
        solve: {
          title: 'Spread of the five bags',
          prompt: 'Find the sample standard deviation of 502, 499, 503, 501 and 500 g. The mean is 501.0 g.',
          answer: 1.58,
          tolerance: 0.02,
          unit: 'g',
          hints: ['Subtract 501 from each: +1, −2, +2, 0, −1. Square each and add.', 'The sum of squares is 10. Divide by 4, then take the square root.'],
          solution: 'Squared deviations: 1, 4, 4, 0, 1 → sum 10. Variance = 10 ÷ (5 − 1) = 2.5. s = √2.5 = 1.58 g.',
        },
      },
      { say: 'Now tell the line manager. A good report gives the result, how steady it is, whether it meets the label and what next. Keep it short.' },
      {
        code: {
          title: 'Report the batch',
          kind: 'write',
          prompt: 'Write a short message to your line manager about the five bags: the mean, the spread, whether it meets the 500 g label, and what you recommend next.',
          starter: 'The bags are fine.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'States the mean (501)', uses: '501' },
            { name: 'Mentions the spread', uses: 'standard deviation|spread|1\\.5|1\\.6', flags: 'i' },
            { name: 'Says whether it meets the label', uses: 'meets|within|above|passes', flags: 'i' },
            { name: 'Recommends a next step', uses: 'recommend|suggest|next', flags: 'i' },
          ],
          hints: [
            'Open with who and what: the hourly check on the baking soda line.',
            'Give the mean (501.0 g) and the standard deviation (about 1.6 g), then say whether the bags meet the 500 g label.',
          ],
          solution: 'Hi Dana, the 10 a.m. check on the baking soda line is done. Five bags averaged 501.0 g with a standard deviation of 1.6 g, so the mean is above the 500 g label, though one bag, at 499 g, was 1 g under. The check weight read 500.0 g before I started. I recommend we keep the same fill setting, and I will weigh five more at 11 a.m.',
          after: 'That is a report a manager can use: the number, how much to trust it, and what happens next.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a random and a systematic error, with an example?',
          example: 'A shaky hand gives random scatter. A scale that always reads 0.6 g too heavy is systematic.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The mean tells you the center and the standard deviation tells you the spread. Report both.',
      'Precision is agreement among results. Accuracy is agreement with the true value.',
      'A systematic error needs calibration against a known standard. A random error averages out.',
      'Report results as measured, with their limits. Never round a bad number into a good one.',
    ],
    words: [
      { term: 'mean', means: 'the average: the sum of the values divided by how many there are' },
      { term: 'standard deviation', means: 'a measure of how far values typically sit from their mean' },
      { term: 'precision', means: 'how close repeated measurements are to each other' },
      { term: 'accuracy', means: 'how close a measurement is to the true value' },
      { term: 'calibration', means: 'checking an instrument against a known standard' },
      { term: 'percent error', means: 'the difference from the true value as a percent of the true value' },
    ],
    homework: {
      deed: 'Run your own quality check on a store-bought product',
      how: '1. Pick a packaged food sold by weight, at least 30 g a pack (snack bags, candy bars, instant noodle packs): a one-gram step on a tiny pack tells you nothing. 2. Weigh five packs on a kitchen scale, then eat or empty each, weigh the wrapper, and subtract, so you have the contents of each. 3. In a spreadsheet, compute =AVERAGE and =STDEV.S for the five. 4. Compare the mean with the amount printed on the label. 5. Write three sentences like a report: the mean, the spread, and whether it meets the label. Note that a kitchen scale may only read to the nearest gram. A few packs under the label prove nothing about the maker, so say only what your five showed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'chem101-12',
    title: 'On the job: gases, cylinders and safe rooms',
    minutes: 13,
    goals: [
      'Use the ideal gas law to find the volume of gas in a cylinder',
      'Work out how much of a room’s air a leak would become',
      'Explain the safety steps for compressed gas in the workplace',
    ],
    steps: [
      {
        say: "Case for today: a café with a soda fountain. Someone on the staff has to understand the gas tank in the back room, and today that is you.",
        board: {
          title: 'CHEM 101 · Lesson 12: Gases on the job',
          lines: ['On the Job: the café’s CO₂ tank', 'How much gas is in it', 'When a leak is dangerous', 'Telling the manager'],
        },
      },
      { say: 'The manager asks two things: how much gas is in a full tank of CO₂, and is the storeroom safe if the tank leaks?' },
      { say: 'Cafés, breweries and restaurants run on compressed gases. Someone should know what is in the cylinder and what happens if it leaks.' },
      {
        say: 'First, the amount. A full food-grade cylinder holds 20 lb of CO₂, which is 9.07 kg. Use the molar mass to get moles, then the gas law to get volume.',
        board: {
          title: 'The cylinder',
          lines: [
            'moles = 9,070 g ÷ 44.01 g/mol = 206 mol',
            'V = nRT ÷ P at 293 K and 1.00 atm',
            'V = 206 × 0.08206 × 293 ÷ 1.00',
            'V ≈ 4,950 L of gas',
          ],
        },
      },
      { say: 'Nearly five thousand liters of gas from a tank one person can move on a hand truck. It is stored mostly as liquid and turns to gas when released.' },
      {
        check: {
          ask: 'Why can a small cylinder hold thousands of liters of gas?',
          replies: ['The gas is compressed, mostly as a liquid, and expands when released', 'CO₂ weighs almost nothing', 'The ideal gas law does not apply to cylinders'],
          right: 0,
          why: 'Under high pressure the CO₂ is mostly liquid. Released at atmospheric pressure it expands to a huge volume. The gas law gives that volume.',
        },
      },
      { say: 'Now the storeroom. Suppose the whole tank leaks into a sealed room 3 m by 3 m by 2.5 m. That room holds 22.5 cubic meters, or 22,500 liters.' },
      {
        say: 'Divide the gas by the room to see how much of the air it would become. Assume the sealed room mixes well, to see the worst case.',
        board: {
          title: 'Is the room safe?',
          lines: [
            'Gas released: about 4,950 L of CO₂',
            'Room: 3 × 3 × 2.5 = 22.5 m³ = 22,500 L',
            'Share of the air: 4,950 ÷ 22,500 ≈ 22% CO₂',
            'Normal air holds about 0.04% CO₂',
          ],
        },
      },
      { say: 'In the U.S., 0.5% CO₂ is the workplace limit for a full day, and above 4% is treated as immediately dangerous. A full leak is far past both.' },
      { say: 'CO₂ is colorless and odorless, and heavier than air, so it pools low. You may notice no smell and get little warning before dizziness or a blackout.' },
      {
        check: {
          ask: 'Why do rooms that store CO₂ cylinders often have a CO₂ alarm?',
          replies: ['CO₂ is flammable, and the alarm warns of fire', 'CO₂ is a gas that detectors cannot find', 'People cannot smell CO₂, so a sensor warns them of a leak'],
          right: 2,
          why: 'With no smell or color, a leak gives no warning. A CO₂ sensor does the noticing for you, which is why the alarm is the standard defense.',
        },
      },
      {
        say: 'So what does a safe setup look like? It is a short list, and every item on it comes from the chemistry you just did.',
        board: {
          title: 'A safe gas room',
          lines: [
            'Cylinder chained upright to a wall',
            'Ventilation, with low-level air exchange',
            'A CO₂ alarm where gas would collect',
            'Supplier or a trained tech does hookups',
            'Everyone knows the SDS and the way out',
          ],
        },
      },
      { say: 'Note the fourth line. You do not install or repair a regulator you were not trained on. The supplier does it. Knowing when to call is part of the job.' },
      { say: 'Two numbers now, with a smaller 5 lb tank, which is 2.27 kg of CO₂, at 293 K and 1.00 atm.' },
      {
        solve: {
          title: 'Gas in a 5 lb tank',
          prompt: 'A 5 lb tank holds 2.27 kg of CO₂ (44.01 g/mol). What volume of gas does it make at 293 K and 1.00 atm? R = 0.08206 L·atm/(mol·K).',
          answer: 1240,
          tolerance: 15,
          unit: 'L',
          hints: ['Moles first: 2,270 g ÷ 44.01 g/mol.', 'About 51.6 mol. Then V = nRT ÷ P = 51.6 × 0.08206 × 293 ÷ 1.00.'],
          solution: 'n = 2,270 ÷ 44.01 = 51.6 mol. V = nRT/P = 51.6 × 0.08206 × 293 ÷ 1.00 = about 1,240 L.',
        },
      },
      {
        solve: {
          title: 'If that tank leaked',
          prompt: 'All 1,240 L of CO₂ leak into the sealed 22,500 L room and mix evenly. What percent of the room’s volume is it, to the nearest tenth?',
          answer: 5.5,
          tolerance: 0.2,
          unit: '%',
          hints: ['Share = gas volume ÷ room volume.', '1,240 ÷ 22,500 = 0.0551. Multiply by 100.'],
          solution: '1,240 L ÷ 22,500 L = 0.0551, or about 5.5%. That is already past the 4% level treated as immediately dangerous.',
          after: 'Even the small tank, in a small sealed room, passes the line. Real rooms leak air, but you plan for ventilation, not luck.',
        },
      },
      { say: 'The handoff. Tell the manager in a few plain lines: the numbers, what they mean, and what you want done. Put the one action they must take first.' },
      {
        explain: {
          ask: 'In your own words: why can a CO₂ leak in a small room hurt people, even though CO₂ is in the air we breathe out?',
          look: ['concentration', 'smell', 'alarm', 'ventilation'],
          model: 'CO₂ is harmless in small amounts, but a leak can raise its concentration to a harmful level. It has no smell, so people get no warning. An alarm and good ventilation are what protect them.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Moles from mass, then V = nRT ÷ P: a small cylinder of liquid CO₂ makes thousands of liters of gas.',
      'Divide the gas volume by the room volume to see how much of the air a leak could become.',
      'CO₂ has no smell, so rooms that store it rely on ventilation and a CO₂ alarm.',
      'Secure cylinders upright, leave hookups to trained people, and tell the manager the numbers and the action.',
    ],
    words: [
      { term: 'compressed gas', means: 'gas stored under high pressure in a cylinder' },
      { term: 'regulator', means: 'a valve that lowers a cylinder’s pressure to a safe working level' },
      { term: 'ventilation', means: 'moving fresh air through a room so gas cannot build up' },
      { term: 'concentration limit', means: 'the most of a gas that is allowed in workplace air for a stated time' },
      { term: 'asphyxiant', means: 'a gas that harms by building up and pushing out the air people need' },
    ],
    homework: {
      deed: 'Work out how much CO₂ it would take to harm your kitchen air',
      how: '1. Measure your kitchen or another room with a tape: length, width and height in meters. 2. Work out its volume in cubic meters, then in liters (× 1,000). 3. Find 0.5% of that volume: the liters of CO₂ that reach the U.S. workplace limit. 4. Convert to moles (about 24 L per mole at room temperature), then to grams using 44.01 g/mol. 5. Write three lines like a note to a manager: the room, the amounts, and what you would do to keep gas from building up. This is a calculation only: do not handle any gas or dry ice.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'chem101-13',
    title: 'Project: plan a kitchen CO₂ experiment',
    minutes: 13,
    goals: [
      'Turn a question into a testable prediction using moles',
      'Choose amounts so one reactant is limiting',
      'Write a plan with materials, steps, safety and a data table',
    ],
    steps: [
      {
        say: "Welcome to Unit 4, your project. Over four sittings you will run one real experiment in your own kitchen, and the result will be yours to keep.",
        board: {
          title: 'CHEM 101 · Lesson 13: Plan the project',
          lines: ['Unit 4 · Your Project', 'Question: how much CO₂ from baking soda?', 'Today: plan on paper', 'Then: do it, check it, show it'],
        },
      },
      { say: 'Why this one? It uses balancing, moles, limiting reagents, yield, units and error, and it needs only a scale, vinegar and baking soda.' },
      {
        say: 'The question: when baking soda meets vinegar, how much carbon dioxide really comes out? The gas leaves, so the mass drops, and the drop is the gas.',
        board: {
          title: 'The question and the reaction',
          lines: [
            'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂',
            'Check: 3 C, 5 H, 5 O, 1 Na on both sides',
            'CO₂ escapes as gas, so the mass falls',
            'Mass lost = mass of CO₂ that left',
          ],
        },
      },
      { say: 'A good project has a testable question, a prediction from theory, and a written plan made first. Scientists call that plan a protocol.' },
      {
        say: 'Predict first. Say you use 10.0 g of baking soda. Work out the CO₂ it should make, then how much vinegar it needs.',
        board: {
          title: 'The prediction',
          lines: [
            '10.0 g ÷ 84.01 g/mol = 0.119 mol NaHCO₃',
            'The ratio is 1 : 1, so 0.119 mol CO₂',
            '0.119 × 44.01 g/mol = 5.24 g CO₂',
            'Needs 0.119 mol acetic acid: about 143 mL of 5% vinegar',
          ],
        },
      },
      { say: 'Use 200 mL of vinegar. That is more than the 143 mL needed, so the baking soda is the limiting reagent and the theory stays simple.' },
      {
        check: {
          ask: 'Why use more vinegar than the reaction needs?',
          replies: ['So the baking soda is limiting and sets the CO₂ made', 'So it fizzes more slowly', 'So extra baking soda is created'],
          right: 0,
          why: 'With vinegar in excess, the baking soda runs out first and decides the yield. One clear prediction, with no second unknown.',
        },
      },
      { say: 'Variables: what you change, what you measure, what you hold the same. Keep the same jar, vinegar and amount of soda every trial.' },
      {
        say: 'Your plan is one page and reads like a recipe someone else could follow. Here is what goes on it.',
        board: {
          title: 'The plan page',
          lines: [
            'Question and the balanced equation',
            'Prediction, with the arithmetic shown',
            'Materials, safety and cleanup',
            'Steps, in order, numbered',
            'A table ready for three trials',
          ],
        },
      },
      { say: 'Safety goes in the plan. Goggles on, a tall 1-liter jar in the sink because it foams, and never seal the jar. Rinse everything away with water.' },
      {
        check: {
          ask: 'Which columns belong in your data table for each trial?',
          replies: ['Only the final answer', 'Mass before, mass after and mass lost, with units', 'Only your best trial'],
          right: 1,
          why: 'Record the raw readings, then the difference, with units in the headings. A table of only answers cannot be checked, and nobody can see the scatter.',
        },
      },
      { say: 'Know your scale. A kitchen scale reading whole grams can be off by up to a gram each time. A cheap pocket scale reading 0.1 g does better.' },
      { say: 'Read your plan once more like a stranger. Could someone else follow it without asking you anything? If not, add the missing line.' },
      { say: 'Do not start yet. Plan first, then run. Two numbers to work out now, the same two your plan page needs.' },
      {
        solve: {
          title: 'Predicted CO₂',
          prompt: 'How many grams of CO₂ (44.01 g/mol) should 10.0 g of baking soda, NaHCO₃ (84.01 g/mol), make with excess vinegar? The ratio is 1 : 1.',
          answer: 5.24,
          tolerance: 0.02,
          unit: 'g',
          hints: ['Moles of NaHCO₃ = 10.0 ÷ 84.01.', 'About 0.119 mol of CO₂ forms. Multiply by 44.01.'],
          solution: '10.0 ÷ 84.01 = 0.1190 mol NaHCO₃ = 0.1190 mol CO₂. 0.1190 × 44.01 = 5.24 g.',
        },
      },
      {
        solve: {
          title: 'Vinegar needed',
          prompt: 'The reaction needs 0.119 mol of acetic acid (60.05 g/mol). White vinegar holds about 5 g of acetic acid per 100 mL. How many mL of vinegar is the least you need?',
          answer: 143,
          tolerance: 3,
          unit: 'mL',
          hints: ['Grams of acetic acid first: 0.119 × 60.05.', 'About 7.15 g. At 5 g per 100 mL, divide 7.15 by 0.05 g/mL.'],
          solution: '0.119 mol × 60.05 g/mol = 7.15 g acetic acid. 7.15 g ÷ (5 g/100 mL) = 143 mL. Use 200 mL so the vinegar is in excess.',
        },
      },
      {
        explain: {
          ask: 'In your own words: state your prediction in one sentence, and say why the real mass lost might differ a little from it.',
          look: ['5.24', 'CO₂', 'limiting', 'scale'],
          model: 'With 10.0 g of baking soda and plenty of vinegar I expect about 5.24 g of CO₂ to escape. The real number may differ because some gas stays dissolved, some spray or vapor escapes, and my scale rounds.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A project begins with a testable question, a prediction from the equation and a written plan.',
      'Put the other reactant in excess so one limiting reagent sets the answer.',
      'The plan lists materials, numbered steps, safety and a table ready for raw data.',
      '10.0 g of baking soda predicts 5.24 g of CO₂, which needs at least about 143 mL of 5% vinegar.',
    ],
    words: [
      { term: 'protocol', means: 'the written plan for an experiment: materials, steps and safety' },
      { term: 'prediction', means: 'what theory says you will measure, worked out before you test' },
      { term: 'variable', means: 'something that can change in an experiment, and so must be tracked or held fixed' },
      { term: 'raw data', means: 'the readings exactly as you wrote them, before any calculation' },
    ],
    homework: {
      deed: 'Write the one-page plan for your CO₂ experiment',
      how: '1. Write your question and the balanced equation NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂. 2. Choose the baking soda amount your scale can weigh well (10 g if you can) and work out the predicted CO₂ with the arithmetic shown. 3. Work out the least vinegar needed, and plan about 40% more. 4. List materials: goggles, tall jar, white vinegar, baking soda, spoon, cup, scale. Note the scale’s smallest step. 5. Write five numbered steps and a safety line. 6. Draw a table for three trials: before (g), after (g), lost (g).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'chem101-14',
    title: 'Project: run the experiment and record it',
    minutes: 12,
    goals: [
      'Carry out three trials the same way and record raw readings',
      'Calculate mass lost and compare it with the prediction',
      'Keep safe and handle surprises honestly',
    ],
    steps: [
      {
        say: "This is the sitting where the plan meets reality. Reality will be messier. Your job is to record what happens, not what you hoped would happen.",
        board: {
          title: 'CHEM 101 · Lesson 14: Run it',
          lines: ['Today: do it, three times', 'Record raw numbers as you go', 'The same steps every trial'],
        },
      },
      { say: 'Goggles on first. Work in a sink or on a tray, with the tall jar. You need vinegar, baking soda, a spoon, a cup, a scale and your table.' },
      {
        say: 'Here is one trial, start to finish. Follow your own plan page, and treat this as the check that you did not skip a step.',
        board: {
          title: 'One trial',
          lines: [
            '1. Put 200 mL of vinegar in the jar',
            '2. Tap baking soda into the cup until it reads about 10.0 g',
            '3. Weigh jar, vinegar and cup of soda together: before',
            '4. Tip the soda in a pinch at a time. It foams.',
            '5. Wait until fizzing stops. Swirl, weigh again: after',
          ],
        },
      },
      { say: 'Write the real mass of soda you weighed, even if it is 10.3 g. You will use the true figure in your calculation, not the one you meant.' },
      {
        say: 'Consistency makes three trials comparable. Change nothing between them, not even the surface you weigh on.',
        board: {
          title: 'Keep these the same',
          lines: ['The same jar and 200 mL of vinegar', 'The same amount of soda, within 0.1 g', 'The same wait after the fizzing stops', 'The same scale on the same flat surface'],
        },
      },
      { say: 'Add the soda slowly. Too fast and the foam climbs over the rim. Keep your face back, and never put a lid on: the gas has to be able to leave.' },
      {
        check: {
          ask: 'Why must the jar stay open, with no lid, during the reaction?',
          replies: ['The gas needs air to react', 'Sealed, the building pressure could burst it', 'A lid would add mass'],
          right: 1,
          why: 'The reaction makes gas steadily. In a sealed container that gas builds pressure, and containers can burst. The open jar is also what lets the mass fall.',
        },
      },
      { say: 'Fizzing stops when the baking soda is used up. Tap the last grains out of the cup, swirl, wait a minute, then weigh jar and empty cup again.' },
      {
        say: 'Your table holds raw readings first, then the difference. Here is how a clean one looks.',
        board: {
          title: 'The data table',
          lines: [
            'Trial | before (g) | after (g) | lost (g)',
            '1 | 285.4 | 280.4 | 5.0',
            'Units go in the heading, not just the cells',
            'Never erase: cross out with one line and rewrite',
            'Write down anything odd: spill, foam over, drift',
          ],
        },
      },
      {
        check: {
          ask: 'During a trial some foam runs over onto the counter and you wipe it up. What do you do?',
          replies: ['Hide it and keep the number', 'Add 0.5 g to make up for it', 'Note it, mark the trial as suspect, and repeat it'],
          right: 2,
          why: 'Lost foam took mass with it, so that trial is not comparable. Honest scientists note it and rerun. Fudging a number is how bad data gets published.',
        },
      },
      { say: 'Three trials, because one number can be luck. Three show you the scatter, and next lesson you will measure it.' },
      {
        lab: {
          title: 'One trial at the balance',
          at: 2,
          intro: 'Come to the balance table. Amara will run a trial exactly as your plan says, and we will read every number together.',
          steps: [
            { do: 'Weigh the jar, vinegar and cup of baking soda together', see: 'Amara has 200 mL of vinegar in the jar and 10.0 g of soda in the cup. The display reads 285.4 g.' },
            { do: 'Tip the soda in a pinch at a time', see: 'The foam rises and falls back. As the gas escapes, the display falls: 283, 282, 281.' },
            {
              do: 'Wait until the fizzing stops',
              ask: 'The display settles at 280.4 g and stops falling. What does that tell you?',
              replies: ['The baking soda is used up and the CO₂ has left', 'The scale is broken', 'The reaction is still going'],
              right: 0,
              why: 'The reading stopped changing because nothing more is reacting and no more gas leaves. The baking soda, the limiting reagent, is gone.',
            },
            {
              do: 'Subtract after from before',
              ask: 'The before reading was 285.4 g and the after reading 280.4 g. What is the mass lost?',
              replies: ['285.4 g', '5.0 g', '280.4 g'],
              right: 1,
              why: 'Mass lost is before minus after: 285.4 − 280.4 = 5.0 g. That is the mass of the escaped CO₂, to compare with the 5.24 g predicted.',
            },
          ],
          record: 'In your own words: what are you comparing the 5.0 g with, and what does the comparison tell you?',
          after: 'Now run it three times yourself. Do it in the same order each time and write every reading down as you go.',
        },
      },
      {
        say: 'A safety check before you start, so you are not working it out with foam on the table.',
        board: {
          title: 'Safety and cleanup',
          lines: ['Goggles on, always', 'No lid on the jar', 'Only baking soda and vinegar', 'Leftover down the drain with water'],
        },
      },
      { say: 'Cleanup: the leftover liquid is a dilute sodium acetate solution. It is harmless, so pour it down the drain with water. Wash the jar and spoon.' },
      {
        solve: {
          title: 'How close was one trial?',
          prompt: 'In a trial the mass lost is 5.0 g. The predicted CO₂ was 5.24 g. What percent of the prediction is that, to the nearest tenth?',
          answer: 95.4,
          tolerance: 0.3,
          unit: '%',
          hints: ['Divide what you measured by what was predicted.', '5.0 ÷ 5.24 = 0.954. Make it a percent.'],
          solution: '5.0 ÷ 5.24 = 0.954, so 95.4% of the predicted mass.',
        },
      },
      {
        solve: {
          title: 'Mean of three trials',
          prompt: 'Three trials lose 4.7 g, 5.0 g and 4.9 g. What is the mean mass lost, to two decimals?',
          answer: 4.87,
          tolerance: 0.01,
          unit: 'g',
          hints: ['Add the three results.', 'The sum is 14.6. Divide by 3.'],
          solution: '4.7 + 5.0 + 4.9 = 14.6 g. 14.6 ÷ 3 = 4.87 g.',
        },
      },
      { say: 'Hold on to every number you wrote. Next lesson you turn them into a result and, more importantly, ask how far to trust it.' },
      {
        note: {
          prompt: 'Write one thing that could go wrong in your kitchen run, and what you will do if it does.',
          example: 'The foam might overflow, so I will add soda in small pinches in a tall jar set in the sink.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Run every trial the same way, and write the raw before and after readings as you go.',
      'Mass lost = before − after. It is the mass of the CO₂ that escaped.',
      'If something odd happens, note it and repeat the trial. Never fudge a number.',
      'Never seal the jar during the reaction. Clean up with plenty of water.',
    ],
    words: [
      { term: 'trial', means: 'one complete run of an experiment' },
      { term: 'replicate', means: 'a repeat of a trial done the same way, to see how much results scatter' },
      { term: 'suspect trial', means: 'a run where something went wrong, noted and usually repeated' },
      { term: 'data table', means: 'a table of your readings with their units' },
    ],
    homework: {
      deed: 'Run three trials of the baking soda and vinegar experiment',
      how: '1. Put on safety goggles and stand a tall jar in the sink. 2. For each trial: 200 mL vinegar in the jar; weigh your baking soda in a cup; write the before mass of jar, vinegar and cup together. 3. Tip the soda in slowly, a pinch at a time, with no lid on. 4. When the fizzing stops, swirl, wait a minute, and write the after mass of the jar and empty cup. 5. Work out the mass lost for each trial and note anything odd. 6. Pour the leftover down the drain with water. Use only baking soda and vinegar, nothing else.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'chem101-15',
    title: 'Project: check, explain and improve the result',
    minutes: 13,
    goals: [
      'Turn raw data into a mean, percent yield and percent error',
      'Name likely sources of error and which way each pushes the result',
      'Design one fair follow-up test that changes only one thing',
    ],
    steps: [
      {
        say: "Now you have numbers, and the honest part begins. How good are they, and what do they say about the chemistry?",
        board: {
          title: 'CHEM 101 · Lesson 15: Check and improve',
          lines: ['Raw data into results', 'How far off? And why?', 'One fair follow-up test'],
        },
      },
      { say: 'Use the same three trials from the last lesson to practice. Yours will have different numbers, but the steps are the same.' },
      {
        say: 'First the mean, then compare it with the prediction two ways: as a yield and as an error.',
        board: {
          title: 'Results',
          lines: [
            'Mean lost = (4.7 + 5.0 + 4.9) ÷ 3 = 4.87 g',
            'Prediction: 5.24 g',
            'Yield = 4.87 ÷ 5.24 × 100 = 92.9%',
            'Percent error = |4.87 − 5.24| ÷ 5.24 × 100 = 7.1%',
          ],
        },
      },
      { say: 'Do not stop at the number. Say what it means: in a kitchen, with a simple scale, you collected about 93 percent of the CO₂ the equation predicts.' },
      { say: 'Next ask why it is below 100. Some CO₂ stays dissolved in the liquid. Some gas leaves as spray or vapor, and your scale rounds.' },
      {
        check: {
          ask: 'Which of these would make the measured mass lost HIGHER than the true CO₂ made?',
          replies: ['CO₂ staying dissolved in the vinegar', 'Water vapor and spray leaving with the gas', 'Some baking soda sticking to the spoon'],
          right: 1,
          why: 'Spray and vapor carry extra mass out of the jar, so the loss reads too high. Dissolved CO₂ and soda left on the spoon both make it read too low.',
        },
      },
      {
        say: 'Sort the error sources by where they come from. This is the heart of the error analysis in your report.',
        board: {
          title: 'Where error comes from',
          lines: [
            'Instrument: scale rounding, drift',
            'Method: dissolved CO₂, spray, foam over',
            'Materials: damp soda, vinegar not exactly 5%',
            'Reading: weighing before the fizz stops',
            'Random scatter, or the same push every time?',
          ],
        },
      },
      { say: 'Your trials differ by a few tenths of a gram. That is random scatter. A steady gap from theory in every trial would be systematic.' },
      { say: 'Fixes follow the sources: wait the same time each trial, use dry soda from a fresh box, and borrow a scale reading 0.1 g if you can.' },
      { say: 'A fair test changes one thing at a time. A good second test: use only 50 mL of vinegar. Now the vinegar is limiting, and theory predicts less CO₂.' },
      {
        say: 'Predict before you run it. This is how a result becomes evidence: the theory says a number first, and then the kitchen answers.',
        board: {
          title: 'Test one change',
          lines: [
            '50 mL of 5% vinegar holds about 2.5 g acetic acid',
            '2.5 g ÷ 60.05 g/mol = 0.0416 mol',
            'Vinegar is limiting: 0.0416 mol CO₂',
            '0.0416 × 44.01 = 1.83 g predicted',
          ],
        },
      },
      {
        check: {
          ask: 'In the 50 mL run you still use 10.0 g of baking soda. What limits the CO₂?',
          replies: ['The baking soda, so 5.24 g forms', 'The vinegar, so about 1.83 g forms', 'Neither one'],
          right: 1,
          why: '50 mL of vinegar holds only about 0.042 mol of acid, far less than the 0.119 mol of soda, so the acid runs out first and sets the CO₂.',
        },
      },
      { say: 'If your result matches the prediction, you have confirmed the chemistry twice. If it does not, that is interesting too. Report both honestly.' },
      { say: 'Write down one change you will make to your method, and why. A method that improves each time is the whole of lab work.' },
      {
        solve: {
          title: 'Percent error',
          prompt: 'The mean mass lost is 4.87 g and the predicted CO₂ is 5.24 g. What is the percent error, to the nearest tenth?',
          answer: 7.1,
          tolerance: 0.2,
          unit: '%',
          hints: ['Percent error is the size of the difference over the true value, times 100.', '|4.87 − 5.24| = 0.37. Divide by 5.24.'],
          solution: '|4.87 − 5.24| = 0.37 g. 0.37 ÷ 5.24 = 0.0706, or about 7.1%.',
        },
      },
      {
        solve: {
          title: 'The 50 mL prediction',
          prompt: 'With 50 mL of vinegar holding about 2.5 g of acetic acid (60.05 g/mol) and excess baking soda, how many grams of CO₂ (44.01 g/mol) should form? The ratio is 1 : 1.',
          answer: 1.83,
          tolerance: 0.02,
          unit: 'g',
          hints: ['Moles of acetic acid: 2.5 ÷ 60.05.', 'About 0.0416 mol of CO₂ forms. Multiply by 44.01.'],
          solution: '2.5 ÷ 60.05 = 0.0416 mol acetic acid = 0.0416 mol CO₂. 0.0416 × 44.01 = 1.83 g.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name two sources of error in your experiment and say whether each makes the mass lost too high or too low.',
          look: ['dissolved', 'spray', 'scale', 'too low'],
          model: 'Some CO₂ stays dissolved in the liquid, so the mass lost reads too low. Spray and vapor carrying extra mass out of the jar make it read too high. Scale rounding can push either way.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Mean mass lost divided by predicted CO₂ gives the yield. The gap from it is the percent error.',
      'Name each source of error and say which way it pushes the result: too high or too low.',
      'Random scatter averages out. A steady gap from theory is systematic.',
      'Change one thing at a time and predict the result first, as with 50 mL of vinegar.',
    ],
    words: [
      { term: 'error analysis', means: 'the part of a report that names where error came from and how big it is' },
      { term: 'systematic error', means: 'an error that pushes every result the same way' },
      { term: 'random error', means: 'scatter between repeats that averages out' },
      { term: 'control', means: 'a trial or condition kept the same, to compare a change against' },
      { term: 'follow-up test', means: 'a second experiment that changes one thing to check an explanation' },
    ],
    homework: {
      deed: 'Analyze your three trials and run the 50 mL vinegar test',
      how: '1. Put your three results in a spreadsheet: before, after and lost. 2. Use =AVERAGE for the mean and =STDEV.S for the spread. 3. Work out your percent yield and percent error against your predicted CO₂. 4. Write three possible sources of error and whether each makes the loss too high or too low. 5. Predict the CO₂ from 50 mL of vinegar with excess soda (about 1.83 g if you have 10 g of soda), run that trial the same way, and record it. 6. Write two lines: did it match your prediction, and why or why not?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'chem101-16',
    title: 'Project: write it up, show it and what comes next',
    minutes: 12,
    goals: [
      'Write a one-page report with an honest conclusion',
      'Describe the project on a résumé or portfolio in one strong line',
      'Explain it in an interview in thirty seconds',
    ],
    steps: [
      {
        say: "You did the work. Now make it something a stranger can read in one minute. A result nobody can find might as well not exist.",
        board: {
          title: 'CHEM 101 · Lesson 16: Finish and show it',
          lines: ['Write it on one page', 'Show it: résumé, portfolio, interview', 'And what to study next'],
        },
      },
      {
        say: 'A one-page report has the same parts every time, so a reader knows where to look.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, your name and the date',
            'Question and prediction, with the math',
            'Method in five lines, and safety',
            'Data table and results with yield and error',
            'Conclusion: what went wrong, what you would change',
          ],
        },
      },
      { say: 'Write the conclusion from the evidence: the result, the prediction, the gap and your best reasons for it. Claim only what your numbers show.' },
      {
        check: {
          ask: 'Which sentence belongs in a good conclusion?',
          replies: ['My experiment proved the equation is perfect', 'Mean loss 4.87 g against 5.24 g predicted, 7% low, likely dissolved CO₂', 'It fizzed a lot'],
          right: 1,
          why: 'It gives the number, the prediction, the gap and a likely cause. "Proved perfect" overclaims, and "it fizzed" says nothing a reader can check.',
        },
      },
      { say: 'Keep it plain. Short sentences, units on every number and no decoration. A reader should find your result in ten seconds.' },
      { say: 'A chart helps. Three trials in a small table, with the predicted value beside them, lets a reader see the gap at a glance.' },
      {
        say: 'Now show it. On a résumé or portfolio, a project is named like work and described with a verb, a skill and a number.',
        board: {
          title: 'On a résumé or portfolio',
          lines: [
            'Name it like work: "CO₂ yield experiment"',
            'Start with a verb. Give one number.',
            'Name the tools: balance, spreadsheet, error analysis',
            'Link the one-page report if it is online',
            'Claim only what you really did',
          ],
        },
      },
      { say: 'The shape: Designed and ran a three-trial kitchen experiment on CO₂ from baking soda and vinegar, with a 93% mean yield and an error analysis.' },
      { say: 'Use your own number and your own count of trials. If you ran two, say two. An employer will ask, and being exact is what earns trust.' },
      {
        check: {
          ask: 'You ran two trials, not three, before your week got busy. What do you put on your résumé?',
          replies: ['Three trials, to look thorough', 'Two trials, exactly as many as you ran', 'Leave out the number of trials'],
          right: 1,
          why: 'Say what you did. Honest detail is believable, and an interviewer can check a claim in a minute. Claiming three would cost you more than saying two.',
        },
      },
      {
        say: 'An interviewer may say: tell me about a project. Answer in five beats and thirty seconds. This is the story shape most interviewers like.',
        board: {
          title: 'In an interview',
          lines: [
            'Situation: I wanted to test a reaction’s yield',
            'Task: predict, measure and compare',
            'Action: three trials, a spreadsheet, error analysis',
            'Result: about 93% of theory, and why',
            'Learned: change one thing at a time',
          ],
        },
      },
      { say: 'Start with the question, give one number, name one thing that went wrong and say what you would do differently. That last part is what they remember.' },
      { say: 'Where does chemistry go from here? General Chemistry II takes up why reactions stop where they do: equilibrium, acids and bases, and energy.' },
      { say: 'And whatever you study next, the habits stay with you: predict first, measure, record honestly, check the units, and tell someone clearly.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project: start with a verb, name the skill and tools, and include a real number from your results.',
          starter: 'Did a chemistry experiment.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the experiment or trials', uses: 'trial|experiment', flags: 'i' },
            { name: 'Gives a result (yield, percent or error)', uses: 'yield|percent|%|error', flags: 'i' },
            { name: 'Makes no inflated claim', lacks: 'perfect|proved|flawless', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Designed, Ran or Measured.',
            'Say how many trials, what you measured and the result, such as a mean yield and an error analysis.',
          ],
          solution: 'Designed and ran a three-trial kitchen experiment on CO₂ from baking soda and vinegar, recorded raw data in a spreadsheet, and reported a mean yield of 93% of theory with an error analysis.',
          after: 'That is a line an employer reads in five seconds and could ask you about for five minutes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: explain your project to an interviewer in two or three sentences, with one number and one thing you would change.',
          look: ['predicted', 'trials', 'yield', 'change'],
          model: 'I wanted to see how much CO₂ baking soda and vinegar really make, so I predicted 5.24 g from the equation and ran three trials. I got about 93% of that, probably because some gas stayed dissolved, and next time I would use a more precise scale.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page report has a title, question and prediction, method, data, results and an honest conclusion.',
      'A conclusion states the result, the prediction, the gap and likely causes, and claims only what the data shows.',
      'A résumé line starts with a verb and carries one real number. Say exactly what you did.',
      'In an interview, give the question, one number, one thing that went wrong and one thing you would change.',
    ],
    words: [
      { term: 'conclusion', means: 'the part of a report that says what the results show and how far to trust them' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'overclaim', means: 'to say your results prove more than they do' },
      { term: 'résumé bullet', means: 'one line that names something you did, a skill and a result' },
    ],
    homework: {
      deed: 'Finish your one-page report and show it to someone',
      how: '1. In a document, write the one-page report: title, question and prediction, a five-line method, your data table, the results (mean, yield, percent error) and a conclusion with two sources of error. 2. Add one improvement you would make. 3. Write a résumé bullet with a verb, a skill and a real number. 4. Say your 30-second interview answer out loud once and record it on your phone. 5. Send the report to a teacher, friend or relative and ask for one question about it. 6. Save the report in a folder you will keep.',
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
  {
    ask: '2 Mg + O₂ → 2 MgO. You have 4 mol of Mg and 1 mol of O₂. How much MgO can form at most?',
    replies: ['4 mol', '2 mol', '1 mol', '8 mol'],
    right: 1,
    why: 'One mol of O₂ can react with only 2 mol of Mg, so oxygen is limiting and makes 2 mol of MgO. The other 2 mol of Mg is left over.',
  },
  {
    ask: 'A reaction should make 12.0 g of product at most. You collect and dry 9.0 g. What is the percent yield?',
    replies: ['133%', '25%', '9.0%', '75%'],
    right: 3,
    why: 'Percent yield is actual ÷ theoretical × 100: 9.0 ÷ 12.0 = 0.75, or 75%. The 133% answer comes from dividing the wrong way round.',
  },
  {
    ask: 'Aluminum forms Al³⁺ and oxygen forms O²⁻. What is the formula of aluminum oxide?',
    replies: ['Al₂O₃', 'AlO', 'Al₃O₂', 'Al₂O₂'],
    right: 0,
    why: 'Cross the charges: 3 becomes the subscript of O and 2 the subscript of Al. Check: 2(+3) + 3(−2) = 0.',
  },
  {
    ask: 'Which of these molecules is nonpolar even though it has polar bonds?',
    replies: ['H₂O', 'NH₃', 'CCl₄', 'SO₂'],
    right: 2,
    why: 'CCl₄ is a symmetrical tetrahedron, so its four polar C–Cl pulls cancel. Water, ammonia and sulfur dioxide are bent or pyramidal and stay polar.',
  },
  {
    ask: 'A coworker wants to mix bleach and a toilet bowl cleaner for extra power. What is the right response?',
    replies: ['Fine if you open a window', 'Do not: it can make toxic chlorine gas', 'Fine if both bottles are the same brand', 'Only dangerous in hot water'],
    right: 1,
    why: 'Bleach plus an acid cleaner releases chlorine gas, a toxic lung irritant. The safety data sheet says never to mix them, whatever the brand.',
  },
  {
    ask: 'You dilute 10 mL of a 2.0 M solution with water to a total of 100 mL. What is the new molarity?',
    replies: ['20 M', '0.020 M', '2.0 M', '0.20 M'],
    right: 3,
    why: 'M₂ = M₁V₁ ÷ V₂ = 2.0 × 10 ÷ 100 = 0.20 M. The volume is ten times larger, so the concentration is a tenth.',
  },
  {
    ask: 'A technician’s measurements of one sample come out very close to each other, but all read well above the true value. What is it?',
    replies: ['Precise but not accurate, likely a systematic error', 'Accurate but not precise', 'Both precise and accurate', 'Neither precise nor accurate'],
    right: 0,
    why: 'Closeness among readings is precision. Being well off the true value is poor accuracy. The same push every time points to a systematic error, such as a balance that needs calibration.',
  },
  {
    ask: 'Why is a CO₂ leak in a small closed storeroom a danger?',
    replies: ['CO₂ is flammable', 'CO₂ is a corrosive acid gas like HCl', 'It can build up to harmful levels with no smell to warn you', 'CO₂ makes the room too cold to use'],
    right: 2,
    why: 'CO₂ is colorless and odorless. A large leak can raise its concentration to levels that cause dizziness or blackout, which is why rooms get ventilation and CO₂ alarms.',
  },
  {
    ask: 'How many grams of CO₂ should 10.0 g of NaHCO₃ make with excess vinegar? NaHCO₃ is 84.01 g/mol and CO₂ is 44.01 g/mol, with a 1 : 1 ratio.',
    replies: ['10.0 g', '2.62 g', '8.40 g', '5.24 g'],
    right: 3,
    why: '10.0 ÷ 84.01 = 0.119 mol, which makes 0.119 mol of CO₂. 0.119 × 44.01 = 5.24 g. Skipping the mole step would give 10.0 g, and 2.62 g is half the right answer.',
  },
  {
    ask: 'In your kitchen experiment every trial loses about 0.4 g less mass than predicted. Which is the most likely explanation?',
    replies: ['Some CO₂ stayed dissolved in the liquid', 'The reaction created extra atoms', 'Baking soda is not a reactant', 'Vinegar weighs nothing'],
    right: 0,
    why: 'Gas that stays dissolved never leaves the jar, so the scale shows less mass lost. A steady shortfall in every trial points to a cause like this, and a good report says so.',
  },
];
