// MSE 301 — Crystal Structure & Defects. Professor Mei-Ling Tsuchiya, the Process Lab, in
// the Crucible Hall. Four lessons and the final test; the shape is written at the top of ./index.js.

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
];
