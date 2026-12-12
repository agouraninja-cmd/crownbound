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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'engr206-5',
    title: 'Reading a tensile test, number by number',
    minutes: 13,
    goals: [
      'Compute yield strength, tensile strength and ductility from raw test data',
      'Use the elastic line to find the permanent strain left after unloading',
      'Catch the unit and area mistakes that spoil a test report',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned why metals bend. Now you will read what the testing machine draws, the way a lab technician does daily.',
        board: {
          title: 'ENGR 206 · Lesson 5: Reading a tensile test',
          lines: [
            'Raw data: loads and lengths. Results: stress and strain',
            'Yield strength, tensile strength, ductility',
            'One worked case, then two for you',
            'Check the units before you check anything else',
          ],
        },
      },
      { say: 'Here is the bar from the machine over there. A steel round bar, pulled to failure. I will give you its numbers and we will turn them into properties.' },
      {
        say: 'Write these down. They are the whole record of one test, the same way a lab report starts.',
        board: {
          title: 'The test record',
          lines: [
            'Diameter 12.5 mm, so A₀ = 122.7 mm²',
            'Gauge length L₀ = 50.0 mm',
            'Load at yield 36.8 kN · maximum load 52.5 kN',
            'After the break: L_f = 63.5 mm, neck diameter 9.0 mm',
            'Elastic modulus from the slope: E = 200 GPa',
          ],
        },
      },
      { say: 'Stress is load divided by the starting area. Use newtons and square millimeters and the answer comes out directly in megapascals. No conversion.' },
      { say: 'Worked case. The yield load is 36.8 kN, which is 36,800 N. Divide by 122.7 mm² and you get 300 MPa. That is this bar’s yield strength.' },
      { say: 'Now the top of the curve. Tensile strength is the maximum load divided by that same starting area. After it the bar starts to neck.' },
      {
        solve: {
          title: 'Tensile strength of the bar',
          prompt: 'The maximum load was 52.5 kN on a bar with starting area 122.7 mm². Find the ultimate tensile strength in MPa.',
          answer: 428,
          tolerance: 2,
          unit: 'MPa',
          hints: [
            'Convert the load first: 52.5 kN = 52,500 N. Use the starting area, not the area at the neck.',
            '52,500 / 122.7 is about 428.',
          ],
          solution: 'σ_UTS = F_max / A₀ = 52,500 N / 122.7 mm² = 428 MPa. The starting area is used even though the bar has thinned, because that is the definition of engineering stress.',
          after: 'Yield 300, tensile 428. You will see numbers like these on every steel datasheet.',
        },
      },
      {
        check: {
          ask: 'A student divides 36.8 kN by 122.7 mm² on a calculator and writes down 0.30. What is that number?',
          replies: ['0.30 kN/mm², which is 300 MPa', '0.30 MPa, a very weak steel', '0.30 N/m², nearly nothing'],
          right: 0,
          why: 'Kilonewtons over square millimeters gives kN/mm². Since 1 kN/mm² = 1000 MPa, 0.30 kN/mm² is 300 MPa. Always carry the unit with the number.',
        },
      },
      {
        say: 'Strength is half the story. Ductility says how far it stretches before it gives up. There are two common measures, and a report should say which.',
        board: {
          title: 'Two measures of ductility',
          lines: [
            '% elongation = (L_f − L₀) / L₀ × 100',
            '% reduction of area = (A₀ − A_f) / A₀ × 100',
            'Here: (63.5 − 50.0) / 50.0 = 27 % elongation',
            'A_f = π/4 × 9.0² = 63.6 mm²',
            'Elongation depends on gauge length: always quote it',
          ],
        },
      },
      { say: 'Why does gauge length matter? Most stretch happens in the neck, so a short gauge puts more of the neck inside it and reads a bigger percent.' },
      {
        solve: {
          title: 'Reduction of area',
          prompt: 'The bar started at A₀ = 122.7 mm² and the neck at the break measured 63.6 mm². Find the percent reduction of area.',
          answer: 48.2,
          tolerance: 0.5,
          unit: '%',
          hints: [
            '%RA = (A₀ − A_f) / A₀ × 100. First subtract: 122.7 − 63.6.',
            '59.1 / 122.7 = 0.482.',
          ],
          solution: '%RA = (122.7 − 63.6) / 122.7 × 100 = 59.1 / 122.7 × 100 = 48.2 %. Nearly half the cross-section was lost at the neck, a very ductile metal.',
          after: 'Twenty-seven percent elongation and 48 percent reduction. That bar will bend and warn before it breaks.',
        },
      },
      {
        say: 'Next, a trap. Stretch a bar past yield, then let go. It does not return to zero. It comes back along a line parallel to the elastic line.',
        board: {
          title: 'Unloading after yield',
          lines: [
            'Unloading follows a line with the same slope E',
            'Elastic strain recovered = σ / E',
            'Permanent strain = total strain − σ / E',
            'Example: σ = 400 MPa, E = 200 GPa',
            'Recovered: 400 / 200,000 = 0.0020',
          ],
        },
      },
      {
        solve: {
          title: 'Strain that stays',
          prompt: 'A steel bar (E = 200,000 MPa) is stretched to a stress of 400 MPa at a total strain of 0.0200, then unloaded fully. What permanent strain is left? Give it as a decimal.',
          answer: 0.018,
          tolerance: 0.0005,
          hints: [
            'Elastic recovery is σ / E = 400 / 200,000.',
            'That is 0.0020. Subtract from the total strain of 0.0200.',
          ],
          solution: 'Recovered strain = 400 / 200,000 = 0.0020. Permanent strain = 0.0200 − 0.0020 = 0.0180, or 1.8 %. The part keeps almost all its stretch, but springs back a little.',
          after: 'Springback is why a bent bracket never quite stays at the angle you bent it to. Shops over-bend to allow for it.',
        },
      },
      {
        say: 'The elastic area under the curve is energy stored per volume without damage. It is called resilience, and it equals yield squared over two E.',
      },
      { say: 'For this bar that is 300² / (2 × 200,000) = 0.225 MJ per cubic meter. Springs are chosen to make that number large.' },
      {
        check: {
          ask: 'A test bar breaks with no visible neck, a flat gray surface and 0.5 % elongation. How does the material behave?',
          replies: ['It is ductile, because it carried a high load', 'It is brittle, because it broke with almost no stretch', 'It is tough, because it broke flat'],
          right: 1,
          why: 'Almost no stretch and no neck mean little plastic flow: brittle behavior. A high load tells you strength, not ductility.',
        },
      },
      {
        lab: {
          title: 'Two bars at the testing machine',
          at: 2,
          intro: 'Come to the testing machine. Maribel has loaded two bars that look alike. We will read their curves and see which one you would trust on a bridge.',
          steps: [
            {
              do: 'Pull the mild steel bar',
              see: 'The line climbs steeply, flattens at yield, then rises gently to a peak as the bar thins at one spot. The neck forms and the bar parts with a cup-and-cone break.',
            },
            {
              do: 'Pull the gray cast iron bar',
              see: 'The line climbs and curves over, then stops. The bar snaps flat with almost no stretch and no neck, with a sharp crack from the machine.',
            },
            {
              do: 'Compare the two curves',
              ask: 'The two bars carry nearly the same peak load. Which one gives a warning before it fails?',
              replies: ['The cast iron, since it is harder', 'The mild steel, since it stretches and necks first', 'Neither, since they carry the same load'],
              right: 1,
              why: 'The steel stretches visibly before it breaks, so there is time to notice. The cast iron breaks suddenly with no warning, even at the same load.',
            },
            {
              do: 'Read the area under each curve',
              ask: 'Which bar absorbed more energy before it broke?',
              replies: ['The mild steel, with a much larger area under its curve', 'The cast iron, with its taller peak', 'They absorbed the same'],
              right: 0,
              why: 'Area under the curve is energy per volume. The steel curve runs far out in strain, so its area is much larger. Toughness comes from strength and ductility together.',
            },
          ],
          record: 'In your own words: what does the shape of a curve tell you that the peak number does not?',
          after: 'Peak numbers hide how a material behaves. Always look at the whole curve before you trust one number.',
        },
      },
      {
        say: 'Here are the errors I see on student reports and on real ones. Check yourself against this list before you hand in any test result.',
        board: {
          title: 'Five slips to catch',
          lines: [
            'Using the neck area for stress (that is true stress)',
            'Mixing mm and m, or kN and N, in one line',
            'Calling the first bend in the curve the yield',
            'Quoting % elongation without the gauge length',
            'Reporting the breaking stress as the tensile strength',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: you are handed a tensile report that says yield 300,000 MPa. How do you find the slip?',
          look: ['units', 'newtons', 'area', 'check'],
          model: 'Steel yields around 300 MPa, so 300,000 means a unit slip: someone used newtons with area in square meters, or forgot a factor of 1000. I would recompute from load and area, carrying units through every line.',
        },
      },
      { pause: PAUSE },
      { say: 'Raw data in, properties out, units on every line. Next we do the same for the iron-carbon diagram.' },
    ],
    recap: [
      'Engineering stress is load over the starting area; N and mm² give MPa directly.',
      'Ductility is % elongation (quote the gauge length) and % reduction of area at the neck.',
      'Unloading follows the elastic slope, so permanent strain = total strain − σ / E.',
      'Check units, area and the definition of yield before trusting a number.',
    ],
    words: [
      { term: 'yield strength', means: 'the stress at which a metal starts to deform permanently' },
      { term: 'tensile strength', means: 'the highest engineering stress a bar reaches in a pull test' },
      { term: 'percent elongation', means: 'how much longer the gauge length is after the break, as a percent' },
      { term: 'reduction of area', means: 'how much the cross-section shrank at the neck, as a percent' },
      { term: 'resilience', means: 'the energy per volume a material stores while still elastic' },
      { term: 'springback', means: 'the small elastic return after a bent part is released' },
    ],
    homework: {
      deed: 'Pull six numbers from a real datasheet and compute resilience',
      how: '1. On MatWeb (free) open the datasheet for two materials, such as 1018 steel and 6061-T6 aluminum. 2. Write down yield strength, tensile strength, percent elongation and modulus for each. 3. Compute resilience σy²/2E for each, with units, and say which stores more energy elastically. 4. Write one sentence about which you would choose for a spring and why.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'engr206-6',
    title: 'Steel on paper: phase fractions and heat treatment',
    minutes: 13,
    goals: [
      'Find the fractions of ferrite, pearlite and cementite with the lever rule',
      'Estimate a steel’s carbon from the share of pearlite in a micrograph',
      'Choose anneal, normalize, quench or temper for a stated job',
    ],
    steps: [
      {
        say: 'You met the iron-carbon diagram in unit one. Today you use it as a metallurgist does: how much of each phase, and which heat treatment fits.',
        board: {
          title: 'ENGR 206 · Lesson 6: Steel on paper',
          lines: [
            'Key points: 0.76 wt % C at 727 °C is the eutectoid',
            'Ferrite holds at most 0.022 wt % C; cementite is 6.70',
            'Lever rule: fraction = far side / whole tie line',
            'Then: which heat treatment gives which properties',
          ],
        },
      },
      { say: 'Steels below 0.76 wt % carbon are hypoeutectoid. Cooled slowly, they first grow soft ferrite, and what is left at 727 °C becomes pearlite.' },
      {
        say: 'Worked case: a 0.40 wt % C steel, just under 727 °C. The tie line runs from ferrite at 0.022 to pearlite at 0.76. Your alloy sits at 0.40.',
        board: {
          title: 'Proeutectoid ferrite in 0.40 % C steel',
          lines: [
            'Tie line from 0.022 to 0.76 wt % C',
            'W(pearlite) = (0.40 − 0.022) / (0.76 − 0.022)',
            '= 0.378 / 0.738 = 0.512',
            'W(proeutectoid ferrite) = 1 − 0.512 = 0.488',
            'About half pearlite, half soft ferrite',
          ],
        },
      },
      { say: 'Notice the rule. A phase’s fraction is the distance from your alloy to the OTHER end, over the whole line. The nearer end gets the bigger share.' },
      {
        solve: {
          title: 'Carbon from a micrograph',
          prompt: 'A slow-cooled plain carbon steel shows 25 % pearlite and 75 % ferrite by area under the microscope. Estimate its carbon content in wt %, using W(pearlite) = (C − 0.022) / (0.76 − 0.022).',
          answer: 0.21,
          tolerance: 0.01,
          unit: 'wt % C',
          hints: [
            'Rearrange: C = 0.022 + W(pearlite) × (0.76 − 0.022).',
            '0.25 × 0.738 = 0.1845. Add 0.022.',
          ],
          solution: 'C = 0.022 + 0.25 × 0.738 = 0.022 + 0.1845 = 0.2065, about 0.21 wt % C. A metallographer can read carbon off a polished and etched sample this way.',
          after: 'About 0.2 percent carbon, a mild steel. Close enough to name the grade family by eye.',
        },
      },
      { say: 'Above 0.76 the story flips. A hypereutectoid steel grows hard cementite first, along the old grain boundaries, then the rest turns to pearlite.' },
      {
        solve: {
          title: 'Cementite in tool steel',
          prompt: 'A slow-cooled tool steel has 1.20 wt % C. Just below 727 °C, what fraction of it is proeutectoid cementite? Use W = (C − 0.76) / (6.70 − 0.76).',
          answer: 0.074,
          tolerance: 0.002,
          hints: [
            'The tie line runs from pearlite at 0.76 to cementite at 6.70. Your alloy is 1.20.',
            '(1.20 − 0.76) = 0.44, and 6.70 − 0.76 = 5.94.',
          ],
          solution: 'W(cementite) = (1.20 − 0.76) / (6.70 − 0.76) = 0.44 / 5.94 = 0.074, about 7 %. That thin network of hard, brittle cementite on the grain boundaries is why such steels are hard and not very tough.',
          after: 'Seven percent of a hard network. That is why files and knives are made from this range.',
        },
      },
      {
        check: {
          ask: 'On a tie line from 0.022 to 0.76 wt % C, your alloy is at 0.60. Which phase has the larger fraction?',
          replies: ['Ferrite, because it is the soft one', 'Pearlite, because the alloy lies nearer to it', 'They are equal at the eutectoid'],
          right: 1,
          why: 'The nearer end is the bigger share. At 0.60 the alloy is much closer to 0.76 than to 0.022, so pearlite makes up (0.60 − 0.022) / 0.738, about 78 %.',
        },
      },
      {
        say: 'Now what to do with that. Heat treatment is choosing a cooling rate. Four jobs cover nearly everything in a shop.',
        board: {
          title: 'Four heat treatments of steel',
          lines: [
            'Anneal: heat, cool in the furnace. Soft, easy to machine',
            'Normalize: heat, cool in still air. Fine, even grains',
            'Quench: heat, cool fast in water or oil. Hard martensite',
            'Temper: reheat a quenched part. Trades hardness for toughness',
            'Higher carbon: the quenched steel gets harder',
          ],
        },
      },
      { say: 'A quench alone leaves a part glass-hard and full of stress. A thick part can even crack in the quench. So quenched parts are tempered right after.' },
      { say: 'Tempering temperature is the dial. Low, near 200 °C, keeps hardness for a file or knife edge. Higher, near 500 °C, gives a tough spring or axle.' },
      { say: 'One more limit. Quenching only works as deep as the steel cools fast. A thick bar quenches hard at the skin and stays soft at the core.' },
      {
        check: {
          ask: 'A knife blade is quenched from austenite in oil and then used straight away, with no tempering. What is the main risk?',
          replies: ['It will be too soft to hold an edge', 'It is very hard but brittle, and may chip or crack', 'It will change back into ferrite'],
          right: 1,
          why: 'Fresh martensite is hard but brittle and full of internal stress. Tempering relieves some of it. Skipping the temper risks chips and even cracks in service.',
        },
      },
      { say: 'And a reminder: cooling rate is why a thin blade hardens through while a fat bar does not. Section thickness matters as much as the steel.' },
      {
        lab: {
          title: 'One steel, three treatments',
          at: 0,
          intro: 'Come to the demonstration table. Three bars of the same 0.4 percent carbon steel went through three different cooling histories. Let us test each one.',
          steps: [
            {
              do: 'Scratch the furnace-cooled bar with a file',
              see: 'The file bites easily and curls off bright chips. Under the microscope: coarse ferrite and pearlite. This bar is soft and machinable.',
            },
            {
              do: 'Scratch the water-quenched bar with the file',
              see: 'The file skates across the surface and leaves hardly a mark. The microscope shows needle-like martensite. Strike it with a hammer and a corner chips off.',
            },
            {
              do: 'Test the quenched-then-tempered bar',
              ask: 'The tempered bar is a little softer than the quenched one but does not chip under the hammer. What changed?',
              replies: ['Carbon moved out of the martensite as fine carbides, trading hardness for toughness', 'The bar became pure iron', 'The grains grew back to their original size'],
              right: 0,
              why: 'Tempering lets trapped carbon leave the martensite as tiny carbides. Hardness drops a little, toughness rises a lot. The steel is the same; its history differs.',
            },
            {
              do: 'Choose a treatment for a cold chisel',
              ask: 'A cold chisel needs a hard edge that does not shatter when struck. Which treatment fits?',
              replies: ['Anneal only', 'Quench and then temper', 'Normalize and leave it'],
              right: 1,
              why: 'Quenching gives the hard edge. Tempering takes out enough brittleness that the chisel will not shatter when hit with a hammer.',
            },
          ],
          record: 'In your own words: why is a quenched part tempered, and what is the price of tempering?',
          after: 'Three bars, one steel. Properties come from the structure, and heat treatment writes the structure.',
        },
      },
      {
        say: 'Here are the slips I see, in both the lever rule and in the shop.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Lever rule: using the near end instead of the far end',
            'Mixing phase compositions with the overall composition',
            'Forgetting that pearlite is itself two phases',
            'Quenching and skipping the temper on a part that gets struck',
            'Expecting a thick part to quench as fast as a thin one',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you tell a coworker how to read off carbon content from a micrograph?',
          look: ['pearlite', 'fraction', 'lever', '0.76'],
          model: 'Measure the share of the area that is pearlite. Pearlite is the 0.76 carbon part and ferrite has almost none, so carbon is about 0.76 times the pearlite fraction, plus a hair for the 0.022 in ferrite.',
        },
      },
      { pause: PAUSE },
      { say: 'The diagram tells you what forms. Cooling speed tells you which version you get. Next: the engineer’s big choice, which material at all.' },
    ],
    recap: [
      'The lever rule: a phase’s fraction is the distance from the alloy to the other end of the tie line, over the whole line.',
      'Slow-cooled steel under 0.76 % C is proeutectoid ferrite plus pearlite; above 0.76 % it is cementite plus pearlite.',
      'Pearlite share lets you estimate carbon: C ≈ 0.022 + W(pearlite) × 0.738.',
      'Anneal softens, normalize refines, quench hardens, temper trades hardness for toughness.',
    ],
    words: [
      { term: 'hypoeutectoid', means: 'a steel with less than 0.76 wt % carbon' },
      { term: 'hypereutectoid', means: 'a steel with more than 0.76 wt % carbon' },
      { term: 'proeutectoid', means: 'the phase that forms first, before the eutectoid reaction' },
      { term: 'anneal', means: 'a slow furnace cool that makes steel soft' },
      { term: 'normalize', means: 'an air cool that gives fine, uniform grains' },
      { term: 'temper', means: 'reheating a quenched steel to gain toughness at some cost in hardness' },
    ],
    homework: {
      deed: 'Estimate carbon from a micrograph and solve two lever-rule problems',
      how: '1. Find a free micrograph of a ferrite-pearlite steel (the Wikipedia pages for Pearlite and Ferrite have some). 2. Print it or lay a grid of 10 × 10 dots over it on screen and count the dots that fall on pearlite. 3. Turn that share into a carbon estimate with C = 0.022 + W × 0.738. 4. Make up two lever-rule problems, one under and one over 0.76 % C, and solve them on paper.',
      link: 'https://en.wikipedia.org/wiki/Pearlite',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'engr206-7',
    title: 'Choosing a material with a performance index',
    minutes: 13,
    goals: [
      'Turn a design job into function, constraints and objective',
      'Compute and compare performance indices for tie rods and beams',
      'Add cost and other limits before naming a winner',
    ],
    steps: [
      {
        say: 'This is the lesson where the whole class pays off. Choosing a material is not “pick the strongest”. It is a short, repeatable method.',
        board: {
          title: 'ENGR 206 · Lesson 7: Material selection',
          lines: [
            '1. Function: what must the part do?',
            '2. Constraints: what it must not fail at',
            '3. Objective: what you want least (mass, cost)',
            '4. Index: one number that ranks the candidates',
          ],
        },
      },
      { say: 'Example job: a light, stiff arm for a camera drone. It is a beam loaded in bending. Function is hold the camera. Objective is the lowest mass.' },
      { say: 'The constraint is stiffness: the arm must not flex enough to shake the picture. Length is fixed. You may choose the size of one cross-section shape.' },
      {
        say: 'A little algebra on beam stiffness helps. For a fixed shape and length, the mass of a beam of given stiffness is proportional to ρ over √E.',
        board: {
          title: 'Three indices to know',
          lines: [
            'Light, stiff tie rod: maximize E / ρ',
            'Light, stiff beam: maximize √E / ρ',
            'Light, strong tie rod: maximize σy / ρ',
            'Higher index means a lighter part for the same job',
            'Units: E in GPa, ρ in Mg/m³, σy in MPa',
          ],
        },
      },
      {
        say: 'Here are typical values. Learn to read this table quickly. Wood is there on purpose: it surprises people.',
        board: {
          title: 'Typical values',
          lines: [
            'Steel (A36): E 200 GPa · ρ 7.85 · σy 250 MPa',
            'Aluminum 6061-T6: E 69 · ρ 2.70 · σy 276',
            'Titanium Ti-6Al-4V: E 114 · ρ 4.43 · σy about 880',
            'Pine, along the grain: E 10 · ρ 0.45',
            'All values approximate; check a datasheet for a real job',
          ],
        },
      },
      { say: 'Read the table by columns. Of these three metals, steel is stiffest, aluminum lightest and titanium strongest. No column wins every job.' },
      { say: 'Worked case for steel. √200 is 14.14. Divided by 7.85 gives 1.80. That is steel’s beam index. Now you do aluminum.' },
      {
        solve: {
          title: 'Beam index of aluminum',
          prompt: 'Compute the stiff-beam index √E / ρ for 6061-T6 aluminum, with E = 69 GPa and ρ = 2.70 Mg/m³.',
          answer: 3.08,
          tolerance: 0.03,
          hints: [
            '√69 is about 8.31.',
            '8.31 / 2.70 = 3.08.',
          ],
          solution: '√69 = 8.307. 8.307 / 2.70 = 3.08. Steel scored 1.80 by the same method, so aluminum is the better material for a light stiff beam.',
          after: 'Aluminum, 3.08 against steel 1.80. Keep that gap in mind.',
        },
      },
      {
        check: {
          ask: 'For a light, stiff TIE rod, E / ρ is about 25.5 for steel and about 25.6 for aluminum. What does that tell you?',
          replies: ['Aluminum is much lighter for the same stiffness in tension', 'The two are about equal, so switch only if something else wins', 'Steel is far better'],
          right: 1,
          why: 'A tie rod’s stiffness scales as area times E, so mass scales as ρ / E. The two index values are nearly equal, and the choice goes to other factors such as cost or corrosion.',
        },
      },
      { say: 'That is the real lesson of the index. The shape of the loading changes the answer. In a beam, aluminum wins by a lot. In a tie, nearly a tie.' },
      {
        solve: {
          title: 'How much lighter?',
          prompt: 'For a beam of the same shape and stiffness, mass is proportional to 1 / index. Using the beam indices 3.08 (aluminum) and 1.80 (steel), how many times lighter is the aluminum beam?',
          answer: 1.71,
          tolerance: 0.03,
          unit: 'times',
          hints: [
            'Mass ratio is steel mass over aluminum mass, which is the aluminum index over the steel index.',
            '3.08 / 1.80.',
          ],
          solution: 'm_steel / m_Al = index_Al / index_steel = 3.08 / 1.80 = 1.71. The aluminum beam, a bit thicker in section, weighs about 58 % as much.',
          after: 'Over one and a half times lighter, with the same stiffness. That is why bike frames and aircraft use it.',
        },
      },
      {
        say: 'An index never decides alone. After ranking, you screen with limits and add price. This step is where many real choices flip.',
        board: {
          title: 'After the index',
          lines: [
            'Screen: temperature, corrosion, how it is made',
            'Cost per part, not cost per kilogram',
            'Test the winner on the real loading, not only stiffness',
            'Ask what fails first: yield, buckling, fatigue, wear',
          ],
        },
      },
      { say: 'Cost per part is the trap. Suppose aluminum costs $3 a kilogram and steel $1, as a made-up example. The aluminum beam weighs 1/1.71 as much.' },
      { say: 'So the aluminum beam costs 3 / 1.71 = $1.75 for each $1 of steel beam. Steel is cheaper here, and that is why bridges and buildings use it.' },
      {
        check: {
          ask: 'A beam must be as light as possible and cost does not matter, but the part sits in a salt-water spray. What is the sensible next step?',
          replies: ['Choose the top index and ignore the spray', 'Screen the winners for corrosion and treat or replace those that fail', 'Switch to the lowest density only'],
          right: 1,
          why: 'Constraints that are not in the index still count. A top-ranked material that corrodes in service is wrong. Screen the ranking, then protect or move down the list.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “use the strongest material” bad advice for a lightweight beam?',
          look: ['stiffness', 'density', 'index', 'mass'],
          model: 'A light beam is limited by stiffness and mass, not strength. Titanium is strong but about as stiff per weight as steel. The right question is which material gives the stiffness at the lowest mass, and the index answers it.',
        },
      },
      { pause: PAUSE },
      { say: 'Function, constraint, objective, index, then screen and cost. That is how a materials engineer picks, and you can now do it on a napkin.' },
    ],
    recap: [
      'Write the job as function, constraints, objective and free variables, then derive an index.',
      'Light stiff tie: E/ρ. Light stiff beam: √E/ρ. Light strong tie: σy/ρ.',
      'Aluminum beats steel clearly in a stiff beam but nearly ties it in a stiff tie.',
      'Screen the ranking for corrosion, temperature and making, and compare cost per part.',
    ],
    words: [
      { term: 'performance index', means: 'one number combining properties that ranks materials for a job' },
      { term: 'objective', means: 'the thing you want least or most, such as mass or cost' },
      { term: 'constraint', means: 'a limit the part must meet, such as a stiffness' },
      { term: 'specific stiffness', means: 'stiffness divided by density, E / ρ' },
      { term: 'screening', means: 'dropping candidates that break a hard limit' },
    ],
    homework: {
      deed: 'Rank five materials for a stiff, light beam in a spreadsheet',
      how: '1. Open Excel or Google Sheets. 2. On MatWeb look up E and density for five materials, for example steel, aluminum 6061, titanium Ti-6Al-4V, pine and a magnesium alloy. 3. Make columns for E, density, √E/ρ and rank. 4. Add a rough cost per kilogram column from any public price list and compute cost per equal-stiffness beam. 5. Write three sentences naming your pick and what you would check next.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'engr206-8',
    title: 'Cracks and cycles: fracture and fatigue checks',
    minutes: 13,
    goals: [
      'Find the critical crack size from fracture toughness and stress',
      'Check a crack found in service against the toughness limit',
      'Read three broken bolts and say how each one failed',
    ],
    steps: [
      {
        say: 'Strength numbers assume the part has no flaws. Real parts have scratches, weld defects and cracks. Today we ask how big a crack a part can stand.',
        board: {
          title: 'ENGR 206 · Lesson 8: Fracture and fatigue',
          lines: [
            'Fracture toughness K_Ic: a material’s crack resistance',
            'Stress intensity K = Y σ √(π a)',
            'Fracture when K reaches K_Ic',
            'Fatigue grows cracks until they get that big',
          ],
        },
      },
      { say: 'A crack concentrates stress at its tip. The longer the crack and the higher the stress, the sharper the effect, and K measures that.' },
      {
        say: 'Fracture toughness is a property, measured in a lab, with units of megapascals times root meter. A tough steel has a large K_Ic; glass has a tiny one.',
        board: {
          title: 'The crack formulas',
          lines: [
            'K = Y σ √(π a)   (a: crack length, in meters)',
            'Y: shape factor near 1 (we take Y = 1)',
            'Critical size: a_c = (1 / π) (K_Ic / (Y σ))²',
            'Units: K_Ic in MPa·√m, σ in MPa, a in m',
          ],
        },
      },
      { say: 'Worked case. A steel part has K_Ic = 50 MPa·√m and carries 300 MPa. Then a_c = (1/π)(50/300)² = (1/π)(0.0278) = 0.0088 m, or 8.8 mm.' },
      { say: 'In an exam K_Ic is given. On the job you look it up on a datasheet or in a handbook, and you check what temperature the value was measured at.' },
      {
        solve: {
          title: 'A crack found in service',
          prompt: 'An inspector finds a 3.0 mm crack in a part carrying 300 MPa. With Y = 1, what is K in MPa·√m? (Use a = 0.0030 m.)',
          answer: 29.1,
          tolerance: 0.3,
          unit: 'MPa·√m',
          hints: [
            'K = σ √(π a). First π × 0.0030 = 0.00942.',
            '√0.00942 = 0.0971. Multiply by 300.',
          ],
          solution: 'K = 300 × √(π × 0.0030) = 300 × 0.0971 = 29.1 MPa·√m. With K_Ic = 50, the part is under the limit by a factor of about 1.7.',
          after: 'Twenty-nine against a limit of fifty. Safe today. But a fatigue crack grows, so this is a case for a schedule.',
        },
      },
      {
        check: {
          ask: 'A part’s working stress is doubled while its material stays the same. What happens to its critical crack size a_c?',
          replies: ['It halves', 'It falls to a quarter', 'It stays the same'],
          right: 1,
          why: 'a_c is proportional to 1 / σ². Doubling the stress cuts a_c to a quarter. High stress and small flaws are both dangerous, and stress has the larger effect.',
        },
      },
      { say: 'Say what a_c means in the field: a crack shorter than a_c is tolerated, and one longer than a_c fractures the part at that stress.' },
      { say: 'Now the practical use. If the best inspection can only find cracks 2 mm and longer, you need a_c well above that, or you inspect often.' },
      {
        solve: {
          title: 'How big can a flaw be?',
          prompt: 'A forging has K_Ic = 60 MPa·√m and carries 400 MPa. With Y = 1, find the critical crack size in millimeters.',
          answer: 7.16,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'a_c = (1/π)(K_Ic / σ)². First 60 / 400 = 0.15.',
            '0.15² = 0.0225, divided by π is 0.00716 m.',
          ],
          solution: 'a_c = (1/π)(60/400)² = 0.0225 / π = 0.00716 m = 7.16 mm. Any crack that long in this part, at this stress, makes it fracture.',
          after: 'About seven millimeters. Real designs also keep a safety factor of two or more on crack size.',
        },
      },
      {
        say: 'Cracks that grow slowly come from fatigue. Many steels have a fatigue limit near half their tensile strength, but real parts do much worse.',
        board: {
          title: 'Fatigue in practice',
          lines: [
            'Steel rule of thumb: fatigue limit ≈ 0.5 × tensile strength',
            'Rough surfaces, notches and corrosion lower it',
            'Aluminum has no true limit: it fails at some life',
            'Design stress amplitude ÷ derated limit = safety factor',
            'Smooth fillets and rolled threads raise fatigue life',
          ],
        },
      },
      { say: 'Example. A steel with a 600 MPa tensile strength has a rough limit of 300 MPa. A machined part with a notch may only keep 60 percent, which is 180.' },
      { say: 'If the part sees a 120 MPa stress amplitude, the safety factor is 180 / 120 = 1.5. Many codes want more, and a shop would add inspection.' },
      {
        lab: {
          title: 'Three bolts from the tray',
          at: 0,
          intro: 'Come to the tray of broken bolts. Each one failed a different way. Read the surfaces and tell me what happened to each.',
          steps: [
            {
              do: 'Look at bolt A, with a cup and cone',
              see: 'The shank has thinned to a neck, and the break is gray, rough at the middle, with a shear lip around the edge. The nut was torqued far past its rating.',
            },
            {
              do: 'Look at bolt B, with a flat shiny break',
              ask: 'Bolt B broke flat and bright with no neck. The best guess at a cause is:',
              replies: ['A brittle fracture, such as a hardened bolt struck or overloaded in the cold', 'A ductile overload', 'A fatigue crack'],
              right: 0,
              why: 'A flat bright break with no stretch means almost no plastic flow: brittle fracture. Over-hard bolts and cold weather make it more likely.',
            },
            {
              do: 'Look at bolt C, with rings and a small rough patch',
              ask: 'Bolt C has smooth curved rings from the thread root and a small rough zone opposite. Where did the crack start?',
              replies: ['At the center of the rough zone', 'At the thread root, where the rings begin', 'Everywhere at once'],
              right: 1,
              why: 'Beach marks fan out from the origin, which is the sharp thread root where stress concentrates. The rough zone is where the rest tore in the last cycle.',
            },
            {
              do: 'Pick the fix for bolt C',
              ask: 'Which change gives the best chance of ending those fatigue failures?',
              replies: ['Rolled threads with a larger root radius and correct preload', 'A harder, more brittle bolt', 'Over-tightening the nut'],
              right: 0,
              why: 'Rolled threads and a bigger root radius cut the stress concentration, and proper preload keeps the cyclic stress small. A harder bolt is usually less tolerant of notches.',
            },
          ],
          record: 'In your own words: what clues told you where bolt C started, and how far it ran before it broke?',
          after: 'Slow cracks leave a record in the metal. Reading it is the first skill of a failure analyst.',
        },
      },
      {
        say: 'These checks do not replace a licensed engineer’s sign-off on a bridge or an aircraft. They show how fast small flaws and high stress become failures.',
        board: {
          title: 'What you can and cannot do with these formulas',
          lines: [
            'Good for: first estimates, comparing designs, spotting danger',
            'Not for: certifying a real structure',
            'Real codes add safety factors and inspection plans',
            'When a crack is found in service, tell someone qualified',
          ],
        },
      },
      {
        check: {
          ask: 'Two steels carry the same stress. One has K_Ic of 30 MPa·√m and the other 90. How do their critical crack sizes compare?',
          replies: ['The tougher steel tolerates a crack nine times as long', 'The tougher steel tolerates a crack three times as long', 'They tolerate the same crack'],
          right: 0,
          why: 'a_c grows with the square of K_Ic. Three times the toughness gives nine times the allowed crack length at the same stress.',
        },
      },
      {
        note: {
          prompt: 'Write the critical crack size formula and say, in your own words, what each of K_Ic, σ and a means.',
          example: 'a_c = (1/π)(K_Ic / (Y σ))². K_Ic: the toughness. σ: the stress. a: crack length. Bigger stress means a smaller allowed crack.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit two taught you to get numbers and trust them. In unit three you will use them the way people do at work.' },
    ],
    recap: [
      'K = Y σ √(π a); a part fractures when K reaches K_Ic.',
      'Critical crack size a_c = (1/π)(K_Ic / σ)² when Y = 1, and it falls with the square of the stress.',
      'Steel’s fatigue limit is roughly half its tensile strength, cut by notches, roughness and corrosion.',
      'Beach marks lead back to the origin; rolled threads and generous radii delay fatigue.',
    ],
    words: [
      { term: 'fracture toughness', means: 'K_Ic, how much stress intensity a cracked material can take' },
      { term: 'stress intensity', means: 'K, the stress effect at a crack’s tip' },
      { term: 'critical crack size', means: 'the crack length at which fracture happens' },
      { term: 'fatigue limit', means: 'the stress below which some steels can cycle without end' },
      { term: 'beach marks', means: 'curved ripples on a fatigue surface that point back to the origin' },
      { term: 'stress concentration', means: 'a local rise in stress at a notch, corner or crack' },
    ],
    homework: {
      deed: 'Find the critical crack size for three materials and write a rule',
      how: '1. Look up K_Ic and yield strength for three metals, for example a mild steel, a high-strength steel and a 7075 aluminum, in MatWeb or a table in your textbook. 2. Assume a working stress of half the yield and Y = 1. 3. Compute a_c for each in millimeters. 4. Write a short paragraph on which material forgives the biggest flaw and what size flaw an inspector would have to catch.',
      link: 'https://www.matweb.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'engr206-9',
    title: 'Incoming inspection: datasheets and mill certificates',
    minutes: 13,
    goals: [
      'Tell a datasheet, a specification and a mill test report apart',
      'Check a certificate against a specification line by line',
      'Write a short accept-or-hold note for a manager',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. A real shop’s case: Dana in purchasing asks whether the steel plate that just came in is the right steel.',
        board: {
          title: 'ENGR 206 · Lesson 9: Incoming inspection',
          lines: [
            'The job: accept or hold material at the receiving dock',
            'The papers: datasheet, specification, mill test report',
            'The checks: grade, properties, heat number',
            'The result: a short note to the person who decides',
          ],
        },
      },
      { say: 'The shop makes steel brackets. The order says ASTM A36 plate, and a certificate came with it. Your job is to read it before anyone cuts.' },
      { say: 'You will see these on any shop floor: a pallet, a stack of plate, a paper in a plastic sleeve taped to it. That sleeve is where you start.' },
      {
        say: 'Three kinds of paper get mixed up. Keep them apart, and half the confusion in this trade goes away.',
        board: {
          title: 'Three documents',
          lines: [
            'Datasheet: typical values for a material, from a supplier',
            'Specification (ASTM A36): the minimums a material must meet',
            'Mill test report (MTR): the actual numbers for this heat',
            'Heat number: ties the plate to one melt at the mill',
          ],
        },
      },
      { say: 'Mills also certify chemistry: carbon, manganese, phosphorus, sulfur. Too much phosphorus or sulfur makes steel brittle, so read those lines.' },
      { say: 'A datasheet’s numbers are typical, so about half the material is above them and half below. You never design on a typical value when a minimum exists.' },
      {
        say: 'Here is what ASTM A36 asks of structural steel plate. Write it down; it is the yardstick for today’s case.',
        board: {
          title: 'ASTM A36 plate: the minimums',
          lines: [
            'Yield strength: at least 36 ksi (250 MPa)',
            'Tensile strength: 58 to 80 ksi (400 to 550 MPa)',
            'Elongation: at least 23 % in 50 mm (20 % in 200 mm)',
            'Chemistry limits on carbon, phosphorus and sulfur too',
          ],
        },
      },
      {
        solve: {
          title: 'Ksi to megapascals',
          prompt: 'The spec lists a minimum tensile strength of 58 ksi. One ksi is 6.895 MPa. What is 58 ksi in MPa?',
          answer: 400,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'Multiply 58 by 6.895.',
            '58 × 6.895 is just under 400.',
          ],
          solution: '58 ksi × 6.895 MPa per ksi = 399.9 MPa, which is rounded to 400 MPa. Specs in the U.S. often come in ksi, and the certificate may be in MPa, so convert before comparing.',
          after: 'Four hundred. Unit conversion is the quiet cause of many wrong accepts.',
        },
      },
      { say: 'Now the certificate for heat 7731. Yield 262 MPa. Tensile 441 MPa. Elongation 28 percent in 50 mm. Compare each against the minimums, line by line.' },
      {
        solve: {
          title: 'Margin over the yield minimum',
          prompt: 'The certificate says yield 262 MPa and the spec minimum is 250 MPa. By what percent does the plate beat the minimum?',
          answer: 4.8,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Margin is the difference over the minimum: (262 − 250) / 250.',
            '12 / 250 = 0.048.',
          ],
          solution: '(262 − 250) / 250 × 100 = 12 / 250 × 100 = 4.8 %. The plate passes yield with a small margin, and tensile and elongation both pass too.',
          after: 'Passes on all three lines. Small margins are normal, because mills aim just above the minimum.',
        },
      },
      {
        check: {
          ask: 'A second certificate for another heat shows yield 245 MPa against a 250 MPa minimum. What is the right move?',
          replies: ['Accept it, since 245 is close enough', 'Hold the material and tell the supplier and your manager', 'Edit the certificate to 250 so the paperwork matches'],
          right: 1,
          why: 'Below the minimum means the material does not meet the specification. You hold it, tell the right people and let them decide with the supplier. Never change a certificate.',
        },
      },
      {
        say: 'Next, a check that is not on the number table: does the certificate belong to this plate? That is traceability, and it is checked with your eyes.',
        board: {
          title: 'Traceability at the dock',
          lines: [
            'Find the heat number stamped or painted on the plate',
            'Find the same number on the certificate',
            'Match the grade, the spec and the thickness',
            'No match means the certificate proves nothing',
          ],
        },
      },
      {
        check: {
          ask: 'A datasheet for 6061-T6 says typical yield 276 MPa. What yield do you use in a safe design?',
          replies: ['The typical value, since it is the average', 'The specification minimum for that product', 'The tensile strength instead'],
          right: 1,
          why: 'Typical means some material will be lower. Designs use the specified minimum, or a value with a stated statistical basis, so every part meets it.',
        },
      },
      {
        lab: {
          title: 'Does the plate match its paper?',
          at: 2,
          intro: 'Come over to the testing machine. Maribel cut a small coupon from the new plate. We will test it and compare it with the certificate for heat 7731.',
          steps: [
            {
              do: 'Read the heat number on the plate and the paper',
              ask: 'Suppose another plate is stamped 7713 but its certificate says 7731. What do you do?',
              replies: ['Assume it is a typo and go on', 'Hold the plate and ask the supplier for the right certificate', 'Rewrite the stamp to match'],
              right: 1,
              why: 'Transposed digits might be a typing slip, but you cannot know. A certificate for another heat tells you nothing about this plate, so you ask for the right paper.',
            },
            {
              do: 'Pull the coupon from plate 7731',
              see: 'The coupon yields at 258 MPa, peaks at 436 MPa and stretches 30 percent in 50 mm. The curve has the flat yield step typical of mild steel.',
            },
            {
              do: 'Compare with the certificate',
              ask: 'The coupon gave 258 and 436, the certificate 262 and 441. What do you conclude?',
              replies: ['The certificate is false, because the numbers differ', 'They agree within normal test scatter, so accept', 'The plate is much weaker than certified'],
              right: 1,
              why: 'Two machines on two samples of one heat will differ by a percent or two. Agreement that close supports the certificate. A gap of 10 or 20 percent would be a reason to dig.',
            },
          ],
          record: 'In your own words: which three checks did you make before saying the plate was good?',
          after: 'Paper, plate and a test. If all three agree, you have good evidence and a trail someone else can follow.',
        },
      },
      {
        say: 'A note on honesty, because it matters here. A bad plate in a crane hook or a bridge connection can kill people, and counterfeit certificates do exist.',
        board: {
          title: 'The rules of the receiving dock',
          lines: [
            'Never change a certificate or a stamp',
            'Never sign for a check you did not make',
            'Hold anything that does not match, and say so',
            'Keep the certificate with the heat number, for years',
          ],
        },
      },
      { say: 'Now the part employers value. Tell the decision-maker in four short lines: the verdict, the evidence, the risk, the next step. Not a page.' },
      {
        note: {
          prompt: 'Write a four-line email to Dana: your verdict on heat 7731, the evidence, and what happens next.',
          example: 'Dana: Heat 7731 passes A36. Yield 262 MPa (min 250), tensile 441 (400–550), elongation 28 %. A coupon test agreed within 2 %. Cleared to cut.',
        },
      },
      { pause: PAUSE },
      { say: 'Datasheet for a guess, spec for the line, certificate for the proof, coupon for the doubt. That is incoming inspection.' },
    ],
    recap: [
      'A datasheet gives typical values, a specification gives minimums and a mill test report gives this heat’s actual numbers.',
      'Check a certificate line by line against the spec and convert units first.',
      'The heat number must match the plate; if it does not, the certificate proves nothing.',
      'Hold what does not pass, never alter paperwork, and tell the decision-maker in a few clear lines.',
    ],
    words: [
      { term: 'mill test report', means: 'the mill’s certificate of chemistry and test results for one heat' },
      { term: 'heat number', means: 'the code that ties a plate to one melt of steel' },
      { term: 'specification', means: 'a written standard that sets the minimums a material must meet' },
      { term: 'traceability', means: 'being able to follow a part back to its material’s source' },
      { term: 'coupon', means: 'a small test piece cut from the material' },
      { term: 'nonconforming', means: 'not meeting the specification' },
    ],
    homework: {
      deed: 'Check a real sample mill test report against a spec',
      how: '1. Search the web for “sample mill test report ASTM A36” and open a supplier’s sample PDF. 2. Find the heat number, the yield, the tensile and the elongation. 3. Compare each against the A36 minimums from today’s board and mark pass or fail. 4. Write a four-line note to an imaginary manager with the verdict.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'engr206-10',
    title: 'Failure analysis: the cracked bracket and its report',
    minutes: 14,
    goals: [
      'Follow the steps a failure analyst takes, in order',
      'Read a fracture surface for its mode and its starting point',
      'Separate a symptom from a root cause and report both',
    ],
    steps: [
      {
        say: 'The case. A van’s roof-rack bracket cracked and a box slid off. No one was hurt. The fleet manager asks what happened and whether others will fail.',
        board: {
          title: 'ENGR 206 · Lesson 10: Failure analysis',
          lines: [
            'The job: find out why a part broke, and what to do now',
            'The tools: your eyes, a hand lens, a hardness tester',
            'The trap: stopping at “it was fatigue”',
            'The result: a one-page report with a recommendation',
          ],
        },
      },
      { say: 'People who do this for a living treat a broken part like evidence at a crime scene. What you do in the first ten minutes decides what you can learn.' },
      {
        say: 'There is a standard order. Follow it every time, and you will not miss the thing you wanted to know.',
        board: {
          title: 'Seven steps of a failure analysis',
          lines: [
            '1. Secure the evidence: do not clean it, do not mate halves',
            '2. Photograph it as found, with a ruler in view',
            '3. Collect the history: load, age, repairs, drawings',
            '4. Examine the break: mode and origin',
            '5. Test it. 6. Find the root cause. 7. Write the report',
          ],
        },
      },
      { say: 'Why not fit the two halves back together to see how they met? Rubbing the surfaces wipes out the fine marks that show where the crack started.' },
      { say: 'Start with the eye and a hand lens. A phone camera with a ruler in the frame is a good start. Most of the answer is on the break surface.' },
      {
        say: 'Read the surface in this order. Each pattern has a meaning that you already know from the broken bolts.',
        board: {
          title: 'Reading a fracture surface',
          lines: [
            'Beach marks and a small rough zone: fatigue',
            'Cup-and-cone, gray, with a shear lip: ductile overload',
            'Flat, bright, with chevron marks: brittle fracture',
            'Rust-stained, smooth area: an old crack, there for a while',
          ],
        },
      },
      {
        check: {
          ask: 'One part of a break surface is smooth and rust-stained. The rest is bright and rough. What does the rust tell you?',
          replies: ['The crack had been open for some time before the final break', 'The part rusted after it was dropped on the floor', 'The metal was brittle all through'],
          right: 0,
          why: 'Rust forms on a surface exposed to air and moisture. A stained region was exposed for weeks or months, so the crack grew slowly. The bright zone is the sudden last break.',
        },
      },
      { say: 'A quick, useful test: hardness gives a rough strength for steel. Tensile strength in MPa is about 3.45 times the Brinell hardness number.' },
      {
        solve: {
          title: 'Strength from hardness',
          prompt: 'The bracket’s steel tests at 130 on the Brinell scale. Estimate its tensile strength in MPa using UTS ≈ 3.45 × HB. The drawing called for steel near 600 MPa.',
          answer: 449,
          tolerance: 3,
          unit: 'MPa',
          hints: [
            'Multiply 130 by 3.45.',
            '130 × 3.45 = 448.5.',
          ],
          solution: 'UTS ≈ 3.45 × 130 = 448.5, about 449 MPa. That is a quarter below the 600 MPa the drawing asked for. This is an estimate, but a gap that big is a real finding.',
          after: 'About 450, not 600. The steel was softer than the design assumed.',
        },
      },
      {
        say: 'Now think about causes. A report that says “fatigue” is not finished. Keep asking why until you reach something a company can change.',
        board: {
          title: 'Symptom, mechanism, cause',
          lines: [
            'Symptom: the bracket cracked and the box fell',
            'Mechanism: fatigue, starting at a weld toe',
            'Contributing: softer steel than drawn; sharp weld corner',
            'Root cause: a substitute steel, and no incoming check',
            'Ask “why” until the answer is a decision or a process',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a root cause, and not just a symptom or a mechanism?',
          replies: ['The bracket cracked', 'The part failed by fatigue', 'A cheaper steel was substituted and receiving did not test it', 'The crack began at a weld toe'],
          right: 2,
          why: 'Cracking is the symptom, fatigue is the mechanism and the weld toe is where it began. A purchasing decision and a missing check are things that can be changed, so they are root causes.',
        },
      },
      {
        lab: {
          title: 'The cracked bracket',
          at: 0,
          intro: 'Come to the demonstration table. The bracket sits on a clean cloth with its broken half beside it. Let us work through it in the right order.',
          steps: [
            {
              do: 'Look at the break without touching it',
              see: 'Smooth curved bands fan out from one spot on the inside of a weld, ending in a small rough area at the far edge. A thin rust stain lies over part of the bands.',
            },
            {
              do: 'Find the origin',
              ask: 'Where did the crack start?',
              replies: ['At the small rough area', 'At the weld toe, where the bands begin', 'Along the whole edge'],
              right: 1,
              why: 'Fatigue bands fan out from the origin. The rough patch is the last bit that tore in one overload. The origin is the weld toe, a sharp corner where stress concentrates.',
            },
            {
              do: 'Offer to fit the halves together',
              ask: 'Maribel asks if she should press the halves together to see the fit. What do you say?',
              replies: ['Yes, rub them to check the match', 'No, photograph and measure them, but keep the surfaces apart', 'Wash them first so the marks are clearer'],
              right: 1,
              why: 'Rubbing or washing destroys fine marks. Photographs and measurements keep the evidence as found, and the surfaces stay available for a laboratory later.',
            },
            {
              do: 'Test the hardness of the steel',
              see: 'Three Brinell readings: 128, 131 and 130. The estimate is about 450 MPa, well below the 600 MPa on the drawing.',
            },
          ],
          record: 'In your own words: what are the mechanism, one contributing factor and the root cause for this bracket?',
          after: 'A sharp weld, a softer steel and a missing check. Three small things that together broke a bracket.',
        },
      },
      { say: 'Your report must say what to do now. Other brackets from that batch are on other vans. That is a safety question for today, before any report.' },
      {
        say: 'Here is what a manager can use. One page, the answer first, written for someone who was not in the room.',
        board: {
          title: 'The one-page report',
          lines: [
            'Summary: what failed, why, and what to do (top of the page)',
            'What was examined, with photos and a scale',
            'Findings: mode, origin, hardness, anything unusual',
            'Cause: mechanism, contributing factors, root cause',
            'Actions: pull the batch, fix the weld, add an incoming test',
          ],
        },
      },
      { say: 'Ethics matter too. If the evidence points at your own company or your own earlier decision, say so. If people could be hurt, escalate now.' },
      {
        explain: {
          ask: 'In your own words: explain to the fleet manager, without jargon, why the bracket broke.',
          look: ['crack', 'weld', 'softer', 'repeated'],
          model: 'A tiny crack began at a sharp corner of a weld and grew a little every time the van hit a bump. The steel was softer than the drawing asked for, so it cracked sooner. The rest tore suddenly. Other brackets from that batch should be checked.',
        },
      },
      { pause: PAUSE },
      { say: 'Evidence first, order of steps, a root cause someone can fix, and the truth on one page. That is the work of a failure analyst.' },
    ],
    recap: [
      'Secure and photograph the evidence before anything else; never rub or wash a fracture surface.',
      'Fracture surfaces tell the mode (fatigue, ductile, brittle) and the origin of the crack.',
      'Hardness gives a quick strength estimate: UTS in MPa ≈ 3.45 × Brinell number for steels.',
      'A good report names a root cause that can be changed and gives clear actions, even when the finding is awkward.',
    ],
    words: [
      { term: 'fractography', means: 'reading a broken surface to learn how a part failed' },
      { term: 'origin', means: 'the spot where a crack began' },
      { term: 'root cause', means: 'the underlying decision or process that led to the failure' },
      { term: 'Brinell hardness', means: 'a hardness number from pressing a steel ball into the metal' },
      { term: 'weld toe', means: 'the edge of a weld where it meets the base metal, a common crack start' },
      { term: 'contributing factor', means: 'something that made the failure more likely but did not cause it alone' },
    ],
    homework: {
      deed: 'Write a one-page failure note on a broken thing you own',
      how: '1. Choose a broken everyday item of your own, such as a snapped plastic hanger, a cracked tool handle or a bent fork. Wear gloves if the edge is sharp, and do not break it further. 2. Photograph the break from two sides with a ruler in the frame. 3. Say which pattern it shows and where it started. 4. Write four lines: what failed, how it failed, a likely root cause and one change that would prevent it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'engr206-11',
    title: 'Corrosion: choosing fasteners and finishes',
    minutes: 14,
    goals: [
      'Predict which metal corrodes when two are joined in salt water',
      'Choose a fastener, finish or barrier to stop a galvanic problem',
      'Compute a corrosion rate and the years until a wall is used up',
    ],
    steps: [
      {
        say: 'The case. A firm sells bike racks near the coast. Customers send photos of white crust around the bolts. The manager asks what is wrong.',
        board: {
          title: 'ENGR 206 · Lesson 11: Corrosion',
          lines: [
            'The job: stop rust and crust where metals meet',
            'Corrosion needs four things at once',
            'The result: a fastener and finish specification',
            'And a note to the customer who sent the photos',
          ],
        },
      },
      { say: 'Corrosion is a battery. It needs an anode that gives up metal, a cathode, a metal path between them and a liquid that carries ions. Remove one.' },
      {
        say: 'Two different metals in contact strengthen the battery. The galvanic series ranks metals from active to noble in seawater. The active one corrodes.',
        board: {
          title: 'The galvanic series (seawater, simplified)',
          lines: [
            'Active (corrodes): magnesium, zinc, aluminum',
            'Then: carbon steel and cast iron',
            'Then: tin, brass, bronze, copper',
            'Then: stainless steel in its passive state, titanium',
            'Noble (protected): graphite, gold, platinum',
          ],
        },
      },
      { say: 'The frame is aluminum, the bolts steel or stainless. Aluminum is more active than both, so aluminum around each bolt is eaten. That is the crust.' },
      { say: 'Area matters too. A big noble surface beside a small active one speeds the attack. A small bolt in a big aluminum frame is the milder case.' },
      {
        check: {
          ask: 'A copper fitting is screwed into a galvanized steel pipe in damp air. What corrodes first at the joint?',
          replies: ['The copper, because it is softer', 'The pipe’s zinc coating, then the steel under it', 'Nothing, since both are metals'],
          right: 1,
          why: 'Copper is more noble than zinc and steel, so it is the cathode. Zinc is the most active metal in the joint, so it goes first, then the steel once the zinc is gone.',
        },
      },
      {
        say: 'There are four tools to break the battery. A good specification uses at least two of them, because one may fail over ten years.',
        board: {
          title: 'Four ways to stop galvanic corrosion',
          lines: [
            'Isolate: nylon washers and sleeves, sealant between metals',
            'Match: choose metals close together in the series',
            'Coat: zinc, anodizing, powder coat, paint',
            'Drain: no crevices that hold salt water, add drain holes',
          ],
        },
      },
      {
        say: 'Two coatings you will see on every drawing. Zinc protects steel even where it is scratched, and stainless has its own built-in film.',
        board: {
          title: 'Zinc and stainless',
          lines: [
            'Hot-dip galvanizing: ASTM A123 (structures), A153 (hardware)',
            'Zinc corrodes first and protects the steel, even at a scratch',
            'Stainless: 10.5 % or more chromium makes a thin oxide film',
            '316 adds molybdenum and resists salt better than 304',
            'Both can still rust in tight crevices that stay wet',
          ],
        },
      },
      { say: 'One health point. Cadmium plating and hexavalent chromium are restricted in many places because they harm people. Avoid them in consumer goods.' },
      { say: 'Before a fastener goes on a drawing, someone asks what it touches, what wets it and how long it must last. Those answers drive the choice.' },
      { say: 'Corrosion is measured as a penetration rate. Weigh a sample, expose it, weigh it again, and the loss gives millimeters of metal lost per year.' },
      {
        solve: {
          title: 'Corrosion rate',
          prompt: 'A 10 cm² steel sample (density 7.87 g/cm³) loses 250 mg in 2,000 hours in salt spray. Use rate (mm/yr) = 87.6 × W / (ρ × A × t), with W in mg, A in cm² and t in hours.',
          answer: 0.139,
          tolerance: 0.004,
          unit: 'mm/yr',
          hints: [
            'Numerator: 87.6 × 250 = 21,900. Denominator: 7.87 × 10 × 2000.',
            '21,900 / 157,400 = 0.139.',
          ],
          solution: 'Rate = 87.6 × 250 / (7.87 × 10 × 2000) = 21,900 / 157,400 = 0.139 mm/yr. That is a fast rate for a coastal fence, and the sample is a bare steel coupon.',
          after: 'About a seventh of a millimeter a year. Small, but it adds up across a decade.',
        },
      },
      {
        solve: {
          title: 'How long will the wall last?',
          prompt: 'A bare steel tube can lose 2.0 mm of wall before it is too weak. At 0.139 mm/yr, about how many years is that?',
          answer: 14.4,
          tolerance: 0.4,
          unit: 'years',
          hints: [
            'Years = allowance / rate = 2.0 / 0.139.',
            '2.0 divided by 0.139 is about 14.4.',
          ],
          solution: 'Years = 2.0 mm / 0.139 mm per year = 14.4 years. In practice corrosion is uneven, with pits, so the real life is shorter. A coating can push it far past that.',
          after: 'About fourteen years if the rate holds. Real engineers add a factor of safety for pitting.',
        },
      },
      {
        check: {
          ask: 'Which change breaks the galvanic circuit between a steel bolt and an aluminum frame?',
          replies: ['A thicker bolt of the same steel', 'A nylon sleeve and washer so the metals never touch', 'Painting only the head of the bolt'],
          right: 1,
          why: 'The circuit needs metal-to-metal contact. A nylon sleeve and washer separate the two, so no current flows. A thicker bolt and a painted head leave the contact in place.',
        },
      },
      {
        lab: {
          title: 'A battery in a cup of salt water',
          at: 0,
          intro: 'Come to the demonstration table. We have cups of salt water, iron nails, a copper wire and a zinc strip. We are going to build and break the battery.',
          steps: [
            {
              do: 'Put a bare iron nail in the salt water',
              see: 'After a few hours a faint orange haze starts to form around the nail and tiny bubbles cling to it. This is slow corrosion on its own.',
            },
            {
              do: 'Wrap a bare copper wire around a second nail',
              ask: 'In salt water, what will happen to the nail where the copper touches?',
              replies: ['It rusts much faster than the first nail', 'It stays bright', 'The copper rusts instead'],
              right: 0,
              why: 'Copper is more noble, so iron becomes the anode. The nail corrodes faster, while the copper stays untouched. Contact plus salt water is the whole recipe.',
            },
            {
              do: 'Wrap a zinc strip around a third nail',
              ask: 'Now the nail has zinc against it. What do you expect?',
              replies: ['The nail rusts faster than before', 'The zinc is consumed and the nail stays bright', 'No difference at all'],
              right: 1,
              why: 'Zinc is more active than iron, so it becomes the anode and sacrifices itself. That is how galvanizing protects steel, and how a boat’s zinc anodes work.',
            },
            {
              do: 'Slide a nylon sleeve between the copper and the nail',
              see: 'With no metal contact the copper has no effect. The nail rusts at the slow, ordinary rate. Breaking the circuit works.',
            },
          ],
          record: 'In your own words: which of the four ways to stop corrosion did each nail show?',
          after: 'Isolate, match, coat, drain. You just watched the first and the third work in a cup.',
        },
      },
      {
        say: 'Write the fix as a specification line the shop can build to. Then tell the customer in plain words what you changed and why.',
        board: {
          title: 'The specification line',
          lines: [
            'Fasteners: 316 stainless, with nylon shoulder washers',
            'Frame: anodized aluminum, sealant under each bolt head',
            'Joint paste made for aluminum-stainless contact',
            'Drain holes at every low point of each tube',
            'Inspect and re-seal each year near salt water',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the four ways to stop galvanic corrosion and give one real example of each from the bike-rack case.',
          example: 'Isolate: nylon washers. Match: use aluminum fasteners if possible. Coat: anodize the frame. Drain: drill small holes at low points.',
        },
      },
      { pause: PAUSE },
      { say: 'A galvanic series, an area rule, four tools and a rate. With those you can answer the customer who sends a photo of white crust.' },
    ],
    recap: [
      'Corrosion needs an anode, a cathode, a metal path and an electrolyte; remove one and it stops.',
      'In a pair of metals the more active one in the galvanic series corrodes, and a small anode next to a large cathode is the worst case.',
      'Stop it by isolating, matching, coating or draining, and use at least two.',
      'Rate in mm/yr = 87.6 × W / (ρ A t); years of life = allowance divided by rate.',
    ],
    words: [
      { term: 'galvanic corrosion', means: 'corrosion of the more active of two metals joined in an electrolyte' },
      { term: 'anode', means: 'the part of a corrosion cell that gives up metal' },
      { term: 'cathode', means: 'the part of a corrosion cell that is protected' },
      { term: 'galvanizing', means: 'coating steel with zinc for protection' },
      { term: 'passive film', means: 'a thin, tight oxide layer that protects stainless steel' },
      { term: 'crevice corrosion', means: 'attack in a tight gap where salt water sits' },
    ],
    homework: {
      deed: 'Run a three-nail galvanic test in cups of salt water',
      how: '1. Set up three cups, each with a spoonful of table salt stirred into a cup of water. 2. In one, put a bare steel nail. In another, a nail with bare copper wire twisted around it. In the third, a galvanized nail (zinc-coated) in contact with a plain steel nail. 3. Photograph all three now, after one hour and the next day. 4. Write three sentences saying which corroded fastest and why. Do not add bleach, vinegar or other chemicals; pour the water down the drain when finished.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'engr206-12',
    title: 'Specifying a plastic: from datasheet to memo',
    minutes: 14,
    goals: [
      'Match common plastics to the demands of a real product',
      'Account for expansion, creep, sunlight and food contact',
      'Write a one-page recommendation memo a client can act on',
    ],
    steps: [
      {
        say: 'The case. A client wants a garden tool box: a lid on a hinge, left outside all year, carried by one person. She asks which plastic and why.',
        board: {
          title: 'ENGR 206 · Lesson 12: Specifying a plastic',
          lines: [
            'The job: pick a resin for a real product',
            'The tools: datasheets and the recycling code',
            'The traps: sun, cold, creep and expansion',
            'The result: a one-page memo with a clear pick',
          ],
        },
      },
      { say: 'Here are the plastics you will meet most often. Most molded products are made from just a handful of them.' },
      {
        say: 'Learn these by their jobs. The number in brackets is the resin identification code on the bottom of many plastic goods.',
        board: {
          title: 'Common plastics and where they fit',
          lines: [
            'HDPE (2): jugs, bins; tough, cheap, floats',
            'PP (5): caps, living hinges; stiffer than HDPE',
            'PET (1): clear bottles; softens when hot',
            'ABS: tough housings; weak in sunlight unless stabilized',
            'Nylon: gears and bearings; absorbs water and swells',
          ],
        },
      },
      {
        say: 'List what the tool box has to do before you look at a single datasheet. The requirements decide the material, not the other way round.',
        board: {
          title: 'Requirements for the garden box',
          lines: [
            'Outdoors all year: sunlight and rain',
            'Cold winters: must not shatter at −20 °C',
            'Hinge: one molded piece, flexes thousands of times',
            'Low cost in molded volume, and recyclable',
          ],
        },
      },
      {
        check: {
          ask: 'The lid and body are molded as one piece with a thin flexing strip as the hinge. Which plastic is the classic choice for it?',
          replies: ['Polystyrene, because it is clear and cheap', 'Polypropylene, which survives a great many flexes', 'Nylon, because it is the strongest'],
          right: 1,
          why: 'Polypropylene is known for living hinges: the thin strip is flexed once when molded and then survives thousands of bends. Polystyrene is brittle and would crack.',
        },
      },
      { say: 'Clients care about recycling. Codes 1 and 2 are taken nearly everywhere in the U.S.; code 5 by many programs, so check locally.' },
      { say: 'Cold is a catch. Plain polypropylene turns brittle near freezing. An impact copolymer grade has rubbery particles that keep it tough at −20 °C.' },
      { say: 'Sunlight is the other catch. UV breaks plastic chains, leaving them chalky and brittle. Molders add UV stabilizers and black pigment.' },
      { say: 'Two numbers on a datasheet fool beginners. The first is expansion. A plastic grows 5 to 10 times as much as steel for the same change in temperature.' },
      {
        solve: {
          title: 'How much will it grow?',
          prompt: 'A plastic panel 1.2 m long has a thermal expansion of 100 × 10⁻⁶ per °C. How many millimeters longer is it when the temperature rises 40 °C? Use ΔL = α L ΔT.',
          answer: 4.8,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'ΔL = 0.0001 × 1.2 m × 40.',
            '0.0001 × 1.2 × 40 = 0.0048 m.',
          ],
          solution: 'ΔL = 100 × 10⁻⁶ × 1.2 m × 40 °C = 0.0048 m = 4.8 mm. A panel that fits perfectly on a cool morning is 5 mm too long on a hot afternoon.',
          after: 'Nearly five millimeters. A panel fixed hard at both ends will bow or crack.',
        },
      },
      {
        solve: {
          title: 'The steel comparison',
          prompt: 'A steel rail the same length (1.2 m) with α = 12 × 10⁻⁶ per °C warms by the same 40 °C. By how many millimeters does it grow?',
          answer: 0.58,
          tolerance: 0.02,
          unit: 'mm',
          hints: [
            'ΔL = 12 × 10⁻⁶ × 1.2 × 40.',
            '0.000012 × 1.2 × 40 = 0.000576 m.',
          ],
          solution: 'ΔL = 12 × 10⁻⁶ × 1.2 × 40 = 0.000576 m = 0.58 mm. The plastic panel grows over eight times as much, so a plastic part on a steel frame needs slotted holes.',
          after: 'Under six tenths of a millimeter. That is why mixed joints need slots, not tight screws.',
        },
      },
      {
        check: {
          ask: 'A plastic lid is screwed tight at both ends to a steel frame with no slots. On a hot day what is the likely result?',
          replies: ['Nothing, since both parts heat equally', 'The lid bows or the screw holes crack, since the plastic grows more', 'The steel frame shrinks'],
          right: 1,
          why: 'The plastic wants to grow far more than steel but is held in place. The extra length goes into bowing or cracking around the holes. Slots let it slide.',
        },
      },
      { say: 'The second is creep. Plastics keep stretching under a steady load, even a small one. A quick-test modulus is too high for years under load.' },
      {
        lab: {
          title: 'Pulling and loading a plastic strip',
          at: 2,
          intro: 'Come to the testing machine. Maribel has strips of polypropylene. We will pull one and then hang a weight on another and watch.',
          steps: [
            {
              do: 'Pull a polypropylene strip until it yields',
              see: 'It yields, then thins at one spot and the neck spreads along the strip as it draws out: cold drawing. The strip stretches several times its length before it breaks.',
            },
            {
              do: 'Hang a weight on a second strip and mark its length',
              see: 'The strip stretches a little at once. An hour later the mark has moved further, and it keeps creeping slowly while the weight hangs there.',
            },
            {
              do: 'Warm the loaded strip with a heat lamp',
              ask: 'When the strip is warmed, the creep:',
              replies: ['Slows down', 'Speeds up', 'Stays the same'],
              right: 1,
              why: 'Heat gives the polymer chains more freedom to slide past each other. Plastics creep faster as temperature rises, so a part that is fine in a cool room can sag in a hot car.',
            },
            {
              do: 'Read the datasheet for the design modulus',
              ask: 'For a lid that carries a load for months, which modulus do you use?',
              replies: ['The short-time value from the quick test', 'The lower creep modulus for the time and temperature', 'The modulus of steel'],
              right: 1,
              why: 'The long-term modulus is lower than the quick-test one. Designing on the short-time number gives a part that sags after a season.',
            },
          ],
          record: 'In your own words: how does a plastic behave under steady load that a steel part would not?',
          after: 'Time and temperature change plastics. That is the biggest difference from metals in design.',
        },
      },
      {
        say: 'If a product touches food or water, extra rules apply. In the U.S., ask for a food-contact statement; drinking-water parts need NSF/ANSI 61.',
      },
      {
        say: 'Now write it up. A client wants the pick first, then three reasons, then risks and a next step. Here is the shape of a good memo.',
        board: {
          title: 'The recommendation memo',
          lines: [
            'To, from, subject: one line each',
            'Recommendation: UV-stabilized impact copolymer PP, black',
            'Why: hinge life, cold impact, UV, cost, code 5 recycling',
            'Risks: expansion, creep; test a sample at −20 °C and 50 °C',
            'Next step: order molded samples and run the cold drop test',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is choosing the cheapest plastic a bad plan for an outdoor tool box?',
          look: ['sunlight', 'cold', 'brittle', 'cost'],
          model: 'A cheap grade may not have UV stabilizers or impact modifiers, so it turns chalky and cracks in sun and cold within a couple of seasons. Replacing boxes costs more than a better resin would have.',
        },
      },
      { pause: PAUSE },
      { say: 'Requirements first, then the datasheet, then expansion and creep, then the memo. You have now done a real specification from start to finish.' },
    ],
    recap: [
      'List the product’s requirements before choosing a resin: sun, cold, flexing, cost and recycling.',
      'Polypropylene suits living hinges; impact grades handle cold; UV stabilizers and black pigment help outdoors.',
      'Plastics expand 5 to 10 times as much as steel and creep under steady load, so slot joints and use the long-term modulus.',
      'A memo leads with the recommendation, gives reasons and risks, and names the next test.',
    ],
    words: [
      { term: 'living hinge', means: 'a thin molded strip of plastic that bends like a hinge' },
      { term: 'creep', means: 'slow stretching of a material under a steady load' },
      { term: 'UV stabilizer', means: 'an additive that slows damage from sunlight' },
      { term: 'copolymer', means: 'a plastic made from two kinds of repeating unit' },
      { term: 'thermal expansion', means: 'how much a material grows per degree of warming' },
      { term: 'resin code', means: 'the number in a triangle that names a plastic for recycling' },
    ],
    homework: {
      deed: 'Write a one-page plastic recommendation memo for a product you own',
      how: '1. Pick a plastic product of your own, such as a storage bin, a bottle or a toy. Find the recycling number on it. 2. List four requirements for the product. 3. Look up the plastic’s tensile strength, heat deflection temperature and one weakness on MatWeb. 4. Write a half-page memo: your pick, three reasons, two risks and one test you would run.',
      link: 'https://www.matweb.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'engr206-13',
    title: 'Your project: plan a materials teardown',
    minutes: 13,
    goals: [
      'Choose a safe everyday object and a question worth answering',
      'Write a plan table with a guess and a test for every part',
      'Predict what a test should read before you run it',
    ],
    steps: [
      {
        say: 'Unit four is one project, carried through four lessons. You will take an everyday object apart and find out what each part is made of and why.',
        board: {
          title: 'ENGR 206 · Lesson 13: Plan the teardown',
          lines: [
            'Project: a materials teardown of one everyday object',
            'Lesson 13: plan it · 14: do it',
            'Lesson 15: check and improve it · 16: finish and show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Teardowns are real work. Companies take apart competitors’ products and their own old ones to learn how they are made and where they can improve.' },
      {
        say: 'Pick the object carefully. The best one is small, cheap, yours and simple. And it should be safe to open at your kitchen table.',
        board: {
          title: 'Choosing the object',
          lines: [
            'Yours, cheap, with 5 to 10 separable parts',
            'Hand tools only: a screwdriver, pliers, tweezers',
            'No batteries, no mains plug, no pressurized cans, no glass',
            'Ideas: kitchen tongs, hand can opener, stapler, door hinge',
          ],
        },
      },
      { say: 'Safety first. Wear eye protection when opening anything with a spring. Wear gloves for sharp edges. Never heat or burn plastic: the fumes are harmful.' },
      { say: 'A project needs a question. Ours is: why was each material chosen, and would I change one? Everything you do from here answers that.' },
      {
        say: 'Your plan is a table. One row for every part, filled in before you touch a test. Make it on paper or in a spreadsheet.',
        board: {
          title: 'The plan table',
          lines: [
            'Part: name it and photograph it',
            'Job: what it does and what loads or heat it sees',
            'My guess: the material you expect',
            'Test: how you will check the guess',
          ],
        },
      },
      { say: 'Why guess first? A guess written in advance turns every test into a real check. Confirm it or be surprised. Both teach you something.' },
      {
        check: {
          ask: 'Why write your guess for each part before you run any test?',
          replies: ['It saves time, because you can skip the testing', 'It makes each test a real check, so you notice when you are wrong', 'It makes the final report longer'],
          right: 1,
          why: 'With a written guess you cannot quietly adjust your story to the data. A surprise is where the learning is, and the guess lets you see it.',
        },
      },
      {
        say: 'These are the tests you can do at home. None needs special equipment, and the worst any does is a tiny scratch on a hidden spot.',
        board: {
          title: 'Home tests for materials',
          lines: [
            'Magnet: steel and iron stick; aluminum, brass, copper do not',
            'Density: a kitchen scale and a cup of water',
            'Float: polypropylene and polyethylene float; most others sink',
            'Scratch: fingernail, brass key, steel nail, on a hidden spot',
            'Flex: stiff or springy, snaps or bends, how it feels',
          ],
        },
      },
      { say: 'No single test names a material. A magnet separates steel from aluminum, but not one stainless from another. Two independent tests together can.' },
      {
        check: {
          ask: 'A golden-yellow part is not magnetic and has a density of about 8.5 g/cm³. The best guess is:',
          replies: ['Aluminum', 'Brass', 'Carbon steel'],
          right: 1,
          why: 'Not magnetic rules out steel. Aluminum is 2.7, far lighter. Brass is yellow and about 8.5. Copper is 8.96 but reddish. Color, density and the magnet agree on brass.',
        },
      },
      {
        lab: {
          title: 'Plan the teardown of kitchen tongs',
          at: 0,
          intro: 'Come to the demonstration table. Jonah left a pair of kitchen tongs here. Let us plan their teardown together before we open anything.',
          steps: [
            {
              do: 'Look the tongs over and list the parts',
              see: 'Two metal arms, a hinge at the end, a sliding locking ring, a small coiled spring inside the hinge and two soft tips that pull off the arms. Seven parts in all.',
            },
            {
              do: 'Choose the first test',
              ask: 'Which test do you run first on the arms?',
              replies: ['The magnet, since it is quick and harmless', 'Cutting a chip with a hacksaw', 'Heating a corner until it changes color'],
              right: 0,
              why: 'The magnet takes seconds and leaves no mark. Start with the quickest, safest test and only go further if you need to.',
            },
            {
              do: 'Plan the spring’s removal',
              ask: 'How do you open the hinge safely, with the spring inside under load?',
              replies: ['Pry it fast and let it fly', 'Wear eye protection and keep a hand over the spring as it is released', 'Squeeze the arms together while looking into the hinge'],
              right: 1,
              why: 'A released spring can fire a part toward your face. Eye protection and a covering hand keep it controlled. Never look straight into a loaded spring.',
            },
            {
              do: 'Write the plan table',
              see: 'Seven rows. The arms: guess stainless steel, test magnet and density. The tips: guess silicone, test float and flex. The spring: guess steel, test magnet. A job and a test for each.',
            },
          ],
          record: 'In your own words: what is your guess and test for the part you think will surprise you most?',
          after: 'That is a complete plan. You know what you expect, and you know how you will find out.',
        },
      },
      { say: 'One more trick: predict the reading. If the arms are stainless, 12 cubic centimeters should weigh a figure you can state before you measure.' },
      {
        solve: {
          title: 'Predict the mass',
          prompt: 'You guess a tongs arm is 304 stainless steel, density 8.0 g/cm³. Its volume is about 12 cm³. What mass should the scale read, in grams, if the guess is right?',
          answer: 96,
          tolerance: 1,
          unit: 'g',
          hints: [
            'Mass = density × volume.',
            '8.0 × 12 = 96.',
          ],
          solution: 'Mass = ρ × V = 8.0 g/cm³ × 12 cm³ = 96 g. If the arm were aluminum (2.7 g/cm³) the same arm would weigh only 32 g, so the scale alone almost separates the two.',
          after: 'Ninety-six grams for stainless, thirty-two for aluminum. A kitchen scale is enough to tell them apart.',
        },
      },
      {
        say: 'Finally, scope. Four sittings are enough if you keep the project small. Decide now what done looks like, so you know when to stop.',
        board: {
          title: 'The four sittings',
          lines: [
            'Sitting 1: choose, plan, photograph (today)',
            'Sitting 2: take it apart, measure and test',
            'Sitting 3: check the evidence, pick one improvement',
            'Sitting 4: one-page report, résumé line, show someone',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your chosen object and your project question, then list its parts in a column.',
          example: 'Object: kitchen tongs. Question: why was each material chosen, and would I change one? Parts: arm, arm, hinge, locking ring, spring, two tips.',
        },
      },
      { pause: PAUSE },
      { say: 'A safe object, a question, a plan table and predictions. That is the discipline that separates a project from tinkering.' },
    ],
    recap: [
      'Choose an object that is yours, cheap, simple and safe to open with hand tools; no batteries, plugs or pressure.',
      'A project needs a question; ours is why each material was chosen and whether to change one.',
      'The plan table lists each part, its job, your written guess and the test; guess before you test.',
      'Predict readings from the guess, and use two independent tests before naming a material.',
    ],
    words: [
      { term: 'teardown', means: 'taking a product apart to learn how and from what it is made' },
      { term: 'plan table', means: 'a list of parts with each one’s job, guess and test' },
      { term: 'hypothesis', means: 'a guess you write down before you test it' },
      { term: 'independent tests', means: 'tests that check different properties, so one cannot fool the other' },
      { term: 'scope', means: 'what a project will and will not cover' },
    ],
    homework: {
      deed: 'Choose your object and write the teardown plan table',
      how: '1. Choose a cheap, simple object of your own that fits today’s safety rules, such as tongs, a can opener or a stapler. 2. Photograph it whole, from two sides. 3. Make a table on paper or in a spreadsheet with a row for every part you expect to separate (six to ten), and columns for part, job, your guess and the test. 4. Write your project question at the top and, for two parts, the mass or density you predict.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'engr206-14',
    title: 'Your project: take it apart, measure and test',
    minutes: 14,
    goals: [
      'Measure mass and volume of parts and compute their densities',
      'Run the magnet, float and scratch tests without harming anything',
      'Keep a clean log that someone else could follow',
    ],
    steps: [
      {
        say: 'Today is the work day. You will take your object apart and gather the evidence. A careful log is worth more than a clever guess.',
        board: {
          title: 'ENGR 206 · Lesson 14: Do the teardown',
          lines: [
            'Set up a clean table and a tray for the parts',
            'Photograph before, and as each part comes off',
            'Measure mass, volume, then run the simple tests',
            'Write every reading in the log as you go',
          ],
        },
      },
      { say: 'Set up first. A tray stops small parts from vanishing. Take a short phone video of the takedown so you can put it back together and show the order.' },
      {
        say: 'The log is a table, one row per part. Fill it in as you work, not from memory afterwards. Memory edits things to fit.',
        board: {
          title: 'The log',
          lines: [
            'Part number and photo',
            'Mass (g) · volume (cm³) · density (g/cm³)',
            'Magnet: strong, weak or none',
            'Float · scratch · flex',
            'Notes: markings, coatings, anything odd',
          ],
        },
      },
      { say: 'Mass first. A kitchen scale reading to 1 gram is fine for large parts. For tiny ones, weigh identical parts together, such as ten screws.' },
      {
        say: 'Volume uses Archimedes’ idea. A solid pushes aside its own volume of water. One milliliter is one cubic centimeter.',
        board: {
          title: 'Volume by water displacement',
          lines: [
            'Fill a measuring cup and note the level',
            'Lower the part on a thread so it is fully under',
            'Tap off air bubbles, read the new level',
            'Volume = new level minus old level',
          ],
        },
      },
      { say: 'Then density is mass over volume. Compare your number with a reference table and see which materials are close.' },
      {
        say: 'Here is the reference table. The numbers are typical and vary a little with the grade, so use them to narrow the choice, not to decide alone.',
        board: {
          title: 'Typical densities (g/cm³)',
          lines: [
            'Aluminum 2.70 · zinc 7.14 · steel 7.85',
            'Stainless 304 about 8.0 · brass about 8.5 · copper 8.96',
            'Polypropylene 0.90 · polyethylene (HDPE) 0.95: float',
            'ABS 1.05 · nylon 1.14 · PET 1.38 · PVC 1.4',
            'Silicone rubber about 1.1 to 1.3',
          ],
        },
      },
      {
        solve: {
          title: 'A golden part',
          prompt: 'A gold-colored, non-magnetic part has a mass of 33.9 g and raises the water level by 4.0 mL. What is its density in g/cm³?',
          answer: 8.48,
          tolerance: 0.05,
          unit: 'g/cm³',
          hints: [
            'Density is mass over volume. 4.0 mL is 4.0 cm³.',
            '33.9 / 4.0 = 8.475.',
          ],
          solution: 'ρ = 33.9 g / 4.0 cm³ = 8.475, about 8.48 g/cm³. Non-magnetic, yellow and 8.5 points to brass.',
          after: 'Brass, with three clues in agreement. That is how to name a material from the kitchen table.',
        },
      },
      {
        check: {
          ask: 'A grip piece floats in a cup of water. Which plastics could it be?',
          replies: ['PVC or PET', 'Polypropylene or polyethylene', 'ABS or nylon'],
          right: 1,
          why: 'Only plastics lighter than water float, and the common ones are polypropylene (0.90) and polyethylene (0.95). PVC, PET, ABS and nylon all sink.',
        },
      },
      {
        check: {
          ask: 'You log an arm as “not stainless” because the magnet barely clings. What is the problem?',
          replies: ['None, since stainless is never magnetic', 'Some stainless steels are weakly magnetic, so a weak pull cannot rule it out', 'Magnets only work on aluminum'],
          right: 1,
          why: 'Common 304 stainless is non-magnetic when annealed but can become weakly magnetic when bent or drawn. A weak pull fits stainless, so log it as weak and look to a second test.',
        },
      },
      { say: 'Small parts are a problem. One screw may raise the water half a milliliter, and a cup cannot read that well. The fix is a batch, many at once.' },
      {
        solve: {
          title: 'Ten screws at once',
          prompt: 'Ten identical screws have a total mass of 21.0 g and together raise the water by 2.7 mL. What is the density in g/cm³?',
          answer: 7.78,
          tolerance: 0.1,
          unit: 'g/cm³',
          hints: [
            'Use the totals: 21.0 g and 2.7 cm³.',
            '21.0 / 2.7 = 7.78.',
          ],
          solution: 'ρ = 21.0 / 2.7 = 7.78 g/cm³, close to steel at 7.85. The batch makes the reading ten times bigger, so the error in it is a tenth as large in proportion.',
          after: 'Steel, and a better measurement than one screw could give. Batches reduce error.',
        },
      },
      { say: 'A warning about magnets. Some stainless steels are weakly magnetic, especially after bending. A weak pull does not rule stainless out. Log it as weak.' },
      { say: 'For scratch tests, pick a hidden spot. Try a fingernail, then a brass key, then a steel nail. The softest one that marks it gives its range.' },
      {
        lab: {
          title: 'Testing the tongs',
          at: 0,
          intro: 'Come to the demonstration table. Maribel has taken the tongs apart and laid out the parts. Let us fill in the log, one part at a time.',
          steps: [
            {
              do: 'Hold the magnet to an arm',
              see: 'A weak pull. The magnet clings only lightly and slides off with a little force. The locking ring behaves the same way.',
            },
            {
              do: 'Weigh and measure an arm',
              ask: 'The arm weighs 96.5 g and displaces 12.0 mL. With the weak magnet pull, the best guess is:',
              replies: ['Aluminum', 'Stainless steel, near 304', 'Brass'],
              right: 1,
              why: 'The density is 8.04, close to 304 stainless at about 8.0. A weak magnetic pull fits stainless. Aluminum is 2.7 and brass would not be magnetic.',
            },
            {
              do: 'Test the small coiled spring',
              see: 'The magnet snaps to the spring at once and holds firmly. It is stiff and returns when bent. That fits a spring steel, which is magnetic.',
            },
            {
              do: 'Test a soft tip',
              ask: 'A tip sinks slowly, its density is 1.2 g/cm³, and it is soft and springy. Best guess?',
              replies: ['Silicone rubber', 'Polypropylene', 'ABS'],
              right: 0,
              why: 'Polypropylene floats. ABS is hard and about 1.05. Soft, springy and about 1.2 is silicone rubber, chosen because it withstands heat from a pan.',
            },
          ],
          record: 'In your own words: which reading surprised you, and what does it do to your guess?',
          after: 'Four parts, four clear readings. A log like this holds up when someone asks how you know.',
        },
      },
      { say: 'Write down your surprises. A part that does not match your guess is the most valuable row in the table. Do not erase the guess; mark it wrong.' },
      {
        note: {
          prompt: 'Write the log row for one part: its mass, volume, density, magnet result and what you think it is.',
          example: 'Arm: 96.5 g, 12.0 mL, 8.04 g/cm³, weak magnet. Probably stainless steel, near 304.',
        },
      },
      { pause: PAUSE },
      { say: 'Gather the numbers while you work, write them as you go and mark the surprises. Next time you will decide how sure you are.' },
    ],
    recap: [
      'Set up a clean table, photograph every step and log each part’s readings as you work.',
      'Density is mass over volume; water displacement gives volume, and batches of small parts reduce error.',
      'Floating, magnet pull and scratch tests narrow the choice; say weak or strong in the log.',
      'Mark a wrong guess as wrong and keep it; surprises are the best rows in the table.',
    ],
    words: [
      { term: 'displacement', means: 'the volume of water a solid pushes aside when it is lowered in' },
      { term: 'density', means: 'mass divided by volume, in g/cm³' },
      { term: 'batch', means: 'several identical small parts measured together to reduce error' },
      { term: 'log', means: 'the table of readings kept as you work' },
      { term: 'spring steel', means: 'a steel heat-treated to bend and spring back' },
    ],
    homework: {
      deed: 'Take your object apart, measure each part and fill in the log',
      how: '1. Set up a clean table, a tray for parts and eye protection. Film or photograph the takedown. 2. For every part, record mass on a kitchen scale and volume by water displacement (or a batch of identical parts), and compute density. 3. Run the magnet, float and a gentle scratch test on a hidden spot. 4. Fill in the log, including notes and photos, and mark each guess right, wrong or unsure. Do not burn, cut with power tools or force a spring.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'engr206-15',
    title: 'Your project: check the evidence and improve it',
    minutes: 14,
    goals: [
      'State how sure each identification is, with a measurement uncertainty',
      'Use a second test to settle a call the first could not',
      'Pick one improvement and put a number on it',
    ],
    steps: [
      {
        say: 'You have a log full of numbers. Today you decide how far to trust it, and then you use what you learned to suggest one improvement.',
        board: {
          title: 'ENGR 206 · Lesson 15: Check and improve',
          lines: [
            'How sure is each identification?',
            'Use a second test where the first cannot decide',
            'Pick one part to improve, for one stated reason',
            'Put a number on the improvement',
          ],
        },
      },
      { say: 'Every measurement is a range, not a point. A scale is good to a gram or a tenth, a cup to about half a milliliter, and that spreads your density.' },
      {
        say: 'To add up how much each reading can be off, add the fractions. Each part contributes its own error divided by its own reading.',
        board: {
          title: 'Uncertainty in a density',
          lines: [
            'Relative error in mass: Δm / m',
            'Relative error in volume: ΔV / V',
            'Add them: relative error in density',
            'Example: 47.2 ± 0.1 g and 6.0 ± 0.5 mL',
            '0.1 / 47.2 + 0.5 / 6.0 = 0.2 % + 8.3 % = 8.5 %',
          ],
        },
      },
      {
        solve: {
          title: 'How wide is the range?',
          prompt: 'A part has mass 47.2 ± 0.1 g and volume 6.0 ± 0.5 mL. Add the relative errors to find the percent uncertainty in its density.',
          answer: 8.5,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Mass error: 0.1 / 47.2. Volume error: 0.5 / 6.0.',
            '0.0021 + 0.0833 = 0.0854.',
          ],
          solution: '0.1 / 47.2 = 0.0021 and 0.5 / 6.0 = 0.0833. Together 0.0854, or 8.5 %. The density is 7.87 ± 0.67 g/cm³, a range from about 7.2 to 8.5.',
          after: 'Nearly nine percent, nearly all from the volume. Steel, stainless and brass all fit inside that range.',
        },
      },
      { say: 'Mass is easy to read well; volume is the weak link. Most uncertainty comes from the cup, and a tall narrow one reads better than a wide one.' },
      { say: 'That range is a problem. It holds steel at 7.85, stainless at 8.0 and brass at 8.5. Density alone cannot separate them, so you need a second test.' },
      {
        check: {
          ask: 'A part reads 7.9 ± 0.7 g/cm³. Steel is 7.85 and brass is 8.5. Which second test best separates them?',
          replies: ['Weigh it again on the same scale', 'Hold a magnet to it', 'Measure the volume again with the same cup'],
          right: 1,
          why: 'Steel sticks to a magnet and brass does not. A repeat of the same measurement has the same limit. A second test must check a different property.',
        },
      },
      {
        say: 'Here is the checklist a skeptic would run on your report. Run it yourself first, and every weakness you find is one fewer for someone else.',
        board: {
          title: 'The skeptic’s checklist',
          lines: [
            'Does every identification rest on two different tests?',
            'Are the units the same all the way down a column?',
            'Is this the material, or only a coating on it?',
            'Did the weak pull of a magnet get recorded as weak?',
          ],
        },
      },
      { say: 'Coatings fool people. Chrome plating on plastic looks like metal to the eye, yet the part weighs little and ignores a magnet.' },
      {
        check: {
          ask: 'A silvery part is not magnetic and its density is about 1.1 g/cm³. What is it most likely?',
          replies: ['Aluminum', 'Stainless steel', 'A plastic with a metallic plating'],
          right: 2,
          why: 'Both metals are far denser than 1.1. A density near that of plastic, with a metallic look, means a plated polymer. The look is only the coating.',
        },
      },
      { say: 'Say the result plainly. “Probably brass” is a finding. “Brass” with one test behind it is a guess dressed as a fact.' },
      { say: 'Now improve something. Choose one part and one goal. A single goal keeps the recommendation clear and your argument honest.' },
      {
        say: 'There are four common reasons to change a material. Pick the one that fits the part you chose, and use the tools from this class.',
        board: {
          title: 'Four goals for a change',
          lines: [
            'Lighter: use the performance index, as in lesson 7',
            'Cheaper: a simpler material or a cheaper process',
            'Longer-lived: against rust, wear or fatigue',
            'Safer or greener: avoid a hazard, ease recycling',
          ],
        },
      },
      {
        solve: {
          title: 'How much lighter?',
          prompt: 'A steel arm weighs 96.5 g and works as a stiff beam. From lesson 7, an aluminum beam of equal stiffness is 1.71 times lighter. What would the aluminum arm weigh, in grams?',
          answer: 56.4,
          tolerance: 0.5,
          unit: 'g',
          hints: [
            'New mass = old mass divided by 1.71.',
            '96.5 / 1.71 = 56.4.',
          ],
          solution: 'm = 96.5 g / 1.71 = 56.4 g, a saving of about 40.1 g, or 42 %. It assumes the arm’s shape can be scaled up in section, with the same stiffness.',
          after: 'Fifty-six grams, 42 percent lighter. A real number for a recommendation.',
        },
      },
      {
        check: {
          ask: 'Why not recommend aluminum for every steel part in your object?',
          replies: ['Aluminum is heavier than steel', 'Other limits may decide: wear, fatigue, cost and how it is joined', 'Aluminum is magnetic'],
          right: 1,
          why: 'The index only covers stiffness per weight. Aluminum has no fatigue limit, wears faster, costs more per kilogram and joins differently. A recommendation names those risks.',
        },
      },
      {
        lab: {
          title: 'Jonah reads your table',
          at: 1,
          intro: 'Come to the loaded truss. Jonah has marked up a draft teardown table, much like yours. Mark each row strong, fair or weak, and say why.',
          steps: [
            {
              do: 'Read row A: jaws are steel',
              ask: 'The row says: magnet sticks strongly, density 7.9 ± 0.2. How well is the claim supported?',
              replies: ['Strongly, since two different tests agree', 'Weakly, since magnets are not reliable', 'Not at all, since there was no hardness test'],
              right: 0,
              why: 'A strong magnet pull plus a density near 7.85 are independent tests that agree, and the density error is small. That is good evidence for steel.',
            },
            {
              do: 'Read row B: handle is aluminum',
              ask: 'The row says: it looks silver. What is wrong?',
              replies: ['Nothing, since silver means aluminum', 'Appearance alone is no test, since many metals and plated plastics look silver', 'Aluminum is never silver'],
              right: 1,
              why: 'Color is the weakest evidence. Steel, stainless, zinc and plated plastic can look the same. A mass and volume test would settle it.',
            },
            {
              do: 'Read row C: spring is stainless',
              ask: 'The row says: weak magnet, density 8.0 ± 1.0. What is a fair way to word it?',
              replies: ['It is 304 stainless', 'It could be stainless, but the data cannot tell it from steel or brass', 'It is certainly brass'],
              right: 1,
              why: 'A range of 7 to 9 holds steel, stainless and brass. The honest word is could be. A better volume reading or a scratch test would narrow it.',
            },
          ],
          record: 'In your own words: which of your own rows is strongest and which is weakest, and what would strengthen the weak one?',
          after: 'Three rows, three levels of evidence. Saying which is which makes your report more credible, not less.',
        },
      },
      { say: 'One last point. Your recommendation is a proposal. You cannot certify a redesign at a kitchen table, so name the test an engineer would run next.' },
      {
        explain: {
          ask: 'In your own words: why do two different tests beat one very careful measurement?',
          look: ['independent', 'property', 'uncertainty', 'density'],
          model: 'One method has a limit that more care cannot remove: density alone cannot split steel from brass inside its error. A second test checks a different property, so it can settle what the first could not.',
        },
      },
      { pause: PAUSE },
      { say: 'Uncertainty stated, weak rows marked, one improvement with a number. That is checked work, and checked work is what people trust.' },
    ],
    recap: [
      'Every reading has an error; add the relative errors of mass and volume to get the density’s uncertainty.',
      'When a density range holds several materials, use a second, independent test, such as a magnet.',
      'Check for coatings, units and weak magnet pulls; mark each identification strong, fair or weak.',
      'Pick one part and one goal for an improvement, and put a number on it with the tools from this class.',
    ],
    words: [
      { term: 'uncertainty', means: 'how far a measured value could be from the true one' },
      { term: 'relative error', means: 'an error divided by the reading, often as a percent' },
      { term: 'independent test', means: 'a test of a different property, so errors do not repeat' },
      { term: 'plating', means: 'a thin metal coating on another material' },
      { term: 'recommendation', means: 'a proposed change with the reason and the risk' },
    ],
    homework: {
      deed: 'Check your teardown evidence and pick one improvement',
      how: '1. For each part in your log, work out the percent uncertainty in its density. 2. Mark each identification strong, fair or weak and write why. 3. For your weakest row, run one extra test of a different kind and update the row. 4. Choose one part and one goal (lighter, cheaper, longer-lived or safer). Put a number on it using the index from lesson 7, or a price or a lifetime, and write two sentences on the risk.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'engr206-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page report in a form an employer recognizes',
      'Turn the project into a résumé line and an interview story',
      'Name what to learn next in materials and in engineering',
    ],
    steps: [
      {
        say: 'Last step. A project nobody sees does nothing for you. Employers hire for evidence that you can do something, and today you turn yours into evidence.',
        board: {
          title: 'ENGR 206 · Lesson 16: Finish and show',
          lines: [
            'A one-page report',
            'A résumé bullet and a portfolio page',
            'A 90-second interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report is one page. Put the answer near the top, then the evidence. Write it for an engineer who has not seen your object.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title, your name, date, and the object',
            'Question and method (tests and tools, in two lines)',
            'A photo of the parts laid out, plus the results table',
            'Findings, with the biggest surprise',
            'Recommendation, and its limits',
          ],
        },
      },
      { say: 'Keep it to one page. If you cannot fit it, the question is too big. Cut a part from the discussion, not a number from the table.' },
      { say: 'Use careful words. “Consistent with 304 stainless” is honest. “Is 304 stainless” claims more than a kitchen test can prove. Say how sure you are.' },
      { say: 'Lay the parts in a row beside a ruler, number each and photograph them. The table points back to those numbers. One picture does half the explaining.' },
      {
        say: 'Now the résumé bullet. A good one packs an action, a method and a result into one line a recruiter reads in seconds.',
        board: {
          title: 'The résumé bullet formula',
          lines: [
            'Start with a strong verb: Identified, Measured, Compared',
            'Say what you did and how, naming the methods',
            'End with a result you measured, as a number',
            'Example: Identified 9 parts by density and magnet tests',
            'Skip “responsible for” and “helped”',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé bullet for the teardown?',
          replies: ['Responsible for a materials project at home', 'Identified 7 parts’ materials by density and magnet tests; proposed a design 42 % lighter', 'Helped test some materials and learned a lot'],
          right: 1,
          why: 'It opens with an action verb, names the methods and gives numbers. The other two say little. A recruiter can picture what you did from the strong one.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 18 to 40 words. Facts: you tore down kitchen tongs, identified 7 parts using density, magnet and scratch tests, and proposed an aluminum arm about 42 % lighter. Start with an action verb.',
          starter: 'Responsible for helping with a project about kitchen tongs.',
          tests: [
            { name: 'Between 18 and 40 words', words: [18, 40] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Identified|Tested|Analyzed|Measured|Compared|Evaluated|Determined)' },
            { name: 'Names the density test', uses: 'density', flags: 'i' },
            { name: 'Gives the 7 parts', uses: '\\b7\\b' },
            { name: 'Gives the 42 % saving', uses: '42' },
            { name: 'No “responsible for” or “helped”', lacks: 'responsible for|helped|assisted', flags: 'i' },
          ],
          hints: [
            'Open with Identified, Measured or Compared, then say what you did.',
            'Name the methods and put in both numbers, 7 parts and 42 %.',
            'Try: Identified the materials of 7 parts in kitchen tongs using …, and proposed …',
          ],
          solution: 'Identified the materials of 7 parts in a pair of kitchen tongs using density, magnet and scratch tests, and proposed an aluminum arm design about 42 % lighter than the steel original.',
          review: 'A good bullet starts with an action verb, names the methods, includes both numbers and avoids vague phrases such as helped or responsible for.',
          after: 'That one line tells a recruiter what you did, how and with what result.',
        },
      },
      {
        say: 'A portfolio page is just the report shared as a link. A PDF in a shared folder is fine. Put the link on your résumé and your online profile.',
        board: {
          title: 'Where to show it',
          lines: [
            'Save the report as a PDF with a clear file name',
            'Share it with a link anyone can open',
            'Put the link on your résumé and online profile',
            'Show it to a person and ask one question about it',
          ],
        },
      },
      { say: 'Name your limits aloud. Telling an interviewer what your kitchen test could not prove makes them trust the rest.' },
      {
        say: 'In an interview you tell it as a story. The standard shape has four parts: the situation, the task, what you did and the result.',
        board: {
          title: 'The 90-second story',
          lines: [
            'Situation: I wanted to learn how real products pick materials',
            'Task: identify every part of a pair of tongs',
            'Action: density, magnet, scratch tests; a second test if unsure',
            'Result: seven parts named, one redesign 42 % lighter',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer says, “Tell me about a time you solved a problem.” What is the best way to use your project?',
          replies: ['List every class you have taken', 'Tell the situation, task, action and result of the teardown in about 90 seconds', 'Say you are a fast learner and leave it there'],
          right: 1,
          why: 'A short story with a clear action and a measured result shows you can do the work. A list of classes or a claim of speed shows nothing.',
        },
      },
      { say: 'The best line in the story is about doubt: “my density range was too wide to split steel from brass, so I added a magnet test.”' },
      {
        say: 'Where next? If you liked this, there is a lot more. Materials science feeds metallurgy, manufacturing, batteries, chips and medical devices.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENGR 301: costs, ethics and project planning',
            'Callister: Materials Science and Engineering: An Introduction',
            'Ashby: Materials Selection in Mechanical Design',
            'ASM International and ASTM: the trade’s standards and handbooks',
            'MIT OpenCourseWare: free materials science courses',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: tell a friend who is not in the class what your project found, in three sentences.',
          look: ['parts', 'density', 'magnet', 'recommend'],
          model: 'I took apart a pair of tongs and found what each part was made of by weighing, measuring volume and using a magnet. Most of it matched my guesses, but one part surprised me. I recommended a lighter arm and said what I would test next.',
        },
      },
      { pause: PAUSE },
      { say: 'You planned it, did it, checked it and now you can show it. That is a project, and the next one will be faster.' },
    ],
    recap: [
      'A one-page report puts the answer first, with a labeled photo, a results table, findings and an honest recommendation.',
      'A résumé bullet uses an action verb, names the methods and ends in a measured number.',
      'Tell the project as situation, task, action and result in about 90 seconds, with the doubt you resolved.',
      'Keep learning: ENGR 301, a materials textbook, Ashby’s selection method and the trade’s standards.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work you can show to others' },
      { term: 'résumé bullet', means: 'one line on a résumé that describes something you did' },
      { term: 'action verb', means: 'a verb such as identified or measured that opens a résumé line' },
      { term: 'situation, task, action, result', means: 'the four parts of an interview story' },
      { term: 'standards', means: 'published rules and test methods that the trade follows' },
    ],
    homework: {
      deed: 'Finish your report, write a résumé bullet and tell your story',
      how: '1. Write the one-page report: title, question, method, a photo of the numbered parts, the results table, findings and a recommendation with its limits. Save it as a PDF. 2. Write one résumé bullet with an action verb, your methods and your numbers. 3. Record yourself telling the project in about 90 seconds, situation-task-action-result. 4. Show the report to one person and ask them one question about it. Write down the question.',
      link: 'https://www.asminternational.org',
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
  {
    ask: 'A round steel bar has a cross-section of 80 mm² and carries a maximum load of 40 kN before it begins to neck. What is its tensile strength?',
    replies: ['500 MPa', '50 MPa', '3,200 MPa', '0.5 MPa'],
    right: 0,
    why: 'Stress is load over starting area: 40,000 N / 80 mm² = 500 MPa. Using kN without converting gives 0.5, which is in kN per square millimeter, not MPa.',
  },
  {
    ask: 'A slow-cooled steel with 0.40 wt % C is just below 727 °C. About what fraction of it is pearlite? Use (C − 0.022) / (0.76 − 0.022).',
    replies: ['0.49', '0.76', '0.51', '0.95'],
    right: 2,
    why: '(0.40 − 0.022) / 0.738 = 0.512. The rest, about 0.49, is proeutectoid ferrite. The fraction is the distance to the OTHER end of the tie line, over its whole length.',
  },
  {
    ask: 'For a light, stiff beam of fixed shape, compare steel (E 200 GPa, ρ 7.85), aluminum (69, 2.70) and pine along the grain (10, 0.45) by √E / ρ. Which ranks first?',
    replies: ['Steel', 'Aluminum', 'They are nearly equal', 'Pine along the grain'],
    right: 3,
    why: 'The indices are about 1.80 for steel, 3.08 for aluminum and 7.03 for pine. Wood is very stiff for its weight, though other limits such as moisture and joining may still decide.',
  },
  {
    ask: 'A part has K_Ic = 40 MPa·√m and carries 200 MPa. With Y = 1, what is the critical crack size?',
    replies: ['About 6 mm', 'About 13 mm', 'About 25 mm', 'About 0.4 mm'],
    right: 1,
    why: 'a_c = (1/π)(K_Ic / σ)² = (1/π)(0.2)² = 0.0127 m, about 13 mm. Because of the square, doubling the stress would cut the allowed crack to a quarter.',
  },
  {
    ask: 'The plate stamped heat 7713 arrives with a certificate for heat 7731, with all numbers passing. What do you do?',
    replies: ['Hold the plate and ask the supplier for the correct certificate', 'Accept it, since the numbers pass', 'Correct the number on the certificate', 'Re-stamp the plate as 7731'],
    right: 0,
    why: 'A certificate for another heat says nothing about this plate, even if it looks right. Hold it and ask for the correct paper. Never alter a certificate or a stamp.',
  },
  {
    ask: 'You are examining a cracked bracket. What is the best thing to do first with the two broken halves?',
    replies: ['Clean them with solvent', 'Fit them together to see how they met', 'Photograph them as found, with a scale, and keep the surfaces apart', 'Grind the break flat to look inside'],
    right: 2,
    why: 'Fine marks on the break show how the crack started, and rubbing, cleaning or grinding destroys them. Photographs and measurements keep the evidence as found.',
  },
  {
    ask: 'A zinc block is bolted to a steel boat hull in salt water. What is it doing?',
    replies: ['Making the hull heavier', 'Stopping the water from touching the hull', 'Making the steel more noble', 'Acting as a sacrificial anode, corroding in the steel’s place'],
    right: 3,
    why: 'Zinc is more active than steel, so in a galvanic pair it corrodes first and protects the hull. It is replaced when it is used up.',
  },
  {
    ask: 'A plastic panel 2.0 m long has a thermal expansion of 100 × 10⁻⁶ per °C. By how much does it lengthen when the temperature rises 30 °C?',
    replies: ['0.6 mm', '6 mm', '60 mm', '0.06 mm'],
    right: 1,
    why: 'ΔL = α L ΔT = 100 × 10⁻⁶ × 2.0 m × 30 = 0.006 m, or 6 mm. A part this long needs slotted holes or a gap so the growth does not bow it.',
  },
  {
    ask: 'In your teardown a part measures 7.9 ± 0.7 g/cm³ and is magnetic. Steel is about 7.85 and brass 8.5. What is the sensible conclusion?',
    replies: ['It is brass, since 8.5 is within the range', 'Steel is more likely, since a magnet separates it from brass, but say how sure you are', 'The data are useless', 'It is aluminum'],
    right: 1,
    why: 'Density alone cannot split steel and brass inside its error, but a second, independent test can. Brass is not magnetic, so the magnet points to steel. Word it with care.',
  },
  {
    ask: 'Which résumé bullet best describes a teardown project?',
    replies: ['Identified the materials of 7 parts by density and magnet tests and proposed a design 42 % lighter', 'Helped with testing of kitchen items', 'Responsible for a home materials project', 'Learned a lot about metals and plastics'],
    right: 0,
    why: 'It starts with an action verb, names the methods and ends with measured numbers. The other three are vague and do not say what was done or found.',
  },
];
