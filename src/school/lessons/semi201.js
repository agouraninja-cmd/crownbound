// SEMI 201 — Semiconductor Physics. Professor Maarten Verhoeven, the Clean Room
// (the Foundry). Crystals, bonds and energy bands; electrons, holes and doping;
// drift and diffusion; the p-n junction, the diode, the LED and the solar cell.
// Its stations: 0 the demonstration table (light through a wafer; ink and a tilted
// pegboard), 1 the lithography bay (not used here), 2 the probe station (Jun-ho:
// the hot-probe test, the diode's curve). Numbers used throughout, at 300 K:
// Eg(Si) = 1.12 eV, ni = 1e10 cm^-3, kT/q = 0.0259 V, mun = 1350, mup = 480
// cm^2/V·s. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'semi201-1',
    title: 'Crystals, Bonds and Energy Bands',
    minutes: 14,
    goals: [
      'Describe how silicon’s atoms bond in a crystal',
      'Explain energy bands and the gap, and sort metals, insulators and semiconductors',
      'Turn a band gap into the longest wavelength of light a material absorbs',
    ],
    steps: [
      {
        say: 'Welcome to the Clean Room. I’m Professor Verhoeven. Today you learn the one fact that makes every chip possible.',
        board: {
          title: 'SEMI 201 · Lesson 1: Crystals, bonds, bands',
          lines: [
            'A silicon crystal and its bonds',
            'Energy bands, and the gap between them',
            'Metals, insulators and semiconductors',
            'Today: why silicon is neither wire nor rubber',
          ],
        },
      },
      { say: 'Look at the ingot on the table. Every atom in it sits in a neat, repeating pattern. That pattern is the reason it works.' },
      {
        say: 'Silicon has fourteen electrons, but only four of them are on the outside. Those four make the bonds.',
        board: {
          title: 'Silicon in a crystal',
          lines: [
            'Silicon: atomic number 14, four valence electrons',
            'Each atom shares one electron with each of 4 neighbors',
            'Shared pairs are covalent bonds, a tetrahedron around each atom',
            'Diamond-cubic crystal: cell edge 0.543 nm',
            'About 5 × 10²² atoms in every cubic centimeter',
          ],
        },
      },
      { say: 'At absolute zero every bond is full and every electron is held in place. No electron is free to carry current. Cold silicon is an insulator.' },
      { say: 'Warm it up and heat can shake an electron out of its bond. Now it is free to wander the crystal, and it left a hole where it was.' },
      {
        say: 'Quantum mechanics describes this with bands. One atom has sharp energy levels. Bring 10²² atoms together and the levels spread into bands.',
        board: {
          title: 'Energy bands',
          lines: [
            'Valence band: the bonding electrons, full at 0 K',
            'Conduction band: free electrons, empty at 0 K',
            'Band gap Eg: energies where no electron can sit',
            'Silicon: Eg = 1.12 eV at room temperature',
            '1 eV = energy of one electron crossing 1 volt',
          ],
        },
      },
      { say: 'An electron volt is a tiny unit, 1.6 × 10⁻¹⁹ joules. It is the right size for atoms. The gap is the toll an electron pays to get free.' },
      {
        check: {
          ask: 'Diamond has a gap of 5.5 eV and silicon 1.12 eV. At room temperature, which one conducts a little on its own?',
          replies: [
            'Diamond, because its bonds are stronger',
            'Silicon, because a few electrons are shaken across its smaller gap',
            'Neither can ever conduct',
          ],
          right: 1,
          why: 'A smaller gap lets heat lift a few electrons across. Diamond’s gap is so wide that essentially none cross, so it is an insulator.',
        },
      },
      {
        say: 'Gap size sorts every solid. A metal has no gap to speak of. An insulator has a wide one. A semiconductor sits in between.',
        board: {
          title: 'Three kinds of solid',
          lines: [
            'Metal: top band partly full, empty levels right next door',
            'Insulator: gap of about 5 eV or more (diamond 5.5, SiO₂ 9)',
            'Semiconductor: gap of roughly 0.5 to 4 eV',
            'Ge 0.67 · Si 1.12 · GaAs 1.42 · GaN 3.4 (eV)',
            'The boundaries are fuzzy; the gap is the idea',
          ],
        },
      },
      { say: 'In a metal there is always an empty level right beside the full ones, so a tiny push moves electrons. That is why a copper wire conducts.' },
      {
        say: 'So how many electrons cross the gap in silicon at room temperature? Heat is a small energy next to the gap, so very few.',
        board: {
          title: 'Counting the free electrons',
          lines: [
            'Thermal energy kT = 0.0259 eV at 300 K',
            'The gap is 1.12 eV: about 43 times kT',
            'Intrinsic carrier density ni ≈ 1 × 10¹⁰ per cm³',
            'Atoms: 5 × 10²² per cm³',
            'One free electron per 5 trillion atoms',
          ],
        },
      },
      { say: 'That number is extremely sensitive to temperature. Near room temperature it roughly doubles for every ten degrees Celsius. Hold that thought.' },
      {
        lab: {
          title: 'Light through a silicon wafer',
          at: 0,
          intro: 'Come over to the demonstration table. A wafer sits in a holder with a red laser, an infrared source behind it and an infrared camera.',
          steps: [
            {
              do: 'Shine the red laser at the wafer',
              see: 'The spot stops dead on the gray surface. A red photon carries about 1.9 eV, more than the gap, so an electron absorbs it and the light is gone.',
            },
            {
              do: 'Look through the wafer with the IR camera',
              ask: 'An infrared source at 1,550 nm (0.80 eV) is behind the wafer. What does the camera show?',
              replies: [
                'A black wafer: silicon blocks all light',
                'The source, shining straight through',
                'Only a faint glow around the edge',
              ],
              right: 1,
              why: 'A 0.80 eV photon is below the 1.12 eV gap, so no electron can absorb it. Silicon is transparent to it. Chip makers use this to look inside wafers.',
            },
            {
              do: 'Try a glass slide in the red beam',
              see: 'The red light passes through glass easily. Glass has a gap of several eV, far more than any visible photon carries, so nothing is absorbed.',
            },
            {
              do: 'Work out silicon’s cutoff wavelength',
              ask: 'Photon energy in eV is 1,240 divided by wavelength in nm. Silicon turns transparent beyond about what wavelength?',
              replies: ['About 550 nm', 'About 2,200 nm', 'About 1,100 nm'],
              right: 2,
              why: '1,240 ÷ 1.12 = 1,107 nm. Longer wavelengths mean less energy per photon than the gap. The cutoff is the gap seen from the outside.',
            },
          ],
          record: 'In your own words: why is silicon dark to red light but clear to infrared?',
          after: 'That edge near 1,100 nm is the band gap, seen from outside. Every semiconductor has its own.',
        },
      },
      { say: 'Real instruments work this way. Silicon sensors see a remote’s 940 nm beam, but not 1,550 nm: that camera is made of indium gallium arsenide.' },
      {
        check: {
          ask: 'Germanium’s gap is 0.67 eV, smaller than silicon’s. At the same temperature, compared with silicon, germanium has...',
          replies: [
            'Far more thermally freed electrons',
            'Fewer freed electrons, because its gap is smaller',
            'The same number: the gap does not matter',
          ],
          right: 0,
          why: 'The free-electron count falls off exponentially with the gap. A smaller gap means many more electrons across. That is why germanium chips leak so badly when warm.',
        },
      },
      {
        solve: {
          title: 'GaAs cutoff wavelength',
          prompt: 'Photon energy in eV = 1,240 ÷ wavelength in nm. Gallium arsenide has a band gap of 1.42 eV. Past what wavelength, in nm, does GaAs turn transparent?',
          answer: 873,
          tolerance: 2,
          unit: 'nm',
          hints: [
            'The cutoff is where one photon carries exactly the gap energy: 1,240 ÷ λ = 1.42.',
            'Rearrange: λ = 1,240 ÷ 1.42. Do the division.',
          ],
          solution: 'λ = 1,240 ÷ 1.42 = 873 nm. Light with a wavelength longer than that has less than 1.42 eV per photon and passes through GaAs.',
          after: 'Near-infrared. That is why GaAs makes infrared LEDs, while silicon cannot.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does silicon conduct a little at room temperature, while diamond does not?',
          look: ['gap', 'heat', 'electrons', 'bond'],
          model: 'In both crystals every bond is full at 0 K. Heat can lift an electron across the band gap into the conduction band. Silicon’s 1.12 eV gap is small enough that a few do, so it conducts a little. Diamond’s 5.5 eV gap is so wide that none do.',
        },
      },
      { pause: PAUSE },
      { say: 'So the first idea: a crystal has a gap, and the gap says how easily it conducts. Next, we change how many carriers it has on purpose.' },
    ],
    recap: [
      'Silicon’s four valence electrons bond to four neighbors in a diamond-cubic crystal.',
      'Energy bands: a full valence band, an empty conduction band and a gap Eg between them. Silicon’s is 1.12 eV.',
      'Metals have no gap to cross, insulators have a wide one, and semiconductors have a modest one.',
      'A photon is absorbed only if its energy 1,240 ÷ λ(nm) is at least Eg, which sets the cutoff wavelength.',
    ],
    words: [
      { term: 'covalent bond', means: 'a pair of electrons shared between two neighboring atoms' },
      { term: 'valence band', means: 'the band of energies of the bonding electrons, full at absolute zero' },
      { term: 'conduction band', means: 'the band of energies of free electrons, empty at absolute zero' },
      { term: 'band gap', means: 'the range of energies between the bands where no electron can be, in eV' },
      { term: 'electron volt', means: 'the energy of one electron moved across one volt: 1.6 × 10⁻¹⁹ J' },
      { term: 'intrinsic carrier density', means: 'free electrons (and holes) per cm³ in pure silicon; about 10¹⁰ at room temperature' },
    ],
    homework: {
      deed: 'Compute three cutoff wavelengths and watch a remote on your phone camera',
      how: 'Using λ = 1,240 ÷ Eg, compute the cutoff wavelength for germanium (0.67 eV), silicon (1.12 eV) and gallium arsenide (1.42 eV). Write the three on paper, then say which are infrared. Then open your phone’s camera, point a TV remote at it and press a button. Some phones, often on the front camera, show a faint purple glow: silicon sensing the remote’s infrared, near 940 nm.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'semi201-2',
    title: 'Electrons, Holes and Doping',
    minutes: 14,
    goals: [
      'Describe a hole and how electrons and holes carry current',
      'Predict n-type or p-type from the dopant, and find both carrier densities',
      'Estimate resistivity from doping',
    ],
    steps: [
      {
        say: 'Pure silicon is a poor conductor, and that is useful. Today you learn how a pinch of another element changes it by a factor of a million.',
        board: {
          title: 'SEMI 201 · Lesson 2: Electrons, holes, doping',
          lines: [
            'Holes: the second kind of carrier',
            'Donors and acceptors: n-type and p-type',
            'The mass-action law: n × p = ni²',
            'Conductivity from doping',
          ],
        },
      },
      { say: 'Go back to the bond picture. Heat frees one electron. Now two things can move: the free electron, and the empty bond it left behind.' },
      {
        say: 'That empty bond is a hole. A neighboring bond electron can hop in, which moves the hole the other way. A hole acts like a positive charge.',
        board: {
          title: 'Electrons and holes',
          lines: [
            'Electron: charge −q, moves in the conduction band',
            'Hole: a missing bond electron, acts like charge +q',
            'Neighbors hop in: the hole moves the opposite way',
            'Pure silicon: electrons n = holes p = ni',
            'q = 1.602 × 10⁻¹⁹ coulomb',
          ],
        },
      },
      { say: 'Think of a row of seats with one empty. Everyone shuffles forward one seat, and the empty seat moves backward. The hole is that empty seat.' },
      { say: 'Pure silicon has about 10¹⁰ electrons and 10¹⁰ holes per cubic centimeter. Its resistivity is around 300,000 ohm-centimeters: nearly an insulator.' },
      {
        say: 'Now the trick. Replace one silicon atom in a million with a different element, and the crystal changes completely. That is doping.',
        board: {
          title: 'Doping',
          lines: [
            'Donor: group V atom (P, As, Sb), 5 valence electrons',
            'The fifth electron is nearly free: n-type silicon',
            'Acceptor: group III atom (B), 3 valence electrons',
            'One bond is short an electron: a hole. p-type silicon',
            'The silicon crystal stays neutral overall',
          ],
        },
      },
      { say: 'Phosphorus takes a silicon atom’s place. Four of its five electrons make bonds. Only 0.045 eV holds the fifth, so room-temperature heat frees it.' },
      { say: 'Boron has three. One bond is short an electron, so a neighbor’s electron falls in and a mobile hole is left. Boron’s hold is also about 0.045 eV.' },
      {
        check: {
          ask: 'You dope silicon with arsenic, which has five valence electrons. What type is it, and what carries most of the current?',
          replies: [
            'p-type, carried by holes',
            'n-type, carried by electrons',
            'n-type, carried by holes',
          ],
          right: 1,
          why: 'Arsenic is in group V and donates a fifth electron. Electrons are then the majority carrier, which makes it n-type.',
        },
      },
      {
        say: 'How many carriers does doping give? Typical doping runs 10¹⁴ to 10²⁰ atoms per cm³. At room temperature nearly every dopant frees its carrier.',
        board: {
          title: 'How many carriers',
          lines: [
            'If ND is much more than ni: n ≈ ND (one electron per donor)',
            'Mass action: n × p = ni² (ni = 10¹⁰ cm⁻³)',
            'So the minority carrier density: p = ni² / n',
            'Example: ND = 10¹⁶ → n = 10¹⁶, p = 10⁴',
            'Majority up a million times, minority down a million',
          ],
        },
      },
      { say: '10¹⁶ phosphorus per cm³ is one atom in five million. Electrons jump from 10¹⁰ to 10¹⁶, a million times more, from a speck of dopant.' },
      { say: 'The product n times p stays pinned at ni squared. Make electrons a million times more plentiful and the holes drop a million times, from 10¹⁰ to 10⁴.' },
      {
        solve: {
          title: 'The minority carriers',
          prompt: 'n-type silicon doped with 2 × 10¹⁶ arsenic atoms per cm³. At room temperature ni = 10¹⁰ cm⁻³. How many holes per cm³?',
          answer: 5000,
          tolerance: 50,
          unit: 'holes per cm³',
          accept: ['5e3'],
          hints: [
            'Nearly every donor gives an electron, so n ≈ 2 × 10¹⁶.',
            'Mass action: p = ni² ÷ n = 10²⁰ ÷ (2 × 10¹⁶). Do the division.',
          ],
          solution: 'n ≈ ND = 2 × 10¹⁶ cm⁻³. p = ni² ÷ n = 10²⁰ ÷ (2 × 10¹⁶) = 5 × 10³ = 5,000 holes per cm³.',
          after: 'Five thousand holes against twenty quadrillion electrons. Electrons dominate completely.',
        },
      },
      {
        lab: {
          title: 'n-type or p-type? The hot-probe test',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has two wafers with the labels torn off. A hot probe and a cold probe will tell us which is which.',
          steps: [
            {
              do: 'Touch both probes to wafer A',
              see: 'One probe is held near 80 °C, the other stays at room temperature, joined by a sensitive voltmeter. It reads tens of millivolts, with the hot probe positive.',
            },
            {
              do: 'Decide what the sign means',
              ask: 'The hot probe is positive. Mobile carriers spread away from the hot point and leave fixed ions behind. What type is wafer A?',
              replies: ['p-type', 'n-type', 'Undoped silicon'],
              right: 1,
              why: 'Mobile electrons spread from the hot probe, leaving positive ionized donors behind, so the hot probe reads positive. Majority electrons mean n-type.',
            },
            {
              do: 'Test wafer B the same way',
              see: 'Now the hot probe reads negative. Mobile holes spread away from the hot point and leave fixed negative acceptor ions behind.',
            },
            {
              do: 'Name the likely dopant',
              ask: 'Wafer B is p-type. Which dopant was most likely added?',
              replies: ['Phosphorus', 'Arsenic', 'Boron'],
              right: 2,
              why: 'Boron is in group III with three valence electrons, so it leaves holes. Phosphorus and arsenic are group V donors and would make n-type.',
            },
            {
              do: 'Measure wafer B with the four-point probe',
              see: 'It reads about 1 ohm-centimeter. Pure silicon would read hundreds of thousands. A pinch of boron did that.',
            },
          ],
          record: 'In your own words: why does the sign of the hot probe’s voltage tell you the carrier type?',
          after: 'That is the hot-probe test. Fabs still use it for a quick check of which type a wafer is.',
        },
      },
      {
        say: 'Now conductivity in numbers. Each carrier type adds what it contributes: how many there are, and how easily each moves.',
        board: {
          title: 'Conductivity and resistivity',
          lines: [
            'σ = q (n µn + p µp)       ρ = 1 / σ',
            'Mobility µ (cm²/V·s): how fast a carrier moves per unit field',
            'Lightly doped silicon: µn ≈ 1350, µp ≈ 480',
            'ρ in ohm-cm; q = 1.602 × 10⁻¹⁹ C',
            'Mobility drops when doping is heavy or the crystal is hot',
          ],
        },
      },
      {
        solve: {
          title: 'Resistivity of p-type silicon',
          prompt: 'Silicon doped with 10¹⁶ boron atoms per cm³ (so p ≈ 10¹⁶, and n is negligible). Take µp = 480 cm²/V·s. Resistivity in ohm-cm?',
          answer: 1.3,
          tolerance: 0.03,
          unit: 'ohm-cm',
          hints: [
            'Only holes matter, so σ = q × p × µp.',
            'σ = 1.602 × 10⁻¹⁹ × 10¹⁶ × 480 = 0.769 siemens per cm. Now ρ = 1 ÷ σ.',
          ],
          solution: 'σ = q p µp = (1.602 × 10⁻¹⁹)(10¹⁶)(480) = 0.769 S/cm. ρ = 1 ÷ 0.769 = 1.30 ohm-cm.',
          after: 'About 1 ohm-cm: just what Jun-ho measured on wafer B. Undoped, it was 300,000.',
        },
      },
      {
        check: {
          ask: 'Sample A has 10¹⁵ phosphorus per cm³. Sample B has 10¹⁷ boron per cm³. Which conducts better, ignoring changes in mobility?',
          replies: [
            'A, because electrons move faster than holes',
            'B, because 100 times more carriers outweighs slower holes',
            'They are equal: both are doped',
          ],
          right: 1,
          why: 'A: 10¹⁵ × 1350 ≈ 1.4 × 10¹⁸. B: 10¹⁷ × 480 ≈ 4.8 × 10¹⁹, about 35 times more. Carrier count wins over mobility here.',
        },
      },
      {
        note: {
          prompt: 'Draw a silicon lattice with one phosphorus atom in it. Mark its five valence electrons and circle the one that is free.',
          example: 'Four of the phosphorus atom’s electrons sit in bonds with four silicon neighbors. The fifth floats free.',
        },
      },
      { pause: PAUSE },
      { say: 'Doping is the dial that sets how well silicon conducts. Next lesson: how those carriers actually move.' },
    ],
    recap: [
      'A hole is a missing bond electron that acts like a positive charge, moving opposite to the electrons that hop in.',
      'Donors (group V: P, As) make n-type silicon; acceptors (group III: B) make p-type.',
      'In doped silicon the majority carrier density is about the doping, and n × p = ni² sets the minority.',
      'Conductivity σ = q(nµn + pµp). Resistivity is 1/σ. Doping drops it from about 300,000 to under 1 ohm-cm.',
    ],
    words: [
      { term: 'hole', means: 'a missing bond electron that moves like a positive charge' },
      { term: 'donor', means: 'a group V dopant that gives a free electron and makes silicon n-type' },
      { term: 'acceptor', means: 'a group III dopant that leaves a hole and makes silicon p-type' },
      { term: 'majority carrier', means: 'the kind of carrier there is far more of: electrons in n-type, holes in p-type' },
      { term: 'minority carrier', means: 'the scarcer kind, with density p = ni² ÷ n in n-type silicon' },
      { term: 'mobility', means: 'carrier speed per unit electric field, in cm²/V·s' },
      { term: 'resistivity', means: 'how strongly a material resists current, in ohm-cm; the reciprocal of conductivity' },
    ],
    homework: {
      deed: 'Work out the resistivity of three doped silicon samples',
      how: 'For n-type silicon with 10¹⁵, 10¹⁶ and 10¹⁷ donors per cm³, use ρ = 1 ÷ (q × n × µn) with µn = 1350 cm²/V·s (you should get about 4.6, 0.46 and 0.046 ohm-cm). Mobility really falls at the heaviest doping, so the true values are somewhat higher. Write one sentence on why the resistivity falls as doping rises.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'semi201-3',
    title: 'How Charge Moves: Drift and Diffusion',
    minutes: 14,
    goals: [
      'Calculate drift velocity and drift current from a field and a mobility',
      'Explain diffusion and compute a diffusion current from a gradient',
      'Say what recombination and carrier lifetime are',
    ],
    steps: [
      {
        say: 'You have carriers. Now: how do they move? There are two ways, and together they explain every device you will ever meet.',
        board: {
          title: 'SEMI 201 · Lesson 3: Drift and diffusion',
          lines: [
            'Random motion that goes nowhere',
            'Drift: a field gives the crowd a push',
            'Diffusion: a crowd spreads out by itself',
            'Recombination: carriers do not live forever',
          ],
        },
      },
      { say: 'Carriers are never still. They dart about at roughly 10⁷ cm/s in random directions, scattering off vibrating atoms every fraction of a picosecond.' },
      { say: 'With no field that random motion averages to zero. Nothing flows. Apply an electric field and every carrier gets a gentle push on top of the dance.' },
      {
        say: 'The push shows up as a slow average velocity along the field, called drift. It is proportional to the field, and the constant is the mobility.',
        board: {
          title: 'Drift',
          lines: [
            'Drift velocity: v = µ E',
            'Electrons drift against E; holes drift with E',
            'Drift current density: J = q (n µn + p µp) E',
            'This is Ohm’s law in disguise: J = σ E',
            'E = 100 V/cm, µn = 1350 → v = 1.35 × 10⁵ cm/s',
          ],
        },
      },
      { say: 'Notice 10⁵ is slow next to the 10⁷ random speed. Drift is a slight bias in a frantic crowd, like a river drifting while every fish swims about.' },
      { say: 'Push harder and drift stops growing in proportion. Above about 10⁴ V/cm, electrons hit a speed limit near 10⁷ cm/s: velocity saturation.' },
      {
        lab: {
          title: 'Ink and a tilted pegboard',
          at: 0,
          intro: 'Come to the demonstration table. We have a tray of steel balls on a pegboard, and a dish of water with a dropper of ink.',
          steps: [
            {
              do: 'Tilt the pegboard tray',
              see: 'Balls bounce down through the pegs. They hop all over, but their average speed down the slope is steady, not growing. The pegs play the part of atoms.',
            },
            {
              do: 'Think about doubling the push',
              ask: 'In silicon, doubling the field is like doubling the tilt. By v = µE, the drift velocity at ordinary fields will...',
              replies: ['Stay the same', 'Double', 'Quadruple'],
              right: 1,
              why: 'v = µE is linear: twice the field, twice the velocity, as long as you are below velocity saturation.',
            },
            {
              do: 'Drop ink into still water',
              see: 'The ink starts as a dark dot, then slowly spreads into the clear water. Nobody stirred it. Random motion alone did the work.',
            },
            {
              do: 'Watch which way it spreads',
              ask: 'On average, which way does the ink move?',
              replies: [
                'Toward the bottom of the dish only',
                'From where there is more ink to where there is less',
                'In no particular direction at all',
              ],
              right: 1,
              why: 'Every molecule moves randomly, but more start in the crowded place, so more leave it than arrive. The net flow runs from crowded to sparse.',
            },
          ],
          record: 'In your own words: how are drift and diffusion different?',
          after: 'A field makes drift. A crowd makes diffusion. A chip has both at once, everywhere.',
        },
      },
      { say: 'Diffusion needs no field at all. Wherever carriers are crowded, random motion carries more of them out than in. Crowd to empty: that is all it is.' },
      {
        say: 'The flow is proportional to how steep the crowd is, a gradient. The constant D is the diffusion constant, and Einstein tied it to mobility.',
        board: {
          title: 'Diffusion',
          lines: [
            'Electron diffusion current: Jn = q Dn (dn/dx)',
            'D: diffusion constant, in cm²/s',
            'Einstein relation: D = (kT/q) µ',
            'kT/q = 0.0259 V at 300 K',
            'Dn = 0.0259 × 1350 ≈ 35 cm²/s',
          ],
        },
      },
      { say: 'The jostling that makes a carrier hard to push also makes it spread. So a carrier with good mobility also diffuses well. Same cause, two effects.' },
      {
        check: {
          ask: 'At the same temperature in silicon, which carrier diffuses faster, electrons or holes?',
          replies: [
            'Holes, because they are bigger',
            'They diffuse at exactly the same rate',
            'Electrons: higher mobility means a higher D',
          ],
          right: 2,
          why: 'D = (kT/q) µ, and µn (1350) beats µp (480). So Dn, about 35 cm²/s, beats Dp, about 12.',
        },
      },
      {
        say: 'Put the two together and you have the full current equations. A real device always has both, and they can push against each other.',
        board: {
          title: 'Total current',
          lines: [
            'Electrons: Jn = q n µn E + q Dn dn/dx',
            'Holes: Jp = q p µp E − q Dp dp/dx',
            'Drift needs a field. Diffusion needs a gradient.',
            'In equilibrium they cancel: net current is zero',
          ],
        },
      },
      {
        solve: {
          title: 'Drift velocity',
          prompt: 'An electric field of 500 V/cm is applied to n-type silicon with electron mobility µn = 1350 cm²/V·s. What is the electron drift velocity in cm/s?',
          answer: 675000,
          tolerance: 3000,
          unit: 'cm/s',
          accept: ['6.75e5'],
          hints: [
            'Drift velocity is v = µ × E.',
            'v = 1350 × 500. Check the units: cm²/V·s times V/cm gives cm/s.',
          ],
          solution: 'v = µn E = 1350 cm²/V·s × 500 V/cm = 675,000 cm/s = 6.75 × 10⁵ cm/s.',
          after: 'To cross a 10-micron region at that speed takes about 1.5 nanoseconds. Transit time is one limit on speed.',
        },
      },
      {
        say: 'Carriers do not live forever. An electron meets a hole and both vanish: recombination. Heat or light can make a new pair: generation.',
        board: {
          title: 'Recombination and lifetime',
          lines: [
            'Recombination: an electron and a hole annihilate',
            'Generation: heat or light makes a new pair',
            'Minority carrier lifetime τ: from ns to ms, set by purity',
            'Diffusion length L = √(D τ): how far one travels',
            'D = 35 cm²/s, τ = 1 µs → L ≈ 59 µm',
          ],
        },
      },
      {
        solve: {
          title: 'Diffusion current',
          prompt: 'In an n-type bar the electron density falls evenly from 2 × 10¹⁶ to 1 × 10¹⁶ cm⁻³ over 0.5 µm (5 × 10⁻⁵ cm). Dn = 35 cm²/s. What is the size of the diffusion current density, in A/cm²?',
          answer: 1121,
          tolerance: 10,
          unit: 'A/cm²',
          hints: [
            'First find the gradient: change in density ÷ distance, in cm⁻⁴.',
            'Gradient = 10¹⁶ ÷ (5 × 10⁻⁵) = 2 × 10²⁰. Now J = q × Dn × gradient with q = 1.602 × 10⁻¹⁹ C.',
          ],
          solution: 'Gradient = (2 − 1) × 10¹⁶ ÷ (5 × 10⁻⁵ cm) = 2 × 10²⁰ cm⁻⁴. J = q Dn gradient = 1.602 × 10⁻¹⁹ × 35 × 2 × 10²⁰ = 1,121 A/cm².',
          after: 'More than a thousand amps per square centimeter, with no battery at all. Gradients are strong.',
        },
      },
      {
        check: {
          ask: 'A bar of n-type silicon has a field pointing right. In which direction do the electrons drift?',
          replies: [
            'Left, against the field',
            'Right, with the field',
            'Neither: they only move by diffusion',
          ],
          right: 0,
          why: 'Electrons carry negative charge, so they are pushed opposite to the field. Holes drift with it. Conventional current points with the field either way.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe one situation where only diffusion acts, and one where only drift acts.',
          look: ['gradient', 'field', 'uniform', 'concentration'],
          model: 'Only diffusion: carriers crowded at one end of a bar with no field applied, so they spread out. Only drift: carriers spread evenly (no gradient) and a field applied across the bar, so they all move steadily one way.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the pair: a field gives drift, a gradient gives diffusion. Next time they meet inside a junction, and they exactly cancel.' },
    ],
    recap: [
      'Drift: v = µE and J = q(nµn + pµp)E. A field gives the random crowd a slow average push.',
      'Diffusion: carriers flow from crowded to sparse, with Jn = q Dn dn/dx and D = (kT/q)µ.',
      'A device’s current is drift plus diffusion. In equilibrium they cancel.',
      'Recombination removes pairs, generation makes them, and lifetime sets how far a minority carrier travels.',
    ],
    words: [
      { term: 'drift', means: 'the slow average motion of carriers along an electric field' },
      { term: 'diffusion', means: 'the net flow of carriers from where there are more to where there are fewer' },
      { term: 'drift velocity', means: 'the average speed along the field, v = µE' },
      { term: 'Einstein relation', means: 'D = (kT/q)µ: diffusion constant tied to mobility' },
      { term: 'recombination', means: 'an electron and a hole meeting and disappearing' },
      { term: 'minority carrier lifetime', means: 'the average time a minority carrier lasts before recombining' },
    ],
    homework: {
      deed: 'Watch diffusion happen in a spreadsheet',
      how: 'In a spreadsheet, make 21 cells in a row. Put 100 in the middle cell and 0 in the others. In the next row, set each cell to the average of itself and its two neighbors (end cells stay 0). Copy that row down 8 times and chart the rows. You should see a spike flatten and widen: diffusion. Write one sentence on what the spike’s total did and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'semi201-4',
    title: 'The P-N Junction: Diodes, LEDs and Solar Cells',
    minutes: 14,
    goals: [
      'Explain the depletion region and built-in voltage, and compute Vbi',
      'Describe forward and reverse bias and the diode’s exponential current',
      'Explain how an LED and a solar cell use the same junction',
    ],
    steps: [
      {
        say: 'Dope one half of a silicon crystal p-type and the other half n-type, and you have the most important structure in electronics.',
        board: {
          title: 'SEMI 201 · Lesson 4: The P-N junction',
          lines: [
            'The seam: what happens when p meets n',
            'Depletion region and the built-in voltage',
            'Forward and reverse bias: the diode',
            'LED out, solar cell in',
          ],
        },
      },
      { say: 'Picture one crystal, doped p on the left and n on the right. At the seam, electrons are crowded on one side and holes on the other. Diffusion begins.' },
      { say: 'Electrons spill into the p side and holes into the n side, and they recombine near the seam. What they leave behind is the key.' },
      {
        say: 'The dopant atoms are locked in the crystal, so they stay behind as charges. The seam grows a region with almost no free carriers.',
        board: {
          title: 'The depletion region',
          lines: [
            'Left behind: fixed donor ions (+) and acceptor ions (−)',
            'A zone almost empty of free carriers: depletion region',
            'The fixed charges set up a field from n side to p side',
            'That field drives drift against diffusion',
            'Equilibrium: net current zero, built-in voltage Vbi',
          ],
        },
      },
      { say: 'That field pushes electrons back toward n and holes back toward p. Diffusion and drift balance exactly, and the junction settles.' },
      {
        say: 'The potential step across the seam is the built-in voltage. It depends on how heavily each side is doped, but only through a logarithm.',
        board: {
          title: 'Built-in voltage',
          lines: [
            'Vbi = (kT/q) ln(NA ND / ni²)',
            'Example: NA = 10¹⁷, ND = 10¹⁶, ni = 10¹⁰ (cm⁻³)',
            'NA ND / ni² = 10³³ / 10²⁰ = 10¹³',
            'ln(10¹³) = 29.93, so Vbi = 0.0259 × 29.93 = 0.775 V',
            'Always a bit under the gap, 1.12 V',
          ],
        },
      },
      { say: 'You can’t read Vbi with a voltmeter across the diode. The metal contacts add their own steps and the total cancels it. But it sets everything inside.' },
      {
        check: {
          ask: 'One p-n junction is doped heavily on both sides and another lightly. Which has the larger built-in voltage?',
          replies: [
            'The lightly doped one, because its depletion region is wider',
            'Neither: Vbi depends only on the material',
            'The heavily doped one: the doping product in the log is bigger',
          ],
          right: 2,
          why: 'Vbi = (kT/q) ln(NA ND / ni²). More doping raises the log, so Vbi rises, though slowly and never past the gap.',
        },
      },
      { say: 'Now connect a battery. Plus to p, minus to n is forward bias. It cancels part of the built-in voltage, the barrier shrinks and carriers pour across.' },
      {
        say: 'The current grows exponentially with forward voltage. Each 60 millivolts multiplies it by ten, in an ideal silicon diode at room temperature.',
        board: {
          title: 'The diode equation',
          lines: [
            'I = Is (e^(V/VT) − 1),  VT = kT/q = 0.0259 V',
            'Forward bias (+ to p): barrier falls, current rises fast',
            'Each 60 mV of forward voltage: current × 10',
            'Reverse bias (+ to n): barrier grows, only −Is flows',
            'Is is tiny: picoamps to nanoamps in a small diode',
          ],
        },
      },
      { say: 'That steep curve is why a silicon diode seems to switch on near 0.6 to 0.7 volts. The current climbs so fast that the voltage barely moves.' },
      { say: 'Reverse it and the barrier grows, the depletion region widens and only a tiny leakage flows. Push far enough and the junction breaks down.' },
      {
        lab: {
          title: 'Tracing a diode’s curve',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a small silicon diode on the wafer and a curve tracer. We are going to draw its curve.',
          steps: [
            {
              do: 'Sweep forward from 0 to 0.8 V',
              see: 'At 0.4 V only nanoamps flow. At 0.6 V the current is about a tenth of a milliamp, and by 0.7 V it is several milliamps. The trace shoots upward.',
            },
            {
              do: 'Predict the next point',
              ask: 'Each 60 mV multiplies the current by ten. At 0.60 V the current is 0.1 mA. What will it be at 0.72 V?',
              replies: ['10 mA', '1 mA', '0.2 mA'],
              right: 0,
              why: '0.72 − 0.60 = 120 mV, which is two steps of 60 mV, so the current multiplies by 10 twice: 0.1 mA × 100 = 10 mA.',
            },
            {
              do: 'Reverse the bias to −5 V',
              see: 'The trace lies flat on the axis, about a nanoamp and hardly changing. The junction blocks.',
            },
            {
              do: 'Swap in a red LED and then a blue one',
              ask: 'The red LED lights near 1.8 V. Blue light carries more energy per photon. The blue LED’s turn-on voltage will be...',
              replies: ['About the same', 'Lower', 'Higher: near 3 V'],
              right: 2,
              why: 'The photon energy tracks the gap of the material. Blue light is about 2.7 eV, so the junction needs about that much forward voltage, near 3 V in practice.',
            },
          ],
          record: 'In your own words: why is a diode’s current so lopsided between forward and reverse?',
          after: 'One seam, one barrier. Make it shorter and everything crosses. Make it taller and nothing does.',
        },
      },
      { say: 'An LED is a p-n junction run forward. Electrons and holes cross, meet and recombine. In the right material the energy leaves as a photon of light.' },
      {
        say: 'The photon’s energy matches the gap, so the material sets the color. Only some materials make light well, though.',
        board: {
          title: 'The LED',
          lines: [
            'Photon energy ≈ gap: λ (nm) = 1240 / Eg (eV)',
            'Needs a direct-gap material: GaAs, GaN, AlGaInP',
            'Silicon is indirect-gap: recombination makes heat',
            'Red about 1.9 eV (650 nm) · Blue about 2.7 eV (460 nm)',
            'White LED: a blue LED plus a yellow phosphor',
          ],
        },
      },
      {
        check: {
          ask: 'Which would make a poor LED, and why?',
          replies: [
            'Silicon: its indirect gap means recombination mostly makes heat',
            'Gallium nitride: its gap is too wide to give any light',
            'Gallium arsenide: its gap is too small to give any light',
          ],
          right: 0,
          why: 'In silicon, an electron cannot drop straight across the gap and emit a photon. It gives its energy to the lattice as heat. Direct-gap materials emit light well.',
        },
      },
      { say: 'A solar cell uses the same junction. A photon with more energy than the gap makes an electron-hole pair, and the built-in field sweeps them apart.' },
      {
        say: 'Electrons go to the n side and holes to the p side. Connect a wire between them and a current flows out of the cell.',
        board: {
          title: 'The solar cell',
          lines: [
            'Photon above the gap: makes an electron-hole pair',
            'The built-in field separates them: current',
            'Short-circuit current grows with the light',
            'Open-circuit voltage: about 0.6 to 0.75 V per silicon cell',
            'Full sun: 1,000 W/m². Good panels turn 20 to 24 % into power',
          ],
        },
      },
      {
        solve: {
          title: 'Built-in voltage',
          prompt: 'A silicon p-n junction has NA = ND = 10¹⁶ cm⁻³ and ni = 10¹⁰ cm⁻³. With kT/q = 0.0259 V, find Vbi in volts. (ln 10 = 2.3026)',
          answer: 0.716,
          tolerance: 0.01,
          unit: 'V',
          hints: [
            'Vbi = (kT/q) ln(NA ND / ni²). First work out the number inside the log.',
            'NA ND / ni² = 10³² ÷ 10²⁰ = 10¹². ln(10¹²) = 12 × 2.3026 = 27.63. Now multiply by 0.0259.',
          ],
          solution: 'NA ND / ni² = 10³² ÷ 10²⁰ = 10¹². ln(10¹²) = 27.63. Vbi = 0.0259 × 27.63 = 0.716 V.',
          after: 'Seven tenths of a volt: the same size as a diode’s turn-on voltage.',
        },
      },
      {
        solve: {
          title: 'A solar panel’s power',
          prompt: 'A panel has an area of 1.7 m² and an efficiency of 21 %. In full sun, 1,000 W/m² reach it. How many watts does it produce?',
          answer: 357,
          tolerance: 2,
          unit: 'watts',
          hints: [
            'Power in the sunlight reaching the panel = intensity × area.',
            '1,000 W/m² × 1.7 m² = 1,700 W of light. The panel turns 21 % of it into electricity.',
          ],
          solution: '1,000 × 1.7 = 1,700 W of sunlight. 21 % of 1,700 = 0.21 × 1,700 = 357 W.',
          after: 'Real panels fall short of this in heat and haze, but this is the number printed on their labels.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can the same p-n junction be a diode, an LED or a solar cell?',
          look: ['barrier', 'forward', 'photon', 'light', 'bias'],
          model: 'The junction has a built-in barrier that passes current easily one way and blocks it the other: a diode. Run forward in a direct-gap material, electrons and holes recombine and give off photons: an LED. Shine light on it and photons make pairs the field separates: a solar cell.',
        },
      },
      { pause: PAUSE },
      { say: 'One seam of p and n gave you a diode, a lamp and a power plant. The next class takes the same silicon and builds with it.' },
    ],
    recap: [
      'Where p meets n, diffusion leaves fixed ions: a depletion region with a built-in voltage Vbi = (kT/q) ln(NA ND / ni²).',
      'Forward bias shrinks the barrier and the current rises about 10 times per 60 mV. Reverse bias leaves only a tiny leakage.',
      'An LED is a forward-biased junction in a direct-gap material: recombination gives a photon of about the gap’s energy.',
      'A solar cell uses photons above the gap to make pairs, and the built-in field separates them into a current.',
    ],
    words: [
      { term: 'p-n junction', means: 'the seam where p-type and n-type silicon meet' },
      { term: 'depletion region', means: 'the zone at the seam emptied of free carriers, with fixed ions left behind' },
      { term: 'built-in voltage', means: 'the potential step across the junction at equilibrium, about 0.7 V in silicon' },
      { term: 'forward bias', means: 'plus on the p side: it shrinks the barrier and lets current flow' },
      { term: 'reverse bias', means: 'plus on the n side: it grows the barrier and blocks current' },
      { term: 'LED', means: 'light-emitting diode: a forward-biased junction that gives photons by recombination' },
      { term: 'direct-gap material', means: 'one where an electron can drop across the gap and emit a photon directly, such as GaAs' },
    ],
    homework: {
      deed: 'Measure the forward voltage of a red and a blue LED',
      how: 'You need a 9 V battery, a multimeter, a 470 ohm resistor, and a red and a blue LED. Always put the resistor in series with the LED, never the LED straight across a battery. Connect each LED in turn, longer leg toward the positive side, and measure the voltage across the LED: red should be near 1.8 to 2 V and blue near 3 V. If you have no parts, build the same circuit in Falstad’s free simulator.',
      link: 'https://www.falstad.com/circuit/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Silicon’s band gap is 1.12 eV. About what is the longest wavelength of light that has enough energy per photon to lift an electron across it?',
    replies: ['About 550 nm', 'About 1,100 nm', 'About 2,200 nm', 'About 300 nm'],
    right: 1,
    why: 'Photon energy in eV is 1,240 ÷ wavelength in nm. 1,240 ÷ 1.12 = 1,107 nm. Longer wavelengths carry less energy than the gap.',
  },
  {
    ask: 'A perfect silicon crystal is cooled to absolute zero. What does it have?',
    replies: [
      'A half-full conduction band, like a metal',
      'Free holes but no electrons',
      'No free carriers at all, so it is an insulator',
      'A few free electrons near its surface',
    ],
    right: 2,
    why: 'At 0 K every bond is full and no electron has the energy to cross the gap. Free carriers appear only when heat lifts electrons across.',
  },
  {
    ask: 'Gallium, which has three valence electrons, is added to silicon. What does it make, and what is the majority carrier?',
    replies: ['n-type, electrons', 'p-type, electrons', 'n-type, holes', 'p-type, holes'],
    right: 3,
    why: 'Gallium is a group III acceptor. Each atom leaves a bond short one electron, creating a hole. Holes become the majority carrier, which is p-type.',
  },
  {
    ask: 'n-type silicon has 4 × 10¹⁵ donors per cm³ and ni = 10¹⁰ cm⁻³ at room temperature. How many holes per cm³ does it have?',
    replies: ['2.5 × 10⁴', '4 × 10¹⁵', '10¹⁰', '4 × 10⁵'],
    right: 0,
    why: 'n ≈ 4 × 10¹⁵. By mass action, p = ni² ÷ n = 10²⁰ ÷ 4 × 10¹⁵ = 2.5 × 10⁴ per cm³.',
  },
  {
    ask: 'A 200 V/cm field is applied to silicon where electron mobility is 1350 cm²/V·s. What is the electron drift velocity?',
    replies: ['6.75 × 10⁵ cm/s', '1.35 × 10³ cm/s', '2.7 × 10⁵ cm/s', '2.7 × 10⁷ cm/s'],
    right: 2,
    why: 'Drift velocity v = µE = 1350 × 200 = 270,000 cm/s = 2.7 × 10⁵ cm/s.',
  },
  {
    ask: 'A p-n junction sits at equilibrium with no battery. Why is there no net current through it?',
    replies: [
      'Drift from the built-in field cancels diffusion',
      'No carriers are present anywhere in the crystal',
      'The depletion region is a perfect conductor',
      'Electrons and holes both stop moving',
    ],
    right: 0,
    why: 'Diffusion pushes carriers across the seam and the built-in field pushes them back. At equilibrium the two currents are equal and opposite, so the net is zero.',
  },
  {
    ask: 'A silicon diode carries 1 mA at 0.60 V. Using 60 mV per decade, about what forward voltage gives 100 mA?',
    replies: ['0.66 V', '0.60 V: voltage does not change', '1.2 V', '0.72 V'],
    right: 3,
    why: '100 mA is 100 times more, which is two decades. At 60 mV per decade the voltage rises 120 mV, to 0.72 V.',
  },
  {
    ask: 'You want an LED that glows blue, about 460 nm. Roughly what band gap should its material have?',
    replies: ['1.1 eV', '2.7 eV', '1.4 eV', '0.7 eV'],
    right: 1,
    why: 'E = 1,240 ÷ 460 = 2.7 eV. A gap near 1 eV would give infrared. This is why blue LEDs use wide-gap gallium nitride.',
  },
  {
    ask: 'A photon with energy below silicon’s band gap strikes a silicon solar cell. What happens?',
    replies: [
      'It makes an electron-hole pair at the junction anyway',
      'It is converted to twice the voltage',
      'It makes no pair and passes through the cell',
      'It reverses the built-in voltage',
    ],
    right: 2,
    why: 'Absorption needs at least the gap energy. A photon below it cannot lift an electron, so silicon is transparent to it and it contributes no current.',
  },
  {
    ask: 'Doping silicon with a tiny trace of phosphorus drops its resistivity from hundreds of thousands of ohm-cm to about 1. What is the main reason?',
    replies: [
      'It adds many more mobile carriers than heat ever frees',
      'It removes all the silicon atoms',
      'It makes the band gap vanish',
      'It makes electrons move a million times faster',
    ],
    right: 0,
    why: 'Each donor adds a free electron. At 10¹⁶ per cm³ that is a million times more carriers than pure silicon has, and conductivity is proportional to carrier density.',
  },
];
