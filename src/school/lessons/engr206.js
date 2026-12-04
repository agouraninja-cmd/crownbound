// ENGR 206 — Materials Science. Professor Dariusz Pelczar, the Statics Lab
// (the Forge Hall). Atomic bonding and crystal structure, why metals bend and how
// they are strengthened, alloys and a first look at phase diagrams, and ceramics,
// polymers, composites and failure — and how to choose a material for a job.
// Its stations: 0 the demonstration table (packed balls; the tray of broken
// bolts), 1 the loaded truss (Jonah), 2 the testing machine (Maribel: wires
// pulled, annealed against cold-worked). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'engr206-1',
    title: 'Atomic bonding and crystal structure',
    minutes: 13,
    goals: [
      'Link the type of atomic bond to a material’s properties',
      'Name the three common metal crystal structures and count the atoms in a cubic cell',
      'Work out a metal’s density from its unit cell',
    ],
    steps: [
      {
        say: 'Welcome back to the Statics Lab. In Mechanics of Materials the material was a number, E and yield. Here we ask where those numbers come from.',
        board: {
          title: 'ENGR 206 · Lesson 1: Bonding and crystals',
          lines: [
            'The bond between atoms sets the properties',
            'Four kinds of bond: ionic, covalent, metallic, secondary',
            'Atoms stack in crystals, and the stack matters',
            'Unit cell: the repeating brick of the crystal',
          ],
        },
      },
      { say: 'Twenty years of bridges taught me one thing about steel. It does not matter what you call it. It matters how the atoms are held and arranged.' },
      {
        say: 'You met bonds in chemistry. In materials, each type gives a family of properties, and you can predict most of a material from its bond.',
        board: {
          title: 'Bonds and what they give',
          lines: [
            'Ionic (NaCl, MgO): hard, brittle, high melting, insulating',
            'Covalent (diamond, Si): very hard, brittle, directional',
            'Metallic (Cu, Fe, Al): conduct, bend without breaking',
            'Secondary (between polymer chains): weak, soft, low melting',
          ],
        },
      },
      { say: 'Metals share their outer electrons in a sea around the ions. The sea has no direction, so atoms slide past each other and stay bonded. Metals bend.' },
      {
        check: {
          ask: 'A copper wire carries current and can be drawn thin without snapping. Which bond best explains both?',
          replies: ['Ionic, because charges are fixed in place', 'Metallic, with free electrons that do not point anywhere', 'Covalent, because bonds are directional'],
          right: 1,
          why: 'Free electrons carry current, and because the sea of electrons has no direction, atoms can slip past each other while staying bonded. Ionic and covalent solids are brittle.',
        },
      },
      { say: 'Ionic and covalent bonds are not like that. They hold atoms in fixed places, so a shove breaks bonds instead of sliding them. Remember that.' },
      {
        say: 'Next, arrangement. Most solids you care about are crystals: atoms in a repeating pattern. The smallest repeating brick is the unit cell.',
        board: {
          title: 'Three common metal crystals',
          lines: [
            'BCC (body-centered cubic): Fe at room temp, Cr, W',
            'FCC (face-centered cubic): Al, Cu, Ni, Au, Fe above 912 °C',
            'HCP (hexagonal close-packed): Mg, Ti, Zn',
            'Atoms per cell: BCC 2 · FCC 4',
            'Atoms touched by one atom: BCC 8 · FCC and HCP 12',
          ],
        },
      },
      { say: 'Why care which crystal? Because it sets how tightly atoms pack, how many ways a layer can slip, and so how a metal bends.' },
      { say: 'Count atoms per cell by sharing. A corner atom sits in eight cells, so it counts 1/8. A face atom sits in two, so it counts 1/2.' },
      { say: 'FCC has eight corners and six faces: 8 × 1/8 + 6 × 1/2 = 4 atoms. BCC has the eight corners and one in the middle: 1 + 1 = 2.' },
      {
        lab: {
          title: 'Packing steel balls in a tray',
          at: 0,
          intro: 'Come to the demonstration table. I have a tray of steel balls standing in for atoms. We will see which packing is tighter.',
          steps: [
            {
              do: 'Lay the balls in square rows',
              see: 'Each ball touches four neighbors in its layer, and the gaps between four balls are large.',
            },
            {
              do: 'Lay a second tray in staggered rows',
              ask: 'The staggered, hexagonal layer fits the same tray. Compared with square rows, it holds:',
              replies: ['Fewer balls', 'More balls', 'The same number of balls'],
              right: 1,
              why: 'In a hexagonal layer each ball sits in the dip between two below it, so rows nest closer. Each ball touches six neighbors instead of four.',
            },
            {
              do: 'Stack a second layer into the dips',
              see: 'The new layer rests in the dips of the first, and another sits above. Stacked in the pattern A-B-C-A-B-C it is FCC; in A-B-A-B it is HCP. Both pack the tightest possible way.',
            },
            {
              do: 'Count one ball’s neighbors in the stack',
              ask: 'In that close-packed stack, how many balls touch each ball: six in its layer, three above, three below?',
              replies: ['8', '12', '6'],
              right: 1,
              why: '6 in the layer plus 3 above plus 3 below is 12. That is the coordination number of FCC and HCP. BCC is less tightly packed and has 8.',
            },
          ],
          record: 'In your own words: why are FCC and HCP packed more tightly than BCC, and what does that mean for the density?',
          after: 'Three-quarters of the space in FCC is filled with atoms, 74 percent. BCC fills 68 percent, a simple cubic stack only 52 percent.',
        },
      },
      { say: 'If you know the crystal and the atom’s size, you can predict the density of a metal on paper. Let us do it, so you can trust the method.' },
      {
        say: 'With a unit cell you can compute a density from first principles. Atoms in the cell, times their mass, divided by the cell’s volume.',
        board: {
          title: 'Density from the unit cell',
          lines: [
            'ρ = n A / (Vc · N_A)',
            'n: atoms per cell · A: atomic mass (g/mol)',
            'Vc = a³: cell volume · N_A = 6.022 × 10²³ per mol',
            'FCC: a = 4R / √2   BCC: a = 4R / √3',
            'R: atomic radius · 1 nm = 10⁻⁷ cm',
          ],
        },
      },
      {
        solve: {
          title: 'Density of copper',
          prompt: 'Copper is FCC, with a = 0.3615 nm and atomic mass 63.55 g/mol. Find its density in g/cm³. (n = 4, 1 nm = 10⁻⁷ cm, N_A = 6.022 × 10²³.)',
          answer: 8.94,
          tolerance: 0.05,
          unit: 'g/cm³',
          hints: [
            'a = 3.615 × 10⁻⁸ cm, so a³ = 4.724 × 10⁻²³ cm³. The numerator is 4 × 63.55 = 254.2.',
            'Denominator: 4.724 × 10⁻²³ × 6.022 × 10²³ = 28.45. Then 254.2 / 28.45 = 8.94.',
          ],
          solution: 'a = 0.3615 nm = 3.615 × 10⁻⁸ cm. Vc = a³ = 4.724 × 10⁻²³ cm³. ρ = n A / (Vc N_A) = (4 × 63.55) / (4.724 × 10⁻²³ × 6.022 × 10²³) = 254.2 / 28.45 = 8.94 g/cm³.',
          after: 'The handbook value is 8.96. A few atoms and some arithmetic got us within 0.3 percent.',
        },
      },
      {
        check: {
          ask: 'In an FCC crystal, along which line do neighboring atoms on a cube face touch each other?',
          replies: ['Along the cell edge', 'Along the face diagonal', 'Along the body diagonal of the cube'],
          right: 1,
          why: 'On an FCC face the corner atoms do not touch each other; each touches the face-center atom. So the four radii lie along the face diagonal, a√2 = 4R. A common slip is a = 4R.',
        },
      },
      {
        solve: {
          title: 'Cell edge of aluminum',
          prompt: 'Aluminum is FCC with atomic radius 0.143 nm. Find the cell edge a in nanometers using a = 4R / √2.',
          answer: 0.404,
          tolerance: 0.005,
          unit: 'nm',
          hints: [
            'On an FCC face the diagonal holds four radii: 4R = a√2.',
            'a = 4 × 0.143 / 1.4142 = 0.572 / 1.4142.',
          ],
          solution: 'The face diagonal is a√2 and holds 4 radii, so a = 4R / √2 = 4 × 0.143 / 1.4142 = 0.404 nm. The handbook gives 0.405 nm.',
          after: 'Four tenths of a nanometer. Kitchen foil is tens of thousands of cells thick.',
        },
      },
      {
        say: 'One more point: iron changes its crystal with temperature. BCC at room temperature, FCC above 912 °C. That change is what makes steel heat-treatable.',
        board: {
          title: 'Allotropes and grains',
          lines: [
            'Allotropy: one element, more than one crystal form',
            'Iron: BCC below 912 °C, FCC above, up to 1394 °C',
            'Carbon: diamond (hard) vs graphite (soft)',
            'A real metal is many small crystals, grains, stuck together',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do metals bend but a salt crystal shatters, although both are crystals?',
          look: ['metallic', 'electrons', 'ionic', 'brittle'],
          model: 'In a metal the electron sea has no direction, so atoms can slide and keep bonding. In an ionic crystal, sliding a layer brings like charges together and they repel, so the crystal cracks instead of bending.',
        },
      },
      { pause: PAUSE },
      { say: 'Bond sets the family, crystal sets the details, and a unit cell lets you do the arithmetic. Next: why metals really bend.' },
    ],
    recap: [
      'Ionic and covalent solids are hard and brittle; metals are ductile and conduct; secondary bonds are weak.',
      'Common metal crystals: BCC (2 atoms per cell), FCC (4), HCP. Close-packed FCC and HCP touch 12 neighbors.',
      'Density = n A / (Vc N_A). In FCC the cell edge is a = 4R / √2; in BCC it is 4R / √3.',
      'Iron is BCC at room temperature and FCC above 912 °C. Real metals are polycrystals.',
    ],
    words: [
      { term: 'unit cell', means: 'the smallest repeating brick of a crystal' },
      { term: 'BCC', means: 'body-centered cubic: an atom at each corner and one in the center' },
      { term: 'FCC', means: 'face-centered cubic: an atom at each corner and one in each face' },
      { term: 'coordination number', means: 'how many atoms touch one atom: 8 in BCC, 12 in FCC' },
      { term: 'atomic packing factor', means: 'the fraction of a crystal’s volume filled by atoms: 0.68 BCC, 0.74 FCC' },
      { term: 'allotropy', means: 'one element existing in more than one crystal form' },
      { term: 'grain', means: 'one small crystal inside a polycrystalline metal' },
    ],
    homework: {
      deed: 'Look up the crystals of five everyday metals and a density check',
      how: 'Look up the crystal structure and density of copper, aluminum, iron, zinc and gold in a free reference (MatWeb or Wikipedia’s element pages). Make a five-row table. Then use ρ = nA/(Vc N_A) with the lattice parameter of one of them to compute its density and compare it with the table.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'engr206-2',
    title: 'Why metals bend: defects and strengthening',
    minutes: 13,
    goals: [
      'Explain yielding as the motion of dislocations',
      'Name four ways to strengthen a metal and what each costs',
      'Calculate a percent cold work and a Hall-Petch grain-size strength',
    ],
    steps: [
      {
        say: 'Here is a puzzle. Work out the force to slide one whole plane of atoms over another, and real metals give way at a hundredth of it or less.',
        board: {
          title: 'ENGR 206 · Lesson 2: Why metals bend',
          lines: [
            'Perfect crystal: strong on paper, weak in practice',
            'Dislocations: the line defects that move',
            'Slip: how metals deform',
            'Strengthening = making dislocations hard to move',
          ],
        },
      },
      { say: 'The gap is not a trick of arithmetic. Real crystals have flaws, and one kind of flaw does nearly all the work: the dislocation.' },
      {
        say: 'An edge dislocation is an extra half-plane of atoms wedged into the crystal. Think of a ruck in a carpet: push the ruck along and the carpet moves.',
        board: {
          title: 'Dislocations and slip',
          lines: [
            'Edge dislocation: an extra half-plane of atoms',
            'It moves a row at a time under a shear stress',
            'Slip: the crystal shifts along a plane',
            'Slip planes: the close-packed planes',
          ],
        },
      },
      { say: 'Pushing the ruck needs far less force than dragging the whole carpet. Under a modest shear stress the dislocation hops one atom spacing at a time.' },
      { say: 'Each dislocation that reaches the surface leaves a tiny step. A billion of them, and the metal has changed shape for good. That is plastic flow.' },
      {
        check: {
          ask: 'Real metals yield at a stress far below the one for sliding whole planes of atoms together. The best reason is:',
          replies: ['The atoms in metals are bonded weakly', 'Dislocations let the planes slip a row at a time', 'Real metals are made of many more atoms'],
          right: 1,
          why: 'Moving one row of atoms at a time, as a dislocation does, needs a small fraction of the stress for sliding a whole plane at once. The bonds themselves are strong.',
        },
      },
      { say: 'Slip happens on the close-packed planes, along the close-packed directions. Those are where the atoms are densest and the shear is easiest.' },
      {
        say: 'Some crystals have many ways to slip, and some only a few. FCC metals have twelve slip systems, so copper and aluminum are very ductile.',
        board: {
          title: 'Slip and ductility',
          lines: [
            'Slip systems: a close-packed plane plus direction',
            'FCC (Cu, Al, Au): 12 systems, very ductile',
            'HCP (Mg, Zn): few systems at room temperature, less ductile',
            'Ionic and covalent solids: dislocations barely move; brittle',
          ],
        },
      },
      {
        say: 'So to strengthen a metal, do not make the bonds stronger. Make dislocations get stuck. There are four main ways.',
        board: {
          title: 'Four ways to strengthen a metal',
          lines: [
            '1. Smaller grains: boundaries block dislocations',
            '2. Solid solution: foreign atoms snag them (brass, steel)',
            '3. Strain hardening (cold work): they tangle up',
            '4. Precipitates: tiny hard particles in the way (Al alloys)',
            'Most cost ductility; fine grains cost the least',
          ],
        },
      },
      {
        say: 'Grain size has a clean formula, the Hall-Petch relation. Finer grains, more boundaries, higher yield strength.',
        board: {
          title: 'Hall-Petch',
          lines: [
            'σy = σ₀ + k / √d',
            'd: average grain diameter (use meters)',
            'σ₀ and k: constants for the metal',
            'Example: σ₀ = 70 MPa, k = 0.7 MPa·√m, d = 16 µm',
            '√d = 0.004, so σy = 70 + 0.7 / 0.004 = 245 MPa',
          ],
        },
      },
      {
        check: {
          ask: 'By the Hall-Petch relation, what happens to the yield strength when a metal’s grain size is made four times smaller?',
          replies: ['It rises, but only by a factor of two in the grain term', 'It rises four times', 'It does not change', 'It falls'],
          right: 0,
          why: 'σy = σ₀ + k / √d. With d divided by 4, √d is halved and the k term doubles. The whole strength rises, but not fourfold, since σ₀ is unchanged.',
        },
      },
      {
        solve: {
          title: 'Yield strength from grain size',
          prompt: 'For a certain alloy, σ₀ = 70 MPa and k = 0.7 MPa·√m. Its grains average 16 µm (16 × 10⁻⁶ m). Find the yield strength from σy = σ₀ + k / √d.',
          answer: 245,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'd = 16 × 10⁻⁶ m, so √d = 4 × 10⁻³ m½. Then k / √d = 0.7 / 0.004.',
            '0.7 / 0.004 = 175 MPa, and 70 + 175 = 245 MPa.',
          ],
          solution: '√d = √(16 × 10⁻⁶) = 0.004. k / √d = 0.7 / 0.004 = 175 MPa. σy = 70 + 175 = 245 MPa. With grains four times larger, the second term would only be half as large, 87.5 MPa.',
          after: 'Finer grain made the metal stronger without a drop of extra alloy.',
        },
      },
      {
        lab: {
          title: 'Two copper wires at the machine',
          at: 2,
          intro: 'Come over to the testing machine. Maribel has two copper wires: one soft, one hard-drawn. Same copper, different histories.',
          steps: [
            {
              do: 'Bend the soft wire back and forth by hand',
              see: 'It bends easily at first. After a few bends it grows stiffer and harder to bend at that spot. More bends and it cracks. That is work hardening in your fingers.',
            },
            {
              do: 'Pull the annealed wire',
              see: 'It yields at a low stress, then stretches a long way and thins before it breaks. The curve shows large ductility: a long run before fracture.',
            },
            {
              do: 'Pull the hard-drawn wire',
              ask: 'Compared with the annealed wire, the hard-drawn one will show:',
              replies: ['Higher yield and less stretch before it breaks', 'Lower yield and more stretch before it breaks', 'The same curve'],
              right: 0,
              why: 'Drawing the wire tangled its dislocations. They block each other, so yield strength is higher, but little slip is left to give, so it breaks sooner.',
            },
            {
              do: 'Heat the hard wire in the furnace, then pull it',
              ask: 'After 30 minutes in the furnace at a few hundred degrees, the wire:',
              replies: ['Stays just as hard', 'Is soft again, with new strain-free grains', 'Becomes harder and more brittle'],
              right: 1,
              why: 'Heat lets atoms move. Strained grains are replaced by new, strain-free ones (recrystallization), and dislocation tangles clear away. That is annealing.',
            },
          ],
          record: 'In your own words: what did cold work do to the strength and the ductility, and what undid it?',
          after: 'Strength costs ductility, and heat gives some of it back. Metalworkers have used that trade for thousands of years.',
        },
      },
      { say: 'Cold means below the temperature where new grains can form, roughly four tenths of the melting point in kelvin. Above that, it is hot working.' },
      {
        say: 'To state how much a metal was cold worked, use the fractional change in cross-section. Drawing a wire through a smaller die is the classic case.',
        board: {
          title: 'Percent cold work',
          lines: [
            '%CW = (A₀ − A_d) / A₀ × 100',
            'A₀: starting area · A_d: area after deformation',
            'Wire 10 mm to 8 mm: area ratio (8/10)² = 0.64',
            'So %CW = 36 %',
            'More cold work: higher strength, lower ductility',
          ],
        },
      },
      {
        solve: {
          title: 'How much cold work?',
          prompt: 'A round copper rod 12.0 mm in diameter is drawn down to 9.0 mm. What percent cold work is that? (Area goes with diameter squared.)',
          answer: 43.75,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The area ratio is (9.0 / 12.0)² = 0.75² = 0.5625.',
            'The area removed is 1 − 0.5625 = 0.4375, so 43.75 percent.',
          ],
          solution: 'A_d / A₀ = (9 / 12)² = 0.5625. %CW = (1 − 0.5625) × 100 = 43.75 %.',
          after: 'Nearly half the area gone, and the wire is far harder. Wire mills anneal between draws so it does not crack.',
        },
      },
      {
        note: {
          prompt: 'Write in your own words how each of the four strengthening methods blocks dislocations, and the cost most of them share.',
          example: 'Grain boundaries, foreign atoms, tangles and particles all get in the way, and most cost ductility, fine grains the least.',
        },
      },
      { pause: PAUSE },
      { say: 'Metals bend by moving dislocations. Strengthen them by blocking those dislocations, and you usually pay in ductility.' },
    ],
    recap: [
      'Metals yield at a small fraction of the ideal strength because dislocations let atoms slip one row at a time.',
      'FCC has twelve slip systems and is very ductile. Ionic and covalent solids resist slip and are brittle.',
      'Four ways to strengthen a metal: finer grains, solid solution, cold work and precipitates. Most cost ductility.',
      'Annealing reverses cold work by recrystallization. σy = σ₀ + k / √d, and %CW = (A₀ − A_d) / A₀ × 100.',
    ],
    words: [
      { term: 'dislocation', means: 'a line defect in a crystal, such as an extra half-plane of atoms; its motion lets metals bend' },
      { term: 'slip', means: 'plastic deformation by planes of atoms sliding along close-packed planes' },
      { term: 'grain boundary', means: 'the surface between two grains; it blocks dislocations' },
      { term: 'solid solution', means: 'foreign atoms dissolved in a metal’s crystal' },
      { term: 'strain hardening', means: 'strengthening a metal by deforming it cold, also called work hardening' },
      { term: 'annealing', means: 'heating a metal so that new strain-free grains form and it softens' },
      { term: 'recrystallization', means: 'new strain-free grains forming from a cold-worked metal when it is heated' },
    ],
    homework: {
      deed: 'Work-harden a paper clip and measure what it did',
      how: 'Straighten a steel paper clip and bend a small kink in it. Bend it back and forth in the same place and count the bends until it breaks. Feel how the bend gets harder and warmer. Then write a paragraph in dislocation words: why it hardened, and why it finally cracked.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'engr206-3',
    title: 'Alloys and a first look at phase diagrams',
    minutes: 14,
    goals: [
      'Say why alloys exist and what makes two metals mix',
      'Read a binary phase diagram: phases, liquidus, solidus and the eutectic',
      'Use the lever rule to find how much of each phase is present',
    ],
    steps: [
      {
        say: 'Almost no one uses pure metals. Pure iron is soft; steel is iron with a pinch of carbon. The pinch changes everything.',
        board: {
          title: 'ENGR 206 · Lesson 3: Alloys and phase diagrams',
          lines: [
            'Alloy: a metal mixed with other elements',
            'Phase: a region with one structure and composition',
            'Phase diagram: a map of phases, temperature against composition',
            'Lever rule: how much of each phase',
          ],
        },
      },
      { say: 'Brass is copper and zinc. Bronze is copper and tin. Steel is iron and carbon. In each case the second element is a small change with a big effect.' },
      {
        say: 'Two metals can dissolve in each other completely only when they are alike. Hume-Rothery wrote down the conditions. Copper and nickel meet all of them.',
        board: {
          title: 'When two metals dissolve fully',
          lines: [
            'Atom radii within about 15 %',
            'The same crystal structure',
            'Similar electronegativity',
            'The same valence, or nearly',
            'Cu–Ni: all four met, complete solubility',
          ],
        },
      },
      { say: 'A small atom can also hide in the gaps between large ones. Carbon in iron does exactly that. That is an interstitial solid solution.' },
      {
        check: {
          ask: 'Which pair is most likely to dissolve in each other in any proportion?',
          replies: ['Copper and nickel, both FCC with similar radii', 'Copper and carbon, since carbon is tiny', 'Iron and lead, since both are metals'],
          right: 0,
          why: 'Cu and Ni meet the Hume-Rothery rules: similar size, same FCC structure, similar electronegativity and valence. Carbon is far too small for a substitutional solution.',
        },
      },
      {
        say: 'A phase is a part of a material that is the same all through: one structure, one composition. Ice and water in a glass are two phases.',
        board: {
          title: 'Reading a phase diagram',
          lines: [
            'Horizontal: composition (wt % of the second metal)',
            'Vertical: temperature',
            'Above the liquidus: all liquid',
            'Below the solidus: all solid',
            'Between them: liquid and solid together',
          ],
        },
      },
      { say: 'Choose a composition and a temperature, and you land on a point. The region it falls in tells you which phases are present, at equilibrium.' },
      {
        say: 'In a two-phase region, draw a horizontal line through your point to the two boundaries. Where it touches them is the composition of each phase.',
        board: {
          title: 'The lever rule',
          lines: [
            'Tie line: horizontal through your point, to the boundaries',
            'W_liquid = (C₀ − C_α) / (C_L − C_α)',
            'W_α = (C_L − C₀) / (C_L − C_α)',
            'On top: the arm opposite the phase you want',
            'The two fractions add to 1',
          ],
        },
      },
      {
        solve: {
          title: 'How much liquid?',
          prompt: 'An alloy of 50 wt % B sits in a liquid + α region. At that temperature the α boundary is at 20 wt % B and the liquid boundary at 60 wt % B. What percent of the alloy is liquid?',
          answer: 75,
          tolerance: 1,
          unit: '%',
          hints: [
            'The fraction of liquid is the distance from the alloy to the α boundary, over the whole tie line.',
            'W_L = (50 − 20) / (60 − 20) = 30 / 40.',
          ],
          solution: 'W_L = (C₀ − C_α) / (C_L − C_α) = (50 − 20) / (60 − 20) = 30 / 40 = 0.75, so 75 % liquid and 25 % α. Check: the alloy is close to the liquid’s side of the line, so there is more liquid.',
          after: 'The more liquid there is, the closer your alloy sits to the liquid boundary. Check yours that way.',
        },
      },
      {
        say: 'Now a famous diagram: lead and tin, the old plumber’s and electrician’s solder. It has a special point called the eutectic.',
        board: {
          title: 'The eutectic',
          lines: [
            'Pb–Sn eutectic: 61.9 wt % Sn, 183 °C',
            'Pure Sn melts at 232 °C, Pb at 327 °C',
            'The mix melts lower than either one',
            'At the eutectic it melts all at one temperature',
            'Solder near 63 % Sn is almost eutectic: sharp melt',
          ],
        },
      },
      { say: 'A eutectic alloy goes straight from liquid to a fine mix of two solids, with no mushy stage. A solder joint like that is solid at once.' },
      { say: 'Most electronics now use lead-free solder, tin with silver and copper, because lead is a health hazard. Same idea, higher melting point.' },
      {
        check: {
          ask: 'A solder alloy melts at 183 °C, lower than either pure tin (232 °C) or pure lead (327 °C). The reason is that:',
          replies: ['It is a eutectic composition, where the liquid stays stable to the lowest temperature', 'Alloys always melt at the average of their metals', 'The tin burns off first'],
          right: 0,
          why: 'Mixing lowers the freezing point, down to a minimum at the eutectic composition. A weighted average of the two melting points would be about 270 °C; the real minimum is much lower.',
        },
      },
      {
        say: 'Now steel. The iron-carbon diagram has a point like the eutectic, where one solid turns into two. It is the eutectoid: 0.76 wt % C at 727 °C.',
        board: {
          title: 'Iron and carbon',
          lines: [
            'Ferrite: BCC iron, dissolves very little C (0.022 %)',
            'Austenite: FCC iron, dissolves more C, above 727 °C',
            'Cementite Fe₃C: hard, brittle compound, 6.7 wt % C',
            'Eutectoid: 0.76 wt % C, 727 °C',
            'Steel: under about 2.1 wt % C. Cast iron: more.',
          ],
        },
      },
      { say: 'Cool austenite slowly and it turns to pearlite, thin layers of ferrite and cementite: strong and tough. Quench it and carbon is trapped as martensite.' },
      { say: 'Martensite is very hard and very brittle. Reheating it a little, tempering, trades some hardness for toughness. Same steel, very different properties.' },
      {
        solve: {
          title: 'How much pearlite?',
          prompt: 'A slowly cooled steel with 0.40 wt % C sits just below 727 °C. Ferrite holds 0.022 wt % C and pearlite 0.76. What percent of the steel is pearlite? (W_P = (C₀ − 0.022) / (0.76 − 0.022).)',
          answer: 51,
          tolerance: 1,
          unit: '%',
          hints: [
            'Use the lever rule on the tie line between 0.022 and 0.76 wt % C.',
            '(0.40 − 0.022) / (0.76 − 0.022) = 0.378 / 0.738.',
          ],
          solution: 'W_P = (C₀ − 0.022) / (0.76 − 0.022) = 0.378 / 0.738 = 0.512, so about 51 % pearlite and the rest ferrite. More carbon would mean more pearlite and a stronger, less ductile steel.',
          after: 'Half pearlite, half soft ferrite: a tough, workable steel, the kind used for axles, shafts and bolts.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can the same steel be soft after slow cooling and glass-hard after a quench?',
          look: ['martensite', 'pearlite', 'carbon', 'trapped'],
          model: 'Slow cooling gives carbon time to leave the iron and form layers of ferrite and cementite (pearlite). A quench gives it no time, so it stays trapped in a strained structure, martensite, that is very hard but brittle.',
        },
      },
      { pause: PAUSE },
      { say: 'Alloys mix metals for properties. The diagram says which phases form, the lever rule says how much, and cooling speed decides the rest.' },
    ],
    recap: [
      'Metals dissolve fully in each other when they match in size, structure, electronegativity and valence.',
      'A phase diagram maps the phases present against temperature and composition at equilibrium.',
      'Lever rule: the fraction of a phase is the far part of the tie line over the whole line.',
      'A eutectic melts at one low temperature (Pb–Sn: 183 °C). Steel’s eutectoid is 0.76 wt % C at 727 °C; cooling speed picks pearlite or martensite.',
    ],
    words: [
      { term: 'alloy', means: 'a metal mixed with other elements to improve its properties' },
      { term: 'phase', means: 'a region of a material with one structure and one composition' },
      { term: 'liquidus', means: 'the line above which an alloy is entirely liquid' },
      { term: 'solidus', means: 'the line below which an alloy is entirely solid' },
      { term: 'eutectic', means: 'the composition that melts at one temperature, lower than either metal alone' },
      { term: 'pearlite', means: 'layers of ferrite and cementite formed by slowly cooling steel' },
      { term: 'martensite', means: 'a very hard, brittle steel phase formed by quenching' },
      { term: 'tempering', means: 'reheating quenched steel to make it tougher' },
    ],
    homework: {
      deed: 'Find the carbon content and use of five steels',
      how: 'Look up five steels on a free reference page, such as 1018, 1045, 1060, 1095 and A36. For each find the carbon content and one common use. Rank them from softest to hardest by carbon and explain in two sentences what a blacksmith’s quench and temper do to a knife made of 1095.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'engr206-4',
    title: 'Ceramics, polymers, composites and failure',
    minutes: 14,
    goals: [
      'Compare metals, ceramics, polymers and composites by what they are good at',
      'Estimate the stiffness of a composite with the rule of mixtures',
      'Tell ductile, brittle and fatigue failures apart and choose a material',
    ],
    steps: [
      {
        say: 'Metals are one family. Today we meet the rest, and then the unwelcome part: how each one fails. I have a tray of broken bolts for that.',
        board: {
          title: 'ENGR 206 · Lesson 4: Materials and failure',
          lines: [
            'Ceramics: hard, stiff, brittle, heat-proof',
            'Polymers: light, tough, soft, easy to shape',
            'Composites: two materials, the best of both',
            'Failure: overload, fatigue, creep',
          ],
        },
      },
      { say: 'Ceramics are compounds of metals and nonmetals, like alumina, silicon carbide and glass. Their bonds make them hard, stiff and heat-proof.' },
      { say: 'The cost is brittleness. A ceramic hardly yields, so a tiny flaw becomes a crack that runs through. That is why glass shatters and a spoon bends.' },
      { say: 'Glass is a ceramic with no crystal at all, atoms frozen in a jumble. It is why a scratch on a windowpane matters: the scratch is the flaw.' },
      {
        say: 'Ceramics are strong when squeezed, because squeezing closes cracks. Pulling opens them. Concrete is used the same way: in compression.',
        board: {
          title: 'Ceramics',
          lines: [
            'Ionic/covalent bonds: hard, stiff, high melting point',
            'Brittle: a flaw sets the strength, not the bonds',
            'Strong in compression, weak in tension',
            'Examples: glass, brick, concrete, alumina, SiC',
          ],
        },
      },
      { say: 'Concrete is stone and cement, a ceramic. It carries compression well, so steel bars go in where the tension is.' },
      {
        say: 'Polymers are long chains of repeating units, mostly carbon. The strong bonds run along each chain. Between chains the bonds are weak.',
        board: {
          title: 'Polymers',
          lines: [
            'Thermoplastic: softens when heated (polyethylene, nylon)',
            'Thermoset: cross-linked, will not remelt (epoxy)',
            'Elastomer: lightly cross-linked, stretches (rubber)',
            'Glass transition Tg: stiff and glassy below, rubbery above',
          ],
        },
      },
      {
        check: {
          ask: 'A plastic cup sags in hot dishwater but stays firm in cold water, and the cup can be remelted and remolded. It is most likely:',
          replies: ['A thermoset, since it is cross-linked', 'A thermoplastic, whose chains slide when warmed', 'A ceramic, since it is a hard solid'],
          right: 1,
          why: 'Heat gives chains enough energy to slide past each other, so it softens and can be remolded. A thermoset is cross-linked and chars before it melts.',
        },
      },
      {
        lab: {
          title: 'A tray of broken bolts',
          at: 0,
          intro: 'Come to the demonstration table. Here is the tray of bolts that failed. Each one broke in a different way, and you can read how.',
          steps: [
            {
              do: 'Examine the bolt that was pulled apart',
              see: 'The ends are cup and cone: one end a hollow cup, the other a point, with a dull, fibrous surface. The bolt thinned, a neck formed, then it let go. This is ductile fracture.',
            },
            {
              do: 'Examine the bolt made of very hard steel',
              ask: 'This one’s break is flat, bright and granular, with no neck. It broke:',
              replies: ['In a ductile way, after a lot of stretching', 'In a brittle way, with little warning', 'Only because it was heated'],
              right: 1,
              why: 'A flat, shiny surface with no neck means little plastic flow before fracture: a brittle failure. Such failures give no warning, which makes them dangerous.',
            },
            {
              do: 'Examine the bolt that cracked a bit at a time',
              see: 'One smooth zone with curved rings, like ripples, spreads from a small start at the thread. A small rough patch is left at the end, where the rest gave way at once. Those rings are beach marks.',
            },
            {
              do: 'Decide what loaded that bolt',
              ask: 'The ripple marks and the small rough patch tell you the bolt failed by:',
              replies: ['One huge overload', 'Fatigue: many small load cycles', 'Rust eating it through'],
              right: 1,
              why: 'Fatigue cracks grow a little with each load cycle, leaving beach marks. When the leftover section is too small, the last part snaps. The load was far below the one-pull strength.',
            },
          ],
          record: 'In your own words: how would you tell a fatigue failure from an overload failure by looking at the break?',
          after: 'Fatigue is behind a large share of failures in service. Engineers always check for it.',
        },
      },
      { say: 'A paper clip shows it. One bend does nothing. A few bends back and forth and the same wire breaks, though no single bend was that large.' },
      {
        say: 'Fatigue is failure under repeated loading, far below yield. Many steels have an endurance limit, a stress they can cycle forever. Aluminum has none.',
        board: {
          title: 'Failure modes',
          lines: [
            'Overload: ductile (necking) or brittle (flat, bright)',
            'Fatigue: cracks grow a bit each load cycle',
            'Creep: slow stretch under steady load at high temperature',
            'Corrosion: the environment eats the material',
          ],
        },
      },
      {
        say: 'Composites pair two materials so each covers the other’s weakness. Fibers carry the load; a plastic matrix holds them and passes load between them.',
        board: {
          title: 'Composites and the rule of mixtures',
          lines: [
            'Fiber (glass, carbon) is stiff and strong but cannot hold shape',
            'Matrix (epoxy) is weak, light and holds the fibers',
            'Along the fibers: E = V_f E_f + V_m E_m',
            'V: volume fraction; the two fractions add to 1',
            'Across the fibers it is much weaker: composites are anisotropic',
          ],
        },
      },
      {
        solve: {
          title: 'Stiffness of a carbon-fiber panel',
          prompt: 'A panel is 60 % carbon fiber by volume (E_f = 230 GPa) in epoxy (E_m = 3 GPa). Along the fibers, what is its modulus? Use E = V_f E_f + V_m E_m.',
          answer: 139.2,
          tolerance: 0.5,
          unit: 'GPa',
          hints: [
            'V_f = 0.60, so V_m = 1 − 0.60 = 0.40.',
            'E = 0.6 × 230 + 0.4 × 3 = 138 + 1.2.',
          ],
          solution: 'E = V_f E_f + V_m E_m = 0.60 × 230 + 0.40 × 3 = 138 + 1.2 = 139.2 GPa. The fibers do almost all the work. Loaded across them, the panel would be far more flexible.',
          after: 'Not as stiff as steel at 200 GPa, but a fraction of the weight. Weight is the point.',
        },
      },
      {
        say: 'To compare materials of unequal weight, divide the property by density. Stiffness over density is specific stiffness, the number aircraft use.',
        board: {
          title: 'Choosing a material',
          lines: [
            '1. What must the part do? Loads, temperature, weight, cost',
            '2. Turn each need into a property (E, σy, ρ, Tg…)',
            '3. Compare candidates on that property, or per density',
            '4. Check how it fails, how it is made, what it costs',
            'Steel: 200 GPa / 7.8 g/cm³ ≈ 26 · Aluminum: 70 / 2.7 ≈ 26',
          ],
        },
      },
      {
        check: {
          ask: 'Steel and aluminum have almost the same stiffness per unit weight. So why do aircraft use aluminum for skins?',
          replies: ['Aluminum is much stiffer than steel', 'A thin steel skin would be too thin and dent or buckle', 'Aluminum never corrodes'],
          right: 1,
          why: 'At equal weight, an aluminum skin is about three times thicker, and thickness resists denting and buckling strongly. Stiffness per weight alone misses that.',
        },
      },
      {
        solve: {
          title: 'Specific stiffness of the panel',
          prompt: 'The carbon-fiber panel has E = 139.2 GPa along the fibers and a density of 1.6 g/cm³. What is its specific stiffness in GPa per g/cm³? Steel gives about 26.',
          answer: 87,
          tolerance: 1,
          unit: 'GPa per g/cm³',
          hints: [
            'Specific stiffness is E divided by density.',
            '139.2 / 1.6 is a little under 90.',
          ],
          solution: 'E / ρ = 139.2 / 1.6 = 87 GPa per g/cm³. That is more than three times the 26 of steel and aluminum, which is why airliners and race cars use carbon fiber despite its cost.',
          after: 'Over three times as stiff per kilogram, along the fibers. That is the reason for the price.',
        },
      },
      {
        note: {
          prompt: 'Pick a product you own and name the material used for one part. Say which property made the engineer choose it.',
          example: 'A bicycle frame is aluminum or carbon fiber: stiff and light, for the cost it can bear.',
        },
      },
      { pause: PAUSE },
      { say: 'Bond and structure set the properties, the properties set the material, and the failure mode sets how long you can trust it.' },
    ],
    recap: [
      'Ceramics are hard, stiff and brittle, strong in compression. Polymers are light and soft; thermoplastics soften with heat, thermosets do not.',
      'Composites put stiff fibers in a matrix. Along the fibers, E = V_f E_f + V_m E_m.',
      'Overload can be ductile (neck) or brittle (flat). Fatigue shows beach marks and can occur far below yield.',
      'Choose by turning needs into properties, comparing per density where weight matters, then checking failure and cost.',
    ],
    words: [
      { term: 'ceramic', means: 'a hard, brittle compound of metal and nonmetal, such as glass or alumina' },
      { term: 'polymer', means: 'a material made of long chains of repeating units' },
      { term: 'thermoplastic', means: 'a polymer that softens when heated and can be remolded' },
      { term: 'composite', means: 'a material made of two or more kinds, such as fibers in a plastic matrix' },
      { term: 'fatigue', means: 'failure from repeated loading, with cracks growing each cycle' },
      { term: 'creep', means: 'slow permanent stretch under steady load, especially when hot' },
      { term: 'rule of mixtures', means: 'E = V_f E_f + V_m E_m, a composite’s stiffness along its fibers' },
      { term: 'specific stiffness', means: 'stiffness divided by density' },
    ],
    homework: {
      deed: 'Choose a material for a product and defend it in a paragraph',
      how: 'Pick an everyday object, such as a bike helmet, a water bottle or a bridge railing. List what it must do, then name the material used and two alternatives. Look up the density and either stiffness or strength of each on MatWeb. Write a paragraph that says why the real choice is best, and one way it could fail.',
      link: 'https://www.matweb.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'A material is used for electrical wire because it conducts well and can be drawn into thin strands without breaking. Which bond does it have?',
    replies: ['Ionic', 'Metallic', 'Covalent network', 'Secondary only'],
    right: 1,
    why: 'Metallic bonding gives free electrons for current and a direction-free electron sea, so atoms can slip past each other. Ionic and covalent solids are brittle.',
  },
  {
    ask: 'How many atoms belong to one FCC unit cell, counting shared corner and face atoms?',
    replies: ['1', '2', '6', '4'],
    right: 3,
    why: 'Eight corners each count 1/8, which gives 1. Six faces each count 1/2, which gives 3. The total is 4.',
  },
  {
    ask: 'A salt crystal shatters when struck, while a copper bar bends. What is the best explanation?',
    replies: ['Slipping brings like ions together and they repel, so it cracks', 'Copper’s bonds are weaker than salt’s', 'Salt contains more dislocations', 'Copper is heavier'],
    right: 0,
    why: 'In an ionic crystal, a layer that slips one position puts like charges side by side. They repel and the crystal cleaves. In copper, slip keeps the electron sea intact.',
  },
  {
    ask: 'Why do real metals yield at stresses far below the theoretical strength of a perfect crystal?',
    replies: ['Their atoms are lighter than in theory', 'Their bonds are weaker than expected', 'Dislocations move and let planes slip a row at a time', 'Metals melt a little under load'],
    right: 2,
    why: 'A dislocation moves one row of atoms at a time, which takes a small fraction of the stress needed to slide a whole plane. The atomic bonds are not the weak part.',
  },
  {
    ask: 'A copper wire is pulled through a smaller die at room temperature. Compared with before, the wire is now:',
    replies: ['Softer and more ductile', 'Stronger and less ductile', 'Unchanged in strength', 'Weaker and less ductile'],
    right: 1,
    why: 'Cold work multiplies and tangles dislocations, which block each other. Strength rises and ductility falls. Annealing would undo it.',
  },
  {
    ask: 'A broken part shows a smooth zone with curved ripple lines starting at one corner, and a small rough patch on the opposite side. What failure is this?',
    replies: ['Fatigue', 'Ductile overload', 'Brittle fracture of glass', 'Creep'],
    right: 0,
    why: 'Beach marks and a small final-fracture zone are the signature of fatigue, a crack that grew a little with each load cycle until the rest gave way.',
  },
  {
    ask: 'By the Hall-Petch relation, what is the effect of making a metal’s grains smaller?',
    replies: ['It lowers the yield strength', 'It has no effect on strength', 'It makes the metal less stiff', 'It raises the yield strength'],
    right: 3,
    why: 'σy = σ₀ + k / √d. A smaller d makes the second term larger. More grain boundaries block more dislocations.',
  },
  {
    ask: 'Pb–Sn solder at 61.9 wt % Sn melts at 183 °C, below both pure metals. What is that special composition called?',
    replies: ['The liquidus', 'An allotrope', 'The eutectic', 'A thermoset'],
    right: 2,
    why: 'The eutectic is the composition with the lowest melting point in the system, where the liquid turns straight into two fine solid phases at one temperature.',
  },
  {
    ask: 'A knife steel is heated until austenite forms and then quenched in oil. What does the quench produce, and what is it followed by?',
    replies: ['Martensite, hard and brittle, usually followed by tempering', 'Pearlite, tough, followed by melting', 'Ferrite, soft, followed by cold work', 'Cementite alone, followed by annealing'],
    right: 0,
    why: 'A fast cool traps carbon and gives martensite, which is very hard but brittle. Tempering reheats it slightly to trade a little hardness for toughness.',
  },
  {
    ask: 'A composite has 40 % fibers by volume with E = 100 GPa in a matrix with E = 5 GPa. Its modulus along the fibers is:',
    replies: ['52.5 GPa', '20 GPa', '102 GPa', '43 GPa'],
    right: 3,
    why: 'E = 0.40 × 100 + 0.60 × 5 = 40 + 3 = 43 GPa. Add the volume-weighted contributions, and make sure the two fractions add to 1.',
  },
];
