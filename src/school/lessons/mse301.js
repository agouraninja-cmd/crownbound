// MSE 301 — Crystal Structure & Defects. Professor Mei-Ling Tsuchiya, the Process Lab, in
// the Crucible Hall. Sixteen lessons in four units and the final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mse301-1',
    title: 'Unit cells, lattices and crystal systems',
    minutes: 13,
    goals: [
      'Describe a crystal as a lattice with a unit cell, and name the seven crystal systems',
      'Count atoms and coordination number for SC, BCC and FCC cells',
      'Compute the density of a metal from its cell',
    ],
    steps: [
      {
        say: "Welcome to Crystal Structure. Almost every metal, ceramic and silicon chip you will ever use is a crystal. Today we learn to describe one.",
        board: {
          title: 'Unit Cells and Lattices',
          lines: [
            'Crystal = a pattern of atoms that repeats in 3D',
            'The unit cell is the smallest repeating box',
            'Seven crystal systems',
            'Counting atoms, packing and density',
          ],
        },
      },
      { say: "In glass, atoms sit in no repeating pattern. In a crystal they repeat like floor tiles, in all three directions. That order decides many properties." },
      {
        say: "Two ideas describe the order. The lattice is an imaginary grid of points. Put the same group of atoms on every point and you have the crystal.",
        board: {
          title: 'Lattice + basis = crystal',
          lines: [
            'Lattice: a grid of points; every point looks identical',
            'Basis: the atom or group placed on each point',
            'Unit cell: a box that repeats to fill space',
            'Described by edges a, b, c and angles α, β, γ',
          ],
        },
      },
      {
        say: "Cells are sorted by their edges and angles into seven crystal systems. Copy the four you will meet most.",
        board: {
          title: 'Four of the seven systems',
          lines: [
            'Cubic:         a = b = c,   all angles 90°',
            'Tetragonal:    a = b ≠ c,   all angles 90°',
            'Orthorhombic:  a ≠ b ≠ c,   all angles 90°',
            'Hexagonal:     a = b ≠ c,   γ = 120°, others 90°',
            'Also: rhombohedral, monoclinic, triclinic',
          ],
        },
      },
      { say: "Add where lattice points sit, at corners only, in the center or on faces, and you get 14 distinct lattices in all, the Bravais lattices." },
      {
        check: {
          ask: 'A cell has a = b = c and all three angles 90°. Which system?',
          replies: ['Cubic', 'Tetragonal', 'Orthorhombic', 'Hexagonal'],
          right: 0,
          why: 'Three equal edges at right angles is the definition of cubic. Tetragonal has one edge different, and orthorhombic has all three different.',
        },
      },
      {
        say: "Most metals are cubic or hexagonal. Cubic cells come in three flavors: simple, body-centered and face-centered. Count the atoms in each.",
        board: {
          title: 'Atoms per cubic cell',
          lines: [
            'A corner atom is shared by 8 cells: counts 1/8',
            'A face atom is shared by 2 cells: counts 1/2',
            'SC:  8 × 1/8 = 1',
            'BCC: 8 × 1/8 + 1 center = 2',
            'FCC: 8 × 1/8 + 6 × 1/2 = 4',
          ],
        },
      },
      {
        say: "Atoms touching along a line gives the edge length a in terms of the atomic radius R. Copy the three relations and the packing results.",
        board: {
          title: 'Edge, neighbors and packing',
          lines: [
            'SC:  a = 2R           neighbors 6    packing 0.52',
            'BCC: a = 4R/√3        neighbors 8    packing 0.68',
            'FCC: a = 2√2 R        neighbors 12   packing 0.74',
            'Neighbors = coordination number',
            'Packing = atom volume ÷ cell volume',
          ],
        },
      },
      { say: "FCC and its cousin HCP, hexagonal close-packed, are the densest ways to stack equal spheres: 74 percent full. Aluminum, copper and gold are FCC." },
      { say: "Magnesium, zinc and titanium are HCP. Chromium and tungsten are BCC. Iron is BCC at room temperature and turns FCC when hot. That matters for steel." },
      { say: "The two close-packed stackings differ only in layer order. FCC repeats ABCABC, HCP repeats ABAB. Same packing, different symmetry." },
      { pause: "Any questions about counting atoms in a cell? That corner-and-face counting trick trips people up the first time." },
      {
        say: "Now the payoff. A cell's mass divided by its volume is the metal's density. It lets you check a structure against a number you can measure.",
        board: {
          title: 'Density from the cell',
          lines: [
            'density = n × A ÷ (V_cell × N_A)',
            'n = atoms per cell,  A = atomic mass (g/mol)',
            'V_cell = a³,   N_A = 6.022 × 10²³ per mol',
            'Copper: FCC, R = 0.128 nm, A = 63.55 g/mol',
            'a = 2√2 × 0.128 = 0.3621 nm = 3.621 × 10⁻⁸ cm',
          ],
        },
      },
      {
        check: {
          ask: 'Why do the same atoms come out denser packed as FCC than packed as BCC?',
          replies: ['FCC packs more of the cell with atoms: 74% versus 68%', 'FCC atoms are heavier', 'FCC has fewer atoms per cell', 'BCC cells are larger'],
          right: 0,
          why: 'Same atoms, but FCC leaves less empty space (74% filled versus 68%). That is also why iron shrinks slightly when it turns from BCC to FCC on heating.',
        },
      },
      {
        lab: {
          title: 'Building cells from foam spheres',
          at: 0,
          intro: "Come to the demonstration table. Esther has foam spheres and glue ready. We will build a simple cubic, a BCC and an FCC cell, then count.",
          steps: [
            {
              do: 'Build the simple cubic cell',
              see: 'Eight spheres at the corners of a cube, touching along each edge. Only one-eighth of each belongs to this cell, so one atom per cell. It looks very open inside.',
            },
            {
              do: 'Add one sphere in the middle',
              see: 'A ninth sphere fills the center. To touch the corners it must push them apart along the body diagonal, so the edge is longer than 2R: a = 4R/√3.',
            },
            {
              do: 'Count atoms in the BCC cell',
              ask: 'How many atoms belong to one BCC cell?',
              replies: ['1', '2', '4', '9'],
              right: 1,
              why: 'Eight corners at 1/8 each make one atom, plus the whole center atom: two. Nine spheres are visible, but the eight corner spheres are shared with neighbor cells.',
            },
            {
              do: 'Build an FCC cell',
              see: 'Corners plus a sphere on the middle of each of six faces. Each face sphere is shared with the neighboring cell. Esther sets two cells side by side and counts the neighbors of the face sphere they share: twelve.',
            },
            {
              do: 'Count atoms in the FCC cell',
              ask: 'How many atoms belong to one FCC cell?',
              replies: ['4', '6', '8', '14'],
              right: 0,
              why: 'Corners give 8 × 1/8 = 1 atom. The six faces give 6 × 1/2 = 3 atoms. Total: four. Fourteen spheres are visible but most are shared.',
            },
          ],
          record: 'In your own words: why do shared corner and face atoms only count as fractions?',
          after: 'Counting shared atoms correctly is the whole trick. Every density and packing calculation rests on it.',
        },
      },
      {
        solve: {
          title: 'The density of copper',
          prompt: 'Copper is FCC with atomic radius R = 0.128 nm and A = 63.55 g/mol. Use `a = 2√2 R`, n = 4 and N_A = 6.022×10²³. Find its density in g/cm³.',
          answer: 8.9,
          tolerance: 0.05,
          unit: 'g/cm³',
          hints: [
            'a = 2√2 × 0.128 nm = 0.3621 nm = 3.621×10⁻⁸ cm. Cube it: V = 4.75×10⁻²³ cm³.',
            'Mass of the cell = 4 × 63.55 ÷ 6.022×10²³ = 4.22×10⁻²² g. Divide by V.',
          ],
          solution: 'a = 0.3621 nm = 3.621×10⁻⁸ cm, V = a³ = 4.748×10⁻²³ cm³. Mass = 4 × 63.55 ÷ 6.022×10²³ = 4.221×10⁻²² g. Density = 4.221×10⁻²² ÷ 4.748×10⁻²³ = 8.89 ≈ 8.9 g/cm³. Measured: about 8.96.',
          after: 'Within one percent of the measured value, from nothing but a radius. That is how we trust the model.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you count the atoms in a BCC or FCC cell, and why is FCC denser?',
          example: 'Corner atoms count 1/8 each, face atoms 1/2, a center atom 1. BCC has 2 atoms, FCC has 4. FCC is denser because it fills 74% of the space; BCC fills 68%.',
        },
      },
      { say: "Next time we find out how anyone knows all this, because nobody has ever looked at an atom with an ordinary microscope." },
    ],
    recap: [
      'A crystal is a lattice with a basis; the unit cell is the smallest box that repeats. There are seven crystal systems and 14 Bravais lattices.',
      'Atoms per cell: SC 1, BCC 2, FCC 4, counting corners at 1/8 and faces at 1/2. Neighbors: 6, 8, 12.',
      'Edge from radius: SC 2R, BCC 4R/√3, FCC 2√2 R. Packing: 0.52, 0.68, 0.74.',
      'Density = n × A ÷ (a³ × N_A) links the model to a number you can measure.',
    ],
    words: [
      { term: 'unit cell', means: 'the smallest box of atoms that repeats to build the crystal' },
      { term: 'lattice', means: 'a grid of identical points; place a basis of atoms on each point to make a crystal' },
      { term: 'coordination number', means: 'how many nearest neighbors touch one atom' },
      { term: 'atomic packing factor', means: 'the fraction of a cell’s volume filled by atoms' },
      { term: 'BCC / FCC / HCP', means: 'body-centered cubic, face-centered cubic and hexagonal close-packed structures' },
      { term: 'Bravais lattices', means: 'the 14 distinct ways to arrange lattice points in space' },
    ],
    homework: {
      deed: 'Compute the density of iron from its BCC cell and compare',
      how: 'Iron is BCC, R = 0.124 nm, A = 55.85 g/mol. Find a = 4R/√3, then V = a³, then density = 2 × A ÷ (V × 6.022×10²³), keeping units in cm. Look up iron\'s measured density and write the percent difference. (You should land near 7.9 g/cm³.)',
      link: 'https://www.doitpoms.ac.uk/tlplib/crystallography3/index.php',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mse301-2',
    title: 'Diffraction and how we see atoms',
    minutes: 13,
    goals: [
      'Use Bragg’s law to relate peak angle to plane spacing',
      'Label planes with Miller indices and find their spacing in a cubic crystal',
      'Tell BCC from FCC using the pattern of diffraction peaks',
    ],
    steps: [
      {
        say: "Atoms sit a quarter of a nanometer apart. Visible light is two thousand times longer in wavelength, so it cannot resolve them. We use diffraction.",
        board: {
          title: 'Diffraction',
          lines: [
            'Light cannot resolve atom spacing',
            'X-rays have wavelengths of ~0.1 nm',
            'Planes of atoms scatter and reinforce: Bragg’s law',
            'The pattern of peaks identifies the structure',
          ],
        },
      },
      { say: "In 1912 Max von Laue's team saw X-rays make spot patterns through a crystal. In 1913 William Lawrence Bragg and his father turned that into a ruler." },
      {
        say: "X-rays bounce off neighboring planes of atoms. The wave from the lower plane travels farther. When the extra path is whole wavelengths, the waves add.",
        board: {
          title: "Bragg's law",
          lines: [
            'n λ = 2 d sin θ',
            'λ = X-ray wavelength   d = spacing between planes',
            'θ = angle between the beam and the planes',
            'n = 1, 2, 3 …   (use n = 1)',
            'Instruments record the peak at 2θ, not θ',
          ],
        },
      },
      { say: "A common X-ray tube is copper. Its main line has a wavelength of 0.1542 nm. Keep that number. Nearly every lab diffractometer uses it." },
      {
        check: {
          ask: 'Using the same X-rays, a peak shows at a larger angle. What does that say about the plane spacing d?',
          replies: ['d is smaller', 'd is larger', 'd is unchanged', 'Nothing; angle is unrelated to d'],
          right: 0,
          why: 'In sin θ = λ ÷ 2d, a larger angle means a larger sine, so a smaller d. Closely spaced planes diffract at high angles.',
        },
      },
      {
        say: "Which planes? Crystals have many families of planes. We label them with Miller indices, three small integers in parentheses.",
        board: {
          title: 'Miller indices (hkl)',
          lines: [
            'Find where the plane cuts the axes: a, b, c fractions',
            'Take the reciprocals, clear fractions, no common factor',
            'Cuts at 1, ∞, ∞  →  (1 0 0)   a face of the cube',
            'Cuts at 1, 1, ∞  →  (1 1 0)   a diagonal slice',
            'Cuts at 1, 1, 1  →  (1 1 1)   a corner-cutting plane',
          ],
        },
      },
      {
        say: "For a cubic crystal with edge a, the spacing of the (hkl) planes has a neat formula. Then Bragg's law gives where each peak should appear.",
        board: {
          title: 'Cubic spacing, worked example',
          lines: [
            'd(hkl) = a ÷ √(h² + k² + l²)',
            'Iron (BCC): a = 0.2866 nm, plane (110)',
            'd = 0.2866 ÷ √2 = 0.2027 nm',
            'sin θ = 0.1542 ÷ (2 × 0.2027) = 0.380',
            'θ = 22.4°, so the peak sits at 2θ = 44.7°',
          ],
        },
      },
      { say: "Electrons and neutrons diffract too, by the same law. Electrons probe surfaces and thin samples; neutrons can find light atoms like hydrogen." },
      { pause: "Any questions about Miller indices? They look odd at first. They are just a naming system, like street addresses for planes." },
      {
        say: "Not every plane makes a peak; atoms inside the cell can cancel it. BCC keeps only h + k + l even. FCC needs h, k and l all odd or all even.",
        board: {
          title: 'Which peaks appear',
          lines: [
            'BCC: 110, 200, 211, 220 …   (h+k+l even)',
            'FCC: 111, 200, 220, 311 …   (all odd or all even)',
            'Compare sin²θ of successive peaks:',
            'BCC ratios 1 : 2 : 3 : 4 …',
            'FCC ratios 3 : 4 : 8 : 11 …',
          ],
        },
      },
      {
        check: {
          ask: 'A pattern from a cubic metal has its first three peaks with sin²θ in the ratio 3 : 4 : 8. Which lattice?',
          replies: ['Simple cubic', 'BCC', 'FCC', 'HCP'],
          right: 2,
          why: 'The 3 : 4 : 8 sequence belongs to the (111), (200) and (220) peaks, which FCC allows. BCC would give 1 : 2 : 3.',
        },
      },
      { say: "Caution: simple cubic also starts 1 : 2 : 3 and differs only at the seventh peak. Almost no metal is simple cubic, so early peaks settle BCC or FCC." },
      { say: "A powder holds millions of tiny crystals pointing every way, so every allowed family makes a peak. The set of peaks is a fingerprint of the material." },
      { say: "A quick check on the math: sin θ can never exceed 1, so λ must be less than 2d. That is why X-rays work and visible light does not." },
      { say: "Peak positions give the lattice type and edge a. Widths hint at crystal size. Shifted peaks reveal strain or an element dissolved in the metal." },
      {
        lab: {
          title: 'Reading a pattern: grating and powder trace',
          at: 0,
          intro: "Back to the demonstration table. First a laser through a fine grating, our stand-in for a crystal. Then Esther's powder pattern from a bar of iron.",
          steps: [
            {
              do: 'Shine the laser through a coarse grating',
              see: 'A row of red dots spreads across the wall, close together. The wide-spaced lines of the grating give narrowly spaced dots.',
            },
            {
              do: 'Swap in a finer grating',
              ask: 'The new grating has lines closer together. What happens to the dots?',
              replies: ['They spread farther apart', 'They move closer together', 'They stay where they are'],
              right: 0,
              why: 'Diffraction is inverse: smaller spacing in the object, larger angles in the pattern. That is Bragg’s law too, since a smaller d makes a larger θ.',
            },
            {
              do: 'Read the iron powder trace',
              see: 'Esther holds up the chart. Three strong peaks with copper X-rays, at 2θ = 44.7°, 65.0° and 82.3°. Their sin²θ values come to 0.145, 0.289 and 0.433.',
            },
            {
              do: 'Take the ratios',
              ask: 'Iron is either BCC or FCC. The three sin²θ values are in the ratio 1 : 2 : 3. Which lattice is it?',
              replies: ['BCC', 'FCC'],
              right: 0,
              why: 'A 1 : 2 : 3 progression is the BCC signature: the (110), (200) and (211) peaks. An FCC metal gives 3 : 4 : 8 instead.',
            },
          ],
          record: 'In your own words: why do closely spaced planes show up at large angles?',
          after: 'You just identified a crystal structure from a few numbers. Labs do this every day.',
        },
      },
      {
        solve: {
          title: 'Plane spacing from a peak',
          prompt: 'Copper X-rays, λ = 0.154 nm, give a first-order peak at 2θ = 40.0°. Use Bragg’s law with n = 1 to find the plane spacing d in nanometers. (sin 20° = 0.3420)',
          answer: 0.225,
          tolerance: 0.002,
          unit: 'nm',
          hints: [
            'The instrument gives 2θ, so θ = 20.0°.',
            'd = λ ÷ (2 sin θ) = 0.154 ÷ (2 × 0.3420).',
          ],
          solution: 'θ = 40.0° ÷ 2 = 20.0°. d = λ ÷ (2 sin θ) = 0.154 ÷ (2 × 0.3420) = 0.154 ÷ 0.6840 = 0.225 nm.',
          after: 'Forget to halve 40° and you get a wrong answer by a wide margin. Always convert 2θ to θ first.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how a diffraction pattern tells you the crystal structure of a metal.',
          look: ['peaks', 'angle', 'spacing', 'planes', 'pattern'],
          model: 'X-rays reflect from planes of atoms and add up only at angles satisfying Bragg’s law. Each peak’s angle gives a plane spacing, and which peaks appear (and their ratios) reveals the lattice type, such as BCC or FCC.',
        },
      },
      { say: "Diffraction is how we know DNA's shape, a drug's structure and a turbine blade's grains. Same law, bigger tools." },
    ],
    recap: [
      'Bragg’s law nλ = 2d sin θ links the angle of a diffraction peak to the spacing of atomic planes.',
      'Miller indices (hkl) name plane families; in a cubic crystal d = a ÷ √(h² + k² + l²).',
      'BCC allows h + k + l even; FCC allows all odd or all even. The ratio of sin²θ for the first peaks tells which.',
      'Peak positions give structure and lattice size; width and shift reveal crystal size, strain and dissolved atoms.',
    ],
    words: [
      { term: 'diffraction', means: 'waves scattering from a regular pattern and reinforcing at particular angles' },
      { term: 'Bragg’s law', means: 'nλ = 2d sin θ, the condition for a diffraction peak' },
      { term: 'Miller indices', means: 'the integers (hkl) that name a family of crystal planes' },
      { term: 'plane spacing (d)', means: 'the distance between neighboring parallel planes of atoms' },
      { term: 'powder diffraction', means: 'diffraction from many tiny randomly turned crystals, giving a set of peaks' },
      { term: 'selection rule', means: 'a rule saying which (hkl) planes give a peak for a given lattice' },
    ],
    homework: {
      deed: 'Predict the first three peaks of aluminum and check against data',
      how: 'Aluminum is FCC with a = 0.4050 nm. For the (111), (200) and (220) planes, find d = a ÷ √(h²+k²+l²), then θ from sin θ = 0.1542 ÷ 2d, then 2θ. Look up a reference pattern for aluminum with copper X-rays and compare. (You should land near 38.5°, 44.8° and 65.2°.)',
      link: 'https://www.doitpoms.ac.uk/tlplib/xray-diffraction/index.php',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mse301-3',
    title: 'Point, line and surface defects',
    minutes: 13,
    goals: [
      'Name the main point, line and surface defects in a crystal',
      'Compute the equilibrium fraction of vacancies at a temperature',
      'Explain why dislocations make metals weak and how blocking them strengthens',
    ],
    steps: [
      {
        say: "So far crystals were perfect. Real ones never are. The surprise of materials science: the flaws, not the perfect pattern, decide how a metal behaves.",
        board: {
          title: 'Crystal Defects',
          lines: [
            'Point defects: zero-dimensional',
            'Line defects: dislocations',
            'Surface defects: grain boundaries',
            'Defects control strength and flow',
          ],
        },
      },
      { say: "Start small. A point defect involves one atom site. There are two simple kinds, a missing atom and an extra one." },
      {
        say: "Atoms vibrate, and now and then one jumps out of its site. Heat makes vacancies, and the hotter the metal, the more of them.",
        board: {
          title: 'Point defects',
          lines: [
            'Vacancy: an empty atom site',
            'Self-interstitial: an extra atom squeezed between sites',
            'Substitutional impurity: a foreign atom on a site',
            'Interstitial impurity: a small atom in a gap (C in Fe)',
            'Vacancy fraction  N_v/N = exp( −Q_v / kT )',
          ],
        },
      },
      {
        say: "Here k is Boltzmann's constant, 8.617×10⁻⁵ eV per kelvin, and T is in kelvin. Q_v is the energy to make one vacancy.",
        board: {
          title: 'Vacancies in gold at 1000 K',
          lines: [
            'Q_v ≈ 0.9 eV,   k = 8.617 × 10⁻⁵ eV/K,   T = 1000 K',
            'kT = 0.08617 eV',
            'Q_v / kT = 10.44',
            'exp(−10.44) = 2.9 × 10⁻⁵',
            'About 29 vacancies per million atoms',
          ],
        },
      },
      {
        check: {
          ask: 'The same gold is heated from 1000 K to 1200 K. What happens to the vacancy fraction?',
          replies: ['It rises a lot, since the exponent gets smaller', 'It stays the same', 'It falls', 'It rises only by 20%'],
          right: 0,
          why: 'Q_v/kT shrinks as T grows, so exp(−Q_v/kT) rises steeply. Vacancies depend exponentially on temperature. Here a 20% rise in T multiplies them almost six times.',
        },
      },
      {
        say: "Now the big one, the dislocation. The simplest kind, an edge dislocation, is an extra half-plane of atoms. The line is where the half-plane ends.",
        board: {
          title: 'Line defects',
          lines: [
            'Edge dislocation: an extra half-plane of atoms',
            'Screw dislocation: planes spiral like a ramp',
            'Burgers vector b: size and direction of the slip step',
            'Slip: a dislocation glides on a plane, a bit at a time',
          ],
        },
      },
      { say: "Here is why it matters. To slide a whole plane over its neighbor, you would break every bond at once. A dislocation moves one row of bonds at a time." },
      { say: "It is like moving a rug by pushing a wrinkle across it. Real metals yield at stresses far below what a perfect crystal would need." },
      { say: "Dislocations are not rare. A well-annealed metal has kilometers of dislocation line in every cubic centimeter, and a cold-worked one far more." },
      { pause: "Questions about dislocations? They are strange to picture. Take a moment, then keep going." },
      { say: "A metallurgist's habit: whenever a strength number changes, ask what the dislocations are doing." },
      {
        say: "Plastic deformation is dislocation motion. So to make a metal stronger, you stop dislocations from moving. Every strengthening trick does that.",
        board: {
          title: 'Strengthening = blocking dislocations',
          lines: [
            'Work hardening: more dislocations tangle each other',
            'Solid solution: foreign atoms snag the glide',
            'Precipitates: tiny hard particles in the way',
            'Grain refinement: boundaries stop dislocations',
            'Hall-Petch:  σy = σ0 + k / √d   (d = grain size)',
          ],
        },
      },
      {
        say: "Now surface defects. A grain boundary is where two crystals of different orientation meet. Smaller grains mean more boundaries and a stronger metal.",
        board: {
          title: 'Surface (planar) defects',
          lines: [
            'Grain boundary: where two crystal orientations meet',
            'Free surface: atoms with missing neighbors',
            'Twin boundary: a mirror-image seam in the crystal',
            'Stacking fault: one layer out of sequence',
          ],
        },
      },
      {
        check: {
          ask: 'Why does making the grains in a steel smaller usually make it stronger?',
          replies: ['Grain boundaries block dislocation motion', 'Smaller grains have fewer atoms', 'Boundaries are very hard crystals', 'Smaller grains remove all vacancies'],
          right: 0,
          why: 'A moving dislocation must change direction at a boundary, and that costs stress. More boundaries mean more obstacles, so the yield strength rises. That is Hall-Petch.',
        },
      },
      {
        lab: {
          title: 'Bend, harden, anneal',
          at: 1,
          intro: "Come to the furnace. Esther has a length of soft copper wire. We will bend it, watch it harden, then heat it and see the defects heal.",
          steps: [
            {
              do: 'Bend the soft wire once',
              see: 'It bends easily in your fingers and stays bent. Dislocations glide easily through the clean, soft copper.',
            },
            {
              do: 'Straighten and bend it again, several times',
              see: 'Each bend takes more force. The wire feels stiffer and springier at the kink. After a dozen bends it is hard to move.',
            },
            {
              do: 'Explain the stiffness',
              ask: 'Why does the wire get harder as you bend it?',
              replies: ['Bending makes more dislocations that tangle and block each other', 'The copper changes into a different metal', 'The wire heats up and contracts'],
              right: 0,
              why: 'Plastic bending creates new dislocations. They pile up and tangle, so it takes more stress to move them. This is work hardening.',
            },
            {
              do: 'Heat the wire in the furnace',
              see: 'Esther holds the wire in the furnace at about 400 °C for fifteen minutes and lets it cool. When it comes out, a bend takes little force again. It is soft.',
            },
            {
              do: 'Explain the softening',
              ask: 'What did the heat do?',
              replies: ['Atoms rearranged; the tangled dislocations were removed', 'It added more dislocations', 'It froze the dislocations in place'],
              right: 0,
              why: 'Heat gives atoms the energy to rearrange. New, nearly defect-free grains grow (recrystallization), so the metal is soft again. This is annealing.',
            },
          ],
          record: 'In your own words: how did you add dislocations to the wire, and how did you take them away?',
          after: 'Same metal, same shape, opposite hardness. The only difference was the defects inside.',
        },
      },
      {
        solve: {
          title: 'Vacancies per million atoms',
          prompt: 'Gold at 1000 K has vacancy formation energy Q_v = 0.9 eV. Use `N_v/N = exp(−Q_v/kT)` with k = 8.617×10⁻⁵ eV/K. How many vacancies per million atoms? (e^−10.44 = 2.9×10⁻⁵.)',
          answer: 29,
          tolerance: 1.5,
          unit: 'per million',
          hints: [
            'kT = 8.617×10⁻⁵ × 1000 = 0.08617 eV. Divide Q_v by it: 0.9 ÷ 0.08617 = 10.44.',
            'exp(−10.44) = 2.9×10⁻⁵, which is 29 in a million.',
          ],
          solution: 'kT = 0.08617 eV. Q_v/kT = 0.9 ÷ 0.08617 = 10.44. N_v/N = exp(−10.44) = 2.9×10⁻⁵ = 29 per million atoms.',
        },
      },
      {
        solve: {
          title: 'Strength from grain size (Hall-Petch)',
          prompt: 'For a certain alloy (illustrative numbers) σ0 = 60 MPa and k = 0.60 MPa·√m. Use `σy = σ0 + k/√d` with grains d = 25 µm = 25×10⁻⁶ m. Find the yield strength in MPa.',
          answer: 180,
          unit: 'MPa',
          hints: [
            '√d = √(25×10⁻⁶) = 0.005 m^½, so 1/√d = 200.',
            'k/√d = 0.60 × 200 = 120 MPa. Add σ0.',
          ],
          solution: '√(25×10⁻⁶) = 0.005, so 1/√d = 200. σy = 60 + 0.60 × 200 = 60 + 120 = 180 MPa.',
          after: 'Halve the grain size and 1/√d rises by about 41 percent. Fine grains are one of the cheapest ways to make metal strong.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one point, one line and one surface defect, and what each does to a metal.',
          example: 'A vacancy lets atoms move; a dislocation lets the metal bend and, when tangled, harden; a grain boundary blocks dislocations and strengthens.',
        },
      },
      { say: "Point, line, surface. Defects are not damage. They are the controls on the machine, and metallurgists learn to set them on purpose." },
    ],
    recap: [
      'Point defects: vacancies, interstitials and impurities. The vacancy fraction exp(−Q_v/kT) rises steeply with temperature.',
      'A dislocation is a line defect that lets a metal deform at far lower stress than a perfect crystal would.',
      'Every strengthening method blocks dislocation motion: work hardening, solid solution, precipitates, fine grains (Hall-Petch).',
      'Grain boundaries, free surfaces and twins are surface defects; annealing removes dislocations and softens a metal.',
    ],
    words: [
      { term: 'vacancy', means: 'an atom site left empty' },
      { term: 'dislocation', means: 'a line defect, such as an extra half-plane of atoms, whose motion deforms the metal' },
      { term: 'Burgers vector', means: 'the size and direction of the lattice step that a dislocation carries' },
      { term: 'work hardening', means: 'getting stronger by plastic deformation as dislocations multiply and tangle' },
      { term: 'grain boundary', means: 'the surface where two crystals of different orientation meet' },
      { term: 'annealing', means: 'heating to remove defects and soften a metal' },
      { term: 'Hall-Petch relation', means: 'yield strength rises as grain size falls: σy = σ0 + k/√d' },
    ],
    homework: {
      deed: 'Work-harden a paper clip and a copper wire at home',
      how: 'Bend a steel paper clip back and forth at one spot, counting bends until it gets harder to bend and snaps, noting how the force feels. Then bend a length of copper wire stripped from an old, unplugged cable the same way and compare. Write one paragraph linking what you felt to dislocations. Leave annealing to the lab: a stove or torch flame is a burn and fire risk.',
      link: 'https://www.doitpoms.ac.uk/tlplib/dislocations/index.php',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mse301-4',
    title: 'Diffusion and solid-state reactions',
    minutes: 13,
    goals: [
      'Explain how atoms move through a solid and why temperature matters so much',
      'Use D = D0 exp(−Q/RT) and the √(Dt) scaling to estimate how far atoms travel',
      'Describe real uses: carburizing, doping and oxide growth',
    ],
    steps: [
      {
        say: "A solid looks still. It is not. Atoms hop between sites all the time and slowly drift. That is diffusion, and it case-hardens steel and makes chips.",
        board: {
          title: 'Diffusion in Solids',
          lines: [
            'Atoms hop: vacancy and interstitial mechanisms',
            'Fick’s laws: how fast concentration evens out',
            'D depends on temperature: Arrhenius',
            'Depth of penetration grows as √(Dt)',
          ],
        },
      },
      {
        say: "Two ways to hop. By vacancy: an atom steps into an empty neighbor site. By interstitial: a small atom slips through the gaps, no vacancy needed.",
        board: {
          title: 'Mechanisms',
          lines: [
            'Vacancy: big atoms; needs an empty site next door',
            'Interstitial: small atoms (C, N, H) squeeze between atoms',
            'Interstitials are much faster than vacancy hops',
            'Both need energy to push past neighbors: Q',
          ],
        },
      },
      {
        say: "Diffusion runs down a concentration slope, from high to low. Fick's first law says the flux is proportional to the slope.",
        board: {
          title: "Fick's first law",
          lines: [
            'J = − D × dC/dx',
            'J = flux: atoms crossing per area per second',
            'dC/dx = concentration gradient',
            'D = diffusion coefficient (m²/s)',
            'The minus sign: flow goes downhill in concentration',
          ],
        },
      },
      {
        check: {
          ask: 'Carbon is high at the surface of a steel part and low in the middle. Which way does carbon diffuse?',
          replies: ['From the surface inward', 'From the middle outward', 'It does not move', 'Along the surface only'],
          right: 0,
          why: 'Diffusion goes down the concentration gradient, from high to low. That is exactly how carburizing puts carbon into a surface.',
        },
      },
      {
        say: "D is not a constant. It climbs steeply with temperature, because more atoms have the energy to jump. Copy the Arrhenius form.",
        board: {
          title: 'How D depends on temperature',
          lines: [
            'D = D0 × exp( −Q / RT )',
            'Q = activation energy (J/mol),  R = 8.314 J/(mol·K)',
            'T in kelvin!   (°C + 273)',
            'Carbon in FCC iron: D0 = 2.3×10⁻⁵ m²/s, Q = 148 kJ/mol',
            'At 1200 K:  D = 8.3 × 10⁻¹² m²/s',
          ],
        },
      },
      { say: "Check that number. Q/RT = 148,000 ÷ (8.314 × 1200) = 14.83. Then exp(−14.83) is about 3.6×10⁻⁷. Times D0 gives 8.3×10⁻¹²." },
      { say: "Raise the furnace by 100 K, from 1100 to 1200 K, and D goes up nearly fourfold. This is why heat treating is done hot." },
      { say: "The Arrhenius form shows up in reaction rates, turbine-blade creep, even battery aging. Plot ln D against 1/T and you get a straight line." },
      { pause: "Questions on the Arrhenius form? The exponent is where all the temperature sensitivity lives." },
      { say: "The slope of that line is −Q/R. That is how labs measure Q: run at a few temperatures, plot, read the slope." },
      {
        say: "How far do atoms travel? You do not need Fick's second law in full. A rule of thumb works: distance grows with the square root of time.",
        board: {
          title: 'The √(Dt) rule',
          lines: [
            'Typical diffusion distance  x ≈ √(D × t)',
            'Twice the time:  √2 = 1.41 times deeper',
            'Four times the time: twice as deep',
            'Carburizing profile: (Cx − C0) / (Cs − C0) = 1 − erf(x / 2√(Dt))',
            'Same Dt, same profile shape.',
          ],
        },
      },
      {
        check: {
          ask: 'A carburized case is 0.4 mm deep after 2 hours. About how long for a case 0.8 mm deep, same temperature?',
          replies: ['4 hours', '8 hours', '2.8 hours', '16 hours'],
          right: 1,
          why: 'Depth goes as √t, so double the depth takes four times the time: 2 × 4 = 8 hours. Doubling the time only gives about 41% more depth.',
        },
      },
      {
        say: "Diffusion also runs reactions in solids. A product layer grows between two solids, fed by atoms diffusing through the layer already there.",
        board: {
          title: 'Solid-state reactions',
          lines: [
            'Oxide scale on hot metal: thickness² ∝ time',
            'Carburizing: diffuse carbon in for a hard surface',
            'Doping silicon: diffuse boron or phosphorus in a chip',
            'Sintering: powder bonds as atoms move to the contacts',
            'Slower as the layer thickens: it must be crossed',
          ],
        },
      },
      { say: "Diffusion also rules a chip. Dopants are implanted near the silicon's surface, then heated near 1000 °C, and diffusion sets their final depth." },
      {
        lab: {
          title: 'Carburizing steel bars',
          at: 1,
          intro: "Come to the furnace. Esther packed low-carbon steel bars in carbon-rich powder. Some cooked two hours, some eight. We will cut them and look.",
          steps: [
            {
              do: 'Pull the two-hour bar and cut it',
              see: 'Esther polishes and etches the cut face. A dark ring appears at the surface, about three-tenths of a millimeter thick, around a lighter core. The ring is high-carbon steel: the case.',
            },
            {
              do: 'Pull the eight-hour bar and cut it',
              ask: 'The eight-hour bar sat four times as long at the same temperature. About how thick is its case?',
              replies: ['About twice as thick', 'About four times as thick', 'The same thickness'],
              right: 0,
              why: 'Depth grows as √t. Four times the time gives √4 = 2 times the depth, about six-tenths of a millimeter. Time is a slow way to buy depth.',
            },
            {
              do: 'Check a bar run 100 K cooler for eight hours',
              see: 'Its case is much thinner, about half as deep as the hot eight-hour bar. Diffusion slowed a lot.',
            },
            {
              do: 'Explain the cooler bar',
              ask: 'Why did a modest drop in temperature cut the depth so much?',
              replies: ['D falls exponentially with temperature, so far fewer carbon jumps', 'Carbon prefers the cooler air', 'The bar absorbed less heat in total'],
              right: 0,
              why: 'D = D0 exp(−Q/RT). A 100 K drop cuts D by nearly four times, and depth goes with √(Dt), so the case is about half as deep.',
            },
          ],
          record: 'In your own words: how would you get a deeper case, and what would each choice cost?',
          after: 'Gears, bearings and camshafts are carburized exactly like this: hard skin, tough core.',
        },
      },
      {
        solve: {
          title: 'How far does carbon travel?',
          prompt: 'At 1200 K carbon in FCC iron has D = 8.3×10⁻¹² m²/s. Estimate the diffusion distance x ≈ √(Dt) after 4 hours, in millimeters. (4 h = 14,400 s.)',
          answer: 0.35,
          tolerance: 0.02,
          unit: 'mm',
          hints: [
            'D × t = 8.3×10⁻¹² × 14,400 = 1.2×10⁻⁷ m².',
            'Square root: about 3.5×10⁻⁴ m. Convert to mm (×1000).',
          ],
          solution: 'Dt = 8.3×10⁻¹² × 14,400 = 1.195×10⁻⁷ m². √(Dt) = 3.46×10⁻⁴ m = 0.35 mm.',
          after: 'Barely a third of a millimeter in four hours. Atoms in solids are patient.',
        },
      },
      {
        solve: {
          title: 'Time for a deeper case',
          prompt: 'A case reaches 0.5 mm after 3 hours at a fixed temperature. How many hours at that temperature for a 1.5 mm case? Remember depth ∝ √t.',
          answer: 27,
          unit: 'hours',
          hints: [
            'Depth must triple: from 0.5 mm to 1.5 mm.',
            'Since depth goes as √t, time goes as depth squared: 3² = 9 times as long.',
          ],
          solution: 'Depth ratio = 1.5 ÷ 0.5 = 3. Time scales as the square: 3² = 9. Time = 9 × 3 h = 27 hours.',
          after: 'Triple the depth costs nine times the time. That is why heat-treat shops watch the clock and the thermometer.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a hotter furnace speeds diffusion so much more than a longer cook.',
          look: ['exponential', 'temperature', 'D', 'square root', 'time'],
          model: 'D = D0 exp(−Q/RT) rises exponentially with temperature, so a modest increase multiplies D several times. Depth only grows as the square root of time, so waiting longer pays off slowly.',
        },
      },
      { say: "That closes our look at crystals: arrangement, diffraction, flaws and atom motion. Next, MSE 302 puts it all to work on steel." },
    ],
    recap: [
      'Atoms diffuse by vacancy hops or, for small atoms like carbon, through interstitial gaps; Fick’s first law is J = −D dC/dx.',
      'D = D0 exp(−Q/RT) with T in kelvin: a small rise in temperature raises D steeply.',
      'Diffusion distance scales as √(Dt): twice as deep takes four times as long.',
      'Carburizing, doping chips, oxide scales and sintering are all diffusion-controlled solid-state processes.',
    ],
    words: [
      { term: 'diffusion', means: 'the drift of atoms through a material from high to low concentration' },
      { term: "Fick's first law", means: 'J = −D dC/dx: flux is proportional to the concentration gradient' },
      { term: 'diffusion coefficient (D)', means: 'how fast atoms spread, in m²/s; it rises sharply with temperature' },
      { term: 'activation energy (Q)', means: 'the energy barrier an atom must overcome to hop' },
      { term: 'interstitial diffusion', means: 'small atoms moving through the gaps between larger atoms' },
      { term: 'carburizing', means: 'diffusing carbon into a steel surface to make a hard case' },
    ],
    homework: {
      deed: 'Estimate diffusion distances with D = D0 exp(−Q/RT)',
      how: 'Using D0 = 2.3×10⁻⁵ m²/s and Q = 148 kJ/mol for carbon in FCC iron, compute D at 1100 K and 1300 K (R = 8.314, T in kelvin). For each, find √(Dt) after 4 hours in mm. Write one sentence on how temperature compares with time as a lever. (D at 1100 K is about 2×10⁻¹² m²/s.)',
      link: 'https://www.doitpoms.ac.uk/tlplib/diffusion/index.php',
    },
  },
  // ═════════════════════════ UNIT 2 · PRACTICE ═════════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mse301-5',
    title: 'Practice: naming a metal from its cell and density',
    minutes: 13,
    goals: [
      'Work out how many atoms a cell holds from its density and edge',
      'Compute the density of an HCP metal from a and c',
      'Catch the unit slips that wreck most density answers',
    ],
    steps: [
      {
        say: "In unit 1 you went from a cell to a density. Today we run it backward too, the way a lab checks an unknown sample. More doing, less talk.",
        board: {
          title: 'MSE 301 · Lesson 5: Cells and density, in real life',
          lines: [
            'Forward: cell → density',
            'Backward: density + edge → atoms per cell → BCC or FCC',
            'HCP: six atoms in a hexagonal prism',
            'The three slips that ruin answers',
          ],
        },
      },
      {
        say: "Here is the backward trick. Rearrange the density formula for n. If n comes out near 2 it is BCC, near 4 it is FCC.",
        board: {
          title: 'Solve for n',
          lines: [
            'n = ρ × a³ × N_A ÷ A',
            'Tungsten: ρ = 19.3 g/cm³, a = 0.3165 nm, A = 183.84',
            'a = 3.165 × 10⁻⁸ cm,  a³ = 3.171 × 10⁻²³ cm³',
            'n = 19.3 × 3.171e-23 × 6.022e23 ÷ 183.84 = 2.00',
            'Two atoms per cell: tungsten is BCC',
          ],
        },
      },
      { say: "That is a worked example. A real answer is never exactly 2 or 4, but it should land within a few percent. If you get 3.1, look for a slip." },
      { say: "Labs do exactly this when a supplier's certificate is missing or doubtful. A balance, a caliper and an X-ray scan settle what the metal is." },
      {
        say: "The slips are always the same three. Check every answer against this list before you trust it.",
        board: {
          title: 'The three common slips',
          lines: [
            '1. nm to cm: 1 nm = 10⁻⁷ cm, not 10⁻⁹',
            '2. Forgetting to cube a: V = a³, not a',
            '3. Wrong n: corners 1/8, faces 1/2, center 1',
            'Sanity check: metals run about 0.5 to 22.6 g/cm³',
          ],
        },
      },
      {
        check: {
          ask: 'You compute a metal’s density and get 8,900 g/cm³. What most likely went wrong?',
          replies: ['A unit slip in the length conversion', 'The metal is unusually dense', 'You used the wrong Avogadro number', 'Nothing; it is fine'],
          right: 0,
          why: 'No solid is anywhere near that dense; osmium, the densest, is about 22.6 g/cm³. A factor of a thousand off almost always means nm, m or cm were mixed up.',
        },
      },
      {
        solve: {
          title: 'BCC or FCC? You do one',
          prompt: 'An unknown cubic metal has a = 0.4078 nm, density 19.3 g/cm³ and atomic mass 196.97 g/mol. How many atoms are in its unit cell? (Round to the nearest whole number.)',
          answer: 4,
          hints: [
            'a = 4.078 × 10⁻⁸ cm. Cube it: about 6.78 × 10⁻²³ cm³.',
            'n = 19.3 × 6.78×10⁻²³ × 6.022×10²³ ÷ 196.97. It comes to about 4.0.',
          ],
          solution: 'a³ = (4.078×10⁻⁸)³ = 6.782×10⁻²³ cm³. n = 19.3 × 6.782×10⁻²³ × 6.022×10²³ ÷ 196.97 = 4.00. Four atoms per cell: FCC. The metal is gold.',
          after: 'Gold and tungsten have the same density, yet different structures. Density alone never tells you the cell; the edge does.',
        },
      },
      { say: "Notice the order of work. Convert first, then cube, then multiply, then divide. Write each line with its units so a reader can follow it." },
      {
        say: "Now the hexagonal cell. It is a six-sided prism holding six atoms. Its volume uses both a and c.",
        board: {
          title: 'HCP density',
          lines: [
            'Atoms per cell: 12 corners × 1/6 + 2 faces × 1/2 + 3 = 6',
            'Cell volume: V = (3√3 ÷ 2) × a² × c',
            'Ideal c/a = 1.633 for touching spheres',
            'Magnesium: a = 0.3209 nm, c = 0.5211 nm, A = 24.31',
          ],
        },
      },
      { say: "Real HCP metals stray from the ideal ratio. Magnesium is close at 1.62. Zinc is long at 1.86, titanium short at 1.59. It changes how they deform." },
      { say: "Count the six atoms once yourself. Twelve corners shared six ways, two face centers shared two ways, and three atoms wholly inside." },
      {
        solve: {
          title: 'The density of magnesium',
          prompt: 'Magnesium is HCP with a = 0.3209 nm, c = 0.5211 nm, A = 24.31 g/mol and six atoms per cell. Use `V = (3√3 ÷ 2) a² c`. Find its density in g/cm³.',
          answer: 1.74,
          tolerance: 0.02,
          unit: 'g/cm³',
          hints: [
            'In cm: a = 3.209×10⁻⁸, c = 5.211×10⁻⁸. 3√3 ÷ 2 = 2.598.',
            'V = 2.598 × (3.209×10⁻⁸)² × 5.211×10⁻⁸ = 1.394×10⁻²² cm³. Mass = 6 × 24.31 ÷ 6.022×10²³.',
          ],
          solution: 'V = 2.598 × 1.0298×10⁻¹⁵ × 5.211×10⁻⁸ = 1.394×10⁻²² cm³. Mass = 6 × 24.31 ÷ 6.022×10²³ = 2.422×10⁻²² g. Density = 2.422 ÷ 1.394 = 1.74 g/cm³. Measured: 1.74.',
          after: 'Spot on. That low density is why magnesium shows up in laptop cases and car seat frames.',
        },
      },
      { say: "Check your own work three ways. Units at every line. Order of magnitude against a known metal. And, when you can, a measured value." },
      { say: "Now let us measure a real block, so you can see a calculated density and a weighed one side by side." },
      {
        lab: {
          title: 'Weighing an unknown metal in water',
          at: 0,
          intro: "Come to the demonstration table. Esther has a balance, a beaker of water and an unmarked metal block. We will measure its density the old way.",
          steps: [
            { do: 'Weigh the block in air', see: 'The balance reads 89.6 g. Esther tares it, then hangs the block on a fine thread under the balance.' },
            { do: 'Weigh it hanging in water', see: 'Fully under water, not touching the beaker, it reads 79.6 g. The water pushes up with the weight of the water it displaces.' },
            {
              do: 'Work out its volume and density',
              ask: 'The lost 10.0 g is displaced water, at 1.00 g/cm³. What is the density?',
              replies: ['8.96 g/cm³', '7.96 g/cm³', '10.0 g/cm³', '0.896 g/cm³'],
              right: 0,
              why: 'Volume = 10.0 g ÷ 1.00 g/cm³ = 10.0 cm³. Density = 89.6 ÷ 10.0 = 8.96 g/cm³. That matches copper.',
            },
            { do: 'Compare with the cell calculation', see: 'Your FCC copper estimate from lesson 1 was 8.89. Measured 8.96. Less than one percent apart, so the model and the block agree.' },
          ],
          record: 'In your own words: why does a metal block seem lighter in water, and how did that give its volume?',
          after: 'That is the Archimedes method. Labs still use it to check castings for hidden holes: a low density means porosity.',
        },
      },
      {
        check: {
          ask: 'A cast part measures 8.60 g/cm³, but solid copper is 8.96. What is the likely reason?',
          replies: ['It has hidden holes, or porosity', 'Its atoms are lighter', 'It switched to BCC', 'The water was too cold'],
          right: 0,
          why: 'The atoms and cell do not change. A low measured density means empty space inside: gas pores or shrinkage from casting. That is a real quality check.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for a density or atoms-per-cell problem, so you catch slips before you hand it in.',
          example: 'Convert nm to cm (× 10⁻⁷). Cube a. Use the right n. Is the answer between 0.5 and 23 g/cm³? Compare with a known value.',
        },
      },
      { pause: "Any questions on running the formula backward, or on the hexagonal cell?" },
      { say: "Next time you practice reading real diffraction patterns, peak by peak, the way a lab technician does." },
    ],
    recap: [
      'Running density backward, n = ρ a³ N_A ÷ A, tells BCC (2) from FCC (4).',
      'HCP holds six atoms; V = (3√3 ÷ 2) a² c. Magnesium comes out at 1.74 g/cm³.',
      'The common slips: nm to cm, forgetting to cube, the wrong n. Check against 0.5 to 23 g/cm³.',
      'Archimedes weighing gives a real density; a low one reveals porosity in a casting.',
    ],
    words: [
      { term: 'atoms per cell (n)', means: 'the number of whole atoms that belong to one unit cell' },
      { term: 'c/a ratio', means: 'the height of an HCP cell over its base edge; 1.633 for ideal stacking' },
      { term: 'Archimedes method', means: 'finding volume, and so density, from the weight lost in water' },
      { term: 'porosity', means: 'holes or empty space inside a solid part' },
      { term: 'order-of-magnitude check', means: 'testing whether an answer is roughly the right size before trusting it' },
    ],
    homework: {
      deed: 'Identify three metals as BCC or FCC from their density and edge',
      how: 'On paper or in a spreadsheet, compute n = ρ × a³ × N_A ÷ A for: chromium (7.19 g/cm³, a = 0.2884 nm, A = 52.00), nickel (8.91 g/cm³, a = 0.3524 nm, A = 58.69) and molybdenum (10.2 g/cm³, a = 0.3147 nm, A = 95.95). Name each structure. Then run your slip checklist on each line and save the page.',
      link: 'https://www.doitpoms.ac.uk/tlplib/crystallography3/index.php',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mse301-6',
    title: 'Practice: indexing a powder pattern',
    minutes: 13,
    goals: [
      'Index the peaks of an FCC powder pattern from first principles',
      'Find a lattice parameter from a single peak',
      'Estimate crystallite size from peak width with the Scherrer equation',
    ],
    steps: [
      {
        say: "In lesson 2 you met Bragg’s law and the peak rules. Today you index a real pattern, the way a lab technician does it every day.",
        board: {
          title: 'MSE 301 · Lesson 6: Indexing a pattern',
          lines: [
            'Read the peak positions in 2θ',
            'Halve them, take sin²θ, look at the ratios',
            'Match the allowed (hkl) for BCC or FCC',
            'Then find a, and estimate crystallite size',
          ],
        },
      },
      {
        say: "Here is aluminum, measured with copper X-rays, λ = 0.15406 nm. Five peaks. Watch me index them.",
        board: {
          title: 'Aluminum, Cu Kα',
          lines: [
            '2θ:  38.47   44.74   65.13   78.23   82.44',
            'FCC allowed: all even or all odd',
            'h²+k²+l²:  3   4   8   11   12',
            '(hkl):  (111) (200) (220) (311) (222)',
          ],
        },
      },
      { say: "The sin²θ values run in the ratio 3 : 4 : 8 : 11 : 12. That pattern belongs to FCC only. BCC would run 2 : 4 : 6 : 8 : 10." },
      { say: "Why ratios? Because sin²θ equals λ² over 4a², times h² + k² + l². Divide each by the first, and λ and a cancel out." },
      {
        check: {
          ask: 'A pattern’s sin²θ values run 2 : 4 : 6 : 8. Which structure is it?',
          replies: ['BCC', 'FCC', 'HCP', 'You cannot tell'],
          right: 0,
          why: 'BCC allows only h + k + l even: (110), (200), (211), (220), giving 2, 4, 6, 8. FCC starts 3, 4, 8.',
        },
      },
      {
        say: "Once a peak is indexed, it gives the lattice parameter. Use θ, not 2θ. That one slip causes more wrong answers than any other.",
        board: {
          title: 'a from one peak',
          lines: [
            'θ = 2θ ÷ 2',
            'd = λ ÷ (2 sin θ)',
            'a = d × √(h² + k² + l²)',
            'Best practice: use a high-angle peak; it is more precise',
          ],
        },
      },
      {
        solve: {
          title: 'The lattice parameter of aluminum',
          prompt: 'Aluminum’s (111) peak is at 2θ = 38.47° with λ = 0.15406 nm. Find the lattice parameter a in nm.',
          answer: 0.405,
          tolerance: 0.002,
          unit: 'nm',
          hints: [
            'θ = 19.235°, sin θ = 0.3295. d = 0.15406 ÷ (2 × 0.3295).',
            'd = 0.2338 nm. For (111), multiply by √3.',
          ],
          solution: 'θ = 19.235°, sin θ = 0.3295. d = 0.15406 ÷ 0.6589 = 0.2338 nm. a = 0.2338 × √3 = 0.4050 nm. The handbook value is 0.4049 nm.',
          after: 'Right on the handbook. If you got 0.20 or 0.79, check that you halved 2θ and took the square root of 3.',
        },
      },
      { say: "Labs fit every peak at once in software, and add a standard powder such as silicon to correct small angle errors. The idea is the same." },
      {
        say: "Peaks also have width. Tiny crystals, under about 100 nm, broaden them. The Scherrer equation turns the width into a size.",
        board: {
          title: 'Scherrer equation',
          lines: [
            't = K λ ÷ (β cos θ)',
            't = crystallite size,  K ≈ 0.9 (shape factor)',
            'β = peak width at half height, in RADIANS',
            'Subtract the instrument’s own width first',
          ],
        },
      },
      { say: "β must be in radians. Multiply degrees by π over 180. And the instrument itself broadens peaks, so labs measure a standard powder and subtract it." },
      { say: "Your turn. A nanopowder, the kind used in catalysts and battery materials, gives a wide peak. Size it." },
      {
        solve: {
          title: 'How big are the crystallites?',
          prompt: 'A nanopowder of aluminum shows its (111) peak at 2θ = 38.47° with a corrected width β = 0.30°. Using K = 0.9 and λ = 0.15406 nm, estimate the crystallite size in nm.',
          answer: 28,
          tolerance: 1,
          unit: 'nm',
          hints: [
            'β = 0.30 × π ÷ 180 = 0.005236 rad. θ = 19.235°, cos θ = 0.9442.',
            't = 0.9 × 0.15406 ÷ (0.005236 × 0.9442).',
          ],
          solution: 'β = 0.005236 rad, cos 19.235° = 0.9442. t = 0.13865 ÷ 0.004944 = 28.0 nm.',
          after: 'About 28 nm. Treat Scherrer sizes as estimates, good to within about a factor of two, since strain broadens peaks too.',
        },
      },
      {
        check: {
          ask: 'You plug β = 0.30 into Scherrer without converting from degrees. What happens to your size?',
          replies: ['It comes out about 57 times too small', 'It comes out right anyway', 'It comes out about 57 times too big', 'It becomes negative'],
          right: 0,
          why: 'One degree is 0.01745 rad, so using degrees makes β about 57 times too large, and t about 57 times too small: half a nanometer instead of 28.',
        },
      },
      { say: "Check your own indexing. Every peak must be explained. A leftover peak means a second phase, an impurity, or a different crystal than you thought." },
      { say: "And compare your a from every peak. If they disagree by more than about 0.001 nm, recheck the peak you read, or the sample height." },
      {
        explain: {
          ask: 'Explain how you would decide whether an unknown cubic metal is BCC or FCC from its first few powder peaks.',
          look: ['sin²θ', 'ratio', 'allowed', 'BCC', 'FCC'],
          model: 'Halve each 2θ, take sin²θ and divide by the first. If they run 3 : 4 : 8 : 11 it is FCC; if 2 : 4 : 6 : 8 (or 1 : 2 : 3 : 4) it is BCC, because each lets only certain (hkl) diffract.',
        },
      },
      { pause: "Questions on indexing, the lattice parameter or the Scherrer width? This is the bread and butter of any X-ray lab." },
      { say: "Next we practice defects: finding an energy from two temperatures, and measuring grain size the way the standard does it." },
    ],
    recap: [
      'Index a powder pattern by the ratios of sin²θ: FCC runs 3 : 4 : 8 : 11 : 12, BCC 2 : 4 : 6 : 8.',
      'From one indexed peak: d = λ ÷ (2 sin θ), then a = d √(h² + k² + l²). Always halve 2θ first.',
      'Scherrer: t = 0.9 λ ÷ (β cos θ), with β in radians and the instrument width removed.',
      'Every peak must be explained; a leftover peak means another phase.',
    ],
    words: [
      { term: 'indexing', means: 'assigning Miller indices (hkl) to each peak of a diffraction pattern' },
      { term: 'lattice parameter', means: 'the edge length a of the unit cell, measured from peak positions' },
      { term: 'Scherrer equation', means: 't = Kλ ÷ (β cos θ): crystallite size from peak broadening' },
      { term: 'crystallite', means: 'a region of a solid that diffracts as one perfect crystal' },
      { term: 'FWHM', means: 'full width at half maximum: the width of a peak at half its height' },
    ],
    homework: {
      deed: 'Index the copper powder pattern and find its lattice parameter',
      how: 'Copper with Cu Kα (λ = 0.15406 nm) shows peaks at 2θ = 43.30°, 50.43°, 74.13°, 89.93° and 95.14°. In a spreadsheet, compute θ, sin²θ and the ratio to the first. Assign (hkl) to each. Compute a from each peak and the average. Save the sheet. (You should find a near 0.3615 nm.)',
      link: 'https://www.doitpoms.ac.uk/tlplib/xray-diffraction/index.php',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mse301-7',
    title: 'Practice: defect energies and grain size',
    minutes: 13,
    goals: [
      'Find a vacancy formation energy from two measured fractions',
      'Compute the Burgers vector of an FCC metal',
      'Measure an ASTM grain size number and correct it for magnification',
    ],
    steps: [
      {
        say: "Lesson 3 named the defects. Today you put numbers on them: an energy from data, a Burgers vector, and a grain size by the standard method.",
        board: {
          title: 'MSE 301 · Lesson 7: Defects by the numbers',
          lines: [
            'Vacancy energy from two temperatures',
            'The Burgers vector: the size of a dislocation’s step',
            'Grain size the ASTM E112 way',
            'Slips to catch: kelvin, eV and magnification',
          ],
        },
      },
      { say: "Start with vacancies. You know the fraction follows exp of minus Q over kT. Measure it at two temperatures and Q falls out." },
      {
        say: "Take the ratio of the two fractions. The front factor cancels, and what is left is one line of algebra.",
        board: {
          title: 'Q from two points',
          lines: [
            'f = exp(−Q_v ÷ kT)',
            'ln(f₂ ÷ f₁) = (Q_v ÷ k) × (1/T₁ − 1/T₂)',
            'Q_v = k ln(f₂ ÷ f₁) ÷ (1/T₁ − 1/T₂)',
            'k = 8.617 × 10⁻⁵ eV/K;  T in kelvin',
          ],
        },
      },
      {
        solve: {
          title: 'The vacancy energy of aluminum',
          prompt: 'In aluminum the vacancy fraction is 1.94 × 10⁻⁶ at 600 K and 1.56 × 10⁻⁴ at 900 K. Find the vacancy formation energy Q_v in eV.',
          answer: 0.68,
          tolerance: 0.01,
          unit: 'eV',
          hints: [
            'ln(1.56×10⁻⁴ ÷ 1.94×10⁻⁶) = ln(80.4) = 4.387. 1/600 − 1/900 = 5.556×10⁻⁴ K⁻¹.',
            'Q_v = 8.617×10⁻⁵ × 4.387 ÷ 5.556×10⁻⁴.',
          ],
          solution: 'ln(80.4) = 4.387. 1/600 − 1/900 = 5.556×10⁻⁴. Q_v = 8.617×10⁻⁵ × 4.387 ÷ 5.556×10⁻⁴ = 0.680 eV. Measured values for aluminum sit near 0.67 eV.',
          after: 'That is how these energies are found: careful measurements at two or more temperatures, then a straight line.',
        },
      },
      { say: "The usual slip is Celsius. 600 degrees Celsius is 873 kelvin, and the answer comes out badly wrong. Add 273 before you divide." },
      { say: "The other slip is the constant. Use Boltzmann's k for energy per atom in eV, or R for energy per mole in joules. Never one with the other's units." },
      {
        check: {
          ask: 'For aluminum your Q comes out as 65,600 “eV”. What is the most likely slip?',
          replies: ['You used R = 8.314 J/(mol·K) where k in eV/K belongs', 'You forgot the natural log', 'You used kelvin', 'You rounded too early'],
          right: 0,
          why: 'With R the answer is in J/mol: 65,600 J/mol ÷ 96,485 J/mol per eV = 0.68 eV. Use k = 8.617×10⁻⁵ eV/K for eV, R for J/mol. Q near 1 eV, or 100 kJ/mol, is normal.',
        },
      },
      {
        say: "Next, dislocations. In FCC metals they glide on the closest-packed planes, and their step, the Burgers vector, runs along a face diagonal.",
        board: {
          title: 'Burgers vector in FCC',
          lines: [
            'Slip planes: {111}   slip directions: <110>',
            'b = (a ÷ 2)[110],   |b| = a ÷ √2',
            'It is the distance between touching neighbors: 2R',
            '12 slip systems: why FCC metals bend so easily',
          ],
        },
      },
      {
        solve: {
          title: 'Burgers vector of copper',
          prompt: 'Copper is FCC with a = 0.3615 nm. What is the magnitude of its Burgers vector in nm?',
          answer: 0.2556,
          tolerance: 0.001,
          unit: 'nm',
          hints: ['|b| = a ÷ √2.', '0.3615 ÷ 1.4142.'],
          solution: '|b| = 0.3615 ÷ √2 = 0.2556 nm. That equals 2R, since R = 0.128 nm.',
          after: 'The step is just one atom spacing. A dislocation moves by shuffling one row at a time.',
        },
      },
      { say: "Why care? Strengthening works by making that small step hard to take: solute atoms, precipitates and grain boundaries all get in its way." },
      {
        say: "Now grain size. In the U.S., metallurgists report it as an ASTM grain size number, G, from the standard ASTM E112.",
        board: {
          title: 'ASTM grain size number',
          lines: [
            'N = grains per square inch at 100× magnification',
            'N = 2^(G − 1),   so   G = 1 + log₂ N',
            'Higher G = smaller grains = stronger (Hall-Petch)',
            'At magnification M:  N₁₀₀ = N_M × (M ÷ 100)²',
          ],
        },
      },
      { say: "The magnification slip is common. Grains seen at 200 times look four times larger in area. So you multiply the count by four, not two." },
      { say: "Let us count real grains now. Labs today often let image software do the counting, but you must know how to check it by eye." },
      {
        lab: {
          title: 'Counting grains under the metal microscope',
          at: 0,
          intro: "Come to the demonstration table. Esther has two polished, etched brass samples under the metal microscope. Let’s measure their grain size.",
          steps: [
            { do: 'Look at the annealed brass', see: 'Large, many-sided grains with straight twin bands across many of them, a sign of FCC brass that was annealed.' },
            { do: 'Count grains in one square inch', see: 'At 100×, the eyepiece grid holds about 32 whole grains in one square inch.' },
            {
              do: 'Work out G',
              ask: 'N = 32 at 100×. What is the ASTM grain size number?',
              replies: ['6', '5', '32', '16'],
              right: 0,
              why: '32 = 2⁵, so G − 1 = 5 and G = 6.',
            },
            { do: 'Look at the second sample at 200×', see: 'Much finer grains: about 64 per square inch, but at 200×.' },
            {
              do: 'Correct it to 100×',
              ask: 'What is N at 100×, and G?',
              replies: ['256 and G = 9', '128 and G = 8', '64 and G = 7', '32 and G = 6'],
              right: 0,
              why: 'N₁₀₀ = 64 × (200 ÷ 100)² = 256 = 2⁸, so G = 9. Forget to correct and you would report G = 7, much coarser than it is.',
            },
          ],
          record: 'Sketch what you saw in each sample and write its G. Which would be stronger, and why?',
          after: 'Real labs report G with every heat-treat job. A customer drawing often says, for example, “ASTM 5 or finer.”',
        },
      },
      {
        check: {
          ask: 'A drawing asks for “ASTM grain size 5 or finer.” Your sample measures G = 7. Does it pass?',
          replies: ['Yes; a higher G means finer grains', 'No; 7 is coarser than 5', 'Only if it is steel', 'You cannot tell'],
          right: 0,
          why: 'G rises as the grains get smaller. G = 7 is finer than G = 5, so it meets “5 or finer.”',
        },
      },
      { say: "Check your own grain work. Count only whole grains plus half the ones cut by the edge, write the magnification, and look at three fields, not one." },
      {
        note: {
          prompt: 'Write the three unit slips from today and how you will catch each one: kelvin, eV versus J/mol, and magnification.',
          example: 'Add 273 to every Celsius. Use k in eV/K or R in J/mol·K, never mixed. Multiply the grain count by (M ÷ 100)² before finding G.',
        },
      },
      { pause: "Any questions on finding Q, on the Burgers vector, or on grain size numbers?" },
      { say: "Next lesson: the full diffusion solution, with the error function, used to set real carburizing times." },
    ],
    recap: [
      'Two vacancy fractions give Q_v = k ln(f₂ ÷ f₁) ÷ (1/T₁ − 1/T₂); temperatures in kelvin.',
      'In FCC, slip runs on {111} along <110>, and |b| = a ÷ √2; copper’s is 0.256 nm.',
      'ASTM E112: N = 2^(G − 1) grains per square inch at 100×; higher G means finer grains.',
      'At magnification M, correct the count first: N₁₀₀ = N_M × (M ÷ 100)².',
    ],
    words: [
      { term: 'vacancy formation energy', means: 'the energy needed to make one empty site in a crystal' },
      { term: 'Burgers vector', means: 'the size and direction of the lattice step a dislocation carries' },
      { term: 'slip system', means: 'a slip plane and a slip direction in it along which dislocations glide' },
      { term: 'ASTM grain size number (G)', means: 'the standard grain size measure in the U.S.; higher means finer' },
      { term: 'annealing twin', means: 'a band inside a grain whose lattice is a mirror image of the rest' },
    ],
    homework: {
      deed: 'Find ASTM grain sizes and a vacancy energy on a worked sheet',
      how: '1. For grain counts of 8, 45 and 180 per square inch at 100×, find G (G = 1 + log₂ N). 2. A count of 20 at 400× : correct it to 100× and find G. 3. Copper’s vacancy fraction is 2.1×10⁻⁶ at 800 K and 7.5×10⁻⁵ at 1100 K: find Q_v in eV. Write each line with units and save the page or photo.',
      link: 'https://www.doitpoms.ac.uk/tlplib/dislocations/index.php',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mse301-8',
    title: 'Practice: the error-function carburizing problem',
    minutes: 14,
    goals: [
      'Use the error-function solution to find a carbon level at a depth',
      'Solve for the time a case needs to reach a target',
      'Find an activation energy from two diffusion coefficients',
    ],
    steps: [
      {
        say: "In lesson 4 you used the √(Dt) rule for rough depths. A heat-treat shop needs exact answers, so today we use the full solution.",
        board: {
          title: 'MSE 301 · Lesson 8: The full diffusion solution',
          lines: [
            'Fick’s second law, for a thick bar with a fixed surface',
            'The error function, erf',
            'Find a time for a target carbon at a depth',
            'Find Q from two values of D',
          ],
        },
      },
      {
        say: "When the surface is held at a fixed carbon level and the bar is thick, the profile has a known shape. Copy it carefully.",
        board: {
          title: 'The error-function solution',
          lines: [
            '(Cx − C0) ÷ (Cs − C0) = 1 − erf( x ÷ 2√(Dt) )',
            'C0 = starting carbon   Cs = surface carbon',
            'Cx = carbon at depth x after time t',
            'Look erf up in a table, or use a calculator',
          ],
        },
      },
      {
        say: "Here is a short erf table. Copy it. You will read it in both directions today.",
        board: {
          title: 'Table of erf(z)',
          lines: [
            'z:    0.30    0.40    0.4769    0.50    0.60',
            'erf:  0.3286  0.4284  0.5000    0.5205  0.6039',
            'z:    0.70    0.80    1.00      1.50    2.00',
            'erf:  0.6778  0.7421  0.8427    0.9661  0.9953',
          ],
        },
      },
      { say: "A worked example. A steel with 0.20 percent carbon goes into a furnace at 950 °C with a surface held at 1.00 percent. We want 0.60 at 0.5 mm." },
      {
        say: "The left side is (0.60 − 0.20) ÷ (1.00 − 0.20) = 0.5. So erf of z is also 0.5, and the table says z = 0.4769.",
        board: {
          title: 'Worked: time for the case',
          lines: [
            '0.5 = 1 − erf(z)  →  erf(z) = 0.5  →  z = 0.4769',
            'D at 1223 K = 2.3e-5 × exp(−148,000 ÷ (8.314 × 1223))',
            'D = 1.10 × 10⁻¹¹ m²/s',
            't = (x ÷ 2z)² ÷ D = (0.5e-3 ÷ 0.9538)² ÷ 1.10e-11',
            't = 2.50 × 10⁴ s  ≈  7.0 hours',
          ],
        },
      },
      { say: "Seven hours at 950 °C. That is in line with real gas-carburizing cycles for a case near half a millimeter." },
      { say: "Notice D sits under a square root with t: double the depth and the time goes up four times, just as the rough rule promised." },
      {
        check: {
          ask: 'At what depth does the carbon level equal the average of the surface and the starting levels?',
          replies: ['Where x ÷ 2√(Dt) = 0.4769', 'At the surface', 'Where x = √(Dt) exactly', 'It never does'],
          right: 0,
          why: 'Halfway means the left side is 0.5, so erf(z) = 0.5 and z = 0.4769. That gives x ≈ 0.95√(Dt), which is why √(Dt) is such a good rough rule.',
        },
      },
      {
        solve: {
          title: 'Carbon at a depth',
          prompt: 'A 0.20 wt% C steel is carburized with a surface at 1.00 wt% C. At the time and temperature used, 2√(Dt) = 1.0 mm. What is the carbon level, in wt%, at x = 0.4 mm? Use erf(0.40) = 0.4284.',
          answer: 0.66,
          tolerance: 0.01,
          unit: 'wt% C',
          hints: [
            'z = x ÷ 2√(Dt) = 0.4 ÷ 1.0 = 0.40. 1 − erf(0.40) = 0.5716.',
            'Cx = 0.20 + 0.5716 × (1.00 − 0.20).',
          ],
          solution: 'z = 0.40. 1 − 0.4284 = 0.5716. Cx = 0.20 + 0.5716 × 0.80 = 0.20 + 0.457 = 0.657 ≈ 0.66 wt% C.',
          after: 'Good. The slip to avoid is using erf itself where you need 1 − erf.',
        },
      },
      { say: "Shops also read the answer the other way. A hardness traverse on a cut test piece shows where the case really ends, and checks the math." },
      { say: "Now the energy. Two values of D at two temperatures give Q, the same two-point trick as vacancies, but with R and joules." },
      {
        solve: {
          title: 'Q for carbon in BCC iron',
          prompt: 'Carbon in BCC iron has D = 1.37 × 10⁻¹² m²/s at 500 °C and 6.48 × 10⁻¹² m²/s at 600 °C. Find Q in kJ/mol. Use `Q = R ln(D₂ ÷ D₁) ÷ (1/T₁ − 1/T₂)` with R = 8.314.',
          answer: 87.2,
          tolerance: 1,
          unit: 'kJ/mol',
          hints: [
            'Kelvin first: 773 K and 873 K. 1/773 − 1/873 = 1.482×10⁻⁴.',
            'ln(6.48 ÷ 1.37) = 1.554. Q = 8.314 × 1.554 ÷ 1.482×10⁻⁴ J/mol.',
          ],
          solution: 'T₁ = 773 K, T₂ = 873 K. 1/773 − 1/873 = 1.482×10⁻⁴ K⁻¹. ln(4.730) = 1.554. Q = 8.314 × 1.554 ÷ 1.482×10⁻⁴ = 87,200 J/mol ≈ 87 kJ/mol. Handbooks list about 87 kJ/mol.',
          after: 'Lower than the 148 kJ/mol in FCC iron: carbon hops more easily through the more open BCC lattice.',
        },
      },
      { say: "Check yourself. Is the carbon level between C0 and Cs? Is the time a few hours, not seconds or years? Did every temperature get its 273?" },
      { say: "And watch the furnace gas. If the surface carbon is not held steady, the solution no longer applies. Real shops monitor it with an oxygen probe." },
      {
        check: {
          ask: 'You get a carburizing time of about 800 years. What is the most likely error?',
          replies: ['Depth in mm used with D in m²/s', 'Using 1 − erf', 'Using kelvin', 'Using z = 0.4769'],
          right: 0,
          why: 'A depth of 0.5 typed for 0.5 mm is a thousand times too deep, and x² a million times too big. Put x in meters when D is in m²/s.',
        },
      },
      {
        explain: {
          ask: 'Explain why raising the furnace temperature shortens a carburizing cycle so much more than a small change in time would.',
          look: ['exponential', 'D', 'temperature', '√(Dt)', 'activation'],
          model: 'D rises exponentially with temperature because atoms need energy Q to hop. Depth grows only as √(Dt), so time is a weak lever, while a modest rise in temperature multiplies D, and the depth with it.',
        },
      },
      { pause: "Questions on the error function, or on finding Q? This is the end of the practice unit." },
      { say: "Next unit, on the job: a cracked part, an X-ray request, a chip fab and a shipment of steel. Real cases, real tools, real reports." },
    ],
    recap: [
      'Fixed surface, thick bar: (Cx − C0) ÷ (Cs − C0) = 1 − erf(x ÷ 2√(Dt)).',
      'erf(z) = 0.5 at z = 0.4769, so the halfway level sits near x ≈ 0.95√(Dt).',
      'Two values of D give Q = R ln(D₂ ÷ D₁) ÷ (1/T₁ − 1/T₂); carbon in BCC iron is about 87 kJ/mol.',
      'Check: kelvin, meters with m²/s, 1 − erf, and a time of hours, not seconds.',
    ],
    words: [
      { term: "Fick's second law", means: 'how a concentration profile changes with time as atoms diffuse' },
      { term: 'error function (erf)', means: 'a standard S-shaped function that appears in diffusion solutions' },
      { term: 'case depth', means: 'how deep the hardened, carbon-rich surface layer reaches' },
      { term: 'gas carburizing', means: 'heating steel in a carbon-rich furnace gas so carbon diffuses into its surface' },
    ],
    homework: {
      deed: 'Set a carburizing time for a 0.8 mm case and check your work',
      how: 'A 0.18 wt% C steel is carburized at 925 °C (D0 = 2.3×10⁻⁵ m²/s, Q = 148 kJ/mol) with the surface at 0.90 wt%. Find the time for 0.54 wt% C at 0.8 mm. (Hint: the left side is 0.5.) Then repeat at 975 °C and compare. Write the steps with units, then run the check list: kelvin, meters, 1 − erf, sensible hours. Save the page.',
      link: 'https://www.doitpoms.ac.uk/tlplib/diffusion/index.php',
    },
  },

  // ═════════════════════════ UNIT 3 · ON THE JOB ═════════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mse301-9',
    title: 'On the job: the cracked bolts and the metallography lab',
    minutes: 14,
    goals: [
      'Follow the standard steps to prepare and examine a metal sample',
      'Compare a failed lot with a good lot by grain size and structure',
      'Report what you found, and what you did not, in a short email',
    ],
    steps: [
      {
        say: "Welcome to the job unit. Here is your first case. A customer’s quality manager emails: a lot of steel bolts cracked during assembly. Why?",
        board: {
          title: 'MSE 301 · Lesson 9: The cracked bolts',
          lines: [
            'The request: why did lot 2417 crack and lot 2390 not?',
            'The tools: saw, mounting press, polisher, etchant, microscope',
            'The standards: ASTM E3, E407, E112',
            'The result: a short, honest report',
          ],
        },
      },
      { say: "A materials lab gets requests like this every week. The first rule: look before you cut. Photograph the parts and the fracture faces as received." },
      { say: "Then label everything. Each sample gets an ID tied to the lot, the part and the spot it came from. A lost label can sink a whole investigation." },
      {
        say: "Plan the cuts before you make them. We take a section through a crack, and the same spot from a good bolt, so the two can be compared fairly.",
        board: {
          title: 'Before you cut',
          lines: [
            'Photograph the parts and fracture faces as received',
            'Give every sample an ID: lot, part, location',
            'Cut a cracked bolt and a good bolt at the same spot',
            'Keep the fracture faces clean; never fit them back together',
          ],
        },
      },
      {
        say: "Here is how a metallographic sample is made, the steps in ASTM E3. Every lab in the world follows something close to this.",
        board: {
          title: 'Preparing a sample',
          lines: [
            '1. Section: abrasive cut-off saw, with coolant',
            '2. Mount: in a puck of resin',
            '3. Grind: silicon carbide paper, 240 up to 1200 grit',
            '4. Polish: diamond paste to 1 µm, a mirror finish',
            '5. Etch: e.g. 2% nital for steel (ASTM E407)',
          ],
        },
      },
      { say: "Coolant matters. A hot cut can temper the steel you are trying to study, and then you are measuring damage you made yourself." },
      { say: "Grind one grit at a time, turning 90 degrees each step, until the old scratches are gone. Skip a grit and scratches can look like cracks." },
      {
        check: {
          ask: 'Why is a sample etched after polishing?',
          replies: ['To reveal grain boundaries and phases by attacking them unevenly', 'To make it shinier', 'To remove the resin', 'To harden the surface'],
          right: 0,
          why: 'A mirror polish shows almost nothing. The etchant attacks boundaries and different phases at different rates, so the structure appears under the microscope.',
        },
      },
      {
        say: "Safety and ethics are part of the job. Etchants are acids in alcohol, so trained people use them in a fume hood with goggles, gloves and a lab coat.",
        board: {
          title: 'The lab’s rules',
          lines: [
            'Etchants only in a fume hood, with goggles and gloves',
            'Read the safety data sheet (SDS) before use',
            'Chain of custody: who had the part, and when',
            'Report what the evidence shows, not what anyone hopes',
          ],
        },
      },
      {
        lab: {
          title: 'Polishing and etching a bolt section',
          at: 0,
          intro: "Come to the demonstration table. Esther has mounted sections from both lots. She will etch them in the hood; you will read them under the microscope.",
          steps: [
            { do: 'Inspect the polished mounts', see: 'Two pucks, each with a bolt section polished to a mirror. Under the microscope, nothing but a few dark specks: inclusions.' },
            { do: 'Watch Esther etch them', see: 'In the hood, she swabs 2% nital for a few seconds, rinses with alcohol and dries with warm air. The mirror turns dull gray.' },
            { do: 'View the good lot at 100×', see: 'Fine tempered martensite. The old (prior austenite) grains are small and even: about 128 per square inch, so G = 8.' },
            { do: 'View the cracked lot at 100×', see: 'Grains several times larger, about 8 per square inch, and the crack runs along the grain boundaries.' },
            {
              do: 'Read the evidence',
              ask: 'What is the most likely cause, as far as this evidence goes?',
              replies: ['The cracked lot was overheated, so its grains grew coarse', 'The bolts were too fine-grained', 'The etchant cracked them', 'The microscope was out of focus'],
              right: 0,
              why: 'Coarse grains, G = 4 against G = 8, point to too hot or too long a heat treatment. Coarse grains lower toughness, and the crack follows the boundaries.',
            },
          ],
          record: 'Write the G of each lot and one sentence on what the crack path tells you.',
          after: 'That is a real finding. Notice what we have not proven yet: we have not tested hardness or chemistry, and the report must say so.',
        },
      },
      {
        solve: {
          title: 'Grain size at 50×',
          prompt: 'A third sample was photographed at only 50×, where you count 32 grains per square inch. Correct the count to 100× and give the ASTM grain size number G.',
          answer: 4,
          hints: [
            'N₁₀₀ = N_M × (M ÷ 100)² = 32 × (50 ÷ 100)² = 32 × 0.25.',
            'N₁₀₀ = 8 = 2³, so G − 1 = 3.',
          ],
          solution: 'N₁₀₀ = 32 × 0.25 = 8 grains per square inch. G = 1 + log₂ 8 = 4. It matches the cracked lot.',
          after: 'Below 100× the correction makes the count smaller. The square works both ways.',
        },
      },
      { say: "Intergranular cracks, along grain boundaries, often mean something weakened the boundaries: overheating, hydrogen, or segregated impurities." },
      { say: "Cracks across the grains, transgranular, tell a different story, such as fatigue or simple overload. The path is a clue, never the whole answer." },
      { say: "So the honest report says what the evidence shows and names next tests. Hardness checks and a chemical analysis would confirm or rule things out." },
      {
        check: {
          ask: 'The quality manager asks you to write that the supplier’s furnace was broken. What should your report say?',
          replies: ['What you measured, and that it points to overheating; next tests named', 'That the furnace was broken', 'Nothing until every test in the world is done', 'Whatever the manager wants'],
          right: 0,
          why: 'You saw coarse grains, not the furnace. State the evidence, the likely cause and the tests that would confirm it. Engineers sign reports; they must be true.',
        },
      },
      {
        code: {
          title: 'Email the findings',
          kind: 'write',
          prompt: 'Write a short email (70 to 160 words) to the customer’s quality manager: what you examined, what you found in each lot with grain size numbers, the likely cause, and the next tests you recommend.',
          starter: 'Hi, the bolts are bad because the supplier messed up. Thanks.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Names both lots', uses: '2417[\\s\\S]*2390|2390[\\s\\S]*2417' },
            { name: 'Gives grain size numbers', uses: 'G\\s*=?\\s*[48]|grain size (number )?[48]|ASTM [48]', flags: 'i' },
            { name: 'Mentions the crack path', uses: 'grain boundar|intergranular', flags: 'i' },
            { name: 'Says the likely cause', uses: 'overheat|too hot|heat treat', flags: 'i' },
            { name: 'Recommends next tests', uses: 'hardness|chemi|recommend', flags: 'i' },
            { name: 'No blame without evidence', lacks: 'messed up|their fault|broken furnace', flags: 'i' },
          ],
          hints: [
            'Open with what you examined and how: sections from each lot, polished and etched, viewed at 100×.',
            'Then the numbers: lot 2390 G = 8, lot 2417 G = 4, cracks along grain boundaries. Then the likely cause and the next tests.',
          ],
          solution: 'Hello Dana,\n\nWe sectioned, polished and etched bolts from lots 2390 and 2417 and examined them at 100× (ASTM E3, E407, E112). Lot 2390 shows fine tempered martensite, grain size G = 8. Lot 2417 has much coarser grains, G = 4, and its cracks run along the grain boundaries. Together these point to lot 2417 being overheated or held too long during heat treatment, which lowers toughness. We have not yet confirmed this. We recommend hardness tests on both lots and a chemical analysis of lot 2417. We can have results within three working days.\n\nBest regards,\nMaterials Lab',
          review: 'Looks for what was done, the numbers for each lot, the crack path, a cautious statement of cause, and clear next steps, with no blame beyond the evidence.',
          after: 'Clear, careful and useful. A manager can act on that today.',
        },
      },
      {
        note: {
          prompt: 'List the five steps of preparing a metallographic sample, and one thing that can go wrong at each.',
          example: 'Section (a hot cut tempers it), mount (a gap at the edge), grind (skipping grits), polish (scratches), etch (over-etching hides detail).',
        },
      },
      { pause: "Any questions on the sample steps, the grain sizes, or how to word a report?" },
      { say: "Next case: an X-ray lab request. A shipment of alloy tubing, and the question is whether it is the alloy it claims to be." },
    ],
    recap: [
      'Photograph, label and keep chain of custody before you cut anything.',
      'Sample prep (ASTM E3): section with coolant, mount, grind, polish, then etch (ASTM E407).',
      'Coarse grains and cracks along grain boundaries point to overheating; confirm with hardness and chemistry.',
      'A report states the evidence, a careful cause and next tests, and never blames past the evidence.',
    ],
    words: [
      { term: 'metallography', means: 'preparing and examining the structure of metals under a microscope' },
      { term: 'etchant', means: 'a chemical that attacks a polished surface unevenly to reveal its structure' },
      { term: 'intergranular fracture', means: 'a crack that runs along grain boundaries' },
      { term: 'chain of custody', means: 'the record of who held a sample and when' },
      { term: 'safety data sheet (SDS)', means: 'the document that lists a chemical’s hazards and safe handling' },
    ],
    homework: {
      deed: 'Fatigue-break a paper clip and log its fracture face with photos',
      how: '1. Unbend a steel paper clip and bend one spot back and forth, counting the bends, until it snaps. The ends are sharp: handle them carefully. 2. Photograph both fracture faces with your phone, zoomed in, beside a ruler. 3. Write a five-line log: the clip, the number of bends, what the face looks like (flat, dull, rough, shiny), what you think it shows, and one test you would do next. Save photos and log together.',
      link: 'https://www.doitpoms.ac.uk/tlplib/metallography/index.php',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mse301-10',
    title: 'On the job: is this tubing the alloy it claims to be?',
    minutes: 14,
    goals: [
      'Find a lattice parameter from a measured peak and estimate composition with Vegard’s law',
      'Name the real databases and programs an X-ray lab uses',
      'Say clearly what an X-ray result can and cannot prove',
    ],
    steps: [
      {
        say: "Today’s case: a shipyard buyer has tubing sold as 70/30 copper-nickel, used for seawater pipes. Paperwork is thin. She asks us to check it.",
        board: {
          title: 'MSE 301 · Lesson 10: The tubing check',
          lines: [
            'The request: is this 70/30 copper-nickel?',
            'The tool: a powder X-ray diffractometer',
            'The method: peak → a → composition (Vegard’s law)',
            'The limits: what XRD can and cannot prove',
          ],
        },
      },
      { say: "Copper and nickel are both FCC and dissolve in each other in any amount. So the alloy is one FCC phase, and its cell size sits between the two." },
      {
        say: "Vegard’s law says the lattice parameter varies about linearly with composition. It is an approximation, but a good one for copper-nickel.",
        board: {
          title: 'Vegard’s law',
          lines: [
            'a(alloy) ≈ (1 − x) a(Cu) + x a(Ni)',
            'a(Cu) = 0.3615 nm    a(Ni) = 0.3524 nm',
            'x = fraction of nickel atoms',
            'x = (a(Cu) − a) ÷ (a(Cu) − a(Ni))',
          ],
        },
      },
      { say: "Copper and nickel atoms weigh nearly the same, 63.5 and 58.7, so the atom fraction is close to the weight fraction. Good enough for a first check." },
      {
        say: "First, the sample. A flat slice of tube wall is cleaned and set level in the holder. A sample that sits too high or low shifts every peak.",
        board: {
          title: 'Running the scan',
          lines: [
            'Cut a flat piece; clean off oil and oxide',
            'Set it level with the holder’s reference surface',
            'Scan 2θ from 20° to 100°, Cu Kα',
            'Run a silicon standard the same day',
          ],
        },
      },
      {
        solve: {
          title: 'The lattice parameter of the tubing',
          prompt: 'A slice of the tubing gives its (111) peak at 2θ = 43.66° with Cu Kα, λ = 0.15406 nm. Find the lattice parameter a in nm.',
          answer: 0.3588,
          tolerance: 0.0005,
          unit: 'nm',
          hints: [
            'θ = 21.83°, sin θ = 0.3719. d = 0.15406 ÷ (2 × 0.3719).',
            'd = 0.2071 nm. Multiply by √3 for (111).',
          ],
          solution: 'θ = 21.83°, sin θ = 0.3719. d = 0.15406 ÷ 0.7437 = 0.2071 nm. a = 0.2071 × √3 = 0.3588 nm.',
          after: 'Between copper at 0.3615 and nickel at 0.3524, as it must be for a copper-nickel alloy.',
        },
      },
      {
        solve: {
          title: 'How much nickel?',
          prompt: 'With a = 0.3588 nm, a(Cu) = 0.3615 nm and a(Ni) = 0.3524 nm, use Vegard’s law to estimate the nickel content, in percent.',
          answer: 30,
          tolerance: 1.5,
          unit: '% Ni',
          hints: ['x = (0.3615 − 0.3588) ÷ (0.3615 − 0.3524).', 'x = 0.0027 ÷ 0.0091.'],
          solution: 'x = 0.0027 ÷ 0.0091 = 0.297, about 30% nickel. Consistent with 70/30 copper-nickel.',
          after: 'Consistent with the label. Now the harder part: saying how sure we are.',
        },
      },
      { say: "How sure? A shift of 0.0005 nm in a moves the estimate by about five percent nickel. So careful peak positions really matter here." },
      { say: "Second question: is anything else in there? Every peak must be an FCC peak of the alloy. A stray peak means a second phase or contamination." },
      {
        say: "Labs match patterns against databases. Know their names; you will see them on job listings.",
        board: {
          title: 'The tools of an X-ray lab',
          lines: [
            'ICDD PDF: the main commercial reference database',
            'COD: the free Crystallography Open Database',
            'Software: HighScore, JADE; free: GSAS-II, Profex',
            'Rietveld refinement: fit the whole pattern at once',
            'A silicon standard to check the angle scale',
          ],
        },
      },
      {
        check: {
          ask: 'The pattern has one small peak no FCC phase can explain. What do you do?',
          replies: ['Report it, search a database for its source, and say it is unidentified if no match', 'Delete it from the plot', 'Ignore it; it is small', 'Call the alloy fake'],
          right: 0,
          why: 'An unexplained peak is data. Search for a match, report what it might be, and say plainly if it stays unidentified. Never trim data to fit the story.',
        },
      },
      { say: "Know the limits too. A lab diffractometer often misses phases below about one to five percent. And XRD gives structure, not a full chemical analysis." },
      { say: "For composition, the usual tools are X-ray fluorescence, XRF, or optical emission, OES. Many yards check incoming metal with a handheld XRF gun." },
      {
        check: {
          ask: 'Which statement about this XRD result is fair to put in a report?',
          replies: ['Single FCC phase, a = 0.3588 nm, consistent with about 30% Ni; confirm by XRF', 'Proven to be exactly 70/30 alloy', 'Free of all impurities', 'Meets every requirement of the purchase order'],
          right: 0,
          why: 'XRD shows one FCC phase and a cell size consistent with 30% nickel. It cannot prove trace impurities or every spec item, so the report says what it shows and what to confirm.',
        },
      },
      { say: "Notice the words consistent with. They are not hedging; they say exactly what the data support. Good lab reports use them all the time." },
      {
        explain: {
          ask: 'Explain to the buyer, in plain words, how an X-ray scan can tell how much nickel is in her copper-nickel tubing, and what it cannot tell her.',
          look: ['lattice', 'peak', 'Vegard', 'nickel', 'XRF'],
          model: 'Nickel atoms are a bit smaller than copper, so the more nickel, the smaller the crystal cell. The X-ray peak shows the cell size, which points to about 30% nickel. It cannot detect small impurities or prove every spec, so an XRF test should confirm it.',
        },
      },
      { pause: "Questions on Vegard’s law, the databases or the limits of XRD?" },
      { say: "Next case: a chip fab, where diffusion and defects are measured in nanometers and parts per billion." },
    ],
    recap: [
      'Copper-nickel is one FCC phase at any mix; its lattice parameter lies between copper’s and nickel’s.',
      'Vegard’s law estimates composition: x = (a(Cu) − a) ÷ (a(Cu) − a(Ni)); 0.3588 nm gives about 30% Ni.',
      'Labs match patterns in ICDD PDF or the free COD, using programs like HighScore, JADE, GSAS-II or Profex.',
      'XRD shows structure, not full chemistry; minor phases under a few percent can hide. Confirm with XRF or OES.',
    ],
    words: [
      { term: "Vegard's law", means: 'the rule that an alloy’s lattice parameter varies about linearly with composition' },
      { term: 'solid solution', means: 'one crystal phase in which two kinds of atoms share the sites' },
      { term: 'XRF', means: 'X-ray fluorescence: a test that measures which elements are present, and how much' },
      { term: 'Rietveld refinement', means: 'fitting a whole diffraction pattern with a model of the crystal' },
      { term: 'detection limit', means: 'the smallest amount a method can reliably see' },
    ],
    homework: {
      deed: 'Look up halite in the free COD and write a one-page phase card',
      how: '1. Open the Crystallography Open Database and search for halite (NaCl). 2. Record its lattice parameter, crystal system and space group. 3. Using λ = 0.15406 nm and FCC rules, compute 2θ for its (111), (200) and (220) peaks. 4. Write a one-page phase card: name, formula, structure, a, the three peaks, and one sentence on what XRD could and could not tell you about a salt sample. Save it.',
      link: 'https://www.crystallography.net/cod/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mse301-11',
    title: 'On the job: a long anneal in the chip fab',
    minutes: 14,
    goals: [
      'Explain how dopants, defects and diffusion set a transistor’s junction',
      'Estimate how far boron moves in an anneal with √(Dt)',
      'Write a clear disposition note for a lot that ran off recipe',
    ],
    steps: [
      {
        say: "Today you are a process engineer in a chip fab. A furnace fault ran one lot’s anneal 50 minutes, not 30. Your manager asks: scrap it or ship it?",
        board: {
          title: 'MSE 301 · Lesson 11: The long anneal',
          lines: [
            'Silicon: a nearly perfect crystal',
            'Dopants: planned point defects, in parts per million or less',
            'Anneal: heals damage, and lets dopants diffuse',
            'The question: how far did the boron move?',
          ],
        },
      },
      { say: "Silicon is the most perfect crystal people make. Wafers grown by the Czochralski method are essentially free of dislocations, 300 mm across." },
      {
        say: "Silicon has the diamond cubic structure: an FCC lattice with two atoms on each point. Eight atoms per cell.",
        board: {
          title: 'Silicon by the numbers',
          lines: [
            'Diamond cubic, a = 0.5431 nm, 8 atoms per cell',
            'Atoms per cm³ = 8 ÷ (5.431 × 10⁻⁸ cm)³ = 5.0 × 10²²',
            'Typical doping: 10¹⁵ to 10²⁰ atoms per cm³',
            'Boron (p-type) and phosphorus or arsenic (n-type)',
          ],
        },
      },
      {
        solve: {
          title: 'How dilute is the doping?',
          prompt: 'Silicon holds 5.0 × 10²² atoms per cm³. A region is doped with 1.0 × 10¹⁶ boron atoms per cm³. One boron atom for every how many silicon atoms?',
          answer: 5000000,
          accept: ['5 million', '5e6', '5×10⁶'],
          hints: ['Divide the silicon atoms by the boron atoms.', '5.0×10²² ÷ 1.0×10¹⁶ = 5×10⁶.'],
          solution: '5.0×10²² ÷ 1.0×10¹⁶ = 5.0×10⁶. One boron atom per five million silicon atoms, and it still changes the conductivity a thousandfold or more.',
          after: 'A few atoms in millions decide how a transistor behaves. That is why fabs are so clean.',
        },
      },
      { say: "Today most dopants go in by ion implantation: atoms fired into the wafer at set energies. It is precise, but it knocks silicon atoms out of place." },
      {
        say: "So every implant is followed by an anneal. It repairs the damage and puts dopants on lattice sites, where they work. But they also diffuse.",
        board: {
          title: 'Implant, then anneal',
          lines: [
            'Implant: precise dose and depth, but a damaged lattice',
            'Anneal: repairs damage, activates dopants',
            'Side effect: dopants spread by about √(Dt)',
            'Extra vacancies and interstitials speed diffusion (TED)',
            'The "thermal budget": total time at temperature',
          ],
        },
      },
      { say: "Point defects again. Implant damage leaves extra interstitials that speed boron up for a while. Engineers call it transient enhanced diffusion." },
      {
        check: {
          ask: 'Why do modern fabs use very short, very hot anneals, of seconds or less?',
          replies: ['To repair and activate while keeping √(Dt) small', 'Because long anneals melt silicon', 'To add more boron', 'To grow larger grains'],
          right: 0,
          why: 'Activation needs heat, but diffusion grows with time. A rapid anneal gives the heat with very little time, so dopants barely move.',
        },
      },
      { say: "Back to the lot. At 1100 °C boron in silicon has D near 1.5 × 10⁻¹³ cm²/s. Handbook values vary, so a fab uses its own measured data." },
      {
        solve: {
          title: 'How far did the boron move?',
          prompt: 'Boron in silicon at 1100 °C: D = 1.5 × 10⁻¹³ cm²/s. Find the diffusion length √(Dt) for the 50-minute run, in micrometers (1 µm = 10⁻⁴ cm).',
          answer: 0.21,
          tolerance: 0.006,
          unit: 'µm',
          hints: ['t = 50 × 60 = 3,000 s. Dt = 4.5×10⁻¹⁰ cm².', '√(4.5×10⁻¹⁰) = 2.12×10⁻⁵ cm. Convert to µm.'],
          solution: 't = 3,000 s. Dt = 1.5×10⁻¹³ × 3,000 = 4.5×10⁻¹⁰ cm². √ = 2.12×10⁻⁵ cm = 0.21 µm. The 30-minute recipe gives √(4.5×10⁻¹⁰ × 0.6) = 0.16 µm.',
          after: 'About 0.05 µm farther than planned, roughly 30 percent. In a modern device that may matter a lot.',
        },
      },
      { say: "The ratio is the quick way: √(50 ÷ 30) = 1.29. The diffusion length grows 29 percent, whatever D turns out to be." },
      { say: "That ratio trick is worth keeping. When D is uncertain, the ratio is still exact, because the same D appears on top and bottom." },
      {
        say: "Is that a problem? It depends on the device spec. The engineer does not guess. She measures and follows the fab’s disposition process.",
        board: {
          title: 'An off-recipe lot',
          lines: [
            'Put the lot on hold; log the excursion',
            'Measure: sheet resistance, a test-structure profile',
            'Compare with the spec window and with past lots',
            'Disposition: release, rework, or scrap, with signatures',
          ],
        },
      },
      {
        check: {
          ask: 'The lot’s test results land just outside the spec window. Your manager says, “Ship it, no one will notice.” What do you do?',
          replies: ['Hold it and escalate through the review process, in writing', 'Ship it as told', 'Quietly change the spec', 'Retest until one number passes'],
          right: 0,
          why: 'An out-of-spec lot goes to the material review process, not out the door. Retesting until something passes, or changing the spec, is falsifying the record.',
        },
      },
      {
        say: "Safety in a fab is serious. The dopant gases, arsine, phosphine and diborane, are highly toxic. They sit in sealed gas cabinets with leak sensors.",
        board: {
          title: 'Fab safety and ethics',
          lines: [
            'Toxic dopant gases: sealed cabinets, detectors, training',
            'Cleanroom gowning keeps particles off wafers',
            'Every excursion is logged, even small ones',
            'Data are never edited to make a lot pass',
          ],
        },
      },
      {
        code: {
          title: 'The disposition note',
          kind: 'write',
          prompt: 'Write a short note (60 to 150 words) to your manager about the lot: what happened, the estimated extra diffusion with numbers, what you measured or will measure, and your recommendation.',
          starter: 'The anneal ran long but it is probably fine. Ship it.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Says the anneal ran 50 minutes instead of 30', uses: '50[\\s\\S]{0,40}30|30[\\s\\S]{0,40}50' },
            { name: 'Gives the diffusion estimate', uses: '0\\.2|0\\.16|29|30 ?%|30 percent', flags: 'i' },
            { name: 'Names a measurement', uses: 'sheet resistance|measure|test structure|profile', flags: 'i' },
            { name: 'Puts the lot on hold', uses: 'hold', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|propose|suggest', flags: 'i' },
          ],
          hints: [
            'Start with the facts: which lot, what step, 50 minutes instead of 30 at 1100 °C.',
            'Then the estimate (0.16 to 0.21 µm, about 30 percent farther), the measurements, the hold, and your recommendation.',
          ],
          solution: 'Lot 7731 ran its boron anneal at 1100 °C for 50 minutes instead of 30 after a furnace fault. I have put the lot on hold and logged the excursion. Using √(Dt), the boron diffusion length grew from about 0.16 to 0.21 µm, about 30 percent. I will measure sheet resistance on the test wafers and compare with the spec window and the last ten lots. I recommend we decide release or scrap at tomorrow’s review, once those results are in.',
          review: 'Looks for the facts of the excursion, a numerical estimate, a measurement plan, the hold, and a clear recommendation tied to evidence.',
          after: 'That is the note a good fab engineer writes: facts, numbers, a plan, and no guessing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is an anneal both necessary and risky for the dopants in a chip?',
          example: 'Necessary: it repairs implant damage and puts the dopants on lattice sites. Risky: the dopants diffuse about √(Dt), so too much time spreads them past the design.',
        },
      },
      { pause: "Any questions about doping, anneals, or how a fab handles a lot that went wrong?" },
      { say: "Next case: a truck of steel plate at the dock, its mill test report, and a hardness tester. The last job lesson." },
    ],
    recap: [
      'Silicon is diamond cubic, a = 0.5431 nm, 5.0 × 10²² atoms per cm³; doping of one in millions sets its behavior.',
      'Implants are precise but damage the lattice; the anneal repairs it, and dopants spread about √(Dt).',
      'Diffusion length scales as √t: 50 minutes instead of 30 moves boron about 29 percent farther.',
      'An off-recipe lot is held, measured and dispositioned in writing; data are never edited to pass.',
    ],
    words: [
      { term: 'dopant', means: 'an impurity added on purpose, in tiny amounts, to set a semiconductor’s conductivity' },
      { term: 'ion implantation', means: 'firing dopant ions into a wafer at a set energy and dose' },
      { term: 'anneal', means: 'a heat treatment that repairs damage and lets atoms settle onto lattice sites' },
      { term: 'thermal budget', means: 'the total heat, time at temperature, a wafer can take without harm' },
      { term: 'excursion', means: 'a process step that ran outside its recipe or limits' },
      { term: 'disposition', means: 'the recorded decision on an off-spec lot: release, rework or scrap' },
    ],
    homework: {
      deed: 'Compare three anneal recipes with √(Dt) and write a one-page memo',
      how: 'For boron in silicon, use D = 1.5×10⁻¹³ cm²/s at 1100 °C and D = 4×10⁻¹⁵ cm²/s at 950 °C. Compute √(Dt) in µm for: 30 min at 1100 °C, 50 min at 1100 °C, and 60 min at 950 °C. Put them in a small table. Write a short memo to a made-up manager: which recipe moves the boron least, and why temperature matters more than time. Save it.',
      link: 'https://www.doitpoms.ac.uk/tlplib/semiconductors/index.php',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mse301-12',
    title: 'On the job: the mill test report and the hardness check',
    minutes: 14,
    goals: [
      'Read a mill test report and check it against a material spec',
      'Run and read a hardness test, and estimate strength from it',
      'Write an honest incoming-inspection result',
    ],
    steps: [
      {
        say: "Last job case. A truck of steel plate arrives for a building job, sold as ASTM A36. The receiving inspector hands you its mill test report.",
        board: {
          title: 'MSE 301 · Lesson 12: Incoming inspection',
          lines: [
            'The paper: the mill test report (MTR)',
            'The spec: ASTM A36 structural steel',
            'The check: a hardness test in the lab',
            'The result: accept, or a nonconformance report',
          ],
        },
      },
      { say: "An MTR, or mill cert, is the steel’s birth certificate. It ties the plate to a heat number: one batch melted and cast together at the mill." },
      { say: "Every structural job depends on that link. If a beam fails years later, the heat number leads investigators back to the mill’s records." },
      {
        say: "Here is what an MTR lists. The heat number stamped on the plate must match the one on the paper. If it does not, nothing else counts.",
        board: {
          title: 'Reading an MTR',
          lines: [
            'Heat number, spec and grade, size',
            'Chemistry: C, Mn, P, S, Si, Cu …',
            'Tensile test: yield, tensile strength, elongation',
            'A signature certifying the results',
            'Europe: EN 10204 type 3.1 certificate',
          ],
        },
      },
      {
        say: "Now the spec. Copy the A36 strength limits. These are the numbers your plate must meet.",
        board: {
          title: 'ASTM A36 strength',
          lines: [
            'Yield strength: at least 36 ksi (250 MPa)',
            'Tensile strength: 58 to 80 ksi (400 to 550 MPa)',
            '1 ksi = 6.895 MPa',
            'Chemistry and elongation limits too (see the spec)',
          ],
        },
      },
      {
        solve: {
          title: 'Does the yield strength pass?',
          prompt: 'The MTR reports a yield strength of 290 MPa. Convert it to ksi (1 ksi = 6.895 MPa).',
          answer: 42.1,
          tolerance: 0.2,
          unit: 'ksi',
          hints: ['Divide MPa by 6.895.', '290 ÷ 6.895 = 42.06.'],
          solution: '290 ÷ 6.895 = 42.1 ksi. A36 needs at least 36 ksi, so it passes.',
          after: 'Passes. Mixed units on one page are normal in the U.S.; convert before you compare.',
        },
      },
      {
        check: {
          ask: 'The MTR reports a tensile strength of 590 MPa. Does it meet A36?',
          replies: ['No; it is above the 550 MPa maximum', 'Yes; stronger is always better', 'Yes; only yield matters', 'You cannot tell from the MTR'],
          right: 0,
          why: 'A36 caps tensile strength at 80 ksi, or 550 MPa. A spec range means a range. Steel that is too strong may be less ductile or harder to weld than the design assumes.',
        },
      },
      { say: "Paper can be wrong, and sometimes it is false. So many buyers spot-check. A hardness test is fast, cheap and nearly harmless to the part." },
      { say: "It leaves only a small dent, and the reading takes seconds. Portable testers let inspectors check plate right on the dock." },
      {
        say: "Hardness is resistance to an indenter. For steel, the common scales are Rockwell, in ASTM E18, and Brinell, in ASTM E10.",
        board: {
          title: 'Hardness tests',
          lines: [
            'Rockwell B (HRB): a steel ball; for softer steels',
            'Rockwell C (HRC): a diamond cone; for hardened steels',
            'Brinell (HB): a 10 mm ball; good for plate and castings',
            'Rough rule, steels: tensile (MPa) ≈ 3.45 × HB',
          ],
        },
      },
      {
        lab: {
          title: 'Hardness of annealed and quenched steel',
          at: 1,
          intro: "Come to the furnace. Esther has two bars of 1045 steel. One cooled slowly in the furnace; we will quench the other and then test both.",
          steps: [
            { do: 'Watch the bar come out of the furnace', see: 'Esther, in a face shield and heat gloves, lifts the bar out glowing orange near 845 °C and plunges it into water. It hisses and turns dark.' },
            { do: 'Test the slow-cooled bar', see: 'On the Rockwell B scale the tester reads about 88 HRB, a soft, tough steel.' },
            { do: 'Test the quenched bar', see: 'Too hard for the B scale. On Rockwell C it reads about 55 HRC, hard and brittle.' },
            {
              do: 'Explain the difference',
              ask: 'Same steel, same shape. Why is the quenched bar so much harder?',
              replies: ['Fast cooling trapped carbon in a strained structure (martensite)', 'Water added carbon to it', 'It has larger grains', 'The tester was set wrong'],
              right: 0,
              why: 'Quenching gives no time for carbon to diffuse out, so it is trapped in a strained crystal, martensite, full of obstacles to dislocations. MSE 302 covers it in depth.',
            },
          ],
          record: 'Write both readings and one sentence on why cooling speed changed the hardness.',
          after: 'That is why a hardness check can catch steel that was mislabeled or heat-treated wrong.',
        },
      },
      {
        solve: {
          title: 'Strength from hardness',
          prompt: 'A Brinell test on the A36 plate reads 140 HB. Estimate its tensile strength in MPa with the rough rule tensile ≈ 3.45 × HB.',
          answer: 483,
          tolerance: 5,
          unit: 'MPa',
          hints: ['Multiply 3.45 by 140.', '3.45 × 140 = 483.'],
          solution: '3.45 × 140 = 483 MPa, about 70 ksi. That sits inside A36’s 400 to 550 MPa, so the hardness agrees with the MTR.',
          after: 'A rough estimate only; ASTM E140 gives proper conversion tables. But it agrees, and that is the point of a spot check.',
        },
      },
      { say: "When a check fails, the inspector writes a nonconformance report: what was found, against which requirement, and what happens to the material." },
      { say: "Why the care? In 2021 a U.S. foundry’s metallurgy director pleaded guilty to faking steel test results for Navy submarines for about 30 years." },
      { say: "The lesson is simple. A test result is a promise someone relies on for safety. You report the real number, even when it fails, every time." },
      {
        check: {
          ask: 'The heat number on the plate does not match the MTR, but the numbers on the MTR all pass. What is your result?',
          replies: ['Hold the plate and write a nonconformance report', 'Accept it; the numbers pass', 'Restamp the plate to match', 'Use a different MTR that matches'],
          right: 0,
          why: 'Without a matching heat number the MTR says nothing about this plate. Hold it, write a nonconformance report and ask the supplier for the right certificate.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new receiving inspector why we check the heat number and spot-check hardness even when the MTR passes.',
          look: ['heat number', 'traceability', 'hardness', 'spec', 'false'],
          model: 'The heat number ties this plate to the tests on the paper; without it the MTR is about some other steel. A quick hardness test checks that the steel really behaves like the spec, since paperwork can be mistaken or false.',
        },
      },
      { pause: "Questions on MTRs, specs or hardness? That is the end of the job unit." },
      { say: "Next unit is your own project: you will grow real crystals at home, study them, and show the results." },
    ],
    recap: [
      'An MTR ties a plate to its heat number and lists chemistry and tensile results; the heat number must match.',
      'ASTM A36: yield at least 36 ksi (250 MPa), tensile 58 to 80 ksi (400 to 550 MPa).',
      'Rockwell (E18) and Brinell (E10) hardness are quick checks; tensile ≈ 3.45 × HB is a rough guide for steel.',
      'A mismatch or a failed number means hold and write a nonconformance report; results are never faked.',
    ],
    words: [
      { term: 'mill test report (MTR)', means: 'the certificate from the steel mill listing a heat’s chemistry and test results' },
      { term: 'heat number', means: 'the ID of one batch of metal melted together, stamped on the product' },
      { term: 'traceability', means: 'being able to tie a part back to its records and origin' },
      { term: 'Rockwell hardness', means: 'a hardness scale from how deep an indenter sinks under load' },
      { term: 'nonconformance report (NCR)', means: 'a written record that a part or material does not meet its requirements' },
    ],
    homework: {
      deed: 'Check a published steel data sheet against ASTM A36 on a checklist',
      how: '1. Find a free data sheet or sample mill test report for A36 plate online (MatWeb lists A36 properties). 2. Make a one-page incoming-inspection checklist with rows for heat number, spec, yield, tensile, and chemistry, each with the A36 limit. 3. Fill it in from the sheet, converting MPa and ksi as needed. 4. Write your result: accept or hold, and why. Save the page.',
      link: 'https://www.matweb.com/',
    },
  },

  // ═════════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mse301-13',
    title: 'Project, step 1: plan a salt-crystal growth study',
    minutes: 13,
    goals: [
      'Pose a testable question about how growth speed shapes crystals',
      'Plan a fair, safe test with two dishes of salt solution',
      'Work out the salt and water you need before you start',
    ],
    steps: [
      {
        say: "For the last four lessons you run one real study at home and keep it. You will grow salt crystals and find out how growth speed shapes them.",
        board: {
          title: 'MSE 301 · Lesson 13: Plan your project',
          lines: [
            'Question: does slower growth give bigger, better crystals?',
            'The method: two dishes, fast and slow evaporation',
            'The science: unit cells, nucleation, growth and defects',
            'Four sittings: plan, do, check and improve, show',
          ],
        },
      },
      { say: "Salt is a real crystal you can hold. Each cube is its cubic unit cell, repeated millions of times along every edge. Unit 1 shows up in a kitchen dish." },
      {
        say: "Here is what is inside every cube you will grow. Copy it; you will use these numbers in your report.",
        board: {
          title: 'Sodium chloride',
          lines: [
            'Rock-salt structure: an FCC lattice, basis Na + Cl',
            'a = 0.5640 nm; 4 NaCl units per cell',
            'Cubic cell; its slow-growing {100} faces make cubes',
            'Density 2.16 g/cm³',
          ],
        },
      },
      { say: "Crystals grow in two stages. First nucleation: a tiny seed forms. Then growth: atoms add to it. The balance between them sets size and shape." },
      {
        say: "Here is the idea to test. Fast evaporation makes many seeds at once, so many small crystals. Slow evaporation lets a few seeds grow large.",
        board: {
          title: 'Nucleation and growth',
          lines: [
            'Fast evaporation: many nuclei → many small crystals',
            'Slow evaporation: few nuclei → fewer, larger crystals',
            'Very fast growth: edges outrun faces → hollow “hopper” cubes',
            'Dust and scratches act as extra nucleation sites',
          ],
        },
      },
      {
        check: {
          ask: 'Why does salt need evaporation, rather than cooling, to crystallize well?',
          replies: ['Its solubility barely changes with temperature', 'Salt cannot dissolve in warm water', 'Cooling makes it melt', 'Evaporation adds salt'],
          right: 0,
          why: 'Salt dissolves about 36 g per 100 mL of water whether the water is cold or hot. So cooling drives out very little; removing water is what forces it out.',
        },
      },
      {
        say: "Now the fair test. Change one thing, the evaporation speed. Keep everything else the same.",
        board: {
          title: 'The plan',
          lines: [
            'Change: dish A open and warm; dish B loosely covered, cool',
            'Same: the solution, 50 mL each, the same kind of dish',
            'Measure: dish mass daily, photos with a ruler',
            'At the end: count crystals, measure the 10 largest',
          ],
        },
      },
      { say: "Use pickling or canning salt if you can. It is pure salt. Iodized table salt has additives that cloud the solution, though it still works." },
      { say: "Make the solution with room-temperature water and patient stirring. No stove or kettle is needed, since heat barely helps salt dissolve." },
      { say: "Pick dishes that are shallow and wide, like glass pie plates or saucers. A wide surface dries in days, a deep jar in weeks." },
      {
        solve: {
          title: 'How much salt?',
          prompt: 'Salt dissolves about 36 g per 100 mL of water at room temperature. You want 150 mL of saturated solution for two dishes of 50 mL plus some spare. About how many grams of salt dissolve in 150 mL of water?',
          answer: 54,
          tolerance: 1,
          unit: 'g',
          hints: ['36 g per 100 mL means 0.36 g per mL.', '0.36 × 150 = ?'],
          solution: '0.36 g/mL × 150 mL = 54 g. Add a little extra, about 60 g, stir until no more dissolves, let the rest settle and pour off the clear liquid.',
          after: 'A little undissolved salt at the bottom proves the solution is saturated. That is what you want.',
        },
      },
      {
        say: "Safety is simple here, but real. Copy the rules into your plan.",
        board: {
          title: 'Safety rules',
          lines: [
            'Room-temperature water only; no stove, no kettle',
            'Never set a dish on a heater, a stove or a lamp',
            'Keep dishes away from pets: too much salt is toxic to them',
            'Label the dishes “not food”; wipe spills',
          ],
        },
      },
      {
        check: {
          ask: 'You want dish A to dry faster. Which is a safe and fair way?',
          replies: ['Set it open in a warm, airy room, away from heaters', 'Put it on the stove', 'Put it on a space heater', 'Add more salt to dish A only'],
          right: 0,
          why: 'An open dish in a warm, airy room dries faster safely. A stove or heater is a burn and fire risk, and adding salt to one dish would change two things at once.',
        },
      },
      { say: "Write your prediction before you start. A prediction written first is what makes this a test, not just a craft." },
      { say: "Plan your time, too. Setup takes about half an hour. Then two minutes a day to weigh and photograph, for three days to a week." },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan in 70 to 170 words: the question, what you change, what you keep the same, what you measure and with what, and two safety rules.',
          starter: 'I will make some salt crystals and see what happens.',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'States a question', uses: '\\?|question', flags: 'i' },
            { name: 'Names the two dishes', uses: 'two dishes|dish A|dish B|2 dishes', flags: 'i' },
            { name: 'Says what changes', uses: 'evaporat', flags: 'i' },
            { name: 'Says what stays the same', uses: 'same|constant|keep', flags: 'i' },
            { name: 'Names a measurement', uses: 'ruler|scale|photo|measure', flags: 'i' },
            { name: 'Gives safety rules', uses: 'pet|stove|heater|safe', flags: 'i' },
          ],
          hints: [
            'Start with the question, then the one thing you change: fast or slow evaporation.',
            'Then what stays the same, what you measure (mass, photos, crystal sizes) and two safety rules.',
          ],
          solution: 'Question: does slower evaporation grow larger, more perfect salt crystals? I will use two dishes of the same kind, each with 50 mL of the same saturated solution of pickling salt. The only change is evaporation speed: dish A sits open in a warm, airy room; dish B is loosely covered with a paper towel in a cool room. I will weigh each dish daily on a kitchen scale and photograph it beside a ruler. At the end I will count the crystals and measure the ten largest. Safety: room-temperature water only, no stove or heater, and both dishes kept away from pets.',
          review: 'Looks for one question, one change, controls, a measurement plan with tools, and safety rules that fit a home kitchen.',
          after: 'A friend could follow that. That is the test of a good plan.',
        },
      },
      {
        note: {
          prompt: 'Write your prediction: which dish will grow the larger crystals, and why, in terms of nucleation and growth?',
          example: 'Dish B will grow fewer, larger cubes, because slow evaporation forms few nuclei and gives each time to grow. Dish A will make many small crystals and maybe hopper cubes.',
        },
      },
      { pause: "Any questions about the plan, the salt or the safety rules before you start?" },
      { say: "To close: one question, one change, everything else the same, a written prediction, and rules you will really follow. Next time, you start." },
    ],
    recap: [
      'Salt is a rock-salt crystal: FCC lattice, a = 0.5640 nm, four NaCl per cell; that is why it grows as cubes.',
      'Nucleation then growth: fast evaporation gives many small crystals, slow gives fewer, larger ones.',
      'Salt dissolves about 36 g per 100 mL at any kitchen temperature, so it crystallizes by evaporation.',
      'Change only the evaporation speed; room-temperature water, no heaters, dishes away from pets.',
    ],
    words: [
      { term: 'nucleation', means: 'the first forming of a tiny, stable crystal seed' },
      { term: 'crystal growth', means: 'atoms or ions adding to an existing crystal' },
      { term: 'saturated solution', means: 'a solution holding as much dissolved salt as it can at that temperature' },
      { term: 'rock-salt structure', means: 'the structure of NaCl: an FCC lattice with an Na and a Cl on each point' },
      { term: 'hopper crystal', means: 'a cube whose edges grew faster than its faces, leaving stepped, hollow faces' },
    ],
    homework: {
      deed: 'Write and save your salt-crystal project plan with a prediction',
      how: '1. Gather two matching shallow dishes, pickling or plain salt, a measuring cup, a kitchen scale, a ruler and a phone. 2. Write your plan: the question, what changes, what stays the same, what you measure, and your safety rules. 3. Make a log table: date, time, mass of dish A, mass of dish B, notes, photo name. 4. Write your prediction. Save it as a document or sheet.',
      link: 'https://www.doitpoms.ac.uk/tlplib/crystallography3/index.php',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mse301-14',
    title: 'Project, step 2: grow the crystals and keep the log',
    minutes: 13,
    goals: [
      'Make a saturated salt solution and set up both dishes the same way',
      'Keep a daily log of mass, photos and notes',
      'Predict how much salt comes out as the water evaporates',
    ],
    steps: [
      {
        say: "Today you start the real thing. We will set up a practice pair of dishes here first, so nothing surprises you at home.",
        board: {
          title: 'MSE 301 · Lesson 14: Do it',
          lines: [
            'Make the saturated solution; pour off the clear part',
            'Fill both dishes the same; label them A and B',
            'Weigh and photograph on day 0',
            'Log every day until the dishes are dry',
          ],
        },
      },
      { say: "The pour matters. Undissolved grains carried into a dish become seeds, and you lose control of nucleation. Let it settle, then pour gently." },
      { say: "Clean both dishes with soap, rinse well and dry them. A greasy film or old salt grains change where crystals start." },
      {
        lab: {
          title: 'Setting up the practice dishes',
          at: 0,
          intro: "Come to the demonstration table. Esther has salt, water, a scale and two glass dishes. Set them up exactly as you will at home.",
          steps: [
            { do: 'Stir 60 g of salt into 150 mL of water', see: 'After five minutes of stirring, a thin layer of salt still sits on the bottom. The liquid above is clear: saturated.' },
            { do: 'Pour 50 mL into each dish', see: 'Esther pours slowly from the top, leaving the undissolved salt behind. Each dish gets a label: A open, B covered.' },
            { do: 'Weigh both dishes on day 0', see: 'Dish A reads 268.4 g and dish B 271.0 g, dish and solution together. She writes both in the log with the time.' },
            {
              do: 'Look at last week’s practice dishes',
              ask: 'One dish has many tiny crystals in a crust; the other a few clear cubes. Which dried faster?',
              replies: ['The crusty one with many tiny crystals', 'The one with a few clear cubes', 'They dried at the same speed', 'You cannot tell'],
              right: 0,
              why: 'Fast drying pushes the solution far past saturation at once, so many nuclei form together. Slow drying lets a few nuclei take all the salt.',
            },
            { do: 'Photograph with a ruler', see: 'A ruler laid beside each dish, the phone held straight above it. Now every photo has its own scale.' },
          ],
          record: 'Write your day 0 masses and what each dish looks like.',
          after: 'That is your setup. Do it the same way at home, and your two dishes will differ only in what you planned.',
        },
      },
      {
        say: "Why weigh daily? The mass lost is water evaporated. It tells you how fast each dish dries, which is the very thing you are changing.",
        board: {
          title: 'Mass tells the story',
          lines: [
            'Mass lost each day = water evaporated',
            'Evaporation rate = grams lost per day',
            'Dish A should lose faster than dish B',
            'If not, your change did not work: note it',
          ],
        },
      },
      { say: "Weigh on the same scale, at about the same time, with the cover off dish B for just the moment of weighing. Then put it back the same way." },
      {
        say: "Here is the log. A row a day, filled in at about the same time. Never fill in a missed day from memory; leave it blank and say so.",
        board: {
          title: 'The daily log',
          lines: [
            'Date | time | mass A | mass B | room temperature',
            'Notes: first crystals seen, crust, shapes',
            'Photo file names, each with the ruler in view',
            'A missed reading stays blank, with a note',
          ],
        },
      },
      {
        check: {
          ask: 'You forgot to weigh on day 3. What goes in the log?',
          replies: ['A blank with a note: missed', 'A guess between day 2 and day 4', 'Day 4’s number', 'Nothing; delete the row'],
          right: 0,
          why: 'A log is a record of what you really measured. A gap with a note is honest data; a guess pretends to be a measurement.',
        },
      },
      { say: "You can predict how much salt will have come out at any point. The water left can hold only 0.36 g per mL. The rest has crystallized." },
      {
        solve: {
          title: 'How much salt has crystallized?',
          prompt: 'Dish A started with 50 mL of saturated solution: 50 mL of water holding 18 g of salt. By day 2 it has lost 30 g of water. Using 0.36 g of salt per mL, how many grams of salt have crystallized?',
          answer: 10.8,
          tolerance: 0.2,
          unit: 'g',
          hints: ['Water left: 50 − 30 = 20 mL. It holds 0.36 × 20 = 7.2 g.', 'Crystallized = 18 − 7.2.'],
          solution: 'Water left = 20 mL, holding 0.36 × 20 = 7.2 g. Crystallized = 18 − 7.2 = 10.8 g.',
          after: 'So by day 2 most of the salt is already crystal. The mass log tells you that without touching a dish.',
        },
      },
      { say: "That treats 1 mL of water as 1 g and ignores the small volume the salt itself takes. It is an estimate, and you will say so in your report." },
      {
        say: "What to look for each day. Write what you see, in plain words, before you decide what it means.",
        board: {
          title: 'What to watch',
          lines: [
            'When the first crystals appear, and where',
            'Shape: clean cubes, hopper cubes, or crust',
            'Salt “creeping” up the dish walls',
            'Anything odd: dust, a bump, a cold night',
          ],
        },
      },
      { say: "Salt creep is normal. The film of solution climbs the glass, dries and leaves a white rim. Note it; it is part of fast evaporation." },
      { say: "Do not stir or touch the dishes while they grow. Every bump can knock off new seeds, and that changes the thing you are measuring." },
      {
        check: {
          ask: 'Dish B grows a few cubes but also a crust where a hair fell in. What do you note?',
          replies: ['The hair, and that it likely seeded extra crystals there', 'Nothing; it is not important', 'Remove the crust and pretend it was not there', 'Restart both dishes at once'],
          right: 0,
          why: 'A hair or dust is a nucleation site. Note it with a photo. It is a real effect, and it explains part of what you see.',
        },
      },
      {
        note: {
          prompt: 'Write your first log entry today, with the masses and what each dish looks like at the start.',
          example: 'Day 0, 7:30 pm, 21 °C. Dish A 268.4 g, dish B 271.0 g. Both clear, no crystals. Photos A0 and B0 with ruler.',
        },
      },
      { pause: "Any questions about the setup or the log before you start at home?" },
      { say: "Run your dishes until both are dry, usually three days to a week. Then bring your log and photos to the next lesson." },
    ],
    recap: [
      'Make the solution saturated, let it settle, and pour only the clear part into both dishes.',
      'Weigh and photograph every day with a ruler in view; a missed reading stays blank with a note.',
      'Salt crystallized = salt at the start − 0.36 g × mL of water left; the mass log tells you this.',
      'Do not touch the dishes; note dust, bumps and creep, since they change nucleation.',
    ],
    words: [
      { term: 'supersaturation', means: 'more dissolved salt than the solution can hold at rest; it drives nucleation' },
      { term: 'salt creep', means: 'salt climbing a dish wall as the liquid film dries' },
      { term: 'lab log', means: 'the dated record of every measurement and observation, as it happened' },
      { term: 'scale bar', means: 'a known length in a photo, such as a ruler, so sizes can be measured' },
    ],
    homework: {
      deed: 'Set up both crystal dishes and log day 0 and the following days',
      how: '1. Stir about 60 g of salt into 150 mL of room-temperature water for five minutes and let it settle. 2. Pour 50 mL of the clear liquid into each dish; label A (open, warm airy room, away from heaters) and B (loosely covered, cool room), both away from pets. 3. Weigh and photograph each with a ruler. 4. Log mass, time, temperature and notes every day until dry. Save the log and photos together.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mse301-15',
    title: 'Project, step 3: measure, check and improve the study',
    minutes: 14,
    goals: [
      'Turn your photos and mass log into numbers: sizes, counts and rates',
      'Judge whether the difference between dishes is real, and name the errors',
      'Plan one improvement and start it',
    ],
    steps: [
      {
        say: "Your dishes are dry. Today you turn photos and a log into numbers, check them hard, and make the study better.",
        board: {
          title: 'MSE 301 · Lesson 15: Check and improve',
          lines: [
            'Rates: grams of water lost per day, each dish',
            'Sizes: edge length of the 10 largest crystals',
            'Counts: crystals in a marked square',
            'Then: is the difference real? What would make it surer?',
          ],
        },
      },
      { say: "Start with the mass log. Plot mass against day for both dishes on one chart. The slope is the evaporation rate." },
      { say: "A spreadsheet does this in minutes. Put days in one column, masses in two more, and insert a line chart. Label the axes with units." },
      {
        solve: {
          title: 'The evaporation rate of dish B',
          prompt: 'Dish B weighed 271.0 g on day 0 and 224.2 g on day 6, when it was dry. What was its average evaporation rate in grams per day?',
          answer: 7.8,
          tolerance: 0.1,
          unit: 'g/day',
          hints: ['Mass lost = 271.0 − 224.2.', '46.8 g ÷ 6 days.'],
          solution: 'Lost 46.8 g over 6 days: 46.8 ÷ 6 = 7.8 g of water per day.',
          after: 'If dish A lost about the same water in 2 days, it dried about three times faster. Your change worked.',
        },
      },
      { say: "Check the chart before you trust it. A sudden jump usually means a reading error or a bumped dish. Check your notes; never just smooth it away." },
      {
        say: "Next, crystal size. Measure from your photos, using the ruler in each one as the scale. The free program ImageJ, or Fiji, does it well.",
        board: {
          title: 'Measuring from a photo',
          lines: [
            'Set the scale: draw along 10 mm of the ruler',
            'Measure the edge of the 10 largest crystals',
            'Photo straight down: an angled shot shrinks lengths',
            'Count crystals inside a marked 1 cm square',
          ],
        },
      },
      {
        solve: {
          title: 'Average size in dish B',
          prompt: 'The five largest cubes in dish B measure 4.2, 3.6, 5.1, 3.9 and 4.7 mm. What is their mean edge length in mm?',
          answer: 4.3,
          tolerance: 0.05,
          unit: 'mm',
          hints: ['Add them: 4.2 + 3.6 + 5.1 + 3.9 + 4.7.', '21.5 ÷ 5.'],
          solution: 'Sum = 21.5 mm. Mean = 21.5 ÷ 5 = 4.3 mm. Dish A’s five largest averaged 1.1 mm.',
          after: 'Four times larger on average. Now ask whether that could be chance.',
        },
      },
      { say: "Look at the spread as well as the mean. If dish A’s largest crystal is bigger than dish B’s smallest, say so. Overlap is worth reporting." },
      { say: "Now let us look closer than a phone can, at the defects inside the crystals themselves." },
      {
        lab: {
          title: 'A close look at fast and slow salt',
          at: 0,
          intro: "Come to the demonstration table. Esther has crystals from both practice dishes under the stereo microscope. Let’s see the defects.",
          steps: [
            { do: 'Look at a slow-grown cube', see: 'Flat, glassy faces meeting at sharp right angles. A few tiny steps cross one face, each a layer of growth.' },
            { do: 'Look at a fast-grown crystal', see: 'A hopper cube: the edges stand up as raised frames around stepped, sunken faces, like a tiny staircase pyramid turned inward.' },
            {
              do: 'Explain the hopper shape',
              ask: 'Why are the faces sunken while the edges stand proud?',
              replies: ['Edges reach fresh solution faster, so they grow faster', 'The faces dissolved again', 'Salt is not really cubic', 'The microscope distorts it'],
              right: 0,
              why: 'Corners and edges stick out into richer solution and grab salt first. When growth is fast, the face centers fall behind. That is a growth defect you can see.',
            },
            { do: 'Look for trapped liquid', see: 'Inside the fast crystal, tiny dark bubbles: pockets of solution sealed in as it grew. Slow crystals have far fewer.' },
            { do: 'Press a blade on a cube', see: 'Esther taps a blade on a slow cube. It splits cleanly along a flat face, parallel to the cube sides: the (100) planes.' },
          ],
          record: 'Sketch a clean cube and a hopper cube, and label one defect in each.',
          after: 'Steps, hopper faces and trapped liquid are all defects of growth. You saw unit 1 in a salt grain.',
        },
      },
      {
        check: {
          ask: 'You ran one dish of each kind. What is the main weakness of that test?',
          replies: ['With one of each, chance could explain the difference', 'Salt is the wrong material', 'There were too many photos', 'Nothing; one each proves it'],
          right: 0,
          why: 'One dish of each cannot tell a real effect from a fluke such as a hair or a bump. Repeats, two or three dishes of each, make the result trustworthy.',
        },
      },
      {
        say: "Now list your errors honestly. Every real study has some. Naming them is what makes your result believable.",
        board: {
          title: 'Sources of error',
          lines: [
            'Only one dish per condition',
            'Room temperature and humidity changed day to day',
            'Dust and hairs seeded extra crystals',
            'Photo angle and choosing which crystals to measure',
          ],
        },
      },
      { say: "Then pick one improvement and start it. Either repeat with two dishes of each kind, or try the seed-crystal method for one large crystal." },
      {
        say: "The seed method is how real single crystals are grown, from table salt to the silicon in your phone: start from one seed, grow it slowly.",
        board: {
          title: 'The seed-crystal method',
          lines: [
            'Pick one clean, small cube from dish B',
            'Tie it on a thread; hang it in a jar of saturated solution',
            'Cover the jar loosely; keep it still and cool',
            'Weigh or measure the seed every few days',
          ],
        },
      },
      { say: "The silicon link is real. The Czochralski method dips a seed into molten silicon and pulls it up slowly. Same idea, at 1414 °C and with great care." },
      {
        check: {
          ask: 'Why does the seed-crystal method grow one large crystal instead of many small ones?',
          replies: ['Salt adds to the seed instead of forming new nuclei', 'The thread adds salt', 'The jar is warmer', 'It uses a different salt'],
          right: 0,
          why: 'Growing on an existing crystal is easier than forming a new nucleus. If the solution is only slightly supersaturated, salt goes onto the seed and few new crystals start.',
        },
      },
      {
        explain: {
          ask: 'Explain, in terms of nucleation and growth, what your results show, and how sure you can be.',
          look: ['nucleation', 'growth', 'evaporation', 'repeat', 'error'],
          model: 'Dish A dried three times faster and made many small crystals, some hopper-shaped. Dish B grew fewer, larger cubes, since slow evaporation formed few nuclei that each grew. With one dish each and changing room conditions, I need repeats to be sure.',
        },
      },
      { pause: "Any questions about your numbers, your errors or the improvement you chose?" },
      { say: "Next lesson is the last. You will write it up, show it, and learn how to name this work on a résumé and in an interview." },
    ],
    recap: [
      'Evaporation rate = mass lost ÷ days; plot both dishes on one chart to compare.',
      'Measure crystal sizes from photos using the ruler as scale; report the mean and the spread.',
      'Growth defects you can see: steps, hopper faces and trapped liquid; salt cleaves on its (100) planes.',
      'Name your errors, then improve: repeat with more dishes, or grow a single crystal from a seed.',
    ],
    words: [
      { term: 'evaporation rate', means: 'the mass of water lost per unit time' },
      { term: 'fluid inclusion', means: 'a small pocket of liquid trapped inside a growing crystal' },
      { term: 'cleavage', means: 'splitting of a crystal along a particular set of planes' },
      { term: 'seed crystal', means: 'a small crystal used to start the growth of one larger crystal' },
      { term: 'replicate', means: 'a repeat of the same test condition, to tell a real effect from chance' },
    ],
    homework: {
      deed: 'Analyze your crystal data and start one improved run',
      how: '1. In a spreadsheet, enter your mass log and chart mass against day for both dishes; find each evaporation rate. 2. Measure the 10 largest crystals in each dish from your photos (ImageJ/Fiji is free) and find the mean and range. 3. List your sources of error. 4. Start one improvement: two more dishes of each kind, or a seed crystal on a thread in a covered jar, away from pets. Save the sheet and a photo of the new setup.',
      link: 'https://imagej.net/software/fiji/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mse301-16',
    title: 'Project, step 4: write it up, show it and name it',
    minutes: 14,
    goals: [
      'Write a one-page report that ties your crystals to their structure',
      'Show the work clearly, with photos, a chart and a scale',
      'Name the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: "Last lesson. You have a real study: a plan, a log, photos, numbers and an improvement. Today you finish it and learn to show it.",
        board: {
          title: 'MSE 301 · Lesson 16: Finish and show',
          lines: [
            'A one-page report',
            'Link the crystal to the unit cell',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: "Every technical report follows the same order. Your crystal study fits it exactly.",
        board: {
          title: 'The one-page report',
          lines: [
            'Question and prediction',
            'Method: dishes, solution, conditions, measurements',
            'Results: rates, sizes, counts, a chart and two photos',
            'Discussion: nucleation, growth, defects',
            'Limits and next steps',
          ],
        },
      },
      { say: "Every photo gets a caption and a scale. Every number gets a unit. A reader should never wonder what they are looking at." },
      { say: "Keep the discussion short and specific. Say what you saw, then why, using the words from this class: nucleation, growth, defects, unit cell." },
      { say: "Now link the big to the small. A cube you can hold is the unit cell repeated millions of times along each edge. Let us count how many." },
      {
        solve: {
          title: 'How many cells along one edge?',
          prompt: 'A salt cube from your dish is 2.0 mm on an edge. Salt’s unit cell is a = 0.5640 nm. How many unit cells lie along one edge, in millions?',
          answer: 3.55,
          tolerance: 0.02,
          unit: 'million',
          hints: ['2.0 mm = 2.0 × 10⁻³ m; 0.5640 nm = 5.640 × 10⁻¹⁰ m.', '2.0×10⁻³ ÷ 5.640×10⁻¹⁰ = 3.55 × 10⁶.'],
          solution: '2.0×10⁻³ m ÷ 5.640×10⁻¹⁰ m = 3.55×10⁶ cells along each edge: 3.55 million. Cubed, that is about 4.5×10¹⁹ cells in the crystal.',
          after: 'Three and a half million cells in a line, and every one the same shape. That is why the whole crystal is a cube.',
        },
      },
      {
        solve: {
          title: 'Check salt’s density from its cell',
          prompt: 'Salt’s cell holds 4 NaCl units (molar mass 58.44 g/mol) and a = 0.5640 nm. Using N_A = 6.022 × 10²³, find the density in g/cm³.',
          answer: 2.16,
          tolerance: 0.02,
          unit: 'g/cm³',
          hints: ['a = 5.640×10⁻⁸ cm, a³ = 1.794×10⁻²² cm³.', 'Density = 4 × 58.44 ÷ (6.022×10²³ × 1.794×10⁻²²).'],
          solution: 'a³ = 1.794×10⁻²² cm³. Mass = 4 × 58.44 ÷ 6.022×10²³ = 3.882×10⁻²² g. Density = 3.882 ÷ 1.794 = 2.16 g/cm³. Handbook: 2.165.',
          after: 'Unit 1’s method, on your own crystal. Put that line in the discussion.',
        },
      },
      {
        check: {
          ask: 'Your dish B result was clear, but you ran only one dish of each. How should the report state it?',
          replies: ['Slow evaporation gave larger crystals here; repeats are needed to confirm', 'Slow evaporation always gives four times larger crystals', 'The result proves nucleation theory', 'Leave out the number of dishes'],
          right: 0,
          why: 'Say what you found and how far it reaches. One dish each is a real result, but a small one; the honest report names the limit and the next step.',
        },
      },
      {
        say: "Now name the work. A good résumé line says what you did, how, and what came of it, with a number.",
        board: {
          title: 'On a résumé',
          lines: [
            'Designed and ran a two-condition crystal growth study',
            'Logged mass daily; measured crystals by image analysis',
            'Found slow evaporation gave ~4× larger crystals',
            'Linked results to nucleation, growth and defects',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Ran a two-dish crystal growth study; slow evaporation gave ~4× larger crystals', 'Interested in crystals', 'Did a salt project at home', 'Responsible for science things'],
          right: 0,
          why: 'It starts with a verb, says what you did and gives a measured result. The others say nothing an employer can check or picture.',
        },
      },
      { say: "In an interview, tell it as a short story: the question, what you did, what went wrong, what you changed, and what you learned. Two minutes." },
      { say: "Interviewers for lab, quality and process jobs love the part that went wrong. It shows you check your own work and tell the truth about it." },
      { say: "For a portfolio, make one page: a title, two photos with scale bars, the chart, three sentences of findings, and a link to your log." },
      { say: "Now write the two parts people read first: the summary at the top of your report, and the one line for your résumé." },
      {
        code: {
          title: 'Your summary and résumé line',
          kind: 'write',
          prompt: 'Write a short summary of your project (3 to 6 sentences, 60 to 140 words) for the top of your report, then a résumé line on its own paragraph.',
          starter: 'I grew some salt crystals and they were cool.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: '4 to 8 sentences in all', sentences: [4, 8] },
            { name: 'Two paragraphs: summary and résumé line', paragraphs: [2, 2] },
            { name: 'Names evaporation', uses: 'evaporat', flags: 'i' },
            { name: 'Mentions nucleation or growth', uses: 'nucleat|growth', flags: 'i' },
            { name: 'Gives a number with a unit', uses: '\\d(\\.\\d+)?\\s?(mm|g|g/day|days)\\b', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|only one|repeat|uncertain|error', flags: 'i' },
          ],
          hints: [
            'Summary: the question, the two dishes, the main numbers (rates and sizes), the reason in terms of nucleation and growth, and one limit.',
            'Then a blank line and one résumé sentence starting with a verb such as Designed or Ran.',
          ],
          solution: 'I tested whether slower evaporation grows larger salt crystals. Two dishes of the same saturated solution dried at different speeds: dish A lost 23 g/day, dish B 7.8 g/day. Dish B grew fewer, clean cubes averaging 4.3 mm, while dish A made many small and hopper crystals near 1.1 mm. Slow evaporation formed fewer nuclei, so each grew larger. With only one dish of each, repeats are needed to confirm the result.\n\nDesigned and ran a two-condition crystal growth study, measuring 4× larger crystals under slow evaporation by daily mass logs and image analysis.',
          review: 'Looks for the question, the method in one line, numbers with units, a cause in terms of nucleation and growth, an honest limit, and a résumé line led by a verb.',
          after: 'That summary would hold up in front of a hiring manager. Keep it.',
        },
      },
      {
        say: "Where next? This class was the structure. The next classes use it to control real materials.",
        board: {
          title: 'What to learn next',
          lines: [
            'MSE 302: phase diagrams, nucleation and heat treatment',
            'MSE 303: polymers, ceramics and composites',
            'Free: DoITPoMS teaching pages; Materials Project data',
            'Free: MIT OpenCourseWare materials courses',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the two-minute interview story of your project: question, what you did, what went wrong, what you changed, what you learned.',
          example: 'I wanted to know if slow drying grows bigger crystals. I ran two dishes and logged them daily. A hair seeded a crust in one, so I noted it and repeated with covered dishes. Slow drying gave about 4× larger cubes.',
        },
      },
      { pause: "Any last questions about the report, the résumé line or what to take next?" },
      { say: "You started with a box of atoms and ended with a crystal you grew and measured yourself. That is materials science. Well done." },
    ],
    recap: [
      'A report runs: question, method, results with units and scales, discussion, limits and next steps.',
      'A 2 mm salt cube is about 3.5 million cells along each edge; its cell gives a density of 2.16 g/cm³.',
      'A résumé line says what you did, how, and the result with a number; an interview story includes what went wrong.',
      'Next: MSE 302 and 303, with DoITPoMS, the Materials Project and MIT OpenCourseWare as free help.',
    ],
    words: [
      { term: 'technical report', means: 'a short document giving the question, method, results, discussion and limits of a study' },
      { term: 'caption', means: 'the words under a figure saying what it shows, with its scale' },
      { term: 'portfolio', means: 'a collection of your work, such as projects and reports, to show employers' },
      { term: 'limitation', means: 'a weakness in a study that limits how far its result can be trusted' },
    ],
    homework: {
      deed: 'Finish your one-page crystal report and résumé line, and share it',
      how: '1. Write the one-page report: question and prediction, method, results (rates, sizes, a chart, two captioned photos with scale), discussion (nucleation, growth, defects, the cell count and density check), limits and next steps. 2. Add your résumé line and your two-minute story. 3. Save it as a PDF and show it to one person, or post it to your portfolio. Note who saw it or where it lives.',
      link: 'https://www.doitpoms.ac.uk/tlplib/index.php',
    },
  },

];

export const EXAM = [
  {
    ask: 'A unit cell has a = b ≠ c, all angles 90°. Which crystal system is it?',
    replies: ['Cubic', 'Orthorhombic', 'Tetragonal', 'Hexagonal'],
    right: 2,
    why: 'Two equal edges and one different, all at right angles, is tetragonal. Cubic would have all three equal, orthorhombic all three different, and hexagonal has a 120° angle.',
  },
  {
    ask: 'How many atoms belong to one FCC unit cell, and how many nearest neighbors does each atom have?',
    replies: ['2 atoms, 8 neighbors', '4 atoms, 12 neighbors', '1 atom, 6 neighbors', '4 atoms, 8 neighbors'],
    right: 1,
    why: 'FCC: 8 corners × 1/8 plus 6 faces × 1/2 gives 4 atoms. Each has 12 nearest neighbors. BCC has 2 atoms and 8 neighbors.',
  },
  {
    ask: 'Why does a BCC metal have a lower atomic packing factor than FCC?',
    replies: ['BCC atoms are smaller', 'BCC leaves more of the cell empty: 0.68 versus 0.74', 'BCC cells have more atoms', 'BCC has more neighbors'],
    right: 1,
    why: 'Packing factor is the fraction of the cell volume filled. BCC fills 68% and FCC 74%, so FCC is the closer packing, with 12 neighbors rather than 8.',
  },
  {
    ask: 'X-rays with λ = 0.154 nm give a first-order peak at 2θ = 30°. Roughly what is d? (sin 15° = 0.259)',
    replies: ['0.30 nm', '0.51 nm', '0.15 nm', '0.60 nm'],
    right: 0,
    why: 'θ = 15°. d = λ ÷ (2 sin θ) = 0.154 ÷ (2 × 0.259) = 0.297 ≈ 0.30 nm. Using 30° as θ would give 0.154 ÷ 1.0 = 0.15 nm, the common slip.',
  },
  {
    ask: 'A cubic crystal has a = 0.400 nm. What is the spacing of its (200) planes?',
    replies: ['0.400 nm', '0.283 nm', '0.200 nm', '0.800 nm'],
    right: 2,
    why: 'd = a ÷ √(h² + k² + l²) = 0.400 ÷ √4 = 0.400 ÷ 2 = 0.200 nm.',
  },
  {
    ask: 'A cubic metal is known to be either BCC or FCC. The first three peaks of its powder pattern have sin²θ in the ratio 1 : 2 : 3. Which is it?',
    replies: ['FCC, because the ratios are whole numbers', 'It cannot be told from the first three peaks', 'Neither, because the ratios depend on the wavelength', 'BCC, because only h + k + l even gives that progression'],
    right: 3,
    why: 'BCC allows only h + k + l even, giving (110), (200), (211) and a 1 : 2 : 3 progression. FCC would be 3 : 4 : 8. The ratios do not depend on the wavelength.',
  },
  {
    ask: 'Gold at 1000 K has about 29 vacancies per million atoms. If it is heated to 1200 K, the vacancy fraction will…',
    replies: ['Stay nearly the same', 'Rise by a few percent', 'Rise many times over', 'Fall'],
    right: 2,
    why: 'N_v/N = exp(−Q_v/kT) depends exponentially on 1/T. Going from 1000 K to 1200 K cuts the exponent by one sixth, which multiplies the fraction almost six times.',
  },
  {
    ask: 'A bent wire gets harder the more you bend it. The best explanation is…',
    replies: ['Dislocations multiply and tangle, blocking each other', 'The wire becomes a different crystal system', 'Vacancies fill in', 'The grain boundaries disappear'],
    right: 0,
    why: 'Plastic deformation creates dislocations, which pile up and obstruct each other. That is work hardening, and heating (annealing) removes the tangles and softens it again.',
  },
  {
    ask: 'Using Hall-Petch with σ0 = 50 MPa and k = 0.5 MPa·√m, what is σy for grains of 100 µm (d = 1×10⁻⁴ m)?',
    replies: ['100 MPa', '50.5 MPa', '55 MPa', '150 MPa'],
    right: 0,
    why: '√d = 0.01, so 1/√d = 100. σy = 50 + 0.5 × 100 = 100 MPa. Shrinking the grains raises 1/√d, so the strength goes up.',
  },
  {
    ask: 'A carburized case is 0.6 mm deep after 2 hours. At the same temperature, about how long for 1.2 mm?',
    replies: ['4 hours', '6 hours', '16 hours', '8 hours'],
    right: 3,
    why: 'Depth ∝ √(Dt), so twice the depth takes four times as long: 4 × 2 h = 8 hours. Merely doubling the time would reach only about 0.85 mm.',
  },
  {
    ask: 'A cubic metal’s first four powder peaks have sin²θ in the ratio 3 : 4 : 8 : 11. What is its structure, and what is the first peak?',
    replies: ['BCC, (110)', 'Simple cubic, (100)', 'BCC, (111)', 'FCC, (111)'],
    right: 3,
    why: 'FCC allows only all-even or all-odd (hkl): (111), (200), (220), (311), with h² + k² + l² = 3, 4, 8, 11. BCC would run 2, 4, 6, 8.',
  },
  {
    ask: 'Using the Scherrer equation, a student enters the peak width as 0.30 (degrees) instead of in radians. The size she reports is…',
    replies: ['Correct', 'About 57 times too small', 'About 57 times too large', 'Negative'],
    right: 1,
    why: 'β must be in radians. 0.30° is 0.0052 rad, so using 0.30 makes β about 57 times too big and the size t = Kλ ÷ (β cos θ) about 57 times too small.',
  },
  {
    ask: 'An unknown cubic metal gives n = ρ a³ N_A ÷ A = 2.02. What does that tell you?',
    replies: ['It is BCC, with two atoms per cell', 'It is FCC, with four atoms per cell', 'It is HCP', 'The calculation must be wrong'],
    right: 0,
    why: 'Running the density formula backward gives atoms per cell. Near 2 means BCC; near 4 means FCC. Small departures from a whole number come from rounding and measurement.',
  },
  {
    ask: 'At 200× you count 32 grains per square inch. What is the ASTM grain size number G?',
    replies: ['G = 6', 'G = 7', 'G = 8', 'G = 5'],
    right: 2,
    why: 'Correct to 100× first: 32 × (200 ÷ 100)² = 128 = 2⁷. Then G = 1 + 7 = 8. Forgetting the correction gives G = 6.',
  },
  {
    ask: 'In the error-function solution for carburizing, the carbon level is exactly halfway between the starting and surface levels where…',
    replies: ['x = 0', 'x = 2√(Dt)', 'erf(z) = 1', 'x ÷ 2√(Dt) = 0.4769'],
    right: 3,
    why: '(Cx − C0) ÷ (Cs − C0) = 0.5 means 1 − erf(z) = 0.5, so erf(z) = 0.5 and z = 0.4769. That puts the halfway point near x ≈ 0.95√(Dt).',
  },
  {
    ask: 'A copper-nickel alloy (both FCC) has a lattice parameter halfway between copper’s and nickel’s. By Vegard’s law, it holds about…',
    replies: ['10% nickel', 'All nickel', '50% nickel', 'A second phase'],
    right: 2,
    why: 'Vegard’s law makes a vary about linearly with composition, so halfway in a means about half nickel atoms. Confirm composition with XRF or OES.',
  },
  {
    ask: 'A steel plate’s mill test report passes every limit, but its heat number does not match the number stamped on the plate. You should…',
    replies: ['Accept it, since the numbers pass', 'Hold it and write a nonconformance report', 'Restamp the plate to match', 'Run one hardness test and accept it'],
    right: 1,
    why: 'Without a matching heat number the report does not describe this plate. Hold it, write a nonconformance report, and ask the supplier for the right certificate.',
  },
  {
    ask: 'An anneal runs four times as long as its recipe at the same temperature. How far do the dopants spread compared with plan?',
    replies: ['About twice as far', 'Four times as far', 'Sixteen times as far', 'The same distance'],
    right: 0,
    why: 'The diffusion length goes as √(Dt). Four times the time at the same D gives √4 = 2 times the distance.',
  },
  {
    ask: 'Why is table salt crystallized by evaporating its solution, rather than by cooling it?',
    replies: ['Salt melts when cooled', 'Cooling adds water', 'Evaporation changes its crystal structure', 'Its solubility barely changes with temperature'],
    right: 3,
    why: 'Salt dissolves about 36 g per 100 mL whether the water is cold or hot, so cooling forces out very little. Removing water is what drives it to crystallize.',
  },
  {
    ask: 'Two dishes of the same salt solution dry, one fast and one slowly. The slow dish grows fewer, larger cubes because…',
    replies: ['Slow drying adds more salt', 'Its crystals are a different structure', 'Fewer nuclei form, so each one grows larger', 'Fast drying dissolves crystals'],
    right: 2,
    why: 'Fast evaporation drives the solution far past saturation, so many nuclei form at once and share the salt. Slow evaporation forms few nuclei, which each grow large.',
  },
];
